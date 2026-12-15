/** 日本語の文案：ホームの各セクション、ダウンロードカード、デモステージ。 */
import type { SiteCopy } from '../types'

export const description =
  '2 MB 未満の Windows 用スクリーンショット注釈ツール（Rust、CPU のみで描画、待機時 CPU 0%）'

export const siteTitle = 'AirSnip'

export const release: SiteCopy['release'] = {
  title: '今回のアップデート内容',
  latest: '最新',
  changes: [
    {
      icon: 'update',
      title: 'バックグラウンドで静かな自動更新',
      body: '「アプリ情報」→ バージョン更新のスイッチが三択になりました：バックグラウンドで自動更新（既定）、確認して通知、オフ。自動更新では起動時に新バージョンを確認し、あれば裏でダウンロードして署名を検証し、自分で終了したときまたは次回起動時に差し替えます。撮影・注釈・ピン留めの最中には割り込みません。ダウンロードや検証に失敗すれば静かに諦めます。旧設定の選択は引き継がれます。',
    },
    {
      icon: 'toggle',
      title: '画面の色取得をオフにできるように',
      body: '設定 → 「一般」ページに「画面の色取得と拡大鏡」の行が増えました。オフにするとカーソル横の色表示が出なくなり、C でのコピー、Shift での形式切替、矢印キーでのサンプル位置の微調整も無効になります。既定はオンのままなので、アップデートしてもこれまでの使い心地は変わりません。',
    },
    {
      icon: 'layout',
      title: 'マルチディスプレイでツールバーとトレイメニューが迷わない',
      body: '画面をまたいで範囲を選ぶと、ツールバーは仮想デスクトップ全体を基準に置かれていたため、2 画面の継ぎ目で切れていました。今は選択範囲のあるディスプレイのワークエリアに置かれ、タスクバーにも重なりません。副画面的トレイアイコンの右クリックメニューと設定ウィンドウも、カーソルのあるディスプレイに合わせて表示され、プライマリ画面に引き戻されません。',
    },
    {
      icon: 'window',
      title: '透明なクリックスルー層が吸着を邪魔しなくなる',
      body: 'タッチキーボードや一部の画面録画ソフトは画面全体を覆う透明な層を置きます。それが開いていると、ウィンドウ吸着とコントロール単位の吸着が効かず、カーソルをどこに置いても画面全体がハイライトされていました。完全に透明でマウスを受け取らない層はスキップされます。あわせて、設定 → 「一般」の起動時のショートカット表示のスイッチが常にオフに見える不具合も直りました。',
    },
  ],
  more: '完全なリリースノート',
  moreNote: '（SHA256 チェックサム付き）',
}

export const audiences: SiteCopy['audiences'] = [
  {
    title: '資料作成やバグ報告でよく撮る',
    description: 'ホットキーで撮って、注釈してすぐ貼り付け。',
  },
  {
    title: '古い PC / ミニ PC / 仮想マシン / リモートデスクトップ',
    description: 'GPU 不要、メモリもわずか、起動も気になりません。',
  },
  { title: 'ソフトを入れたくない', description: 'exe 1 つ。削除すれば跡形も残りません。' },
  { title: 'プライバシーが気になる', description: 'すべてローカル処理。アップロードなし、テレメトリなし。' },
]

export const capabilities: SiteCopy['capabilities'] = [
  {
    index: '1',
    title: 'ドラッグだけで描ける',
    text: '矩形、楕円、矢印、直線、フリーハンド：ドラッグ 1 回で描け、矢印は S 字の曲線にもできます。',
    keys: '1 / 2 / 8',
    link: 'デモで {keys} を試す →',
  },
  {
    index: '2',
    title: '書いたあとで直せる',
    text: 'テキスト、連番バッジ、再編集：選択したオブジェクトは移動も拡大縮小もでき、角丸や線幅もその場で調整できます。',
    keys: '3 / 7 / V',
    link: 'デモで {keys} を試す →',
  },
  {
    index: '3',
    title: '隠すところは隠す',
    text: 'ぼかし、マーカー、スポットライト：見せたくない部分を隠し、伝えたい部分は隠しません。',
    keys: '4 / 5 / 6',
    link: 'デモで {keys} を試す →',
  },
]

