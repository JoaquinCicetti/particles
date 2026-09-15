import { useEffect, useRef } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'
import { scrollState } from '../lib/scroll'
import { fadeWindow, lerp, smoothstep } from '../lib/math'
import { createRandom } from '../lib/random'
import { M } from '../i18n/messages'
import SideNav from './SideNav'
import ContactCta from './ContactCta'
import LangPicker from './LangPicker'
import SensorIcon from './SensorIcon'
import { onAnchorClick } from './nav'
import { ringLayout, type Box } from './metricRing'

// sensor chips, in ring order: clockwise from the top. pH and pressure are
// `wide`: a phone never shows them (the stylesheet hides them), and a screen
// where six cards do not fit around the vortex drops them too (see layout).
const METRICS = [
  { icon: 'temp', label: M.mTempLabel, value: '18.4', unit: '°C', wide: false },
  { icon: 'hum', label: M.mHumLabel, value: '61.2', unit: '%HR', wide: false },
  { icon: 'co2', label: M.mCo2Label, value: '412', unit: 'PPM', wide: false },
  { icon: 'ec', label: M.mEcLabel, value: '1.9', unit: 'mS/cm', wide: false },
  { icon: 'ph', label: M.mPhLabel, value: '6.3', unit: 'pH', wide: true },
  { icon: 'press', label: M.mPressLabel, value: '1.2', unit: 'bar', wide: true },
] as const
// hold the chips back until the particle wall is building behind them — the
// dense field is what gives the type enough contrast to read
const METRIC_WINDOW: [number, number] = [0.28, 0.6]
/** each chip arrives this much scroll after the one before it, around the ring */
const STAGGER = 0.03
/**
 * The float, in px: the whole ring rises RISE through its window and each chip
 * bobs by BOB. Both are part of the clearance the layout keeps from the nav and
 * the bottom chrome, so a chip can never float under either. The rise is shared,
 * so the cards never move relative to each other beyond two bobs.
 */
const RISE = 24
const BOB = 4
const GAP = 20

/** sparkline box, in its own user units */
const SPARK: [number, number] = [72, 30]

/**
 * One short trace per chip — a bounded random walk plotted into the SPARK box,
 * as both a line and the area under it. Seeded off the clock rather than
 * Math.random() to stay with the codebase's seeded-PRNG convention.
 */
const METRIC_SPARK = (() => {
  const rnd = createRandom((Date.now() & 0xffff) | 1)
  const N = 13
  const [SW, SH] = SPARK
  return METRICS.map(() => {
    let v = 0.35 + rnd() * 0.3
    const pts: string[] = []
    for (let i = 0; i < N; i++) {
      v = Math.min(0.88, Math.max(0.12, v + (rnd() - 0.44) * 0.32))
      pts.push(`${((i / (N - 1)) * SW).toFixed(1)},${((1 - v) * SH).toFixed(1)}`)
    }
    const line = pts.join(' ')
    return { line, area: `M0 ${SH} L ${line} L ${SW} ${SH} Z` }
  })
})()

const PHASE_AT = [0, 0.16, 0.32, 0.5, 0.62, 0.88] as const
const PHASE_MSG = [M.phase1, M.phase2, M.phase3, M.phase4, M.phase5, M.phase6] as const

type Props = { onContact: () => void; onMenu: () => void; menuOpen: boolean }

