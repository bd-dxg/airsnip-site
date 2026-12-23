/** English copy: data tables shared by the docs pages. Numbers and icons live in data/site.ts. */
import type { SiteCopy } from '../types'

export const stats: SiteCopy['stats'] = {
  fileSize: { label: 'Single file', note: 'One exe is the whole program' },
  packageSize: { label: 'Download package', note: 'zip, with docs and license' },
  idleMemory: {
    label: 'Idle memory',
    note: 'Private Working Set after one capture; 2.3 MB right after launch',
  },
  idleCpu: { label: 'Idle CPU', note: 'Event-driven, no polling' },
  hotkey: {
    label: 'Hotkey → ready screen',
    note: '2560×1440: full-screen capture + dim + overlay ready',
  },
  redraw: {
    label: 'Selection redraw',
    unit: 'ms / frame',
    note: 'The 60 FPS budget is 16.7 ms — roughly 3× headroom',
  },
}

export const statsFootnote =
  'During a capture session a bitmap is allocated to fit the screen (about 15 MB at 1440p) and released as soon as the overlay closes.'

export const tools: SiteCopy['tools'] = {
  rect: {
    name: 'Rectangle',
    description: 'Stroke color (gradients included), stroke style, width, fill, corner radius.',
  },
  arrow: {
    name: 'Arrow',
    description:
      'Straight or curved (cubic Bézier), head scales with stroke width; Shift snaps to horizontal / vertical / 45°.',
  },
  text: {
    name: 'Text',
    description: 'Any installed font, bold / italic, size; double-click to edit again.',
  },
  blur: {
    name: 'Gaussian blur',
    description: 'Drag out a region to blur it; scroll to change the strength.',
  },
  highlight: {
    name: 'Marker',
    description: 'Multiply-blended translucent block; text underneath stays readable.',
  },
  glow: {
    name: 'Spotlight',
    description: 'Dims the selection and restores full brightness where you draw; stack several.',
  },
  number: {
    name: 'Number badge',
    description:
      'Badge: click to drop a number and advance by one, double-click to edit it — later numbers continue from the edited value. The ▾ in the corner switches between number / check / cross, and marks never consume a number.',
  },
  line: {
    name: 'Line',
    description: 'Hold Shift to snap horizontal / vertical / 45°; only the two endpoint handles.',
  },
  ellipse: {
    name: 'Ellipse',
    description: 'Hold Shift for a perfect circle; shares the fill toggle with rectangles.',
  },
  freehand: {
    name: 'Freehand',
    description:
      'Samples points at a 2 px minimum step, smooths with quadratic Béziers, hits by polyline distance.',
  },
  watermark: {
    name: 'Watermark',
    description:
      'Text or image, single or tiled; the drag box sets the size, an arc handle above the top edge rotates it, and the second row adjusts opacity and spacing.',
  },
}

export const shortcuts: SiteCopy['shortcuts'] = [
  // Overlay
  {
    keys: ['Enter'],
    action:
      'Copy to clipboard and exit (Ctrl+C and double-clicking inside the selection do the same; the double-click action can be changed to pin in Settings)',
    scope: 'overlay',
  },
  { keys: ['Ctrl', 'S'], action: 'Save as (PNG / JPEG / WebP); remappable', scope: 'overlay' },
  {
    keys: ['Alt', 'S'],
    action:
      'Quick save: write straight to disk using the save path template, no dialog; click the toast to locate the file',
    scope: 'overlay',
  },
  {
    keys: ['F'],
    action:
      'With no selection, select the whole display under the cursor (taskbar included); does nothing once a selection exists',
    scope: 'overlay',
  },
  {
    keys: ['R'],
    action: 'With no selection, reuse the selection picked earlier in this run; does not finish',
    scope: 'overlay',
  },
  { keys: ['F3'], action: 'Pin the selection to the screen', scope: 'overlay' },
  { keys: ['S'], action: 'Long shot (current selection is the viewport)', scope: 'overlay' },
  {
    keys: ['V'],
    action:
      'Back to move-selection mode (default, remappable): drag inside the selection to move it with annotations following; drag an object to move that object',
    scope: 'overlay',
  },
  {
    keys: ['1 – 9', '0'],
    action:
      'Switch tools: rectangle / arrow / text / blur / marker / spotlight / number / line / ellipse / freehand (remappable); after selecting, the tool is move — pick one to start drawing',
    scope: 'overlay',
  },
  {
    keys: ['W'],
    action:
      'Switch to the watermark tool (remappable): drag a box to place text or an image watermark, the second row switches text / image and single / tiled and drags opacity and spacing sliders; drag the arc handle above the top edge to rotate, Shift snaps to 15°',
    scope: 'overlay',
  },
  { keys: ['Ctrl', 'Z'], action: 'Undo (Ctrl+Y or Ctrl+Shift+Z redoes)', scope: 'overlay' },
  {
    keys: ['Double-click', 'badge'],
    action:
      'Double-click a check or cross badge to swap between them (undoable); double-click a number badge to edit it and type v / √ / ✓ or x / × / ✕ directly, no IME needed',
    scope: 'overlay',
  },
  {
    keys: ['Del', 'Backspace'],
    action:
      'Delete the selected annotation; Ctrl+Z brings it back in one step; keys pass through when nothing is selected',
    scope: 'overlay',
  },
  {
    keys: ['Arrow keys'],
    action:
      'Nudge the selected object; with nothing selected, moves the selection box (Shift: 5 px per press)',
    scope: 'overlay',
  },
  {
    keys: ['Shift', 'Drag'],
    action: 'Square / arrow direction snap / axis lock / proportional resize',
    scope: 'overlay',
  },
  { keys: ['Space', 'Drag'], action: 'Move the whole selection', scope: 'overlay' },
  {
    keys: ['Wheel'],
    action: 'Stroke width / blur strength / font size / watermark size (over an object or empty space)',
    scope: 'overlay',
  },
  { keys: ['Esc'], action: 'Cancel the capture', scope: 'overlay' },

  // Pinned window
  { keys: ['Left drag'], action: 'Move the pin', scope: 'pin' },
  { keys: ['Space'], action: 'Edit the pin (same as "Edit" in the right-click menu)', scope: 'pin' },
  { keys: ['Wheel'], action: 'Zoom', scope: 'pin' },
  { keys: ['Ctrl', 'Wheel'], action: 'Change opacity', scope: 'pin' },
  { keys: ['Double-click'], action: 'Close the pin (Esc works too)', scope: 'pin' },
  { keys: ['Right-click'], action: 'Context menu', scope: 'pin' },
  { keys: ['Ctrl', 'F3'], action: 'Toggle the border', scope: 'pin' },
  { keys: ['Arrow keys'], action: 'Move the pin', scope: 'pin' },

  // Global hotkeys
  { keys: ['F1'], action: 'Screenshot (default, changeable in Settings)', scope: 'global' },
  {
    keys: ['Shift', 'F1'],
    action:
      'Recapture (default): stay in the overlay, freeze the screen again and select — the previous overlay controls get captured into the new image',
    scope: 'global',
  },
  { keys: ['F3'], action: 'Pin (default, changeable in Settings)', scope: 'global' },
]

