// Compare tyre movement in metres with the direction and the rotation
// used to draw the rim. Sample all four contact patches before projection.
import { crossLanes } from '../src/junctions.js'
import { center, bearing, roadSteering } from '../src/world.js'
import { rollTo, rollingPose } from '../src/tire-track.js'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { group, interval } from './tyre-check.mjs'
const radius = 0.351,
  all = []
for (const fps of [20, 30, 60, 120])
  for (const roads of ['side', 'main']) {
    const before = group(),
      after = group()
    for (const wb of [2.712, 2.78]) {
      const routes = roads === 'side' ? crossLanes.flat() : [{ d: -1 }, { d: 1 }]
      for (const r of routes) {
        const road = roads === 'side' ? r.i + ' / ' + r.d : 'Teheran / ' + r.d
        const cur = rollingPose(),
          prev = {},
          prevSim = {},
          sample = {}
        const isSide = roads === 'side'
        const extent = isSide ? 199.99 : 1589.99
        const speed = isSide ? 11.6 : 16
        let arc = 0,
          steps = 0
        for (let m = -extent; m <= extent; m += speed / fps) {
          let x, z, tangent, steer
          if (isSide) {
            sample.u = m
            r.locate(sample)
            x = sample.x
            z = sample.z
            tangent = sample.a
            steer = Math.atan(sample.curvature * wb)
          } else {
            z = 1300 + m * r.d
            x = center(z)
            tangent = bearing(z) + (r.d > 0 ? Math.PI : 0)
            steer = roadSteering(z, r.d, wb)
          }
          if (steps) arc += isSide ? Math.hypot(x - cur.x, z - cur.z) : speed / fps
          const q = arc / radius
          const sim = { legacy: true, x, z, yaw: tangent, angle: steer, fl: q, fr: q, rl: q, rr: q }
          rollTo(cur, x, z, tangent, steer, wb)
          if (steps++) {
            interval(prevSim, sim, before, fps, road, isSide ? m : z, wb)
            interval(prev, cur, after, fps, road, isSide ? m : z, wb)
          }
          Object.assign(prev, cur)
          Object.assign(prevSim, sim)
        }
      }
    }
    for (const item of [before, after])
      for (const m of [item.front, item.rear]) {
        m.mean /= m.contacts
        m.rollingMean /= m.contacts
      }
    all.push({ fps, roads, before, after })
    console.log(
      fps,
      roads,
      [
        before.rear.max,
        before.front.max,
        after.rear.max,
        after.front.max,
        before.front.rollingMax,
        after.front.rollingMax,
      ]
        .map((r) => r.toFixed(7))
        .join(' ')
    )
  }
if (process.argv[2])
  writeFileSync(
    process.argv[2],
    JSON.stringify(all, (k, v) => (typeof v === 'number' ? +v.toFixed(10) : v), 2) + '\n'
  )
for (const { after } of all) {
  assert.ok(after.rear.max < 0.00001 && after.front.max < 0.003)
  assert.ok(after.rear.rollingMax < 0.00001 && after.front.rollingMax < 0.00001)
  assert.equal(after.front.negative + after.rear.negative, 0)
}
