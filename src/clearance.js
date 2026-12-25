import { groveFixtures } from './grove-plan.js'
import { inAtrium, steelFixtures } from './steel-plan.js'
import { courtFixtures } from './glass-layout.js'
import { plazaFixtures } from './square-plan.js'
import { relay } from './episode.js'
import { blocked as building, center } from './world.js'
import { streetSites, avenueProps } from './transit-layout.js'
const grid = new Map()
const key = (x, z) => Math.floor(x / 12) * 1000 + Math.floor(z / 12)
function add(x, z, yaw, w, d, h = 3.35) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const margin = Math.sqrt(w * w + d * d) / 2 + 2.3
  const block = { x, z, c, s, w: w * 0.5, d: d * 0.5, h }
  for (let i = Math.floor((x - margin) / 12); i <= Math.floor((x + margin) / 12); i++) {
    for (let j = Math.floor((z - margin) / 12); j <= Math.floor((z + margin) / 12); j++) {
      const k = 1000 * i + j
      if (!grid.has(k)) grid.set(k, [])
      grid.get(k).push(block)
    }
  }
}
for (let { type, x, z, yaw, w, d } of streetSites) {
  const feature = (u, v, W, D, h) =>
    add(x + Math.cos(yaw) * u + Math.sin(yaw) * v, z - Math.sin(yaw) * u + Math.cos(yaw) * v, yaw, W, D, h)
  if (type === 'exit' && w > 1) feature(0, 0, w - 0.12, d - 0.09)
  else if (type === 'bus' && w > 1) {
    feature(0, 0.22 - d / 2, w - 0.21, 0.206)
    feature(0.06 * w, -0.376, 0.6 * w, 0.662, 1.05)
    for (const s of [-1, 1]) feature(s * w * 0.46, 0.408, 0.19, 0.22)
  } else if (type === 'bike') feature(0, 0, w - 0.054, 1.52, 1.2)
  else if (type === 'charge') feature(0.27, 0, 0.93, 0.52, 2.89)
  else feature(0, 0, 0.204, 0.204, 6.85)
}
plazaFixtures(add)
courtFixtures(add)
steelFixtures(add)
groveFixtures(add)
add(relay.x, relay.z, 0, 0.862, 0.875, 2.261)
for (let p of avenueProps) add(p.x, p.z, 0, p.lamp ? 0.28 : 0.32, p.lamp ? 0.28 : 0.32, 6.5)
export function hitsFixture(x, z, r = 0.36, y = 0) {
  if (Math.abs(x - center(z)) < 16 - r) return false
  const samples = grid.get(key(x, z))
  if (!samples) return false
  for (const b of samples) {
    if (y > b.h) continue
    const dx = x - b.x,
      dz = z - b.z
    const u = Math.max(0, Math.abs(dx * b.c - dz * b.s) - b.w)
    const v = Math.max(0, Math.abs(dx * b.s + dz * b.c) - b.d)
    if (u * u + v * v < r * r) return true
  }
  return false
}
export function solid(x, z, r = 1, y = 0) {
  return (building(x, z, r) && !inAtrium(x, z, r)) || hitsFixture(x, z, r, y)
}
