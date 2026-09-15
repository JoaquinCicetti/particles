import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { FormattedMessage, useIntl, type MessageDescriptor } from 'react-intl'
import { Link } from 'react-router'
import { Canvas } from '@react-three/fiber'
import { M } from '../i18n/messages'
import ContactCta from '../ui/ContactCta'
import ContactDialog from '../ui/ContactDialog'
import LangPicker from '../ui/LangPicker'
import LegalLinks from '../ui/LegalLinks'
import DeviceModel from './DeviceModel'
import { prefersReducedMotion, shotAt, useReveal, useScrubVideo, useStageProgress, win, type Pose, type Shot } from './scroll'
import sensorVideo from './media/sensor-thc.mp4'
import mainPoster from './media/main.webp'
import salidasPoster from './media/salidas.webp'
import sensorPoster from './media/sensor.webp'
import './hardware.css'

/**
 * /hardware — the Growcast + device. One model, pinned for the length of the
 * story: as each window of text scrolls by, the camera orbits to the part it
 * talks about — the ports for the sensors, the antenna for the connection, the
 * salidas for control, the LEDs for the record. Copy follows the manual's
 * stages (§3) and capabilities (§4); product names are the labels printed on
 * the device.
 */

/** The story: the opening view, then one shot per stage. */
const STORY: { shot: Shot; title?: MessageDescriptor; body: MessageDescriptor }[] = [
  { shot: { rotY: -32, rotX: 12, zoom: 1, focus: 'center' }, body: M.hwLede },
  { shot: { rotY: -14, rotX: 6, zoom: 1.55, focus: 'ports' }, title: M.hwStep1Title, body: M.hwStep1Body },
  // the antenna sits front-right, so the orbit swings left to bring it round
  { shot: { rotY: -50, rotX: 20, zoom: 1.5, focus: 'antenna' }, title: M.hwStep2Title, body: M.hwStep2Body },
  { shot: { rotY: 165, rotX: 8, zoom: 1.3, focus: 'outputs' }, title: M.hwStep3Title, body: M.hwStep3Body },
  { shot: { rotY: 372, rotX: -2, zoom: 1.75, focus: 'leds' }, title: M.hwStep4Title, body: M.hwStep4Body },
]
const SHOTS = STORY.map((s) => s.shot)

const CAPS: { title: MessageDescriptor; body: MessageDescriptor }[] = [
  { title: M.hwCap1Title, body: M.hwCap1Body },
  { title: M.hwCap2Title, body: M.hwCap2Body },
  { title: M.hwCap3Title, body: M.hwCap3Body },
  { title: M.hwCap4Title, body: M.hwCap4Body },
  { title: M.hwCap5Title, body: M.hwCap5Body },
  { title: M.hwCap6Title, body: M.hwCap6Body },
]

const SENSOR: { body: MessageDescriptor; chips: MessageDescriptor[] }[] = [
  { body: M.hwSensor1, chips: [M.varTemp, M.varHum, M.varCo2] },
  { body: M.hwSensor2, chips: [M.hwSensorChipNow, M.hwSensorChipHistory, M.hwSensorChipTrends] },
  { body: M.hwSensor3, chips: [M.hwSensorChipAlerts, M.hwSensorChipDeviations, M.hwSensorChipCompare] },
]

const EQUIPMENT: { tag: MessageDescriptor; title: MessageDescriptor; body: MessageDescriptor; img: string }[] = [
  { tag: M.hwEco1Tag, title: M.hwEco1Title, body: M.hwEco1Body, img: mainPoster },
  { tag: M.hwEco2Tag, title: M.hwEco2Title, body: M.hwEco2Body, img: salidasPoster },
  { tag: M.hwEco3Tag, title: M.hwEco3Title, body: M.hwEco3Body, img: sensorPoster },
]

const SPECS = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({
  k: M[`hwSpec${i}K` as keyof typeof M] as MessageDescriptor,
  v: M[`hwSpec${i}V` as keyof typeof M] as MessageDescriptor,
}))
const FAQ = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ({
  q: M[`hwFaq${i}Q` as keyof typeof M] as MessageDescriptor,
  a: M[`hwFaq${i}A` as keyof typeof M] as MessageDescriptor,
}))

