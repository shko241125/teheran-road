import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { Game } from '../src/play.js'
import { totalJump, windup, touchDown, flightTicks, flightFrame } from '../src/leap.js'
import { weightShift } from '../src/balance.js'
import { gait, footPose, hipHeight } from '../src/stride.js'
const binary = fs.readFileSync('src/sim.wasm')
function onFoot(core) {
  const g = new Game(core)
  g.newRun(true)
  g.action()
  assert.equal(g.walk, true)
  return g
}
test('Push off, backpedal and stop without a velocity discontinuity', () => {
  const g = onFoot(binary)
  for (let i = 0; i < 30; i++) {
    const old = g.s[3]
    g.update({ gas: 1, brake: true })
    assert.ok(g.s[3] - old <= 0.2800001)
  }
  assert.ok(Math.abs(g.s[3] - 6.35) < 1e-6)
  for (let i = 0; i < 17; i++) g.update()
  assert.equal(g.speed, 0)
  for (let i = 0; i < 40; i++) g.update({ gas: -1, brake: true })
  assert.equal(g.s[3].toFixed(2), '-3.28')
})
test('The two cores agree through a complete leap, landing and release', () => {
  const a = onFoot(binary),
    b = onFoot()
  const events = []
  a.effect = (name) => events.push(name)
  let z = 0
  for (let i = 0; i < 40 + totalJump + 10; i++) {
    let tick = i - 39
    for (const g of [a, b]) {
      g.update({
        gas: tick > windup ? 0 : 1,
        brake: true,
        boost: tick >= 1,
        turn: tick > windup && tick < touchDown ? 1 : 0,
      })
    }
    assert.equal(a.z, b.z)
    assert.equal(a.a, b.a)
    assert.deepEqual(a.jump, b.jump)
    if (tick === windup) z = a.z
    if (tick === touchDown - 1) {
      assert.ok(Math.abs(Math.abs(a.z - z) - (Math.cos(a.a) * 6.35 * (flightTicks - 1)) / 60) < 1e-7)
    }
  }
  assert.equal(a.jump, null)
  assert.equal(events.filter((x) => x === 'land').length, 1)
  a.update({ boost: false })
  a.update({ boost: true })
  assert.equal(a.jump.lead, -1)
  a.recover()
  assert.equal(a.jump, null)
})
test('No entering the car mid-air or holding a jump to repeat it', () => {
  const g = onFoot()
  for (let i = 0; i < 25; i++) g.update({ boost: true })
  assert.equal(g.jump.air, true)
  assert.ok(Math.abs(g.jump.height - 0.44145) < 1e-8)
  g.action()
  assert.ok(g.walk)
  for (let i = 0; i < 75; i++) g.update({ boost: true })
  assert.equal(g.jump, null)
  g.action()
  assert.equal(g.walk, false)
})
test('Leg IK stays finite across in-place pivots, takeoffs, deceleration and running reversals', () => {
  let total = 0
  for (const hz of [24, 30, 60, 120])
    for (const lead of [-1, 1]) {
      const next = weightShift()
      let cycle = 0
      for (let i = 0; i < 4 * hz; i++) {
        const t = i / hz,
          v = t < 1 ? 0 : t < 2.7 ? 6.35 : t < 3 ? 0 : -1.84
        const tick = (t - 1.22) * 60
        const jump = tick >= 0 && tick < totalJump ? { ...flightFrame(tick), lead } : null
        const shift = next(1 / hz, v, { jump, heading: Math.min(t, 1.05) * 2.65 })
        const walk = gait(Math.abs(v)),
          a = v === 0 ? 0 : 1
        cycle = (cycle + 1 + v / walk.stride / hz) % 1
        for (const side of [-1, 1]) {
          const hip = hipHeight(cycle, walk.sprint, a) - shift.sink
          const pose = footPose(walk, cycle, side, a, hip, 0, 0, shift)
          for (const k of ['thigh', 'knee', 'ankle', 'z', 'lift', 'turning'])
            assert.ok(Number.isFinite(pose[k]), k)
          assert.ok(pose.knee <= 0 && pose.knee > -2.8)
          total++
        }
      }
    }
  assert.equal(total, 3744)
})
