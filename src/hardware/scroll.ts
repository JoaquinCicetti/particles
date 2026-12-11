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

/**
 * Calls `onTick(p)` on scroll and resize (one per frame), and once on mount.
 * `p` is also written to the element as `--p`, so its CSS can move with the
 * stage (the lights behind the glass, see hardware.css) without a render.
 */
export function useStageProgress(ref: RefObject<HTMLElement | null>, onTick: (p: number) => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const tick = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = clamp(-r.top / Math.max(1, r.height - window.innerHeight), 0, 1)
      el.style.setProperty('--p', p.toFixed(4))
      onTick(p)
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

/** The one-column layout (phones, portrait tablets): the media is a glass tile in the bottom corner and the copy is read above it. Keep in step with hardware.css. */
export const ONE_COLUMN = '(max-width: 960px)'

/** The reader's line, in viewport px: mid-screen, or above the corner tile where the stage is one column. */
const focusLine = () => {
  phone ??= window.matchMedia(ONE_COLUMN)
  return window.innerHeight * (phone.matches ? 0.42 : 0.5)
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
    // in steps, and only on a change: `--k` drives an opacity, and a write
    // per beat per scroll frame is a restyle and a repaint of that copy each
    // time — the beats far from the reader do not move at all
    const k = (Math.round((1 - seg(d, band, band + fade)) * 50) / 50).toFixed(2)
    if (el.dataset.k !== k) {
      el.dataset.k = k
      el.style.setProperty('--k', k)
    }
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

/** A turntable as a grid of stills in one image: `cols` × `cols` frames, one revolution, read left to right, top to bottom. */
export type Sheet = { src: string; cols: number }

/**
 * A turntable scrubbed by scroll from a sheet of stills instead of a video:
 * `seek(p)` shows the frame at that fraction of the turn by moving the
 * sheet behind the box (background-position, no decode per step). This is
 * the phone's turntable: a video seek per scroll frame stutters there, and
 * iOS only honours a seek once it has buffered that far. The sheet is one
 * fetch and one decode, made once `active`; `ready` flips when it is in.
 */
export function useScrubSheet(active: boolean, sheet: Sheet) {
  const ref = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!active) return
    let live = true
    const img = new Image()
    img.src = sheet.src
    img
      .decode()
      .catch(() => {})
      .then(() => live && setReady(true))
    return () => {
      live = false
    }
  }, [active, sheet.src])
  const seek = useCallback(
    (p: number) => {
      const el = ref.current
      if (!el) return
      const n = sheet.cols * sheet.cols
      const i = Math.min(n - 1, Math.floor(clamp(p, 0, 1) * n))
      // with the sheet sized cols×100%, column c sits at c / (cols − 1) of the way across
      const x = ((i % sheet.cols) / (sheet.cols - 1)) * 100
      const y = (Math.floor(i / sheet.cols) / (sheet.cols - 1)) * 100
      el.style.backgroundPosition = `${x}% ${y}%`
    },
    [sheet.cols],
  )
  return { ref, ready, seek }
}

/** True while any part of `ref` is within `margin` of the viewport (an IntersectionObserver, so it toggles both ways). */
export function useOnScreen(ref: RefObject<HTMLElement | null>, margin = '0px'): boolean {
  const [on, setOn] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: `${margin} 0px` })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin])
  return on
}

/** How long the reveal animation gets to play before the copy is shown regardless. */
const SETTLE = 2000

/**
 * Adds `is-in` to every `[data-reveal]` under `root` the first time it scrolls
 * into view, including the ones rendered later (a route change inside the same
 * shell, a lazy section). After `SETTLE` the rest are shown unconditionally:
 * the reveal is decoration, and it must never be what decides whether the page
 * has content on it.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    // The copy starts at `opacity: 0` and only this observer brings it back, so
    // anything that keeps the observer from firing — a frozen background tab, a
    // scroll that outruns it, a browser that never reports the intersection —
    // leaves the page empty for good. The animation is worth a rough edge, an
    // unreadable page is not: after `SETTLE` everything still dark is shown,
    // whatever the observer did or did not see.
    // Past that point the mutation observer stays: what is rendered later (a
    // filtered list putting its cards back) is shown at once, with no reveal.
    let settled = false
    const show = (scope: ParentNode) => scope.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((i) => i.classList.add('is-in'))
    const settle = window.setTimeout(() => {
      settled = true
      show(el)
      io.disconnect()
    }, SETTLE)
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
    const watch = (scope: ParentNode) => scope.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((i) => io.observe(i))
    watch(el)
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return
          if (settled) {
            if (n.matches('[data-reveal]')) n.classList.add('is-in')
            show(n)
            return
          }
          if (n.matches('[data-reveal]:not(.is-in)')) io.observe(n)
          watch(n)
        })
    })
    mo.observe(el, { childList: true, subtree: true })
    return () => {
      window.clearTimeout(settle)
      mo.disconnect()
      io.disconnect()
    }
  }, [root])
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
