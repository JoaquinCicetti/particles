import { Suspense, useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { FormattedMessage, useIntl, type MessageDescriptor } from 'react-intl'
import { Link } from 'react-router'
import { Canvas } from '@react-three/fiber'
import { View } from '@react-three/drei'
import { M } from '../i18n/messages'
import { DESIGNER_PATHS, loadDesigner } from '../lib/route'
import ContactCta from '../ui/ContactCta'
import ContactDialog from '../ui/ContactDialog'
import LangPicker from '../ui/LangPicker'
import LegalLinks from '../ui/LegalLinks'
import SensorIcon from '../ui/SensorIcon'
import SiloFigure from '../ui/SiloFigure'
import GrowRoomFigure from '../ui/GrowRoomFigure'
import CuringRoomFigure from '../ui/CuringRoomFigure'
import DeviceModel from './DeviceModel'
import { deg, lerp, prefersReducedMotion, restPose, seg, useReveal, useScrubVideo, useStageProgress, win, type Pose } from './scroll'
import sensorVideo from './media/sensor-thc.mp4'
import mainPoster from './media/main.webp'
import salidasPoster from './media/salidas.webp'
import sensorPoster from './media/sensor.webp'
import './hardware.css'

/**
 * /hardware — the Growcast + device. One WebGL canvas, fixed behind the page,
 * draws the CAD model into two tracked boxes (drei View): the hero, where it
 * turns on its own, and the pinned story, where the scroll turns it, pulls it
 * apart and spins it round to the salidas. Copy follows the manual's stages
 * (§3) and capabilities (§4); the product names are the labels printed on the
 * device itself.
 */

const STEPS: { title: MessageDescriptor; body: MessageDescriptor }[] = [
  { title: M.hwStep1Title, body: M.hwStep1Body },
  { title: M.hwStep2Title, body: M.hwStep2Body },
  { title: M.hwStep3Title, body: M.hwStep3Body },
  { title: M.hwStep4Title, body: M.hwStep4Body },
]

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

const SOLUTIONS: { id: string; kicker: MessageDescriptor; title: MessageDescriptor; lede: MessageDescriptor; figure: ReactNode; path: string; cta: MessageDescriptor }[] = [
  { id: 'silos', kicker: M.silosKicker, title: M.silosTitle, lede: M.silosLede, figure: <SiloFigure />, path: DESIGNER_PATHS.silo, cta: M.silosDesignCta },
  { id: 'cultivo', kicker: M.cultivoKicker, title: M.cultivoTitle, lede: M.cultivoLede, figure: <GrowRoomFigure />, path: DESIGNER_PATHS.grow, cta: M.cultivoDesignCta },
  { id: 'maduracion', kicker: M.maduracionKicker, title: M.maduracionTitle, lede: M.maduracionLede, figure: <CuringRoomFigure />, path: DESIGNER_PATHS.curing, cta: M.maduracionDesignCta },
]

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

  // hero: turns on its own
  const heroPose = useRef<Pose>(restPose())

  // story: the scroll drives the pose and the four text windows
  const stage = useRef<HTMLElement>(null)
  const stagePose = useRef<Pose>({ ...restPose(), rotY: deg(-26), rotX: deg(12) })
  const onStage = useCallback((p: number) => {
    const s = stage.current?.style
    if (!s) return
    s.setProperty('--pct', `${(p * 100).toFixed(1)}%`)
    s.setProperty('--s1', win(p, -0.2, 0.34, 0.07).toFixed(3))
    s.setProperty('--s2', win(p, 0.27, 0.61, 0.07).toFixed(3))
    s.setProperty('--s3', win(p, 0.54, 0.86, 0.07).toFixed(3))
    s.setProperty('--s4', win(p, 0.79, 1.2, 0.07).toFixed(3))
    // front quarter → open up → swing round to the rear (salidas) → settle
    let ry: number
    if (p < 0.3) ry = lerp(-26, 10, seg(p, 0, 0.3))
    else if (p < 0.58) ry = lerp(10, 42, seg(p, 0.3, 0.58))
    else if (p < 0.8) ry = lerp(42, 205, seg(p, 0.58, 0.8))
    else ry = lerp(205, 160, seg(p, 0.8, 1))
    const pose = stagePose.current
    pose.rotY = deg(ry)
    pose.rotX = deg(lerp(12, 4, p))
    pose.explode = seg(p, 0.28, 0.5) * (1 - seg(p, 0.6, 0.74))
    pose.zoom = lerp(1, 0.82, pose.explode)
  }, [])
  useStageProgress(stage, onStage)

  // sensor: the scroll scrubs the client's turntable video
  const sensor = useRef<HTMLElement>(null)
  const { ref: video, ready: videoReady, seek } = useScrubVideo()
  const onSensor = useCallback(
    (p: number) => {
      const s = sensor.current?.style
      if (!s) return
      s.setProperty('--pct', `${(p * 100).toFixed(1)}%`)
      s.setProperty('--s1', win(p, -0.2, 0.4, 0.08).toFixed(3))
      s.setProperty('--s2', win(p, 0.32, 0.74, 0.08).toFixed(3))
      s.setProperty('--s3', win(p, 0.66, 1.2, 0.08).toFixed(3))
      if (!reduced) seek(p)
    },
    [seek, reduced],
  )
  useStageProgress(sensor, onSensor)

  return (
    <div className="hw" ref={page}>
      <Canvas
        className="hw-gl"
        eventSource={page as RefObject<HTMLElement>}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.35 }}
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
      >
        <View.Port />
      </Canvas>

      <div className="hw-body">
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
            <a href="#soluciones">{t(M.solutionsKicker)}</a>
            <a href="#contacto">{t(M.navContacto)}</a>
          </div>
          <div className="nav-right">
            <LangPicker />
            <ContactCta variant="nav" onClick={openContact} />
          </div>
        </nav>

        <header className="hw-hero">
          <div className="dot-grid hw-hero-grid" aria-hidden />
          <div className="hw-hero-inner">
            <div className="hw-hero-copy">
              <span className="kicker">{t(M.hwKicker)}</span>
              <h1 className="hw-h1">
                <FormattedMessage {...M.hwTitle} values={{ accent: (c) => <span className="accent">{c}</span> }} />
              </h1>
              <p className="hw-lede">{t(M.hwLede)}</p>
              <ul className="sol-chips hw-chips">
                <li>{t(M.hwChipOutputs)}</li>
                <li>{t(M.hwChipSensors)}</li>
                <li>{t(M.hwChipDevices)}</li>
                <li>{t(M.hwChipEthernet)}</li>
              </ul>
              <div className="hw-hero-actions">
                <ContactCta onClick={openContact} />
                <a className="hw-textlink" href="#equipos">
                  {t(M.hwSeeEquipment)}
                </a>
              </div>
            </div>

            <div className="hw-hero-stage" data-ready={modelReady}>
              <div className="hw-glow" aria-hidden />
              <img className="hw-poster" src={mainPoster} alt="" aria-hidden />
              <View className="hw-view hw-view-hero">
                <Suspense fallback={null}>
                  <DeviceModel pose={heroPose} idle={!reduced} onReady={() => setModelReady(true)} />
                </Suspense>
              </View>
              {!modelReady && <span className="metric-note hw-loading">{t(M.hwLoading)}</span>}
              <div className="metric-float hw-float hw-float-a" aria-hidden>
                <span className="metric-head">
                  <SensorIcon name="temp" />
                  <span className="metric-name">{t(M.mTempLabel)}</span>
                </span>
                <span className="metric-value">
                  24.6<span className="metric-unit">°C</span>
                </span>
              </div>
              <div className="metric-float hw-float hw-float-b" aria-hidden>
                <span className="metric-head">
                  <SensorIcon name="co2" />
                  <span className="metric-name">{t(M.mCo2Label)}</span>
                </span>
                <span className="metric-value">
                  850<span className="metric-unit">PPM</span>
                </span>
              </div>
            </div>
          </div>
        </header>

        <section className="hw-stage" ref={stage} aria-label={t(M.hwNav)}>
          <div className="hw-sticky">
            <div className="hw-steps">
              {STEPS.map((s, i) => (
                <div key={s.title.id} className="hw-step hw-fade" data-step={i + 1}>
                  <span className="sol-step-n">0{i + 1}</span>
                  <h2 className="hw-h2">{t(s.title)}</h2>
                  <p className="hw-lede">{t(s.body)}</p>
                </div>
              ))}
            </div>
            <div className="hw-stage-model">
              <div className="hw-glow" aria-hidden />
              <View className="hw-view hw-view-stage">
                <Suspense fallback={null}>
                  <DeviceModel pose={stagePose} />
                </Suspense>
              </View>
              <div className="hw-rail" aria-hidden>
                <span />
              </div>
            </div>
          </div>
        </section>

        <section className="hw-section" id="capacidades">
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
              <div className="hw-windows">
                {SENSOR.map((w, i) => (
                  <div key={w.body.id} className="hw-window hw-fade" data-step={i + 1}>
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

        <section className="hw-section" id="equipos">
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

        <section className="hw-section" id="soluciones">
          <div className="hw-wrap">
            <span className="kicker">{t(M.hwSolKicker)}</span>
            <h2 className="hw-h2 hw-h2-lg">{t(M.solutionsTitle)}</h2>
            <p className="hw-lede hw-lede-top">{t(M.solutionsBody)}</p>
            <div className="hw-grid">
              {SOLUTIONS.map((s) => (
                <article key={s.id} className="panel hw-sol" data-reveal>
                  <div className="hw-sol-fig">{s.figure}</div>
                  <span className="metric-label">{t(s.kicker)}</span>
                  <h3 className="hw-h3">{t(s.title)}</h3>
                  <p>{t(s.lede)}</p>
                  <Link className="hw-textlink" to={s.path} onPointerEnter={() => void loadDesigner()} onFocus={() => void loadDesigner()}>
                    {t(s.cta)} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hw-contact" id="contacto">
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
      </div>

      <ContactDialog open={contactOpen} onClose={closeContact} />
    </div>
  )
}
