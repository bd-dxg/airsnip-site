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
      icon: 'palette',
      title: '屏幕吸色，不用先截图',
      body: '截图时鼠标旁边常显准心那一点的颜色，默认 HEX，按 Shift 在 HEX / RGB / HSL 之间切，按 C 复制色值并退出。自带放大镜：中心 15 行像素按整数 8 倍放大、不插值，每格一个像素；浮层自动躲开准心，切到矩形、箭头之类的工具就消失。',
    },
    {
      icon: 'window',
      title: '网页里的按钮也能直接吸附',
      body: '鼠标停在网页的按钮、输入框、卡片上，选区直接吸到那个元素，不用手动对边。这版修掉了「浏览器里永远只能吸到整块内容区」：Chrome 现在能钻十几层，最深能到 232×42 这样一个按钮的尺寸；滚轮上滚退一层、下滚进一层。',
    },
    {
      icon: 'keyboard',
      title: '首屏列出此刻真能按的键',
      body: '按下截图键、还没开始框选时，屏幕左下角列出全屏、上次区域、滚轮切吸附层级、再次截图、退出这几个键。键名读配置，改键后提示跟着变；鼠标压上去自动隐藏，一开始框选就消失。设置里可以关掉。',
    },
    {
      icon: 'layout',
      title: '拖选区时工具栏让位，角上的控制柄也能斜着拉',
      body: '拖选区、拖八向手柄、平移选区期间整条工具栏不绘制，松手立刻回来——拖拽时要盯着选区边缘对位置，工具栏正好在那儿挡着。另外修好了右上角与左下角的控制柄：这两个角的斜向拖动以前不生效。',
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
