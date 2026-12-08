---
title: Getting started
description: "Download, launch and basic configuration: AirSnip is a portable single file, unzip and run, no installation. Administrator accounts see one UAC prompt on first launch."
---

# Getting started

AirSnip is a portable single file: unzip it and run, nothing is written to the registry. Here is the whole first run.

## 1. Download and unzip

Click the download button to get the zip (about 1.04 MB, with docs and license) and unzip it anywhere.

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
    <img src="/images/general.webp" alt="AirSnip Settings, General page, with start with Windows, press Esc / right-click twice to exit, language (follow system), pin position, double-click selection, window snap and control-level snap, and an Open log folder button for long-shot logs" width="722" height="584" loading="lazy" decoding="async" />
  </div>
  <figcaption>The General page: start with Windows, language, pin position, double-click action, plus window snap and control-level snap.</figcaption>
</figure>

## 5. Config file

Settings are stored in `%APPDATA%\airsnip\config.toml`.

## Updates

A new version is checked for at startup, and a tray balloon appears when one is found. You can also update manually in Settings → About. If you do not want it, turn off "Check on startup" there.

## About hotkeys

The defaults are `F1` to capture and `F3` to pin, both changeable in Settings. A global hotkey without a modifier takes the key away from other apps, so prefer `Ctrl` / `Alt` combinations.

Next: [Features](./features) · [Shortcuts](./shortcuts) · [FAQ](./faq)
