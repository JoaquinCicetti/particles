import { useRef } from 'react'
import { ChevronsUpDown, Pencil } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useLocale } from '../i18n/I18nProvider'
import SoftwareIntl from '../software/i18n/SoftwareIntl'
import { PanelWidget } from '../software/mocks/widgets'
import { useNear } from '../software/useNear'
import type { Board } from './posts'
// the software page's register: the widgets, the app frame and their tokens, scoped under `.sw`
import '../software/software.css'

/**
 * A panel of a note: the software page's app frame with the widgets the
 * post picks, in the software catalog's language (SoftwareIntl layers it
 * over the site's). The board's name and range are the post's own strings.
 */
export default function BoardFigure({ board, caption, note }: { board: Board; caption: string; note: string }) {
  const { locale } = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const near = useNear(ref)
  return (
    <figure className="blog-fig blog-board">
      <div className="sw blog-app">
        <SoftwareIntl>
          <div className="sw-dz sw-app sw-app-col" ref={ref}>
            <header className="sw-bar">
              <span className="sw-bar-title">{board.name}</span>
              <Badge variant="outline" className="sw-badge-select">
                {board.range}
                <ChevronsUpDown aria-hidden />
              </Badge>
              <Button variant="outline" size="sm" className="sw-btn" tabIndex={-1}>
                <Pencil aria-hidden />
                {board.edit}
              </Button>
            </header>
            <div className="sw-widgets">
              {board.widgets.map((w) => (
                <PanelWidget key={w.id} id={w.id} near={near} locale={locale} className={w.span ? `sw-w-${w.span}` : undefined} />
              ))}
            </div>
          </div>
        </SoftwareIntl>
      </div>
      <figcaption>
        {caption} <span>{note}</span>
      </figcaption>
    </figure>
  )
}
