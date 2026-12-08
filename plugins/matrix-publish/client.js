/** Browser entry for the matrix publishing panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/matrix-publish',
  meta() {
    return { stylesheets: { 'matrix.css': { text: () => `
      .ym-matrix { --paper:#faf9f6; --card:#fff; --ink:#24221e; --muted:#6b6861; --line:#e5e2db; --brand:#795823; --wash:#f3eee3; --onbrand:#fff; }
      [data-ds-dark-theme] .ym-matrix { --paper:#161616; --card:#212120; --ink:#f6f4ef; --muted:#b9b7b1; --line:#393833; --brand:#e4c792; --wash:#332f27; --onbrand:#211e18; }
      .ym-matrix { background:var(--paper); height:100%; min-width:0; overflow:auto; color:var(--ink); }
      .ym-matrix .wrap { max-width:1500px; box-sizing:border-box; padding:clamp(14px,2.3vw,32px); margin:auto; }
      .ym-matrix h1 { margin:0; font-size:22px; letter-spacing:-.03em; }
      .ym-matrix h2,.ym-matrix legend { font-size:17px; font-weight:600; margin:0; }
      .ym-matrix .row { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
      .ym-matrix section,.ym-matrix details { margin-block:24px; }
      .ym-matrix .note,.ym-matrix fieldset { margin:12px 0; border:1px solid var(--line); border-radius:12px; padding:16px; min-width:0; }
      .ym-matrix strong,.ym-matrix p,.ym-matrix small { overflow-wrap:anywhere; }
      .ym-matrix small,.ym-matrix .secondary { color:var(--muted); }
      .ym-matrix p { margin:8px 0 12px; white-space:pre-wrap; }
      .ym-matrix .choices { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }
      .ym-matrix .choice,.ym-matrix button { display:inline-flex; align-items:center; gap:6px; border:1px solid var(--line); border-radius:8px; padding:7px 12px; background:transparent; color:inherit; font:inherit; cursor:pointer; }
      .ym-matrix input[type=checkbox] { margin:0; }
      .ym-matrix .primary { background:var(--brand); color:var(--onbrand); border-color:transparent; font-weight:550; }
      .ym-matrix button:disabled { opacity:.55; cursor:default; }
      .ym-matrix summary { cursor:pointer; font-weight:550; }
      .ym-matrix form { display:grid; gap:12px; margin-top:12px; }
      .ym-matrix form label { display:grid; gap:5px; }
      .ym-matrix input:not([type=checkbox]),.ym-matrix textarea { padding:8px; min-width:0; box-sizing:border-box; width:100%; border:1px solid var(--line); border-radius:6px; background:transparent; color:inherit; font:inherit; }
      .ym-matrix .result { display:flex; flex-wrap:wrap; align-items:baseline; gap:8px 16px; padding:9px 0; border-bottom:1px solid var(--line); }
      .ym-matrix .result span:first-child { flex:1; min-width:min(180px,100%); overflow-wrap:anywhere; }
      .ym-matrix .notice { padding:10px 14px; border-inline-start:3px solid currentColor; background:var(--wash); margin-block:12px; }
      .ym-matrix .login-img { display:block; width:min(100%,540px); margin-block:8px; }
      .ym-matrix .action { margin-top:12px; }
      .ym-matrix .asset { width:min(180px,100%); max-height:180px; object-fit:contain; vertical-align:top; margin:8px 8px 0 0; }
      .ym-matrix .tabs { display:flex; flex-wrap:wrap; gap:4px; margin:22px 0; border-bottom:1px solid var(--line); }
      .ym-matrix .tabs button { border:0; border-radius:0; padding:10px 14px; color:var(--muted); border-bottom:2px solid transparent; }
      .ym-matrix .tabs button[aria-current=page] { border-color:var(--brand); color:var(--brand); font-weight:650; }
      .ym-matrix .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(140px,100%),1fr)); gap:12px; margin-top:14px; }
      .ym-matrix button.platform-card { display:flex; flex-direction:column; justify-content:center; gap:7px; min-height:110px; padding:14px; border-radius:12px; background:var(--card); }
      .ym-matrix .platform-card img { width:44px; height:44px; object-fit:contain; }
      .ym-matrix .platform-card small { color:var(--brand); }
      .ym-matrix .platform-card:hover,.ym-matrix button:focus-visible { outline:2px solid var(--brand); outline-offset:2px; }
      .ym-matrix .sheet,.ym-matrix .note,.ym-matrix fieldset { background:var(--card); }
      .ym-matrix .sheet { padding:clamp(16px,3vw,26px); border:1px solid var(--line); border-radius:14px; }
      .ym-matrix .account-row { padding:14px 0; border-bottom:1px solid var(--line); }
      .ym-matrix .account-name { display:flex; align-items:center; gap:10px; }
      .ym-matrix .account-name img { width:36px; height:36px; object-fit:cover; border-radius:50%; }
      .ym-matrix .count { font-size:13px; color:var(--muted); font-variant-numeric:tabular-nums; }
      .ym-matrix .mode { color:var(--brand); background:var(--wash); border-radius:8px; padding:6px 10px; font-size:13px; }
      .ym-matrix .login-img { border-radius:8px; border:1px solid var(--line); }
      .ym-matrix { container-type:inline-size; font-size:14px; line-height:1.5; }
      .ym-matrix .workspace { display:grid; grid-template-columns:226px minmax(0,1fr); gap:20px; align-items:start; }
      .ym-matrix .channel-side { display:flex; flex-direction:column; justify-content:space-between; min-height:clamp(400px,65vh,800px); border:1px solid var(--line); border-radius:10px; background:var(--paper); box-shadow:0 1px 3px #0001; }
      .ym-matrix .side-body { padding:12px 8px; }
      .ym-matrix button.side-item { display:flex; width:100%; text-align:start; font-weight:550; border:0; padding:8px 10px; }
      .ym-matrix .side-item b,.ym-matrix .side-item img { width:24px; height:24px; object-fit:contain; border-radius:5px; text-align:center; }
      .ym-matrix .side-item:hover { background:var(--wash); }
      .ym-matrix .side-item[aria-pressed=true] { background:linear-gradient(100deg,var(--brand),color-mix(in srgb,var(--brand) 85%,#af935e)); color:var(--onbrand); }
      .ym-matrix .quantity { margin-inline-start:auto; border-radius:20px; font-size:12px; padding:1px 8px; background:#8882; }
      .ym-matrix .side-group { margin-top:8px; border-top:1px solid var(--line); }
      .ym-matrix .side-group p { margin:10px 10px 4px; font-size:12px; color:var(--muted); }
      .ym-matrix .channel-side footer { padding:12px; border-top:1px solid var(--line); }
      .ym-matrix .channel-side footer button { width:100%; justify-content:center; }
      .ym-matrix .outline,.ym-matrix .create-space { color:var(--brand); border-color:color-mix(in srgb,var(--brand) 50%,var(--line)); background:var(--paper); font-weight:600; }
      .ym-matrix .create-space { border-style:dashed; padding:10px 20px; }
      .ym-matrix .space-form { display:flex; flex-wrap:wrap; margin:0; }
      .ym-matrix .space-form input { flex:1; min-width:130px; }
      .ym-matrix .channel-content { min-width:0; }
      .ym-matrix .channel-content section { margin:0 0 12px; }
      .ym-matrix .space-card { border:1px solid var(--line); border-radius:12px; overflow:hidden; background:var(--card); }
      .ym-matrix .channel-content .space-card { margin-top:14px; }
      .ym-matrix .space-card header { padding:12px 16px; border-bottom:1px solid var(--line); }
      .ym-matrix .space-card h2 { display:flex; align-items:center; gap:8px; font-size:16px; }
      .ym-matrix .box-glyph { width:28px; height:28px; display:grid; place-items:center; border-radius:6px; background:var(--wash); color:var(--brand); }
      .ym-matrix p.empty { padding:30px 12px; text-align:center; color:var(--muted); margin:0; }
      .ym-matrix .account-row { padding:14px 16px; }
      .ym-matrix .channel-content .note { margin-top:0; }
      .ym-matrix .assignment-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr)); gap:8px; }
      .ym-matrix .assignment-grid .choice { display:grid; grid-template-columns:34px minmax(0,1fr) auto; gap:0 10px; justify-content:start; padding:9px 12px; }
      .ym-matrix .assignment-grid img { width:32px; height:32px; grid-column:1; grid-row:1/3; }
      .ym-matrix .assignment-grid input { grid-column:3; grid-row:1/3; accent-color:var(--brand); }
      .ym-matrix .assignment-grid strong,.ym-matrix .assignment-grid small { grid-column:2; }
      .ym-matrix legend { padding:0 4px; font-size:12px; color:var(--muted); }
      @container (max-width:710px) {
        .ym-matrix .workspace { grid-template-columns:minmax(0,1fr); gap:12px; }
        .ym-matrix .channel-side { min-height:0; }
        .ym-matrix .side-group { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
        .ym-matrix .side-group p { grid-column:1/-1; }
        .ym-matrix .channel-side footer { padding:6px 10px; }
      }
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
        title:'矩阵发布', xhs:'小红书', KWAI:'快手', douyin:'抖音', wxSph:'微信视频号', live:'正式发布',
        accounts:'账号管理',channels:'连接平台',connected:'已连接账号',connect:'登录账号',reconnect:'重新登录', emptyAccounts:'选择上方平台登录，完成后可在这里管理账号。', none:'暂无内容，请添加待发图文或视频。',
        assign:'将内容分配给账号', image:'图文', video:'视频', add:'上传发布素材', name:'标题（最多 20 个字符）', body:'正文', media:'笔记图片或一个视频（总计 48 MiB 以内）',cover:'视频封面（选填）',save:'保存内容',
        preview:'预览分配', count:'已选发布项',review:'核对发布明细', change:'返回分配',confirm:'确认发布',
        history:'批次记录', batches:'目标', reviewPlan:'查看明细', emptyHistory:'确认前可在上方预览每个账号对应的笔记。',pending:'待确认',waiting:'排队中', sending:'提交中', sent:'已取得作品回执',login:'待重新登录',check:'待人工核对',link:'查看作品',refresh:'刷新',loading:'正在读取矩阵数据…',
        scan:'在下方扫码，或在运行 Harness 的电脑上完成官网登录，再点「确认账号」。',scanImage:'官方登录窗口',bind:'确认账号',cancel:'关闭登录',busy:'正在处理…', historyPlan:'批次',
        fans:'粉丝',all:'全部频道',available:'可连接平台',myChannels:'我的频道',defaultSpace:'默认空间',addChannel:'添加频道',connectNew:'连接新频道',createSpace:'创建空间',spaceName:'空间名称',SPACE:'请输入未使用的空间名称（最多 48 个字符）。',noChannels:'暂无频道',back:'返回',spaces:'频道空间',picked:'已选账号',spaceSave:'创建',stop:'取消',choosePlatform:'选择要连接的平台', importHint:'上传已有图文或视频，然后为每条素材选择发布账号。', compose:'批量发布',verify:'校验登录',remove:'解绑',removeConfirm:'确认解绑此账号并取消其待发项？',removed:'已解绑取消',online:'已验证',offline:'需要登录',unknown:'待校验',newAccount:'添加账号',refreshImage:'刷新登录画面', videoOnly:'仅视频', KIND:'该平台暂不支持这种素材。',PLATFORM:'不支持此平台。',CREATOR_SIZE:'该平台的素材总量上限为 45 MiB。',sizeHint:'至多 45 MiB',emptyHistoryNew:'完成分配预览后，可在这里查看批次。',cancelRemove:'保留账号',
        HOST:'执行环境未就绪，请检查连接并刷新。', OWNER:'当前连接没有运营权限。', MEDIA:'请填写标题，选择 1–9 张图片或一个视频，封面仅用于视频。', SIZE:'素材总量超过 48 MiB。',IDENTITY:'登录账号与所选账号不一致。',DUPLICATE:'这个平台账号已经绑定，请在已有账号旁重新登录。',LOGIN:'官网尚未确认登录，请先完成扫码。',SESSION:'登录窗口已过期，请重新连接。',BUSY:'该账号正在使用，请稍后再试。',OFFICIAL:'官方验证页暂不支持在此显示。',PLAN:'未找到批次。',SELECTION:'账号或素材选择已变更，请刷新。',CONFLICT:'批次内容发生冲突，请返回重新预览。',FORMAT:'请求内容无效。', ROUTE:'插件服务不可用，请刷新。'
      },
      en: {
        title:'Matrix publishing', xhs:'Xiaohongshu', KWAI:'Kuaishou', douyin:'Douyin', wxSph:'WeChat Channels', live:'Live publishing',
        accounts:'Accounts',channels:'Connect a platform',connected:'Connected accounts',connect:'Sign in',reconnect:'Sign in again',emptyAccounts:'Choose a platform above to connect your first account.',none:'Add images or a video to start.',
        assign:'Assign content to accounts',image:'Images',video:'Video',add:'Upload media',name:'Title (up to 20 characters)',body:'Post text',media:'Images or one video (48 MiB total)',cover:'Video cover (optional)',save:'Save content',
        preview:'Preview assignments',count:'Selected targets',review:'Review assignments',change:'Back to assignments',confirm:'Confirm publishing',history:'Batch history',batches:'targets',reviewPlan:'View details',emptyHistory:'Preview assignments above before confirming.',pending:'Awaiting confirmation',waiting:'Queued',sending:'Submitting',sent:'Receipt received',login:'Sign-in needed',check:'Check in creator center',link:'View post',refresh:'Refresh',loading:'Loading publishing data…',scan:'Scan below or complete sign-in in the official window on the Harness computer, then verify the account.',scanImage:'Official sign-in window',bind:'Verify signed-in account',cancel:'Close sign-in',busy:'Working…',historyPlan:'Batch',
        fans:'Followers',all:'All channels',available:'Available platforms',myChannels:'My channels',defaultSpace:'Default space',addChannel:'Add channel',connectNew:'Connect a channel',createSpace:'Create space',spaceName:'Space name',SPACE:'Enter a unique space name of up to 48 characters.',noChannels:'No channels yet',back:'Back',spaces:'Channel spaces',picked:'Selected accounts',spaceSave:'Create',stop:'Cancel',choosePlatform:'Choose a platform to connect',importHint:'Upload existing images or a video, then choose accounts for each item.', compose:'Bulk publishing',verify:'Check sign-in',remove:'Disconnect',removeConfirm:'Disconnect this account and cancel its pending targets?',removed:'Cancelled after disconnect',online:'Verified',offline:'Sign-in required',unknown:'Unchecked',newAccount:'Add account',refreshImage:'Refresh sign-in view',videoOnly:'Video only',KIND:'This platform does not support this media type.',PLATFORM:'Unsupported platform.',CREATOR_SIZE:'This platform accepts up to 45 MiB in total.',sizeHint:'45 MiB limit',emptyHistoryNew:'Batches appear here after you preview assignments.',cancelRemove:'Keep account',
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
      const [filter,setFilter] = React.useState('all')
      const [chooseSpace,setChooseSpace] = React.useState()
      const [createSpace,setCreateSpace] = React.useState(false)
      const [tab,setTab] = React.useState('accounts')
      const [removeId,setRemoveId] = React.useState()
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
      const ticketRef = React.useRef()
      const mounted = React.useRef(false)
      React.useEffect(() => {
        mounted.current = true
        return () => {
          mounted.current = false
          if (ticketRef.current) void request('login/cancel',{ticket:ticketRef.current}).catch(() => {})
        }
      },[])
      async function run(fn) {
        if (guard.current) return
        guard.current = true; setBusy(true); setError(undefined)
        try { await fn(); await refresh() } catch(e) { if (e.message === 'SESSION') close(); report(e) }
        finally { guard.current = false; setBusy(false) }
      }
      const btn = (key,fn,disabled=false,primary=false) => h('button',{type:'button',disabled:busy || disabled,onClick:() => run(fn),className:primary?'primary':undefined},t(key))
      const scan = async token => { const result = await request('login/scan',{ticket:token}); setShot(result.image) }
      const open = async (platform,id,space='default') => {
        const result = await request('login/open',{platform,id,space})
        if (!mounted.current) { await request('login/cancel',{ticket:result.ticket}); return }
        ticketRef.current = result.ticket
        setChooseSpace(undefined); setShot(undefined); setTicket({platform,token:result.ticket})
        await scan(result.ticket)
      }
      const close = () => { ticketRef.current = undefined; setTicket(undefined); setShot(undefined) }
      const icon = platform => new URL('api/yingmeng-matrix/icons/'+data.platforms[platform].icon+'.svg',document.baseURI).href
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
          h('span',null,h('strong',null,x.title),' · ',t(x.platform),' / ',x.name,' (',x.uid,')',!p.confirmed && h('p',null,x.body),!p.confirmed && mediaPreview(x.material)),
          h('span',null,t(p.confirmed || x.state === 'removed' ? x.state : 'pending'),x.message && h('p',null,h('small',null,x.message))),
          x.work && x.platform === 'xhs' && h('a',{href:'https://www.xiaohongshu.com/explore/'+encodeURIComponent(x.work),target:'_blank',rel:'noreferrer'},t('link')), x.work && x.platform !== 'xhs' && h('small',null,x.work)))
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
      const realAccounts = data?.accounts ?? []
      const loginBox = ticket && h('div',{className:'note',role:'region','aria-label':t(ticket.platform)},
        h('h2',null,t(ticket.platform),' · ',t('connect')),h('p',null,t('scan')),
        shot && h('img',{className:'login-img',src:shot,alt:t('scanImage')}),
        h('div',{className:'choices'},btn('bind',async () => { await request('login/bind',{ticket:ticket.token}); close() },false,true),
          btn('refreshImage',() => scan(ticket.token)),btn('cancel',async () => { try { await request('login/cancel',{ticket:ticket.token}) } finally { close() } })))
      const platformKeys = Object.keys(data?.platforms ?? {})
      const counts = key => realAccounts.filter(a => a.platform === key).length
      const accountRow = a => h('div',{key:a.id,className:'account-row'},
            h('div',{className:'row'},h('div',{className:'account-name'},h('img',{src:a.avatar || icon(a.platform),alt:'',referrerPolicy:'no-referrer'}),
              h('div',null,h('strong',null,a.name),h('div',null,h('small',null,t(a.platform),' · ',a.uid,' · ',t(a.status),
                a.fans != null && ' · '+t('fans')+' '+a.fans.toLocaleString())))),
              h('div',{className:'choices'},
                btn('verify',() => request('accounts/check',{id:a.id,platform:a.platform}),!!ticket),
                btn('reconnect',() => open(a.platform,a.id),!!ticket),btn('remove',async () => setRemoveId(a.id),!!ticket))),
            removeId === a.id && h('div',{className:'notice'},h('p',null,t('removeConfirm')),
              h('div',{className:'choices'},btn('remove',async () => {
                await request('accounts/remove',{id:a.id,platform:a.platform}); setRemoveId(undefined)
                select(s => Object.fromEntries(Object.entries(s).map(([key,ids]) => [key,ids.filter(id => id !== a.id)])))
                requestId.current=undefined
              }),btn('cancelRemove',async () => setRemoveId(undefined)))))
      function choosePlatform(key) {
        if (counts(key)) {setChooseSpace(undefined);setFilter(key);return}
        void run(() => open(key))
      }
      const side = h('aside',{className:'channel-side','aria-label':t('channels')},
        h('div',{className:'side-body'},
          h('button',{className:'side-item',type:'button','aria-pressed':filter==='all',disabled:!!ticket,
            onClick:() => {setFilter('all');setChooseSpace(undefined)}},h('b',{'aria-hidden':true},'▦'),t('all'),h('span',{className:'quantity'},realAccounts.length)),
          [true,false].map(hasAccounts => {
            const keys = platformKeys.filter(key => !!counts(key) === hasAccounts)
            return keys.length > 0 && h('div',{key:String(hasAccounts),className:'side-group'},
              h('p',null,t(hasAccounts?'myChannels':'available')),
              keys.map(key => h('button',{key,type:'button',className:'side-item',disabled:busy || !!ticket,
                'aria-pressed':filter===key,'aria-label':t(key)+(hasAccounts?'':' · '+t('connect')),onClick:() => choosePlatform(key)},
                h('img',{src:icon(key),alt:''}),t(key),h('span',{className:'quantity'},hasAccounts?counts(key):'+'))))
          })),
        h('footer',null,h('button',{className:'outline',disabled:busy || !!ticket,onClick:() => setChooseSpace('default')},'＋ ',t('connectNew'))))
      const picker = chooseSpace && h('section',{className:'sheet'},
        h('div',{className:'row'},h('h2',null,t('choosePlatform')),btn('back',async () => setChooseSpace(undefined))),
        h('div',{className:'grid'},platformKeys.map(key => h('button',{key,type:'button',className:'platform-card',disabled:busy,
          onClick:() => run(() => open(key,undefined,chooseSpace))},h('img',{alt:'',src:icon(key)}),h('strong',null,t(key)),h('small',null,t('connect'))))))
      const groups = data && h(React.Fragment,null, createSpace ? h('form',{className:'space-form',onSubmit:e => {
          e.preventDefault(); const name = new FormData(e.currentTarget).get('name')
          void run(async () => {await request('spaces',{name});setCreateSpace(false)})
        }},h('input',{name:'name',required:true,maxLength:48,autoFocus:true,placeholder:t('spaceName'),'aria-label':t('spaceName')}),
        h('button',{className:'primary',disabled:busy},t('spaceSave')),btn('stop',async () => setCreateSpace(false))) :
        h('button',{className:'create-space',onClick:() => setCreateSpace(true)},'＋ ',t('createSpace')),
        data.spaces.map(space => {
          const members = realAccounts.filter(a => a.space === space.id && (filter==='all' || a.platform===filter))
          const name = space.id==='default'?t('defaultSpace'):space.name
          return h('section',{key:space.id,className:'space-card'},h('header',{className:'row'},
            h('h2',null,h('span',{className:'box-glyph','aria-hidden':true},'◇'),name),
            h('div',{className:'choices'},h('small',null,t('connected'),' · ',members.length),
              h('button',{className:'outline',onClick:() => setChooseSpace(space.id)},'＋ ',t('addChannel')))),
            members.length?members.map(accountRow):h('p',{className:'empty'},t('noChannels')))
        }))
      const accountPanel = data && h('div',{className:'workspace'},side,
        h('div',{className:'channel-content'},loginBox || picker || groups))
      return h('main',{className:'ym-matrix'},h('div',{className:'wrap'},
        h('header',{className:'row'},h('h1',null,t('title'))),
        h('nav',{className:'tabs','aria-label':t('title')},['accounts','compose','history'].map(key =>
          h('button',{key,type:'button','aria-current':tab===key?'page':undefined,disabled:busy || (!!ticket && key!=='accounts'),
            onClick:() => {setError(undefined);setTab(key);if(key!=='compose') view(undefined)}},t(key)))),
        error && h('div',{role:'alert',className:'notice'},t(error),' ',btn('refresh',() => Promise.resolve())),
        busy && h('small',{role:'status'},t('busy')),
        !data ? h('p',{role:'status'},t('loading')) : h(React.Fragment,null,
        tab === 'accounts' && accountPanel,
        tab === 'compose' && (plan ? h('section',null,h('h2',null,t('review')),targets(plan),h('div',{className:'choices action'},
          btn('change',async () => view(undefined)),
          !plan.confirmed && btn('confirm',async () => { await request('confirm',{id:plan.id}); select({}); requestId.current=undefined },false,true))) :
        h('section',{className:'sheet'},h('h2',null,t('assign')),h('p',{className:'secondary'},t('importHint')),upload,
          !data.materials.length && h('p',null,t('none')),
          data.materials.map(m => h('fieldset',{key:m.id},h('legend',null,t(m.kind),' · ',t('picked'),' ',(choices[m.id] || []).length),h('strong',null,m.title),h('p',null,m.body),
            h('div',{className:'assignment-grid'},data.accounts.map(a => h('label',{className:'choice',key:a.id},
              h('input',{type:'checkbox',checked:(choices[m.id] || []).includes(a.id),disabled:busy || !data.platforms[a.platform].kinds.includes(m.kind) || (a.platform!=='xhs' && m.bytes>45*1024*1024),onChange:e => {
                const checked=e.target.checked; requestId.current=undefined
                select(s => ({...s,[m.id]:checked ? [...(s[m.id]||[]),a.id] : (s[m.id]||[]).filter(id => id!==a.id)}))
              }}),h('img',{alt:'',src:icon(a.platform)}),h('strong',null,a.name),h('small',null,t(a.platform),' · '+a.uid,!data.platforms[a.platform].kinds.includes(m.kind) ? ' · '+t('videoOnly') : '',a.platform!=='xhs' && m.bytes>45*1024*1024 ? ' · '+t('sizeHint') : '')))))),
          h('div',{className:'row'},h('span',null,t('count'),' · ',pairs.length),btn('preview',preview,!pairs.length,true)))),
        tab === 'history' && h('section',{className:'sheet'},h('h2',null,t('history')),!data.plans.length && h('p',{className:'secondary'},t('emptyHistoryNew')),
          data.plans.map(p => h('div',{className:'result',key:p.id},h('span',null,t('historyPlan'),' ',p.id.slice(0,8),' · ',p.targets.length,' ',t('batches')),
            !p.confirmed && h('small',null,t('pending')),btn('reviewPlan',async () => { view(p.id);setTab('compose') })))))))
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
