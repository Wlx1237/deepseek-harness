/** Browser entry for the Easel workspace panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/easel',
  meta() {
    return { stylesheets: { 'panel.css': { text: () => `
      .ym-easel { display: flex; flex-flow: column; min-width: 0; min-height: 0; width: 100%; height: 100%; color: var(--dsw-alias-label-primary); }
      .ym-easel header { padding: 10px 16px; border-bottom: 1px solid var(--dsw-alias-border-l2); }
      .ym-easel h1 { font-size: 17px; margin: 0; font-weight: 500; }
      .ym-easel iframe { flex: 1; min-height: 0; width: 100%; border: 0; }
      .ym-easel .feedback { padding: 8px 16px; }
      .ym-easel button { font: inherit; color: inherit; background: var(--dsw-alias-bg-layer-2); padding: 8px; border: 1px solid var(--dsw-alias-border-l4); border-radius: 6px; }
    ` } } }
  },
  factory(require) {
    const React = require('react')
    const { IconFolderOpenRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
    const el = React.createElement
    const scope = 'yingmengEasel'
    const panel = 'yingmeng-easel'
    const storageKey = '@yingmeng/easel/workbench-url'
    const labels = {
      zh: { title: '创作工作台', loading: '正在连接创作工作台…', failed: '无法连接创作工作台。请确认 Easel 服务已启动并支持嵌入视图。', retry: '重新连接' },
      en: { title: 'Creator workspace', loading: 'Connecting to the creator workspace…', failed: 'Unable to connect to the creator workspace. Check that the Easel service is running and supports the embedded view.', retry: 'Reconnect' },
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
    function Workbench({ t, theme }) {
      const [address] = React.useState(initialAddress)
      const [attempt, setAttempt] = React.useState(0)
      const [connection, setConnection] = React.useState('loading')
      const frame = React.useRef(null)
      const source = new URL(address)
      source.searchParams.set('view', 'harness')
      React.useEffect(() => {
        const origin = new URL(address).origin
        const probe = () => frame.current?.contentWindow?.postMessage('yingmeng:easel:probe:v1', origin)
        const syncTheme = () => frame.current?.contentWindow?.postMessage({
          type: 'yingmeng:easel:theme:v1', scheme: theme.current(),
        }, origin)
        setConnection('loading')
        const timer = window.setInterval(probe, 500)
        const deadline = window.setTimeout(() => {
          window.clearInterval(timer)
          setConnection('failed')
        }, 12000)
        const ready = event => {
          if (event.source !== frame.current?.contentWindow || event.origin !== origin) return
          if (event.data === 'yingmeng:easel:toggle-theme:v1') {
            theme.toggle()
            return
          }
          if (event.data !== 'yingmeng:easel:ready:v1') return
          syncTheme()
          window.clearInterval(timer)
          window.clearTimeout(deadline)
          setConnection('ready')
        }
        window.addEventListener('message', ready)
        const unsubscribe = theme.subscribe(syncTheme)
        return () => {
          unsubscribe()
          window.clearInterval(timer)
          window.clearTimeout(deadline)
          window.removeEventListener('message', ready)
        }
      }, [address, attempt, theme])
      return el('section', { className: 'ym-easel' },
        el('header', null, el('h1', null, t('title'))),
        connection !== 'ready' && el('div', { className: 'feedback', role: 'status' }, t(connection),
          connection === 'failed' && el('button', { type: 'button', onClick: () => setAttempt(value => value + 1) }, t('retry'))),
        el('iframe', { key: attempt, ref: frame, title: t('title'), src: source.href,
          referrerPolicy: 'no-referrer', style: { visibility: connection === 'ready' ? 'visible' : 'hidden' } }))
    }
    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(scope, labels))
        const t = ctx.locale.bind(scope)
        const theme = {
          current: () => ctx.theme.getTheme().active.colorScheme,
          toggle: () => ctx.theme.setTheme(ctx.theme.getTheme().active.colorScheme === 'dark' ? 'light' : 'dark'),
          subscribe: listener => ctx.on('theme/change', listener),
        }
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: panel, locale: scope, inject: () => ({ theme }) }, Workbench))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panel, order: 18, locale: scope, label: () => t('title'),
        }, ({ size }) => el(IconFolderOpenRegular, { size })))
      },
    }
  },
})
