import { fleetBody } from '../src/fleet-body.js'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
export function inspectFleet(model, detail) {
  const axle = model === 'van' ? 1.39 : 1.356
  const t = {
    model,
    detail,
    bounds: [100, -100, 0, 100, -100],
    parts: 0,
    vertices: 0,
    triangles: 0,
    boxes: 0,
    badNormals: 0,
    intrusion: 0,
    closest: 1,
    samples: 0,
  }
  const { bounds: r } = t
  function measure(x, h, z) {
    r[0] = Math.min(r[0], h)
    r[1] = Math.max(r[1], h)
    r[2] = Math.max(r[2], Math.abs(x))
    r[3] = Math.min(r[3], z)
    r[4] = Math.max(r[4], z)
    if (Math.abs(x) < 0.455 || h > 0.825 || Math.abs(Math.abs(z) - axle) > 0.51) return
    const dx = Math.abs(x) - 0.813,
      dz = z - Math.sign(z) * axle
    const limit = z > 0 ? 0 : model === 'retriever' ? 0.631 : 0.165
    for (let i = limit ? -5 : 0; i <= (limit ? 5 : 0); i++) {
      const a = (limit * i) / 5,
        x0 = dx * Math.cos(a) + dz * Math.sin(a),
        z0 = dz * Math.cos(a) - dx * Math.sin(a)
      const gap = Math.max(Math.abs(x0) - 0.107, Math.hypot(h - 0.352, z0) - 0.351)
      t.samples++
      if (gap < -0.0001) t.intrusion++
      if (gap < t.closest) {
        t.point = [x, h, z, a]
        t.closest = gap
      }
    }
  }
  fleetBody(
    model,
    detail,
    (g, c, k, offset) => {
      const p = g.attributes.position,
        n = g.attributes.normal
      t.parts++
      t.vertices += p.count
      t.triangles += g.index.count / 3
      if (offset != null) return // trim above the waist
      for (let i = 0; i < p.count; i++) {
        if (Math.abs(Math.hypot(n.getX(i), n.getY(i), n.getZ(i)) - 1) > 0.02) t.badNormals++
        measure(p.getX(i), p.getY(i), p.getZ(i))
      }
      const ix = g.index.array
      for (let i = 0; i < ix.length; i += 3) {
        const a = ix[i],
          b = ix[i + 1],
          c = ix[i + 2]
        if (Math.min(p.getY(a), p.getY(b), p.getY(c)) > 0.826) continue
        for (let u = 0; u <= 6; u++)
          for (let v = 0; v <= 6 - u; v++) {
            const w = 6 - u - v
            measure(
              (p.getX(a) * u + p.getX(b) * v + p.getX(c) * w) / 6,
              (p.getY(a) * u + p.getY(b) * v + p.getY(c) * w) / 6,
              (p.getZ(a) * u + p.getZ(b) * v + p.getZ(c) * w) / 6
            )
          }
      }
    },
    () => {
      t.boxes++
    }
  )
  return t
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const rows = []
  for (const model of ['saloon', 'taxi', 'estate', 'van', 'retriever'])
    for (const detail of [true, false]) {
      const r = inspectFleet(model, detail)
      rows.push(r)
      console.log(
        model,
        detail,
        r.samples,
        r.intrusion,
        r.closest.toFixed(5),
        r.point.map((n) => +n.toFixed(3))
      )
    }
  if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(rows, null, 2) + '\n')
  for (const r of rows) assert.equal(r.badNormals + r.intrusion, 0)
}
