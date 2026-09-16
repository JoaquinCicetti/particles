import { useState } from 'react'
import { ToolDays, ToolDuration, ToolField, ToolGroup, ToolInput, ToolPath, ToolRow, ToolScreen, ToolSegmented, ToolSwitch, type Duration } from '@/components/tool/form'
import type { CycleTemplate } from './posts'

/**
 * A template as the app shows it: the Temporizador cíclico form, filled with
 * the note's example and live (the reader can toggle and type; nothing is
 * sent anywhere). Built from the tool form kit, not React Flow: templates
 * are forms, trees are for the advanced editor.
 */
export default function TemplateFigure({ form, caption }: { form: CycleTemplate; caption: string }) {
  const { labels: l, values: v } = form
  const [on, setOn] = useState<Duration>(v.on)
  const [off, setOff] = useState<Duration>(v.off)
  const [start, setStart] = useState(v.start)
  const [count, setCount] = useState(v.count)
  const [allDay, setAllDay] = useState(v.allDay)
  const [days, setDays] = useState(v.days)
  const [conditional, setConditional] = useState(v.conditional)
  const [op, setOp] = useState(v.op)
  const [reference, setReference] = useState(v.reference)

  return (
    <figure className="blog-fig blog-template">
      <ToolScreen title={l.title} backLabel={l.back}>
        <ToolGroup>
          <ToolRow>
            <ToolField as="fieldset" label={l.on}>
              <ToolDuration value={on} onChange={setOn} labels={l.units} />
            </ToolField>
            <ToolField as="fieldset" label={l.off}>
              <ToolDuration value={off} onChange={setOff} labels={l.units} />
            </ToolField>
          </ToolRow>
        </ToolGroup>

        <ToolGroup title={l.repetition}>
          <ToolRow>
            <ToolField label={l.start} htmlFor="tpl-start">
              <ToolInput
                id="tpl-start"
                trailing="clock"
                inputMode="numeric"
                placeholder="--:--"
                value={start}
                disabled={allDay}
                onChange={(e) => setStart(e.target.value.replace(/[^\d:]/g, '').slice(0, 5))}
              />
            </ToolField>
            <ToolField label={l.count} htmlFor="tpl-count">
              <ToolInput id="tpl-count" inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value.replace(/\D/g, '').slice(0, 3))} />
            </ToolField>
          </ToolRow>
          <ToolSwitch checked={allDay} onCheckedChange={setAllDay} label={l.allDay} />
          <ToolField as="fieldset" label={l.days}>
            <ToolDays days={l.dayLetters} names={l.dayNames} value={days} onChange={setDays} />
          </ToolField>
        </ToolGroup>

        <ToolGroup title={l.condition}>
          <ToolSwitch checked={conditional} onCheckedChange={setConditional} label={l.conditional} description={l.conditionalHelp} />
          {conditional && (
            <>
              <ToolField label={l.variable} htmlFor="tpl-variable">
                <ToolPath id="tpl-variable" segments={v.variable} label={`${l.variable}: ${v.variable.join(' / ')}`} />
              </ToolField>
              <ToolField as="fieldset" label={l.operator}>
                <ToolSegmented
                  label={l.operator}
                  value={op}
                  onChange={setOp}
                  options={[
                    { value: 'above', label: l.above },
                    { value: 'below', label: l.below },
                  ]}
                />
              </ToolField>
              <ToolField label={l.reference} htmlFor="tpl-reference">
                <ToolInput id="tpl-reference" inputMode="decimal" value={reference} onChange={(e) => setReference(e.target.value)} />
              </ToolField>
            </>
          )}
        </ToolGroup>
      </ToolScreen>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
