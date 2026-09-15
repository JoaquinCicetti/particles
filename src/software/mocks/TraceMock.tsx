import { lazy, Suspense, useRef } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'
import { Button } from '@/components/ui/button'
import { S } from '../i18n/messages'
import { useNear } from '../useNear'

const LotGraph = lazy(() => import('../flow').then((m) => ({ default: m.LotGraph })))
const CycleEnvironment = lazy(() => import('../charts').then((m) => ({ default: m.CycleEnvironment })))

const ROWS = [
  { when: S.traceT1, what: S.traceE1, tone: 'is-bright' },
  { when: S.traceT5, what: S.traceE5, tone: 'is-brand' },
  { when: S.traceT2, what: S.traceE2, tone: 'is-brand' },
  { when: S.traceT3, what: S.traceE3, tone: 'is-warning' },
  { when: S.traceT6, what: S.traceE6, tone: 'is-info' },
  { when: S.traceT4, what: S.traceE4, tone: 'is-dim' },
] as const

const STATS = [
  { label: S.traceStatTasks, value: '18 / 21' },
  { label: S.traceStatSupplies, value: '3' },
  { label: S.traceStatAlarms, value: '2' },
  { label: S.traceStatDays, value: S.traceDaysVal },
] as const

/**
 * 11 — the lot's report, as the manual describes it: the header with the
 * big numbers (tasks done over total, supplies, alarms, duration),
 * the genealogy it came from, the history with its variables, tasks and
 * their delays, consumption and acknowledged alarms — every line in the name
 * of whoever did it — and the room's environment across the cycle.
 */
export default function TraceMock() {
  const t = useIntl().formatMessage
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)

  return (
    <div className="dz sw-app sw-app-col sw-trace" ref={ref}>
      <header className="sw-bar sw-trace-head">
        <div className="sw-trace-title">
          <span className="sw-bar-title">{t(S.traceLot)}</span>
          <span className="metric-note">{t(S.traceDay)}</span>
        </div>
        <div className="sw-trace-stats">
          {STATS.map((st) => (
            <span key={st.label.id} className="sw-trace-stat">
              <small>{t(st.label)}</small>
              <em>{typeof st.value === 'string' ? st.value : t(st.value, { n: 46 })}</em>
            </span>
          ))}
        </div>
      </header>

      <div className="sw-trace-body">
        <div className="sw-trace-gen">
          <small className="sw-side-label">{t(S.traceGen)}</small>
          <div className="sw-flow-frame">
            {near ? (
              <Suspense fallback={<div className="sw-flow sw-flow-lots" />}>
                <LotGraph />
              </Suspense>
            ) : (
              <div className="sw-flow sw-flow-lots" />
            )}
          </div>
        </div>
        <div className="sw-trace-rec">
          <small className="sw-side-label">{t(S.traceRecord)}</small>
          <ol className="sw-timeline">
            {ROWS.map((r) => (
              <li key={r.when.id} className={r.tone}>
                <i className="sw-timeline-dot" aria-hidden />
                <span className="sw-timeline-when">{t(r.when)}</span>
                <p>
                  <FormattedMessage {...r.what} values={{ dim: (c) => <span className="sw-dim">{c}</span> }} />
                </p>
              </li>
            ))}
          </ol>
          <small className="sw-side-label">{t(S.traceEnv)}</small>
          <div className="sw-trace-envstats">
            {[
              { label: S.anaTemp, min: '22,4', avg: '24,3', max: '26,1', color: 'hsl(var(--warning))' },
              { label: S.anaHum, min: '60', avg: '66', max: '72', color: 'hsl(var(--info))' },
            ].map((v) => (
              <div className="sw-stats sw-trace-envstat" key={v.label.id}>
                <span className="sw-trace-envname">
                  <i style={{ background: v.color }} />
                  {t(v.label)}
                </span>
                <span>
                  <small>{t(S.wStatMin)}</small>
                  {v.min}
                </span>
                <span>
                  <small>{t(S.wStatAvg)}</small>
                  {v.avg}
                </span>
                <span>
                  <small>{t(S.wStatMax)}</small>
                  {v.max}
                </span>
              </div>
            ))}
          </div>
          <div className="sw-chart-box" style={{ height: 120 }}>
            {near && (
              <Suspense fallback={null}>
                <CycleEnvironment />
              </Suspense>
            )}
          </div>
        </div>
      </div>

      <footer className="sw-bar sw-bar-foot">
        <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
          {t(S.tracePdf)}
        </Button>
        <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
          {t(S.traceCsv)}
        </Button>
        <span className="metric-note sw-bar-note">{t(S.traceNote)}</span>
      </footer>
    </div>
  )
}
