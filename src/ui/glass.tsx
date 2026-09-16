import type { ReactNode } from 'react'
import type { LiquidGlassConfig } from 'quick-liquid'
import { LiquidGlass } from 'quick-liquid/react'
import { IOS } from '../lib/ios'

/**
 * The site's liquid glass (quick-liquid): clear, no frost and no light of its
 * own — the pane only bends what passes behind it — with a light tone over
 * the whole face so its centre reads as a surface, not a hole. Used by the
 * hardware stages and the home's side index.
 *
 * iOS (every browser there is WebKit) gets the engine's fallback, which looks
 * wrong, so there the pane is a plain box marked `is-plain` and each place
 * paints its previous surface. Both wrap the children in `.ql-content`, so
 * layout rules written for that layer hold either way.
 */
const glass = (borderRadius: number): Partial<LiquidGlassConfig> => ({
  material: 'clear',
  blur: 0,
  tint: '242, 242, 246',
  tintOpacity: 0.07,
  borderRadius,
})

const CONFIGS = new Map<number, Partial<LiquidGlassConfig>>()
const configFor = (r: number) => {
  let c = CONFIGS.get(r)
  if (!c) CONFIGS.set(r, (c = glass(r)))
  return c
}

export function Glass({ className, radius, children }: { className: string; radius: number; children: ReactNode }) {
  if (IOS) {
    return (
      <div className={`${className} is-plain`}>
        <div className="ql-content">{children}</div>
      </div>
    )
  }
  return (
    <LiquidGlass className={className} config={configFor(radius)}>
      {children}
    </LiquidGlass>
  )
}
