import { createBrowserRouter, Navigate } from 'react-router'
import RootLayout, { RouteFallback } from './Root'
import { DESIGNER_PATHS, HARDWARE_PATH, LEGACY_PATHS, LEGAL_PATHS, SITE_PATHS, SOFTWARE_PATH, loadDesigner } from './lib/route'

/**
 * Every view is its own chunk, fetched by its route: the designer never pulls
 * the particle engine, the landing never pulls the designer; react, three and
 * r3f are shared. A navigation keeps the current page on screen until the next
 * chunk is in.
 */
const legal = async () => ({ Component: (await import('./legal/LegalPage')).LegalRoute })

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    HydrateFallback: RouteFallback,
    children: [
      { index: true, lazy: async () => ({ Component: (await import('./App')).default }) },
      {
        // the three designers are children of one route, so hopping between
        // kinds keeps the engine (and its canvas) mounted
        path: DESIGNER_PATHS.grow,
        lazy: async () => ({ Component: (await loadDesigner()).DesignerRoute }),
        children: Object.values(DESIGNER_PATHS).map((path) => ({ path, element: null })),
      },
      { path: SITE_PATHS.solutions, lazy: async () => ({ Component: (await import('./pages/SolutionsPage')).default }) },
      { path: `${SITE_PATHS.solutions}/:id`, lazy: async () => ({ Component: (await import('./pages/SolutionPage')).default }) },
      { path: HARDWARE_PATH, lazy: async () => ({ Component: (await import('./hardware/HardwarePage')).default }) },
      { path: SOFTWARE_PATH, lazy: async () => ({ Component: (await import('./software/SoftwarePage')).default }) },
      { path: SITE_PATHS.faq, lazy: async () => ({ Component: (await import('./pages/FaqPage')).default }) },
      { path: SITE_PATHS.resources, lazy: async () => ({ Component: (await import('./pages/ResourcesPage')).default }) },
      { path: SITE_PATHS.blog, lazy: async () => ({ Component: (await import('./blog/BlogIndex')).default }) },
      { path: `${SITE_PATHS.blog}/:slug`, lazy: async () => ({ Component: (await import('./blog/BlogPost')).default }) },
      { path: SITE_PATHS.contact, lazy: async () => ({ Component: (await import('./pages/ContactPage')).default }) },
      ...Object.values(LEGAL_PATHS).map((path) => ({ path, lazy: legal })),
      ...Object.entries(LEGACY_PATHS).map(([from, to]) => ({ path: from, element: <Navigate to={to} replace /> })),
      { path: '*', lazy: async () => ({ Component: (await import('./legal/LegalPage')).NotFoundRoute }) },
    ],
  },
])
