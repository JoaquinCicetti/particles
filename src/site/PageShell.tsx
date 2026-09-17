import { useCallback, useRef, useState, type ReactNode } from 'react'
import { useReveal } from '../hardware/scroll'
import ContactDialog from '../ui/ContactDialog'
import SiteFooter from './SiteFooter'
import SiteMenu from './SiteMenu'
import SiteNav from './SiteNav'
import { ContactCtx, useDocMeta } from './shell'
// the product pages' register — type, sections, panels, the dot grid — is
// every page's register: one stylesheet shared between chunks
import '../hardware/hardware.css'
import './site.css'

type Props = {
  title: string
  description?: string
  className?: string
  /** a full-viewport tool (the designer) has no footer under it */
  footer?: boolean
  children: ReactNode
}

/**
 * The shell of every page but the home: the fixed header, the page, the
 * footer, and the contact dialog and menu sheet they open. The root carries
 * `.hw`, the product pages' register, so the same sections, panels and
 * headings read the same everywhere.
 */
export default function PageShell({ title, description, className = '', footer = true, children }: Props) {
  const page = useRef<HTMLDivElement>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])
  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useDocMeta(title, description)
  useReveal(page)

  return (
    <ContactCtx.Provider value={openContact}>
      <div className={`hw ${className}`.trim()} ref={page}>
        <SiteNav onContact={openContact} onMenu={openMenu} menuOpen={menuOpen} />
        <main id="main">{children}</main>
        {footer && <SiteFooter />}
        <ContactDialog open={contactOpen} onClose={closeContact} />
        <SiteMenu open={menuOpen} onClose={closeMenu} />
      </div>
    </ContactCtx.Provider>
  )
}
