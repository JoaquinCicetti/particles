/**
 * Paths of the in-app routes. The route table itself is `src/router.tsx`
 * (React Router, one lazy chunk per view); the paths live here so links and the
 * designer catalog can name a route without importing the router.
 */

/** One designer engine, three catalogs: each kind has its own route. */
export const DESIGNER_PATHS = {
  grow: '/designer',
  silo: '/designer/silos',
  curing: '/designer/curing',
} as const

/** Legal documents: plain reading pages, linked from the footer and the menu. */
export const LEGAL_PATHS = {
  terms: '/terms',
  privacy: '/privacy',
  regret: '/withdrawal',
} as const

/** The hardware product page: the Growcast + device, its sensor and its salidas. */
export const HARDWARE_PATH = '/hardware'

/** The software product page: the platform — paneles, automatizaciones, alarmas, trazabilidad, MCP. */
export const SOFTWARE_PATH = '/software'

/** The site's first URLs were Spanish; links out there still point at them. */
export const LEGACY_PATHS: Record<string, string> = {
  '/disenador': DESIGNER_PATHS.grow,
  '/disenador/silos': DESIGNER_PATHS.silo,
  '/disenador/maduracion': DESIGNER_PATHS.curing,
  '/terminos': LEGAL_PATHS.terms,
  '/privacidad': LEGAL_PATHS.privacy,
  '/arrepentimiento': LEGAL_PATHS.regret,
}

export type LegalDoc = keyof typeof LEGAL_PATHS

/** A pathname without its trailing slash (`/` stays `/`). */
export const bare = (path: string) => path.replace(/\/+$/, '') || '/'

export const legalDocAt = (path: string): LegalDoc | null =>
  (Object.keys(LEGAL_PATHS) as LegalDoc[]).find((k) => LEGAL_PATHS[k] === bare(path)) ?? null

export type DesignerKind = keyof typeof DESIGNER_PATHS

export const designerKindAt = (path: string): DesignerKind | null =>
  (Object.keys(DESIGNER_PATHS) as DesignerKind[]).find((k) => DESIGNER_PATHS[k] === bare(path)) ?? null

/** The designer chunk: the router's lazy route and the hover prefetch share it. */
export const loadDesigner = () => import('../designer/Designer')
