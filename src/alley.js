// The joins come from the northern carriageways and alleys of Yeoksam.
// Some corners are offset within the road to leave room for both car bodies.
import { center, blocked } from './world.js'
import { angleDelta } from './world.js'
import { clamp } from './sim.js'
export const outbound = [
  [34, 49.5, '논현로'],
  [162.9, 45.8, '논현로94길', 8],
  [170.9, 179.45, '테헤란로27길', 5.6],
  [328, 175.25, '논현로98길', 6.4],
  [329, 239, '논현로98길', 13],
  [366, 303.66, '테헤란로33길', 5.3],
  [265.5, 308.35, '달빛 사진관'],
]
export const inbound = [
  [265.5, 308.35, '테헤란로33길'],
  [183.15, 310.33, '언주로93길', 4.8],
  [190.35, 442, '언주로93길', 11],
  [209, 519, '언주로93길', 14],
  [211, 575.3, '언주로', 9.5],
  [center(575.3) + 12.4, 575.3, '테헤란로', 11],
  [center(95) + 13.45, 95, '역삼역 임시 정류장'],
]
export const dogHome = { x: 259.6, z: 337.5 }
export const pawTrail = [{ x: 259.34, z: 310.92 }, { x: 259.6, z: 320.9 }, { x: 259.6, z: 328.2 }, dogHome]
const meters = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const yaw = (a, b) => Math.atan2(b[0] - a[0], a[1] - b[1])
function buildCourse(nodes) {
  const points = [],
    turns = []
  let length = 0,
    prev = nodes[0]
  function line(to) {
    const from = prev,
      dist = meters(from, to),
      n = Math.max(1, Math.ceil(dist / 0.38))
    const a = yaw(from, to)
    for (let i = 0; i < n; i++) {
      const p = lerp(from, to, i / n)
      points.push({ x: p[0], z: p[1], u: length + (dist * i) / n, a })
    }
    prev = to
    length += dist
  }
  for (let i = 1; i < nodes.length - 1; i++) {
    const a = nodes[i - 1],
      b = nodes[i],
      c = nodes[i + 1]
    const trim = b[3]
    const start = lerp(b, a, trim / meters(a, b)),
      end = lerp(b, c, trim / meters(b, c))
    line(start)
    const entry = length
    const delta = angleDelta(yaw(a, b), yaw(b, c))
    for (let step = 1; step <= 48; step++) {
      const t = step / 48
      line(lerp(lerp(start, b, t), lerp(b, end, t), t))
    }
    turns.push({
      x: b[0],
      z: b[1],
      enter: entry,
      exit: length,
      u: (entry + length) * 0.5,
      name: b[2],
      from: a[2],
      direction: Math.abs(delta) < 0.77 ? 0 : Math.sign(delta),
      delta,
    })
  }
  line(nodes.at(-1))
  points.push({ x: prev[0], z: prev[1], a: points.at(-1).a, u: length })
  function sample(u) {
    let l = 0,
      r = points.length - 1
    if (u <= 0) return points[0]
    if (u >= length) return points[r]
    while (l + 1 < r) {
      const i = (l + r) >> 1
      if (points[i].u > u) r = i
      else l = i
    }
    const a = points[l],
      b = points[r],
      f = (u - a.u) / (b.u - a.u)
    return { x: a.x + f * (b.x - a.x), z: a.z + f * (b.z - a.z), a: a.a + f * angleDelta(a.a, b.a), u }
  }
  function nearest(g, last = 0) {
    const min = last - 10,
      max = last + 12
    let best = Infinity,
      choice = null
    let l = 0,
      r = points.length - 1
    while (l < r) {
      const i = (l + r) >> 1
      if (points[i].u < min) l = i + 1
      else r = i
    }
    for (let i = l; i < points.length && points[i].u <= max; i++) {
      const p = points[i],
        d = (p.x - g.x) ** 2 + (p.z - g.z) ** 2
      if (d < best) {
        choice = p
        best = d
      }
    }
    return choice || points[0]
  }
  return {
    nodes,
    points,
    turns,
    required: turns.filter((t) => t.direction),
    sample,
    nearest,
    length,
    end: points.at(-1),
  }
}
export const alleys = [buildCourse(outbound), buildCourse(inbound)]
