import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { APP_URL } from '../lib/contact'
import { LEGAL_PATHS } from '../lib/route'

/** The way into the platform plus the three legal pages — footer, menu and the legal pages' own foot. */
export default function LegalLinks({ className = '' }: { className?: string }) {
  const t = useIntl().formatMessage
  return (
    <nav className={`legal-links ${className}`.trim()} aria-label={t(M.legalNavAria)}>
      <a href={APP_URL}>{t(M.navApp)}</a>
      <Link to={LEGAL_PATHS.terms}>{t(M.legalTerms)}</Link>
      <Link to={LEGAL_PATHS.privacy}>{t(M.legalPrivacy)}</Link>
      <Link to={LEGAL_PATHS.regret}>{t(M.legalRegret)}</Link>
    </nav>
  )
}
