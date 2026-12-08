/** 语言 → 文案的映射与按路径查找。纯数据，可被 config.mts 在 Node 端直接引用。 */
import type { SiteCopy } from './types'
import { zh } from './zh'
import { en } from './en'
import { ja } from './ja'

/** 键与 config.mts 的 locales 键一致：root = 中文（根路径） */
export const copies: Record<string, SiteCopy> = { root: zh, en, ja }

/** 按页面相对路径（如 'en/guide/faq.md'）取文案；构建期生成 meta 时用 */
export function copyForPath(relativePath: string): SiteCopy {
  if (relativePath.startsWith('en/')) return en
  if (relativePath.startsWith('ja/')) return ja
  return zh
}
