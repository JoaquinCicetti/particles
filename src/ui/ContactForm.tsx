import { useState, type RefObject } from 'react'
import { FormattedMessage, useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { whatsappUrl } from '../lib/contact'

type Props = {
  /** focused when the form appears (the dialog does this) */
  firstRef?: RefObject<HTMLInputElement | null>
  /** after the WhatsApp window opens */
  onSent?: () => void
}

/**
 * The contact form: a name and a message that open a WhatsApp conversation
 * with the sales line. The dialog and the contact page share it.
 */
export default function ContactForm({ firstRef, onSent }: Props) {
  const intl = useIntl()
  const [name, setName] = useState('')
  const [msg, setMsg] = useState(() => intl.formatMessage(M.dialogDefaultMsg))

  const send = () => {
    const prefix = name.trim() ? intl.formatMessage(M.dialogNamePrefix, { name: name.trim() }) : ''
    const text = prefix + msg.trim()
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer')
    onSent?.()
  }

  return (
    <>
      <label className="dialog-field">
        <span>
          <FormattedMessage {...M.dialogNameLabel} />
        </span>
        <input
          ref={firstRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={intl.formatMessage(M.dialogNamePlaceholder)}
          autoComplete="name"
        />
      </label>

      <label className="dialog-field">
        <span>
          <FormattedMessage {...M.dialogMsgLabel} />
        </span>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={3} />
      </label>

      <button type="button" className="cta dialog-send" onClick={send}>
        <span className="cta-label">
          <FormattedMessage {...M.dialogSend} />
        </span>
      </button>
    </>
  )
}
