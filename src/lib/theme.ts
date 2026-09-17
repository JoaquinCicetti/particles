/**
 * The site's theme: `dark` (the default, <html class="dark"> in index.html)
 * or `light`. The choice lives in localStorage under `gc_theme`; index.html
 * reads it before the first paint so a light reader never sees a dark flash.
 * Applying it is one class on <html>: the shadcn tokens in global.css switch
 * under `.dark`, and everything on the site is drawn from them.
 */
import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'
export const THEME_KEY = 'gc_theme'

const listeners = new Set<() => void>()

const read = (): Theme => (typeof document !== 'undefined' && !document.documentElement.classList.contains('dark') ? 'light' : 'dark')

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    /* private mode: the choice lasts the page */
  }
  for (const l of listeners) l()
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

/** The current theme, live. */
export const useTheme = () => useSyncExternalStore(subscribe, read, () => 'dark' as Theme)
