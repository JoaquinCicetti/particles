import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useIntl } from 'react-intl'
import { Download, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Pill } from '@/components/kibo-ui/pill'
import { Status, StatusIndicator, StatusLabel } from '@/components/kibo-ui/status'
import { prefersReducedMotion } from '../../hardware/scroll'
import { S } from '../i18n/messages'
import { ANALYTICS, ANALYTICS_BANDS } from '../data'
import { useMedia, useNear } from '../useNear'

const AnalyticsLines = lazy(() => import('../charts').then((m) => ({ default: m.AnalyticsLines })))

const FULL: [number, number] = [9, 15]
const ZOOM: [number, number] = [11, 13]
const SWEEP_MS = 3200
const SELECT_MS = 700
const ZOOM_MS = 3600
const REST_MS = 1400

/**
 * The event layers, on the same axis as the chart, drawn on one unlabelled
 * axis under it: each chip shows or hides its events (a span for a
 * disconnection, a dot for a change or a task), in the chip's colour.
 * Disconnections, automation changes and tasks are on; manual changes and
 * alarms are off (nothing in the period).
 */
const LAYERS = [
  { key: 'f1', label: S.anaF1, count: 1, on: true, tone: 'error', color: 'var(--dz-danger)', spans: [{ a: 10.3, b: 10.62 }], ticks: [] as number[] },
  { key: 'f2', label: S.anaF2, count: 0, on: false, tone: 'info', color: 'hsl(var(--info))', spans: [], ticks: [] as number[] },
  { key: 'f3', label: S.anaF3, count: 4, on: true, tone: 'success', color: 'var(--brand)', spans: [], ticks: ANALYTICS_BANDS.map((b) => b.x1) },
  { key: 'f4', label: S.anaF4, count: 0, on: false, tone: 'warning', color: 'hsl(var(--warning))', spans: [], ticks: [] as number[] },
  { key: 'f5', label: S.anaF5, count: 1, on: true, tone: 'info', color: 'hsl(var(--info))', spans: [], ticks: [12.65] },
] as const

/** The five series of the chart, in its colours, as the cards below it; three of them on phones. */
type Series = { label: (typeof S)[keyof typeof S]; color: string; compact: boolean } & (
  | { digital: true; on: string }
  | { digital?: false; min: string; avg: string; max: string; now: string }
)
const SERIES: Series[] = [
  { label: S.anaHum, color: 'hsl(var(--info))', min: '53,1', avg: '71,3', max: '78,7', now: '72 % HR', compact: true },
  { label: S.anaTemp, color: 'hsl(var(--warning))', min: '22,8', avg: '25,3', max: '27,4', now: '25,7 °C', compact: true },
  { label: S.anaOut2, color: 'var(--brand-bright)', digital: true, on: '33 %', compact: true },
  { label: S.anaCo2, color: 'hsl(var(--destructive))', min: '640', avg: '905', max: '1 180', now: '870 ppm', compact: false },
  { label: S.anaVpd, color: 'hsl(var(--success))', min: '0,6', avg: '0,9', max: '1,6', now: '0,9 kPa', compact: false },
]

