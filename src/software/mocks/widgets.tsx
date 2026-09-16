import { lazy, Suspense, type ReactNode } from 'react'
import { useIntl, type MessageDescriptor } from 'react-intl'
import { enUS, es, ptBR } from 'date-fns/locale'
import { Check, Filter, SprayCan, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { MiniCalendar, MiniCalendarDay, MiniCalendarDays, MiniCalendarNavigation } from '@/components/kibo-ui/mini-calendar'
import { Status, StatusIndicator } from '@/components/kibo-ui/status'
import type { Locale } from '../../i18n/I18nProvider'
import { S } from '../i18n/messages'
import { ANALOG, DIGITAL, GANTT, GANTT_TODAY, HUM5, type Stage } from '../data'

const Dynamics = lazy(() => import('../charts').then((m) => ({ default: m.Dynamics })))
const CycleRadar = lazy(() => import('../charts').then((m) => ({ default: m.CycleRadar })))
const HumidityArea = lazy(() => import('../charts').then((m) => ({ default: m.HumidityArea })))
const AnalogArea = lazy(() => import('../charts').then((m) => ({ default: m.AnalogArea })))
const StepArea = lazy(() => import('../charts').then((m) => ({ default: m.StepArea })))

/**
 * The widgets of the app's panels, built from shadcn cards, Kibo's calendar
 * and status, and recharts (lazy). DashboardMock composes them into the
 * "Inicio" panel on the software page; the blog's boards compose them into
 * the panels its notes describe. Titles are text only, as in the app. Every
 * widget is conceptual — no range toggles, no controls — and is a Card that takes the grid classes it should span (`sw-w-2`,
 * `sw-hide-m`) through `className`; `near` gates the chart chunk so a widget
 * off screen costs nothing.
 */

const DATE_LOCALES: Record<Locale, typeof es> = { es, en: enUS, pt: ptBR }
// a fixed week so the calendar reads the same on every visit
const WEEK_START = new Date(2026, 6, 10)
const ONE_DECIMAL = { minimumFractionDigits: 1, maximumFractionDigits: 1 } as const

const STAGE: Record<Stage, MessageDescriptor> = {
  ripening: S.stageRipening,
  curing: S.stageCuring,
  drying: S.stageDrying,
  storage: S.stageStorage,
}

export type Activation = { id: number; on: boolean; at: string; mins?: number }

const cx = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base)

const Chart = ({ near, height, children }: { near: boolean; height: number; children: ReactNode }) => (
  <div className="sw-chart-box" style={{ height }}>
    {near && <Suspense fallback={null}>{children}</Suspense>}
  </div>
)

// ── current state: the analog and digital gauges ──

type Sample = { h: number; v: number }
const ANALOG_KINDS = {
  temp: { label: S.wVarTemp, sensor: 'TH · 1', unit: '°C', domain: [20, 30] as [number, number], alarm: 28, decimals: true, data: ANALOG.temp },
  co2: { label: S.wVarCo2, sensor: 'CO₂ · 4', unit: 'ppm', domain: [600, 1200] as [number, number], alarm: 1000, decimals: false, data: ANALOG.co2 },
  soil: { label: S.wVarSoil, sensor: 'TEROS 12', unit: '% VWC', domain: [40, 56] as [number, number], alarm: 42, decimals: true, data: ANALOG.soil },
} as const

/** Indicador analógico: one variable's current value, its window's min / avg / max and its trace with the alarm line, in the Humedad 5 style. */
function AnalogCard({
  title,
  sub,
  unit,
  stamp,
  values,
  decimals,
  near,
  chart,
  className,
}: {
  title: string
  sub: string
  unit: string
  stamp: string
  values: number[]
  decimals: boolean
  near: boolean
  chart: ReactNode
  className?: string
}) {
  const intl = useIntl()
  const t = intl.formatMessage
  const fmt = (v: number) => intl.formatNumber(v, decimals ? ONE_DECIMAL : { maximumFractionDigits: 0 })
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{title}</span>
      <div className="sw-row">
        <small className="sw-sub">{sub}</small>
        <span className="sw-hum-time">{stamp}</span>
      </div>
      <div className="sw-big">
        {fmt(values[values.length - 1])}
        <span>{unit}</span>
      </div>
      <div className="sw-stats">
        <span>
          <small>{t(S.wStatMin)}</small>
          {fmt(Math.min(...values))}
        </span>
        <span>
          <small>{t(S.wStatAvg)}</small>
          {fmt(values.reduce((a, v) => a + v, 0) / values.length)}
        </span>
        <span>
          <small>{t(S.wStatMax)}</small>
          {fmt(Math.max(...values))}
        </span>
      </div>
      <Chart near={near} height={72}>
        {chart}
      </Chart>
    </Card>
  )
}

