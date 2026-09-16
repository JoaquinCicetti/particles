import { useIntl } from 'react-intl'
import { Link } from 'react-router'
import { M } from '../i18n/messages'
import { solutionPath } from '../lib/route'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import { SOLUTIONS } from '../ui/solutionsData'
import SolutionFigure from '../ui/SolutionFigure'

/** /solutions — the index: one card per rubro, each to its own page. The cards keep the rubro ids, so the old `#silos` links still land. */
export default function SolutionsPage() {
  const t = useIntl().formatMessage
  return (
    <PageShell title={t(M.solDocTitle)} description={t(M.solutionsBody)}>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker">{t(M.solutionsKicker)}</span>
          <h1 className="hw-h1">{t(M.solutionsTitle)}</h1>
          <p className="hw-lede">{t(M.solutionsBody)}</p>
        </div>
      </header>

      <section className="hw-section" id="rubros">
        <div className="hw-wrap">
          <div className="hook-grid">
            {SOLUTIONS.map((s) => (
              <article key={s.id} id={s.id} className="panel hook-card" data-reveal>
                <div className="hook-fig">
                  <SolutionFigure id={s.id} env />
                </div>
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
        </div>
      </section>

      <ContactBand />
    </PageShell>
  )
}
