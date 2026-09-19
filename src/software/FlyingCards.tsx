import { useCallback, useRef, type ReactNode } from 'react'
import { useIntl } from 'react-intl'
import { S } from './i18n/messages'
import { beatIndexAt, lightBeats, seg, useOnScreen, useStageProgress } from '../hardware/scroll'
import { walk } from './data'

/**
 * The pinned stage: six conceptual cards — an app window, a night's analytics, an
 * alarm, a rule, the lot's history and an assistant's answer — hang in depth beside the copy,
 * levitating. Scrolling flies them in from depth, then slowly turns the
 * cluster while each beat brings its own card to the front plane. No literal
 * charts here: the real widgets come in the sections below.
 *
 * Three layers per card: `.sw-fc` takes the scroll pose (CSS calc on `--a`,
 * written once per frame by useStageProgress), `.sw-fc-in` the front/back
 * step (a transition), `.sw-fc-bob` the levitation (an animation) and the
 * surface. Solid glass, no backdrop-filter: inside a preserve-3d context a
 * blur layer re-composites every frame and misrenders when rotated.
 */

const BEATS = [
  { kicker: S.beat1Kicker, title: S.beat1Title, body: S.beat1Body },
  { kicker: S.beat2Kicker, title: S.beat2Title, body: S.beat2Body },
  { kicker: S.beat3Kicker, title: S.beat3Title, body: S.beat3Body },
  { kicker: S.beat5Kicker, title: S.beat5Title, body: S.beat5Body },
  { kicker: S.beat4Kicker, title: S.beat4Title, body: S.beat4Body },
]

// which card each beat brings to the front: monitoring → the analytics, rules → the rule, alarms → the alarm, agents → the assistant
const FRONT = ['ana', 'rule', 'alarm', 'trace', 'agent'] as const
const ORDER = ['window', ...FRONT] as const

const CURVE = (() => {
  const v = walk(7, 14, 0.5, 0.35, 0.08)
  const pts = v.map((y, i) => `${((i / 13) * 300).toFixed(1)} ${(100 - y * 80).toFixed(1)}`)
  return { line: `M${pts.join(' L')}`, area: `M${pts.join(' L')} L300 110 L0 110 Z` }
})()

/**
 * The night the rule R-07 acted, one sample every 10 min from 22:00 to 06:00:
 * humidity climbs over 70 % around 02:00, the delay holds for 10 min, the
 * dehumidifier goes ON at 02:10 and drops the instant humidity is back under
 * the threshold (02:40) — the same story the rule card, the alarm and the
 * window's events tell.
 */
const NIGHT = (() => {
  const n = 49
  const rnd = walk(17, n, 0, 1)
  const hum: number[] = []
  const temp: number[] = []
  const on: number[] = []
  for (let i = 0; i < n; i++) {
    const bump = 9 * Math.exp(-(((i - 25.5) / 3.2) ** 2))
    hum.push(63 + bump + rnd[i] * 0.6)
    temp.push(24.4 - i * 0.03 + (i >= 25 && i <= 28 ? 0.5 : 0) + rnd[(i + 7) % n] * 0.25)
  }
  for (let i = 0; i < n; i++) on.push(i >= 25 && i <= 28 ? 1 : 0)
  const W = 300
  const x = (i: number) => ((i / (n - 1)) * W).toFixed(1)
  const yh = (v: number) => (96 - ((v - 56) / 24) * 84).toFixed(1)
  const yt = (v: number) => (96 - ((v - 20) / 8) * 84).toFixed(1)
  const humLine = `M${hum.map((v, i) => `${x(i)} ${yh(v)}`).join(' L')}`
  const tempLine = `M${temp.map((v, i) => `${x(i)} ${yt(v)}`).join(' L')}`
  // the digital trace as steps along the bottom
  let step = `M0 104`
  for (let i = 1; i < n; i++) {
    if (on[i] !== on[i - 1]) step += ` L${x(i)} ${on[i - 1] ? 92 : 104} L${x(i)} ${on[i] ? 92 : 104}`
  }
  step += ` L${W} 104`
  return { humLine, tempLine, step, band: { x1: x(25), x2: x(29) }, threshold: yh(70) }
})()

type Props = { reduced: boolean; children?: ReactNode }

