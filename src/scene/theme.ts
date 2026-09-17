import { useMemo } from 'react'
import * as THREE from 'three'
import { useTheme } from '../lib/theme'

/**
 * The story scene follows the site's theme (lib/theme): its ground and fog
 * are the page's `--background`, and its lines and particles, drawn additive
 * over a dark ground, switch to normal blending in deeper limes over a light
 * one — added light on a light ground is invisible.
 */
export function useSceneTheme() {
  const theme = useTheme()
  return useMemo(() => {
    const dark = theme === 'dark'
    const v = getComputedStyle(document.documentElement).getPropertyValue('--background').trim()
    const [h = 240, s = 6, l = dark ? 12 : 88] = v.split(/\s+/).map(parseFloat)
    const hsl = (light: number) => new THREE.Color().setHSL(h / 360, s / 100, Math.max(0, Math.min(1, light / 100)), THREE.SRGBColorSpace)
    return {
      theme,
      dark,
      bg: hsl(l).getHex(),
      fog: hsl(dark ? l - 5 : l - 4).getHex(),
      blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending,
    }
  }, [theme])
}
