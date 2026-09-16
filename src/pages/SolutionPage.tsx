import { useIntl } from 'react-intl'
import { Link, Navigate, useParams } from 'react-router'
import { M } from '../i18n/messages'
import { SITE_PATHS, isSolutionId, loadDesigner, solutionPath, type SolutionId } from '../lib/route'
import PageShell from '../site/PageShell'
import ContactBand from '../site/ContactBand'
import { SOLUTIONS, STEP_TITLES, solutionById } from '../ui/solutionsData'
import { KIND_LABELS, REPORTS, VAR_LABELS } from '../ui/solutionReports'
import SolutionFigure from '../ui/SolutionFigure'
import { ReportBar, ReportButton, ReportFrame, ReportTitle, SideLabel, StatTiles, Timeline, VariableStats } from '../ui/report/Report'

/**
 * /solutions/:id — one rubro in full, in the manual's own order (§5): the
 * context, what we can solve, what it measures and controls, how Growcast
 * acts, the applications (and, for silos, the indicators). The content runs
 * down the left; the connection schema stays pinned beside it the whole way
 * down, like the old solutions section did (on a phone it comes first). Then
 * the rubro's report — what stops being done by hand, and the record the app
 * keeps: the big numbers, the actions, the variables — the other two rubros
 * and the way to talk.
 */
