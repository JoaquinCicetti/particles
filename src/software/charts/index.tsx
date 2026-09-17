import { useEffect, useMemo, useRef } from 'react'
import { useTheme } from '../../lib/theme'
import { useIntl } from 'react-intl'
import { init, use as register, type ComposeOption, type ECharts } from 'echarts/core'
import { LineChart, RadarChart, type LineSeriesOption, type RadarSeriesOption } from 'echarts/charts'
import { GridComponent, MarkLineComponent, RadarComponent, type GridComponentOption, type RadarComponentOption } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
import { S } from '../i18n/messages'
import { ANALYTICS, CYCLE_ENV, DYNAMICS, HUM5, HUM5_ALARM, RADAR } from '../data'

/**
 * The echarts compositions of the app mocks, in their own lazy chunk: this is
 * the only module that imports echarts (tree-shaken to lines, radar and the
 * SVG renderer). Every chart is static — no tooltip, no animation, no hover —
 * and coloured through the site's tokens: a colour may be any CSS colour,
 * `var(--…)` included, and is resolved against the chart's own box.
 */

register([LineChart, RadarChart, GridComponent, MarkLineComponent, RadarComponent, SVGRenderer])

type Option = ComposeOption<LineSeriesOption | RadarSeriesOption | GridComponentOption | RadarComponentOption>
type Build = (color: (css: string) => string, font: string) => Option

const GRID = 'hsl(var(--foreground) / 0.07)'
const AXIS = 'var(--dz-text-2)'

/** One echarts instance on a div: built once, re-optioned when `build` changes, resized with its box. */
function EChart({ build, className }: { build: Build; className: string }) {
  const box = useRef<HTMLDivElement>(null)
  const chart = useRef<ECharts | null>(null)
  // the probe below reads the tokens as they are: a theme change is a rebuild
  const theme = useTheme()

  useEffect(() => {
    const el = box.current
    if (!el) return
    const c = init(el, null, { renderer: 'svg' })
    chart.current = c
    const ro = new ResizeObserver(() => c.resize())
    ro.observe(el)
    return () => {
      ro.disconnect()
      c.dispose()
      chart.current = null
    }
  }, [])

  useEffect(() => {
    const el = box.current
    if (!el || !chart.current) return
    // a probe inside the box turns tokens into colours echarts can paint
    const probe = document.createElement('i')
    probe.style.display = 'none'
    el.appendChild(probe)
    const color = (css: string) => {
      probe.style.color = ''
      probe.style.color = css
      return getComputedStyle(probe).color
    }
    const option = build(color, getComputedStyle(el).fontFamily)
    probe.remove()
    chart.current.setOption({ animation: false, ...option }, { notMerge: true })
  }, [build, theme])

  return <div ref={box} className={className} />
}

/** A plain trace: no symbols, no hover, the stroke given. */
const line = (color: string, width: number, extra: LineSeriesOption = {}): LineSeriesOption => ({
  type: 'line',
  showSymbol: false,
  silent: true,
  lineStyle: { color, width },
  ...extra,
})

/** A hidden value axis on its own scale. */
const scale = (min: number, max: number) => ({ type: 'value' as const, min, max, show: false })

const hiddenX = (min: number, max: number) => ({ type: 'value' as const, min, max, show: false })

const splitLines = (c: (css: string) => string) => ({ show: true, lineStyle: { color: c(GRID) } })

/** Dinámicas: temperature, humidity and CO₂, each on its own scale; the dehumidifier as a step over the full height (off at the floor, on at the top), as in Analítica. */
const buildDynamics: Build = (c) => ({
  grid: { top: 6, right: 4, bottom: 0, left: 4 },
  xAxis: hiddenX(0, DYNAMICS.length - 1),
  yAxis: [
    { ...scale(20, 30), show: true, axisLabel: { show: false }, axisLine: { show: false }, axisTick: { show: false }, splitNumber: 4, splitLine: splitLines(c) },
    scale(50, 80),
    scale(500, 1200),
    scale(-0.04, 1.04),
  ],
  series: [
    line(c('var(--brand-bright)'), 1.6, { yAxisIndex: 0, data: DYNAMICS.map((r) => [r.h, r.temp]) }),
    line(c('hsl(var(--info))'), 1.4, { yAxisIndex: 1, data: DYNAMICS.map((r) => [r.h, r.hum]) }),
    line(c('hsl(var(--success))'), 1.4, { yAxisIndex: 2, data: DYNAMICS.map((r) => [r.h, r.co2]) }),
    line(c('var(--dz-danger)'), 1.4, { yAxisIndex: 3, step: 'end', data: DYNAMICS.map((r) => [r.h, r.dehum]) }),
  ],
})

