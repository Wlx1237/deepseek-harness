# 创作工作台

在 Web 或桌面版的侧栏打开「创作工作台」，可在当前窗口切换技能库、内容库、账号和画像。页面由运行中的 Easel 服务提供；作品、平台登录状态和画像由 Easel 管理。

业务标签右侧的太阳或月亮按钮切换 Easel 的日夜主题。「设置」打开 Easel 的模型通道和环境配置。Harness 会话使用会话中选择的模型；运行需要生图、配音等服务的 Easel 技能时，按需配置对应通道。

内容库读取 Easel 服务的 `outputs/<项目名>/`。本机的 `/easel` 制作指引要求在完成后归档本次成品与配套素材；普通会话工作区里的文件需要归档后才能在内容库刷新查看。远程工作台需要将文件归档到运行该服务的机器。

在「新会话」选择工作区，然后发送 `/easel 把这段文案做成三张小红书卡片` 并附上文案。也可以使用 `/card-xiaohongshu` 直接指定技能。Harness 通过内置 skill 工具读取 Easel 的技能说明，并根据各项任务使用会话已有工具。依赖、模型配置和工作区权限会影响具体任务能否完成。

技能目录默认位于 Harness 仓库旁边的 Easel 检出。使用其他目录时，在启动 Harness 的环境中把 EASEL_ROOT 设置为 Easel 项目绝对路径。面板中的工作台地址只用于显示业务页面，技能目录由宿主读取。

## 首次安装

在干净的 Easel 011e10d 源码目录应用 easel-navigation.patch，然后重新构建前端。已包含内嵌视图的检出直接构建即可。

```powershell
git apply E:/webyingmeng/yingmeng-harness/plugins/easel/easel-navigation.patch
npm --prefix web/frontend run build
.\.venv\Scripts\easel.exe web
```

在 Harness 仓库根目录执行以下命令，将插件链接到当前用户的 Web profile，然后启动工作台：

```powershell
$plugin = (Resolve-Path plugins/easel).Path.Replace('\', '/')
corepack pnpm dsh plugin --profile web add -w "@yingmeng/easel@link:$plugin"
corepack pnpm run start:web
```

在侧栏选择「创作工作台」。插件连接当前浏览器此前保存的工作台地址，默认连接 http://127.0.0.1:7860/。

Desktop 有独立的插件配置。使用安装版时，初始化桌面 profile 并完全退出应用后，可用 Desktop 自带的 dsh 命令将同一包安装到 desktop profile。本地源码桌面开发版使用其独立开发 home，重新打开开发版可加载该 profile 已安装的插件。

## 独立使用和卸载

直接打开 Easel 工作台根地址即可独立使用。在 Harness 的插件页停用此插件可撤下侧栏入口。要从 Web profile 移除本地链接：

```powershell
corepack pnpm dsh plugin --profile web remove -w @yingmeng/easel
```
