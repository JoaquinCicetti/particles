import type { CSSProperties, ReactNode } from 'react'
import { useIntl, type MessageDescriptor } from 'react-intl'
import { D } from '../i18n/messages'
import { ITEM_SPECS, SENSOR_SPECS } from '../model/catalog'
import { bodyHeight, maxMountY, reachOf, restHeight, topAt } from '../model/geometry'
import { KINDS, type MountPreset } from '../model/kinds'
import { isControllable, movesAir, type Item } from '../model/schema'
import AirKnobs from './AirKnobs'
import { MOD_KEY, glyphOf, itemTitle } from '../labels'
import { useActiveDesign, useDesigner, useSelectedIds } from '../store'
import Glyph from '../ui/Glyph'
import NumberField from '../ui/NumberField'
import Segmented from '../ui/Segmented'
import Stepper from '../ui/Stepper'

const KEYS: Array<[Array<string | MessageDescriptor>, MessageDescriptor]> = [
  [['⇧', D.clickKey], D.kbAddSelect],
  [['⇧', D.dragKey], D.kbMarquee],
  [[MOD_KEY, 'A'], D.kbSelectAll],
  [['←', '↑', '→', '↓'], D.kbMove],
  [['R'], D.kbRotate],
  [[MOD_KEY, 'D'], D.kbDuplicate],
  [['⌫'], D.kbDelete],
  [[MOD_KEY, 'Z'], D.kbUndo],
  [['Esc'], D.kbDeselect],
]

const CANOPY = 1.5

const PRESET_LABEL: Record<MountPreset, MessageDescriptor> = {
  floor: D.mountFloor,
  canopy: D.mountCanopy,
  ceiling: D.mountCeiling,
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="dz-group">
      <span className="dz-group-label">{label}</span>
      {children}
    </div>
  )
}

