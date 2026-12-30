import test from 'node:test'
import assert from 'node:assert/strict'
import { cranialSeal } from '../src/nape.js'

test('the jaw and occiput stay finite and closed throughout the speech range', () => {
  const g = cranialSeal(),
    edge = new Map()
  const ids = g.index.array,
    p = g.attributes.position,
    d = g.morphAttributes.position[0]
  for (let i = 0; i < ids.length; i += 3)
    for (let k = 0; k < 3; k++) {
      const a = ids[i + k],
        b = ids[i + ((k + 1) % 3)]
      assert.ok(a !== b && a < p.count && b < p.count)
      const key = Math.min(a, b) * p.count + Math.max(a, b)
      edge.set(key, (edge.get(key) ?? 0) + (a < b ? 1 : -1))
    }
  assert.equal(edge.size * 2, ids.length)
  assert.ok([...edge.values()].every((n) => n === 0))
  assert.equal(p.count, d.count)
  for (const t of [0, 0.5, 1]) {
    assert.ok(p.array.every((v, i) => Number.isFinite(v + t * d.array[i])))
    const y = (i) => p.getY(i) + d.getY(i) * t
    for (let i = 112; i < p.count - 2; i++) assert.ok(y(i) > y(i - 112))
  }
  g.computeBoundingSphere()
  assert.ok(g.boundingSphere.radius < 0.18)
})
