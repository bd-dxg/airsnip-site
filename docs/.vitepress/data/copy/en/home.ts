/** English copy: home sections, download card and the demo stage. */
import type { SiteCopy } from '../types'

export const description =
  'A Windows screenshot and annotation tool under 2 MB (Rust, CPU-only rendering, 0% idle CPU)'

export const siteTitle = 'AirSnip'

export const release: SiteCopy['release'] = {
  title: 'What changed in this release',
  latest: 'Latest',
  changes: [
    {
      icon: 'window',
      title: 'Window snap skips fully transparent layers',
      body: 'A touch keyboard or a screen recorder can leave a full-screen transparent layer behind; with it open, window snap and control-level snap failed and everything hovered highlighted the whole screen. Fully transparent, mouse-transparent layers are now skipped, while semi-transparent overlays and pinned windows stay as they were. The invisible shadow band around a window edge no longer snaps to a window without the cursor or turns into a 1-pixel selection on click — snapping follows the border you can actually see.',
    },
    {
      icon: 'target',
      title: 'Control-level snap tightens up',
      body: 'The candidate box no longer gets stuck at the whole-window level after the mouse stops: when the previous query is invalidated by movement, it re-queries at the current position and settles on whatever control the cursor is over. Off-screen and hidden nodes in a web page are skipped. A hung app no longer blocks control snapping for ten seconds either: a single query waits at most about 0.2 s, falls back to the whole window on timeout, and retries later.',
    },
    {
      icon: 'speed',
      title: 'Web element snapping is noticeably faster',
      body: 'Control-level snap now fetches a whole level of children from the accessibility tree in one call instead of querying process by process. During a capture, expanded window element trees are cached (valid 2 seconds, up to 4 windows), so moving around within the same window hits memory and tightens almost instantly.',
    },
    {
      icon: 'size',
      title: 'Title-bar snap left edge lines up again',
      body: 'With the cursor on a window title-bar drag area, the candidate box left edge used to cut in to the right of the top-left system icon, narrower than the title bar. The left edge now returns to the window left edge.',
    },
  ],
  more: 'Full release notes',
  moreNote: '(with SHA256 checksums)',
}

export const audiences: SiteCopy['audiences'] = [
  { title: 'Screenshots for docs and bug reports', description: 'Hotkey, mark it, paste it.' },
  {
    title: 'Old laptops / mini PCs / VMs / remote desktops',
    description: 'No GPU, small footprint, imperceptible startup.',
  },
  { title: 'You would rather not install things', description: 'One exe; delete it and it is gone.' },
  { title: 'You care about privacy', description: 'Local only: no uploads, no telemetry.' },
]

export const capabilities: SiteCopy['capabilities'] = [
  {
    index: '1',
    title: 'Drag once and it exists',
    text: 'Rectangle, ellipse, arrow, line, freehand: one drag and it is there, and an arrow bends into an S curve.',
    keys: '1 / 2 / 8',
    link: 'Try {keys} on the demo →',
  },
  {
    index: '2',
    title: 'Type it, then change it',
    text: 'Text, number badges, second-pass editing: selected objects move and resize, corner radius and stroke width adjust on the spot.',
    keys: '3 / 7 / V',
    link: 'Try {keys} on the demo →',
  },
  {
    index: '3',
    title: 'Hide what needs hiding',
    text: 'Gaussian blur, marker, spotlight: cover sensitive details without covering the point.',
    keys: '4 / 5 / 6',
    link: 'Try {keys} on the demo →',
  },
]

export const download: SiteCopy['download'] = {
  mirrorLabel: 'Download AirSnip {version} (China mirror)',
  officialLabel: 'Official GitHub link',
  meta: '{platform} · {portable} · about {size}',
  note: 'Both links serve the same zip: the mirror just forwards the file from GitHub, so the contents are identical. Use it when github.com will not open.',
  allReleases: 'All releases on GitHub',
  portable: 'Portable',
}

