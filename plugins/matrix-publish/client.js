/** Browser entry for the matrix publishing panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/matrix-publish',
  meta() {
    return { stylesheets: { 'matrix.css': { text: () => `
      .ym-matrix {
        --paper:#faf9f6; --card:#fff; --ink:#242321; --muted:#68655f; --line:#e6e3dd; --wash:#f4f2ee;
        --brand:#795823; --tint:#f4ede0; --onbrand:#fff; --ok:#28654a; --ok-bg:#e9f4ed; --warn:#855514; --warn-bg:#faf0db;
        --info:#315b83; --info-bg:#ebf1f8; --bad:#943f39; --bad-bg:#faeeeb; --shadow:0 2px 8px #34291506;
        color-scheme:light; background:var(--paper); color:var(--ink); width:100%; height:100%; min-width:0; overflow:auto;
        container-type:inline-size; font:14px/1.55 var(--dsw-font-family-base,system-ui),"PingFang SC","Microsoft YaHei",sans-serif;
      }
      [data-ds-dark-theme] .ym-matrix {
        --paper:#191918; --card:#232321; --ink:#f3f1ec; --muted:#b8b4aa; --line:#41403b; --wash:#2c2b28;
        --brand:#dfbc84; --tint:#393124; --onbrand:#281f12; --ok:#9ad8b2; --ok-bg:#243a2c; --warn:#e7c58c; --warn-bg:#3c3222;
        --info:#a6c5e7; --info-bg:#263440; --bad:#ffb8ab; --bad-bg:#412d29; color-scheme:dark;
      }
      .ym-matrix :where(*, *::before, *::after) { box-sizing:border-box; }
      .ym-matrix [hidden] { display:none !important; }
      .ym-matrix :where(h1,h2,h3,h4,p,fieldset,legend,form,section,details) { margin:0; }
      .ym-matrix :where(h1,h2,h3,h4,strong,summary,legend,button) { font-weight:500; }
      .ym-matrix h1 { font-size:clamp(24px,2.1vw,32px); letter-spacing:-.04em; line-height:1.25; }
      .ym-matrix h2 { font-size:19px; line-height:1.35; letter-spacing:-.025em; }
      .ym-matrix h3 { font-size:15px; line-height:1.5; }
      .ym-matrix :where(p,strong,small,legend) { overflow-wrap:anywhere; }
      .ym-matrix :where(small,.secondary,.empty) { color:var(--muted); font-size:13px; }
      .ym-matrix :where(button,select,input,textarea) { color:inherit; font:inherit; }
      .ym-matrix button,.ym-matrix .work-link { display:inline-flex; align-items:center; justify-content:center; gap:7px; min-height:34px; padding:5px 12px; border:1px solid var(--line); border-radius:8px; background:var(--card); cursor:pointer; font-size:13px; text-align:start; }
      .ym-matrix button:hover:enabled { border-color:color-mix(in srgb,var(--brand) 40%,var(--line)); background:var(--wash); }
      .ym-matrix button:disabled { opacity:.5; cursor:default; }
      .ym-matrix button.primary { color:var(--onbrand); background:var(--brand); border-color:var(--brand); }
      .ym-matrix button.primary:hover:enabled { background:color-mix(in srgb,var(--brand) 90%,var(--ink)); }
      .ym-matrix :is(button,select,summary,input,textarea,a):focus-visible { outline:2px solid var(--brand); outline-offset:3px; }
      .ym-matrix button svg,.ym-matrix summary svg,.ym-matrix .badge svg { flex:none; }
      .ym-matrix .row,.ym-matrix .choices { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
      .ym-matrix .row { justify-content:space-between; gap:12px; }
      .ym-matrix .wrap { display:grid; grid-template-columns:174px minmax(0,1fr); max-width:1680px; min-height:100%; margin:auto; }
      .ym-matrix .desk-head { padding:28px 12px; background:color-mix(in srgb,var(--brand) 3%,var(--paper)); border-inline-end:1px solid var(--line); }
      .ym-matrix .nav-lockup { display:flex; align-items:center; gap:10px; padding-inline:8px; font-size:17px; letter-spacing:-.02em; }
      .ym-matrix .nav-mark,.ym-matrix .chat-mark { display:inline-grid; place-items:center; flex:none; width:32px; height:32px; border-radius:9px; background:var(--brand); color:var(--onbrand); }
      .ym-matrix .tabs { display:grid; gap:5px; margin-top:34px; }
      .ym-matrix .tabs button { justify-content:start; border-color:transparent; min-height:39px; gap:12px; padding:8px 13px; color:var(--muted); background:transparent; font-size:14px; }
      .ym-matrix .tabs button[aria-current=page],.ym-matrix .tabs button[aria-current=page]:hover { background:var(--tint); color:var(--brand); }
      .ym-matrix .desk-body { min-width:0; padding:clamp(18px,2.4vw,38px); }
      .ym-matrix .page-head { margin:2px 0 20px; }
      .ym-matrix .page-head p { margin-top:6px; font-size:13px; color:var(--muted); }
      .ym-matrix :is(.board,.sheet,.space-card,.assignment-panel,.note) { min-width:0; border:1px solid var(--line); border-radius:14px; background:var(--card); box-shadow:var(--shadow); padding:20px; }
      .ym-matrix .studio-grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(240px,30%); gap:18px; align-items:start; }
      .ym-matrix .studio-library.wide { grid-column:1/-1; }
      .ym-matrix .editor { background:linear-gradient(155deg,var(--tint),var(--card) 55%); }
      .ym-matrix .chat-title { display:flex; align-items:center; gap:10px; }
      .ym-matrix .chat-mark { width:36px; height:36px; background:var(--card); color:var(--brand); border:1px solid var(--line); }
      .ym-matrix .chat-title small { display:block; margin-top:1px; font-size:12px; }
      .ym-matrix .chat-head button,.ym-matrix button.text-action { background:transparent; border-color:transparent; color:var(--muted); padding:4px 6px; }
      .ym-matrix button.text-action { color:var(--brand); }
      .ym-matrix .composer { margin-top:16px; padding:12px; border:1px solid var(--line); border-radius:12px; background:var(--card); }
      .ym-matrix .composer:focus-within { border-color:color-mix(in srgb,var(--brand) 65%,var(--line)); }
      .ym-matrix .editor .prompt-label textarea { display:block; width:100%; min-height:80px; padding:5px 4px; border:0; outline:0; background:transparent; font-size:15px; line-height:1.6; resize:vertical; }
      .ym-matrix .editor :is(.editor-tools,.caption-prefs) { margin-block:8px; }
      .ym-matrix .tool-rack { display:flex; align-items:center; flex-wrap:wrap; gap:8px; }
      .ym-matrix summary { cursor:pointer; color:var(--muted); font-size:13px; }
      .ym-matrix .settings-toggle { border:0; background:var(--wash); }
      .ym-matrix .editor-tools { display:flex; align-items:end; flex-wrap:wrap; gap:10px; }
      .ym-matrix label { display:grid; gap:4px; min-width:0; }
      .ym-matrix .editor-tools label { max-width:100%; font-size:12px; color:var(--muted); }
      .ym-matrix :is(select,input:not([type=checkbox]),textarea) { width:100%; max-width:100%; min-width:0; background:var(--card); border:1px solid var(--line); border-radius:7px; padding:7px 9px; }
      .ym-matrix select { cursor:pointer; }
      .ym-matrix .tool-rack select { width:auto; color:var(--brand); background:var(--tint); border-color:transparent; }
      .ym-matrix input[type=checkbox] { accent-color:var(--brand); }
      .ym-matrix .editor-submit { margin-top:8px; padding-top:10px; border-top:1px solid var(--line); display:flex; justify-content:flex-end; align-items:center; flex-wrap:wrap; gap:8px; }
      .ym-matrix .editor-submit small { margin-inline-end:auto; }
      .ym-matrix .chat-feed { display:grid; gap:12px; max-height:310px; overflow:auto; margin-top:15px; }
      .ym-matrix .chat-feed p,.ym-matrix .media-body { white-space:pre-wrap; }
      .ym-matrix .chat-user { justify-self:end; max-width:88%; background:var(--tint); border-radius:12px 12px 3px 12px; padding:8px 13px; }
      .ym-matrix .chat-reply p { margin:4px 0; }
      .ym-matrix .service-form,.ym-matrix .space-form { display:grid; gap:9px; margin-top:12px; }
      .ym-matrix .service-form button { justify-self:start; }
      .ym-matrix .count { display:inline-grid; place-items:center; min-width:24px; padding:1px 7px; background:var(--wash); color:var(--muted); border-radius:20px; font-size:12px; font-variant-numeric:tabular-nums; }
      .ym-matrix .task-item { padding-block:13px; border-top:1px solid var(--line); display:grid; gap:4px; }
      .ym-matrix .task-board header { padding-bottom:12px; }
      .ym-matrix .task-item:last-child { padding-bottom:0; }
      .ym-matrix .task-item :is(time,.row small) { font-size:12px; color:var(--muted); }
      .ym-matrix .task-item .text-action { font-size:12px; min-height:24px; }
      .ym-matrix .task-item .row { gap:6px; }
      .ym-matrix .badge,.ym-matrix .task-status { display:inline-flex; align-items:center; gap:6px; width:fit-content; border-radius:20px; padding:2px 9px; background:var(--wash); color:var(--muted); font-size:12px; white-space:nowrap; }
      .ym-matrix :is(.badge,.task-status):is([data-state=sent],[data-state=online],[data-state=ready]) { color:var(--ok); background:var(--ok-bg); }
      .ym-matrix :is(.badge,.task-status):is([data-state=login],[data-state=offline],[data-state=check],[data-state=uncertain],[data-state=importFailed]) { color:var(--warn); background:var(--warn-bg); }
      .ym-matrix :is(.badge,.task-status):is([data-state=sending],[data-state=waiting],[data-state=submitting],[data-state=generating]) { color:var(--info); background:var(--info-bg); }
      .ym-matrix .task-status[data-state=failed] { color:var(--bad); background:var(--bad-bg); }
      .ym-matrix .board-header,.ym-matrix .library-tools { margin-bottom:14px; }
      .ym-matrix :is(.library-filters,.mode-switch,.platform-bar) { display:flex; align-items:center; flex-wrap:wrap; gap:6px; }
      .ym-matrix .library-filters button,.ym-matrix .mode-switch button { min-height:30px; padding:4px 10px; border-color:transparent; color:var(--muted); background:transparent; }
      .ym-matrix :is(.library-filters,.mode-switch,.platform-bar) button[aria-pressed=true] { background:var(--tint); color:var(--brand); border-color:transparent; }
      .ym-matrix .mode-switch { width:fit-content; padding:3px; border:1px solid var(--line); border-radius:10px; gap:2px; }
      .ym-matrix .media-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(200px,100%),1fr)); gap:14px; }
      .ym-matrix .import-tile { display:flex; flex-direction:column; gap:10px; min-height:120px; border-style:dashed; color:var(--muted); background:var(--paper); border-radius:12px; }
      .ym-matrix .import-tile svg { color:var(--brand); }
      .ym-matrix button.media-card { position:relative; display:grid; width:100%; min-width:0; gap:0; justify-content:stretch; border-radius:12px; padding:0; overflow:hidden; background:var(--card); }
      .ym-matrix .media-card[aria-pressed=true] { border-color:var(--brand); box-shadow:0 0 0 2px color-mix(in srgb,var(--brand) 30%,transparent); }
      .ym-matrix .cover { display:grid; position:relative; place-items:center; overflow:hidden; background:var(--wash); }
      .ym-matrix .media-card .cover { aspect-ratio:1; }
      .ym-matrix .cover :is(img,video) { width:100%; height:100%; display:block; object-fit:cover; }
      .ym-matrix .media-caption { display:grid; gap:1px; padding:9px 12px 11px; }
      .ym-matrix .media-caption strong { font-size:14px; }
      .ym-matrix .media-card i { position:absolute; inset-block-start:9px; inset-inline-end:9px; width:21px; height:21px; display:grid; place-items:center; border-radius:50%; background:#fffc; border:1px solid #0003; }
      .ym-matrix .media-card[aria-pressed=true] i { background:var(--brand); border-color:var(--brand); color:var(--onbrand); }
      .ym-matrix .play { position:absolute; display:grid; place-items:center; width:36px; height:36px; border-radius:50%; background:#2229; color:white; }
      .ym-matrix .empty { padding:24px 8px; text-align:center; }
      .ym-matrix .assignment-panel { display:grid; gap:14px; }
      .ym-matrix .platform-strip { display:flex; flex-wrap:wrap; gap:6px; }
      .ym-matrix .platform-strip button { padding:4px 8px; min-height:29px; font-size:12px; }
      .ym-matrix .platform-strip img { width:16px; height:16px; }
      .ym-matrix .assignment-panel fieldset { min-width:0; padding:10px; border:1px solid var(--line); border-radius:10px; }
      .ym-matrix legend { padding-inline:4px; }
      .ym-matrix .account-option { display:flex; align-items:center; gap:9px; padding:7px 4px; border-radius:6px; cursor:pointer; }
      .ym-matrix .account-option:has(input:checked) { background:var(--tint); }
      .ym-matrix .account-option img { width:24px; height:24px; }
      .ym-matrix .account-option span { min-width:0; overflow-wrap:anywhere; }
      .ym-matrix .account-option small { display:block; }
      .ym-matrix .desk-submit { display:grid; gap:8px; padding-top:12px; border-top:1px solid var(--line); }
      .ym-matrix .platform-bar { margin-bottom:16px; }
      .ym-matrix .platform-bar img { width:20px; height:20px; }
      .ym-matrix .space-card { margin-top:14px; }
      .ym-matrix .account-cards,.ym-matrix .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(245px,100%),1fr)); gap:12px; margin-top:16px; }
      .ym-matrix .account-row,.ym-matrix .target-card { min-width:0; border:1px solid var(--line); border-radius:12px; background:var(--card); padding:14px; }
      .ym-matrix .account-name { display:flex; gap:11px; align-items:center; min-width:0; }
      .ym-matrix .account-name>div { min-width:0; }
      .ym-matrix .avatar { position:relative; display:grid; place-items:center; width:40px; height:40px; flex:none; background:var(--tint); color:var(--brand); border-radius:50%; font-size:17px; }
      .ym-matrix .avatar img:first-child { width:100%; height:100%; border-radius:50%; object-fit:cover; }
      .ym-matrix .avatar img.platform-emblem { position:absolute; width:18px; height:18px; inset-inline-end:-3px; inset-block-end:-2px; border:2px solid var(--card); background:var(--card); border-radius:50%; }
      .ym-matrix .account-row .choices { margin-top:12px; }
      .ym-matrix .account-row .choices button { min-height:29px; padding:3px 8px; font-size:12px; }
      .ym-matrix .account-meta { display:flex; gap:5px 10px; flex-wrap:wrap; align-items:center; }
      .ym-matrix .identity { margin-block-start:8px; }
      .ym-matrix .identity small { user-select:all; }
      .ym-matrix .platform-card img { width:32px; height:32px; }
      .ym-matrix .platform-card { flex-direction:column; padding:14px; }
      .ym-matrix .notice { padding:10px 14px; border-radius:9px; color:var(--warn); background:var(--warn-bg); margin-block:10px; }
      .ym-matrix .note p { margin-block:8px 12px; }
      .ym-matrix .login-img { display:block; width:min(100%,540px); margin-block:12px; }
      .ym-matrix .space-form { display:flex; flex-wrap:wrap; }
      .ym-matrix .space-form input { flex:1; min-width:min(170px,100%); }
      .ym-matrix .desk-body:has(.review-sheet) { width:100%; max-width:1220px; margin-inline:auto; }
      .ym-matrix .sheet.review-sheet { border:0; padding:0; box-shadow:none; background:transparent; }
      .ym-matrix .review-group { display:grid; grid-template-columns:minmax(0,.83fr) minmax(0,1.17fr); gap:clamp(14px,2vw,28px); align-items:start; }
      .ym-matrix .review-group + .review-group { margin-block-start:26px; }
      .ym-matrix :is(.post-preview,.channel-results) { min-width:0; background:var(--card); border:1px solid var(--line); border-radius:16px; box-shadow:0 4px 14px #22190c06; }
      .ym-matrix .post-art { position:relative; overflow:hidden; border-radius:15px 15px 0 0; }
      .ym-matrix .post-art .cover { aspect-ratio:1.72; }
      .ym-matrix .post-art .cover :is(img,video) { position:absolute; inset:0; object-position:center 40%; }
      .ym-matrix .kind-chip { position:absolute; inset-inline-start:14px; inset-block-end:12px; padding:2px 10px; color:#fff; background:#211c16ba; border-radius:20px; font-size:12px; }
      .ym-matrix .post-copy { padding:clamp(15px,2vw,25px); }
      .ym-matrix .post-copy h2 { font-size:clamp(21px,2.15vw,30px); line-height:1.35; overflow-wrap:anywhere; }
      .ym-matrix .post-copy h3 { margin:17px 0 5px; color:var(--muted); font-size:12px; }
      .ym-matrix .post-copy .media-body { line-height:1.8; margin-bottom:12px; }
      .ym-matrix .channel-results { padding:clamp(14px,2vw,24px); }
      .ym-matrix .delivery-head { display:flex; align-items:center; gap:8px; }
      .ym-matrix .receipt-count { color:var(--brand); font-size:13px; margin-top:5px; font-variant-numeric:tabular-nums; }
      .ym-matrix .receipt-caption,.ym-matrix .delivery-message { color:var(--muted); font-size:13px; line-height:1.65; margin:6px 0; }
      .ym-matrix .target-card { margin-top:14px; padding:14px 0 0; border:0; border-radius:0; border-top:1px solid var(--line); }
      .ym-matrix .target-card .account-name strong { font-size:15px; }
      .ym-matrix .target-card details.identity { margin-block:5px 7px; margin-inline-start:51px; }
      .ym-matrix .target-card .identity summary { font-size:12px; }
      .ym-matrix .target-card .badge::before { content:''; width:6px; height:6px; border-radius:50%; background:currentColor; }
      .ym-matrix .target-card [data-state=unsent] { background:var(--warn-bg); color:var(--warn); }
      .ym-matrix .recovery-actions { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px 12px; }
      .ym-matrix .recovery-actions details[open] { flex-basis:100%; }
      .ym-matrix .verify-missing { display:flex; align-items:baseline; gap:8px; margin:8px 0; font-size:13px; }
      @container (max-width:760px) { .ym-matrix .review-group { grid-template-columns:minmax(0,1fr); } .ym-matrix .post-art .cover { aspect-ratio:2.4; } }
      .ym-matrix .asset { max-width:min(160px,100%); max-height:160px; object-fit:contain; margin:6px; }
      .ym-matrix .wrap.editing-layout { display:block; max-width:1640px; }
      .ym-matrix .editing-layout .desk-head { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; padding:10px 20px; border:0; border-bottom:1px solid var(--line); }
      .ym-matrix .editing-layout .tabs { display:flex; flex-wrap:wrap; margin:0; }
      .ym-matrix .editing-layout .tabs button { min-height:32px; padding:5px 10px; }
      .ym-matrix .editing-layout .desk-body { padding:clamp(12px,1.6vw,24px); }
      .ym-matrix .creative-side { min-width:0; }
      .ym-matrix .split-studio { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:16px; align-items:start; }
      .ym-matrix .split-studio .creative-side { display:grid; gap:14px; }
      .ym-matrix .split-studio .board { padding:clamp(14px,1.5vw,22px); }
      .ym-matrix .split-studio .media-grid { grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
      .ym-matrix .split-studio .media-card .cover { aspect-ratio:1.3; }
      .ym-matrix .split-studio .media-caption { padding:7px 9px; }
      .ym-matrix .split-studio .import-tile { min-height:95px; }
      .ym-matrix .publish-pane { display:grid; min-width:0; gap:16px; padding:clamp(16px,1.8vw,26px); border-radius:16px; background:var(--card); border:1px solid var(--line); box-shadow:0 5px 22px #31251409; }
      .ym-matrix .pane-heading { display:flex; align-items:center; flex-wrap:wrap; gap:10px; }
      .ym-matrix .pane-heading h1 { font-size:24px; }
      .ym-matrix .pane-heading select { width:auto; max-width:48%; padding:5px; background:var(--wash); font-size:13px; }
      .ym-matrix button.close-pane { margin-inline-start:auto; width:32px; height:32px; min-height:0; padding:0; border-radius:50%; font-size:20px; }
      .ym-matrix .channel-picker { display:flex; flex-wrap:wrap; align-items:start; gap:8px; padding-block:2px; }
      .ym-matrix .channel-avatar { flex-direction:column; width:66px; padding:5px 2px; gap:6px; border:0; background:transparent; }
      .ym-matrix .channel-avatar .avatar { width:40px; height:40px; outline:1px solid var(--line); outline-offset:2px; }
      .ym-matrix .channel-avatar[aria-pressed=true] .avatar { outline:2px solid var(--brand); }
      .ym-matrix .channel-avatar[aria-pressed=true] { color:var(--brand); background:var(--tint); }
      .ym-matrix .channel-name { width:100%; text-align:center; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; }
      .ym-matrix .issue-banner { padding:9px 12px; background:var(--warn-bg); color:var(--warn); border-radius:8px; }
      .ym-matrix .issue-banner summary { color:inherit; }
      .ym-matrix .issue-banner p { margin:6px 0 0; font-size:12px; }
      .ym-matrix .writing-paper { display:grid; gap:15px; padding:clamp(12px,1.4vw,20px); border:1px solid var(--line); border-radius:12px; }
      .ym-matrix .field-label { display:flex; justify-content:space-between; gap:8px; align-items:center; color:var(--muted); font-size:12px; }
      .ym-matrix .field-label small { font-size:11px; font-variant-numeric:tabular-nums; }
      .ym-matrix .publish-pane .writing-paper :is(input,textarea) { border:0; padding:4px 0; background:transparent; }
      .ym-matrix .publish-pane .title-field input { font-size:clamp(18px,1.7vw,24px); }
      .ym-matrix .caption-field { border-top:1px solid var(--line); padding-top:12px; }
      .ym-matrix .caption-field textarea { resize:vertical; line-height:1.8; min-height:84px; }
      .ym-matrix .post-tags { display:flex; flex-wrap:wrap; gap:5px; }
      .ym-matrix .post-tags span { padding:2px 7px; border-radius:5px; background:var(--tint); color:var(--brand); overflow-wrap:anywhere; font-size:12px; }
      .ym-matrix .attached-media { display:flex; align-items:center; gap:12px; flex-wrap:wrap; padding-top:10px; border-top:1px solid var(--line); }
      .ym-matrix .attached-media .cover { width:68px; height:78px; border-radius:8px; }
      .ym-matrix .attached-media>div { flex:1; min-width:min(120px,100%); }
      .ym-matrix .pane-footer { display:flex; flex-wrap:wrap; align-items:center; gap:8px; padding-top:14px; border-top:1px solid var(--line); }
      .ym-matrix .pane-footer>small { margin-inline-end:auto; }
      @media (prefers-reduced-motion:no-preference) {
        .ym-matrix .publish-pane { animation:ym-pane-in .18s ease-out; } .ym-matrix .channel-avatar { transition:background-color .14s; }
        @keyframes ym-pane-in { from { opacity:.65; transform:translateY(4px); } to { opacity:1; transform:translateY(0); } }
      }
      @container(max-width:770px) {
        .ym-matrix .split-studio { display:flex; flex-direction:column-reverse; gap:14px; } .ym-matrix .split-studio>* { width:100%; }
        .ym-matrix .editing-layout .desk-head { padding:10px 12px; }
      }
      @container(max-width:460px) { .ym-matrix .split-studio .media-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
      .ym-matrix .post-copy>button { margin-top:16px; }
      .ym-matrix .library-card { position:relative; min-width:0; }
      .ym-matrix .library-card .edit-media { position:absolute; inset-inline-end:6px; inset-block-end:6px; min-height:25px; padding:2px 5px; font-size:12px; }
      .ym-matrix .library-card .media-caption small { padding-inline-end:65px; }
      @container(max-width:760px) { .ym-matrix .post-editor { grid-template-columns:minmax(0,1fr); } }
      .ym-matrix .action { margin-top:16px; }
      .ym-matrix .studio-library footer.action { position:sticky; bottom:8px; padding:8px 12px; border:1px solid var(--line); border-radius:10px; background:var(--card); box-shadow:var(--shadow); }
      .ym-matrix .work-link { text-decoration:none; color:var(--brand); }
      .ym-matrix .batch-meta { display:flex; align-items:center; flex-wrap:wrap; gap:7px; margin-top:5px; }
      .ym-matrix dialog.upload-sheet { color:var(--ink); width:min(520px,calc(100% - 28px)); max-height:85vh; margin:auto; overflow:auto; }
      .ym-matrix dialog.upload-sheet::backdrop { background:#1a161166; }
      .ym-matrix .upload-sheet form { display:grid; gap:12px; margin-top:16px; }
      @container (max-width:1020px) {
        .ym-matrix .wrap { display:block; }
        .ym-matrix .desk-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; padding:12px 20px; border-inline-end:0; border-bottom:1px solid var(--line); }
        .ym-matrix .nav-lockup { padding:0; } .ym-matrix .tabs { display:flex; flex-wrap:wrap; margin:0; }
        .ym-matrix .tabs button { gap:6px; padding:5px 8px; }
      }
      @container (max-width:740px) {
        .ym-matrix .studio-grid { grid-template-columns:minmax(0,1fr); }
        .ym-matrix .studio-library.wide { grid-column:auto; }
        .ym-matrix .desk-head { justify-content:start; } .ym-matrix .desk-body { padding:16px; }
        .ym-matrix :is(.board,.sheet,.assignment-panel,.space-card) { padding:15px; }
        .ym-matrix .tabs { gap:1px; } .ym-matrix .tabs button { min-height:32px; }
      }
      @container (max-width:500px) {
        .ym-matrix .desk-head { display:block; padding:12px; } .ym-matrix .tabs { margin-top:10px; }
        .ym-matrix .tabs button svg { display:none; } .ym-matrix .tabs button { padding:4px 7px; font-size:13px; }
        .ym-matrix .desk-body { padding:12px; } .ym-matrix .media-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
        .ym-matrix .media-caption { padding:6px 8px; }
      }

      .ym-matrix :is(.account-desk,.batch-history) { container-type:inline-size; }
      .ym-matrix .platform-bar { display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:10px; margin-bottom:30px; }
      .ym-matrix .platform-bar button { min-width:0; padding:14px 12px; min-height:54px; justify-content:start; gap:9px; border-radius:12px; }
      .ym-matrix .platform-bar :is(img,.all-mark) { width:25px; height:25px; flex:none; border-radius:7px; }
      .ym-matrix .all-mark { display:grid; place-items:center; color:var(--brand); background:var(--tint); }
      .ym-matrix .platform-bar button[aria-pressed=true] { border-color:var(--brand); background:var(--tint); }
      .ym-matrix .platform-bar button small,.ym-matrix .record-filters button span { margin-inline-start:auto; font:500 12px/1.4 system-ui; padding:2px 7px; border-radius:20px; background:var(--wash); color:var(--muted); }
      .ym-matrix .platform-bar button[aria-pressed=true] small { background:var(--card); color:var(--brand); }
      .ym-matrix .space-card { box-shadow:none; padding:0; margin-block:22px; border:0; background:transparent; }
      .ym-matrix .space-name { min-width:0; display:flex; align-items:center; gap:9px; color:var(--brand); }
      .ym-matrix .space-name h2 { font-size:18px; color:var(--ink); overflow-wrap:anywhere; }
      .ym-matrix .account-cards { grid-template-columns:repeat(3,minmax(0,1fr)); gap:16px; }
      .ym-matrix .account-row { --platform-tone:var(--brand); display:flex; flex-direction:column; padding:0; border-radius:16px; box-shadow:0 2px 5px #251c1010; background:var(--card); }
      .ym-matrix [data-platform=xhs] { --platform-tone:#e85477; }
      .ym-matrix [data-platform=KWAI] { --platform-tone:#ed8b42; }
      .ym-matrix [data-platform=douyin] { --platform-tone:#568a93; }
      .ym-matrix [data-platform=wxSph] { --platform-tone:#ecac50; }
      .ym-matrix .profile-top { padding:12px 16px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; border-radius:15px 15px 0 0; background:linear-gradient(102deg,color-mix(in srgb,var(--platform-tone) 12%,var(--card)),color-mix(in srgb,var(--platform-tone) 3%,var(--card))); }
      .ym-matrix .platform-label,.ym-matrix .profile-person,.ym-matrix .record-work,.ym-matrix .record-platforms { display:flex; align-items:center; gap:9px; min-width:0; }
      .ym-matrix .platform-label { font-size:13px; font-weight:600; }
      .ym-matrix .platform-label img,.ym-matrix .record-platforms img { width:22px; height:22px; border-radius:6px; }
      .ym-matrix .profile-top .badge::before { content:""; width:6px; height:6px; border-radius:50%; background:currentColor; }
      .ym-matrix .profile-person { align-items:flex-start; gap:14px; padding:18px; flex:1; }
      .ym-matrix .profile-person .avatar { width:48px; height:48px; font-size:19px; font-weight:600; }
      .ym-matrix .profile-person .platform-emblem { display:none; }
      .ym-matrix .profile-person h3,.ym-matrix .record-work h3 { font-weight:600; font-size:16px; line-height:1.45; letter-spacing:-.015em; overflow-wrap:anywhere; }
      .ym-matrix .profile-person>div,.ym-matrix .record-work>div { min-width:0; }
      .ym-matrix .profile-person .identity { margin-top:4px; }
      .ym-matrix .profile-person .identity small { overflow-wrap:anywhere; }
      .ym-matrix .account-row .profile-actions { margin:0 15px; padding:9px 0; border-top:1px solid var(--line); gap:5px; }
      .ym-matrix .profile-actions button { padding:5px 9px; background:transparent; border-color:transparent; }
      .ym-matrix .profile-actions button:first-child { color:var(--brand); background:var(--tint); }
      .ym-matrix .profile-actions button:last-child { margin-inline-start:auto; color:var(--muted); }
      .ym-matrix .account-row .notice { margin:0 12px 12px; }
      .ym-matrix .history-tools { display:flex; justify-content:space-between; flex-wrap:wrap; align-items:center; gap:12px; margin-bottom:18px; }
      .ym-matrix .record-filters { display:flex; flex-wrap:wrap; gap:4px; padding:4px; background:var(--wash); border:1px solid var(--line); border-radius:12px; }
      .ym-matrix .record-filters button { border-color:transparent; background:transparent; color:var(--muted); }
      .ym-matrix .record-filters button[aria-pressed=true] { color:var(--ink); background:var(--card); border-color:var(--line); box-shadow:var(--shadow); }
      .ym-matrix .record-filters button[aria-pressed=true] span { color:var(--brand); background:var(--tint); }
      .ym-matrix .history-tools input { width:min(100%,260px); min-height:38px; padding-inline:13px; }
      .ym-matrix .record-list { display:grid; gap:10px; }
      .ym-matrix .batch-row { display:grid; grid-template-columns:minmax(200px,1.08fr) minmax(180px,1fr) auto; align-items:center; gap:18px; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px 18px; box-shadow:var(--shadow); }
      .ym-matrix .record-work { gap:14px; }
      .ym-matrix .record-work .cover { width:66px; height:70px; border-radius:9px; flex:none; }
      .ym-matrix .record-id { display:flex; flex-wrap:wrap; gap:3px 10px; margin-top:5px; font-variant-numeric:tabular-nums; }
      .ym-matrix .record-id :is(small,time) { font-size:12px; color:var(--muted); }
      .ym-matrix .record-platforms { flex-wrap:wrap; gap:6px; }
      .ym-matrix .batch-meta { gap:5px; margin-top:8px; }
      .ym-matrix .record-list .badge[data-state=unsent] { color:var(--warn); background:var(--warn-bg); }
      .ym-matrix .record-list .empty { padding:36px; }
      .ym-matrix .record-list .empty button { margin-top:10px; }
      .ym-matrix .crop-panel { margin-block:10px; }
      .ym-matrix .crop-tools { padding:12px; display:grid; gap:10px; border-radius:10px; background:var(--wash); }
      .ym-matrix .crop-views { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:center; gap:8px; }
      .ym-matrix .crop-views :is(video,canvas) { display:block; width:100%; max-height:210px; object-fit:contain; border-radius:6px; }
      @media (hover:hover) {
        .ym-matrix :is(.account-row,.batch-row):hover { border-color:color-mix(in srgb,var(--brand) 34%,var(--line)); box-shadow:0 4px 12px #2420180c; }
      }
      @media (prefers-reduced-motion:no-preference) {
        .ym-matrix :is(.account-row,.batch-row,.platform-bar button,.record-filters button) { transition:background-color .16s,border-color .16s,box-shadow .16s; }
      }
      @container (max-width:830px) { .ym-matrix .account-cards { grid-template-columns:repeat(2,minmax(0,1fr)); } }
      @container (max-width:750px) {
        .ym-matrix .platform-bar { display:flex; gap:6px; margin-bottom:20px; }
        .ym-matrix .platform-bar button { min-height:36px; padding:5px 9px; }
        .ym-matrix .platform-bar :is(img,.all-mark) { width:19px; height:19px; }
        .ym-matrix .batch-row { grid-template-columns:minmax(0,1fr) auto; gap:10px; }
        .ym-matrix .record-work { grid-column:1/-1; }
      }
      @container (max-width:520px) {
        .ym-matrix .account-cards { grid-template-columns:minmax(0,1fr); gap:12px; }
        .ym-matrix .history-tools input { width:100%; }
        .ym-matrix .record-filters button { padding:4px 7px; }
        .ym-matrix .record-filters { max-width:100%; }
        .ym-matrix .batch-row { padding:12px; }
      }
    ` } } }
  },
  factory(require) {
    const React = require('react')
    const { IconSendOutlineRegular, IconLayersOutlineRegular, IconUsersOutlineRegular, IconClockOutlineRegular,
      IconSparkleRegular, IconPlayOutlineRegular, IconCheckOutlineRegular, IconPlusOutlineRegular,
      IconSlidersTwoOutlineRegular, IconFolderOpenOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
    const h = React.createElement
    const scope = 'yingmengMatrix'
    const panel = 'yingmeng-matrix'
    const labels = {
      zh: {
        selectTargetsShort:'目标账号',allRecords:'全部批次',attention:'待处理',completed:'全部已收回执',historySearch:'搜索作品、账号或批次号',noRecords:'没有符合条件的批次',resetFilter:'清除筛选',historyIntro:'按作品查看各账号的发布进度和平台回执。',cropCover:'裁剪封面',useCover:'使用此封面',cropRatio:'封面比例',cropOffset:'取景位置',cropHint:'暂停在想用作封面的画面，再调整取景。',cropError:'无法读取视频画面，请重新选择可播放的视频。',
        publishPost:'发布作品',allPlatforms:'全部频道',accountIssues:'个账号需要处理',selectedChannels:'已选账号',noFiltered:'该频道没有可选账号',mediaFiles:'作品素材',exitEditor:'关闭编辑',reviewLogin:'发布时请在官网窗口完成登录',editing:'编辑中',
        noEditTargets:'当前没有可提交的目标账号。',
        editPost:'编辑作品',postTitle:'作品标题',saveDraft:'保存修改',publishEdited:'发布到所选账号',replaced:'已转入新批次',EDIT_CONFLICT:'这篇素材已在别处修改。请重新打开编辑页后再保存。',draftSaved:'已保存到素材库',selectTargets:'选择发布账号',previewPost:'作品预览',requiredTitle:'请输入作品标题',
        unsent:'尚未提交',verifyTarget:'正在官网核验账号',uploadTarget:'正在上传素材',fillTarget:'正在填写标题和正文',waitReceipt:'正在等待官网回执',
        postBody:'发布正文',noBody:'此作品未填写正文',channelsResult:'发布账号',receipts:'已收回执',openCreator:'打开账号后台',closeCreator:'关闭账号后台',retryPost:'发布到此账号',continuePost:'登录并继续发布',verifyRetry:'核对后补发',missingPost:'已核对该账号的作品和审核列表，确认没有这篇作品',creatorOpened:'请在打开的账号后台核对作品，完成后关闭窗口。',noReceipt:'未收到平台回执，请先核对作品与审核列表。',loginStep:'在官网完成账号验证后，本条作品将继续发布。',
        generationOptions:'生成设置',selection:'已选素材',accountId:'账号 ID',detailsTitle:'发布详情',backHistory:'返回批次记录',workId:'作品编号',
        manualCheck:'打开这个账号的创作者中心，在作品列表中核对标题。当前记录没有发布回执。',loginHelp:'此账号需要重新登录。确认账号后，会继续该账号所有等待登录的发布项。',
        waitingApproval:'核对素材与目标账号后，确认提交本批次。',checkAccount:'登录状态未能核实，本次尚未提交作品。请在账号管理中校验登录。',
        conversation:'创作对话',newThread:'新对话',sendMessage:'发送消息',generateWork:'生成作品',useReply:'用这段回复生成',chatHint:'描述你想做的内容，或继续告诉我怎么改…',chatEmpty:'今天想创作什么？',chatIntro:'聊聊选题、改一版文案，或直接生成图文和视频。',brief:'创作方案',modelKey:'百炼 API Key',nativeKeyHint:'连接影萌项目使用的百炼账号。',nativeKeyRequired:'请连接影萌的百炼账号。',AI_CHAT_CONFIG:'此服务未配置对话模型。',myMessage:'我',assistantName:'影萌',attachments:'导入本地素材',fileSelect:'选择媒体文件',recentActivity:'任务动态',
        AI_RECONNECT:'请使用创建此任务时的生成服务 Key 重新连接，以继续同步。',
        studio:'内容中心',studioIntro:'从一个想法开始，生成图文、图片或视频。',editor:'创建草稿',prompt:'创作提示词',promptHint:'描述想呈现的主体、场景和画面风格…',caption:'文案要求',captionHint:'标题、语气、话题或字数（选填）',genMode:'生成类型',imageDraft:'生成草稿（图文）',videoDraft:'生成草稿（视频）',imageOnly:'生成图片',videoOnlyMode:'生成视频',model:'生成模型',ratio:'画幅',resolution:'分辨率',duration:'时长（秒）',images:'图片张数',generate:'开始生成',recent:'最近任务',moreTasks:'查看全部任务',lessTasks:'收起',emptyTasks:'提交生成后，可在这里查看进度。',studioLibrary:'素材库',allMedia:'全部',drafts:'AI 草稿',pictures:'图片',videos:'视频',emptyFilter:'此分类还没有素材。',goPublish:'去发布',usePost:'分发这份素材',connectService:'连接生成服务',keyLabel:'AiToEarn API Key',keyHint:'使用此服务签发的 Key。本次连接在桌面服务退出时结束。',connectKey:'连接',noModels:'当前服务没有可用模型。',loadingModels:'正在读取模型…',service:'生成服务',switchKey:'更换 Key',submitting:'正在提交',generating:'生成中',ready:'已入库',failed:'生成失败',uncertain:'需要核对',importFailed:'待重新入库',retryImport:'重新入库',accountIntro:'连接各平台的创作者账号，按运营空间管理登录状态。',platformFilter:'平台筛选',accessDesk:'打开发布工作台',
        AI_KEY:'请连接与当前生成服务匹配的 AiToEarn API Key。',AI_RECEIPT:'未收到任务编号，请在原内容中心核对后再决定是否重新生成。',AI_REJECTED:'服务拒绝了请求，请核对 Key、额度和模型参数。',AI_SERVICE:'生成服务暂不可用，请检查服务地址和网络。',AI_SYNC:'进度暂未同步，桌面端会继续查询。',AI_INPUT:'请检查提示词、模型和生成参数。',AI_CONFIG:'生成服务地址配置无效。',AI_GENERATION:'服务端生成失败，可在原内容中心查看任务详情。',AI_MEDIA:'素材暂未入库，请检查文件是否可访问且格式受支持，再点重新入库。',AI_ORIGIN:'请管理员将该素材存储地址加入允许来源，然后重新入库。',
        batchLimit:'每个批次最多可提交 100 项',
        desk:'发布工作台',single:'一键发布',batch:'批量发布',library:'待发素材',pickSingle:'选择一篇素材，可同时发往多个账号。',pickBatch:'勾选多篇素材，为每篇分别选择发布账号。',firstMedia:'添加第一份发布素材',fileHint:'上传已有图文、视频及封面',toAccounts:'目标账号',noSelection:'选择素材后，在这里分配账号。',chooseAll:'选择全部可用账号',clearAccounts:'清除选择',showLogin:'查看扫码画面',hideLogin:'收起扫码画面',targetsCount:'项待提交',nativeLogin:'请在刚打开的创作者中心登录，再回到这里确认账号。',
        title:'矩阵发布', xhs:'小红书', KWAI:'快手', douyin:'抖音', wxSph:'微信视频号', live:'正式发布',
        accounts:'账号管理',channels:'连接平台',connected:'已连接账号',connect:'登录账号',reconnect:'重新登录', emptyAccounts:'选择上方平台登录，完成后可在这里管理账号。', none:'暂无内容，请添加待发图文或视频。',
        assign:'将内容分配给账号', image:'图文', video:'视频', add:'上传发布素材', name:'标题（最多 20 个字符）', body:'正文', media:'笔记图片或一个视频（总计 48 MiB 以内）',cover:'视频封面（选填）',save:'保存内容',
        preview:'预览分配', count:'已选发布项',review:'核对发布明细', change:'返回分配',confirm:'确认发布',
        history:'批次记录', batches:'目标', reviewPlan:'查看明细', emptyHistory:'确认前可在上方预览每个账号对应的笔记。',pending:'待确认',waiting:'排队中', sending:'提交中', sent:'已取得作品回执',login:'待重新登录',check:'待人工核对',link:'查看作品',refresh:'刷新',loading:'正在读取矩阵数据…',
        scan:'在下方扫码，或在运行 Harness 的电脑上完成官网登录，再点「确认账号」。',scanImage:'官方登录窗口',bind:'确认账号',cancel:'关闭登录',busy:'正在处理…', historyPlan:'批次',
        fans:'粉丝',all:'全部频道',available:'可连接平台',myChannels:'我的频道',defaultSpace:'默认空间',addChannel:'添加频道',connectNew:'连接新频道',createSpace:'创建空间',spaceName:'空间名称',SPACE:'请输入未使用的空间名称（最多 48 个字符）。',noChannels:'暂无频道',back:'返回',spaces:'频道空间',picked:'已选账号',spaceSave:'创建',stop:'取消',choosePlatform:'选择要连接的平台', importHint:'上传已有图文或视频，然后为每条素材选择发布账号。', compose:'批量发布',verify:'校验登录',remove:'解绑',removeConfirm:'确认解绑此账号并取消其待发项？',removed:'已解绑取消',online:'已验证',offline:'需要登录',unknown:'待核验',newAccount:'添加账号',refreshImage:'刷新登录画面', videoOnly:'仅视频', KIND:'该平台暂不支持这种素材。',PLATFORM:'不支持此平台。',CREATOR_SIZE:'该平台的素材总量上限为 45 MiB。',sizeHint:'至多 45 MiB',emptyHistoryNew:'完成分配预览后，可在这里查看批次。',cancelRemove:'保留账号',
        HOST:'执行环境未就绪，请检查连接并刷新。', OWNER:'当前连接没有运营权限。', MEDIA:'请填写标题，选择 1–9 张图片或一个视频，封面仅用于视频。', SIZE:'素材总量超过 48 MiB。',IDENTITY:'登录账号与所选账号不一致。',DUPLICATE:'这个平台账号已经绑定，请在已有账号旁重新登录。',LOGIN:'官网尚未确认登录，请先完成扫码。',SESSION:'登录窗口已过期，请重新连接。',BUSY:'该账号正在使用，请稍后再试。',OFFICIAL:'官方验证页暂不支持在此显示。',PLAN:'未找到批次。',SELECTION:'账号或素材选择已变更，请刷新。',CONFLICT:'批次内容发生冲突，请返回重新预览。',FORMAT:'请求内容无效。', ROUTE:'插件服务不可用，请刷新。'
      },
      en: {
        selectTargetsShort:'Accounts',allRecords:'All batches',attention:'Needs attention',completed:'All receipts received',historySearch:'Search by post, account or batch ID',noRecords:'No matching batches',resetFilter:'Clear filters',historyIntro:'Track each post across accounts and check platform receipts.',cropCover:'Crop cover',useCover:'Use cover',cropRatio:'Cover ratio',cropOffset:'Crop position',cropHint:'Pause on the frame you want, then adjust the crop.',cropError:'Cannot read this frame. Choose a playable video.',
        publishPost:'Publish post',allPlatforms:'All channels',accountIssues:'accounts need attention',selectedChannels:'Selected accounts',noFiltered:'No accounts for this channel',mediaFiles:'Post media',exitEditor:'Close editor',reviewLogin:'Complete sign-in in the official window when publishing',editing:'Editing',
        noEditTargets:'No accounts available for this submission.',
        editPost:'Edit post',postTitle:'Post title',saveDraft:'Save changes',publishEdited:'Publish to selected accounts',replaced:'Moved to a new batch',EDIT_CONFLICT:'This post changed elsewhere. Reopen the editor before saving.',draftSaved:'Saved to media library',selectTargets:'Select publishing accounts',previewPost:'Post preview',requiredTitle:'Enter a post title',
        unsent:'Not submitted',verifyTarget:'Verifying account',uploadTarget:'Uploading media',fillTarget:'Filling title and caption',waitReceipt:'Waiting for the platform receipt',
        postBody:'Caption',noBody:'No caption provided',channelsResult:'Publishing accounts',receipts:'Receipts',openCreator:'Open creator center',closeCreator:'Close creator center',retryPost:'Publish to this account',continuePost:'Sign in and publish',verifyRetry:'Republish after checking',missingPost:'I checked this account’s posts and review queue and confirmed this post is missing',creatorOpened:'Check the post in the account window, then close it here.',noReceipt:'No receipt received. Check the posts and review queue first.',loginStep:'Verify the account in the official window to continue this post.',
        generationOptions:'Generation settings',selection:'Selected media',accountId:'Account ID',detailsTitle:'Publishing details',backHistory:'Back to batch history',workId:'Post ID',
        manualCheck:'Check the title in this account’s creator center. This entry has no publishing receipt.',loginHelp:'Sign in again. Verifying this account resumes all its posts waiting for sign-in.',
        waitingApproval:'Review the media and accounts before confirming this batch.',checkAccount:'Sign-in could not be verified. This post was not submitted. Check sign-in under Accounts.',
        conversation:'Creative chat',newThread:'New chat',sendMessage:'Send message',generateWork:'Generate work',useReply:'Generate from this reply',chatHint:'Describe your idea or tell me what to change…',chatEmpty:'What would you like to create?',chatIntro:'Explore an idea, refine a caption or generate images and video.',brief:'Creative brief',modelKey:'Bailian API key',nativeKeyHint:'Connect the Bailian account used by your Yingmeng project.',nativeKeyRequired:'Connect your Yingmeng Bailian account.',AI_CHAT_CONFIG:'Chat is unavailable for this content service.',myMessage:'You',assistantName:'Yingmeng',attachments:'Import local media',fileSelect:'Select media files',recentActivity:'Task activity',
        AI_RECONNECT:'Reconnect with the original content service key to resume this task.',
        studio:'Content studio',studioIntro:'Create image posts, pictures and videos from a prompt.',editor:'Create a draft',prompt:'Creative prompt',promptHint:'Describe the subject, setting and visual style…',caption:'Caption instructions',captionHint:'Title, tone, topics or length (optional)',genMode:'Output type',imageDraft:'Image post draft',videoDraft:'Video post draft',imageOnly:'Generate images',videoOnlyMode:'Generate video',model:'Model',ratio:'Aspect ratio',resolution:'Resolution',duration:'Duration (s)',images:'Image count',generate:'Generate',recent:'Recent tasks',moreTasks:'View all tasks',lessTasks:'Show less',emptyTasks:'Submitted tasks and their progress appear here.',studioLibrary:'Media library',allMedia:'All',drafts:'AI drafts',pictures:'Images',videos:'Videos',emptyFilter:'No media in this category yet.',goPublish:'Publish selection',usePost:'Distribute this post',connectService:'Connect content service',keyLabel:'AiToEarn API key',keyHint:'Use a key issued by this service. The connection lasts until the desktop host exits.',connectKey:'Connect',noModels:'No models available from this service.',loadingModels:'Loading models…',service:'Content service',switchKey:'Change key',submitting:'Submitting',generating:'Generating',ready:'In library',failed:'Failed',uncertain:'Check receipt',importFailed:'Import pending',retryImport:'Retry import',accountIntro:'Connect creator accounts and manage sign-in by workspace.',platformFilter:'Filter platforms',accessDesk:'Open publishing desk',
        AI_KEY:'Connect an AiToEarn API key issued by this service.',AI_RECEIPT:'No receipt received. Check the original content studio before submitting again.',AI_REJECTED:'Request declined. Check the key, balance and model settings.',AI_SERVICE:'Content service unavailable. Check the endpoint and network.',AI_SYNC:'Progress is unavailable. The desktop host will check again.',AI_INPUT:'Check your prompt, model and generation options.',AI_CONFIG:'Invalid content service endpoint.',AI_GENERATION:'Generation failed. Check the task in the original studio.',AI_MEDIA:'Check media availability and format, then retry the import.',AI_ORIGIN:'Ask the administrator to allow the media storage origin and retry the import.',
        batchLimit:'A batch can include up to 100 targets',
        desk:'Publishing desk',single:'One-click publish',batch:'Bulk publish',library:'Media library',pickSingle:'Choose one post to send to one or more accounts.',pickBatch:'Choose several posts, then select accounts for each.',firstMedia:'Add your first post',fileHint:'Upload existing images, videos and covers',toAccounts:'Target accounts',noSelection:'Select media to assign accounts here.',chooseAll:'Select all available accounts',clearAccounts:'Clear selection',showLogin:'Show sign-in preview',hideLogin:'Hide preview',targetsCount:'targets to submit',nativeLogin:'Sign in in the creator window that just opened, then return here to verify your account.',
        title:'Matrix publishing', xhs:'Xiaohongshu', KWAI:'Kuaishou', douyin:'Douyin', wxSph:'WeChat Channels', live:'Live publishing',
        accounts:'Accounts',channels:'Connect a platform',connected:'Connected accounts',connect:'Sign in',reconnect:'Sign in again',emptyAccounts:'Choose a platform above to connect your first account.',none:'Add images or a video to start.',
        assign:'Assign content to accounts',image:'Images',video:'Video',add:'Upload media',name:'Title (up to 20 characters)',body:'Post text',media:'Images or one video (48 MiB total)',cover:'Video cover (optional)',save:'Save content',
        preview:'Preview assignments',count:'Selected targets',review:'Review assignments',change:'Back to assignments',confirm:'Confirm publishing',history:'Batch history',batches:'targets',reviewPlan:'View details',emptyHistory:'Preview assignments above before confirming.',pending:'Awaiting confirmation',waiting:'Queued',sending:'Submitting',sent:'Receipt received',login:'Sign-in needed',check:'Check in creator center',link:'View post',refresh:'Refresh',loading:'Loading publishing data…',scan:'Scan below or complete sign-in in the official window on the Harness computer, then verify the account.',scanImage:'Official sign-in window',bind:'Verify signed-in account',cancel:'Close sign-in',busy:'Working…',historyPlan:'Batch',
        fans:'Followers',all:'All channels',available:'Available platforms',myChannels:'My channels',defaultSpace:'Default space',addChannel:'Add channel',connectNew:'Connect a channel',createSpace:'Create space',spaceName:'Space name',SPACE:'Enter a unique space name of up to 48 characters.',noChannels:'No channels yet',back:'Back',spaces:'Channel spaces',picked:'Selected accounts',spaceSave:'Create',stop:'Cancel',choosePlatform:'Choose a platform to connect',importHint:'Upload existing images or a video, then choose accounts for each item.', compose:'Bulk publishing',verify:'Check sign-in',remove:'Disconnect',removeConfirm:'Disconnect this account and cancel its pending targets?',removed:'Cancelled after disconnect',online:'Verified',offline:'Sign-in required',unknown:'Unverified',newAccount:'Add account',refreshImage:'Refresh sign-in view',videoOnly:'Video only',KIND:'This platform does not support this media type.',PLATFORM:'Unsupported platform.',CREATOR_SIZE:'This platform accepts up to 45 MiB in total.',sizeHint:'45 MiB limit',emptyHistoryNew:'Batches appear here after you preview assignments.',cancelRemove:'Keep account',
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
    const generationModes = ['imageDraft','videoDraft','imageOnly','videoOnly']
    const modeLabel = mode => mode === 'videoOnly' ? 'videoOnlyMode' : mode
    function DraftEditor({t,connection,run,busy,chats}) {
      const [mode,setMode] = React.useState('imageDraft')
      const [prompt,setPrompt] = React.useState('')
      const [caption,setCaption] = React.useState('')
      const [modelId,setModelId] = React.useState('')
      const [models,setModels] = React.useState()
      const [modelError,setModelError] = React.useState()
      const [editingKey,setEditingKey] = React.useState(false)
      const [settings,setSettings] = React.useState(false)
      const [reload,setReload] = React.useState(0)
      const attempt = React.useRef()
      const [thread,setThread] = React.useState(()=>chats.at(-1)?.thread || crypto.randomUUID())
      const [replySource,setReplySource] = React.useState('')
      const [pending,setPending] = React.useState('')
      const turns = chats.filter(turn=>turn.thread===thread)
      const turnId = React.useRef()
      const feed = React.useRef()
      React.useEffect(()=>{ if (feed.current) feed.current.scrollTop=feed.current.scrollHeight },[turns.length,pending])
      function sendChat() {
        const question=prompt.trim()
        if (!question || busy) return
        if (turnId.current?.question!==question) turnId.current={question,id:crypto.randomUUID()}
        void run(async()=>{
          setPending(question)
          try {await request('content/chat',{...turnId.current,thread});setPrompt('');setReplySource('');turnId.current=undefined}
          finally {setPending('')}
        })
      }
      React.useEffect(() => {
        const controller = new AbortController()
        setModels(undefined); setModelError(undefined)
        request('content/models',undefined,controller.signal).then(value => {
          if (!Array.isArray(value.imageModels) || !Array.isArray(value.videoModels)) throw Error('AI_SERVICE')
          if (!controller.signal.aborted) setModels(value)
        }).catch(e => { if (!controller.signal.aborted) setModelError(e.message==='AI_KEY' ? 'AI_KEY':'AI_SERVICE') })
        return () => controller.abort()
      },[connection.configured,reload])
      const image = mode.startsWith('image')
      const available = (image ? models?.imageModels : models?.videoModels) || []
      const idOf = item => image ? item.model : item.name
      const model = available.find(item=>idOf(item)===modelId) || available[0]
      const selectParam = (name, label, values, initial) => values?.length > 0 && h('label',null,t(label),
        h('select',{name,'aria-label':t(label),defaultValue:values.includes(initial) ? initial : values[0]},values.map(value=>h('option',{key:value,value},value))))
      const connect = e => {
        e.preventDefault()
        const form = e.currentTarget
        const key = new FormData(form).get('key')
        void run(async () => {await request('content/connect',{key}); form.reset();setEditingKey(false);setReload(n=>n+1)})
      }
      const submit = e => {
        e.preventDefault()
        const params = Object.fromEntries(new FormData(e.currentTarget))
        if (params.duration) params.duration = Number(params.duration)
        if (params.imageCount) params.imageCount = Number(params.imageCount)
        const prior=replySource || turns.at(-1)?.answer || ''
        const edit=prompt.trim()
        const remaining=2000-edit.length-2
        const source=edit && prior && !edit.startsWith(prior) && remaining>0 ? prior.slice(0,remaining)+'\n\n'+edit : edit || prior
        const input = {...params,mode,model:idOf(model),prompt:source.slice(0,2000),caption:mode.endsWith('Draft') ? caption:''}
        const signature = JSON.stringify(input)
        if (attempt.current?.signature !== signature) attempt.current = {signature,id:crypto.randomUUID()}
        const id = attempt.current.id
        void run(async () => { await request('content/generate',{...input,id});attempt.current=undefined;setPrompt('') })
      }
      return h('section',{className:'editor board'},
        h('header',{className:'row chat-head'},h('div',{className:'chat-title'},h('span',{className:'chat-mark','aria-hidden':true},h(IconSparkleRegular,{size:21})),h('div',null,h('h2',null,t('conversation')),connection.chatModel && h('small',null,connection.chatModel))),
          h('div',{className:'choices'},(turns.length>0 || prompt) && h('button',{type:'button',disabled:busy,onClick:()=>{setThread(crypto.randomUUID());setPrompt('');setReplySource('');turnId.current=undefined}},'＋ ',t('newThread')),
          h('button',{type:'button',disabled:busy,'aria-expanded':editingKey,onClick:()=>setEditingKey(!editingKey)},t(connection.configured?'switchKey':'connectService')))),
        editingKey && h('form',{className:'service-form',onSubmit:connect},h('small',null,connection.endpoint,' · ',t(connection.native?'nativeKeyHint':'keyHint')),
          h('label',null,t(connection.native?'modelKey':'keyLabel'),h('input',{name:'key',type:'password',required:true,autoComplete:'off',maxLength:4096})),h('button',{className:'primary',disabled:busy},t('connectKey'))),
        (turns.length>0 || pending) && h('div',{className:'chat-feed',role:'log',ref:feed,'aria-label':t('conversation')},
          turns.map(row=>h(React.Fragment,{key:row.id},h('p',{className:'chat-user'},row.question),
            h('div',{className:'chat-reply'},h('small',null,t('assistantName')),h('p',null,row.answer),h('button',{type:'button',disabled:busy,onClick:()=>{const brief=row.answer.slice(0,2000);setReplySource(brief);setPrompt(brief)}},t('useReply'))))),
          pending && h('p',{className:'chat-user'},pending)),
        h('form',{className:'composer',onSubmit:e=>{if(!connection.native)submit(e);else {e.preventDefault();sendChat()}}},
          h('label',{className:'prompt-label'},h('textarea',{'aria-label':t('prompt'),rows:3,maxLength:2000,value:prompt,disabled:busy,placeholder:t('chatHint'),onChange:e=>setPrompt(e.target.value),
            onKeyDown:e=>{if ((e.ctrlKey||e.metaKey) && e.key==='Enter' && !e.nativeEvent.isComposing) e.currentTarget.form.requestSubmit()}})),
          h('div',{className:'tool-rack'},h('select',{'aria-label':t('genMode'),value:mode,onChange:e=>{setMode(e.target.value);setModelId('')}},
            generationModes.map(value=>h('option',{key:value,value},t(modeLabel(value))))),
            h('button',{className:'settings-toggle',type:'button','aria-expanded':settings,onClick:()=>setSettings(!settings)},h(IconSlidersTwoOutlineRegular,{size:16}),t('generationOptions'))),
          h('div',{hidden:!settings},h('div',{className:'editor-tools'},
            model && h('label',null,t('model'),h('select',{'aria-label':t('model'),value:idOf(model),onChange:e=>setModelId(e.target.value)},available.map(item=>h('option',{key:idOf(item),value:idOf(item)},item.displayName || idOf(item))))),
            model && h(React.Fragment,{key:mode+idOf(model)},selectParam('ratio','ratio',image?model.supportedAspectRatios:model.aspectRatios,model.defaults?.aspectRatio),
              selectParam('resolution','resolution',image?model.pricing?.map(p=>p.resolution):model.resolutions,model.defaults?.resolution),
              image ? selectParam('imageCount','images',[1,2,3,4,5,6,7,8,9],1) : selectParam('duration','duration',model.durations,model.defaults?.duration))),
            mode.endsWith('Draft') && h('label',{className:'caption-prefs'},t('caption'),h('textarea',{'aria-label':t('caption'),value:caption,maxLength:2000,rows:2,placeholder:t('captionHint'),onChange:e=>setCaption(e.target.value)}))),
          h('div',{className:'editor-submit'},h('small',{role:'status'},!connection.configured ? t(connection.native?'nativeKeyRequired':'AI_KEY') : modelError ? t(modelError) : !models ? t('loadingModels') : !model ? t('noModels') : ''),
            modelError && h('button',{type:'button',onClick:()=>setReload(n=>n+1)},t('refresh')),
            connection.native && h('button',{type:'button',disabled:busy || !connection.configured || !prompt.trim(),onClick:sendChat},t('sendMessage')),
            h('button',{className:'primary',type:'button',disabled:busy || !model || !connection.configured || (!prompt.trim() && !turns.length),onClick:e=>submit({preventDefault:()=>{},currentTarget:e.currentTarget.form})},h(IconSparkleRegular,{size:16}),t('generateWork')))))
    }
    const assetUrl=(id,pos)=>new URL('api/yingmeng-matrix/assets/'+id+'/'+pos,document.baseURI).href
    function mediaAt(material,position) {
      if (!material) return []
      if (material.kind!=='video' || position===undefined || material.coverPosition===position) return material.media
      return material.media.filter(f=>f.position===0).concat(position===null?[]:[{position,mime:'image/jpeg'}])
    }
    function CoverCrop({material,t,apply,disabled}) {
      const video=React.useRef(null),canvas=React.useRef(null)
      const [opened,show]=React.useState(false)
      const [ratio,setRatio]=React.useState(0.75),[offset,setOffset]=React.useState(50)
      const [ready,setReady]=React.useState(false),[error,setError]=React.useState(false)
      const draw=React.useCallback(()=>{
        const v=video.current,c=canvas.current
        if (!c || !v || v.readyState<2 || !v.videoWidth) {setReady(false);return}
        const width=Math.min(v.videoWidth,v.videoHeight*ratio),height=width/ratio
        const scale=Math.min(1,960/Math.max(width,height))
        c.width=Math.max(1,Math.round(width*scale));c.height=Math.max(1,Math.round(height*scale))
        try {c.getContext('2d').drawImage(v,(v.videoWidth-width)*offset/100,(v.videoHeight-height)*offset/100,width,height,0,0,c.width,c.height);setReady(true);setError(false)}
        catch {setReady(false);setError(true)}
      },[ratio,offset])
      React.useEffect(()=>{if(opened) draw()},[opened,draw])
      return h('details',{className:'crop-panel',open:opened,onToggle:e=>show(e.currentTarget.open)},
        h('summary',null,t('cropCover')),opened && h('div',{className:'crop-tools'},h('small',null,t('cropHint')),
          h('div',{className:'crop-views'},h('video',{ref:video,src:assetUrl(material.id,0),controls:true,muted:true,preload:'auto',onLoadedData:draw,onSeeked:draw,onTimeUpdate:draw,onPause:draw,onError:()=>{setReady(false);setError(true)}}),
            h('canvas',{ref:canvas,'aria-label':t('cropCover')})),
          h('label',null,t('cropRatio'),h('select',{value:ratio,onChange:e=>setRatio(Number(e.target.value))},[[0.75,'3:4'],[1,'1:1'],[16/9,'16:9']].map(([value,name])=>h('option',{key:name,value},name)))),
          h('label',null,t('cropOffset'),h('input',{type:'range',min:0,max:100,value:offset,onChange:e=>setOffset(Number(e.target.value))})),
          error && h('small',{role:'alert'},t('cropError')),h('button',{type:'button',disabled:disabled || !ready,onClick:()=>{
            try {video.current.pause();draw();apply(canvas.current.toDataURL('image/jpeg',0.84));show(false)} catch {setError(true)}
          }},t('useCover'))))
    }
    function Workbench({t}) {
      const [data,setData] = React.useState()
      const [choices,select] = React.useState({})
      const [planId,view] = React.useState()
      const [ticket,setTicket] = React.useState()
      const [missing,setMissing] = React.useState({})
      const [edit,setEdit] = React.useState()
      const editCache=React.useRef(new Map())
      const [channelFilter,setChannelFilter]=React.useState('all')
      const [recordFilter,setRecordFilter]=React.useState('allRecords')
      const [recordQuery,setRecordQuery]=React.useState('')
      const [filter,setFilter] = React.useState('all')
      const [chooseSpace,setChooseSpace] = React.useState()
      const [createSpace,setCreateSpace] = React.useState(false)
      const [tab,setTab] = React.useState('studio')
      const [libraryFilter,setLibraryFilter] = React.useState('allMedia')
      const [allTasks,setAllTasks] = React.useState(false)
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
      const hasWork = data?.plans.some(p => p.confirmed && p.targets.some(x => ['sending','waiting'].includes(x.state))) ||
        (data?.content?.configured && data?.tasks?.some(job => job.issue!=='AI_RECONNECT' && ['submitting','generating'].includes(job.status)))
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
      const open = async (platform,id,space='default',inspection) => {
        const result = await request('login/open',{platform,id,space})
        if (!mounted.current) { await request('login/cancel',{ticket:result.ticket}); return }
        ticketRef.current = result.ticket
        setChooseSpace(undefined); setShot(undefined); setTicket({platform,token:result.ticket,inspection})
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
        setSelection(ids => batch || tab === 'studio' ? (ids.includes(id)?ids.filter(i => i!==id):[...ids,id]) : [id])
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
      function beginEdit(material,p) {
        if (edit) editCache.current.set([edit.material,edit.source].join('/'),edit)
        const candidate=editCache.current.get([material.id,p?.id].join('/'))
        const cached=candidate?.original.title===material.title && candidate.original.body===material.body && candidate.original.coverPosition===material.coverPosition ? candidate : undefined
        const row=p?.targets.find(x=>x.material===material.id)
        setEdit(cached || {material:material.id,source:p?.id,title:row?.title??material.title,body:row?.body??material.body,
          coverPosition:row ? row.coverPosition : material.coverPosition,original:{title:material.title,body:material.body,coverPosition:material.coverPosition},accounts:[],verified:{},requestId:crypto.randomUUID()})
        setChannelFilter('all');setError(undefined)
      }
      function leaveEdit() {
        if (edit) editCache.current.set([edit.material,edit.source].join('/'),edit)
        setEdit(undefined)
      }
      function updateEdit(changes) {
        setEdit(current=>({...current,...changes,saved:false,requestId:crypto.randomUUID()}))
      }
      const editedMaterial=data?.materials.find(m=>m.id===edit?.material)
      const editSource=edit?.source && data?.plans.find(p=>p.id===edit.source)
      const selectable=editedMaterial ? data.accounts.filter(a=>eligible(editedMaterial,a) && (!editSource ||
        editSource.targets.some(x=>x.material===edit.material && x.account===a.id &&
          (editSource.confirmed ? ['check','login','unsent'].includes(x.state) : x.state==='waiting')))) : []
      async function saveEdit(publish) {
        const payload={material:edit.material,title:edit.title,body:edit.body,original:edit.original,cover:edit.cover,coverPosition:edit.coverPosition}
        if (publish) Object.assign(payload,{id:edit.requestId,source:edit.source,targets:edit.accounts.map(account=>{
          const row=editSource?.targets.find(x=>x.account===account && x.material===edit.material)
          return {account,attempt:row?.attempt,verifiedMissing:!!edit.verified[account]}
        })})
        const result=await request('materials/edit',payload)
        editCache.current.delete([edit.material,edit.source].join('/'))
        requestId.current=undefined
        if (publish) {setEdit(undefined);view(result.id);setTab('compose');requestId.current=undefined}
        else setEdit({...edit,title:edit.title.trim(),cover:undefined,coverPosition:result.coverPosition,original:{title:edit.title.trim(),body:edit.body,coverPosition:result.coverPosition},saved:true})
      }
      function mediaPreview(id,position,coverData) {
        const material = data.materials.find(m => m.id === id)
        const files=mediaAt(material,position).filter(f=>!coverData || !f.mime.startsWith('image/'))
        if (coverData) files.push({mime:'image/jpeg',position:'cover'})
        if (!files.length) return null
        return h('details',null,h('summary',null,t(material.kind),' · ',files.length),
          files.map(f => {
            const src = f.position==='cover'?coverData:assetUrl(id,f.position)
            return f.mime.startsWith('video/') ? h('video',{key:src,src,controls:true,preload:'none',className:'asset'}) :
              h('img',{key:src,src,alt:f.position==='cover'?t('cropCover'):material.title+' · '+(f.position+1),loading:'lazy',className:'asset'})
          }))
      }
      function postEditor() {
        const valid=!!edit.title.trim()
        const sourceRow=a=>editSource?.targets.find(x=>x.material===edit.material && x.account===a)
        const ready=edit.accounts.length>0 && edit.accounts.every(id=>selectable.some(a=>a.id===id) && (sourceRow(id)?.state!=='check' || edit.verified[id]))
        const shown=selectable.filter(a=>channelFilter==='all' || a.platform===channelFilter)
        const issues=selectable.filter(a=>a.status==='offline' || ['check','login','unsent'].includes(sourceRow(a.id)?.state))
        const captions=(edit.body.match(/#[^\s#]+/gu)||[]).slice(0,6)
        return h('section',{className:'publish-pane'},
          h('header',{className:'pane-heading'},h('h1',null,t('publishPost')),
            h('select',{'aria-label':t('platformFilter'),value:channelFilter,onChange:e=>setChannelFilter(e.target.value)},
              h('option',{value:'all'},t('allPlatforms')),Object.keys(data.platforms).map(key=>h('option',{value:key,key},t(key)))),
            h('button',{className:'close-pane',type:'button',disabled:busy,onClick:leaveEdit,'aria-label':t('exitEditor'),title:t('exitEditor')},'×')),
          h('div',{className:'channel-picker',role:'group','aria-label':t('selectTargets')},shown.map(a=>{
            const selected=edit.accounts.includes(a.id)
            return h('button',{key:a.id,type:'button',className:'channel-avatar',disabled:busy,'aria-pressed':selected,
              'aria-label':t(a.platform)+' · '+a.name+' · '+a.uid,title:t(a.platform)+' · '+a.name+' · '+a.uid,
              onClick:()=>updateEdit({accounts:selected?edit.accounts.filter(id=>id!==a.id):[...edit.accounts,a.id]})},
              avatar(a,a.platform,a.name),h('span',{className:'channel-name'},a.name))
          }),!shown.length && h('small',null,t(selectable.length?'noFiltered':'noEditTargets'))),
          issues.length>0 && h('details',{className:'issue-banner'},h('summary',null,issues.length,' ',t('accountIssues')),
            issues.map(a=>h('p',{key:a.id},a.name,' · ',t(a.platform),' — ',t(sourceRow(a.id)?.state || 'offline')))),
          h('div',{className:'writing-paper'},
            h('label',{className:'title-field'},h('span',{className:'field-label'},t('postTitle'),h('small',null,edit.title.length,' / 20')),
              h('input',{'aria-label':t('postTitle'),required:true,maxLength:20,value:edit.title,disabled:busy,placeholder:t('requiredTitle'),onChange:e=>updateEdit({title:e.target.value})})),
            h('label',{className:'caption-field'},h('span',{className:'field-label'},t('postBody'),h('small',null,edit.body.length,' / 1000')),
              h('textarea',{'aria-label':t('postBody'),maxLength:1000,rows:5,value:edit.body,disabled:busy,onChange:e=>updateEdit({body:e.target.value})})),
            captions.length>0 && h('div',{className:'post-tags'},Array.from(new Set(captions)).map(tag=>h('span',{key:tag},tag))),
            h('div',{className:'attached-media'},cover(editedMaterial,false,edit.coverPosition,edit.cover),h('div',null,h('strong',null,t('mediaFiles')),mediaPreview(edit.material,edit.coverPosition,edit.cover))),
            editedMaterial.kind==='video' && h(CoverCrop,{key:edit.material,t,material:editedMaterial,disabled:busy,apply:cover=>updateEdit({cover})})),
          edit.accounts.filter(a=>sourceRow(a)?.state==='check').map(id=>h('label',{key:id,className:'verify-missing'},
            h('input',{type:'checkbox',disabled:busy,checked:!!edit.verified[id],onChange:e=>updateEdit({verified:{...edit.verified,[id]:e.target.checked}})}),
            selectable.find(a=>a.id===id)?.name,' · ',t('missingPost'))),
          h('footer',{className:'pane-footer'},h('small',{'aria-live':'polite'},edit.saved?t('draftSaved'):t('selectedChannels')+' · '+edit.accounts.length),
            btn('saveDraft',()=>saveEdit(false),!valid || !!edit.saved),btn('publishEdited',()=>saveEdit(true),!valid || !ready,true)))

      }
      function avatar(account, platform, name) {
        return h('span',{className:'avatar','aria-hidden':true},
          account?.avatar ? h('img',{src:account.avatar,alt:'',referrerPolicy:'no-referrer'}) : Array.from(name)[0],
          h('img',{className:'platform-emblem',src:icon(platform),alt:''}))
      }
      function identity(uid) {
        return h('details',{className:'identity'},h('summary',null,t('accountId')),h('small',null,uid))
      }
      function cover(material, play=false,position,coverData) {
        const files=mediaAt(material,position)
        const thumb = coverData ? {mime:'image/jpeg'} : files.find(f=>f.mime.startsWith('image/')) || files[0]
        if (!thumb) return h('span',{className:'cover','aria-hidden':true},h(IconFolderOpenOutlineRegular,{size:20}))
        const src = coverData || assetUrl(material.id,thumb.position)
        return h('span',{className:'cover','aria-hidden':true},
          thumb.mime.startsWith('video/') ? h('video',{src,preload:'metadata',muted:true}) : h('img',{src,alt:'',loading:'lazy'}),
          play && material.kind==='video' && h('span',{className:'play'},h(IconPlayOutlineRegular,{size:18})))
      }
      function summaries(p) {
        const counts = new Map()
        for (const row of p.targets) {
          const state = p.confirmed || row.state!=='waiting' ? row.state : 'pending'
          counts.set(state,(counts.get(state) || 0)+1)
        }
        return Array.from(counts,([state,n])=>h('span',{className:'badge','data-state':state,key:state},t(state),' ',n))
      }
      function targets(p) {
        const groups = new Map()
        for (const row of p.targets) {
          if (!groups.has(row.material)) groups.set(row.material,[])
          groups.get(row.material).push(row)
        }
        return Array.from(groups,([id,rows])=>{
          const first=rows[0]
          const material=data.materials.find(m=>m.id===id)
          const hasUnknown=rows.some(x=>x.state==='check' && !x.message)
          return h('section',{className:'review-group',key:id},
            h('div',{className:'post-preview'},
              h('div',{className:'post-art'},cover(material,false,first.coverPosition),h('span',{className:'kind-chip'},t(first.kind))),
              h('div',{className:'post-copy'},h('h2',null,first.title),
                h('h3',null,t('postBody')),h('p',{className:'media-body'},first.body || t('noBody')),mediaPreview(id,first.coverPosition),
                material && btn('editPost',async()=>beginEdit(material,p),!!ticket))),
            h('div',{className:'channel-results'},
              h('header',{className:'delivery-head'},h('h2',null,t('channelsResult')),h('span',{className:'count'},rows.length)),
              p.confirmed ? h('p',{className:'receipt-count'},t('receipts'),' ',rows.filter(row=>row.state==='sent').length,' / ',rows.length) : null,
              hasUnknown && h('p',{className:'receipt-caption'},t('noReceipt')),
              rows.map(x=>{
                const a=data.accounts.find(account=>account.id===x.account)
                const state=p.confirmed || x.state!=='waiting' ? x.state : 'pending'
                const reason=x.message && (Object.hasOwn(labels.en,x.message) ? t(x.message) : x.message)
                const key=[p.id,id,x.account,x.attempt].join('/')
                const inspect=ticket?.inspection===key
                const retry=(verifiedMissing=false)=>request('targets/retry',{id:p.id,material:id,account:x.account,attempt:x.attempt,verifiedMissing})
                return h('article',{className:'target-card',key:x.account},
                  h('div',{className:'row'},h('div',{className:'account-name'},avatar(a,x.platform,x.name),
                    h('div',null,h('strong',null,x.name),h('div',null,h('small',null,t(x.platform))))),
                    h('span',{className:'badge','data-state':state},t(state))),
                  identity(x.uid),
                  (reason || state==='login') && h('p',{className:'delivery-message'},reason || t('loginStep')),
                  state==='check' && a && h('div',{className:'recovery-actions'},
                    inspect ? h(React.Fragment,null,h('small',null,t('creatorOpened')),
                      btn('closeCreator',async()=>{try {await request('login/cancel',{ticket:ticket.token})} finally {close()}})) :
                      btn('openCreator',()=>open(x.platform,x.account,a.space,key),!!ticket),
                    h('details',null,h('summary',null,t('verifyRetry')),h('label',{className:'verify-missing'},
                      h('input',{type:'checkbox',checked:!!missing[key],onChange:e=>setMissing({...missing,[key]:e.target.checked})}),t('missingPost')),
                      btn('retryPost',()=>retry(true),!!ticket || !missing[key],true))),
                  (state==='unsent' || state==='login') && a && btn(state==='login'?'continuePost':'retryPost',()=>retry(),!!ticket,true),
                  x.work && (x.platform==='xhs' ? h('a',{className:'work-link',href:'https://www.xiaohongshu.com/explore/'+encodeURIComponent(x.work),target:'_blank',rel:'noreferrer'},t('link')) : h('small',null,t('workId'),' · ',x.work)))
              })))
        })
      }
      const uploadRef = React.useRef()
      React.useEffect(()=>{if(uploading) uploadRef.current?.showModal()},[uploading])
      const upload = uploading && h('dialog',{ref:uploadRef,className:'sheet upload-sheet','aria-label':t('attachments'),onCancel:()=>setUploading(false)},h('div',{className:'row'},h('h2',null,t('attachments')),btn('stop',async () => setUploading(false))),h('form',{onSubmit:e => {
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
      const accountRow = a => h('article',{key:a.id,className:'account-row','data-platform':a.platform},
            h('header',{className:'profile-top'},
              h('span',{className:'platform-label'},h('img',{src:icon(a.platform),alt:''}),t(a.platform)),
              h('span',{className:'badge','data-state':a.status},t(a.status))),
            h('div',{className:'profile-person'},avatar(a,a.platform,a.name),
              h('div',null,h('h3',null,a.name),a.fans!=null && h('small',null,t('fans'),' · ',a.fans.toLocaleString()),identity(a.uid))),
            h('footer',{className:'choices profile-actions'},
                btn('verify',() => request('accounts/check',{id:a.id,platform:a.platform}),!!ticket),
                btn('reconnect',() => open(a.platform,a.id),!!ticket),btn('remove',async () => setRemoveId(a.id),!!ticket)),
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
      const platformBar = h('nav',{className:'platform-bar','aria-label':t('platformFilter')},
        h('button',{type:'button','aria-pressed':filter==='all',disabled:!!ticket,onClick:()=>{setFilter('all');setChooseSpace(undefined)}},h('span',{className:'all-mark'},h(IconLayersOutlineRegular,{size:19})),h('strong',null,t('all')),h('small',null,realAccounts.length)),
        platformKeys.map(key=>h('button',{type:'button',key,'aria-pressed':filter===key,disabled:busy || !!ticket,'aria-label':t(key)+(counts(key)?'':' · '+t('connect')),onClick:()=>choosePlatform(key)},
          h('img',{src:icon(key),alt:''}),h('strong',null,t(key)),h('small',null,counts(key) || '＋'))))
      const picker = chooseSpace && h('section',{className:'sheet'},
        h('div',{className:'row'},h('h2',null,t('choosePlatform')),btn('back',async () => setChooseSpace(undefined))),
        h('div',{className:'grid'},platformKeys.map(key => h('button',{key,type:'button',className:'platform-card',disabled:busy,
          onClick:() => run(() => open(key,undefined,chooseSpace))},h('img',{alt:'',src:icon(key)}),h('strong',null,t(key)),h('small',null,t('connect'))))))
      const groups = data && h(React.Fragment,null, createSpace ? h('form',{className:'space-form',onSubmit:e => {
          e.preventDefault(); const name = new FormData(e.currentTarget).get('name')
          void run(async () => {await request('spaces',{name});setCreateSpace(false)})
        }},h('input',{name:'name',required:true,maxLength:48,autoFocus:true,placeholder:t('spaceName'),'aria-label':t('spaceName')}),
        h('button',{className:'primary',disabled:busy},t('spaceSave')),btn('stop',async () => setCreateSpace(false))) :
        null,
        data.spaces.map(space => {
          const members = realAccounts.filter(a => a.space === space.id && (filter==='all' || a.platform===filter))
          const name = space.id==='default'?t('defaultSpace'):space.name
          return h('section',{key:space.id,className:'space-card'},h('header',{className:'row'},
            h('div',{className:'space-name'},h(IconFolderOpenOutlineRegular,{size:21}),h('h2',null,name),h('span',{className:'count'},members.length)),
            h('div',{className:'choices'},
              h('button',{className:'outline',onClick:() => setChooseSpace(space.id)},'＋ ',t('addChannel')))),
            members.length?h('div',{className:'account-cards'},members.map(accountRow)):h('p',{className:'empty'},t('noChannels')))
        }))
      const accountPanel = data && h('div',{className:'account-desk'},platformBar,
        h('div',{className:'channel-content'},loginBox || picker || groups))
      function batchHistory() {
        const plans=data.plans
        const attention=p=>p.targets.some(x=>['login','check','unsent'].includes(x.state))
        const completed=p=>p.targets.length>0 && p.targets.every(x=>x.state==='sent')
        const filters={allRecords:plans,attention:plans.filter(attention),completed:plans.filter(completed)}
        const query=recordQuery.trim().toLowerCase()
        const visible=filters[recordFilter].filter(p=>!query || p.id.includes(query) ||
          p.targets.some(x=>[x.title,x.name,t(x.platform)].some(value=>value.toLowerCase().includes(query))))
        return h('section',{className:'batch-history'},
          h('div',{className:'history-tools'},h('nav',{className:'record-filters','aria-label':t('history')},
            Object.entries(filters).map(([key,items])=>h('button',{key,type:'button','aria-pressed':recordFilter===key,onClick:()=>setRecordFilter(key)},t(key),h('span',null,items.length)))),
            h('input',{type:'search','aria-label':t('historySearch'),placeholder:t('historySearch'),value:recordQuery,onChange:e=>setRecordQuery(e.target.value)})),
          h('div',{className:'record-list'},visible.map(p=>{
            const first=p.targets[0]
            const material=data.materials.find(m=>m.id===first?.material)
            const platforms=[...new Set(p.targets.map(x=>x.platform))]
            return h('article',{className:'batch-row',key:p.id},
              h('div',{className:'record-work'},cover(material,false,first?.coverPosition),h('div',null,
                h('h3',null,[...new Set(p.targets.map(x=>x.title))].join(' · ')),
                h('div',{className:'record-id'},p.created && h('time',{dateTime:new Date(p.created).toISOString()},new Date(p.created).toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})),h('small',null,t('historyPlan'),' · ',p.id.slice(0,8))))),
              h('div',{className:'record-delivery'},h('div',{className:'record-platforms'},platforms.map(key=>h('img',{key,src:icon(key),alt:t(key),title:t(key)})),h('small',null,t('selectTargetsShort'),' · ',new Set(p.targets.map(x=>x.account)).size)),
                h('div',{className:'batch-meta'},summaries(p))),
              btn('reviewPlan',async()=>{view(p.id);setTab('compose')}))
          }),!visible.length && h('div',{className:'empty'},h('p',null,t(plans.length?'noRecords':'emptyHistoryNew')),!!plans.length && btn('resetFilter',async()=>{setRecordFilter('allRecords');setRecordQuery('')}))))
      }
      function mediaCard(m) {
        const active=edit ? edit.material===m.id : selection.includes(m.id)
        return h('div',{className:'library-card',key:m.id},h('button',{className:'media-card',type:'button',disabled:busy,'aria-pressed':active,onClick:() => edit ? (edit.material!==m.id && beginEdit(m)) : pick(m.id)},
          cover(m,true),
          h('span',{className:'media-caption'},h('strong',null,m.title),h('small',null,t(m.kind))),
          h('i',{'aria-hidden':true},active && h(IconCheckOutlineRegular,{size:16}))),
          !edit && h('button',{type:'button',className:'edit-media',disabled:busy,onClick:()=>beginEdit(m)},t('editPost')))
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
      const assignment = data &&
        h('aside',{className:'assignment-panel'},h('h2',null,t('toAccounts')),
          h('div',{className:'platform-strip'},platformKeys.map(key =>
            h('button',{type:'button',key,disabled:busy,'aria-label':t(key)+' · '+t(counts(key)?'accounts':'connect'),
              onClick:()=>{setTab('accounts');setFilter(key);choosePlatform(key)}},h('img',{src:icon(key),alt:''}),t(key)))),
          !selected.length && h('p',{className:'secondary'},t('noSelection')),
          !data.accounts.length && btn('connectNew',async () => {setTab('accounts');setChooseSpace('default')}),
          selected.map(targetsFor),
          h('div',{className:'desk-submit'},h('small',{'aria-live':'polite'},pairs.length,' ',t('targetsCount'),pairs.length>100 && ' · '+t('batchLimit')),
            btn('preview',preview,!selected.length || selected.some(m=>!assigned(m).length) || pairs.length>100,true)))
      const tasks = data?.tasks || []
      const drafts = new Set(tasks.filter(job=>job.mode.endsWith('Draft')).map(job=>job.material))
      const matches = (m,key) => key==='allMedia' || (key==='drafts' ? drafts.has(m.id) : m.kind===(key==='pictures'?'image':'video'))
      function distribute(ids) {
        requestId.current=undefined; view(undefined);setBatch(ids.length>1);setSelection(ids);setTab('compose')
      }
      function changeAssignments(p) {
        const ids=[], next={}
        for (const row of p.targets) {
          if (!next[row.material]) { ids.push(row.material); next[row.material]=[] }
          const account=realAccounts.find(a=>a.id===row.account)
          if (account && row.state!=='removed') next[row.material].push(account.id)
        }
        distribute(ids); select(next)
      }
      const details=!edit && tab==='compose' && plan
      const navKey=details?.confirmed ? 'history' : tab
      const title=edit ? 'editPost' : details ? (plan.confirmed?'detailsTitle':'review') : tab==='compose'?'desk':tab
      const description=edit ? null : details ? (plan.confirmed?null:'waitingApproval') : ({compose:batch?'pickBatch':'pickSingle',accounts:'accountIntro',history:'historyIntro'})[tab]
      const icons={studio:IconSparkleRegular,compose:IconSendOutlineRegular,accounts:IconUsersOutlineRegular,history:IconClockOutlineRegular}
      const library = data && h('section',{className:'board studio-library'+(tab==='studio'?' wide':'')},
        h('header',{className:'row board-header'},h('h2',null,t(!edit && tab==='compose'?'library':'studioLibrary'))),
        h('div',{className:'row library-tools'},h('div',{className:'library-filters'},['allMedia','drafts','pictures','videos'].map(key=>
          h('button',{key,type:'button','aria-pressed':libraryFilter===key,onClick:()=>setLibraryFilter(key)},t(key),' ',data.materials.filter(m=>matches(m,key)).length))),
          !edit && tab==='compose' && h('div',{className:'mode-switch'},[false,true].map(multi=>h('button',{key:String(multi),type:'button','aria-pressed':batch===multi,onClick:()=>mode(multi)},t(multi?'batch':'single'))))),
        !data.materials.some(m=>matches(m,libraryFilter)) && h('p',{className:'empty'},t('emptyFilter')),
        h('div',{className:'media-grid'},data.materials.filter(m=>matches(m,libraryFilter)).map(mediaCard),
          h('button',{type:'button',className:'import-tile',onClick:()=>setUploading(true)},h(IconPlusOutlineRegular,{size:23}),t('attachments'))),
        !edit && tab==='studio' && selected.length>0 && h('footer',{className:'row action'},h('small',{'aria-live':'polite'},t('selection'),' · ',selected.length),
          h('button',{type:'button',className:'primary',disabled:busy,onClick:()=>selected.length===1?beginEdit(selected[0]):distribute(selection)},h(IconSendOutlineRegular,{size:16}),t(selected.length>1?'batch':'single'))))
      const recent = h('aside',{className:'board task-board'},h('header',{className:'row'},h('h2',null,t('recent')),h('span',{className:'count'},tasks.length)),
        !tasks.length && h('p',{className:'empty'},t('emptyTasks')),
        (allTasks ? tasks : tasks.slice(0,3)).map(job=>h('article',{className:'task-item',key:job.id},
          h('div',{className:'row'},h('small',null,t(modeLabel(job.mode))),h('span',{className:'task-status','data-state':job.status},t(job.status))),
          h('strong',null,job.prompt),
          h('div',{className:'row'},h('time',{dateTime:new Date(job.created).toISOString()},new Date(job.created).toLocaleString(undefined,{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})),
            job.material && h('button',{className:'text-action',type:'button',onClick:()=>beginEdit(data.materials.find(m=>m.id===job.material))},t('usePost'))),
          job.issue && h('p',null,t(job.issue)),job.issue && job.remote && h('small',null,job.remote),
          job.status==='importFailed' && btn('retryImport',()=>request('content/import',{id:job.id}),job.issue==='AI_RECONNECT'))),
        tasks.length>3 && h('button',{type:'button',onClick:()=>setAllTasks(!allTasks)},t(allTasks?'lessTasks':'moreTasks')))
      return h('main',{className:'ym-matrix'},h('div',{className:'wrap'+(edit?' editing-layout':'')},
        h('header',{className:'desk-head'},h('div',{className:'nav-lockup'},h('span',{className:'nav-mark','aria-hidden':true},h(IconLayersOutlineRegular,{size:21})),h('strong',null,t('title'))),
          h('nav',{className:'tabs','aria-label':t('title')},Object.keys(icons).map(key=>
            h('button',{key,type:'button','aria-current':navKey===key?'page':undefined,disabled:busy || (!!ticket && (ticket.inspection || key!=='accounts')),
              onClick:()=>{setError(undefined);leaveEdit();view(undefined);setTab(key)}},h(icons[key],{size:18}),t(key==='compose'?'desk':key))))),
        h('div',{className:'desk-body'},
          !edit && h('header',{className:'row page-head'},h('div',null,h('h1',null,t(title)),description && h('p',null,t(description))),
            tab==='accounts' && h('div',{className:'choices'},btn('createSpace',async()=>{setChooseSpace(undefined);setCreateSpace(true)},!!ticket || createSpace),h('button',{type:'button',className:'primary',disabled:busy || !!ticket,onClick:()=>setChooseSpace('default')},h(IconPlusOutlineRegular,{size:16}),t('connectNew'))),
            details?.confirmed ? btn('backHistory',async()=>{view(undefined);setTab('history')},!!ticket) : null),
          error && h('div',{role:'alert',className:'notice'},t(error),' ',btn('refresh',()=>Promise.resolve())),
          busy && h('small',{role:'status'},t('busy')),
          !data ? h('p',{role:'status'},t('loading')) : h(React.Fragment,null,
            h('div',{className:edit?'split-studio':'studio-grid',hidden:tab!=='studio' && !edit},
              h('div',{className:'creative-side'},h(DraftEditor,{t,connection:data.content,run,busy,chats:data.chats || []}),!!edit && library),
              editedMaterial ? postEditor() : tab==='studio' && recent,!edit && tab==='studio' && library),
            !edit && tab==='compose' && !plan && h('div',{className:'studio-grid'},library,assignment),
            upload,tab==='accounts' && accountPanel,
            details && h('section',{className:'sheet review-sheet'},
              targets(plan),!plan.confirmed && h('footer',{className:'choices action'},btn('change',async()=>changeAssignments(plan)),
                btn('confirm',async()=>{await request('confirm',{id:plan.id});select({});setSelection([]);requestId.current=undefined},plan.targets.every(x=>x.state!=='waiting'),true))),
            tab==='history' && batchHistory()))))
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
