import test from 'node:test'
import assert from 'node:assert/strict'
import { aperture, blinkAt, orbital, fixation, centre, radioCue } from '../src/eye-motion.js'
test('same orbital rim for wet eyes and eyelids, both eyes fully seal', () => {
  for (const side of [-1, 1]) {
    let prev = 0
    for (let i = 0; i <= 240; i++) {
      const { x, top, bottom } = orbital(side, i / 240)
      assert.ok(x * side > prev && bottom >= top)
      prev = x * side
    }
    assert.ok((centre(side) - orbital(side, 0.5).x) ** 2 < 24)
  }
  for (const emotion of [-1, 0, 1]) {
    let prev = 1
    for (let i = 0; i <= 100; i++) {
      const [high, low] = aperture(emotion, i / 100)
      const open = 1 - high - low
      assert.ok(open <= prev && open >= -0.036)
      if (!i) assert.ok(open > 0.64)
      prev = open
    }
    assert.ok(prev < 0)
  }
})
test('asymmetric blinks are deterministic at different frame rates and include full closure', () => {
  for (const hz of [24, 30, 60, 120]) {
    let count = 0,
      active = false,
      shut = 0
    for (let i = 0; i < 15.94 * hz; i++) {
      const v = blinkAt(i / hz)
      assert.ok(v >= 0 && v <= 1)
      if (v > 0.5 && !active) count++
      active = v > 0.5
      if (v > 0.95) shut++
    }
    assert.equal(count, 5)
    assert.ok(shut >= 4)
  }
})
test('radio has seven syllable peaks and a pause for a reply, eyes stay inside sockets', () => {
  let peaks = 0
  for (let i = 0; i <= 440; i++) {
    const t = i / 100
    const { jaw, gaze, expression } = radioCue(t)
    if (jaw > 0.34 && jaw > radioCue(t - 0.01).jaw && jaw > radioCue(t + 0.01).jaw) peaks++
    assert.ok(jaw >= 0 && jaw <= 1 && Math.abs(gaze) <= 1 && Math.abs(expression) <= 1)
    if (t > 2.65) assert.equal(jaw, 0)
    for (const look of [gaze, -1, 1]) {
      const [x, y] = fixation(t, look, expression)
      assert.ok(Math.abs(x) <= 14.6 && Math.abs(y) <= 7.5)
    }
  }
  assert.equal(peaks, 7)
})
