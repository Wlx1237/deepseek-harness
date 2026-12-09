import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { createMatrix } from './matrix.js'

const directory = () => mkdtemp(join(tmpdir(),'harness-matrix-'))

async function material(service,kind) {
  const form = new FormData()
  form.set('title',kind)
  form.set('body','Existing content')
  form.append('media',new File(['media'],kind,{type:kind==='video'?'video/mp4':'image/png'}))
  return service.addMaterial(form)
}

test('a fresh profile sends only the selected material and account pairs after confirmation',async t => {
  const root = await directory()
  const received = []
  const service = createMatrix(root,async (target,files) => {
    received.push([target.title,target.platform,target.id,files[0].mime])
    return target.platform === 'KWAI' ? {success:true} : {success:true,workId:'receipt'}
  })
  t.after(async () => { await service.close(); await rm(root,{recursive:true,force:true,maxRetries:3}) })
  assert.deepEqual(service.state().accounts,[])
  assert.deepEqual(service.state().materials,[])
  const id = randomUUID()
  const kuai = randomUUID()
  const space = service.createSpace('North')
  service.saveAccount('xhs',id,'same-uid','Shop',space)
  service.saveAccount('KWAI',kuai,'same-uid','Shop')
  assert.equal(service.account(id).space,space)
  assert.throws(() => service.saveAccount('xhs',randomUUID(),'same-uid','Duplicate'),/DUPLICATE/)
  assert.throws(() => service.saveAccount('douyin',id,'same-uid','Wrong platform'),/IDENTITY/)
  const image = await material(service,'image')
  const video = await material(service,'video')
  const batch = randomUUID()
  const pairs = [[image,id],[image,kuai],[video,kuai]]
  service.prepare(batch,pairs)
  service.prepare(batch,pairs)
  assert.deepEqual(received,[])
  await Promise.all([service.confirm(batch),service.confirm(batch)])
  assert.deepEqual(received,[['image','xhs',id,'image/png'],['image','KWAI',kuai,'image/png'],['video','KWAI',kuai,'video/mp4']])
  assert.deepEqual(service.detail(batch).targets.map(t => [t.state,t.work]),[['sent','receipt'],['sent',null],['sent',null]])
  const next = randomUUID()
  service.prepare(next,[[image,id]])
  service.disconnect(id)
  await service.confirm(next)
  assert.equal(service.detail(next).targets[0].state,'removed')
  assert.equal(received.length,3)
  assert.equal(service.detail(batch).targets[0].name,'Shop')
})

test('edited publications snapshot text and replace only reviewed targets once',async t=>{
  const root=await directory()
  const sends=[]
  const service=createMatrix(root,async target=>{
    sends.push([target.title,target.body,target.id])
    return sends.length<=2 ? {success:false} : {success:true}
  })
  t.after(async()=>{await service.close();await rm(root,{recursive:true,force:true,maxRetries:3})})
  const a=randomUUID(), b=randomUUID(), originalPlan=randomUUID(), id=randomUUID()
  service.saveAccount('douyin',a,'first','Creator A')
  service.saveAccount('wxSph',b,'second','Creator B')
  const video=await material(service,'video')
  service.prepare(originalPlan,[[video,a],[video,b]])
  const original={title:'video',body:'Existing content'}
  const saved={material:video,title:'Revised title',body:'New caption',original}
  service.editPost(saved)
  await service.confirm(originalPlan)
  assert.deepEqual(sends.map(row=>row.slice(0,2)),[[original.title,original.body],[original.title,original.body]])
  const args={...saved,original:{title:saved.title,body:saved.body},source:originalPlan,id,targets:[{account:a,attempt:0}]}
  assert.throws(()=>service.editPost(args),/CONFLICT/)
  assert.throws(()=>service.detail(id),/PLAN/)
  args.targets[0].verifiedMissing=true
  service.editPost(args)
  service.editPost(args)
  await service.confirm(id)
  assert.deepEqual(sends.at(-1),[saved.title,saved.body,a])
  assert.equal(sends.length,3)
  assert.deepEqual(service.detail(originalPlan).targets.map(x=>x.state),['replaced','check'])
  const retry={id:originalPlan,material:video,account:b,attempt:0}
  assert.throws(()=>service.retryTarget(retry),/CONFLICT/)
  await service.retryTarget({...retry,verifiedMissing:true})
  assert.throws(()=>service.retryTarget({...retry,verifiedMissing:true}),/CONFLICT/)
  assert.deepEqual(sends.at(-1),[original.title,original.body,b])
  assert.throws(()=>service.editPost({...saved,title:'Another title'}),/EDIT_CONFLICT/)
  assert.throws(()=>service.editPost({...saved,title:'   '}),/MEDIA/)
})

test('existing accounts and batch history survive migration and interrupted submissions require review',async t => {
  const root = await directory()
  const db = new DatabaseSync(join(root,'matrix.sqlite'))
  db.exec(`CREATE TABLE account(id TEXT PRIMARY KEY, uid TEXT UNIQUE NOT NULL,name TEXT NOT NULL);
    CREATE TABLE material(id TEXT PRIMARY KEY,title TEXT,body TEXT,kind TEXT);
    CREATE TABLE plan(id TEXT PRIMARY KEY,confirmed INTEGER);
    CREATE TABLE target(plan TEXT REFERENCES plan(id),material TEXT REFERENCES material(id),account TEXT REFERENCES account(id),state TEXT,work TEXT);
    INSERT INTO account VALUES ('existing','user','Original');
    INSERT INTO material VALUES ('m','Title','Body','image');
    INSERT INTO plan VALUES ('p',1);
    INSERT INTO target VALUES ('p','m','existing','sending',NULL);`)
  db.close()
  const service = createMatrix(root,() => assert.fail('unexpected submission'))
  t.after(async () => { await service.close(); await rm(root,{recursive:true,force:true,maxRetries:3}) })
  await service.start()
  assert.equal(service.account('existing').platform,'xhs')
  assert.equal(service.account('existing').space,'default')
  assert.equal(service.detail('p').targets[0].state,'check')
})

test('editing a video cover preserves the exact files of every prepared batch',async t=>{
  const root=await directory()
  const deliveries=[]
  const service=createMatrix(root,async (target,files)=>{
    deliveries.push(files.map(f=>Buffer.from(f.bytes).toString('hex')))
    return {success:true,workId:'fixture'}
  })
  t.after(async()=>{await service.close();await rm(root,{recursive:true,force:true,maxRetries:3})})
  const account=randomUUID(),before=randomUUID(),after=randomUUID()
  service.saveAccount('douyin',account,'creator','Creator')
  const video=await material(service,'video')
  const original={title:'video',body:'Existing content',coverPosition:null}
  service.prepare(before,[[video,account]])
  const bytes=Buffer.from('ffd8ff01ffd9','hex')
  const changes={material:video,...original,original,cover:'data:image/jpeg;base64,'+bytes.toString('base64')}
  const saved=service.editPost(changes)
  assert.equal(saved.coverPosition,1)
  assert.throws(()=>service.editPost(changes),/EDIT_CONFLICT/)
  service.prepare(after,[[video,account]])
  assert.equal(service.detail(before).targets[0].coverPosition,null)
  assert.equal(service.detail(after).targets[0].coverPosition,1)
  assert.equal(service.state().materials[0].media.length,2)
  await service.confirm(before)
  await service.confirm(after)
  const media=Buffer.from('media').toString('hex')
  assert.deepEqual(deliveries,[[media],[media,bytes.toString('hex')]])
})
