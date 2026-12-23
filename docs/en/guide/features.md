---
title: Features
description: "AirSnip's capture, annotation, second-pass editing, output, long shots, pinning and settings: window snap and control capture, gradients and dashed strokes, 100-step undo, save path templates and up to 20 pins."
---

<script setup lang="ts">
import ToolShowcase from '../../.vitepress/theme/components/ToolShowcase.vue'
</script>

# Features

## Capture {#capture}

`F1` starts it: the screen freezes and you select an area.

- Eight-way resize, hold Space to drag the whole selection, arrow keys nudge by 1 px (`Shift` for 5 px per press)
- Window snap: before you select, the window under the cursor is highlighted and a click makes it the selection; over controls such as toolbar buttons and text fields it drills down and highlights the control itself, and the wheel walks the capture level up and down. Inside a browser it drills just as deep: 12–16 levels in Chrome and 12–15 in Edge, down to a 232×42 button; the wheel steps one level out and back in, and the outermost level is always the whole window. The first query on a browser window takes a little longer (50–75 ms) and runs entirely on a background thread, so the UI never stalls
- **After selecting, the tool is "move selection"**: drag inside the selection to move it (annotations follow), drag an object to move that object. To draw, pick a tool first (the "Move" button at the far left of the toolbar, or press `V`)
- With no selection, press `F` to select the whole display under the cursor (taskbar included; with multiple monitors it is the one the mouse is on) and `R` to reuse the selection chosen earlier in this run; both only select, they never finish the capture
- `Shift+F1` recaptures: it stays in the overlay, freezes the screen again and lets you select; the previous overlay controls are captured into the new image
- Double-clicking empty space inside the selection copies and finishes (Settings can change it to pin instead)
- Multiple monitors and negative coordinates are handled correctly (Per-Monitor V2)
- If `F1` has been cleared, the tray menu's "Screenshot" still works

### Colour picker {#color-picker}

Before you select anything, the colour under the crosshair is shown next to the pointer — no need to capture the screen first and poke at it with a colour tool afterwards.

- HEX by default; `Shift` cycles HEX / RGB / HSL (it switches on release, no need to hold it). The chosen format is remembered across captures
- `C` copies the value and exits the capture; if copying fails the overlay stays open so you can retry
- With no selection and no object selected, the arrow keys step the sample point pixel by pixel
- The magnifier blows up the middle 15 rows of pixels 8× with no interpolation, one pixel per cell; the swatch below it is the only place that shows the pixel's true colour, since the crosshair centre covers it
- The readout dodges the crosshair — bottom-right if there is room, otherwise top-left — and disappears when you switch to a shape tool such as rectangle or arrow
- It can be turned off with "Color picker & magnifier" under Settings → General (on by default): the readout no longer appears and `C` / `Shift` / the arrow keys stop working with it

### Shortcut hints {#key-hints}

Press the capture hotkey and, before you start dragging, the bottom-left corner lists the keys that actually work at that moment: fullscreen / last area / wheel for snap level / recapture / exit.

- Key names come from your settings, so rebinding changes the hints; a key you cleared drops its whole row
- Only keys with an immediate effect are listed — `Enter`, `Ctrl+S`, `F3` and long shots all need a selection first, so they are not shown here
- Hovering the hints hides them and moving away brings them right back; they go away once you start selecting and return when you cancel the selection; in pin editing mode this list is replaced by a separate panel in the bottom-left corner showing save / undo / cancel

## Annotate {#annotate}

After selecting, the tool is move; click a tool in the toolbar or press a number key to start drawing, and press `V` to go back. Every key is remappable.

The color group is 2 solid colors plus 1 gradient: click the gradient to use it, double-click to switch sets (24 of them — each spans the full 360° hue circle, interpolated in OKLab and closed end to end, so a stroke going all the way around has no visible seam). To the right of "Fill" is the stroke slot with three styles — solid / dashed / dash-dot — and the dash length scales with stroke width. Stroke is an object style: change it on a selected annotation and it applies immediately with one undo step; with nothing selected it affects only the next drawing.

The number tool is a **badge** whose content has three states: number, check and cross, for marking "this is right, this is wrong". The number slot has a `▾` in the corner that opens a three-row menu; marks never consume a number, so mixing `1`, `✓`, `✕` and `2` in one image still reads 1 and 2. Marks are drawn as vector strokes, so they never turn into tofu boxes with any font, and they always keep the badge's circular proportion. To change a badge afterwards: double-click a check or cross badge to swap between them (one `Ctrl+Z` undoes it); double-click a number badge to edit it and type `v` / `√` / `✓` or `x` / `×` / `✕` directly — no IME needed.

<ToolShowcase :show-heading="false" />

