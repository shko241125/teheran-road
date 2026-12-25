import { solid } from './clearance.js'
import { downstairs } from './square-plan.js'
import { atGrove, axis } from './grove-plan.js'
import { angleDelta } from './world.js'
import { clamp } from './sim.js'

function sight(a, b, pad = 0.55, initial = false) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    d = Math.hypot(dx, dz)
  const n = Math.ceil(d / 0.181)
  for (let k = 1; k <= n; k++) {
    const f = k / n
    const x = a[0] + f * dx,
      z = a[1] + f * dz
    const r = initial ? Math.min(pad, 0.36 + 0.106 * f * d) : pad
    if (solid(x, z, r) || downstairs(x, z)) return false
  }
  return true
}
export function byCar(g) {
  const car = g.car
  return car && Math.hypot(car.x - g.x, car.z - g.z) <= 4.8 && sight([g.x, g.z], [car.x, car.z], 0.24)
}
// A local foot route anchored on the current position, independent of the
// 2.5 m road grid. Use A* only when an unobstructed line isn't available.
// Collapse visible waypoints before walking. No path search in the frame loop.
export function walkBack(x, z, car) {
  const direct = localWalk(x, z, car)
  if (direct || !atGrove(x, z) || car.x > 55 || x <= 60) return direct
  // The terrace can be over 100 m from a car left on Teheran-ro.
  // Split at the mapped pedestrian approach, keeping each search local.
  const entrance = { x: 59, z: axis }
  const street = localWalk(entrance.x, entrance.z, car)
  if (!street) return null
  const inside = localWalk(x, z, entrance)
  if (!inside) return null
  let end = inside
  while (end.next) end = end.next
  end.next = street
  return inside
}
function localWalk(x, z, car) {
  const start = [x, z],
    goal = [car.x, car.z],
    distance = ([u, v]) => Math.hypot(car.x - u, car.z - v)
  const target = { p: goal, car: true }
  if (distance(start) > 72) return null
  if (sight(start, goal, 0.52, true)) return target
  const q = [{ p: start, i: 0, j: 0, g: 0, score: 0 }]
  const best = new Map([[0, 0]])
  const step = 0.72
  for (let left = 0; q.length && left < 1350; left++) {
    let index = 0
    for (let i = 1; i < q.length; i++) if (q[i].score < q[index].score) index = i
    const u = q[index]
    q[index] = q.at(-1)
    q.pop()
    if (u.g > best.get(u.i * 1024 + u.j)) continue
    if ((distance(u.p) < 4.4 || left % 6 === 2) && sight(u.p, goal, 0.5)) {
      const points = [goal]
      for (let node = u; node; node = node.prev) points.push(node.p)
      const path = [points.at(-1)]
      for (let i = points.length - 1; i > 0; ) {
        let j = 0
        while (j < i - 1 && !sight(points[i], points[j], 0.516, i === points.length - 1)) j++
        path.push(points[j])
        i = j
      }
      let next = target
      for (let k = path.length - 2; k > 0; k--) next = { p: path[k], next, car: true }
      return next
    }
    for (let di = -1; di <= 1; di++)
      for (let dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue
        const i = u.i + di,
          j = u.j + dj,
          key = i * 1024 + j
        const g = u.g + step * (di && dj ? Math.SQRT2 : 1)
        if (g > 100 || g + 0.0001 >= (best.get(key) ?? Infinity)) continue
        const p = [x + step * i, z + step * j]
        if (!sight(u.p, p, 0.51, !u.prev)) continue
        best.set(key, g)
        q.push({ i, j, g, p, prev: u, score: g + distance(p) * 1.12 })
      }
  }
  return null
}
export function faceCar(g, controls, initial = false) {
  let node = g.guide
  let gap = Math.hypot(node.p[0] - g.x, node.p[1] - g.z)
  if (node.next && gap < 0.16) {
    node = g.guide = node.next
    gap = Math.hypot(node.p[0] - g.x, node.p[1] - g.z)
  }
  const angle = Math.atan2(node.p[0] - g.x, g.z - node.p[1])
  if (initial) {
    g.s[2] = angle
    g.resetCamera = true
    return
  }
  const turn = angleDelta(g.a, angle)
  g.s[2] += clamp(turn, -0.17, 0.17)
  const slowdown = node.next ? clamp(0.19 + gap * 0.637, 0.22, 1) : 1
  const gas = Math.min(controls.gas || 0, slowdown) * clamp(Math.cos(turn) * 1.3, 0, 1)
  return { ...controls, face: undefined, gas }
}
