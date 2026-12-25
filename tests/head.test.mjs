import test from 'node:test'
import assert from 'node:assert/strict'
import { facialMeasurements, reference } from '../scripts/measure-head.mjs'
import { mouthStudy } from '../scripts/mouth-study.mjs'
import { profile, physicalX, skinPoint, vertical, scale } from '../src/cranium.js'
import { aperture, orbital } from '../src/eye-motion.js'
test('resting design landmarks and orbital centre spacing remain calibrated', () => {
  const { values } = facialMeasurements()
  for (const [key, [mean, sd]] of Object.entries(reference)) {
    assert.ok(Math.abs(values[key] - mean) < 1.5 * sd, key + ' drifted')
  }
  assert.ok(Math.abs(values.pupils - 61.63) < 0.1)
})
test('neutral skull and jaw keep an ordered surface without flipped skin or hair anchors', () => {
  for (let h = -73; h <= 1176; h++) {
    const [r, f, b] = profile(h)
    assert.ok(r > 0 && f + b > 0 && vertical(h) > vertical(h + 1), String(h))
    let last = -Infinity
    for (let i = -40; i <= 40; i++) {
      const x = physicalX((r * scale * i) / 40, h)
      assert.ok(x > last)
      last = x
    }
    const front = skinPoint(0, h),
      back = skinPoint(Math.PI, h)
    assert.ok(front[2] < back[2], String(h))
    const left = skinPoint(-Math.PI, h)
    assert.ok(Math.hypot(...left.map((v, i) => v - back[i])) < 1e-9)
  }
})
test('moving cornea margins converge for every gaze, brow and blink state', () => {
  for (const gaze of [-1, 1.78, 7.5]) {
    for (const mood of [-1, 0, 1]) {
      for (const side of [-1, 1]) {
        const bounds = orbital(side, 0.5)
        let prev = Infinity
        for (let i = 0; i <= 100; i++) {
          const [upper, lower] = aperture(mood, i / 100, gaze)
          const h = (bounds.bottom - bounds.top) * (1 - upper - lower) * scale
          assert.ok(h < prev && h >= -0.36)
          if (i === 0) assert.ok(h >= 7.45)
          if (i === 100) assert.ok(h < 0)
          prev = h
        }
      }
    }
  }
})
test('all six crowns stay behind the lips in 54 projections with and without articulation', () => {
  const set = mouthStudy()
  assert.equal(set.length, 54)
  for (const pose of set) {
    assert.equal(pose.outside, 0, JSON.stringify(pose))
    if (pose.jaw <= 0.1) assert.equal(pose.mm2, 0)
    if (pose.jaw === 1) assert.ok(pose.mm2 > 15)
  }
})
