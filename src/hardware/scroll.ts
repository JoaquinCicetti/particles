import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

/**
 * Scroll-driven stages for the hardware page. A stage is a tall section with a
 * sticky 100vh child: `p` runs 0 → 1 while the sticky child is pinned. The
 * curves are the ones from the Claude Design mock.
 */

/** A part of the device the camera can centre on (see DeviceModel). */
export type Focus = 'center' | 'ports' | 'antenna' | 'outputs' | 'leds'

/** What the scroll asks of the 3D device: an orbit, a zoom and a part to centre. */
export type Pose = {
  /** degrees about Y: 0 shows the front (LEDs, ports, antenna), 180 the rear (salidas) */
  rotY: number
  rotX: number
  zoom: number
  /** the part in focus, blending from `from` to `to` by `t` */
  from: Focus
  to: Focus
  t: number
}

/** One beat of the story: the view that goes with a text window. */
export type Shot = { rotY: number; rotX: number; zoom: number; focus: Focus }

export const smooth = (t: number) => t * t * (3 - 2 * t)

/** The pose at progress `p` (0…1) along a list of shots, easing between neighbours. */
export function shotAt(shots: Shot[], p: number): Pose {
  const x = clamp(p, 0, 1) * (shots.length - 1)
  const i = Math.min(shots.length - 2, Math.floor(x))
  const t = smooth(x - i)
  const a = shots[i]
  const b = shots[i + 1]
  return {
    rotY: lerp(a.rotY, b.rotY, t),
    rotX: lerp(a.rotX, b.rotX, t),
    zoom: lerp(a.zoom, b.zoom, t),
    from: a.focus,
    to: b.focus,
    t,
  }
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
/** 0 → 1 across [a, b] */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1)
/** fades in over `f` at `a`, holds, fades out over `f` before `b` */
export const win = (p: number, a: number, b: number, f: number) => Math.min(seg(p, a, a + f), 1 - seg(p, b - f, b))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const deg = (d: number) => (d * Math.PI) / 180

/** Calls `onTick(p)` on scroll and resize (one per frame), and once on mount. */
export function useStageProgress(ref: RefObject<HTMLElement | null>, onTick: (p: number) => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const tick = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      onTick(clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1))
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    tick()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [ref, onTick])
}

let phone: MediaQueryList | null = null

/** The reader's line, in viewport px: mid-screen, or the middle of the lower half where the stage is one column (phones, tablets) and the copy scrolls under the pinned media. */
const focusLine = () => {
  phone ??= window.matchMedia('(max-width: 960px)')
  return window.innerHeight * (phone.matches ? 0.75 : 0.5)
}

/**
 * Lights the beat that is in front of the reader: sets `--k` (0…1) on every
 * `[data-beat]` under `root`, 1 while its middle is within `band` of the focus
 * line, easing to 0 over `fade` beyond it (both as fractions of the viewport).
 */
export function lightBeats(root: HTMLElement, band = 0.18, fade = 0.26) {
  const h = window.innerHeight
  const focus = focusLine()
  for (const el of root.querySelectorAll<HTMLElement>('[data-beat]')) {
    const r = el.getBoundingClientRect()
    const d = Math.abs((r.top + r.bottom) / 2 - focus) / h
    el.style.setProperty('--k', (1 - seg(d, band, band + fade)).toFixed(3))
  }
}

/**
 * Where the reader is among the beats, as a fractional index: 1.5 is halfway
 * from the middle of beat 1 to the middle of beat 2. Read from the beats'
 * actual positions, so their heights are free to differ.
 */
export function beatIndexAt(root: HTMLElement): number {
  const focus = focusLine()
  const mids: number[] = []
  for (const el of root.querySelectorAll<HTMLElement>('[data-beat]')) {
    const r = el.getBoundingClientRect()
    mids.push((r.top + r.bottom) / 2)
  }
  if (mids.length < 2 || focus <= mids[0]) return 0
  for (let i = 1; i < mids.length; i++) {
    if (focus <= mids[i]) return i - 1 + seg(focus, mids[i - 1], mids[i])
  }
  return mids.length - 1
}

/**
 * A transparent video comes in two encodings: WebKit (Safari, every iOS
 * browser) renders HEVC's alpha channel and not VP9's; everything else the
 * other way round. Picked by engine rather than by <source> order, since both
 * Chrome and Safari can "play" both files — one of them with a black ground.
 */
export const alphaVideo = (webm: string, hevc: string) => {
  const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent
  // every iOS browser is WebKit, whatever it calls itself (CriOS, FxiOS, EdgiOS)
  if (/iPhone|iPad|iPod/.test(ua)) return hevc
  if (/Chrome|Chromium|Edg|OPR|Firefox/.test(ua)) return webm
  return /AppleWebKit/.test(ua) ? hevc : webm
}

/**
 * A video scrubbed by scroll instead of played: `seek(p)` moves it to that
 * fraction of its length. `ready` flips once a frame can be shown, so a poster
 * can hold the box until then. Nothing is fetched until `active`.
 */
export function useScrubVideo(active = true) {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)
  // the file is only fetched once the stage is near (`active`): two turntables
  // are ~2.3 MB, and both sit below the first screen
  useEffect(() => {
    const v = ref.current
    if (!v || !active) return
    const on = () => setReady(true)
    if (v.readyState >= 2) on()
    else v.addEventListener('loadeddata', on, { once: true })
    v.load()
    return () => v.removeEventListener('loadeddata', on)
  }, [active])
  const seek = useCallback((p: number) => {
    const v = ref.current
    if (!v || !v.duration) return
    const t = p * (v.duration - 0.05)
    if (Math.abs(v.currentTime - t) > 0.02) v.currentTime = t
  }, [])
  return { ref, ready, seek }
}

/** Adds `is-in` to every `[data-reveal]` under `root` the first time it scrolls into view. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const items = el.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [root])
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
