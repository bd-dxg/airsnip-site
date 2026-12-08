import { writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig, type HeadConfig } from 'vitepress'
import { REPO_URL } from './data/site'
import { copyForPath } from './data/copy/lookup'
import { zh } from './data/copy/zh'
import { en } from './data/copy/en'
import { ja } from './data/copy/ja'
import { themeConfigFor } from './data/nav'

/** 站点域名由环境变量提供，未设置时不生成 og:url / sitemap / robots 的 sitemap 行 */
const siteUrl = process.env.SITE_URL?.replace(/\/+$/, '')
/** 子路径部署时通过 BASE 覆盖，默认部署在根路径 */
const base = process.env.BASE ?? '/'

const head: HeadConfig[] = [
  ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: '16x16 32x32 48x48' }],
  ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
  ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png`, sizes: '180x180' }],
  ['meta', { name: 'theme-color', content: '#1b6ba6' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:site_name', content: 'AirSnip' }],
  ['meta', { property: 'og:image', content: `${siteUrl ?? ''}${base}images/hero.webp` }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
]
if (siteUrl) {
  head.push(['meta', { property: 'og:url', content: `${siteUrl}${base}` }])
}

const sharedTheme = {
  logo: `${base}favicon.svg`,
  socialLinks: [{ icon: 'github' as const, link: REPO_URL, ariaLabel: 'GitHub' }],
}

export default defineConfig({
  lang: 'zh-CN',
  title: zh.siteTitle,
  description: zh.description,
  base,
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  head,
  sitemap: siteUrl ? { hostname: siteUrl } : undefined,
  markdown: {
    // 站内链接在构建时校验，避免死链
    externalLinks: { target: '_blank', rel: 'noopener' },
  },
  transformHead({ pageData }) {
    const copy = copyForPath(pageData.relativePath)
    const title = pageData.frontmatter.title
    const description = pageData.frontmatter.description
    const tags: HeadConfig[] = []
    if (title) {
      tags.push(['meta', { property: 'og:title', content: `${title} | ${copy.siteTitle}` }])
    }
    if (description) {
      tags.push(['meta', { property: 'og:description', content: description }])
      tags.push(['meta', { name: 'twitter:description', content: description }])
    }
    return tags
  },
  async buildEnd(siteConfig) {
    const lines = ['User-agent: *', 'Allow: /', '']
    if (siteUrl) lines.push(`Sitemap: ${siteUrl}${base}sitemap.xml`, '')
    await writeFile(resolve(siteConfig.outDir, 'robots.txt'), lines.join('\n'), 'utf8')
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/',
      title: zh.siteTitle,
      description: zh.description,
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      title: en.siteTitle,
      description: en.description,
      themeConfig: { siteTitle: en.siteTitle, ...sharedTheme, ...themeConfigFor('en') },
    },
    ja: {
      label: '日本語',
      lang: 'ja',
      link: '/ja/',
      title: ja.siteTitle,
      description: ja.description,
      themeConfig: { siteTitle: ja.siteTitle, ...sharedTheme, ...themeConfigFor('ja') },
    },
  },
  themeConfig: {
    siteTitle: zh.siteTitle,
    ...sharedTheme,
    ...themeConfigFor('root'),
  },
})
