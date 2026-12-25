// Both levels are from the same ODbL survey as the surrounding buildings.
// The public polygons do not specify a depth, riser height or exact landings.
// A single-valued walk surface (no overlapping floors) keeps locomotion 2.5D.
import data from '../data/details.json' with { type: 'json' }
const outline = (id) => data.squares.find((p) => p[0] === id)[2].slice(0, -1)
export const atriumPit = outline(74056399)
export const forecourt = outline(838309246)
export const dais = outline(838309247)
export const stairLine = data.walkways.find((p) => p[0] === 838309249)[2]
export const depth = 4.8
const A = atriumPit[10],
  B = atriumPit[12]
const width = Math.hypot(B[0] - A[0], B[1] - A[1])
const dx = (A[1] - B[1]) / width,
  dz = (B[0] - A[0]) / width
export const stairHeading = Math.atan2(stairLine[1][0] - stairLine[0][0], stairLine[0][1] - stairLine[1][1])
export const descent = (x, z) => (x - A[0]) * dx + (z - A[1]) * dz
const left = descent(...atriumPit[9]),
  right = descent(...atriumPit[13])
const run = Math.min(left, right) - 0.34,
  gap = 1.86,
  head = 0.61
const flight = (run - 2 * gap - head) / 3
export function between(a, b, f) {
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
}
export function stepPoint(u, f = 0.5) {
  return between(between(A, atriumPit[9], u / left), between(B, atriumPit[13], u / right), f)
}
export const stairEnd = run
export const flights = [0, 1, 2].map((i) => head + i * (gap + flight))
export const tread = flight / 10
export const rise = depth / 30
export function ramp(u) {
  let h = 0
  for (const a of flights) h += Math.min(1, Math.max(0, (u - a) / flight))
  return (-h * depth) / 3
}
export function downstairs(x, z) {
  if (x < 142.8 || x > 218.5 || z < 2411.3 || z > 2450) return false
  let hit = false
  for (let i = 0, j = atriumPit.length - 1; i < atriumPit.length; j = i++) {
    const [u, v] = atriumPit[i],
      [p, q] = atriumPit[j]
    if (v > z !== q > z && x < u + ((p - u) * (z - v)) / (q - v)) hit = !hit
  }
  return hit
}
export const plazaY = (x, z) => (downstairs(x, z) ? ramp(descent(x, z)) : 0)
export const edges = atriumPit.flatMap((a, i) => {
  if (i === 10 || i === 11) return []
  const b = atriumPit[(i + 1) % atriumPit.length]
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    len = Math.hypot(b[0] - a[0], b[1] - a[1])
  const point = (u, v = 0) => [
    a[0] + Math.cos(yaw) * u + Math.sin(yaw) * v,
    a[1] - Math.sin(yaw) * u + Math.cos(yaw) * v,
  ]
  return [{ i, a, b, len, yaw, point }]
})
// Foot and car collision use the same physical surfaces as the geometry.
export const bollards = [1 / 3, 2 / 3].map((f) => stepPoint(-0.25, f))
export const chime = [151.24, 2439.27]
export const tower = [156.8, 2409.7, -1.03]
export const islands = [185, 205].flatMap((x) =>
  [-1, 1].map((s) => [x, 2432.76 - 0.068 * (x - 195) + s * 6.33, 0.068])
)
export const kiosks = [
  [176, 2453.7, 0.067],
  [202, 2452, 0.067],
  [229, 2454, 0.067],
]
export const lindens = Array.from({ length: 6 }, (_, i) => [173.6 + 7.76 * i, 2420.15 - 0.58 * i])
export function plazaFixtures(add) {
  for (const { point, len, yaw, i } of edges) {
    add(...point(len / 2), yaw, len + 0.09, 0.31, 2.3)
    if (i === 0) add(...point(len / 2, 0.47), yaw, 7.59, 0.59, 4.8)
  }
  for (const pos of bollards) add(...pos, 0, 0.17, 0.17, 0.88)
  add(...stepPoint(-0.91, 0.027), 0, 0.145, 0.145, 3.5)
  for (const pos of islands) add(...pos, 4.96, 1.82, 1.41)
  for (const [x, z] of lindens) add(x, z, 0, 1.55, 1.55, 1.62)
  for (const [x, z, yaw] of kiosks) add(x, z, yaw, 7.42, 0.78, 3.82)
  add(...tower, 12.83, 1.75, 29)
  for (let i = 0; i < 10; i++) add(...chime, (i * Math.PI) / 10, 9.25, 1.75, 10)
}

// Frame tangent in local avatar coordinates. All distance values are metres.
export function stairFrame(x, z, a) {
  const u = descent(x, z)
  if (u < -0.94 || u > stairEnd + 0.94 || x < 141 || x > 167 || z < 2409 || z > 2429) return null
  if (u >= 0 && !downstairs(x, z)) return null
  const c = Math.cos(a),
    s = Math.sin(a)
  return { u, across: dx * c + dz * s, back: dz * c - dx * s, base: ramp(u) }
}
export function stepSurface(u) {
  for (let i = 0; i < 3; i++) {
    const n = Math.ceil((u - flights[i] - 0.032) / tread)
    if (n < 10) return -(10 * i + Math.max(0, n)) * rise
  }
  return -depth
}
