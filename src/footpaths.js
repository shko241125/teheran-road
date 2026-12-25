import plan from '../data/footpaths.json' with { type: 'json' }
import { plazaY } from './square-plan.js'
import { hash, center, crossings } from './world.js'
import { clamp } from './sim.js'
const tau = Math.PI * 2
const turn = 0.98
export function curbY(x, z) {
  const offset = Math.abs(x - center(z)),
    slab = Math.round(z / 8) * 8
  return offset > 16.1 &&
    offset < 23.15 &&
    !crossings.some((k) => Math.abs(slab - k) < (k === 2528 ? 40 : 19))
    ? 0.163
    : 0.009
}
function walker(id, flat, main, fixed) {
  const points = [],
    lengths = []
  let l = 0
  for (let i = 0; i < flat.length; i += 2) {
    const x = flat[i],
      z = flat[i + 1]
    if (i > 0) l += Math.hypot(x - flat[i - 2], z - flat[i - 1])
    points.push({ x, z })
    lengths.push(l)
  }
  const start = points[0],
    last = points.at(-1)
  const size = 0.925 + hash(id + 42) * 0.151
  const pace = (1.12 + hash(id + 75) * 0.58) * size
  const elapsed = l / pace
  const style = fixed !== undefined ? (id * 7) % 4 : Math.floor(hash(id * 7) * 4)
  const a = {
    id,
    points,
    lengths,
    length: l,
    size,
    pace,
    elapsed,
    main,
    fixed,
    style,
    start: hash(281 + id) * (elapsed + turn) * 2,
    gate: 0,
    delay: 0,
    frame: -1,
    homeX: (start.x + last.x) * 0.5,
    homeZ: (start.z + last.z) * 0.5,
    x: start.x,
    z: start.z,
    y: curbY(start.x, start.z),
    a: fixed || 0,
    phase: id,
    amp: 0,
  }
  return a
}
export function population() {
  const people = plan.paths.map(([main, flat], i) => walker(i, flat, main))
  for (const [x, z, bearing] of plan.wait) people.push(walker(people.length, [x, z], 0, bearing))
  for (const flat of plan.square) {
    const w = walker(people.length, flat, 0)
    w.y += plazaY(w.x, w.z)
    people.push(w)
  }
  return people
}
function locate(a, d) {
  const l = a.lengths
  let i = Math.max(1, Math.min(l.length - 1, a.gate))
  while (i > 1 && l[i - 1] > d) i--
  while (i < l.length - 1 && l[i] < d) i++
  a.gate = i
  const p = a.points[i - 1],
    q = a.points[i],
    f = (d - l[i - 1]) / (l[i] - l[i - 1])
  a.x = p.x + (q.x - p.x) * f
  a.z = p.z + (q.z - p.z) * f
  a.a = Math.atan2(q.x - p.x, p.z - q.z)
  // Smooth the heading while stepping round a post, without cutting through it.
  const r = a.points[i + 1],
    s = a.points[i - 2]
  if (r && l[i] - d < 0.25) {
    const da = Math.atan2(r.x - q.x, q.z - r.z) - a.a
    a.a += Math.atan2(Math.sin(da), Math.cos(da)) * (0.5 - 2 * (l[i] - d))
  } else if (s && d - l[i - 1] < 0.25) {
    const da = Math.atan2(p.x - s.x, s.z - p.z) - a.a
    a.a += Math.atan2(Math.sin(da), Math.cos(da)) * (0.5 - 2 * (d - l[i - 1]))
  }
}
export function move(a, t) {
  if (a.fixed !== undefined) {
    a.a = a.fixed + 0.067 * Math.sin(t * 0.614 + a.id)
    return a
  }
  const span = a.elapsed + turn
  const time = (a.start + t - a.delay) % (2 * span)
  const reverse = time >= span,
    local = reverse ? time - span : time
  const d = Math.min(a.length, local * a.pace)
  locate(a, reverse ? a.length - d : d)
  const flip = clamp((local - a.elapsed) / turn, 0, 1)
  a.a += (reverse ? Math.PI : 0) + Math.PI * flip * flip * (3 - 2 * flip)
  a.amp = clamp(Math.min(local, a.elapsed - local) * 3, 0, 1)
  a.phase = (d * tau) / (1.45 * a.size)
  return a
}
// Pause for an obstruction, then ease into a turn and walk away.
// No state or collision impulses are added to the vehicle simulation.
export function yieldTo(a, t, dt, who, car) {
  if (a.fixed !== undefined) return
  const sx = Math.sin(a.a),
    cz = -Math.cos(a.a)
  let hold = false
  if (who.walk) {
    const x = who.x - a.x,
      z = who.z - a.z
    hold = x * x + z * z < 1.43 && x * sx + z * cz > 0
  }
  const dx = a.x + 0.77 * sx - car.x,
    dz = a.z + 0.77 * cz - car.z
  if (Math.abs(dx) < 4 && Math.abs(dz) < 4) {
    const c = Math.cos(car.a),
      s = Math.sin(car.a)
    if (Math.abs(dx * c + dz * s) < 1.41 && Math.abs(dx * s - dz * c) < 2.82) hold = true
  }
  if (!hold) {
    a.stalled = 0
    return
  }
  a.stalled = (a.stalled || 0) + dt
  a.amp *= Math.max(0, 1 - a.stalled * 6)
  a.delay += dt
  if (a.stalled > 0.85) {
    const span = a.elapsed + turn
    const u = (t + a.start - a.delay) % (2 * span)
    if (u % span < a.elapsed) {
      const back = span + a.elapsed - u
      a.start += back - u
      if (a.start < a.delay) a.start += Math.ceil((a.delay - a.start) / (span * 2)) * span * 2
    }
    a.stalled = 0
  }
}
