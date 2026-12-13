/**
 * 全站统一主题同步工具（Single Source of Truth）
 * 覆盖：/、/guide/ 及全量文档、/product-selection、/min-profit-model
 * 统一 localStorage 键名：junday-theme（值 'day' | 'night'）
 * 同时双向同步 VitePress 原生 vitepress-theme-appearance、html.dark 与 data-theme
 */

export type JundayThemeMode = 'day' | 'night'

export const JUNDAY_THEME_KEY = 'junday-theme'
export const VP_APPEARANCE_KEY = 'vitepress-theme-appearance'

const LEGACY_KEYS = [
  'junday_editorial_theme_v3',
  'junday_ps_theme_v1',
  'mpm_theme',
]

export function readStoredTheme(): JundayThemeMode {
  if (typeof window === 'undefined') return 'day'
  try {
    const unified = window.localStorage.getItem(JUNDAY_THEME_KEY)
    if (unified === 'night' || unified === 'day') return unified

    const vp = window.localStorage.getItem(VP_APPEARANCE_KEY)
    if (vp === 'dark') return 'night'
    if (vp === 'light') return 'day'

    for (const key of LEGACY_KEYS) {
      const val = window.localStorage.getItem(key)
      if (val === 'night' || val === 'dark') return 'night'
      if (val === 'day' || val === 'light') return 'day'
    }
  } catch {
    // 忽略隐私模式存储限制
  }
  return 'day'
}

export function applyThemeToDom(mode: JundayThemeMode) {
  if (typeof document === 'undefined') return
  const isNight = mode === 'night'
  const root = document.documentElement
  root.classList.toggle('dark', isNight)
  root.setAttribute('data-theme', isNight ? 'dark' : 'light')
}

export function persistTheme(mode: JundayThemeMode) {
  applyThemeToDom(mode)
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(JUNDAY_THEME_KEY, mode)
    window.localStorage.setItem(VP_APPEARANCE_KEY, mode === 'night' ? 'dark' : 'light')
  } catch {
    // 忽略存储限制
  }
}
