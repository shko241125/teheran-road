import { Triangle, Vector3 } from 'three'
import { gripHand, rimGeometry, rimSteps } from '../src/driver-grip.js'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// The wheel and fingers share a rigid transform. Measure each actual glove
// vertex once in wheel space, before the assembly rotates. Distances are
// signed along the local outward normal of the nearest triangle.
export function contactStudy() {
  const rows = []
  for (let id = 0; id < 3; id++) {
    const rim = rimGeometry(id, 0xffffff)
    const pos = rim.attributes.position,
      data = rim.index.array
    const wedges = Array.from({ length: rimSteps }, () => [])
    for (let i = 0; i < data.length; i += 3) {
      const tri = new Triangle().setFromAttributeAndIndices(pos, data[i], data[i + 1], data[i + 2])
      wedges[Math.floor(i / 6) % rimSteps].push({ tri, normal: tri.getNormal(new Vector3()) })
    }
    for (let side of [-1, 1]) {
      const glove = gripHand(side, id)
      const xyz = glove.geometry.attributes.position
      const [start, end] = glove.userData.pads
      const min = Array(6).fill(Infinity),
        hits = Array(6).fill(0)
      const v = new Vector3(),
        b = new Vector3(),
        delta = new Vector3()
      let inside = 0
      for (let i = 0; i < xyz.count; i++) {
        v.fromBufferAttribute(xyz, i)
        const phi = Math.floor((rimSteps * Math.atan2(v.y, v.x)) / (2 * Math.PI))
        let best = Infinity,
          sign = 1
        for (let wi = phi - 2; wi <= phi + 2; wi++) {
          const set = wedges[(wi + rimSteps) % rimSteps]
          for (const { tri, normal } of set) {
            tri.closestPointToPoint(v, b)
            const sq = delta.subVectors(v, b).lengthSq()
            if (sq < best) {
              best = sq
              sign = delta.dot(normal) < 0 ? -1 : 1
            }
          }
        }
        const mm = 1000 * sign * Math.sqrt(best)
        const which = i < start ? 0 : i >= end ? 5 : 1 + Math.floor((4 * (i - start)) / (end - start))
        min[which] = Math.min(min[which], mm)
        if (mm < 0) inside++
        if (mm < 0.75) hits[which]++
      }
      rows.push({
        id,
        side,
        vertices: xyz.count,
        triangles: data.length / 3,
        closestMM: min.map((d) => Math.round(d * 10000) / 10000),
        under075: hits,
        inside,
      })
    }
  }
  return rows
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const rows = contactStudy()
  for (let row of rows)
    console.log(row.id, row.side, row.closestMM.join(' '), row.under075.join(','), row.inside)
  if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(rows, null, 2) + '\n')
}