<figure class="as-shot">
  <div class="as-window">
    <img src="/images/general.webp" alt="AirSnip Settings, General page, with start with Windows, press Esc / right-click twice to exit, language (follow system), pin position, double-click selection, window snap and control-level snap, shortcut hints, color picker and magnifier, and an Open log folder button for long-shot logs" width="722" height="584" loading="lazy" decoding="async" />
  </div>
  <figcaption>The General page: start with Windows, language, pin position, double-click action, plus window snap, control-level snap, shortcut hints and color picker.</figcaption>
</figure>

## Watermark {#watermark}

The 11th annotation object. Reach it from the watermark slot in the toolbar or with `W` (`1`–`0` are already taken by the ten tools). It suits "internal build / do not share" backgrounds on internal screenshots, and logos too.

- Two kinds of content: text (through the same text input path, with IME and `Ctrl+V` paste) or an image (PNG / JPEG / WebP); text and image watermarks can coexist, and switching the content type only affects the next one you create
- Single: one box you drag out; the font size follows the box height, text scales with the box, and overlong text shrinks proportionally
- Tiled: fills the whole selection at 45°, with odd rows offset by half a step; the box always equals the selection and cannot be dragged — dragging changes the pattern phase, arrow keys nudge it and `Shift` locks the axis
- Rotation: an arc handle outside the top edge; drag it to rotate, `Shift` snaps to 15°; for tiled watermarks it changes the array direction
- Second toolbar row: text / image, single / tiled, an opacity slider (5%–100%, default 40%), a spacing slider (tiled only, 1.0–3.0, default 1.25) and "Pick"; pressing jumps to a value, dragging follows the pointer, releasing is one undo step
- Continuous size: each wheel step is ±5%, `Ctrl` triples it, range 0.1–2.5; dragging the resize handles or wheeling the size previews at low resolution and sharpens 250 ms after you stop
- Export and the on-screen preview share one coordinate mapping, so a watermarked image never lands in the wrong place

## Second-pass editing {#edit}

- A selected object shows a bounding box and eight handles: drag to move, drag a corner to resize (`Shift` keeps the ratio)
- `Ctrl` + drag an existing annotation = drag out a copy (works in both move and drawing mode): the original stays in place, the copy follows the pointer, and on release it is selected and brought to the top; one `Ctrl+Z` undoes it. Number / badge copies keep their original number. Pressing `Ctrl` without dragging only selects the original; watermarks are not copied and Ctrl-dragging a watermark still moves it; while holding `Ctrl` over a copyable object, the cursor becomes a copy cursor (arrow + plus)
- To move an existing annotation: press `V` to go back to move mode and drag, or drag the edge of its bounding box (without `Ctrl`), or nudge with the arrow keys. In drawing mode, holding `Ctrl` and dragging the object or its box edge now copies instead of moving; resize handles, corner handles, endpoints and other handles keep their usual editing behaviour
- Moving the selection (drag or arrow keys) takes the annotations with it; resizing by a handle only changes the crop area
- With an object selected, `Del` / `Backspace` deletes only that annotation and `Ctrl+Z` brings it back in one step, without undoing anything else
- Color and fill apply to the selected object immediately; stroke width / blur strength / font size use the wheel
- Undo / redo is 100 steps, and one drag counts as one step

## Output {#output}

- Clipboard: `CF_DIB` plus delayed-render PNG, so pasting into WeChat / docs / chat windows stays lossless
- Save as: PNG / JPEG / WebP (lossless) with `Ctrl+S` (remappable)
- Quick save: `Alt+S` writes to disk using the save path template with no dialog; a toast appears afterwards, clicking it locates the file, and copying to the clipboard at the same time is optional
- Save path template: folder (pick it with Explorer) + file name + format (png / jpg / webp), supporting `$yyyy$ $yy$ $MM$ $dd$ $HH$ $mm$ $ss$ $ts$` and `%VAR%`; existing names get a number appended, missing folders are created, and a broken template is caught before anything is written

<figure class="as-shot">
  <div class="as-window">
    <img src="/images/save.webp" alt="AirSnip Settings, Save page, with toggles for showing a toast after quick save and also copying to the clipboard, a save location path, a file name template field, a .png format dropdown, auto-numbering for existing files, a preview path, and Open folder and Variables buttons" width="722" height="552" loading="lazy" decoding="async" />
  </div>
  <figcaption>The Save page: save location, file name template, format and handling of existing files, with a live preview of the final path below.</figcaption>
</figure>

## Long shot {#longshot}

