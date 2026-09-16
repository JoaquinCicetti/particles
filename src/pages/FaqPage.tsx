import { useIntl, type MessageDescriptor } from 'react-intl'
import { M } from '../i18n/messages'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import SoftwareIntl from '../software/i18n/SoftwareIntl'
import { HW_FAQ, SW_FAQ, type Qa } from './faq'
import FaqList from './FaqList'

const GROUPS: { id: 'hardware' | 'software'; title: MessageDescriptor; items: Qa[]; note?: MessageDescriptor }[] = [
  { id: 'hardware', title: M.faqHardware, items: HW_FAQ, note: M.hwFaqNote },
  { id: 'software', title: M.faqSoftware, items: SW_FAQ },
]

function FaqPage() {
  const t = useIntl().formatMessage
  return (
    <PageShell title={t(M.faqDocTitle)} description={t(M.faqLede)}>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker">{t(M.siteFaq)}</span>
          <h1 className="hw-h1">{t(M.faqTitle)}</h1>
          <p className="hw-lede">{t(M.faqLede)}</p>
        </div>
      </header>

      <section className="hw-section">
        <div className="faq-layout">
          <nav className="faq-index" aria-label={t(M.siteFaq)}>
            <span className="metric-label">{t(M.faqOn)}</span>
            {GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`}>
                <span>{t(g.title)}</span>
                <i aria-hidden />
              </a>
            ))}
          </nav>
          <div>
            {GROUPS.map((g) => (
              <section key={g.id} id={g.id} className="faq-group">
                <h2 className="hw-h2 hw-h2-lg">{t(g.title)}</h2>
                {g.note && <span className="metric-note hw-draft">{t(g.note)}</span>}
                <FaqList items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </PageShell>
  )
}

/** The route: the software answers live in the software catalog, layered here. */
export default function FaqRoute() {
  return (
    <SoftwareIntl>
      <FaqPage />
    </SoftwareIntl>
  )
}
