// Forecourt coordinate system follows the long northern edge of the west
// polygon, not the simulation's x axis. Distances are in projected metres.
// Increasing u follows Teheran-ro east. Positive v is out toward the avenue.
const dx = 20.7 - 12.3,
  dz = 1838.7 - 1771.9
export const frontage = Math.hypot(dx, dz)
const a = dx / frontage,
  b = dz / frontage
export const steelAngle = Math.atan2(a, b)
export function steelPoint(u, v = 0) {
  return [20.7 + a * u + b * v, 1838.7 + b * u - a * v]
}
export function toForecourt(x, z) {
  const u = x - 20.7,
    v = z - 1838.7
  return [u * a + v * b, u * b - v * a]
}
// Local +z goes into the building. These dimensions are for the playable
// interpretation, not an access or construction plan.
export const atriumYaw = steelAngle - Math.PI / 2
export const hallPoint = (u, d) => steelPoint(u - 12, -d)
export function hallSpace(x, z) {
  const [u, v] = toForecourt(x, z)
  return [u + 12, -v]
}
// Resolve the skew of the side edge in this coordinate system rather
// than extending a rectangle past the east wall.
const [sideU, sideV] = toForecourt(-77.3, 1841)
export const shear = sideU / sideV
export const entryHalf = 2.28,
  tankZ = 16.8,
  tankRadius = 2.13
export const tankX = -shear * tankZ
export const innerWidth = 11.54,
  deskZ = 27.15
export const planters = [
  [-18, -7.8, 8.42, 3.4],
  [-37, -12.5, 9.1, 3.42],
  [-27, -4.2, 4.8, 2.4],
  [9.1, -9.1, 5, 3.2],
  [20, -5.2, 7.4, 3.33],
  [32, 2, 9, 3.46],
  [39, -10.4, 7.7, 2.8],
  [43, 14, 10, 4.3],
]
export const pots = [
  [9.85, 4.53],
  [9.98, 16.37],
  [4.85, 25.91],
]
export const columns = [-11.74, -6, 6, 11.74]
export const seats = [
  [-7.8, 8.84, 1.16, 3.8],
  [9.4, 10.7, 1.16, 4.75],
  [7.3, 23.96, 4.26, 1.07],
]
export function steelFixtures(add) {
  const block = (u, d, w, l, h) => add(...hallPoint(u, d), atriumYaw, w, l, h)
  for (const [u, d, w, l] of planters) {
    block(u, d, w, l, 0.65)
    block(u, d, 0.41, 0.41, 6.5)
  }
  for (const [x, d] of pots) for (const s of [-1, 1]) block(s * x - shear * d, d, 0.807, 0.807, 1.72)
  for (const [u, d, w, l] of seats) block(u - shear * d, d, w, l, 0.57)
  for (const u of columns) block(u, -3.61, 0.29, 0.29, 5)
  for (const u of [-6.6, 6.6]) block(u, -6.68, 0.24, 0.24, 0.85)
}
export function inAtrium(x, z, r) {
  if (r > 0.6 || x < -13 || x > 23 || z < 1811 || z > 1840) return false
  const [u, d] = hallSpace(x, z)
  if (d <= 0.17 + r && Math.abs(u) > entryHalf - r) return false
  if (d < -r - 0.04 || d > deskZ - r || Math.abs(u + d * shear) > innerWidth - r) return false
  return (u - tankX) ** 2 + (d - tankZ) ** 2 > (tankRadius + r) ** 2
}
export function atSteel(x, z) {
  if (inAtrium(x, z, 0)) return true
  if (z < 1769 || z > 1899 || x > 45 || x < -8) return false
  const [u, v] = toForecourt(x, z)
  return u >= -frontage && u < 55 && v > (u < 0 ? -0.4 : -27) && v < 32
}
const inBetween = (a, b, t) => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
const order = (...points) => [...points, points[0]]
// The completion record reports 30 and 20 floors. The map source retains
// its different counts for the building inspector. The heights and the
// two playable footprints are inherited from the city's world transform.
export function retreat(tower, east) {
  const [a, b, c, d] = tower
  // The low wings extend beyond the office floors. Set upper windows on
  // long uninterrupted elevations within the podium, retaining its skew.
  const n = east ? 0.022 : 0.034
  const front = east ? 0.049 : 0.043
  const rear = east ? 0.13 : 0.184
  function at(u, v) {
    return inBetween(inBetween(a, d, u), inBetween(b, c, u), v)
  }
  return order(at(n, front), at(n, 1 - rear), at(1 - n, 1 - rear), at(1 - n, front))
}
export const lowRoof = 22.8
export function steelStack({ id, p, h }) {
  const east = id === 840263996,
    levels = east ? 30 : 20
  const crown = h - (east ? 6.45 : 4.37)
  const layers = []
  const add = (p, low, high, kind, rows) =>
    layers.push({ p, low, high, kind, floor: (high - low) / rows, narrow: 0 })
  let tower
  if (east) {
    // Keep the setbacks on the short northern frontage. The long glass
    // bands start above all three almost collinear survey points.
    tower = order(p[0], p[1], p[2], p[3])
    add(p, 0, lowRoof, 24, 5)
  } else {
    const mid = inBetween(p[1], p[2], 1 - 24 / frontage)
    tower = order(p[0], p[1], mid, steelPoint(-24))
    // A 24 m wide lobby has two full structural bays. Preserve the
    // gap to the east wing as a passage at ground level.
    const hall = order(steelPoint(-24), mid, p[2], p[3])
    add(tower, 0, lowRoof, 24, 5)
    add(hall, 0, lowRoof, 21, 5)
  }
  tower = retreat(tower, east)
  add(tower, lowRoof, crown, 20, levels - 5)
  add(tower, crown, h, 22, 1)
  return layers
}
