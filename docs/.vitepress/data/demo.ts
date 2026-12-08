/**
 * 首页演示台（DemoStage）的真实参数，每一项都能在软件源码里找到出处。
 * 只放几何与色值；按钮文字、提示语在文案层 `copy.demo`。
 * 改任何数字前先对一遍源码，不在组件里另写一份：
 * - 调色板：src/theme/mod.rs（`DARK`，RGBA 已换算成 CSS 写法）
 * - 工具栏几何：src/overlay/toolbar/mod.rs（各 `*_BASE` 常量）
 * - 滚轮步进与范围：src/overlay/wheel.rs
 * - 选中框、手柄、强调色：src/overlay/objedit/frame.rs
 * - 圆角控制柄：src/overlay/objedit/mod.rs（`RADIUS_GRIP_BASE` / `ARC_TO_CORNER`）
 * - 默认颜色：src/editor/palette.rs；默认线宽 / 字号：src/editor/tool.rs
 * - 箭头头部与曲线控制点：src/render/mod.rs、src/editor/mod.rs
 * - 荧光笔透明度、模糊强度：src/render/region.rs
 * - 序号徽标半径与符号：src/render/badge.rs、src/editor/number.rs
 * - 误触判据与手绘采样步距：src/overlay/pick/mod.rs、src/overlay/interaction/draft.rs
 * - Shift 约束：src/editor/transform.rs
 */
