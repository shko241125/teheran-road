import test from 'node:test'
import assert from 'node:assert/strict'
import { orbit, globe, lids, lipLine, shapes, mouth, channels } from '../src/portrait-motion.js'
import { radioCue, broadcastLength } from '../src/walkie.js'
import { reliefRig } from '../src/portrait-relief.js'

const offset = (basis, weights) =>
  [0, 1, 2].map((c) => basis.reduce((n, vector, i) => n + vector[c] * weights[i], 0))

test('a full blink seals the entire aperture during smiles, focus and vertical gaze', () => {
  for (const mood of [-1, 0, 1])
    for (const elevation of [-2.2, 1.78, 7.5]) {
      const weights = [Math.max(0, -mood), Math.max(0, mood), 0, 0, 0, ...lids(mood, 1, elevation)]
      for (let x = 21; x <= 54; x += 0.25) {
        const { top, bottom } = orbit(x),
          z = globe(x, 1669)
        const a = offset(shapes(x, top, z, false, true), weights)
        const b = offset(shapes(x, bottom, z, false, false), weights)
        assert.ok(Math.hypot(a[0] - b[0], top + a[1] - bottom - b[1], a[2] - b[2]) < 0.001)
      }
    }
})
test('the margins move toward each other monotonically without crossing', () => {
  for (const feeling of [-1, 0, 1])
    for (const elevation of [-2.2, 7.5]) {
      let gap = 1
      for (let i = 0; i <= 100; i++) {
        const [a, b] = lids(feeling, i / 100, elevation)
        assert.ok(a >= 0 && b >= 0 && 1 - a - b <= gap + 1e-9 && 1 - a - b >= -1e-9)
        gap = 1 - a - b
      }
    }
})
test('Korean radio vowels separate the lips, bilabial closures stay sealed and corners remain joined', () => {
  let seals = 0,
    open = 0
  for (let i = 0; i < broadcastLength * 60; i++) {
    const q = radioCue(i / 60)
    const w = [Math.max(0, -q.expression), Math.max(0, q.expression), q.jaw, q.round, q.spread]
    for (let x = -25; x <= 25; x += 2.5) {
      const lip = (lower) => offset(mouth(x, lipLine(x), 134, lower), w)
      const a = lip(false),
        b = lip(true)
      const gap = a[1] - b[1]
      assert.ok(gap >= -1e-6 && gap <= 13.1)
      if (Math.abs(x) === 25 || q.jaw === 0) assert.deepEqual(a, b)
      if (x === 0) {
        if (gap > 8) open++
        if (gap === 0) seals++
      }
    }
  }
  assert.ok(seals > 10 && open > 10)
})
test('eyelids and mouth geometry share the seven finite, indexed blend shapes', () => {
  const rig = reliefRig(new Uint16Array(300 * 360).fill(123 * 256))
  for (const part of [rig.skin, rig.lashes, rig.cavity]) {
    assert.deepEqual(
      part.morphAttributes.position.map((a) => a.name),
      channels
    )
    assert.ok(part.index.array.every((i) => i < part.attributes.position.count))
    for (const attr of [...Object.values(part.attributes), ...part.morphAttributes.position])
      assert.ok(attr.array.every(Number.isFinite))
  }
})
