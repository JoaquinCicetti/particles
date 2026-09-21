import { ITEM_SPECS } from './catalog'
import { apronFor, bodyHeight, roofRise } from './geometry'
import { KINDS } from './kinds'
import type { Design, Item } from './schema'

/**
 * An illustrative airflow for the 3D view — not a calculation. Every unit that
 * moves air becomes an emitter at its mouth, pointed the way it blows; every
 * extractor becomes a sink that pulls air in. A silo with aerators also gets
 * a plenum: air forced under the grain rises through the whole mass towards
 * the roof. The mouths follow the models in scene/models.tsx.
 */

export type V3 = [number, number, number]

/** What the air carries, for its colour. */
export type Flow = 'cool' | 'warm' | 'air' | 'mist' | 'grain'

/** Streak colours by flow; the light theme gets deeper inks (no additive glow on a pale ground). */
export const FLOW_COLORS: Record<'dark' | 'light', Record<Flow, string>> = {
  dark: { cool: '#8fd3ff', warm: '#ffb070', air: '#e6edd8', mist: '#bfe6ff', grain: '#cad86e' },
  light: { cool: '#1f7fb8', warm: '#c2561b', air: '#4b5337', mist: '#3f8fb3', grain: '#6d7a2a' },
}

export type Emitter = {
  kind: 'jet' | 'plenum'
  flow: Flow
  /** share of the particles */
  weight: number
  origin: V3
  dir: V3
  /** half-extents of the mouth, across it */
  spreadU: V3
  spreadV: V3
  /** m/s at the mouth */
  speed: number
  /** seconds */
  life: number
  /** vertical speed the air settles to: cold sinks, warm rises, the plenum climbs */
  lift: number
  /** air leaving the zone (an extractor's exhaust): no walls */
  free?: boolean
  /** blowing in from outside (an aerator at a silo's base): gone once it reaches the wall */
  intoWall?: boolean
  /** the unit's own knobs: how hard it blows, how wide its air spreads (1 = as drawn) */
  power: number
  spread: number
  /** the plenum: where each aerator's air enters, with that aerator's knobs */
  from?: Array<{ at: V3; power: number; spread: number }>
}

export type Sink = { at: V3; radius: number; strength: number; kill: number }

export type Field = { emitters: Emitter[]; sinks: Sink[] }

/** An item-local point (origin on its base, front at +Z) in the zone's frame. */
function toWorld(it: Item, [lx, ly, lz]: V3): V3 {
  const a = (-it.rotation * Math.PI) / 2
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [it.x + lx * c + lz * s, (it.y ?? 0) + ly, it.z - lx * s + lz * c]
}

/** An item-local direction in the zone's frame, normalized. */
function dirWorld(it: Item, [lx, ly, lz]: V3): V3 {
  const a = (-it.rotation * Math.PI) / 2
  const c = Math.cos(a)
  const s = Math.sin(a)
  const v: V3 = [lx * c + lz * s, ly, -lx * s + lz * c]
  const n = Math.hypot(...v) || 1
  return [v[0] / n, v[1] / n, v[2] / n]
}

const UP: V3 = [0, 1, 0]

