import { Suspense, useLayoutEffect, useMemo, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { ITEM_SPECS } from '../model/catalog'
import { bodyHeight } from '../model/geometry'
import { isGrowcast, type Item, type ItemType, type Room } from '../model/schema'
import {
  CONE_GEO,
  EDGE,
  GC_MAT,
  GLOW_MAT,
  HIT_GEO,
  LINE,
  MAT,
  MIST_GEO,
  SAUSAGE_GEO,
  SENSOR_HEIGHT,
  TORUS_GEO,
  TORUS_MID_GEO,
  UNIT_BOX,
  UNIT_BOX_EDGES,
  UNIT_CYL,
  noRaycast,
  type Tone,
} from './materials'
import { Box, Cyl, Lines, Plants } from './parts'
import { GrowcastPlusBody, SensorBody } from './SensorModel'

/**
 * Procedural low-poly models, built in the item's local frame: origin at the
 * footprint centre on its base (floor, or the mount height for hung items),
 * width along X, depth along Z, the "front" facing +Z. `top` is the height of
 * the zone right above the item — its ceiling, or a silo's cone — which is
 * where a hanging sensor's cable ends.
 */

type Props = { item: Item; room: Room; tone: Tone; top: number }
type V3 = [number, number, number]

const MAX_PLANTS = 400
/** cap for any instanced load (cheese wheels, sausages, crates) */
const MAX_INSTANCES = 900

const clampN = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

const Q = new THREE.Quaternion()
const E = new THREE.Euler()
const mat4 = (p: V3, s: V3, r: V3 = [0, 0, 0]) =>
  new THREE.Matrix4().compose(new THREE.Vector3(...p), Q.clone().setFromEuler(E.set(...r)), new THREE.Vector3(...s))

/** One instanced draw call for many copies of a part. */
function Scatter({
  geometry,
  material,
  matrices,
}: {
  geometry: THREE.BufferGeometry
  material: THREE.Material
  matrices: THREE.Matrix4[]
}) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const invalidate = useThree((s) => s.invalidate)
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    matrices.forEach((mx, i) => m.setMatrixAt(i, mx))
    m.instanceMatrix.needsUpdate = true
    m.computeBoundingSphere()
    invalidate()
  }, [matrices, invalidate])
  if (!matrices.length) return null
  return <instancedMesh key={matrices.length} ref={ref} args={[geometry, material, matrices.length]} />
}

/** Four posts at the corners of a w × d footprint, from `y0` up to `top`. */
function Posts({ w, d, y0 = 0, top, size = 0.04, tone }: { w: number; d: number; y0?: number; top: number; size?: number; tone: Tone }) {
  const px = w / 2 - size / 2
  const pz = d / 2 - size / 2
  const h = top - y0
  return (
    <>
      {[
        [-px, -pz],
        [px, -pz],
        [-px, pz],
        [px, pz],
      ].map(([x, z], i) => (
        <Box key={i} size={[size, h, size]} position={[x, y0 + h / 2, z]} material={MAT.metal} tone={tone} />
      ))}
    </>
  )
}

function plantSpots(w: number, d: number, levels: number[], pitch: number): Array<[number, number, number]> {
  const nx = Math.max(1, Math.floor(w / pitch))
  const nz = Math.max(1, Math.floor(d / pitch))
  if (nx * nz * levels.length > MAX_PLANTS) return []
  const out: Array<[number, number, number]> = []
  for (const y of levels)
    for (let i = 0; i < nx; i++)
      for (let k = 0; k < nz; k++) out.push([((i + 0.5) * w) / nx - w / 2, y, ((k + 0.5) * d) / nz - d / 2])
  return out
}

// ── grow room ────────────────────────────────────────────────────

