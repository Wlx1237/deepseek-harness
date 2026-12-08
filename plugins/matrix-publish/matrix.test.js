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
