/**
 * 三种语言的导航、侧边栏与默认主题 UI 文案。
 *
 * 这里只放 VitePress 自己渲染的文字（nav / sidebar / 搜索框 / 页脚 / 404 等）；
 * 页面正文与组件文案在 `data/copy/<lang>.ts`。
 */
import type { DefaultTheme } from 'vitepress'
import { THIRD_PARTY_URL } from './site'

type LocaleKey = 'root' | 'en' | 'ja'

interface NavCopy {
  prefix: string
  nav: DefaultTheme.NavItem[]
  sidebar: DefaultTheme.SidebarMulti
  search: DefaultTheme.LocalSearchOptions['translations']
  outline: string
  prev: string
  next: string
  lastUpdated: string
  returnToTop: string
  menu: string
  language: string
  notFound: NonNullable<DefaultTheme.Config['notFound']>
  footer: NonNullable<DefaultTheme.Config['footer']>
}

const ui: Record<LocaleKey, NavCopy> = {
  root: {
    prefix: '',
    nav: [
      { text: '快速上手', link: '/guide/getting-started' },
      { text: '功能', link: '/guide/features' },
      { text: '快捷键', link: '/guide/shortcuts' },
      { text: '常见问题', link: '/guide/faq' },
      { text: '关于', link: '/about/privacy' },
      { text: '下载', link: '/download' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '文档',
          items: [
            { text: '快速上手', link: '/guide/getting-started' },
            { text: '功能详解', link: '/guide/features' },
            { text: '快捷键', link: '/guide/shortcuts' },
            { text: '常见问题', link: '/guide/faq' },
          ],
        },
      ],
      '/about/': [
        {
          text: '关于',
          items: [
            { text: '性能数据与口径', link: '/about/performance' },
            { text: '隐私政策', link: '/about/privacy' },
            { text: '开源与许可', link: '/about/license' },
          ],
        },
      ],
    },
    search: {
      button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
      modal: {
        displayDetails: '显示详细列表',
        resetButtonTitle: '清除查询条件',
        backButtonTitle: '关闭搜索',
        noResultsText: '没有找到结果：',
        footer: {
          selectText: '选择',
          selectKeyAriaLabel: '回车键',
          navigateText: '切换',
          navigateUpKeyAriaLabel: '上箭头',
          navigateDownKeyAriaLabel: '下箭头',
          closeText: '关闭',
          closeKeyAriaLabel: 'Esc 键',
        },
      },
    },
    outline: '本页目录',
    prev: '上一篇',
    next: '下一篇',
    lastUpdated: '最后更新于',
    returnToTop: '回到顶部',
    menu: '菜单',
    language: '语言',
    notFound: {
      title: '页面不存在',
      quote: '这个地址没有内容，回到首页或快速上手看看。',
      linkLabel: '回到首页',
      linkText: '回到首页',
    },
    footer: {
      message: `GPL-3.0-only 开源 · <a href="/about/privacy">隐私政策</a> · <a href="${THIRD_PARTY_URL}" target="_blank" rel="noopener">第三方组件声明</a>`,
      copyright: '© AirSnip',
    },
  },

  en: {
    prefix: '/en',
    nav: [
      { text: 'Getting started', link: '/en/guide/getting-started' },
      { text: 'Features', link: '/en/guide/features' },
      { text: 'Shortcuts', link: '/en/guide/shortcuts' },
      { text: 'FAQ', link: '/en/guide/faq' },
      { text: 'About', link: '/en/about/privacy' },
      { text: 'Download', link: '/en/download' },
    ],
    sidebar: {
      '/en/guide/': [
        {
          text: 'Docs',
          items: [
            { text: 'Getting started', link: '/en/guide/getting-started' },
            { text: 'Features', link: '/en/guide/features' },
            { text: 'Shortcuts', link: '/en/guide/shortcuts' },
            { text: 'FAQ', link: '/en/guide/faq' },
          ],
        },
      ],
      '/en/about/': [
        {
          text: 'About',
          items: [
            { text: 'Performance', link: '/en/about/performance' },
            { text: 'Privacy policy', link: '/en/about/privacy' },
            { text: 'Open source and license', link: '/en/about/license' },
          ],
        },
      ],
    },
    search: {
      button: { buttonText: 'Search docs', buttonAriaLabel: 'Search docs' },
      modal: {
        displayDetails: 'Display detailed list',
        resetButtonTitle: 'Reset search criteria',
        backButtonTitle: 'Close search',
        noResultsText: 'No results found for',
        footer: {
          selectText: 'to select',
          selectKeyAriaLabel: 'Enter key',
          navigateText: 'to navigate',
          navigateUpKeyAriaLabel: 'Up arrow',
          navigateDownKeyAriaLabel: 'Down arrow',
          closeText: 'to close',
          closeKeyAriaLabel: 'Escape key',
        },
      },
    },
    outline: 'On this page',
    prev: 'Previous page',
    next: 'Next page',
    lastUpdated: 'Last updated',
    returnToTop: 'Back to top',
    menu: 'Menu',
    language: 'Language',
    notFound: {
      title: 'Page not found',
      quote: 'This address has no content. Try the home page or Getting started.',
      linkLabel: 'Go to home',
      linkText: 'Go to home',
    },
    footer: {
      message: `GPL-3.0-only open source · <a href="/en/about/privacy">Privacy policy</a> · <a href="${THIRD_PARTY_URL}" target="_blank" rel="noopener">Third-party notices</a>`,
      copyright: '© AirSnip',
    },
  },

  ja: {
    prefix: '/ja',
    nav: [
      { text: 'クイックスタート', link: '/ja/guide/getting-started' },
      { text: '機能', link: '/ja/guide/features' },
      { text: 'ショートカット', link: '/ja/guide/shortcuts' },
      { text: 'よくある質問', link: '/ja/guide/faq' },
      { text: 'アプリ情報', link: '/ja/about/privacy' },
      { text: 'ダウンロード', link: '/ja/download' },
    ],
    sidebar: {
      '/ja/guide/': [
        {
          text: 'ドキュメント',
          items: [
            { text: 'クイックスタート', link: '/ja/guide/getting-started' },
            { text: '機能', link: '/ja/guide/features' },
            { text: 'ショートカット', link: '/ja/guide/shortcuts' },
            { text: 'よくある質問', link: '/ja/guide/faq' },
          ],
        },
      ],
      '/ja/about/': [
        {
          text: 'アプリ情報',
          items: [
            { text: '性能データ', link: '/ja/about/performance' },
            { text: 'プライバシーポリシー', link: '/ja/about/privacy' },
            { text: 'オープンソースとライセンス', link: '/ja/about/license' },
          ],
        },
      ],
    },
    search: {
      button: { buttonText: 'ドキュメントを検索', buttonAriaLabel: 'ドキュメントを検索' },
      modal: {
        displayDetails: '詳細リストを表示',
        resetButtonTitle: '検索条件をクリア',
        backButtonTitle: '検索を閉じる',
        noResultsText: '結果が見つかりません：',
        footer: {
          selectText: '選択',
          selectKeyAriaLabel: 'Enter キー',
          navigateText: '移動',
          navigateUpKeyAriaLabel: '上矢印',
          navigateDownKeyAriaLabel: '下矢印',
          closeText: '閉じる',
          closeKeyAriaLabel: 'Esc キー',
        },
      },
    },
    outline: 'このページの目次',
    prev: '前へ',
    next: '次へ',
    lastUpdated: '最終更新',
    returnToTop: 'トップへ戻る',
    menu: 'メニュー',
    language: '言語',
    notFound: {
      title: 'ページが見つかりません',
      quote: 'このアドレスにコンテンツはありません。ホームかクイックスタートをご覧ください。',
      linkLabel: 'ホームへ戻る',
      linkText: 'ホームへ戻る',
    },
    footer: {
      message: `GPL-3.0-only オープンソース · <a href="/ja/about/privacy">プライバシーポリシー</a> · <a href="${THIRD_PARTY_URL}" target="_blank" rel="noopener">サードパーティライセンス</a>`,
      copyright: '© AirSnip',
    },
  },
}

/** 某个语言的 themeConfig；logo / socialLinks 在 config.mts 里统一加 */
export function themeConfigFor(key: LocaleKey): DefaultTheme.Config {
  const t = ui[key]
  return {
    nav: t.nav,
    sidebar: t.sidebar,
    search: { provider: 'local', options: { translations: t.search } },
    outline: { level: [2, 3], label: t.outline },
    docFooter: { prev: t.prev, next: t.next },
    lastUpdated: { text: t.lastUpdated, formatOptions: { dateStyle: 'medium' } },
    returnToTopLabel: t.returnToTop,
    sidebarMenuLabel: t.menu,
    langMenuLabel: t.language,
    externalLinkIcon: true,
    notFound: t.notFound,
    footer: t.footer,
  }
}

export const localePrefix: Record<LocaleKey, string> = {
  root: '',
  en: '/en',
  ja: '/ja',
}
