/** 简体中文文案（源语言）：首页区块、下载卡片与演示台。 */
import type { SiteCopy } from '../types'

export const description =
  '不到 2 MB 的 Windows 截图标注工具（Rust，纯 CPU 渲染，待机 0% CPU）'

export const siteTitle = 'AirSnip 轻截'

export const release: SiteCopy['release'] = {
  title: '这次更新了什么',
  latest: '最新',
  changes: [
    {
      icon: 'update',
      title: '后台静默自动更新',
      body: '「设置 → 关于」原来的更新开关换成三档：后台静默更新（默认）、仅检查并提示、关闭。静默模式下启动照常查新版本，有就在后台下载、验签，等你主动退出或下次启动时换上去——不会在截图、标注、贴图时打断你；下载或验签失败就静默放弃，不留弹窗。旧配置的选择会自动折算过去。',
    },
    {
      icon: 'toggle',
      title: '屏幕吸色可以关掉了',
      body: '设置 → 通用 页多了一行「屏幕吸色」，关掉之后鼠标旁那块取色浮层不再出现，C 复制、Shift 切格式、方向键微调采样点也一并失效。默认仍开着，老用户升级后不会觉得行为突然变了。',
    },
    {
      icon: 'layout',
      title: '多屏时工具栏与托盘菜单不再跨屏乱跑',
      body: '跨屏框选时工具栏原来按整个虚拟桌面找位置，停在两屏接缝上会被切开；现在按选区所在那块显示器的工作区安置，也不压任务栏。副屏右键托盘图标、设置窗口也按光标所在的显示器定位，不再被拽回主屏。',
    },
    {
      icon: 'window',
      title: '透明穿透层不再挡住窗口吸附',
      body: '系统手写键盘、某些录屏软件会挂一块铺满整屏的透明层，以前它一开着，窗口吸附和控件级捕捉就失效，悬停哪儿都高亮整屏；现在这类完全透明、不接收鼠标的层会被跳过。顺带修好了「设置 → 通用」里首屏快捷键提示的开关永远画成关闭状态的问题。',
    },
  ],
  more: '完整更新日志',
  moreNote: '（含 SHA256 校验值）',
}

export const audiences: SiteCopy['audiences'] = [
  { title: '经常截图写文档、提 bug', description: '热键即出、标完直接粘。' },
  { title: '老机器 / 迷你主机 / 虚拟机 / 远程桌面', description: '不靠 GPU、不吃内存、自启无感。' },
  { title: '不喜欢装东西', description: '一个 exe，删了就卸载干净。' },
  { title: '在意隐私', description: '本地处理，不上传截图、无遥测。' },
]

export const capabilities: SiteCopy['capabilities'] = [
  {
    index: '1',
    title: '一拖就成形',
    text: '矩形、椭圆、箭头、直线、手绘：按住拖一下就成，箭头还能拽成 S 形曲线。',
    keys: '1 / 2 / 8',
    link: '在演示台按 {keys} 试试 →',
  },
  {
    index: '2',
    title: '写上去还能改',
    text: '文本、序号徽标、二次编辑：选中的对象可拖可缩，圆角、线宽当场调。',
    keys: '3 / 7 / V',
    link: '在演示台按 {keys} 试试 →',
  },
  {
    index: '3',
    title: '该糊的糊住',
    text: '高斯模糊、荧光笔、聚光灯：遮住敏感信息，又不遮住重点。',
    keys: '4 / 5 / 6',
    link: '在演示台按 {keys} 试试 →',
  },
]

export const download: SiteCopy['download'] = {
  mirrorLabel: '下载 AirSnip {version}（国内加速）',
  officialLabel: 'GitHub 官方地址',
  meta: '{platform} · {portable} · 约 {size}',
  note: '两条线路是同一个 zip：加速线路由 {host} 转发 GitHub 的文件，内容完全一致，国内直连 GitHub 打不开时用它。',
  allReleases: '在 GitHub 查看全部版本',
  portable: '绿色免安装',
}