export default function Inspector() {
  const intl = useIntl()
  const t = intl.formatMessage
  const d = useActiveDesign()
  const selectedIds = useSelectedIds()
  const it = selectedIds.length === 1 ? d.items.find((i) => i.id === selectedIds[0]) : undefined

  if (selectedIds.length > 1) return <MultiInspector ids={selectedIds} />

  if (!it) {
    return (
      <section className="dz-insp dz-insp-empty">
        <p className="dz-hint">{t(D.inspectorEmpty)}</p>
        <Shortcuts />
      </section>
    )
  }

  const s = useDesigner.getState()
  const spec = ITEM_SPECS[it.type]
  const kind = KINDS[d.roomKind]
  const room = d.room
  // inside the walls — or, for a silo's board, on the ground around it
  const reach = reachOf(it, room, d.roomKind)
  // under the ceiling — or, in a silo, up to the roof over this spot
  const maxY = maxMountY(it, room, d.roomKind)
  const up = (patch: Partial<Item>) => s.updateItem(it.id, patch)
  const tint = it.type === 'sensor' && it.sensorKind ? SENSOR_SPECS[it.sensorKind].tint : undefined
  const autoTitle = itemTitle(intl, { ...it, name: undefined }, d.items)
  const maxSide = Math.max(room.width, room.length)

  const presets: Record<MountPreset, number> = { floor: 0, canopy: Math.min(CANOPY, maxY), ceiling: maxY }
  const y = it.y ?? 0
  const preset = kind.mountPresets.find((k) => Math.abs(presets[k] - y) < 0.005) ?? null

  return (
    <section className="dz-insp" style={tint ? ({ '--tint': tint } as CSSProperties) : undefined}>
      <header className="dz-insp-head">
        <Glyph name={glyphOf(it)} className="dz-glyph dz-insp-icon" />
        <h3 className="dz-insp-title">{itemTitle(intl, it, d.items)}</h3>
      </header>

      <label className="dz-field">
        <span>{t(D.name)}</span>
        <input
          className="dz-input"
          value={it.name ?? ''}
          placeholder={autoTitle}
          maxLength={80}
          onChange={(e) => s.updateItem(it.id, { name: e.target.value || undefined }, false)}
        />
      </label>

      {it.type === 'sensor' && (
        <Group label={t(D.sensorKind)}>
          <div className="dz-kinds" role="radiogroup" aria-label={t(D.sensorKind)}>
            {kind.sensors.map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={k === it.sensorKind}
                className={`dz-kind${k === it.sensorKind ? ' is-on' : ''}`}
                style={{ '--tint': SENSOR_SPECS[k].tint } as CSSProperties}
                onClick={() => up({ sensorKind: k })}
              >
                <Glyph name={SENSOR_SPECS[k].glyph} />
                <span>{t(SENSOR_SPECS[k].label)}</span>
              </button>
            ))}
          </div>
        </Group>
      )}

      <Group label={t(D.position)}>
        <div className="dz-grid2">
          <NumberField label="X" value={it.x} min={-reach.hx} max={reach.hx} onChange={(x) => up({ x })} />
          <NumberField label="Z" value={it.z} min={-reach.hz} max={reach.hz} onChange={(z) => up({ z })} />
        </div>
      </Group>

      {/* every dimension is editable — sensors get placed against racks and
          pallets, so their real size matters. The sensor itself is the one
          fixed product. */}
      {/* a pipe is a length and a diameter */}
      {it.type === 'pipe' && (
        <Group label={t(D.size)}>
          <div className="dz-grid2">
            <NumberField label={t(D.length)} value={it.width} min={0.1} max={maxSide} onChange={(width) => up({ width })} />
            <NumberField
              label={t(D.diameter)}
              value={it.depth}
              min={0.01}
              max={1}
              onChange={(v) => up({ depth: v, height: v })}
            />
          </div>
        </Group>
      )}

      {it.type !== 'sensor' && it.type !== 'pipe' && (
        <Group label={t(D.size)}>
          <div className="dz-grid3">
            <NumberField label={t(D.width)} value={it.width} min={0.1} max={maxSide} onChange={(width) => up({ width })} />
            <NumberField label={t(D.depth)} value={it.depth} min={0.1} max={maxSide} onChange={(depth) => up({ depth })} />
            <NumberField
              label={t(D.height)}
              value={bodyHeight(it, room)}
              min={0.05}
              max={topAt(room, it.x, it.z)}
              onChange={(height) => up({ height })}
            />
          </div>
        </Group>
      )}

      <Group label={t(D.rotation)}>
        <div className="dz-rot">
          <button
            type="button"
            className="dz-btn dz-icon-btn"
            onClick={() => s.rotateItems([it.id], -1)}
            aria-label={t(D.rotLeft)}
            title={t(D.rotLeft)}
          >
            <Glyph name="rotL" />
          </button>
          <output className="dz-rot-val" aria-live="polite">
            {it.rotation * 90}°
          </output>
          <button
            type="button"
            className="dz-btn dz-icon-btn"
            onClick={() => s.rotateItems([it.id], 1)}
            aria-label={t(D.rotRight)}
            title={t(D.rotRight)}
          >
            <Glyph name="rotR" />
          </button>
        </div>
      </Group>

      {spec.mount === 'mounted' && (
        <Group label={t(D.mount)}>
          <NumberField label="Y" value={y} min={0} max={maxY} onChange={(v) => up({ y: v })} />
          {it.type === 'sensor' && kind.mountPresets.length > 0 && (
            <Segmented
              label={t(D.mount)}
              value={preset}
              onChange={(p) => up({ y: presets[p] })}
              options={kind.mountPresets.map((p) => ({ value: p, label: t(PRESET_LABEL[p]) }))}
            />
          )}
        </Group>
      )}

      {/* a floor item can stand on a table, a shelf or another unit */}
      {spec.mount === 'floor' && (
        <Group label={t(D.elevation)}>
          <NumberField label="Y" value={y} min={0} max={maxY} onChange={(v) => up({ y: v })} />
          <button type="button" className="dz-btn" onClick={() => s.restOnBelow(it.id)} disabled={restHeight(d, it) === y}>
            {t(D.restOnBelow)}
          </button>
          <p className="dz-hint dz-hint-sm">{t(D.elevationHint)}</p>
        </Group>
      )}

      {/* how this unit's air is drawn in the airflow view, saved with the design */}
      {movesAir(it.type) && (
        <Group label={t(D.airflowGroup)}>
          <AirKnobs items={[it]} />
        </Group>
      )}

      {isControllable(it.type) && (
        <Group label={t(D.outputs)}>
          <Stepper value={it.outputs ?? 0} min={0} max={64} label={t(D.outputs)} onChange={(outputs) => up({ outputs })} />
          <p className="dz-hint dz-hint-sm">{t(D.outputsHint)}</p>
        </Group>
      )}

      <div className="dz-insp-actions">
        <button type="button" className="dz-btn" onClick={() => s.duplicateItems([it.id])}>
          <Glyph name="copy" />
          {t(D.duplicate)}
        </button>
        <button type="button" className="dz-btn dz-btn-danger" onClick={() => s.removeItems([it.id])}>
          <Glyph name="trash" />
          {t(D.delete)}
        </button>
      </div>
    </section>
  )
}

