import { useEffect, useState } from 'react'
import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'

/**
 * A floating "back to top" chip for long reading pages (the legal documents,
 * a blog post). It appears once the reader is a screen down, and scrolls
 * back smoothly unless they asked for reduced motion.
 */
export default function ToTop() {
  const t = useIntl().formatMessage
  const [on, setOn] = useState(false)

  useEffect(() => {
    const check = () => setOn(window.scrollY > window.innerHeight)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  const up = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <button type="button" className={`to-top${on ? ' is-on' : ''}`} onClick={up} tabIndex={on ? 0 : -1} aria-hidden={!on}>
      <svg viewBox="0 0 16 16" aria-hidden>
        <path d="M8 13 V3 M3.8 7.2 L8 3 L12.2 7.2" />
      </svg>
      <span>{t(M.siteToTop)}</span>
    </button>
  )
}
