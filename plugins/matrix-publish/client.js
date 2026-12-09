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
      .ym-matrix .wrap { max-width:1440px; padding:clamp(16px,2.2vw,32px); }
      .ym-matrix .desk-head { align-items:center; }
      .ym-matrix .desk-head h1 { font-size:21px; font-weight:650; letter-spacing:-.025em; }
      .ym-matrix .desk-head .tabs { border:0; background:var(--wash); }
      .ym-matrix .desk-head .tabs button { padding:7px 13px; font-size:13px; }
      .ym-matrix .studio-hero { display:flex; align-items:end; justify-content:space-between; flex-wrap:wrap; gap:14px; box-sizing:border-box; min-height:128px; margin:18px 0; padding:22px clamp(18px,3vw,40px); border-radius:16px; color:#faf9f7; background:radial-gradient(ellipse at 100% 110%,#926d58 0%,transparent 38%),radial-gradient(ellipse at 76% 0%,#645e76 0%,transparent 52%),linear-gradient(110deg,#272a2f,#394650 65%,#48424d); }
      .ym-matrix .studio-hero h2 { font-size:clamp(25px,3vw,36px); font-weight:550; line-height:1.2; letter-spacing:-.04em; }
      .ym-matrix .studio-hero p { margin:8px 0 0; color:#efedf1; }
      .ym-matrix .studio-hero button { border:0; border-radius:18px; padding:8px 14px; background:#faf9f6; color:#272726; }
      .ym-matrix .studio-grid { display:grid; grid-template-columns:minmax(0,2.2fr) minmax(210px,.85fr); align-items:start; gap:16px; }
      .ym-matrix .studio-grid[hidden] { display:none; }
      .ym-matrix .studio-main { min-width:0; display:grid; gap:16px; }
      .ym-matrix .studio-grid .board { padding:clamp(14px,2.2vw,24px); margin:0; }
      .ym-matrix .editor form { gap:12px; }
      .ym-matrix .editor header button,.ym-matrix .editor-tools label,.ym-matrix .task-item button { font-size:12px; }
      .ym-matrix .editor textarea { resize:vertical; background:var(--paper); border-radius:10px; padding:12px; line-height:1.6; }
      .ym-matrix .editor .prompt-label { font-size:13px; color:var(--muted); }
      .ym-matrix .editor .caption-prefs { margin:0; font-size:13px; color:var(--muted); }
      .ym-matrix .caption-prefs textarea { margin-top:6px; }
      .ym-matrix .editor-tools { display:flex; flex-wrap:wrap; align-items:end; gap:8px; padding-top:10px; border-top:1px solid var(--line); }
      .ym-matrix .editor-tools label { min-width:0; max-width:100%; color:var(--muted); }
      .ym-matrix select { font:inherit; background:var(--paper); color:var(--ink); border:1px solid var(--line); border-radius:8px; padding:6px; max-width:100%; }
      .ym-matrix .editor-submit { display:flex; align-items:center; justify-content:flex-end; gap:8px; }
      .ym-matrix .editor-submit small { margin-inline-end:auto; }
      .ym-matrix .editor-submit button { flex:none; }
      .ym-matrix .service-form { border:1px solid var(--line); border-radius:10px; background:var(--paper); padding:12px; }
      .ym-matrix .service-form button { justify-self:start; }
      .ym-matrix .library-filters,.ym-matrix .platform-bar { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin:14px 0 0; }
      .ym-matrix .library-filters button,.ym-matrix .platform-bar button { border-radius:20px; }
      .ym-matrix .library-filters button { padding:4px 11px; font-size:12px; }
      .ym-matrix .library-filters [aria-pressed=true],.ym-matrix .platform-bar [aria-pressed=true] { background:var(--ink); color:var(--paper); border-color:var(--ink); }
      .ym-matrix .platform-bar { margin:0 0 18px; }
      .ym-matrix .platform-bar button { padding:8px 12px; background:var(--card); }
      .ym-matrix .platform-bar img { width:22px; height:22px; border-radius:5px; }
      .ym-matrix .platform-bar strong { font-weight:550; }
      .ym-matrix .platform-bar small { color:inherit; }
      .ym-matrix .account-cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(258px,100%),1fr)); gap:12px; padding:14px; }
      .ym-matrix .account-row { border:1px solid var(--line); border-radius:12px; padding:14px; background:var(--paper); }
      .ym-matrix .account-row>.row { display:grid; gap:13px; }
      .ym-matrix .account-row .choices { gap:5px; }
      .ym-matrix .account-row button { font-size:12px; padding:5px 8px; background:var(--card); }
      .ym-matrix .account-name img { flex:none; }
      .ym-matrix .account-name>div { min-width:0; }
      .ym-matrix .task-item { display:grid; gap:6px; padding:14px 0; border-top:1px solid var(--line); }
      .ym-matrix .task-board header { padding-bottom:12px; }
      .ym-matrix .task-item strong { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
      .ym-matrix .task-item p { font-size:12px; margin:0; }
      .ym-matrix .task-item button { justify-self:start; }
      .ym-matrix .task-status { font-size:11px; background:var(--wash); color:var(--ink); padding:2px 8px; border-radius:16px; }
      .ym-matrix .task-status[data-state=ready] { color:var(--ink); background:color-mix(in srgb,#64b482 25%,var(--card)); }
      .ym-matrix .task-status:is([data-state=failed],[data-state=uncertain],[data-state=importFailed]) { background:color-mix(in srgb,#e99160 28%,var(--card)); }
      .ym-matrix .desk-intro { margin:12px 0; align-items:center; }
      .ym-matrix .desk-intro h2 { font-size:17px; }
      @container(max-width:840px) { .ym-matrix .desk-head { align-items:start; } }
      @container(max-width:690px) { .ym-matrix .studio-grid { grid-template-columns:minmax(0,1fr); } .ym-matrix .studio-hero { min-height:116px; } }
      @container(max-width:520px) { .ym-matrix .desk-head .tabs { max-width:100%; flex-wrap:wrap; } .ym-matrix .desk-head .tabs button { padding:6px 8px; } }
      .ym-matrix { --accent:#805b31; --accent-ink:#fff; }
      [data-ds-dark-theme] .ym-matrix { --accent:#d5ae79; --accent-ink:#251c11; }
      .ym-matrix .wrap { max-width:1520px; }
      .ym-matrix .desk-head { border-bottom:1px solid var(--line); padding-bottom:14px; margin-bottom:18px; }
      .ym-matrix .studio-grid { grid-template-columns:minmax(0,2.4fr) minmax(255px,1fr); }
      .ym-matrix .studio-rail { display:grid; align-content:start; gap:14px; min-width:0; }
      .ym-matrix .studio-rail .assignment-panel { position:static; }
      .ym-matrix .studio-grid .board,.ym-matrix .studio-grid .assignment-panel { border-radius:13px; box-shadow:0 2px 9px #21190e08; }
      .ym-matrix .chat-title { display:flex; align-items:center; gap:9px; }
      .ym-matrix .chat-mark { display:grid; place-items:center; width:32px; height:32px; border-radius:9px; color:#f9dc9c; background:#332519; font-size:18px; }
      .ym-matrix .chat-title small { font-size:12px; }
      .ym-matrix .chat-head button { padding:4px 9px; font-size:12px; }
      .ym-matrix .chat-feed { display:grid; align-content:start; gap:9px; max-height:310px; overflow:auto; margin-top:12px; padding:10px 3px; }
      .ym-matrix .chat-user { justify-self:end; max-width:88%; padding:7px 13px; margin:0; border-radius:12px 12px 3px 12px; background:var(--wash); }
      .ym-matrix .chat-reply { max-width:95%; padding:4px 0; }
      .ym-matrix .chat-reply p { margin:4px 0 8px; line-height:1.65; }
      .ym-matrix .chat-reply button { padding:3px 8px; font-size:12px; color:var(--accent); }
      .ym-matrix .editor .composer { display:grid; gap:8px; padding:12px; border:1px solid var(--line); border-radius:12px; background:var(--card); }
      .ym-matrix .composer:focus-within { border-color:color-mix(in srgb,var(--accent) 52%,var(--line)); }
      .ym-matrix .editor .prompt-label textarea { padding:4px; border:0; background:transparent; min-height:76px; outline:0; font-size:15px; }
      .ym-matrix .editor-tools { border-top:0; padding:0; gap:6px; }
      .ym-matrix .editor-tools label { font-size:0; gap:0; }
      .ym-matrix .editor-tools select { font-size:12px; padding:5px 6px; border-radius:7px; background:var(--paper); }
      .ym-matrix .editor .caption-prefs { font-size:12px; }
      .ym-matrix .editor-submit { border-top:1px solid var(--line); padding-top:8px; }
      .ym-matrix .primary,.ym-matrix .outline { --brand:var(--accent); --onbrand:var(--accent-ink); }
      .ym-matrix .editor-submit .primary { color:var(--paper); background:var(--ink); }
      .ym-matrix .editor-submit button { min-height:32px; font-size:13px; padding:5px 12px; }
      .ym-matrix .studio-library .mode-switch { padding:2px; box-shadow:none; }
      .ym-matrix .studio-library .mode-switch button { min-width:0; padding:5px 8px; font-size:12px; }
      .ym-matrix .studio-library .board-header { padding-bottom:10px; }
      .ym-matrix dialog.upload-sheet { position:fixed; inset:0; max-width:min(560px,92vw); width:100%; max-height:82vh; box-sizing:border-box; margin:auto; padding:22px; color:var(--ink); }
      .ym-matrix dialog.upload-sheet::backdrop { background:rgba(24,20,16,.38); }
      @container(max-width:760px) { .ym-matrix .studio-grid { grid-template-columns:minmax(0,1fr); } }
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
        fans:'粉丝',all:'全部频道',available:'可连接平台',myChannels:'我的频道',defaultSpace:'默认空间',addChannel:'添加频道',connectNew:'连接新频道',createSpace:'创建空间',spaceName:'空间名称',SPACE:'请输入未使用的空间名称（最多 48 个字符）。',noChannels:'暂无频道',back:'返回',spaces:'频道空间',picked:'已选账号',spaceSave:'创建',stop:'取消',choosePlatform:'选择要连接的平台', importHint:'上传已有图文或视频，然后为每条素材选择发布账号。', compose:'批量发布',verify:'校验登录',remove:'解绑',removeConfirm:'确认解绑此账号并取消其待发项？',removed:'已解绑取消',online:'已验证',offline:'需要登录',unknown:'待校验',newAccount:'添加账号',refreshImage:'刷新登录画面', videoOnly:'仅视频', KIND:'该平台暂不支持这种素材。',PLATFORM:'不支持此平台。',CREATOR_SIZE:'该平台的素材总量上限为 45 MiB。',sizeHint:'至多 45 MiB',emptyHistoryNew:'完成分配预览后，可在这里查看批次。',cancelRemove:'保留账号',
        HOST:'执行环境未就绪，请检查连接并刷新。', OWNER:'当前连接没有运营权限。', MEDIA:'请填写标题，选择 1–9 张图片或一个视频，封面仅用于视频。', SIZE:'素材总量超过 48 MiB。',IDENTITY:'登录账号与所选账号不一致。',DUPLICATE:'这个平台账号已经绑定，请在已有账号旁重新登录。',LOGIN:'官网尚未确认登录，请先完成扫码。',SESSION:'登录窗口已过期，请重新连接。',BUSY:'该账号正在使用，请稍后再试。',OFFICIAL:'官方验证页暂不支持在此显示。',PLAN:'未找到批次。',SELECTION:'账号或素材选择已变更，请刷新。',CONFLICT:'批次内容发生冲突，请返回重新预览。',FORMAT:'请求内容无效。', ROUTE:'插件服务不可用，请刷新。'
      },
      en: {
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
        h('header',{className:'row chat-head'},h('div',{className:'chat-title'},h('span',{className:'chat-mark','aria-hidden':true},'✦'),h('h2',null,t('conversation')),connection.chatModel && h('small',null,connection.chatModel)),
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
          mode.endsWith('Draft') && h('details',{className:'caption-prefs'},h('summary',null,t('caption')),h('textarea',{'aria-label':t('caption'),value:caption,maxLength:2000,rows:2,placeholder:t('captionHint'),onChange:e=>setCaption(e.target.value)})),
          h('div',{className:'editor-tools'},h('label',null,t('genMode'),h('select',{'aria-label':t('genMode'),value:mode,onChange:e=>{setMode(e.target.value);setModelId('')}},
            generationModes.map(value=>h('option',{key:value,value},t(modeLabel(value)))))),
            model && h('label',null,t('model'),h('select',{'aria-label':t('model'),value:idOf(model),onChange:e=>setModelId(e.target.value)},available.map(item=>h('option',{key:idOf(item),value:idOf(item)},item.displayName || idOf(item))))),
            model && h(React.Fragment,{key:mode+idOf(model)},selectParam('ratio','ratio',image?model.supportedAspectRatios:model.aspectRatios,model.defaults?.aspectRatio),
              selectParam('resolution','resolution',image?model.pricing?.map(p=>p.resolution):model.resolutions,model.defaults?.resolution),
              image ? selectParam('imageCount','images',[1,2,3,4,5,6,7,8,9],1) : selectParam('duration','duration',model.durations,model.defaults?.duration))),
          h('div',{className:'editor-submit'},h('small',{role:'status'},!connection.configured ? t(connection.native?'nativeKeyRequired':'AI_KEY') : modelError ? t(modelError) : !models ? t('loadingModels') : !model ? t('noModels') : ''),
            modelError && h('button',{type:'button',onClick:()=>setReload(n=>n+1)},t('refresh')),
            connection.native && h('button',{type:'button',disabled:busy || !connection.configured || !prompt.trim(),onClick:sendChat},t('sendMessage')),
            h('button',{className:'primary',type:'button',disabled:busy || !model || !connection.configured || (!prompt.trim() && !turns.length),onClick:e=>submit({preventDefault:()=>{},currentTarget:e.currentTarget.form})},t('generateWork'),' ↑'))))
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
      const platformBar = h('nav',{className:'platform-bar','aria-label':t('platformFilter')},
        h('button',{type:'button','aria-pressed':filter==='all',disabled:!!ticket,onClick:()=>{setFilter('all');setChooseSpace(undefined)}},t('all'),h('span',null,realAccounts.length)),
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
        h('button',{className:'create-space',onClick:() => setCreateSpace(true)},'＋ ',t('createSpace')),
        data.spaces.map(space => {
          const members = realAccounts.filter(a => a.space === space.id && (filter==='all' || a.platform===filter))
          const name = space.id==='default'?t('defaultSpace'):space.name
          return h('section',{key:space.id,className:'space-card'},h('header',{className:'row'},
            h('h2',null,h('span',{className:'box-glyph','aria-hidden':true},'◇'),name),
            h('div',{className:'choices'},h('small',null,t('connected'),' · ',members.length),
              h('button',{className:'outline',onClick:() => setChooseSpace(space.id)},'＋ ',t('addChannel')))),
            members.length?h('div',{className:'account-cards'},members.map(accountRow)):h('p',{className:'empty'},t('noChannels')))
        }))
      const accountPanel = data && h('div',{className:'account-desk'},platformBar,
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
      const inEditor = tab==='studio' || (tab==='compose' && !plan)
      const studio = data && h('div',{className:'studio-grid',hidden:!inEditor},
        h('div',{className:'studio-main'},
          h(DraftEditor,{t,connection:data.content,run,busy,chats:data.chats || []}),
          inEditor && h('section',{className:'board studio-library'},h('header',{className:'row board-header'},h('h2',null,t('studioLibrary')),
            h('div',{className:'choices'},h('button',{type:'button',onClick:()=>setUploading(true)},'＋ ',t('attachments')),
              tab==='studio' ? h('button',{type:'button',className:'primary',disabled:!selected.length || busy,onClick:()=>distribute(selection)},t(selected.length>1?'batch':'single')) :
                h('div',{className:'mode-switch'},[false,true].map(multi=>h('button',{key:String(multi),type:'button','aria-pressed':batch===multi,onClick:()=>mode(multi)},t(multi?'batch':'single')))))),
            h('div',{className:'library-filters'},['allMedia','drafts','pictures','videos'].map(key=>h('button',{key,type:'button','aria-pressed':libraryFilter===key,onClick:()=>setLibraryFilter(key)},t(key),' ',data.materials.filter(m=>matches(m,key)).length))),
            data.materials.some(m=>matches(m,libraryFilter)) ? h('div',{className:'media-grid'},data.materials.filter(m=>matches(m,libraryFilter)).map(mediaCard)) : h('p',{className:'empty'},t('emptyFilter')))),
        h('div',{className:'studio-rail'},tab==='compose' && !plan && assignment,inEditor && h('aside',{className:'board task-board'},h('header',{className:'row'},h('h2',null,t('recent')),h('small',null,tasks.length)),
          !tasks.length && h('p',{className:'empty'},t('emptyTasks')),
          (allTasks ? tasks : tasks.slice(0,5)).map(job=>h('article',{className:'task-item',key:job.id},
            h('div',{className:'row'},h('small',null,t(modeLabel(job.mode))),h('span',{className:'task-status','data-state':job.status},t(job.status))),
            h('strong',null,job.prompt),h('small',null,new Date(job.created).toLocaleString()),
            job.issue && h('p',null,t(job.issue)),job.issue && job.remote && h('small',null,job.remote),
            job.material && h('button',{type:'button',onClick:()=>distribute([job.material])},t('usePost')),
            job.status==='importFailed' && btn('retryImport',()=>request('content/import',{id:job.id}),job.issue==='AI_RECONNECT'))),
          tasks.length>5 && h('button',{type:'button',onClick:()=>setAllTasks(!allTasks)},t(allTasks?'lessTasks':'moreTasks')))))
      const sectionTitle = tab==='studio' ? 'studio' : tab==='accounts' ? 'accounts' : tab==='history' ? 'history' : 'desk'
      return h('main',{className:'ym-matrix'},h('div',{className:'wrap'},
        h('header',{className:'desk-head'},h('h1',null,t('title')),
        h('nav',{className:'tabs','aria-label':t('title')},['studio','compose','accounts','history'].map(key =>
          h('button',{key,type:'button','aria-current':tab===key?'page':undefined,disabled:busy || (!!ticket && key!=='accounts'),
            onClick:() => {setError(undefined);setTab(key);if(key!=='compose') view(undefined)}},t(key==='compose'?'desk':key))))),
        error && h('div',{role:'alert',className:'notice'},t(error),' ',btn('refresh',() => Promise.resolve())),
        busy && h('small',{role:'status'},t('busy')),
        !data ? h('p',{role:'status'},t('loading')) : h(React.Fragment,null,
        !inEditor && h('section',{className:'studio-hero'},h('div',null,h('h2',null,t(sectionTitle)),h('p',null,t(tab==='accounts'?'accountIntro':tab==='history'?'emptyHistoryNew':'pickBatch'))),
          tab==='accounts' && h('button',{type:'button',disabled:busy || !!ticket,onClick:()=>setChooseSpace('default')},'＋ ',t('connectNew')),
          tab==='studio' && h('button',{type:'button',onClick:()=>setTab('compose')},t('accessDesk'),' →')),
        studio,
        upload,
        tab === 'accounts' && accountPanel,
        tab === 'compose' && plan && h('section',{className:'sheet review-sheet'},h('h2',null,t(plan.confirmed?'history':'review')),targets(plan),h('div',{className:'choices action'},
          btn('change',async () => view(undefined)),
          !plan.confirmed && btn('confirm',async () => { await request('confirm',{id:plan.id}); select({});setSelection([]);requestId.current=undefined },false,true))),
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
