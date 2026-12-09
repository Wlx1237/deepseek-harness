# 矩阵发布

运营在 Harness 桌面端侧栏打开「矩阵发布」，即可上传已有图文、视频和封面，管理平台账号，查看每次发布的结果。

## 操作

1. 在「账号管理」中直接选择小红书、快手、抖音或微信视频号。也可以先创建空间，在空间右侧点「添加频道」。在官网完成登录并回到面板确认，核对后的平台身份会出现在所选空间。重复添加即可连接同平台的其他账号。
2. 在「发布工作台」上传素材。「一键发布」一次选择一篇，可勾选多个账号。「批量发布」可勾选多篇，分别指定账号。每篇至少选择一个账号，每批最多 100 项，一篇素材发往一个账号计一项。
   点击「预览分配」核对标题、正文、媒体、平台和账号 UID。点击「确认发布」后，任务进入正式投稿队列。
3. 在「批次记录」查看逐账号进度、验证提示和平台回执。需要登录时，重新登录原账号后继续排队。异常中断或官网没有明确回执时，前往对应账号的创作者中心核对。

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