export const download: SiteCopy['download'] = {
  mirrorLabel: 'AirSnip {version} をダウンロード（中国国内ミラー）',
  officialLabel: 'GitHub 公式リンク',
  meta: '{platform} · {portable} · 約 {size}',
  note: 'どちらのリンクも同じ zip です。ミラーは GitHub のファイルを転送するだけで内容は同一。github.com に接続できないときに使ってください。',
  allReleases: 'GitHub で全バージョンを見る',
  portable: 'インストール不要',
}

export const sections: SiteCopy['sections'] = {
  capsTitle: '注釈ツールは 3 グループ',
  capsLead:
    '注釈ツールは用途別に 3 グループ。上のデモですべて試せます。実際の撮影では数字キーですぐ切り替わります。',
  statsTitle: '実測値',
  statsLead:
    '以下は作者が目標マシン（2560×1440、内蔵 GPU のみ）で測った値です。環境によって変わります。',
  statsMethodLink: '測定方法を見る',
  tourTitle: '画面',
  tourLead:
    '1 枚目は F1 を押した後のオーバーレイ。残りはアプリの設定画面で、自前描画のためシステムのライト / ダークに追従します。',
  tourTabsAria: '画面のスクリーンショット',
  reasonsTitle: 'なぜここまで小さいのか',
  reasons: [
    {
      title: 'ランタイムがない',
      text: 'Electron / WebView / .NET ランタイムを使いません。画面と注釈は Rust が直接描き、常駐部分はホットキーを待つだけです。',
    },
    {
      title: 'サイズと常駐量',
      text: '同種のツールはランタイムを同梱したり Electron を使ったりすることが多く、インストーラーは数十〜数百 MB、常駐メモリも数百 MB 規模になります。',
    },
    {
      title: 'GPU に頼らない',
      text: 'CPU のみで描画：内蔵 GPU のミニ PC、仮想マシン、リモートデスクトップでも同じように滑らかです。',
    },
    {
      title: 'ローカル処理',
      text: '撮影と注釈はすべてこの PC の中で完結し、アップロードもテレメトリもありません。ネットワークを使うのは更新確認だけで、オフにできます。',
    },
    {
      title: '削除すればアンインストール',
      text: 'exe を削除するだけ。レジストリには書き込みません。自動起動はタスクスケジューラを使います。',
    },
  ],
  ossTitle: 'オープンソース',
  ossLicenseIntro: 'AirSnip は',
  ossLicenseText: 'GPL-3.0-only',
  ossLicenseMid: ' で公開しています。ソースコードと不具合報告は',
  ossRepoText: 'GitHub',
  ossLicenseOutro:
    ' にあります。サードパーティの依存はすべて寛容なライセンス（MIT / Apache-2.0 / BSD / Zlib / IJG など）で、一覧は ',
  ossThirdPartyText: 'サードパーティライセンス',
  ossLicenseEnd: '。',
  ossStackIntro:
    '技術スタック：Rust（edition 2024）、windows-rs、tiny-skia（ベクターのラスタライズ）、DirectWrite（文字）、GDI BitBlt（画面取得）。不具合や質問は',
  ossIssuesText: 'Issues',
  ossStackOutro: ' へ。',
  downloadTitle: 'ダウンロード',
  downloadFootnote: '解凍するだけで使え、インストールは不要です。起動手順と設定ファイルの場所は',
  gettingStartedText: 'クイックスタート',
  downloadFootnoteEnd: 'へ。',
  toolsTitle: '注釈ツール',
  toolsLead:
    'オーバーレイで数字キーを押すと切り替わります。キーは変更可能。選択したオブジェクトは引き続き移動・拡大縮小・色変更ができます。',
  toolsFootnote:
    '曲線の矢印を選択すると 1/3 と 2/3 の位置にハンドルが出て、S 字に引けます。ダブルクリックで直線に戻ります。矩形、マーカー、ぼかし、スポットライトは角丸に対応しています。',
  audienceTitle: 'こんな人に',
}

