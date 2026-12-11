import { useMemo, type ReactNode } from 'react'
import type { LiquidGlassConfig } from 'quick-liquid'
import { LiquidGlass } from 'quick-liquid/react'
import { IOS } from '../lib/ios'

/**
 * The site's liquid glass (quick-liquid): clear, no frost and no light of its
 * own — the pane only bends what passes behind it — with a light tone over
 * the whole face so its centre reads as a surface, not a hole. Used by the
 * hardware stages and the home's side index. `config` overrides the pane's
 * optics for one place (a wider bezel, say); pass a constant, since the
 * engine rebuilds its maps whenever the object changes.
 *
 * iOS (every browser there is WebKit) gets the engine's fallback, which looks
 * wrong, so there the pane is a plain box marked `is-plain` and each place
 * paints its previous surface. Both wrap the children in `.ql-content`, so
 * layout rules written for that layer hold either way.
 */
const glass = (borderRadius: number, over?: Partial<LiquidGlassConfig>): Partial<LiquidGlassConfig> => ({
  material: 'clear',
  blur: 0,
  tint: '242, 242, 246',
  tintOpacity: 0.07,
  borderRadius,
  ...over,
})

export function Glass({
  className,
  radius,
  config,
  children,
}: {
  className: string
  radius: number
  config?: Partial<LiquidGlassConfig>
  children: ReactNode
}) {
  const full = useMemo(() => glass(radius, config), [radius, config])
  if (IOS) {
    return (
      <div className={`${className} is-plain`}>
        <div className="ql-content">{children}</div>
      </div>
    )
  }
  return (
    <LiquidGlass className={className} config={full}>
      {children}
    </LiquidGlass>
  )
}
