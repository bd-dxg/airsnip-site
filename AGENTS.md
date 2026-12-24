# 项目说明

airsnip-site：AirSnip（轻截）的产品官网 + 文档站，简体中文 / English / 日本語 三语。VitePress，产品事实集中在 `docs/.vitepress/data/site.ts`，文案在 `docs/.vitepress/data/copy/<lang>/`，组件与页面只取数、不写死数字或文字。

需求与事实的唯一依据是 `airsnip-site-spec.md`；本文只写**怎么改、怎么发**。

## 常用命令

```powershell
pnpm dev              # 本地预览
pnpm build            # 构建到 docs/.vitepress/dist（推 main 由 CI 自动构建部署）
pnpm exec tsc --noEmit # 类型检查（strict）
```

没有测试，`pnpm build` 零错误零警告 + `tsc --noEmit` 零错误即视为验证通过。

> `pnpm preview` 启动时会缓存产物目录清单：重新 build 后必须重启 preview，否则新的带哈希资源会 404。

## 发版：必须改的地方

**自动同步**：正常发版不用手工改站点——发版打完 tag 后，由发版会话把该 tag 的「发布」工作流 run id 交给 Dagu 工作流 `airsnip-site-release-sync`（`params={run_id:"..."}`）；Dagu 用 `gh run watch` 等它跑完，确认是 tag 触发的「发布」工作流且结论为 success（预发布跳过：tag 含 `-`，或 Release 的 `isPrerelease` 为 true）后调用 `scripts/release-sync.ps1 -RunId <id>`，由无头 pi 按 `scripts/release-sync-prompt.md` 改完下面 1–3 项、验下载直链，自动提交并推 `main` 触发部署。手动补跑已成功的版本：`pwsh -NoProfile -File scripts\release-sync.ps1 -Tag vX.Y.Z`。下面仍是自动与人工共用的口径。

**核心坑：`.md` 文件顶部的 frontmatter 是 YAML，构建时不执行 JS。** 写 `link: ${VERSION}` 会原样输出成字符串。只有 `.vue` 文件和 `.md` 里的 `<script setup>` 能读变量——本项目已把版本号收在数据层，所以只有下面几处：

1. `docs/.vitepress/data/site.ts` 的 `VERSION`
   → 自动带动下载按钮文字、官方直链、加速直链，不用手改
2. 同文件的 `ASSET_NAME` 模板（`airsnip-${VERSION}-win-x64.zip`）：上游改了资产命名就要同步这一行
3. 体积有变化时：`site.ts` 里 `downloadInfo.packageSize` 与 `stats` 的 `fileSize` / `packageSize` 两项 `value`（三语言文字层不用动，数值只存这里）
4. 官网域名：`config.mts` 从环境变量读 `SITE_URL`（未设置时不生成 `sitemap.xml`、`og:url` 与 robots 的 sitemap 行），实际值写在 `.github/workflows/deploy.yml` 的 `SITE_URL` 与 `TARGET`

第 1 步改完，用下面这条各验一次，**两个都返回 200 且 `Content-Length` 一致**才算对：

```powershell
$asset = 'https://github.com/bd-dxg/airsnip/releases/download/v0.14.0/airsnip-v0.14.0-win-x64.zip'
curl.exe -sIL -o NUL -w "%{http_code} %{size_download}`n" $asset
curl.exe -sIL -o NUL -w "%{http_code} %{size_download}`n" "https://v4.gh-proxy.org/$asset"
```

### 下载直链格式

国内加速走 `v4.gh-proxy.org`（和 danmu-site 同一个镜像），原始 GitHub 链接直接拼在域名后面：

```text
https://v4.gh-proxy.org/https://github.com/bd-dxg/airsnip/releases/download/v0.14.0/airsnip-v0.14.0-win-x64.zip
```

注意这里的路径和文件名**都带 v**（`v0.14.0` / `airsnip-v0.14.0-win-x64.zip`），和 douyin-danmu 的 `0.2.1` 格式不一样，别照抄那边的。

`releases/latest` 只适合当「历史版本 / 所有版本」入口，不是直接下载——资产名里带版本号，`/releases/latest/download/<文件名>` 用不了。

资产名从 `https://github.com/bd-dxg/airsnip/releases/expanded_assets/<tag>` 页面能直接看到（GitHub REST API 未认证时限流，`curl -I -L` 才是验证可下载的手段）。

## 部署

