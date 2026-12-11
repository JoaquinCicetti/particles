type Connection = { saveData?: boolean; effectiveType?: string }

/** The reader asked to save data, or the link is too slow to fetch ahead. */
export const lowData = () => {
  const c = (navigator as Navigator & { connection?: Connection }).connection
  return !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType ?? ''))
}

/** Run `fn` when the main thread is idle (at the latest after `timeout` ms); returns a cancel. */
export function whenIdle(fn: () => void, timeout = 2000): () => void {
  // Safari has no requestIdleCallback
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(fn, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(fn, 300)
  return () => clearTimeout(id)
}
