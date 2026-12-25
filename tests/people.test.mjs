import { test } from 'node:test'
import assert from 'node:assert/strict'
import { population, move, yieldTo, curbY } from '../src/footpaths.js'
import { solid } from '../src/clearance.js'
import { center } from '../src/world.js'
import { forbidden } from '../src/transit-layout.js'
import { gait, footPose, hipHeight, upper, lower } from '../src/stride.js'
test('Check the entire baked population against buildings, furniture, active routes and road edges', () => {
  const crowd = population()
  assert.equal(crowd.length, 1725)
  let steps = 0
  for (const a of crowd) {
    a.start = 0
    for (let i = 0; i <= Math.ceil(a.elapsed * 10); i++) {
      move(a, i * 0.1)
      assert.ok(Number.isFinite(a.a + a.x + a.z))
      assert.ok(!solid(a.x, a.z, 0.34))
      assert.ok(!forbidden(a.x, a.z))
      assert.ok(Math.abs(a.x - center(a.z)) > 16.26)
      if (a.main) assert.equal(curbY(a.x, a.z), 0.163)
      steps++
    }
  }
  assert.ok(steps > 240000)
})
test('A commuter pauses and turns away from a parked vehicle without changing its position', () => {
  const a = population()[0]
  a.start = 1
  move(a, 0)
  const car = { x: a.x, z: a.z + 2.668, a: 0 },
    initial = { ...car }
  const oldZ = a.z
  for (let i = 1; i <= 60 * 5; i++) {
    move(a, i / 60)
    yieldTo(a, i / 60, 1 / 60, { walk: false }, car)
    assert.ok(Number.isFinite(a.a + a.x + a.z))
    assert.ok(a.z < oldZ + 0.1)
  }
  assert.deepEqual(car, initial)
})
test('Flat-ground foot support follows the ground at both walking and sprint speed', () => {
  for (const speed of [2.35, 6.35]) {
    const g = gait(speed)
    for (let i = 0; i < 2400; i++)
      for (const side of [-1, 1]) {
        const t = i / 2400,
          h = hipHeight(t, g.sprint, 1),
          yaw = (0.104 + 0.083 * g.sprint) * Math.cos(t * 2 * Math.PI)
        const f = footPose(g, t, side, 1, h, yaw)
        assert.ok(f.knee <= 0 && f.knee > -2.49 && f.y > 0)
        const y = h - 0.031 - upper * Math.cos(f.thigh) - lower * Math.cos(f.thigh + f.knee)
        const toe = y - 0.099 * Math.cos(f.pitch) + 0.209 * Math.sin(f.pitch)
        assert.ok(toe >= -1e-6)
        if (!f.support) continue
        const z =
          (-upper * Math.sin(f.thigh) - lower * Math.sin(f.thigh + f.knee)) * Math.cos(yaw) -
          side * 0.081 * Math.sin(yaw)
        assert.ok(Math.abs(toe) < 1e-6)
        assert.ok(Math.abs(z - (f.phase - 0.5 * g.contact) * g.stride) < 1e-6)
      }
  }
})

test('Fixed-speed support remains reachable between walk and sprint, including the gait transition', () => {
  for (let k = 235; k <= 635; k += 2) {
    const g = gait(k / 100)
    for (const side of [-1, 1]) {
      let prev = null
      for (let i = 0; i <= 500; i++) {
        const t = i / 500,
          h = hipHeight(t, g.sprint, 1),
          yaw = (0.104 + 0.083 * g.sprint) * Math.cos(t * Math.PI * 2)
        const f = footPose(g, t, side, 1, h, yaw)
        const y = h - 0.031 - upper * Math.cos(f.thigh) - lower * Math.cos(f.thigh + f.knee)
        const toe = y - 0.099 * Math.cos(f.pitch) + 0.209 * Math.sin(f.pitch)
        assert.ok(toe > -1e-6)
        if (f.support)
          assert.ok(Math.abs(toe) < 1e-6, 'support at ' + g.speed + ' / ' + t + ' off by ' + toe)
        if (prev) assert.ok(Math.abs(f.knee - prev.knee) < 0.17, 'knee discontinuity at ' + g.speed)
        prev = f
      }
    }
  }
})
test('Knee recovery and approximate contact windows follow the running reference at three speeds', () => {
  for (const [speed, angle, phase, last] of [
    [2.5, 92.04, 69, 40],
    [3.5, 107, 68.5, 36],
    [4.5, 119.23, 67, 33],
  ]) {
    const g = gait(speed)
    const flex = Array.from(
      { length: 101 },
      (_, i) => (-footPose(g, i / 100, 1, 1, hipHeight(i / 100, g.sprint, 1)).knee * 180) / Math.PI
    )
    const peak = Math.max(...flex)
    assert.ok(Math.abs(peak - angle) < 2)
    assert.ok(Math.abs(flex.indexOf(peak) - phase) <= 1)
    assert.ok(Math.abs(g.contact * 100 - last) < 0.1)
  }
})
