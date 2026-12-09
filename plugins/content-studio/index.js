import { payload,serveAsset } from '@yingmeng/media-library/http'
import { join } from 'node:path'
import { createStudio } from './studio.js'

export const name = 'yingmeng-content-studio'
export const inject = ['webServer', 'profileContext']
const prefix = '/api/yingmeng-content'

/** Mount the operator panel's authenticated same-origin API in one private Harness profile. */
export async function apply(ctx) {
  const root = join(ctx.profileContext.dir, 'yingmeng-matrix', 'live')
  const service=createStudio(root)
  void service.start().catch(()=>ctx.logger.error('Content generation queue is unavailable.'))
  ctx.effect(()=>()=>service.close())
  ctx.effect(() => ctx.webServer.register({
    auth: 'required', kind: 'prefix', path: prefix,
    async handler(req,res,peer) {
      const send = (status, result) => {
        res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options':'nosniff' })
        res.end(JSON.stringify(result))
      }
      if (peer?.principal.kind !== 'owner') return send(403,{ error: 'OWNER' })
      const path = new URL(req.url,'http://localhost').pathname.slice(prefix.length)
      try {
        if (req.method === 'GET' && path === '/state') return send(200,service.state())
        if (req.method === 'GET' && path === '/content/models') return send(200,await service.models())
        if (serveAsset(req,res,path,service))return
        if (req.method !== 'POST') return send(405,{ error:'METHOD' })
        // A cross-origin HTML form cannot set this header. This route grants no CORS access.
        if (req.headers['x-yingmeng-content'] !== 'operator' || req.headers['sec-fetch-site'] === 'cross-site') return send(403,{ error:'OWNER' })
        const type = req.headers['content-type'] ?? ''
        if (type.split(';')[0] !== 'application/json') return send(415,{error:'FORMAT'})
        const input = JSON.parse((await payload(req,32768)).toString('utf8'))
        if (!input || typeof input !== 'object' || Array.isArray(input)) throw new RangeError('FORMAT')
        if (path === '/content/connect') { await service.connectContent(input.key); return send(200,{}) }
        if (path === '/drafts/edit') return send(200,service.editCopy(input))
        if (path === '/content/chat') return send(200,await service.chat(input))
        if (path === '/content/generate') return send(202,service.generations.create(input))
        if (path === '/content/import') { service.generations.retry(input.id); return send(202,{}) }
        return send(404,{error:'ROUTE'})
      } catch (error) {
        const allowed = ['MEDIA','SIZE','BUSY','CONFLICT','EDIT_CONFLICT','FORMAT']
        allowed.push('AI_KEY','AI_INPUT','AI_CONFIG','AI_CHAT_CONFIG','AI_REJECTED','AI_SERVICE')
        const code = error instanceof RangeError && allowed.includes(error.message) ? error.message : undefined
        send(code === 'SIZE' ? 413 : code || error instanceof SyntaxError ? 400 : 503,{error:code || (error instanceof SyntaxError ? 'FORMAT' : 'HOST')})
      }
    },
  }))
}