export default function FlyingCards({ reduced, children }: Props) {
  const t = useIntl().formatMessage
  const stage = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)

  const onTick = useCallback((p: number) => {
    const el = stage.current
    const host = scene.current
    if (!el || !host) return
    lightBeats(el)
    el.style.setProperty('--a', seg(p, 0.02, 0.3).toFixed(3))
    // the cluster turns slowly through the beats, -13° → +13°
    el.style.setProperty('--r', `${(seg(p, 0.25, 1) * 26 - 13).toFixed(2)}deg`)
    // the scene is a fixed frame on phones (wider than the column) and scales down to the pin
    const pinW = host.parentElement?.clientWidth ?? host.clientWidth
    el.style.setProperty('--fit', Math.min(1, Math.max(0.5, pinW / host.clientWidth)).toFixed(3))
    // on phones the window keeps its desktop layout, zoomed to the column
    el.style.setProperty('--wz', Math.min(1, Math.max(0.5, (pinW * 0.94) / 560)).toFixed(3))
    // beat 0 is the hero (the window in front); the numbered beats start at 1
    const b = beatIndexAt(el)
    const front = b < 0.5 ? 'window' : FRONT[Math.min(FRONT.length, Math.round(b)) - 1]
    // on phones the deck shows one card: the ones before it wait off-screen
    // left, the ones after it off-screen right (software.css ≤600px)
    const fi = ORDER.indexOf(front)
    for (const card of host.querySelectorAll<HTMLElement>('[data-card]')) {
      const isFront = card.dataset.card === front
      const ci = ORDER.indexOf(card.dataset.card as (typeof ORDER)[number])
      card.classList.toggle('is-front', isFront)
      card.classList.toggle('is-back', !isFront)
      card.classList.toggle('is-left', ci < fi)
      card.classList.toggle('is-right', ci > fi)
    }
  }, [])
  useStageProgress(stage, reduced ? noop : onTick)
  // the cards' levitation only runs while the stage is on screen: six
  // composited layers animating for ever under a sticky pin is what iOS
  // struggles with most on a fast scroll
  const onScreen = useOnScreen(stage)

  return (
    <section className={`hw-stage sw-stage${reduced ? ' is-static' : ''}${onScreen ? '' : ' is-off'}`} ref={stage} aria-label={t(S.beat1Kicker)}>
      <div className="hw-pin sw-pin">
        <div className="sw-glow" aria-hidden />
        <div className="sw-scene sw-still" ref={scene} aria-hidden inert>
          <div className="sw-cards">
            {/* the app window: the picture of the platform */}
            <div className="sw-fc sw-fc-window is-front" data-card="window">
              <div className="sw-fc-in">
                <div className="sw-fc-bob">
                  <div className="sw-fc-tabs">
                    <span className="brand">
                      <span className="brand-mark" />
                      <span className="wordmark">Growcast</span>
                    </span>
                    <span className="sw-tab is-active">
                      <i />
                      {t(S.cardTab1)}
                    </span>
                    <span className="sw-tab">
                      <i />
                      {t(S.cardTab2)}
                    </span>
                  </div>
                  <div className="sw-fc-body">
                    <div className="sw-fc-plot">
                      <span className="sw-fc-label">{t(S.cardSeries)}</span>
                      <svg viewBox="0 0 300 110" preserveAspectRatio="none">
                        <path className="sw-fc-grid" d="M0 30h300M0 55h300M0 80h300" />
                        <path className="sw-fc-area" d={CURVE.area} />
                        <path className="sw-fc-line" d={CURVE.line} />
                        <path className="sw-fc-set" d="M0 55h300" />
                      </svg>
                      <div className="sw-fc-vals">
                        <span>
                          24,6<small>°C</small>
                        </span>
                        <span>
                          68<small>% HR</small>
                        </span>
                        <span>
                          850<small>ppm</small>
                        </span>
                      </div>
                    </div>
                    <div className="sw-fc-side">
                      <span className="sw-fc-out">
                        <i className="sw-dot is-success" />
                        {t(S.cardOut1)}
                        <em>ON</em>
                      </span>
                      <span className="sw-fc-out">
                        <i className="sw-dot" />
                        {t(S.cardOut2)}
                        <em>18:00</em>
                      </span>
                      <span className="sw-fc-out">
                        <i className="sw-dot is-warning" />
                        {t(S.cardOut3)}
                        <em>92%</em>
                      </span>
                      <div className="sw-fc-events">
                        <span className="sw-fc-label">{t(S.cardEvents)}</span>
                        <small>{t(S.cardEv1)}</small>
                        <small>{t(S.cardEv2)}</small>
                        <small>{t(S.cardEv3)}</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* the night's analytics: two analog curves and the digital output the rule drives */}
            <div className="sw-fc sw-fc-ana" data-card="ana">
              <div className="sw-fc-in">
                <div className="sw-fc-bob">
                  <span className="sw-fc-label">{t(S.cardAna)}</span>
                  <small className="sw-fc-sub">{t(S.cardMetric)}</small>
                  <svg className="sw-ana" viewBox="0 0 300 110" preserveAspectRatio="none">
                    <path className="sw-fc-grid" d="M0 26h300M0 54h300M0 82h300" />
                    <rect className="sw-ana-band" x={NIGHT.band.x1} y="4" width={String(Number(NIGHT.band.x2) - Number(NIGHT.band.x1))} height="102" />
                    <path className="sw-ana-thr" d={`M0 ${NIGHT.threshold}h300`} />
                    <path className="sw-ana-temp" d={NIGHT.tempLine} />
                    <path className="sw-ana-hum" d={NIGHT.humLine} />
                    <path className="sw-ana-on" d={NIGHT.step} />
                  </svg>
                  <div className="sw-ana-axis">
                    <span>22:00</span>
                    <span>02:00</span>
                    <span>06:00</span>
                  </div>
                  <div className="sw-legend sw-ana-legend">
                    <span>
                      <i style={{ background: 'hsl(var(--info))' }} />
                      {t(S.radarHum)}
                    </span>
                    <span>
                      <i style={{ background: 'hsl(var(--warning))' }} />
                      {t(S.radarTemp)}
                    </span>
                    <span>
                      <i style={{ background: 'var(--brand-bright)' }} />
                      {t(S.cardOut3)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* an alarm, and where it went */}
            <div className="sw-fc sw-fc-alarm" data-card="alarm">
              <div className="sw-fc-in">
                <div className="sw-fc-bob">
                  <span className="sw-fc-label is-warning">
                    <svg viewBox="0 0 16 16" width="13" height="13">
                      <path d="M8 2.4 14.6 13.6H1.4zM8 6.6v3.4M8 12v.4" />
                    </svg>
                    {t(S.cardAlarm)}
                  </span>
                  <p>{t(S.cardAlarmText)}</p>
                  <span className="sw-fc-chips">
                    <i>{t(S.cardPush)}</i>
                    <i>{t(S.cardTelegram)}</i>
                    <i>{t(S.cardMail)}</i>
                  </span>
                </div>
              </div>
            </div>

            {/* a rule, in the editor's own pieces: condition → delay → AND (with a time range) → output */}
            <div className="sw-fc sw-fc-rule" data-card="rule">
              <div className="sw-fc-in">
                <div className="sw-fc-bob">
                  <span className="sw-fc-label">{t(S.cardRule)}</span>
                  <div className="sw-chain">
                    <span className="sw-mini sw-mini-cond">{t(S.cardCond)}</span>
                    <i className="sw-chain-link" />
                    <span className="sw-mini sw-mini-delay">{t(S.cardDelay)}</span>
                    <i className="sw-chain-link" />
                    <span className="sw-mini sw-mini-and">{t(S.rulesAnd)}</span>
                    <i className="sw-chain-link" />
                    <span className="sw-mini sw-mini-out">{t(S.cardOut3)} ON</span>
                    <span className="sw-mini sw-mini-time">{t(S.cardTime)}</span>
                    <i className="sw-chain-up" />
                  </div>
                  <small className="sw-fc-sub sw-fc-note">{t(S.cardRuleNote)}</small>
                </div>
              </div>
            </div>

            {/* the lot's history: the same night, recorded */}
            <div className="sw-fc sw-fc-trace" data-card="trace">
              <div className="sw-fc-in">
                <div className="sw-fc-bob">
                  <span className="sw-fc-label">{t(S.cardTrace)}</span>
                  <small className="sw-fc-sub">{t(S.traceDay)}</small>
                  <ol className="sw-fc-log">
                    <li className="is-brand">{t(S.cardTr3)}</li>
                    <li className="is-warning">{t(S.cardTr2)}</li>
                    <li className="is-bright">{t(S.cardTr1)}</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* the assistant: a question and its answer */}
            <div className="sw-fc sw-fc-agent" data-card="agent">
              <div className="sw-fc-in">
                <div className="sw-fc-bob">
                  <span className="sw-fc-label">{t(S.cardAgent)}</span>
                  <p>{t(S.cardAgentQ)}</p>
                  <small>{t(S.cardAgentA)}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hw-beats sw-beats">
        {children}
        {BEATS.map((b, i) => (
          <div key={b.title.id} className="hw-beat hw-beat-step" data-beat>
            <span className="sol-step-n">0{i + 2}</span>
            <span className="kicker">{t(b.kicker)}</span>
            <h2 className="hw-h2">{t(b.title)}</h2>
            <p className="hw-lede">{t(b.body)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const noop = () => {}
