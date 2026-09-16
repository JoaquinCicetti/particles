import { useIntl } from 'react-intl'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartContainer, type ChartConfig } from '@/components/ui/chart'
import { S } from '../i18n/messages'
import { ANALYTICS, CYCLE_ENV, DYNAMICS, HUM5, HUM5_ALARM, RADAR } from '../data'

/**
 * The recharts compositions of the app mocks, in their own lazy chunk: this
 * is the only module that imports @/components/ui/chart (and so recharts).
 * Every chart is static — no tooltip, no animation — and coloured through the
 * site's tokens: ChartContainer turns each config colour into --color-<key>.
 */

const GRID = 'rgba(242, 242, 246, 0.07)'
const AXIS = { fontSize: 9, fill: 'var(--dz-text-2)', letterSpacing: '0.14em' }

const DYN_CONFIG = {
  temp: { color: 'var(--brand-bright)' },
  hum: { color: 'hsl(var(--info))' },
  co2: { color: 'hsl(var(--success))' },
  dehum: { color: 'var(--dz-danger)' },
} satisfies ChartConfig

/** Dinámicas: temperature, humidity and CO₂, each on its own scale; the dehumidifier as a step over the full height (off at the floor, on at the top), as in Analítica. */
export function Dynamics() {
  return (
    <ChartContainer config={DYN_CONFIG} className="sw-chart aspect-auto h-[150px] w-full">
      <LineChart data={DYNAMICS} margin={{ top: 6, right: 4, bottom: 0, left: 4 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="h" hide />
        <YAxis yAxisId="t" domain={[20, 30]} hide />
        <YAxis yAxisId="h" domain={[50, 80]} hide />
        <YAxis yAxisId="c" domain={[500, 1200]} hide />
        <YAxis yAxisId="d" domain={[-0.04, 1.04]} hide />
        <Line yAxisId="t" dataKey="temp" stroke="var(--color-temp)" strokeWidth={1.6} dot={false} isAnimationActive={false} />
        <Line yAxisId="h" dataKey="hum" stroke="var(--color-hum)" strokeWidth={1.4} dot={false} isAnimationActive={false} />
        <Line yAxisId="c" dataKey="co2" stroke="var(--color-co2)" strokeWidth={1.4} dot={false} isAnimationActive={false} />
        <Line yAxisId="d" dataKey="dehum" type="stepAfter" stroke="var(--color-dehum)" strokeWidth={1.4} dot={false} isAnimationActive={false} />
      </LineChart>
    </ChartContainer>
  )
}

const HUM_CONFIG = { hum: { color: 'var(--brand-bright)' } } satisfies ChartConfig

/** An analog gauge's trace: one variable over its window with the alarm threshold drawn where it fires. */
export function AnalogArea({ data, dataKey = 'v', domain, alarm }: { data: Record<string, number>[]; dataKey?: string; domain: [number, number]; alarm?: number }) {
  return (
    <ChartContainer config={HUM_CONFIG} className="sw-chart aspect-auto h-[60px] w-full">
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <XAxis dataKey="h" hide />
        <YAxis domain={domain} hide />
        {alarm !== undefined && <ReferenceLine y={alarm} stroke="hsl(var(--warning))" strokeDasharray="4 5" strokeOpacity={0.7} />}
        <Area dataKey={dataKey} stroke="var(--color-hum)" strokeWidth={1.6} fill="var(--brand)" fillOpacity={0.14} isAnimationActive={false} />
      </AreaChart>
    </ChartContainer>
  )
}

/** Humedad 5: the analog trace with its alarm at 60 %; `data` is the live window when the widget plays. */
export function HumidityArea({ data = HUM5 }: { data?: { h: number; hum: number }[] }) {
  return <AnalogArea data={data} dataKey="hum" domain={[52, 64]} alarm={HUM5_ALARM} />
}

const STEP_CONFIG = { on: { color: 'var(--brand-bright)' } } satisfies ChartConfig

/** A digital gauge's trace: the output's day as steps, on and off. */
export function StepArea({ data }: { data: { h: number; on: number }[] }) {
  return (
    <ChartContainer config={STEP_CONFIG} className="sw-chart aspect-auto h-[60px] w-full">
      <AreaChart data={data} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
        <XAxis dataKey="h" hide />
        <YAxis domain={[0, 1.15]} hide />
        <Area dataKey="on" type="stepAfter" stroke="var(--color-on)" strokeWidth={1.4} fill="var(--brand)" fillOpacity={0.18} isAnimationActive={false} />
      </AreaChart>
    </ChartContainer>
  )
}

const RADAR_CONFIG = {
  a: { color: 'hsl(var(--destructive))' },
  b: { color: 'hsl(var(--info))' },
} satisfies ChartConfig

/** Comparación de ciclos: the current cycle over the reference, six variables. */
export function CycleRadar() {
  const t = useIntl().formatMessage
  const data = RADAR.map((r) => ({ ...r, label: t(RADAR_LABELS[r.k as keyof typeof RADAR_LABELS]) }))
  return (
    <ChartContainer config={RADAR_CONFIG} className="sw-chart aspect-auto h-[104px] w-full">
      <RadarChart data={data} outerRadius="72%" margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
        <PolarGrid stroke="rgba(242, 242, 246, 0.1)" />
        <PolarAngleAxis dataKey="label" tick={{ ...AXIS, fontSize: 7 }} />
        <Radar dataKey="a" stroke="var(--color-a)" fill="var(--color-a)" fillOpacity={0.12} strokeWidth={1.3} isAnimationActive={false} />
        <Radar dataKey="b" stroke="var(--color-b)" fill="var(--color-b)" fillOpacity={0.08} strokeWidth={1.3} strokeDasharray="3 3" isAnimationActive={false} />
      </RadarChart>
    </ChartContainer>
  )
}

const RADAR_LABELS = {
  temp: S.radarTemp,
  hum: S.radarHum,
  co2: S.radarCo2,
  vpd: S.radarVpd,
  ec: S.radarEc,
  soil: S.radarSoil,
} as const

const ANA_CONFIG = {
  hum: { color: 'hsl(var(--info))' },
  temp: { color: 'hsl(var(--warning))' },
  co2: { color: 'hsl(var(--destructive))' },
  vpd: { color: 'hsl(var(--success))' },
  out: { color: 'var(--brand-bright)' },
} satisfies ChartConfig

const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

/** Analítica: five series over one time axis; the automation's actions live on the event axis under it. `domain` is the visible window, in hours. */
export function AnalyticsLines({ domain = [9, 15], compact = false }: { domain?: [number, number]; compact?: boolean }) {
  const [x0, x1] = domain
  const span = x1 - x0
  const step = span > 3 ? 1 : 0.5
  const ticks: number[] = []
  for (let h = x0; h <= x1 + 1e-6; h += step) ticks.push(Math.round(h * 100) / 100)
  const data = ANALYTICS.filter((r) => r.t >= x0 - 0.2 && r.t <= x1 + 0.2)
  return (
    <ChartContainer config={ANA_CONFIG} className="sw-chart aspect-auto h-[min(46vh,320px)] w-full">
      <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis
          dataKey="t"
          type="number"
          domain={[x0, x1]}
          ticks={ticks}
          tickFormatter={(v: number) => (span > 3 ? String(v) : clock(v))}
          allowDataOverflow
          tick={AXIS}
          axisLine={false}
          tickLine={false}
          tickMargin={8}
        />
        <YAxis yAxisId="h" domain={[50, 85]} hide />
        <YAxis yAxisId="t" domain={[20, 32]} hide />
        <YAxis yAxisId="c" domain={[600, 1400]} hide />
        <YAxis yAxisId="v" domain={[0, 2.4]} hide />
        <YAxis yAxisId="o" domain={[-0.04, 1.04]} hide />
        <Line yAxisId="h" dataKey="hum" stroke="var(--color-hum)" strokeWidth={2} dot={false} isAnimationActive={false} />
        <Line yAxisId="t" dataKey="temp" stroke="var(--color-temp)" strokeWidth={1.8} dot={false} isAnimationActive={false} />
        {!compact && <Line yAxisId="c" dataKey="co2" stroke="var(--color-co2)" strokeWidth={1.6} dot={false} isAnimationActive={false} />}
        {!compact && <Line yAxisId="v" dataKey="vpd" stroke="var(--color-vpd)" strokeWidth={1.6} dot={false} isAnimationActive={false} />}
        <Line yAxisId="o" dataKey="out" type="stepAfter" stroke="var(--color-out)" strokeWidth={1.4} dot={false} isAnimationActive={false} />
      </LineChart>
    </ChartContainer>
  )
}

const ENV_CONFIG = {
  temp: { color: 'hsl(var(--warning))' },
  hum: { color: 'hsl(var(--info))' },
} satisfies ChartConfig

/** Informe del lote: the room's temperature and humidity over the cycle's days. */
export function CycleEnvironment() {
  return (
    <ChartContainer config={ENV_CONFIG} className="sw-chart aspect-auto h-[120px] w-full">
      <LineChart data={CYCLE_ENV} margin={{ top: 6, right: 4, bottom: 0, left: 4 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="d" ticks={[1, 10, 20, 30, 40, 46]} tick={AXIS} axisLine={false} tickLine={false} tickMargin={6} />
        <YAxis yAxisId="t" domain={[20, 28]} hide />
        <YAxis yAxisId="h" domain={[54, 78]} hide />
        <Line yAxisId="t" dataKey="temp" stroke="var(--color-temp)" strokeWidth={1.6} dot={false} isAnimationActive={false} />
        <Line yAxisId="h" dataKey="hum" stroke="var(--color-hum)" strokeWidth={1.6} dot={false} isAnimationActive={false} />
      </LineChart>
    </ChartContainer>
  )
}

