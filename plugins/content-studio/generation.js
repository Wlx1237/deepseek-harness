import { draftRequest } from './content-service.js'

const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i

/** Store the remote receipt before polling. An interrupted create needs operator reconciliation. */
export function generationQueue(db, provider, save, signal, limit, readReference) {
  db.exec(`CREATE TABLE IF NOT EXISTS generation(
    id TEXT PRIMARY KEY, owner TEXT NOT NULL, mode TEXT NOT NULL, request TEXT NOT NULL,
    prompt TEXT NOT NULL, created INTEGER NOT NULL, status TEXT NOT NULL, remote TEXT,
    material TEXT REFERENCES material(id), issue TEXT);
    UPDATE generation SET status='uncertain',issue='AI_RECEIPT' WHERE status='submitting';`)
  const active = new Set()
  const columns = db.prepare('PRAGMA table_info(generation)').all().map(column=>column.name)
  if (!columns.includes('thread')) db.exec('ALTER TABLE generation ADD COLUMN thread TEXT')
  if (!columns.includes('provider_result')) db.exec('ALTER TABLE generation ADD COLUMN provider_result TEXT')
  if (!columns.includes('phase')) db.exec('ALTER TABLE generation ADD COLUMN phase TEXT')
  let poll
  let timer
  const status = db.prepare('UPDATE generation SET status=?,issue=? WHERE id=?')
  function list() {
    const owner = provider.identity() || ''
    return db.prepare(`SELECT id,thread,mode,prompt,created,status,material,remote,phase,json_extract(request,'$.reference') AS reference,
      substr(json_extract(provider_result,'$.title'),1,120) AS copyTitle,
      substr(json_extract(provider_result,'$.description'),1,1000) AS copyBody,
      CASE WHEN owner<>? AND status IN ('generating','importFailed') THEN 'AI_RECONNECT' ELSE issue END AS issue
      FROM generation ORDER BY rowid DESC`).all(owner)
  }
  const owned = row => row.owner === provider.identity()
  function create(input) {
    const owner = provider.identity()
    if (!owner) throw new RangeError('AI_KEY')
    const thread = input.thread ?? null
    if (!uuid.test(input.id) || (thread!==null && !uuid.test(thread))) throw new RangeError('AI_INPUT')
    const request = draftRequest(input)
    if (input.reference!=null) request.reference=input.reference
    const encoded = JSON.stringify(request)
    const old = db.prepare('SELECT owner,thread,mode,request FROM generation WHERE id=?').get(input.id)
    if (old) {
      if (!owned(old) || old.thread !== thread || old.mode !== input.mode || old.request !== encoded) throw new RangeError('CONFLICT')
      return {id:input.id}
    }
    if (request.reference!==undefined) request.reference=readReference(request.reference)
    db.prepare("INSERT INTO generation(id,owner,thread,mode,request,prompt,created,status) VALUES(?,?,?,?,?,?,?,'submitting')")
      .run(input.id,owner,thread,input.mode,encoded,request.args.prompt,Date.now())
    const sending = submit(input.id, request)
    active.add(sending)
    sending.then(() => active.delete(sending), () => active.delete(sending))
    return {id:input.id}
  }
  async function submit(id, request) {
    try {
      const report = (phase,copy) => {
        db.prepare("UPDATE generation SET phase=?,provider_result=? WHERE id=? AND status='submitting'")
          .run(phase,copy ? JSON.stringify({title:copy.title,description:copy.description}) : null,id)
      }
      const reply = await provider.create(request, signal, report)
      const remote = typeof reply==='string' ? reply : reply.remote || id
      db.prepare("UPDATE generation SET remote=?,provider_result=?,status='generating' WHERE id=?").run(remote,reply.result ? JSON.stringify(reply.result) : null,id)
    } catch (error) {
      const rejected = ['AI_KEY','AI_REJECTED'].includes(error.message)
      status.run(rejected ? 'failed':'uncertain', rejected ? error.message:'AI_RECEIPT',id)
    }
  }
  async function importMedia(row, result) {
    const video = row.mode.startsWith('video')
    const urls = video ? [result?.videoUrl] : result?.imageUrls
    if (!Array.isArray(urls) || !urls.length || urls.length>9) throw new RangeError('AI_MEDIA')
    const form = new FormData()
    const title = (result.title?.trim?.() || row.prompt).replace(/\s+/g,' ')
    // The publishing editor counts UTF-16 units. Keep whole Unicode characters at the limit.
    const clip = (value, max) => value.slice(0,max).replace(/[\uD800-\uDBFF]$/u,'')
    form.set('title',clip(title,20))
    const tags = Array.isArray(result.topics) ? result.topics.map(t => '#' + String(t).replace(/^#/, '')).join(' ') : ''
    const copy = [result.title && title.length>20 ? title : '',result.description,tags].filter(Boolean).join('\n')
    form.set('body',clip(copy,1000))
    let remaining = limit
    async function append(url, field, kind) {
      const file = await provider.file(url,remaining,signal)
      if (!file.type.startsWith(kind + '/')) throw new RangeError('AI_MEDIA')
      remaining -= file.size
      form.append(field,file,'generated')
    }
    for (const url of urls) await append(url,'media',video ? 'video':'image')
    if (video && result.coverUrl) await append(result.coverUrl,'cover','image')
    await save(form,row.id,row.mode)
  }
  async function refresh() {
    const owner = provider.identity()
    if (!owner || signal.aborted) return
    const rows = db.prepare("SELECT * FROM generation WHERE owner=? AND status='generating' ORDER BY rowid").all(owner)
    for (const row of rows) {
      if (signal.aborted || !owned(row)) return
      try {
        const task = await provider.task(row.remote,signal,row.provider_result && JSON.parse(row.provider_result))
        if (task?.id !== row.remote) throw new RangeError('AI_SERVICE')
        if (task.status === 'failed') status.run('failed','AI_GENERATION',row.id)
        else if (task.status === 'success') {
          try {
            db.prepare("UPDATE generation SET phase='importing' WHERE id=?").run(row.id)
            await importMedia(row,task.response)
          }
          catch (e) {
            if (!signal.aborted) status.run('importFailed',['SIZE','AI_ORIGIN'].includes(e.message) ? e.message:'AI_MEDIA',row.id)
          }
        } else if (task.status === 'generating') status.run('generating',null,row.id)
        else throw new RangeError('AI_SERVICE')
      } catch (e) {
        if (!signal.aborted) status.run('generating',e.message === 'AI_KEY' ? 'AI_KEY':'AI_SYNC',row.id)
      }
    }
  }
  function sync() {
    poll ??= refresh().finally(() => {poll = undefined})
    return poll
  }
  return {
    create, list, sync,
    retry(id) {
      const row = db.prepare('SELECT owner,status FROM generation WHERE id=?').get(id)
      if (!row || !owned(row) || row.status !== 'importFailed') throw new RangeError('AI_INPUT')
      status.run('generating',null,id)
    },
    start() {
      timer ??= setInterval(() => { void sync().catch(() => {}) }, 8000)
      timer.unref()
      return sync()
    },
    async close() { clearInterval(timer); await Promise.allSettled([...active,poll]) },
  }
}
