import { useIntl, type MessageDescriptor } from 'react-intl'
import { Link } from 'react-router'
import { useLocale } from '../i18n/I18nProvider'
import { M } from '../i18n/messages'
import { DESIGNER_PATHS, SITE_PATHS, loadDesigner, type SolutionId } from '../lib/route'
import PageShell from '../site/PageShell'
import { useContact } from '../site/shell'
import ContactBand from '../site/ContactBand'
import ContactCta from '../ui/ContactCta'
import { FIGURES } from '../ui/solutionsData'
import SoftwareIntl from '../software/i18n/SoftwareIntl'
import BlogCard from '../blog/BlogCard'
import { postsFor } from '../blog/posts'
import { HW_FAQ, SW_FAQ } from './faq'
import FaqList from './FaqList'

/** The three designers, each with the solution's figure as its picture. */
const TOOLS: { id: SolutionId; to: string; title: MessageDescriptor; note: MessageDescriptor }[] = [
  { id: 'growing', to: DESIGNER_PATHS.grow, title: M.resToolGrow, note: M.designNote },
  { id: 'silos', to: DESIGNER_PATHS.silo, title: M.resToolSilo, note: M.silosDesignNote },
  { id: 'ripening', to: DESIGNER_PATHS.curing, title: M.resToolCuring, note: M.designNote },
]

function ResourcesPage() {
  const t = useIntl().formatMessage
  const { locale } = useLocale()
  const openContact = useContact()
  const posts = postsFor(locale).slice(0, 3)

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker">{t(M.siteResources)}</span>
          <h1 className="hw-h1">{t(M.resTitle)}</h1>
          <p className="hw-lede">{t(M.resLede)}</p>
        </div>
      </header>

      {/* the tools */}
      <section className="hw-section" id="tools">
        <div className="hw-wrap">
          <span className="kicker">{t(M.resToolsKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.resToolsTitle)}</h2>
          <p className="hw-lede">{t(M.resToolsBody)}</p>
          <div className="res-tools">
            {TOOLS.map((tool) => (
              <article key={tool.id} className="panel hook-card" data-reveal>
                <div className="hook-fig">{FIGURES[tool.id]}</div>
                <h3>{t(tool.title)}</h3>
                <p className="metric-note" style={{ marginTop: 0 }}>
                  {t(tool.note)}
                </p>
                <div className="hook-links">
                  <Link className="more" to={tool.to} onPointerEnter={() => void loadDesigner()} onFocus={() => void loadDesigner()}>
                    <span>{t(M.resToolOpen)}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* the answers: a taste of each FAQ group, then the page */}
      <section className="hw-section" id="answers">
        <div className="hw-wrap res-two">
          <div>
            <span className="kicker">{t(M.resAnswersKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(M.resFaqTitle)}</h2>
            <p className="hw-lede">{t(M.resFaqBody)}</p>
            <div className="page-hero-actions">
              <Link className="more" to={SITE_PATHS.faq}>
                <span>{t(M.siteFaq)}</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div data-reveal>
            <FaqList items={[...HW_FAQ.slice(0, 3), ...SW_FAQ.slice(0, 3)]} />
          </div>
        </div>
      </section>

      {/* the reading */}
      <section className="hw-section" id="reading">
        <div className="hw-wrap">
          <span className="kicker">{t(M.resReadKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.resReadTitle)}</h2>
          <div className="blog-list">
            {posts.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
          <div className="page-hero-actions">
            <Link className="more" to={SITE_PATHS.blog}>
              <span>{t(M.resReadAll)}</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* the videos, honestly: not yet */}
      <section className="hw-section" id="videos">
        <div className="hw-wrap">
          <span className="kicker">{t(M.resVideosKicker)}</span>
          <div className="panel res-soon" data-reveal>
            <div>
              <span className="res-soon-tag">{t(M.resSoon)}</span>
              <h2 className="hw-h2" style={{ marginTop: '0.8rem' }}>
                {t(M.resDemosTitle)}
              </h2>
              <p className="hw-lede">{t(M.resDemosBody)}</p>
            </div>
            <ContactCta onClick={openContact} />
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  )
}

/** The route: the software FAQ strings come from the software catalog. */
export default function ResourcesRoute() {
  const t = useIntl().formatMessage
  return (
    <PageShell title={t(M.resDocTitle)} description={t(M.resLede)}>
      <SoftwareIntl>
        <ResourcesPage />
      </SoftwareIntl>
    </PageShell>
  )
}
