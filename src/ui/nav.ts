import type { MouseEvent } from 'react'
import { M } from '../i18n/messages'
import { scrollToSection } from '../lib/scroll'

/**
 * `top` is the 3D story itself: it has no DOM element, so `scrollToSection`
 * sends it to y=0 and it reads as active whenever no in-flow section is in
 * view. It is not one of the sections, so the side index shows it apart,
 * above the list.
 */
export const HOME = { id: 'top', msg: M.navInicio } as const

/** The home's in-flow sections after the story, in page order (see HomeHooks). */
export const NAV = [
  { id: 'solutions', msg: M.siteSolutions },
  { id: 'product', msg: M.siteProduct },
  // the designer's hook (#designer) is a product's space, not a nav entry
  { id: 'resources', msg: M.siteResources },
  { id: 'contact', msg: M.navContacto },
] as const

/** Click handler for `href="#id"` links: jump there without a native fragment scroll. */
export function onAnchorClick(e: MouseEvent<HTMLAnchorElement>) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  const id = e.currentTarget.getAttribute('href')?.slice(1)
  if (!id) return
  e.preventDefault()
  scrollToSection(id)
}
