import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { ControlBoard, Fan, Pulse, SensorNode, UplinkArc } from '../ui/figures'
import { SENSOR_PATHS, type SensorIconKey } from '../ui/SensorIcon'
import { HW_ICONS } from './icons'

/**
 * An industrial site in one frame: two silos with an aeration fan, the plant
 * building with the Growcast electrical board on its wall, and an irrigation
 * line with its pump. Sensors on the silo roof, in the grain, in the plant and
 * on the pipe report to the board; the board drives the fan and the pump and
 * sends everything up to the cloud. Wires and pulses are root-level, in root
 * coordinates, as CSS offset-path resolves in the element's own system.
 */

const W = 820
const GROUND = 272

// silos
const SILO = [
  { x: 40, w: 76 },
  { x: 150, w: 76 },
]
const SILO_TOP = 112
const ROOF = 74
const FAN = { cx: 133, cy: 236 }
// the plant
const PLANT = { x: 292, w: 250, top: 128, gable: 96 }
// the board on the plant's wall (64 × 46 at s = 1.15)
const BOARD_S = 1.15
const BOARD = { x: 446, y: 168 }
const BOARD_W = 64 * BOARD_S
const BOARD_H = 46 * BOARD_S
const BOARD_CX = BOARD.x + BOARD_W / 2
// irrigation
const PIPE_Y = 250
const PUMP = { x: 604, y: PIPE_Y - 14 }
const RISERS = [690, 730, 770]
// the cloud
const CLOUD = { x: 700, y: 14, s: 2.2 }

// sensors, and their wires to the board (the trunk runs above the roofs)
const TRUNK_Y = 40
const CO2_POD = { x: SILO[0].x + SILO[0].w / 2 - 6, y: ROOF - 32 }
const GRAIN_CABLE_X = SILO[1].x + SILO[1].w / 2
const PLANT_POD = { x: PLANT.x + 34, y: PLANT.top + 20 }
const PIPE_POD = { x: 660, y: PIPE_Y - 44 }
const BOARD_IN = { x: BOARD.x, y: BOARD.y + 12 }
const W_CO2 = `M${CO2_POD.x + 6} ${CO2_POD.y} V${TRUNK_Y} H${BOARD.x - 30} V${BOARD_IN.y} H${BOARD_IN.x}`
const W_GRAIN = `M${GRAIN_CABLE_X} ${SILO_TOP + 100} V${TRUNK_Y} H${BOARD.x - 30} V${BOARD_IN.y} H${BOARD_IN.x}`
const W_PLANT = `M${PLANT_POD.x + 6} ${PLANT_POD.y + 34} V${BOARD.y + 30} H${BOARD_IN.x}`
const W_PIPE = `M${PIPE_POD.x + 6} ${PIPE_POD.y} V${BOARD.y + 24} H${BOARD.x + BOARD_W}`
// commands
const W_FAN = `M${BOARD.x} ${BOARD.y + 44} H${FAN.cx + 60} V${FAN.cy} H${FAN.cx + 13}`
const W_PUMP = `M${BOARD.x + BOARD_W} ${BOARD.y + 44} H${PUMP.x + 8} V${PUMP.y}`
// the uplink
const UPLINK = `M${BOARD_CX} ${BOARD.y} V${BOARD.y - 34}`
const TO_CLOUD = `M${BOARD_CX} ${BOARD.y - 34} V${CLOUD.y + 24 * CLOUD.s + 14} H${CLOUD.x + 12 * CLOUD.s}`

const Badge = ({ x, y, icon }: { x: number; y: number; icon: SensorIconKey }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx="9" cy="9" r="9" className="fig-node" />
    <g className="fig-sensor-glyph" transform="translate(3 3) scale(0.75)">
      <path d={SENSOR_PATHS[icon]} />
    </g>
  </g>
)

