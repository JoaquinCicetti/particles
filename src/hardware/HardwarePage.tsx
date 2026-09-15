import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { FormattedMessage, useIntl, type MessageDescriptor } from 'react-intl'
import { Link } from 'react-router'
import { Canvas } from '@react-three/fiber'
import { M } from '../i18n/messages'
import { SOFTWARE_PATH } from '../lib/route'
import ContactCta from '../ui/ContactCta'
import ContactDialog from '../ui/ContactDialog'
import LangPicker from '../ui/LangPicker'
import LegalLinks from '../ui/LegalLinks'
import DeviceModel from './DeviceModel'
import IndustrialFigure from './IndustrialFigure'
import SystemFigure from './SystemFigure'
import { HwIcon, type HwIconKey } from './icons'
import { alphaVideo, beatIndexAt, lightBeats, prefersReducedMotion, shotAt, useReveal, useScrubVideo, useStageProgress, type Pose, type Shot } from './scroll'
import sensorWebm from './media/sensor.webm'
import sensorHevc from './media/sensor.mp4'
import sensorPoster from './media/sensor.webp'
import controlWebm from './media/control.webm'
import controlHevc from './media/control.mp4'
import controlPoster from './media/control.webp'
import './hardware.css'

// the turntables, keyed off their ground so the module floats on the glass
const sensorVideo = alphaVideo(sensorWebm, sensorHevc)
const controlVideo = alphaVideo(controlWebm, controlHevc)

/**
 * /hardware — the three families of Growcast hardware, each on a pinned stage
 * the copy scrolls past in beats:
 *   01 the Growcast + device — the CAD model, the camera orbiting to the part
 *      each beat talks about (ports, antenna, salidas, LEDs, expansion);
 *   02 the sensor modules — the client's turntable, scrubbed by scroll;
 *   03 the control modules — the SALIDAS turntable, scrubbed by scroll.
 * Copy comes from the labels printed on the devices, the client's spec table
 * and the manual (§3, §4).
 */

/** A chip: a label printed on the device (the same in every language) or a translated one. */
type Chip = string | MessageDescriptor

/** The story: the opening view, one shot per part, then the spec sheet. The device always fits its frame: zooms stay near 1. */
const STORY: { shot: Shot; title?: MessageDescriptor; body: MessageDescriptor; chips?: Chip[]; specs?: true }[] = [
  { shot: { rotY: -32, rotX: 12, zoom: 0.85, focus: 'center' }, body: M.hwLede },
  { shot: { rotY: -14, rotX: 6, zoom: 0.95, focus: 'ports' }, title: M.hwStep1Title, body: M.hwStep1Body, chips: ['SENSORES', 'DISPOSITIVOS', 'RJ45'] },
  // the antenna sits front-right, so the orbit swings left to bring it round
  { shot: { rotY: -50, rotX: 20, zoom: 0.95, focus: 'antenna' }, title: M.hwStep2Title, body: M.hwStep2Body, chips: ['Wi‑Fi', M.hwChipAntenna, 'NUBE'] },
  { shot: { rotY: 165, rotX: 8, zoom: 0.9, focus: 'outputs' }, title: M.hwStep3Title, body: M.hwStep3Body, chips: ['SALIDA 1 · 2 · 3', '10 A', M.hwSpec10V] },
  { shot: { rotY: 372, rotX: -2, zoom: 0.92, focus: 'leds' }, title: M.hwStep4Title, body: M.hwStep4Body, chips: ['ON', 'ESTADO', 'NUBE', 'ERROR'] },
  // back round to the opening three-quarter view for the whole unit
  { shot: { rotY: 328, rotX: 12, zoom: 0.85, focus: 'center' }, title: M.hwStep5Title, body: M.hwStep5Body, chips: [M.hwChipExtender, M.hwSensorTitle, M.hwCtrlTitle] },
  // the spec sheet, with the unit seen a little more from above
  { shot: { rotY: 300, rotX: 22, zoom: 0.8, focus: 'center' }, title: M.hwSpecTitle, body: M.hwSpecLede, specs: true },
]
const SHOTS = STORY.map((s) => s.shot)

