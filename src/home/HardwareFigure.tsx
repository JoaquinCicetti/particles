import { Pulse, UplinkArc } from '../ui/figures'
import { SENSOR_PATHS, type SensorIconKey } from '../ui/SensorIcon'
import { HW_ICONS } from '../hardware/icons'
import { ART, LineArt, artHeight } from '../hardware/LineArt'

/**
 * The catalogue, drawn with the client's line art and animated the way the
 * hardware page's system figure is: six sensor modules (each tagged with a
 * variable) feed two extenders, each extender feeds one of the two control
 * units over RJ45, and both units send everything up to the cloud over Wi‑Fi.
 * Text free, like the software card beside it: the words are under the media.
 */

const W = 320
const H = 180

const SENSOR = { x: 24, w: 32 }
const SENSOR_H = artHeight(ART.sensor, SENSOR.w)
const SENSORS: SensorIconKey[] = ['temp', 'hum', 'co2', 'ec', 'ph', 'press']
const SENSOR_Y = (i: number) => 8 + i * 27
const SENSOR_CY = (i: number) => SENSOR_Y(i) + SENSOR_H / 2

const EXT = { x: 98, w: 52 }
const EXT_H = artHeight(ART.extender, EXT.w)
const EXT_Y = [22, 112]

const DEV = { x: 190, w: 74 }
const DEV_H = artHeight(ART.device, DEV.w)
const DEV_Y = [6, 104]

const CLOUD = { x: 278, y: 70, s: 1.5 }
const CLOUD_CX = CLOUD.x + 12.5 * CLOUD.s

// the sense bus: three sensors into each extender's left edge
const SENSE = SENSORS.map((_, i) => {
  const ext = i < 3 ? 0 : 1
  return `M${SENSOR.x + SENSOR.w} ${SENSOR_CY(i)} H78 V${EXT_Y[ext] + EXT_H * 0.62} H${EXT.x}`
})
// each extender to its unit over RJ45
const EXT_TO_DEV = EXT_Y.map((y, i) => `M${EXT.x + EXT.w} ${y + EXT_H * 0.58} H170 V${DEV_Y[i] + DEV_H * 0.55} H${DEV.x}`)
// each unit up to the cloud over Wi‑Fi
const UPLINK_Y = [30, 148]
const UPLINK = UPLINK_Y.map((y, i) => `M${DEV.x + DEV.w} ${y} H${CLOUD_CX} V${i === 0 ? CLOUD.y + 5 * CLOUD.s : CLOUD.y + 18.5 * CLOUD.s}`)

export default function HardwareFigure() {
  return (
    <svg className="fig hook-hw" viewBox={`0 0 ${W} ${H}`} aria-hidden>
      {/* wires */}
      {SENSE.map((d) => (
        <path key={d} d={d} className="fig-wire" />
      ))}
      {EXT_TO_DEV.map((d) => (
        <path key={d} d={d} className="fig-wire" />
      ))}
      {UPLINK.map((d) => (
        <path key={d} d={d} className="fig-link" strokeDasharray="3 3" />
      ))}

      {/* the hardware */}
      <g className="hw-art">
        {SENSORS.map((k, i) => (
          <LineArt key={k} art={ART.sensor} x={SENSOR.x} y={SENSOR_Y(i)} w={SENSOR.w} />
        ))}
        {EXT_Y.map((y) => (
          <LineArt key={y} art={ART.extender} x={EXT.x} y={y} w={EXT.w} />
        ))}
        {DEV_Y.map((y) => (
          <LineArt key={y} art={ART.device} x={DEV.x} y={y} w={DEV.w} />
        ))}
      </g>

      {/* what each sensor measures */}
      {SENSORS.map((k, i) => (
        <g key={k} transform={`translate(10 ${SENSOR_CY(i)})`}>
          <circle r="7" className="fig-node" />
          <g className="fig-sensor-glyph" transform="translate(-4.8 -4.8) scale(0.6)">
            <path d={SENSOR_PATHS[k]} />
          </g>
        </g>
      ))}

      {/* the cloud, and the Wi‑Fi leaving each unit */}
      <g transform={`translate(${CLOUD.x} ${CLOUD.y}) scale(${CLOUD.s})`} className="fig-plant" strokeWidth="0.7">
        <path d={HW_ICONS.cloud} />
      </g>
      {UPLINK_Y.map((y) => (
        <g key={y} transform={`translate(${DEV.x + DEV.w + 2} ${y}) rotate(-90)`}>
          <UplinkArc cx={0} cy={0} />
        </g>
      ))}

      {/* readings travel in, everything goes up */}
      {SENSE.map((d, i) => (
        <Pulse key={d} path={d} d="3.4s" delay={`${-i * 0.7}s`} />
      ))}
      {EXT_TO_DEV.map((d, i) => (
        <Pulse key={d} path={d} d="1.6s" delay={`${-0.4 - i * 0.8}s`} />
      ))}
      {UPLINK.map((d, i) => (
        <Pulse key={d} path={d} d="2s" delay={`${-1 - i * 0.6}s`} />
      ))}
    </svg>
  )
}
