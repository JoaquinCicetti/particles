import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { FormattedMessage, useIntl, type MessageDescriptor } from 'react-intl'
import { Link } from 'react-router'
import { Activity, Bell, CalendarDays, ChartSpline, GitBranch, LayoutDashboard, ScrollText, Sparkles } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { M } from '../i18n/messages'
import { HARDWARE_PATH } from '../lib/route'
import ContactCta from '../ui/ContactCta'
import ContactDialog from '../ui/ContactDialog'
import LangPicker from '../ui/LangPicker'
import LegalLinks from '../ui/LegalLinks'
import { prefersReducedMotion, useReveal } from '../hardware/scroll'
import FlyingCards from './FlyingCards'
import SoftwareIntl from './i18n/SoftwareIntl'
import { S } from './i18n/messages'
import AnalyticsMock from './mocks/AnalyticsMock'
import DashboardMock from './mocks/DashboardMock'
import McpChat from './mocks/McpChat'
import PlanningMock from './mocks/PlanningMock'
import RuleEditorMock from './mocks/RuleEditorMock'
import TraceMock from './mocks/TraceMock'
// the hardware page's chrome (nav, stage, beats, sections, FAQ, contact) is
// this page's chrome too: same classes, one stylesheet shared between chunks
import '../hardware/hardware.css'
import './software.css'

/**
 * /software — the platform: what the manual calls monitoreo, alertas,
 * automatización, información histórica, indicadores y trazabilidad, shown
 * first as flying cards on a pinned stage, then as the app's own screens
 * rebuilt from real components (shadcn, Kibo UI, React Flow, recharts).
 */

const MODULES: { title: MessageDescriptor; body: MessageDescriptor; note: MessageDescriptor; Icon: ComponentType<{ className?: string }> }[] = [
  { title: S.mod1Title, body: S.mod1Body, note: S.mod1Note, Icon: Activity },
  { title: S.mod2Title, body: S.mod2Body, note: S.mod2Note, Icon: GitBranch },
  { title: S.mod3Title, body: S.mod3Body, note: S.mod3Note, Icon: ScrollText },
  { title: S.mod4Title, body: S.mod4Body, note: S.mod4Note, Icon: LayoutDashboard },
  { title: S.mod5Title, body: S.mod5Body, note: S.mod5Note, Icon: CalendarDays },
  { title: S.mod6Title, body: S.mod6Body, note: S.mod6Note, Icon: ChartSpline },
  { title: S.mod7Title, body: S.mod7Body, note: S.mod7Note, Icon: Bell },
  { title: S.mod8Title, body: S.mod8Body, note: S.mod8Note, Icon: Sparkles },
]

const FAQ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ({
  q: S[`faq${i}Q` as keyof typeof S] as MessageDescriptor,
  a: S[`faq${i}A` as keyof typeof S] as MessageDescriptor,
}))

/** A section head: kicker + title on the left, the lede on the right. */
function Head({ kicker, title, lede }: { kicker: MessageDescriptor; title: MessageDescriptor; lede?: MessageDescriptor }) {
  const t = useIntl().formatMessage
  return (
    <div className="sw-head">
      <div>
        <span className="kicker">{t(kicker)}</span>
        <h2 className="hw-h2 hw-h2-lg">{t(title)}</h2>
      </div>
      {lede && <p className="hw-lede sw-head-lede">{t(lede)}</p>}
    </div>
  )
}

