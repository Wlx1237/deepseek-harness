import { createHash } from 'node:crypto'

export const referenceLimit = 8 * 1024 * 1024

/** Keep uploaded reference pictures private to this profile and out of the publishable library. */
export function referenceStore(db) {
  db.exec('CREATE TABLE IF NOT EXISTS studio_reference(id TEXT PRIMARY KEY, mime TEXT NOT NULL, bytes BLOB NOT NULL)')
  const get = db.prepare('SELECT mime,bytes FROM studio_reference WHERE id=?')
  return {
    put(bytes,mime) {
      if (!bytes.length || bytes.length>referenceLimit) throw new RangeError('REF_SIZE')
      const matches = mime==='image/png' && bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))
        || mime==='image/jpeg' && bytes.subarray(0,3).equals(Buffer.from('ffd8ff','hex'))
        || mime==='image/webp' && bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP'
      if (!matches) throw new RangeError('REF_FORMAT')
      const id=createHash('sha256').update(bytes).digest('hex')
      db.prepare('INSERT OR IGNORE INTO studio_reference VALUES(?,?,?)').run(id,mime,bytes)
      return {id}
    },
    get: id=>get.get(id),
    dataUrl(id) {
      if (typeof id!=='string' || !/^[0-9a-f]{64}$/.test(id)) throw new RangeError('REF_FORMAT')
      const row=get.get(id)
      if (!row) throw new RangeError('REF_MISSING')
      return 'data:'+row.mime+';base64,'+Buffer.from(row.bytes).toString('base64')
    },
  }
}
