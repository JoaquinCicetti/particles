import { useLayoutEffect } from 'react'
import { useIntl } from 'react-intl'
import { isRouteErrorResponse, Outlet, useLocation, useNavigationType, useRouteError } from 'react-router'
import { M } from './i18n/messages'
import Prefetch from './site/Prefetch'

/** Where each history entry was scrolled to, for back/forward. In memory only: a reload starts at the top (or its hash). */
const positions = new Map<string, number>()

/**
 * Scroll on navigation, deterministically: back/forward returns to where you
 * were; a link to a `#fragment` lands on that element (its `scroll-margin-top`
 * clears the fixed header); anything else starts at the top. The router's own
 * ScrollRestoration keyed every cold load as "default", so a reload of one
 * page could land at another page's position, and a hash was ignored.
 */
function ScrollManager() {
  const location = useLocation()
  const type = useNavigationType()

  useLayoutEffect(() => {
    const save = () => positions.set(location.key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [location.key])

  useLayoutEffect(() => {
    const saved = type === 'POP' ? positions.get(location.key) : undefined
    if (saved !== undefined) {
      window.scrollTo(0, saved)
      return
    }
    if (location.hash) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location, type])

  return null
}

/** The shell around every route, with the scroll manager and the link prefetcher. The landing still pins itself to the top on load (see bindScroll), because its 3D story assumes scroll 0. */
export default function RootLayout() {
  return (
    <>
      <Outlet />
      <ScrollManager />
      <Prefetch />
    </>
  )
}

/** Shown while the first route's chunk loads. */
export function RouteFallback() {
  return (
    <div className="loader" role="status">
      <span className="splash-logo" aria-hidden />
    </div>
  )
}

/**
 * The page when a route cannot be shown: a chunk that failed twice (see
 * `chunk` in router.tsx) or a render error. Plain elements only — nothing
 * lazy, since a missing chunk is the usual reason we are here.
 */
export function RouteError() {
  const t = useIntl().formatMessage
  const err = useRouteError()
  const status = isRouteErrorResponse(err) ? err.status : undefined
  return (
    <div className="loader route-error" role="alert">
      <span className="splash-logo" aria-hidden />
      <p className="route-error-title">{t(M.routeErrorTitle)}</p>
      {status && <span className="metric-note">{status}</span>}
      <button
        type="button"
        className="cta route-error-retry"
        onClick={() => {
          sessionStorage.removeItem('gc_chunk_reload')
          window.location.reload()
        }}
      >
        {t(M.routeErrorRetry)}
      </button>
    </div>
  )
}
