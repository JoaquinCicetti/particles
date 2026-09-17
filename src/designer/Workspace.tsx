import { useEffect, useState } from 'react'
import { useIntl } from 'react-intl'
import { Drawer } from 'vaul'
import { D } from './i18n/messages'
import { useFileDrop, useMediaQuery, useShortcuts } from './hooks'
import FinishDialog from './panels/FinishDialog'
import ImportErrorDialog from './panels/ImportErrorDialog'
import Inspector from './panels/Inspector'
import LibraryPanel from './panels/LibraryPanel'
import QuoteBar from './panels/QuoteBar'
import TopBar from './panels/TopBar'
import PlanView from './plan/PlanView'
import DesignerCanvas from './scene/DesignerCanvas'
import { useSnapshotPdf } from './snapshot'
import { KINDS } from './model/kinds'
import { useDesigner, useKind, type ViewMode } from './store'
import Glyph from './ui/Glyph'
import Segmented from './ui/Segmented'
import Toast from './ui/Toast'

type MobileTab = 'design' | 'item'
type Snap = number | string | null

const NARROW = '(max-width: 720px)'

/**
 * On a phone the panels live in a bottom drawer (vaul) over the viewport
 * instead of under it, so the 3D view gets the screen: the drawer rests at a
 * peek that shows only its handle and the two tabs, opens halfway on a tap
 * or a pick, and drags to the top to scroll the whole panel.
 */
const PEEK = '84px'
const HALF = 0.52
/** the top snap leaves the site header clear; the drawer is 100dvh tall, so the
 *  10dvh that stay below the fold are padded off inside its body (see .dz-drawer-body) */
const SNAPS: (number | string)[] = [PEEK, HALF, 0.9]

const TABS = [
  ['design', 'list', D.mDesign],
  ['item', 'sliders', D.mItem],
] as const

export default function Workspace() {
  const intl = useIntl()
  const t = intl.formatMessage
  const viewMode = useDesigner((s) => s.viewMode)
  const kind = useKind()
  const narrow = useMediaQuery(NARROW)
  const [mtab, setMtab] = useState<MobileTab>('design')
  const [snap, setSnap] = useState<Snap>(PEEK)
  const dropping = useFileDrop(intl)
  useShortcuts()

  useEffect(() => {
    const prev = document.title
    document.title = t(KINDS[kind].text.docTitle)
    return () => {
      document.title = prev
    }
  }, [t, kind])

  // on phones, picking something brings its inspector up
  useEffect(
    () =>
      useDesigner.subscribe((s, p) => {
        if (s.selectedId && s.selectedId !== p.selectedId && window.matchMedia(NARROW).matches) {
          setMtab('item')
          setSnap((cur) => (cur === PEEK ? HALF : cur))
        }
      }),
    [],
  )

  const mode: ViewMode = narrow && viewMode === 'split' ? '3d' : viewMode

  return (
    <div className="dz dark" data-mtab={mtab}>
      <TopBar />

      {!narrow && (
        <aside className="dz-left" aria-label={t(D.addTitle)}>
          <LibraryPanel />
        </aside>
      )}

      <main className="dz-stage">
        <ViewBar mode={mode} narrow={narrow} />
        <div className={`dz-views is-${mode}`}>
          {mode !== 'plan' && (
            <div className="dz-view dz-view-3d">
              <DesignerCanvas />
              <p className="dz-view-hint">{t(D.hint3d)}</p>
            </div>
          )}
          {mode !== '3d' && (
            <div className="dz-view dz-view-plan">
              <PlanView />
              <p className="dz-view-hint">{t(D.hintPlan)}</p>
            </div>
          )}
        </div>
      </main>

      {!narrow && (
        <aside className="dz-right" aria-label={t(D.inspectorEmpty)}>
          <Inspector />
          <QuoteBar />
        </aside>
      )}

      {narrow && <MobilePanels mtab={mtab} setMtab={setMtab} snap={snap} setSnap={setSnap} />}

      <FinishDialog />
      <ImportErrorDialog />
      <Toast />
      {dropping && (
        <div className="dz-drop" aria-hidden>
          <div className="dz-drop-inner">
            <Glyph name="upload" />
            <span>{t(D.dropHint)}</span>
          </div>
        </div>
      )}
    </div>
  )
}