- 推 `main` → Actions「部署官网」→ `pnpm build` → scp `docs/.vitepress/dist/` 到 `TARGET`
- 需要的 secrets：`PRIVATE_KEY`、`REMOTE_TXHOST`、`REMOTE_PORT`（和 danmu-site 同一台服务器，可复用同一套）
- 手动重跑：Actions 页面 Run workflow（`workflow_dispatch`）
- 回滚：revert 对应 commit 再推，CI 会用旧产物覆盖

## 约定

- 三层数据，别混：
  1. `data/site.ts` 只放与语言无关的事实——版本号、链接、实测数值、图标名、截图 `src` / 尺寸、演示台几何与色值。
  2. `data/copy/types.ts` 定义 `SiteCopy` 接口，`data/copy/<zh|en|ja>/` 各一份文案。**加文案时先补接口，三个语言文件一起补**（缺字段 TS 直接报错）。`useCopy()` 按当前 `localeIndex` 取文案，`fill()` 替换 `{name}` 占位符。
  3. `data/nav.ts` 是 VitePress 自己渲染的文字（nav / sidebar / 搜索框 / 页脚 / 404 / 分页标签），三语各一份。
- 文案红线（spec 第 15 节）：不编造用户数 / 下载量 / 评价，不点名对比竞品，不做假截图，「实测」不写成保证，不展示产品已知限制，不提旧名 `jietu`。
- **术语以软件仓库 `src/i18n` 为准**：覆盖层 overlay / オーバーレイ、贴图 pin / ピン留め、长截图 long shot / 縦長撮影、快存 quick save / クイック保存、荧光笔 marker / マーカー、序号 number badge / 連番バッジ、手绘 freehand / フリーハンド。站点不另造词，改词前先看那边怎么叫。
- 语言路径：中文在根路径（`/`、`/guide/features`），英文 `/en/`，日文 `/ja/`，页面文件是三份镜像（`docs/en/guide/features.md`、`docs/ja/...`）。组件内的站内链接用 `useLocalePrefix()` 拼前缀；Markdown 里的链接用 `./features` 这类相对路径，别写死 `/guide/...`。
- 文档页的标题 / 说明 / 表格文案都在文案层或对应语言的 `.md` 里；`<ShortcutTable>`、`<ToolShowcase>`、`<DownloadCard>` 在三种语言页面上都自动取当前语言。
- 三语页面必须同步：新增或改页面时 9 个 `.md`（index、download、guide ×4、about ×3）三份一起改，缺一语言就会出现语言切换过去 404。
- 产品事实只进 `data/site.ts`：数字、工具键位、截图元数据、链接常量、首页三块能力（`capabilities` 的 `index` / `keys`）、演示台参数（`demo` 块）。组件和 Markdown 一律从这里取数。
- **演示台只照源码复刻**（spec 第 10.1 节）：几何 / 色值 / 参数从软件仓库取并写进 `demo` 块，图标从 `assets/icons/ui/toolbar` 原样复制；渐变色标由 `gradient.rs` 的公式算出，不得手改；不要「看着像」就自己编。
- 动效：页面级只动 `transform` / `opacity`；**演示台内部是例外**（自动演示的 SVG 属性过渡、主题切换的颜色过渡、拖拽的即时位移）。不做网站深色主题；不引入 UI 框架、动画库、统计脚本、网络字体。
- 截图用英文文件名，`<img>` 带真实 `width` / `height`；首张覆盖层（`ProductTour` 标签 1）`eager`，其余 `lazy`。
- 首页分区由 `theme/Layout.vue` 的三个插槽组装：`hero-after`（演示台）、`features-before`（本次更新）、`features-after`（其余区块）；`index.md` 不再声明 `features`。文档页需要数据驱动时用 `<script setup>` 局部引入组件。
- 窄屏（≤767px）演示台是静态成品帧：不播演示、不接管指针与键盘、工具栏按 320–767 分档缩放；改动这块后要跑 `%TEMP%` 下的 CDP 脚本回归（phase3 / phase4 / 渐变 / 取色面板）。用 CDP 验证时 Chrome 必须可见（`--headless=new` 或正常窗口），最小化窗口下 `document.visibilityState` 是 `hidden`，IntersectionObserver 不触发、自动演示不跑，截图会误判成「区块空白」。
- 直接提交 `main`（CI 自动部署），不开 PR。commit 标题 `<emoji> <中文短语>`：🎉 初始化、✨ 新增、🐛 修复、♻️ 重构、🔧 配置、📝 文档、🚀 版本号与发布、🔒 安全；正文写清为什么改、影响哪几处。
- 不提交 `node_modules/`、`docs/.vitepress/dist|cache/`、`*.log`、`.planning/`（`.gitignore` 已配）。