const stamp = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`
const ease = (x: number) => x * x * (3 - 2 * x)

/**
 * 10 — Analítica: several variables on one time axis; below it, the event
 * axis the chips switch on and off; then each variable's card. While in
 * view it plays a reader: the cursor sweeps the curves with its tooltip,
 * selects two hours and the chart zooms into them, then comes back.
 */
export default function AnalyticsMock() {
  const t = useIntl().formatMessage
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)
  const compact = useMedia('(max-width: 600px)')
  const [reduced] = useState(prefersReducedMotion)
  const [domain, setDomain] = useState<[number, number]>(FULL)
  const [cursor, setCursor] = useState<number | null>(null)
  const [selecting, setSelecting] = useState(false)
  // the browser's clock, for the "now" value on each card
  const [now, setNow] = useState(() => stamp(new Date()))
  useEffect(() => {
    const id = window.setInterval(() => setNow(stamp(new Date())), 10000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!near || reduced) return
    let raf = 0
    let timer = 0
    let alive = true
    const run = () => {
      if (!alive) return
      setDomain(FULL)
      setSelecting(false)
      const t0 = performance.now()
      const sweep = (now: number) => {
        if (!alive) return
        const k = Math.min(1, (now - t0) / SWEEP_MS)
        setCursor(9.4 + ease(k) * 4.2)
        if (k < 1) raf = requestAnimationFrame(sweep)
        else {
          setSelecting(true)
          timer = window.setTimeout(() => {
            setCursor(null)
            setSelecting(false)
            setDomain(ZOOM)
            timer = window.setTimeout(() => {
              setDomain(FULL)
              timer = window.setTimeout(run, REST_MS)
            }, ZOOM_MS)
          }, SELECT_MS)
        }
      }
      raf = requestAnimationFrame(sweep)
    }
    timer = window.setTimeout(run, 800)
    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [near, reduced])

  const [x0, x1] = domain
  const px = (h: number) => `${(((h - x0) / (x1 - x0)) * 100).toFixed(2)}%`
  // the axis draws every layer that has events; the chips stay neutral
  const visible = LAYERS.filter((l) => l.count > 0)
  const sample = cursor === null ? null : ANALYTICS.reduce((best, r) => (Math.abs(r.t - cursor) < Math.abs(best.t - cursor) ? r : best))
  const tipRight = cursor !== null && cursor > 12.6

  return (
    <div className="sw-dz sw-app sw-app-col" ref={ref}>
      <header className="sw-bar">
        <span className="sw-bar-title">{t(S.anaName)}</span>
        <small className="sw-sub">{t(S.anaPath)}</small>
        <Status status="online" className="sw-status sw-status-live">
          <StatusIndicator />
          <StatusLabel>{t(S.anaLive)}</StatusLabel>
        </Status>
        <Button variant="outline" size="icon" className="sw-btn" aria-label={t(S.anaExport)} tabIndex={-1}>
          <Download aria-hidden />
        </Button>
        <Button variant="outline" size="icon" className="sw-btn" aria-label={t(S.anaF1)} tabIndex={-1}>
          <Filter aria-hidden />
        </Button>
      </header>

      <div className="sw-app-pad">
        <div className="sw-chart-box sw-ana-box" style={{ height: 'min(46vh, 320px)' }}>
          {near && (
            <Suspense fallback={null}>
              <AnalyticsLines domain={domain} compact={compact} />
            </Suspense>
          )}
          {/* the reader's cursor and tooltip, and the two hours about to be zoomed */}
          <div className="sw-ana-overlay" aria-hidden>
            {selecting && <i className="sw-ana-select" style={{ left: px(ZOOM[0]), width: `calc(${px(ZOOM[1])} - ${px(ZOOM[0])})` }} />}
            {cursor !== null && sample && (
              <>
                <i className="sw-ana-cursor" style={{ left: px(cursor) }} />
                <div className={tipRight ? 'sw-ana-tip is-right' : 'sw-ana-tip'} style={{ left: px(cursor) }}>
                  <small>{clock(sample.t)}</small>
                  <span>
                    <i style={{ background: 'hsl(var(--info))' }} />
                    {t(S.radarHum)} <em>{sample.hum.toFixed(1)} %</em>
                  </span>
                  <span>
                    <i style={{ background: 'hsl(var(--warning))' }} />
                    {t(S.radarTemp)} <em>{sample.temp.toFixed(1)} °C</em>
                  </span>
                  {!compact && (
                    <span>
                      <i style={{ background: 'hsl(var(--success))' }} />
                      {t(S.radarVpd)} <em>{sample.vpd.toFixed(2)} kPa</em>
                    </span>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* one axis, no label: every visible layer's events on it, coloured like its chip */}
        <div className="sw-events-axis" aria-hidden>
          {visible.flatMap((l) => [
            ...l.spans
              .filter((sp) => sp.b > x0 && sp.a < x1)
              .map((sp) => (
                <i key={`${l.key}-${sp.a}`} className="sw-events-span" style={{ left: px(Math.max(sp.a, x0)), width: `calc(${px(Math.min(sp.b, x1))} - ${px(Math.max(sp.a, x0))})`, background: l.color }} />
              )),
            ...l.ticks.filter((x) => x >= x0 && x <= x1).map((x) => <i key={`${l.key}-${x}`} className="sw-events-dot" style={{ left: px(x), background: l.color }} />),
          ])}
        </div>

        <div className="sw-pills">
          {LAYERS.map((l) => (
            <Pill key={l.key} className="sw-pill">
              {t(l.label)} {l.count}
            </Pill>
          ))}
        </div>

        <div className="sw-widgets sw-widgets-stats">
          {SERIES.filter((v) => !compact || v.compact).map((v) => (
            <Card className="sw-card" key={v.label.id}>
              <small className="sw-sub sw-series-name">
                <i style={{ background: v.color }} />
                {t(v.label)}
              </small>
              {v.digital ? (
                <>
                  <div className="sw-big is-brand">
                    {v.on}<span>{t(S.anaActive)}</span>
                  </div>
                  <div className="sw-stat-foot">
                    <em className="is-brand">{t(S.anaOn)}</em>
                    <small className="sw-hum-time">{now}</small>
                  </div>
                </>
              ) : (
                <>
                  <div className="sw-stats">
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
                  <div className="sw-stat-foot">
                    <em className="sw-stat-now" style={{ color: v.color }}>
                      {v.now}
                    </em>
                    <small className="sw-hum-time">{now}</small>
                  </div>
                </>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
