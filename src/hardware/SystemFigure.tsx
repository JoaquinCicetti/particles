import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { Fan, Pulse, UplinkArc } from '../ui/figures'
import { SENSOR_PATHS, type SensorIconKey } from '../ui/SensorIcon'
import { HW_ICONS } from './icons'
import { ART, LineArt, artHeight } from './LineArt'

/**
 * How the families connect, drawn with the client's line art: three sensor
 * modules (each tagged with what it measures) feed an extender, the extender
 * feeds Growcast + over RJ45, a control module hangs off the other port and
 * drives a fan, a light and a pump, and Growcast + sends everything up to the
 * cloud over Wi‑Fi. Wires and pulses live at root level in root coordinates,
 * as CSS offset-path resolves in the element's own system.
 */

const W = 820
const SENSOR_W = 66
const SENSOR_H = artHeight(ART.sensor, SENSOR_W)
const SENSORS: { y: number; icon: SensorIconKey }[] = [
  { y: 38, icon: 'temp' },
  { y: 128, icon: 'hum' },
  { y: 218, icon: 'ec' },
]
const SENSOR_X = 64
const EXT = { x: 200, y: 122, w: 108 }
const EXT_H = artHeight(ART.extender, EXT.w)
const DEV = { x: 352, y: 92, w: 172 }
const DEV_H = artHeight(ART.device, DEV.w)
const CTL = { x: 580, y: 128, w: 106 }
const CTL_H = artHeight(ART.control, CTL.w)
const DEV_CX = DEV.x + DEV.w / 2
const CLOUD = { x: DEV_CX - 30, y: 0, s: 2.5 }

// the sense bus: each sensor to the extender's left edge
const SENSE = SENSORS.map((s) => `M${SENSOR_X + SENSOR_W} ${s.y + SENSOR_H / 2} H${(SENSOR_X + SENSOR_W + EXT.x) / 2} V${EXT.y + EXT_H * 0.62} H${EXT.x}`)
const EXT_TO_DEV = `M${EXT.x + EXT.w} ${EXT.y + EXT_H * 0.58} H${DEV.x}`
const DEV_TO_CTL = `M${DEV.x + DEV.w} ${DEV.y + DEV_H * 0.55} H${CTL.x}`
const UPLINK = `M${DEV_CX} ${DEV.y} V${CLOUD.y + 24 * CLOUD.s + 4}`
// the loads, off the control module's right edge
const LOADS = [
  { icon: 'fan', y: 86, label: M.hwFigFan },
  { icon: 'lamp', y: 178, label: M.hwFigLamp },
  { icon: 'pump', y: 268, label: M.hwFigPump },
] as const
const LOAD_X = 744
const CTL_OUT = (i: number) => CTL.y + CTL_H * 0.5 + (i - 1) * 12
const TO_LOAD = LOADS.map((l, i) => `M${CTL.x + CTL.w} ${CTL_OUT(i)} H${(CTL.x + CTL.w + LOAD_X) / 2} V${l.y} H${LOAD_X - 16}`)

