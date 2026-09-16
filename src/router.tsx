import { createBrowserRouter, Navigate } from 'react-router'
import RootLayout, { RouteError, RouteFallback } from './Root'
import { DESIGNER_PATHS, HARDWARE_PATH, LEGACY_PATHS, LEGAL_PATHS, SITE_PATHS, SOFTWARE_PATH, loadDesigner } from './lib/route'

/**
 * Every view is its own chunk, fetched by its route: the designer never pulls
 * the particle engine, the landing never pulls the designer; react, three and
 * r3f are shared. A navigation keeps the current page on screen until the next
 * chunk is in.
 */
const legal = chunk(async () => ({ Component: (await import('./legal/LegalPage')).LegalRoute }))

const RELOADED = 'gc_chunk_reload'

/**
 * A route chunk that survives a deploy. The build hashes every chunk, so a
 * tab opened before a deploy asks for files that are no longer on the host
 * the first time it navigates: the import rejects ("Failed to fetch
 * dynamically imported module") and the page dies. The fix is a fresh
 * index.html, so the failed navigation becomes a full load of its target —
 * once: a second failure inside a minute (the host mid-upload, no network)
 * falls through to the root error page and its retry button.
 */
function chunk<T>(load: () => Promise<T>): () => Promise<T> {
  return async () => {
    try {
      return await load()
    } catch (err) {
      const last = Number(sessionStorage.getItem(RELOADED) ?? 0)
      if (Date.now() - last < 60_000) throw err
      sessionStorage.setItem(RELOADED, String(Date.now()))
      const to = router.state.navigation.location ?? router.state.location
      window.location.assign(to.pathname + to.search + to.hash)
      // the load is on its way: keep the router waiting rather than erroring
      return new Promise<T>(() => {})
    }
  }
}

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: RouteFallback,
    ErrorBoundary: RouteError,
    children: [
      { index: true, lazy: chunk(async () => ({ Component: (await import('./App')).default })) },
      {
        // the three designers are children of one route, so hopping between
        // kinds keeps the engine (and its canvas) mounted
        path: DESIGNER_PATHS.grow,
        lazy: chunk(async () => ({ Component: (await loadDesigner()).DesignerRoute })),
        children: Object.values(DESIGNER_PATHS).map((path) => ({ path, element: null })),
      },
      { path: SITE_PATHS.solutions, lazy: chunk(async () => ({ Component: (await import('./pages/SolutionsPage')).default })) },
      { path: `${SITE_PATHS.solutions}/:id`, lazy: chunk(async () => ({ Component: (await import('./pages/SolutionPage')).default })) },
      { path: HARDWARE_PATH, lazy: chunk(async () => ({ Component: (await import('./hardware/HardwarePage')).default })) },
      { path: SOFTWARE_PATH, lazy: chunk(async () => ({ Component: (await import('./software/SoftwarePage')).default })) },
      { path: SITE_PATHS.faq, lazy: chunk(async () => ({ Component: (await import('./pages/FaqPage')).default })) },
      { path: SITE_PATHS.resources, lazy: chunk(async () => ({ Component: (await import('./pages/ResourcesPage')).default })) },
      { path: SITE_PATHS.blog, lazy: chunk(async () => ({ Component: (await import('./blog/BlogIndex')).default })) },
      { path: `${SITE_PATHS.blog}/:slug`, lazy: chunk(async () => ({ Component: (await import('./blog/BlogPost')).default })) },
      { path: SITE_PATHS.contact, lazy: chunk(async () => ({ Component: (await import('./pages/ContactPage')).default })) },
      ...Object.values(LEGAL_PATHS).map((path) => ({ path, lazy: legal })),
      ...Object.entries(LEGACY_PATHS).map(([from, to]) => ({ path: from, element: <Navigate to={to} replace /> })),
      { path: '*', lazy: chunk(async () => ({ Component: (await import('./legal/LegalPage')).NotFoundRoute })) },
    ],
  },
])