export const sections: SiteCopy['sections'] = {
  capsTitle: 'Three groups of annotations',
  capsLead:
    'The annotation tools fall into three groups. All of them work on the demo above; when actually capturing, a number key switches instantly.',
  statsTitle: 'Measured numbers',
  statsLead:
    'Measured by the author on the target machine (2560×1440, integrated graphics only). Different environments will differ.',
  statsMethodLink: 'How these were measured',
  tourTitle: 'The interface',
  tourLead:
    'The first shot is the overlay after F1; the rest are the settings panels, drawn by the app itself and following the system light / dark mode.',
  tourTabsAria: 'Interface screenshots',
  reasonsTitle: 'Why it is this small',
  reasons: [
    {
      title: 'No runtime',
      text: 'No Electron / WebView / .NET runtime. The interface and the annotations are drawn by Rust itself, and the resident part only waits for the hotkey.',
    },
    {
      title: 'Size and footprint',
      text: 'Comparable tools often bundle a runtime or run on Electron: installers of tens to hundreds of MB and hundreds of MB of resident memory.',
    },
    {
      title: 'No GPU needed',
      text: 'Pure CPU rendering: equally smooth on integrated-graphics mini PCs, virtual machines and remote desktops.',
    },
    {
      title: 'Local processing',
      text: 'Capture and annotation happen on your machine: no uploads, no telemetry. The version check is the only network access, and it can be turned off.',
    },
    {
      title: 'Delete to uninstall',
      text: 'Delete the exe; nothing is written to the registry. Start with Windows uses a scheduled task.',
    },
  ],
  ossTitle: 'Open source',
  ossLicenseIntro: 'AirSnip is open source under',
  ossLicenseText: 'GPL-3.0-only',
  ossLicenseMid: '; the source and the issue tracker are on',
  ossRepoText: 'GitHub',
  ossLicenseOutro:
    '. Third-party dependencies are all permissively licensed (MIT / Apache-2.0 / BSD / Zlib / IJG and others); the full list is in ',
  ossThirdPartyText: 'the third-party declarations',
  ossLicenseEnd: '.',
  ossStackIntro:
    'Stack: Rust (edition 2024), windows-rs, tiny-skia (vector rasterization), DirectWrite (text), GDI BitBlt (screen capture). Bugs and questions go to',
  ossIssuesText: 'Issues',
  ossStackOutro: '.',
  downloadTitle: 'Download',
  downloadFootnote: 'Unzip and run — no installation. Setup steps and config location:',
  gettingStartedText: 'Getting started',
  downloadFootnoteEnd: '.',
  toolsTitle: 'Annotation tools',
  toolsLead:
    'Press a number in the overlay to switch; every key is remappable. A selected object can still be moved, resized and recolored.',
  toolsFootnote:
    'Select a curved arrow and handles appear at 1/3 and 2/3 of the line, so you can pull out an S curve; double-click to straighten it. Rectangles, markers, blur and spotlight all support corner radius.',
  audienceTitle: 'Who it is for',
}

export const demo: SiteCopy['demo'] = {
  noticeBefore: 'In the app, press',
  noticeMiddle:
    'to switch between these ten tools (remappable in Settings; the watermark tool is',
  noticeAfter: '). It works here too, but this is a simplified demo, not the full feature set.',
  stageAria:
    'Annotation demo stage: press 1–9 or 0 to switch tools, V to go back to move, Esc to deselect',
  inkAria: 'Annotation demo area',
  radiusAria: 'Corner radius',
  badgeToggleAria: 'Change badge style',
  badgeMenu: { num: 'Number', check: 'Check', cross: 'Cross' },
  textInputAria: 'Annotation text',
  themeGroupAria: 'Demo app theme',
  themeLight: 'Light',
  themeDark: 'Dark',
  replay: 'Replay demo',
  clear: 'Clear',
  pointer: {
    widthTitle: 'Scroll along this edge',
    widthSub: 'the stroke gets thicker',
    radiusTitle: 'Drag inwards',
    radiusSub: 'the corner gets rounder',
  },
  captions: [
    '① Drag out a rectangle',
    '② Pull the dot at the top-right inwards → a bigger corner radius',
    '③ Scroll along this edge → a thicker stroke',
  ],
  hintRect:
    'Pull the small dot at the top-right to round the corners, drag one of the eight white handles to resize. To move it, click Move at the far left and drag; scroll over the rectangle to change stroke width (hold Ctrl for 3× steps). The buttons at the top-right switch the app light / dark theme (the app also has Follow system).',
  hintMove:
    'Click any annotation to select it, then drag to move it. Switch tools and keep drawing; every object can still be adjusted by its handles.',
  hintToolSuffix: ' — try it on the stage.',
  hintNarrow:
    'On narrow screens this is a static frame. Open it on a desktop with a mouse to drag corners and scroll the wheel yourself.',
  allToolsLink: 'All annotation tools →',
  toolbarAria: 'Annotation toolbar (demo)',
  swatchAria: 'Color {n} (double-click to change)',
  gradientSwatchAria: 'Gradient swatch',
  gradientSwatchTitle: 'Gradient swatch (double-click for another set)',
  colorPanel: {
    hueAria: 'Hue',
    svAria: 'Saturation and brightness',
    quickAria: 'Quick color {hex}',
  },
  actions: {
    move: 'Move',
    fill: 'Fill',
    line: 'Stroke',
    undo: 'Undo',
    redo: 'Redo',
    pin: 'Pin',
    longshot: 'Long shot',
    copy: 'Copy',
    quickSave: 'Quick save',
    save: 'Save',
  },
  toolHints: {
    rect: 'Drag out a box, pull the inner dot to round it',
    arrow: 'Drag an arrow, pull the dashed handle to curve it',
    text: 'Click to type, double-click to edit',
    blur: 'Frame sensitive details, scroll to change blur',
    highlight: 'Translucent multiply, text stays readable',
    glow: 'Only the selection stays bright; stack several',
    number: 'Click to number, ▾ switches to check or cross',
    line: 'Shift snaps horizontal / vertical / 45°',
    ellipse: 'Shift for a circle, fillable',
    freehand: 'Draw freely, smoothed at 2 px steps',
  },
  status: {
    radiusStroke: 'Radius {radius}px · Stroke {stroke}px',
    stroke: 'Stroke {stroke}px',
    blur: 'Blur {radius}px · Radius {corner}px',
    fontSize: 'Font size {size}px',
    corner: 'Radius {corner}px',
    badgeNum: 'Number {value}',
    badgeCheck: 'Check badge',
    badgeCross: 'Cross badge',
  },
}
