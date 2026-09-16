import { lazy, Suspense, useRef } from 'react'
import { useIntl } from 'react-intl'
import { S } from '../i18n/messages'
import { useNear } from '../useNear'
import { ReportBar, ReportButton, ReportFrame, ReportTitle, SideLabel, StatTiles, Timeline, type ReportRow, type ReportStat } from '../../ui/report/Report'

const LotGraph = lazy(() => import('../flow').then((m) => ({ default: m.LotGraph })))
const CycleEnvironment = lazy(() => import('../charts').then((m) => ({ default: m.CycleEnvironment })))

const ROWS: ReportRow[] = [
  { when: S.traceT1, what: S.traceE1, tone: 'bright' },
  { when: S.traceT5, what: S.traceE5, tone: 'brand' },
  { when: S.traceT2, what: S.traceE2, tone: 'brand' },
  { when: S.traceT3, what: S.traceE3, tone: 'warning' },
  { when: S.traceT6, what: S.traceE6, tone: 'info' },
  { when: S.traceT4, what: S.traceE4, tone: 'dim' },
]

const STATS: ReportStat[] = [
  { label: S.traceStatTasks, value: '18 / 21' },
  { label: S.traceStatSupplies, value: '3' },
  { label: S.traceStatAlarms, value: '2' },
  { label: S.traceStatDays, value: S.traceDaysVal, values: { n: 46 } },
]

/**
 * 11 — the lot's report, as the manual describes it: the header with the
 * big numbers (tasks done over total, supplies, alarms, duration),
 * the genealogy it came from, the history with its variables, tasks and
 * their delays, consumption and acknowledged alarms — every line in the name
 * of whoever did it — and the room's environment across the cycle.
 * The frame, tiles and timeline are the shared report parts (ui/report).
 */
export default function TraceMock() {
  const t = useIntl().formatMessage
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)

  return (
    <ReportFrame className="sw-trace" ref={ref}>
      <ReportBar head>
        <ReportTitle title={S.traceLot} sub={S.traceDay} />
        <StatTiles stats={STATS} />
      </ReportBar>

      <div className="sw-trace-body">
        <div className="sw-trace-gen">
          <SideLabel msg={S.traceGen} />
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
          <SideLabel msg={S.traceRecord} />
          <Timeline rows={ROWS} />
          <SideLabel msg={S.traceEnv} />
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

      <ReportBar foot>
        <ReportButton>{t(S.tracePdf)}</ReportButton>
        <ReportButton>{t(S.traceCsv)}</ReportButton>
        <span className="metric-note rep-bar-note">{t(S.traceNote)}</span>
      </ReportBar>
    </ReportFrame>
  )
}
