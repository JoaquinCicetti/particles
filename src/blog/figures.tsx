import { lazy, Suspense } from 'react'
import type { TreeNode } from '../ui/automation/tree'
import type { ChartKind } from './posts'

/**
 * The figures a post can carry: a rule tree (the automation editor's canvas,
 * which loads React Flow on its own), a chart drawn from a fixed series, a
 * spec table and a numbered stack of steps — all but the tree plain DOM and
 * inline SVG, so a note stays one light chunk. The panel boards are in
 * Board.tsx: they reuse the software page's widgets.
 */

// ── rule tree: the editor's canvas, in its own lazy chunk (React Flow stays off the note's bundle) ──

const AutomationFlow = lazy(() => import('../ui/automation/AutomationFlow'))

export function RuleTree({ tree, caption }: { tree: TreeNode; caption: string }) {
  return (
    <figure className="blog-fig blog-tree">
      <Suspense fallback={<div className="blog-tree-wait" />}>
        <AutomationFlow tree={tree} />
      </Suspense>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

// ── charts ──

const W = 640
const H = 200
const PAD = { l: 36, r: 12, t: 22, b: 18 }
const PW = W - PAD.l - PAD.r
const PH = H - PAD.t - PAD.b
const AXIS_Y = PAD.t + PH + 13
// the on/off strips sit under the axis, one row each
const STRIP0 = PAD.t + PH + 34
const STRIP_H = 26
const svgHeight = (strips: number) => STRIP0 + strips * STRIP_H

const x = (v: number, max: number) => PAD.l + (v / max) * PW
const y = (v: number, min: number, max: number) => PAD.t + PH - ((v - min) / (max - min)) * PH
const path = (pts: [number, number][], max: number, min: number, top: number) =>
  pts.map(([px, py], i) => `${i ? 'L' : 'M'}${x(px, max).toFixed(1)} ${y(py, min, top).toFixed(1)}`).join(' ')

/** On/off runs of a boolean series as one row of bars under the plot. */
function Strip({ on, max, label, row, mark }: { on: [number, number][]; max: number; label: string; row: number; mark?: boolean }) {
  const yy = STRIP0 + row * STRIP_H + 10
  return (
    <g>
      <text x={PAD.l} y={yy - 3} className="ch-text">
        {label}
      </text>
      <rect x={PAD.l} y={yy} width={PW} height="7" className="ch-track" />
      {on.map(([a, b], i) => (
        <rect key={i} x={x(a, max)} y={yy} width={Math.max(1.2, x(b, max) - x(a, max))} height="7" className={mark ? 'ch-out ch-out-mark' : 'ch-out'} />
      ))}
    </g>
  )
}

/** Hysteresis: a wandering temperature, the set and reset thresholds, and what a bare threshold does versus a memory. */
function Hysteresis({ labels }: { labels: string[] }) {
  const [yl, set, reset, bare, mem] = labels
  const N = 120
  const temp: [number, number][] = []
  for (let i = 0; i <= N; i++) {
    const t = i / N
    // a slow rise past 28, a plateau that jitters around it, then a fall below 25
    const base = t < 0.35 ? 24 + (t / 0.35) * 4.4 : t < 0.7 ? 28.4 - ((t - 0.35) / 0.35) * 0.9 : 27.5 - ((t - 0.7) / 0.3) * 4
    const jitter = Math.sin(i * 1.7) * 0.35 + Math.sin(i * 0.6) * 0.2
    temp.push([i, base + jitter])
  }
  const runs = (rule: (v: number, prev: boolean) => boolean): [number, number][] => {
    const out: [number, number][] = []
    let on = false
    let start = 0
    temp.forEach(([i, v]) => {
      const next = rule(v, on)
      if (next && !on) start = i
      if (!next && on) out.push([start, i])
      on = next
    })
    if (on) out.push([start, N])
    return out
  }
  const bareRuns = runs((v) => v >= 28)
  const memRuns = runs((v, prev) => (v <= 25 ? false : v >= 28 ? true : prev))
  const min = 22
  const max = 30
  return (
    <svg viewBox={`0 0 ${W} ${svgHeight(2)}`} className="blog-chart" role="img" aria-label={yl}>
      <rect x={PAD.l} y={y(28, min, max)} width={PW} height={y(25, min, max) - y(28, min, max)} className="ch-band" />
      <line x1={PAD.l} x2={W - PAD.r} y1={y(28, min, max)} y2={y(28, min, max)} className="ch-thr" />
      <line x1={PAD.l} x2={W - PAD.r} y1={y(25, min, max)} y2={y(25, min, max)} className="ch-thr" />
      <text x={W - PAD.r} y={y(28, min, max) - 4} textAnchor="end" className="ch-text ch-text-brand">
        {set}
      </text>
      <text x={W - PAD.r} y={y(25, min, max) - 4} textAnchor="end" className="ch-text ch-text-brand">
        {reset}
      </text>
      <path d={path(temp, N, min, max)} className="ch-line" />
      {[22, 24, 26, 28, 30].map((v) => (
        <text key={v} x={PAD.l - 6} y={y(v, min, max) + 3} textAnchor="end" className="ch-text">
          {v}
        </text>
      ))}
      <text x={2} y={PAD.t - 8} className="ch-text">
        {yl}
      </text>
      <Strip on={bareRuns} max={N} label={bare} row={0} />
      <Strip on={memRuns} max={N} label={mem} row={1} />
    </svg>
  )
}

/** Crop steering: one lights-on day of substrate water content with its four phases and the pump's pulses. */
function CropSteer({ labels }: { labels: string[] }) {
  const [yl, target, floor, p0, p1, p2, p3, lights, pump] = labels
  const MAX = 24
  const pts: [number, number][] = []
  const pulses: [number, number][] = []
  // night: slow dryback into the morning
  let v = 47
  for (let h = 0; h <= 7; h += 0.25) {
    v = 47 - (h / 7) * 3
    pts.push([h, v])
  }
  // phase 1: 2 min pulses every 10 min, each one lifting the substrate until it reaches the target
  let h = 7
  while (v < 50 && h < 9.5) {
    pulses.push([h, h + 2 / 60])
    v += 1.6
    pts.push([h + 2 / 60, v])
    v -= 0.25
    pts.push([h + 10 / 60, v])
    h += 10 / 60
  }
  // phase 2: dry down to the floor, then 30 s pulses every 30 min until the target is back
  while (h < 18) {
    const dryEnd = Math.min(18, h + 2.4)
    for (let t = h; t <= dryEnd; t += 0.2) {
      v = Math.max(45, v - 0.42)
      pts.push([t, v])
    }
    h = dryEnd
    while (v < 50 && h < 18) {
      pulses.push([h, h + 0.5 / 60])
      v += 1.35
      pts.push([h + 0.5 / 60, v])
      v -= 0.3
      pts.push([h + 0.5, v])
      h += 0.5
    }
  }
  // phase 3: lights off, the substrate dries for the night
  for (let t = 18; t <= 24; t += 0.5) {
    v -= 0.35
    pts.push([t, v])
  }
  const min = 40
  const max = 54
  const label = (from: number, to: number, text: string) => (
    <text x={x((from + to) / 2, MAX)} y={PAD.t - 8} textAnchor="middle" className="ch-text ch-text-brand">
      {text}
    </text>
  )
  return (
    <svg viewBox={`0 0 ${W} ${svgHeight(2)}`} className="blog-chart" role="img" aria-label={yl}>
      <rect x={x(6, MAX)} y={PAD.t} width={x(18, MAX) - x(6, MAX)} height={PH} className="ch-day" />
      <line x1={PAD.l} x2={W - PAD.r} y1={y(50, min, max)} y2={y(50, min, max)} className="ch-thr" />
      <line x1={PAD.l} x2={W - PAD.r} y1={y(45, min, max)} y2={y(45, min, max)} className="ch-thr" />
      <text x={W - PAD.r} y={y(50, min, max) - 4} textAnchor="end" className="ch-text ch-text-brand">
        {target}
      </text>
      <text x={W - PAD.r} y={y(45, min, max) + 11} textAnchor="end" className="ch-text ch-text-brand">
        {floor}
      </text>
      {[6, 7, 9.5, 18].map((h) => (
        <line key={h} x1={x(h, MAX)} x2={x(h, MAX)} y1={PAD.t} y2={PAD.t + PH} className="ch-axis" />
      ))}
      {label(6, 7, p0)}
      {label(7, 9.5, p1)}
      {label(9.5, 18, p2)}
      {label(18, 24, p3)}
      <path d={path(pts, MAX, min, max)} className="ch-line" />
      {[0, 6, 12, 18, 24].map((h) => (
        <text key={h} x={x(h, MAX)} y={AXIS_Y} textAnchor={h === 0 ? 'start' : h === 24 ? 'end' : 'middle'} className="ch-text">
          {String(h).padStart(2, '0')}:00
        </text>
      ))}
      {[42, 46, 50, 54].map((v) => (
        <text key={v} x={PAD.l - 6} y={y(v, min, max) + 3} textAnchor="end" className="ch-text">
          {v}
        </text>
      ))}
      <text x={2} y={PAD.t - 8} className="ch-text">
        {yl}
      </text>
      <Strip on={[[6, 18]]} max={MAX} label={lights} row={0} />
      <Strip on={pulses} max={MAX} label={pump} row={1} />
    </svg>
  )
}

/** One night: humidity drops out of its band at 03:10, the humidifier's rule answers on the device, the alarm fires once. */
function Night({ labels }: { labels: string[] }) {
  const [yl, band, alarm, hum, back] = labels
  const MAX = 8 // 22:00 → 06:00
  const pts: [number, number][] = []
  for (let h = 0; h <= MAX; h += 0.1) {
    let v = 60 + Math.sin(h * 2.1) * 1.6
    if (h > 5 && h < 5.6) v -= ((h - 5) / 0.6) * 11 // 03:00 → 03:36 falling
    else if (h >= 5.6 && h < 6.3) v -= 11 - ((h - 5.6) / 0.7) * 11
    pts.push([h, v])
  }
  const min = 40
  const max = 75
  const hh = (h: number) => `${String((22 + h) % 24).padStart(2, '0')}:00`
  const alarmX = x(5.17, MAX)
  return (
    <svg viewBox={`0 0 ${W} ${svgHeight(1)}`} className="blog-chart" role="img" aria-label={yl}>
      <rect x={PAD.l} y={y(65, min, max)} width={PW} height={y(55, min, max) - y(65, min, max)} className="ch-band" />
      <text x={PAD.l + 6} y={y(65, min, max) + 11} className="ch-text ch-text-brand">
        {band}
      </text>
      <path d={path(pts, MAX, min, max)} className="ch-line" />
      <line x1={alarmX} x2={alarmX} y1={PAD.t} y2={PAD.t + PH} className="ch-mark" />
      <text x={alarmX + 5} y={PAD.t + PH - 6} className="ch-text ch-text-mark">
        {alarm}
      </text>
      <text x={x(6.3, MAX) + 5} y={y(60, min, max) - 8} className="ch-text">
        {back}
      </text>
      {[0, 2, 4, 6, 8].map((h) => (
        <text key={h} x={x(h, MAX)} y={AXIS_Y} textAnchor={h === 0 ? 'start' : h === 8 ? 'end' : 'middle'} className="ch-text">
          {hh(h)}
        </text>
      ))}
      {[40, 50, 60, 70].map((v) => (
        <text key={v} x={PAD.l - 6} y={y(v, min, max) + 3} textAnchor="end" className="ch-text">
          {v}
        </text>
      ))}
      <text x={2} y={PAD.t - 8} className="ch-text">
        {yl}
      </text>
      <Strip on={[[5.2, 6.25]]} max={MAX} label={hum} row={0} />
    </svg>
  )
}

/** Overrange: one day of a temperature, its range band (seen on screen) and the threshold beyond it (the one that rings). */
function Overrange({ labels }: { labels: string[] }) {
  const [yl, band, thr, seen, rings] = labels
  const MAX = 24
  const LO = 22
  const HI = 27
  const RING = 30
  const pts: [number, number][] = []
  // a day that leaves the top of its range three times by a little and once, mid afternoon, for real
  const bumps = [
    [5.5, 3.7, 0.9],
    [10.5, 3, 0.8],
    [15.8, 6.2, 1.1],
    [21, 3.4, 0.9],
  ]
  for (let i = 0; i <= MAX * 10; i++) {
    const h = i / 10
    const base = 24.5 + Math.sin(((h - 9) / 24) * Math.PI * 2) * 0.9 + Math.sin(h * 2.3) * 0.3
    pts.push([h, bumps.reduce((v, [c, a, w]) => v + a * Math.exp(-(((h - c) / w) ** 2)), base)])
  }
  const runs = (rule: (v: number) => boolean): [number, number][] => {
    const out: [number, number][] = []
    let start: number | null = null
    pts.forEach(([h, v]) => {
      if (rule(v) && start === null) start = h
      if (!rule(v) && start !== null) {
        out.push([start, h])
        start = null
      }
    })
    if (start !== null) out.push([start, MAX])
    return out
  }
  const min = 20
  const max = 32
  return (
    <svg viewBox={`0 0 ${W} ${svgHeight(2)}`} className="blog-chart" role="img" aria-label={yl}>
      <rect x={PAD.l} y={y(HI, min, max)} width={PW} height={y(LO, min, max) - y(HI, min, max)} className="ch-band" />
      <text x={PAD.l + 6} y={y(LO, min, max) - 5} className="ch-text ch-text-brand">
        {band}
      </text>
      <line x1={PAD.l} x2={W - PAD.r} y1={y(RING, min, max)} y2={y(RING, min, max)} className="ch-mark" />
      <text x={PAD.l + 6} y={y(RING, min, max) - 4} className="ch-text ch-text-mark">
        {thr}
      </text>
      <path d={path(pts, MAX, min, max)} className="ch-line" />
      {[0, 6, 12, 18, 24].map((h) => (
        <text key={h} x={x(h, MAX)} y={AXIS_Y} textAnchor={h === 0 ? 'start' : h === MAX ? 'end' : 'middle'} className="ch-text">
          {`${String(h % 24).padStart(2, '0')}:00`}
        </text>
      ))}
      {[20, 24, 28, 32].map((v) => (
        <text key={v} x={PAD.l - 6} y={y(v, min, max) + 3} textAnchor="end" className="ch-text">
          {v}
        </text>
      ))}
      <text x={2} y={PAD.t - 8} className="ch-text">
        {yl}
      </text>
      <Strip on={runs((v) => v < LO || v > HI)} max={MAX} label={seen} row={0} />
      <Strip on={runs((v) => v >= RING)} max={MAX} label={rings} row={1} mark />
    </svg>
  )
}

/** Blink: an hour of a link that flickers and then really falls, and the notices it sends with no delay and with five minutes of it. */
function Blink({ labels }: { labels: string[] }) {
  const [online, offline, bare, delayed, unit] = labels
  const MAX = 60
  const DELAY = 5
  // [from, to] minutes without connection: four flickers and one real cut
  const cuts: [number, number][] = [
    [8, 8.8],
    [15, 15.6],
    [17.2, 18.4],
    [31, 32.1],
    [42, MAX],
  ]
  const min = 0
  const max = 1
  const UP = 0.78
  const DOWN = 0.22
  const step: [number, number][] = [[0, UP]]
  cuts.forEach(([a, b]) => {
    step.push([a, UP], [a, DOWN], [b, DOWN])
    if (b < MAX) step.push([b, UP])
  })
  const tick = (m: number): [number, number] => [m, m + 0.45]
  // with no delay every change of state is a notice; with a delay only a cut that is still a cut after the wait
  const bareTicks = cuts.flatMap(([a, b]) => (b < MAX ? [tick(a), tick(b)] : [tick(a)]))
  const delayedTicks = cuts.filter(([a, b]) => b - a >= DELAY).map(([a]) => tick(a + DELAY))
  const [lastCut] = cuts[cuts.length - 1]
  return (
    <svg viewBox={`0 0 ${W} ${svgHeight(2)}`} className="blog-chart" role="img" aria-label={online}>
      <rect x={x(lastCut, MAX)} y={PAD.t} width={x(lastCut + DELAY, MAX) - x(lastCut, MAX)} height={PH} className="ch-band" />
      <text x={x(lastCut + DELAY, MAX) + 5} y={PAD.t + 10} className="ch-text ch-text-brand">
        {`${DELAY} ${unit}`}
      </text>
      <path d={path(step, MAX, min, max)} className="ch-line" />
      <text x={PAD.l + 6} y={y(UP, min, max) - 6} className="ch-text">
        {online}
      </text>
      <text x={PAD.l + 6} y={y(DOWN, min, max) + 13} className="ch-text">
        {offline}
      </text>
      {[0, 15, 30, 45, 60].map((m) => (
        <text key={m} x={x(m, MAX)} y={AXIS_Y} textAnchor={m === 0 ? 'start' : m === MAX ? 'end' : 'middle'} className="ch-text">
          {`${m} ${unit}`}
        </text>
      ))}
      <Strip on={bareTicks} max={MAX} label={bare} row={0} mark />
      <Strip on={delayedTicks} max={MAX} label={delayed} row={1} mark />
    </svg>
  )
}

export function ChartFigure({ kind, labels, caption }: { kind: ChartKind; labels: string[]; caption: string }) {
  return (
    <figure className="blog-fig blog-chartfig">
      {kind === 'hysteresis' && <Hysteresis labels={labels} />}
      {kind === 'cropsteer' && <CropSteer labels={labels} />}
      {kind === 'night' && <Night labels={labels} />}
      {kind === 'overrange' && <Overrange labels={labels} />}
      {kind === 'blink' && <Blink labels={labels} />}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

// ── table and steps ──

export function TableFigure({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="blog-table">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Steps({ steps }: { steps: { k: string; title?: string; text: string }[] }) {
  return (
    <ol className="blog-steps">
      {steps.map((s) => (
        <li key={s.k}>
          <span className="steps-k">{s.k}</span>
          <div>
            {s.title && <em>{s.title}</em>}
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
