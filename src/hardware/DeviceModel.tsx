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

/** three's loader renames nodes the way PropertyBinding wants them (spaces to `_`, no dots, brackets, colons or slashes), so the CAD names are looked up the same way. */
const nodeName = (cad: string) => cad.replace(/\s/g, '_').replace(/[[\].:/]/g, '')

const LIME = new THREE.Color('#cad86e')

/**
 * The CAD export's untextured materials come out with a white base colour
 * (Blender's node shaders don't survive glTF), which leaves the RJ45s and the
 * screws flat white, as if unpainted; and the optimizer merges materials
 * that are identical, so all the white metals become one and the Ethernet
 * jack's grey body and its two link lamps share a name with other white
 * parts. Restyled here: steel by material name, and the Ethernet jack's
 * other parts by their order under its node (shield, green lamp, yellow
 * lamp, plastic body). Everything else in the export is black plastic.
 */
type Style = Partial<THREE.MeshStandardMaterial>
const STEEL: Style = { color: new THREE.Color('#3e4146'), metalness: 1, roughness: 0.5 }
const RESTYLE: [RegExp, Style][] = [[/^Pointiness Metal/, STEEL]]
const ETHERNET = 'COMPOUND.012'
const ETHERNET_PARTS: (Style | null)[] = [
  null, // the shield: steel by material, above
  { color: new THREE.Color('#1f6b2c'), metalness: 0, roughness: 0.4 },
  { color: new THREE.Color('#9a7a1e'), metalness: 0, roughness: 0.4 },
  { color: new THREE.Color('#0e0e10'), metalness: 0, roughness: 0.85 },
]
const restyle = (mesh: THREE.Mesh, style: Style) => {
  mesh.material = Object.assign((mesh.material as THREE.MeshStandardMaterial).clone(), style)
}

function useDevice() {
  const { scene } = useGLTF(deviceUrl, false, true)
  return useMemo(() => {
    const root = scene.clone(true)
    const byName = new Map<string, THREE.Object3D>()
    /** the window and the LEDs: the materials the interior light breathes through */
    const lit: THREE.MeshStandardMaterial[] = []
    let stray: THREE.Object3D | null = null
    root.traverse((o) => {
      if (o.name === 'Plane') stray = o // a flat ground plane left in the export
      byName.set(o.name, o)
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh || Array.isArray(mesh.material)) return
      const src = mesh.material as THREE.MeshStandardMaterial
      // the printed labels are textured quads lying flat on the case and the
      // window is a sheet over the board: both share a surface with the part
      // under them and fight it for the depth buffer, so the letters flicker.
      // Draw them last, pulled a hair toward the camera, without writing depth.
      if (src.transparent) {
        const m = src.clone()
        m.depthWrite = false
        m.polygonOffset = true
        m.polygonOffsetFactor = -2
        m.polygonOffsetUnits = -2
        mesh.material = m
        mesh.renderOrder = 1
        if (m.name === 'Glass') lit.push(m)
      } else if (src.name.startsWith('LED')) {
        const m = src.clone()
        mesh.material = m
        lit.push(m)
      } else {
        const style = RESTYLE.find(([re]) => re.test(src.name))?.[1]
        if (style) restyle(mesh, style)
      }
    })
    // a multi-primitive mesh loads as a group of meshes, one per primitive, in order
    byName.get(nodeName(ETHERNET))?.children.forEach((c, i) => {
      const style = ETHERNET_PARTS[i]
      if (style && (c as THREE.Mesh).isMesh) restyle(c as THREE.Mesh, style)
    })
    for (const m of lit) {
      m.emissive = LIME.clone()
      m.emissiveIntensity = 0.6
    }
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
        const node = byName.get(nodeName(name))
        if (!node) continue
        v.add(node.getWorldPosition(tmp))
        n++
      }
      if (n) v.divideScalar(n)
      focus[key] = v.sub(center)
    }
    focus.antenna.y += 0.22 // the rod, not its base
    focus.leds.y += 0.06 // the LED row sits above the board's centre
    return { root, center, k, focus, lit }
  }, [scene])
}

/** Studio light for near-black plastic: a neutral room in the housing, a hard key, a fill from the camera. No lime on it: the pane's backlight stays behind the device, the only lime is the LEDs' own. */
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
      <directionalLight position={[-4, 1.5, -3]} intensity={0.9} color="#e9eaf0" />
    </>
  )
}

const ease = (a: number, b: number, dt: number) => a + (b - a) * Math.min(1, dt * 5)
/** how far the part in focus is pulled toward the centre: half way, so the device never leaves its frame */
const SLIDE = 0.5

export default function DeviceModel({
  pose,
  onReady,
}: {
  pose: RefObject<Pose>
  /** fires once the model is in the scene (the GLB has loaded), so the loading note can go */
  onReady?: () => void
}) {
  const { root, center, k, focus, lit } = useDevice()
  const pivot = useRef<THREE.Group>(null)
  const lamp = useRef<THREE.PointLight>(null)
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
    // the camera frames by height, so a frame narrower than 4:5 (a tablet's
    // column) would crop the sides: scale the device down to fit its width
    const { width, height } = state.size
    const fit = Math.min(1, width / height / 0.8)
    const s = k * c.zoom * fit
    g.rotation.set(rx, ry, 0)
    g.scale.setScalar(s)
    // slide the pivot so the part in focus sits where the camera looks
    scratch.euler.set(rx, ry, 0)
    g.position.copy(c.f).multiplyScalar(s * SLIDE).applyEuler(scratch.euler).negate()
    // the lime inside breathes slowly, like the app's live dot
    const pulse = 0.72 + Math.sin(t * 1.4) * 0.28
    if (lamp.current) lamp.current.intensity = 6 * pulse
    for (const m of g.userData.lit as THREE.MeshStandardMaterial[]) m.emissiveIntensity = 0.35 + pulse * 0.75
  })

  return (
    <>
      {/* a tight depth range: the device sits 3…8 units out, and a 0.1…1000
          range would leave the coplanar parts of the CAD nothing to resolve with */}
      <PerspectiveCamera makeDefault fov={28} near={1} far={30} position={[0, 0.3, 5.6]} onUpdate={(c) => c.lookAt(0, 0, 0)} />
      <Studio />
      {/* the pivot carries the materials the lamp breathes through, so the frame loop can reach them */}
      <group ref={pivot} userData={{ lit }}>
        {/* lime inside the housing: it leaks through the window, the LEDs and the label film */}
        <pointLight ref={lamp} color={LIME} intensity={6} distance={2.6} decay={2} position={[0, 0.05, 0]} />
        <primitive object={root} position={[-center.x, -center.y, -center.z]} />
      </group>
    </>
  )
}

useGLTF.preload(deviceUrl, false, true)
