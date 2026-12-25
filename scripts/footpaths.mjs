// Bake separated, walkable paths at build time. All distances in metres.
import { writeFileSync } from 'node:fs'
import { center, crossings, roads, hash } from '../src/world.js'
import { solid } from '../src/clearance.js'
import { forbidden, streetSites } from '../src/transit-layout.js'
import { crossLanes } from '../src/junctions.js'
import { roadWidth } from '../src/ground.js'
const paths = [],
  wait = [],
  grid = new Map()
const quant = (v) => Math.round(v * 100) / 100
const major = (z) => crossings.some((k) => Math.abs(z - k) < (k === 2528 ? 44 : 24))
const key = (x, z) => Math.floor(x / 4) * 1000 + Math.floor(z / 4)
function reserve(x, z, r) {
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      const k = key(x + 4 * i, z + 4 * j)
      if (!grid.has(k)) grid.set(k, [])
      grid.get(k).push([x, z, r * r])
    }
}
function unsafe(x, z) {
  if (solid(x, z, 0.68) || forbidden(x, z)) return true
  if (Math.abs(x - center(z)) < 25 && major(z)) return true
  if (grid.get(key(x, z))?.some(([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 < r)) return true
  for (const lanes of crossLanes)
    for (const r of lanes) {
      const u = (x - r.x0) * r.d
      if (Math.abs(u) <= 201 && Math.abs(z - r.at(u)) < 3.24) return true
    }
  return false
}
for (const p of streetSites) {
  if (p.type !== 'bus' || p.w < 3) continue
  for (const h of [-0.23, 0.067, 0.236]) {
    const u = p.w * h,
      v = 0.8
    const x = p.x + u * Math.cos(p.yaw) + v * Math.sin(p.yaw)
    const z = p.z - u * Math.sin(p.yaw) + v * Math.cos(p.yaw)
    if (unsafe(x, z) || Math.abs(x - center(z)) < 16.93) continue
    reserve(x, z, 1.15)
    wait.push([quant(x), quant(z), quant(Math.PI - p.yaw + (hash(p.id + h) - 0.5) * 0.56)])
  }
}
function submit(list, side) {
  if (list.length < 12) return
  let i = 0
  while (i + 11 < list.length) {
    let end = i + Math.floor(26 + hash(paths.length) * 42)
    if (end >= list.length - 14) end = list.length - 1
    const sample = list.slice(i, end + 1)
    i = end + 4
    // Eliminate collinear nodes. Quantisation error stays under a centimetre.
    const points = []
    for (let j = 0; j < sample.length; j++) {
      const [x, z] = sample[j]
      reserve(x, z, 1.04)
      if (j > 0 && j < sample.length - 1) {
        const [a, b] = sample[j - 1],
          [c, d] = sample[j + 1]
        if (Math.abs(x * 2 - a - c) < 1e-7 && Math.abs(z * 2 - b - d) < 1e-7) continue
      }
      points.push(quant(x), quant(z))
    }
    paths.push([side, points])
  }
}
function avenue(s, offset) {
  // At each half-metre choose the lowest-cost reachable lane in a narrow sidewalk band.
  const levels = 16
  let prev = []
  function finish() {
    const ordered = prev.filter(Boolean).sort((a, b) => a.cost - b.cost)
    const chain = []
    for (let p = ordered[0]; p; p = p.parent) chain.push([p.x, p.z])
    prev = []
    submit(chain.reverse(), 1)
  }
  for (let z = -274; z < 2886; z += 0.5) {
    if (major(z)) {
      if (prev.length) finish()
      continue
    }
    let next = []
    const mid = center(z)
    for (let i = 0; i < levels; i++) {
      const distance = 16.8 + i * 0.39,
        x = mid + distance * s
      if (unsafe(x, z)) continue
      const penalty = Math.abs(distance - offset) * 0.026
      let cost = prev.length ? Infinity : penalty,
        parent
      for (let j = i - 1; j <= i + 1; j++) {
        const p = prev[j]
        if (!p) continue
        const d = i - j
        const value = p.cost + penalty + (i === j ? 0 : 0.57) + (p.direction === d ? 0 : 0.41)
        if (value < cost) {
          cost = value
          parent = p
        }
      }
      if (cost < Infinity)
        next[i] = { x, z, cost, parent, direction: parent ? i - prev.indexOf(parent) : 0 }
    }
    if (!next.length && prev.length) {
      finish()
      z -= 0.5
    } else prev = next
  }
  finish()
}
for (const side of [1, -1]) {
  avenue(side, 19.79)
  avenue(side, 21.44)
}
// Include mapped footways and selected quiet local streets. Keep the mission route clear.
for (const pass of [0, 1]) {
  for (const r of roads) {
    const t = r.t.highway
    if (!(pass ? ['residential', 'tertiary', 'secondary'] : ['footway', 'path', 'pedestrian']).includes(t))
      continue
    if (pass === 1 && hash(r.id) < 0.21) continue
    let list = []
    const shift = pass ? (roadWidth[t] * 0.57 + 0.7) * (hash(r.id + 19) < 0.5 ? -1 : 1) : 0
    for (let j = 1; j < r.p.length; j++) {
      const [a, b] = r.p[j - 1],
        [c, d] = r.p[j],
        l = Math.hypot(c - a, d - b)
      if (l < 0.1) continue
      const dx = (c - a) / l,
        dz = (d - b) / l
      for (let s = 0; s < l; s += 0.5) {
        const x = a + s * dx + shift * dz,
          z = b + s * dz - shift * dx
        const last = list.at(-1)
        if (last && Math.hypot(x - last[0], z - last[1]) > 0.64) {
          submit(list, 0)
          list = []
        }
        if (Math.abs(x - center(z)) < 24 || unsafe(x, z)) {
          submit(list, 0)
          list = []
        } else list.push([x, z])
      }
    }
    submit(list, 0)
  }
}
// Separate, hand-routed concourse walks stay on one level and leave
// both the stair mouth and the running event free. Keep original IDs.
const square = [
  [174, 2427.18, 180, 2431, 202, 2429.58, 211, 2431.24],
  [174, 2433.7, 212, 2431.1],
  [178, 2435.77, 203, 2434.12],
  [178.4, 2443.04, 207, 2441.01],
  [190, 2424.1, 213.3, 2422.57],
  [178.2, 2425.18, 187, 2424.54],
  [173, 2440.78, 171.3, 2427.01],
  [214.4, 2440.77, 213.2, 2422.84],
  [191.4, 2440.7, 190.6, 2424.9],
  [197.6, 2441.1, 196.4, 2424.3],
  [169.1, 2448.2, 173.8, 2444.96, 179, 2443.4],
  [170.4, 2424.04, 178.86, 2424.8],
  [165.7, 2445.7, 163.4, 2431.3, 160.6, 2427.8],
  [134.1, 2436.14, 139.6, 2450.81, 158, 2451.44],
  [132.5, 2428.1, 146.52, 2427.08, 158.8, 2430.07],
  [135.73, 2454.65, 159.36, 2454.05, 164.1, 2451.72],
  [173.1, 2450.02, 216.22, 2446.98],
  [184.2, 2446.54, 213.46, 2444.53],
  [168.55, 2418.11, 178.9, 2416.99, 209.75, 2414.89],
  [182, 2456.4, 214.62, 2454.5],
]
const data = JSON.stringify({ paths, wait, square })
writeFileSync('data/footpaths.json', data + '\n')
console.log(
  'Avenue',
  paths.filter(([s]) => s).length,
  'side',
  paths.filter(([s]) => !s).length,
  'waiting',
  wait.length,
  'bytes',
  data.length
)
