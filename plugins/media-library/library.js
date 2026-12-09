import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
export const uploadLimit = 48 * 1024 * 1024
const types = new Map([['image/jpeg', 'jpg'], ['image/png', 'png'], ['image/webp', 'webp'], ['video/mp4', 'mp4'], ['video/quicktime', 'mov']])


export function openLibrary(directory,lockFile) {
  mkdirSync(directory,{recursive:true,mode:0o700})
  const lock=new DatabaseSync(join(directory,lockFile))
  let db
  try {
    lock.exec('BEGIN EXCLUSIVE')
    db=new DatabaseSync(join(directory,'matrix.sqlite'))
    db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; BEGIN IMMEDIATE')
    db.exec(`CREATE TABLE IF NOT EXISTS material(id TEXT PRIMARY KEY, title TEXT NOT NULL, body TEXT NOT NULL, kind TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS asset(material TEXT REFERENCES material(id), position INTEGER, mime TEXT, name TEXT, bytes BLOB, PRIMARY KEY(material,position));`)
    const fields=db.prepare('PRAGMA table_info(material)').all().map(field=>field.name)
    if(!fields.includes('created'))db.exec('ALTER TABLE material ADD COLUMN created INTEGER')
    if(!fields.includes('cover_position'))db.exec(`ALTER TABLE material ADD COLUMN cover_position INTEGER;
      UPDATE material SET cover_position=(SELECT min(position) FROM asset WHERE asset.material=material.id AND mime LIKE 'image/%') WHERE kind='video'`)
    if(!fields.includes('source_mode')){
      db.exec('ALTER TABLE material ADD COLUMN source_mode TEXT')
      if(db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='generation'").get())
        db.exec('UPDATE material SET source_mode=(SELECT mode FROM generation WHERE generation.material=material.id)')
    }
    db.exec('COMMIT')
  } catch(e) { db?.close();lock.close();throw e }
  function transaction(fn) {
    if (db.isTransaction) return fn()
    db.exec('BEGIN IMMEDIATE')
    try { const result = fn(); db.exec('COMMIT'); return result }
    catch (error) { db.exec('ROLLBACK'); throw error }
  }
  const materials = () => {
    const rows = db.prepare('SELECT id,title,body,kind,created,source_mode AS sourceMode,cover_position AS coverPosition FROM material ORDER BY rowid DESC').all()
    const assets = db.prepare('SELECT position,mime,length(bytes) AS size FROM asset WHERE material=? AND (?=\'image\' OR position=0 OR position=?) ORDER BY position')
    return rows.map(row=>{
      const media=assets.all(row.id,row.kind,row.coverPosition)
      return {...row,media,bytes:media.reduce((sum,item)=>sum+item.size,0)}
    })
  }
  async function addMaterial(form, generated) {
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
      db.prepare('INSERT INTO material(id,title,body,kind,cover_position,created,source_mode) VALUES (?,?,?,?,?,?,?)').run(id,title,body,video ? 'video' : 'image',cover?1:null,Date.now(),generated?.mode ?? null)
      const put = db.prepare('INSERT INTO asset VALUES (?,?,?,?,?)')
      all.forEach((f,i) => put.run(id,i,f.type,'media-' + i + '.' + types.get(f.type),new Uint8Array(bytes[i])))
      generated?.commit(id)
    })
    return id
  }
  const asset=(id,index)=>db.prepare('SELECT mime,bytes FROM asset WHERE material=? AND position=?').get(id,index)
  return {db,transaction,materials,asset,addMaterial,close(){db.close();lock.close()}}
}
