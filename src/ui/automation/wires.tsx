import { memo } from 'react'
import { BaseEdge, type EdgeProps } from '@xyflow/react'
import type { Wire } from './route'

const R = 8

/** A wire: out, one turn at the lane route.ts gave it, in; the corners rounded. */
export const WireEdge = memo(function WireEdge({ id, sourceX, sourceY, targetX, targetY, data, style }: EdgeProps<Wire>) {
  const dy = targetY - sourceY
  let path: string
  if (Math.abs(dy) < 1) path = `M${sourceX},${sourceY} L${targetX},${targetY}`
  else {
    const x = data?.lane ?? (sourceX + targetX) / 2
    const s = Math.sign(dy)
    const r = Math.max(0, Math.min(R, Math.abs(dy) / 2, x - sourceX, targetX - x))
    path = [
      `M${sourceX},${sourceY}`,
      `L${x - r},${sourceY}`,
      `Q${x},${sourceY} ${x},${sourceY + s * r}`,
      `L${x},${targetY - s * r}`,
      `Q${x},${targetY} ${x + r},${targetY}`,
      `L${targetX},${targetY}`,
    ].join(' ')
  }
  return <BaseEdge id={id} path={path} style={style} />
})
