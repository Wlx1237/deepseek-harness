# 矩阵发布

运营在 Harness 桌面端侧栏打开「矩阵发布」，可以从内容中心生成或上传素材，为每篇作品选择平台账号，并查看投稿回执。

## 内容中心

进入插件默认打开「灵感」全幅画布，颜色跟随桌面主题，可以拖动卡片、平移、缩放和归位。顶部「内容」只显示有作品的投稿状态分栏，图片和视频封面完整显示，也可以切换到表格。两个入口都可按标题、正文和话题搜索素材。含多个目标账号的作品会优先列出仍需处理的状态。

打开「助手」，选择「生成草稿（图文）」「生成草稿（视频）」「生成图片」或「生成视频」，填写提示词，选择服务提供的模型与参数。草稿支持填写文案要求，成品包含标题、正文和话题。纯图片和纯视频使用提示词开头作本地标题。每次提交生成一份作品。发布稿采用工作台的标题 20 字符、正文 1000 字符及总计 48 MiB 的限制，预览时可以核对最终发布文字。

「最近任务」记录每次提交。成功作品自动进入本机素材库。单选后点「一键发布」，多选后点「批量发布」，在发布工作台指定账号并核对预览。下载失败可点「重新入库」重新下载原任务的成品。提交中断且未取得任务编号时，先按提示词和时间在原内容中心核对。

### 连接生成服务

桌面默认使用影萌百炼模型。从矩阵工作区右上角打开「助手」，可以连续提问和修改。宽窗口并排显示助手与工作区，窄窗口以抽屉打开。收起再打开会保留当前对话和未发送的文字，点「发送消息」取得回复，点「生成作品」按当前方案制作素材。助手在对话里显示回复和生成进度。在「灵感」提交生成时，画布会展开本次创作流程。也可从助手的「在画布查看」打开指定任务。节点展示创作要求、服务已返回的草稿文案和媒体状态，成品入库后即可在作品节点预览。每个生成任务关联自己的提示词、状态和结果，完成后可点「查看作品」，遇到异常会显示具体原因。重新打开插件会恢复最近有活动的对话。内容页同步显示进行中的任务，并标记最近生成的作品。可以选择此前回复作为生成提示词。本地文件从素材库的「导入本地素材」打开。点击作品封面可以播放视频或逐张查看图片，在右侧核对标题、正文和话题，再编辑作品或进入发布工作台。关闭预览后，已选素材和账号分配会保留。

文案与对话遵循原项目的 `AGENT_DEFAULT_MODEL`，默认 `qwen-plus`。图片使用 `qwen-image-2.0`，视频使用 `wan2.6-t2v`。管理员可将 `YM_AGENT_ENV_FILE` 指向影萌工作区的 `.env.agent`，也可在当前 profile 的 `yingmeng-matrix/live/model-source.json` 中用 `agentEnvFile` 指定同一文件的绝对路径。Host 读取百炼凭据并仅向百炼官方接口发起认证请求。独立安装可以设置 `YM_DASHSCOPE_API_KEY` 或在「矩阵发布 → 插件设置」连接服务或更换密钥。手动输入的 Key 在当前 Host 内存中使用。

已部署 AiToEarn 草稿服务的团队可以显式设置以下参数，使用该服务的生成任务接口和模型目录。

| 变量 | 用途 |
| --- | --- |
| `YM_CONTENT_API_URL` | AiToEarn 或影萌部署的 API 根地址。中国版使用 `https://aitoearn.cn/api`，国际版使用 `https://aitoearn.ai/api`，自建版填写其对外 API 根地址。 |
| `YM_CONTENT_API_KEY` | 对应部署签发的 AiToEarn API Key。Host 用它调用原项目的 `ai/draft-generation` 接口。 |
| `YM_CONTENT_MEDIA_ORIGINS` | 自建对象存储或其他 CDN 的完整来源，以逗号分隔，例如 `https://media.example.com`。默认允许 API 同源及当前 AiToEarn 环境的 HTTPS 子域名。 |

生成服务和素材来源支持 HTTPS，本机回环地址也支持 HTTP。Windows 和 macOS 桌面应用都从启动进程继承这些变量。

## 操作

1. 在「账号管理」中直接选择小红书、快手、抖音或微信视频号。也可以先创建空间，在空间右侧点「添加频道」。在官网完成登录并回到面板确认，核对后的平台身份会出现在所选空间。重复添加即可连接同平台的其他账号。
2. 在「发布工作台」上传素材。「一键发布」一次选择一篇，可勾选多个账号。「批量发布」可勾选多篇，点击各篇作品标题切换分配对象，根据头像、昵称和平台选择账号。每篇至少选择一个账号，每批最多 100 项，一篇素材发往一个账号计一项。
   点击「预览分配」核对标题、正文、媒体、平台和账号 UID。点击「确认发布」后，任务进入正式投稿队列。
3. 在「批次记录」查看逐账号进度、验证提示和平台回执。需要登录时，在该账号的发布明细点「登录并继续发布」，扫码并在手机上确认。账号管理中的「重新登录」只更新该账号的连接状态。异常中断或官网没有明确回执时，前往对应账号的创作者中心核对。

官方登录窗口由 Harness 打开，运营在窗口里扫码或完成平台验证，然后回到「账号管理」点「确认账号」。需要在工作台查看二维码时可点「查看扫码画面」。每个账号独立保存浏览器会话。

## 安装与启动

已配置此插件的源码桌面开发版可从 Harness 根目录启动：

```sh
corepack pnpm start:desktop
```

在新设备上，管理员先准备插件依赖及 Chromium。安装版使用 Desktop 自带的 `dsh` 管理 `desktop` profile。首次打开桌面端并完全退出后，可运行 `dsh plugin --profile desktop add -w "@yingmeng/matrix-publish@link:/absolute/path/to/yingmeng-harness/plugins/matrix-publish"`，再从插件管理启用「矩阵发布」。源码开发版使用独立的 `apps/desktop/.desktop-dev/home`。每位运营从已配置的桌面端进入工作台即可。

### Web profile

在 Harness 仓库根目录准备插件依赖和浏览器。首次创建 Web profile 后，使用当前系统的插件绝对路径安装链接包。

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm --filter @yingmeng/matrix-publish exec playwright install chromium
corepack pnpm dsh --profile matrix-preview --from-default-profile web --dump-config
corepack pnpm dsh plugin --profile matrix-preview add -w "@yingmeng/matrix-publish@link:/absolute/path/to/yingmeng-harness/plugins/matrix-publish"
corepack pnpm dsh --profile matrix-preview --port 12876
```

Windows 的链接路径可写成 `link:E:/webyingmeng/yingmeng-harness/plugins/matrix-publish`。已有 profile 可直接执行启动命令。Host 打开带认证信息的浏览器页面。数据库和账号会话归当前 Harness profile 的 `yingmeng-matrix/live` 目录所有。原型的演练数据保留在原目录。影萌官网执行代码与图标已随插件收录，授权见 `aitoearn/LICENSE`。

当前接入四个平台的公开即时投稿。官网须对所选账号开放对应的图文或视频入口。每篇稿件支持最多 9 张图片或 1 个视频，可选视频封面。小红书素材总量上限为 48 MiB，其他平台为 45 MiB。账号和素材以当前 Harness profile 为单位管理。
