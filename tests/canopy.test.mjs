import assert from 'node:assert/strict'
import test from 'node:test'
import { treeShape } from '../src/canopy.js'
test('near and far tree geometry shares finite attributes and drops peripheral twigs', () => {
  const a = treeShape(),
    b = treeShape()
  let near = 0,
    far = 0
  for (const [key, g] of Object.entries(a)) {
    const lower = g.userData.sparse
    near += g.index.count / 3
    far += lower.index.count / 3
    assert.deepEqual(g.attributes.position.array, b[key].attributes.position.array)
    for (const [name, column] of Object.entries(g.attributes)) {
      assert.equal(column, lower.attributes[name])
      assert.ok(column.array.every(Number.isFinite))
    }
    for (const level of [g, lower])
      assert.ok(level.index.array.every((v) => v < g.attributes.position.count))
  }
  assert.ok(far <= near * 0.5)
})
