# 官网自动同步任务（由 Dagu 工作流 airsnip-site-release-sync 调用）

你在官网仓库 `D:\code\front-end\airsnip-site` 工作（外层脚本已切到同步分支，工作区是干净的）。你要把官网同步到 AirSnip 最新正式发布 **{{TAG}}**（当前站点版本是 {{PREV}}，发布仓库 `bd-dxg/airsnip`）。全程非交互自动执行：不要提问、不要等待确认、不要停下来征求意见。

## 必读

1. 读仓库根目录 `AGENTS.md` 与 `airsnip-site-spec.md` 中「发版」「约定」「文案红线」「术语」相关章节，遵守里面的红线与说法。
2. 读 `docs/.vitepress/data/site.ts` 与 `docs/.vitepress/data/copy/types.ts`。
3. 取本次 Release 说明与资产体积：

```powershell
gh release view {{TAG}} -R bd-dxg/airsnip --json body,assets
```

- 体积口径：`zip` 资产字节数 ÷ 1048576，四舍五入保留两位小数 = 下载包体积；`exe` 资产字节数 ÷ 1048576，四舍五入保留两位小数 = 单文件体积（与 README TODO 的口径一致）。
- 工作流已按上述口径算好：zip {{ZIP_BYTES}} 字节 → 下载包 **{{NEW_PKG}} MB**；exe {{EXE_BYTES}} 字节 → 单文件 **{{NEW_FILE}} MB**。直接以这两个数为准；如想核对，可用 gh 输出自己重算，但不要换口径。

## 必须完成

1. `docs/.vitepress/data/site.ts`
   - `VERSION` 改成 `{{TAG}}`
   - `downloadInfo.packageSize` 改成新的下载包体积
   - `stats` 里 `fileSize` 的 `value` 改成新的单文件体积、`packageSize` 的 `value` 改成新的下载包体积（`unit` 仍是 MB）
2. `docs/.vitepress/data/copy/zh/home.ts`、`en/home.ts`、`ja/home.ts` 的 `release.changes`
   - 每份正好 4 条卡片（宽屏 2×2，不留孤卡）
   - 从 release body 的「新增」「修复」里挑 4 条用户最能感知的变化，沿用现有口吻（讲清行为与边界，不夸大）
   - `icon` 只能从 `site.ts` 的 `ReleaseChange['icon']` 联合类型里选已有图标，不新增图标名
   - 三语内容一一对应，术语按软件仓库 `src/i18n`（覆盖层 overlay / オーバーレイ、贴图 pin / ピン留め、长截图 long shot / 縦長撮影、快存 quick save / クイック保存、荧光笔 marker / マーカー、序号 number badge / 連番バッジ、手绘 freehand / フリーハンド）
   - 不编造 release body 没写的事实
3. 三语文档里的体积与版本号（搜旧数字全改）
   - `docs/index.md`、`docs/en/index.md`、`docs/ja/index.md`：frontmatter description 与 hero tagline 里的单文件体积（「不到 2 MB」若仍然成立可保留）
   - `docs/about/performance.md` 与 `en`、`ja` 两份：description、表格「单文件体积 / 下载包」两行、脚注「体积取自 {{PREV}} 发布包」改成 `{{TAG}}`
   - `docs/download.md`、`en/download.md`、`ja/download.md`：description 里的约 X MB
   - `docs/guide/getting-started.md`、en、ja：正文里的约 X MB（有版本号也一并更新）
   - `README.md`：版本示例与 TODO 第 1 条体积口径记录同步到 `{{TAG}}`
   - 自己用 rg 搜一遍旧版本号与旧体积数字（例如 `rg '{{PREV}}|{{OLD_FILE}}|{{OLD_PKG}}' docs README.md`），确保页面正文没有漏改
4. 不要改 `docs/guide/features.md` 等功能文档（本次自动同步只覆盖版本、体积、更新卡片与三语数字），不要改演示台组件/几何/色值/截图/样式等无关内容，不要新增依赖或改 `package.json`。

## 验证（必须实际跑）

- `pnpm exec tsc --noEmit` 零错误
- `pnpm build` 零错误零警告
- 改完后按全局规则读 `C:\Users\bddxg\.agents\skills\code-review-expert\SKILL.md`，对本次 `git diff` 做一遍审查并处理发现的问题（不得跳过）
- 检查 `git status --short`，不要留下临时文件、调试日志或被注释掉的废代码

## 不要做

- 不要执行 `git commit` / `git push` / 切换或新建分支 / 开 PR（外层脚本负责提交、合并和推送）
- 不要停等用户确认

最后用中文输出简短汇报：改了哪些文件、四条卡片标题、新的单文件与下载包体积、tsc/build 验证结果。
