import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { EMAIL, WHATSAPP_FOOTER, WHATSAPP_FOOTER_DISPLAY, whatsappUrl } from '../lib/contact'
import LegalLinks from '../ui/LegalLinks'
import { CONTACT_LINK, SITE_GROUPS } from './sitemap'

/** WhatsApp and mail glyphs, the ones the home's contact block draws. */
export function WhatsAppIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden>
      <path d="M4.3 19.7l1-3.6A8.2 8.2 0 1 1 8 18.8z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path
        d="M9.2 8.1c.2-.4.4-.5.7-.5h.5c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.1-.1.3 0 .4.5.9 1.3 1.6 2.2 2.1.1.1.3.1.4 0l.6-.7c.1-.1.3-.2.5-.1l1.6.7c.2.1.3.2.3.4v.5c0 .3-.1.6-.5.8-.5.3-1.4.5-2.7-.1-1.3-.5-2.6-1.8-3.3-3-.7-1.2-.7-2.3-.3-2.9z"
        fill="currentColor"
      />
    </svg>
  )
}

export function MailIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 24 24" aria-hidden>
      <rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.8 7.2 12 13l8.2-5.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * The site footer: the brand and its one line, the three groups as columns,
 * the lines out, and underneath the way into the app, the legal pages and
 * the fine print. The same footer on every page, the home included. The
 * brand column says what the company is; where it is belongs with the lines
 * out, so the city is written once.
 */
export default function SiteFooter() {
  const t = useIntl().formatMessage
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div className="site-footer-brand">
          <Link className="brand" to="/" aria-label={t(M.brandAria)}>
            <span className="brand-mark" aria-hidden />
            <span className="wordmark">Growcast</span>
          </Link>
          <p>{t(M.siteFooterTagline)}</p>
          <span className="metric-note">{t(M.siteFooterCompany)}</span>
        </div>

        {SITE_GROUPS.map((g) => (
          <div key={g.id} className="site-footer-col">
            <Link className="metric-label" to={g.to}>
              {t(g.msg)}
            </Link>
            {g.items.map((it) => (
              <Link key={it.to} to={it.to}>
                {t(it.msg)}
              </Link>
            ))}
          </div>
        ))}

        <div className="site-footer-col">
          <Link className="metric-label" to={CONTACT_LINK.to}>
            {t(CONTACT_LINK.msg)}
          </Link>
          <a href={whatsappUrl(undefined, WHATSAPP_FOOTER)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            {WHATSAPP_FOOTER_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`}>
            <MailIcon />
            {EMAIL}
          </a>
          <span>{t(M.contactLocation)}</span>
        </div>
      </div>

      <div className="site-footer-bottom">
        <LegalLinks />
        <span className="finale-fine">{t(M.finaleFine)}</span>
      </div>
    </footer>
  )
}