/** An analog gauge on one of the fixed series (temperature, CO₂, substrate). */
export function AnalogWidget({ kind, near, className }: { kind: keyof typeof ANALOG_KINDS; near: boolean; className?: string }) {
  const t = useIntl().formatMessage
  const k = ANALOG_KINDS[kind]
  const data: Sample[] = k.data
  return (
    <AnalogCard
      title={t(k.label)}
      sub={t(S.wVarSub, { sensor: k.sensor })}
      unit={k.unit}
      stamp="10:32:14"
      values={data.map((r) => r.v)}
      decimals={k.decimals}
      near={near}
      chart={<AnalogArea data={data} domain={k.domain} alarm={k.alarm} />}
      className={className}
    />
  )
}

/** Humedad 5: the analog gauge that plays live on the software page; `hum` is the window, `stamp` the last sample's clock. */
export function HumidityWidget({ hum = HUM5, stamp = '10:32:14', near, className }: { hum?: { h: number; hum: number }[]; stamp?: string; near: boolean; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <AnalogCard
      title={t(S.wHum5)}
      sub={t(S.wHum5Sub)}
      unit="% HR"
      stamp={stamp}
      values={hum.map((r) => r.hum)}
      decimals
      near={near}
      chart={<HumidityArea data={hum} />}
      className={className}
    />
  )
}

const DIGITAL_KINDS = {
  vent: { label: S.wOutVent, on: true, since: '2 h 14 min', today: '14 h 05 min', share: 59, use: '12,6 kWh', data: DIGITAL.vent },
  pump: { label: S.wOutPump, on: false, since: '10:30', today: '1 h 20 min', share: 6, use: '412 l', data: DIGITAL.pump },
  clim: { label: S.wOutClim, on: true, since: '40 min', today: '9 h 36 min', share: 40, use: '38,4 kWh', data: DIGITAL.clim },
  dehum: { label: S.wDehum, on: true, since: '3 h 02 min', today: '19 h 12 min', share: 80, use: '9,2 kWh', data: DIGITAL.dehum },
} as const

/** Indicador digital: an output's state now, how long, its time on today with the consumption that implies, and its day as steps. */
export function DigitalWidget({ kind, near, className }: { kind: keyof typeof DIGITAL_KINDS; near: boolean; className?: string }) {
  const t = useIntl().formatMessage
  const k = DIGITAL_KINDS[kind]
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(k.label)}</span>
      <div className="sw-row">
        <small className="sw-sub">{t(S.wOutSub)}</small>
        <span className="sw-hum-time">10:32:14</span>
      </div>
      <div className="sw-row sw-digital">
        <Status status={k.on ? 'online' : 'offline'} className="sw-status">
          <StatusIndicator />
        </Status>
        <span className="sw-row-text">
          <em>{t(k.on ? S.anaOn : S.anaOff)}</em>
          <small>{t(k.on ? S.wSince : S.wOffAt, { t: k.since })}</small>
        </span>
        {k.on && (
          <Badge variant="outline" className="sw-badge-on">
            {t(S.wActive)}
          </Badge>
        )}
      </div>
      <div className="sw-stats">
        <span>
          <small>{t(S.wStatToday)}</small>
          {k.today}
        </span>
        <span>
          <small>{t(S.wStatShare)}</small>
          {k.share} %
        </span>
        <span>
          <small>{t(S.wStatUse)}</small>
          {k.use}
        </span>
      </div>
      <Chart near={near} height={60}>
        <StepArea data={k.data} />
      </Chart>
    </Card>
  )
}

