import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { mediaReader } from './generated-media.js'

const origin = 'https://dashscope.aliyuncs.com'
const imageModel = 'qwen-image-2.0'
const videoModel = 'wan2.6-t2v'
const firstFrameModel = 'wan2.6-i2v'
const visionModel = 'qwen3-vl-plus'
const ratios = ['1:1','2:3','3:2','3:4','4:3','4:5','5:4','9:16','16:9']
const durations = Array.from({length:14},(_,i)=>i+2)

/** Run the original-project chat, image and video models on its Bailian account. */
export function yingmengProvider(env, fetcher) {
  let agent = {}
  if (env.YM_AGENT_ENV_FILE) {
    try { agent = parseEnv(readFileSync(env.YM_AGENT_ENV_FILE,'utf8')) }
    catch (error) { if (error.code !== 'ENOENT') throw error }
  }
  if (agent.AGENT_BASE_URL && (!URL.canParse(agent.AGENT_BASE_URL) || new URL(agent.AGENT_BASE_URL).origin !== origin)) agent = {}
  let key = env.YM_DASHSCOPE_API_KEY?.trim() || agent.AGENT_API_KEY?.trim()
  const chatModel = agent.AGENT_DEFAULT_MODEL || 'qwen-plus'
  async function api(path, body, signal, {asyncTask=false, candidate=key}={}) {
    if (!candidate) throw new RangeError('AI_KEY')
    const response = await fetcher(origin+path,{method:body?'POST':'GET',redirect:'error',
      signal:AbortSignal.any([signal,AbortSignal.timeout(180000)]),headers:{Authorization:'Bearer '+candidate,
        ...(body && {'content-type':'application/json'}),...(asyncTask && {'X-DashScope-Async':'enable'})},
      ...(body && {body:JSON.stringify(body)})})
    if ([401,403].includes(response.status)) throw new RangeError('AI_KEY')
    if (!response.ok) throw new RangeError(response.status<500?'AI_REJECTED':'AI_SERVICE')
    return response.json()
  }
  async function chat(messages, signal, json=false, candidate=key) {
    const withPicture=messages.some(message=>Array.isArray(message.content))
    const value = await api('/compatible-mode/v1/chat/completions',{model:withPicture?visionModel:chatModel,messages,
      ...(json && {response_format:{type:'json_object'}})},signal,{candidate})
    const answer = value.choices?.[0]?.message?.content?.trim()
    if (!answer) throw new RangeError('AI_SERVICE')
    return answer
  }
  return {
    info:()=>({endpoint:origin,configured:Boolean(key),chatModel,visionModel,native:true,referenceImages:true}),
    identity:()=>key && createHash('sha256').update(origin+'\n'+key).digest('hex'),
    async connect(candidate,signal) {
      if (typeof candidate!=='string' || !candidate.trim() || candidate.length>4096) throw new RangeError('AI_KEY')
      await api('/compatible-mode/v1/models',undefined,signal,{candidate:candidate.trim()}); key=candidate.trim()
    },
    async models() {
      return {imageModels:[{model:imageModel,displayName:imageModel,supportedAspectRatios:ratios,pricing:[{resolution:'1K'},{resolution:'2K'}]}],
        videoModels:[{name:videoModel,aspectRatios:['9:16','16:9'],resolutions:['720P'],durations,defaults:{duration:8,aspectRatio:'9:16',resolution:'720P'}},
          {name:firstFrameModel,requiresReference:true,resolutions:['720P'],durations:[5,10,15],defaults:{duration:5,resolution:'720P'}}]}
    },
    chat: (messages,signal)=>chat([{role:'system',content:'你是影萌内容工作台的创作搭档。根据多轮上下文，用用户的语言协作构思或修改图文与视频方案，给出可直接用于生成的具体画面描述。只提供创作内容，媒体生成与发布由运营确认。'},...messages],signal),
    async create({args,reference},signal,report) {
      const candidate=key
      const image = Boolean(args.imageModel)
      const ratio=args.aspectRatio || (image?'1:1':'9:16')
      if (image ? (args.imageModel!==imageModel || !ratios.includes(ratio) || !['1K','2K'].includes(args.imageSize || '1K')) :
        (args.model!==(reference?firstFrameModel:videoModel) || !['9:16','16:9'].includes(ratio) || !(reference?[5,10,15]:durations).includes(args.duration || (reference?5:8)) || (args.resolution && args.resolution!=='720P'))) throw new RangeError('AI_REJECTED')
      let copy = {}
      if (args.draftType==='draft') {
        report?.('caption')
        const text=args.prompt+'\n'+(args.captionPrompt || '')
        const content=reference?[{type:'image_url',image_url:{url:reference}},{type:'text',text}]:text
        const raw = await chat([{role:'system',content:'根据创作要求返回 JSON 对象。title 为不超过20个字符的标题，description 为不超过900个字符的正文，topics 为短话题字符串数组。'}, {role:'user',content}],signal,true,candidate)
        const parsed = JSON.parse(raw)
        if (typeof parsed.title!=='string' || typeof parsed.description!=='string') throw new RangeError('AI_REJECTED')
        copy={title:parsed.title,description:parsed.description,topics:Array.isArray(parsed.topics)?parsed.topics:[]}
      }
      report?.('media',copy)
      if (!image) {
        const submitted=await api('/api/v1/services/aigc/video-generation/video-synthesis',{model:args.model,input:{prompt:args.prompt,...(reference && {img_url:reference})},
          parameters:reference?{duration:args.duration || 5,resolution:'720P'}:{duration:args.duration || 8,size:ratio==='16:9'?'1280*720':'720*1280'}},signal,{asyncTask:true,candidate})
        if (!submitted.output?.task_id) throw new RangeError('AI_RECEIPT')
        return {remote:submitted.output.task_id,result:copy}
      }
      const [width,height]=ratio.split(':').map(Number)
      const scale=Math.sqrt((args.imageSize==='2K'?2048:1024)**2/(width*height))
      const size=[width,height].map(n=>Math.floor(n*scale/16)*16).join('*')
      const imageUrls=[]
      for(let i=0;i<args.imageCount;i++) {
        const content=[...(reference?[{image:reference}]:[]),{text:args.prompt}]
        const result=await api('/api/v1/services/aigc/multimodal-generation/generation',{model:imageModel,input:{messages:[{role:'user',content}]},parameters:{n:1,size}},signal,{candidate})
        const url=result.output?.choices?.[0]?.message?.content?.find(part=>part.image)?.image
        if (!url) throw new RangeError('AI_RECEIPT')
        imageUrls.push(url)
      }
      return {result:{...copy,imageUrls}}
    },
    async task(remote,signal,result) {
      if (result?.imageUrls) return {id:remote,status:'success',response:result}
      const {output}=await api('/api/v1/tasks/'+encodeURIComponent(remote),undefined,signal)
      if (output?.task_status==='SUCCEEDED') return {id:remote,status:'success',response:{...result,videoUrl:output.video_url}}
      if (['FAILED','CANCELED','UNKNOWN'].includes(output?.task_status)) return {id:remote,status:'failed'}
      return {id:remote,status:'generating'}
    },
    file:mediaReader(origin,new Set([origin]),['aliyuncs.com'],fetcher),
  }
}
