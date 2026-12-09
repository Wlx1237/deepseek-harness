const origin = 'https://creator.xiaohongshu.com'
const imageInput = 'input[type=file]:is([accept*="image" i],[accept*=".jpg" i],[accept*=".png" i])'
const videoInput = 'input[type=file]:is([accept*="video" i],[accept*=".mp4" i],[accept*=".mov" i])'

// Keep options the official form does not implement on the existing plugin path.
export function usesCreatorForm(note) {
  return !note.scheduledTime && (!note.visibility || note.visibility === 'public')
    && !note.location && !note.mentionedUsers?.length && !Object.keys(note.platformConfig || {}).length
}

function uploadFile(file, kind) {
  // Match only the MIME header. Capturing a multi-megabyte video can exhaust V8's regexp stack.
  const data = file?.data
  const header = typeof data === 'string' && /^data:([\w.+/-]+);base64,/.exec(data.slice(0, 128))
  if (!header) throw new Error('素材文件为空或格式无效。')
  const encoded = data.slice(header[0].length)
  const padding = encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0
  const body = encoded.slice(0, encoded.length - padding)
  if (!body.length || body.length % 4 === 1 || (padding && encoded.length % 4 !== 0) || /[^A-Za-z0-9+/]/.test(body))
    throw new Error('素材文件为空或格式无效。')
  const name = file.name || kind
  const ext = name.split('.').pop().toLowerCase()
  const mimeType = header[1] === 'application/octet-stream'
    ? ({ mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' })[ext]
    : header[1]
  if (!mimeType?.startsWith(kind + '/')) throw new Error('素材文件类型与所选发布格式不符。')
  return { name, mimeType, buffer: Buffer.from(encoded, 'base64') }
}

// Chromium exposes the real buttons inside the creator center's closed
// shadow root to assistive technology. Only target the enabled Publish button
// whose visible hit point belongs to the official footer.
async function findPublishButton(page) {
  const button = page.getByRole('button', { name: /^发\s*布$/ }).filter({ visible: true })
  const footer = page.locator('xhs-publish-btn:visible')
  await button.or(footer).first().waitFor({ timeout: 90000 })
  if (await button.count() === 1) {
    await button.click({ trial: true, timeout: 90000 })
    return () => button.click({ timeout: 10000 })
  }
  if (await footer.count() !== 1) throw new Error('无法确认小红书发布按钮，尚未提交。')
  const session = await page.context().newCDPSession(page)
  try {
    const deadline = Date.now() + 90000
    while (Date.now() < deadline) {
      await footer.scrollIntoViewIfNeeded({ timeout: 5000 })
      const { nodes } = await session.send('Accessibility.getFullAXTree')
      const buttons = nodes.filter(node => !node.ignored && node.role?.value === 'button'
        && /^发\s*布$/.test(node.name?.value) && node.backendDOMNodeId
        && !node.properties?.some(prop => prop.name === 'disabled' && prop.value.value === true))
      const positions = []
      for (const node of buttons) {
        const box = await session.send('DOM.getBoxModel', { backendNodeId: node.backendDOMNodeId }).catch(() => null)
        if (!box) continue
        const [left, top, , , right, bottom] = box.model.content
        const point = await footer.evaluate((el, { x, y }) => {
          if (document.elementFromPoint(x, y) !== el) return null
          const rect = el.getBoundingClientRect()
          return { x: x - rect.left - el.clientLeft, y: y - rect.top - el.clientTop }
        }, { x: (left + right) / 2, y: (top + bottom) / 2 })
        if (point) positions.push(point)
      }
      if (positions.length === 1) {
        const options = { position: positions[0], timeout: 5000 }
        await footer.click({ ...options, trial: true })
        return () => footer.click(options)
      }
      if (positions.length > 1) throw new Error('小红书显示多个发布按钮，尚未提交。')
      await new Promise(resolve => setTimeout(resolve, 300))
    }
    throw new Error('小红书官网的发布按钮仍不可用，请核对素材上传状态和必填项。')
  }
  finally { await session.detach().catch(() => {}) }
}

/** @param {import('@playwright/test').Page} page @param {Record<string, any>} note @param {AbortSignal} [signal] */
export async function publishCreatorNote(page, note, signal) {
  const video = note.type === 'video'
  let stage = video ? '读取视频文件' : '读取图片文件'
  let submitted = false
  try {
    const media = video ? [uploadFile(note.video, 'video')] : (note.images || []).map(file => uploadFile(file, 'image'))
    if (!media.length || (!video && note.type !== 'image')) throw new Error('请选择要发布的视频或图片。')
    stage = '读取视频封面'
    const cover = video && !note.isVideoFramePreview && note.cover && uploadFile(note.cover, 'image')
    stage = '读取标题和话题'
    const title = note.title || ''
    const text = [note.desc, ...(note.topics || []).map(topic => '#' + topic.replace(/^#+/, ''))].filter(Boolean).join(' ')
    const uploader = page.locator(video ? videoInput : imageInput).first()
    stage = '加载官网投稿页'
    await page.goto(origin + '/publish/publish?target=' + (video ? 'video' : 'image'), { waitUntil: 'domcontentloaded', timeout: 30000 })
    stage = video ? '等待视频上传框' : '等待图文上传框'
    // The target query selects the mode asynchronously. Some responsive layout
    // copies of the same tab have a bounding box but live far outside the viewport.
    try { await uploader.waitFor({ state: 'attached', timeout: 5000 }) }
    catch (error) {
      if (error.name !== 'TimeoutError') throw error
      const modes = page.getByText(video ? '上传视频' : '上传图文', { exact: true })
      const index = await modes.evaluateAll(nodes => nodes.findIndex(node => {
        const r = node.getBoundingClientRect()
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
        return r.width > 0 && r.height > 0 && hit && (node.contains(hit) || hit.contains(node))
      }))
      if (index !== -1 && !await uploader.count()) await modes.nth(index).click({ timeout: 5000 })
      await uploader.waitFor({ state: 'attached', timeout: 15000 })
    }
    stage = video ? '上传视频' : '上传图片'
    await uploader.setInputFiles(media, { timeout: 20000 })
    stage = '填写标题和正文'
    const titleInput = page.locator('input[placeholder*="标题"]:visible').first()
    await titleInput.waitFor({ timeout: 90000 })
    const rich = page.locator('.tiptap[contenteditable=true]:visible, .ProseMirror[contenteditable=true]:visible')
    const editor = await rich.count() === 1 ? rich : page.locator('[contenteditable=true]:visible').first()
    if ((await editor.innerText()).trim()) throw new Error('官网编辑器已有正文，已停止提交。')
    const maxTitle = await titleInput.evaluate(input => input.maxLength)
    if (maxTitle > 0 && title.length > maxTitle)
      throw new Error(`标题超过官网输入框的 ${maxTitle} 字符限制，请缩短标题后重试。尚未点击发布。`)
    await titleInput.fill(title)
    await titleInput.press('Tab')
    if (await titleInput.inputValue() !== title)
      throw new Error('官网修改了输入的标题，请核对标题长度。尚未点击发布。')
    const expected = text.replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ')
    const matchesText = () => editor.evaluate((el, value) => {
      const normalize = s => s.replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ')
      if (normalize(el.innerText) === value) return true
      // Block margins change innerText. Read each editor paragraph with its actual line breaks.
      const blocks = Array.from(el.children)
      if (!blocks.length || !blocks.every(n => n.matches('p,div'))) return false
      const firstBlock = blocks[0]
      const leading = []
      for (const node of el.childNodes) {
        if (node === firstBlock) break
        if (node.nodeType === 3) leading.push(node.textContent)
      }
      if (Array.from(el.childNodes).some(n => n.nodeType === 3 && n.textContent && (firstBlock.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING))) return false
      const lines = blocks.map(block => {
        const copy = block.cloneNode(true)
        copy.querySelectorAll('br.ProseMirror-trailingBreak').forEach(br => br.remove())
        if (copy.childNodes.length === 1 && copy.firstChild?.nodeName === 'BR') return ''
        copy.querySelectorAll('br').forEach(br => br.replaceWith('\n'))
        return copy.textContent
      })
      if (leading.length) lines.unshift(leading.join(''))
      return normalize(lines.join('\n')) === value
    }, expected)
    await editor.fill(expected)
    if (!await matchesText()) {
      await editor.fill('')
      for (const [index, line] of expected.split('\n').entries()) {
        if (index) await editor.press('Enter')
        if (line) await page.keyboard.insertText(line)
      }
    }
    if (!await matchesText())
      throw new Error('官网编辑器回读的正文与原文不一致，尚未点击发布。请在草稿中核对正文和话题。')

    if (cover) {
      stage = '设置视频封面'
      const coverInput = page.locator(imageInput)
      if (!await coverInput.count()) {
        const edit = page.getByText(/^(编辑封面|设置封面|修改封面|选择封面)$/).filter({ visible: true }).first()
        await edit.click({ timeout: 10000 })
        const upload = page.getByText(/^(上传封面|本地上传)$/).filter({ visible: true }).first()
        if (!await coverInput.count() && await upload.isVisible()) await upload.click()
      }
      if (await coverInput.count() !== 1) throw new Error('官网未提供可识别的自定义封面入口，已停止提交。')
      await coverInput.setInputFiles(cover)
      const dialog = page.locator('[role=dialog]:visible, .cover-modal:visible, .cover-dialog:visible').last()
      if (await dialog.isVisible())
        await dialog.getByRole('button', { name: /^(确定|确认|完成|保存)$/ }).click({ timeout: 20000 })
    }
    stage = '等待发布按钮'
    const clickPublish = await findPublishButton(page)
    if (new URL(page.url()).origin !== origin) throw new Error('官网投稿页已跳转，已停止提交。')
    if (signal?.aborted) throw new Error('发布连接已关闭，尚未提交。')
    const receipt = page.waitForResponse(response => {
      const url = new URL(response.url())
      return ['https://edith.xiaohongshu.com', origin].includes(url.origin)
        && url.pathname === '/web_api/sns/v2/note' && response.request().method() === 'POST'
    }, { timeout: 45000 })
    submitted = true
    const [response] = await Promise.all([receipt, clickPublish()])
    if (response.status() === 461) throw new Error('官网提交笔记未获确认（HTTP 461）。请从发布详情核对作品记录。')
    const result = await response.json().catch(() => null)
    const id = result?.data?.id ?? result?.data?.note_id
    if (!response.ok() || result?.success === false || (result?.code != null && Number(result.code) !== 0)
      || (result?.result != null && Number(result.result) !== 0) || typeof id !== 'string' || !/^[\w-]+$/.test(id))
      throw new Error('官网未返回成功的作品回执，请先核对作品记录。')
    return { success: true, workId: id, shareLink: 'https://www.xiaohongshu.com/explore/' + id }
  }
  catch (error) {
    const message = typeof error?.message === 'string' ? error.message : ''
    const network = /\bnet::(ERR_[A-Z_]+)\b/.exec(message)?.[1]
    const reason = network || (error?.name === 'TimeoutError' ? '超时' : page.isClosed() ? '账号浏览器已关闭' : '操作未完成')
    const frame = /\bxhsCreatorPublish\.mjs:\d+:\d+\b/.exec(error?.stack || '')?.[0]
    const kind = ['TypeError', 'RangeError', 'TimeoutError', 'ReferenceError'].includes(error?.name) ? error.name : 'Error'
    console.warn('[xhs-creator]', stage, reason, kind, frame || '', { submitted })
    if (submitted) throw new Error(/^[\u3400-\u9fff]/.test(message) ? message : '小红书提交后未取得作品回执，请先在创作中心核对作品记录。')
    if (page.url().startsWith(origin + '/login')) return {loginRequired:true,message:'小红书要求重新登录，请在官网完成手机确认。'}
    let verification = false
    try { verification = await page.getByText(/^(请完成安全验证|安全验证|请完成验证)$/).first().isVisible() }
    catch { /* The page may be closing. Preserve the original failure. */ }
    if (verification)
      return {loginRequired:true,message:'小红书要求人工验证，请在该账号的创作中心完成验证。'}
    return {notSubmitted:true,message:/^[\u3400-\u9fff]/.test(message)?message:`小红书在「${stage}」时失败（${reason}），尚未点击发布。`}
  }
}
