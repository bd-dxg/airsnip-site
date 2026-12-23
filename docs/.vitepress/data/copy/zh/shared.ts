/** 简体中文文案（源语言）：文档页共用的数据表。数字与图标在 data/site.ts。 */
import type { SiteCopy } from '../types'

export const stats: SiteCopy['stats'] = {
  fileSize: { label: '单文件体积', note: '一个 exe 就是全部' },
  packageSize: { label: '下载包', note: 'zip，含文档与许可证' },
  idleMemory: {
    label: '待机内存',
    note: '截图一次后的 Private Working Set，冷启动 2.3 MB',
  },
  idleCpu: { label: '待机 CPU', note: '事件驱动，无定时轮询' },
  hotkey: { label: '热键 → 可用画面', note: '2560×1440：全屏抓取 + 暗化 + 覆盖层就绪' },
  redraw: { label: '拖框重绘', unit: 'ms / 帧', note: '60 FPS 红线 16.7 ms，约 3 倍余量' },
}

export const statsFootnote =
  '截图会话期间按屏幕大小临时分配位图（1440p 约 15 MB），退出覆盖层立即释放。'

export const tools: SiteCopy['tools'] = {
  rect: {
    name: '矩形',
    description: '描边颜色（含渐变）、线型、线宽、填充、圆角。',
  },
  arrow: {
    name: '箭头',
    description: '直线或曲线（三次贝塞尔），头部随线宽缩放；Shift 吸附水平 / 垂直 / 45°。',
  },
  text: {
    name: '文本',
    description: '中文输入法、系统全部字体、粗体 / 斜体、字号，双击再编辑。',
  },
  blur: { name: '高斯模糊', description: '拖动区域即模糊，强度滚轮可调。' },
  highlight: {
    name: '荧光笔',
    description: '正片叠底半透明色块，不遮挡底图文字。',
  },
  glow: {
    name: '聚光灯',
    description: '选区内整体暗化、绘制区域恢复原亮，可叠加多块。',
  },
  number: {
    name: '序号',
    description:
      '徽标：点一下落下编号并自动 +1，双击改数字、后续从改后的值继续 +1；格子右下角 ▾ 切换数字 / 对勾 / 叉号，符号不占编号。',
  },
  line: {
    name: '直线',
    description: '按住 Shift 吸附水平 / 垂直 / 45°，只有头尾两个端点手柄。',
  },
  ellipse: {
    name: '椭圆',
    description: '按住 Shift 画正圆，与矩形共用填充开关。',
  },
  freehand: {
    name: '手绘',
    description: '按 2px 最小步距采样点列，二次贝塞尔平滑，命中按折线距离判定。',
  },
  watermark: {
    name: '水印',
    description:
      '文字或图片，单个或平铺；拖框即尺寸，拖框顶边外的弧形手柄旋转，第二行滑杆调透明度与间距。',
  },
}

