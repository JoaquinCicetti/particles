import { forwardRef, type CSSProperties, type ReactNode } from 'react'
import { FormattedMessage, useIntl, type MessageDescriptor } from 'react-intl'
import './report.css'

/**
 * The app's report, as a set of parts: a frame in the tool register, a bar
 * with the title and the big numbers, a comparison against the previous
 * cycle, and the history as a timeline. The software page's lot report
 * (TraceMock) is built from these; the solution pages show one per rubro.
 * Strings come in as descriptors so each page keeps its own catalog.
 */

export type Tone = 'bright' | 'brand' | 'warning' | 'info' | 'dim'
export type DeltaTone = 'good' | 'bad' | 'flat'

export type ReportStat = {
  label: MessageDescriptor
  value: string | MessageDescriptor
  values?: Record<string, string | number>
  /** the change against the previous period, under the value */
  delta?: { text: MessageDescriptor | string; values?: Record<string, string | number>; tone: DeltaTone }
}

/** what kind of action a history row is: the app's own — a task, an alert, an automation set, a state set by hand */
export type RowKind = 'task' | 'alert' | 'automation' | 'manual'
export type ReportRow = { when: MessageDescriptor; what: MessageDescriptor; tone?: Tone; kind?: RowKind }
export type KindLabels = Record<RowKind, MessageDescriptor>

/** one variable over the period: its samples, the range it should stay in, and how to print it */
export type VariableRow = { label: MessageDescriptor; unit: string; series: readonly number[]; range?: readonly [number, number]; decimals?: number }
export type VariableLabels = { min: MessageDescriptor; avg: MessageDescriptor; max: MessageDescriptor }

export type CompareRow = { label: MessageDescriptor; now: number; prev: number; unit?: string; delta: string; tone?: DeltaTone }

type FrameProps = { className?: string; children: ReactNode }

/** the frame: the tool register's surface and tokens, so it reads the same wherever it sits */
export const ReportFrame = forwardRef<HTMLDivElement, FrameProps>(function ReportFrame({ className, children }, ref) {
  return (
    <div className={`rep${className ? ` ${className}` : ''}`} ref={ref}>
      {children}
    </div>
  )
})

export function ReportBar({ head, foot, children }: { head?: boolean; foot?: boolean; children: ReactNode }) {
  const cls = `rep-bar${head ? ' rep-bar-head' : ''}${foot ? ' rep-bar-foot' : ''}`
  return foot ? <footer className={cls}>{children}</footer> : <header className={cls}>{children}</header>
}

export function ReportTitle({ title, sub }: { title: MessageDescriptor; sub: MessageDescriptor }) {
  const t = useIntl().formatMessage
  return (
    <div className="rep-title">
      <span className="rep-bar-title">{t(title)}</span>
      <span className="metric-note">{t(sub)}</span>
    </div>
  )
}

export function StatTiles({ stats }: { stats: readonly ReportStat[] }) {
  const t = useIntl().formatMessage
  return (
    <div className="rep-stats">
      {stats.map((st) => (
        <span key={st.label.id} className="rep-stat">
          <small>{t(st.label)}</small>
          <em>{typeof st.value === 'string' ? st.value : t(st.value, st.values)}</em>
          {st.delta && (
            <span className="rep-stat-delta" data-tone={st.delta.tone}>
              {typeof st.delta.text === 'string' ? st.delta.text : t(st.delta.text, st.delta.values)}
            </span>
          )}
        </span>
      ))}
    </div>
  )
}

export function SideLabel({ msg }: { msg: MessageDescriptor }) {
  const t = useIntl().formatMessage
  return <small className="rep-side-label">{t(msg)}</small>
}

/** the history: the actions taken on the operation, each labelled by its kind when `kinds` is given */
export function Timeline({ rows, kinds }: { rows: readonly ReportRow[]; kinds?: KindLabels }) {
  const t = useIntl().formatMessage
  return (
    <ol className="rep-timeline">
      {rows.map((r) => (
        <li key={r.when.id} data-tone={r.tone ?? 'brand'} data-kind={r.kind}>
          <i className="rep-timeline-dot" aria-hidden />
          <span className="rep-timeline-when">
            {t(r.when)}
            {kinds && r.kind && <em className="rep-kind">{t(kinds[r.kind])}</em>}
          </span>
          <p>
            <FormattedMessage {...r.what} values={{ dim: (c) => <span className="rep-dim">{c}</span> }} />
          </p>
        </li>
      ))}
    </ol>
  )
}

