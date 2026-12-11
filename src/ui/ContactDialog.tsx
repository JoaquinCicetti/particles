import { useEffect, useRef } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import ContactForm from './ContactForm'

export default function ContactDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const intl = useIntl()
  const firstRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => firstRef.current?.focus(), 30)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-label={intl.formatMessage(M.ctaContact)}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="dialog-close" onClick={onClose} aria-label={intl.formatMessage(M.dialogClose)}>
          ×
        </button>
        <span className="kicker">
          <FormattedMessage {...M.dialogKicker} />
        </span>
        <h3 className="dialog-title">
          <FormattedMessage {...M.dialogTitle} />
        </h3>
        <p className="dialog-sub">
          <FormattedMessage {...M.dialogSub} />
        </p>
        <ContactForm firstRef={firstRef} onSent={onClose} />
      </div>
    </div>
  )
}
