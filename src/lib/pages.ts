import { matchPath } from 'react-router'
import { DESIGNER_PATHS, HARDWARE_PATH, LEGAL_PATHS, SITE_PATHS, SOFTWARE_PATH, loadDesigner } from './route'

/**
 * The views' chunks, shared by the router (its lazy routes) and the
 * prefetcher (site/Prefetch), so a hovered link fetches exactly what the
 * navigation will ask for. `warm` lists what a view loads on its own after it
 * mounts — the heavy pieces gated behind the scroll — so entering the page
 * can fetch them ahead of the reader.
 */
export const pages = {
  home: () => import('../App'),
  designer: loadDesigner,
  solutions: () => import('../pages/SolutionsPage'),
  solution: () => import('../pages/SolutionPage'),
  hardware: () => import('../hardware/HardwarePage'),
  software: () => import('../software/SoftwarePage'),
  faq: () => import('../pages/FaqPage'),
  resources: () => import('../pages/ResourcesPage'),
  blog: () => import('../blog/BlogIndex'),
  blogPost: () => import('../blog/BlogPost'),
  contact: () => import('../pages/ContactPage'),
  legal: () => import('../legal/LegalPage'),
}

const softwareParts = () => [import('../software/charts'), import('../software/flow')]
const noteParts = () => [import('../software/charts'), import('../ui/automation/AutomationFlow')]

type Page = {
  paths: string[]
  load: () => Promise<unknown>
  warm?: () => Promise<unknown>[]
}

const PAGES: Page[] = [
  { paths: ['/'], load: pages.home },
  { paths: Object.values(DESIGNER_PATHS), load: pages.designer },
  { paths: [SITE_PATHS.solutions], load: pages.solutions },
  { paths: [`${SITE_PATHS.solutions}/:id`], load: pages.solution },
  { paths: [HARDWARE_PATH], load: pages.hardware },
  { paths: [SOFTWARE_PATH], load: pages.software, warm: softwareParts },
  { paths: [SITE_PATHS.faq], load: pages.faq },
  { paths: [SITE_PATHS.resources], load: pages.resources },
  { paths: [SITE_PATHS.blog], load: pages.blog },
  { paths: [`${SITE_PATHS.blog}/:slug`], load: pages.blogPost, warm: noteParts },
  { paths: [SITE_PATHS.contact], load: pages.contact },
  { paths: Object.values(LEGAL_PATHS), load: pages.legal },
]

export const pageAt = (pathname: string): Page | undefined =>
  PAGES.find((p) => p.paths.some((path) => matchPath(path, pathname)))

const started = new Set<() => unknown>()

/** Start a load once; a failure is forgotten, so the navigation retries it (and handles it, see router.tsx). */
export function fetchOnce(load: () => Promise<unknown>) {
  if (started.has(load)) return
  started.add(load)
  load().catch(() => started.delete(load))
}