function Rack({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  const tiers = H >= 1.6 ? 3 : H >= 1 ? 2 : 1
  const gap = (H - 0.15) / tiers
  const shelves = useMemo(() => Array.from({ length: tiers }, (_, i) => 0.15 + i * gap), [tiers, gap])
  const spots = useMemo(() => plantSpots(w, d, shelves.map((y) => y + 0.015), 0.26), [w, d, shelves])
  return (
    <group>
      <Posts w={w} d={d} top={H} tone={tone} />
      {shelves.map((y, i) => (
        <group key={i}>
          <Box size={[w, 0.03, d]} position={[0, y, 0]} material={MAT.tray} tone={tone} />
          {/* front/back lips: a bare slab reads as a floating plane */}
          <Box size={[w, 0.035, 0.018]} position={[0, y + 0.03, -d / 2 + 0.009]} material={MAT.metal} />
          <Box size={[w, 0.035, 0.018]} position={[0, y + 0.03, d / 2 - 0.009]} material={MAT.metal} />
        </group>
      ))}
      <Box size={[w, 0.03, d]} position={[0, H - 0.015, 0]} material={MAT.metal} tone={tone} />
      <Plants spots={spots} size={Math.min(0.1, gap * 0.22)} />
    </group>
  )
}

function Table({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  // the legs take the height; the tray and the plants keep their size
  const H = bodyHeight(item, room)
  const slab = Math.min(0.1, H * 0.5)
  const top = H - slab
  const lx = w / 2 - 0.08
  const lz = d / 2 - 0.08
  const spots = useMemo(() => plantSpots(w - 0.1, d - 0.1, [H], 0.42), [w, d, H])
  return (
    <group>
      {[
        [-lx, -lz],
        [lx, -lz],
        [-lx, lz],
        [lx, lz],
      ].map(([x, z], i) => (
        <Box key={i} size={[0.05, top, 0.05]} position={[x, top / 2, z]} material={MAT.metal} tone={tone} />
      ))}
      <Box size={[w, slab, d]} position={[0, top + slab / 2, 0]} material={MAT.tray} tone={tone} />
      <Box size={[w - 0.08, 0.005, d - 0.08]} position={[0, H, 0]} material={MAT.water} />
      <Plants spots={spots} size={0.13} />
    </group>
  )
}

function Light({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const y = item.y ?? 0
  const bars = Math.min(10, Math.max(2, Math.round(w / 0.16)))
  const pitch = w / bars
  const drop = room.height - y - 0.08
  const cables = useMemo(
    () => (drop > 0.02 ? [-w * 0.35, 0.08, 0, -w * 0.35, 0.08 + drop, 0, w * 0.35, 0.08, 0, w * 0.35, 0.08 + drop, 0] : []),
    [w, drop],
  )
  // the fixture follows its height; the cables and the light cone do not
  const k = bodyHeight(item, room) / ITEM_SPECS.light.height
  return (
    <group>
      <group scale={[1, k, 1]}>
        {Array.from({ length: bars }, (_, i) => {
          const x = -w / 2 + pitch * (i + 0.5)
          return (
            <group key={i}>
              <Box size={[pitch * 0.55, 0.025, d]} position={[x, 0.02, 0]} material={MAT.shell} tone={tone} />
              <Box size={[pitch * 0.42, 0.004, d * 0.97]} position={[x, 0.006, 0]} material={MAT.led} />
            </group>
          )
        })}
        <Box size={[w, 0.03, 0.035]} position={[0, 0.045, -d / 2 + 0.0175]} material={MAT.metal} tone={tone} />
        <Box size={[w, 0.03, 0.035]} position={[0, 0.045, d / 2 - 0.0175]} material={MAT.metal} tone={tone} />
        <Box size={[0.3, 0.05, 0.14]} position={[0, 0.085, 0]} material={MAT.body} tone={tone} />
      </group>
      {cables.length > 0 && <Lines points={cables} material={LINE.wire} />}
      {y > 0.25 && (
        <mesh geometry={CONE_GEO} material={MAT.cone} position={[0, -y / 2, 0]} scale={[w, y, d]} raycast={noRaycast} />
      )}
    </group>
  )
}

function Climate({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const h = bodyHeight(item, room)
  const slats = 6
  const face = d / 2
  return (
    <group>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} material={MAT.unit} tone={tone} />
      {/* intake grille on the front face — the only side normally in view */}
      {Array.from({ length: slats }, (_, i) => (
        <Box
          key={i}
          size={[w * 0.9, ((h * 0.6) / slats) * 0.62, 0.012]}
          position={[0, h * 0.34 + (h * 0.58 * (i + 0.5)) / slats, face + 0.004]}
          rotation={[0.5, 0, 0]}
          material={MAT.louver}
        />
      ))}
      {/* discharge vane under the grille, angled down into the room */}
      <Box size={[w * 0.9, 0.03, 0.055]} position={[0, h * 0.17, face - 0.008]} rotation={[0.75, 0, 0]} material={MAT.louver} />
      {/* bezel: a thin frame reads as a moulded case rather than a bare box */}
      <Box size={[w, 0.016, 0.016]} position={[0, h - 0.008, face + 0.004]} material={MAT.metal} />
      <Box size={[w, 0.016, 0.016]} position={[0, 0.008, face + 0.004]} material={MAT.metal} />
      <Box size={[0.016, h, 0.016]} position={[-w / 2 + 0.008, h / 2, face + 0.004]} material={MAT.metal} />
      <Box size={[0.016, h, 0.016]} position={[w / 2 - 0.008, h / 2, face + 0.004]} material={MAT.metal} />
      <Box size={[0.06, 0.02, 0.006]} position={[w * 0.36, h * 0.14, face + 0.012]} material={MAT.led} />
    </group>
  )
}

const FAN_BLADES = 4
const FAN_SPOKES = 4

/** Pedestal fan: the pole takes the height, the head keeps its round shape. */
function Fan({ item, room, tone }: Props) {
  const H = bodyHeight(item, room)
  const k = Math.min(item.width / ITEM_SPECS.fan.width, item.depth / ITEM_SPECS.fan.depth, H / ITEM_SPECS.fan.height)
  const head = Math.max(0.3 * k, H - 0.15 * k)
  const pole = Math.max(0.01, head - 0.17 * k)
  return (
    <group>
      <Cyl size={[0.17 * k, 0.025 * k, 0.17 * k]} position={[0, 0.012 * k, 0]} material={MAT.metal} tone={tone} />
      <Box size={[0.028 * k, pole, 0.028 * k]} position={[0, 0.025 * k + pole / 2, 0]} material={MAT.metal} />
      <group position={[0, head, 0]} scale={k}>
        {/* tilt yoke */}
        <Box size={[0.05, 0.05, 0.022]} position={[0, -0.12, 0]} material={MAT.unit} />
        <mesh geometry={TORUS_GEO} material={MAT.metal} />
        <mesh geometry={TORUS_MID_GEO} material={MAT.metal} />
        {/* cage spokes: one bar spans the guard, so four bars read as eight */}
        {Array.from({ length: FAN_SPOKES }, (_, i) => (
          <Box
            key={i}
            size={[0.005, 0.34, 0.005]}
            rotation={[0, 0, (i * Math.PI) / FAN_SPOKES]}
            material={MAT.metal}
          />
        ))}
        <Cyl size={[0.07, 0.075, 0.07]} rotation={[Math.PI / 2, 0, 0]} material={MAT.unit} tone={tone} />
        {/* Each blade is pitched inside a hub-angle group, so the pitch turns
            about the blade's OWN long axis. Pitching and indexing in one Euler
            can't do that: the default 'XYZ' order applies the hub angle first,
            leaving the pitch on the world Y, and only the 12-o'clock blade
            reads as a helix while the rest go edge-on. */}
        {Array.from({ length: FAN_BLADES }, (_, i) => (
          <group key={i} rotation={[0, 0, (-i * Math.PI * 2) / FAN_BLADES]}>
            <Box
              size={[0.085, 0.135, 0.006]}
              position={[0, 0.085, 0.022]}
              rotation={[0, 0.38, 0]}
              material={MAT.unit}
            />
          </group>
        ))}
      </group>
    </group>
  )
}

/** Humidifier: the tank takes the height, cap and nozzle keep theirs. */
function Humidifier({ item, room, tone }: Props) {
  const r = Math.min(item.width, item.depth) / 2
  const nozzle = bodyHeight(item, room)
  const cap = Math.min(0.14, nozzle * 0.3)
  const tank = nozzle - cap
  return (
    <group>
      <Cyl size={[r * 1.8, tank, r * 1.8]} position={[0, tank / 2, 0]} material={MAT.unit} tone={tone} />
      {/* tank seam + water line */}
      <Cyl size={[r * 1.86, 0.012, r * 1.86]} position={[0, tank * 0.36, 0]} material={MAT.metal} />
      <Cyl size={[r * 1.84, 0.015, r * 1.84]} position={[0, tank * 0.76, 0]} material={MAT.led} />
      <Cyl size={[r * 1.2, cap * 0.57, r * 1.2]} position={[0, tank + cap * 0.28, 0]} material={MAT.metal} tone={tone} />
      <Cyl size={[r * 0.5, cap * 0.43, r * 0.5]} position={[0, nozzle - cap * 0.21, 0]} material={MAT.body} tone={tone} />
      <mesh
        geometry={MIST_GEO}
        material={MAT.mist}
        position={[0, nozzle + 0.3, 0]}
        scale={[r * 2.4, 0.6, r * 2.4]}
        raycast={noRaycast}
      />
    </group>
  )
}

/** Water tank: round when its footprint is square, otherwise an IBC-style tote in its cage. */
function Tank({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  if (Math.abs(w - d) < 0.05) {
    const D = Math.min(w, d)
    const lid = Math.min(0.06, H * 0.1)
    return (
      <group>
        <Cyl size={[D, H - lid, D]} position={[0, (H - lid) / 2, 0]} material={MAT.tank} tone={tone} />
        <Cyl size={[D * 0.4, lid, D * 0.4]} position={[0, H - lid / 2, 0]} material={MAT.unit} tone={tone} />
        {[0.33, 0.66].map((f) => (
          <Cyl key={f} size={[D * 1.015, 0.02, D * 1.015]} position={[0, H * f, 0]} material={MAT.metal} />
        ))}
        {/* outlet valve on the front */}
        <Cyl size={[0.05, 0.1, 0.05]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, D / 2 + 0.05]} material={MAT.metal} />
        <Box size={[0.08, 0.02, 0.02]} position={[0, 0.14, D / 2 + 0.08]} material={MAT.led} />
      </group>
    )
  }
  const base = Math.min(0.12, H * 0.15)
  const body = H - base - 0.03
  const bars = Math.max(2, Math.round(H / 0.35))
  return (
    <group>
      <Box size={[w, base, d]} position={[0, base / 2, 0]} material={MAT.metal} />
      <Box size={[w - 0.04, body, d - 0.04]} position={[0, base + body / 2, 0]} material={MAT.tank} tone={tone} />
      <Posts w={w} d={d} y0={base} top={H} size={0.025} tone={tone} />
      {Array.from({ length: bars }, (_, i) => {
        const y = base + ((i + 1) * (H - base)) / bars - 0.0125
        return (
          <group key={i}>
            <Box size={[w, 0.025, 0.025]} position={[0, y, d / 2 - 0.0125]} material={MAT.metal} />
            <Box size={[w, 0.025, 0.025]} position={[0, y, -d / 2 + 0.0125]} material={MAT.metal} />
            <Box size={[0.025, 0.025, d]} position={[w / 2 - 0.0125, y, 0]} material={MAT.metal} />
            <Box size={[0.025, 0.025, d]} position={[-w / 2 + 0.0125, y, 0]} material={MAT.metal} />
          </group>
        )
      })}
      <Cyl size={[0.15, 0.04, 0.15]} position={[0, H, 0]} material={MAT.unit} />
      <Cyl size={[0.06, 0.1, 0.06]} rotation={[Math.PI / 2, 0, 0]} position={[0, base + 0.06, d / 2 + 0.03]} material={MAT.metal} />
    </group>
  )
}

/** Centrifugal pump on its base plate: motor along X, volute at +X, suction on the end, discharge up. */
function Pump({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  const plate = Math.min(0.03, H * 0.1)
  const md = Math.min(d * 0.8, (H - plate) * 0.8)
  const vd = Math.min(d * 0.95, H - plate)
  const axis = plate + vd / 2
  const mx = -w * 0.15
  const vx = w * 0.22
  return (
    <group>
      <Box size={[w, plate, d]} position={[0, plate / 2, 0]} material={MAT.metal} tone={tone} />
      <Cyl size={[md, w * 0.5, md]} rotation={[0, 0, Math.PI / 2]} position={[mx, plate + md / 2, 0]} material={MAT.unit} tone={tone} />
      {/* cooling fins on the motor */}
      {[-0.15, 0, 0.15].map((f) => (
        <Cyl key={f} size={[md * 1.06, 0.008, md * 1.06]} rotation={[0, 0, Math.PI / 2]} position={[mx + w * f, plate + md / 2, 0]} material={MAT.metal} />
      ))}
      <Cyl size={[vd, w * 0.18, vd]} rotation={[0, 0, Math.PI / 2]} position={[vx, axis, 0]} material={MAT.unit} tone={tone} />
      <Cyl size={[vd * 0.4, w * 0.12, vd * 0.4]} rotation={[0, 0, Math.PI / 2]} position={[w / 2 - w * 0.05, axis, 0]} material={MAT.metal} />
      <Cyl size={[vd * 0.35, Math.max(0.02, H - axis), vd * 0.35]} position={[vx, axis + (H - axis) / 2, 0]} material={MAT.metal} />
      <Box size={[0.03, 0.012, 0.006]} position={[mx, plate + md * 0.8, md / 2 + 0.004]} material={MAT.led} />
    </group>
  )
}

/** A straight pipe run along X: the length is the item's width, its diameter the depth. */
function Pipe({ item, room, tone }: Props) {
  const w = item.width
  const dia = Math.min(item.depth, bodyHeight(item, room))
  const flange = Math.max(0.01, dia * 0.3)
  // a slim pipe is hard to grab: the hit volume is never thinner than 15 cm
  const hit = Math.max(dia, 0.15)
  return (
    <group>
      <Cyl size={[dia, w, dia]} rotation={[0, 0, Math.PI / 2]} position={[0, dia / 2, 0]} material={MAT.pipe} tone={tone} />
      {[-1, 1].map((sx) => (
        <Cyl
          key={sx}
          size={[dia * 1.5, flange, dia * 1.5]}
          rotation={[0, 0, Math.PI / 2]}
          position={[sx * (w / 2 - flange / 2), dia / 2, 0]}
          material={MAT.metal}
        />
      ))}
      <mesh geometry={UNIT_BOX} material={MAT.hit} scale={[w, hit, hit]} position={[0, dia / 2, 0]} />
    </group>
  )
}

// ── silo ─────────────────────────────────────────────────────────

/**
 * Centrifugal aeration fan at the base of the silo; its outlet duct points at
 * +Z. It keeps its proportions: extra height becomes a plinth under it.
 */
function Aerator({ item, room, tone }: Props) {
  const spec = ITEM_SPECS.aerator
  const H = bodyHeight(item, room)
  const k = Math.min(item.width / spec.width, item.depth / spec.depth, H / spec.height)
  const plinth = H - spec.height * k
  return (
    <group>
      {plinth > 0.01 && (
        <Box size={[spec.width * k * 0.9, plinth, spec.depth * k * 0.9]} position={[0, plinth / 2, 0]} material={MAT.metal} tone={tone} />
      )}
      <group position={[0, plinth, 0]} scale={k}>
        <AeratorBody tone={tone} />
      </group>
    </group>
  )
}

function AeratorBody({ tone }: { tone: Tone }) {
  const axisY = 0.5
  return (
    <group>
      <Box size={[0.8, 0.06, 1]} position={[0, 0.03, 0]} material={MAT.body} tone={tone} />
      {[-0.3, 0.3].map((x) => (
        <Box key={x} size={[0.05, axisY - 0.06, 0.05]} position={[x * 0.9, 0.06 + (axisY - 0.06) / 2, -0.15]} material={MAT.metal} />
      ))}
      {/* scroll housing, axis along X */}
      <Cyl size={[0.78, 0.34, 0.78]} position={[0, axisY, -0.15]} rotation={[0, 0, Math.PI / 2]} material={MAT.unit} tone={tone} />
      <Cyl size={[0.3, 0.36, 0.3]} position={[-0.001, axisY, -0.15]} rotation={[0, 0, Math.PI / 2]} material={MAT.louver} />
      {/* motor on the drive side */}
      <Cyl size={[0.28, 0.3, 0.28]} position={[0.32, axisY, -0.15]} rotation={[0, 0, Math.PI / 2]} material={MAT.body} tone={tone} />
      {/* tangential outlet + flange */}
      <Box size={[0.3, 0.3, 0.55]} position={[0, axisY + 0.22, 0.2]} material={MAT.unit} tone={tone} />
      <Box size={[0.38, 0.38, 0.04]} position={[0, axisY + 0.22, 0.49]} material={MAT.metal} />
    </group>
  )
}

// ── curing room ──────────────────────────────────────────────────

function CheeseRack({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  const tiers = clampN(Math.floor((H - 0.1) / 0.4), 1, 6)
  const gap = (H - 0.15) / tiers
  const shelves = useMemo(() => Array.from({ length: tiers }, (_, i) => 0.15 + i * gap), [tiers, gap])
  const wheels = useMemo(() => {
    const nx = Math.max(1, Math.floor(w / 0.35))
    const nz = Math.max(1, Math.floor(d / 0.32))
    if (nx * nz * shelves.length > MAX_INSTANCES) return []
    const dia = Math.min(0.28, (w / nx) * 0.8, (d / nz) * 0.85)
    const h = Math.min(0.11, gap * 0.4)
    const out: THREE.Matrix4[] = []
    for (const y of shelves)
      for (let i = 0; i < nx; i++)
        for (let k = 0; k < nz; k++)
          out.push(mat4([((i + 0.5) * w) / nx - w / 2, y + 0.015 + h / 2, ((k + 0.5) * d) / nz - d / 2], [dia, h, dia]))
    return out
  }, [w, d, shelves, gap])
  return (
    <group>
      <Posts w={w} d={d} top={H} tone={tone} />
      {shelves.map((y, i) => (
        <Box key={i} size={[w, 0.03, d]} position={[0, y, 0]} material={MAT.wood} tone={tone} />
      ))}
      <Box size={[w, 0.03, d]} position={[0, H - 0.015, 0]} material={MAT.metal} tone={tone} />
      <Scatter geometry={UNIT_CYL} material={MAT.cheese} matrices={wheels} />
    </group>
  )
}

/** Hanging frame for cured meats: bars along the width, sausages hanging from them. */
function Hanger({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  const bars = d >= 0.6 ? 3 : 2
  const levels = useMemo(() => (H >= 1.5 ? [H - 0.06, H * 0.5] : [H - 0.06]), [H])
  const len = Math.min(0.45, (H / levels.length) * 0.6)
  const barZ = useMemo(() => Array.from({ length: bars }, (_, i) => -d / 2 + (d * (i + 0.5)) / bars), [bars, d])
  const sausages = useMemo(() => {
    const n = Math.max(1, Math.floor((w - 0.1) / 0.11))
    if (n * bars * levels.length > MAX_INSTANCES) return []
    const out: THREE.Matrix4[] = []
    levels.forEach((y, l) =>
      barZ.forEach((z, b) => {
        for (let i = 0; i < n; i++) {
          const sway = (((i * 7 + b * 3 + l) % 5) - 2) * 0.03
          out.push(mat4([-w / 2 + 0.05 + ((i + 0.5) * (w - 0.1)) / n, y - 0.02 - len / 2, z], [0.05, len / 2, 0.05], [sway, 0, sway]))
        }
      }),
    )
    return out
  }, [w, bars, levels, barZ, len])
  return (
    <group>
      <Posts w={w} d={d} top={H} tone={tone} />
      <Box size={[w, 0.04, 0.04]} position={[0, H - 0.02, -d / 2 + 0.02]} material={MAT.metal} tone={tone} />
      <Box size={[w, 0.04, 0.04]} position={[0, H - 0.02, d / 2 - 0.02]} material={MAT.metal} tone={tone} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box size={[0.06, 0.03, d]} position={[s * (w / 2 - 0.03), 0.015, 0]} material={MAT.metal} />
          {levels.map((y) => (
            <Box key={y} size={[0.04, 0.04, d]} position={[s * (w / 2 - 0.02), y, 0]} material={MAT.metal} />
          ))}
        </group>
      ))}
      {levels.map((y) =>
        barZ.map((z) => <Box key={`${y}-${z}`} size={[w, 0.02, 0.02]} position={[0, y, z]} material={MAT.metal} />),
      )}
      <Scatter geometry={SAUSAGE_GEO} material={MAT.meat} matrices={sausages} />
    </group>
  )
}

const PALLET_H = 0.144

/** Slatted wooden pallet with its load of crates stacked up to the body height. */
function Pallet({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  const boards = useMemo(() => {
    const out: THREE.Matrix4[] = []
    const rows = [-d / 2 + 0.05, 0, d / 2 - 0.05]
    const cols = [-w / 2 + 0.05, 0, w / 2 - 0.05]
    for (const z of rows) {
      out.push(mat4([0, 0.011, z], [w, 0.022, 0.1]))
      out.push(mat4([0, 0.111, z], [w, 0.022, 0.1]))
      for (const x of cols) out.push(mat4([x, 0.061, z], [0.1, 0.078, 0.1]))
    }
    const n = Math.max(3, Math.round(w / 0.17))
    const bw = Math.min(0.1, (w / n) * 0.7)
    for (let i = 0; i < n; i++) out.push(mat4([-w / 2 + bw / 2 + (i * (w - bw)) / (n - 1), 0.133, 0], [bw, 0.022, d]))
    return out
  }, [w, d])
  const crates = useMemo(() => {
    const layers = Math.floor((H - PALLET_H) / 0.26)
    const nx = Math.max(1, Math.round(w / 0.6))
    const nz = Math.max(1, Math.round(d / 0.5))
    if (layers < 1 || nx * nz * layers > MAX_INSTANCES) return []
    const out: THREE.Matrix4[] = []
    for (let l = 0; l < layers; l++)
      for (let i = 0; i < nx; i++)
        for (let k = 0; k < nz; k++)
          out.push(
            mat4(
              [-w / 2 + ((i + 0.5) * w) / nx, PALLET_H + 0.125 + l * 0.26, -d / 2 + ((k + 0.5) * d) / nz],
              [w / nx - 0.03, 0.24, d / nz - 0.03],
            ),
          )
    return out
  }, [w, d, H])
  return (
    <group>
      <Scatter geometry={UNIT_BOX} material={MAT.wood} matrices={boards} />
      <lineSegments geometry={UNIT_BOX_EDGES} material={EDGE[tone]} scale={[w, PALLET_H, d]} position={[0, PALLET_H / 2, 0]} raycast={noRaycast} />
      <Scatter geometry={UNIT_BOX} material={MAT.crate} matrices={crates} />
    </group>
  )
}

/** Rolling trolley: four posts on casters, shelves with a few loads. */
function Trolley({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const H = bodyHeight(item, room)
  const wheel = 0.1
  const count = clampN(Math.round((H - wheel - 0.1) / 0.35), 2, 6)
  const gap = (H - wheel - 0.06) / count
  const shelves = useMemo(() => Array.from({ length: count }, (_, i) => wheel + 0.04 + i * gap), [count, gap])
  const loads = useMemo(() => {
    const n = Math.max(1, Math.floor(w / 0.35))
    const h = Math.min(0.14, gap * 0.5)
    const out: THREE.Matrix4[] = []
    shelves.forEach((y, s) => {
      for (let i = 0; i < n; i++) {
        if ((i + s) % 3 === 2) continue
        out.push(mat4([-w / 2 + ((i + 0.5) * w) / n, y + 0.015 + h / 2, 0], [Math.min(0.26, (w / n) * 0.8), h, d * 0.7]))
      }
    })
    return out
  }, [w, d, shelves, gap])
  const cx = w / 2 - 0.06
  const cz = d / 2 - 0.06
  return (
    <group>
      <Posts w={w} d={d} y0={wheel} top={H} size={0.03} tone={tone} />
      {shelves.map((y, i) => (
        <Box key={i} size={[w, 0.02, d]} position={[0, y, 0]} material={MAT.tray} tone={tone} />
      ))}
      <Box size={[w, 0.02, d]} position={[0, H - 0.01, 0]} material={MAT.metal} tone={tone} />
      {[
        [-cx, -cz],
        [cx, -cz],
        [-cx, cz],
        [cx, cz],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Box size={[0.02, 0.04, 0.02]} position={[0, wheel - 0.02, 0]} material={MAT.metal} />
          <Cyl size={[0.07, 0.03, 0.07]} position={[0, 0.035, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.body} />
        </group>
      ))}
      <Scatter geometry={UNIT_BOX} material={MAT.cheese} matrices={loads} />
    </group>
  )
}

/** Evaporator unit: housing with guarded fans on the +Z face, fan count follows the width. */
function Cooler({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const h = bodyHeight(item, room)
  const n = clampN(Math.round(w / 0.7), 1, 6)
  const fr = Math.min(0.19, (w / n) * 0.36, h * 0.36)
  const face = d / 2
  return (
    <group>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} material={MAT.unit} tone={tone} />
      <Box size={[w, 0.03, d]} position={[0, 0.015, 0]} material={MAT.metal} />
      {Array.from({ length: n }, (_, i) => (
        <group key={i} position={[-w / 2 + (w / n) * (i + 0.5), h * 0.58, face + 0.008]}>
          <mesh geometry={TORUS_GEO} material={MAT.metal} scale={fr / 0.17} />
          <Cyl size={[fr * 0.35, 0.02, fr * 0.35]} rotation={[Math.PI / 2, 0, 0]} material={MAT.body} />
          {[0, 1, 2, 3].map((k) => (
            <Box key={k} size={[0.004, fr * 1.9, 0.004]} rotation={[0, 0, (k * Math.PI) / 4]} material={MAT.metal} />
          ))}
        </group>
      ))}
      {[0, 1, 2].map((k) => (
        <Box
          key={k}
          size={[w * 0.9, 0.014, 0.03]}
          position={[0, 0.06 + k * 0.035, face + 0.004]}
          rotation={[0.5, 0, 0]}
          material={MAT.louver}
        />
      ))}
    </group>
  )
}

/** Wall-type extractor: housing at its own size, a round guarded fan on the +Z face, motor behind. */
function Extractor({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const h = bodyHeight(item, room)
  const face = d / 2
  // the fan stays round in any housing
  const k = Math.min(w, h) / 0.6
  return (
    <group>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} material={MAT.unit} tone={tone} />
      <group position={[0, h / 2, 0]} scale={k}>
        <ExtractorFan face={face / k} tone={tone} />
      </group>
    </group>
  )
}

function ExtractorFan({ face, tone }: { face: number; tone: Tone }) {
  return (
    <group>
      <Cyl size={[0.5, 0.02, 0.5]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, face + 0.005]} material={MAT.body} />
      <group position={[0, 0, face + 0.02]}>
        <mesh geometry={TORUS_GEO} material={MAT.metal} scale={1.4} />
        <mesh geometry={TORUS_MID_GEO} material={MAT.metal} scale={1.4} />
        {Array.from({ length: FAN_SPOKES }, (_, i) => (
          <Box key={i} size={[0.005, 0.47, 0.005]} rotation={[0, 0, (i * Math.PI) / FAN_SPOKES]} material={MAT.metal} />
        ))}
        <Cyl size={[0.08, 0.05, 0.08]} rotation={[Math.PI / 2, 0, 0]} material={MAT.unit} tone={tone} />
        {Array.from({ length: 5 }, (_, i) => (
          <group key={i} rotation={[0, 0, (-i * Math.PI * 2) / 5]}>
            <Box size={[0.1, 0.18, 0.006]} position={[0, 0.12, -0.012]} rotation={[0, 0.4, 0]} material={MAT.shell} />
          </group>
        ))}
      </group>
      <Cyl size={[0.16, 0.12, 0.16]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -face - 0.06]} material={MAT.body} />
    </group>
  )
}

/** Convector heater on feet, vertical fins on the front. */
function Heater({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const leg = 0.1
  const h = Math.max(0.05, bodyHeight(item, room) - leg)
  const body = d * 0.45
  const fins = clampN(Math.floor(w / 0.045), 4, 24)
  return (
    <group>
      {[-1, 1].map((s) => (
        <Box key={s} size={[0.04, leg, d]} position={[s * (w / 2 - 0.06), leg / 2, 0]} material={MAT.metal} />
      ))}
      <Box size={[w, h, body]} position={[0, leg + h / 2, 0]} material={MAT.unit} tone={tone} />
      {Array.from({ length: fins }, (_, i) => (
        <Box
          key={i}
          size={[0.012, h * 0.82, 0.03]}
          position={[-w / 2 + (w / fins) * (i + 0.5), leg + h / 2, body / 2 + 0.015]}
          material={MAT.metal}
        />
      ))}
      <Box size={[w * 0.9, 0.012, body * 0.8]} position={[0, leg + h + 0.006, 0]} material={MAT.louver} />
      <Box size={[0.03, 0.012, 0.006]} position={[w * 0.4, leg + h * 0.92, body / 2 + 0.032]} material={MAT.led} />
    </group>
  )
}

/** Dehumidifier cabinet: top grille, water-tank seam, status LED, casters. */
function Dehumidifier({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const h = Math.max(0.1, bodyHeight(item, room))
  const base = 0.05
  return (
    <group>
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sz], i) => (
        <Cyl key={i} size={[0.05, 0.04, 0.05]} position={[sx * (w / 2 - 0.05), 0.02, sz * (d / 2 - 0.05)]} material={MAT.body} />
      ))}
      <Box size={[w, h - base, d]} position={[0, base + (h - base) / 2, 0]} material={MAT.unit} tone={tone} />
      <Box size={[w * 1.01, 0.012, d * 1.01]} position={[0, base + h * 0.35, 0]} material={MAT.metal} />
      <Box size={[w * 0.8, h * 0.28, 0.008]} position={[0, base + h * 0.19, d / 2 + 0.004]} material={MAT.body} />
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} size={[w * 0.85, 0.01, 0.02]} position={[0, h + 0.005, -d * 0.35 + (i * d * 0.7) / 5]} material={MAT.louver} />
      ))}
      <Box size={[0.03, 0.012, 0.006]} position={[w * 0.3, h - 0.08, d / 2 + 0.004]} material={MAT.led} />
    </group>
  )
}

