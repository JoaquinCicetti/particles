import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { APP_URL, EMAIL, WHATSAPP_FOOTER, WHATSAPP_FOOTER_DISPLAY, whatsappUrl } from '../lib/contact'
import PageShell from '../site/PageShell'
import { MailIcon, WhatsAppIcon } from '../site/SiteFooter'
import ContactForm from '../ui/ContactForm'

const HOW = [M.contactHow1, M.contactHow2, M.contactHow3, M.contactHow4, M.contactHow5, M.contactHow6, M.contactHow7, M.contactHow8]

/** /contact — the form on the page, the lines out, and how an implementation starts (manual §6). */
export default function ContactPage() {
  const t = useIntl().formatMessage
  return (
    <PageShell title={t(M.contactDocTitle)} description={t(M.contactBody)}>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker">{t(M.contactKicker)}</span>
          <h1 className="hw-h1">{t(M.contactTitle)}</h1>
          <p className="hw-lede">{t(M.contactBody)}</p>
        </div>
      </header>

      <section className="hw-section">
        <div className="contact-layout">
          <div className="panel contact-form" data-reveal>
            <span className="kicker">{t(M.dialogKicker)}</span>
            <h2 className="dialog-title">{t(M.dialogTitle)}</h2>
            <p className="dialog-sub">{t(M.dialogSub)}</p>
            <ContactForm />
          </div>

          <aside className="contact-aside">
            <div data-reveal>
              <span className="metric-label">{t(M.contactLinesTitle)}</span>
              <div className="contact-lines">
                <a className="contact-link" href={whatsappUrl(undefined, WHATSAPP_FOOTER)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span className="sr-only">WhatsApp </span>
                  {WHATSAPP_FOOTER_DISPLAY}
                </a>
                <a className="contact-link" href={`mailto:${EMAIL}`}>
                  <MailIcon />
                  {EMAIL}
                </a>
                <a className="contact-link" href={APP_URL}>
                  {t(M.navApp)} →
                </a>
              </div>
            </div>
            <div data-reveal>
              <span className="metric-label">{t(M.contactWhere)}</span>
              <p className="hw-lede" style={{ marginTop: '0.5rem' }}>
                {t(M.contactLocation)}
              </p>
            </div>
            <div data-reveal>
              <span className="metric-label">{t(M.contactHowTitle)}</span>
              <p className="hw-lede" style={{ marginTop: '0.5rem' }}>
                {t(M.contactHowLede)}
              </p>
              <ol className="contact-how">
                {HOW.map((h, i) => (
                  <li key={h.id}>
                    <span className="sol-step-n">0{i + 1}</span>
                    <p>{t(h)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  )
}
