# Easel 工作台入口

在 yingmeng-harness 侧栏打开 Easel，即可进入技能库、内容库、账号和画像。四个链接在浏览器打开 Easel 自己的业务页面；作品、平台登录状态和画像仍保存在 Easel。此版本提供页面导航，Harness 的 Agent 尚无 Easel 工具。

## 首次安装

在 Easel 源码目录应用同目录的 easel-navigation.patch（基于上游 011e10d），然后重新构建前端。已应用补丁的检出只需要构建一次。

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

在侧栏选择 Easel。默认地址为 http://127.0.0.1:7860/，可以在插件面板填写实际地址并保存。地址保存在当前浏览器中；从其他设备使用时填写该设备可访问的 Easel 地址。

## 独立使用和卸载

直接打开 Easel 工作台根地址即可独立使用。在 Harness 的插件页停用此插件可撤下侧栏入口。要从 Web profile 移除本地链接：

```powershell
corepack pnpm dsh plugin --profile web remove -w @yingmeng/easel
```
