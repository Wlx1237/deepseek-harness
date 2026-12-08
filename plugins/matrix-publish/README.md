# 矩阵发布

运营在 Harness 侧栏打开「矩阵发布」。账号管理沿用影萌频道侧栏、空间列表、添加频道和独立登录窗口。批量发布接收已有图文、视频、封面和文案，按每篇素材选择的账号分发。

## 操作

1. 在「账号管理」中直接选择小红书、快手、抖音或微信视频号。也可以先创建空间，在空间右侧点「添加频道」。在官网完成登录并回到面板确认，核对后的平台身份会出现在所选空间。重复添加即可连接同平台的其他账号。
2. 在「批量发布」上传已有素材，逐条选择账号并预览。确认页显示平台、账号 UID、标题、正文和可展开的媒体预览。「确认发布」会向所选账号正式投稿。
3. 在「批次记录」查看逐账号进度、验证提示和平台回执。需要登录时，重新登录原账号后继续排队。异常中断或官网没有明确回执时，前往对应账号的创作者中心核对。

官方登录浏览器运行在 Harness 主机的图形会话中。面板可显示官网画面用于扫码，验证码和其他交互在该主机的官网窗口完成。每个账号独立保存浏览器会话。运营使用同一 Harness 面板即可操作。

## 安装与启动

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
