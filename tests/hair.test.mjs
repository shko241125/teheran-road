import { strict as assert } from 'node:assert'
import test from 'node:test'
import { knots, suspension, weightsAt } from '../src/hair-motion.js'
test('ties are rigid at the knot and transfer exactly one unit of influence across every section', () => {
  assert.deepEqual(weightsAt(0), [0, 0, 0])
  let previous = -1
  for (let i = 0; i <= 540; i++) {
    const [a, b, u] = weightsAt(i / 1000)
    assert.ok(a < knots.length && b < knots.length && u <= 1 && u >= 0)
    if (!u) assert.equal(b, 0)
    else assert.equal(b, a + 1)
    assert.ok(a + u >= previous && a + u - previous <= 1)
    previous = a + u
  }
  assert.equal(previous, knots.length - 1)
})
test('head turn leads the tip, inertia decays and the spring returns to rest at six frame rates', () => {
  for (const hz of [20, 30, 60, 90, 120, 240]) {
    const tick = suspension()
    const first = [],
      peak = knots.map(() => 0)
    let settle
    for (let frame = 1; frame <= hz * 2; frame++) {
      const state = tick(1 / hz, frame <= hz * 0.6 ? 0.42 : 0, 0)
      state.forEach((n, i) => {
        if (n.yaw > 0.21) first[i] ??= frame / hz
        peak[i] = Math.max(peak[i], n.yaw)
      })
      settle = Math.max(...state.map((n) => Math.abs(n.yaw)))
    }
    assert.equal(first.length, 6)
    assert.ok(first[0] > 0.079 && first[0] < 0.12)
    assert.ok(first[5] > 0.38 && first[5] < 0.42)
    for (let i = 1; i < 6; i++) {
      assert.ok(first[i] > first[i - 1])
      assert.ok(peak[i] < peak[i - 1])
    }
    assert.ok(settle < 0.000025)
  }
})
test('frame stalls and abrupt direction changes stay within the joints’ travel', () => {
  const tick = suspension()
  for (let i = 0; i < 500; i++) {
    const states = tick(i % 11 === 0 ? 2 : 1 / 60, Math.cos(i) * 1.54, Math.sin(i) * 2.53)
    for (const node of states.slice(1)) {
      assert.ok(Math.abs(node.x) <= 0.17 && Math.abs(node.y) <= 0.156 && Math.abs(node.z) <= 0.142)
    }
  }
})