// ── Growcast hardware: lime, with a halo ─────────────────────────

/** Halo size for a piece of hardware of `size`: never smaller than a share of the zone, so it reads in a 15 m silo too. */
const glowSize = (size: number, room: Room) => Math.max(0.45, size, Math.max(room.width, room.length, room.height) * 0.08)

/** Additive halo behind Growcast hardware, so it reads from across a large zone. */
function Glow({ size, y }: { size: number; y: number }) {
  return <sprite material={GLOW_MAT} scale={[size, size, 1]} position={[0, y, 0]} raycast={noRaycast} />
}

/** Growcast+, from the client's model; a plain box stands in while it loads. */
function GrowcastPlus({ tone }: Props) {
  const { width, depth, height } = ITEM_SPECS.growcast_plus
  return (
    <Suspense fallback={<Box size={[width, height, depth]} position={[0, height / 2, 0]} material={GC_MAT[tone]} />}>
      <GrowcastPlusBody tone={tone} height={height} />
    </Suspense>
  )
}

/** Growcast Industria: an electrical board — a plain enclosure with its door lock, nothing on its face. */
function Industria({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const h = bodyHeight(item, room)
  return (
    <group>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} material={GC_MAT[tone]} tone={tone} />
      <Cyl size={[0.03, 0.012, 0.03]} rotation={[Math.PI / 2, 0, 0]} position={[w * 0.4, h / 2, d / 2 + 0.006]} material={MAT.metal} />
    </group>
  )
}