/** Estado del hardware: the device and its modules, each with its connection. */
export function HardwareWidget({ className }: { className?: string }) {
  const t = useIntl().formatMessage
  const modules = [S.wMod1, S.wMod2, S.wMod3, S.wMod4]
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(S.wHardware)}</span>
      <div className="sw-list sw-hw">
        <div className="sw-row">
          <Status status="online" className="sw-status">
            <StatusIndicator />
          </Status>
          <span className="sw-row-text">
            <em>Growcast +</em>
            <small>{t(S.wDeviceSub)}</small>
          </span>
          <Badge variant="outline" className="sw-badge-on">
            {t(S.wOnline)}
          </Badge>
        </div>
        {modules.map((m) => (
          <div className="sw-row sw-hw-mod" key={m.id}>
            <Status status="online" className="sw-status">
              <StatusIndicator />
            </Status>
            <span className="sw-row-text">
              <em>{t(m)}</em>
            </span>
            <span className="sw-row-meta">{t(S.wOnline)}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

// ── consumption ──

/** Consumo de insumos: what the completed tasks used, as tiles (the software page) or as the product | amount table. */
export function SuppliesWidget({ table, className }: { table?: boolean; className?: string }) {
  const t = useIntl().formatMessage
  if (table) {
    const rows = [
      [t(S.wSupWater), '380 l'],
      [t(S.wWater), '120 ml'],
      [t(S.wNutrient), '4 l'],
      [t(S.wSupClean), '2 l'],
    ]
    return (
      <Card className={cx('sw-card', className)}>
        <span className="sw-card-title">{t(S.wSupplies)}</span>
        <table className="sw-table">
          <thead>
            <tr>
              <th>{t(S.wColProduct)}</th>
              <th>{t(S.wColAmount)}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([p, a]) => (
              <tr key={p}>
                <td>{p}</td>
                <td>{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    )
  }
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(S.wSupplies)}</span>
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
  )
}

// ── temporal ──

/** Dinámicas: temperature, humidity, CO₂ and an output on one time axis — the activations in context. */
export function DynamicsWidget({ near, className }: { near: boolean; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(S.wDynamics)}</span>
      <Chart near={near} height={150}>
        <Dynamics />
      </Chart>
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
  )
}

const PAST_ROWS: Activation[] = [
  { id: 0, on: true, at: '10:30' },
  { id: 1, on: false, at: '09:40', mins: 50 },
  { id: 2, on: false, at: '08:38', mins: 29 },
]

/** Últimas activaciones: the last state changes of one output, the newest first. */
export function ActivationsWidget({ rows = PAST_ROWS, className }: { rows?: Activation[]; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <Card className={cx('sw-card', className)}>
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
  )
}

// ── traceability ──

/** Monitor de ciclo: the active cycle of one zone, its lot and its production day. */
export function CycleProgressWidget({ zone, className }: { zone?: number; className?: string }) {
  const t = useIntl().formatMessage
  const day = zone === 2 ? 13 : 46
  const total = zone === 2 ? 39 : 60
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(zone ? S.wCycleMonitor : S.wCycleProgress)}</span>
      <div className="sw-cycle-lot">
        <em>{zone === 2 ? 'L-202608#001' : 'L-202606#003'}</em>
        <small>{zone ? t(S.wCycleSub, { n: zone }) : t(S.wCycleName)}</small>
      </div>
      <em className="sw-cycle-days">{t(S.wDay, { d: day, total })}</em>
      <Progress value={Math.round((day / total) * 100)} className="sw-progress" />
      <div className="sw-lot-days">
        <span>{t(S.wCurrent)}</span>
        <span>{Math.round((day / total) * 100)} %</span>
      </div>
    </Card>
  )
}

/** Comparación de ciclos: the current cycle over the reference, as a radar. */
export function CyclesWidget({ near, className }: { near: boolean; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <Card className={cx('sw-card', className)}>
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
      <Chart near={near} height={110}>
        <CycleRadar />
      </Chart>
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
  )
}

/** Gantt de ciclos: the lots in progress, each with its stage, over the visible window. */
export function GanttWidget({ className }: { className?: string }) {
  const t = useIntl().formatMessage
  return (
    <Card className={cx('sw-card', className)}>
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
  )
}

// ── operation ──

