import { Group } from 'three'
import { writeFileSync } from 'node:fs'
import { districts } from '../src/landmarks.js'
import { reflectors } from '../src/glass-light.js'
import { glassStack } from '../src/glass-plan.js'
import assert from 'node:assert/strict'
import { buildings } from '../src/world.js'
const b = buildings.find((b) => b.id === 85032873)
const p = b.p
const [x1, z1] = p[7],
  [x2, z2] = p[8]
const yaw = Math.atan2(z2 - z1, x2 - x1)
const dx = Math.cos(yaw),
  dz = Math.sin(yaw)
const q = p.map(([x, z]) => [(x - b.x) * dx + (z - b.z) * dz, (x - b.x) * dz - (z - b.z) * dx])
function fit(series) {
  const cen = [0, 1].map((j) => series.reduce((a, i) => a + q[i][j], 0) / series.length)
  const [a, b] = cen
  let aa = 0,
    bb = 0,
    ab = 0,
    ac = 0,
    bc = 0
  for (const i of series) {
    const x = q[i][0] - a,
      z = q[i][1] - b,
      k = x * x + z * z
    aa += x * x
    bb += z * z
    ab += x * z
    ac += x * k
    bc += z * k
  }
  const c = a + ((ac * bb - bc * ab) / (aa * bb - ab * ab)) * 0.5
  const d = b + ((bc * aa - ac * ab) / (aa * bb - ab * ab)) * 0.5
  const radius = series.reduce((v, i) => v + Math.hypot(q[i][0] - c, q[i][1] - d), 0) / series.length
  return {
    c,
    d,
    r: radius,
    err: Math.max(...series.map((i) => Math.abs(radius - Math.hypot(q[i][0] - c, q[i][1] - d)))),
  }
}

const area = (p) =>
  0.5 *
  Math.abs(
    p.reduce((acc, r, i) => acc + r[1] * p[(i + 1) % p.length][0] - r[0] * p[(i + 1) % p.length][1], 0)
  )
const round = (x) => +x.toFixed(5)
const frame = { origin: [b.x, b.z], yaw, dx, dz }
const areas = glassStack(b).map(({ p, low, high, floor, runs }) => ({
  area: area(p),
  low,
  high,
  floor,
  sections: runs?.map((r) => r.n) || [],
}))
const sets = [
  [6, 5, 4, 3, 2, 1, 0, 23, 22],
  [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
  [22, 21, 20, 19, 18],
]
const runs = sets.map((ids) => ({ ids, ...fit(ids) }))
const lookup = reflectors.map((id) => {
  const { left, right, top, bottom, h } = buildings.find((o) => o.id === id)
  return { id, left, right, top, bottom, h }
})
const parent = { large: new Group() }
const noop = () => {}
districts([b], () => parent, { value: 0 }, { item: noop, bright: noop, glow: noop })
assert.equal(parent.large.children.length, 1)
const { geometry: g } = parent.large.children[0]
const triangles = {}
for (let i = 0; i < g.attributes.position.count; i += 3) {
  const k = g.attributes.layoutInfo.getX(i)
  triangles[k] = (triangles[k] || 0) + 1
}
const report = {
  source: 'OpenStreetMap way/' + b.id,
  height: b.h,
  levels: b.levels,
  year: b.year,
  frame,
  runs,
  areas,
  triangles,
  total: g.attributes.position.count / 3,
  reflectors: lookup,
}
const json = JSON.stringify(report, (k, v) => (typeof v === 'number' ? round(v) : v), 2) + '\n'
console.log(json)
if (process.argv.includes('--report')) writeFileSync('docs/simulation/glass-study24.json', json)
