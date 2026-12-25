import test from 'node:test'
import assert from 'node:assert/strict'
import { thumbVector, thumbCommands, directionLatch, thumbMode, throttle } from '../src/thumb.js'
import { makeSim } from '../src/sim.js'
import { fleet, profileIndex } from '../src/vehicles.js'
import { Game } from '../src/play.js'
import { angleDelta } from '../src/world.js'
import fs from 'node:fs'
const binary = fs.readFileSync('src/sim.wasm')
test('Circular thumb profile has a neutral centre, straight-ahead sector, proportional steering and bounded travel', () => {
  for (let angle = 0; angle < Math.PI * 2; angle += 0.07) {
    const x = Math.cos(angle),
      y = Math.sin(angle)
    const q = thumbVector(x * 0.1, y * 0.1)
    assert.ok(!q.turn && !q.gas && !q.power)
    for (const r of [0.32, 0.5, 0.89, 3]) {
      const t = thumbVector(x * r, y * r)
      assert.ok(Math.abs(t.gas) <= 1 && Math.abs(t.turn) <= 1 && t.power <= 1)
      assert.ok(Math.abs(Math.hypot(t.x, t.y) - Math.min(r, 1)) < 1e-10)
    }
  }
  let prev = 0
  for (let i = 0; i <= 100; i++) {
    const { turn, gas } = thumbVector(0.05, i * 0.01)
    assert.ok(!turn && gas >= prev)
    prev = gas
  }
  assert.equal(prev, 1)
  const drive = thumbCommands(thumbVector(-0.52, 0.72), 'drive', 0, 0)
  assert.ok(drive.turn < -0.22 && drive.turn > -0.52 && drive.gas > 0.7 && drive.analog)
})
test('Thumb speed levels hold across both powertrains and three vehicle profiles', () => {
  for (const core of [binary, null])
    for (const [idx, v] of fleet.entries()) {
      const { s, run } = makeSim(core)
      s[profileIndex] = idx
      let last = 0
      for (const q of [0.21, 0.44, 0.68, 0.95, 0.4, 0.2, -0.36, -0.79, -0.33]) {
        let high = -Infinity,
          low = Infinity
        for (let i = 0; i < 760; i++) {
          run(throttle(s[3], q, v), 0, false, false, 6)
          if (i > 700) {
            high = Math.max(s[3], high)
            low = Math.min(s[3], low)
          }
        }
        const target = q < 0 ? 13 * q : v.top * q * (0.67 + 0.33 * q)
        assert.ok(
          Math.abs(s[3] - target) < 0.23 && high - low < 0.02,
          [idx, q, s[3], target, high - low].join(' ')
        )
        if (q > 0 && q < 0.95 && q > 0.4) assert.ok(s[3] > last)
        last = s[3]
      }
    }
})
test('Walking follows the captured screen heading, even behind the camera, and stops at centre', () => {
  for (let i = 0; i < 8; i++) {
    const g = new Game(binary)
    g.newRun(true)
    g.action()
    const a = g.a,
      r = (i * Math.PI) / 4
    const c = thumbCommands(thumbVector(Math.sin(r) * 0.93, Math.cos(r) * 0.93), thumbMode(g), a, 0)
    assert.ok(Math.abs(angleDelta(c.face, a + r)) < 1e-7)
    for (let k = 0; k < 60; k++) g.update(c)
    assert.ok(Math.abs(angleDelta(g.a, a + r)) < 1e-6)
    for (let k = 0; k < 20; k++) g.update(thumbCommands(thumbVector(0, 0), 'walk', a, 0))
    assert.equal(g.speed, 0)
  }
})
test('Lane commands latch once, neutral re-arms, guide and free walking use separate modes', () => {
  let side = 0
  assert.deepEqual(
    [0.13, 0.49, 0.58, 0.41, 0.33, 0.27, 0.14, -0.59, -0.4, 0.7, 0].map(
      (x) => (side = directionLatch(x, side))
    ),
    [0, 0, 1, 1, 1, 1, 0, -1, -1, 1, 0]
  )
  const v = thumbVector(0, 0.91)
  assert.deepEqual(thumbCommands(v, 'trail', 0, 0), { turn: 0, gas: 1 })
  assert.equal(thumbMode({ walk: true, guide: {} }), 'trail')
  assert.equal(thumbMode({ stage: 8, walk: true }), 'paper')
  assert.equal(thumbMode({ stage: 6, steeringAssist: true }), 'guide')
  assert.equal(thumbMode({ stage: 6, walk: true }), 'walk')
})
