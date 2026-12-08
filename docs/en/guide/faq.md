---
title: FAQ
description: "AirSnip FAQ: network access, uninstalling, changing hotkeys, updating, where the long-shot log lives, config file location, standard accounts, save formats and templates, and the pin limit."
---

# FAQ

## Does AirSnip use the network?

Capture, annotation, long-shot stitching and pinning all happen locally: no screenshot is uploaded and there is no telemetry. The only network access is the update check — a silent version lookup at startup (which can be turned off, see the next question). It only asks for the version and uploads nothing.

## How do I update?

A silent check runs at startup and a tray balloon appears when a new version is found. You can also open Settings → About and click "Update to vX.Y.Z", which downloads, replaces and restarts.

The check and download prefer a mirror in mainland China and fall back to GitHub directly; the manifest is verified with an Ed25519 signature plus SHA-256, and nothing installs if verification fails. If you do not want the check, turn off "Check on startup" under About → Version.

Automatic updates only exist from v0.7.0 on; older builds need one manual download of the new zip.

## How do I uninstall?

Delete the exe. Nothing is written to the registry, and start with Windows uses a scheduled task, which you can turn off in Settings.

## How do I change the hotkeys?

Left-click the tray icon → Shortcuts (three tabs: Capture / Output / Tools). Every shortcut is remappable, with conflict detection and IME compatibility. The defaults are `F1` to capture and `F3` to pin.

The clear button on the right of each row sets the key to "unset", so you no longer have to swap it for another one; "Reset all" at the bottom restores everything. Once the capture / pin hotkeys are cleared, trigger them from the tray menu with "Screenshot" and "Pin from clipboard".

A global hotkey without a modifier takes the key away from other apps; prefer `Ctrl` / `Alt` combinations.

## The long shot will not stitch, or stitches wrongly. What now?

Logging is always on — nothing needs to be enabled first. Open Settings → General → "Open log folder" and attach `airsnip-longshot.log` from `%TEMP%\airsnip\` (plus `airsnip-longshot-*.png` in the same folder if needed) to an [issue](https://github.com/bd-dxg/airsnip/issues). The log holds status text only (scroll position, match score, changed-pixel ratio) and never page content or passwords; it rotates above 4 MB. The two frames saved when locating fails are there to tell "the page really did not move" from "the frame was stale"; at most 6 pairs per run, so delete them once the problem is solved. For translucent or layered windows the status bar names the kind of window instead of just reporting a failed match.

## Where is the config file?

`%APPDATA%\airsnip\config.toml`

## Does it need administrator rights?

No forced elevation (since v1.0.0). An administrator account elevates automatically with one UAC prompt on first run — that is what lets it capture windows running as administrator. A standard account (managed by a company or school, no UAC credentials) runs with normal rights, at the cost of not capturing administrator windows (a UIPI limit), and a tray balloon explains why at launch. The startup task runs at the privilege level of the current account.

## What format are screenshots saved in? How is the file name decided?

Save as supports PNG / JPEG / WebP (lossless) with `Ctrl+S`. You can also copy to the clipboard and paste into WeChat / docs / chat windows without loss.

If you would rather not pick a path every time, configure a save path template under Settings → Save: folder, file name and format, where the file name can use `$yyyy$`, `$MM$`, `$dd$`, `$HH$`, `$mm$`, `$ss$`, `$ts$` and `%VAR%` environment variables. After that, `Alt+S` in the overlay writes straight to disk with no dialog; existing names get a number appended and missing folders are created.

## How many pins can I have?

Up to 20, and all of them can be closed at once.