export default function SystemFigure() {
  const t = useIntl().formatMessage
  return (
    <svg className="fig hw-figure" viewBox={`0 0 ${W} 330`} role="img" aria-label={t(M.hwFigAria)}>
      {/* wires */}
      {SENSE.map((d) => (
        <path key={d} d={d} className="fig-wire" />
      ))}
      <path d={EXT_TO_DEV} className="fig-wire" />
      <path d={DEV_TO_CTL} className="fig-wire" />
      <path d={UPLINK} className="fig-link" strokeDasharray="3 3" />
      {TO_LOAD.map((d) => (
        <path key={d} d={d} className="fig-wire" />
      ))}

      {/* the hardware */}
      <g className="hw-art">
        {SENSORS.map((s) => (
          <LineArt key={s.icon} art={ART.sensor} x={SENSOR_X} y={s.y} w={SENSOR_W} />
        ))}
        <LineArt art={ART.extender} x={EXT.x} y={EXT.y} w={EXT.w} />
        <LineArt art={ART.device} x={DEV.x} y={DEV.y} w={DEV.w} />
        <LineArt art={ART.control} x={CTL.x} y={CTL.y} w={CTL.w} />
      </g>

      {/* what each sensor measures */}
      {SENSORS.map((s) => (
        <g key={s.icon} transform={`translate(${SENSOR_X - 28} ${s.y + SENSOR_H / 2 - 11})`}>
          <circle cx="11" cy="11" r="11" className="fig-node" />
          <g className="fig-sensor-glyph" transform="translate(3 3)">
            <path d={SENSOR_PATHS[s.icon]} />
          </g>
        </g>
      ))}

      {/* the loads */}
      <Fan cx={LOAD_X} cy={LOADS[0].y} r={13} />
      {LOADS.slice(1).map((l) => (
        <g key={l.icon} transform={`translate(${LOAD_X - 14} ${l.y - 14})`}>
          <circle cx="14" cy="14" r="14" className="fig-node" />
          <g className="fig-sensor-glyph" transform="translate(2 2)" strokeWidth="1.6">
            <path d={HW_ICONS[l.icon]} />
          </g>
        </g>
      ))}

      {/* the cloud, and the uplink rising to it */}
      <g transform={`translate(${CLOUD.x} ${CLOUD.y}) scale(${CLOUD.s})`} className="fig-plant" strokeWidth="0.6">
        <path d={HW_ICONS.cloud} />
      </g>
      <g transform={`translate(${DEV_CX} ${DEV.y - 6}) scale(1 -1)`}>
        <UplinkArc cx={0} cy={0} />
      </g>

      {/* labels */}
      <text x={SENSOR_X + SENSOR_W / 2} y="306" textAnchor="middle" className="fig-lbl">
        {t(M.hwFigSensors)}
      </text>
      <text x={EXT.x + EXT.w / 2} y={EXT.y + EXT_H + 26} textAnchor="middle" className="fig-lbl">
        {t(M.hwFigExtender)}
      </text>
      <text x={DEV_CX} y={DEV.y + DEV_H + 26} textAnchor="middle" className="fig-lbl fig-lbl-accent">
        {t(M.hwFigDevice)}
      </text>
      <text x={CTL.x + CTL.w / 2} y={CTL.y + CTL_H + 26} textAnchor="middle" className="fig-lbl">
        {t(M.hwFigControl)}
      </text>
      <text x={(EXT.x + EXT.w + DEV.x) / 2} y={EXT.y + EXT_H * 0.58 - 6} textAnchor="middle" className="fig-lbl" fontSize="7">
        {t(M.hwFigRj45)}
      </text>
      <text x={(DEV.x + DEV.w + CTL.x) / 2} y={DEV.y + DEV_H * 0.55 - 6} textAnchor="middle" className="fig-lbl" fontSize="7">
        {t(M.hwFigRj45)}
      </text>
      <text x={DEV_CX + 16} y={DEV.y - 6} className="fig-lbl fig-lbl-accent" fontSize="7">
        {t(M.hwFigWifi)}
      </text>
      <text x={CLOUD.x + 30} y={CLOUD.y + 24 * CLOUD.s + 14} textAnchor="middle" className="fig-lbl" fontSize="7">
        {t(M.hwFigCloud)}
      </text>
      {LOADS.map((l) => (
        <text key={l.icon} x={LOAD_X} y={l.y + 30} textAnchor="middle" className="fig-lbl" fontSize="7">
          {t(l.label)}
        </text>
      ))}

      {/* readings travel in, commands travel out, everything goes up */}
      {SENSE.map((d, i) => (
        <Pulse key={d} path={d} d="3.6s" delay={`${-i * 1.2}s`} />
      ))}
      <Pulse path={EXT_TO_DEV} d="1.6s" delay="-0.4s" />
      <Pulse path={UPLINK} d="2s" delay="-1s" />
      <Pulse path={DEV_TO_CTL} d="1.6s" delay="-0.8s" cmd />
      {TO_LOAD.map((d, i) => (
        <Pulse key={d} path={d} d="2.8s" delay={`${-i * 0.9}s`} cmd />
      ))}
    </svg>
  )
}
