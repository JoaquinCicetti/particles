import { ITEM_SPECS } from './catalog'
import { isGrowcast } from './constants'
import { KINDS } from './kinds'
import type { Design, DesignKind, Item, Room } from './schema'

/** Placement snap, meters. */
export const SNAP = 0.1

const r3 = (v: number) => Math.round(v * 1000) / 1000
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export const snap = (v: number, step = SNAP) => r3(Math.round(v / step) * step)

/** Roof pitch of a round zone — a silo's cone. The 3D shell is drawn from it too. */
export const SILO_ROOF_SLOPE = Math.tan((22 * Math.PI) / 180)

/** How far a round zone's cone rises above its walls; box zones are flat-topped. */
export const roofRise = (room: Room) => (room.shape === 'round' ? (room.width / 2) * SILO_ROOF_SLOPE : 0)

/** The top of the zone over (x, z): its ceiling, or the silo's cone above that point. */
export function topAt(room: Room, x: number, z: number) {
  if (room.shape !== 'round') return room.height
  const r = room.width / 2
  return room.height + roofRise(room) * (1 - Math.min(r, Math.hypot(x, z)) / r)
}

/** A round zone is as long as it is wide. */
export const settleRoom = (room: Room): Room =>
  room.shape === 'round' && room.length !== room.width ? { ...room, length: room.width } : room

/** Axis-aligned footprint after the quarter-turn rotation. */
export function footprint(it: Pick<Item, 'width' | 'depth' | 'rotation'>) {
  const odd = it.rotation % 2 === 1
  return { w: odd ? it.depth : it.width, d: odd ? it.width : it.depth }
}

/**
 * Body height: the item's own when it has one. Older files carry none, so they
 * fall back to the catalog default, shortened to clear a low ceiling where
 * that applies.
 */
export function bodyHeight(it: Pick<Item, 'type' | 'height'>, room: Room) {
  if (it.height !== undefined) return it.height
  const spec = ITEM_SPECS[it.type]
  return spec.shrink ? Math.max(0.6, Math.min(spec.height, room.height - 0.2)) : spec.height
}

/** Ground outside the walls this item may stand on: Growcast devices and aerators around a silo. */
export const apronFor = (type: Item['type'], kind: DesignKind) =>
  isGrowcast(type) || KINDS[kind].outsideTypes?.includes(type) ? (KINDS[kind].apron ?? 0) : 0

/** Where an item's centre may go: half-sides of a box zone, radius of a round one — plus its apron. */
export function reachOf(it: Pick<Item, 'type' | 'width' | 'depth' | 'rotation'>, room: Room, kind: DesignKind) {
  const a = apronFor(it.type, kind)
  const { w, d } = footprint(it)
  return {
    hx: Math.max(0, room.width / 2 + a - w / 2),
    hz: Math.max(0, room.length / 2 + a - d / 2),
    r: Math.max(0, room.width / 2 + a - Math.hypot(w, d) / 2),
  }
}

/**
 * Highest mount height for an item: under the ceiling, or — where the kind
 * allows — on the roof. Outside the walls, up the outer wall.
 */
export function maxMountY(it: Item, room: Room, kind: DesignKind) {
  const top = topAt(room, it.x, it.z)
  if (ITEM_SPECS[it.type].mount === 'floor') return Math.max(0, top - bodyHeight(it, room))
  return Math.max(0, KINDS[kind].onTop ? top : top - bodyHeight(it, room))
}

