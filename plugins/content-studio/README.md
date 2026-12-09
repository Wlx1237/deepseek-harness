# 内容生成

在桌面侧栏打开「内容生成」，进入灵感画布。从「助手」发送消息构思方案，再点「生成作品」。支持图文草稿、视频草稿、图片和视频。任务卡和画布显示实际生成状态，入库后可预览图片、播放视频并查看标题、正文和话题。在作品详情点「编辑作品」可修改标题和正文，保存后发布端会读取修改后的内容。素材库可以按类型或关键词查找已生成的作品。

与「矩阵发布」使用同一 Harness profile 时，生成结果自动出现在发布素材库。可以单独启用内容生成，以后启用矩阵发布时也可以读取这些作品。两边读取相同的媒体文件和作品编号。

在灵感画布中央写下想法，按回车即可带入助手。使用百炼时，点助手输入框的「＋」可以添加一张 JPG、PNG 或 WebP 参考图（最多 8 MiB），也支持粘贴和拖入。点发送可以看图讨论，点「生成作品」会将参考图用于图文、图片或视频首帧。发送前可以移除图片，对话后可继续用同一张图生成。参考图保存在当前 profile，生成后的作品进入共享素材库。

## 安装

在 Harness 仓库根目录执行 `corepack pnpm install --frozen-lockfile`。在桌面「插件 → 添加插件」输入本机 `plugins/content-studio` 的绝对目录，安装后点击「立即启用」。

## 生成服务

文案与对话遵循原项目的 `AGENT_DEFAULT_MODEL`，默认 `qwen-plus`。图片使用 `qwen-image-2.0`，视频使用 `wan2.6-t2v`。管理员可将 `YM_AGENT_ENV_FILE` 指向影萌工作区的 `.env.agent`，也可在当前 profile 的 `yingmeng-matrix/live/model-source.json` 中用 `agentEnvFile` 指定同一文件的绝对路径。Host 读取百炼凭据并仅向百炼官方接口发起认证请求。独立安装可以设置 `YM_DASHSCOPE_API_KEY` 或在「内容生成 → 插件设置」连接服务或更换密钥。手动输入的 Key 在当前 Host 内存中使用。

已部署 AiToEarn 草稿服务的团队可以显式设置以下参数，使用该服务的生成任务接口和模型目录。

带参考图的对话和草稿文案使用百炼 `qwen3-vl-plus`，图片沿用 `qwen-image-2.0`，首帧视频使用 `wan2.6-i2v`。自建 AiToEarn 草稿接口在此插件中支持文字创作，助手会按服务能力显示参考图入口。

| 变量 | 用途 |
| --- | --- |
| `YM_CONTENT_API_URL` | AiToEarn 或影萌部署的 API 根地址。中国版使用 `https://aitoearn.cn/api`，国际版使用 `https://aitoearn.ai/api`，自建版填写其对外 API 根地址。 |
| `YM_CONTENT_API_KEY` | 对应部署签发的 AiToEarn API Key。Host 用它调用原项目的 `ai/draft-generation` 接口。 |
| `YM_CONTENT_MEDIA_ORIGINS` | 自建对象存储或其他 CDN 的完整来源，以逗号分隔，例如 `https://media.example.com`。默认允许 API 同源及当前 AiToEarn 环境的 HTTPS 子域名。 |

生成服务和素材来源支持 HTTPS，本机回环地址也支持 HTTP。Windows 和 macOS 桌面应用都从启动进程继承这些变量。
