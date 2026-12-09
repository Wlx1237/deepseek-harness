import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { setImmediate } from 'node:timers/promises'
import { DatabaseSync } from 'node:sqlite'
import { contentProvider, draftRequest } from './content-service.js'
import { createMatrix } from './matrix.js'

const env = { YM_CONTENT_API_URL:'https://studio.example/api', YM_CONTENT_API_KEY:'fixture' }
const controller = new AbortController()
const json = data => Response.json({code:0,data})
const sample = mode => ({id:randomUUID(),mode,prompt:'竹林中的熊猫',model:'model',caption:'简洁中文',ratio:'9:16'})

test('four editor modes import original draft responses exactly once and enter the publication queue only after confirmation', async t => {
  const root = await mkdtemp(join(tmpdir(),'matrix-content-'))
  const remote = new Map()
  const sent = []
  const provider = contentProvider(env,async (url,options) => {
    const path = new URL(url).pathname
    if (path.startsWith('/files/')) {
      assert.equal(options.headers,undefined)
      const video = path.endsWith('.mp4')
      return new Response(video ? Buffer.from('000000186674797069736f6d','hex') : Buffer.from('89504e470d0a1a0a','hex'),{headers:{'content-type':'application/octet-stream'}})
    }
    assert.equal(options.headers['x-api-key'],'fixture')
    const name = path.split('/').pop()
    if (options.method==='POST') {
      const args = JSON.parse(options.body)
      const id = String(remote.size+1).padStart(24,'0')
      assert.equal(name,args.imageModel ? 'image-text':'v2')
      assert.equal(args.captionPrompt,args.draftType==='draft' ? '简洁中文':undefined)
      assert.equal(args.quantity,1)
      remote.set(id,args)
      return json({taskIds:[id]})
    }
    const args = remote.get(name)
    return json({id:name,status:'success',response:{
      ...(args.draftType==='draft' && {title:'生成标题',description:'正文',topics:['竹林']}),
      ...(args.imageModel ? {imageUrls:['/files/p.png']} : {videoUrl:'/files/f.mp4',coverUrl:'/files/p.png'}),
    }})
  })
  let service = createMatrix(root,async target=>{sent.push(target.id);return {success:true,workId:'receipt'}},provider)
  t.after(async()=>{await service.close();await rm(root,{recursive:true,force:true,maxRetries:3})})
  const thread=randomUUID()
  for (const mode of ['imageDraft','imageOnly','videoDraft','videoOnly']) {
    const input={...sample(mode),thread}
    service.generations.create(input)
    service.generations.create(input)
    assert.throws(()=>service.generations.create({...input,prompt:'another'}),/CONFLICT/)
    assert.throws(()=>service.generations.create({...input,thread:randomUUID()}),/CONFLICT/)
  }
  await setImmediate()
  assert.equal(remote.size,4)
  await service.close()
  service = createMatrix(root,async target=>{sent.push(target.id);return {success:true,workId:'receipt'}},provider)
  await Promise.all([service.generations.sync(),service.generations.sync()])
  await service.generations.sync()
  const {materials,tasks}=service.state()
  assert.equal(materials.length,4)
  assert.equal(new Set(tasks.map(j=>j.material)).size,4)
  for (const job of tasks) {
    assert.equal(job.status,'ready')
    assert.equal(job.thread,thread)
    const post=materials.find(m=>m.id===job.material)
    assert.equal(post.title,job.mode.endsWith('Draft')?'生成标题':'竹林中的熊猫')
    assert.equal(post.body,job.mode.endsWith('Draft')?'正文\n#竹林':'')
    assert.equal(post.media.length,job.mode.startsWith('image')?1:2)
  }
  const account=randomUUID()
  service.saveAccount('xhs',account,'fixture','运营账号')
  const plan=service.prepare(randomUUID(),[[materials[0].id,account]])
  assert.deepEqual(sent,[])
  await service.confirm(plan.id)
  assert.deepEqual(sent,[account])
})

test('uncertain receipts never recreate a task and failed downloads retry the original receipt',async t=>{
  const root=await mkdtemp(join(tmpdir(),'matrix-generation-'))
  let attempts=0, allow=false
  const remote='f'.repeat(24)
  const provider=contentProvider(env,async(url,opt)=>{
    if (opt.method==='POST') { if (++attempts===1) throw Error('closed'); return json({taskIds:[remote]}) }
    if (new URL(url).pathname==='/image') return new Response(Buffer.from('ffd8ff','hex'),{headers:{'content-type':'image/jpeg'}})
    return json({id:remote,status:'success',response:{imageUrls:[allow?'/image':'https://unrelated.example/image']}})
  })
  let db=createMatrix(root,async()=>{},provider)
  t.after(async()=>{await db.close();await rm(root,{recursive:true,force:true,maxRetries:3})})
  const uncertain=sample('imageDraft')
  db.generations.create(uncertain)
  await setImmediate()
  assert.equal(db.state().tasks[0].status,'uncertain')
  db.generations.create(uncertain)
  const next=sample('imageOnly')
  db.generations.create(next)
  await setImmediate()
  await db.generations.sync()
  assert.equal(db.state().tasks[0].issue,'AI_ORIGIN')
  assert.equal(db.state().materials.length,0)
  allow=true
  db.generations.retry(next.id)
  await db.generations.sync()
  assert.equal(db.state().tasks[0].status,'ready')
  await db.close()
  const raw=new DatabaseSync(join(root,'matrix.sqlite'))
  raw.prepare("UPDATE generation SET status='submitting' WHERE id=?").run(uncertain.id)
  raw.close()
  db=createMatrix(root,async()=>{},provider)
  db.generations.create(uncertain)
  await db.generations.sync()
  assert.equal(db.state().tasks.find(j=>j.id===uncertain.id).status,'uncertain')
  assert.equal(attempts,2)
})

test('public catalog supports both video schemas, while service authentication and media destinations stay separate',async()=>{
  const provider=contentProvider({YM_CONTENT_API_URL:'https://studio.example/api'},async (url,opt)=>{
    assert.equal(opt.headers['x-api-key'],undefined)
    return json({imageModels:[{model:'a'},{model:'b',status:'disabled'}],videoModels:[
      {name:'local',durations:[4],aspectRatios:['16:9']},{id:'cloud',label:'Cloud',output:{durations:[5,30],aspectRatios:['9:16','adaptive']}},
    ]})
  })
  const catalog=await provider.models(controller.signal)
  assert.deepEqual(catalog.imageModels.map(m=>m.model),['a'])
  assert.deepEqual(catalog.videoModels.map(m=>[m.name,m.durations,m.aspectRatios]),[['local',[4],['16:9']],['cloud',[5],['9:16']]])
  await assert.rejects(provider.create(draftRequest(sample('videoDraft')),controller.signal),/AI_KEY/)
  await assert.rejects(provider.file('https://outside.example/file',100,controller.signal),/AI_ORIGIN/)
  assert.throws(()=>draftRequest({...sample('imageDraft'),imageCount:10}),/AI_INPUT/)
})
