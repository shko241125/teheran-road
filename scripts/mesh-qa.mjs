import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function meshQA({ open, checks }) {
  const p = await open(1440, 900)
  await p.evaluate(async () => {
    await nightline.kit?.request()
  })
  const measures = await p.evaluate(() => {
    const result = {}
    const measure = (object) => {
      let bytes = 0,
        vertices = 0,
        triangles = 0,
        count = 0
      const seen = new Set()
      object.traverse((m) => {
        if (!m.isMesh) return
        const g = m.geometry
        if (seen.has(g)) return
        seen.add(g)
        count++
        for (const attr of Object.values(g.attributes)) bytes += attr.array.byteLength
        bytes += g.index?.array.byteLength || 0
        const n = g.attributes.position.count
        vertices += n
        triangles += (g.index?.count || n) / 3
      })
      return { count, bytes, vertices, triangles: Math.round(triangles) }
    }
    result.gt = measure(nightline.vehicle.root)
    result.walker = measure(nightline.walker.root)
    return result
  })
  assert.ok(measures.gt.triangles > 50000)
  assert.ok(measures.walker.triangles > 50000)
  console.log(measures)
  const tag =
    process.argv
      .find((x) => x.startsWith('--tag='))
      ?.slice(6)
      .replace(/[^a-zA-Z0-9_-]/g, '') || 'current'
  fs.writeFileSync('docs/simulation/meshes-' + tag + '.json', JSON.stringify(measures, null, 2) + '\n')
  await p.close()
  checks.push('Unique GT and street character attribute/index bytes, excluding textures')
}
