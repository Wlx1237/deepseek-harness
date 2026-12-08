import { randomUUID } from 'node:crypto'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { rm } from 'node:fs/promises'

const creator = 'https://creator.xiaohongshu.com'
const loginTTL = 180_000

/** Browser profiles live on the company Host. Only the official login view and the verified account identity reach the panel. */
export async function xiaohongshu(webRoot, directory) {
  const { chromium } = createRequire(join(webRoot, 'package.json'))('@playwright/test')
  const { publishCreatorNote } = await import(pathToFileURL(join(webRoot,'src/server/xhsCreatorPublish.mjs')).href)
  const { workspaceChromium } = await import(pathToFileURL(join(webRoot,'src/server/workspaceBrowser.mjs')).href)
  const executablePath = await workspaceChromium()
  let login
  let activePublish
  let closed = false
  function launch(id) {
    return chromium.launchPersistentContext(join(directory, 'profiles', id), {
      executablePath, headless: true, viewport: { width: 760, height: 660 },
    })
  }
  function readIdentity(page) {
    return page.evaluate(async () => {
      const res = await fetch('/api/galaxy/user/info', { credentials: 'same-origin', signal: AbortSignal.timeout(10000) })
      const body = await res.json()
      const data = body?.data
      const uid = data?.userId ?? data?.user_id
      if (res.ok && body.success !== false && Number(body.code ?? 0) === 0 && typeof uid === 'string' && uid.trim()) {
        return { uid, name: String(data.userName || data.nickname || data.name || uid) }
      }
    })
  }
  const isOfficial = page => new URL(page.url()).origin === creator
  async function end(session, keep = false) {
    if (login !== session) return
    clearTimeout(session.timer)
    try {
      const ctx = await session.context
      await ctx.close()
      if (!session.existing && !keep) await rm(join(directory,'profiles',session.id), { recursive: true, force: true })
    } finally { if (login === session) login = undefined }
  }
  return {
    async begin(existing) {
      if (closed || login || activePublish === existing?.id && existing) throw new RangeError('BUSY')
      const id = existing?.id ?? randomUUID()
      const session = { id, existing, ticket: randomUUID(), context: launch(id) }
      login = session
      try {
        const ctx = await session.context
        session.page = ctx.pages()[0] ?? await ctx.newPage()
        await session.page.goto(creator, { waitUntil: 'domcontentloaded', timeout: 45000 })
        session.timer = setTimeout(() => { void end(session).catch(() => {}) }, loginTTL)
        return session.ticket
      } catch (error) { await end(session).catch(() => {}); throw error }
    },
    async loginAction(action, ticket, save) {
      const session = login
      if (!session || session.ticket !== ticket || session.busy) throw new RangeError('SESSION')
      session.busy = true
      try {
        if (action === 'cancel') { await end(session); return {} }
        const page = session.page
        if (!page || !isOfficial(page)) throw new RangeError('OFFICIAL')
        if (action === 'scan') {
          // The creator site chooses the initial sign-in method. Switch only its own visible QR control.
          const toggle = page.getByText(/^(扫码登录|二维码登录)$/).first()
          if (await toggle.isVisible()) await toggle.click({ timeout: 3000 })
          if (!isOfficial(page)) throw new RangeError('OFFICIAL')
          return { image: 'data:image/png;base64,' + (await page.screenshot({ timeout: 5000 })).toString('base64') }
        }
        const identity = await readIdentity(page)
        if (!identity) throw new RangeError('LOGIN')
        if (session.existing && session.existing.uid !== identity.uid) throw new RangeError('IDENTITY')
        save(session.id, identity.uid, identity.name)
        await end(session, true)
        return { id: session.id }
      } finally { session.busy = false }
    },
    async submit(target, files, signal) {
      if (closed || login?.id === target.id) return { loginRequired: true }
      activePublish = target.id
      let ctx
      const abort = () => { void ctx?.close().catch(() => {}) }
      try {
        ctx = await launch(target.id)
        signal.throwIfAborted()
        signal.addEventListener('abort', abort, { once: true })
        const page = ctx.pages()[0] ?? await ctx.newPage()
        await page.goto(creator, { waitUntil: 'domcontentloaded' })
        if (!isOfficial(page) || (await readIdentity(page))?.uid !== target.uid) return { loginRequired: true }
        const media = files.map(f => ({ name: f.name, data: 'data:' + f.mime + ';base64,' + Buffer.from(f.bytes).toString('base64') }))
        return await publishCreatorNote(page, { title: target.title, desc: target.body, type: target.kind,
          ...(target.kind === 'video' ? { video: media[0], cover: media[1] } : { images: media }) }, signal)
      } finally {
        signal.removeEventListener('abort', abort)
        try { await ctx?.close() } finally { activePublish = undefined }
      }
    },
    async close() { closed = true; if (login) await end(login) },
  }
}
