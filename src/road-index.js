import { center, roads } from './world.js'
import { roadWidth } from './ground.js'
import { clamp } from './sim.js'

// OSM street centre lines in the same local frame as the rendered pavement.
const tile = 32
const index = (x, z) => Math.floor(x / tile) * 1000 + Math.floor(z / tile)
const bins = new Map()
export const segments = []
for (const r of roads) {
  const w = roadWidth[r.t.highway]
  if (!w || w < 4 || (r.t.name === '테헤란로' && w > 10)) continue
  for (let i = 1; i < r.p.length; i++) {
    const [x, z] = r.p[i - 1],
      [u, v] = r.p[i],
      l = Math.hypot(u - x, v - z)
    if (l < 0.38) continue
    const segment = {
      x,
      z,
      u,
      v,
      l,
      w,
      dx: (u - x) / l,
      dz: (v - z) / l,
      id: r.id,
      name: r.t.name,
      kind: r.t.highway,
    }
    segments.push(segment)
    for (
      let a = Math.floor((Math.min(x, u) - 26) / tile);
      a <= Math.floor((Math.max(x, u) + 26) / tile);
      a++
    )
      for (
        let b = Math.floor((Math.min(z, v) - 26) / tile);
        b <= Math.floor((Math.max(z, v) + 26) / tile);
        b++
      ) {
        const k = a * 1000 + b
        if (!bins.has(k)) bins.set(k, [])
        bins.get(k).push(segment)
      }
  }
}
export function street(x, z) {
  const diff = Math.abs(x - center(z))
  let name = diff < 27 ? '테헤란로' : '',
    d = diff < 27 ? diff : Infinity,
    width = 32,
    best = diff < 27 ? diff - 17 : Infinity
  let id = null
  for (const s of bins.get(index(x, z)) || []) {
    const t = clamp((x - s.x) * s.dx + (z - s.z) * s.dz, 0, s.l)
    const dx = x - s.x - t * s.dx,
      dz = z - s.z - t * s.dz,
      r = Math.sqrt(dx * dx + dz * dz)
    if (r > 25) continue
    const value = r - s.w * 0.475 + (s.name ? 0 : 5.63)
    if (value < best) {
      best = value
      d = r
      name = s.name || '이면도로'
      width = s.w
      id = s.id
    }
  }
  return { name: name || '건물 사이', d, id, width }
}
export function currentStreet(x, z) {
  return street(x, z).name
}