/** Alarmas: the active alarms with their acknowledge button, or the quiet state. */
export function AlarmWidget({ quiet, className }: { quiet?: boolean; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <Card className={cx(quiet ? 'sw-card' : 'sw-card sw-card-alarm', className)}>
      <span className="sw-card-title">{t(S.wAlarms)}</span>
      <em className="sw-alarm-text">{t(quiet ? S.wNoAlarms : S.wAlarmText)}</em>
      <small className="sw-sub">{t(quiet ? S.wNoAlarmsSub : S.wAlarmSub)}</small>
      {!quiet && (
        <Button variant="outline" size="sm" className="sw-btn sw-btn-ack" tabIndex={-1}>
          {t(S.wAck)}
        </Button>
      )}
    </Card>
  )
}

/** Tareas: the zone's tasks, as the planning screen lists them — one done, two pending. */
export function TasksWidget({ className }: { className?: string }) {
  const t = useIntl().formatMessage
  const tasks = [
    { msg: S.planTask1, time: '15:15', Icon: SprayCan, tone: 'info', done: true },
    { msg: S.planTask2, time: '15:44', Icon: Sparkles, tone: 'success', done: false },
    { msg: S.planTask3, time: '16:20', Icon: Filter, tone: 'brand', done: false },
  ]
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(S.wTasksTitle)}</span>
      <div className="sw-list">
        {tasks.map(({ msg, time, Icon, tone, done }) => (
          <div className={`sw-row sw-task${done ? ' is-done' : ''}`} key={msg.id}>
            <span className={`sw-row-icon is-${tone}`}>
              <Icon aria-hidden />
            </span>
            <span className="sw-row-text">
              <em>{t(msg)}</em>
              <small>{done ? t(S.planDone) : t(S.planTaskAt, { time })}</small>
            </span>
            <span className={done ? 'sw-check is-on' : 'sw-check'} aria-hidden>
              <Check />
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}

/** Calendario: five days around today and the next task. */
export function CalendarWidget({ locale, className }: { locale: Locale; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <Card className={cx('sw-card', className)}>
      <span className="sw-card-title">{t(S.wCalendar)}</span>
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
  )
}

// ── the registry the blog's boards pick from ──

export type WidgetId =
  | 'hardware'
  | 'alarms'
  | 'alarmsQuiet'
  | 'analogTemp'
  | 'analogHum'
  | 'analogCo2'
  | 'analogSoil'
  | 'digitalVent'
  | 'digitalPump'
  | 'digitalClim'
  | 'digitalDehum'
  | 'activations'
  | 'supplies'
  | 'suppliesTable'
  | 'dynamics'
  | 'gantt'
  | 'cycles'
  | 'cycleMonitor1'
  | 'cycleMonitor2'
  | 'tasks'
  | 'calendar'

/** One widget by id, with the grid classes it should carry. */
export function PanelWidget({ id, near, locale, className }: { id: WidgetId; near: boolean; locale: Locale; className?: string }) {
  switch (id) {
    case 'hardware':
      return <HardwareWidget className={className} />
    case 'alarms':
      return <AlarmWidget className={className} />
    case 'alarmsQuiet':
      return <AlarmWidget quiet className={className} />
    case 'analogTemp':
      return <AnalogWidget kind="temp" near={near} className={className} />
    case 'analogHum':
      return <HumidityWidget near={near} className={className} />
    case 'analogCo2':
      return <AnalogWidget kind="co2" near={near} className={className} />
    case 'analogSoil':
      return <AnalogWidget kind="soil" near={near} className={className} />
    case 'digitalVent':
      return <DigitalWidget kind="vent" near={near} className={className} />
    case 'digitalPump':
      return <DigitalWidget kind="pump" near={near} className={className} />
    case 'digitalClim':
      return <DigitalWidget kind="clim" near={near} className={className} />
    case 'digitalDehum':
      return <DigitalWidget kind="dehum" near={near} className={className} />
    case 'activations':
      return <ActivationsWidget className={className} />
    case 'supplies':
      return <SuppliesWidget className={className} />
    case 'suppliesTable':
      return <SuppliesWidget table className={className} />
    case 'dynamics':
      return <DynamicsWidget near={near} className={className} />
    case 'gantt':
      return <GanttWidget className={className} />
    case 'cycles':
      return <CyclesWidget near={near} className={className} />
    case 'cycleMonitor1':
      return <CycleProgressWidget zone={1} className={className} />
    case 'cycleMonitor2':
      return <CycleProgressWidget zone={2} className={className} />
    case 'tasks':
      return <TasksWidget className={className} />
    case 'calendar':
      return <CalendarWidget locale={locale} className={className} />
  }
}