/** Keep an item fully inside the walls: shrink if needed, then clamp. */
export function clampItem(it: Item, room: Room, kind: DesignKind): Item {
  let next: Item
  if (room.shape === 'round') {
    const width = r3(clamp(it.width, 0.05, room.width))
    const depth = r3(clamp(it.depth, 0.05, room.width))
    // keep the item's corners inside the circle, not just its centre
    const { r: reach } = reachOf({ ...it, width, depth }, room, kind)
    const dist = Math.hypot(it.x, it.z)
    const k = dist > reach ? reach / dist : 1
    next = { ...it, width, depth, x: r3(it.x * k), z: r3(it.z * k) }
  } else {
    const odd = it.rotation % 2 === 1
    const width = r3(clamp(it.width, 0.05, odd ? room.length : room.width))
    const depth = r3(clamp(it.depth, 0.05, odd ? room.width : room.length))
    const { hx, hz } = reachOf({ ...it, width, depth }, room, kind)
    next = { ...it, width, depth, x: r3(clamp(it.x, -hx, hx)), z: r3(clamp(it.z, -hz, hz)) }
  }
  // no taller than the zone over it; a hung item then drops to fit below the top
  if (next.height !== undefined) next.height = r3(clamp(next.height, 0.05, topAt(room, next.x, next.z)))
  // mounted items always have a height; a floor item only when it stands on
  // something (a table, a shelf) — at 0 it is on the floor and carries none
  if (ITEM_SPECS[it.type].mount === 'mounted') {
    next.y = r3(clamp(it.y ?? 0, 0, maxMountY(next, room, kind)))
  } else if (it.y !== undefined) {
    const y = r3(clamp(it.y, 0, maxMountY(next, room, kind)))
    if (y > 0) next.y = y
    else delete next.y
  }
  return next
}

/** Is (x, z) over the item's footprint? */
export const covers = (it: Item, x: number, z: number) => {
  const { w, d } = footprint(it)
  return Math.abs(x - it.x) <= w / 2 + 1e-3 && Math.abs(z - it.z) <= d / 2 + 1e-3
}

/**
 * Where a floor item would rest if set down on whatever stands under its
 * centre — a table, a shelf, a tank: the highest top there, or the floor.
 */
export function restHeight(d: Design, it: Item) {
  let y = 0
  for (const o of d.items) {
    if (o.id === it.id || ITEM_SPECS[o.type].mount !== 'floor' || !covers(o, it.x, it.z)) continue
    y = Math.max(y, (o.y ?? 0) + bodyHeight(o, d.room))
  }
  return r3(y)
}

export function clampAll(d: Design): Design {
  const room = settleRoom(d.room)
  return { ...d, room, items: d.items.map((i) => clampItem(i, room, d.roomKind)) }
}

const layer = (it: Item) => (it.type === 'sensor' ? 'sensor' : ITEM_SPECS[it.type].mount)

function overlaps(a: Item, b: Item) {
  const fa = footprint(a)
  const fb = footprint(b)
  return Math.abs(a.x - b.x) < (fa.w + fb.w) / 2 - 1e-3 && Math.abs(a.z - b.z) < (fa.d + fb.d) / 2 - 1e-3
}

/**
 * Nearest spot to the room centre where `probe` doesn't overlap anything on
 * its own layer (floor / hung equipment / sensors). Falls back to the centre.
 */
export function findFreeSpot(d: Design, probe: Item): { x: number; z: number } {
  const { w, d: dep } = footprint(probe)
  const hx = Math.max(0, d.room.width / 2 - w / 2)
  const hz = Math.max(0, d.room.length / 2 - dep / 2)
  const reach = d.room.shape === 'round' ? d.room.width / 2 - Math.hypot(w, dep) / 2 : Infinity
  const others = d.items.filter((o) => layer(o) === layer(probe))
  if (!others.length) return { x: snap(0), z: snap(0) }
  const step = Math.max(0.25, Math.max(d.room.width, d.room.length) / 40)
  const spots: Array<{ x: number; z: number; r: number }> = []
  for (let i = -Math.floor(hx / step); i <= Math.floor(hx / step); i++) {
    for (let k = -Math.floor(hz / step); k <= Math.floor(hz / step); k++) {
      const x = i * step
      const z = k * step
      if (Math.hypot(x, z) <= reach) spots.push({ x, z, r: x * x + z * z })
    }
  }
  spots.sort((a, b) => a.r - b.r)
  for (const s of spots) {
    const cand = { ...probe, x: snap(s.x), z: snap(s.z) }
    if (!others.some((o) => overlaps(cand, o))) return { x: cand.x, z: cand.z }
  }
  return { x: 0, z: 0 }
}
