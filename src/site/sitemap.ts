import type { MessageDescriptor } from 'react-intl'
import { M } from '../i18n/messages'
import { DESIGNER_PATHS, HARDWARE_PATH, SITE_PATHS, SOFTWARE_PATH, solutionPath } from '../lib/route'

/**
 * The site map: what the header, the mobile menu and the footer all list.
 * Three groups and the contact page. A group's `to` is where its label goes;
 * its items are the pages (or anchors) under it.
 */
export type SiteLink = { to: string; msg: MessageDescriptor }
export type SiteGroup = { id: string; to: string; msg: MessageDescriptor; items: SiteLink[] }

export const SITE_GROUPS: SiteGroup[] = [
  {
    id: 'solutions',
    to: SITE_PATHS.solutions,
    msg: M.siteSolutions,
    items: [
      { to: solutionPath('silos'), msg: M.navSilos },
      { to: solutionPath('growing'), msg: M.navCultivo },
      { to: solutionPath('ripening'), msg: M.navMaduracion },
    ],
  },
  {
    id: 'product',
    to: HARDWARE_PATH,
    msg: M.siteProduct,
    items: [
      { to: HARDWARE_PATH, msg: M.hwNav },
      { to: SOFTWARE_PATH, msg: M.swNav },
      // the designer is a product, not a group of its own (Joaquín, 2026-09-16)
      { to: DESIGNER_PATHS.grow, msg: M.siteDesigner },
    ],
  },
  {
    id: 'resources',
    to: SITE_PATHS.resources,
    msg: M.siteResources,
    items: [
      { to: SITE_PATHS.faq, msg: M.siteFaq },
      { to: SITE_PATHS.blog, msg: M.siteBlog },
    ],
  },
]

export const CONTACT_LINK: SiteLink = { to: SITE_PATHS.contact, msg: M.navContacto }

/** The group a pathname belongs to, for the header's active state. */
export function groupAt(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, '') || '/'
  for (const g of SITE_GROUPS) {
    if (path === g.to || path.startsWith(`${g.to}/`)) return g.id
    for (const it of g.items) {
      const base = it.to.split('#')[0]
      if (path === base || path.startsWith(`${base}/`)) return g.id
    }
  }
  return null
}
