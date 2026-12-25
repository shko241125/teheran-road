import assert from 'node:assert/strict'
import test from 'node:test'
import { axles } from '../src/running-gear.js'
import { chassis } from '../src/chassis.js'
import { gtAt, gtCorners, gtSections } from '../src/gt-shell.js'
import { gtCanopy, lampPoint, front, rear, scuttle, base } from '../src/gt-sections.js'
const c = chassis(0)
const distance = (a, b) => Math.hypot(...a.map((x, i) => x - b[i]))

test('Haetae GT interpolates each defined section and preserves its mechanical hard points', () => {
  assert.equal(c.tail - c.nose, 4.74)
  assert.equal(Math.round((axles[0].back - axles[0].front) * 1000), 2955)
  for (const [z, ...q] of gtSections) assert.ok(distance(q, gtAt(z)) < 1e-9)
  const { spine } = gtCanopy(c)
  assert.ok(Math.abs(spine(0, 0.29)[1] - 1.36) < 1e-5)
  for (const z of [scuttle, base])
    for (let k = -20; k <= 20; k++) {
      const [x, y, l] = spine(k / 20, z)
      assert.ok(Math.abs(y - c.sample(l).deck(x) - 0.004) < 1e-9)
    }
})
test('Haetae GT roof and windscreen remain tangent through both headers', () => {
  const { spine, side } = gtCanopy(c),
    h = 0.0001
  for (const z of [front, rear])
    for (let k = -20; k <= 20; k++) {
      const at = (t) => spine(k / 20, z + t)
      const delta = (a, b) => a.map((x, i) => (x - b[i]) / h)
      assert.ok(distance(delta(at(h), at(0)), delta(at(0), at(-h))) < 0.0003)
    }
  for (let k = 0; k <= 250; k++) {
    const z = scuttle + ((1.195 - scuttle) * k) / 250
    assert.ok(side(1, z, 1)[1] > side(1, z, 0)[1])
    for (const sign of [-1, 1]) assert.ok(distance(spine(sign, z), side(sign, z, 1)) < 0.0001)
  }
})
test('Haetae GT end treatment stays outside the wheel wells and does not fold back', () => {
  for (const hub of [axles[0].front, axles[0].back])
    for (let k = -50; k <= 50; k++) {
      const p = [0.973, 0.53, hub + k * 0.0087]
      assert.deepEqual(gtCorners(p), p)
    }
  const h = 0.0001
  for (const q of c.stations) {
    if (Math.abs(q.z) < 1.93) continue
    for (let j = 0; j <= 20; j++) {
      const [x, y] = q.profile(j * 0.1)
      const [a, b] = [-1, 1].map((sign) => gtCorners([x, y, q.z + sign * h])[2])
      assert.ok(b > a, JSON.stringify({ x, y, z: q.z }))
    }
  }
})
test('Haetae GT full-width tail light wraps without a jump at the two corners', (t) => {
  let gap = 0
  for (const v of [-1.046, -1, -0.22, 0.5, 1, 1.046]) {
    let last = lampPoint(c, 0, v)
    for (let k = 1; k <= 1067; k++) {
      const a = lampPoint(c, k / 1000, v),
        b = lampPoint(c, -k / 1000, v)
      assert.ok(distance(a, [-b[0], b[1], b[2]]) < 1e-9)
      gap = Math.max(gap, distance(a, last))
      last = a
    }
  }
  assert.ok(gap < 0.0021)
  t.diagnostic('Peak 1 mm design step across the return: ' + (gap * 1000).toFixed(3) + ' mm')
})
