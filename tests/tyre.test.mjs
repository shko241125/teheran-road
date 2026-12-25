import { test } from 'node:test'
import assert from 'node:assert/strict'
import { rollingPose, rollTo } from '../src/tire-track.js'
import { angleDelta } from '../src/world.js'
const close = (x, y, d = 1e-6) => assert.ok(Math.abs(x - y) < d, x + ' ' + y)
test('An unmoving or teleported car carries no wheel impulse between roads', () => {
  const p = rollingPose()
  rollTo(p, 0, 1, 0, 0, 2.712)
  rollTo(p, 0, 0.5, 0, 0, 2.712)
  const angle = 0.5 / 0.351
  for (const k of ['fl', 'fr', 'rl', 'rr']) close(p[k], angle)
  const old = { ...p }
  for (let i = 0; i < 40; i++) rollTo(p, 0, 0.5, 0, 0, 2.712)
  assert.deepEqual(p, old)
  rollTo(p, 123, 212, Math.PI, 0.3, 2.712)
  for (const k of ['fl', 'fr', 'rl', 'rr']) close(p[k], angle)
  close(p.angle, 0.3)
  close(Math.tan(Math.PI - p.yaw), Math.tan(0.3) / 2)
})
test('A bend rolls the outside faster than the inside for every wheelbase', () => {
  for (const wb of [2.78, 2.712])
    for (const sign of [-1, 1]) {
      const p = rollingPose(),
        r = 12
      const run = (t) =>
        rollTo(p, sign * r * (1 - Math.cos(t)), -r * Math.sin(t), t * sign, Math.atan((sign * wb) / r), wb)
      run(0)
      const totals = { fl: 0, fr: 0, rl: 0, rr: 0 }
      for (let i = 1; i <= 400; i++) {
        const old = { ...p }
        run(i * 0.003)
        const mid = 0.5 * (p.yaw + old.yaw),
          side = (p.x - old.x) * Math.cos(mid) + (p.z - old.z) * Math.sin(mid)
        close(side, wb * Math.sin((p.yaw - old.yaw) * 0.5), 1e-12)
        for (const key of Object.keys(totals)) totals[key] += angleDelta(old[key], p[key]) * 0.351
      }
      close((totals.fl - totals.fr) * sign, 1.9512, 0.07)
      close((totals.rl - totals.rr) * sign, 1.9512, 0.02)
      assert.ok(totals.fl > totals.rl && totals.fr > totals.rr)
    }
})

import { inspectFleet } from '../scripts/fleet-fit.mjs'
test('Every traffic bodyshell has well formed surfaces and tyre clearance at both detail levels', () => {
  for (const [model, roof] of Object.entries({
    saloon: 1.446,
    taxi: 1.446,
    estate: 1.594,
    van: 1.985,
    retriever: 1.594,
  })) {
    for (const near of [true, false]) {
      const t = inspectFleet(model, near)
      assert.equal(t.intrusion, 0)
      assert.equal(t.badNormals, 0)
      assert.ok(t.samples > 35000 && t.closest > 0.02 && t.closest < 0.04)
      const [bottom, top, halfWidth, front, rear] = t.bounds
      close(top, roof, 0.002)
      close(bottom, 0.132, 0.002)
      close(halfWidth, 0.952, 0.003)
      close(rear - front, 4.61, 0.02)
      assert.ok(t.triangles < (near ? 5600 : 1500))
    }
  }
})