export default function Overlay({ onContact, onMenu, menuOpen }: Props) {
  const intl = useIntl()
  const root = useRef<HTMLDivElement>(null)

  // localized phase labels, kept in a ref so the rAF loop reads the current
  // language without re-binding the animation each render
  const phasesRef = useRef<Array<[number, string]>>([])
  useEffect(() => {
    phasesRef.current = PHASE_AT.map((at, i) => [at, intl.formatMessage(PHASE_MSG[i])])
  }, [intl])

  useEffect(() => {
    const el = root.current
    if (!el) return
    const q = <T extends HTMLElement>(sel: string) => Array.from(el.querySelectorAll<T>(sel))

    const hero = el.querySelector<HTMLElement>('[data-hero]')
    const hint = el.querySelector<HTMLElement>('[data-hint]')
    const sections = q<HTMLElement>('[data-window]')
    const cards = q<HTMLElement>('[data-metric]')
    const railFill = el.querySelector<HTMLElement>('[data-rail-fill]')
    const railDot = el.querySelector<HTMLElement>('[data-rail-dot]')
    const phaseEl = el.querySelector<HTMLElement>('[data-phase]')
    const nav = el.querySelector<HTMLElement>('.nav')
    const sidenav = el.querySelector<HTMLElement>('.sidenav')
    const still = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    const windowOf = (s: HTMLElement) => (s.dataset.window ?? '0,1').split(',').map(Number)
    // the captions on screen while the chips are — really on screen, not just
    // fading out as the first chip starts to fade in
    const captions = sections.filter((s) => {
      const [a, b] = windowOf(s)
      return Math.min(b, METRIC_WINDOW[1]) - Math.max(a, METRIC_WINDOW[0]) > 0.05
    })

    /**
     * Where each shown chip rests, recomputed whenever the viewport or a card
     * changes size (a breakpoint, a font swap, a language with longer labels).
     */
    let ring: Array<{ el: HTMLElement; x: number; y: number; tx: number; ty: number; delay: number }> = []
    let lastW = 0
    let minH = 0
    let lastSig = ''
    const layout = () => {
      const W = el.clientWidth
      const Hnow = el.clientHeight
      /**
       * A phone's toolbar grows and shrinks the viewport as the page scrolls,
       * and laying the ring out again each time made the chips jump mid-scroll.
       * So the ring keeps the shortest height seen at this width: everything
       * anchored to the bottom (the captions, the phase label) can then only
       * move further down than the layout assumed — away from the chips.
       */
      // a new width (a rotated phone) earns a fresh look at full-size cards
      if (W !== lastW) el.classList.remove('metric-compact')
      minH = W === lastW ? Math.min(minH, Hnow) : Hnow
      lastW = W
      const H = minH
      const dh = Hnow - H
      const sig = [W, H, ...cards.map((c) => `${c.offsetWidth}x${c.offsetHeight}`), ...captions.map((s) => s.offsetHeight)].join()
      if (sig === lastSig) return
      lastSig = sig
      const rect = (x: Element | null) => {
        const r = x?.getBoundingClientRect()
        return r && r.width > 0 ? r : null
      }
      const clear = 12 + RISE / 2 + BOB
      // offsets, not a rect: the nav slides in on start, and a transform
      // mid-slide would misplace the whole ring
      const navBottom = (nav ? nav.offsetTop + nav.offsetHeight : 0) + clear
      const phaseTop = (phaseEl ? phaseEl.offsetTop - dh : H) - clear
      // Offsets, not rects: each caption where it rests, whatever its drift is
      // doing right now. A rect only saw wherever the block happened to be —
      // 28px low at the top of the page — and a phone's floor set from that
      // let the bottom chip onto the copy as it rose.
      const captionBoxes = captions.map((s) => ({
        x: s.offsetLeft,
        y: s.offsetTop - dh,
        w: s.offsetWidth,
        h: s.offsetHeight,
      }))
      const sideRect = rect(sidenav)
      // the index and the rail beside it, out to the edge; centred vertically,
      // so it sits half of dh lower than it would at H
      const side: Box | null = sideRect && {
        x: sideRect.left,
        y: sideRect.top - dh / 2,
        w: W - sideRect.left,
        h: sideRect.height,
      }
      const phone = window.matchMedia('(max-width: 720px)').matches
      const pad = Math.max(12, W * 0.03)
      // two cards side by side on a phone have ~20px between them in all
      const gap = Math.min(GAP, W * 0.03)
      /**
       * `floor`: whether a caption as wide as the screen (a phone's) is a floor
       * the ring stays above, or only something to avoid. A narrower caption is
       * always only avoided — as a floor, a portrait tablet's 62 % caption left
       * no row that cleared the side index.
       */
      const fit = (set: HTMLElement[], floor: boolean, hole: boolean, air: number) => {
        let bottom = phaseTop
        const avoid: Box[] = []
        for (const b of captionBoxes)
          // a floor sits under the caption's highest point: it drifts up 28px
          // through its window, right over the bottom card of a phone's diamond
          if (floor && b.w > W * 0.8) bottom = Math.min(bottom, b.y - 28 - clear)
          // an avoided caption keeps its resting top — the card beside it has
          // faded by the time the copy rises — which is what the desktop ring
          // was tuned on
          else avoid.push({ ...b, h: b.h + 28 })
        return {
          set,
          floor,
          ...ringLayout({
            view: { w: W, h: H },
            sizes: set.map((c) => ({ w: c.offsetWidth, h: c.offsetHeight })),
            safe: { top: navBottom + air, bottom, left: pad, right: W - pad },
            reach: side ? side.x - gap : W - pad,
            block: side ? [side] : [],
            avoid,
            gap,
            // A phone has no room to spare: its diamond stands as tall as it
            // can around the exact centre. Anywhere larger the cards gather in
            // close around the vortex, which keeps a wider hole: the dark core
            // it spins around is ~11 % × 18 % of a desktop screen.
            core: !hole ? undefined : phone ? { w: 0.04, h: 0.04 } : { w: 0.16, h: 0.24 },
            scales: phone ? [1] : [0.5, 0.6, 0.7, 0.8, 0.9, 1],
            tall: phone,
          }),
        }
      }
      /**
       * In order of what to give up first: a clean ring above a phone's
       * caption; the same ring over the exact centre of the vortex; the extra
       * 12px under the nav (the top card rising toward the nav's rule reads as
       * bumping into it, but a 360×580 phone needs them to fit a diamond at
       * all); and only then a ring reaching past the caption, with a card
       * behind the copy.
       */
      const tries: Array<[floor: boolean, hole: boolean, air: number]> = [
        [true, true, 12],
        [true, false, 12],
        [true, false, 0],
        [false, true, 12],
      ]
      const fitBest = (set: HTMLElement[]) => {
        let best = fit(set, ...tries[0])
        for (const t of tries.slice(1)) {
          if (best.hard === 0) break
          const next = fit(set, ...t)
          if (next.hard < best.hard) best = next
        }
        return best
      }
      const shown = cards.filter((c) => c.offsetWidth > 0)
      // on a phone temperature takes co2's slot, the bottom of the diamond,
      // instead of sitting up under the nav
      if (phone) {
        const temp = shown.findIndex((el) => el.dataset.metric === 'temp')
        const co2 = shown.findIndex((el) => el.dataset.metric === 'co2')
        if (temp >= 0 && co2 >= 0) [shown[temp], shown[co2]] = [shown[co2], shown[temp]]
      }
      const narrow = shown.filter((c) => !c.classList.contains('metric-wide'))
      // six make a circle when they fit around the vortex; otherwise the core
      // four make a diamond
      const full = fitBest(shown)
      const four = narrow.length < shown.length ? fitBest(narrow) : full
      const pick = full.hard === 0 || full.hard < four.hard ? full : four
      // A phone too short for a diamond above its caption (a 360×640, an
      // iPhone SE) gets smaller cards — icon and reading on one line — before
      // any card goes behind the copy. The height only ever shrinks at one
      // width, so the cards never grow back mid-scroll.
      if (phone && !pick.floor && !el.classList.contains('metric-compact')) {
        el.classList.add('metric-compact')
        lastSig = ''
        layout()
        return
      }
      for (const c of cards)
        if (!pick.set.includes(c)) {
          c.style.visibility = 'hidden'
          c.style.opacity = '0'
        }
      const prev = new Map(ring.map((r) => [r.el, r]))
      ring = pick.set.map((c, k) => {
        const { x, y } = pick.boxes[k]
        const was = prev.get(c)
        return { el: c, tx: x, ty: y, x: was?.x ?? x, y: was?.y ?? y, delay: k * STAGGER }
      })
    }
    const ro = new ResizeObserver(layout)
    ro.observe(el)
    cards.forEach((c) => ro.observe(c))

    let raf = 0
    let lastPhase = ''
    let last = 0
    // locally smoothed "past the story" and whole-page fractions (the story's
    // own `smooth` is advanced by CameraRig; these only matter to the DOM)
    let over = 0
    let page = 0

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      const k = 1 - Math.exp(-dt * 4)
      over += (scrollState.over - over) * k
      page += (scrollState.page - page) * k
      const p = scrollState.smooth
      // story chrome fades as the solutions slide over the finale
      const stay = 1 - smoothstep(0.05, 0.4, over)

      if (hero) {
        const o = 1 - smoothstep(0.05, 0.13, p)
        hero.style.opacity = String(o)
        hero.style.transform = `translateY(${-smoothstep(0.05, 0.13, p) * 48}px)`
        hero.style.visibility = o < 0.01 ? 'hidden' : 'visible'
      }
      if (hint) hint.style.opacity = String(1 - smoothstep(0.01, 0.05, p))

      for (const s of sections) {
        const [a, b] = windowOf(s)
        const o = fadeWindow(p, a, b, 0.22)
        const t = Math.min(1, Math.max(0, (p - a) / (b - a)))
        s.style.opacity = String(o)
        s.style.transform = `translateY(${lerp(28, -28, t)}px)`
        s.style.visibility = o < 0.01 ? 'hidden' : 'visible'
      }

      const [a0, b] = METRIC_WINDOW
      const rise = still ? 0 : lerp(RISE / 2, -RISE / 2, Math.min(1, Math.max(0, (p - a0) / (b - a0))))
      // a re-layout (a rotated phone, a font swap) glides the chips over
      // instead of snapping them
      const glide = 1 - Math.exp(-dt * 6)
      ring.forEach((r, i) => {
        const o = fadeWindow(p, a0 + r.delay, b, 0.22)
        const c = r.el
        if (o < 0.01) {
          r.x = r.tx
          r.y = r.ty
          if (c.style.visibility !== 'hidden') {
            c.style.visibility = 'hidden'
            c.style.opacity = '0'
          }
          return
        }
        r.x += (r.tx - r.x) * glide
        r.y += (r.ty - r.y) * glide
        const bob = still ? 0 : Math.sin(now * 0.0012 * (0.8 + 0.07 * i) + i * 1.9) * BOB
        c.style.visibility = 'visible'
        c.style.opacity = String(o)
        c.style.transform = `translate3d(${r.x}px, ${r.y + rise + bob}px, 0) scale(${0.94 + 0.06 * o})`
      })

      // the rail is a map of the whole page (story + solutions)
      if (railFill) railFill.style.transform = `scaleY(${page})`
      if (railDot) railDot.style.transform = `translateY(${page * 38}vh)`

      if (phaseEl) {
        const phases = phasesRef.current
        let label = phases[0]?.[1] ?? ''
        for (const [at, text] of phases) if (p >= at) label = text
        if (label !== lastPhase) {
          lastPhase = label
          phaseEl.textContent = label
        }
        // the side index takes over as narrator once the solutions are up
        phaseEl.style.opacity = String(stay)
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <div className="overlay" ref={root}>
      <nav className="nav">
        <a className="brand" href="#top" onClick={onAnchorClick} aria-label={intl.formatMessage(M.brandAria)}>
          <span className="brand-mark" aria-hidden />
          <span className="wordmark">Growcast</span>
        </a>
        <div className="nav-right">
          <LangPicker />
          <ContactCta variant="nav" onClick={onContact} />
          <button
            type="button"
            className="nav-menu"
            onClick={onMenu}
            aria-label={intl.formatMessage(M.navMenu)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            <span className="nav-menu-lines" aria-hidden>
              <i />
              <i />
            </span>
            <span>
              <FormattedMessage {...M.navMenu} />
            </span>
          </button>
        </div>
      </nav>

      <header className="hero" data-hero>
        <span className="kicker">
          <FormattedMessage {...M.heroKicker} />
        </span>
        <h1>
          <FormattedMessage
            {...M.heroTitle}
            values={{ br: () => <br />, accent: (c) => <span className="accent">{c}</span> }}
          />
        </h1>
        <p>
          <FormattedMessage {...M.heroBody} />
        </p>
      </header>

      <section className="block" data-window="0.16,0.3">
        <span className="kicker">
          <FormattedMessage {...M.sensorsKicker} />
        </span>
        <h2>
          <FormattedMessage {...M.sensorsTitle} />
        </h2>
        <p>
          <FormattedMessage {...M.sensorsBody} />
        </p>
      </section>

      {/* each chip is a little instrument: what it measures, the reading, and
          the trace behind it. Icon + number alone read as a loose tag. */}
      {METRICS.map((m, i) => (
        <div key={m.icon} className={m.wide ? 'metric metric-wide' : 'metric'} data-metric={m.icon}>
          <div className="metric-float">
            <span className="metric-head">
              <SensorIcon name={m.icon} />
              <span className="metric-name">{intl.formatMessage(m.label)}</span>
            </span>
            <span className="metric-read">
              <span className="metric-value">
                {m.value}
                <span className="metric-unit">{m.unit}</span>
              </span>
              <svg className="metric-spark" viewBox={`0 0 ${SPARK[0]} ${SPARK[1]}`} aria-hidden>
                <g className="metric-spark-grid">
                  {[0.25, 0.5, 0.75].map((f) => (
                    <path key={`h${f}`} d={`M0 ${SPARK[1] * f} H${SPARK[0]}`} />
                  ))}
                  {[0.25, 0.5, 0.75].map((f) => (
                    <path key={`v${f}`} d={`M${SPARK[0] * f} 0 V${SPARK[1]}`} />
                  ))}
                </g>
                <path className="metric-spark-area" d={METRIC_SPARK[i].area} />
                <polyline className="metric-spark-line" points={METRIC_SPARK[i].line} />
              </svg>
            </span>
          </div>
        </div>
      ))}

      <section className="block" data-window="0.5,0.6">
        <span className="kicker">
          <FormattedMessage {...M.dataKicker} />
        </span>
        <h2>
          <FormattedMessage {...M.dataTitle} />
        </h2>
        <p>
          <FormattedMessage {...M.dataBody} />
        </p>
      </section>

      <section className="block" data-window="0.64,0.85">
        <span className="kicker">
          <FormattedMessage {...M.convergeKicker} />
        </span>
        <h2>
          <FormattedMessage {...M.convergeTitle} />
        </h2>
        <p>
          <FormattedMessage {...M.convergeBody} />
        </p>
      </section>

      <div className="hint" data-hint>
        <span className="hint-label">
          <FormattedMessage {...M.hint} />
        </span>
        {/* a mouse with a falling wheel, not a bare rule — the old 1px
            gradient line read as a divider rather than as an invitation */}
        <span className="hint-icon" aria-hidden>
          <svg className="hint-mouse" viewBox="0 0 24 38">
            <rect x="1.2" y="1.2" width="21.6" height="35.6" rx="10.8" />
            <circle className="hint-wheel" cx="12" cy="10.5" r="2.3" />
          </svg>
          <svg className="hint-chevron" viewBox="0 0 24 13">
            <path d="M3.4 3 L12 10.2 L20.6 3" />
          </svg>
        </span>
      </div>

      <SideNav />

      <div className="rail" aria-hidden>
        <div className="rail-track">
          <div className="rail-fill" data-rail-fill />
          <div className="rail-dot" data-rail-dot />
        </div>
      </div>

      <div className="phase" data-phase aria-hidden>
        {intl.formatMessage(M.phase1)}
      </div>

      <div className="grain" aria-hidden />
    </div>
  )
}
