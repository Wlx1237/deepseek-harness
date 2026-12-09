import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdtemp,rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setImmediate } from 'node:timers/promises'
import { contentProvider } from './content-service.js'
import { createMatrix } from './matrix.js'

test('Yingmeng chat remembers prior turns and uses its own image, caption and video models',async t=>{
  const root=await mkdtemp(join(tmpdir(),'ym-models-'))
  const calls=[]
  const provider=contentProvider({YM_DASHSCOPE_API_KEY:'fixture'},async(url,options)=>{
    const path=new URL(url).pathname
    const args=options.body && JSON.parse(options.body)
    if (path==='/file.png' || path==='/file.mp4') {
      assert.equal(options.headers,undefined)
      return new Response(Buffer.from(path.endsWith('.png')?'89504e470d0a1a0a':'000000186674797069736f6d','hex'),{headers:{'content-type':'application/octet-stream'}})
    }
    assert.equal(new URL(url).origin,'https://dashscope.aliyuncs.com')
    assert.equal(options.headers.Authorization,'Bearer fixture')
    calls.push({path,args})
    if(path.endsWith('/completions')) {
      assert.equal(args.model,'qwen-plus')
      return Response.json({choices:[{message:{content:args.response_format?'{"title":"竹林","description":"自然光","topics":[]}':'创作方案'}}]})
    }
    if(path.endsWith('/generation')) {
      assert.equal(args.model,'qwen-image-2.0')
      assert.equal(args.parameters.size,'1024*1024')
      return Response.json({output:{choices:[{message:{content:[{image:'https://output.oss-cn-beijing.aliyuncs.com/file.png'}]}}]}})
    }
    if(path.endsWith('/video-synthesis')) {
      assert.equal(options.headers['X-DashScope-Async'],'enable')
      assert.equal(args.model,'wan2.6-t2v')
      assert.equal(args.parameters.size,'720*1280')
      return Response.json({output:{task_id:'provider-id'}})
    }
    assert.equal(path,'/api/v1/tasks/provider-id')
    return Response.json({output:{task_status:'SUCCEEDED',video_url:'https://output.oss-cn-beijing.aliyuncs.com/file.mp4'}})
  })
  let db=createMatrix(root,async()=>{},provider)
  t.after(async()=>{await db.close();await rm(root,{recursive:true,force:true,maxRetries:3})})
  const thread=randomUUID()
  const first={thread,id:randomUUID(),question:'写一版竹林文案'}
  await db.chat(first)
  await db.chat(first)
  await db.chat({thread,id:randomUUID(),question:'换成自然光'})
  assert.deepEqual(calls.at(-1).args.messages.slice(1).map(m=>m.content),['写一版竹林文案','创作方案','换成自然光'])
  assert.equal(calls.length,2)
  for(const mode of ['imageDraft','videoDraft','imageOnly','videoOnly']) {
    db.generations.create({id:randomUUID(),mode,prompt:'自然光',model:mode.startsWith('image')?'qwen-image-2.0':'wan2.6-t2v'})
  }
  await setImmediate()
  await db.close()
  db=createMatrix(root,async()=>{},provider)
  await db.generations.sync()
  assert.equal(db.state().chats.length,2)
  assert.equal(db.state().materials.length,4)
  const draft=db.state().tasks.find(job=>job.mode==='videoDraft')
  assert.equal(draft.copyTitle,'竹林')
  assert.equal(draft.copyBody,'自然光')
  assert.equal(db.state().tasks.find(job=>job.mode==='imageOnly').copyBody,null)
  assert.deepEqual(db.state().tasks.map(job=>job.status),Array(4).fill('ready'))
  assert.equal(db.state().materials.filter(m=>m.title==='竹林').length,2)
})
