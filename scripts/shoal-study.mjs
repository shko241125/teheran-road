import { Group } from 'three'
import { writeFileSync } from 'node:fs'
import { makeTank } from '../src/steel-water.js'

export function swimStudy(steps = 3600, hz = 30) {
  const mesh = makeTank(new Group(), { value: 0 }).getObjectByName('Tide • shoals')
  const { sin, cos, sqrt } = Math
  const xyz = mesh.geometry.attributes.position.array,
    parts = mesh.geometry.attributes.part.array
  let inside = 100,
    outside = 0,
    minY = 10,
    maxY = 0,
    minSphere = 10,
    samples = 0
  let near = Infinity,
    closest = [],
    contacts = 0
  const fish = []
  for (let i = 0; i < mesh.count; i++)
    fish.push({
      i,
      params: mesh.instanceMatrix.array.subarray(16 * i, 16 * i + 16),
      line: new Float64Array(18),
    })
  for (let step = 0; step < steps; step++) {
    const t = step / hz
    for (const f of fish) {
      const p = f.params,
        n = p[12],
        speed = p[13],
        scale = p[0]
      const angle = n + t * speed,
        S = sin(angle),
        C = cos(angle)
      const bob = angle * 2.63 + n * 17,
        drift = n * 12.8 + t * 0.71
      const r = p[14] + 0.084 * sin(drift),
        dr = 0.084 * 0.71 * cos(drift)
      const x = (f.x = r * C),
        y = (f.y = p[1] + 0.139 * sin(bob)),
        z = (f.z = r * S)
      const tick = t * 6.7 + 17.12 * n
      let fx = dr * C - r * speed * S,
        fy = 0.139 * 2.63 * speed * cos(bob),
        fz = dr * S + r * speed * C
      const L = sqrt(fx * fx + fy * fy + fz * fz)
      fx /= L
      fy /= L
      fz /= L
      const h = sqrt(fx * fx + fz * fz)
      const rx = -fz / h,
        rz = fx / h
      const ux = -rz * fy,
        uy = h,
        uz = rx * fy
      for (let k = 0; k < xyz.length / 3; k++) {
        const a = xyz[k * 3]
        const q = Math.max(0, Math.min(1, (a + 0.49) / 0.67)),
          w = 1 - q * q * (3 - 2 * q)
        const b = xyz[k * 3 + 1] + (parts[k] > 2.5 ? 0.024 * sin(tick * 0.56) : 0)
        const c = xyz[k * 3 + 2] + sin(tick + 5.4 * a) * w * w * 0.092
        const dx = x + scale * (a * fx + b * ux + c * rx),
          dy = y + scale * (a * fy + b * uy),
          dz = z + scale * (a * fz + b * uz + c * rz)
        const R = dx * dx + dz * dz
        inside = Math.min(inside, R)
        outside = Math.max(outside, R)
        minY = Math.min(minY, dy)
        maxY = Math.max(maxY, dy)
        minSphere = Math.min(minSphere, 2.96 - sqrt(R + (dy - 2.46) ** 2))
        samples++
      }
      for (let k = 0; k < 6; k++) {
        const d = (-0.18 + k * 0.073) * scale
        f.line[3 * k] = x + d * fx
        f.line[3 * k + 1] = y + d * fy
        f.line[3 * k + 2] = z + d * fz
      }
    }
    // A conservative check of the central body. Projecting overlaps and
    // fin intersections are not the same as a crossing of the two spines.
    for (let j = 0; j < fish.length; j++) {
      const a = fish[j]
      for (let i = 0; i < j; i++) {
        const b = fish[i]
        if (Math.abs(a.y - b.y) > 0.43 || (a.x - b.x) ** 2 + (a.z - b.z) ** 2 > 0.37) continue
        let d2 = 100
        for (let s = 0; s < 18; s += 3)
          for (let q = 0; q < 18; q += 3) {
            const delta =
              (a.line[s] - b.line[q]) ** 2 +
              (0.63 * (a.line[s + 1] - b.line[q + 1])) ** 2 +
              (a.line[s + 2] - b.line[q + 2]) ** 2
            if (delta < d2) d2 = delta
          }
        const gap = sqrt(d2) - 0.055 * (a.params[0] + b.params[0])
        if (gap < 0) contacts++
        if (gap < near) {
          near = gap
          closest = [i, j, t]
        }
      }
    }
  }
  return {
    steps,
    hz,
    schools: 7,
    swimmers: fish.length,
    points: samples,
    innerRadius: sqrt(inside),
    outerRadius: sqrt(outside),
    wallClearance: 1.978 - sqrt(outside),
    floorClearance: minY - 0.437,
    capClearance: 4.506 - maxY,
    sphereClearance: minSphere,
    spineMargin: near,
    closest,
    contacts,
  }
}
if (process.argv.includes('--report')) {
  const report = swimStudy()
  console.log(report)
  writeFileSync('docs/simulation/shoal29.json', JSON.stringify(report, null, 2) + '\n')
}
