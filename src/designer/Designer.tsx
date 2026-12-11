import { useLayoutEffect, type ReactNode } from 'react'
import { useIntl } from 'react-intl'
import { useLocation } from 'react-router'
import { designerKindAt, type DesignerKind } from '../lib/route'
import PageShell from '../site/PageShell'
import './designer.css'
import DesignerIntl from './i18n/DesignerIntl'
import { KINDS } from './model/kinds'
import { useDesigner } from './store'
import Workspace from './Workspace'

/** Route component: the three designer paths are children of one route, so this stays mounted across kinds. */
export function DesignerRoute() {
  return <Designer kind={designerKindAt(useLocation().pathname) ?? 'grow'} />
}

/**
 * Free, public designers (lazy chunk behind /designer…): grow rooms, grain
 * plants and curing rooms share this engine, each with its own catalog. Designs
 * live in tabs autosaved to localStorage and travel as versioned JSON files.
 * The tool sits under the site's header like every other page (no footer:
 * the workspace fills the viewport), on the same dot grid and register.
 */
export default function Designer({ kind }: { kind: DesignerKind }) {
  const ready = useDesigner((s) => s.kind === kind)
  // switch before paint, so a route change never flashes the other designer's tab
  useLayoutEffect(() => {
    useDesigner.getState().setKind(kind)
  }, [kind])
  return (
    <DesignerIntl>
      <Shell kind={kind}>{ready && <Workspace />}</Shell>
    </DesignerIntl>
  )
}

/** The site's shell, titled by the designer's catalog (DesignerIntl layers it over the landing's). */
function Shell({ kind, children }: { kind: DesignerKind; children: ReactNode }) {
  const t = useIntl().formatMessage
  return (
    <PageShell title={t(KINDS[kind].text.docTitle)} className="dz-page" footer={false}>
      {children}
    </PageShell>
  )
}