type Beat = { body: MessageDescriptor; chips: Chip[] }

/** the places Growcast is installed (the manual's §5), each with its glyph */
const SECTORS: { icon: HwIconKey; label: MessageDescriptor }[] = [
  { icon: 'silo', label: M.hwIndChip1 },
  { icon: 'dairy', label: M.hwIndChip2 },
  { icon: 'cheese', label: M.hwIndChip3 },
  { icon: 'irrigation', label: M.hwIndChip4 },
]

/** The sensor modules: one body, the variables it comes in (the manual's list), and what the platform does with the readings. */
const SENSOR: Beat[] = [
  { body: M.hwSensor1, chips: [M.varCo2, M.varTemp, M.varHum, M.hwVarSoil, M.hwVarPressure, M.hwVarEc, M.varPh] },
  { body: M.hwSensor2, chips: [M.hwSensorChipNow, M.hwSensorChipHistory, M.hwSensorChipTrends] },
  { body: M.hwSensor3, chips: [M.hwSensorChipAlerts, M.hwSensorChipDeviations, M.hwSensorChipCompare] },
]

/** The control modules: what is on the box (its labels), how the outputs are driven (§4.3), what is kept (§4.4). */
const CONTROL: Beat[] = [
  { body: M.hwCtrl1, chips: [M.hwCtrlChipOutputs, M.hwCtrlChipLeds, M.hwCtrlChipInput] },
  { body: M.hwCtrl2, chips: [M.hwCtrlChipReadings, M.hwCtrlChipSchedules, M.hwCtrlChipIntervals] },
  { body: M.hwCtrl3, chips: [M.hwCtrlChipState, M.hwCtrlChipHistory, M.hwCtrlChipPeriods] },
]

const SPECS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ({
  k: M[`hwSpec${i}K` as keyof typeof M] as MessageDescriptor,
  v: M[`hwSpec${i}V` as keyof typeof M] as MessageDescriptor,
}))
const FAQ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ({
  q: M[`hwFaq${i}Q` as keyof typeof M] as MessageDescriptor,
  a: M[`hwFaq${i}A` as keyof typeof M] as MessageDescriptor,
}))

/** A row of chips: device labels as they are, the rest translated. */
function Chips({ chips, className = 'sol-chips' }: { chips: Chip[]; className?: string }) {
  const t = useIntl().formatMessage
  return (
    <ul className={className}>
      {chips.map((c) => (
        <li key={typeof c === 'string' ? c : c.id}>{typeof c === 'string' ? c : t(c)}</li>
      ))}
    </ul>
  )
}

/**
 * A module family on a pinned stage: the client's turntable render, scrubbed
 * by the scroll, beside a heading and three beats. The frame is square unless
 * told otherwise; `flip` puts the media on the left.
 */