/** Control module: a small square case, status LED on the front, two screws below. */
function ControlModule({ tone }: Props) {
  return (
    <group>
      <Box size={[0.12, 0.12, 0.06]} position={[0, 0.06, 0]} material={GC_MAT[tone]} tone={tone} />
      <Box size={[0.012, 0.012, 0.004]} position={[0.035, 0.095, 0.031]} material={MAT.led} />
      {[-0.03, 0.03].map((x) => (
        <Cyl key={x} size={[0.016, 0.006, 0.016]} position={[x, 0.02, 0.031]} rotation={[Math.PI / 2, 0, 0]} material={MAT.metal} />
      ))}
    </group>
  )
}

/** Expander: a flat strip of ports that chains modules and sensors to the device. */
function Expander({ tone }: Props) {
  return (
    <group>
      <Box size={[0.16, 0.1, 0.05]} position={[0, 0.05, 0]} material={GC_MAT[tone]} tone={tone} />
      {[-0.056, -0.028, 0, 0.028, 0.056].map((x) => (
        <Box key={x} size={[0.018, 0.022, 0.004]} position={[x, 0.045, 0.026]} material={MAT.body} />
      ))}
      <Box size={[0.01, 0.01, 0.004]} position={[0.06, 0.08, 0.026]} material={MAT.led} />
    </group>
  )
}

