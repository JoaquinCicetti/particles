import { useEffect, useRef, useState } from 'react'
import { useIntl } from 'react-intl'
import { Box, CalendarDays, ChevronsUpDown, LayoutDashboard, Pencil, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useLocale } from '../../i18n/I18nProvider'
import { prefersReducedMotion } from '../../hardware/scroll'
import { createRandom } from '../../lib/random'
import { S } from '../i18n/messages'
import { HUM5 } from '../data'
import { useNear } from '../useNear'
import {
  ActivationsWidget,
  AlarmWidget,
  CalendarWidget,
  CycleProgressWidget,
  CyclesWidget,
  DynamicsWidget,
  GanttWidget,
  HumidityWidget,
  SuppliesWidget,
  type Activation,
} from './widgets'

const hhmm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
const hhmmss = (d: Date) => `${hhmm(d)}:${String(d.getSeconds()).padStart(2, '0')}`

/**
 * The three activations already there when the panel opens, timed from the
 * browser's clock. Three, the list's full length: when the new one lands the
 * oldest drops off, so the widget never changes height under the reader (a
 * list growing by a row while the page scrolled past was a visible jump).
 */
function pastRows(now: Date): Activation[] {
  const ago = (m: number) => hhmm(new Date(now.getTime() - m * 60000))
  return [
    { id: 1, on: false, at: ago(50), mins: 50 },
    { id: 2, on: false, at: ago(112), mins: 29 },
    { id: 3, on: false, at: ago(190), mins: 41 },
  ]
}

const HUM_TICK_MS = 2400
const ACT_TICK_MS = 6000

/**
 * 08 — the "Inicio" panel: the app's widgets (widgets.tsx), nine on a
 * desktop, four on a phone (humidity, comparison, Gantt, activations). Two
 * of them are live while the panel is in view: the humidity reading takes a
 * new sample every few seconds (stamped with the browser's clock) and a new
 * activation lands at the top of the list. Under reduced motion both hold still.
 */
export default function DashboardMock() {
  const t = useIntl().formatMessage
  const { locale } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)
  const [reduced] = useState(prefersReducedMotion)

  // the live humidity: a sliding window of samples, the newest at the right
  const [hum, setHum] = useState(() => HUM5.map((r) => ({ ...r })))
  const [stamp, setStamp] = useState(() => hhmmss(new Date()))
  const rnd = useRef(createRandom(97))
  useEffect(() => {
    if (!near || reduced) return
    const id = window.setInterval(() => {
      setHum((prev) => {
        const last = prev[prev.length - 1]
        const next = Math.min(64, Math.max(54, last.hum + (rnd.current() - 0.5) * 1.4))
        return [...prev.slice(1), { h: last.h + 1, hum: Math.round(next * 10) / 10 }]
      })
      setStamp(hhmmss(new Date()))
    }, HUM_TICK_MS)
    return () => window.clearInterval(id)
  }, [near, reduced])

  // the activations: three past rows, then a new active one lands on top and the oldest leaves
  const [rows, setRows] = useState<Activation[]>(() => {
    const past = pastRows(new Date())
    return reduced ? [{ id: 0, on: true, at: hhmm(new Date()) }, ...past].slice(0, 3) : past
  })
  useEffect(() => {
    if (!near || reduced) return
    let timer = 0
    let n = 10
    const tick = () => {
      const now = new Date()
      setRows((prev) => {
        // the row that was active is over now: it keeps its start and gets a duration
        const settled = prev.map((r) => (r.on ? { ...r, on: false, mins: 8 + Math.round(rnd.current() * 30) } : r))
        return [{ id: n++, on: true, at: hhmm(now) }, ...settled].slice(0, 3)
      })
      timer = window.setTimeout(tick, ACT_TICK_MS)
    }
    timer = window.setTimeout(tick, 1600)
    return () => window.clearTimeout(timer)
  }, [near, reduced])

  return (
    <div className="sw-dz sw-app" ref={ref}>
      <aside className="sw-rail" aria-hidden>
        <span className="sw-rail-mark" />
        <LayoutDashboard className="is-active" />
        <CalendarDays />
        <Box />
        <Users />
      </aside>
      <div className="sw-app-main">
        <header className="sw-bar">
          <span className="sw-bar-title">{t(S.dashPanel)}</span>
          <Badge variant="outline" className="sw-badge-select">
            {t(S.dashRange)}
            <ChevronsUpDown aria-hidden />
          </Badge>
          <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
            <Pencil aria-hidden />
            {t(S.dashEdit)}
          </Button>
        </header>

        <div className="sw-widgets">
          <CalendarWidget locale={locale} className="sw-hide-m" />
          <SuppliesWidget className="sw-hide-m" />
          <ActivationsWidget rows={rows} />
          <CycleProgressWidget className="sw-hide-m" />
          <DynamicsWidget near={near} className="sw-w-2 sw-hide-m" />
          <HumidityWidget hum={hum} stamp={stamp} near={near} />
          <CyclesWidget near={near} />
          <GanttWidget className="sw-w-3" />
          <AlarmWidget className="sw-hide-m" />
        </div>
      </div>
    </div>
  )
}
