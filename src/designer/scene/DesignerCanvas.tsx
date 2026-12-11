import { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { useSceneTheme } from '../../scene/theme'
import { KINDS } from '../model/kinds'
import { MAT } from './materials'
import { registerScene } from '../snapshot'
import { useActiveDesign, useDesigner } from '../store'
import Airflow from './Airflow'
import CameraRig from './CameraRig'
import ItemNode from './ItemNode'
import RoomShell from './RoomShell'

/**
 * The room's surfaces by theme: near-black greys on the dark ground, warm
 * light greys on the light one (the Growcast hardware stays lime, the
 * customer's produce keeps its colours). Applied to the shared materials.
 */
const SURFACES: Record<'dark' | 'light', Partial<Record<keyof typeof MAT, string>>> = {
  dark: { floor: '#17171a', wall: '#202024', body: '#303037', shell: '#3d3d45', metal: '#52525b', tray: '#34343b', pot: '#1f1f23', louver: '#44444c', unit: '#6a6c73', tank: '#4d5a60', pipe: '#8c9096', crate: '#3a3a40', glass: '#3a3d33', roof: '#34362e', water: '#1b2a30' },
  light: { floor: '#d6d6d0', wall: '#e2e2dc', body: '#a2a29c', shell: '#b4b4ad', metal: '#8e8e88', tray: '#b0b0a9', pot: '#aaaaa4', louver: '#a2a29b', unit: '#8a8c90', tank: '#6f8088', pipe: '#77797d', crate: '#b0b0a9', glass: '#c9ccb9', roof: '#c2c5b2', water: '#a9c4cc' },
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
  const airflow = useDesigner((s) => s.airflow)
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
      <RoomShell room={room} apron={KINDS[design.roomKind].apron} />
      {design.items.map((it) => (
        <ItemNode key={it.id} item={it} room={room} />
      ))}
      {airflow && <Airflow design={design} />}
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