/** The customer's own equipment: a plain cabinet at the size they give it. */
function Appliance({ item, room, tone }: Props) {
  const { width: w, depth: d } = item
  const h = bodyHeight(item, room)
  return (
    <group>
      <Box size={[w, h, d]} position={[0, h / 2, 0]} material={MAT.unit} tone={tone} />
      <Box size={[w * 0.8, Math.min(0.12, h * 0.15), 0.01]} position={[0, h * 0.82, d / 2 + 0.005]} material={MAT.body} />
      <Box size={[0.03, 0.012, 0.006]} position={[w * 0.3, h * 0.82, d / 2 + 0.012]} material={MAT.led} />
    </group>
  )
}

// ── sensors (all kinds) ──────────────────────────────────────────

/** Procedural stand-in while the sensor mesh loads. */
function SensorPuck({ tone }: { tone: Tone }) {
  return <Box size={[0.06, SENSOR_HEIGHT, 0.06]} position={[0, SENSOR_HEIGHT / 2, 0]} material={GC_MAT[tone]} />
}

function Sensor({ item, room, tone, top }: Props) {
  const y = item.y ?? 0
  // hung from the ceiling (or a silo's roof) on its cable; one standing on the
  // roof, like the outdoor sensor, is already at the top and has none
  const up = top - y - SENSOR_HEIGHT
  const wire = useMemo(() => (y > 0.05 && up > 0.02 ? [0, SENSOR_HEIGHT, 0, 0, SENSOR_HEIGHT + up, 0] : []), [y, up])
  return (
    <group>
      <Suspense fallback={<SensorPuck tone={tone} />}>
        <SensorBody tone={tone} />
      </Suspense>
      {/* a 20 cm sensor vanishes in a 15 m silo: the halo grows with the zone */}
      <Glow size={glowSize(0, room)} y={SENSOR_HEIGHT / 2} />
      {wire.length > 0 && <Lines points={wire} material={LINE.wire} />}
      {/* generous invisible hit volume: a slim sensor is hard to grab */}
      <mesh geometry={HIT_GEO} material={MAT.hit} scale={0.5} position={[0, SENSOR_HEIGHT / 2, 0]} />
    </group>
  )
}