export const scopeTitles: SiteCopy['scopeTitles'] = {
  overlay: 'Overlay',
  pin: 'Pinned window',
  global: 'Global hotkeys',
}

export const table: SiteCopy['table'] = {
  keys: 'Keys',
  action: 'Action',
  caption: 'Shortcuts',
}

export const screenshots: SiteCopy['screenshots'] = {
  overlay: {
    title: 'Overlay',
    caption:
      'What appears after F1: the screen freezes, you drag out any area, and the bottom row holds every annotation tool.',
    alt: 'Screenshot overlay after pressing F1: the background is dimmed, a selection frames web page content and shows its size, and a single annotation toolbar sits at the bottom of the screen',
  },
  general: {
    title: 'General',
    caption:
      'The General page: start with Windows, press Esc / right-click twice to exit, language (follow system), pin at original position, double-click selection: copy, window snap and control-level snap (both on by default), plus Open log folder for long-shot logs in the footer.',
    alt: 'AirSnip Settings, General page, with start with Windows, press Esc / right-click twice to exit, language (follow system), pin position, double-click selection, window snap and control-level snap, and an Open log folder button for long-shot logs',
  },
  toolbar: {
    title: 'Toolbar',
    caption:
      'The Toolbar page: show or hide toolbar elements group by group — tools (move and the annotation tools), 3 color slots (2 solid + 1 gradient), fill / stroke / undo / redo / font row, pin / long shot, copy / quick save / save. A group header toggles the whole group. The footer notes that Enter still copies and Ctrl+S still saves once the buttons are hidden.',
    alt: 'AirSnip Settings, Toolbar page, with toolbar elements split into five groups of individual toggles, including 3 color slots, a stroke slot and a quick save button, and a footer noting that Enter still copies and Ctrl+S still saves after hiding',
  },
  shortcuts: {
    title: 'Shortcuts',
    caption:
      'The Shortcuts page: three tabs — Capture / Output / Tools. Tools is selected, listing move (V) and every annotation tool, all remappable. Reset all at the bottom restores the defaults and a note warns that unmodified keys override other apps.',
    alt: 'AirSnip Settings, Shortcuts page, with Capture, Output and Tools tabs; Tools is selected, listing move V and the annotation tools from rectangle through number keys 1–0, with a Reset all button at the bottom',
  },
  save: {
    title: 'Save',
    caption:
      'The Save page: save location, file name template, format (.png), auto-number for existing files, and a live preview of the final path below. Above are the toasts-after-quick-save and also-copy-to-clipboard toggles; at the bottom, Open folder and Variables.',
    alt: 'AirSnip Settings, Save page, with toggles for showing a toast after quick save and also copying to the clipboard, a save location path, a file name template field, a .png format dropdown, auto-numbering for existing files, a preview path, and Open folder and Variables buttons',
  },
  appearance: {
    title: 'Appearance',
    caption:
      'The Appearance page: follow system / light / dark, with follow system selected; UI scale has six steps — auto / 100% / 125% / 150% / 175% / 200% — with 100% selected.',
    alt: 'AirSnip Settings, Appearance page, with follow system, light and dark theme options and UI scale steps of auto, 100%, 125%, 150%, 175% and 200%',
  },
  about: {
    title: 'About',
    caption:
      'The About page: version and GPL-3.0 license with a Feedback button on the right; then Site: always free (airsnip.bddxg.top), project page, the third-party license list, version updates (including the check-on-startup toggle, shown here as up to date), and the author\u2019s support note with a QR code (shown as-is). The small print at the bottom says the software is free and third-party purchases should be refunded by the seller.',
    alt: 'AirSnip Settings, About page, with version, GPL-3.0 license, a Feedback button, a Site: always free row, project page, third-party licenses entry, version updates with check-on-startup toggle, a support QR code, and a note at the bottom that the software is free',
  },
}
