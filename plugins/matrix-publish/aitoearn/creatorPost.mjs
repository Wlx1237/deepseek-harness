const imageTabs = /^(发布图文(?:作品)?|上传图文|图文发布|发图文|发表图文|发表图片|发布图片|图文|图片动态)$/
const videos = 'input[type=file]:is([accept*="video" i],[accept*=".mp4" i],[accept*=".mov" i])'
const images = 'input[type=file]:is([accept*="image" i],[accept*=".jpg" i],[accept*=".png" i])'

// The creator site opens and completes its own QR verification. Only observe
// the result code of the selected editor's upload precheck.
function observeKwaiPrecheck(form, onProgress) {
  const page = form.page()
  const state = { requested: false, since: 0, error: '' }
  let active = true
  let latest = 0
  const responseReceived = async response => {
    const url = new URL(response.url())
    if (url.origin !== 'https://cp.kuaishou.com' || !/^(?:\/forward\/cp)?\/rest\/cp\/works\/(?:v[23]\/video|atlas)\/pc\/upload\/(?:isolation\/)?pre$/.test(url.pathname)
      || response.request().method() !== 'POST' || response.request().serviceWorker() || response.frame() !== form) return
    const order = ++latest
    const data = await response.json().catch(() => null)
    if (!active || order !== latest) return
    if (data?.result === 300043 || (data?.result === 400001 && data?.data?.errorUrl)) {
      if (state.since) {
        state.error = '快手仍要求身份验证，本次验证未通过，尚未点击发布。'
      }
      else if (!data?.data?.errorUrl) {
        state.error = '快手要求身份验证，但官网未提供验证入口，尚未点击发布。'
      }
      else {
        state.requested = true
        state.since = Date.now()
        onProgress('快手要求身份验证。请在已打开的快手投稿窗口，用快手 App 扫码。')
        await page.bringToFront().catch(() => {})
      }
    }
    else if (data?.result === 1 && state.since) {
      state.since = 0
      onProgress('快手已通过上传预检，正在等待素材预览。')
    }
    else if (state.since && data?.result != null) {
      state.error = '扫码后快手未通过上传预检，尚未点击发布。'
    }
  }
  page.on('response', responseReceived)
  return { state, stop() { active = false; page.off('response', responseReceived) } }
}

async function waitForKwaiUpload(form, isVideo, verification, signal) {
  // The official video/image preview swaps its progress panel for preview tabs
  // when the upload finishes. An enabled publish button can appear before then.
  const panel = form.locator(isVideo ? 'main#preview-tours > section' : 'main:not(#preview-tours) > section')
  const markers = panel.locator('[class*="_phone-item_"], [class*="_preview-header_"]')
  let start = Date.now()
  let lastAdvance = start
  let lastProgress = -1
  let lastPhase = ''
  while (true) {
    if (verification.error) throw new Error(verification.error)
    if (signal?.aborted) throw new Error('工作台发布连接已关闭，尚未点击发布。')
    const states = await markers.evaluateAll(nodes => nodes.map(node => {
      if (node.className.includes('_preview-header_'))
        return { ready: [...node.children].some(tab => tab.textContent.trim() === '预览作品') }
      const failure = node.querySelector('[class*="_phone-fail_"] span')?.textContent.trim()
      const phase = node.querySelector('[class*="_phone-label_"]')?.textContent.trim() || ''
      const progress = node.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow')
        || node.textContent.match(/(\d+(?:\.\d+)?)\s*%/)?.[1]
      return { failure, phase, progress: progress ? Number(progress) : -1 }
    }))
    const failure = states.find(state => ['上传失败', '合成失败'].includes(state.failure))
    if (failure) throw new Error(`快手官网显示「${failure.failure}」，尚未点击发布。`)
    if (verification.since) {
      if (await form.getByText(/^(已取消身份验证|身份验证未通过，请重新上传并验证)$/).filter({ visible: true }).count())
        throw new Error('快手身份验证已取消或未通过，尚未点击发布。')
      if (Date.now() - verification.since >= 300000)
        throw new Error('等待快手扫码验证超时，尚未点击发布。请从工作台重新发起验证。')
      start = lastAdvance = Date.now()
      await form.page().waitForTimeout(500)
      continue
    }
    const uploading = states.find(state => /^(上传中|合成中)/.test(state.phase))
    if (!uploading && states.some(state => state.ready)) return
    if (uploading) {
      const phase = uploading.phase.startsWith('合成') ? '合成中' : '上传中'
      if (phase !== lastPhase || uploading.progress > lastProgress) {
        lastAdvance = Date.now()
        lastProgress = uploading.progress
        lastPhase = phase
      }
    }
    const now = Date.now()
    if (now - lastAdvance >= 120000 || now - start >= 600000) {
      const status = lastPhase ? `官网最近显示「${lastPhase}${lastProgress >= 0 ? ' ' + lastProgress + '%' : ''}」` : '官网尚未显示可确认的素材预览'
      throw new Error(`快手未确认素材上传完成（${status}），尚未点击发布。`)
    }
    await form.page().waitForTimeout(500)
  }
}