export function Dynamics() {
  return <EChart build={buildDynamics} className="sw-chart h-[150px] w-full" />
}

/** An analog gauge's trace: one variable over its window with the alarm threshold drawn where it fires. */
export function AnalogArea({ data, dataKey = 'v', domain, alarm }: { data: Record<string, number>[]; dataKey?: string; domain: [number, number]; alarm?: number }) {
  const build = useMemo<Build>(
    () => (c) => {
      const stroke = c('var(--brand-bright)')
      return {
        grid: { top: 4, right: 0, bottom: 0, left: 0 },
        xAxis: hiddenX(data[0]?.h ?? 0, data[data.length - 1]?.h ?? 1),
        yAxis: scale(domain[0], domain[1]),
        series: [
          line(stroke, 1.6, {
            data: data.map((r) => [r.h, r[dataKey]]),
            areaStyle: { color: c('var(--brand)'), opacity: 0.14 },
            markLine:
              alarm === undefined
                ? undefined
                : {
                    silent: true,
                    symbol: 'none',
                    label: { show: false },
                    lineStyle: { color: c('hsl(var(--warning))'), type: [4, 5], opacity: 0.7, width: 1 },
                    data: [{ yAxis: alarm }],
                  },
          }),
        ],
      }
    },
    [data, dataKey, domain, alarm],
  )
  return <EChart build={build} className="sw-chart h-[60px] w-full" />
}

/** Humedad 5: the analog trace with its alarm at 60 %; `data` is the live window when the widget plays. */
export function HumidityArea({ data = HUM5 }: { data?: { h: number; hum: number }[] }) {
  return <AnalogArea data={data} dataKey="hum" domain={HUM5_DOMAIN} alarm={HUM5_ALARM} />
}

const HUM5_DOMAIN: [number, number] = [52, 64]

/** A digital gauge's trace: the output's day as steps, on and off, over the chart's full height. */
export function StepArea({ data }: { data: { h: number; on: number }[] }) {
  const build = useMemo<Build>(
    () => (c) => ({
      grid: { top: 4, right: 0, bottom: 0, left: 0 },
      xAxis: hiddenX(data[0]?.h ?? 0, data[data.length - 1]?.h ?? 1),
      yAxis: scale(0, 1.15),
      series: [
        line(c('var(--brand-bright)'), 1.4, {
          step: 'end',
          data: data.map((r) => [r.h, r.on]),
          areaStyle: { color: c('var(--brand)'), opacity: 0.18 },
        }),
      ],
    }),
    [data],
  )
  return <EChart build={build} className="sw-chart h-[60px] w-full" />
}

const RADAR_LABELS = {
  temp: S.radarTemp,
  hum: S.radarHum,
  co2: S.radarCo2,
  vpd: S.radarVpd,
  ec: S.radarEc,
  soil: S.radarSoil,
} as const

/** Comparación de ciclos: the current cycle over the reference, six variables. */
export function CycleRadar() {
  const t = useIntl().formatMessage
  const build = useMemo<Build>(
    () => (c, font) => {
      const a = c('hsl(var(--destructive))')
      const b = c('hsl(var(--info))')
      return {
        radar: {
          radius: '66%',
          splitNumber: 4,
          indicator: RADAR.map((r) => ({ name: t(RADAR_LABELS[r.k as keyof typeof RADAR_LABELS]), max: 100 })),
          axisName: { color: c(AXIS), fontSize: 7, fontFamily: font },
          axisNameGap: 4,
          splitLine: { lineStyle: { color: c('hsl(var(--foreground) / 0.1)') } },
          splitArea: { show: false },
          axisLine: { lineStyle: { color: c('hsl(var(--foreground) / 0.1)') } },
        },
        series: [
          {
            type: 'radar',
            silent: true,
            symbol: 'none',
            data: [
              { value: RADAR.map((r) => r.a), lineStyle: { color: a, width: 1.3 }, areaStyle: { color: a, opacity: 0.12 } },
              { value: RADAR.map((r) => r.b), lineStyle: { color: b, width: 1.3, type: [3, 3] }, areaStyle: { color: b, opacity: 0.08 } },
            ],
          },
        ],
      }
    },
    [t],
  )
  return <EChart build={build} className="sw-chart h-[104px] w-full" />
}

