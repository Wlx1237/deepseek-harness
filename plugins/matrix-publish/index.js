import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createMatrix, uploadLimit } from './matrix.js'
import { xiaohongshu } from './xiaohongshu.js'

export const name = 'yingmeng-matrix-publish'
export const inject = ['webServer', 'profileContext']
const prefix = '/api/yingmeng-matrix'

async function payload(req, limit) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw new RangeError('SIZE')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

/** Mount the operator panel's authenticated same-origin API in one private Harness profile. */
export async function apply(ctx) {
  const mode = process.env.YINGMENG_MATRIX_MODE ?? 'trial'
  if (!['trial','live'].includes(mode)) throw new Error('YINGMENG_MATRIX_MODE must be trial or live')
  const trial = mode === 'trial'
  const root = join(ctx.profileContext.dir, 'yingmeng-matrix', mode)
  mkdirSync(root,{ recursive: true, mode: 0o700 })
  const webRoot = process.env.YINGMENG_MATRIX_WEB_ROOT || fileURLToPath(new URL('../../../ym-multi-media/project/aitoearn-web/',import.meta.url))
  const browser = trial ? undefined : await xiaohongshu(resolve(webRoot),root)
  const service = createMatrix(root,trial,(target,files,signal) => browser.submit(target,files,signal))
  const logQueueError = () => ctx.logger.error('Matrix queue storage is unavailable. Inspect the Host before retrying.')
  void service.start().catch(logQueueError)
  ctx.effect(() => async () => { try { await service.close() } finally { await browser?.close() } })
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
        const asset = /^\/assets\/([\da-f-]{36})\/(\d+)$/.exec(path)
        if (req.method === 'GET' && asset) {
          const file = service.asset(asset[1], Number(asset[2]))
          if (!file) return send(404, { error: 'MEDIA' })
          res.writeHead(200, { 'content-type': file.mime, 'content-length': file.bytes.length, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'" })
          res.end(file.bytes)
          return
        }
        if (req.method !== 'POST') return send(405,{ error:'METHOD' })
        // A cross-origin HTML form cannot set this header. This route grants no CORS access.
        if (req.headers['x-yingmeng-matrix'] !== 'operator' || req.headers['sec-fetch-site'] === 'cross-site') return send(403,{ error:'OWNER' })
        const type = req.headers['content-type'] ?? ''
        if (path === '/materials' && type.startsWith('multipart/form-data;')) {
          const bytes = await payload(req,uploadLimit + 65536)
          const form = await new Response(bytes,{headers:{'content-type':type}}).formData()
          return send(201,{id:await service.addMaterial(form)})
        }
        if (type.split(';')[0] !== 'application/json') return send(415,{error:'FORMAT'})
        const input = JSON.parse((await payload(req,32768)).toString('utf8'))
        if (!input || typeof input !== 'object' || Array.isArray(input)) throw new RangeError('FORMAT')
        if (path === '/prepare') return send(201,service.prepare(input.id,input.pairs))
        if (path === '/confirm') {
          if (typeof input.id !== 'string') throw new RangeError('PLAN')
          void service.confirm(input.id).catch(logQueueError)
          return send(202,{id:input.id})
        }
        if (browser && path === '/login/open') {
          const existing = input.id === undefined ? undefined : service.account(input.id)
          if (input.id !== undefined && !existing) throw new RangeError('IDENTITY')
          return send(201,{ticket:await browser.begin(existing)})
        }
        if (browser && ['/login/scan','/login/bind','/login/cancel'].includes(path)) {
          const result = await browser.loginAction(path.slice(7),input.ticket,(...args) => service.saveAccount(...args))
          if (result.id) void service.resumeLogin(result.id).catch(logQueueError)
          return send(200,result)
        }
        return send(404,{error:'ROUTE'})
      } catch (error) {
        const allowed = ['SIZE','MEDIA','PLAN','SELECTION','CONFLICT','DUPLICATE','IDENTITY','BUSY','SESSION','OFFICIAL','LOGIN','FORMAT']
        const code = error instanceof RangeError && allowed.includes(error.message) ? error.message : undefined
        send(code === 'SIZE' ? 413 : code || error instanceof SyntaxError ? 400 : 503,{error:code || (error instanceof SyntaxError ? 'FORMAT' : 'HOST')})
      }
    },
  }))
}