export const shortcuts: SiteCopy['shortcuts'] = [
  // 覆盖层
  {
    keys: ['Enter'],
    action: '复制到剪贴板并退出（Ctrl+C、选区内双击同效；双击的动作可在设置里改成贴图）',
    scope: 'overlay',
  },
  { keys: ['Ctrl', 'S'], action: '另存为（PNG / JPEG / WebP），可改键', scope: 'overlay' },
  {
    keys: ['Alt', 'S'],
    action: '快速保存：按保存路径模板直接落盘、不弹对话框，点存完的提示可定位到文件',
    scope: 'overlay',
  },
  {
    keys: ['F'],
    action: '没有选区时选中光标所在显示器的整屏（含任务栏）；已有选区时不生效',
    scope: 'overlay',
  },
  {
    keys: ['R'],
    action: '没有选区时复用本次运行上一次确定的选区；不自动完成',
    scope: 'overlay',
  },
  { keys: ['F3'], action: '把选区贴到屏幕', scope: 'overlay' },
  { keys: ['S'], action: '长截图（当前选区为视口）', scope: 'overlay' },
  {
    keys: ['V'],
    action:
      '回到「移动选区」态（默认键，可改）：选区内拖动平移选区、标注跟随，拖对象移动该对象',
    scope: 'overlay',
  },
  {
    keys: ['1 – 9', '0'],
    action:
      '切换工具：矩形 / 箭头 / 文本 / 模糊 / 荧光笔 / 聚光灯 / 序号 / 直线 / 椭圆 / 手绘（可改）；框选完默认是移动态，选工具后才进绘制',
    scope: 'overlay',
  },
  {
    keys: ['W'],
    action:
      '切换水印工具（可改）：拖框放文字或图片水印，第二行切换文字 / 图片、单个 / 平铺并拖滑杆调透明度与间距；框顶边外弧形手柄拖旋转，Shift 吸附 15°',
    scope: 'overlay',
  },
  { keys: ['Ctrl', 'Z'], action: '撤销（Ctrl+Y 或 Ctrl+Shift+Z 重做）', scope: 'overlay' },
  {
    keys: ['双击', '徽标'],
    action:
      '对勾 / 叉号徽标双击在两者之间切换（可撤销）；编号徽标双击进编辑框，直接输 v / √ / ✓ 或 x / × / ✕，不需要输入法',
    scope: 'overlay',
  },
  {
    keys: ['Del', 'Backspace'],
    action: '删除选中的那个标注，Ctrl+Z 一步恢复；没选中对象时不吞按键',
    scope: 'overlay',
  },
  {
    keys: ['方向键'],
    action: '微调选中对象；无选中时移动选区框（按住 Shift 每次 5px）',
    scope: 'overlay',
  },
  {
    keys: ['Shift', '拖动'],
    action: '正方形 / 箭头方向吸附 / 轴向锁定 / 等比缩放',
    scope: 'overlay',
  },
  { keys: ['空格', '拖动'], action: '移动整个选区', scope: 'overlay' },
  {
    keys: ['滚轮'],
    action: '调线宽 / 模糊强度 / 字号 / 水印字号（悬停对象或空白处）',
    scope: 'overlay',
  },
  { keys: ['Esc'], action: '取消截图', scope: 'overlay' },

  // 贴图窗口
  { keys: ['左键拖动'], action: '移动贴图', scope: 'pin' },
  { keys: ['空格'], action: '编辑贴图（右键菜单「编辑」同效）', scope: 'pin' },
  { keys: ['滚轮'], action: '缩放', scope: 'pin' },
  { keys: ['Ctrl', '滚轮'], action: '调整透明度', scope: 'pin' },
  { keys: ['双击'], action: '关闭贴图（Esc 同效）', scope: 'pin' },
  { keys: ['右键'], action: '右键菜单', scope: 'pin' },
  { keys: ['Ctrl', 'F3'], action: '边框开关', scope: 'pin' },
  { keys: ['方向键'], action: '移动贴图', scope: 'pin' },

  // 全局热键
  { keys: ['F1'], action: '截图（默认值，可在设置修改）', scope: 'global' },
  {
    keys: ['Shift', 'F1'],
    action: '再次截图（默认值）：不退出覆盖层，重新冻结屏幕再框选，上一次的覆盖层控件会一起被截入',
    scope: 'global',
  },
  { keys: ['F3'], action: '贴图（默认值，可在设置修改）', scope: 'global' },
]

export const scopeTitles: SiteCopy['scopeTitles'] = {
  overlay: '覆盖层',
  pin: '贴图窗口',
  global: '全局热键',
}

export const table: SiteCopy['table'] = {
  keys: '按键',
  action: '动作',
  caption: '快捷键',
}

