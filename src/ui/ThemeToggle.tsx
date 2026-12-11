import { Moon, Sun } from 'lucide-react'
import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { setTheme, useTheme } from '../lib/theme'

/**
 * Dark / light, one button: shows the theme it would switch to. An icon in
 * the header's row (wide layouts); in the menu sheet it carries its label
 * ("Tema claro"), so a phone reader knows what the glyph is.
 */
export default function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const t = useIntl().formatMessage
  const theme = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = t(next === 'light' ? M.themeLight : M.themeDark)
  return (
    <button type="button" className={withLabel ? 'theme-toggle with-label' : 'theme-toggle'} onClick={() => setTheme(next)} aria-label={label} title={label}>
      {next === 'light' ? <Sun aria-hidden /> : <Moon aria-hidden />}
      {withLabel && <span>{label}</span>}
    </button>
  )
}
