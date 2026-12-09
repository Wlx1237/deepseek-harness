import { payload,serveAsset } from '@yingmeng/media-library/http'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import { createStudio } from './studio.js'
import { referenceLimit } from './references.js'

export const name = 'yingmeng-content-studio'
export const inject = ['webServer', 'profileContext']
const prefix = '/api/yingmeng-content'
const stylesheet=readFileSync(new URL('./workspace.css',import.meta.url))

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
        if (req.method==='GET' && path==='/workspace.css') {
          res.writeHead(200,{'content-type':'text/css; charset=utf-8','cache-control':'no-cache'})
          return res.end(stylesheet)
        }
        if (req.method === 'GET' && path === '/content/models') return send(200,await service.models())
        if (serveAsset(req,res,path,service))return
        const reference=/^\/content\/references\/([0-9a-f]{64})$/.exec(path)
        if (req.method==='GET' && reference) {
          const file=service.references.get(reference[1])
          if (!file) return send(404,{error:'REF_MISSING'})
          res.writeHead(200,{'content-type':file.mime,'cache-control':'private, no-store','x-content-type-options':'nosniff','content-security-policy':"default-src 'none'"})
          return res.end(file.bytes)
        }
        if (req.method !== 'POST') return send(405,{ error:'METHOD' })
        // A cross-origin HTML form cannot set this header. This route grants no CORS access.
        if (req.headers['x-yingmeng-content'] !== 'operator' || req.headers['sec-fetch-site'] === 'cross-site') return send(403,{ error:'OWNER' })
        const type = req.headers['content-type'] ?? ''
        if (path==='/content/references') {
          if (!service.supportsReference) throw new RangeError('REF_UNAVAILABLE')
          if (!['image/jpeg','image/png','image/webp'].includes(type)) throw new RangeError('REF_FORMAT')
          let bytes
          try { bytes=await payload(req,referenceLimit) }
          catch (e) { if (e.message==='SIZE') throw new RangeError('REF_SIZE'); throw e }
          return send(200,service.references.put(bytes,type))
        }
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
        const allowed = ['MEDIA','SIZE','BUSY','CONFLICT','EDIT_CONFLICT','FORMAT','REF_SIZE','REF_FORMAT','REF_MISSING','REF_UNAVAILABLE']
        allowed.push('AI_KEY','AI_INPUT','AI_CONFIG','AI_CHAT_CONFIG','AI_REJECTED','AI_SERVICE')
        const code = error instanceof RangeError && allowed.includes(error.message) ? error.message : undefined
        send(code === 'SIZE' || code==='REF_SIZE' ? 413 : code || error instanceof SyntaxError ? 400 : 503,{error:code || (error instanceof SyntaxError ? 'FORMAT' : 'HOST')})
      }
    },
  }))
}
