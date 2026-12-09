import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { readdir } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'

export function workspaceDataRoot(platform = process.platform, home = homedir()) {
  if (platform === 'darwin')
    return path.posix.join(home, 'Library', 'Application Support', 'AiToEarn')
  if (platform === 'win32' && process.env.LOCALAPPDATA)
    return path.win32.join(process.env.LOCALAPPDATA, 'AiToEarn')
  throw new Error('本机工作台需要 Windows 或 macOS 的用户数据目录。')
}

export async function workspaceChromium() {
  const { chromium } = await import('playwright')
  const executable = chromium.executablePath()
  if (existsSync(executable)) return executable

  // Older Windows workspaces may already have a different Chromium revision.
  if (process.platform === 'win32') {
    const cache = path.dirname(path.dirname(path.dirname(executable)))
    const builds = existsSync(cache) ? await readdir(cache) : []
    const revisions = builds.filter(name => /^chromium-\d+$/.test(name)).sort((a, b) => Number(b.slice(9)) - Number(a.slice(9)))
    for (const revision of revisions) {
      for (const sub of ['chrome-win64', 'chrome-win']) {
        const file = path.join(cache, revision, sub, 'chrome.exe')
        if (existsSync(file)) return file
      }
    }
  }
  throw new Error('请在 Harness 的矩阵发布插件目录运行 pnpm exec playwright install chromium 后重试。')
}

/** @param {import('@playwright/test').BrowserContext} ctx */
export async function newBackgroundTab(ctx) {
  // Use an inactive Chromium tab if the user already has this profile open for editing.
  const session = await ctx.newCDPSession(ctx.pages()[0])
  const url = 'about:blank#' + randomUUID()
  let targetId
  try {
    const [page] = await Promise.all([
      ctx.waitForEvent('page', { predicate: tab => tab.url() === url, timeout: 10000 }),
      session.send('Target.createTarget', { url, background: true }).then(target => { targetId = target.targetId }),
    ])
    return page
  }
  catch (error) {
    if (targetId) await session.send('Target.closeTarget', { targetId }).catch(() => {})
    throw error
  }
  finally { await session.detach().catch(() => {}) }
}

// A QR confirmation can navigate the original tab or open a new one in this profile.
export function officialPage(context,origin) {
  return context.pages().findLast(page=>!page.isClosed() && page.url().startsWith(origin+'/'))
}

export async function waitForCreatorLogin(context,origin,read,signal,timeout=180000) {
  const deadline=Date.now()+timeout
  do {
    if (signal?.aborted || !context.pages().length) return
    const page=officialPage(context,origin)
    if (page) {
      let info
      try { info=await read(page) }
      catch (error) {
        if (!page.isClosed() && !/execution context was destroyed|frame was detached|navigation/i.test(error.message)) throw error
      }
      if (info && !signal?.aborted && page===officialPage(context,origin)) return {page,info}
    }
    if (signal?.aborted || !context.pages().length || Date.now()>=deadline) return
    await new Promise(resolve=>setTimeout(resolve,Math.min(1500,deadline-Date.now())))
  } while (Date.now()<deadline)
}
