import { useEffect, useRef } from 'react'
import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import LangPicker from '../ui/LangPicker'
import ThemeToggle from '../ui/ThemeToggle'
import LegalLinks from '../ui/LegalLinks'
import { CONTACT_LINK, SITE_GROUPS } from './sitemap'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * The menu sheet, for screens where the header's groups do not fit: home on
 * its own on top, then each group with its pages, contact as one more group
 * label, the legal links and the language flags. Same shell as the contact dialog.
 */
export default function SiteMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const intl = useIntl()
  const sheet = useRef<HTMLDivElement>(null)
  const firstRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const t = setTimeout(() => firstRef.current?.focus(), 30)

    // hold the page behind the sheet still while it is up
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      // focus trap: Tab cycles inside the sheet instead of escaping to the page
      const items = Array.from(sheet.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const here = document.activeElement
      const inside = here instanceof Node && sheet.current?.contains(here)
      if (e.shiftKey && (here === first || !inside)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (here === last || !inside)) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog sheet"
        ref={sheet}
        role="dialog"
        aria-modal="true"
        aria-label={intl.formatMessage(M.navMenu)}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="dialog-close" onClick={onClose} aria-label={intl.formatMessage(M.dialogClose)}>
          ×
        </button>
        <span className="kicker">{intl.formatMessage(M.navBrand)}</span>
        <Link ref={firstRef} to="/" className="sheet-home" onClick={onClose}>
          {intl.formatMessage(M.navInicio)}
          <i aria-hidden />
        </Link>
        <nav className="sheet-list">
          {SITE_GROUPS.map((g) => (
            <div key={g.id} className="sheet-group">
              <Link to={g.to} className="kicker" onClick={onClose}>
                {intl.formatMessage(g.msg)}
              </Link>
              {g.items.map((it) => (
                <Link key={it.to} to={it.to} className="sheet-link" onClick={onClose}>
                  {intl.formatMessage(it.msg)}
                </Link>
              ))}
            </div>
          ))}
          {/* a peer of the three groups, as in the header: the same label, no items */}
          <div className="sheet-group sheet-contact">
            <Link to={CONTACT_LINK.to} className="kicker" onClick={onClose}>
              {intl.formatMessage(CONTACT_LINK.msg)}
            </Link>
          </div>
        </nav>
        <LegalLinks className="sheet-legal" />
        <div className="sheet-theme">
          <ThemeToggle withLabel />
        </div>
        <div className="sheet-lang">
          <LangPicker />
        </div>
        <button type="button" className="sheet-close" onClick={onClose}>
          {intl.formatMessage(M.dialogClose)}
        </button>
      </div>
    </div>
  )
}
