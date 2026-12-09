/** Browser entry for the matrix publishing panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/matrix-publish',
  meta() {
    return { stylesheets: { 'matrix.css': { text: () => `
      .ym-matrix { --paper:var(--dsw-alias-bg-base,#faf9f6); --card:var(--dsw-alias-bg-layer-2,#fff); --ink:var(--dsw-alias-label-primary,#24221e); --muted:var(--dsw-alias-label-secondary,#6b6861); --line:var(--dsw-alias-border-l2,#e5e2db); --brand:var(--dsw-alias-state-business-primary,#795823); --wash:var(--dsw-alias-interactive-bg-hover,#f3eee3); --onbrand:var(--dsw-alias-label-primary-inverted,#fff); }
      [data-ds-dark-theme] .ym-matrix { --paper:var(--dsw-alias-bg-base,#161616); --card:var(--dsw-alias-bg-layer-2,#212120); --ink:var(--dsw-alias-label-primary,#f6f4ef); --muted:var(--dsw-alias-label-secondary,#b9b7b1); --line:var(--dsw-alias-border-l2,#393833); --brand:var(--dsw-alias-state-business-primary,#e4c792); --wash:var(--dsw-alias-interactive-bg-hover,#332f27); --onbrand:var(--dsw-alias-label-primary-inverted,#211e18); }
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
      .ym-matrix .side-item[aria-pressed=true] { background:var(--dsw-alias-button-primary-fill,var(--brand)); color:var(--onbrand); }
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
      .ym-matrix .desk-head { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; padding:4px 0 0; }
      .ym-matrix .desk-head h1 { font-size:clamp(24px,3vw,34px); letter-spacing:-.045em; }
      .ym-matrix .desk-head .tabs { margin:0; padding:3px; border:1px solid var(--line); border-radius:12px; background:color-mix(in srgb,var(--card) 88%,transparent); }
      .ym-matrix .desk-head .tabs button { border:0; border-radius:9px; }
      .ym-matrix .desk-head .tabs button[aria-current=page] { background:var(--ink); color:var(--paper); }
      .ym-matrix .workspace,.ym-matrix .review-sheet { margin-top:24px; }
      .ym-matrix .desk-intro { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; margin:28px 0 16px; }
      .ym-matrix .desk-intro h2 { font-size:clamp(20px,2.5vw,28px); letter-spacing:-.035em; }
      .ym-matrix .desk-intro p { max-width:620px; margin:6px 0 0; }
      .ym-matrix .mode-switch { display:flex; gap:4px; padding:4px; border:1px solid var(--line); border-radius:12px; background:var(--card); box-shadow:0 2px 10px #0000000a; }
      .ym-matrix .mode-switch button { min-width:112px; border:0; border-radius:8px; color:var(--muted); }
      .ym-matrix .mode-switch button[aria-pressed=true] { background:var(--wash); color:var(--brand); font-weight:650; }
      .ym-matrix .desk-layout { display:grid; grid-template-columns:minmax(0,1.55fr) minmax(300px,.85fr); gap:16px; align-items:start; }
      .ym-matrix .board,.ym-matrix .assignment-panel { min-width:0; border:1px solid var(--line); border-radius:16px; background:var(--card); box-shadow:0 8px 28px #0000000a; }
      .ym-matrix .board { margin:0; padding:18px; }
      .ym-matrix .board-header { padding-bottom:14px; border-bottom:1px solid var(--line); }
      .ym-matrix .board-header h2 { display:flex; align-items:baseline; gap:8px; }
      .ym-matrix .board-header h2 small { color:var(--muted); font-size:12px; font-weight:500; }
      .ym-matrix .assignment-panel { position:sticky; top:16px; padding:18px; }
      .ym-matrix .assignment-panel > h2 { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; }
      .ym-matrix .platform-strip { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; padding-bottom:14px; border-bottom:1px solid var(--line); }
      .ym-matrix .platform-strip button { min-height:44px; text-align:start; padding:6px 10px; border-radius:10px; background:var(--paper); }
      .ym-matrix .platform-strip button:hover { background:var(--wash); }
      .ym-matrix .platform-strip img { flex:none; width:24px; height:24px; object-fit:contain; }
      .ym-matrix .media-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:12px; padding-top:16px; }
      .ym-matrix .media-card { position:relative; display:flex; flex-direction:column; align-items:stretch; gap:8px; min-width:0; padding:0; overflow:hidden; text-align:start; border-radius:12px; background:var(--paper); }
      .ym-matrix .media-card[aria-pressed=true] { border-color:var(--brand); box-shadow:0 0 0 2px color-mix(in srgb,var(--brand) 28%,transparent); }
      .ym-matrix .media-card img,.ym-matrix .media-card video { display:block; width:100%; aspect-ratio:4/3; object-fit:cover; background:var(--wash); }
      .ym-matrix .media-card .media-caption { display:grid; gap:2px; padding:0 10px 10px; }
      .ym-matrix .media-card .media-caption strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .ym-matrix .media-card .media-caption small { color:var(--muted); }
      .ym-matrix .media-card > i { position:absolute; top:8px; right:8px; display:grid; width:24px; height:24px; place-items:center; border-radius:50%; background:var(--brand); color:var(--onbrand); font-style:normal; font-weight:700; opacity:0; }
      .ym-matrix .media-card[aria-pressed=true] > i { opacity:1; }
      .ym-matrix .empty-media { display:grid; justify-items:center; gap:8px; width:100%; min-height:230px; margin-top:16px; padding:30px; border:1px dashed color-mix(in srgb,var(--brand) 45%,var(--line)); border-radius:14px; color:var(--brand); background:var(--wash); text-align:center; }
      .ym-matrix .empty-media { align-content:center; background:radial-gradient(circle,var(--line) 1px,transparent 1px) center/14px 14px,var(--paper); }
      .ym-matrix .empty-media small { color:var(--muted); }
      .ym-matrix .paper-stack { position:relative; display:block; width:72px; height:58px; }
      .ym-matrix .paper-stack i { position:absolute; inset:8px 12px; border:1px solid color-mix(in srgb,var(--brand) 50%,transparent); border-radius:8px; background:var(--card); transform:rotate(-8deg); }
      .ym-matrix .paper-stack i:nth-child(2) { transform:rotate(5deg); }
      .ym-matrix .paper-stack i:nth-child(3) { display:grid; place-items:center; transform:none; font-style:normal; font-size:20px; }
      .ym-matrix .assignment-panel fieldset { display:grid; gap:8px; margin:14px 0 0; padding:12px; border-radius:12px; background:var(--paper); }
      .ym-matrix .assignment-panel fieldset > button { justify-self:start; padding:5px 8px; font-size:12px; }
      .ym-matrix .account-option { display:grid; grid-template-columns:20px 28px minmax(0,1fr); align-items:center; gap:8px; min-height:44px; padding:6px 8px; border:1px solid transparent; border-radius:9px; cursor:pointer; }
      .ym-matrix .account-option:hover { background:var(--wash); }
      .ym-matrix .account-option:has(input:checked) { border-color:color-mix(in srgb,var(--brand) 38%,var(--line)); background:var(--wash); }
      .ym-matrix .account-option input { accent-color:var(--brand); }
      .ym-matrix .account-option img { width:26px; height:26px; object-fit:contain; }
      .ym-matrix .account-option span { display:grid; min-width:0; gap:1px; overflow:hidden; }
      .ym-matrix .account-option span small { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .ym-matrix .desk-submit { display:grid; gap:8px; margin-top:18px; padding-top:14px; border-top:1px solid var(--line); }
      .ym-matrix .desk-submit button { justify-content:center; min-height:44px; }
      .ym-matrix .upload-sheet { margin-top:16px; }
      .ym-matrix .upload-sheet form { grid-template-columns:repeat(2,minmax(0,1fr)); }
      .ym-matrix .upload-sheet form label:nth-child(2),.ym-matrix .upload-sheet form label:nth-child(3) { grid-column:1/-1; }
      .ym-matrix .upload-sheet form > div { grid-column:1/-1; display:flex; justify-content:flex-end; }
      .ym-matrix .upload-sheet input[type=file] { padding:8px; }
      @container (max-width:840px) {
        .ym-matrix .desk-head,.ym-matrix .desk-intro { align-items:stretch; flex-direction:column; gap:12px; }
        .ym-matrix .desk-head .tabs { margin-top:4px; }
        .ym-matrix .desk-layout { grid-template-columns:minmax(0,1fr); }
        .ym-matrix .assignment-panel { position:static; }
      }
      @container (max-width:520px) {
        .ym-matrix .wrap { padding:14px; }
        .ym-matrix .desk-head .tabs { overflow:auto; }
        .ym-matrix .desk-head .tabs button { flex:1 0 auto; }
        .ym-matrix .mode-switch { box-sizing:border-box; width:100%; }
        .ym-matrix .mode-switch button { flex:1; min-width:0; }
        .ym-matrix .upload-sheet form { grid-template-columns:1fr; }
        .ym-matrix .upload-sheet form label:nth-child(2),.ym-matrix .upload-sheet form label:nth-child(3),.ym-matrix .upload-sheet form > div { grid-column:auto; }
      }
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
        batchLimit:'每个批次最多可提交 100 项',
        desk:'发布工作台',single:'一键发布',batch:'批量发布',library:'待发素材',pickSingle:'选择一篇素材，可同时发往多个账号。',pickBatch:'勾选多篇素材，为每篇分别选择发布账号。',firstMedia:'添加第一份发布素材',fileHint:'上传已有图文、视频及封面',toAccounts:'目标账号',noSelection:'选择素材后，在这里分配账号。',chooseAll:'选择全部可用账号',clearAccounts:'清除选择',showLogin:'查看扫码画面',hideLogin:'收起扫码画面',targetsCount:'项待提交',nativeLogin:'请在刚打开的创作者中心登录，再回到这里确认账号。',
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
        batchLimit:'A batch can include up to 100 targets',
        desk:'Publishing desk',single:'One-click publish',batch:'Bulk publish',library:'Media library',pickSingle:'Choose one post to send to one or more accounts.',pickBatch:'Choose several posts, then select accounts for each.',firstMedia:'Add your first post',fileHint:'Upload existing images, videos and covers',toAccounts:'Target accounts',noSelection:'Select media to assign accounts here.',chooseAll:'Select all available accounts',clearAccounts:'Clear selection',showLogin:'Show sign-in preview',hideLogin:'Hide preview',targetsCount:'targets to submit',nativeLogin:'Sign in in the creator window that just opened, then return here to verify your account.',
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
      const [tab,setTab] = React.useState('compose')
      const [batch,setBatch] = React.useState(true)
      const [selection,setSelection] = React.useState([])
      const [uploading,setUploading] = React.useState(false)
      const [showLoginView,setShowLoginView] = React.useState(false)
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
        setShowLoginView(false)
      }
      const close = () => { ticketRef.current = undefined; setTicket(undefined); setShot(undefined) }
      const icon = platform => new URL('api/yingmeng-matrix/icons/'+data.platforms[platform].icon+'.svg',document.baseURI).href
      const selected = data?.materials.filter(m => selection.includes(m.id)) ?? []
      const eligible = (m,a) => data.platforms[a.platform].kinds.includes(m.kind) && (a.platform==='xhs' || m.bytes<=45*1024*1024)
      const assigned = m => data.accounts.filter(a => eligible(m,a) && choices[m.id]?.includes(a.id)).map(a => a.id)
      const pairs = selected.flatMap(m => assigned(m).map(id => [m.id,id]))
      function pick(id) {
        requestId.current=undefined
        setSelection(ids => batch ? (ids.includes(id)?ids.filter(i => i!==id):[...ids,id]) : [id])
      }
      function assign(id,ids) {
        requestId.current = undefined
        select(old => ({ ...old, [id]:ids }))
      }
      function mode(multi) {
        setBatch(multi)
        requestId.current = undefined
        if (!multi) setSelection(ids => ids.slice(0,1))
      }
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
      const upload = uploading && h('div',{className:'sheet upload-sheet'},h('div',{className:'row'},h('h2',null,t('add')),btn('stop',async () => setUploading(false))),h('form',{onSubmit:e => {
        e.preventDefault(); const form = e.currentTarget
        const payload = new FormData(form); if (!payload.get('cover')?.size) payload.delete('cover')
        void run(async () => {const {id}=await request('materials',payload); requestId.current=undefined;setSelection(ids => batch?[...ids,id]:[id]);setUploading(false)})
      }},h('label',null,t('name'),h('input',{name:'title',required:true,maxLength:20})),
      h('label',null,t('body'),h('textarea',{name:'body',maxLength:1000,rows:3})),
      h('label',null,t('media'),h('input',{type:'file',name:'media',multiple:true,required:true,accept:'image/jpeg,image/png,image/webp,video/mp4,video/quicktime'})),
      h('label',null,t('cover'),h('input',{type:'file',name:'cover',accept:'image/jpeg,image/png,image/webp'})),
      h('div',null,h('button',{className:'primary',disabled:busy},t('save')))))
      const realAccounts = data?.accounts ?? []
      const loginBox = ticket && h('div',{className:'note',role:'region','aria-label':t(ticket.platform)},
        h('h2',null,t(ticket.platform),' · ',t('connect')),h('p',null,t('nativeLogin')),
        showLoginView && shot && h('img',{className:'login-img',src:shot,alt:t('scanImage')}),
        h('div',{className:'choices'},btn('bind',async () => { await request('login/bind',{ticket:ticket.token}); close() },false,true),
          btn(showLoginView?'hideLogin':'showLogin',async () => {if(!showLoginView) await scan(ticket.token);setShowLoginView(!showLoginView)}),
          showLoginView && btn('refreshImage',() => scan(ticket.token)),btn('cancel',async () => { try { await request('login/cancel',{ticket:ticket.token}) } finally { close() } })))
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
      function mediaCard(m) {
        const thumb = (m.kind==='video' && m.media.find(f=>f.mime.startsWith('image/'))) || m.media[0]
        const src = thumb && new URL('api/yingmeng-matrix/assets/'+m.id+'/'+thumb.position,document.baseURI).href
        return h('button',{className:'media-card',key:m.id,type:'button',disabled:busy,'aria-pressed':selection.includes(m.id),onClick:() => pick(m.id)},
          src && (thumb.mime.startsWith('video/') ? h('video',{src,preload:'metadata',muted:true}) : h('img',{src,alt:'',loading:'lazy'})),
          h('span',{className:'media-caption'},h('strong',null,m.title),h('small',null,t(m.kind))),
          h('i',{'aria-hidden':true},selection.includes(m.id)?'✓':''))
      }
      function targetsFor(m) {
        const ids=assigned(m)
        const allowed=data.accounts.filter(a=>eligible(m,a))
        const all=allowed.length>0 && ids.length===allowed.length
        return h('fieldset',{key:m.id},h('legend',null,m.title),
          allowed.length>0 && h('button',{type:'button',disabled:busy,onClick:()=>assign(m.id,all?[]:allowed.map(a=>a.id))},t(all?'clearAccounts':'chooseAll')),
          data.accounts.map(a=>h('label',{className:'account-option',key:a.id},
            h('input',{type:'checkbox',disabled:busy || !eligible(m,a),checked:ids.includes(a.id),onChange:e=>assign(m.id,e.target.checked?[...ids,a.id]:ids.filter(i=>i!==a.id))}),
            h('img',{src:icon(a.platform),alt:''}),h('span',null,a.name,h('small',null,t(a.platform),' · ',a.uid,' · ',t(a.status),
              !eligible(m,a) && ' · '+t(data.platforms[a.platform].kinds.includes(m.kind)?'sizeHint':'KIND'))))))
      }
      const mediaBoard = data && h('div',{className:'desk-layout'},
        h('section',{className:'board'},
          h('div',{className:'row board-header'},h('h2',null,t('library'),' ',h('small',null,data.materials.length)),
            h('button',{type:'button',className:'outline',onClick:() => setUploading(true)},'＋ ',t('add'))),
          upload,
          data.materials.length ? h('div',{className:'media-grid'},data.materials.map(mediaCard)) : !uploading &&
            h('button',{type:'button',className:'empty-media',onClick:() => setUploading(true)},
              h('span',{className:'paper-stack','aria-hidden':true},h('i'),h('i'),h('i',null,'＋')),
              h('strong',null,t('firstMedia')),h('small',null,t('fileHint')))),
        h('aside',{className:'assignment-panel'},h('h2',null,t('toAccounts')),
          h('div',{className:'platform-strip'},platformKeys.map(key =>
            h('button',{type:'button',key,disabled:busy,'aria-label':t(key)+' · '+t(counts(key)?'accounts':'connect'),
              onClick:()=>{setTab('accounts');setFilter(key);choosePlatform(key)}},h('img',{src:icon(key),alt:''}),t(key)))),
          !selected.length && h('p',{className:'secondary'},t('noSelection')),
          !data.accounts.length && btn('connectNew',async () => {setTab('accounts');setChooseSpace('default')}),
          selected.map(targetsFor),
          h('div',{className:'desk-submit'},h('small',{'aria-live':'polite'},pairs.length,' ',t('targetsCount'),pairs.length>100 && ' · '+t('batchLimit')),
            btn('preview',preview,!selected.length || selected.some(m=>!assigned(m).length) || pairs.length>100,true))))
      return h('main',{className:'ym-matrix'},h('div',{className:'wrap'},
        h('header',{className:'desk-head'},h('h1',null,t('title')),
        h('nav',{className:'tabs','aria-label':t('title')},['compose','accounts','history'].map(key =>
          h('button',{key,type:'button','aria-current':tab===key?'page':undefined,disabled:busy || (!!ticket && key!=='accounts'),
            onClick:() => {setError(undefined);setTab(key);if(key!=='compose') view(undefined)}},t(key==='compose'?'desk':key))))),
        error && h('div',{role:'alert',className:'notice'},t(error),' ',btn('refresh',() => Promise.resolve())),
        busy && h('small',{role:'status'},t('busy')),
        !data ? h('p',{role:'status'},t('loading')) : h(React.Fragment,null,
        tab === 'accounts' && accountPanel,
        tab === 'compose' && (plan ? h('section',{className:'sheet review-sheet'},h('h2',null,t(plan.confirmed?'history':'review')),targets(plan),h('div',{className:'choices action'},
          btn('change',async () => view(undefined)),
          !plan.confirmed && btn('confirm',async () => { await request('confirm',{id:plan.id}); select({});setSelection([]);requestId.current=undefined },false,true))) :
          h(React.Fragment,null,h('div',{className:'desk-intro'},h('div',null,h('h2',null,t(batch?'batch':'single')),
            h('p',{className:'secondary'},t(batch?'pickBatch':'pickSingle'))),
            h('div',{className:'mode-switch'},[false,true].map(value=>h('button',{key:String(value),type:'button',disabled:busy,'aria-pressed':value===batch,onClick:()=>mode(value)},t(value?'batch':'single'))))),
            mediaBoard)),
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
