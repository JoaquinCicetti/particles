import type { Item } from './model/schema'
import { getActiveDesign, useDesigner } from './store'

/** Shift, ⌘/Ctrl, or the phone's multi-select toggle: the click adds or removes. */
export const isAdditive = (e: { shiftKey: boolean; metaKey: boolean; ctrlKey: boolean }) =>
  e.shiftKey || e.metaKey || e.ctrlKey || useDesigner.getState().multi

/**
 * Pointer-down on an item, shared by the 3D view and the plan: picks it (or
 * toggles it into the selection) and returns the items a drag should move —
 * the whole selection when the item is part of it — plus what a plain click
 * should do once the pointer is released without moving.
 */
export function pickForDrag(id: string, additive: boolean) {
  const s = useDesigner.getState()
  const was = s.selectedIds.includes(id)
  let onClick: (() => void) | undefined
  if (additive) {
    if (!was) s.select(id, true)
    else onClick = () => useDesigner.getState().select(id, true)
  } else if (!was) s.select(id)
  else if (s.selectedIds.length > 1) onClick = () => useDesigner.getState().select(id)
  const ids = useDesigner.getState().selectedIds
  const from = getActiveDesign()
    .items.filter((i) => ids.includes(i.id))
    .map(({ id: i, x, z }) => ({ id: i, x, z }))
  return { from, onClick }
}

export type DragFrom = Array<Pick<Item, 'id' | 'x' | 'z'>>
