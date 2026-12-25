import { buildings, roads, blocked, hash, center } from './world.js'
import { roadWidth } from './ground.js'
const cell = (x, z) => Math.floor(x / 36) + 256 * Math.floor(z / 36)
// Index local road segments so signs are attached to exposed walls facing a street.
let index
function makeIndex() {
  const grid = new Map()
  for (const { p, t } of roads) {
    const w = roadWidth[t.highway] || 0
    if (w < 4 || t.name === '테헤란로') continue
    for (let i = 1; i < p.length; i++) {
      const [x, z] = p[i - 1],
        [x1, z1] = p[i]
      const dx = x1 - x,
        dz = z1 - z,
        length = Math.hypot(dx, dz)
      if (length < 0.7) continue
      const segment = { x, z, dx: dx / length, dz: dz / length, length, w }
      const keys = new Set()
      for (let u = 0; u < length + 15; u += 15) keys.add(cell(x + segment.dx * u, z + segment.dz * u))
      for (const k of keys) {
        if (!grid.has(k)) grid.set(k, [])
        grid.get(k).push(segment)
      }
    }
  }
  return grid
}
export function streetFronts(low = -Infinity, high = Infinity) {
  const grid = (index ??= makeIndex())
  const out = []
  for (const b of buildings) {
    if (b.bottom < low || b.top >= high) continue
    if (b.h < 5.4 || b.z < -300 || b.z > 2920 || b.x < -340 || b.x > 452) continue
    const local = Math.abs(b.x - center(b.z)) < 62
    const candidates = []
    for (let j = 1; j < b.p.length; j++) {
      const [x, z] = b.p[j - 1],
        [x1, z1] = b.p[j],
        l = Math.hypot(x1 - x, z1 - z)
      if (l < 4.6) continue
      const tx = (x1 - x) / l,
        tz = (z1 - z) / l,
        mx = (x + x1) / 2,
        mz = (z + z1) / 2
      const id = cell(mx, mz)
      let best = null,
        cost = Infinity
      for (let i = -1; i <= 1; i++)
        for (let h = -256; h <= 256; h += 256) {
          for (const s of grid.get(id + i + h) || []) {
            const aligned = Math.abs(s.dx * tx + s.dz * tz)
            if (aligned < 0.73) continue
            const along = Math.max(0, Math.min(s.length, (mx - s.x) * s.dx + (mz - s.z) * s.dz))
            const dx = s.x + s.dx * along - mx,
              dz = s.z + s.dz * along - mz
            const distance = Math.hypot(dx, dz)
            if (distance > Math.min(21, s.w * 0.74 + 7) || distance < 2.3) continue
            const normal = dx * tz - dz * tx
            if (Math.abs(normal) < distance * 0.69) continue
            const score = distance + (1 - aligned) * 13
            if (score >= cost) continue
            const nx = tz * Math.sign(normal),
              nz = -tx * Math.sign(normal)
            if (
              blocked(mx + nx * 0.47, mz + nz * 0.47, 0.06) ||
              blocked(mx + nx * 1.36, mz + nz * 1.36, 0.08)
            )
              continue
            if (local && Math.abs(nx) > 0.81 && Math.abs(mx - center(mz)) < 50) continue
            cost = score
            best = {
              x: mx,
              z: mz,
              nx,
              nz,
              width: l,
              road: s.w,
              gap: distance,
              height: b.h,
              use: b.use,
              id: b.id + j * 13,
            }
          }
        }
      if (best) candidates.push(best)
    }
    candidates.sort((a, b) => b.road - a.road || b.width - a.width)
    if (candidates.length > 0) out.push(candidates[0])
    if (
      candidates.length > 1 &&
      Math.abs(candidates[1].nx * candidates[0].nx + candidates[1].nz * candidates[0].nz) < 0.32 &&
      hash(b.id) > 0.64
    )
      out.push(candidates[1])
  }
  return out
}
