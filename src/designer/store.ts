import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import { designerKindAt } from '../lib/route'
import { createDesign, createItem, newId } from './model/factory'
import { clampAll, clampItem, findFreeSpot, restHeight, snap } from './model/geometry'
import { KINDS } from './model/kinds'
import {
  DESIGN_KINDS,
  parseDesign,
  type CameraView,
  type Contact,
  type Design,
  type DesignKind,
  type ExtraOutput,
  type ExtraOutputKind,
  type Item,
  type ItemType,
  type ParseResult,
  type Room,
  type SensorKind,
} from './model/schema'

export type Tab = { id: string; design: Design }
export type ViewMode = '3d' | 'plan' | 'split'
type History = { past: Design[]; future: Design[] }

const HISTORY_CAP = 60
const STORAGE_KEY = 'gc_designer_v1'
const NO_HISTORY: History = { past: [], future: [] }

// ── autosave status + throttled localStorage ─────────────────────
// persist writes on every set (drags included); coalesce to one write per
// ~350 ms and skip writes whose payload didn't change (selection, hover…)

export const useSaveStatus = create<{ state: 'saved' | 'pending' | 'error' }>(() => ({ state: 'saved' }))

const pending = new Map<string, string>()
const written = new Map<string, string>()
let timer: ReturnType<typeof setTimeout> | undefined

function flush() {
  if (timer) clearTimeout(timer)
  timer = undefined
  if (!pending.size) return
  try {
    for (const [k, v] of pending) {
      localStorage.setItem(k, v)
      written.set(k, v)
    }
    useSaveStatus.setState({ state: 'saved' })
  } catch {
    useSaveStatus.setState({ state: 'error' })
  }
  pending.clear()
}

const throttledStorage: StateStorage = {
  getItem: (k) => {
    try {
      const v = pending.get(k) ?? localStorage.getItem(k)
      if (v !== null && !written.has(k)) written.set(k, v)
      return v
    } catch {
      return null
    }
  },
  setItem: (k, v) => {
    if (!pending.has(k) && written.get(k) === v) return
    pending.set(k, v)
    useSaveStatus.setState({ state: 'pending' })
    if (!timer) timer = setTimeout(flush, 350)
  },
  removeItem: (k) => {
    pending.delete(k)
    try {
      localStorage.removeItem(k)
    } catch {
      /* private mode */
    }
  },
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flush)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush()
  })
}

// ── transient UI (toasts, import errors) ─────────────────────────

export type ImportFailure = Extract<ParseResult, { ok: false }>

export const useUi = create<{
  toast: { id: number; text: string } | null
  importError: ImportFailure | null
  /** the export step: quote review, extra outputs and contact */
  finishOpen: boolean
  showToast: (text: string) => void
  setImportError: (e: ImportFailure | null) => void
  setFinishOpen: (open: boolean) => void
}>((set) => ({
  toast: null,
  importError: null,
  finishOpen: false,
  showToast: (text) => set((s) => ({ toast: { id: (s.toast?.id ?? 0) + 1, text } })),
  setImportError: (importError) => set({ importError }),
  setFinishOpen: (finishOpen) => set({ finishOpen }),
}))

// ── designs ──────────────────────────────────────────────────────