function SolutionPage({ id }: { id: SolutionId }) {
  const t = useIntl().formatMessage
  const s = solutionById(id)
  const r = REPORTS[id]
  const others = SOLUTIONS.filter((o) => o.id !== id)
  const prefetch = () => void loadDesigner()

  return (
    <PageShell title={t(M.solPageDocTitle, { name: t(s.name) })} description={t(s.lede)}>
      <header className="page-hero">
        <div className="page-hero-inner">
          <span className="kicker">{t(s.kicker)}</span>
          <h1 className="hw-h1">{t(s.title)}</h1>
          <p className="hw-lede">{t(s.lede)}</p>
          <div className="page-hero-actions">
            <Link className="cta" to={s.design.path} onPointerEnter={prefetch} onFocus={prefetch}>
              <span className="cta-label">{t(s.design.cta)}</span>
              <span className="cta-arrow" aria-hidden>
                →
              </span>
            </Link>
            <span className="metric-note">{t(s.design.note)}</span>
          </div>
        </div>
      </header>

      <section className="hw-section" id="detail">
        <div className="hw-wrap solp-body">
          <div className="solp-main">
            {/* the context */}
            <div id="context">
              <span className="kicker">{t(M.solContextTitle)}</span>
              <h2 className="hw-h2 hw-h2-lg">{t(s.name)}</h2>
              <p className="hw-lede">{t(s.context[0])}</p>
              <p className="hw-lede">{t(s.context[1])}</p>
            </div>

            {/* what we can solve */}
            <div className="panel sol-panel" id="solve" data-reveal>
              <h3 className="metric-label">{t(M.solSolveTitle)}</h3>
              <ul className="sol-list">
                {s.solve.map((b) => (
                  <li key={b.msg.id}>
                    <i className="sol-icon" data-icon={b.icon} aria-hidden />
                    <span>{t(b.msg)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* what it measures · what it controls */}
            <div className="solp-two" id="measure">
              <div className="panel sol-panel" data-reveal>
                <h3 className="metric-label">{t(M.solMeasureTitle)}</h3>
                <ul className="sol-chips">
                  {s.measures.map((v) => (
                    <li key={v.id}>{t(v)}</li>
                  ))}
                </ul>
              </div>
              <div className="panel sol-panel" data-reveal>
                <h3 className="metric-label">{t(M.solImplTitle)}</h3>
                <ul className="sol-list">
                  {s.implement.map((b) => (
                    <li key={b.msg.id}>
                      <i className="sol-icon" data-icon={b.icon} aria-hidden />
                      <span>{t(b.msg)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* how Growcast acts: the manual's stages, for this rubro */}
            <div id="how">
              <span className="kicker">{t(M.solStepsTitle)}</span>
              <div className="sol-steps solp-steps" data-reveal>
                <ol>
                  {s.steps.map((st, k) => (
                    <li key={st.id}>
                      <span className="sol-step-n">0{k + 1}</span>
                      <div>
                        <strong>{t(STEP_TITLES[k])}</strong>
                        <p>{t(st)}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* the applications, and the indicators where the manual lists them */}
            <div id="applications">
              <span className="kicker">{t(M.solWhoTitle)}</span>
              <ul className="sol-chips solp-chips">
                {s.apps.map((a) => (
                  <li key={a.id}>{t(a)}</li>
                ))}
              </ul>
            </div>
            {s.indicators && (
              <div id="indicators">
                <span className="kicker">{t(M.solIndicatorsTitle)}</span>
                <ul className="sol-chips solp-chips">
                  {s.indicators.map((a) => (
                    <li key={a.id}>{t(a)}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* the connection schema, pinned beside the content */}
          <figure className="panel fig-panel solp-figure">
            <span className="metric-label">{t(M.solFigureTag)}</span>
            <SolutionFigure id={id} />
            <figcaption className="metric-note">{t(s.figure)}</figcaption>
          </figure>
        </div>
      </section>

      {/* the report: what the platform takes off your hands, and the record it leaves */}
      <section className="hw-section" id="report">
        <div className="hw-wrap solp-report">
          <div>
            <span className="kicker">{t(M.solReportKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(r.title)}</h2>
            <p className="hw-lede">{t(r.lede)}</p>
            <div className="panel sol-panel solp-report-saves" data-reveal>
              <h3 className="metric-label">{t(M.solReportSavesTitle)}</h3>
              <ul className="sol-list">
                {r.saves.map((b) => (
                  <li key={b.msg.id}>
                    <i className="sol-icon" data-icon={b.icon} aria-hidden />
                    <span>{t(b.msg)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="solp-report-mock" data-reveal>
            <ReportFrame>
              <ReportBar head>
                <ReportTitle title={r.frameTitle} sub={r.frameSub} />
                <StatTiles stats={r.stats} />
              </ReportBar>
              <div className="rep-body">
                <SideLabel msg={M.solReportRecord} />
                <Timeline rows={r.rows} kinds={KIND_LABELS} />
                <SideLabel msg={M.solReportVarsTitle} />
                <VariableStats rows={r.vars} labels={VAR_LABELS} />
              </div>
              <ReportBar foot>
                <ReportButton>{t(M.solReportPdf)}</ReportButton>
                <ReportButton>{t(M.solReportCsv)}</ReportButton>
                <span className="metric-note rep-bar-note">{t(M.solReportNote)}</span>
              </ReportBar>
            </ReportFrame>
            <span className="metric-note solp-report-note">{t(M.solReportMockNote)}</span>
          </div>
        </div>
      </section>

      {/* the other two rubros */}
      <section className="hw-section" id="others">
        <div className="hw-wrap">
          <span className="kicker">{t(M.solOthersTitle)}</span>
          <ol className="hook-list" style={{ marginTop: '1.4rem' }}>
            {others.map((o) => (
              <li key={o.id}>
                <Link className="hook-row" to={solutionPath(o.id)}>
                  <span className="hook-row-n">{o.n}</span>
                  <span>
                    <strong>{t(o.name)}</strong>
                    <span className="hook-row-sub">{t(o.who)}</span>
                  </span>
                  <span className="hook-row-arrow" aria-hidden>
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand />
    </PageShell>
  )
}

/** The route: an unknown id goes back to the index. `key` remounts the page between rubros, so reveals and scroll start fresh. */
export default function SolutionRoute() {
  const { id } = useParams()
  if (!isSolutionId(id)) return <Navigate to={SITE_PATHS.solutions} replace />
  return <SolutionPage key={id} id={id} />
}
