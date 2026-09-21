import { useIntl } from 'react-intl'
import { D } from '../i18n/messages'
import { AIR_KNOB, type Item } from '../model/schema'
import { useDesigner } from '../store'

type Knob = 'airPower' | 'airSpread'

/**
 * A unit's airflow knobs — how hard it blows, how wide its air spreads — for
 * one item or several at once (they then all take the value). One undo step
 * per gesture; double-click resets to 1, which the file leaves out.
 */
export default function AirKnobs({ items }: { items: Item[] }) {
  const t = useIntl().formatMessage
  const s = useDesigner.getState()
  const knobs: Array<[Knob, string]> = [
    ['airPower', t(D.airPower)],
    ['airSpread', t(D.airSpread)],
  ]
  const set = (key: Knob, v: number) => {
    for (const it of items) s.updateItem(it.id, { [key]: Math.abs(v - 1) < 1e-3 ? undefined : v }, false)
  }
  return (
    <div className="dz-flow-tune">
      {knobs.map(([key, label]) => {
        const value = items[0]?.[key] ?? 1
        return (
          <label key={key}>
            <span>{label}</span>
            <input
              type="range"
              min={AIR_KNOB[0]}
              max={AIR_KNOB[1]}
              step={0.05}
              value={value}
              onPointerDown={() => s.checkpoint()}
              onKeyDown={() => s.checkpoint()}
              onChange={(e) => set(key, Number(e.target.value))}
              onDoubleClick={() => {
                s.checkpoint()
                set(key, 1)
              }}
            />
            <output>×{value.toFixed(2)}</output>
          </label>
        )
      })}
    </div>
  )
}
