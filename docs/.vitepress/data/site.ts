/**
 * 产品事实的唯一来源，只放与界面语言无关的内容：版本号、链接、实测数值。
 * 文字一律放 `data/copy/<lang>.ts`，演示台的几何与色值在 `data/demo.ts`。
 * 数据出处：airsnip-site-spec.md 第 2 节（作者实测，目标机型无独显）。
 */

export interface StatFact {
  /** 文案层 `copy.stats` 的键 */
  key: string
  /** 用于 CountUp 的原始字符串，保留原始小数位 */
  value: string
  /** 与语言无关的单位；需要本地化的单位在文案层覆盖（如「ms / 帧」） */
  unit: string
}

export interface ToolFact {
  /** 默认按键：'1'–'9' / '0'，水印为 'W' */
  key: string
  /** 演示台图标文件名，取自软件仓库 assets/icons/ui/toolbar/<icon>.svg；也是文案层 `copy.tools` 的键 */
  icon: string
}

export interface ReleaseChange {
  /** 卡片图标，由组件映射为内联 svg */
  icon:
    | 'update'
    | 'keyboard'
    | 'longshot'
    | 'mirror'
    | 'toggle'
    | 'size'
    | 'trash'
    | 'target'
    | 'window'
    | 'move'
    | 'undo'
    | 'mouse'
    | 'tooltip'
    | 'hdr'
    | 'number'
    | 'palette'
    | 'clipboard'
    | 'shapes'
    | 'layout'
    | 'language'
    | 'shield'
    | 'link'
    | 'watermark'
    | 'speed'
  title: string
  body: string
}

export interface ScreenshotFact {
  /** 文案层 `copy.screenshots` 的键 */
  id: 'overlay' | 'general' | 'toolbar' | 'shortcuts' | 'save' | 'appearance' | 'about'
  src: string
  width: number
  height: number
}

export const REPO_URL = 'https://github.com/bd-dxg/airsnip'
export const RELEASES_URL = `${REPO_URL}/releases`
export const ISSUES_URL = `${REPO_URL}/issues`
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`
export const THIRD_PARTY_URL = `${REPO_URL}/blob/main/THIRD-PARTY.md`
export const PERF_URL = `${REPO_URL}/blob/main/docs/perf-m5.md`

// 由作者维护：改这里即可让三语页面的下载地址与版本号同步更新
export const VERSION = 'v1.2.0'

/** 当前版本的 Release 页面，用于「完整更新日志」 */
export const RELEASE_URL = `${RELEASES_URL}/tag/${VERSION}`

const ASSET_NAME = `airsnip-${VERSION}-win-x64.zip`

/** GitHub 官方下载地址 */
export const DOWNLOAD_URL = `${REPO_URL}/releases/download/${VERSION}/${ASSET_NAME}`

/** 国内加速站前缀（只做转发，文件与 GitHub 上的完全一致；与 danmu-site 用同一个镜像） */
export const MIRROR_PREFIX = 'https://v4.gh-proxy.org/'

/** 走加速站的下载地址 */
export const DOWNLOAD_MIRROR_URL = `${MIRROR_PREFIX}${DOWNLOAD_URL}`

/** 下载卡片里与语言无关的部分（「绿色免安装」等文字在文案层） */
export const downloadInfo = {
  platform: 'Windows x64',
  packageSize: '1.05 MB',
  license: 'GPL-3.0-only',
} as const

export const stats: StatFact[] = [
  { key: 'fileSize', value: '1.92', unit: 'MB' },
  { key: 'packageSize', value: '1.05', unit: 'MB' },
  { key: 'idleMemory', value: '3.8', unit: 'MB' },
  { key: 'idleCpu', value: '0.00', unit: '%' },
  { key: 'hotkey', value: '124', unit: 'ms' },
  { key: 'redraw', value: '4.6', unit: 'ms' },
]

export const tools: ToolFact[] = [
  { key: '1', icon: 'rect' },
  { key: '2', icon: 'arrow' },
  { key: '3', icon: 'text' },
  { key: '4', icon: 'blur' },
  { key: '5', icon: 'highlight' },
  { key: '6', icon: 'glow' },
  { key: '7', icon: 'number' },
  { key: '8', icon: 'line' },
  { key: '9', icon: 'ellipse' },
  { key: '0', icon: 'freehand' },
  { key: 'W', icon: 'watermark' },
]

export const screenshots: ScreenshotFact[] = [
  { id: 'overlay', src: '/images/hero.webp', width: 1329, height: 692 },
  { id: 'general', src: '/images/general.webp', width: 722, height: 584 },
  { id: 'toolbar', src: '/images/toolbar.webp', width: 722, height: 552 },
  { id: 'shortcuts', src: '/images/shortcuts.webp', width: 722, height: 552 },
  { id: 'save', src: '/images/save.webp', width: 722, height: 552 },
  { id: 'appearance', src: '/images/appearance.webp', width: 722, height: 552 },
  { id: 'about', src: '/images/about.webp', width: 722, height: 584 },
]

/** 演示台参数在 demo.ts，这里转发导出，组件仍从 data/site 取数 */
export { demo } from './demo'