/**
 * This period against the last one: two bars per line and the change, as the
 * app's cycle comparison shows it. Each line scales to its own larger value —
 * the lines measure different things, so only the pair is comparable.
 */
export function CompareBars({ rows, nowLabel, prevLabel }: { rows: readonly CompareRow[]; nowLabel: MessageDescriptor; prevLabel: MessageDescriptor }) {
  const t = useIntl().formatMessage
  const fmt = (n: number, unit?: string) => `${n}${unit ? ` ${unit}` : ''}`
  return (
    <div className="rep-compare">
      <div className="rep-compare-legend">
        <span data-which="now">{t(nowLabel)}</span>
        <span data-which="prev">{t(prevLabel)}</span>
      </div>
      {rows.map((r) => {
        const max = Math.max(r.now, r.prev, 1)
        return (
          <div className="rep-compare-row" key={r.label.id}>
            <span className="rep-compare-name">{t(r.label)}</span>
            <em className="rep-compare-delta" data-tone={r.tone ?? 'good'}>
              {r.delta}
            </em>
            <span className="rep-compare-bar" data-which="now" style={{ '--w': r.now / max } as CSSProperties}>
              <i />
              <small>{fmt(r.now, r.unit)}</small>
            </span>
            <span className="rep-compare-bar" data-which="prev" style={{ '--w': r.prev / max } as CSSProperties}>
              <i />
              <small>{fmt(r.prev, r.unit)}</small>
            </span>
          </div>
        )
      })}
    </div>
  )
}

/**
 * The variables over the period: for each one its curve as a sparkline over
 * the band it should stay in, and the three numbers the app shows under a
 * chart — minimum, average, maximum.
 */
export function VariableStats({ rows, labels }: { rows: readonly VariableRow[]; labels: VariableLabels }) {
  const t = useIntl().formatMessage
  const W = 100
  const H = 30
  return (
    <div className="rep-vars">
      {rows.map((v) => {
        const d = v.decimals ?? 0
        const fmt = (n: number) => n.toFixed(d)
        const min = Math.min(...v.series)
        const max = Math.max(...v.series)
        const avg = v.series.reduce((a, b) => a + b, 0) / v.series.length
        const lo = Math.min(min, v.range?.[0] ?? min)
        const hi = Math.max(max, v.range?.[1] ?? max)
        const span = hi - lo || 1
        const y = (n: number) => H - 3 - ((n - lo) / span) * (H - 6)
        const x = (i: number) => (i / (v.series.length - 1)) * W
        const points = v.series.map((n, i) => `${x(i).toFixed(1)},${y(n).toFixed(1)}`).join(' ')
        const last = v.series[v.series.length - 1]
        return (
          <div className="rep-var" key={v.label.id}>
            <div className="rep-var-head">
              <span className="rep-var-name">{t(v.label)}</span>
              <span className="rep-var-now">
                {fmt(last)} <small>{v.unit}</small>
              </span>
            </div>
            <svg className="rep-spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
              {v.range && <rect className="rep-spark-band" x="0" y={y(v.range[1])} width={W} height={Math.max(0, y(v.range[0]) - y(v.range[1]))} />}
              <polyline className="rep-spark-line" points={points} vectorEffect="non-scaling-stroke" />
            </svg>
            <dl className="rep-var-stats">
              <dt>{t(labels.min)}</dt>
              <dd>{fmt(min)}</dd>
              <dt>{t(labels.avg)}</dt>
              <dd>{fmt(avg)}</dd>
              <dt>{t(labels.max)}</dt>
              <dd>{fmt(max)}</dd>
            </dl>
          </div>
        )
      })}
    </div>
  )
}

/** a button that only looks like one — the report is a picture of the app, not the app */
export function ReportButton({ children }: { children: ReactNode }) {
  return <span className="rep-btn">{children}</span>
}
