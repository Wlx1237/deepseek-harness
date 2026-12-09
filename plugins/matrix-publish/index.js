import { mkdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createMatrix, uploadLimit } from './matrix.js'
import { createCreator } from './creator.js'
import { requirePlatform } from './platforms.js'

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
  const root = join(ctx.profileContext.dir, 'yingmeng-matrix', 'live')
  mkdirSync(root,{ recursive: true, mode: 0o700 })
  let runtime
  function browser() {
    runtime ??= createCreator(root).catch(error => { runtime = undefined; throw error })
    return runtime
  }
  const service = createMatrix(root,async (...args) => (await browser()).submit(...args))
  const logQueueError = () => ctx.logger.error('Matrix queue storage is unavailable. Inspect the Host before retrying.')
  void service.start().catch(logQueueError)
  ctx.effect(() => async () => { try { await service.close() } finally { await (await runtime)?.close() } })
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
        const icon = /^\/icons\/(xhs|ks|douyin|wx-sph)\.svg$/.exec(path)
        if (req.method === 'GET' && icon) {
          const bytes = await readFile(new URL('./icons/' + icon[1] + '.svg',import.meta.url))
          res.writeHead(200, { 'content-type':'image/svg+xml', 'x-content-type-options':'nosniff' })
          return res.end(bytes)
        }
        const asset = /^\/assets\/([\da-f-]{36})\/(\d+)$/.exec(path)
        if (req.method === 'GET' && asset) {
          const file = service.asset(asset[1], Number(asset[2]))
          if (!file) return send(404, { error: 'MEDIA' })
          const size = file.bytes.length
          const headers = { 'content-type': file.mime, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'", 'accept-ranges':'bytes' }
          const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '')
          if (range && (range[1] || range[2])) {
            const start = range[1] ? Number(range[1]) : Math.max(0,size-Number(range[2]))
            const end = range[1] && range[2] ? Math.min(size-1,Number(range[2])) : size-1
            if (start > end) {
              res.writeHead(416,{...headers,'content-range':'bytes */'+size})
              return res.end()
            }
            res.writeHead(206,{...headers,'content-range':'bytes '+start+'-'+end+'/'+size,'content-length':end-start+1})
            return res.end(file.bytes.subarray(start,end+1))
          }
          res.writeHead(200, {...headers, 'content-length':size})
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
        const input = JSON.parse((await payload(req,path==='/materials/edit'?1532768:32768)).toString('utf8'))
        if (!input || typeof input !== 'object' || Array.isArray(input)) throw new RangeError('FORMAT')
        if (path === '/content/connect') { await service.connectContent(input.key); return send(200,{}) }
        if (path === '/content/chat') return send(200,await service.chat(input))
        if (path === '/content/generate') return send(202,service.generations.create(input))
        if (path === '/content/import') { service.generations.retry(input.id); return send(202,{}) }
        if (path === '/prepare') return send(201,service.prepare(input.id,input.pairs))
        if (path === '/materials/edit') {
          const result=service.editPost(input)
          if (result.id) void service.confirm(result.id).catch(logQueueError)
          return send(result.id?202:200,result)
        }
        if (path === '/targets/retry') {
          void service.retryTarget(input).catch(logQueueError)
          return send(202,{id:input.id})
        }
        if (path === '/spaces') return send(201,{id:service.createSpace(input.name)})
        if (path === '/confirm') {
          if (typeof input.id !== 'string') throw new RangeError('PLAN')
          void service.confirm(input.id).catch(logQueueError)
          return send(202,{id:input.id})
        }
        if (path === '/login/open') {
          requirePlatform(input.platform)
          const existing = input.id === undefined ? undefined : service.account(input.id)
          if (input.id !== undefined && (!existing || existing.platform !== input.platform)) throw new RangeError('IDENTITY')
          const space = service.requireSpace(existing?.space ?? input.space ?? 'default')
          return send(201,{ticket:await (await browser()).begin(input.platform,existing,space)})
        }
        if (['/login/scan','/login/bind','/login/cancel'].includes(path)) {
          const result = await (await browser()).action(path.slice(7),input.ticket,(...args) => service.saveAccount(...args))
          return send(200,result)
        }
        if (path === '/accounts/check' || path === '/accounts/remove') {
          const account = typeof input.id === 'string' && service.account(input.id)
          if (!account || account.platform !== input.platform) throw new RangeError('IDENTITY')
          const creator = await browser()
          if (path === '/accounts/check') service.setStatus(account.id, await creator.check(account))
          else await creator.remove(account,() => service.disconnect(account.id))
          return send(200,{})
        }
        return send(404,{error:'ROUTE'})
      } catch (error) {
        const allowed = ['SIZE','CREATOR_SIZE','KIND','PLATFORM','SPACE','MEDIA','PLAN','SELECTION','CONFLICT','EDIT_CONFLICT','DUPLICATE','IDENTITY','BUSY','SESSION','OFFICIAL','LOGIN','FORMAT']
        allowed.push('AI_KEY','AI_INPUT','AI_CONFIG','AI_CHAT_CONFIG','AI_REJECTED','AI_SERVICE')
        const code = error instanceof RangeError && allowed.includes(error.message) ? error.message : undefined
        send(code === 'SIZE' ? 413 : code || error instanceof SyntaxError ? 400 : 503,{error:code || (error instanceof SyntaxError ? 'FORMAT' : 'HOST')})
      }
    },
  }))
}
