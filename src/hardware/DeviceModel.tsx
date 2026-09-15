import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import deviceUrl from './media/device.glb?url'
import type { Pose } from './scroll'

/**
 * The Growcast + device from the client's CAD export (meshopt-compressed, see
 * raw/hardware). The parts keep their CAD names, so the cover, the rear panel,
 * the side acrylics and the front electronics can slide apart for the exploded
 * view. Everything that moves is driven from a ref (a `Pose`, see scroll.ts),
 * once per frame: scrolling never re-renders React.
 */

/** Part groups by CAD name, and how far (model units) and which way each slides. */
const PARTS: [RegExp, THREE.Vector3][] = [
  // cover + its four screws and standoffs (the ones at the top edge)
  [/^01193w0003$|^2\.004$|^08001w0056\.00[4-7]$|^pan_head_phillip_mc_screw_m2\.01[0156]$/, new THREE.Vector3(0, 95, 0)],
  // rear panel: the three salidas, their labels, the IEC inlet, bolts
  [/^01193w0004|^SALIDA |^1\.004$|^MAI-ELE-INT|^Bolt\.|^Nut\./, new THREE.Vector3(0, 0, -85)],
  [/^Acrilico grande$/, new THREE.Vector3(55, 0, 0)],
  [/^Acrilico grande\.001$/, new THREE.Vector3(-55, 0, 0)],
  // front electronics: LED board, RJ45s, antenna and its connector
  [/^placa-leds|^AlexisJC|^SOLID\.(092|200)$|^ant\.step$|^conn_body|^SMA_threads|^socket\.step$|^COMPOUND|^08002w0051|^3\.002$/, new THREE.Vector3(0, 0, 38)],
]

type Part = { node: THREE.Object3D; rest: THREE.Vector3; dir: THREE.Vector3 }

/** One clone per view (an object can't hang from two scenes); geometry and materials stay shared. */
function useDevice() {
  const { scene } = useGLTF(deviceUrl, false, true)
  return useMemo(() => {
    const root = scene.clone(true)
    const parts: Part[] = []
    let stray: THREE.Object3D | null = null
    root.traverse((o) => {
      if (o.name === 'Plane') stray = o // a flat ground plane left in the export
      for (const [re, dir] of PARTS) {
        if (re.test(o.name)) {
          parts.push({ node: o, rest: o.position.clone(), dir })
          break
        }
      }
    })
    if (stray) (stray as THREE.Object3D).removeFromParent()
    // the export's top node carries the CAD's axis swap; the parts under it
    // are laid out Y up / Z front (cover at +Y, LEDs and ports at +Z, salidas
    // at −Z), so drop that rotation and the device stands as it does on a shelf
    for (const c of root.children) c.rotation.set(0, 0, 0)
    root.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(root)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    // longest side = 2 units, so the camera below frames it at any aspect
    const k = 2 / Math.max(size.x, size.y, size.z)
    return { root, parts, center, k }
  }, [scene])
}

/** Studio light for dark plastic: a neutral room reflected in the housing, keyed from above right, lime from behind. */
function Studio() {
  const gl = useThree((s) => s.gl)
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl)
    const tex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()
    return tex
  }, [gl])
  useEffect(() => () => env.dispose(), [env])
  return (
    <>
      {/* attaches to this view's scene as `environment`; a dim room keeps the plastic from going grey */}
      <primitive object={env} attach="environment" />
      {/* the housing is near-black plastic: it needs a hard key, a fill from the camera and a lime rim to read */}
      <hemisphereLight args={['#f2f2f4', '#26262c', 0.9]} />
      <directionalLight position={[3, 5, 4]} intensity={3.2} color="#f7f8f2" />
      <directionalLight position={[0, 1.5, 6]} intensity={1.4} color="#e9eaf0" />
      <directionalLight position={[-4, 1.5, -3]} intensity={1.6} color="#cad86e" />
    </>
  )
}

export default function DeviceModel({
  pose,
  idle = false,
  onReady,
}: {
  pose: RefObject<Pose>
  idle?: boolean
  /** fires once the model is in the scene (the GLB has loaded), so a poster can step aside */
  onReady?: () => void
}) {
  const { root, parts, center, k } = useDevice()
  const pivot = useRef<THREE.Group>(null)
  // the idle turn accumulates here, on top of whatever pose the page sets
  const spin = useRef(0)

  useEffect(() => {
    onReady?.()
    // once: this only reports that the suspense above has resolved
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((_, dt) => {
    const p = pose.current
    const g = pivot.current
    if (!p || !g) return
    if (idle) spin.current += Math.min(dt, 0.05) * 0.3
    g.rotation.set(p.rotX, p.rotY + spin.current, 0)
    g.scale.setScalar(k * p.zoom)
    for (const q of parts) q.node.position.copy(q.rest).addScaledVector(q.dir, p.explode)
  })

  return (
    <>
      <PerspectiveCamera makeDefault fov={28} position={[0, 0.55, 5.6]} onUpdate={(c) => c.lookAt(0, -0.05, 0)} />
      <Studio />
      <group ref={pivot}>
        <primitive object={root} position={[-center.x, -center.y, -center.z]} />
      </group>
    </>
  )
}

useGLTF.preload(deviceUrl, false, true)
