import { createRandom } from '../lib/random'

/**
 * Illustrative series for the app mocks. Seeded, so the page draws the same
 * curves on every visit (the landing's sparklines use the same PRNG). Nothing
 * here is a measurement: the mocks say so in their caption. Stages, rooms and
 * tasks are generic to every rubro (maduración, curado, secado, almacenaje;
 * cámara, sala, silo; limpieza, aplicación fitosanitaria, medición).
 */

/** A bounded random walk of `n` samples around `base`, ± `amp`. */
export function walk(seed: number, n: number, base: number, amp: number, drift = 0): number[] {
  const rnd = createRandom(seed)
  const out: number[] = []
  let v = base
  for (let i = 0; i < n; i++) {
    v += (rnd() - 0.5 + drift) * amp * 0.5
    v = Math.min(base + amp, Math.max(base - amp, v))
    out.push(Math.round(v * 10) / 10)
  }
  return out
}

const H24 = Array.from({ length: 24 }, (_, i) => i)

/** Dinámicas widget: four series over a day, the dehumidifier as a 0/1 trace. */
export const DYNAMICS = (() => {
  const temp = walk(11, 24, 24.5, 2.2, 0.06)
  const hum = walk(23, 24, 66, 7, -0.05)
  const co2 = walk(37, 24, 820, 140, 0.1)
  return H24.map((h) => ({
    h,
    temp: temp[h],
    hum: hum[h],
    co2: co2[h],
    // the dehumidifier's day as the automation drove it: two long runs and a short one
    dehum: (h >= 2 && h <= 6) || (h >= 11 && h <= 12) || (h >= 16 && h <= 21) ? 1 : 0,
  }))
})()

/** Humedad 5 widget: one humidity trace with an alarm line at 60 %. */
export const HUM5 = (() => {
  const hum = walk(41, 24, 58, 4, 0.02)
  return H24.map((h) => ({ h, hum: hum[h] }))
})()
export const HUM5_ALARM = 60

/** Analítica: five series over a 6 h window, sampled every 8 min. */
export const ANALYTICS = (() => {
  const n = 46
  const temp = walk(53, n, 25.2, 2.4)
  const hum = walk(59, n, 66, 10, 0.03)
  const vpd = walk(61, n, 1.0, 0.5)
  const co2 = walk(67, n, 900, 200, -0.04)
  return Array.from({ length: n }, (_, i) => ({
    t: 9 + (i * 8) / 60,
    temp: temp[i],
    hum: hum[i],
    vpd: vpd[i],
    co2: co2[i],
    // the extraction: on in blocks, as an automation would drive it
    out: Math.floor(i / 5) % 3 === 1 ? 1 : 0,
  }))
})()

/** When the automation acted: the event layer drawn as bands behind the curves. */
export const ANALYTICS_BANDS: { x1: number; x2: number }[] = [
  { x1: 9.4, x2: 10.1 },
  { x1: 11.2, x2: 11.9 },
  { x1: 12.8, x2: 13.3 },
  { x1: 14.1, x2: 14.9 },
]

/** Comparación de ciclos: today vs. the reference cycle, six variables. */
export const RADAR = [
  { k: 'temp', a: 82, b: 78 },
  { k: 'hum', a: 70, b: 76 },
  { k: 'co2', a: 64, b: 60 },
  { k: 'vpd', a: 74, b: 70 },
  { k: 'ec', a: 88, b: 88 },
  { k: 'soil', a: 58, b: 66 },
]

export type Stage = 'ripening' | 'curing' | 'drying' | 'storage'

/** Gantt de ciclos: lots in progress, as fractions of the visible window. */
export const GANTT: { id: string; stage: Stage; start: number; end: number; tone: string }[] = [
  { id: 'L-2501', stage: 'ripening', start: 0.58, end: 0.92, tone: 'brand' },
  { id: 'L-2502', stage: 'ripening', start: 0.56, end: 0.86, tone: 'brand' },
  { id: 'L-2404', stage: 'curing', start: 0.04, end: 0.64, tone: 'success' },
  { id: 'L-2403', stage: 'storage', start: 0, end: 0.56, tone: 'info' },
  { id: 'L-2406', stage: 'drying', start: 0.48, end: 0.64, tone: 'destructive' },
]
export const GANTT_TODAY = 0.56

/** Planificación: active lots with their production day. */
export const LOTS: { code: string; stage: Stage; day: number; total: number; tone: string }[] = [
  { code: 'L-202606#001', stage: 'ripening', day: 13, total: 63, tone: 'brand' },
  { code: 'L-202606#002', stage: 'ripening', day: 14, total: 65, tone: 'danger' },
  { code: 'L-202606#003', stage: 'curing', day: 16, total: 65, tone: 'info' },
  { code: 'L-202604#002', stage: 'drying', day: 28, total: 15, tone: 'success' },
]

/** Planificación: one calendar week, the dots are that day's tasks by kind. */
export const WEEK = [
  { d: 5, dots: ['info', 'brand'] },
  { d: 6, dots: ['success', 'warning'] },
  { d: 7, dots: ['success'] },
  { d: 15, dots: ['info', 'brand', 'danger'], today: true },
  { d: 16, dots: ['warning'] },
  { d: 17, dots: ['success'] },
  { d: 18, dots: ['info', 'danger'] },
] as const

/** Informe del lote: the room's temperature and humidity across the cycle's 46 days. */
export const CYCLE_ENV = (() => {
  const n = 46
  const temp = walk(71, n, 24.2, 1.8, 0.02)
  const hum = walk(73, n, 66, 6, -0.03)
  return Array.from({ length: n }, (_, i) => ({ d: i + 1, temp: temp[i], hum: hum[i] }))
})()

/** Indicadores analógicos: one day per variable, the newest sample at the right, in the Humedad 5 style. */
export const ANALOG = {
  temp: (() => {
    const v = walk(83, 24, 24.2, 1.6, 0.02)
    return H24.map((h) => ({ h, v: v[h] }))
  })(),
  co2: (() => {
    const v = walk(89, 24, 840, 160, -0.02)
    return H24.map((h) => ({ h, v: Math.round(v[h]) }))
  })(),
  soil: (() => {
    const v = walk(97, 24, 47, 4, 0.01)
    return H24.map((h) => ({ h, v: v[h] }))
  })(),
}

/** Indicadores digitales: one day of an output's state, 0/1 per hour, as the automation drove it. */
export const DIGITAL: Record<'vent' | 'pump' | 'clim' | 'dehum', { h: number; on: number }[]> = {
  // ventilation in long blocks through the day
  vent: H24.map((h) => ({ h, on: (h >= 7 && h <= 11) || (h >= 14 && h <= 22) ? 1 : 0 })),
  // the pump in short shots
  pump: H24.map((h) => ({ h, on: [6, 9, 12, 15, 18].includes(h) ? 1 : 0 })),
  // climate control cycling in the afternoon
  clim: H24.map((h) => ({ h, on: h >= 11 && h <= 20 && h % 2 === 1 ? 1 : 0 })),
  // the dehumidifier on most of the day
  dehum: H24.map((h) => ({ h, on: h >= 2 && h <= 4 ? 0 : 1 })),
}
