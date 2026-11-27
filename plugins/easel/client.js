/** Browser entry for the Easel workspace panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/easel',
  meta() {
    return { stylesheets: { 'panel.css': { text: () => `
      .ym-easel { box-sizing: border-box; margin: 0 auto; max-width: 740px; width: 100%; padding: 32px clamp(16px, 5%, 48px); overflow: auto; color: var(--dsw-alias-label-primary); }
      .ym-easel h1 { font-size: 22px; font-weight: 500; }
      .ym-easel nav { display: grid; margin: 24px 0; }
      .ym-easel nav a { display: flex; align-items: center; justify-content: space-between; padding: 14px 4px; color: inherit; border-bottom: 1px solid var(--dsw-alias-border-l2); text-decoration: none; }
      .ym-easel nav a:hover, .ym-easel nav a:focus-visible { color: var(--dsw-alias-brand-primary); }
      .ym-easel form { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
      .ym-easel label { flex: 1 1 220px; display: grid; gap: 6px; }
      .ym-easel input, .ym-easel button { font: inherit; color: inherit; background: var(--dsw-alias-bg-layer-2); padding: 8px; border: 1px solid var(--dsw-alias-border-l4); border-radius: 6px; }
    ` } } }
  },
  factory(require) {
    const React = require('react')
    const { IconFolderOpenRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
    const el = React.createElement
    const scope = 'yingmengEasel'
    const panel = 'yingmeng-easel'
    const storageKey = '@yingmeng/easel/workbench-url'
    const pages = ['skills', 'outputs', 'accounts', 'profile']
    const labels = {
      zh: { title: 'Easel', skills: '技能库', outputs: '内容库', accounts: '账号', profile: '画像', address: 'Easel 工作台地址', save: '保存地址', invalid: '请输入有效的 HTTP 或 HTTPS 工作台地址', stored: '地址已保存', unavailable: '当前浏览器无法保存地址' },
      en: { title: 'Easel', skills: 'Skill library', outputs: 'Content library', accounts: 'Accounts', profile: 'Personas', address: 'Easel workspace URL', save: 'Save address', invalid: 'Enter an HTTP or HTTPS workspace URL', stored: 'Address saved', unavailable: 'Browser storage is unavailable' },
    }
    function baseUrl(value) {
      try {
        const url = new URL(value)
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) return null
        return url.href
      } catch { return null }
    }
    function initialAddress() {
      try { return baseUrl(localStorage.getItem(storageKey)) ?? 'http://127.0.0.1:7860/' }
      catch { return 'http://127.0.0.1:7860/' }
    }
    function Workbench({ t }) {
      const [address, setAddress] = React.useState(initialAddress)
      const [draft, setDraft] = React.useState(address)
      const [status, setStatus] = React.useState('')
      function save(event) {
        event.preventDefault()
        const url = baseUrl(draft)
        if (!url) { setStatus('invalid'); return }
        try { localStorage.setItem(storageKey, url) }
        catch { setStatus('unavailable'); return }
        setAddress(url)
        setDraft(url)
        setStatus('stored')
      }
      return el('section', { className: 'ym-easel' },
        el('h1', null, t('title')),
        el('nav', { 'aria-label': t('title') }, pages.map(page => el('a', {
          key: page, href: address + '#/' + page, target: '_blank', rel: 'noopener noreferrer',
        }, t(page), el('span', { 'aria-hidden': true }, '↗')))),
        el('form', { onSubmit: save }, el('label', null, t('address'), el('input', {
          type: 'url', required: true, value: draft, onChange: event => { setDraft(event.target.value); setStatus('') },
        })), el('button', { type: 'submit' }, t('save'))),
        status && el('p', { role: 'status' }, t(status)))
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(scope, labels))
        const t = ctx.locale.bind(scope)
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: panel, locale: scope }, Workbench))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panel, order: 18, locale: scope, label: () => t('title'),
        }, ({ size }) => el(IconFolderOpenRegular, { size })))
      },
    }
  },
})
