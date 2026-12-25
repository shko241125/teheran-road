import { itinerary, clearSegment } from './wayfinding.js'
import { clamp } from './sim.js'
import { angleDelta } from './world.js'
import { currentStreet } from './road-index.js'
const delta = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const angle = (a, b) => Math.atan2(b[0] - a[0], a[1] - b[1])
export const formatDistance = (n) => (n >= 1000 ? (n / 1000).toFixed(2) + ' km' : Math.round(n) + ' m')
function nearest(points, x, z) {
  let index = 0,
    d = Infinity,
    foot
  for (let i = 1; i < Math.min(11, points.length); i++) {
    const [a, b] = points[i - 1],
      [c, e] = points[i]
    const dx = c - a,
      dz = e - b,
      t = clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 0.001), 0, 1)
    const u = a + dx * t,
      v = b + dz * t
    const diff = (x - u) ** 2 + (z - v) ** 2
    if (diff < d) {
      d = diff
      foot = [u, v]
      index = i - 1
    }
  }
  return { foot, d: Math.sqrt(d), index }
}
function pointAt(p, d) {
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 1],
      b = p[i],
      len = delta(a, b)
    if (d <= len && len > 0.0001)
      return [a[0] + ((b[0] - a[0]) * d) / len, a[1] + ((b[1] - a[1]) * d) / len]
    d -= len
  }
  return p.at(-1)
}
export function turn(p, a, total) {
  const from = p[0],
    look = pointAt(p, 13)
  const da = angleDelta(a, angle(from, look))
  if (Math.abs(da) > 2.44) return { dir: '안전한 곳에서 유턴', d: 0, amount: da }
  if (Math.abs(da) > 0.843) return { dir: da > 0 ? '우측으로' : '좌측으로', d: 0, amount: da }
  let distance = 0
  for (let i = 1; i < p.length - 1 && distance < 230; i++) {
    distance += delta(p[i - 1], p[i])
    if (distance < 4) continue
    const entry = pointAt(p, Math.max(0, distance - 18))
    const exit = pointAt(p, distance + 19)
    const amount = angleDelta(angle(entry, p[i]), angle(p[i], exit))
    if (Math.abs(amount) > 0.696) {
      return {
        dir: amount > 0 ? '우회전' : '좌회전',
        amount,
        d: distance,
        street: currentStreet(...pointAt(p, distance + 26)),
      }
    }
  }
  return { dir: total > 240 ? '직진' : '목적지', d: total, amount: 0 }
}
export function updateTrip(g) {
  const pin = g.pin
  if (!pin || g.stage !== 4) {
    g.directions = null
    return null
  }
  let d = g.directions
  if (!d || d.pin !== pin || d.walk !== g.walk)
    g.directions = d = { pin, walk: g.walk, path: [], rev: 0, missed: false }
  const { x, z } = g,
    pos = [x, z]
  let near = nearest(d.path, x, z)
  const refresh =
    !d.path.length || near.d > 13 || (near.foot && near.d > 2.5 && !clearSegment(x, z, ...near.foot, 0.94))
  if (refresh && (!d.missed || Math.hypot(d.x - x, d.z - z) > 5)) {
    d.path = itinerary(g, pin)
    d.missed = d.path.length < 2
    d.x = x
    d.z = z
    d.rev++
    near = nearest(d.path, x, z)
  }
  if (near.index > 0) d.path.splice(0, near.index)
  if (d.path.length < 2) {
    d.vertices = [pos, [pin.x, pin.z]]
    d.total = delta(...d.vertices)
    d.tip = d.total < 12 ? '목적지 부근' : g.walk ? '보행로로 이동' : '도로로 복귀'
    d.arrow = { x: pin.x, z: pin.z }
    d.turn = null
    return d
  }
  d.vertices = [pos, ...(near.foot && near.d > 1 ? [near.foot] : []), ...d.path.slice(1)]
  d.total = 0
  for (let i = 1; i < d.vertices.length; i++) d.total += delta(d.vertices[i - 1], d.vertices[i])
  const t = turn(d.vertices, g.a, d.total)
  d.turn = t
  d.tip =
    t.d <= 6
      ? t.dir
      : t.dir === '목적지' || t.dir === '직진'
        ? t.dir + '  ' + formatDistance(t.d)
        : formatDistance(t.d) + ' 앞  ' + t.dir
  const [a, b] = pointAt(d.vertices, clamp(t.d || 24, 14, Math.max(36, Math.min(120, g.s[3] * 2.3))))
  d.arrow = { x: a, z: b }
  return d
}
