import { Outlet, ScrollRestoration } from 'react-router'

/**
 * The shell around every route: a new page starts at the top, back/forward
 * returns to where you were. The landing still pins itself to the top on load
 * (see bindScroll), because its 3D story assumes scroll 0.
 */
export default function RootLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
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
