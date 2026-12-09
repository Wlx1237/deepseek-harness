import { readFileSync } from 'node:fs'
const css=readFileSync(new URL('./studio.css',import.meta.url))
export async function payload(req, limit) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw new RangeError('SIZE')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

export function serveAsset(req,res,path,service){
  if(req.method==='GET' && path==='/style.css'){
    res.writeHead(200,{'content-type':'text/css; charset=utf-8','x-content-type-options':'nosniff'})
    res.end(css)
    return true
  }
  const asset = /^\/assets\/([\da-f-]{36})\/(\d+)$/.exec(path)
  if (req.method === 'GET' && asset) {
    const file = service.asset(asset[1], Number(asset[2]))
    if (!file) { res.writeHead(404);res.end();return true }
    const size = file.bytes.length
    const headers = { 'content-type': file.mime, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'", 'accept-ranges':'bytes' }
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '')
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0,size-Number(range[2]))
      const end = range[1] && range[2] ? Math.min(size-1,Number(range[2])) : size-1
      if (start > end) {
        res.writeHead(416,{...headers,'content-range':'bytes */'+size})
        res.end()
        return true
      }
      res.writeHead(206,{...headers,'content-range':'bytes '+start+'-'+end+'/'+size,'content-length':end-start+1})
      res.end(file.bytes.subarray(start,end+1))
      return true
    }
    res.writeHead(200, {...headers, 'content-length':size})
    res.end(file.bytes)
    return true
  }
  return false
}
