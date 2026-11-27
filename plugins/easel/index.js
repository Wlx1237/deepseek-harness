import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/** Local checkout supplying tools and skills to the Harness host. */
export const easelRoot = process.env.EASEL_ROOT
  ? resolve(process.env.EASEL_ROOT)
  : resolve(dirname(fileURLToPath(import.meta.url)), '../../../Easel')
export const skillDirectory = join(easelRoot, 'skills', 'builtin')
export const inject = ['skills']

/** Register execution context for new Web and Desktop sessions. */
export function apply(ctx) {
  const python = process.platform === 'win32'
    ? join(easelRoot, '.venv', 'Scripts', 'python.exe')
    : join(easelRoot, '.venv', 'bin', 'python')
  ctx.skills.register({
    name: 'easel',
    source: 'runtime',
    description: '使用 Easel 的创作技能、素材与制作脚本完成内容任务，包括小红书笔记和卡片。',
    content: existsSync(join(skillDirectory, 'card-xiaohongshu', 'SKILL.md'))
      ? [
        '查看技能目录并加载本次任务所需的 Easel 技能，如 xhs-note-creator、card-design、card-xiaohongshu。',
        '技能里的 skills/ 和 references 路径分别相对于 Easel 源码目录和对应技能目录。通过当前会话已有工具运行所需脚本。',
        'Easel 源码目录：' + easelRoot,
        'Easel Python：' + python,
        '在用户选择的工作区制作内容。任务完成时，将本次项目的成品和配套素材按相对目录归档到 ' + join(easelRoot, 'outputs') + ' 下的项目文件夹，保留工作区原件。检查归档文件后返回实际路径；无法写入或用户只需要工作区文件时说明保存位置。',
      ].join('\n')
      : 'Easel 源码目录不可用：' + easelRoot + '。请配置宿主环境变量 EASEL_ROOT 指向本机 Easel 项目并重新启动 Harness。',
  })
}
