---
title: Performance
description: "AirSnip measurements: a 1.92 MB single file, a 1.05 MB download, 2.3–3.8 MB idle memory, 0% idle CPU, 124 ms from hotkey to screen, and 4.6 ms per frame while dragging a selection."
---

# Performance

The numbers below were measured by the author on the target machine. Different environments will differ, and they are not a performance guarantee.

| Metric | Value | Notes |
| --- | --- | --- |
| Single file | 1.92 MB | One exe is the whole program |
| Download package | 1.05 MB | zip, with docs and license |
| Idle memory (cold start) | 2.3 MB | Active Private Working Set before any capture |
| Idle memory (after one capture) | 3.8 MB | Stable after three captures in a row, no further growth |
| Idle CPU | 0.00% | Event-driven, no polling |
| Hotkey → ready screen | 124 ms | 2560×1440: full-screen capture + dim + overlay ready |
| Selection redraw | 4.6 ms / frame | The 60 FPS budget is 16.7 ms — about 3× headroom |
| Single image watermark redraw | 17 ms / frame | 1920×1080 dirty region; a 400×60 region takes 0.45 ms |
| Tiled watermark full redraw | 16.5 ms | Full 1080p area; 47 ms before the optimisation |

::: info How these are measured
During a capture session a bitmap is allocated to fit the screen (about 15 MB at 1440p) and released as soon as the overlay closes.

Idle memory is the active Private Working Set, the same measure as the "Memory" column in Windows 11 Task Manager. The "Commit size" column is a different metric and reads higher.

Memory figures are from v0.14.0 on the target machine: 2.3 MB right after launch, 3.8 MB after one capture. Size figures come from the v1.2.0 release package; watermark redraw comes from the v1.1.0 release build.

The test machine is 2560×1440 with no discrete GPU. The raw records for hotkey latency and selection redraw are in
[perf-m5.md](https://github.com/bd-dxg/airsnip/blob/main/docs/perf-m5.md) (measured on v0.5–v0.6).
:::

## Why it is this small

- No Electron / WebView / .NET runtime. The interface and annotations are drawn by Rust itself, and the resident part only waits for the hotkey.
- Comparable tools often bundle a runtime or run on Electron: installers of tens to hundreds of MB and hundreds of MB of resident memory.
- No GPU: pure CPU rendering, equally smooth on integrated-graphics mini PCs, virtual machines and remote desktops.
- Local processing: capture and annotation happen on your machine, with no uploads and no telemetry. Only the update check uses the network.

## Stack

Rust (edition 2024), windows-rs, tiny-skia (vector rasterization), DirectWrite (text), GDI BitBlt (screen capture).
