import { useMemo, type ReactNode } from 'react'
import { IntlProvider, useIntl } from 'react-intl'
import { useLocale, type Locale } from '../../i18n/I18nProvider'
import { S } from './messages'
import en from './en.json'
import pt from './pt.json'

const es: Record<string, string> = Object.fromEntries(
  Object.values(S).map((m) => [m.id, m.defaultMessage as string]),
)
const CATALOGS: Record<Locale, Record<string, string>> = { es, en, pt }

/** Layers the software-page catalog over the landing one (same locale switch), like DesignerIntl. */
export default function SoftwareIntl({ children }: { children: ReactNode }) {
  const { locale } = useLocale()
  const parent = useIntl()
  const messages = useMemo(
    () => ({ ...(parent.messages as Record<string, string>), ...CATALOGS[locale] }),
    [parent.messages, locale],
  )
  return (
    <IntlProvider locale={locale} defaultLocale="es" messages={messages}>
      {children}
    </IntlProvider>
  )
}
