/**
 * 文案层入口：按当前页面语言取文案，并给出语言路径前缀。
 *
 * VitePress 的 `useData().localeIndex` 是 'root'（中文，根路径）/ 'en' / 'ja'，
 * 与 config.mts 的 locales 键一致。
 */
import { computed, type ComputedRef } from 'vue'
import { useData } from 'vitepress'
import type { SiteCopy, Scope } from './types'
import { copies } from './lookup'
import { zh } from './zh'

export type { SiteCopy, Scope }

/** 当前语言的文案 */
export function useCopy(): ComputedRef<SiteCopy> {
  const { localeIndex } = useData()
  return computed(() => copies[localeIndex.value] ?? zh)
}

/** 当前语言的路径前缀：中文 ''，英文 '/en'，日文 '/ja' */
export function useLocalePrefix(): ComputedRef<string> {
  const { localeIndex } = useData()
  return computed(() => (localeIndex.value === 'root' ? '' : `/${localeIndex.value}`))
}

/** 把 `{name}` 占位符换成实际值 */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in vars ? String(vars[key]) : whole,
  )
}
