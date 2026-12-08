/**
 * 文案层接口：一个语言的全部界面文字。
 *
 * 分工：`data/site.ts` 放与语言无关的产品事实（版本号、链接、数值、演示台几何），
 * 本目录放语言相关文案。加新文案时先在这里补字段，三个语言文件一起补，
 * TypeScript 会挡住漏翻。
 *
 * 术语以软件仓库 `src/i18n` 为准（覆盖层 overlay / 贴图 pin / 长截图 long shot /
 * 快存 quick save / 荧光笔 marker / 序号 number badge / 手绘 freehand …），站点不另造词。
 */
import type { ReleaseChange } from '../site'

export type Scope = 'overlay' | 'pin' | 'global'

export type ScreenshotId =
  | 'overlay'
  | 'general'
  | 'toolbar'
  | 'shortcuts'
  | 'save'
  | 'appearance'
  | 'about'

export interface SiteCopy {
  /** 站点 meta description */
  description: string
  /** 浏览器标题后缀、导航左上角文字 */
  siteTitle: string

  /** 实测数字：key 与 site.ts 的 stats 对应，unit 只在需要本地化时给（如「ms / 帧」） */
  stats: Record<string, { label: string; note: string; unit?: string }>
  statsFootnote: string

  /** 标注工具：key 与 site.ts 的 tools 对应 */
  tools: Record<string, { name: string; description: string }>

  shortcuts: { keys: string[]; action: string; scope: Scope }[]
  scopeTitles: Record<Scope, string>
  /** 快捷键表格的表头与无障碍标题 */
  table: { keys: string; action: string; caption: string }

  /** 产品界面截图：id 与 site.ts 的 screenshots 对应 */
  screenshots: Record<ScreenshotId, { title: string; caption: string; alt: string }>

  release: {
    title: string
    /** 徽标里的「最新」 */
    latest: string
    changes: { icon: ReleaseChange['icon']; title: string; body: string }[]
    more: string
    moreNote: string
  }

  audiences: { title: string; description: string }[]
  capabilities: { index: string; title: string; text: string; keys: string; link: string }[]

  download: {
    /** 含 {version} */
    mirrorLabel: string
    officialLabel: string
    /** 含 {platform} {portable} {size} */
    meta: string
    /** 含 {host} */
    note: string
    allReleases: string
    portable: string
  }

  sections: {
    capsTitle: string
    capsLead: string
    statsTitle: string
    statsLead: string
    statsMethodLink: string
    tourTitle: string
    tourLead: string
    tourTabsAria: string
    reasonsTitle: string
    reasons: { title: string; text: string }[]
    ossTitle: string
    ossLicenseIntro: string
    ossLicenseText: string
    ossLicenseMid: string
    ossRepoText: string
    ossLicenseOutro: string
    ossThirdPartyText: string
    /** 紧跟在第三方声明链接后的句末标点 */
    ossLicenseEnd: string
    ossStackIntro: string
    ossIssuesText: string
    ossStackOutro: string
    downloadTitle: string
    downloadFootnote: string
    gettingStartedText: string
    downloadFootnoteEnd: string
    toolsTitle: string
    toolsLead: string
    toolsFootnote: string
    audienceTitle: string
  }

  /** 首页演示台（DemoStage）的界面文字 */
  demo: {
    noticeBefore: string
    noticeMiddle: string
    noticeAfter: string
    stageAria: string
    inkAria: string
    radiusAria: string
    badgeToggleAria: string
    badgeMenu: { num: string; check: string; cross: string }
    textInputAria: string
    themeGroupAria: string
    themeLight: string
    themeDark: string
    replay: string
    clear: string
    pointer: { widthTitle: string; widthSub: string; radiusTitle: string; radiusSub: string }
    /** 自动演示的三句字幕，按顺序播放 */
    captions: [string, string, string]
    hintRect: string
    hintMove: string
    /** 工具提示后面那句，如「，在舞台上试一试。」 */
    hintToolSuffix: string
    hintNarrow: string
    allToolsLink: string
    toolbarAria: string
    /** 含 {n} */
    swatchAria: string
    gradientSwatchAria: string
    gradientSwatchTitle: string
    colorPanel: { hueAria: string; svAria: string; quickAria: string }
    /** 工具栏按钮的 title（鼠标悬停） */
    actions: Record<
      'move' | 'fill' | 'line' | 'undo' | 'redo' | 'pin' | 'longshot' | 'copy' | 'quickSave' | 'save',
      string
    >
    toolHints: Record<string, string>
    /** 选中对象时的状态行，均含占位符 */
    status: {
      radiusStroke: string
      stroke: string
      blur: string
      fontSize: string
      corner: string
      badgeNum: string
      badgeCheck: string
      badgeCross: string
    }
  }
}