async function readyCreatorPublishControl(form, origin) {
  let publish = form.getByRole('button', { name: /^(发\s*布|发\s*表|立即发布)$/ }).filter({ visible: true })
  if (origin === 'https://cp.kuaishou.com') {
    // Kuaishou's current uploader uses a custom DIV without a button role.
    // Scope the fallback to its primary action, excluding scheduling labels.
    const custom = form.locator('div[class*="_button-primary_"]')
      .filter({ hasText: /^\s*发布\s*$/, visible: true })
    publish = publish.or(custom)
    await publish.waitFor({ state: 'visible', timeout: 15000 })
    const blocked = await publish.evaluate(el => el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true'
      || /disabled|loading/i.test(el.className))
    if (blocked) throw new Error('快手发布控件暂不可用，请在官网核对素材处理进度和必填项。尚未点击发布。')
  }
  await publish.click({ trial: true, timeout: 60000 })
  return publish
}

async function fillCreatorPostText(form, page, origin, payload) {
  const title = form.getByPlaceholder(/标题|作品名称/).filter({ visible: true }).first()
  const rich = form.locator('.editor-comp-publish[contenteditable=true]:visible')
  const body = form.locator('[contenteditable=true]:visible, textarea:visible:not([placeholder*="标题"]):not([placeholder*="作品名称"])').first()
  await body.waitFor({ timeout: 60000 })
  const hasTitle = await title.isVisible()
  if (hasTitle) await title.fill(payload.title)
  const text = (hasTitle ? payload.body : [payload.title, payload.body].filter(Boolean).join('\n\n')).replace(/\r\n?/g, '\n')
  let actualBody
  if (origin === 'https://creator.douyin.com' && await rich.count() === 1) {
    // Douyin creates one ace-line per Enter. Pasting multiline text with
    // fill() collapses blank paragraphs. Each line also has a caret sentinel.
    await rich.press('ControlOrMeta+a')
    await rich.press('Backspace')
    for (const [index, line] of text.split('\n').entries()) {
      if (index) await rich.press('Enter')
      if (line) await page.keyboard.insertText(line)
    }
    actualBody = await rich.evaluate(editor => {
      const lines = Array.from(editor.querySelectorAll(':scope > .ace-line'))
      if (!lines.length) return editor.innerText
      return lines.map(line => {
        const copy = line.cloneNode(true)
        for (const marker of copy.querySelectorAll('[data-enter="true"]')) {
          if (marker.textContent === '\u200b') marker.remove()
        }
        return copy.textContent
      }).join('\n')
    })
  }
  else {
    await body.fill(text)
    actualBody = await body.evaluate((el, kwai) => {
      if ('value' in el) return el.value
      if (!kwai) return el.innerText
      // Kuaishou uses a leading text node followed by DIV paragraphs. Its CSS
      // makes innerText count <div><br></div> twice. Read paragraph boundaries
      // explicitly instead of collapsing whitespace (which could hide lost text).
      const lines = []
      let inline = ''
      let hasInline = false
      for (const node of el.childNodes) {
        const block = node.nodeType === 1 && node.matches('div,p')
        if (node.nodeType === 1 && node.querySelector('div,p')) return el.innerText
        const copy = node.cloneNode(true)
        let value = copy.textContent || ''
        if (node.nodeType === 1) {
          if (block && copy.childNodes.length === 1 && copy.firstChild.nodeName === 'BR') value = ''
          else if (node.nodeName === 'BR') value = '\n'
          else {
            copy.querySelectorAll('br').forEach(br => br.replaceWith('\n'))
            value = copy.textContent || ''
          }
        }
        if (block) {
          if (hasInline) { lines.push(inline); inline = ''; hasInline = false }
          lines.push(value)
        }
        else { inline += value; hasInline = true }
      }
      if (hasInline) lines.push(inline)
      return lines.join('\n')
    }, origin === 'https://cp.kuaishou.com')
  }
  if (hasTitle && await title.inputValue() !== payload.title)
    throw new Error('官网未接受完整标题，请核对标题长度。尚未点击发布。')
  if (actualBody.replace(/\r\n?/g, '\n') !== text)
    throw new Error('官网编辑器中的正文与原文不一致，尚未点击发布。')
}

