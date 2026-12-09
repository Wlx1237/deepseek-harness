import { existsSync,readFileSync } from 'node:fs'
import { join } from 'node:path'
import { openLibrary,uploadLimit } from '@yingmeng/media-library'
import { contentProvider } from './content-service.js'
import { generationQueue } from './generation.js'
const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i

export function createStudio(directory,provider) {
  if (!provider) {
    const settings = join(directory,'model-source.json')
    const agentFile = existsSync(settings) && JSON.parse(readFileSync(settings,'utf8')).agentEnvFile
    provider = contentProvider({...process.env,YM_AGENT_ENV_FILE:process.env.YM_AGENT_ENV_FILE || agentFile})
  }
  const library=openLibrary(directory,'generation.lock.sqlite')
  const {db}=library
  const lifetime=new AbortController()
  try {
    const generations=generationQueue(db,provider,(form,id,mode)=>library.addMaterial(form,{mode,commit(material){
      if (!db.prepare("UPDATE generation SET material=?,status='ready',issue=NULL WHERE id=? AND status='generating' AND material IS NULL").run(material,id).changes)throw new RangeError('CONFLICT')
    }}),lifetime.signal,uploadLimit)
    db.exec('CREATE TABLE IF NOT EXISTS studio_chat(id TEXT PRIMARY KEY, thread TEXT NOT NULL, question TEXT NOT NULL, answer TEXT NOT NULL)')
    if (!db.prepare('PRAGMA table_info(studio_chat)').all().some(c=>c.name==='created')) db.exec('ALTER TABLE studio_chat ADD COLUMN created INTEGER')
    const chatRows = () => db.prepare('SELECT * FROM studio_chat ORDER BY rowid DESC LIMIT 40').all().reverse()
    const replying = new Set()
    const service = {
      generations,
      models: () => provider.models(lifetime.signal),
      connectContent: key => provider.connect(key,lifetime.signal),
      async chat({id,thread,question}) {
        if (!uuid.test(id) || !uuid.test(thread) || typeof question!=='string' || !question.trim() || question.length>2000) throw new RangeError('AI_INPUT')
        const existing=db.prepare('SELECT * FROM studio_chat WHERE id=?').get(id)
        if (existing) {
          if (existing.thread!==thread || existing.question!==question) throw new RangeError('CONFLICT')
          return {answer:existing.answer}
        }
        if (!provider.chat) throw new RangeError('AI_CHAT_CONFIG')
        if (replying.has(thread)) throw new RangeError('BUSY')
        const created=Date.now()
        replying.add(thread)
        try {
          const previous=db.prepare('SELECT question,answer FROM studio_chat WHERE thread=? ORDER BY rowid DESC LIMIT 8').all(thread).reverse()
          const messages=previous.flatMap(row=>[{role:'user',content:row.question},{role:'assistant',content:row.answer}])
          const answer=await provider.chat([...messages,{role:'user',content:question}],lifetime.signal)
          lifetime.signal.throwIfAborted()
          db.prepare('INSERT INTO studio_chat(id,thread,question,answer,created) VALUES(?,?,?,?,?)').run(id,thread,question,answer,created)
          return {answer}
        } finally { replying.delete(thread) }
      },
      state: () => ({content:provider.info(),chats:chatRows(),tasks:generations.list(),materials:library.materials().filter(item=>item.sourceMode)}),
      editCopy({id,title,body,original}){
        if(typeof title!=='string' || !title.trim() || title.trim().length>20 || typeof body!=='string' || body.length>1000 ||
          typeof original?.title!=='string' || typeof original.body!=='string' || !uuid.test(id))throw new RangeError('MEDIA')
        if(!db.prepare('UPDATE material SET title=?,body=? WHERE id=? AND source_mode IS NOT NULL AND title=? AND body=?')
          .run(title.trim(),body,id,original.title,original.body).changes)throw new RangeError('EDIT_CONFLICT')
        return {id}
      },
      asset:library.asset,
      start:()=>generations.start(),
      async close(){lifetime.abort();try {await generations.close()} finally {library.close()}}
    }
    return service
  } catch(e){library.close();throw e}
}