type State = {
  /** which designer the current route shows */
  kind: DesignKind
  /** every design, of every kind; each designer lists only its own */
  tabs: Tab[]
  /** the open tab per designer — `activeId` mirrors the current kind's */
  activeIds: Record<DesignKind, string>
  activeId: string
  viewMode: ViewMode
  /** the selection, in the order it was picked; the last one is the one the inspector edits alone */
  selectedIds: string[]
  /** taps add to the selection — phones have no shift key */
  multi: boolean
  /** the 3D view shows the illustrative airflow */
  airflow: boolean
  /** its knobs, 1 = as drawn: how hard the units blow, how wide the air spreads */
  airTune: { power: number; spread: number }
  history: Record<string, History>
  /** bumped to ask the views to re-frame the room */
  frameNonce: number

  setKind: (kind: DesignKind) => void
  newTab: (name: string) => void
  importDesign: (d: Design) => void
  duplicateTab: (id: string, name: string) => void
  renameTab: (id: string, name: string) => void
  closeTab: (id: string) => void
  setActive: (id: string) => void

  setName: (name: string) => void
  updateRoom: (patch: Partial<Room>) => void
  addItem: (type: ItemType, kind?: SensorKind) => void
  updateItem: (id: string, patch: Partial<Item>, record?: boolean) => void
  /**
   * Set several items to `from` + (dx, dz) at once. Refused as a whole when
   * any of them would hit a wall, so a group keeps its shape.
   */
  moveItems: (from: ReadonlyArray<Pick<Item, 'id' | 'x' | 'z'>>, dx: number, dz: number, record?: boolean) => boolean
  removeItems: (ids: readonly string[]) => void
  duplicateItems: (ids: readonly string[]) => void
  rotateItems: (ids: readonly string[], dir: 1 | -1) => void
  nudge: (ids: readonly string[], dx: number, dz: number) => void
  /** set a floor item down on whatever stands under it (a table, a shelf) */
  restOnBelow: (id: string) => void
  addExtra: (kind: ExtraOutputKind) => void
  updateExtra: (index: number, patch: Partial<ExtraOutput>, record?: boolean) => void
  removeExtra: (index: number) => void
  setContact: (patch: Partial<Contact>) => void
  setCamera: (camera: CameraView) => void

  /** snapshot for undo before a gesture that edits without recording */
  checkpoint: () => void
  undo: () => void
  redo: () => void

  /** pick one item, or — with `add` — toggle it in the selection */
  select: (id: string | null, add?: boolean) => void
  selectMany: (ids: readonly string[], add?: boolean) => void
  selectAll: () => void
  setMulti: (multi: boolean) => void
  setAirflow: (airflow: boolean) => void
  setAirTune: (patch: Partial<{ power: number; spread: number }>) => void
  setViewMode: (m: ViewMode) => void
  frame: () => void
}

const NONE: string[] = []

export const activeTab = (s: Pick<State, 'tabs' | 'activeId' | 'kind'>) =>
  s.tabs.find((t) => t.id === s.activeId) ?? s.tabs.find((t) => t.design.roomKind === s.kind) ?? s.tabs[0]

const sameJson = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)
const now = () => new Date().toISOString()
const firstTab = (kind: DesignKind): Tab => ({ id: newId(), design: createDesign(kind, KINDS[kind].firstName) })

/** Every designer always has a tab to show, and a valid open one. */
function withEveryKind(tabs: Tab[], wanted: Partial<Record<DesignKind, unknown>>) {
  const all = [...tabs]
  const activeIds = {} as Record<DesignKind, string>
  for (const k of DESIGN_KINDS) {
    let own = all.filter((t) => t.design.roomKind === k)
    if (!own.length) {
      const t = firstTab(k)
      all.push(t)
      own = [t]
    }
    activeIds[k] = own.find((t) => t.id === wanted[k])?.id ?? own[0].id
  }
  return { tabs: all, activeIds }
}

const initialKind: DesignKind =
  (typeof location !== 'undefined' && designerKindAt(location.pathname.replace(/\/+$/, ''))) || 'grow'

