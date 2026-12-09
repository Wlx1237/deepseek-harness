export function serviceUrl(value) {
  const url = new URL(value)
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)
  if (url.username || url.password || url.search || url.hash || !(url.protocol === 'https:' || (local && url.protocol === 'http:'))) throw new RangeError('AI_CONFIG')
  return url
}

/** Read media only from the configured object stores, without forwarding service headers. */
export function mediaReader(base, origins, suffixes, fetcher) {
  return async function file(value, remaining, signal) {
    if (typeof value !== 'string' || !value) throw new RangeError('AI_MEDIA')
    const url = serviceUrl(new URL(value, base + '/').origin)
    const media = new URL(value, base + '/')
    if (media.username || media.password || !(origins.has(url.origin) || (url.protocol === 'https:' && !url.port && suffixes?.some(s => url.hostname.endsWith('.' + s))))) throw new RangeError('AI_ORIGIN')
    const res = await fetcher(media, { redirect:'error', signal: AbortSignal.any([signal, AbortSignal.timeout(90000)]) })
    if (!res.ok || !res.body) throw new RangeError('AI_MEDIA')
    const mime = res.headers.get('content-type')?.split(';')[0].toLowerCase()
    if (!['image/png','image/jpeg','image/webp','video/mp4','video/quicktime','application/octet-stream'].includes(mime)) throw new RangeError('AI_MEDIA')
    if (Number(res.headers.get('content-length')) > remaining) { await res.body.cancel(); throw new RangeError('SIZE') }
    const chunks = []
    let size = 0
    for await (const chunk of res.body) {
      size += chunk.length
      if (size > remaining) throw new RangeError('SIZE')
      chunks.push(chunk)
    }
    const bytes = Buffer.concat(chunks)
    let type
    if (bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))) type = 'image/png'
    else if (bytes.subarray(0,3).equals(Buffer.from('ffd8ff','hex'))) type = 'image/jpeg'
    else if (bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP') type='image/webp'
    else if (bytes.toString('ascii',4,8)==='ftyp') type=bytes.toString('ascii',8,12).startsWith('qt') ? 'video/quicktime' : 'video/mp4'
    if (!type) throw new RangeError('AI_MEDIA')
    return new Blob([bytes], {type})
  }
}
