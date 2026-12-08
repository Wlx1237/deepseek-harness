import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

export const uploadLimit = 48 * 1024 * 1024
const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i
const types = new Map([['image/jpeg', 'jpg'], ['image/png', 'png'], ['image/webp', 'webp'], ['video/mp4', 'mp4'], ['video/quicktime', 'mov']])

/** A profile owns one durable queue. An exclusive SQLite lock prevents a second Host from recovering live tasks. */
export function createMatrix(directory, trial, submit) {
  mkdirSync(directory, { recursive: true, mode: 0o700 })
  const lock = new DatabaseSync(join(directory, 'host.lock.sqlite'))
  let db
  try {
    lock.exec('BEGIN EXCLUSIVE')
    db = new DatabaseSync(join(directory, 'matrix.sqlite'))
    db.exec(`
      PRAGMA foreign_keys=ON;
      CREATE TABLE IF NOT EXISTS account(id TEXT PRIMARY KEY, uid TEXT UNIQUE NOT NULL, name TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS material(id TEXT PRIMARY KEY, title TEXT NOT NULL, body TEXT NOT NULL, kind TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS asset(material TEXT REFERENCES material(id), position INTEGER, mime TEXT, name TEXT, bytes BLOB, PRIMARY KEY(material,position));
      CREATE TABLE IF NOT EXISTS plan(id TEXT PRIMARY KEY, confirmed INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS target(plan TEXT REFERENCES plan(id), material TEXT REFERENCES material(id), account TEXT REFERENCES account(id),
        state TEXT NOT NULL, work TEXT, PRIMARY KEY(plan, material, account));
      UPDATE target SET state='check' WHERE state='sending';
    `)
    if (trial && !db.prepare('SELECT id FROM account LIMIT 1').get()) {
      db.exec(`BEGIN;
        INSERT INTO account VALUES ('hz','trial-hz','杭州门店'),('nb','trial-nb','宁波门店');
        INSERT INTO material VALUES ('spring','春季上新图文','春日门店新品试吃记录。','image'),('visit','周末探店视频','带你逛一圈杭州门店。','video');
        COMMIT;`)
    }
  } catch (error) {
    db?.close()
    lock.close()
    throw error
  }
  const lifetime = new AbortController()
  let running
  const accounts = () => db.prepare('SELECT id, uid, name FROM account ORDER BY rowid').all()
  const materials = () => {
    const rows = db.prepare('SELECT id,title,body,kind FROM material ORDER BY rowid DESC').all()
    const assets = db.prepare('SELECT position,mime FROM asset WHERE material=? ORDER BY position')
    return rows.map(row => ({ ...row, media: assets.all(row.id) }))
  }
  function detail(id) {
    const plan = db.prepare('SELECT id,confirmed FROM plan WHERE id=?').get(id)
    if (!plan) throw new RangeError('PLAN')
    return { ...plan, targets: db.prepare(`SELECT m.id AS material,m.title,m.body,m.kind,a.name,a.uid,t.state,t.work FROM target t
      JOIN account a ON a.id=t.account JOIN material m ON m.id=t.material WHERE t.plan=? ORDER BY t.rowid`).all(id) }
  }
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE')
    try { const result = fn(); db.exec('COMMIT'); return result }
    catch (error) { db.exec('ROLLBACK'); throw error }
  }
  async function drain() {
    while (!lifetime.signal.aborted) {
      const next = db.prepare(`SELECT t.rowid AS task,t.material,m.title,m.body,m.kind,a.id,a.uid
        FROM target t JOIN plan p ON p.id=t.plan JOIN account a ON a.id=t.account JOIN material m ON m.id=t.material
        WHERE p.confirmed=1 AND t.state='waiting' ORDER BY t.rowid LIMIT 1`).get()
      if (!next) return
      db.prepare("UPDATE target SET state='sending' WHERE rowid=?").run(next.task)
      let state = 'check'
      let work = null
      try {
        if (trial) state = 'simulated'
        else {
          const files = db.prepare('SELECT mime,name,bytes FROM asset WHERE material=? ORDER BY position').all(next.material)
          const result = await submit(next, files, lifetime.signal)
          if (result.loginRequired) state = 'login'
          else if (result.success === true && typeof result.workId === 'string' && /^[\w-]+$/.test(result.workId)) {
            state = 'sent'
            work = result.workId
          }
        }
      } catch {
        // Submission may already have reached Xiaohongshu. Retain the target for reconciliation.
      }
      db.prepare('UPDATE target SET state=?, work=? WHERE rowid=?').run(state, work, next.task)
    }
  }
  function kick() {
    running ??= Promise.resolve().then(drain).finally(() => { running = undefined })
    return running
  }
  function prepare(id, pairs) {
    if (!uuid.test(id) || !Array.isArray(pairs) || !pairs.length || pairs.length > 100) throw new RangeError('SELECTION')
    const insert = db.prepare("INSERT INTO target(plan,material,account,state) VALUES (?,?,?,'waiting')")
    const validAccounts = new Set(accounts().map(a => a.id))
    const validMaterials = new Set(materials().map(m => m.id))
    if (!pairs.every(p => Array.isArray(p) && p.length === 2 && validMaterials.has(p[0]) && validAccounts.has(p[1])) ||
      new Set(pairs.map(p => JSON.stringify(p))).size !== pairs.length) throw new RangeError('SELECTION')
    const existing = db.prepare('SELECT id FROM plan WHERE id=?').get(id)
    if (existing) {
      const rows = db.prepare('SELECT material,account FROM target WHERE plan=? ORDER BY rowid').all(id)
      if (JSON.stringify(rows.map(r => [r.material,r.account])) !== JSON.stringify(pairs)) throw new RangeError('CONFLICT')
    } else transaction(() => {
      db.prepare('INSERT INTO plan(id) VALUES (?)').run(id)
      for (const [material, account] of pairs) insert.run(id, material, account)
    })
    return detail(id)
  }
  return {
    state: () => ({ trial, accounts: accounts(), materials: materials(), plans: db.prepare('SELECT id FROM plan ORDER BY rowid DESC').all().map(p => detail(p.id)) }),
    asset: (id, index) => db.prepare('SELECT mime,bytes FROM asset WHERE material=? AND position=?').get(id, index),
    account: id => db.prepare('SELECT * FROM account WHERE id=?').get(id),
    saveAccount(id, uid, name) {
      const known = db.prepare('SELECT id FROM account WHERE uid=?').get(uid)
      if (known && known.id !== id) throw new RangeError('DUPLICATE')
      const old = this.account(id)
      if (old && old.uid !== uid) throw new RangeError('IDENTITY')
      db.prepare('INSERT INTO account VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name').run(id,uid,name)
    },
    async addMaterial(form) {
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
        db.prepare('INSERT INTO material VALUES (?,?,?,?)').run(id,title,body,video ? 'video' : 'image')
        const put = db.prepare('INSERT INTO asset VALUES (?,?,?,?,?)')
        all.forEach((f,i) => put.run(id,i,f.type,'media-' + i + '.' + types.get(f.type),new Uint8Array(bytes[i])))
      })
      return id
    },
    catalog: () => ({accounts:accounts(),materials:materials()}),
    prepare,
    detail,
    confirm(id) {
      detail(id)
      db.prepare('UPDATE plan SET confirmed=1 WHERE id=?').run(id)
      return kick()
    },
    resumeLogin(id) {
      db.prepare("UPDATE target SET state='waiting' WHERE account=? AND state='login'").run(id)
      return kick()
    },
    start: kick,
    async close() { lifetime.abort(); try { await running } finally { db.close(); lock.close() } },
  }
}