export const useDesigner = create<State>()(
  persist(
    (set, get) => {
      const initial = withEveryKind([], {})

      /** apply `fn` to the active design; `record` pushes an undo snapshot */
      const commit = (fn: (d: Design) => Design, record = true) =>
        set((s) => {
          const tab = activeTab(s)
          const next = fn(tab.design)
          if (next === tab.design) return s
          const design = { ...next, updatedAt: now() }
          const h = s.history[tab.id] ?? NO_HISTORY
          return {
            tabs: s.tabs.map((t) => (t.id === tab.id ? { ...t, design } : t)),
            history: record
              ? { ...s.history, [tab.id]: { past: [...h.past, tab.design].slice(-HISTORY_CAP), future: [] } }
              : s.history,
          }
        })

      const findItem = (id: string) => activeTab(get()).design.items.find((i) => i.id === id)

      /** a tab of another kind opens in its own designer, not in this one */
      const focusTab = (s: State, tab: Tab, extra: Partial<State> = {}): Partial<State> => {
        const k = tab.design.roomKind
        const activeIds = { ...s.activeIds, [k]: tab.id }
        return { ...extra, activeIds, ...(k === s.kind ? { activeId: tab.id, selectedIds: NONE } : {}) }
      }

      const openTab = (design: Design) => {
        const tab = { id: newId(), design }
        set((s) => focusTab(s, tab, { tabs: [...s.tabs, tab] }))
      }

      return {
        kind: initialKind,
        tabs: initial.tabs,
        activeIds: initial.activeIds,
        activeId: initial.activeIds[initialKind],
        viewMode: 'split',
        selectedIds: NONE,
        multi: false,
        airflow: false,
        airTune: { power: 1, spread: 1 },
        history: {},
        frameNonce: 0,

        setKind: (kind) => set((s) => (s.kind === kind ? s : { kind, activeId: s.activeIds[kind], selectedIds: NONE })),
        newTab: (name) => openTab(createDesign(get().kind, name)),
        importDesign: (d) => openTab(d),
        duplicateTab: (id, name) =>
          set((s) => {
            const i = s.tabs.findIndex((t) => t.id === id)
            if (i < 0) return s
            const t = now()
            const copy: Tab = { id: newId(), design: { ...structuredClone(s.tabs[i].design), name, createdAt: t, updatedAt: t } }
            return focusTab(s, copy, { tabs: [...s.tabs.slice(0, i + 1), copy, ...s.tabs.slice(i + 1)] })
          }),
        renameTab: (id, name) => {
          const n = name.trim().slice(0, 80)
          if (!n) return
          set((s) => ({
            tabs: s.tabs.map((t) =>
              t.id === id && t.design.name !== n ? { ...t, design: { ...t.design, name: n, updatedAt: now() } } : t,
            ),
          }))
        },
        closeTab: (id) =>
          set((s) => {
            const closing = s.tabs.find((t) => t.id === id)
            if (!closing) return s
            const k = closing.design.roomKind
            const siblingsBefore = s.tabs.filter((t) => t.design.roomKind === k)
            const at = siblingsBefore.findIndex((t) => t.id === id)
            let tabs = s.tabs.filter((t) => t.id !== id)
            let siblings = siblingsBefore.filter((t) => t.id !== id)
            if (!siblings.length) {
              const t = firstTab(k)
              tabs = [...tabs, t]
              siblings = [t]
            }
            const history = { ...s.history }
            delete history[id]
            const wasActive = s.activeIds[k] === id
            const activeIds = { ...s.activeIds, [k]: wasActive ? siblings[Math.min(at, siblings.length - 1)].id : s.activeIds[k] }
            return {
              tabs,
              history,
              activeIds,
              activeId: activeIds[s.kind],
              selectedIds: wasActive && k === s.kind ? NONE : s.selectedIds,
            }
          }),
        setActive: (id) =>
          set((s) => {
            const tab = s.tabs.find((t) => t.id === id)
            return !tab || s.activeId === id ? s : focusTab(s, tab)
          }),

        setName: (name) => get().renameTab(get().activeId, name),
        updateRoom: (patch) => commit((d) => (sameJson({ ...d.room, ...patch }, d.room) ? d : clampAll({ ...d, room: { ...d.room, ...patch } }))),

        addItem: (type, sensorKind) => {
          const d = activeTab(get()).design
          const probe = createItem(type, d.room, sensorKind)
          // some designers have a natural place for things — a silo's
          // extractor on its roof — the rest take the nearest free spot
          const placed = KINDS[d.roomKind].place?.(type, sensorKind, d.room) ?? {}
          const item = clampItem({ ...probe, ...findFreeSpot(d, probe), ...placed }, d.room, d.roomKind)
          commit((dd) => ({ ...dd, items: [...dd.items, item] }))
          set({ selectedIds: [item.id] })
        },
        updateItem: (id, patch, record = true) =>
          commit((d) => {
            let changed = false
            const items = d.items.map((it) => {
              if (it.id !== id) return it
              const next = clampItem({ ...it, ...patch }, d.room, d.roomKind)
              if (sameJson(next, it)) return it
              changed = true
              return next
            })
            return changed ? { ...d, items } : d
          }, record),
        moveItems: (from, dx, dz, record = true) => {
          const d = activeTab(get()).design
          const byId = new Map(from.map((f) => [f.id, f]))
          let blocked = false
          let changed = false
          const items = d.items.map((it) => {
            const f = byId.get(it.id)
            if (!f) return it
            const x = snap(f.x + dx)
            const z = snap(f.z + dz)
            const next = clampItem({ ...it, x, z }, d.room, d.roomKind)
            if (Math.abs(next.x - x) > 1e-3 || Math.abs(next.z - z) > 1e-3) blocked = true
            if (next.x !== it.x || next.z !== it.z) changed = true
            return next
          })
          // a lone item slides along the wall as before; a group stops whole
          if (blocked && from.length > 1) return false
          if (changed) commit((dd) => ({ ...dd, items }), record)
          return true
        },
        removeItems: (ids) => {
          const gone = new Set(ids)
          commit((d) => ({ ...d, items: d.items.filter((i) => !gone.has(i.id)) }))
          set((s) => ({ selectedIds: s.selectedIds.filter((id) => !gone.has(id)) }))
        },
        duplicateItems: (ids) => {
          const d = activeTab(get()).design
          const copies = d.items
            .filter((i) => ids.includes(i.id))
            .map((src) => clampItem({ ...src, id: newId(), x: snap(src.x + 0.5), z: snap(src.z + 0.5) }, d.room, d.roomKind))
          if (!copies.length) return
          commit((dd) => ({ ...dd, items: [...dd.items, ...copies] }))
          set({ selectedIds: copies.map((c) => c.id) })
        },
        rotateItems: (ids, dir) =>
          commit((d) => ({
            ...d,
            items: d.items.map((it) =>
              ids.includes(it.id) ? clampItem({ ...it, rotation: (it.rotation + dir + 4) % 4 }, d.room, d.roomKind) : it,
            ),
          })),
        nudge: (ids, dx, dz) => {
          const from = activeTab(get()).design.items.filter((i) => ids.includes(i.id))
          if (from.length) get().moveItems(from, dx, dz)
        },
        restOnBelow: (id) => {
          const it = findItem(id)
          if (it) get().updateItem(id, { y: restHeight(activeTab(get()).design, it) })
        },

        addExtra: (kind) =>
          commit((d) => {
            const i = d.extraOutputs.findIndex((e) => e.kind === kind && !e.note)
            const extraOutputs =
              i >= 0
                ? d.extraOutputs.map((e, k) => (k === i ? { ...e, quantity: Math.min(999, e.quantity + 1) } : e))
                : [...d.extraOutputs, { kind, quantity: 1, note: '' }]
            return { ...d, extraOutputs }
          }),
        updateExtra: (index, patch, record = true) =>
          commit(
            (d) => ({ ...d, extraOutputs: d.extraOutputs.map((e, k) => (k === index ? { ...e, ...patch } : e)) }),
            record,
          ),
        removeExtra: (index) => commit((d) => ({ ...d, extraOutputs: d.extraOutputs.filter((_, k) => k !== index) })),
        setContact: (patch) => commit((d) => ({ ...d, contact: { ...d.contact, ...patch } }), false),

        // the saved view isn't an edit: no undo entry, no updatedAt bump
        setCamera: (camera) =>
          set((s) => ({
            tabs: s.tabs.map((t) => (t.id === s.activeId ? { ...t, design: { ...t.design, camera } } : t)),
          })),

        checkpoint: () =>
          set((s) => {
            const tab = activeTab(s)
            const h = s.history[tab.id] ?? NO_HISTORY
            return { history: { ...s.history, [tab.id]: { past: [...h.past, tab.design].slice(-HISTORY_CAP), future: [] } } }
          }),
        undo: () =>
          set((s) => {
            const tab = activeTab(s)
            const h = s.history[tab.id]
            if (!h?.past.length) return s
            const prev = { ...h.past[h.past.length - 1], camera: tab.design.camera }
            return {
              tabs: s.tabs.map((t) => (t.id === tab.id ? { ...t, design: prev } : t)),
              history: { ...s.history, [tab.id]: { past: h.past.slice(0, -1), future: [tab.design, ...h.future].slice(0, HISTORY_CAP) } },
              selectedIds: s.selectedIds.filter((id) => prev.items.some((i) => i.id === id)),
            }
          }),
        redo: () =>
          set((s) => {
            const tab = activeTab(s)
            const h = s.history[tab.id]
            if (!h?.future.length) return s
            const next = { ...h.future[0], camera: tab.design.camera }
            return {
              tabs: s.tabs.map((t) => (t.id === tab.id ? { ...t, design: next } : t)),
              history: { ...s.history, [tab.id]: { past: [...h.past, tab.design].slice(-HISTORY_CAP), future: h.future.slice(1) } },
              selectedIds: s.selectedIds.filter((id) => next.items.some((i) => i.id === id)),
            }
          }),

        select: (id, add = false) =>
          set((s) => {
            if (id === null) return s.selectedIds.length ? { selectedIds: NONE } : s
            if (add || s.multi)
              return { selectedIds: s.selectedIds.includes(id) ? s.selectedIds.filter((x) => x !== id) : [...s.selectedIds, id] }
            return s.selectedIds.length === 1 && s.selectedIds[0] === id ? s : { selectedIds: [id] }
          }),
        selectMany: (ids, add = false) =>
          set((s) => ({ selectedIds: add ? [...s.selectedIds, ...ids.filter((id) => !s.selectedIds.includes(id))] : [...ids] })),
        selectAll: () => set((s) => ({ selectedIds: activeTab(s).design.items.map((i) => i.id) })),
        setMulti: (multi) => set({ multi }),
        setAirflow: (airflow) => set({ airflow }),
        setAirTune: (patch) => set((s) => ({ airTune: { ...s.airTune, ...patch } })),
        setViewMode: (viewMode) => set({ viewMode }),
        frame: () => set((s) => ({ frameNonce: s.frameNonce + 1 })),
      }
    },
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => throttledStorage),
      partialize: (s) => ({ tabs: s.tabs, activeIds: s.activeIds, viewMode: s.viewMode }),
      // every stored tab goes through the same validation as an imported
      // file; a corrupt one is dropped rather than loaded half-way
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as { tabs?: unknown; activeIds?: unknown; activeId?: unknown; viewMode?: unknown }
        const tabs: Tab[] = []
        if (Array.isArray(p.tabs)) {
          for (const t of p.tabs as Array<{ id?: unknown; design?: unknown }>) {
            if (!t || typeof t.id !== 'string') continue
            const r = parseDesign(t.design)
            if (r.ok) tabs.push({ id: t.id, design: r.design })
            else console.warn('[designer] dropped an unreadable saved design', r)
          }
        }
        if (!tabs.length) return current
        // saves from before the split held grow rooms and a single `activeId`
        const wanted =
          p.activeIds && typeof p.activeIds === 'object'
            ? (p.activeIds as Partial<Record<DesignKind, unknown>>)
            : { grow: p.activeId }
        const all = withEveryKind(tabs, wanted)
        const viewMode = p.viewMode === '3d' || p.viewMode === 'plan' || p.viewMode === 'split' ? p.viewMode : current.viewMode
        return { ...current, ...all, activeId: all.activeIds[current.kind], viewMode }
      },
    },
  ),
)

export const useActiveDesign = () => useDesigner((s) => activeTab(s).design)
export const useSelectedIds = () => useDesigner((s) => s.selectedIds)
export const useIsSelected = (id: string) => useDesigner((s) => s.selectedIds.includes(id))
export const getActiveDesign = () => activeTab(useDesigner.getState()).design
export const useKind = () => useDesigner((s) => s.kind)