export const demo = {
  /**
   * 两套调色板，对应 src/theme/mod.rs 的 DARK / LIGHT。
   * 覆盖层工具栏取的是 `theme::palette(resolve(config.theme))`，所以软件切浅色时它就真变成浅色条。
   */
  palettes: {
    dark: {
      bg: 'rgba(32, 32, 32, 0.941)',
      border: 'rgba(255, 255, 255, 0.235)',
      icon: 'rgba(255, 255, 255, 0.922)',
      divider: 'rgba(255, 255, 255, 0.157)',
      accent: '#1a73e8',
      accentSoft: 'rgba(26, 115, 232, 0.353)',
      swatchBorder: 'rgba(0, 0, 0, 0.471)',
      rowHover: 'rgba(255, 255, 255, 0.071)',
      shadow: '0 16px 40px -16px rgba(0, 0, 0, 0.55)',
    },
    light: {
      bg: 'rgba(248, 248, 248, 0.965)',
      border: 'rgba(0, 0, 0, 0.176)',
      icon: 'rgba(40, 40, 40, 0.922)',
      divider: 'rgba(0, 0, 0, 0.098)',
      accent: '#1a73e8',
      accentSoft: 'rgba(26, 115, 232, 0.157)',
      swatchBorder: 'rgba(0, 0, 0, 0.235)',
      rowHover: 'rgba(0, 0, 0, 0.039)',
      shadow: '0 16px 40px -16px rgba(15, 23, 42, 0.42)',
    },
  },

  /** 覆盖层会把屏幕整体压暗（两种主题一致）；演示台只留一点点，多了会发闷 */
  dimmer: 'rgba(15, 23, 42, 0.08)',

  /** 舞台 viewBox：与 .as-demo__stage 的 16:10 一致，1 单位 = 1 CSS px */
  stage: { width: 1120, height: 700 },

  /** 工具栏基准几何（100% DPI 下就是屏幕像素） */
  toolbar: {
    height: 34,
    rowGap: 3,
    button: 26,
    swatch: 22,
    gap: 4,
    sep: 9,
    pad: 5,
    radius: 8,
    /** 线型格子占两格宽：要看出「段 + 隙」 */
    lineSlot: 52,
    /** 图标在按钮里的绘制边长 */
    iconSize: 18,
  },

  /** 描边类工具的默认值与滚轮范围（wheel.rs / tool.rs） */
  stroke: {
    color: '#e53935',
    defaultWidth: 4,
    minWidth: 1,
    maxWidth: 32,
    /** 滚轮一格 1px，按住 Ctrl 三倍 */
    wheelStep: 1,
    ctrlStep: 3,
    /** 命中判定放宽量：指针离对象多远内算「悬停在这个对象上」 */
    hitSlop: 8,
  },

  /** 箭头头部：长度 max(线宽 × 4, 10)，半宽 = 长度 × 0.45（render/mod.rs 的 draw_arrow） */
  arrow: { headScale: 4, headMin: 10, headHalf: 0.45 },

  /** 模糊强度范围：clamp(4, 64)，默认 16（wheel.rs / tool.rs） */
  blur: { default: 16, min: 4, max: 64 },

  /** 文字与徽标字号范围（tool.rs 的 FONT_SIZE_RANGE） */
  fontSize: { min: 10, max: 96 },

  /** 文本默认字号（tool.rs 的 DEFAULT_FONT_SIZE） */
  text: { defaultSize: 24 },

  /**
   * 序号徽标（render/badge.rs / editor/number.rs）：
   * 半径 = max(内容宽 / 2 + 字号 × 0.35, 字号 × 0.8)；
   * 对勾 / 叉号按「与单个数字等宽」估（0.6 × 字号），符号不占编号。
   */
  number: {
    defaultFontSize: 20,
    radiusK: 0.35,
    minRadiusK: 0.8,
    markStrokeK: 0.3,
    /** 比例坐标相对徽标半径（MARK_CHECK / MARK_CROSS） */
    check: [
      [-0.42, 0.02],
      [-0.12, 0.34],
      [0.44, -0.34],
    ],
    cross: [
      [
        [-0.34, -0.34],
        [0.34, 0.34],
      ],
      [
        [-0.34, 0.34],
        [0.34, -0.34],
      ],
    ],
  },

  /** 荧光笔：alpha 150/255 + 正片叠底（render/region.rs 的 HIGHLIGHT_ALPHA） */
  highlight: { alpha: 150, alphaMax: 255 },

  /**
   * 聚光灯：画了它才把覆盖层按软件的压暗程度叠上去（区域用 SVG mask 抠亮）。
   * 平时只留 `dimmer` 的 0.08，保住浅色版式；纯聚光灯在 0.08 上看不出效果。
   */
  glow: { dimmer: 'rgba(15, 23, 42, 0.45)' },

  /** 手绘采样最小间距（物理像素，draft.rs 的 FREEHAND_MIN_STEP） */
  freehand: { minStep: 2 },

  /** 误触判据：两轴位移都小于 2px 就丢弃（pick/mod.rs 的 is_degenerate） */
  degenerate: 2,

  /** 选中框与手柄（frame.rs） */
  frame: { accent: '#1a73e8', handle: 7, round: 3.5, lineWidth: 1 },

  /** 手柄命中半径（pick/mod.rs 的 PICK_RADIUS_BASE） */
  pickRadius: 6,

  /** 缩放的最小边长（objedit/mod.rs 的 MIN_SIZE） */
  minSide: 4,

  /** 圆角控制柄：内缩 14 + 0.293 × r，上限 min(宽, 高) / 2 */
  radiusGrip: { baseInset: 14, arcToCorner: 0.293 },

  /** 底图那张白色卡片的位置与尺寸（舞台 viewBox 坐标，组件按百分比摆） */
  docCard: { x: 300, y: 200, width: 520, height: 300 },

  /** 演示台的初始矩形（舞台坐标）：框住卡片里的日志区，不切到标题与 URL 行 */
  initialRect: { x: 344, y: 252, width: 432, height: 200 },

  /**
   * 演示终态，也是首帧静态帧的参数（圆角与线宽都在软件范围内）。
   * 无 JS 与窄屏就停在这一次结果上，宽屏的自动演示也收在这一帧。
   */
  staticFrame: { radius: 24, stroke: 6 },

  /** 第一行工具栏里工具之外的元素，顺序与 toolbar::layout 的组分一致 */
  actions: {
    move: { icon: 'move', hint: 'V' },
    fill: { icon: 'fill', hint: '' },
    line: { icon: 'line', hint: '' },
    undo: { icon: 'undo', hint: 'Ctrl+Z' },
    redo: { icon: 'redo', hint: 'Ctrl+Y' },
    pin: { icon: 'pin', hint: 'F3' },
    longshot: { icon: 'longshot', hint: 'S' },
    copy: { icon: 'copy', hint: 'Enter' },
    quickSave: { icon: 'quick_save', hint: 'Alt+S' },
    save: { icon: 'save', hint: 'Ctrl+S' },
  },

  /**
   * 工具栏色块：2 个纯色 + 1 个渐变（palette.rs 的 DEFAULT_COLORS / SWATCH_COUNT）。
   * 渐变按 src/editor/gradient.rs 预生成：8 个色标、色相走满 360° 且首尾闭合；
   * 色标在 OKLCH 里取（L = 0.80，黄绿再抬 0.08；C = 该亮度下色域峰值 × 0.92）。
   * 第 n 套起点色相 +45°，偶数套正序 / 奇数套反序，所以相邻两套一眼不同。
   * 色值由 oklab.rs + gradient.rs 的公式跑出来，与软件逐位一致，不要手改。
   */
  swatches: {
    solid: ['#e53935', '#fb8c00'],
    /** 取色面板的快捷色：6 列 × 2 行（palette.rs 的 QUICK，RGB 已转 hex） */
    quick: [
      '#ffffff',
      '#000000',
      '#9e9e9e',
      '#e53935',
      '#fb8c00',
      '#fdd835',
      '#43a047',
      '#00acc1',
      '#1e88e5',
      '#8e24aa',
      '#d81b60',
      '#6d4c41',
    ],
    gradientSets: [
      ['#fbb5ac', '#fccf88', '#a2eb37', '#37d9c3', '#6ccafa', '#b6b6fa', '#fa95e4', '#fbb5ac'],
      ['#fccd93', '#fbb0ae', '#fa91f4', '#afb8fa', '#57cdfa', '#38ddbb', '#bae737', '#fccd93'],
      ['#cde338', '#39e2b1', '#36d1f9', '#a8bbfa', '#ef98fa', '#fbabb1', '#fccb9b', '#cde338'],
      ['#3ae6a4', '#dcdf38', '#fcc8a0', '#fba5b5', '#e1a0fa', '#a1bdfa', '#37d3f0', '#3ae6a4'],
      ['#37d4e7', '#99c0fa', '#d6a7fa', '#fa9fb9', '#fcc5a3', '#eadb38', '#3beb92', '#37d4e7'],
      ['#90c2fa', '#37d5de', '#3cf076', '#f5d738', '#fcc1a6', '#fa9dc2', '#cdacfa', '#90c2fa'],
      ['#c5affa', '#fa9bcc', '#fbbea8', '#fcd353', '#3cf53b', '#37d7d6', '#87c4fa', '#c5affa'],
      ['#fa98d7', '#bdb3fa', '#7bc7fa', '#37d8cd', '#7ff037', '#fcd176', '#fbbaaa', '#fa98d7'],
    ],
  },
} as const