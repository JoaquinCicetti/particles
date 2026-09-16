import { useEffect, type RefObject } from 'react'
import { clearSection, setSection } from '../lib/scroll'

/**
 * The in-flow sections under `root` (every `section[id]`): each is revealed
 * once, on first intersection (`is-in`), and the one crossing the middle
 * band of the viewport is published as the active section — the hash
 * follows it, and the home's side index lights it.
 */
export function useSections(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    const sections = Array.from(el.querySelectorAll<HTMLElement>('section[id]'))

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            reveal.unobserve(e.target)
          }
        }
      },
      { threshold: 0.18 },
    )
    const inView = new Set<string>()
    const active = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).id
          if (e.isIntersecting) inView.add(id)
          else inView.delete(id)
        }
        const current = sections.find((s) => inView.has(s.id))
        setSection(current ? current.id : null)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    for (const s of sections) {
      reveal.observe(s)
      active.observe(s)
    }
    return () => {
      reveal.disconnect()
      active.disconnect()
      clearSection()
    }
  }, [root])
}
