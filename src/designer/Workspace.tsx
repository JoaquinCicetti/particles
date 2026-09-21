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
import { useSceneTheme } from '../scene/theme'
import { FLOW_COLORS, airflowField, type Flow } from './model/airflow'
import DesignerCanvas from './scene/DesignerCanvas'
import { useSnapshotPdf } from './snapshot'
import { KINDS } from './model/kinds'
import { useActiveDesign, useDesigner, useKind, type ViewMode } from './store'
import Glyph from './ui/Glyph'
import Segmented from './ui/Segmented'
import Toast from './ui/Toast'

type MobileTab = 'design' | 'item'
type Snap = number | string | null

const NARROW = '(max-width: 720px)'

/**
 * On a phone the panels live in a bottom drawer (vaul) over the viewport
 * instead of under it, so the 3D view gets the screen. Two positions only:
 * a peek that shows the handle and the two tabs, and open. A half-way stop
 * was tried and dropped: vaul only lets the body scroll at the last snap, so
 * a half-open drawer showed a list that could not be scrolled. A tap on a
 * tab, a pick in the view or the round button in the corner opens it; the
 * handle drags it back down.
 */
const PEEK = '84px'
/** the top snap leaves the site header clear; the drawer is 100dvh tall, so the
 *  10dvh that stay below the fold are padded off inside its body (see .dz-drawer-body) */
const OPEN = 0.9
const SNAPS: (number | string)[] = [PEEK, OPEN]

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
  // the desktop's library panel folds away for a wider view
  const [leftOpen, setLeftOpen] = useState(true)
  const dropping = useFileDrop(intl)
  useShortcuts()

  useEffect(() => {
    const prev = document.title
    document.title = t(KINDS[kind].text.docTitle)
    return () => {
      document.title = prev
    }
  }, [t, kind])

  // on phones, picking something brings its inspector up — while picking
  // several, only the first pick does, so the drawer doesn't cover the view
  useEffect(
    () =>
      useDesigner.subscribe((s, p) => {
        const picked = s.selectedIds.length > 0 && s.selectedIds !== p.selectedIds
        if (picked && (!s.multi || !p.selectedIds.length) && window.matchMedia(NARROW).matches) {
          setMtab('item')
          setSnap(OPEN)
        }
      }),
    [],
  )

  const mode: ViewMode = narrow && viewMode === 'split' ? '3d' : viewMode

  return (
    <div className={leftOpen || narrow ? 'dz' : 'dz is-left-closed'} data-mtab={mtab}>
      <TopBar />

      {!narrow && leftOpen && (
        <aside className="dz-left" aria-label={t(D.addTitle)}>
          <LibraryPanel />
        </aside>
      )}

      <main className="dz-stage">
        <ViewBar mode={mode} narrow={narrow} leftOpen={leftOpen} onLeft={() => setLeftOpen((v) => !v)} />
        <div className={`dz-views is-${mode}`}>
          {mode !== 'plan' && (
            <div className="dz-view dz-view-3d">
              <DesignerCanvas />
              <AirflowLegend />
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

/** The phone's panels: a bottom drawer that never closes, with the two tabs as its handle row, and a round button in the corner to open it. */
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
      if (!open) setSnap(OPEN)
    } else {
      // the active tab toggles the drawer between its peek and open
      setSnap(open ? PEEK : OPEN)
    }
  }
  return (
    <>
      {!open && (
        <button
          type="button"
          className="dz-fab"
          onClick={() => {
            setMtab('design')
            setSnap(OPEN)
          }}
          aria-label={t(D.addTitle)}
          title={t(D.addTitle)}
        >
          <Glyph name="plus" />
        </button>
      )}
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
          {/* open, the body scrolls and is not a drag surface: the handle and the tabs are */}
          <div className="dz-drawer-body" data-vaul-no-drag={open ? '' : undefined}>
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
    </>
  )
}

const FLOW_LABEL = { cool: D.flowCool, warm: D.flowWarm, air: D.flowAir, mist: D.flowMist, grain: D.flowGrain } as const

