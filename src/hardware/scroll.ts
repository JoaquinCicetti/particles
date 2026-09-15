import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'

/**
 * Scroll-driven stages for the hardware page. A stage is a tall section with a
 * sticky 100vh child: `p` runs 0 → 1 while the sticky child is pinned. The
 * curves are the ones from the Claude Design mock.
 */

/** What the scroll tells the 3D device each frame (see DeviceModel). */
export type Pose = {
  /** radians about Y: 0 shows the front (LEDs, ports, antenna), π the rear (salidas) */
  rotY: number
  rotX: number
  /** 0 assembled … 1 fully exploded */
  explode: number
  zoom: number
}

export const restPose = (): Pose => ({ rotY: -0.45, rotX: 0.2, explode: 0, zoom: 1 })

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

/**
 * A video scrubbed by scroll instead of played: `seek(p)` moves it to that
 * fraction of its length. `ready` flips once a frame can be shown, so a poster
 * can hold the box until then.
 */
export function useScrubVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const on = () => setReady(true)
    if (v.readyState >= 2) on()
    else v.addEventListener('loadeddata', on, { once: true })
    v.load()
    return () => v.removeEventListener('loadeddata', on)
  }, [])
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