function ModuleStage({
  id,
  kicker,
  title,
  video,
  poster,
  beats,
  portrait,
  flip,
  reduced,
}: {
  id: string
  kicker: MessageDescriptor
  title: MessageDescriptor
  video: string
  poster: string
  beats: Beat[]
  portrait?: boolean
  flip?: boolean
  reduced: boolean
}) {
  const t = useIntl().formatMessage
  const stage = useRef<HTMLElement>(null)
  const { ref: videoRef, ready, seek } = useScrubVideo()
  const onTick = useCallback(
    (p: number) => {
      const el = stage.current
      if (!el) return
      lightBeats(el)
      if (!reduced) seek(p)
    },
    [seek, reduced],
  )
  useStageProgress(stage, onTick)
  return (
    <section className={flip ? 'hw-stage is-flip' : 'hw-stage'} ref={stage} id={id} aria-label={t(title)}>
      <div className="hw-pin">
        <div className="hw-frame">
          <div className="hw-glow" aria-hidden />
          <div className={portrait ? 'hw-video-box is-portrait' : 'hw-video-box'} data-ready={ready && !reduced}>
            <img className="hw-video-poster" src={poster} alt="" />
            {!reduced && <video ref={videoRef} className="hw-video" src={video} muted playsInline preload="auto" />}
          </div>
        </div>
      </div>
      <div className="hw-beats hw-module-beats">
        <div className="hw-beats-head">
          <span className="kicker">{t(kicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(title)}</h2>
        </div>
        {beats.map((w, i) => (
          <div key={w.body.id} className="hw-beat hw-beat-step" data-beat>
            <span className="sol-step-n">0{i + 1}</span>
            <p className="hw-lede">{t(w.body)}</p>
            <Chips chips={w.chips} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default function HardwarePage() {
  const intl = useIntl()
  const t = intl.formatMessage
  const page = useRef<HTMLDivElement>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [reduced] = useState(prefersReducedMotion)
  const [modelReady, setModelReady] = useState(false)
  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  useEffect(() => {
    const prev = document.title
    document.title = t(M.hwDocTitle)
    return () => {
      document.title = prev
    }
  }, [t])
  useReveal(page)

  // the story: the shot follows the beat in front of the reader, so shot i is
  // reached exactly as beat i comes level, whatever the beats' heights
  const stage = useRef<HTMLElement>(null)
  const pose = useRef<Pose>(shotAt(SHOTS, 0))
  const onStage = useCallback(() => {
    const el = stage.current
    if (!el) return
    lightBeats(el)
    pose.current = shotAt(SHOTS, beatIndexAt(el) / (SHOTS.length - 1))
  }, [])
  useStageProgress(stage, onStage)

  return (
    <div className="hw" ref={page}>
      <nav className="hw-nav">
        <Link className="brand" to="/" aria-label={t(M.brandAria)}>
          <span className="brand-mark" aria-hidden />
          <span className="wordmark">Growcast</span>
        </Link>
        <div className="hw-nav-links">
          <Link to="/">{t(M.navInicio)}</Link>
          <span className="is-active" aria-current="page">
            <i aria-hidden />
            {t(M.hwNav)}
          </span>
          <Link to={SOFTWARE_PATH}>{t(M.swNav)}</Link>
          <a href="#contact">{t(M.navContacto)}</a>
        </div>
        <div className="nav-right">
          <LangPicker />
          <ContactCta variant="nav" onClick={openContact} />
        </div>
      </nav>

      <section className="hw-stage hw-story" ref={stage} aria-label={t(M.hwNav)}>
        <div className="hw-pin">
          <div className="hw-frame">
            <div className="hw-glow" aria-hidden />
            {/* our own box: the Canvas's wrapper sets its own inline width and height */}
            <div className="hw-gl">
              <Canvas
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.35 }}
                style={{ pointerEvents: 'none' }}
              >
                <Suspense fallback={null}>
                  <DeviceModel pose={pose} onReady={() => setModelReady(true)} />
                </Suspense>
              </Canvas>
            </div>
            {!modelReady && <span className="metric-note hw-loading">{t(M.hwLoading)}</span>}
          </div>
        </div>
        <div className="hw-beats">
          {STORY.map((s, i) => (
            <div key={s.body.id} className={i === 0 ? 'hw-beat' : 'hw-beat hw-beat-step'} data-beat>
              {i === 0 ? (
                <>
                  <span className="kicker">{t(M.hwKicker)}</span>
                  <h1 className="hw-h1">
                    <FormattedMessage {...M.hwTitle} values={{ accent: (c) => <span className="accent">{c}</span> }} />
                  </h1>
                  <p className="hw-lede">{t(s.body)}</p>
                  <Chips className="sol-chips hw-chips" chips={[M.hwChipOutputs, M.hwChipSensors, M.hwChipDevices, M.hwChipWifi]} />
                  <div className="hw-hero-actions">
                    <ContactCta onClick={openContact} />
                    <span className="metric-note">{t(M.hint)}</span>
                  </div>
                </>
              ) : (
                <>
                  <span className="sol-step-n">0{i}</span>
                  <h2 className="hw-h2">{s.title && t(s.title)}</h2>
                  <p className="hw-lede">{t(s.body)}</p>
                  {s.chips && <Chips chips={s.chips} />}
                  {s.specs && (
                    <dl className="hw-specs">
                      {SPECS.map((r) => (
                        <div key={r.k.id} className="hw-spec">
                          <dt>{t(r.k)}</dt>
                          <dd>{t(r.v)}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <ModuleStage
        id="sensors"
        kicker={M.hwSensorKicker}
        title={M.hwSensorTitle}
        video={sensorVideo}
        poster={sensorPoster}
        beats={SENSOR}
        portrait
        flip
        reduced={reduced}
      />

      <ModuleStage
        id="control"
        kicker={M.hwCtrlKicker}
        title={M.hwCtrlTitle}
        video={controlVideo}
        poster={controlPoster}
        beats={CONTROL}
        reduced={reduced}
      />

      <section className="hw-section" id="installations">
        <div className="hw-wrap">
          <span className="kicker">{t(M.hwInstKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.hwInstTitle)}</h2>
          <p className="hw-lede">{t(M.hwInstBody)}</p>

          {/* how the families connect, in the client's line art */}
          <div className="panel hw-fig-panel" data-reveal>
            <div className="hw-fig-head">
              <span className="metric-label">{t(M.solFigureTag)}</span>
              <span className="metric-note">{t(M.hwSysNet)} · {t(M.hwSysRj45)}</span>
            </div>
            <SystemFigure />
          </div>

          {/* the industrial case: the site, the board, and where it goes */}
          <div className="panel hw-industrial" data-reveal>
            <div className="hw-industrial-copy">
              <span className="metric-label">
                <HwIcon name="board" /> {t(M.hwIndFigBoard)}
              </span>
              <h3 className="hw-h2">{t(M.hwIndTitle)}</h3>
              <p className="hw-lede">{t(M.hwIndLede)}</p>
              <p>{t(M.hwIndBody)}</p>
              <ul className="sol-chips hw-chips-ico">
                {SECTORS.map((s) => (
                  <li key={s.icon}>
                    <HwIcon name={s.icon} />
                    {t(s.label)}
                  </li>
                ))}
              </ul>
              <ContactCta onClick={openContact} />
            </div>
            <div className="hw-industrial-fig">
              <IndustrialFigure />
            </div>
          </div>
        </div>
      </section>

      <section className="hw-section" id="faq">
        <div className="hw-wrap hw-faq-wrap">
          <span className="kicker">{t(M.hwFaqKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.hwFaqTitle)}</h2>
          <span className="metric-note hw-draft">{t(M.hwFaqNote)}</span>
          <div className="hw-faq">
            {FAQ.map((f) => (
              <details key={f.q.id}>
                <summary>
                  <span>{t(f.q)}</span>
                  <i aria-hidden>+</i>
                </summary>
                <p>{t(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="hw-contact" id="contact">
        <div className="hw-contact-inner">
          <span className="kicker">{t(M.contactKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.contactTitle)}</h2>
          <p className="hw-lede">{t(M.contactBody)}</p>
          <ContactCta onClick={openContact} />
          <span className="metric-note">{t(M.contactLocation)}</span>
        </div>
      </section>

      <footer className="hw-footer">
        <LegalLinks />
        <span className="finale-fine">{t(M.finaleFine)}</span>
      </footer>

      <ContactDialog open={contactOpen} onClose={closeContact} />
    </div>
  )
}