const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`

/** Analítica: five series over one time axis; the automation's actions live on the event axis under it. `domain` is the visible window, in hours. */
export function AnalyticsLines({ domain = [9, 15], compact = false }: { domain?: [number, number]; compact?: boolean }) {
  const [x0, x1] = domain
  const build = useMemo<Build>(
    () => (c, font) => {
      const span = x1 - x0
      const data = ANALYTICS.filter((r) => r.t >= x0 - 0.2 && r.t <= x1 + 0.2)
      const series = (key: 'hum' | 'temp' | 'co2' | 'vpd' | 'out') => data.map((r) => [r.t, r[key]])
      return {
        grid: { top: 8, right: 8, bottom: 22, left: 8 },
        xAxis: {
          type: 'value',
          min: x0,
          max: x1,
          interval: span > 3 ? 1 : 0.5,
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: {
            color: c(AXIS),
            fontSize: 9,
            fontFamily: font,
            margin: 8,
            formatter: (v: number) => (span > 3 ? String(v) : clock(v)),
          },
        },
        yAxis: [
          { ...scale(50, 85), show: true, axisLabel: { show: false }, axisLine: { show: false }, axisTick: { show: false }, splitNumber: 4, splitLine: splitLines(c) },
          scale(20, 32),
          scale(600, 1400),
          scale(0, 2.4),
          scale(-0.04, 1.04),
        ],
        series: [
          line(c('hsl(var(--info))'), 2, { yAxisIndex: 0, data: series('hum') }),
          line(c('hsl(var(--warning))'), 1.8, { yAxisIndex: 1, data: series('temp') }),
          ...(compact
            ? []
            : [
                line(c('hsl(var(--destructive))'), 1.6, { yAxisIndex: 2, data: series('co2') }),
                line(c('hsl(var(--success))'), 1.6, { yAxisIndex: 3, data: series('vpd') }),
              ]),
          line(c('var(--brand-bright)'), 1.4, { yAxisIndex: 4, step: 'end', data: series('out') }),
        ],
      }
    },
    [x0, x1, compact],
  )
  return <EChart build={build} className="sw-chart h-[min(46vh,320px)] w-full" />
}

/** Informe del lote: the room's temperature and humidity over the cycle's days. */
const buildCycleEnvironment: Build = (c, font) => ({
  grid: { top: 6, right: 4, bottom: 18, left: 4 },
  xAxis: {
    type: 'value',
    min: 1,
    max: CYCLE_ENV.length,
    axisLine: { show: false },
    axisTick: { show: false },
    splitLine: { show: false },
    axisLabel: {
      color: c(AXIS),
      fontSize: 9,
      fontFamily: font,
      margin: 6,
      showMinLabel: true,
      showMaxLabel: true,
      customValues: [1, 10, 20, 30, 40, 46],
    },
  },
  yAxis: [
    { ...scale(20, 28), show: true, axisLabel: { show: false }, axisLine: { show: false }, axisTick: { show: false }, splitNumber: 4, splitLine: splitLines(c) },
    scale(54, 78),
  ],
  series: [
    line(c('hsl(var(--warning))'), 1.6, { yAxisIndex: 0, data: CYCLE_ENV.map((r) => [r.d, r.temp]) }),
    line(c('hsl(var(--info))'), 1.6, { yAxisIndex: 1, data: CYCLE_ENV.map((r) => [r.d, r.hum]) }),
  ],
})

export function CycleEnvironment() {
  return <EChart build={buildCycleEnvironment} className="sw-chart h-[120px] w-full" />
}
