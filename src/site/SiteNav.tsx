import { useState, type KeyboardEvent } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'
import { Link, useLocation } from 'react-router'
import { M } from '../i18n/messages'
import ContactCta from '../ui/ContactCta'
import LangPicker from '../ui/LangPicker'
import ThemeToggle from '../ui/ThemeToggle'
import { CONTACT_LINK, SITE_GROUPS, groupAt } from './sitemap'
import './site.css'

type Props = {
  onContact: () => void
  onMenu: () => void
  menuOpen: boolean
  /** the home's form: the story's transparent `.nav`, which fades in on start */
  home?: boolean
}

/**
 * The site header, in two forms: over the 3D story it is the landing's own
 * `.nav`; on every other page a fixed, blurred bar. Between the mark and the
 * CTA sit the three groups — Soluciones, Producto, Recursos — each a link to
 * its page with a dropdown of what is under it, and the contact page. On
 * narrow screens the groups fold into the menu sheet.
 */
export default function SiteNav({ onContact, onMenu, menuOpen, home }: Props) {
  const intl = useIntl()
  const { pathname } = useLocation()
  const active = groupAt(pathname)
  // a tap opens a group on a touch screen wide enough to show the bar; the
  // opening is remembered with the path it happened on, so any navigation
  // closes it without an effect
  const [tapped, setTapped] = useState<{ path: string; id: string | null }>({
    path: pathname,
    id: null,
  })
  const open = tapped.path === pathname ? tapped.id : null
  const setOpen = (id: string | null) => setTapped({ path: pathname, id })

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      setOpen(null)
      ;(document.activeElement as HTMLElement | null)?.blur?.()
    }
  }

  return (
    <nav className={home ? 'nav site-nav' : 'site-bar site-nav'}>
      <Link className="brand" to="/" aria-label={intl.formatMessage(M.brandAria)}>
        <span className="brand-mark" aria-hidden />
        <span className="wordmark">Growcast</span>
      </Link>

      {!home && (
        <div className="site-links">
          <Link className={`site-link${pathname === '/' ? ' is-active' : ''}`} to="/" aria-current={pathname === '/' ? 'page' : undefined}>
            <FormattedMessage {...M.navInicio} />
          </Link>
          {SITE_GROUPS.map((g) => (
            <div
              key={g.id}
              className={`site-group${active === g.id ? ' is-active' : ''}${open === g.id ? ' is-open' : ''}`}
              onKeyDown={onKey}
              onPointerLeave={() => open === g.id && setOpen(null)}
            >
              <Link
                className="site-group-label"
                to={g.to}
                aria-current={active === g.id ? 'page' : undefined}
                onClick={(e) => {
                  // a first tap on a touch screen opens the group; the second goes
                  if (e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === 'touch' && open !== g.id) {
                    e.preventDefault()
                    setOpen(g.id)
                  }
                }}
              >
                <FormattedMessage {...g.msg} />
                <svg viewBox="0 0 10 6" aria-hidden>
                  <path d="M1 1 L5 5 L9 1" />
                </svg>
              </Link>
              <ul className="site-menu">
                {g.items.map((it) => (
                  <li key={it.to}>
                    <Link to={it.to}>
                      <FormattedMessage {...it.msg} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link
            className={`site-link${pathname === CONTACT_LINK.to ? ' is-active' : ''}`}
            to={CONTACT_LINK.to}
            aria-current={pathname === CONTACT_LINK.to ? 'page' : undefined}
          >
            <FormattedMessage {...CONTACT_LINK.msg} />
          </Link>
        </div>
      )}

      <div className="nav-right">
        {/* the flags first, then the two round actions: theme, then the calendar nearest the menu */}
        <LangPicker />
        <ThemeToggle />
        <ContactCta variant="nav" onClick={onContact} />
        <button
          type="button"
          className="nav-menu"
          onClick={onMenu}
          aria-label={intl.formatMessage(M.navMenu)}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
        >
          <span className="nav-menu-lines" aria-hidden>
            <i />
            <i />
          </span>
          <span>
            <FormattedMessage {...M.navMenu} />
          </span>
        </button>
      </div>
    </nav>
  )
}
