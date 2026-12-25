import fs from 'node:fs'
import { gait } from '../src/stride.js'
import assert from 'node:assert/strict'
export async function rigCheck(p) {
  const speeds = process.argv.includes('--range')
    ? [2.35, 2.4, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.35]
    : [2.35, 6.35]
  const rows = await p.evaluate((paces) => {
    const subject = nightline.garage.inspecting
    const rows = []
    const round = (x) => Math.round(x * 1e5) / 100
    const vertex = subject.root.position.clone(),
      relative = subject.root.matrixWorld.clone()
    for (const { speed, stride: length, contact } of paces) {
      const dt = length / speed / 180
      for (let i = 0; i < 540; i++) subject.update(dt, speed, 0, false)
      const samples = []
      let min = Infinity,
        max = -Infinity,
        peak = -Infinity,
        lowest = Infinity,
        drift = 0
      const phase = []
      // Sample the actual vertices of the work boots in world space.
      for (let i = 0; i < 180; i++) {
        subject.update(dt, speed, 0, false)
        subject.root.updateWorldMatrix(true, true)
        relative.copy(subject.root.matrixWorld).invert()
        for (const { s, foot, pose } of subject.sides) {
          let y = Infinity
          for (const child of foot.children) {
            if (!child.isMesh) continue
            const geom = child.geometry.attributes.position
            const m = child.matrixWorld.elements
            for (let v = 0; v < geom.count; v++) {
              y = Math.min(y, m[1] * geom.getX(v) + m[5] * geom.getY(v) + m[9] * geom.getZ(v) + m[13])
            }
          }
          lowest = Math.min(lowest, y)
          peak = Math.max(peak, y)
          if (!pose.support) continue
          samples.push(y)
          min = Math.min(min, y)
          max = Math.max(max, y)
          vertex.setFromMatrixPosition(foot.matrixWorld).applyMatrix4(relative)
          const expected = (pose.phase - contact / 2) * length
          drift = Math.max(drift, Math.abs(vertex.z - expected))
        }
      }
      rows.push({
        speed,
        vertices: subject.sides[0].foot.children.reduce(
          (n, m) => n + m.geometry.attributes.position.count,
          0
        ),
        samples: 360,
        contacts: samples.length,
        minContact: round(min),
        maxContact: round(max),
        min: round(lowest),
        max: round(peak),
        maxAnkleSlide: round(drift),
      })
    }
    return rows
  }, speeds.map(gait))
  console.log('Boot measurements:', JSON.stringify(rows))
  const tag = process.argv.find((v) => v.startsWith('--boots='))?.slice(8) || 'latest'
  if (!/^[a-z0-9-]+$/.test(tag)) throw new Error('Invalid boot test label')
  fs.writeFileSync(
    'docs/simulation/boots-' + tag + '.json',
    JSON.stringify(
      {
        about:
          'World-space web renderer under Chrome. Values in mm except speed (m/s) and counts. 180 steps/cycle on each side. Full mesh, visual IK and lateral twist included.',
        rows,
      },
      null,
      2
    ) + '\n'
  )
  for (const row of rows) {
    assert.ok(row.contacts > 40)
    assert.ok(row.min > -1 && row.maxContact < 1 && row.maxAnkleSlide < 1)
  }
}
