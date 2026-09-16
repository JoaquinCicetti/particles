import type { SolutionId } from '../lib/route'
import SiloFigure from './SiloFigure'
import GrowRoomFigure from './GrowRoomFigure'
import CuringRoomFigure from './CuringRoomFigure'

/** A solution's schematic; `env` draws only the place — no hardware, no wires. */
export default function SolutionFigure({ id, env = false }: { id: SolutionId; env?: boolean }) {
  if (id === 'silos') return <SiloFigure env={env} />
  if (id === 'growing') return <GrowRoomFigure env={env} />
  return <CuringRoomFigure env={env} />
}
