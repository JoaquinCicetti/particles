import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useIntl } from 'react-intl'
import { enUS, es, ptBR } from 'date-fns/locale'
import { Bell, Box, CalendarDays, ChevronsUpDown, Droplets, LayoutDashboard, Pencil, SprayCan, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { MiniCalendar, MiniCalendarDay, MiniCalendarDays, MiniCalendarNavigation } from '@/components/kibo-ui/mini-calendar'
import { Status, StatusIndicator } from '@/components/kibo-ui/status'
import { useLocale } from '../../i18n/I18nProvider'
import { prefersReducedMotion } from '../../hardware/scroll'
import { createRandom } from '../../lib/random'
import { S } from '../i18n/messages'
import { GANTT, GANTT_TODAY, HUM5, type Stage } from '../data'
import { useNear } from '../useNear'

const Dynamics = lazy(() => import('../charts').then((m) => ({ default: m.Dynamics })))
const CycleRadar = lazy(() => import('../charts').then((m) => ({ default: m.CycleRadar })))
const HumidityArea = lazy(() => import('../charts').then((m) => ({ default: m.HumidityArea })))

const DATE_LOCALES = { es, en: enUS, pt: ptBR }
// a fixed week so the calendar reads the same on every visit
const WEEK_START = new Date(2026, 6, 10)

/** The 1h / 12h / 24h range of a series widget: one inset track, equal cells, only the active one coloured. */
function Range({ label }: { label: string }) {
  return (
    <ToggleGroup type="single" value="12h" size="sm" className="sw-range" aria-label={label}>
      <ToggleGroupItem value="1h" tabIndex={-1}>
        1h
      </ToggleGroupItem>
      <ToggleGroupItem value="12h" tabIndex={-1}>
        12h
      </ToggleGroupItem>
      <ToggleGroupItem value="24h" tabIndex={-1}>
        24h
      </ToggleGroupItem>
    </ToggleGroup>
  )
}

const STAGE: Record<Stage, (typeof S)[keyof typeof S]> = {
  ripening: S.stageRipening,
  curing: S.stageCuring,
  drying: S.stageDrying,
  storage: S.stageStorage,
}

const hhmm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
const hhmmss = (d: Date) => `${hhmm(d)}:${String(d.getSeconds()).padStart(2, '0')}`

type Activation = { id: number; on: boolean; at: string; mins?: number }

/** The two activations already there when the panel opens, timed from the browser's clock. */
function pastRows(now: Date): Activation[] {
  const ago = (m: number) => hhmm(new Date(now.getTime() - m * 60000))
  return [
    { id: 1, on: false, at: ago(50), mins: 50 },
    { id: 2, on: false, at: ago(112), mins: 29 },
  ]
}

const HUM_TICK_MS = 2400
const ACT_TICK_MS = 6000
const ONE_DECIMAL = { minimumFractionDigits: 1, maximumFractionDigits: 1 } as const

/**
 * 08 — the "Inicio" panel: the app's widgets built from shadcn cards,
 * nine on a desktop, four on a phone (humidity, comparison, Gantt, activations);
 * Kibo's calendar and status, and recharts. Two of them are live while the
 * panel is in view: the humidity reading takes a new sample every few
 * seconds (stamped with the browser's clock) and a new activation lands at
 * the top of the list. Under reduced motion both hold still.
 */
export default function DashboardMock() {
  const intl = useIntl()
  const t = intl.formatMessage
  const { locale } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)
  const [reduced] = useState(prefersReducedMotion)

  // the live humidity: a sliding window of samples, the newest at the right
  const [hum, setHum] = useState(() => HUM5.map((r) => ({ ...r })))
  const [stamp, setStamp] = useState(() => hhmmss(new Date()))
  const rnd = useRef(createRandom(97))
  useEffect(() => {
    if (!near || reduced) return
    const id = window.setInterval(() => {
      setHum((prev) => {
        const last = prev[prev.length - 1]
        const next = Math.min(64, Math.max(54, last.hum + (rnd.current() - 0.5) * 1.4))
        return [...prev.slice(1), { h: last.h + 1, hum: Math.round(next * 10) / 10 }]
      })
      setStamp(hhmmss(new Date()))
    }, HUM_TICK_MS)
    return () => window.clearInterval(id)
  }, [near, reduced])
  const current = hum[hum.length - 1].hum

  // the activations: two past rows, then a new active one lands on top
  const [rows, setRows] = useState<Activation[]>(() => {
    const past = pastRows(new Date())
    return reduced ? [{ id: 0, on: true, at: hhmm(new Date()) }, ...past] : past
  })
  useEffect(() => {
    if (!near || reduced) return
    let timer = 0
    let n = 10
    const tick = () => {
      const now = new Date()
      setRows((prev) => {
        // the row that was active is over now: it keeps its start and gets a duration
        const settled = prev.map((r) => (r.on ? { ...r, on: false, mins: 8 + Math.round(rnd.current() * 30) } : r))
        return [{ id: n++, on: true, at: hhmm(now) }, ...settled].slice(0, 3)
      })
      timer = window.setTimeout(tick, ACT_TICK_MS)
    }
    timer = window.setTimeout(tick, 1600)
    return () => window.clearTimeout(timer)
  }, [near, reduced])

  return (
    <div className="dz sw-app" ref={ref}>
      <aside className="sw-rail" aria-hidden>
        <span className="sw-rail-mark" />
        <LayoutDashboard className="is-active" />
        <CalendarDays />
        <Box />
        <Users />
      </aside>
      <div className="sw-app-main">
        <header className="sw-bar">
          <span className="sw-bar-title">{t(S.dashPanel)}</span>
          <Badge variant="outline" className="sw-badge-select">
            {t(S.dashRange)}
            <ChevronsUpDown aria-hidden />
          </Badge>
          <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
            <Pencil aria-hidden />
            {t(S.dashEdit)}
          </Button>
        </header>

        <div className="sw-widgets">
          <Card className="sw-card sw-hide-m">
            <span className="sw-card-title">
              <CalendarDays className="sw-title-icon" aria-hidden />
              {t(S.wCalendar)}
            </span>
            <MiniCalendar defaultStartDate={WEEK_START} defaultValue={new Date(2026, 6, 10)} days={5} locale={DATE_LOCALES[locale]} className="sw-minical">
              <MiniCalendarNavigation direction="prev" tabIndex={-1} />
              <MiniCalendarDays>{(date) => <MiniCalendarDay key={date.toISOString()} date={date} tabIndex={-1} />}</MiniCalendarDays>
              <MiniCalendarNavigation direction="next" tabIndex={-1} />
            </MiniCalendar>
            <div className="sw-row sw-row-boxed">
              <span className="sw-row-icon is-info">
                <SprayCan aria-hidden />
              </span>
              <span className="sw-row-text">
                <em>{t(S.planTask1)}</em>
                <small>{t(S.wTaskSub)}</small>
              </span>
              <span className="sw-row-meta">11:06</span>
            </div>
          </Card>

          <Card className="sw-card sw-hide-m">
            <span className="sw-card-title">
              <Droplets className="sw-title-icon" aria-hidden />
              {t(S.wSupplies)}
            </span>
            <div className="sw-tiles">
              <div className="sw-tile">
                <small>{t(S.wWater)}</small>
                <strong>
                  120<span>ml</span>
                </strong>
                <small>{t(S.wLast, { amount: '20 ml' })}</small>
              </div>
              <div className="sw-tile">
                <small>{t(S.wNutrient)}</small>
                <strong>
                  4<span>l</span>
                </strong>
                <small>{t(S.wLast, { amount: '1 l' })}</small>
              </div>
            </div>
          </Card>

          <Card className="sw-card">
            <span className="sw-card-title">{t(S.wActivations)}</span>
            <div className="sw-list">
              {rows.map((r) => (
                <div className={r.on ? 'sw-row is-fresh' : 'sw-row'} key={r.id}>
                  <Status status={r.on ? 'online' : 'offline'} className="sw-status">
                    <StatusIndicator />
                  </Status>
                  <span className="sw-row-text">
                    <em>{t(S.wDehum)}</em>
                    <small>{t(S.wDehumSub)}</small>
                  </span>
                  {r.on ? (
                    <Badge variant="outline" className="sw-badge-on">
                      {t(S.wActive)}
                    </Badge>
                  ) : (
                    <span className="sw-row-meta sw-row-meta-2">
                      {t(S.wMin, { n: r.mins })}
                      <small>{r.at}</small>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card className="sw-card sw-hide-m">
            <span className="sw-card-title">{t(S.wCycleProgress)}</span>
            <div className="sw-cycle-lot">
              <em>L-202606#003</em>
              <small>{t(S.wCycleName)}</small>
            </div>
            <em className="sw-cycle-days">{t(S.wDay, { d: 46, total: 60 })}</em>
            <Progress value={77} className="sw-progress" />
            <div className="sw-lot-days">
              <span>{t(S.wCurrent)}</span>
              <span>77 %</span>
            </div>
          </Card>

          <Card className="sw-card sw-w-2 sw-hide-m">
            <div className="sw-card-head">
              <span className="sw-card-title">{t(S.wDynamics)}</span>
              <Range label={t(S.wDynamics)} />
            </div>
            <div className="sw-chart-box" style={{ height: 150 }}>
              {near && (
                <Suspense fallback={null}>
                  <Dynamics />
                </Suspense>
              )}
            </div>
            <div className="sw-legend">
              <span>
                <i style={{ background: 'var(--brand-bright)' }} />
                {t(S.wTemp)}
              </span>
              <span>
                <i style={{ background: 'hsl(var(--info))' }} />
                {t(S.wHum)}
              </span>
              <span>
                <i style={{ background: 'hsl(var(--success))' }} />
                {t(S.wCo2)}
              </span>
              <span>
                <i style={{ background: 'var(--dz-danger)' }} />
                {t(S.wDehum)}
              </span>
            </div>
          </Card>

          <Card className="sw-card">
            <div className="sw-card-head">
              <span className="sw-card-title">
                <Droplets className="sw-title-icon is-warning" aria-hidden />
                {t(S.wHum5)}
              </span>
              <Range label={t(S.wHum5)} />
            </div>
            <div className="sw-row">
              <small className="sw-sub">{t(S.wHum5Sub)}</small>
              <span className="sw-hum-time">{stamp}</span>
            </div>
            <div className="sw-big">
              {intl.formatNumber(current, ONE_DECIMAL)}
              <span>% HR</span>
            </div>
            <div className="sw-stats">
              <span>
                <small>{t(S.wStatMin)}</small>
                {intl.formatNumber(Math.min(...hum.map((r) => r.hum)), ONE_DECIMAL)}
              </span>
              <span>
                <small>{t(S.wStatAvg)}</small>
                {intl.formatNumber(hum.reduce((a, r) => a + r.hum, 0) / hum.length, ONE_DECIMAL)}
              </span>
              <span>
                <small>{t(S.wStatMax)}</small>
                {intl.formatNumber(Math.max(...hum.map((r) => r.hum)), ONE_DECIMAL)}
              </span>
            </div>
            <div className="sw-chart-box" style={{ height: 72 }}>
              {near && (
                <Suspense fallback={null}>
                  <HumidityArea data={hum} />
                </Suspense>
              )}
            </div>
          </Card>

          <Card className="sw-card">
            <span className="sw-card-title">{t(S.wCycles)}</span>
            <div className="sw-cycle-head">
              <div className="sw-cycle-bar">
                <em>{t(S.wDay, { d: 13, total: 39 })}</em>
                <Progress value={33} className="sw-progress" />
              </div>
              <span className="sw-cycle-match">
                <em>95 %</em>
                <small>{t(S.wMatch)}</small>
              </span>
            </div>
            <div className="sw-chart-box" style={{ height: 110 }}>
              {near && (
                <Suspense fallback={null}>
                  <CycleRadar />
                </Suspense>
              )}
            </div>
            <div className="sw-legend">
              <span>
                <i style={{ background: 'hsl(var(--destructive))' }} />
                {t(S.wCurrent)}
              </span>
              <span>
                <i style={{ background: 'hsl(var(--info))' }} />
                {t(S.wReference)}
              </span>
            </div>
          </Card>

          <Card className="sw-card sw-w-3">
            <span className="sw-card-title">{t(S.wGantt)}</span>
            <div className="sw-gantt">
              <div className="sw-gantt-names">
                {GANTT.map((g) => (
                  <span key={g.id}>
                    <i className={`sw-dot is-${g.tone}`} aria-hidden />
                    <em>{g.id}</em>
                    <small>{t(STAGE[g.stage])}</small>
                  </span>
                ))}
              </div>
              <div className="sw-gantt-bars">
                <i className="sw-gantt-today" style={{ left: `${GANTT_TODAY * 100}%` }} aria-hidden />
                {GANTT.map((g) => (
                  <span key={g.id} className={`sw-gantt-bar is-${g.tone}`} style={{ left: `${g.start * 100}%`, width: `${(g.end - g.start) * 100}%` }}>
                    {t(STAGE[g.stage])}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          <Card className="sw-card sw-card-alarm sw-hide-m">
            <span className="sw-card-title">
              <Bell className="sw-title-icon is-warning" aria-hidden />
              {t(S.wAlarms)}
            </span>
            <em className="sw-alarm-text">{t(S.wAlarmText)}</em>
            <small className="sw-sub">{t(S.wAlarmSub)}</small>
            <Button variant="outline" size="sm" className="sw-btn sw-btn-ack" tabIndex={-1}>
              {t(S.wAck)}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
