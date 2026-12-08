import type { SiteCopy } from '../types'
import {
  screenshots,
  scopeTitles,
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

/** 日本語：中国語の原文から翻訳。用語はアプリ本体の src/i18n に合わせる。 */
export const ja: SiteCopy = {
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
