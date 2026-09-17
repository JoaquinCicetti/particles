import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { useSceneTheme } from '../../scene/theme'
import { MAT } from './materials'
import { registerScene } from '../snapshot'
import { useActiveDesign, useDesigner } from '../store'
import CameraRig from './CameraRig'
import ItemNode from './ItemNode'
import RoomShell from './RoomShell'

/**
 * The room's surfaces by theme: near-black greys on the dark ground, warm
 * light greys on the light one (the Growcast hardware stays lime, the
 * customer's produce keeps its colours). Applied to the shared materials.
 */
const SURFACES: Record<'dark' | 'light', Partial<Record<keyof typeof MAT, string>>> = {
  dark: { floor: '#17171a', wall: '#202024', body: '#26262b', shell: '#313138', metal: '#3f3f47', tray: '#2b2b31', pot: '#1f1f23', louver: '#2e2e34', crate: '#3a3a40', glass: '#3a3d33', roof: '#34362e', water: '#1b2a30' },
  light: { floor: '#d6d6d0', wall: '#e2e2dc', body: '#b4b4ae', shell: '#c6c6c0', metal: '#a4a49e', tray: '#c0c0b9', pot: '#aaaaa4', louver: '#b8b8b2', crate: '#b0b0a9', glass: '#c9ccb9', roof: '#c2c5b2', water: '#a9c4cc' },
}

/** Recolours the shared materials for the theme and asks for a frame (the loop is on demand). */
function ThemedMaterials({ theme }: { theme: 'dark' | 'light' }) {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    for (const [key, hex] of Object.entries(SURFACES[theme])) (MAT[key as keyof typeof MAT] as { color: { set: (c: string) => void } }).color.set(hex)
    invalidate()
  }, [theme, invalidate])
  return null
}

/** 3D view — renders on demand only (no idle GPU work), no postprocessing. */
export default function DesignerCanvas() {
  const design = useActiveDesign()
  const select = useDesigner((s) => s.select)
  const { room } = design
  const span = Math.max(room.width, room.length)
  // the ground and the fog are the page's (scene/theme); the lights' ground
  // bounce follows, so a light room is not lit from a black floor
  const { theme, dark, bg, fog } = useSceneTheme()

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: 40, near: 0.05, far: 3000, position: [6, 6, 8] }}
      gl={{ antialias: true }}
      onPointerMissed={(e) => {
        if (e.button === 0) select(null)
      }}
    >
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[fog, span * 3, span * 9]} />
      <hemisphereLight args={['#f2f2f4', dark ? '#212126' : '#b9b9b2', 1.2]} />
      <ThemedMaterials theme={theme} />
      <directionalLight position={[4, 10, 6]} intensity={1.5} color="#f7f8f2" />
      <directionalLight position={[-6, 4, -5]} intensity={0.45} color="#cad86e" />
      <RoomShell room={room} />
      {design.items.map((it) => (
        <ItemNode key={it.id} item={it} room={room} />
      ))}
      <CameraRig room={room} />
      <SnapshotSource />
    </Canvas>
  )
}

/**
 * Lets the PDF snapshot read this view. The drawing buffer is not preserved,
 * so it renders a fresh frame on request and the snapshot copies it straight
 * away, in the same task.
 */
function SnapshotSource() {
  const get = useThree((s) => s.get)
  useEffect(
    () =>
      registerScene(() => {
        const { gl, scene, camera } = get()
        gl.render(scene, camera)
        return gl.domElement
      }),
    [get],
  )
  return null
}
