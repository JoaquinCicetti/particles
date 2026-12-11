import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './router'
import I18nProvider from './i18n/I18nProvider'
// The shared stylesheets load from the entry, so the cascade is the order
// written here rather than the order the route chunks happen to arrive in.
// Vite splits CSS per chunk, and on /software the page's own sheet landed
// before the shell's: hardware.css then won every specificity tie, which is
// the race the overrides in software.css were written around.
import './styles/global.css'
import './hardware/hardware.css'
import './site/site.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <RouterProvider router={router} />
    </I18nProvider>
  </StrictMode>,
)
