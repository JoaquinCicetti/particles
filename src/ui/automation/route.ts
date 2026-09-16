import type { Edge, Node } from '@xyflow/react'
import type { AutomationData } from './nodes'

/**
 * Wires that never overlap. Every node sits one column left of its parent
 * (rank = depth), so each wire crosses exactly one gap. In that gap a wire
 * runs out of its source, turns once at its own lane and runs into its input:
 *
 * - a gate's inputs are plugged in the order their sources stand, top to
 *   bottom, and a memory swaps its two pins when its reset source stands
 *   above its signal source, so the wires into one node never cross;
 * - the wires into one node each get their own lane. Among the wires going
 *   down, the one from the highest source turns closest to the node; among
 *   the wires going up, the one from the lowest source does. That order
 *   keeps every turn clear of the other wires' runs.
 */

export type WireData = { lane?: number }
export type Wire = Edge<WireData, 'wire'>

/** Where an input pin sits on its node, as a fraction of the node's height. */
export function inputAt(kind: AutomationData['kind'], index: number, count: number, flip = false): number {
  if (kind === 'and' || kind === 'or') return count <= 1 ? 0.5 : 0.15 + (index * 0.7) / (count - 1)
  if (kind === 'mem') return (index === 0) !== flip ? 0.3 : 0.7
  return 0.5
}

type Box = { x: number; y: number; w: number; h: number }

/**
 * Plugs each wire into its input and gives it a lane. `boxes` are the placed
 * nodes, `depth` their column counted from the output. Returns the wires and
 * the memories whose pins swap.
 */
export function routeWires(nodes: Node<AutomationData>[], wires: Wire[], boxes: Map<string, Box>, depth: Map<string, number>) {
  // the gap left of each column: from the right edge of the widest node in the column before it to the left edge of the narrowest node in it
  const right = new Map<number, number>()
  const left = new Map<number, number>()
  for (const n of nodes) {
    const b = boxes.get(n.id)!
    const d = depth.get(n.id)!
    right.set(d, Math.max(right.get(d) ?? -Infinity, b.x + b.w))
    left.set(d, Math.min(left.get(d) ?? Infinity, b.x))
  }
  const cy = (id: string) => boxes.get(id)!.y + boxes.get(id)!.h / 2
  const flipped = new Set<string>()
  const out: Wire[] = []

  for (const target of nodes) {
    const ins = wires.filter((w) => w.target === target.id)
    if (!ins.length) continue
    const { kind } = target.data
    const tb = boxes.get(target.id)!

    // pins: gates take their inputs in the order the sources stand
    let plugged: { wire: Wire; pinY: number }[]
    if (kind === 'and' || kind === 'or') {
      const bySource = [...ins].sort((a, b) => cy(a.source) - cy(b.source))
      plugged = bySource.map((w, i) => ({
        wire: { ...w, targetHandle: `child-${i}` },
        pinY: tb.y + tb.h * inputAt(kind, i, ins.length),
      }))
    } else if (kind === 'mem') {
      const signal = ins.find((w) => w.targetHandle === 'signal')
      const reset = ins.find((w) => w.targetHandle === 'reset')
      const flip = !!signal && !!reset && cy(reset.source) < cy(signal.source)
      if (flip) flipped.add(target.id)
      plugged = ins.map((w) => ({ wire: w, pinY: tb.y + tb.h * inputAt(kind, w.targetHandle === 'signal' ? 0 : 1, 2, flip) }))
    } else {
      plugged = ins.map((w) => ({ wire: w, pinY: tb.y + tb.h * 0.5 }))
    }

    // lanes: spread across the gap, down-going and up-going wires ordered separately
    const d = depth.get(target.id)!
    const gapL = right.get(d + 1) ?? tb.x - 40
    const gapR = left.get(d) ?? tb.x
    const lanes = (group: typeof plugged) => {
      group.forEach(({ wire }, i) => {
        out.push({ ...wire, data: { lane: gapR - ((gapR - gapL) * (i + 1)) / (group.length + 1) } })
      })
    }
    const down = plugged.filter((p) => cy(p.wire.source) < p.pinY - 0.5).sort((a, b) => cy(a.wire.source) - cy(b.wire.source))
    const up = plugged.filter((p) => cy(p.wire.source) > p.pinY + 0.5).sort((a, b) => cy(b.wire.source) - cy(a.wire.source))
    const level = plugged.filter((p) => !down.includes(p) && !up.includes(p))
    lanes(down)
    lanes(up)
    level.forEach(({ wire }) => out.push({ ...wire, data: {} }))
  }
  return { wires: out, flipped }
}