- The current selection is the viewport: scroll the page yourself, press `Enter` to finish, `Ctrl+Z` to drop the last segment
- Each row is hashed in 8 segments; 5 matching segments mean the row did not change, so carousels, animated avatars, blinking carets and progress bars in the page do not fail the whole run
- The minimum overlap is relaxed to one fifth of the content area, so fast scrolling (more than half a screen) still stitches; every candidate offset is scored and the best one wins
- Pages with a white background and sparse content are no longer judged "static" the moment you scroll
- Sticky headers, bottom toolbars and left / right sticky sidebars are kept only once, at the top (or left); solid-color columns are not mistaken for content
- A live thumbnail preview shows the stitching as it happens
- A failure loses nothing: the reference frame only advances with what was stitched successfully, so scrolling back a little after an over-fast scroll picks it up again
- When finished, the status bar has a "Save as" button and `Ctrl+S` also works: choose path and format (PNG / JPEG / WebP), with file name and folder pre-filled from the save path template; without saving, the template still applies automatically
- Logging is always on: Settings → General → "Open log folder" gets you `airsnip-longshot.log` under `%TEMP%\airsnip\`. It holds status text only (scroll position, match score, changed-pixel ratio), never page content; it rotates above 4 MB, and when locating fails it saves the two frames as PNG (at most 6 pairs per run)

## Pin {#pin}

- `F3` pins the selection (annotations included) to the screen
- Drag to move, wheel to zoom, `Ctrl`+wheel for opacity, a 1 px blue border, right-click menu
- Editing a pin: press `Space` on the pin, or choose "Edit" from the right-click menu, to annotate it in place in the pin window. Press `Enter`, `Space`, or double-click inside the selection to write the changes back to that pin (double-click always saves here, regardless of the "double-click inside selection" setting); `Esc` or right-click cancels editing and leaves the pin as it was
- While editing, a hint panel appears in the bottom-left corner of the screen listing "Enter / Space / Double-click: Save to pin", "Ctrl+Z: Undo" and "Esc: Cancel edit"; it follows the "Shortcut hints" toggle and disappears when that is off, without affecting the keys themselves
- Up to 20 pins, all closable at once

## Settings {#settings}

- A self-drawn panel that follows the system light / dark mode
- UI language: 简体中文 / 繁體中文 / English / 日本語 (Settings → General), following the system by default and falling back to English for unsupported system languages; the change applies immediately without reopening the window. All interface text is compiled in, and the font used for annotations does not follow the UI language
- Appearance: light / dark / follow system, plus a UI scale of auto or a fixed 100%–200% step, applied everywhere (settings panel, overlay toolbar, pinned windows)
- The Toolbar page: 25 elements toggled one by one (move + 11 tools, 3 color slots, fill / stroke / undo / redo / font row, pin / long shot, copy / quick save / save), with group headers toggling a whole group; hiding only affects drawing — shortcuts and output still work, so `Ctrl+S` still saves with the save button hidden
- Start with Windows, "press Esc / right-click twice to exit", window snap and control-level snap (all on by default; turning them off restores the old behaviour)
- "Shortcut hints" (on by default): turning it off stops the bottom-left list of keys you can press yet and also turns off the hint panel shown while editing a pin; the keys themselves keep working
- "Open log folder" at the bottom of the General page opens `%TEMP%\airsnip\` so you can attach logs to a long-shot bug report
- The Shortcuts page has three tabs — Capture / Output / Tools — with 21 entries, all remappable (with conflict detection and IME compatibility); each can be cleared to "unset", and "Reset all" restores every shortcut
- Default pin position (one toggle: on = screen center, off = original position), what double-clicking empty selection space does (copy / pin), save path template, theme; toggles apply and are written immediately
- Updates: About → Version offers three modes. **Silent background update** (default) checks at startup, downloads and verifies in the background, and swaps the new build in when you quit or next launch (skipped if you are capturing, annotating, pinning or have Settings open). **Check and notify** shows a tray balloon and lets you decide. **Off** leaves only the manual check. A failed download or signature check is silent, and a version that failed once is not retried
- About page: version, license, the "Site: always free" channel, the third-party component list, the project page, and "Feedback" — one click puts the version, Windows build, display and GPU information on the clipboard (no user name, save paths or screenshot content). The bottom line states the software is free and that third-party purchases should be refunded by the seller

<figure class="as-shot">
  <div class="as-window">
    <img src="/images/toolbar.webp" alt="AirSnip Settings, Toolbar page, with toolbar elements split into five groups of individual toggles, including 3 color slots, a stroke slot and a quick save button, and a footer noting that Enter still copies and Ctrl+S still saves after hiding" width="722" height="552" loading="lazy" decoding="async" />
  </div>
  <figcaption>The Toolbar page: toolbar elements grouped and toggled individually, with group headers to show or hide a whole group.</figcaption>
</figure>

<figure class="as-shot">
  <div class="as-window">
    <img src="/images/appearance.webp" alt="AirSnip Settings, Appearance page, with follow system, light and dark theme options and UI scale steps of auto, 100%, 125%, 150%, 175% and 200%" width="722" height="552" loading="lazy" decoding="async" />
  </div>
  <figcaption>The Appearance page: follow system / light / dark, and UI scale at auto, 100%, 125%, 150%, 175%, 200%.</figcaption>
</figure>
