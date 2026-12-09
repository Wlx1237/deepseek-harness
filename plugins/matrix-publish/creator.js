import { randomUUID } from 'node:crypto'
import { chromium } from 'playwright'
import { runCreatorCommand } from './aitoearn/creatorProfiles.mjs'
import { workspaceChromium } from './aitoearn/workspaceBrowser.mjs'
import { xiaohongshu } from './xiaohongshu.js'
import { requirePlatform } from './platforms.js'

const origins = { KWAI: 'https://cp.kuaishou.com', douyin: 'https://creator.douyin.com', wxSph: 'https://channels.weixin.qq.com' }

/** One operator login window per Harness profile. Tickets never double as filesystem paths. */
export async function createCreator(directory) {
  const executablePath = await workspaceChromium()
  const xhs = xiaohongshu(directory,chromium,executablePath)
  const occupied = new Set()
  let login
  const launch = (folder,headless = false) => chromium.launchPersistentContext(folder, {
    headless, executablePath, viewport: { width: 1024, height: 768 },
  })
  async function command(input,launcher = launch,progress) {
    try { return await runCreatorCommand('matrix',input,launcher,directory,progress) }
    catch (error) {
      if (/这个账号已添加/.test(error.message)) throw new RangeError('DUPLICATE')
      if (/原先的账号|账号绑定已变化/.test(error.message)) throw new RangeError('IDENTITY')
      if (/窗口已关闭/.test(error.message)) throw new RangeError('SESSION')
      throw error
    }
  }
  function release(session) {
    clearTimeout(session.timer)
    if (login === session) login = undefined
  }
  async function cancel(session) {
    try {
      if (session.platform === 'xhs') await xhs.loginAction('cancel',session.handle)
      else await command({ action:'cancel', platform:session.platform, ticket:session.handle })
    } finally { release(session) }
  }
  async function exclusive(id,fn) {
    if (occupied.has(id) || login?.id === id) throw new RangeError('BUSY')
    occupied.add(id)
    try { return await fn() } finally { occupied.delete(id) }
  }
  return {
    async begin(platform,existing,space) {
      requirePlatform(platform)
      if (existing && existing.platform !== platform) throw new RangeError('IDENTITY')
      if (login || occupied.has(existing?.id)) throw new RangeError('BUSY')
      const session = { platform, space, id:existing?.id, ticket:randomUUID(), busy:true }
      login = session
      try {
        if (platform === 'xhs') session.handle = await xhs.begin(existing)
        else {
          const result = await command({ action:'open', platform, accountId:existing?.id }, async (...args) => {
            session.context = await launch(...args)
            return session.context
          })
          session.handle = result.ticket
        }
        session.busy = false
        session.timer = setInterval(() => {
          if (!session.busy) { session.busy = true; void cancel(session).catch(() => {}) }
        }, 180000)
        session.timer.unref()
        return session.ticket
      } catch (error) { release(session); throw error }
    },
    async action(action,ticket,save) {
      const session = login
      if (!session || session.ticket !== ticket) throw new RangeError('SESSION')
      if (session.busy) throw new RangeError('BUSY')
      session.busy = true
      const { platform, handle } = session
      try {
        if (action === 'cancel') { await cancel(session); return {} }
        if (platform === 'xhs') {
          const result = await xhs.loginAction(action,handle,(id,uid,name,profile) => save(platform,id,uid,name,session.space,profile))
          if (result.id) release(session)
          return result
        }
        if (action === 'scan') {
          if (!session.context.pages().length) throw new RangeError('SESSION')
          const page = session.context.pages().findLast(p => new URL(p.url()).origin === origins[platform])
          if (!page) return {}
          return { image:'data:image/png;base64,' + (await page.screenshot({timeout:5000})).toString('base64') }
        }
        const { account } = await command({ action:'read',platform,ticket:handle })
        if (!account) throw new RangeError('LOGIN')
        if (account.id !== handle || account.platform !== platform) throw new RangeError('IDENTITY')
        try { save(platform,account.id,account.uid,account.nickname || account.uid,session.space,account) }
        catch (error) {
          if (!session.id) await command({ action:'remove', platform,ticket:handle })
          release(session)
          throw error
        }
        await cancel(session)
        return { id:account.id }
      } catch (error) {
        if (error.message === 'SESSION' && login === session) await cancel(session).catch(() => {})
        throw error
      } finally { session.busy = false }
    },
    check(account) {
      return exclusive(account.id,async () => account.platform === 'xhs' ? xhs.check(account) :
        (await command({ action:'checkLogin', platform:account.platform, ticket:account.id })).status)
    },
    remove(account,disconnect) {
      return exclusive(account.id,async () => {
        if (account.platform === 'xhs') await xhs.remove(account)
        else await command({ action:'remove',platform:account.platform,ticket:account.id })
        disconnect()
      })
    },
    async submit(target,files,signal,onProgress) {
      if (login?.id === target.id) return { loginRequired:true }
      return exclusive(target.id,async () => {
        if (target.platform === 'xhs') return xhs.submit(target,files,signal)
        const status = await command({ action:'checkLogin', platform:target.platform, ticket:target.id })
        if (status.status === 'offline') return { loginRequired:true }
        if (status.status !== 'online') return { success:false, issue:'checkAccount' }
        signal.throwIfAborted()
        const media = files.map(f => 'data:' + f.mime + ';base64,' + Buffer.from(f.bytes).toString('base64'))
        const post = { title:target.title, body:target.body, kind:target.kind,
          ...(target.kind === 'video' ? {video:media[0],cover:media[1]} : {images:media}) }
        return command({ action:'publishPost',platform:target.platform,accountId:target.id,expectedUid:target.uid,post },launch,{signal,onProgress})
      })
    },
    async close() {
      try { if (login?.handle) await cancel(login) }
      finally { await xhs.close() }
    },
  }
}
