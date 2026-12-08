/** Browser entry for the matrix publishing panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/matrix-publish',
  meta() {
    return { stylesheets: { 'matrix.css': { text: () => `
      .ym-matrix { height:100%; min-width:0; overflow:auto; color:var(--dsw-alias-label-primary); }
      .ym-matrix .wrap { max-width:980px; padding:clamp(18px,4vw,48px); margin:auto; }
      .ym-matrix h1 { margin:0; font-size:26px; letter-spacing:-.03em; }
      .ym-matrix h2,.ym-matrix legend { font-size:17px; font-weight:600; margin:0; }
      .ym-matrix .row { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
      .ym-matrix section,.ym-matrix details { margin-block:24px; }
      .ym-matrix .note,.ym-matrix fieldset { margin:12px 0; border:1px solid var(--dsw-alias-border-l2); border-radius:12px; padding:16px; min-width:0; }
      .ym-matrix strong,.ym-matrix p,.ym-matrix small { overflow-wrap:anywhere; }
      .ym-matrix small,.ym-matrix .secondary { color:var(--dsw-alias-label-secondary); }
      .ym-matrix p { margin:8px 0 12px; white-space:pre-wrap; }
      .ym-matrix .choices { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
      .ym-matrix .choice,.ym-matrix button { display:inline-flex; align-items:center; gap:6px; border:1px solid var(--dsw-alias-border-l4); border-radius:8px; padding:7px 12px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
      .ym-matrix input[type=checkbox] { margin:0; }
      .ym-matrix .primary { background:var(--dsw-alias-label-primary); color:var(--dsw-alias-bg-layer-1); border-color:transparent; font-weight:550; }
      .ym-matrix button:disabled { opacity:.55; cursor:default; }
      .ym-matrix summary { cursor:pointer; font-weight:550; }
      .ym-matrix form { display:grid; gap:12px; margin-top:12px; }
      .ym-matrix form label { display:grid; gap:5px; }
      .ym-matrix input:not([type=checkbox]),.ym-matrix textarea { padding:8px; min-width:0; box-sizing:border-box; width:100%; border:1px solid var(--dsw-alias-border-l4); border-radius:6px; background:transparent; color:inherit; font:inherit; }
      .ym-matrix .result { display:flex; flex-wrap:wrap; align-items:baseline; gap:8px 16px; padding:9px 0; border-bottom:1px solid var(--dsw-alias-border-l2); }
      .ym-matrix .result span:first-child { flex:1; min-width:min(180px,100%); overflow-wrap:anywhere; }
      .ym-matrix .notice { padding:10px 14px; border-inline-start:3px solid currentColor; background:var(--dsw-alias-bg-layer-2); margin-block:12px; }
      .ym-matrix .login-img { display:block; width:min(100%,540px); margin-block:8px; }
      .ym-matrix .action { margin-top:12px; }
      .ym-matrix .asset { width:min(180px,100%); max-height:180px; object-fit:contain; vertical-align:top; margin:8px 8px 0 0; }
      .ym-matrix a { color:inherit; text-decoration:underline; }
    ` } } }
  },
  factory(require) {
    const React = require('react')
    const { IconSendOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
    const h = React.createElement
    const scope = 'yingmengMatrix'
    const panel = 'yingmeng-matrix'
    const labels = {
      zh: {
        title:'矩阵发布', platform:'小红书', trial:'演练模式 · 使用示例账号，不会向小红书投稿', live:'真实发布 · 公开笔记',
        accounts:'发布账号', connect:'连接小红书账号', reconnect:'重新登录', emptyAccounts:'先连接一个小红书账号。', none:'暂无内容，请添加待发图文或视频。',
        assign:'将内容分配给账号', image:'图文', video:'视频', add:'添加待发内容', name:'标题（最多 20 个字符）', body:'正文', media:'笔记图片或一个视频（总计 48 MiB 以内）',cover:'视频封面（选填）',save:'保存内容',
        preview:'预览分配', count:'已选发布项',review:'核对发布明细', change:'返回分配',confirm:'确认发布', simulate:'确认演练',
        history:'批次记录', batches:'目标', reviewPlan:'查看明细', emptyHistory:'确认前可在上方预览每个账号对应的笔记。',pending:'待确认',waiting:'排队中', sending:'提交中', simulated:'演练完成',sent:'已取得作品回执',login:'待重新登录',check:'待人工核对',link:'查看作品',refresh:'刷新',loading:'正在读取矩阵数据…',
        scan:'在小红书官方页面扫码，完成后确认账号。',scanImage:'小红书官方登录窗口',bind:'已完成扫码，核对账号',cancel:'关闭登录',busy:'正在处理…', historyPlan:'批次',
        HOST:'执行环境未就绪，请检查连接并刷新。', OWNER:'当前连接没有运营权限。', MEDIA:'请填写标题，选择 1–9 张图片或一个视频，封面仅用于视频。', SIZE:'素材总量超过 48 MiB。',IDENTITY:'登录账号与所选账号不一致。',DUPLICATE:'这个小红书账号已经绑定，请在已有账号旁重新登录。',LOGIN:'官网尚未确认登录，请先完成扫码。',SESSION:'登录窗口已过期，请重新连接。',BUSY:'该账号正在使用，请稍后再试。',OFFICIAL:'官方验证页暂不支持在此显示。',PLAN:'未找到批次。',SELECTION:'账号或素材选择已变更，请刷新。',CONFLICT:'批次内容发生冲突，请返回重新预览。',FORMAT:'请求内容无效。', ROUTE:'插件服务不可用，请刷新。'
      },
      en: {
        title:'Matrix publishing', platform:'Xiaohongshu',trial:'Rehearsal · sample accounts, no posts are sent',live:'Live publishing · public posts',
        accounts:'Publishing accounts',connect:'Connect Xiaohongshu account',reconnect:'Sign in again',emptyAccounts:'Connect a Xiaohongshu account to start.',none:'Add images or a video to start.',
        assign:'Assign content to accounts',image:'Images',video:'Video',add:'Add content',name:'Title (up to 20 characters)',body:'Post text',media:'Images or one video (48 MiB total)',cover:'Video cover (optional)',save:'Save content',
        preview:'Preview assignments',count:'Selected targets',review:'Review assignments',change:'Back to assignments',confirm:'Confirm publishing',simulate:'Run rehearsal',history:'Batch history',batches:'targets',reviewPlan:'View details',emptyHistory:'Preview assignments above before confirming.',pending:'Awaiting confirmation',waiting:'Queued',sending:'Submitting',simulated:'Rehearsed',sent:'Receipt received',login:'Sign-in needed',check:'Check in creator center',link:'View post',refresh:'Refresh',loading:'Loading publishing data…',scan:'Scan the official QR code, then verify the account.',scanImage:'Official Xiaohongshu sign-in window',bind:'Verify signed-in account',cancel:'Close sign-in',busy:'Working…',historyPlan:'Batch',
        HOST:'Host unavailable. Check the connection and refresh.',OWNER:'Operator access required.',MEDIA:'Enter a title and select 1–9 images or one video. Only videos accept a cover.',SIZE:'Media exceeds 48 MiB.',IDENTITY:'The signed-in account differs from the selected account.',DUPLICATE:'This account is already linked. Sign in through its existing entry.',LOGIN:'Complete sign-in on the official page first.',SESSION:'Sign-in expired. Connect again.',BUSY:'This account is busy. Try again shortly.',OFFICIAL:'This verification page cannot be displayed here.',PLAN:'Batch not found.',SELECTION:'Refresh the available accounts and content.',CONFLICT:'The batch changed. Preview it again.',FORMAT:'Invalid request.', ROUTE:'Plugin service unavailable.'
      },
    }
    async function request(path,data,signal) {
      const post = data !== undefined
      const form = data instanceof FormData
      const res = await fetch(new URL('api/yingmeng-matrix/' + path, document.baseURI), {
        method:post ? 'POST':'GET', signal, cache:'no-store', credentials:'same-origin',
        headers: post ? { 'x-yingmeng-matrix':'operator', ...(form ? {} : {'content-type':'application/json'}) } : {},
        body:post ? (form ? data : JSON.stringify(data)) : undefined,
      })
      const value = await res.json().catch(() => ({}))
      if (!res.ok || value.error) throw new Error(value.error || (res.status === 403 ? 'OWNER' : 'HOST'))
      return value
    }
    function Workbench({t}) {
      const [data,setData] = React.useState()
      const [choices,select] = React.useState({})
      const [planId,view] = React.useState()
      const [ticket,setTicket] = React.useState()
      const [shot,setShot] = React.useState()
      const [busy,setBusy] = React.useState(false)
      const [error,setError] = React.useState()
      const guard = React.useRef(false)
      const requestId = React.useRef()
      const revision = React.useRef(0)
      const refresh = React.useCallback(async signal => {
        const n = ++revision.current
        const value = await request('state',undefined,signal)
        if (n === revision.current && !signal?.aborted) setData(value)
      },[])
      const report = e => setError(Object.hasOwn(labels.en,e.message) ? e.message : 'HOST')
      const hasWork = data?.plans.some(p => p.confirmed && p.targets.some(x => ['sending','waiting'].includes(x.state)))
      React.useEffect(() => {
        const abort = new AbortController()
        const load = () => refresh(abort.signal).catch(e => { if (!abort.signal.aborted) report(e) })
        load()
        const timer = hasWork && setInterval(load,1800)
        return () => { abort.abort(); clearInterval(timer) }
      },[refresh,hasWork])
      React.useEffect(() => {
        if (!ticket) return
        const abort = new AbortController()
        let timer
        async function scan() {
          try {
            const fresh = await request('login/scan',{ticket},abort.signal)
            if (!abort.signal.aborted) { setShot(fresh.image); timer = setTimeout(scan,3500) }
          } catch(e) { if (!abort.signal.aborted) { report(e); if (e.message === 'SESSION') setTicket(undefined) } }
        }
        scan()
        return () => { abort.abort(); clearTimeout(timer) }
      },[ticket])
      async function run(fn) {
        if (guard.current) return
        guard.current = true; setBusy(true); setError(undefined)
        try { await fn(); await refresh() } catch(e) { report(e) }
        finally { guard.current = false; setBusy(false) }
      }
      const btn = (key,fn,disabled=false,primary=false) => h('button',{type:'button',disabled:busy || disabled,onClick:() => run(fn),className:primary?'primary':undefined},t(key))
      const open = async id => { const r = await request('login/open',id ? {id} : {}); setShot(undefined); setTicket(r.ticket) }
      const close = () => { setTicket(undefined); setShot(undefined) }
      const pairs = Object.entries(choices).flatMap(([m,ids]) => ids.map(a => [m,a]))
      const preview = async () => {
        requestId.current ??= crypto.randomUUID()
        const p = await request('prepare',{id:requestId.current,pairs}); view(p.id)
      }
      const plan = data?.plans.find(p => p.id === planId)
      function mediaPreview(id) {
        const material = data.materials.find(m => m.id === id)
        if (!material?.media?.length) return null
        return h('details',null,h('summary',null,t(material.kind),' · ',material.media.length),
          material.media.map(f => {
            const src = new URL('api/yingmeng-matrix/assets/'+id+'/'+f.position,document.baseURI).href
            return f.mime.startsWith('video/') ? h('video',{key:src,src,controls:true,preload:'none',className:'asset'}) :
              h('img',{key:src,src,alt:material.title+' · '+(f.position+1),loading:'lazy',className:'asset'})
          }))
      }
      function targets(p) {
        return p.targets.map((x,i) => h('div',{className:'result',key:i},
          h('span',null,h('strong',null,x.title),' · ',x.name,' (',x.uid,')',!p.confirmed && h('p',null,x.body),!p.confirmed && mediaPreview(x.material)),
          h('span',null,t(p.confirmed ? x.state : 'pending')),
          x.work && h('a',{href:'https://www.xiaohongshu.com/explore/'+encodeURIComponent(x.work),target:'_blank',rel:'noreferrer'},t('link'))))
      }
      const upload = h('details',null,h('summary',null,t('add')),h('form',{onSubmit:e => {
        e.preventDefault(); const form = e.currentTarget
        const payload = new FormData(form); if (!payload.get('cover')?.size) payload.delete('cover')
        void run(async () => { await request('materials',payload); form.reset(); form.closest('details').open=false })
      }},h('label',null,t('name'),h('input',{name:'title',required:true,maxLength:20})),
      h('label',null,t('body'),h('textarea',{name:'body',maxLength:1000,rows:3})),
      h('label',null,t('media'),h('input',{type:'file',name:'media',multiple:true,required:true,accept:'image/jpeg,image/png,image/webp,video/mp4,video/quicktime'})),
      h('label',null,t('cover'),h('input',{type:'file',name:'cover',accept:'image/jpeg,image/png,image/webp'})),
      h('div',null,h('button',{disabled:busy},t('save')))))
      return h('main',{className:'ym-matrix'},h('div',{className:'wrap'},
        h('header',{className:'row'},h('h1',null,t('title')),h('span',null,t('platform'))),
        error && h('div',{role:'alert',className:'notice'},t(error),' ',btn('refresh',() => Promise.resolve())),
        !data ? h('p',{role:'status'},t('loading')) : h(React.Fragment,null,
        h('p',{className:'notice'},t(data.trial ? 'trial':'live')),
        h('section',null,h('div',{className:'row'},h('h2',null,t('accounts')),!data.trial && btn('connect',() => open(),!!ticket)),
          data.accounts.length ? h('div',{className:'choices action'},data.accounts.map(a => h('span',{key:a.id,className:'choice'},a.name,h('small',null,a.uid),!data.trial && btn('reconnect',() => open(a.id),!!ticket)))) : h('p',null,t('emptyAccounts')),
          ticket && h('div',{className:'note'},h('p',null,t('scan')),shot && h('img',{className:'login-img',src:shot,alt:t('scanImage')}),h('div',{className:'choices'},
            btn('bind',async () => { await request('login/bind',{ticket}); close() }),btn('cancel',async () => { try { await request('login/cancel',{ticket}) } finally { close() } })))),
        plan ? h('section',null,h('h2',null,t('review')),targets(plan),h('div',{className:'choices action'},
          btn('change',async () => view(undefined)),
          !plan.confirmed && btn(data.trial?'simulate':'confirm',async () => { await request('confirm',{id:plan.id}); select({}); requestId.current=undefined },false,true))) :
        h('section',null,h('h2',null,t('assign')),upload,
          !data.materials.length && h('p',null,t('none')),
          data.materials.map(m => h('fieldset',{key:m.id},h('legend',null,m.title),h('small',null,t(m.kind)),h('p',null,m.body),
            h('div',{className:'choices'},data.accounts.map(a => h('label',{className:'choice',key:a.id},
              h('input',{type:'checkbox',checked:(choices[m.id] || []).includes(a.id),disabled:busy,onChange:e => {
                const checked=e.target.checked; requestId.current=undefined
                select(s => ({...s,[m.id]:checked ? [...(s[m.id]||[]),a.id] : (s[m.id]||[]).filter(id => id!==a.id)}))
              }}),a.name,h('small',null,a.uid)))))),
          h('div',{className:'row'},h('span',null,t('count'),' · ',pairs.length),btn('preview',preview,!pairs.length,true))),
        h('section',null,h('h2',null,t('history')),!data.plans.length && h('p',{className:'secondary'},t('emptyHistory')),
          data.plans.map(p => h('div',{className:'result',key:p.id},h('span',null,t('historyPlan'),' ',p.id.slice(0,8),' · ',p.targets.length,' ',t('batches')),
            !p.confirmed && h('small',null,t('pending')),btn('reviewPlan',async () => view(p.id))))))))
    }
    return { inject:['slots','locale'], apply(ctx) {
      ctx.effect(() => ctx.locale.register(scope,labels))
      const t = ctx.locale.bind(scope)
      ctx.slots.inject('main',() => ctx.slots.register({name:'main',key:panel,locale:scope,inject:() => ({t})},Workbench))
      ctx.slots.inject('sidebar.panellist',() => ctx.slots.register({name:'sidebar.panellist',id:panel,order:19,locale:scope,label:() => t('title')},
        ({size}) => h(IconSendOutlineRegular,{size})))
    } }
  },
})
