import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { platforms, requirePlatform } from './platforms.js'
import { contentProvider } from './content-service.js'
import { generationQueue } from './generation.js'

export const uploadLimit = 48 * 1024 * 1024
const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i
const types = new Map([['image/jpeg', 'jpg'], ['image/png', 'png'], ['image/webp', 'webp'], ['video/mp4', 'mp4'], ['video/quicktime', 'mov']])

/** A profile owns one durable queue. An exclusive SQLite lock prevents a second Host from recovering live tasks. */
export function createMatrix(directory, submit, provider) {
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  if (!provider) {
    const settings = join(directory,'model-source.json')
    const agentFile = existsSync(settings) && JSON.parse(readFileSync(settings,'utf8')).agentEnvFile
    provider = contentProvider({...process.env,YM_AGENT_ENV_FILE:process.env.YM_AGENT_ENV_FILE || agentFile})
  }
  const lock = new DatabaseSync(join(directory, 'host.lock.sqlite'))
  let db
  try {
    lock.exec('BEGIN EXCLUSIVE')
    db = new DatabaseSync(join(directory, 'matrix.sqlite'))
    // Rebuild the original UID-only table before enabling foreign keys on this connection.
    const columns = db.prepare('PRAGMA table_info(account)').all()
    db.exec('PRAGMA foreign_keys=OFF; BEGIN IMMEDIATE')
    if (columns.length && !columns.some(c => c.name === 'platform')) {
      db.exec('CREATE TEMP TABLE legacy_account AS SELECT id,uid,name FROM account; DROP TABLE account')
    }
    db.exec(`CREATE TABLE IF NOT EXISTS account(id TEXT PRIMARY KEY, uid TEXT NOT NULL, name TEXT NOT NULL,
      platform TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'unknown');
      CREATE UNIQUE INDEX IF NOT EXISTS account_identity ON account(platform,uid) WHERE active=1;`)
    if (columns.length && !columns.some(c => c.name === 'platform')) {
      db.prepare(`INSERT INTO account(id,uid,name,platform)
        SELECT id,uid,name,'xhs' FROM legacy_account`).run()
    }
    if (db.prepare('PRAGMA foreign_key_check').get()) throw new Error('Invalid matrix account references')
    db.exec('COMMIT')
    db.exec(`
      PRAGMA foreign_keys=ON;
      CREATE TABLE IF NOT EXISTS space(id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE);
      INSERT OR IGNORE INTO space VALUES ('default','');
      CREATE TABLE IF NOT EXISTS material(id TEXT PRIMARY KEY, title TEXT NOT NULL, body TEXT NOT NULL, kind TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS asset(material TEXT REFERENCES material(id), position INTEGER, mime TEXT, name TEXT, bytes BLOB, PRIMARY KEY(material,position));
      CREATE TABLE IF NOT EXISTS plan(id TEXT PRIMARY KEY, confirmed INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS target(plan TEXT REFERENCES plan(id), material TEXT REFERENCES material(id), account TEXT REFERENCES account(id),
        state TEXT NOT NULL, work TEXT, PRIMARY KEY(plan, material, account));
      UPDATE target SET state='check' WHERE state='sending';
    `)
    if (!db.prepare('PRAGMA table_info(account)').all().some(c => c.name === 'space')) {
      db.exec("ALTER TABLE account ADD COLUMN space TEXT NOT NULL DEFAULT 'default'")
    }
    if (!db.prepare('PRAGMA table_info(material)').all().some(field=>field.name==='created')) db.exec('ALTER TABLE material ADD COLUMN created INTEGER')
    if (!db.prepare('PRAGMA table_info(plan)').all().some(field=>field.name==='created')) db.exec('ALTER TABLE plan ADD COLUMN created INTEGER')
    const accountFields = db.prepare('PRAGMA table_info(account)').all().map(c => c.name)
    if (!accountFields.includes('avatar')) db.exec('ALTER TABLE account ADD COLUMN avatar TEXT')
    if (!accountFields.includes('fans')) db.exec('ALTER TABLE account ADD COLUMN fans INTEGER')
    if (!db.prepare('PRAGMA table_info(target)').all().some(c => c.name === 'message')) {
      db.exec('ALTER TABLE target ADD COLUMN message TEXT')
    }
    if (!db.prepare('PRAGMA table_info(target)').all().some(c => c.name === 'attempt')) {
      db.exec('ALTER TABLE target ADD COLUMN attempt INTEGER NOT NULL DEFAULT 0')
    }
    db.exec(`CREATE TABLE IF NOT EXISTS plan_copy(plan TEXT REFERENCES plan(id),material TEXT REFERENCES material(id),
      title TEXT NOT NULL,body TEXT NOT NULL,PRIMARY KEY(plan,material))`)
    if (!db.prepare('PRAGMA table_info(material)').all().some(c=>c.name==='cover_position')) {
      db.exec(`BEGIN; ALTER TABLE material ADD COLUMN cover_position INTEGER;
        UPDATE material SET cover_position=(SELECT min(position) FROM asset WHERE asset.material=material.id AND mime LIKE 'image/%') WHERE kind='video'; COMMIT`)
    }
    if (!db.prepare('PRAGMA table_info(plan_copy)').all().some(c=>c.name==='cover_position')) {
      db.exec(`BEGIN; ALTER TABLE plan_copy ADD COLUMN cover_position INTEGER;
        UPDATE plan_copy SET cover_position=(SELECT cover_position FROM material WHERE id=plan_copy.material); COMMIT`)
    }
    db.exec(`INSERT OR IGNORE INTO plan_copy(plan,material,title,body,cover_position)
      SELECT DISTINCT t.plan,m.id,m.title,m.body,m.cover_position FROM target t JOIN material m ON m.id=t.material`)
  } catch (error) {
    db?.close()
    lock.close()
    throw error
  }
  const lifetime = new AbortController()
  let running
  const accounts = () => db.prepare('SELECT id,uid,name,platform,status,space,avatar,fans FROM account WHERE active=1 ORDER BY rowid').all()
  const spaces = () => db.prepare('SELECT * FROM space ORDER BY rowid').all()
  const materials = () => {
    const rows = db.prepare('SELECT id,title,body,kind,created,cover_position AS coverPosition FROM material ORDER BY rowid DESC').all()
    const assets = db.prepare('SELECT position,mime,length(bytes) AS size FROM asset WHERE material=? AND (?=\'image\' OR position=0 OR position=?) ORDER BY position')
    return rows.map(row=>{
      const media=assets.all(row.id,row.kind,row.coverPosition)
      return {...row,media,bytes:media.reduce((sum,item)=>sum+item.size,0)}
    })
  }
  function detail(id) {
    const plan = db.prepare('SELECT id,confirmed,created FROM plan WHERE id=?').get(id)
    if (!plan) throw new RangeError('PLAN')
    return { ...plan, targets: db.prepare(`SELECT m.id AS material,c.title,c.body,m.kind,c.cover_position AS coverPosition,a.id AS account,a.platform,a.name,a.uid,t.state,t.work,t.message,t.attempt FROM target t
      JOIN plan_copy c ON c.plan=t.plan AND c.material=t.material
      JOIN account a ON a.id=t.account JOIN material m ON m.id=t.material WHERE t.plan=? ORDER BY t.rowid`).all(id) }
  }
  function transaction(fn) {
    if (db.isTransaction) return fn()
    db.exec('BEGIN IMMEDIATE')
    try { const result = fn(); db.exec('COMMIT'); return result }
    catch (error) { db.exec('ROLLBACK'); throw error }
  }
  async function drain() {
    while (!lifetime.signal.aborted) {
      const next = db.prepare(`SELECT t.rowid AS task,t.material,c.title,c.body,m.kind,c.cover_position AS coverPosition,a.id,a.uid,a.platform
        FROM target t JOIN plan p ON p.id=t.plan JOIN account a ON a.id=t.account JOIN material m ON m.id=t.material
        JOIN plan_copy c ON c.plan=t.plan AND c.material=t.material
        WHERE p.confirmed=1 AND a.active=1 AND t.state='waiting' ORDER BY t.rowid LIMIT 1`).get()
      if (!next) return
      db.prepare("UPDATE target SET state='sending',message=NULL WHERE rowid=?").run(next.task)
      let state = 'check'
      let work = null
      let message = null
      try {
        if (requirePlatform(next.platform).kinds.includes(next.kind)) {
          const files = db.prepare("SELECT mime,name,bytes FROM asset WHERE material=? AND (?='image' OR position=0 OR position=?) ORDER BY position").all(next.material,next.kind,next.coverPosition)
          const progress = text => db.prepare('UPDATE target SET message=? WHERE rowid=?').run(text,next.task)
          const result = await submit(next, files, lifetime.signal, progress)
          if (typeof result.message==='string' && /^[\u3400-\u9fff]/.test(result.message)) message=result.message.split('\n')[0].slice(0,320)
          if (result.loginRequired) state = 'login'
          else if (result.notSubmitted) state = 'unsent'
          else if (result.success === true && (next.platform !== 'xhs' || (typeof result.workId === 'string' && /^[\w-]+$/.test(result.workId)))) {
            state = 'sent'
            if (typeof result.workId === 'string' && /^[\w-]+$/.test(result.workId)) work = result.workId
          }
        }
      } catch (error) {
        // Only operator-facing messages from the creator adapters belong in batch history.
        if (/^[\u3400-\u9fff]/.test(error.message ?? '')) message = error.message.split('\n')[0].slice(0,320)
      }
      db.prepare('UPDATE target SET state=?, work=?, message=? WHERE rowid=?').run(state, work, message, next.task)
    }
  }
  function kick() {
    running ??= Promise.resolve().then(drain).finally(() => { running = undefined })
    return running
  }
  function prepare(id, pairs) {
    if (!uuid.test(id) || !Array.isArray(pairs) || !pairs.length || pairs.length > 100) throw new RangeError('SELECTION')
    const insert = db.prepare("INSERT INTO target(plan,material,account,state) VALUES (?,?,?,'waiting')")
    const validAccounts = new Map(accounts().map(a => [a.id,a]))
    const validMaterials = new Map(materials().map(m => [m.id,m]))
    for (const pair of pairs) {
      if (!Array.isArray(pair) || pair.length !== 2) throw new RangeError('SELECTION')
      const material = validMaterials.get(pair[0])
      const account = validAccounts.get(pair[1])
      if (!account || !material) throw new RangeError('SELECTION')
      if (!requirePlatform(account.platform).kinds.includes(material.kind)) throw new RangeError('KIND')
      if (account.platform !== 'xhs' && material.bytes > 45 * 1024 * 1024) throw new RangeError('CREATOR_SIZE')
    }
    if (new Set(pairs.map(p => JSON.stringify(p))).size !== pairs.length) throw new RangeError('SELECTION')
    const existing = db.prepare('SELECT id FROM plan WHERE id=?').get(id)
    if (existing) {
      const rows = db.prepare('SELECT material,account FROM target WHERE plan=? ORDER BY rowid').all(id)
      if (JSON.stringify(rows.map(r => [r.material,r.account])) !== JSON.stringify(pairs)) throw new RangeError('CONFLICT')
    } else transaction(() => {
      db.prepare('INSERT INTO plan(id,created) VALUES (?,?)').run(id,Date.now())
      for (const [material, account] of pairs) insert.run(id, material, account)
      db.prepare(`INSERT INTO plan_copy(plan,material,title,body,cover_position) SELECT DISTINCT t.plan,m.id,m.title,m.body,m.cover_position FROM target t
        JOIN material m ON m.id=t.material WHERE t.plan=?`).run(id)
    })
    return detail(id)
  }
  const generations = generationQueue(db, provider, (form, job) => service.addMaterial(form, job), lifetime.signal, uploadLimit)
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
    state: () => ({ platforms, content:provider.info(), chats:chatRows(), tasks:generations.list(), spaces:spaces(), accounts: accounts(), materials: materials(), plans: db.prepare('SELECT id FROM plan ORDER BY rowid DESC').all().map(p => detail(p.id)) }),
    createSpace(name) {
      if (typeof name !== 'string' || !name.trim() || name.trim().length > 48) throw new RangeError('SPACE')
      if (db.prepare('SELECT id FROM space WHERE name=?').get(name.trim())) throw new RangeError('SPACE')
      const id = randomUUID()
      db.prepare('INSERT INTO space VALUES (?,?)').run(id,name.trim())
      return id
    },
    requireSpace(id) {
      if (typeof id !== 'string' || !db.prepare('SELECT id FROM space WHERE id=?').get(id)) throw new RangeError('SPACE')
      return id
    },
    asset: (id, index) => db.prepare('SELECT mime,bytes FROM asset WHERE material=? AND position=?').get(id, index),
    account: id => db.prepare('SELECT * FROM account WHERE id=? AND active=1').get(id),
    saveAccount(platform, id, uid, name, space='default', profile={}) {
      requirePlatform(platform)
      this.requireSpace(space)
      if (!uuid.test(id) || typeof uid !== 'string' || !uid.trim() || typeof name !== 'string') throw new RangeError('IDENTITY')
      const known = db.prepare('SELECT id FROM account WHERE active=1 AND platform=? AND uid=?').get(platform,uid)
      if (known && known.id !== id) throw new RangeError('DUPLICATE')
      const old = db.prepare('SELECT * FROM account WHERE id=?').get(id)
      if (old && (!old.active || old.platform !== platform || old.uid !== uid)) throw new RangeError('IDENTITY')
      const avatar = typeof profile.avatar === 'string' && profile.avatar.startsWith('https://') ? profile.avatar : null
      const fans = Number.isSafeInteger(profile.fans) && profile.fans >= 0 ? profile.fans : null
      db.prepare(`INSERT INTO account(id,uid,name,platform,space,status,avatar,fans) VALUES (?,?,?,?,?,'online',?,?)
        ON CONFLICT(id) DO UPDATE SET name=excluded.name,status='online',avatar=COALESCE(excluded.avatar,account.avatar),
        fans=COALESCE(excluded.fans,account.fans)`).run(id,uid,name,platform,space,avatar,fans)
    },
    setStatus(id, status) {
      if (!['online','offline','unknown'].includes(status)) throw new RangeError('IDENTITY')
      db.prepare('UPDATE account SET status=? WHERE id=? AND active=1').run(status,id)
    },
    disconnect(id) {
      transaction(() => {
        if (!this.account(id)) throw new RangeError('IDENTITY')
        if (db.prepare("SELECT 1 FROM target WHERE account=? AND state='sending'").get(id)) throw new RangeError('BUSY')
        db.prepare('UPDATE account SET active=0 WHERE id=?').run(id)
        db.prepare("UPDATE target SET state='removed' WHERE account=? AND state IN ('waiting','login','unsent')").run(id)
      })
    },
    async addMaterial(form, job) {
      const title = form.get('title')?.trim?.()
      const body = form.get('body')?.trim?.()
      const files = form.getAll('media')
      const cover = form.get('cover')
      const video = files.length === 1 && files[0].type?.startsWith('video/')
      if (!title || title.length > 20 || typeof body !== 'string' || body.length > 1000 || !files.length || files.length > 9 ||
        files.some(f => !types.has(f.type) || !f.size || (!video && !f.type.startsWith('image/'))) ||
        (cover && (!video || !types.has(cover.type) || !cover.type.startsWith('image/') || !cover.size))) throw new RangeError('MEDIA')
      const all = cover ? [...files, cover] : files
      if (all.reduce((size,f) => size + f.size, 0) > uploadLimit) throw new RangeError('SIZE')
      const bytes = await Promise.all(all.map(f => f.arrayBuffer()))
      const id = randomUUID()
      transaction(() => {
        db.prepare('INSERT INTO material(id,title,body,kind,cover_position,created) VALUES (?,?,?,?,?,?)').run(id,title,body,video ? 'video' : 'image',cover?1:null,Date.now())
        const put = db.prepare('INSERT INTO asset VALUES (?,?,?,?,?)')
        all.forEach((f,i) => put.run(id,i,f.type,'media-' + i + '.' + types.get(f.type),new Uint8Array(bytes[i])))
        if (job && !db.prepare("UPDATE generation SET material=?,status='ready',issue=NULL WHERE id=? AND status='generating' AND material IS NULL").run(id,job).changes) throw new RangeError('CONFLICT')
      })
      return id
    },
    catalog: () => ({accounts:accounts(),materials:materials()}),
    prepare,
    detail,
    editPost({material,title,body,original,id,targets,source,cover,coverPosition}) {
      if (typeof material!=='string' || typeof title!=='string' || !title.trim() || title.trim().length>20 ||
        typeof body!=='string' || body.length>1000 || typeof original?.title!=='string' || typeof original.body!=='string') throw new RangeError('MEDIA')
      title=title.trim()
      if (id!==undefined && (!uuid.test(id) || !Array.isArray(targets) || !targets.length || targets.length>100)) throw new RangeError('SELECTION')
      return transaction(()=>{
        if (id && db.prepare('SELECT 1 FROM plan WHERE id=?').get(id)) {
          const old=detail(id)
          if (!old.confirmed || old.targets.length!==targets.length || old.targets.some((r,i)=>r.material!==material || r.title!==title || r.body!==body || r.account!==targets[i].account)) throw new RangeError('CONFLICT')
          return {id}
        }
        const current=db.prepare('SELECT kind,cover_position FROM material WHERE id=?').get(material)
        if (!current || (Object.hasOwn(original,'coverPosition') && current.cover_position!==original.coverPosition)) throw new RangeError('EDIT_CONFLICT')
        let position=current.cover_position
        if (cover!==undefined) {
          if (current.kind!=='video' || typeof cover!=='string' || cover.length>1500000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(cover)) throw new RangeError('MEDIA')
          const bytes=Buffer.from(cover.slice(23),'base64')
          if (bytes.length<4 || bytes[0]!==255 || bytes[1]!==216 || bytes.at(-2)!==255 || bytes.at(-1)!==217) throw new RangeError('MEDIA')
          const video=db.prepare('SELECT length(bytes) AS size FROM asset WHERE material=? AND position=0').get(material)
          if (!video || video.size+bytes.length>uploadLimit) throw new RangeError('SIZE')
          position=db.prepare('SELECT max(position)+1 AS pos FROM asset WHERE material=?').get(material).pos
          db.prepare('INSERT INTO asset VALUES (?,?,?,?,?)').run(material,position,'image/jpeg','cover.jpg',bytes)
        } else if (coverPosition!==undefined && coverPosition!==position) {
          if (current.kind!=='video' || (coverPosition!==null && (!Number.isSafeInteger(coverPosition) ||
            !db.prepare("SELECT 1 FROM asset WHERE material=? AND position=? AND mime LIKE 'image/%'").get(material,coverPosition)))) throw new RangeError('MEDIA')
          position=coverPosition
        }
        const saved=db.prepare('UPDATE material SET title=?,body=?,cover_position=? WHERE id=? AND title=? AND body=?')
          .run(title,body,position,material,original.title,original.body)
        if (!saved.changes) throw new RangeError('EDIT_CONFLICT')
        if (!id) return {material,coverPosition:position}
        const pairs=targets.map(row=>[material,row?.account])
        prepare(id,pairs)
        if (source) {
          const previous=detail(source)
          const replace=db.prepare("UPDATE target SET state='replaced',message=NULL WHERE plan=? AND account=? AND material=?")
          for (const target of targets) {
            const row=previous.targets.find(r=>r.account===target.account && r.material===material)
            if (!row || row.attempt!==target.attempt || !(previous.confirmed ? ['login','unsent'].includes(row.state) || (row.state==='check' && target.verifiedMissing===true) : row.state==='waiting')) throw new RangeError('CONFLICT')
            replace.run(source,row.account,material)
          }
        }
        db.prepare('UPDATE plan SET confirmed=1 WHERE id=?').run(id)
        return {id}
      })
    },
    confirm(id) {
      detail(id)
      db.prepare('UPDATE plan SET confirmed=1 WHERE id=?').run(id)
      return kick()
    },
    retryTarget({id,material,account,attempt,verifiedMissing}) {
      if (![id,material,account].every(value=>typeof value==='string') || !Number.isSafeInteger(attempt) || attempt<0) throw new RangeError('SELECTION')
      const changed=db.prepare(`UPDATE target SET state='waiting',message=NULL,attempt=attempt+1
        WHERE plan=? AND material=? AND account=? AND attempt=? AND work IS NULL
        AND (state IN ('login','unsent') OR (state='check' AND ?=1))
        AND EXISTS (SELECT 1 FROM plan WHERE id=target.plan AND confirmed=1)
        AND EXISTS (SELECT 1 FROM account WHERE id=target.account AND active=1)`)
        .run(id,material,account,attempt,verifiedMissing===true?1:0).changes
      if (!changed) throw new RangeError('CONFLICT')
      return kick()
    },
    start: () => Promise.all([kick(),generations.start()]),
    async close() { lifetime.abort(); try { await Promise.allSettled([running,generations.close()]) } finally { db.close(); lock.close() } },
  }
  return service
}
