/**
 * Paths of the in-app routes. The route table itself is `src/router.tsx`
 * (React Router, one lazy chunk per view); the paths live here so links and the
 * designer catalog can name a route without importing the router.
 */

/** One designer engine, three catalogs: each kind has its own route. */
export const DESIGNER_PATHS = {
  grow: '/disenador',
  silo: '/disenador/silos',
  curing: '/disenador/maduracion',
} as const

/** Legal documents: plain reading pages, linked from the footer and the menu. */
export const LEGAL_PATHS = {
  terms: '/terminos',
  privacy: '/privacidad',
  regret: '/arrepentimiento',
} as const

/** The hardware product page: the Growcast + device, its sensor and its salidas. */
export const HARDWARE_PATH = '/hardware'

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