/** Window `i` of `n` is on around its shot, fading over 7% of the story either side. */
const windowAt = (p: number, i: number, n: number) => {
  const w = 1 / (n - 1)
  const a = i === 0 ? -1 : w * (i - 0.72)
  const b = i === n - 1 ? 2 : w * (i + 0.72)
  return win(p, a, b, 0.07)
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

  // the story: the scroll picks the shot and lights the matching text window
  const stage = useRef<HTMLElement>(null)
  const pose = useRef<Pose>(shotAt(SHOTS, 0))
  const onStage = useCallback((p: number) => {
    const s = stage.current?.style
    if (!s) return
    s.setProperty('--pct', `${(p * 100).toFixed(1)}%`)
    for (let i = 0; i < STORY.length; i++) s.setProperty(`--s${i}`, windowAt(p, i, STORY.length).toFixed(3))
    pose.current = shotAt(SHOTS, p)
  }, [])
  useStageProgress(stage, onStage)

  // the sensor: the scroll scrubs the client's turntable video
  const sensor = useRef<HTMLElement>(null)
  const { ref: video, ready: videoReady, seek } = useScrubVideo()
  const onSensor = useCallback(
    (p: number) => {
      const s = sensor.current?.style
      if (!s) return
      s.setProperty('--pct', `${(p * 100).toFixed(1)}%`)
      s.setProperty('--s0', win(p, -0.2, 0.4, 0.08).toFixed(3))
      s.setProperty('--s1', win(p, 0.32, 0.74, 0.08).toFixed(3))
      s.setProperty('--s2', win(p, 0.66, 1.2, 0.08).toFixed(3))
      if (!reduced) seek(p)
    },
    [seek, reduced],
  )
  useStageProgress(sensor, onSensor)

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
          <a href="#contact">{t(M.navContacto)}</a>
        </div>
        <div className="nav-right">
          <LangPicker />
          <ContactCta variant="nav" onClick={openContact} />
        </div>
      </nav>

      <section className="hw-stage hw-story" ref={stage} aria-label={t(M.hwNav)}>
        <div className="hw-sticky">
          <div className="hw-windows hw-story-copy">
            {STORY.map((s, i) => (
              <div key={s.body.id} className="hw-window hw-fade" data-step={i}>
                {i === 0 ? (
                  <>
                    <span className="kicker">{t(M.hwKicker)}</span>
                    <h1 className="hw-h1">
                      <FormattedMessage {...M.hwTitle} values={{ accent: (c) => <span className="accent">{c}</span> }} />
                    </h1>
                    <p className="hw-lede">{t(s.body)}</p>
                    <ul className="sol-chips hw-chips">
                      <li>{t(M.hwChipOutputs)}</li>
                      <li>{t(M.hwChipSensors)}</li>
                      <li>{t(M.hwChipDevices)}</li>
                      <li>{t(M.hwChipEthernet)}</li>
                    </ul>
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
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="hw-stage-model">
            <div className="hw-glow" aria-hidden />
            <Canvas
              className="hw-gl"
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.35 }}
              style={{ pointerEvents: 'none' }}
            >
              <Suspense fallback={null}>
                <DeviceModel pose={pose} onReady={() => setModelReady(true)} />
              </Suspense>
            </Canvas>
            {!modelReady && <span className="metric-note hw-loading">{t(M.hwLoading)}</span>}
            <div className="hw-rail" aria-hidden>
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="hw-section" id="capabilities">
        <div className="hw-wrap">
          <span className="kicker">{t(M.hwCapKicker)}</span>
          <h2 className="hw-h2 hw-h2-lg">{t(M.hwCapTitle)}</h2>
          <div className="hw-grid">
            {CAPS.map((c, i) => (
              <div key={c.title.id} className="panel hw-cap" data-reveal>
                <span className="metric-label">4.{i + 1}</span>
                <h3 className="hw-h3">{t(c.title)}</h3>
                <p>{t(c.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hw-stage hw-stage-sensor" ref={sensor} id="sensor" aria-label={t(M.hwSensorTitle)}>
        <div className="hw-sticky">
          <div className="hw-sensor-media">
            <div className="hw-glow" aria-hidden />
            <div className="hw-video-box" data-ready={videoReady && !reduced}>
              <img className="hw-video-poster" src={sensorPoster} alt="" />
              {!reduced && <video ref={video} className="hw-video" src={sensorVideo} muted playsInline preload="auto" />}
            </div>
            <div className="hw-rail" aria-hidden>
              <span />
            </div>
          </div>
          <div className="hw-sensor-copy">
            <span className="kicker">{t(M.hwSensorKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(M.hwSensorTitle)}</h2>
            <div className="hw-windows hw-sensor-windows">
              {SENSOR.map((w, i) => (
                <div key={w.body.id} className="hw-window hw-fade" data-step={i}>
                  <p className="hw-lede">{t(w.body)}</p>
                  <ul className="sol-chips">
                    {w.chips.map((c) => (
                      <li key={c.id}>{t(c)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <span className="metric-note hw-hint">{t(M.hint)}</span>
          </div>
        </div>
      </section>

      <section className="hw-section" id="equipment">
        <div className="hw-wrap">
          <div className="hw-section-head">
            <div>
              <span className="kicker">{t(M.hwEcoKicker)}</span>
              <h2 className="hw-h2 hw-h2-lg">{t(M.hwEcoTitle)}</h2>
            </div>
            <p className="hw-lede hw-lede-sm">{t(M.hwEcoBody)}</p>
          </div>
          <div className="hw-grid">
            {EQUIPMENT.map((e) => (
              <article key={e.title.id} className="hw-card" data-reveal>
                <div className="hw-card-img">
                  <img src={e.img} alt="" loading="lazy" />
                </div>
                <span className="metric-label">{t(e.tag)}</span>
                <h3 className="hw-h3">{t(e.title)}</h3>
                <p>{t(e.body)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hw-section" id="specs">
        <div className="hw-wrap hw-specs-wrap">
          <div>
            <span className="kicker">{t(M.hwSpecKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(M.hwSpecTitle)}</h2>
            <p className="hw-lede">{t(M.hwSpecLede)}</p>
            <span className="metric-note hw-draft">{t(M.hwDraftNote)}</span>
          </div>
          <dl className="hw-specs">
            {SPECS.map((r) => (
              <div key={r.k.id} className="hw-spec" data-reveal>
                <dt>{t(r.k)}</dt>
                <dd>{t(r.v)}</dd>
              </div>
            ))}
          </dl>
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
        <div className="dot-grid hw-contact-grid" aria-hidden />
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