function SoftwarePage() {
  const intl = useIntl()
  const t = intl.formatMessage
  const page = useRef<HTMLDivElement>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [reduced] = useState(prefersReducedMotion)
  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  useEffect(() => {
    const prev = document.title
    document.title = t(S.docTitle)
    return () => {
      document.title = prev
    }
  }, [t])
  useReveal(page)

  return (
    <div className="hw sw" ref={page}>
      <nav className="hw-nav">
        <Link className="brand" to="/" aria-label={t(M.brandAria)}>
          <span className="brand-mark" aria-hidden />
          <span className="wordmark">Growcast</span>
        </Link>
        <div className="hw-nav-links">
          <Link to="/">{t(M.navInicio)}</Link>
          <Link to={HARDWARE_PATH}>{t(M.hwNav)}</Link>
          <span className="is-active" aria-current="page">
            <i aria-hidden />
            {t(M.swNav)}
          </span>
          <a href="#contact">{t(M.navContacto)}</a>
        </div>
        <div className="nav-right">
          <LangPicker />
          <ContactCta variant="nav" onClick={openContact} />
        </div>
      </nav>

      <FlyingCards reduced={reduced}>
        <div className="hw-beat sw-hero" data-beat>
          <span className="kicker">{t(S.heroKicker)}</span>
          <h1 className="hw-h1">
            <FormattedMessage {...S.heroTitle} values={{ br: () => <br />, accent: (c) => <span className="accent">{c}</span> }} />
          </h1>
          <p className="hw-lede">{t(S.heroLede)}</p>
          <div className="hw-hero-actions">
            <ContactCta onClick={openContact} />
            <Link className="sw-link" to={HARDWARE_PATH}>
              {t(S.heroSeeHardware)}
            </Link>
          </div>
          <span className="metric-note">{t(M.hint)}</span>
        </div>
      </FlyingCards>

      <section className="hw-section" id="platform">
        <div className="hw-wrap">
          <span className="kicker">{t(S.modKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(S.modTitle)}</h2>
          <div className="hw-grid sw-grid">
            {MODULES.map((m) => (
              <div key={m.title.id} className="panel hw-cap sw-mod" data-reveal>
                <m.Icon className="sw-mod-icon" aria-hidden />
                <h3 className="hw-h3">{t(m.title)}</h3>
                <p>{t(m.body)}</p>
                <span className="metric-note">{t(m.note)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hw-section sw-section-tint" id="panels">
        <div className="hw-wrap sw-wrap-wide">
          <Head kicker={S.panelsKicker} title={S.panelsTitle} lede={S.panelsLede} />
          <div data-reveal>
            <DashboardMock />
          </div>
          <span className="metric-note sw-mock-note">{t(S.mockNote)}</span>
        </div>
      </section>

      <section className="hw-section" id="planning">
        <div className="hw-wrap sw-wrap-wide">
          <Head kicker={S.planKicker} title={S.planTitle} lede={S.planLede} />
          <div data-reveal>
            <PlanningMock />
          </div>
        </div>
      </section>

      <section className="hw-section sw-section-tint" id="analytics">
        <div className="hw-wrap sw-wrap-wide">
          <Head kicker={S.anaKicker} title={S.anaTitle} lede={S.anaLede} />
          <div data-reveal>
            <AnalyticsMock />
          </div>
        </div>
      </section>

      <section className="hw-section" id="rules">
        <div className="hw-wrap sw-wrap-wide sw-two">
          <div>
            <span className="kicker">{t(S.rulesKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(S.rulesTitle)}</h2>
            <p className="hw-lede">{t(S.rulesLede)}</p>
            <ul className="sol-list sw-list">
              {[S.rulesB1, S.rulesB2, S.rulesB3].map((b) => (
                <li key={b.id}>
                  <svg viewBox="0 0 16 16" aria-hidden>
                    <path d="M2.5 8.5l3.5 3.5 7.5-8" />
                  </svg>
                  {t(b)}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <RuleEditorMock />
          </div>
        </div>
      </section>

      <section className="hw-section sw-section-tint" id="traceability">
        <div className="hw-wrap sw-wrap-wide">
          <Head kicker={S.traceKicker} title={S.traceTitle} lede={S.traceLede} />
          <div data-reveal>
            <TraceMock />
          </div>
          <ul className="sol-chips sw-chips">
            {[S.traceChip1, S.traceChip2, S.traceChip3, S.traceChip4, S.traceChip5, S.traceChip6].map((c) => (
              <li key={c.id}>{t(c)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hw-section" id="mcp">
        <div className="hw-wrap sw-two">
          <div>
            <span className="kicker">{t(S.mcpKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(S.mcpTitle)}</h2>
            <p className="hw-lede">{t(S.mcpLede)}</p>
            <div className="sw-stats-row">
              <span className="metric-float sw-stat">
                <span className="metric-name">{t(S.mcpStat1Label)}</span>
                <span className="metric-value">{t(S.mcpStat1)}</span>
              </span>
              <span className="metric-float sw-stat">
                <span className="metric-name">{t(S.mcpStat2Label)}</span>
                <span className="metric-value">{t(S.mcpStat2)}</span>
              </span>
            </div>
          </div>
          <div data-reveal>
            <McpChat />
          </div>
        </div>
      </section>

      <section className="hw-section" id="faq">
        <div className="hw-wrap hw-faq-wrap">
          <span className="kicker">{t(S.faqKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(S.faqTitle)}</h2>
          <Accordion type="single" collapsible className="sw-faq">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q.id} value={`q${i}`} className="sw-faq-item">
                <AccordionTrigger className="sw-faq-q">{t(f.q)}</AccordionTrigger>
                <AccordionContent className="sw-faq-a">{t(f.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="hw-contact" id="contact">
        <div className="hw-contact-inner">
          <span className="kicker">{t(M.contactKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.contactTitle)}</h2>
          <p className="hw-lede">{t(M.contactBody)}</p>
          <ContactCta onClick={openContact} />
          <span className="metric-note">{t(M.contactLocation)}</span>
        </div>
      </section>

      <footer className="hw-footer">
        <LegalLinks />
        <span className="finale-fine">{t(M.finaleFine)}</span>
      </footer>

      <ContactDialog open={contactOpen} onClose={closeContact} />
    </div>
  )
}

/** The route: the page under its own catalog, so the strings ship with this chunk. */
export default function SoftwareRoute() {
  return (
    <SoftwareIntl>
      <SoftwarePage />
    </SoftwareIntl>
  )
}
