import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { SITE_PATHS } from '../lib/route'

/** Where a product page's FAQ used to be: one line and the way to the FAQ page's section. */
export default function FaqHook({ section }: { section: 'hardware' | 'software' }) {
  const t = useIntl().formatMessage
  return (
    <section className="hw-section" id="faq">
      <div className="hw-wrap">
        <span className="kicker">{t(M.siteFaq)}</span>
        <h2 className="hw-h2 hw-h2-lg">{t(M.faqHookTitle)}</h2>
        <p className="hw-lede">{t(M.faqHookBody)}</p>
        <div className="page-hero-actions">
          <Link className="more" to={`${SITE_PATHS.faq}#${section}`}>
            <span>{t(M.faqHookCta)}</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
