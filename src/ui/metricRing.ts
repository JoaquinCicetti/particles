/** Axis-aligned box in overlay pixels. */
export type Box = { x: number; y: number; w: number; h: number }

/**
 * A computed ring. `hard` counts what must not happen — cards touching each
 * other, the vortex's core, or the side index; `soft` what is only a pity — a
 * card on a caption (whose scrim covers it anyway), or pulled off its spoke.
 */
export type Ring = { boxes: Box[]; hard: number; soft: number }

type RingInput = {
  view: { w: number; h: number }
  /** each card's own size, in ring order */
  sizes: Array<{ w: number; h: number }>
  /** where a card may sit at all: under the nav, above the bottom chrome, off the edges */
  safe: { top: number; bottom: number; left: number; right: number }
  /** the side index's left edge — the ring's width if it cannot pass above or below it */
  reach: number
  /** hard obstacles, like the side index */
  block: Box[]
  /** soft obstacles, like a caption beside the ring */
  avoid: Box[]
  /** minimum space between two cards, or a card and an obstacle */
  gap: number
  /** the vortex's core, as a fraction of the view, that no card may touch — if any */
  core?: { w: number; h: number }
  /**
   * How far out the ring may sit, as fractions of the largest ring that fits,
   * tried on each axis separately. The tightest clean ring wins, so [1] alone
   * spreads the cards to the edges of the safe box.
   */
  scales: number[]
  /**
   * A phone's ring: always symmetric, standing as tall as the room between the
   * nav and the caption allows — lifted toward the nav to get there — rather
   * than drawn in tight around the vortex.
   */
  tall?: boolean
}

const EMPTY: Ring = { boxes: [], hard: 0, soft: 0 }
/** a card sliding off an obstacle stops here, so it never lands on the vortex */
const PULL_MIN = 0.72
/** px between ring centres tried when the centred ring does not fit */
const SHIFT_STEP = 8

/**
 * from, from + step, … and always `to` itself: the last position is often the
 * only one that fits, and a plain stepped loop skips it
 */
const steps = (from: number, to: number, step: number) => {
  const out: number[] = []
  for (let v = from; v < to; v += step) out.push(v)
  out.push(to)
  return out
}

export const hits = (a: Box, b: Box, gap = 0) =>
  a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap

/**
 * The sensor cards sit evenly on a ring around the centre of the screen, which
 * belongs to the vortex. Four cards always make a diamond (a point at the top);
 * six make a circle, with a point or a flat top, whichever fits better.
 *
 * Many rings are computed and the best one wins: two widths (the full screen,
 * or stopping at the side index — the wider one only works when the cards near
 * it pass above or below) and every pair of `scales`. A card on an obstacle
 * first slides toward the centre along its own spoke, until clear or until
 * PULL_MIN. When no ring centred on the screen is clean — a portrait tablet,
 * where the side index sits right where a diamond's side card goes — the ring
 * moves up or down until one is.
 *
 * Best means: fewest hard problems, then fewest soft ones, then the smallest
 * ring nearest the centre (or, for a tall ring, the tallest).
 */
export function ringLayout(input: RingInput): Ring {
  const { view, sizes, safe, reach, block, avoid, gap, core, scales, tall = false } = input
  const n = sizes.length
  if (!n) return EMPTY
  const cw = Math.max(...sizes.map((s) => s.w))
  const ch = Math.max(...sizes.map((s) => s.h))
  const cx = view.w / 2
  const mid = view.h / 2
  const hole: Box | null = core
    ? { x: cx - (view.w * core.w) / 2, y: mid - (view.h * core.h) / 2, w: view.w * core.w, h: view.h * core.h }
    : null
  const widths = new Set([safe.right, Math.min(reach, safe.right)].map((r) => Math.max(0, Math.min(cx - safe.left, r - cx) - cw / 2)))
  const rotations = n === 4 ? [0] : [0, Math.PI / n]
  const clash = (b: Box) => block.some((o) => hits(b, o, gap)) || avoid.some((o) => hits(b, o, gap))

  let best = EMPTY
  let bestKey = Infinity
  /** every ring centred `shift` px above the middle of the screen (below, if negative) */
  const tryAt = (shift: number) => {
    const cy = mid - shift
    const roomUp = Math.max(0, cy - safe.top - ch / 2)
    const roomDown = Math.max(0, safe.bottom - cy - ch / 2)
    // Symmetric, unless one half has far more room than the other. A tall
    // ring is always symmetric — lopsided, a diamond reads as a kite.
    const even = tall || Math.max(roomUp, roomDown) < 2 * Math.min(roomUp, roomDown)
    const up = even ? Math.min(roomUp, roomDown) : roomUp
    const down = even ? Math.min(roomUp, roomDown) : roomDown

    for (const rx of widths)
      for (const rot of rotations)
        for (const fx of scales)
          for (const fy of scales) {
            // clockwise from the top, in screen space (y down)
            const angles = sizes.map((_, k) => rot + (k * 2 * Math.PI) / n)
            // Stretch the polygon rather than the circle, so the outermost
            // slots reach the edges of the box whatever the rotation.
            const reachOf = (f: (a: number) => number) => Math.max(...angles.map(f)) || 1
            const sx = (fx * rx) / reachOf((a) => Math.abs(Math.sin(a)))
            const sUp = (fy * up) / reachOf((a) => Math.cos(a))
            const sDown = (fy * down) / reachOf((a) => -Math.cos(a))

            let hard = 0
            let soft = 0
            let spread = 0
            const boxes = sizes.map((s, k) => {
              const a = angles[k]
              const cos = Math.cos(a)
              const at = (t: number): Box => ({
                x: cx + Math.sin(a) * sx * t - s.w / 2,
                y: cy - cos * (cos > 0 ? sUp : sDown) * t - s.h / 2,
                w: s.w,
                h: s.h,
              })
              let t = 1
              while (t > PULL_MIN && clash(at(t))) t -= 0.02
              if (clash(at(t))) t = 1
              soft += 1 - t
              const b = at(t)
              spread += Math.hypot(b.x + b.w / 2 - cx, b.y + b.h / 2 - mid) / n
              return b
            })
            boxes.forEach((b, i) => {
              if (block.some((o) => hits(b, o, gap))) hard++
              if (hole && hits(b, hole)) hard++
              if (avoid.some((o) => hits(b, o, gap))) soft += 2
              for (let j = i + 1; j < n; j++) if (hits(b, boxes[j], gap)) hard++
            })
            // a 2 % pull weighs the same as a ring 20px wider
            const key = hard * 1e6 + soft * 1e3 + (tall ? -up : spread + Math.abs(shift))
            if (key < bestKey) {
              best = { boxes, hard, soft }
              bestKey = key
            }
          }
  }

  if (tall) {
    // lifted toward the nav until the ring stands as tall as it can
    const maxLift = Math.max(0, mid - (safe.top + safe.bottom) / 2)
    for (const lift of steps(0, maxLift, SHIFT_STEP / 2)) tryAt(lift)
  } else {
    tryAt(0)
    // anywhere the ring's centre row still fits inside the safe box
    const highest = mid - (safe.top + ch / 2)
    const lowest = mid - (safe.bottom - ch / 2)
    if (best.hard > 0 && lowest <= highest) for (const shift of steps(lowest, highest, SHIFT_STEP)) tryAt(shift)
  }
  return best
}
