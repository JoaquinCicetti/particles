import { useEffect, useRef } from 'react'
import { FormattedMessage, useIntl, type MessageDescriptor } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { DESIGNER_PATHS, HARDWARE_PATH, SITE_PATHS, SOFTWARE_PATH, loadDesigner, solutionPath } from '../lib/route'
import { EMAIL, WHATSAPP_FOOTER, WHATSAPP_FOOTER_DISPLAY, whatsappUrl } from '../lib/contact'
import ContactCta from '../ui/ContactCta'
import { SOLUTIONS } from '../ui/solutionsData'
import SolutionFigure from '../ui/SolutionFigure'
import { useSections } from '../ui/useSections'
import HardwareFigure from './HardwareFigure'
import SoftwareFigure from './SoftwareFigure'
import SiteFooter, { MailIcon, WhatsAppIcon } from '../site/SiteFooter'
import '../site/site.css'

/**
 * What follows the 3D story on the home: one hook per part of the site —
 * the three solutions as cards (the place alone animating, no hardware),
 * the two product pages as cards with their lit figures, the designer as its own list, the
 * resources — and the closing contact block. Each hook is a section. The
 * site footer closes the page, as on every other page.
 */

type Row = { to: string; title: MessageDescriptor; sub: MessageDescriptor; prefetch?: boolean }

const DESIGNERS: Row[] = [
  { to: DESIGNER_PATHS.grow, title: M.resToolGrow, sub: M.designNote, prefetch: true },
  { to: DESIGNER_PATHS.silo, title: M.resToolSilo, sub: M.silosDesignNote, prefetch: true },
  { to: DESIGNER_PATHS.curing, title: M.resToolCuring, sub: M.designNote, prefetch: true },
]

const RESOURCES: Row[] = [
  { to: SITE_PATHS.faq, title: M.resFaqTitle, sub: M.resFaqBody },
  { to: SITE_PATHS.blog, title: M.resBlogTitle, sub: M.resBlogBody },
]

/** the two product cards: each with its lit, animated figure on top */
const PRODUCT = [
  { to: HARDWARE_PATH, Figure: HardwareFigure, kicker: M.homeHwKicker, title: M.homeHwTitle, body: M.homeHwBody, cta: M.homeHwCta, chips: [M.homeHwChip1, M.homeHwChip2, M.homeHwChip3, M.homeHwChip4] },
  { to: SOFTWARE_PATH, Figure: SoftwareFigure, kicker: M.homeSwKicker, title: M.homeSwTitle, body: M.homeSwBody, cta: M.homeSwCta, chips: [M.homeSwChip1, M.homeSwChip2, M.homeSwChip3, M.homeSwChip4, M.homeSwChip5] },
]

function Rows({ rows }: { rows: Row[] }) {
  const t = useIntl().formatMessage
  return (
    <ol className="hook-list">
      {rows.map((r, i) => (
        <li key={r.to}>
          <Link
            className="hook-row"
            to={r.to}
            onPointerEnter={r.prefetch ? () => void loadDesigner() : undefined}
            onFocus={r.prefetch ? () => void loadDesigner() : undefined}
          >
            <span className="hook-row-n">0{i + 1}</span>
            <span>
              <strong>{t(r.title)}</strong>
              <span className="hook-row-sub">{t(r.sub)}</span>
            </span>
            <span className="hook-row-arrow" aria-hidden>
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}

export default function HomeHooks({ onContact }: { onContact: () => void }) {
  const intl = useIntl()
  const t = intl.formatMessage
  const root = useRef<HTMLDivElement>(null)
  const foot = useRef<HTMLDivElement>(null)
  useSections(root)

  useEffect(() => {
    const el = foot.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('at-footer', e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => {
      io.disconnect()
      document.body.classList.remove('at-footer')
    }
  }, [])

  return (
    <>
      <div className="solutions" ref={root}>
        {/* the solutions: intro and one card per rubro, each to its own page */}
        <section id="solutions" className="hook">
          <header className="sol-intro">
            <span className="kicker">{t(M.solutionsKicker)}</span>
            <h2>{t(M.solutionsTitle)}</h2>
            <p>{t(M.solutionsBody)}</p>
          </header>
          <div className="hook-grid">
            {SOLUTIONS.map((s) => (
              <article key={s.id} className="panel hook-card">
                <div className="hook-fig">
                  <SolutionFigure id={s.id} env />
                </div>
                {/* the rubro by its plain name: a card is a door, not a headline */}
                <span className="kicker">
                  {s.n} / {t(s.nav)}
                </span>
                <h3>{t(s.name)}</h3>
                <p>{t(s.who)}</p>
                <div className="hook-links">
                  <Link className="more" to={solutionPath(s.id)}>
                    <span>{t(M.homeSolMore)}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* the product: hardware and software, in words */}
        <section id="product" className="hook">
          <header className="sol-intro">
            <span className="kicker">{t(M.siteProduct)}</span>
            <h2>{t(M.homeProductTitle)}</h2>
            <p>{t(M.homeProductBody)}</p>
          </header>
          <div className="hook-grid hook-grid-2">
            {PRODUCT.map((p) => (
              <article key={p.to} className="panel hook-card">
                <div className="hook-media">
                  <p.Figure />
                </div>
                <span className="kicker">{t(p.kicker)}</span>
                <h3>{t(p.title)}</h3>
                <p>{t(p.body)}</p>
                <ul className="sol-chips hook-chips">
                  {p.chips.map((c) => (
                    <li key={c.id}>{t(c)}</li>
                  ))}
                </ul>
                <div className="hook-links">
                  <Link className="more" to={p.to}>
                    <span>{t(p.cta)}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* the designer: its own space, one tool for three kinds of zone */}
        <section id="designer" className="hook">
          <header className="sol-intro">
            <span className="kicker">{t(M.siteDesigner)}</span>
            <h2>{t(M.resToolsTitle)}</h2>
            <p>{t(M.resToolsBody)}</p>
          </header>
          <Rows rows={DESIGNERS} />
        </section>

        {/* the resources */}
        <section id="resources" className="hook">
          <header className="sol-intro">
            <span className="kicker">{t(M.siteResources)}</span>
            <h2>{t(M.homeResTitle)}</h2>
            <p>{t(M.homeResBody)}</p>
          </header>
          <Rows rows={RESOURCES} />
        </section>

        <section id="contact" className="sol sol-contact">
          <span className="kicker">
            <FormattedMessage {...M.contactKicker} />
          </span>
          <h2>
            <FormattedMessage {...M.contactTitle} />
          </h2>
          <p>
            <FormattedMessage {...M.contactBody} />
          </p>
          <ContactCta onClick={onContact} />
          <div className="contact-line">
            <span>
              <FormattedMessage {...M.contactLocation} />
            </span>
            <a className="contact-link" href={whatsappUrl(undefined, WHATSAPP_FOOTER)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span className="sr-only">WhatsApp </span>
              {WHATSAPP_FOOTER_DISPLAY}
            </a>
            <a className="contact-link" href={`mailto:${EMAIL}`}>
              <MailIcon />
              {EMAIL}
            </a>
          </div>
        </section>
      </div>

      {/* outside the story's padded column: the footer runs edge to edge, as on
          every page. While it is in view the fixed side index and rail step
          aside (see .at-footer), or they would sit over its last column. */}
      <div ref={foot}>
        <SiteFooter />
      </div>
    </>
  )
}
