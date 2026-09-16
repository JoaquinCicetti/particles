import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { lowData, whenIdle } from '../lib/idle'
import { fetchOnce, pageAt } from '../lib/pages'

/** The in-site path a link points at, or null for anything else. */
function pathOf(a: HTMLAnchorElement): string | null {
  if (a.target && a.target !== '_self') return null
  if (a.hasAttribute('download')) return null
  const url = new URL(a.href, window.location.href)
  if (url.origin !== window.location.origin) return null
  return url.pathname
}

/**
 * Fetch ahead, for every link on the site without touching them: a link's
 * route chunk starts loading on hover, focus or touch (the click comes
 * ~100–300 ms later) — never just because a link is on screen. On entering a
 * page, its own heavy parts (lib/pages `warm`) load once the thread is idle,
 * instead of waiting for the reader to scroll to them; that is skipped when
 * the reader saves data.
 */
export default function Prefetch() {
  const { pathname } = useLocation()

  // intent: one delegated listener for every link
  useEffect(() => {
    const onIntent = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.('a[href]')
      if (!(a instanceof HTMLAnchorElement)) return
      const path = pathOf(a)
      const page = path && path !== window.location.pathname ? pageAt(path) : undefined
      if (page) fetchOnce(page.load)
    }
    const opts = { passive: true, capture: true }
    document.addEventListener('pointerover', onIntent, opts)
    document.addEventListener('focusin', onIntent, opts)
    document.addEventListener('touchstart', onIntent, opts)
    return () => {
      document.removeEventListener('pointerover', onIntent, opts)
      document.removeEventListener('focusin', onIntent, opts)
      document.removeEventListener('touchstart', onIntent, opts)
    }
  }, [])

  // this page's heavy parts
  useEffect(() => {
    if (lowData()) return
    return whenIdle(() => {
      for (const load of pageAt(pathname)?.warm?.() ?? []) load.catch(() => {})
    })
  }, [pathname])

  return null
}