/** The phone's panels: a bottom drawer that never closes, with the two tabs as its handle row. */
function MobilePanels({
  mtab,
  setMtab,
  snap,
  setSnap,
}: {
  mtab: MobileTab
  setMtab: (t: MobileTab) => void
  snap: Snap
  setSnap: (s: Snap) => void
}) {
  const t = useIntl().formatMessage
  const open = snap !== PEEK
  // portal into the page shell (not <body>), so the site register's rules reach
  // the drawer; the shell is in the DOM only after the first commit
  const [container, setContainer] = useState<HTMLElement | null>(null)
  useEffect(() => setContainer(document.querySelector<HTMLElement>('.dz-page')), [])
  const pick = (key: MobileTab) => {
    if (key !== mtab) {
      setMtab(key)
      if (!open) setSnap(HALF)
    } else {
      // the active tab toggles the drawer between its peek and half open
      setSnap(open ? PEEK : HALF)
    }
  }
  return (
    <Drawer.Root
      open
      modal={false}
      dismissible={false}
      snapPoints={SNAPS}
      activeSnapPoint={snap}
      setActiveSnapPoint={setSnap}
      shouldScaleBackground={false}
    >
      <Drawer.Portal container={container}>
        <Drawer.Content className="dz-drawer" aria-describedby={undefined}>
          <Drawer.Title className="sr-only">{mtab === 'design' ? t(D.mDesign) : t(D.mItem)}</Drawer.Title>
          <Drawer.Handle className="dz-drawer-handle" />
          <nav className="dz-mtabs" role="tablist">
            {TABS.map(([key, glyph, msg]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mtab === key}
                aria-expanded={mtab === key ? open : undefined}
                className={mtab === key ? 'is-on' : undefined}
                onClick={() => pick(key)}
              >
                <Glyph name={glyph} />
                {t(msg)}
              </button>
            ))}
          </nav>
          <div className="dz-drawer-body" data-vaul-no-drag={snap === SNAPS[SNAPS.length - 1] ? '' : undefined}>
            {mtab === 'design' ? (
              <div className="dz-left" aria-label={t(D.addTitle)}>
                <LibraryPanel />
              </div>
            ) : (
              <div className="dz-right" aria-label={t(D.inspectorEmpty)}>
                <Inspector />
                <QuoteBar />
              </div>
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}

function ViewBar({ mode, narrow }: { mode: ViewMode; narrow: boolean }) {
  const intl = useIntl()
  const t = intl.formatMessage
  const setViewMode = useDesigner((s) => s.setViewMode)
  const frame = useDesigner((s) => s.frame)
  const snapshot = useSnapshotPdf()
  const options = [
    { value: '3d' as const, label: <><Glyph name="cube" />{t(D.view3d)}</> },
    { value: 'plan' as const, label: <><Glyph name="plan" />{t(D.viewPlan)}</> },
    ...(narrow ? [] : [{ value: 'split' as const, label: <><Glyph name="split" />{t(D.viewSplit)}</> }]),
  ]
  return (
    <div className="dz-viewbar">
      <Segmented label={t(D.viewAria)} value={mode} options={options} onChange={setViewMode} />
      <div className="dz-viewbar-tools">
        <button
          type="button"
          className="dz-btn dz-icon-btn dz-glass"
          onClick={() => void snapshot()}
          aria-label={t(D.pdfHint)}
          title={t(D.pdfHint)}
        >
          <Glyph name="camera" />
        </button>
        <button type="button" className="dz-btn dz-icon-btn dz-glass" onClick={frame} aria-label={t(D.frame)} title={t(D.frame)}>
          <Glyph name="frame" />
        </button>
      </div>
    </div>
  )
}
