import { Moon, Sun } from 'lucide-react'
import { useIntl } from 'react-intl'
import { M } from '../i18n/messages'
import { setTheme, useTheme } from '../lib/theme'

/**
 * Dark / light, one button: shows the theme it would switch to. Sits with the
 * language picker in the header and in the menu sheet.
 */
export default function ThemeToggle() {
  const t = useIntl().formatMessage
  const theme = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = t(next === 'light' ? M.themeLight : M.themeDark)
  return (
    <button type="button" className="theme-toggle" onClick={() => setTheme(next)} aria-label={label} title={label}>
      {next === 'light' ? <Sun aria-hidden /> : <Moon aria-hidden />}
    </button>
  )
}