export const demo: SiteCopy['demo'] = {
  noticeBefore: 'アプリでは',
  noticeMiddle: 'を押すだけでこの 10 種類のツールに切り替わります（設定で変更可、透かしは',
  noticeAfter: '）。ここでも押せますが、簡略化したデモで全機能ではありません。',
  stageAria: '注釈デモ：1–9 または 0 でツール切り替え、V で移動に戻る、Esc で選択解除',
  inkAria: '注釈デモ領域',
  radiusAria: '角丸の半径',
  badgeToggleAria: 'バッジの形を切り替え',
  badgeMenu: { num: '数字', check: 'チェック', cross: 'バツ' },
  textInputAria: '注釈テキスト',
  themeGroupAria: 'デモのアプリテーマ',
  themeLight: 'ライト',
  themeDark: 'ダーク',
  replay: 'デモを再生し直す',
  clear: 'クリア',
  pointer: {
    widthTitle: 'この辺でホイールを回す',
    widthSub: '枠が太くなります',
    radiusTitle: '内側へドラッグ',
    radiusSub: '角丸が大きくなります',
  },
  captions: [
    '① 矩形をドラッグで描く',
    '② 右上の小さな点を内側へドラッグ → 角丸が大きくなる',
    '③ この辺でホイールを回す → 枠が太くなる',
  ],
  hintRect:
    '右上の小さな点をドラッグすると角丸、8 つの白いハンドルをドラッグすると拡大縮小。移動したいときは左端の「移動」を押してからドラッグし、矩形の上でホイールを回すと線幅が変わります（Ctrl で 3 倍）。右上のボタンでアプリのライト / ダークも切り替えられます（アプリには「システムに従う」もあります）。',
  hintMove:
    '注釈をクリックすると選択でき、ドラッグでまとめて移動できます。ツールを変えて描き続けられ、描いたあともハンドルで調整できます。',
  hintToolSuffix: '。ステージで試してみてください。',
  hintNarrow:
    '狭い画面では完成状態を表示しています。マウスのある PC で開くと、角丸をドラッグしたりホイールで線幅を変えたりできます。',
  allToolsLink: '注釈ツール一覧 →',
  toolbarAria: '注釈ツールバー（デモ）',
  swatchAria: '色スロット {n}（ダブルクリックで変更）',
  gradientSwatchAria: 'グラデーションスウォッチ',
  gradientSwatchTitle: 'グラデーションスウォッチ（ダブルクリックで切り替え）',
  colorPanel: {
    hueAria: '色相',
    svAria: '彩度と明度',
    quickAria: 'クイックカラー {hex}',
  },
  actions: {
    move: '移動',
    fill: '塗り',
    line: '線種',
    undo: '元に戻す',
    redo: 'やり直し',
    pin: 'ピン留め',
    longshot: '縦長撮影',
    copy: 'コピー',
    quickSave: 'クイック保存',
    save: '保存',
  },
  toolHints: {
    rect: '枠をドラッグ、内側の点で角丸',
    arrow: '矢印をドラッグ、破線の点で曲げる',
    text: 'クリックで入力、ダブルクリックで再編集',
    blur: '隠したい部分を囲み、ホイールで強さ調整',
    highlight: '半透明の乗算、文字は隠れません',
    glow: '選択範囲だけ明るく、複数重ねられます',
    number: 'クリックで連番、▾ でチェックやバツ',
    line: 'Shift で水平 / 垂直 / 45°',
    ellipse: 'Shift で正円、塗りも可',
    freehand: '自由に描画、2px 間隔で平滑化',
  },
  status: {
    radiusStroke: '角丸 {radius}px · 線幅 {stroke}px',
    stroke: '線幅 {stroke}px',
    blur: 'ぼかし {radius}px · 角丸 {corner}px',
    fontSize: '文字サイズ {size}px',
    corner: '角丸 {corner}px',
    badgeNum: '番号 {value}',
    badgeCheck: 'チェックバッジ',
    badgeCross: 'バツバッジ',
  },
}
