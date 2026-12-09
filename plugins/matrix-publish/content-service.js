import { createHash } from 'node:crypto'

const imageModes = new Set(['imageDraft', 'imageOnly'])
const modes = new Set([...imageModes, 'videoDraft', 'videoOnly'])
const fail = code => new RangeError(code)

function serviceUrl(value) {
  const url = new URL(value)
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname)
  if (url.username || url.password || url.search || url.hash || !(url.protocol === 'https:' || (local && url.protocol === 'http:'))) throw fail('AI_CONFIG')
  return url
}

/** Convert the four editor modes to the original AiToEarn draft-generation DTOs. */
export function draftRequest(input) {
  const { mode, model, ratio, resolution, duration, imageCount } = input
  const prompt = input.prompt?.trim?.()
  if (!modes.has(mode) || !prompt || prompt.length > 2000 || typeof model !== 'string' || !model.trim() || model.length > 180) throw fail('AI_INPUT')
  const image = imageModes.has(mode)
  const draft = mode.endsWith('Draft')
  const caption = input.caption?.trim?.()
  if (caption && caption.length > 2000) throw fail('AI_INPUT')
  const args = { quantity: 1, prompt, draftType: draft ? 'draft' : image ? 'image' : 'video' }
  if (draft && caption) args.captionPrompt = caption
  if (ratio) args.aspectRatio = ratio
  if (image) {
    args.imageModel = model
    args.imageCount = imageCount ?? 1
    if (!Number.isInteger(args.imageCount) || args.imageCount < 1 || args.imageCount > 9) throw fail('AI_INPUT')
    if (resolution) args.imageSize = resolution
  } else {
    args.model = model
    if (resolution) args.resolution = resolution
    if (duration !== undefined) {
      if (!Number.isInteger(duration) || duration < 1 || duration > 15) throw fail('AI_INPUT')
      args.duration = duration
    }
  }
  return { path: image ? 'image-text' : 'v2', args }
}

/** Connect one desktop profile to its administrator-selected content service. Credentials never leave this origin. */
export function contentProvider(env = process.env, fetcher = fetch) {
  const base = serviceUrl(env.YM_CONTENT_API_URL || 'https://aitoearn.cn/api').href.replace(/\/$/u, '')
  let key = env.YM_CONTENT_API_KEY?.trim()
  const origins = new Set([new URL(base).origin, ...(env.YM_CONTENT_MEDIA_ORIGINS || '').split(',').filter(Boolean).map(x => serviceUrl(x.trim()).origin)])
  const suffix = ['aitoearn.cn','aitoearn.ai'].find(domain => new URL(base).hostname === domain || new URL(base).hostname.endsWith('.' + domain))
  const identity = () => key && createHash('sha256').update(base + '\n' + key).digest('hex')
  async function api(path, body, signal, overrideKey = key) {
    if (!overrideKey && path !== 'pricing') throw fail('AI_KEY')
    const res = await fetcher(base + '/ai/draft-generation/' + path, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(25000)]), redirect: 'error',
      method: body ? 'POST' : 'GET', headers: { ...(overrideKey && { 'x-api-key': overrideKey }), ...(body && { 'content-type':'application/json' }) },
      ...(body && { body: JSON.stringify(body) }),
    })
    if (res.status === 401 || res.status === 403) throw fail('AI_KEY')
    if (!res.ok) throw fail(res.status >= 400 && res.status < 500 ? 'AI_REJECTED' : 'AI_SERVICE')
    const value = await res.json()
    if (value.code !== 0) throw fail('AI_REJECTED')
    return value.data
  }
  return {
    info: () => ({ endpoint: base, configured: Boolean(key) }),
    identity,
    async connect(candidate, signal) {
      if (typeof candidate !== 'string' || !candidate.trim() || candidate.length > 4096) throw fail('AI_KEY')
      // Stats requires authentication even on installations that serve pricing publicly.
      await api('stats', undefined, signal, candidate.trim())
      key = candidate.trim()
    },
    async models(signal) {
      const catalog = await api('pricing',undefined,signal)
      const available = item => !item.status || item.status === 'available'
      const imageModels = catalog.imageModels.filter(item => item.model && available(item))
      const videoModels = catalog.videoModels.filter(available).map(item => {
        const options = item.output || item
        return {
          name:item.name || item.id, displayName:item.label || item.name || item.id,
          resolutions:options.resolutions,
          aspectRatios:options.aspectRatios?.filter(value=>['1:1','16:9','9:16','4:3','3:4','3:2','2:3'].includes(value)),
          durations:options.durations?.filter(value=>Number.isInteger(value) && value>=1 && value<=15),
          defaults:options.defaults,
        }
      }).filter(item=>item.name)
      return {imageModels,videoModels}
    },
    async create(request, signal) {
      const { taskIds } = await api(request.path, request.args, signal)
      if (!Array.isArray(taskIds) || taskIds.length !== 1 || !/^[\da-f]{24}$/i.test(taskIds[0])) throw fail('AI_RECEIPT')
      return taskIds[0]
    },
    task: (remote, signal) => api(encodeURIComponent(remote), undefined, signal),
    async file(value, remaining, signal) {
      if (typeof value !== 'string' || !value) throw fail('AI_MEDIA')
      const url = serviceUrl(new URL(value, base + '/').origin)
      const media = new URL(value, base + '/')
      if (media.username || media.password || !(origins.has(url.origin) || (suffix && url.protocol === 'https:' && url.port === '' && url.hostname.endsWith('.' + suffix)))) throw fail('AI_ORIGIN')
      const res = await fetcher(media, { redirect:'error', signal: AbortSignal.any([signal, AbortSignal.timeout(90000)]) })
      if (!res.ok || !res.body) throw fail('AI_MEDIA')
      const mime = res.headers.get('content-type')?.split(';')[0].toLowerCase()
      if (!['image/png','image/jpeg','image/webp','video/mp4','video/quicktime','application/octet-stream'].includes(mime)) throw fail('AI_MEDIA')
      if (Number(res.headers.get('content-length')) > remaining) { await res.body.cancel(); throw fail('SIZE') }
      const chunks = []
      let size = 0
      for await (const chunk of res.body) {
        size += chunk.length
        if (size > remaining) throw fail('SIZE')
        chunks.push(chunk)
      }
      const bytes = Buffer.concat(chunks)
      let type
      if (bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))) type = 'image/png'
      else if (bytes.subarray(0,3).equals(Buffer.from('ffd8ff','hex'))) type = 'image/jpeg'
      else if (bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP') type='image/webp'
      else if (bytes.toString('ascii',4,8)==='ftyp') type=bytes.toString('ascii',8,12).startsWith('qt') ? 'video/quicktime' : 'video/mp4'
      if (!type) throw fail('AI_MEDIA')
      return new Blob([bytes], {type})
    },
  }
}