/** While the airflow shows: what each colour is, and that it is an illustration. */
function AirflowLegend() {
  const t = useIntl().formatMessage
  const on = useDesigner((s) => s.airflow)
  const design = useActiveDesign()
  const { theme } = useSceneTheme()
  if (!on) return null
  const flows = [...new Set(airflowField(design).emitters.map((e) => e.flow))] as Flow[]
  return (
    <div className="dz-flow-legend" role="note">
      {flows.length ? (
        <ul>
          {flows.map((f) => (
            <li key={f}>
              <i style={{ background: FLOW_COLORS[theme][f] }} />
              {t(FLOW_LABEL[f])}
            </li>
          ))}
        </ul>
      ) : (
        <p>{t(D.airflowNone)}</p>
      )}
      {flows.length > 0 && <AirTune />}
      <p className="dz-flow-note">{t(D.airflowNote)}</p>
    </div>
  )
}

/** Two small knobs on the airflow: how hard it blows, how wide it spreads (×0.25–×2.5). */
function AirTune() {
  const t = useIntl().formatMessage
  const tune = useDesigner((s) => s.airTune)
  const setTune = useDesigner((s) => s.setAirTune)
  const knobs = [
    { key: 'power', label: t(D.airPower) },
    { key: 'spread', label: t(D.airSpread) },
  ] as const
  return (
    <div className="dz-flow-tune">
      {knobs.map(({ key, label }) => (
        <label key={key}>
          <span>{label}</span>
          <input
            type="range"
            min={0.25}
            max={2.5}
            step={0.05}
            value={tune[key]}
            onChange={(e) => setTune({ [key]: Number(e.target.value) })}
            onDoubleClick={() => setTune({ [key]: 1 })}
          />
          <output>×{tune[key].toFixed(2)}</output>
        </label>
      ))}
    </div>
  )
}

function ViewBar({ mode, narrow, leftOpen, onLeft }: { mode: ViewMode; narrow: boolean; leftOpen: boolean; onLeft: () => void }) {
  const intl = useIntl()
  const t = intl.formatMessage
  const setViewMode = useDesigner((s) => s.setViewMode)
  const frame = useDesigner((s) => s.frame)
  const multi = useDesigner((s) => s.multi)
  const setMulti = useDesigner((s) => s.setMulti)
  const airflow = useDesigner((s) => s.airflow)
  const setAirflow = useDesigner((s) => s.setAirflow)
  const snapshot = useSnapshotPdf()
  const options = [
    { value: '3d' as const, label: <><Glyph name="cube" />{t(D.view3d)}</> },
    { value: 'plan' as const, label: <><Glyph name="plan" />{t(D.viewPlan)}</> },
    ...(narrow ? [] : [{ value: 'split' as const, label: <><Glyph name="split" />{t(D.viewSplit)}</> }]),
  ]
  return (
    <div className="dz-viewbar">
      {!narrow && (
        <button
          type="button"
          className="dz-btn dz-icon-btn dz-glass dz-left-toggle"
          onClick={onLeft}
          aria-pressed={leftOpen}
          aria-label={t(D.panelToggle)}
          title={t(D.panelToggle)}
        >
          <Glyph name="list" />
        </button>
      )}
      <Segmented label={t(D.viewAria)} value={mode} options={options} onChange={setViewMode} />
      <div className="dz-viewbar-tools">
        <button
          type="button"
          className="dz-btn dz-icon-btn dz-glass"
          onClick={() => setAirflow(!airflow)}
          aria-pressed={airflow}
          aria-label={t(D.airflow)}
          title={t(D.airflow)}
        >
          <Glyph name="wind" />
        </button>
        {/* taps add to the selection: the phone's shift key */}
        <button
          type="button"
          className={`dz-btn dz-icon-btn dz-glass${multi ? ' is-on' : ''}`}
          onClick={() => setMulti(!multi)}
          aria-pressed={multi}
          aria-label={t(D.multiToggle)}
          title={t(D.multiToggle)}
        >
          <Glyph name="multi" />
        </button>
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
