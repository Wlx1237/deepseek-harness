import { randomUUID } from 'node:crypto'
import { identity as readProfileIdentity, ProfileLoginRequired } from './aitoearn/xhsIdentity.mjs'
import { officialPage, waitForCreatorLogin } from './aitoearn/workspaceBrowser.mjs'
import { publishCreatorNote } from './aitoearn/xhsCreatorPublish.mjs'
import { join } from 'node:path'
import { rm } from 'node:fs/promises'

const creator = 'https://creator.xiaohongshu.com'

/** Browser profiles live on the company Host. Only the official login view and the verified account identity reach the panel. */
export function xiaohongshu(directory, chromium, executablePath) {
  let login
  let activePublish
  let closed = false
  function launch(id, headless = true) {
    return chromium.launchPersistentContext(join(directory, 'profiles', id), {
      executablePath, headless, viewport: { width: 900, height: 740 },
    })
  }
  async function readIdentity(page,interactive=false) {
    try {
      const {uid,nickname,avatar} = await readProfileIdentity(page.context(),false,!interactive)
      return {uid,name:nickname,avatar}
    } catch (error) {
      if (error instanceof ProfileLoginRequired || interactive && /连接小红书超时或中断|小红书暂未返回/.test(error.message)) return undefined
      throw error
    }
  }
  const isOfficial = page => new URL(page.url()).origin === creator
  async function end(session, keep = false) {
    if (login !== session) return
    try {
      const ctx = await session.context
      await ctx.close()
      if (!session.existing && !keep) await rm(join(directory,'profiles',session.id), { recursive: true, force: true })
    } finally { if (login === session) login = undefined }
  }
  return {
    async begin(existing) {
      if (closed || login || (existing && activePublish === existing.id)) throw new RangeError('BUSY')
      const id = existing?.id ?? randomUUID()
      const session = { id, existing, ticket: randomUUID(), context: launch(id, false) }
      login = session
      try {
        const ctx = await session.context
        session.page = ctx.pages()[0] ?? await ctx.newPage()
        await session.page.goto(creator, { waitUntil: 'commit', timeout: 30000 })
        return session.ticket
      } catch (error) { await end(session).catch(() => {}); throw error }
    },
    async loginAction(action, ticket, save) {
      const session = login
      if (!session || session.ticket !== ticket || session.busy) throw new RangeError('SESSION')
      session.busy = true
      try {
        if (action === 'cancel') { await end(session); return {} }
        const ctx=await session.context
        if (!ctx.pages().length) throw new RangeError('SESSION')
        if (action === 'scan') {
          const page=officialPage(ctx,creator)
          if (!page) throw new RangeError('OFFICIAL')
          // The creator site chooses the initial sign-in method. Switch only its own visible QR control.
          const toggle = page.getByText(/^(扫码登录|二维码登录)$/).first()
          if (await toggle.isVisible()) await toggle.click({ timeout: 3000 })
          if (!isOfficial(page)) throw new RangeError('OFFICIAL')
          return { image: 'data:image/png;base64,' + (await page.screenshot({ timeout: 5000 })).toString('base64') }
        }
        const verified=await waitForCreatorLogin(ctx,creator,tab=>readIdentity(tab,true),undefined,6500)
        if (!verified) throw new RangeError(ctx.pages().length?'LOGIN':'SESSION')
        const identity=verified.info
        if (session.existing && session.existing.uid !== identity.uid) throw new RangeError('IDENTITY')
        save(session.id, identity.uid, identity.name, identity)
        await end(session, true)
        return { id: session.id }
      } finally { session.busy = false }
    },
    async check(account) {
      const context = await launch(account.id)
      try {
        const page = await context.newPage()
        await page.goto(creator, { waitUntil: 'domcontentloaded', timeout: 30000 })
        if (!isOfficial(page)) return 'unknown'
        const identity = await readIdentity(page)
        if (identity) return identity.uid === account.uid ? 'online' : 'offline'
        return page.url().includes('/login') ? 'offline' : 'unknown'
      } finally { await context.close() }
    },
    async remove(account) {
      await rm(join(directory,'profiles',account.id), { recursive: true, force: true, maxRetries: 3 })
    },
    async submit(target, files, signal, onProgress) {
      if (closed || login?.id === target.id) return { loginRequired: true }
      activePublish = target.id
      let ctx
      const abort = () => { void ctx?.close().catch(() => {}) }
      try {
        ctx = await launch(target.id,false)
        signal.throwIfAborted()
        signal.addEventListener('abort', abort, { once: true })
        onProgress?.('verifyTarget')
        const start=ctx.pages()[0] ?? await ctx.newPage()
        await start.goto(creator,{waitUntil:'commit',timeout:30000})
        const read=tab=>readIdentity(tab,true)
        let verified=await waitForCreatorLogin(ctx,creator,read,signal,1)
        if (!verified && !signal.aborted) {
          onProgress?.('请在小红书官网完成手机确认，认证后将继续发布。')
          verified=await waitForCreatorLogin(ctx,creator,read,signal)
        }
        if (!verified) return {loginRequired:true,message:'未能确认小红书账号。请在官网完成手机确认后继续发布。'}
        if (verified.info.uid!==target.uid) return {loginRequired:true,message:'官网登录的账号与所选账号不符，请切换到所选账号。'}
        const {page}=verified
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