export function airflowField(d: Design): Field {
  const { room } = d
  const emitters: Emitter[] = []
  const sinks: Sink[] = []
  const span = Math.max(room.width, room.length)
  const knobs = (it: Item) => ({ power: it.airPower ?? 1, spread: it.airSpread ?? 1 })
  const jet = (
    it: Item,
    e: Omit<Emitter, 'kind' | 'origin' | 'dir' | 'spreadU' | 'spreadV' | 'power' | 'spread'> & { at: V3; to: V3; u?: V3; v?: V3 },
  ) => {
    const { at, to, u = [0, 0, 0], v = [0, 0, 0], ...rest } = e
    const o = toWorld(it, [0, 0, 0])
    const du = toWorld(it, u)
    const dv = toWorld(it, v)
    emitters.push({
      kind: 'jet',
      ...rest,
      ...knobs(it),
      origin: toWorld(it, at),
      dir: dirWorld(it, to),
      spreadU: [du[0] - o[0], du[1] - o[1], du[2] - o[2]],
      spreadV: [dv[0] - o[0], dv[1] - o[1], dv[2] - o[2]],
    })
  }

  const entries: NonNullable<Emitter['from']> = []
  let roofExtractors = 0
  for (const it of d.items) {
    const { width: w, depth: dep } = it
    const H = bodyHeight(it, room)
    switch (it.type) {
      case 'climate':
        // from the vane under the grille, angled down into the room
        jet(it, { at: [0, H * 0.17, dep / 2 + 0.03], to: [0, -0.64, 0.77], u: [w * 0.45, 0, 0], speed: 2.4, life: 5, lift: -0.12, flow: 'cool', weight: 1 })
        break
      case 'cooler':
        jet(it, { at: [0, H * 0.58, dep / 2 + 0.02], to: [0, -0.2, 1], u: [w * 0.45, 0, 0], v: [0, H * 0.2, 0], speed: 2.2, life: 5.5, lift: -0.15, flow: 'cool', weight: 1 })
        break
      case 'fan': {
        const spec = ITEM_SPECS.fan
        const k = Math.min(w / spec.width, dep / spec.depth, H / spec.height)
        const head = Math.max(0.3 * k, H - 0.15 * k)
        jet(it, { at: [0, head, 0.05 * k], to: [0, 0, 1], u: [0.15 * k, 0, 0], v: [0, 0.15 * k, 0], speed: 3, life: 4, lift: 0, flow: 'air', weight: 0.9 })
        break
      }
      case 'heater':
        jet(it, { at: [0, H, 0], to: UP, u: [w * 0.45, 0, 0], v: [0, 0, dep * 0.2], speed: 0.8, life: 5, lift: 0.35, flow: 'warm', weight: 0.6 })
        break
      case 'dehumidifier':
        jet(it, { at: [0, H, 0], to: UP, u: [w * 0.4, 0, 0], v: [0, 0, dep * 0.35], speed: 1, life: 4, lift: 0.1, flow: 'air', weight: 0.5 })
        break
      case 'humidifier': {
        const r = Math.min(w, dep) * 0.2
        jet(it, { at: [0, H, 0], to: UP, u: [r, 0, 0], v: [0, 0, r], speed: 0.6, life: 4, lift: 0.05, flow: 'mist', weight: 0.4 })
        break
      }
      case 'extractor': {
        // on a silo's roof it draws the air up and out; on a wall, in at its
        // front and out through the back
        const onRoof = KINDS[d.roomKind].onTop && (it.y ?? 0) >= room.height - 0.01
        if (onRoof) roofExtractors += 1
        const at = toWorld(it, onRoof ? [0, H / 2, 0] : [0, H / 2, dep / 2])
        sinks.push({ at, radius: Math.max(3, span * 0.45), strength: 1.6 * knobs(it).power, kill: Math.max(0.35, Math.min(w, H) * 0.5) })
        if (onRoof) jet(it, { at: [0, H, 0], to: UP, u: [w * 0.3, 0, 0], v: [0, 0, dep * 0.3], speed: 3, life: 1.4, lift: 1, flow: 'air', weight: 0.3, free: true })
        else jet(it, { at: [0, H / 2, -dep / 2], to: [0, 0, -1], u: [w * 0.3, 0, 0], v: [0, H * 0.3, 0], speed: 3, life: 1.2, lift: 0, flow: 'air', weight: 0.3, free: true })
        break
      }
      case 'aerator': {
        const spec = ITEM_SPECS.aerator
        const k = Math.min(w / spec.width, dep / spec.depth, H / spec.height)
        const plinth = H - spec.height * k
        // the outlet duct's centre on the model (AeratorBody), so the air follows the aerator's height and elevation
        const outletY = plinth + 0.72 * k
        // standing outside the wall, it blows in through it
        const outside =
          apronFor('aerator', d.roomKind) > 0 &&
          (room.shape === 'round' ? Math.hypot(it.x, it.z) > room.width / 2 : Math.abs(it.x) > room.width / 2 || Math.abs(it.z) > room.length / 2)
        jet(it, {
          at: [0, outletY, 0.52 * k],
          to: [0, 0, 1],
          u: [0.12 * k, 0, 0],
          v: [0, 0.12 * k, 0],
          speed: 3,
          life: outside ? 2 : 4,
          lift: 0,
          flow: 'air',
          weight: 0.5,
          intoWall: outside,
        })
        // where that air meets the wall (or the outlet itself, for one inside), at the outlet's height
        const mouth = toWorld(it, [0, outletY, 0.52 * k])
        const dir = dirWorld(it, [0, 0, 1])
        let at: V3 = mouth
        if (outside) {
          for (let t = 0; t < 4; t += 0.05) {
            const x = mouth[0] + dir[0] * t
            const z = mouth[2] + dir[2] * t
            const inside = room.shape === 'round' ? Math.hypot(x, z) < room.width / 2 : Math.abs(x) < room.width / 2 && Math.abs(z) < room.length / 2
            if (inside) {
              at = [x + dir[0] * 0.15, mouth[1], z + dir[2] * 0.15]
              break
            }
          }
        }
        entries.push({ at, ...knobs(it) })
        break
      }
    }
  }

  // forced air: in at the foot of the wall, spread under the grain, then up
  // through the whole mass and out at the top
  if (d.roomKind === 'silo' && entries.length > 0) {
    const climb = Math.max(0.5, room.height / 16)
    emitters.push({
      kind: 'plenum',
      flow: 'grain',
      weight: 1.2 * Math.min(entries.length, 2),
      from: entries,
      power: 1,
      spread: 1,
      origin: [0, 0.05, 0],
      dir: UP,
      spreadU: [0, 0, 0],
      spreadV: [0, 0, 0],
      speed: climb,
      life: (room.height + 3) / climb,
      lift: climb,
    })
    // no extractor on the roof: the air still has to leave — through the vent at the peak
    if (!roofExtractors && room.shape === 'round') {
      emitters.push({
        kind: 'jet',
        flow: 'air',
        weight: 0.35,
        power: 1,
        spread: 1,
        origin: [0, room.height + roofRise(room) + 0.05, 0],
        dir: UP,
        spreadU: [0.25, 0, 0],
        spreadV: [0, 0, 0.25],
        speed: 1.2,
        life: 1.6,
        lift: 0.8,
        free: true,
      })
    }
  }
  return { emitters, sinks }
}

/** Particles per emitter: a few hundred each (a silo's whole volume more), the whole scene under `max`. */
export function particleCounts(emitters: readonly Emitter[], max = 3000) {
  const raw = emitters.map((e) => (e.kind === 'plenum' ? 450 * Math.min(e.from?.length ?? 1, 2) : Math.min(600, Math.round(e.weight * 320))))
  const sum = raw.reduce((a, b) => a + b, 0)
  const k = sum > max ? max / sum : 1
  return raw.map((n) => Math.max(12, Math.floor(n * k)))
}
