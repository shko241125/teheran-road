// Local pedestrian visibility graph. The road router cannot resolve a
// 1.4 m gap between two bollards or turns along an underground stair.
import { solid } from './clearance.js'
import { stepPoint, islands, downstairs } from './square-plan.js'
import { angleDelta } from './world.js'
import { clamp } from './sim.js'

let route
function visible([x, z], [u, v], start = false) {
  const l = Math.hypot(u - x, v - z)
  if (l < 0.001) return true
  const n = Math.ceil(l / 0.16)
  for (let i = 1; i <= n; i++) {
    const f = i / n
    if (solid(x + (u - x) * f, z + (v - z) * f, start ? 0.36 + 0.078 * Math.min(1, f * l * 0.62) : 0.44))
      return false
  }
  return true
}
function bake() {
  const nodes = [
    stepPoint(-1.68),
    stepPoint(1),
    stepPoint(10),
    stepPoint(21.3),
    stepPoint(24),
    [171.7, 2426.6],
    [172.8, 2431.5],
    [172.2, 2444.7],
    [168.4, 2448.1],
    [179, 2424.6],
    [200, 2432],
    [215, 2431],
  ]
  for (const [x, z] of islands)
    for (const s of [-1, 1]) for (const t of [-1, 1]) nodes.push([x + 3.24 * s, z + 1.94 * t])
  // One reverse shortest-path search serves every position in the well.
  const work = nodes.map((p, i) => ({ p, d: i ? Infinity : 0 })).filter((a) => !solid(...a.p, 0.44))
  const out = []
  while (work.length) {
    work.sort((a, b) => b.d - a.d)
    const u = work.pop()
    if (!Number.isFinite(u.d)) break
    out.push(u)
    for (const v of work) {
      const d = u.d + Math.hypot(u.p[0] - v.p[0], u.p[1] - v.p[1])
      if (d < v.d && visible(v.p, u.p)) {
        v.d = d
        v.next = u
      }
    }
  }
  return out
}
export function plazaGuide(x, z) {
  route ??= bake()
  let best = null,
    cost = Infinity
  for (const u of route) {
    const d = u.d + Math.hypot(x - u.p[0], z - u.p[1])
    if (d < cost && visible([x, z], u.p, true)) {
      best = u
      cost = d
    }
  }
  return best
}
export function turnToExit(g, first = false) {
  let u = g.guide
  if (!u) return
  if (!g.walk || !downstairs(g.x, g.z)) {
    g.guide = null
    return
  }
  while (u.next && Math.hypot(u.p[0] - g.x, u.p[1] - g.z) < 0.21) u = u.next
  g.guide = u
  const a = Math.atan2(u.p[0] - g.x, g.z - u.p[1])
  if (first) {
    g.s[2] = a
    g.resetCamera = true
  } else g.s[2] += clamp(angleDelta(g.a, a), -0.29, 0.29)
}
