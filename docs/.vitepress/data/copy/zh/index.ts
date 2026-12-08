import type { SiteCopy } from '../types'
import {
  scopeTitles,
  screenshots,
  shortcuts,
  stats,
  statsFootnote,
  table,
  tools,
} from './shared'
import {
  audiences,
  capabilities,
  demo,
  description,
  download,
  release,
  sections,
  siteTitle,
} from './home'

/** 简体中文：站点源语言，其余语言以此为基准翻译。 */
export const zh: SiteCopy = {
  description,
  siteTitle,
  stats,
  statsFootnote,
  tools,
  shortcuts,
  scopeTitles,
  table,
  screenshots,
  release,
  audiences,
  capabilities,
  download,
  sections,
  demo,
}
