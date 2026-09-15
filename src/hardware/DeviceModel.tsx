import { useEffect, useMemo, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PerspectiveCamera, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import deviceUrl from './media/device.glb?url'
import { deg, type Focus, type Pose } from './scroll'

/**
 * The Growcast + device from the client's CAD export (meshopt-compressed, see
 * scripts/hardware-assets.sh). The scroll hands it a target `Pose` — an orbit
 * angle, a zoom and which part to centre — and the model eases toward it every
 * frame, so the camera glides from the ports to the antenna to the salidas as
 * the story goes by. Nothing here re-renders React.
 */

/** The parts the story looks at, by CAD name; several names average to one point. */
const FOCUS_NODES: Record<Exclude<Focus, 'center'>, string[]> = {
  ports: ['SOLID.092', 'SOLID.200', 'COMPOUND.012'], // the three RJ45s: SENSORES · DISPOSITIVOS · ETHERNET
  antenna: ['ant.step'],
  outputs: ['SALIDA 1', 'SALIDA 2', 'SALIDA 3', 'MAI-ELE-INT'],
  leds: ['placa-leds PCB.step'],
}

function useDevice() {
  const { scene } = useGLTF(deviceUrl, false, true)
  return useMemo(() => {
    const root = scene.clone(true)
    const byName = new Map<string, THREE.Object3D>()
    let stray: THREE.Object3D | null = null
    root.traverse((o) => {
      if (o.name === 'Plane') stray = o // a flat ground plane left in the export
      byName.set(o.name, o)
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
    const focus = { center: new THREE.Vector3() } as Record<Focus, THREE.Vector3>
    for (const key of Object.keys(FOCUS_NODES) as (keyof typeof FOCUS_NODES)[]) {
      const v = new THREE.Vector3()
      const tmp = new THREE.Vector3()
      let n = 0
      for (const name of FOCUS_NODES[key]) {
        const node = byName.get(name)
        if (!node) continue
        v.add(node.getWorldPosition(tmp))
        n++
      }
      if (n) v.divideScalar(n)
      focus[key] = v.sub(center)
    }
    focus.antenna.y += 0.22 // the rod, not its base
    focus.leds.y += 0.06 // the LED row sits above the board's centre
    return { root, center, k, focus }
  }, [scene])
}

/** Studio light for near-black plastic: a neutral room in the housing, a hard key, a fill from the camera, lime from behind. */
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
      <primitive object={env} attach="environment" />
      <hemisphereLight args={['#f2f2f4', '#26262c', 0.9]} />
      <directionalLight position={[3, 5, 4]} intensity={3.2} color="#f7f8f2" />
      <directionalLight position={[0, 1.5, 6]} intensity={1.4} color="#e9eaf0" />
      <directionalLight position={[-4, 1.5, -3]} intensity={1.6} color="#cad86e" />
    </>
  )
}

const ease = (a: number, b: number, dt: number) => a + (b - a) * Math.min(1, dt * 5)

export default function DeviceModel({
  pose,
  onReady,
}: {
  pose: RefObject<Pose>
  /** fires once the model is in the scene (the GLB has loaded), so the loading note can go */
  onReady?: () => void
}) {
  const { root, center, k, focus } = useDevice()
  const pivot = useRef<THREE.Group>(null)
  // the eased state: where the model is now, chasing the scroll's target
  const cur = useRef({ rotY: -30, rotX: 12, zoom: 1, f: new THREE.Vector3() })
  const scratch = useMemo(() => ({ f: new THREE.Vector3(), euler: new THREE.Euler() }), [])

  useEffect(() => {
    onReady?.()
    // once: this only reports that the suspense above has resolved
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((state, dt) => {
    const p = pose.current
    const g = pivot.current
    if (!p || !g) return
    const c = cur.current
    c.rotY = ease(c.rotY, p.rotY, dt)
    c.rotX = ease(c.rotX, p.rotX, dt)
    c.zoom = ease(c.zoom, p.zoom, dt)
    scratch.f.lerpVectors(focus[p.from], focus[p.to], p.t)
    c.f.lerp(scratch.f, Math.min(1, dt * 5))
    // a breath of life on top of the scroll pose
    const t = state.clock.elapsedTime
    const ry = deg(c.rotY + Math.sin(t * 0.5) * 2)
    const rx = deg(c.rotX + Math.sin(t * 0.37) * 1)
    const s = k * c.zoom
    g.rotation.set(rx, ry, 0)
    g.scale.setScalar(s)
    // slide the pivot so the part in focus sits where the camera looks
    scratch.euler.set(rx, ry, 0)
    g.position.copy(c.f).multiplyScalar(s).applyEuler(scratch.euler).negate()
  })

  return (
    <>
      <PerspectiveCamera makeDefault fov={28} position={[0, 0.3, 5.6]} onUpdate={(c) => c.lookAt(0, 0, 0)} />
      <Studio />
      <group ref={pivot}>
        <primitive object={root} position={[-center.x, -center.y, -center.z]} />
      </group>
    </>
  )
}

useGLTF.preload(deviceUrl, false, true)
