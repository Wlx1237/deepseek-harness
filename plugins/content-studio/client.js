/** Browser entry for the content studio. */
window.__ModuleLoader__.load({
  id: '@yingmeng/content-studio',
  meta() { return {stylesheets:{'studio.css':{text:()=>"@import url('api/yingmeng-content/style.css'); @import url('api/yingmeng-content/workspace.css');"}}} },
  factory(require) {
    const React = require('react')
    const { IconSendOutlineRegular, IconLayersOutlineRegular, IconUsersOutlineRegular, IconClockOutlineRegular,
      IconSparkleRegular, IconPlayOutlineRegular, IconCheckOutlineRegular, IconPlusOutlineRegular,
      IconSlidersTwoOutlineRegular, IconFolderOpenOutlineRegular, IconSettingsOutlineRegular,
      IconUploadOutlineRegular, IconCloseOutlineRegular, IconEditOutlineRegular, IconChevronLeftOutlineRegular, IconChevronRightOutlineRegular, IconEyeOutlineRegular } = require('@deepseek-ai/dsh-client-ui-primitives')
    const h = React.createElement
    const scope = 'yingmengContentStudio'
    const panel = 'yingmeng-content-studio'
    const labels = {
      zh: {
        attachImage:'添加参考图',referenceImage:'参考图',removeReference:'移除参考图',referenceFrame:'视频首帧',pickReference:'选择、粘贴或拖入一张 JPG、PNG 或 WebP 图片，最大 8 MiB',REF_SIZE:'请选择 8 MiB 以内的图片',REF_FORMAT:'请选择一张 JPG、PNG 或 WebP 图片',REF_MISSING:'参考图已不可用，请重新选择',REF_UNAVAILABLE:'当前生成服务不支持本地参考图',refQuestion:'这张图片适合怎样创作？',refPrompt:'根据参考图创作',canvasIdea:'写下创作想法…',canvasHeading:'今天想创作什么？',canvasWorks:'件作品',canvasImages:'篇图文',canvasVideos:'条视频',noCanvasWorks:'从第一个想法开始',welcomeLead:'一起把想法',welcomeEnd:'变成作品。',assistantHint:'写下想法，或发一张参考图…',remoteHint:'描述要生成的图文或视频…',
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
        title:'内容生成', xhs:'小红书', KWAI:'快手', douyin:'抖音', wxSph:'微信视频号', live:'正式发布',
        accounts:'账号管理',channels:'连接平台',connected:'已连接账号',connect:'登录账号',reconnect:'重新登录', emptyAccounts:'选择上方平台登录，完成后可在这里管理账号。', none:'暂无内容，请添加待发图文或视频。',
        assign:'将内容分配给账号', image:'图文', video:'视频', add:'上传发布素材', name:'标题（最多 20 个字符）', body:'正文', media:'笔记图片或一个视频（总计 48 MiB 以内）',cover:'视频封面（选填）',save:'保存内容',
        preview:'预览分配', count:'已选发布项',review:'核对发布明细', change:'返回分配',confirm:'确认发布',
        history:'批次记录', batches:'目标', reviewPlan:'查看明细', emptyHistory:'确认前可在上方预览每个账号对应的笔记。',pending:'待确认',waiting:'排队中', sending:'提交中', sent:'已取得作品回执',login:'待重新登录',check:'待人工核对',link:'查看作品',refresh:'刷新',loading:'正在读取矩阵数据…',
        scan:'在下方扫码，或在运行 Harness 的电脑上完成官网登录，再点「确认账号」。',scanImage:'官方登录窗口',bind:'确认账号',cancel:'关闭登录',busy:'正在处理…', historyPlan:'批次',
        fans:'粉丝',all:'全部频道',available:'可连接平台',myChannels:'我的频道',defaultSpace:'默认空间',addChannel:'添加频道',connectNew:'连接新频道',createSpace:'创建空间',spaceName:'空间名称',SPACE:'请输入未使用的空间名称（最多 48 个字符）。',noChannels:'暂无频道',back:'返回',spaces:'频道空间',picked:'已选账号',spaceSave:'创建',stop:'取消',choosePlatform:'选择要连接的平台', importHint:'上传已有图文或视频，然后为每条素材选择发布账号。', compose:'批量发布',verify:'校验登录',remove:'解绑',removeConfirm:'确认解绑此账号并取消其待发项？',removed:'已解绑取消',online:'已验证',offline:'需要登录',unknown:'待核验',newAccount:'添加账号',refreshImage:'刷新登录画面', videoOnly:'仅视频', KIND:'该平台暂不支持这种素材。',PLATFORM:'不支持此平台。',CREATOR_SIZE:'该平台的素材总量上限为 45 MiB。',sizeHint:'至多 45 MiB',emptyHistoryNew:'完成分配预览后，可在这里查看批次。',cancelRemove:'保留账号',
        HOST:'执行环境未就绪，请检查连接并刷新。', OWNER:'当前连接没有运营权限。', MEDIA:'请填写标题，选择 1–9 张图片或一个视频，封面仅用于视频。', SIZE:'素材总量超过 48 MiB。',IDENTITY:'登录账号与所选账号不一致。',DUPLICATE:'这个平台账号已经绑定，请在已有账号旁重新登录。',LOGIN:'官网尚未确认登录，请先完成扫码。',SESSION:'登录窗口已过期，请重新连接。',BUSY:'该账号正在使用，请稍后再试。',OFFICIAL:'官方验证页暂不支持在此显示。',PLAN:'未找到批次。',SELECTION:'账号或素材选择已变更，请刷新。',CONFLICT:'批次内容发生冲突，请返回重新预览。',FORMAT:'请求内容无效。', ROUTE:'插件服务不可用，请刷新。'
      },
      en: {
        attachImage:'Attach image',referenceImage:'Reference image',removeReference:'Remove image',referenceFrame:'Video first frame',pickReference:'Choose, paste or drop one JPG, PNG or WebP, up to 8 MiB',REF_SIZE:'Choose an image up to 8 MiB',REF_FORMAT:'Choose one JPG, PNG or WebP image',REF_MISSING:'Select the reference image again',REF_UNAVAILABLE:'This service does not support local reference images',refQuestion:'What could we create with this image?',refPrompt:'Create from the reference image',canvasIdea:'Write down an idea…',canvasHeading:'What will you create today?',canvasWorks:'works',canvasImages:'image posts',canvasVideos:'videos',noCanvasWorks:'Start with your first idea',welcomeLead:'Let’s turn your idea',welcomeEnd:'into something real.',assistantHint:'Write an idea or attach a reference…',remoteHint:'Describe an image post or video…',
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
        title:'Content studio', xhs:'Xiaohongshu', KWAI:'Kuaishou', douyin:'Douyin', wxSph:'WeChat Channels', live:'Live publishing',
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
      const file = data instanceof Blob
      const res = await fetch(new URL('api/yingmeng-content/' + path, document.baseURI), {
        method:post ? 'POST':'GET', signal, cache:'no-store', credentials:'same-origin',
        headers: post ? { 'x-yingmeng-content':'operator', ...(form ? {} : {'content-type':file?data.type:'application/json'}) } : {},
        body:post ? (form || file ? data : JSON.stringify(data)) : undefined,
      })
      const value = await res.json().catch(() => ({}))
      if (!res.ok || value.error) throw new Error(value.error || (res.status === 403 ? 'OWNER' : 'HOST'))
      return value
    }
    const generationModes = ['imageDraft','videoDraft','imageOnly','videoOnly']
    const modeLabel = mode => mode === 'videoOnly' ? 'videoOnlyMode' : mode
    function GenerationReceipt({job,material,t,cover,onPreview,onFlow,retry,openSettings,busy}) {
      const active=['submitting','generating'].includes(job.status) && !job.issue
      return h('article',{className:'generation-receipt','data-job':job.id,'data-state':job.status},
        h('div',{className:'receipt-heading'},h('span',{className:'receipt-kind'},t(modeLabel(job.mode))),
          h('span',{className:'task-status','data-state':job.issue && job.status==='generating'?'check':job.status},
            active && h('i',{className:'activity-dot','aria-hidden':true}),t(job.issue && job.status==='generating'?'syncPaused':job.status==='ready'?'workReady':job.status))),
        h('button',{className:'flow-link',type:'button',onClick:()=>onFlow(job)},h(IconLayersOutlineRegular,{size:14}),t('viewFlow')),
        job.issue && h('p',{className:'receipt-issue'},t(job.issue)),
        material && h('button',{className:'receipt-work',type:'button',onClick:()=>onPreview(material.id)},
          cover(material),h('span',null,h('strong',null,material.title),h('small',null,t('viewWork'))),h(IconChevronRightOutlineRegular,{size:16})),
        ['AI_RECONNECT','AI_KEY'].includes(job.issue) && h('button',{type:'button',disabled:busy,onClick:openSettings},t('openSettings')),
        job.status==='importFailed' && job.issue!=='AI_RECONNECT' && h('button',{type:'button',disabled:busy,onClick:()=>retry(job.id)},t('retryImport')))
    }
    const referenceUrl=id=>new URL('api/yingmeng-content/content/references/'+id,document.baseURI).href
    function DraftEditor({t,prompt,setPrompt,connection,connectionVersion,openSettings,run,busy,chats,tasks,materials,cover,onPreview,onFlow,onGeneration,opened,onDismiss,error}) {
      const drawer=React.useRef()
      const input=React.useRef()
      React.useLayoutEffect(()=>{
        const dialog=drawer.current
        if (!opened) return
        const workspace=dialog.closest('.ym-matrix')
        function sync() {
          const compact=workspace.clientWidth<=1100
          if(dialog.open && dialog.matches(':modal')===compact) return
          if(dialog.open) dialog.close()
          if(compact) dialog.showModal()
          else dialog.show()
        }
        sync()
        input.current?.focus({preventScroll:true})
        const observer=new ResizeObserver(sync)
        observer.observe(workspace)
        return ()=>{observer.disconnect();dialog.close()}
      },[opened])
      const [mode,setMode] = React.useState('imageDraft')
      const picker=React.useRef(),uploaded=React.useRef()
      const [file,setFile]=React.useState(),[previewUrl,setPreviewUrl]=React.useState('')
      const [fileIssue,setFileIssue]=React.useState(''),[dragging,setDragging]=React.useState(false)
      React.useEffect(()=>{
        if (!file) {setPreviewUrl('');return}
        const url=URL.createObjectURL(file)
        setPreviewUrl(url)
        return ()=>URL.revokeObjectURL(url)
      },[file])
      function clearImage(){setFile(undefined);setFileIssue('');uploaded.current=undefined}
      function choose(files) {
        if (busy || !files.length) return
        if (!connection.referenceImages) {setFileIssue('REF_UNAVAILABLE');return}
        const candidate=files[0]
        if (files.length!==1 || !['image/jpeg','image/png','image/webp'].includes(candidate.type)) {setFileIssue('REF_FORMAT');return}
        if (!candidate.size || candidate.size>8*1024*1024) {setFileIssue('REF_SIZE');return}
        setFile(candidate);uploaded.current=undefined;setFileIssue('');input.current?.focus()
      }
      async function uploadReference(){
        if (!file) return undefined
        uploaded.current??=(await request('content/references',file)).id
        return uploaded.current
      }
      const [caption,setCaption] = React.useState('')
      const [modelId,setModelId] = React.useState('')
      const [models,setModels] = React.useState()
      const [modelError,setModelError] = React.useState()
      const [settings,setSettings] = React.useState(false)
      const [reload,setReload] = React.useState(0)
      const attempt = React.useRef()
      const [thread,setThread] = React.useState(()=>{
        const chat=chats.at(-1), job=tasks.find(task=>task.thread)
        return (job && job.created >= (chat?.created || 0) ? job.thread : chat?.thread) || crypto.randomUUID()
      })
      const [replySource,setReplySource] = React.useState('')
      const [optimistic,setOptimistic] = React.useState()
      const [freshThread,setFreshThread] = React.useState(false)
      const turns=chats.filter(turn=>turn.thread===thread)
      const jobs=tasks.filter(job=>job.thread===thread)
      const history=[...turns,...jobs]
      const echoed=optimistic && history.some(row=>row.id===optimistic.id)
      if (optimistic && !echoed) history.push(optimistic)
      history.sort((a,b)=>(a.created || 0)-(b.created || 0))
      const legacyJob=!freshThread && !history.length && tasks.find(job=>!job.thread)
      const turnId=React.useRef()
      const feed=React.useRef()
      const follow=React.useRef(true)
      const last=history.at(-1)
      React.useEffect(()=>{if(echoed)setOptimistic(undefined)},[echoed])
      React.useLayoutEffect(()=>{
        if(opened && follow.current && feed.current) feed.current.scrollTop=feed.current.scrollHeight
      },[opened,last?.id,last?.status,last?.answer,last?.issue,history.length])
      function sendChat() {
        const question=prompt.trim() || (file?t('refQuestion'):'')
        if (!question || busy || !connection.configured) return
        if (turnId.current?.question!==question || turnId.current.file!==file) turnId.current={question,file,id:crypto.randomUUID()}
        const turn={id:turnId.current.id,question,thread,created:Date.now()}
        void run(async()=>{
          follow.current=true
          setOptimistic(turn)
          try {
            turn.reference=await uploadReference()
            const {answer}=await request('content/chat',turn)
            setOptimistic({...turn,answer});setPrompt('');setReplySource('');turnId.current=undefined
          } catch(e) {setOptimistic(undefined);throw e}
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
      },[connection.configured,connectionVersion,reload])
      const image = mode.startsWith('image')
      const available = (image ? models?.imageModels : models?.videoModels) || []
      const compatible = !image && connection.referenceImages ? available.filter(m=>Boolean(m.requiresReference)===Boolean(file)) : available
      const idOf = item => image ? item.model : item.name
      const model = compatible.find(item=>idOf(item)===modelId) || compatible[0]
      const selectParam = (name, label, values, initial) => values?.length > 0 && h('label',null,t(label),
        h('select',{name,'aria-label':t(label),defaultValue:values.includes(initial) ? initial : values[0]},values.map(value=>h('option',{key:value,value},value))))
      const submit = e => {
        e.preventDefault()
        const params = Object.fromEntries(new FormData(e.currentTarget))
        if (busy || !model || !connection.configured || (!prompt.trim() && !turns.length && !file)) return
        if (params.duration) params.duration = Number(params.duration)
        if (params.imageCount) params.imageCount = Number(params.imageCount)
        const prior=replySource || turns.at(-1)?.answer || ''
        const edit=prompt.trim()
        const remaining=2000-edit.length-2
        const source=edit && prior && !edit.startsWith(prior) && remaining>0 ? prior.slice(0,remaining)+'\n\n'+edit : edit || prior || t('refPrompt')
        const input = {...params,thread,mode,model:idOf(model),prompt:source.slice(0,2000),caption:mode.endsWith('Draft') ? caption:''}
        void run(async()=>{
          input.reference=await uploadReference()
          const signature=JSON.stringify(input)
          if (attempt.current?.signature!==signature) attempt.current={signature,id:crypto.randomUUID()}
          const id=attempt.current.id
          follow.current=true
          const job={id,thread,mode,prompt:input.prompt,reference:input.reference,created:Date.now(),status:'submitting'}
          setOptimistic(job);onGeneration(job)
          try {
            await request('content/generate',{...input,id})
            attempt.current=undefined;setPrompt('');setReplySource('');clearImage()
          } catch(e) {setOptimistic(undefined);onGeneration({...job,status:'uncertain',issue:Object.hasOwn(labels.en,e.message)?e.message:'AI_RECEIPT'});throw e}
        })
      }
      function receipt(job) {
        return h(GenerationReceipt,{job,t,material:materials.find(m=>m.id===job.material),cover,onPreview,onFlow,openSettings,busy,
          retry:id=>run(()=>request('content/import',{id}))})
      }
      return h('dialog',{ref:drawer,id:'ym-creative-assistant',className:'assistant-drawer editor','aria-label':t('assistant'),
        onCancel:e=>{e.preventDefault();onDismiss()},onKeyDown:e=>{if(e.key==='Escape' && !e.currentTarget.matches(':modal')){e.stopPropagation();onDismiss()}}},
        h('header',{className:'row chat-head'},h('div',{className:'chat-title'},h(IconSparkleRegular,{size:18}),h('h2',null,t('assistant')),connection.chatModel && h('small',null,file?connection.visionModel:connection.chatModel)),
          h('div',{className:'choices'},(history.length>0 || prompt || file) && h('button',{type:'button',disabled:busy,title:t('newThread'),'aria-label':t('newThread'),onClick:()=>{setThread(crypto.randomUUID());setFreshThread(true);setOptimistic(undefined);setPrompt('');setReplySource('');clearImage();turnId.current=undefined;attempt.current=undefined;follow.current=true}},h(IconPlusOutlineRegular,{size:17})),
            h('button',{type:'button',className:'dismiss-assistant','aria-label':t('closeAssistant'),title:t('closeAssistant'),onClick:onDismiss},h(IconCloseOutlineRegular,{size:18})))),
        !history.length && h('div',{className:'assistant-welcome'},h('div',{className:'welcome-copy'},h('h3',null,t('welcomeLead'),h('br'),t('welcomeEnd')),h('p',null,t('chatIntro'))),
          h('div',{className:'choices'},[['suggestPost','imageDraft'],['suggestVideo','videoDraft']].map(([key,next])=>
            h('button',{key,type:'button',disabled:busy || !!prompt.trim(),onClick:()=>{setMode(next);setModelId('');setPrompt(t(key));input.current?.focus()}},t(key)))),
          legacyJob && h('section',{className:'legacy-receipt'},h('h4',null,t('lastGeneration')),receipt(legacyJob))),
        history.length>0 && h('div',{className:'chat-feed',role:'log',ref:feed,'aria-label':t('conversation'),
          onScroll:e=>{const el=e.currentTarget;follow.current=el.scrollHeight-el.scrollTop-el.clientHeight<40}},
          history.map(row=>h(React.Fragment,{key:row.id},h('p',{className:'chat-user'},row.reference && h('img',{className:'chat-reference',src:referenceUrl(row.reference),alt:t('referenceImage')}),row.mode?row.prompt:row.question),
            row.mode ? receipt(row) : row.answer ? h('div',{className:'chat-reply'},h('small',null,t('assistantName')),h('p',null,row.answer),
              h('button',{type:'button',disabled:busy,onClick:()=>{const brief=row.answer.slice(0,2000);setReplySource(brief);setPrompt(brief);input.current?.focus()}},t('useReply')))
              : h('small',{className:'chat-typing'},h('i',{className:'activity-dot','aria-hidden':true}),t('replying'))))),
        error && h('small',{className:'notice',role:'alert'},t(error),' ',h('button',{type:'button',disabled:busy,onClick:()=>run(async()=>{})},t('refresh'))),
        h('form',{className:'composer','data-dragging':dragging,onSubmit:e=>{if(!connection.native)submit(e);else {e.preventDefault();sendChat()}},
          onDragOver:e=>{if(e.dataTransfer.types.includes('Files')){e.preventDefault();setDragging(true)}},onDragLeave:e=>{if(!e.currentTarget.contains(e.relatedTarget))setDragging(false)},
          onDrop:e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files)},onPaste:e=>{if(e.clipboardData.files.length){e.preventDefault();choose(e.clipboardData.files)}}},
          file && h('div',{className:'reference-chip'},previewUrl && h('img',{src:previewUrl,alt:t('referenceImage')}),h('span',null,h('small',null,t(image?'referenceImage':'referenceFrame')),h('strong',null,file.name)),h('button',{type:'button',disabled:busy,'aria-label':t('removeReference'),onClick:clearImage},h(IconCloseOutlineRegular,{size:14}))),
          fileIssue && h('small',{className:'reference-issue',role:'alert'},t(fileIssue)),
          h('label',{className:'prompt-label'},h('textarea',{ref:input,'aria-label':t('prompt'),rows:2,maxLength:2000,value:prompt,disabled:busy,placeholder:t(connection.referenceImages?'assistantHint':'remoteHint'),onChange:e=>setPrompt(e.target.value),
            onKeyDown:e=>{if ((e.ctrlKey||e.metaKey) && e.key==='Enter' && !e.nativeEvent.isComposing) e.currentTarget.form.requestSubmit()}})),
          h('div',{className:'tool-rack'},connection.referenceImages && h(React.Fragment,null,
            h('input',{type:'file',hidden:true,ref:picker,accept:'image/jpeg,image/png,image/webp','aria-label':t('attachImage'),onChange:e=>{choose(e.target.files);e.target.value=''}}),
            h('button',{type:'button',className:'attach-reference',disabled:busy,'aria-label':t('attachImage'),title:t('pickReference'),onClick:()=>picker.current?.click()},h(IconPlusOutlineRegular,{size:17}))),
            h('select',{'aria-label':t('genMode'),value:mode,onChange:e=>{setMode(e.target.value);setModelId('')}},
            generationModes.map(value=>h('option',{key:value,value},t(modeLabel(value))))),
            h('button',{className:'settings-toggle',type:'button','aria-label':t('generationOptions'),title:t('generationOptions'),'aria-expanded':settings,onClick:()=>setSettings(!settings)},h(IconSlidersTwoOutlineRegular,{size:17})),
            connection.native && h('button',{className:'send-turn',type:'submit','aria-label':t('sendMessage'),title:t('sendMessage'),disabled:busy || !connection.configured || (!prompt.trim() && !file)},h(IconSendOutlineRegular,{size:16}))),
          h('div',{className:'model-options',hidden:!settings},h('div',{className:'editor-tools'},
            model && h('label',null,t('model'),h('select',{'aria-label':t('model'),value:idOf(model),onChange:e=>setModelId(e.target.value)},compatible.map(item=>h('option',{key:idOf(item),value:idOf(item)},item.displayName || idOf(item))))),
            model && h(React.Fragment,{key:mode+idOf(model)},selectParam('ratio','ratio',image?model.supportedAspectRatios:model.aspectRatios,model.defaults?.aspectRatio),
              selectParam('resolution','resolution',image?model.pricing?.map(p=>p.resolution):model.resolutions,model.defaults?.resolution),
              image ? selectParam('imageCount','images',[1,2,3,4,5,6,7,8,9],1) : selectParam('duration','duration',model.durations,model.defaults?.duration))),
            mode.endsWith('Draft') && h('label',{className:'caption-prefs'},t('caption'),h('textarea',{'aria-label':t('caption'),value:caption,maxLength:2000,rows:2,placeholder:t('captionHint'),onChange:e=>setCaption(e.target.value)}))),
          h('div',{className:'editor-submit'},h('small',{role:'status'},!connection.configured || modelError==='AI_KEY' ? h('button',{className:'text-action',type:'button',disabled:busy,onClick:openSettings},t('openSettings')) : modelError ? t(modelError) : !models ? t('loadingModels') : !model ? t('noModels') : ''),
            connection.configured && modelError==='AI_SERVICE' && h('button',{type:'button',onClick:()=>setReload(n=>n+1)},t('refresh')),
            h('button',{className:'primary',type:'button',disabled:busy || !model || !connection.configured || (!prompt.trim() && !turns.length && !file),onClick:e=>submit({preventDefault:()=>{},currentTarget:e.currentTarget.form})},h(IconSparkleRegular,{size:16}),t('generateWork')))))
    }
    const assetUrl=(id,pos)=>new URL('api/yingmeng-content/assets/'+id+'/'+pos,document.baseURI).href
    function ConnectionSettings({t,connection,busy,run,onConnected}) {
      const [editing,setEditing] = React.useState(false)
      const [saved,setSaved] = React.useState(false)
      function connect(event) {
        event.preventDefault()
        const form=event.currentTarget
        const key=new FormData(form).get('key')
        void run(async()=>{
          await request('content/connect',{key})
          form.reset()
          setEditing(false)
          setSaved(true)
          onConnected()
        })
      }
      const showForm=editing || !connection.configured
      const keyHint=t(connection.native?'keyLifetime':'keyHint')
      return h('section',{className:'connection-settings'},
        h('header',{className:'provider-header'},
          h('span',{className:'provider-mark','aria-hidden':true},h(IconLayersOutlineRegular,{size:28})),
          h('div',{className:'provider-name'},h('small',null,t('service')),h('h2',null,connection.native?t('bailian'):'AiToEarn')),
          h('span',{className:'provider-status','data-configured':connection.configured},t(connection.configured?'configured':'unconfigured'))),
        h('dl',{className:'connection-facts'},
          connection.chatModel && h('div',null,h('dt',null,t('chatModelLabel')),h('dd',null,h('code',null,connection.chatModel))),
          h('div',null,h('dt',null,t('serviceAddress')),h('dd',null,connection.endpoint))),
        h('section',{className:'key-settings'},
          h('div',{className:'key-heading'},h('div',null,h('h3',null,t('accessKey')),h('p',null,keyHint)),
            !showForm && h('button',{type:'button',disabled:busy,onClick:()=>{setEditing(true);setSaved(false)}},h(IconEditOutlineRegular,{size:16}),t('switchKey'))),
          showForm && h('form',{className:'service-form',onSubmit:connect},
            h('label',null,t(connection.native?'modelKey':'keyLabel'),h('input',{name:'key',type:'password',required:true,maxLength:4096,autoComplete:'off',disabled:busy,autoFocus:editing})),
            h('div',{className:'choices'},h('button',{className:'primary',disabled:busy},t('connectKey')),connection.configured && h('button',{type:'button',disabled:busy,onClick:()=>setEditing(false)},t('stop')))),
          saved && h('small',{className:'key-saved',role:'status'},h(IconCheckOutlineRegular,{size:16}),t('connectionSaved'))))
    }
    function CreationFlow({t,job,material,cover,onPreview}) {
      const draft=job.mode.endsWith('Draft')
      const title=job.copyTitle || (draft && material?.title)
      const body=job.copyBody || (draft && material?.body)
      const working=['submitting','generating'].includes(job.status) && !job.issue
      let status=job.status
      if(job.status==='ready')status='workReady'
      else if(job.issue && job.status==='generating')status='syncPaused'
      else if(working && job.phase==='caption')status='flowPending'
      else if(working && job.phase==='importing')status='flowImporting'
      else if(working && job.phase==='media')status=job.mode.startsWith('video')?'makingVideo':'makingImage'
      function node(label,Icon,content,active=false) {
        return h('li',{className:'flow-node','data-active':active},h('div',{className:'flow-node-head'},
          h(Icon,{size:17}),h('h3',null,t(label))),content)
      }
      return h('ol',{className:'creation-flow','aria-label':t('flowTitle'),'data-job':job.id},
        node('flowRequest',IconEditOutlineRegular,h('p',{className:'flow-text',tabIndex:0},job.prompt)),
        draft && (title || body || job.phase==='caption') && node('flowCopy',IconLayersOutlineRegular,
          title || body ? h('div',{className:'flow-text',tabIndex:0},title && h('strong',null,title),body && h('p',null,body))
            : h('small',null,t(working?'flowWriting':'flowNoCopy')),working && job.phase==='caption'),
        node('flowOutput',job.mode.startsWith('video')?IconPlayOutlineRegular:IconLayersOutlineRegular,
          h(React.Fragment,null,h('small',{className:'flow-status',role:'status'},working && job.phase!=='caption' && h('i',{className:'activity-dot','aria-hidden':true}),t(status)),
            job.issue && h('p',{className:'receipt-issue'},t(job.issue)),
            material && h('button',{className:'flow-result',type:'button',onClick:()=>onPreview(material.id)},
              cover(material),h('strong',null,material.title),h('small',null,t('viewWork')))),working && job.phase!=='caption'))
    }
    function StudioCanvas({t,items,card,prompt,setPrompt,busy,onAssistant,positions,job,material,cover,onPreview,onOverview,onRecent}) {
      const viewport=React.useRef(),gesture=React.useRef(),ignoreClick=React.useRef(false)
      const [camera,setCamera]=React.useState({x:0,y:0,zoom:1})
      const [fit,setFit]=React.useState(1)
      const [moving,setMoving]=React.useState(false)
      const [,redraw]=React.useReducer(n=>n+1,0)
      const reset=()=>{positions.current.clear();setCamera({x:0,y:0,zoom:1})}
      const zoom=step=>setCamera(c=>({...c,zoom:Math.max(.5,Math.min(2,c.zoom+step))}))
      const scale=(job?1:fit)*camera.zoom
      React.useLayoutEffect(()=>{setCamera({x:0,y:0,zoom:1})},[job?.id])
      React.useLayoutEffect(()=>{
        const box=viewport.current
        const measure=()=>{if(box.clientWidth)setFit(Math.min(1,Math.max(.52,Math.min(box.clientWidth/990,box.clientHeight/620))))}
        const observer=new ResizeObserver(measure);observer.observe(box);measure()
        return ()=>observer.disconnect()
      },[])
      function place(id,i) {
        if (positions.current.has(id)) return positions.current.get(id)
        const anchors=[[-340,-152],[335,116],[-307,172],[300,-178],[30,-219],[36,219]]
        const [x,y]=anchors[i%anchors.length]
        const ring=Math.floor(i/anchors.length)
        return {x:x*(1+ring*.95),y:y*(1+ring*1.1)}
      }
      function start(e) {
        ignoreClick.current=false
        if(e.button!==0 || !e.isPrimary || e.target.closest('.map-controls,.canvas-intro,.canvas-view,.flow-text,.flow-result')) return
        const node=e.target.closest('[data-node]')
        const at=node ? place(node.dataset.node,Number(node.dataset.index)) : camera
        gesture.current={id:node?.dataset.node,pointer:e.pointerId,x:e.clientX,y:e.clientY,at}
      }
      function move(e) {
        const g=gesture.current
        if(!g || g.pointer!==e.pointerId || !(e.buttons&1))return
        const dx=e.clientX-g.x,dy=e.clientY-g.y
        if(!g.dragging && Math.hypot(dx,dy)<5)return
        if(!g.dragging){g.dragging=true;viewport.current.setPointerCapture(e.pointerId);setMoving(true)}
        if(g.id){positions.current.set(g.id,{x:g.at.x+dx/scale,y:g.at.y+dy/scale});redraw()}
        else setCamera(c=>({...c,x:g.at.x+dx,y:g.at.y+dy}))
      }
      function stop(e) {
        const g=gesture.current
        if(!g || g.pointer!==e.pointerId)return
        ignoreClick.current=!!g.dragging
        gesture.current=undefined;setMoving(false)
      }
      function keydown(e) {
        if(e.target!==e.currentTarget)return
        const shifts={ArrowLeft:[-64,0],ArrowRight:[64,0],ArrowUp:[0,-64],ArrowDown:[0,64]}
        if(shifts[e.key]){e.preventDefault();const [x,y]=shifts[e.key];setCamera(c=>({...c,x:c.x+x,y:c.y+y}))}
        if(e.key==='Home'){e.preventDefault();reset()}
        if(e.key==='+' || e.key==='=')zoom(.25)
        if(e.key==='-')zoom(-.25)
      }
      return h('div',{className:'studio-canvas',ref:viewport,tabIndex:0,role:'region','aria-label':t('canvas'),'aria-description':t('canvasHelp'),
        'data-moving':moving,onKeyDown:keydown,onPointerDown:start,onPointerMove:move,onPointerUp:stop,onPointerCancel:stop,onLostPointerCapture:stop,
        onDragStart:e=>e.preventDefault(),onClickCapture:e=>{if(ignoreClick.current){ignoreClick.current=false;e.preventDefault();e.stopPropagation()}},
        style:{backgroundPosition:camera.x+'px '+camera.y+'px',backgroundSize:24*scale+'px '+24*scale+'px'}},
        h('div',{className:'canvas-camera',style:{transform:'translate('+camera.x+'px,'+camera.y+'px) scale('+scale+')'}},
          job ? h(CreationFlow,{t,job,material,cover,onPreview}) : h(React.Fragment,null,h('div',{className:'canvas-intro'},
            h('small',{className:'canvas-date'},new Intl.DateTimeFormat(t('inspiration')==='灵感'?'zh-CN':'en',{month:'long',day:'numeric',weekday:'long'}).format(new Date())),
            h('h1',null,t('canvasHeading')),
            h('p',{className:'canvas-summary'},items.length ? [items.filter(m=>m.kind==='image').length+' '+t('canvasImages'),items.filter(m=>m.kind==='video').length+' '+t('canvasVideos')].join(' · ') : t('noCanvasWorks')),
            h('form',{className:'canvas-prompt',onSubmit:e=>{e.preventDefault();onAssistant()}},h(IconSparkleRegular,{size:16}),h('input',{'aria-label':t('canvasIdea'),placeholder:t('canvasIdea'),maxLength:2000,value:prompt,onChange:e=>setPrompt(e.target.value),disabled:busy}),
              h('button',{type:'submit','aria-label':t('canvasStart'),title:t('canvasStart')},h(IconSendOutlineRegular,{size:16}))),
            items.length>0 && h('div',{className:'canvas-filmstrip'},items.slice(0,6).map(m=>h('button',{type:'button',key:m.id,onClick:()=>onPreview(m.id),'aria-label':t('viewWork')+' · '+m.title,title:m.title},cover(m))))),
          items.map((m,i)=>{const pos=place(m.id,i);return h('div',{key:m.id,className:'canvas-node','data-node':m.id,'data-index':i,
            style:{left:pos.x,top:pos.y,'--tilt':(i%2?3:-3)+'deg'}},card(m))}))),
        (job || onRecent) && h('button',{type:'button',className:'canvas-view',onClick:job?onOverview:onRecent},h(job?IconChevronLeftOutlineRegular:IconLayersOutlineRegular,{size:16}),t(job?'flowBack':'recentFlow')),
        h('div',{className:'map-controls'},h('button',{type:'button','aria-label':t('zoomOut'),title:t('zoomOut'),disabled:camera.zoom<=.5,onClick:()=>zoom(-.25)},'−'),
          h('button',{type:'button','aria-label':t('recenter'),title:t('recenter'),onClick:reset},Math.round(100*camera.zoom)+'%'),
          h('button',{type:'button','aria-label':t('zoomIn'),title:t('zoomIn'),disabled:camera.zoom>=2,onClick:()=>zoom(.25)},'＋')))
    }
    function MaterialPreview({t,material,created,onClose,onSaved}) {
      const dialog=React.useRef()
      const player=React.useRef()
      const [draft,setDraft]=React.useState()
      const [saving,setSaving]=React.useState(false)
      const [failure,setFailure]=React.useState('')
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
          if(!draft && files.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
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
            draft ? h('form',{className:'studio-draft-form',onSubmit:async e=>{
              e.preventDefault()
              if(saving)return
              setSaving(true);setFailure('')
              try {
                await request('drafts/edit',{...draft,id:material.id})
                await onSaved();setDraft(undefined)
              } catch(err){setFailure(Object.hasOwn(labels.en,err.message)?err.message:'HOST')}
              finally{setSaving(false)}
            }},
              h('label',null,t('postTitle'),h('input',{value:draft.title,maxLength:20,required:true,onChange:e=>setDraft({...draft,title:e.target.value})})),
              h('label',null,t('postBody'),h('textarea',{value:draft.body,maxLength:1000,rows:6,onChange:e=>setDraft({...draft,body:e.target.value})})),
              failure && h('p',{role:'alert'},t(failure)),
              h('div',{className:'choices'},h('button',{type:'button',disabled:saving,onClick:()=>setDraft(undefined)},t('stop')),h('button',{type:'submit',className:'primary',disabled:saving || !draft.title.trim()},t('saveDraft'))))
            : h('div',{className:'detail-notes'},material.body && h('p',{className:'detail-body'},copy.map((part,i)=>part.startsWith('#')?h('span',{key:i},part):part)),
              h('div',{className:'detail-facts'},h('span',null,video?h(IconPlayOutlineRegular,{size:15}):h(IconLayersOutlineRegular,{size:15}),t(material.kind))),
              date && h('small',{className:'created-time'},h(IconClockOutlineRegular,{size:15}),t('createdTime'),' ',h('time',{dateTime:date.toISOString()},date.toLocaleString(undefined,{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})))),
            !draft && h('footer',null,h('button',{type:'button',onClick:()=>{setFailure('');setDraft({title:material.title,body:material.body,original:{title:material.title,body:material.body}})}},h(IconEditOutlineRegular,{size:16}),t('editPost'))))))
    }
    function ContentStudio({t}) {
      const [data,setData]=React.useState()
      const [busy,setBusy]=React.useState(false),guard=React.useRef(false)
      const [error,setError]=React.useState()
      const [tab,setTab]=React.useState('studio')
      const [assistantOpen,setAssistantOpen]=React.useState(false)
      const [prompt,setPrompt]=React.useState('')
      const [connectionVersion,setConnectionVersion]=React.useState(0)
      const [focusedJob,setFocusedJob]=React.useState()
      const [overview,setOverview]=React.useState(false)
      const [previewId,setPreviewId]=React.useState()
      const [allTasks,setAllTasks]=React.useState(false)
      const [query,setQuery]=React.useState(''),[filter,setFilter]=React.useState('allMedia')
      const positions=React.useRef(new Map()),assistantButton=React.useRef(),revision=React.useRef(0)
      const refresh=React.useCallback(async signal=>{
        const n=++revision.current
        const state=await request('state',undefined,signal)
        if(!signal?.aborted && n===revision.current)setData(state)
      },[])
      const polling=data?.content.configured && data.tasks.some(j=>['submitting','generating'].includes(j.status) && j.issue!=='AI_RECONNECT')
      React.useEffect(()=>{
        const ctrl=new AbortController()
        const load=()=>refresh(ctrl.signal).catch(()=>{if(!ctrl.signal.aborted)setError('HOST')})
        load()
        const timer=polling && setInterval(load,1800)
        return ()=>{ctrl.abort();clearInterval(timer)}
      },[refresh,polling])
      async function run(fn) {
        if(guard.current)return
        guard.current=true;setBusy(true);setError(undefined)
        try {await fn();await refresh()}
        catch(e){setError(Object.hasOwn(labels.en,e.message)?e.message:'HOST')}
        finally {guard.current=false;setBusy(false)}
      }
      function closeAssistant(){setAssistantOpen(false);requestAnimationFrame(()=>assistantButton.current?.focus())}
      function selectFlow(job){setFocusedJob(job);setOverview(false);setTab('studio');if(document.querySelector('#ym-creative-assistant:modal'))closeAssistant()}
      const active=data?.tasks.find(j=>['submitting','generating'].includes(j.status))
      React.useEffect(()=>{if(active && !focusedJob && !overview)setFocusedJob(active)},[active?.id,focusedJob,overview])
      const job=data?.tasks.find(j=>j.id===focusedJob?.id) || focusedJob || (!overview && active)
      const items=data?.materials || []
      const matches=(m,k)=>k==='allMedia' || (k==='drafts'?m.sourceMode?.endsWith('Draft'):m.kind===(k==='pictures'?'image':'video'))
      const visible=items.filter(m=>matches(m,filter) && (m.title+' '+m.body).toLowerCase().includes(query.trim().toLowerCase()))
      const preview=items.find(m=>m.id===previewId)
      function cover(material) {
        const files=material.media
        const thumb = files.find(f=>f.mime.startsWith('image/')) || files[0]
        if (!thumb) return h('span',{className:'cover','aria-hidden':true},h(IconFolderOpenOutlineRegular,{size:20}))
        const src = assetUrl(material.id,thumb.position)
        return h('span',{className:'cover','aria-hidden':true},
          thumb.mime.startsWith('video/') ? h('video',{src,preload:'metadata',muted:true}) : h('img',{src,alt:'',loading:'lazy'}))
      }
      function card(m){
        return h('article',{key:m.id,className:'library-card'},h('div',{className:'library-art'},cover(m),
          h('button',{type:'button',className:'preview-media '+(m.kind==='video'?'play':'inspect'),'aria-label':t('viewWork')+' · '+m.title,onClick:()=>setPreviewId(m.id)},
            h('span',null,h(m.kind==='video'?IconPlayOutlineRegular:IconEyeOutlineRegular,{size:18})))),
          h('div',{className:'library-caption'},h('button',{type:'button',className:'media-card',onClick:()=>setPreviewId(m.id)},h('strong',null,m.title),h('small',null,t(m.kind)))))
      }
      const canvas=tab==='studio'
      const assistant=h('button',{ref:assistantButton,className:'assistant-toggle','aria-controls':'ym-creative-assistant','aria-expanded':assistantOpen,disabled:!data,onClick:()=>setAssistantOpen(!assistantOpen)},h(IconSparkleRegular,{size:16}),t('assistant'))
      return h('main',{className:'ym-matrix ym-content'},h('div',{className:'wrap'+(canvas?' canvas-layout':'')+(canvas && job?' flow-layout':'')+(assistantOpen?' assistant-open':'')},
        h('header',{className:'desk-head'},h('div',{className:'nav-lockup'},h('span',{className:'nav-mark'},h(IconSparkleRegular,{size:20})),h('strong',null,t('title'))),
          h('nav',{className:'tabs','aria-label':t('title')},[['studio','inspiration'],['content','studioLibrary'],['settings','settings']].map(([id,key])=>h('button',{key:id,type:'button','aria-current':tab===id?'page':undefined,onClick:()=>setTab(id)},t(key)))),assistant),
        h('div',{className:'desk-body'},!assistantOpen && error && h('div',{role:'alert',className:'notice'},t(error),h('button',{onClick:()=>run(async()=>{})},t('refresh'))),
          !data ? h('p',null,t('loading')) : tab==='settings' ? h(ConnectionSettings,{t,connection:data.content,busy,run,onConnected:()=>setConnectionVersion(v=>v+1)}) :
          h('div',{className:'studio-home'},h('section',{className:'board studio-library content-library'},
            !canvas && h('header',{className:'row'},h('h1',null,t('studioLibrary'))),
            h('div',{className:'library-tools'},h('div',{className:'library-filters'},['allMedia','drafts','pictures','videos'].map(k=>h('button',{key:k,'aria-pressed':filter===k,onClick:()=>setFilter(k)},t(k),' ',items.filter(m=>matches(m,k)).length)))),
            h('div',{className:'collection-tools'},h('input',{type:'search','aria-label':t('studioSearch'),placeholder:t('studioSearch'),value:query,onChange:e=>setQuery(e.target.value)})),
            canvas ? h(StudioCanvas,{t,items:visible,card,prompt,setPrompt,busy,onAssistant:()=>{setAssistantOpen(true);requestAnimationFrame(()=>document.querySelector('#ym-creative-assistant .prompt-label textarea')?.focus())},positions,job,material:items.find(m=>m.id===job?.material),cover,onPreview:setPreviewId,
              onOverview:()=>{setFocusedJob(undefined);setOverview(true)},onRecent:data.tasks[0] && (()=>selectFlow(data.tasks[0]))}) :
              h('div',{className:'media-grid'},visible.length?visible.map(card):h('p',{className:'empty'},t('emptyFilter')))),
            !canvas && data.tasks.length>0 && h('aside',{className:'board task-board'},
              h('header',{className:'row'},h('h2',null,t('recent')),h('span',{className:'count'},data.tasks.length)),
              (allTasks?data.tasks:data.tasks.slice(0,3)).map(task=>h('article',{key:task.id,className:'task-item'},
                h('div',{className:'row'},h('strong',null,task.copyTitle || task.prompt),h('span',{className:'task-status','data-state':task.status},t(task.status))),
                h('div',{className:'row'},h('small',null,t(modeLabel(task.mode))),h('button',{type:'button',onClick:()=>selectFlow(task)},t('viewFlow'))),
                task.issue && h('p',null,t(task.issue)),
                task.status==='importFailed' && h('button',{type:'button',disabled:busy || task.issue==='AI_RECONNECT',onClick:()=>run(()=>request('content/import',{id:task.id}))},t('retryImport')))),
              data.tasks.length>3 && h('button',{type:'button',onClick:()=>setAllTasks(!allTasks)},t(allTasks?'lessTasks':'moreTasks')))),
          preview && h(MaterialPreview,{key:preview.id,t,material:preview,created:preview.created,onSaved:refresh,onClose:()=>setPreviewId(undefined)})),
        data && h(DraftEditor,{t,prompt,setPrompt,connection:data.content,connectionVersion,run,busy,chats:data.chats,tasks:data.tasks,materials:items,cover,onPreview:setPreviewId,
          onFlow:selectFlow,onGeneration:setFocusedJob,opened:assistantOpen,onDismiss:closeAssistant,error:assistantOpen && error,openSettings:()=>{closeAssistant();setTab('settings')}})))
    }
    return { inject:['slots','locale'], apply(ctx) {
      ctx.effect(() => ctx.locale.register(scope,labels))
      const t = ctx.locale.bind(scope)
      ctx.slots.inject('main',() => ctx.slots.register({name:'main',key:panel,locale:scope,inject:() => ({t})},ContentStudio))
      ctx.slots.inject('sidebar.panellist',() => ctx.slots.register({name:'sidebar.panellist',id:panel,order:18,locale:scope,label:() => t('title')},
        ({size}) => h(IconSparkleRegular,{size})))
    } }
  },
})