/** Growcast's small products, drawn at one size: they scale evenly, never out of shape. */
const FIXED_PRODUCTS = new Set<ItemType>(['growcast_plus', 'control_module', 'expander'])

/**
 * Every dimension of every item is editable, and no model is ever stretched:
 * each one is built from its own width, depth and height — a taller table has
 * longer legs, not taller plants. Growcast's small products scale evenly; the
 * sensor is the client's product at its real size and never does.
 */
export default function ItemModel(p: Props) {
  const { item, room } = p
  if (item.type === 'sensor') return <Sensor {...p} />
  const model = <Model {...p} />
  let body = model
  if (FIXED_PRODUCTS.has(item.type)) {
    const spec = ITEM_SPECS[item.type]
    const k = Math.min(item.width / spec.width, item.depth / spec.depth, bodyHeight(item, room) / spec.height)
    if (Math.abs(k - 1) > 1e-3) body = <group scale={k}>{model}</group>
  }
  if (!isGrowcast(item.type)) return body
  // the halo sits outside the stretch, so it stays round
  const h = bodyHeight(item, room)
  return (
    <>
      {body}
      <Glow size={glowSize(Math.max(item.width, h) * 1.8, room)} y={h / 2} />
    </>
  )
}

function Model(p: Props) {
  switch (p.item.type) {
    case 'rack':
      return <Rack {...p} />
    case 'table':
      return <Table {...p} />
    case 'light':
      return <Light {...p} />
    case 'climate':
      return <Climate {...p} />
    case 'fan':
      return <Fan {...p} />
    case 'humidifier':
      return <Humidifier {...p} />
    case 'tank':
      return <Tank {...p} />
    case 'pump':
      return <Pump {...p} />
    case 'pipe':
      return <Pipe {...p} />
    case 'aerator':
      return <Aerator {...p} />
    case 'cheese_rack':
      return <CheeseRack {...p} />
    case 'hanger':
      return <Hanger {...p} />
    case 'pallet':
      return <Pallet {...p} />
    case 'trolley':
      return <Trolley {...p} />
    case 'cooler':
      return <Cooler {...p} />
    case 'heater':
      return <Heater {...p} />
    case 'dehumidifier':
      return <Dehumidifier {...p} />
    case 'extractor':
      return <Extractor {...p} />
    case 'sensor':
      return <Sensor {...p} />
    case 'growcast_plus':
      return <GrowcastPlus {...p} />
    case 'growcast_industria':
      return <Industria {...p} />
    case 'control_module':
      return <ControlModule {...p} />
    case 'expander':
      return <Expander {...p} />
    case 'appliance':
      return <Appliance {...p} />
  }
}
