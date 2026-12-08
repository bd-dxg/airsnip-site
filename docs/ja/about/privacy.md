---
title: プライバシーポリシー
description: AirSnip のプライバシーポリシー：個人情報の収集・送信・販売は行いません。撮影、注釈、縦長撮影、ピン留めはすべてこの PC の中で完結し、ネットワークを使うのは更新確認だけで、オフにできます。
---

# プライバシーポリシー

**施行日：2026-11-25** · [English version ↓](#privacy-policy)

AirSnip（以下「本ソフト」）は Windows 上で動作するローカルのスクリーンショット注釈ツールです。本ポリシーの対象は本ソフトと本サイト（airsnip.bddxg.top、以下「本サイト」）です。

## 1. 基本方針

- 本ソフトは個人情報を**収集せず、送信せず、販売しません**。登録もログインも必要ありません。
- スクリーンショット、注釈、縦長撮影の結合、ピン留め、クイック保存は、すべてお使いの PC の中で完結します。
- テレメトリ、アクセス解析、広告、サードパーティ SDK はありません。
- ネットワークを使うのは**更新確認**だけ（第 3 節）で、オフにできます。

## 2. どのような場合にデータに触れるか

| 操作 | 本ソフトが触れるもの | その後の扱い |
| --- | --- | --- |
| スクリーンショット、縦長撮影、ピン留め | 画面のピクセル（選択した範囲） | メモリ上で描画・結合するだけで、オーバーレイを閉じると解放 |
| マウスをウィンドウ上に重ねる | 他のウィンドウとコントロールの画面上の矩形（位置とサイズ） | ハイライト枠の描画にのみ使用。保存も送信もしません |
| コピー | 選択範囲内の画像 | システムのクリップボードに書き込み、その後の行き先は利用者が決めます |
| クイック保存、名前を付けて保存 | 同じ画像 | 指定したパスに書き込みます |
| `F3` でクリップボードからピン留め | クリップボード内の画像 | 画面に表示するだけで、ディスクには書き込みません |
| 「フィードバック」 | バージョン、Windows のバージョンとビルド、ディスプレイと GPU の型番、主要なスイッチの状態 | クリップボードに書き込むだけで、貼り付けは利用者が行います |
| 更新確認 | なし | 第 3 節を参照 |

いずれも利用者が明示的に実行した操作です。本ソフトがバックグラウンドで画面、クリップボード、他のプログラムを読み取ることはありません。

## 3. 唯一のネットワーク通信：更新確認

- タイミング：起動から約 3 秒後に 1 回。設定 → 「アプリ情報」ページから手動で確認することもできます。
- オフにできます：設定 → 「アプリ情報」→ バージョン更新 → 「起動時に自動チェック」。オフにすると、本ソフトは一切のネットワークリクエストを行いません。
- リクエストの内容：数百バイトのバージョンマニフェスト（バージョン番号、ダウンロード URL、署名）を取得する HTTP GET です。User-Agent は固定の `airsnip-updater` です。
- **送信しないもの**：デバイス識別子、アカウント、ライセンス、スクリーンショットの内容、利用履歴、その他利用者を特定できる情報。
- リクエスト先：GitHub Releases のバージョンマニフェスト。中国国内の回線を考慮し、サードパーティのミラー（`gh-proxy.org`、`cdn.gh-proxy.org`、`v4.gh-proxy.org`）を優先し、失敗したら `github.com` へ直接接続します。システムのプロキシ設定に従います。
- 新しいバージョンが見つかった場合：インストーラーを `%TEMP%` にダウンロードし、SHA-256 と Ed25519 署名を検証し、通った場合だけスクリプトが旧バージョンを置き換えて再起動します。
- 補足：GitHub とミラーの運営者は第三者として、それぞれのポリシーに基づき通常のアクセスログ（IP、日時など）を記録します。本ソフトは追加の識別子を一切付けず、当方もそれらのログにアクセスできず、利用者を特定することはありません。

## 4. お使いの PC に保存されるデータ

| 場所 | 内容 | 説明 |
| --- | --- | --- |
| `%APPDATA%\airsnip\config.toml` | 変更した設定 | 削除すると初期値に戻ります |
| `%TEMP%\airsnip\` | 縦長撮影のログ（状態テキスト）と、位置合わせに失敗したときの 2 フレーム | 縦長撮影を使ったときだけ書き込まれ、1 プロセスで最大 6 組、4 MB を超えると自動でローテーションして上書き |
| 設定した保存先（既定は「ピクチャ\airsnip」） | 保存したスクリーンショット | 利用者が管理します |
| タスクスケジューラの `airsnip` | 自動起動の項目（任意、既定はオフ） | 設定パネルでいつでも解除できます |

これらのデータはすべてこの PC の中だけにあり、本ソフトは送信もバックアップも同期もしません。ログと設定はいつでもまとめて削除でき、削除しても利用に影響しません。

## 5. 画面の内容、ウィンドウ、コントロールの情報

- スクリーンショットの内容はメモリ上にだけ存在し、オーバーレイを閉じると解放されます。利用者がコピーまたは保存したときだけ、クリップボードやファイルに書き込まれます。
- ウィンドウ吸着とコントロール単位の捕捉は、Windows UI Automation を使ってカーソル下のウィンドウとその子コントロールの**画面上の矩形（位置とサイズ）**を読み取り、ハイライト枠の描画と「クリックでどのウィンドウを選ぶか」の判定に使います。コントロール内の文字やウィンドウの内容は読み取らず、これらの矩形も保存・送信しません。
- 画像を最終的にどこへ送り、誰に見せるかは利用者が決めることで、本ソフトは関与しません。

## 6. クリップボード

- 読み取り：`F3` でクリップボードからピン留めするときだけ、クリップボード内の画像を読み取ります。
- 書き込み：スクリーンショットをコピーしたとき、または「フィードバック」を押したときだけ書き込みます。
- 本ソフトはクリップボードの変化を監視せず、バックグラウンドで内容を読み取ることはありません。

## 7. データの共有、譲渡、越境移転

- 個人情報の共有、譲渡、販売は行わず、広告配信やプロファイリングにも使用しません。
- 当方はサーバーを持たず、データを収集するデータベースもありません。
- 唯一の越境アクセスは、更新確認時に GitHub（第三者。第 3 節）へ送るリクエストで、そこに利用者のデータは含まれません。

## 8. 利用者の制御

- **通信を止める**：設定 → 「アプリ情報」→ 「起動時に自動チェック」をオフ。
- **設定を削除する**：`%APPDATA%\airsnip\config.toml` を削除。
- **ログを削除する**：`%TEMP%\airsnip\` フォルダーを削除（設定 → 「一般」ページ下部に「ログフォルダーを開く」ボタンがあります）。
- **アンインストール**：ポータブル版は exe を削除するだけです。自動起動を有効にしていた場合は、先に設定パネルで解除するか、タスクスケジューラの `airsnip` を削除してください。
- **削除の依頼**：本ソフトは利用者のデータを一切保存しないため、当方が削除すべき複製はありません。もし存在すると考えられる場合は、第 13 節の方法でご連絡ください。

## 9. データの安全性

- 個人情報を保存も送信もしないため、「集中管理された利用者データが攻撃される」という種類のリスク面がありません。
- 更新パッケージは Ed25519 のデジタル署名と SHA-256 の検証を使用し、検証に通らない場合は置き換えを実行しません。更新経路の改ざんを防ぐためです。

## 10. 子どものプライバシー

本ソフトは子ども向けではなく、年齢を問わず利用者の個人情報を収集しません（そもそも収集していません）。

## 11. 本サイト

本サイトは完全な静的ページです。アクセス解析スクリプトを使わず、Web フォントや CDN リソースを読み込まず、サードパーティへの自動リクエストも行わず、追跡用の Cookie も設定しません。

ダウンロードボタンは利用者が押した先へのリンクです。1 つは GitHub、もう 1 つは中国国内のミラー（GitHub のファイルを転送するだけで内容は同一）です。

## 12. 本ポリシーの変更

機能の変更によりデータの取り扱いが変わる場合は、本ページを更新し、上部の施行日を変更します。影響の大きい変更は [GitHub Releases](https://github.com/bd-dxg/airsnip/releases) の説明にも記載します。

## 13. お問い合わせ

- 不具合報告およびプライバシーに関するご質問：<https://github.com/bd-dxg/airsnip/issues>

issue を投稿する際、個人情報や機微な内容を含むスクリーンショットを添付しないでください。公開 issue の内容は誰でも閲覧できます。合理的な期間内に返信します。

---

# Privacy Policy

**Effective date: 2026-11-25** · [日本語 ↑](#プライバシーポリシー)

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