export async function publishCreatorPost(page, editorUrl, payload, options = {}) {
  if (!payload || !['video', 'image'].includes(payload.kind)) throw new Error('不支持此作品类型。')
  const isVideo = payload.kind === 'video'
  const media = isVideo ? [payload.video] : payload?.images
  if (!Array.isArray(media) || !media.length || typeof payload.title !== 'string' || typeof payload.body !== 'string')
    throw new Error('缺少所选作品的素材或文案。')
  let size = 0
  function file(data, kind, name) {
    const header = typeof data === 'string' && /^data:((?:image|video)\/[a-z0-9.+-]+);base64,/i.exec(data.slice(0, 128))
    if (!header || !header[1].startsWith(kind + '/')) throw new Error('作品素材格式无效。')
    const encoded = data.slice(header[0].length)
    if (!encoded.length || encoded.length % 4 !== 0 || /[^a-z\d+/]/i.test(encoded.replace(/={1,2}$/, '')))
      throw new Error('作品素材编码无效。')
    size += Buffer.byteLength(encoded, 'base64')
    if (size > 45 * 1024 * 1024) throw new Error('作品素材总大小超过 45 MB。')
    const mimeType = header[1]
    const ext = mimeType === 'video/quicktime' ? 'mov' : mimeType.split('/')[1]
    return { name: name + '.' + ext, mimeType, buffer: Buffer.from(encoded, 'base64') }
  }
  const kind = isVideo ? 'video' : 'image'
  const files = media.map((data, index) => file(data, kind, kind + '-' + (index + 1)))
  const cover = isVideo && payload.cover && file(payload.cover, 'image', 'cover')
  const origin = new URL(editorUrl).origin
  let submitted = false
  let stage = '打开官网投稿页'
  try {
    await page.goto(editorUrl, { waitUntil: 'domcontentloaded', timeout: 30000 })
    const officialFrames = () => page.frames().filter(frame => frame.url().startsWith(origin + '/'))
    // Select the image-post mode explicitly. A video editor may also have an
    // image file input for the cover, which must never receive the post's images.
    const deadline = Date.now() + 20000
    let tab
    while (!isVideo && !tab && Date.now() < deadline) {
      for (const frame of officialFrames()) {
        const candidate = frame.getByText(imageTabs, { exact: true }).filter({ visible: true }).first()
        if (await candidate.isVisible()) { tab = candidate; break }
      }
      if (!tab) await new Promise(resolve => setTimeout(resolve, 250))
    }
    if (!isVideo && !tab) throw new Error('该账号的官网投稿页未显示图文入口，请核对该账号的图文发布权限。')
    if (tab) await tab.click()
    stage = isVideo ? '上传视频' : '上传图片'
    options.onProgress?.('uploadTarget')
    // The Channels editor can mount its frame after the main page is ready.
    const uploadSelector = isVideo ? videos : images
    const uploadDeadline = Date.now() + 60000
    let form
    while (!form && Date.now() < uploadDeadline) {
      for (const frame of officialFrames()) {
        if (await frame.locator(uploadSelector).count()) { form = frame; break }
      }
      if (!form) await page.waitForTimeout(250)
    }
    if (!form) throw new Error('官网未显示作品上传入口，请在该账号的创作中心核对投稿权限。尚未点击发布。')
    const upload = form.locator(uploadSelector)
    if (await upload.count() !== 1) throw new Error('官网素材上传控件无法确认，已停止提交。')
    if (files.length > 1 && !await upload.evaluate(el => el.multiple))
      throw new Error('官网当前入口仅支持单张图片，尚未提交作品。')
    let verifiedByUser = false
    if (origin === 'https://cp.kuaishou.com') {
      const verification = observeKwaiPrecheck(form, options.onProgress ?? (() => {}))
      try {
        await upload.setInputFiles(files)
        stage = '等待快手素材预览'
        await waitForKwaiUpload(form, isVideo, verification.state, options.signal)
        verifiedByUser = verification.state.requested
      }
      finally { verification.stop() }
    }
    else await upload.setInputFiles(files)
    stage = '填写标题和正文'
    options.onProgress?.('fillTarget')
    await fillCreatorPostText(form, page, origin, payload)
    if (cover) {
      stage = '设置视频封面'
      const input = form.locator(images)
      if (!await input.count()) await form.getByText(/^(设置封面|编辑封面|选择封面|上传封面)$/).filter({visible:true}).first().click({ timeout: 10000 })
      if (await input.count() !== 1) throw new Error('无法确认视频封面上传位置，尚未提交作品。')
      await input.setInputFiles(cover)
      const dialog = form.getByRole('dialog').filter({visible:true}).last()
      if (await dialog.isVisible()) await dialog.getByRole('button', {name:/^(完成|确认|确定|保存)$/}).click()
    }
    if (!form.url().startsWith(origin + '/')) throw new Error('官网页面已跳转，已停止提交。')
    const kwai = origin === 'https://cp.kuaishou.com'
    const successText = /^(?:(?:图文|视频|作品)?发布成功|发表成功|已成功发表|作品已提交审核)[！!。]?$/
    const kwaiToast = form.getByText(/^内容发布成功[！!。]?$/)
    const visibleReceipts = form.getByText(successText)
    const receipt = (kwai ? visibleReceipts.or(kwaiToast) : visibleReceipts).filter({ visible: true }).first()
    if (await receipt.isVisible()) throw new Error('官网页面上已有发布结果，请先核对作品列表。')
    stage = '等待发布按钮'
    const publish = await readyCreatorPublishControl(form, origin)
    if (verifiedByUser) await options.recheckAccount()
    if (options.signal?.aborted) throw new Error('工作台发布连接已关闭，尚未点击发布。')
    const results = origin === 'https://creator.douyin.com'
      ? []
      : [receipt.waitFor({ timeout: 30000 }).then(() => ({ success: true }))]
    if (kwai) {
      // Only the final creation request acknowledges this post. Upload,
      // cover, preflight and draft endpoints can all return result=1 earlier.
      const submitPath = isVideo ? /^\/rest\/cp\/works\/v[23]\/video\/pc\/(?:isolation\/)?submit$/
        : /^\/rest\/cp\/works\/atlas\/pc\/publish(?:\/submit)?$/
      results.push(page.waitForResponse(response => {
        const url = new URL(response.url())
        return url.origin === origin && submitPath.test(url.pathname)
          && response.request().method() === 'POST' && response.frame() === form
      }, { timeout: 30000 }).then(async response => {
        const data = await response.json()
        if (!response.ok() || !Number.isInteger(data?.result)) throw new Error('缺少快手发布回执。')
        if (data.result !== 1)
          return { success: false, message: typeof data.message === 'string' && data.message.trim() || `错误码 ${data.result}` }
        return { success: true }
      }))
    }
    if (origin === 'https://creator.douyin.com') {
      results.push(page.waitForResponse(response => {
        const url = new URL(response.url())
        return response.frame() === form && url.origin === origin && /^\/web\/api\/media\/aweme\/create\/?$/.test(url.pathname)
          && response.request().method() === 'POST'
      }, { timeout: 30000 }).then(async response => {
        const data = await response.json()
        if (!response.ok() || (data?.status_code != null && Number(data.status_code) !== 0))
          return { success: false, message: typeof data?.status_msg === 'string' ? data.status_msg : '官网拒绝提交。' }
        const rawId = data?.aweme?.aweme_id ?? data?.item_id ?? data?.data?.item_id
        const id = rawId == null ? '' : String(rawId)
        if (data?.status_code != null && Number(data.status_code) !== 0 || !/^\d+$/.test(id))
          throw new Error('官网未返回作品编号。')
        return { success: true, workId: id }
      }))
    }
    submitted = true
    stage = '核对发布回执'
    options.onProgress?.('waitReceipt')
    const [result] = await Promise.all([Promise.any(results), publish.click({ timeout: 10000 })])
    if (!result.success) throw new Error((kwai ? '快手' : '抖音') + '提交失败：' + result.message)
    return result
  }
  catch (error) {
    if (!submitted) return {notSubmitted:true, message:/^[\u3400-\u9fff]/.test(error?.message || '') ? error.message : '官网在「'+stage+'」时停止，尚未提交作品。'}
    if (/^[\u3400-\u9fff]/.test(error?.message || '')) throw error
    const reason = error?.name === 'TimeoutError' ? '超时' : page.isClosed() ? '账号窗口已关闭' : '操作失败'
    console.warn('[creator-post]', new URL(editorUrl).hostname, stage, error?.name, { submitted })
    throw new Error(submitted ? '官网未确认发布，请先核对作品列表。' : `官网在「${stage}」时${reason}，尚未点击发布。`)
  }
}
