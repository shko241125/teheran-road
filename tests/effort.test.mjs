import test from 'node:test'
import assert from 'node:assert/strict'
import { perform } from '../src/effort.js'
import { blinkAt, fixation, aperture } from '../src/eye-motion.js'
import { flightFrame } from '../src/leap.js'
import { dodgeFrame } from '../src/sidestep.js'
import { frameSize } from '../src/inspection.js'

function run(hz, jump) {
  const next = perform(),
    states = []
  for (let t = 60 / hz; t <= 120; t += 60 / hz) {
    const frame = next(1 / hz, 0, flightFrame(jump ? t : 0), jump ? null : dodgeFrame(t, -1))
    states[t] = { ...frame }
  }
  return states
}
test('gaze anticipates contact, brows brace before the exhale and the expression relaxes', () => {
  for (const hz of [30, 60, 120]) {
    const j = run(hz, true),
      dodge = run(hz, false)
    assert.ok(j[4].vertical < -1.9 && j[4].brow > 0.47)
    assert.ok(j[12].attention > 0.98 && j[12].vertical < -2.2)
    assert.ok(j[32].vertical > 4.5 && j[38].vertical > 4.9 && j[38].exhale < 0.02)
    assert.ok(j[50].brow > 0.65 && j[50].exhale > 0.46 && j[50].heat > 0.46)
    assert.ok(dodge[6].attention > 0.85 && dodge[6].brow > 0.54 && dodge[6].exhale < 0.09)
    assert.ok(dodge[26].vertical > 3.5 && dodge[26].exhale > 0.34)
    for (const pose of [dodge[120], j[120]]) {
      for (const key of ['attention', 'brow', 'exhale', 'vertical']) assert.ok(Math.abs(pose[key]) < 0.001)
      assert.ok(pose.heat > 0.1 && pose.heat < 0.32)
    }
  }
})
test('reading a paused pose cannot consume the next movement, distinct runners own their state', () => {
  const a = perform(),
    b = perform()
  const active = { ...a(0.05, 10, flightFrame(16)) }
  for (let k = 0; k < 100; k++) assert.deepEqual(a(0, 0, flightFrame(), dodgeFrame(k)), active)
  const rest = b(1, 0, flightFrame())
  assert.ok(Object.values(rest).every((x) => x === 0))
  for (let k = 0; k < 250; k++) a(1 / 30, 12, flightFrame())
  const hot = a(0, 0, flightFrame())
  assert.ok(hot.heat <= 1 && hot.heat > 0.999)
  assert.equal(rest.heat, 0)
})
test('action damps idle blinking but preserves deliberate closure, lid follow and iris bounds', () => {
  const pose = { attention: 1, vertical: 4.99 }
  assert.ok(blinkAt(2.225) > 0.98)
  assert.ok(blinkAt(2.225, 0, 1) < 0.1)
  assert.equal(blinkAt(2.225, 1, 1), 1)
  assert.deepEqual(aperture(0, 1, -2.2), aperture(0, 1, 7.5))
  for (let t = 0; t < 20; t += 1 / 60)
    for (const dir of [-1, 1]) {
      const [x, y] = fixation(t, dir, -1, { ...pose, vertical: dir * pose.vertical })
      assert.ok(Math.abs(x) <= 14.6 && y >= -2.2 && y <= 7.5)
      assert.ok(dir > 0 ? y >= 7.1 : y < 1)
    }
})
test('garage pictures retain aspect with a 3-by-3 tile budget', () => {
  for (const [w, h, bw, bh] of [
    [320, 261, 287, 390],
    [1300, 800, 1080, 720],
    [2500, 4000, 1440, 810],
    [602, 300, 91, 73],
    [300, 180, 1366, 768],
    [250.5, 300.25, 375, 316],
  ]) {
    const [x, y] = frameSize(w, h, bw, bh)
    assert.ok(x <= 3 * bw && y <= 3 * bh && x <= 2160 && y <= 2160)
    assert.ok(x * y <= 3000000)
    assert.ok(Math.abs(x * h - y * w) <= Math.max(w, h) + 1)
  }
})
