import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FLOW_CURVES } from './particles/curves'
import { scrollState } from '../lib/scroll'
import { smoothstep } from '../lib/math'
import { useSceneTheme } from './theme'

/** Faint lime threads tracing the telemetry topology between structures. */
export default function Network() {
  const groupRef = useRef<THREE.Group>(null)

  // added light over the dark ground, a deeper ink over the light one (scene/theme)
  const { dark, blending } = useSceneTheme()
  const base = dark ? 0.08 : 0.14
  const { lines, material } = useMemo(() => {
    const material = new THREE.LineBasicMaterial({
      color: dark ? '#7f9440' : '#3d4816',
      transparent: true,
      opacity: base,
      blending,
      depthWrite: false,
    })
    const lines = FLOW_CURVES.map(
      (curve) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(80)), material),
    )
    return { lines, material }
  }, [dark, blending, base])
  useEffect(() => () => material.dispose(), [material])

  useFrame(() => {
    const fade = 1 - smoothstep(0.28, 0.42, scrollState.smooth)
    material.opacity = base * fade
    if (groupRef.current) groupRef.current.visible = fade > 0.01
  })

  return (
    <group ref={groupRef}>
      {lines.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  )
}