export const sections: SiteCopy['sections'] = {
  capsTitle: '标注分三组',
  capsLead: '标注工具按用途分三组；上面的演示台都能试，正式截图时按数字键直接切。',
  statsTitle: '实测数字',
  statsLead: '以下为作者在目标机型（2560×1440、无独显）上的实测值，不同环境会有差异。',
  statsMethodLink: '查看实测方法',
  tourTitle: '产品界面',
  tourLead: '第一张是按 F1 后的覆盖层；其余是软件设置面板，自绘、跟随系统深浅色。',
  tourTabsAria: '产品界面截图',
  reasonsTitle: '为什么能这么小',
  reasons: [
    {
      title: '没有运行时',
      text: '没有 Electron / WebView / .NET 运行时；界面与标注由 Rust 直接绘制；常驻部分只做「等热键」。',
    },
    {
      title: '体积与常驻的量级',
      text: '同类工具常见自带运行时或基于 Electron，安装包数十至上百 MB、常驻内存数百 MB 量级。',
    },
    {
      title: '不靠 GPU',
      text: '纯 CPU 渲染：核显迷你主机、虚拟机、远程桌面里同样流畅。',
    },
    {
      title: '本地处理',
      text: '截图与标注全在本机完成，不上传、无遥测；只有检查新版本时会联网，可以关掉。',
    },
    {
      title: '删除即卸载',
      text: '删除 exe 即可，不写注册表；开机自启走任务计划。',
    },
  ],
  ossTitle: '开源',
  ossLicenseIntro: 'AirSnip 以',
  ossLicenseText: 'GPL-3.0-only',
  ossLicenseMid: ' 开源，源码与问题反馈都在',
  ossRepoText: 'GitHub',
  ossLicenseOutro:
    '。第三方依赖均为宽松许可证（MIT / Apache-2.0 / BSD / Zlib / IJG 等），完整清单见 ',
  ossThirdPartyText: '第三方组件声明',
  ossLicenseEnd: '。',
  ossStackIntro:
    '技术栈：Rust（edition 2024）、windows-rs、tiny-skia（矢量栅格化）、DirectWrite（文字）、GDI BitBlt（抓屏）。遇到问题可以到',
  ossIssuesText: 'Issues',
  ossStackOutro: ' 反馈。',
  downloadTitle: '下载',
  downloadFootnote: '解压即用，无需安装。启动步骤与配置位置见',
  gettingStartedText: '快速上手',
  downloadFootnoteEnd: '。',
  toolsTitle: '标注工具',
  toolsLead: '覆盖层里按数字键即切换，按键可改；选中对象后可继续移动、缩放、改色。',
  toolsFootnote:
    '曲线箭头选中后 1/3、2/3 处出现控制柄，可拖出 S 形，双击恢复直线；矩形、荧光笔、模糊、聚光灯都支持圆角。',
  audienceTitle: '适合谁',
}

export const demo: SiteCopy['demo'] = {
  noticeBefore: '软件里按',
  noticeMiddle: '就能直接切换这十个工具（快捷键可在设置里改，水印是',
  noticeAfter: '）；这里也能按，只是简化演示，不代表全部功能。',
  stageAria: '标注演示台：按 1–9 或 0 切换工具，V 切回移动，Esc 取消选中',
  inkAria: '标注演示区',
  radiusAria: '圆角半径',
  badgeToggleAria: '切换徽标形态',
  badgeMenu: { num: '数字', check: '对勾', cross: '叉号' },
  textInputAria: '标注文字',
  themeGroupAria: '演示软件主题',
  themeLight: '浅色',
  themeDark: '深色',
  replay: '重播演示',
  clear: '清空',
  pointer: {
    widthTitle: '在这条边上滚滚轮',
    widthSub: '边框会变粗',
    radiusTitle: '按住往里拖',
    radiusSub: '圆角会变大',
  },
  captions: [
    '① 拖出一个矩形',
    '② 按住右上角的小圆点往里拖 → 圆角变大',
    '③ 在这条边上滚滚轮 → 边框变粗',
  ],
  hintRect:
    '拖右上角的小圆点改圆角、拖八个白方块缩放；想移动就先点最左边的「移动」再拖，在矩形上滚滚轮调线宽（按住 Ctrl 三倍步进）。右上角还能切软件的浅色 / 深色主题（软件里另有「跟随系统」）。',
  hintMove: '点任意标注选中它，拖一下整体移动；换工具继续画，画完还能拖控制点改。',
  hintToolSuffix: '，在舞台上试一试。',
  hintNarrow: '窄屏只展示效果；在电脑上用鼠标打开，就能亲手拖圆角、滚滚轮调线宽。',
  allToolsLink: '全部标注工具 →',
  toolbarAria: '标注工具栏（演示）',
  swatchAria: '色块 {n}（双击换色）',
  gradientSwatchAria: '渐变色块',
  gradientSwatchTitle: '渐变色块（双击换一套）',
  colorPanel: {
    hueAria: '色相',
    svAria: '饱和度与明度',
    quickAria: '快捷色 {hex}',
  },
  actions: {
    move: '移动',
    fill: '填充',
    line: '线型',
    undo: '撤销',
    redo: '重做',
    pin: '贴图',
    longshot: '长截图',
    copy: '复制',
    quickSave: '快存',
    save: '保存',
  },
  toolHints: {
    rect: '拖出方框，拖内侧圆点改圆角',
    arrow: '拖出箭头，拖虚线控制点弯成曲线',
    text: '点一下打字，双击再改',
    blur: '框住敏感信息，滚轮调模糊强度',
    highlight: '半透明正片叠底，不遮住文字',
    glow: '只留选区内是亮的，可叠多块',
    number: '点一下自动编号，▾ 换成勾或叉',
    line: 'Shift 吸附水平 / 垂直 / 45°',
    ellipse: 'Shift 画正圆，可填充',
    freehand: '按住随手画，按 2px 采样平滑',
  },
  status: {
    radiusStroke: '圆角 {radius}px · 线宽 {stroke}px',
    stroke: '线宽 {stroke}px',
    blur: '模糊 {radius}px · 圆角 {corner}px',
    fontSize: '字号 {size}px',
    corner: '圆角 {corner}px',
    badgeNum: '编号 {value}',
    badgeCheck: '对勾徽标',
    badgeCross: '叉号徽标',
  },
}
