import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useSceneTheme } from '../../scene/theme'
import { FLOW_COLORS, airflowField, particleCounts, type Emitter, type Flow } from '../model/airflow'
import { SILO_ROOF_SLOPE, topAt } from '../model/geometry'
import type { Design } from '../model/schema'
import { noRaycast } from './materials'

/**
 * The airflow as short streaks: each particle leaves an emitter's mouth, is
 * drawn by the extractors, drifts on a little turbulence, and slides along
 * walls and the roof rather than passing through them. Illustrative only;
 * the loop runs only while this is mounted (the canvas renders on demand).
 */

const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo)

type Sim = {
  n: number
  pos: Float32Array
  vel: Float32Array
  age: Float32Array
  life: Float32Array
  owner: Int16Array
  /** each particle's unit's knobs (a plenum's particle takes its aerator's) */
  pw: Float32Array
  sp: Float32Array
}

function makeSim(n: number): Sim {
  return {
    n,
    pos: new Float32Array(n * 3),
    vel: new Float32Array(n * 3),
    age: new Float32Array(n),
    life: new Float32Array(n),
    owner: new Int16Array(n),
    pw: new Float32Array(n).fill(1),
    sp: new Float32Array(n).fill(1),
  }
}

export default function Airflow({ design }: { design: Design }) {
  const { theme, dark } = useSceneTheme()
  const { room } = design
  const field = useMemo(() => airflowField(design), [design])
  const counts = useMemo(() => particleCounts(field.emitters), [field])
  const total = counts.reduce((a, b) => a + b, 0)

  // the arrays follow the particle count; the particles carry on across edits
  const sim = useMemo(() => makeSim(total), [total])
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(total * 6), 3).setUsage(THREE.DynamicDrawUsage))
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(total * 8), 4).setUsage(THREE.DynamicDrawUsage))
    return g
  }, [total])
  useEffect(() => () => geo.dispose(), [geo])

  const mat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: dark ? THREE.AdditiveBlending : THREE.NormalBlending,
      }),
    [dark],
  )
  useEffect(() => () => mat.dispose(), [mat])

  const palette = useMemo(() => {
    const c = new THREE.Color()
    return Object.fromEntries(
      Object.entries(FLOW_COLORS[theme]).map(([k, hex]) => {
        c.set(hex)
        return [k, [c.r, c.g, c.b]]
      }),
    ) as Record<Flow, [number, number, number]>
  }, [theme])

  const spawn = (i: number, e: Emitter, fresh: boolean) => {
    // a plenum parcel belongs to one aerator: its inlet and its knobs
    const src = e.from?.[Math.floor(Math.random() * e.from.length)]
    const power = src?.power ?? e.power
    const spread = src?.spread ?? e.spread
    sim.pw[i] = power
    sim.sp[i] = spread
    const p = sim.pos
    const v = sim.vel
    const j = i * 3
    if (e.kind === 'plenum') {
      // a point on the floor this parcel of air is headed for
      let tx: number
      let tz: number
      if (room.shape === 'round') {
        const r = (room.width / 2 - 0.1) * Math.sqrt(Math.random())
        const a = Math.random() * Math.PI * 2
        tx = Math.cos(a) * r
        tz = Math.sin(a) * r
      } else {
        tx = rand(-room.width / 2, room.width / 2) * 0.97
        tz = rand(-room.length / 2, room.length / 2) * 0.97
      }
      if (fresh) {
        // the first batch is already on its way up, anywhere in the mass
        p[j] = tx
        p[j + 1] = Math.random() * room.height
        p[j + 2] = tz
        v[j] = 0
        v[j + 1] = e.speed * power
        v[j + 2] = 0
      } else {
        // in where an aerator blows, at its outlet's height, then spread under the grain
        const from = src?.at ?? [tx, 0.1, tz]
        p[j] = from[0]
        p[j + 1] = from[1]
        p[j + 2] = from[2]
        // less spread: it heads for a spot nearer the inlet before it climbs
        const dx = (tx - from[0]) * Math.min(1, spread)
        const dz = (tz - from[2]) * Math.min(1, spread)
        const n = Math.hypot(dx, dz) || 1
        const s = rand(0.8, 1.3) * Math.min(1.8, n * 0.45) * power
        v[j] = (dx / n) * s
        v[j + 1] = 0
        v[j + 2] = (dz / n) * s
      }
    } else {
      const a = rand(-1, 1)
      const b = rand(-1, 1)
      for (let k = 0; k < 3; k++) {
        p[j + k] = e.origin[k] + e.spreadU[k] * a + e.spreadV[k] * b
        v[j + k] = (e.dir[k] + rand(-0.12, 0.12) * spread) * e.speed * power * rand(0.75, 1.1)
      }
    }
    sim.life[i] = e.life * rand(0.7, 1.3)
    // the first batch starts part-way through its life, so the flow doesn't pulse
    sim.age[i] = fresh ? Math.random() * sim.life[i] : 0
  }

  // hand the particles out to the emitters (again on every edit)
  const owners = useRef<number>(-1)
  useEffect(() => {
    let i = 0
    counts.forEach((c, k) => {
      for (let n = 0; n < c; n++, i++) {
        const had = sim.owner[i]
        sim.owner[i] = k
        if (owners.current !== sim.n || had !== k) spawn(i, field.emitters[k], true)
      }
    })
    owners.current = sim.n
    // spawn reads the room from this render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim, field, counts])

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta)
    const t = state.clock.elapsedTime
    const { pos: p, vel: v, age, life, owner } = sim
    const R = room.width / 2
    const hx = room.width / 2
    const hz = room.length / 2
    const round = room.shape === 'round'
    const P = geo.attributes.position.array as Float32Array
    const C = geo.attributes.color.array as Float32Array
    for (let i = 0; i < sim.n; i++) {
      const e = field.emitters[owner[i]]
      if (!e) continue
      const power = sim.pw[i]
      const spread = sim.sp[i]
      const j = i * 3
      age[i] += dt
      if (age[i] > life[i]) spawn(i, e, false)
      let x = p[j]
      let y = p[j + 1]
      let z = p[j + 2]
      // still air with a little turbulence, the unit's own lift, the extractors' pull
      // the plenum's air spreads along the floor first, then climbs
      const lift = e.kind === 'plenum' ? e.lift * power * Math.min(1, Math.max(0, (age[i] - 0.8 * spread) / 1.5)) : e.lift
      // turbulence follows the spread knob
      let tx = 0.18 * spread * Math.sin(1.7 * y + 1.3 * z + t * 0.9)
      let ty = lift + 0.1 * spread * Math.sin(1.1 * x + 1.9 * z + t * 0.7)
      let tz = 0.18 * spread * Math.sin(1.5 * x + 1.2 * y + t * 1.1)
      let dead = false
      if (!e.free) {
        for (const s of field.sinks) {
          const dx = s.at[0] - x
          const dy = s.at[1] - y
          const dz = s.at[2] - z
          const dist = Math.hypot(dx, dy, dz)
          if (dist < s.kill) dead = true
          else if (dist < s.radius) {
            const f = (s.strength * Math.sqrt(1 - dist / s.radius)) / dist
            tx += dx * f
            ty += dy * f
            tz += dz * f
          }
        }
      }
      const drag = Math.min(1, dt * (e.kind === 'plenum' ? 0.45 : 0.7))
      v[j] += (tx - v[j]) * drag
      v[j + 1] += (ty - v[j + 1]) * drag
      v[j + 2] += (tz - v[j + 2]) * drag
      x += v[j] * dt
      y += v[j + 1] * dt
      z += v[j + 2] * dt

      if (e.intoWall) {
        if (round ? Math.hypot(x, z) < R : Math.abs(x) < hx && Math.abs(z) < hz) dead = true
      } else if (!e.free) {
        // walls: stay inside and slide along them
        if (round) {
          const r = Math.hypot(x, z)
          if (r > R - 0.03) {
            const nx = x / r
            const nz = z / r
            x = nx * (R - 0.03)
            z = nz * (R - 0.03)
            const vr = v[j] * nx + v[j + 2] * nz
            if (vr > 0) {
              v[j] -= nx * vr
              v[j + 2] -= nz * vr
            }
          }
        } else {
          if (Math.abs(x) > hx - 0.03) {
            x = Math.sign(x) * (hx - 0.03)
            if (v[j] * x > 0) v[j] = 0
          }
          if (Math.abs(z) > hz - 0.03) {
            z = Math.sign(z) * (hz - 0.03)
            if (v[j + 2] * z > 0) v[j + 2] = 0
          }
        }
        if (y < 0.02) {
          y = 0.02
          if (v[j + 1] < 0) v[j + 1] = 0
        }
        // the ceiling, or a silo's cone: slide up it towards the peak
        const top = topAt(room, x, z) - 0.03
        if (y > top) {
          y = top
          const r = Math.hypot(x, z) || 1
          let nx = 0
          let ny = 1
          let nz = 0
          if (round) {
            nx = (x / r) * SILO_ROOF_SLOPE
            nz = (z / r) * SILO_ROOF_SLOPE
            const n = Math.hypot(nx, ny, nz)
            nx /= n
            ny /= n
            nz /= n
          }
          const vn = v[j] * nx + v[j + 1] * ny + v[j + 2] * nz
          if (vn > 0) {
            v[j] -= nx * vn
            v[j + 1] -= ny * vn
            v[j + 2] -= nz * vn
          }
          // out through the vent at the peak; a flat-roofed cell lets it out anywhere
          if (round ? r < 0.4 : e.kind === 'plenum') dead = true
        }
      }
      p[j] = x
      p[j + 1] = y
      p[j + 2] = z
      if (dead) spawn(i, e, false)

      // a streak: bright head, transparent tail, trailing the velocity
      const speed = Math.hypot(v[j], v[j + 1], v[j + 2])
      // the plenum's slow climb gets long streaks, or it reads as dust
      const tail = e.kind === 'plenum' ? 0.6 : 0.12 + 0.35 / (1 + speed * 2)
      const a = Math.min(1, age[i] / 0.4, Math.max(0, (life[i] - age[i]) / 0.8)) * (dark ? 0.7 : 0.8)
      const k = i * 6
      P[k] = p[j]
      P[k + 1] = p[j + 1]
      P[k + 2] = p[j + 2]
      P[k + 3] = p[j] - v[j] * tail
      P[k + 4] = p[j + 1] - v[j + 1] * tail
      P[k + 5] = p[j + 2] - v[j + 2] * tail
      const [r, g, b] = palette[e.flow]
      const q = i * 8
      C[q] = r
      C[q + 1] = g
      C[q + 2] = b
      C[q + 3] = a
      C[q + 4] = r
      C[q + 5] = g
      C[q + 6] = b
      C[q + 7] = 0
    }
    geo.attributes.position.needsUpdate = true
    geo.attributes.color.needsUpdate = true
    // keep the on-demand loop running while the flow is shown
    state.invalidate()
  })

  if (!total || !field.emitters.length) return null
  return <lineSegments geometry={geo} material={mat} frustumCulled={false} raycast={noRaycast} />
}
