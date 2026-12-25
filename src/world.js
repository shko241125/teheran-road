import { roofFor } from './roof-book.js'
import raw from '../data/corridor.json' with { type: 'json' }
import { clamp } from './sim.js'
export const crossings = [46, 580, 1189, 1913, 2528]
export const stations = [
  ['역삼역', 47],
  ['선릉역', 1182],
  ['삼성역', 2526],
]
export function hash(n) {
  let u = Math.sin(n * 345.234 + 123.975) * 4567.123
  return u - Math.floor(u)
}
const convert = ([z, x]) => [-x, z]
export const roads = raw.roads.map(([id, t, p]) => ({ id, t, p: p.map(convert) }))
export const exits = raw.stations.filter((v) => !v[1]).map(([id, , num, p]) => [num, ...convert(p)])
export const parks = raw.parks.map((v) => v[2].map(convert))
// Smooth the split carriageways at the junction excavation by Samseong.
const guide = [
  [-360, -7],
  [46, 5.9],
  [580, 26.4],
  [1189, 45.2],
  [1913, 68.4],
  [2210, 81.7],
  [2320, 82],
  [2490, 76.5],
  [2554, 77.9],
  [2750, 95.5],
  [3070, 109],
]
// Integrate a smooth change in grade at every survey point. The position,
// tangent and curvature agree on both sides of each 32 m transition.
const grade = guide.map(([z, x], i) => (i ? (x - guide[i - 1][1]) / (z - guide[i - 1][0]) : 0))
const join = 16
function roadCurve(z, order) {
  let i = 1
  while (i < guide.length - 1 && z > guide[i][0]) i++
  const slope = grade[i],
    x = guide[i - 1][1] + slope * (z - guide[i - 1][0])
  const early = z < guide[i - 1][0] + join
  const k = early ? i - 1 : i
  const distance = Math.abs(z - guide[k][0])
  if (k === 0 || k === guide.length - 1 || distance >= join)
    return order === 0 ? x : order === 1 ? slope : 0
  const u = (join - distance) / (2 * join),
    delta = grade[k + 1] - grade[k]
  if (order === 0) return x + 2 * join * delta * u * u * u * (1 - 0.5 * u)
  if (order === 1) return slope + (early ? -1 : 1) * delta * u * u * (3 - 2 * u)
  return (delta * 6 * u * (1 - u)) / (2 * join)
}
export const center = (z) => roadCurve(z, 0)
export const bearing = (z) => -Math.atan(roadCurve(z, 1))
export function roadSteering(z, d, wheelbase) {
  const curvature = roadCurve(z, 2)
  if (!curvature) return 0
  const slope = roadCurve(z, 1)
  return -Math.atan((d * wheelbase * curvature) / (1 + slope * slope) ** 1.5)
}
export const area = (z) => (z > 1580 ? '삼성역' : z > 640 ? '선릉역' : '역삼역')
const bins = new Map(),
  key = (x, z) => Math.floor(x / 40) * 1000 + Math.floor(z / 40)
export const buildings = []
function indexBuildings(data) {
  for (const row of data) {
    const [id, t, points] = row
    const p = points.map(convert)
    // Preserve a continuous drivable lane past two small roadside kiosks.
    if (id === 838313294 || id === 838313295) for (const v of p) v[0] += Math.sign(v[0] - center(v[1])) * 4
    if (p.length < 4) continue
    const xs = p.map((v) => v[0]),
      zs = p.map((v) => v[1])
    const left = Math.min(...xs),
      right = Math.max(...xs),
      top = Math.min(...zs),
      bottom = Math.max(...zs)
    const z = (top + bottom) / 2,
      x = (left + right) / 2
    const w = right - left,
      d = bottom - top
    if (w < 1 || d < 1 || t.building === 'roof') continue
    const home = roofFor(row)
    const osmHeight = parseFloat(t.height) || 0
    const levels = home?.levels || parseFloat(t['building:levels']) || 0
    const h =
      (id === 85032873 && home?.height) ||
      (osmHeight >= levels * 2 && osmHeight) ||
      home?.height ||
      levels * 3.65 ||
      Math.max(5, Math.round((Math.sqrt(w * d) * 0.68 + 4) * (hash(id) + 0.58)))
    const source =
      osmHeight && h === osmHeight
        ? 'osm'
        : home?.height && !home.estimated
          ? 'register'
          : levels
            ? 'levels'
            : home
              ? 'neighbors'
              : 'area'
    const b = {
      x,
      z,
      w,
      d,
      h,
      left,
      right,
      top,
      bottom,
      id,
      p,
      name: t.name,
      levels,
      use: home?.use || 0,
      year: home?.year || 0,
      source,
    }
    buildings.push(b)
    for (let i = Math.floor((left - 4) / 40); i <= Math.floor((right + 4) / 40); i++)
      for (let j = Math.floor((top - 4) / 40); j <= Math.floor((bottom + 4) / 40); j++) {
        const k = i * 1000 + j
        if (!bins.has(k)) bins.set(k, [])
        bins.get(k).push(b)
      }
  }
}
// Keep the existing arrays alive for the collision grid, map and scene.
// Input rows are in stable OSM id order before the first frame and after
// the two districts have been merged.
indexBuildings(raw.buildings)
export function fillBuildings(remaining) {
  if (!raw.west) return false
  raw.buildings.push(...remaining)
  raw.buildings.sort((a, b) => a[0] - b[0])
  indexBuildings(remaining)
  buildings.sort((a, b) => a.id - b.id)
  delete raw.west
  return true
}
export function blocked(x, z, r = 1, record) {
  if (z < -280 || z > 2890 || x < -325 || x > 440) return true
  if (Math.abs(x - center(z)) < 17) return false
  for (const b of bins.get(key(x, z)) || []) {
    if (x < b.left - r || x > b.right + r || z < b.top - r || z > b.bottom + r) continue
    let inside = false
    for (let i = 1; i < b.p.length; i++) {
      let [a, c] = b.p[i - 1],
        [u, v] = b.p[i],
        dx = u - a,
        dz = v - c
      if (v > z != c > z && x < a + (dx * (z - c)) / dz) inside = !inside
      let f = clamp(((x - a) * dx + (z - c) * dz) / (dx * dx + dz * dz || 1), 0, 1)
      if ((a + dx * f - x) ** 2 + (c + dz * f - z) ** 2 < r * r) {
        record?.add(b.id)
        return true
      }
    }
    if (inside) {
      record?.add(b.id)
      return true
    }
  }
  return false
}

export const angleDelta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a))