/** Several items picked: what applies to all of them — rotate, duplicate, delete; dragging any moves the group. */
function MultiInspector({ ids }: { ids: string[] }) {
  const intl = useIntl()
  const t = intl.formatMessage
  const d = useActiveDesign()
  const s = useDesigner.getState()
  const items = d.items.filter((i) => ids.includes(i.id))
  return (
    <section className="dz-insp">
      <header className="dz-insp-head">
        <Glyph name="multi" className="dz-glyph dz-insp-icon" />
        <h3 className="dz-insp-title">{t(D.multiTitle, { n: items.length })}</h3>
      </header>
      <p className="dz-hint dz-hint-sm">{t(D.multiHint)}</p>
      <ul className="dz-multi-list">
        {items.map((it) => (
          <li key={it.id}>
            <Glyph name={glyphOf(it)} />
            <span>{itemTitle(intl, it, d.items)}</span>
          </li>
        ))}
      </ul>
      {/* several units that move air: one pair of knobs for all of them */}
      {items.some((i) => movesAir(i.type)) && (
        <Group label={t(D.airflowGroup)}>
          <AirKnobs items={items.filter((i) => movesAir(i.type))} />
        </Group>
      )}
      <Group label={t(D.rotation)}>
        <div className="dz-rot">
          <button type="button" className="dz-btn dz-icon-btn" onClick={() => s.rotateItems(ids, -1)} aria-label={t(D.rotLeft)} title={t(D.rotLeft)}>
            <Glyph name="rotL" />
          </button>
          <button type="button" className="dz-btn dz-icon-btn" onClick={() => s.rotateItems(ids, 1)} aria-label={t(D.rotRight)} title={t(D.rotRight)}>
            <Glyph name="rotR" />
          </button>
        </div>
      </Group>
      <div className="dz-insp-actions">
        <button type="button" className="dz-btn" onClick={() => s.duplicateItems(ids)}>
          <Glyph name="copy" />
          {t(D.duplicate)}
        </button>
        <button type="button" className="dz-btn dz-btn-danger" onClick={() => s.removeItems(ids)}>
          <Glyph name="trash" />
          {t(D.delete)}
        </button>
      </div>
    </section>
  )
}

/** Keyboard reference — fills the properties slot while nothing is selected. */
function Shortcuts() {
  const t = useIntl().formatMessage
  return (
    <div className="dz-keys">
      <h4 className="dz-sub-h">{t(D.shortcuts)}</h4>
      <dl>
        {KEYS.map(([keys, msg]) => (
          <div key={msg.id}>
            <dt>
              {keys.map((k) => (
                <kbd key={typeof k === 'string' ? k : k.id}>{typeof k === 'string' ? k : t(k)}</kbd>
              ))}
            </dt>
            <dd>{t(msg)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
