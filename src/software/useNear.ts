import { useEffect, useState, type RefObject } from 'react'
import { lowData, whenIdle } from '../lib/idle'

/**
 * True once `ref` comes within `margin` of the viewport, and stays true. Gates
 * the heavy mocks (React Flow, echarts) so their chunks load as the reader
 * approaches rather than with the page.
 */
export function useNear(ref: RefObject<HTMLElement | null>, margin = '600px'): boolean {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: `${margin} 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin, near])
  return near
}

/** True while `query` matches (SSR-safe: false until mounted). */
export function useMedia(query: string): boolean {
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const sync = () => setOn(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [query])
  return on
}

/**
 * True once the page has settled after mounting (the thread goes idle), unless
 * the reader saves data. Pairs with useNear to fetch a page's media ahead of
 * the scroll: `useNear(ref) || useIdle()`.
 */
export function useIdle(): boolean {
  const [idle, setIdle] = useState(false)
  useEffect(() => (lowData() ? undefined : whenIdle(() => setIdle(true))), [])
  return idle
}
