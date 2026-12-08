# 矩阵发布

这个插件在 Harness 中提供一个运营侧的多账号发布面板。首版只包含小红书矩阵发布流程。

## 当前试验范围

- 将一篇图文或视频分配给多个小红书账号。
- 在确认页逐个查看标题、正文、账号和任务状态。
- `YINGMENG_MATRIX_MODE=trial` 使用两个示例账号演练完整队列，不访问小红书，也不发送作品。
- `YINGMENG_MATRIX_MODE=live` 使用影萌小红书 Profile 和投稿函数。运行前需要配置可用的影萌前端源码、Chromium 和已登录的执行环境。

## 启动试验

先将插件链接到一个独立的 Web profile：

```powershell
corepack pnpm dsh --profile matrix-preview --from-default-profile web --dump-config
corepack pnpm dsh plugin --profile matrix-preview add -w "@yingmeng/matrix-publish@link:E:/webyingmeng/yingmeng-harness/plugins/matrix-publish"
```

在 Harness 仓库根目录执行：

```powershell
$env:YINGMENG_MATRIX_MODE = 'trial'
corepack pnpm dsh --profile matrix-preview --port 12876 --no-open
```

打开终端打印的地址，在侧栏选择「矩阵发布」。试验数据保存在当前 profile 目录的 `yingmeng-matrix/trial` 下。删除该目录可以清空本机的演练批次。

## 设计边界

Harness 只保存运营确认的计划和任务状态。实际的小红书账号会话由执行机的独立 Chromium Profile 持有。发布提交后没有可靠作品回执时，任务会进入人工核对状态，不会因为网络重试自动重复提交。

当前面板是最小可运行原型，真实环境还需要接入公司矩阵服务的账号权限、任务认领、素材存储和登录交互视图。不要把 `live` 模式直接交给运营使用。
