import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { EMAIL, WHATSAPP_FOOTER, WHATSAPP_FOOTER_DISPLAY, whatsappUrl } from '../lib/contact'
import ContactCta from '../ui/ContactCta'
import { useContact } from './shell'
import { MailIcon, WhatsAppIcon } from './SiteFooter'

/** The closing band of a page: the invitation, the CTA and the two real lines out. */
export default function ContactBand() {
  const t = useIntl().formatMessage
  const openContact = useContact()
  return (
    <section className="hw-contact contact-band" id="contact">
      <div className="hw-contact-inner">
        <span className="kicker">{t(M.contactKicker)}</span>
        <h2 className="hw-h2 hw-h2-lg">{t(M.contactTitle)}</h2>
        <p className="hw-lede">{t(M.contactBody)}</p>
        <ContactCta onClick={openContact} />
        <div className="contact-line">
          <span>{t(M.contactLocation)}</span>
          <a className="contact-link" href={whatsappUrl(undefined, WHATSAPP_FOOTER)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span className="sr-only">WhatsApp </span>
            {WHATSAPP_FOOTER_DISPLAY}
          </a>
          <a className="contact-link" href={`mailto:${EMAIL}`}>
            <MailIcon />
            {EMAIL}
          </a>
        </div>
      </div>
    </section>
  )
}
