---
title: Privacy policy
description: "AirSnip's privacy policy: no personal data is collected, uploaded or sold; capture, annotation, long shots and pinning stay on your machine; the only network access is the version check, which can be turned off."
---

# Privacy Policy

**Effective date: 2026-11-25** · [简体中文版 →](/about/privacy)

AirSnip ("the Software") is a local screenshot and annotation tool for Windows. This policy covers the Software and this website (airsnip.bddxg.top, "the Site").

## 1. Our position

- The Software **does not collect, upload, or sell** any personal information. There is no account and no sign-in.
- Screenshots, annotations, long-screenshot stitching, pinned images, and quick saves all happen on your device.
- No telemetry, no analytics, no advertising, no third-party SDKs.
- The only network activity is a **version check** (section 3), and it can be turned off.

## 2. When the Software touches your data

| Your action | What is accessed | What happens to it |
| --- | --- | --- |
| Screenshot, long screenshot, pin | Screen pixels inside the area you select | Drawn and stitched in memory only, released when the overlay closes |
| Hovering over a window | Screen rectangles (position and size) of other windows and controls | Used only to draw the highlight; never stored or transmitted |
| Copy | The image inside your selection | Written to the system clipboard; you decide where it goes |
| Quick save / Save as | The same image | Written to the path you choose |
| `F3` paste from clipboard | The image currently on the clipboard | Shown on screen; not written to disk |
| "Send feedback" | Version, Windows build, display and GPU model, key toggle states | Written to the clipboard only; you paste it yourself |
| Version check | Nothing | See section 3 |

Every one of these is triggered by you. The Software never reads the screen, the clipboard, or other programs in the background.

## 3. The only network activity: version check

- **When**: about 3 seconds after launch, and on demand from Settings → About → Check for updates.
- **Can be disabled**: Settings → About → Updates → "Check automatically at startup". Once disabled, the Software makes no network requests at all.
- **What is sent**: an HTTP GET for a small version manifest (version number, download URL, signature). The User-Agent is the fixed string `airsnip-updater`.
- **What is never sent**: device identifiers, account data, license data, screenshot content, usage records, or anything else that could identify you.
- **Where to**: the manifest on GitHub Releases. To improve connectivity in mainland China, third-party mirrors (`gh-proxy.org`, `cdn.gh-proxy.org`, `v4.gh-proxy.org`) are tried first, then `github.com` directly. Your system proxy settings are respected.
- **If a new version is found**: the package is downloaded to `%TEMP%`, its SHA-256 and Ed25519 signature are verified, and only then is the old build replaced and restarted.
- **Third parties**: GitHub and the mirror operators keep their own standard access logs (IP address, timestamp) under their own policies. The Software adds no identifiers of any kind. We cannot access those logs and do not use them to identify anyone.

## 4. Data stored on your device

| Location | Content | Notes |
| --- | --- | --- |
| `%APPDATA%\airsnip\config.toml` | Your settings | Delete it to restore defaults |
| `%TEMP%\airsnip\` | Long-screenshot log (status text) plus two frames captured when stitching fails to locate an offset | Written only while you use long screenshot; at most 6 pairs per process; rotates out above 4 MB |
| Your save folder (default `Pictures\airsnip`) | Screenshots you saved | Managed by you |
| Scheduled task `airsnip` | Startup entry (optional, off by default) | Can be removed in Settings at any time |

All of it stays on your machine: no upload, no backup, no sync. You can delete the config file and the log folder whenever you like.

## 5. Screen content, windows, and controls

- Screenshot content exists in memory only and is released when the overlay closes. It reaches the clipboard or a file only when you choose to copy or save.
- Window snapping and control-level capture use Windows UI Automation to read the **screen rectangles (position and size)** of the window under the cursor and its child controls, in order to draw the highlight and to decide which window a single click selects. The Software does not read text or other content inside those controls, and does not store or transmit the rectangles.
- Where an image ends up, and who sees it, is entirely your decision.

## 6. Clipboard

- Read: only when you press `F3` to paste an image from the clipboard.
- Written: only when you copy a screenshot or press "Send feedback".
- The Software does not monitor clipboard changes and never reads the clipboard in the background.

## 7. Sharing, transfer, and cross-border transfer

- No personal information is shared, transferred, or sold, and none is used for advertising or profiling.
- We operate no server and hold no database of user data.
- The only cross-border traffic is the version check request to GitHub (a third party, see section 3), which carries no user data.

## 8. Your controls

- **Stop network access**: Settings → About → turn off "Check automatically at startup".
- **Delete settings**: remove `%APPDATA%\airsnip\config.toml`.
- **Delete logs**: remove the `%TEMP%\airsnip\` folder (Settings → General → "Open log folder").
- **Uninstall**: the portable build is a single executable — delete it. If you enabled start with Windows, disable it in Settings first, or delete the scheduled task `airsnip`.
- **Ask us to delete**: the Software stores none of your data, so there is no copy for us to delete. If you believe otherwise, contact us as described in section 13.

## 9. Security

- Because no personal information is stored or transmitted, there is no central store of user data to be compromised.
- Update packages are protected by an Ed25519 signature and a SHA-256 checksum; a package that fails verification is never installed, which keeps the update channel from being tampered with.

## 10. Children

The Software is not directed at children and collects no personal information from users of any age.

## 11. This website

The Site is fully static: no analytics scripts, no web fonts, no CDN resources, no automatic third-party requests, and no tracking cookies.

The download buttons are links you click yourself: one to GitHub, one to a mirror in mainland China that simply forwards the same file from GitHub.

## 12. Changes to this policy

If a change in functionality changes how data is handled, we will update this page and the effective date above. Significant changes are also noted in the release notes on [GitHub Releases](https://github.com/bd-dxg/airsnip/releases).

## 13. Contact

- Questions, including privacy questions: <https://github.com/bd-dxg/airsnip/issues>

Please do not attach screenshots containing personal or sensitive information to an issue; public issues are visible to everyone. We will respond within a reasonable time.
