import { useEffect, useRef, useState } from 'react'
import { useIntl } from 'react-intl'
import { Box, CalendarDays, Check, ChevronDown, Filter, LayoutDashboard, SprayCan, Sparkles, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { prefersReducedMotion } from '../../hardware/scroll'
import { S } from '../i18n/messages'
import { LOTS, WEEK, type Stage } from '../data'
import { useNear } from '../useNear'

const STAGE: Record<Stage, (typeof S)[keyof typeof S]> = {
  ripening: S.stageRipening,
  curing: S.stageCuring,
  drying: S.stageDrying,
  storage: S.stageStorage,
}

/**
 * 09 — Planificación: the app's planning screen — active lots with their
 * production day, the week's task calendar and the day's tasks. While in
 * view it plays the day: the operator completes the first task, then a new
 * one is added and lands on today's calendar. Stages and tasks are the
 * generic ones (maduración, curado, secado; limpieza, aplicación
 * fitosanitaria, revisión de filtros), never a rubro's own.
 */
export default function PlanningMock() {
  const t = useIntl().formatMessage
  const dow = t(S.planDow).split('|')
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)
  const [reduced] = useState(prefersReducedMotion)
  // 0: two pending tasks · 1: the first is done · 2: a third task was added
  const [step, setStep] = useState(reduced ? 2 : 0)

  useEffect(() => {
    if (!near || reduced) return
    let timer = 0
    let alive = true
    const run = () => {
      if (!alive) return
      setStep(0)
      timer = window.setTimeout(() => {
        setStep(1)
        timer = window.setTimeout(() => {
          setStep(2)
          timer = window.setTimeout(run, 5200)
        }, 2400)
      }, 2000)
    }
    run()
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [near, reduced])

  // the third task is always in the layout, hidden until it is added: the
  // list must not change height while the page scrolls past (it jumped)
  const tasks = [
    { msg: S.planTask1, time: '15:15', Icon: SprayCan, tone: 'info', done: step >= 1 },
    { msg: S.planTask2, time: '15:44', Icon: Sparkles, tone: 'success', done: false },
    { msg: S.planTask3, time: '16:20', Icon: Filter, tone: 'brand', done: false, fresh: step >= 2, pending: step < 2 },
  ]

  return (
    <div className="sw-dz sw-app" ref={ref}>
      <aside className="sw-rail" aria-hidden>
        <span className="sw-rail-mark" />
        <LayoutDashboard />
        <CalendarDays className="is-active" />
        <Box />
        <Users />
      </aside>
      <div className="sw-app-main">
        <header className="sw-bar">
          <span className="sw-bar-title">{t(S.planNavPlan)}</span>
          <Badge variant="outline" className="sw-badge-select">
            {t(S.planRoom)}
            <ChevronDown aria-hidden />
          </Badge>
        </header>

        <div className="sw-app-pad">
          <small className="sw-side-label">{t(S.planLots)}</small>
          <div className="sw-lots">
            {LOTS.map((l) => {
              const over = l.day > l.total
              return (
                <Card className="sw-card" key={l.code}>
                  <Badge variant="outline" className="sw-badge-stage">
                    <i className={`sw-dot is-${l.tone}`} aria-hidden />
                    {t(STAGE[l.stage])}
                  </Badge>
                  <small className="sw-sub">
                    {t(S.planRoom)} · {l.code}
                  </small>
                  <Progress value={Math.min(100, (l.day / l.total) * 100)} className={over ? 'sw-progress is-over' : 'sw-progress'} />
                  <div className="sw-lot-days">
                    <em>{t(S.planDays, { d: l.day, total: l.total })}</em>
                    <span className={over ? 'is-over' : undefined}>{over ? t(S.planOver, { n: l.day - l.total }) : `${Math.round((l.day / l.total) * 100)} %`}</span>
                  </div>
                </Card>
              )
            })}
          </div>

          <div className="sw-plan-head">
            <small className="sw-side-label">{t(S.planCalendar)}</small>
            <span className="sw-plan-month">
              <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
                {t(S.planToday)}
              </Button>
              {t(S.planMonth)}
            </span>
          </div>
          <div className="sw-week">
            <div className="sw-week-head">
              {dow.map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="sw-week-days">
              {WEEK.map((d) => {
                const today = 'today' in d && d.today
                return (
                  <div key={d.d} className={today ? 'sw-day is-today' : 'sw-day'}>
                    <em>{d.d}</em>
                    <span className="sw-day-dots">
                      {d.dots.map((c, i) => (
                        <i key={i} className={`is-${c}`} />
                      ))}
                      {today && step >= 2 && <i className="is-brand is-fresh" />}
                    </span>
                    <i className={`sw-day-bar is-${d.dots[0]}`} aria-hidden />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="sw-plan-head">
            <small className="sw-side-label">{t(S.planTasks)}</small>
            <Button variant="outline" size="sm" className={step === 2 ? 'sw-btn is-pressed' : 'sw-btn'} tabIndex={-1}>
              {t(S.planAdd)}
            </Button>
          </div>
          <div className="sw-tasks">
            {tasks.map(({ msg, time, Icon, tone, done, fresh, pending }) => (
              <Card className={`sw-card sw-row sw-task${done ? ' is-done' : ''}${fresh ? ' is-fresh' : ''}${pending ? ' is-pending' : ''}`} key={msg.id}>
                <span className={`sw-row-icon is-${tone}`}>
                  <Icon aria-hidden />
                </span>
                <span className="sw-row-text">
                  <em>{t(msg)}</em>
                  <small>{done ? t(S.planDone) : t(S.planTaskAt, { time })}</small>
                </span>
                <span className={done ? 'sw-check is-on' : 'sw-check'} aria-hidden>
                  <Check />
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
