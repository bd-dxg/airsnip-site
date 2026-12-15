---
title: Getting started
description: "Download, launch and basic configuration: AirSnip is a portable single file, unzip and run, no installation. Administrator accounts see one UAC prompt on first launch."
---

# Getting started

AirSnip is a portable single file: unzip it and run, nothing is written to the registry. Here is the whole first run.

## 1. Download and unzip

Click the download button to get the zip (about 1.05 MB, with docs and license) and unzip it anywhere.

<DownloadCard />

## 2. Double-click airsnip.exe

On an administrator account Windows shows one UAC prompt — choose "Yes", which is what lets the app capture windows that run as administrator. A standard account (managed by a company or school, no UAC credentials) gets no prompt and runs with normal rights, at the cost of not being able to capture administrator windows; a tray balloon explains why on launch.

::: tip First run
If Windows SmartScreen appears, click "More info" → "Run anyway".
:::

## 3. It lives in the tray

There is no main window. The app stays in the tray: press `F1` to capture, `F3` to pin. If a hotkey is cleared or taken by another app, the tray menu offers "Screenshot" and "Pin from clipboard".

## 4. Open Settings

Left-click the tray icon to open Settings; right-click for "Settings / Exit".

<figure class="as-shot">
  <div class="as-window">
    <img src="/images/general.webp" alt="AirSnip Settings, General page, with start with Windows, press Esc / right-click twice to exit, language (follow system), pin position, double-click selection, window snap and control-level snap, shortcut hints, color picker and magnifier, and an Open log folder button for long-shot logs" width="722" height="584" loading="lazy" decoding="async" />
  </div>
  <figcaption>The General page: start with Windows, language, pin position, double-click action, plus window snap, control-level snap, shortcut hints and color picker.</figcaption>
</figure>

## 5. Config file

Settings are stored in `%APPDATA%\airsnip\config.toml`.

## Updates

Under Settings → About → Version you can pick one of three modes:

- **Silent background update** (default): checks at startup, downloads and verifies in the background, and swaps the new build in when you quit or next launch; skipped if you are capturing, annotating, pinning or have Settings open
- **Check and notify**: shows a tray balloon and lets you decide
- **Off**: no automatic check, only the manual button on the About page

A failed download or signature check never shows a dialog, and a version that failed once is not downloaded again. You can also update manually on the About page.

## About hotkeys

The defaults are `F1` to capture and `F3` to pin, both changeable in Settings. A global hotkey without a modifier takes the key away from other apps, so prefer `Ctrl` / `Alt` combinations.

Next: [Features](./features) · [Shortcuts](./shortcuts) · [FAQ](./faq)