export default function IndustrialFigure() {
  const t = useIntl().formatMessage
  return (
    <svg className="fig hw-figure" viewBox={`0 0 ${W} 320`} role="img" aria-label={t(M.hwIndFigAria)}>
      <defs>
        <pattern id="hw-grain" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="0.75" fill="currentColor" opacity="0.45" />
        </pattern>
      </defs>

      {/* ground */}
      <path d={`M16 ${GROUND} H${W - 16}`} className="fig-pin" />

      {/* silos: grain, rings, body, roof, hopper legs */}
      {SILO.map((s, i) => {
        const cx = s.x + s.w / 2
        return (
          <g key={s.x}>
            <path d={`M${s.x} ${SILO_TOP + 40} L${cx} ${SILO_TOP + 26} L${s.x + s.w} ${SILO_TOP + 40} V${GROUND - 26} H${s.x} Z`} fill="currentColor" opacity="0.1" />
            <path d={`M${s.x} ${SILO_TOP + 40} L${cx} ${SILO_TOP + 26} L${s.x + s.w} ${SILO_TOP + 40} V${GROUND - 26} H${s.x} Z`} fill="url(#hw-grain)" />
            <g className="fig-rings">
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <line key={k} x1={s.x} y1={SILO_TOP + 14 + k * 22} x2={s.x + s.w} y2={SILO_TOP + 14 + k * 22} />
              ))}
            </g>
            <g className="fig-struct">
              <rect x={s.x} y={SILO_TOP} width={s.w} height={GROUND - 26 - SILO_TOP} />
              <path d={`M${s.x - 4} ${SILO_TOP} L${cx} ${ROOF} L${s.x + s.w + 4} ${SILO_TOP}`} />
              <path d={`M${s.x} ${GROUND - 26} L${s.x + 26} ${GROUND - 8} H${s.x + s.w - 26} L${s.x + s.w} ${GROUND - 26}`} />
              <path d={`M${s.x + 6} ${GROUND - 26} V${GROUND} M${s.x + s.w - 6} ${GROUND - 26} V${GROUND}`} />
            </g>
            {i === 1 && (
              <>
                {/* a thermometry cable in the grain */}
                <path d={`M${cx} ${SILO_TOP + 6} V${SILO_TOP + 100}`} className="fig-cable" />
                {[30, 55, 80].map((dy) => (
                  <circle key={dy} cx={cx} cy={SILO_TOP + dy} r="2.6" className="fig-node in-grain" />
                ))}
              </>
            )}
          </g>
        )
      })}
      {/* the aeration fan between the silos */}
      <Fan cx={FAN.cx} cy={FAN.cy} r={11} />

      {/* the plant: gabled shed, door, a lamp under the ridge */}
      <g className="fig-struct">
        <path d={`M${PLANT.x} ${GROUND} V${PLANT.top} L${PLANT.x + PLANT.w / 2} ${PLANT.gable} L${PLANT.x + PLANT.w} ${PLANT.top} V${GROUND}`} />
        <path d={`M${PLANT.x + 20} ${GROUND} V${GROUND - 44} H${PLANT.x + 52} V${GROUND}`} />
      </g>
      <rect x={PLANT.x + PLANT.w / 2 - 14} y={PLANT.gable + 22} width="28" height="4" rx="1" className="fig-lamp" />
      <path d={`M${PLANT.x + PLANT.w / 2} ${PLANT.top - 26} V${PLANT.gable + 22}`} className="fig-pin" />

      {/* the board on the plant's wall */}
      <ControlBoard x={BOARD.x} y={BOARD.y} s={BOARD_S} />

      {/* irrigation: pump, pipe, risers */}
      <path d={`M${PUMP.x + 20} ${PIPE_Y} H${W - 24}`} className="fig-struct" />
      {RISERS.map((x) => (
        <g key={x}>
          <path d={`M${x} ${PIPE_Y} V${PIPE_Y - 20}`} className="fig-struct" />
          <path d={`M${x - 8} ${PIPE_Y - 26} Q${x} ${PIPE_Y - 34} ${x + 8} ${PIPE_Y - 26}`} className="fig-plant" />
        </g>
      ))}
      <g transform={`translate(${PUMP.x - 12} ${PUMP.y - 6})`}>
        <circle cx="16" cy="16" r="16" className="fig-node" />
        <g className="fig-sensor-glyph" transform="translate(4 4)" strokeWidth="1.5">
          <path d={HW_ICONS.pump} />
        </g>
      </g>

      {/* wires */}
      <path d={W_CO2} className="fig-wire" />
      <path d={W_GRAIN} className="fig-wire" />
      <path d={W_PLANT} className="fig-wire" />
      <path d={W_PIPE} className="fig-wire" />
      <path d={W_FAN} className="fig-wire" />
      <path d={W_PUMP} className="fig-wire" />
      <path d={UPLINK} className="fig-wire" />
      <path d={TO_CLOUD} className="fig-link" strokeDasharray="3 3" />

      {/* the sensors, with what they measure */}
      <SensorNode x={CO2_POD.x} y={CO2_POD.y} />
      <Badge x={CO2_POD.x - 26} y={CO2_POD.y + 8} icon="co2" />
      <Badge x={GRAIN_CABLE_X + 10} y={SILO_TOP + 44} icon="temp" />
      <SensorNode x={PLANT_POD.x} y={PLANT_POD.y} />
      <Badge x={PLANT_POD.x + 18} y={PLANT_POD.y + 4} icon="temp" />
      <Badge x={PLANT_POD.x + 18} y={PLANT_POD.y + 26} icon="hum" />
      <SensorNode x={PIPE_POD.x} y={PIPE_POD.y} />
      <Badge x={PIPE_POD.x + 18} y={PIPE_POD.y + 8} icon="press" />

      {/* the cloud */}
      <g transform={`translate(${CLOUD.x} ${CLOUD.y}) scale(${CLOUD.s})`} className="fig-plant" strokeWidth="0.6">
        <path d={HW_ICONS.cloud} />
      </g>
      <g transform={`translate(${BOARD_CX} ${BOARD.y - 40}) scale(1 -1)`}>
        <UplinkArc cx={0} cy={0} />
      </g>

      {/* labels */}
      <text x={(SILO[0].x + SILO[1].x + SILO[1].w) / 2} y="300" textAnchor="middle" className="fig-lbl">
        {t(M.hwIndFigSilo)}
      </text>
      <text x={FAN.cx} y={FAN.cy + 24} textAnchor="middle" className="fig-lbl" fontSize="7">
        {t(M.hwIndFigAerator)}
      </text>
      <text x={PLANT.x + PLANT.w / 2} y="300" textAnchor="middle" className="fig-lbl">
        {t(M.hwIndFigPlant)}
      </text>
      <text x={BOARD_CX} y={BOARD.y + BOARD_H + 14} textAnchor="middle" className="fig-lbl fig-lbl-accent" fontSize="7">
        {t(M.hwIndFigBoard)}
      </text>
      <text x={(PUMP.x + W - 24) / 2} y="300" textAnchor="middle" className="fig-lbl">
        {t(M.hwIndFigIrrigation)}
      </text>
      <text x={CLOUD.x + 12 * CLOUD.s} y={CLOUD.y + 24 * CLOUD.s + 12} textAnchor="middle" className="fig-lbl" fontSize="7">
        {t(M.hwFigCloud)}
      </text>

      {/* readings in, commands out, everything up */}
      <Pulse path={W_CO2} d="5s" delay="0s" />
      <Pulse path={W_GRAIN} d="4.6s" delay="-2.2s" />
      <Pulse path={W_PLANT} d="3s" delay="-1s" />
      <Pulse path={W_PIPE} d="3.4s" delay="-1.6s" />
      <Pulse path={W_FAN} d="3.6s" delay="-0.6s" cmd />
      <Pulse path={W_PUMP} d="2.6s" delay="-1.4s" cmd />
      <Pulse path={UPLINK} d="1.8s" delay="-0.3s" />
    </svg>
  )
}
