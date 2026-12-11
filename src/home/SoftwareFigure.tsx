import { PhoneCard } from '../ui/figures'

/**
 * The platform, in the figures' own shapes: a wide panel — header, a trace,
 * a row of widgets, a gauge — beside the phone the other figures draw. Text
 * free, like the phone: it speaks in shapes.
 */
export default function SoftwareFigure() {
  return (
    <svg className="fig" viewBox="0 0 220 104" aria-hidden>
      <rect className="fig-chassis" x="0" y="4" width="150" height="92" rx="5" />
      <rect className="fig-screen" x="4" y="8" width="142" height="84" rx="3" />
      {/* header: brand bar, live dot, rule */}
      <rect x="10" y="14" width="26" height="3" rx="1.5" fill="currentColor" opacity="0.45" />
      <circle className="fig-live" cx="138" cy="15.5" r="1.8" />
      <path className="fig-pin" d="M10 21 H140" />
      {/* the trace */}
      <polyline className="fig-spark" points="10,48 22,40 34,44 46,32 58,36 70,26 82,31 94,22 106,27 118,18 130,22 140,16" />
      <path className="fig-pin" d="M10 52 H140" />
      {/* three widgets */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect className="fig-chip" x={10 + i * 44} y="58" width="40" height="14" rx="2" />
          <rect x={14 + i * 44} y="62" width="14" height="2" rx="1" fill="currentColor" opacity="0.35" />
          <rect x={14 + i * 44} y="66" width="22" height="2.4" rx="1.2" fill="currentColor" opacity="0.6" />
        </g>
      ))}
      {/* a setpoint gauge */}
      <rect className="fig-pin" x="10" y="78" width="130" height="4" rx="2" fill="none" />
      <rect className="fig-gauge" x="10" y="78" width="130" height="4" rx="2" />
      <PhoneCard x={166} y={6} metrics={['temp', 'hum']} />
    </svg>
  )
}
