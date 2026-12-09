/** Browser entry for the matrix publishing panel. */
window.__ModuleLoader__.load({
  id: '@yingmeng/matrix-publish',
  meta() { return {stylesheets:{'studio.css':{text:()=>"@import url('api/yingmeng-matrix/style.css');"}}} },
  factory(require) {
    const React = require('react')
    const { IconSendOutlineRegular, IconLayersOutlineRegular, IconUsersOutlineRegular, IconClockOutlineRegular,
      IconSparkleRegular, IconPlayOutlineRegular, IconCheckOutlineRegular, IconPlusOutlineRegular,
      IconSlidersTwoOutlineRegular, IconFolderOpenOutlineRegular, IconSettingsOutlineRegular,
      IconUploadOutlineRegular, IconCloseOutlineRegular, IconEditOutlineRegular, IconChevronLeftOutlineRegular, IconChevronRightOutlineRegular, IconEyeOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
    const h = React.createElement
    const scope = 'yingmengMatrix'
    const panel = 'yingmeng-matrix'
    const labels = {
      zh: {
        inspiration:'灵感',content:'内容',canvas:'画布',boardView:'分栏',tableView:'表格',workflowDraft:'草稿',workflowQueue:'待发布',workflowIssue:'需处理',workflowPosted:'已发布',studioSearch:'搜索作品或话题',zoomIn:'放大',zoomOut:'缩小',recenter:'画布归位',mediaCount:'份作品',canvasStart:'打开创作助手',canvasHelp:'拖动画布平移，拖动卡片调整位置。方向键平移，Home 键归位。',assistant:'助手',closeAssistant:'收起助手',suggestPost:'构思一篇图文草稿',suggestVideo:'写一段短视频分镜',viewImage:'查看图片',workDetail:'作品详情',previousImage:'上一张',nextImage:'下一张',imageError:'图片加载失败，请检查原文件。',publishedTo:'成功发布',timesUnit:'次',createdTime:'创建时间',bailian:'阿里云百炼',accessKey:'访问密钥',chatModelLabel:'对话模型',settings:'插件设置',serviceAddress:'服务地址',configured:'已配置',unconfigured:'待配置',openSettings:'前往插件设置',backToWork:'返回工作区',connectionSaved:'连接已更新',keyLifetime:'手动输入的 Key 仅在本次桌面服务运行期间有效。',playVideo:'播放预览',closePlayer:'关闭预览',playError:'无法播放此视频。请检查素材文件或尝试重新导入。',
        selectTargetsShort:'目标账号',allRecords:'全部批次',attention:'待处理',completed:'全部已收回执',historySearch:'搜索作品、账号或批次号',noRecords:'没有符合条件的批次',resetFilter:'清除筛选',historyIntro:'按作品查看各账号的发布进度和平台回执。',cropCover:'裁剪封面',useCover:'使用此封面',cropRatio:'封面比例',cropOffset:'取景位置',cropHint:'暂停在想用作封面的画面，再调整取景。',cropError:'无法读取视频画面，请重新选择可播放的视频。',
        publishPost:'发布作品',allPlatforms:'全部频道',accountIssues:'个账号需要处理',selectedChannels:'已选账号',noFiltered:'该频道没有可选账号',mediaFiles:'作品素材',exitEditor:'关闭编辑',reviewLogin:'发布时请在官网窗口完成登录',editing:'编辑中',
        noEditTargets:'当前没有可提交的目标账号。',
        editPost:'编辑作品',postTitle:'作品标题',saveDraft:'保存修改',publishEdited:'发布到所选账号',replaced:'已转入新批次',EDIT_CONFLICT:'这篇素材已在别处修改。请重新打开编辑页后再保存。',draftSaved:'已保存到素材库',selectTargets:'选择发布账号',previewPost:'作品预览',requiredTitle:'请输入作品标题',
        unsent:'尚未提交',verifyTarget:'正在官网核验账号',uploadTarget:'正在上传素材',fillTarget:'正在填写标题和正文',waitReceipt:'正在等待官网回执',
        postBody:'发布正文',noBody:'此作品未填写正文',channelsResult:'发布账号',receipts:'已收回执',openCreator:'打开账号后台',closeCreator:'关闭账号后台',retryPost:'发布到此账号',continuePost:'登录并继续发布',verifyRetry:'核对后补发',missingPost:'已核对该账号的作品和审核列表，确认没有这篇作品',creatorOpened:'请在打开的账号后台核对作品，完成后关闭窗口。',noReceipt:'未收到平台回执，请先核对作品与审核列表。',loginStep:'在官网完成账号验证后，本条作品将继续发布。',
        generationOptions:'生成设置',selection:'已选素材',accountId:'账号 ID',detailsTitle:'发布详情',backHistory:'返回批次记录',workId:'作品编号',
        manualCheck:'打开这个账号的创作者中心，在作品列表中核对标题。当前记录没有发布回执。',loginHelp:'此账号需要重新登录。确认账号后，会继续该账号所有等待登录的发布项。',
        waitingApproval:'核对素材与目标账号后，确认提交本批次。',checkAccount:'登录状态未能核实，本次尚未提交作品。请在账号管理中校验登录。',
        flowTitle:'创作流程',flowRequest:'创作要求',flowCopy:'生成的文案',flowOutput:'作品',viewFlow:'在画布查看',flowBack:'返回素材画布',recentFlow:'最近创作流程',flowWriting:'正在生成文案',flowImporting:'正在保存作品',makingVideo:'正在生成视频',makingImage:'正在生成图片',flowNoCopy:'尚无文案',flowPending:'等待文案',
        replying:'正在回复…',workReady:'生成完成',viewWork:'查看作品',syncPaused:'等待同步',lastGeneration:'最近一次生成',latestWork:'最近生成',
        conversation:'创作对话',newThread:'新对话',sendMessage:'发送消息',generateWork:'生成作品',useReply:'用这段回复生成',chatHint:'描述你想做的内容，或继续告诉我怎么改…',chatEmpty:'今天想创作什么？',chatIntro:'聊聊选题、改一版文案，或直接生成图文和视频。',brief:'创作方案',modelKey:'百炼 API Key',nativeKeyHint:'连接影萌项目使用的百炼账号。',nativeKeyRequired:'请连接影萌的百炼账号。',AI_CHAT_CONFIG:'此服务未配置对话模型。',myMessage:'我',assistantName:'影萌',attachments:'导入本地素材',fileSelect:'选择媒体文件',recentActivity:'任务动态',
        AI_RECONNECT:'请使用创建此任务时的生成服务 Key 重新连接，以继续同步。',
        studio:'内容中心',studioIntro:'从一个想法开始，生成图文、图片或视频。',editor:'创建草稿',prompt:'创作提示词',promptHint:'描述想呈现的主体、场景和画面风格…',caption:'文案要求',captionHint:'标题、语气、话题或字数（选填）',stageLabel:'发布进度',mediaType:'类型',genMode:'生成类型',imageDraft:'生成草稿（图文）',videoDraft:'生成草稿（视频）',imageOnly:'生成图片',videoOnlyMode:'生成视频',model:'生成模型',ratio:'画幅',resolution:'分辨率',duration:'时长（秒）',images:'图片张数',generate:'开始生成',recent:'最近任务',moreTasks:'查看全部任务',lessTasks:'收起',emptyTasks:'提交生成后，可在这里查看进度。',studioLibrary:'素材库',allMedia:'全部',drafts:'AI 草稿',pictures:'图片',videos:'视频',emptyFilter:'此分类还没有素材。',goPublish:'去发布',usePost:'分发这份素材',connectService:'连接生成服务',keyLabel:'AiToEarn API Key',keyHint:'使用此服务签发的 Key。本次连接在桌面服务退出时结束。',connectKey:'验证并连接',noModels:'当前服务没有可用模型。',loadingModels:'正在读取模型…',service:'生成服务',switchKey:'更换密钥',submitting:'正在提交',generating:'生成中',ready:'已入库',failed:'生成失败',uncertain:'需要核对',importFailed:'待重新入库',retryImport:'重新入库',accountIntro:'连接各平台的创作者账号，按运营空间管理登录状态。',platformFilter:'平台筛选',accessDesk:'打开发布工作台',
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
        inspiration:'Inspiration',content:'Content',canvas:'Canvas',boardView:'Columns',tableView:'Table',workflowDraft:'Drafts',workflowQueue:'Queued',workflowIssue:'Needs attention',workflowPosted:'Published',studioSearch:'Search works or topics',zoomIn:'Zoom in',zoomOut:'Zoom out',recenter:'Recenter canvas',mediaCount:'works',canvasStart:'Open creative assistant',canvasHelp:'Drag to pan or reposition cards. Use the arrow keys to pan and Home to recenter.',assistant:'Assistant',closeAssistant:'Close assistant',suggestPost:'Outline an image post',suggestVideo:'Write a short video storyboard',viewImage:'View image',workDetail:'Work details',previousImage:'Previous image',nextImage:'Next image',imageError:'The image could not be loaded. Check the source file.',publishedTo:'Successful posts',timesUnit:'',createdTime:'Created',bailian:'Alibaba Cloud Model Studio',accessKey:'Access key',chatModelLabel:'Chat model',settings:'Plugin settings',serviceAddress:'Service address',configured:'Configured',unconfigured:'Setup required',openSettings:'Open plugin settings',backToWork:'Back to workspace',connectionSaved:'Connection updated',keyLifetime:'A manually entered key lasts until the desktop service exits.',playVideo:'Play preview',closePlayer:'Close preview',playError:'This video could not be played. Check the media file or import it again.',
        selectTargetsShort:'Accounts',allRecords:'All batches',attention:'Needs attention',completed:'All receipts received',historySearch:'Search by post, account or batch ID',noRecords:'No matching batches',resetFilter:'Clear filters',historyIntro:'Track each post across accounts and check platform receipts.',cropCover:'Crop cover',useCover:'Use cover',cropRatio:'Cover ratio',cropOffset:'Crop position',cropHint:'Pause on the frame you want, then adjust the crop.',cropError:'Cannot read this frame. Choose a playable video.',
        publishPost:'Publish post',allPlatforms:'All channels',accountIssues:'accounts need attention',selectedChannels:'Selected accounts',noFiltered:'No accounts for this channel',mediaFiles:'Post media',exitEditor:'Close editor',reviewLogin:'Complete sign-in in the official window when publishing',editing:'Editing',
        noEditTargets:'No accounts available for this submission.',
        editPost:'Edit post',postTitle:'Post title',saveDraft:'Save changes',publishEdited:'Publish to selected accounts',replaced:'Moved to a new batch',EDIT_CONFLICT:'This post changed elsewhere. Reopen the editor before saving.',draftSaved:'Saved to media library',selectTargets:'Select publishing accounts',previewPost:'Post preview',requiredTitle:'Enter a post title',
        unsent:'Not submitted',verifyTarget:'Verifying account',uploadTarget:'Uploading media',fillTarget:'Filling title and caption',waitReceipt:'Waiting for the platform receipt',
        postBody:'Caption',noBody:'No caption provided',channelsResult:'Publishing accounts',receipts:'Receipts',openCreator:'Open creator center',closeCreator:'Close creator center',retryPost:'Publish to this account',continuePost:'Sign in and publish',verifyRetry:'Republish after checking',missingPost:'I checked this account’s posts and review queue and confirmed this post is missing',creatorOpened:'Check the post in the account window, then close it here.',noReceipt:'No receipt received. Check the posts and review queue first.',loginStep:'Verify the account in the official window to continue this post.',
        generationOptions:'Generation settings',selection:'Selected media',accountId:'Account ID',detailsTitle:'Publishing details',backHistory:'Back to batch history',workId:'Post ID',
        manualCheck:'Check the title in this account’s creator center. This entry has no publishing receipt.',loginHelp:'Sign in again. Verifying this account resumes all its posts waiting for sign-in.',
        waitingApproval:'Review the media and accounts before confirming this batch.',checkAccount:'Sign-in could not be verified. This post was not submitted. Check sign-in under Accounts.',
        flowTitle:'Creation flow',flowRequest:'Creative brief',flowCopy:'Generated copy',flowOutput:'Work',viewFlow:'View on canvas',flowBack:'Back to library canvas',recentFlow:'Latest creation flow',flowWriting:'Writing copy',flowImporting:'Saving work',makingVideo:'Generating video',makingImage:'Generating images',flowNoCopy:'No copy yet',flowPending:'Waiting for copy',
        replying:'Writing a reply…',workReady:'Ready',viewWork:'View work',syncPaused:'Awaiting sync',lastGeneration:'Last generation',latestWork:'Latest work',
        conversation:'Creative chat',newThread:'New chat',sendMessage:'Send message',generateWork:'Generate work',useReply:'Generate from this reply',chatHint:'Describe your idea or tell me what to change…',chatEmpty:'What would you like to create?',chatIntro:'Explore an idea, refine a caption or generate images and video.',brief:'Creative brief',modelKey:'Bailian API key',nativeKeyHint:'Connect the Bailian account used by your Yingmeng project.',nativeKeyRequired:'Connect your Yingmeng Bailian account.',AI_CHAT_CONFIG:'Chat is unavailable for this content service.',myMessage:'You',assistantName:'Yingmeng',attachments:'Import local media',fileSelect:'Select media files',recentActivity:'Task activity',
        AI_RECONNECT:'Reconnect with the original content service key to resume this task.',
        studio:'Content studio',studioIntro:'Create image posts, pictures and videos from a prompt.',editor:'Create a draft',prompt:'Creative prompt',promptHint:'Describe the subject, setting and visual style…',caption:'Caption instructions',captionHint:'Title, tone, topics or length (optional)',stageLabel:'Publishing status',mediaType:'Type',genMode:'Output type',imageDraft:'Image post draft',videoDraft:'Video post draft',imageOnly:'Generate images',videoOnlyMode:'Generate video',model:'Model',ratio:'Aspect ratio',resolution:'Resolution',duration:'Duration (s)',images:'Image count',generate:'Generate',recent:'Recent tasks',moreTasks:'View all tasks',lessTasks:'Show less',emptyTasks:'Submitted tasks and their progress appear here.',studioLibrary:'Media library',allMedia:'All',drafts:'AI drafts',pictures:'Images',videos:'Videos',emptyFilter:'No media in this category yet.',goPublish:'Publish selection',usePost:'Distribute this post',connectService:'Connect content service',keyLabel:'AiToEarn API key',keyHint:'Use a key issued by this service. The connection lasts until the desktop host exits.',connectKey:'Verify and connect',noModels:'No models available from this service.',loadingModels:'Loading models…',service:'Content service',switchKey:'Change key',submitting:'Submitting',generating:'Generating',ready:'In library',failed:'Failed',uncertain:'Check receipt',importFailed:'Import pending',retryImport:'Retry import',accountIntro:'Connect creator accounts and manage sign-in by workspace.',platformFilter:'Filter platforms',accessDesk:'Open publishing desk',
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
    const assetUrl=(id,pos)=>new URL('api/yingmeng-matrix/assets/'+id+'/'+pos,document.baseURI).href
    const stages=['workflowDraft','workflowQueue','workflowIssue','workflowPosted']
    function publicationStages(plans) {
      const latest=new Map()
      for (const plan of plans) for (const target of plan.targets) {
        if (['removed','replaced'].includes(target.state)) continue
        if (!latest.has(target.material)) latest.set(target.material,new Map())
        const accounts=latest.get(target.material)
        if (!accounts.has(target.account)) accounts.set(target.account,target.state)
      }
      const result=new Map()
      for (const [material,accounts] of latest) {
        const states=[...accounts.values()]
        result.set(material,states.some(s=>!['waiting','sending','sent'].includes(s)) ? 'workflowIssue' :
          states.every(s=>s==='sent') ? 'workflowPosted':'workflowQueue')
      }
      return result
    }
    function AccountAvatar({src,emblem,name}) {
      const [failed,setFailed]=React.useState()
      return h('span',{className:'avatar','aria-hidden':true},
        src && failed!==src ? h('img',{className:'profile-photo',src,alt:'',referrerPolicy:'no-referrer',onError:()=>setFailed(src)}) : Array.from(name || '')[0],
        h('img',{className:'platform-emblem',src:emblem,alt:''}))
    }
    function MaterialPreview({t,material,created,posted,onClose,onEdit,onPublish}) {
      const dialog=React.useRef()
      const player=React.useRef()
      const [index,setIndex]=React.useState(0)
      const [failedSrc,setFailedSrc]=React.useState()
      const video=material.kind==='video'
      const files=material.media.filter(f=>f.mime.startsWith(video?'video/':'image/'))
      const file=files[index]
      const src=file && assetUrl(material.id,file.position)
      const imageNumber=(index+1)+' / '+files.length
      const date=created && new Date(created)
      const copy=(material.body || '').split(/(#[^\s#]+)/gu)
      React.useLayoutEffect(()=>{
        const modal=dialog.current, video=player.current
        modal.showModal()
        return ()=>{video?.pause();modal.close()}
      },[])
      const change=step=>setIndex(i=>Math.max(0,Math.min(files.length-1,i+step)))
      return h('dialog',{className:'work-detail',ref:dialog,'aria-label':t('workDetail')+' · '+material.title,
        onClose:e=>{if(!e.currentTarget.open) onClose()},onKeyDown:e=>{
          if(files.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
        }},
        h('div',{className:'work-detail-grid'},
          h('div',{className:'detail-stage'},
            src && src!==failedSrc ? (video
              ? h('video',{ref:player,src,controls:true,autoPlay:true,playsInline:true,'aria-label':material.title,onError:()=>setFailedSrc(src)})
              : h('img',{src,alt:material.title+' · '+imageNumber,onError:()=>setFailedSrc(src)}))
              : h('p',{role:'alert'},t(video?'playError':'imageError')),
            files.length>1 && h(React.Fragment,null,
              h('span',{className:'slide-count','aria-live':'polite'},imageNumber),
              h('button',{type:'button',className:'slide-prev','aria-label':t('previousImage'),'aria-disabled':index===0,onClick:()=>change(-1)},h(IconChevronLeftOutlineRegular,{size:19})),
              h('button',{type:'button',className:'slide-next','aria-label':t('nextImage'),'aria-disabled':index===files.length-1,onClick:()=>change(1)},h(IconChevronRightOutlineRegular,{size:19})))),
          h('section',{className:'detail-copy'},
            h('header',null,h('h2',null,material.title),h('button',{type:'button',className:'close-detail','aria-label':t('closePlayer'),title:t('closePlayer'),onClick:()=>dialog.current.close()},h(IconCloseOutlineRegular,{size:20}))),
            h('div',{className:'detail-notes'},material.body && h('p',{className:'detail-body'},copy.map((part,i)=>part.startsWith('#')?h('span',{key:i},part):part)),
              h('div',{className:'detail-facts'},h('span',null,t('publishedTo'),' ',posted,' ',t('timesUnit')),h('span',null,video?h(IconPlayOutlineRegular,{size:15}):h(IconLayersOutlineRegular,{size:15}),t(material.kind))),
              date && h('small',{className:'created-time'},h(IconClockOutlineRegular,{size:15}),t('createdTime'),' ',h('time',{dateTime:date.toISOString()},date.toLocaleString(undefined,{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})))),
            h('footer',null,h('button',{type:'button',onClick:onEdit},h(IconEditOutlineRegular,{size:17}),t('editPost')),
              h('button',{type:'button',className:'primary',onClick:onPublish},h(IconSendOutlineRegular,{size:17}),t('goPublish'))))))
    }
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
      const [tab,setTab] = React.useState('content')
      const [previewId,setPreviewId]=React.useState()
      const previewMaterial=data?.materials.find(m=>m.id===previewId)
      const [studioView,setStudioView]=React.useState('boardView')
      const [studioQuery,setStudioQuery]=React.useState('')
      const [libraryFilter,setLibraryFilter] = React.useState('allMedia')
      const [assignmentId,setAssignmentId]=React.useState()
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
      const hasWork=data?.plans.some(p=>p.confirmed && p.targets.some(x=>['sending','waiting'].includes(x.state)))
      React.useEffect(() => {
        const abort = new AbortController()
        const load = () => refresh(abort.signal).catch(e => { if (!abort.signal.aborted) report(e) })
        load()
        const timer=setInterval(()=>{if(!document.hidden)load()},hasWork?1800:5000)
        window.addEventListener('focus',load)
        return () => { abort.abort(); clearInterval(timer);window.removeEventListener('focus',load) }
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
        setSelection(ids => batch || tab === 'studio' || tab === 'content' ? (ids.includes(id)?ids.filter(i => i!==id):[...ids,id]) : [id])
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
            h('div',{className:'attached-media'},cover(editedMaterial,edit.coverPosition,edit.cover),h('div',null,h('strong',null,t('mediaFiles')),mediaPreview(edit.material,edit.coverPosition,edit.cover))),
            editedMaterial.kind==='video' && h(CoverCrop,{key:edit.material,t,material:editedMaterial,disabled:busy,apply:cover=>updateEdit({cover})})),
          edit.accounts.filter(a=>sourceRow(a)?.state==='check').map(id=>h('label',{key:id,className:'verify-missing'},
            h('input',{type:'checkbox',disabled:busy,checked:!!edit.verified[id],onChange:e=>updateEdit({verified:{...edit.verified,[id]:e.target.checked}})}),
            selectable.find(a=>a.id===id)?.name,' · ',t('missingPost'))),
          h('footer',{className:'pane-footer'},h('small',{'aria-live':'polite'},edit.saved?t('draftSaved'):t('selectedChannels')+' · '+edit.accounts.length),
            btn('saveDraft',()=>saveEdit(false),!valid || !!edit.saved),btn('publishEdited',()=>saveEdit(true),!valid || !ready,true)))

      }
      function avatar(account, platform, name) {
        return h(AccountAvatar,{src:account?.avatar,emblem:icon(platform),name})
      }
      function identity(uid) {
        return h('details',{className:'identity'},h('summary',null,t('accountId')),h('small',null,uid))
      }
      function cover(material,position,coverData) {
        const files=mediaAt(material,position)
        const thumb = coverData ? {mime:'image/jpeg'} : files.find(f=>f.mime.startsWith('image/')) || files[0]
        if (!thumb) return h('span',{className:'cover','aria-hidden':true},h(IconFolderOpenOutlineRegular,{size:20}))
        const src = coverData || assetUrl(material.id,thumb.position)
        return h('span',{className:'cover','aria-hidden':true},
          thumb.mime.startsWith('video/') ? h('video',{src,preload:'metadata',muted:true}) : h('img',{src,alt:'',loading:'lazy'}))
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
              h('div',{className:'post-art'},cover(material,first.coverPosition),h('span',{className:'kind-chip'},t(first.kind))),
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
              h('div',{className:'record-work'},cover(material,first?.coverPosition),h('div',null,
                h('h3',null,[...new Set(p.targets.map(x=>x.title))].join(' · ')),
                h('div',{className:'record-id'},p.created && h('time',{dateTime:new Date(p.created).toISOString()},new Date(p.created).toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})),h('small',null,t('historyPlan'),' · ',p.id.slice(0,8))))),
              h('div',{className:'record-delivery'},h('div',{className:'record-platforms'},platforms.map(key=>h('img',{key,src:icon(key),alt:t(key),title:t(key)})),h('small',null,t('selectTargetsShort'),' · ',new Set(p.targets.map(x=>x.account)).size)),
                h('div',{className:'batch-meta'},summaries(p))),
              btn('reviewPlan',async()=>{view(p.id);setTab('compose')}))
          }),!visible.length && h('div',{className:'empty'},h('p',null,t(plans.length?'noRecords':'emptyHistoryNew')),!!plans.length && btn('resetFilter',async()=>{setRecordFilter('allRecords');setRecordQuery('')}))))
      }
      function mediaCard(m) {
        const active=edit ? edit.material===m.id : selection.includes(m.id)
        const video=m.kind==='video', label=t(video?'playVideo':'viewImage')
        return h('article',{className:'library-card',key:m.id,'data-selected':active},
          h('div',{className:'library-art'},cover(m),
            h('button',{className:'preview-media '+(video?'play':'inspect'),type:'button',title:label,'aria-label':label+' · '+m.title,
              onClick:()=>setPreviewId(m.id)},h('span',null,h(video?IconPlayOutlineRegular:IconEyeOutlineRegular,{size:20})))),
          h('div',{className:'library-caption'},h('button',{className:'media-card',type:'button',disabled:busy,'aria-pressed':active,
            onClick:()=>edit ? (edit.material!==m.id && beginEdit(m)) : pick(m.id)},
            h('strong',null,m.title),h('small',null,t(m.kind),tab==='content' && m.id===newestWork && h('span',{className:'generation-marker'},' · ',t('latestWork'))),
            h('i',{'aria-hidden':true},active && h(IconCheckOutlineRegular,{size:15}))),
            !edit && h('button',{type:'button',className:'edit-media',disabled:busy,title:t('editPost'),'aria-label':t('editPost'),onClick:()=>beginEdit(m)},h(IconEditOutlineRegular,{size:17}))))
      }
      const activeMaterial=selected.find(m=>m.id===assignmentId) || selected[0]
      function targetsFor(m) {
        const ids=assigned(m)
        const allowed=data.accounts.filter(a=>eligible(m,a))
        const all=allowed.length>0 && ids.length===allowed.length
        return h('fieldset',{className:'target-group','aria-label':m.title},
          h('div',{className:'row target-heading'},h('h3',null,m.title),allowed.length>0 &&
            h('button',{type:'button',className:'text-action',disabled:busy,onClick:()=>assign(m.id,all?[]:allowed.map(a=>a.id))},t(all?'clearAccounts':'chooseAll'))),
          h('div',{className:'target-options'},data.accounts.map(a=>{
            const name=a.name===a.uid?t(a.platform):a.name
            const duplicate=data.accounts.some(other=>other.id!==a.id && other.platform===a.platform && other.name===a.name)
            const label=name+(duplicate?' · '+a.uid.slice(-4):'')
            return h('label',{className:'account-option',key:a.id},
              avatar(a,a.platform,name),h('span',{className:'target-person'},h('strong',null,label),h('small',null,t(a.platform),' · ',t(a.status),
                !eligible(m,a) && ' · '+t(data.platforms[a.platform].kinds.includes(m.kind)?'sizeHint':'KIND'))),
              h('input',{type:'checkbox',disabled:busy || !eligible(m,a),checked:ids.includes(a.id),onChange:e=>assign(m.id,e.target.checked?[...ids,a.id]:ids.filter(i=>i!==a.id))}))
          })))
      }
      const assignment = data &&
        h('section',{className:'assignment-panel'},
          h('header',{className:'row'},h('h2',null,t('toAccounts')),h('details',{className:'manage-channels'},h('summary',null,t('channels')),
            h('div',{className:'platform-strip'},platformKeys.map(key=>
              h('button',{type:'button',key,disabled:busy,'aria-label':t(key)+' · '+t(counts(key)?'accounts':'connect'),
                onClick:()=>{setTab('accounts');setFilter(key);choosePlatform(key)}},h('img',{src:icon(key),alt:''}),t(key)))))),
          selected.length>1 && h('div',{className:'work-switch',role:'group','aria-label':t('selection')},selected.map(m=>h('button',{
            type:'button',key:m.id,'aria-pressed':m.id===activeMaterial.id,onClick:()=>setAssignmentId(m.id)},m.title,h('span',{className:'count','aria-label':t('selectedChannels')},assigned(m).length)))),
          !selected.length && h('p',{className:'empty'},t('noSelection')),
          !data.accounts.length && btn('connectNew',async () => {setTab('accounts');setChooseSpace('default')}),
          activeMaterial && targetsFor(activeMaterial),
          h('div',{className:'desk-submit'},h('small',{'aria-live':'polite'},pairs.length,' ',t('targetsCount'),pairs.length>100 && ' · '+t('batchLimit')),
            btn('preview',preview,!selected.length || selected.some(m=>!assigned(m).length) || pairs.length>100,true)))
      const newestWork=data?.materials.find(m=>m.sourceMode)?.id
      const matches=(m,key)=>key==='allMedia' || (key==='drafts'?m.sourceMode?.endsWith('Draft'):m.kind===(key==='pictures'?'image':'video'))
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
      function navigate(key) {setError(undefined);leaveEdit();view(undefined);setTab(key)}
      const editing=!!edit
      const details=!edit && tab==='compose' && plan
      const navKey=details?.confirmed ? 'history' : tab
      const title=editing ? 'editPost' : details ? (plan.confirmed?'detailsTitle':'review') : tab==='compose'?'desk':tab
      const description=edit ? null : details ? (plan.confirmed?null:'waitingApproval') : ({studio:'studioIntro',compose:batch?'pickBatch':'pickSingle',accounts:'accountIntro',history:'historyIntro'})[tab]
      const icons={content:IconLayersOutlineRegular,compose:IconSendOutlineRegular,accounts:IconUsersOutlineRegular,history:IconClockOutlineRegular}
      const inLibrary=tab==='content' && !edit
      const stageMap=React.useMemo(()=>publicationStages(data?.plans || []),[data?.plans])
      const stageOf=m=>stageMap.get(m.id) || stages[0]
      const materials=(data?.materials || []).filter(m=>matches(m,libraryFilter) && (!inLibrary ||
        (m.title+' '+(m.body || '')).toLowerCase().includes(studioQuery.trim().toLowerCase())))
      function studioCollection() {
        if(studioView==='boardView') return h('div',{className:'work-board'},stages.map(stage=>{
          const lane=materials.filter(m=>stageOf(m)===stage)
          if(!lane.length)return null
          return h('section',{className:'work-lane',key:stage,'data-stage':stage},h('header',null,h('h3',null,t(stage)),h('span',null,lane.length)),
            h('div',{className:'lane-works'},lane.map(mediaCard)))
        }))
        return h('table',{className:'work-table'},h('thead',null,h('tr',null,[t('postTitle'),t('mediaType'),t('stageLabel')].map(label=>h('th',{scope:'col',key:label},label)))),
          h('tbody',null,materials.map(m=>h('tr',{key:m.id},h('td',null,h('input',{type:'checkbox',checked:selection.includes(m.id),'aria-label':t('selection')+' · '+m.title,onChange:()=>pick(m.id)}),
            h('button',{type:'button',className:'text-action',onClick:()=>setPreviewId(m.id)},m.title),m.id===newestWork && h('small',{className:'generation-marker'},t('latestWork'))),h('td',null,t(m.kind)),h('td',null,t(stageOf(m)))))))
      }
      const library = data && h('section',{className:'board studio-library'+(inLibrary?' content-library':'')},
        h('header',{className:'row board-header'},h('div',{className:'section-title'},h('h2',null,t(!edit && tab==='compose'?'library':'studioLibrary')),h('span',{className:'count'},data.materials.length)),
          h('button',{type:'button',className:'import-media',onClick:()=>setUploading(true)},h(IconUploadOutlineRegular,{size:16}),t('attachments'))),
        h('div',{className:'row library-tools'},h('div',{className:'library-filters'},['allMedia','drafts','pictures','videos'].map(key=>
          h('button',{key,type:'button','aria-pressed':libraryFilter===key,onClick:()=>setLibraryFilter(key)},t(key),' ',data.materials.filter(m=>matches(m,key)).length))),
          !edit && tab==='compose' && h('div',{className:'mode-switch'},[false,true].map(multi=>h('button',{key:String(multi),type:'button','aria-pressed':batch===multi,onClick:()=>mode(multi)},t(multi?'batch':'single'))))),
        inLibrary && h('div',{className:'collection-tools'},h('div',{className:'view-switch'},['boardView','tableView'].map(key=>
          h('button',{type:'button',key,'aria-pressed':studioView===key,onClick:()=>setStudioView(key)},t(key)))),
          h('input',{type:'search','aria-label':t('studioSearch'),placeholder:t('studioSearch'),value:studioQuery,onChange:e=>setStudioQuery(e.target.value)})),
        !materials.length && h('p',{className:'empty'},t('emptyFilter')),
        inLibrary ? studioCollection() : h('div',{className:'media-grid'},materials.map(mediaCard)),
        inLibrary && selected.length>0 && h('footer',{className:'row action'},h('small',{'aria-live':'polite'},t('selection'),' · ',selected.length),
          h('button',{type:'button',className:'primary',disabled:busy,onClick:()=>selected.length===1?beginEdit(selected[0]):distribute(selection)},h(IconSendOutlineRegular,{size:16}),t(selected.length>1?'batch':'single'))))
      return h('main',{className:'ym-matrix'},h('div',{className:'wrap'+(editing?' editing-layout':'')},
        h('header',{className:'desk-head'},h('div',{className:'nav-lockup'},h('span',{className:'nav-mark','aria-hidden':true},h(IconLayersOutlineRegular,{size:21})),h('strong',null,t('title'))),
          h('nav',{className:'tabs','aria-label':t('title')},Object.keys(icons).map(key=>
            h('button',{key,type:'button','aria-current':navKey===key?'page':undefined,disabled:busy || (!!ticket && (ticket.inspection || key!=='accounts')),
              className:key==='settings'?'settings-link':undefined,onClick:()=>navigate(key)},h(icons[key],{size:18}),t(key==='studio'?'inspiration':key==='compose'?'desk':key))))),
        h('div',{className:'desk-body'},
          !editing && h('header',{className:'row page-head'},h('div',null,h('h1',null,t(title)),description && h('p',null,t(description))),
            h('div',{className:'choices page-actions'},
            tab==='accounts' && h('div',{className:'choices'},btn('createSpace',async()=>{setChooseSpace(undefined);setCreateSpace(true)},!!ticket || createSpace),h('button',{type:'button',className:'primary',disabled:busy || !!ticket,onClick:()=>setChooseSpace('default')},h(IconPlusOutlineRegular,{size:16}),t('connectNew'))),
            details?.confirmed ? btn('backHistory',async()=>{view(undefined);setTab('history')},!!ticket) : null)),
          error && h('div',{role:'alert',className:'notice'},t(error),' ',btn('refresh',()=>Promise.resolve())),
          busy && h('small',{role:'status'},t('busy')),
          !data ? h('p',{role:'status'},t('loading')) : h(React.Fragment,null,
            h('div',{className:edit?'split-studio':'studio-home',hidden:!editing && !inLibrary},
              edit ? h('div',{className:'creative-side'},library) : inLibrary && library,
              editedMaterial && postEditor()),
            !edit && tab==='compose' && !plan && h('div',{className:'publish-desk'},library,assignment),
            previewMaterial && h(MaterialPreview,{key:previewMaterial.id,t,material:previewMaterial,
              created:previewMaterial.created,
              posted:data.plans.reduce((total,p)=>total+p.targets.filter(row=>row.material===previewId && row.state==='sent').length,0),
              onClose:()=>setPreviewId(undefined),onEdit:()=>{setPreviewId(undefined);if(edit?.material!==previewId)beginEdit(previewMaterial)},
              onPublish:()=>{setPreviewId(undefined);leaveEdit();distribute([previewId])}}),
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