export const screenshots: SiteCopy['screenshots'] = {
  overlay: {
    title: '覆盖层',
    caption: '按 F1 后的样子：屏幕冻结、框选任意区域，底部一行就是全部标注工具。',
    alt: '按 F1 后的截图覆盖层：背景整体压暗，选区框住网页内容并显示选区尺寸，屏幕底部一行标注工具栏',
  },
  general: {
    title: '通用',
    caption:
      '「通用」页：开机自启、连按两次 Esc / 右键退出两个开关，语言（跟随系统），贴图位置·截图原位置与双击选区空白·复制截图两个开关，窗口吸附、控件级捕捉（默认开），以及页脚长截图日志的「打开日志文件夹」。',
    alt: 'AirSnip 设置窗口的「通用」页，含开机自启、连按两次 Esc / 右键退出、语言（跟随系统）、贴图位置、双击选区空白、窗口吸附与控件级捕捉，以及长截图日志的打开日志文件夹按钮',
  },
  toolbar: {
    title: '工具栏',
    caption:
      '「工具栏」页：工具栏元素分组逐项显隐——工具组（移动与各标注工具）、3 个色块（2 纯色 + 1 渐变）、填充 / 线型 / 撤销 / 重做 / 字体行、贴图 / 长截图、复制 / 快存 / 保存；组头可整组全显或全隐。页脚提示：复制 / 保存藏了之后 Enter 仍复制、Ctrl+S 仍保存。',
    alt: 'AirSnip 设置窗口的「工具栏」页，工具栏元素分成五组逐项开关，含 3 个色块、线型格子与快存按钮，页脚提示隐藏后 Enter 仍复制、Ctrl+S 仍保存',
  },
  shortcuts: {
    title: '快捷键',
    caption:
      '「快捷键」页：分「截图 / 输出 / 工具」三个子页签，图中选中「工具」，列出移动 V 与各标注工具的按键，全部可改；底部「恢复默认」一键还原，并提示无修饰键会覆盖其他程序按键。',
    alt: 'AirSnip 设置窗口的「快捷键」页，分截图、输出、工具三个子页签，当前为工具页签，逐项列出移动 V 与矩形到数字键 1–0 的标注工具按键，底部有恢复默认按钮',
  },
  save: {
    title: '保存',
    caption:
      '「保存」页：保存位置、文件名模板、格式（.png）、同名文件自动加序号，下面一行实时预览最终路径；上方是「快速保存后显示通知」「同时复制到剪贴板」两个开关，底部是「打开文件夹」「变量说明」。',
    alt: 'AirSnip 设置窗口的「保存」页，含快速保存后显示通知与同时复制到剪贴板两个开关、保存位置路径、文件名模板输入框、格式下拉框 .png、同名文件自动加序号、预览路径，以及打开文件夹与变量说明按钮',
  },
  appearance: {
    title: '外观',
    caption:
      '「外观」页：跟随系统 / 浅色 / 深色三档，图中跟随系统被选中；界面缩放另有自动 / 100% / 125% / 150% / 175% / 200% 六档，图中 100% 被选中。',
    alt: 'AirSnip 设置窗口的「外观」页，跟随系统、浅色、深色三个主题单选项，以及界面缩放的自动、100%、125%、150%、175%、200% 六个档位',
  },
  about: {
    title: '关于',
    caption:
      '「关于」页：版本号与 GPL-3.0 许可，行右侧是「我要反馈」按钮；下面依次是「官网·永久免费」（airsnip.bddxg.top）、项目地址、第三方许可清单入口、版本更新（含启动时自动检查开关，图中显示已是最新），以及作者的支持项目说明与赞赏二维码（原样展示）；底部一行小字提示软件免费、第三方购买请向卖方申请退款。',
    alt: 'AirSnip 设置窗口的「关于」页，含版本号、GPL-3.0 许可、我要反馈按钮、官网·永久免费一行、项目地址、第三方许可入口、版本更新与启动时自动检查开关、支持项目二维码，以及底部软件免费提示',
  },
}
