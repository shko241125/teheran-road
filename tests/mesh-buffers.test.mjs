import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { curvedBox, joinParts } from '../src/mesh-buffers.js'
const expanded = (g) => (g.index ? g.toNonIndexed() : g)
function equalGeometry(a, b, keys = ['position', 'normal', 'uv']) {
  const left = expanded(a),
    right = expanded(b)
  for (const key of keys) {
    const x = left.attributes[key].array,
      y = right.attributes[key].array
    assert.equal(x.length, y.length)
    for (let i = 0; i < x.length; i++) assert.ok(Math.abs(x[i] - y[i]) < 0.000001, key + ' at ' + i)
  }
}
test('Sharing bevel samples preserves every triangle and its normal, including a radius limited by thickness', () => {
  for (const [w, h, d, r] of [
    [0.512, 0.155, 0.41, 0.05],
    [0.67, 0.018, 0.115, 0.042],
    [0.9, 0.9, 0.9, 0.45],
    [1.85, 0.22, 0.022, 0.006],
  ]) {
    const a = curvedBox(w, h, d, r),
      b = new RoundedBoxGeometry(w, h, d, 2, r)
    equalGeometry(a, b, ['position', 'normal'])
    assert.ok(a.attributes.position.count < b.attributes.position.count * 0.25)
    equalGeometry(curvedBox(w, h, d, r, true), b)
  }
})
test('Mixed indexing preserves ordered corners, normals and UVs', () => {
  const parts = [
    new T.BoxGeometry().translate(3, 7, 0),
    new T.SphereGeometry(0.7, 10, 7).toNonIndexed(),
    curvedBox(0.1, 0.2, 0.3, 0.04),
  ]
  const merged = expanded(joinParts(parts))
  for (const name of ['position', 'normal', 'uv']) {
    const want = parts.flatMap((p) => [...expanded(p).attributes[name].array])
    assert.deepEqual([...merged.attributes[name].array], want)
  }
})
test('Large rigid batches avoid 16-bit index wrapping', () => {
  const pieces = Array.from({ length: 305 }, (_, i) => curvedBox(1, 1, 1, 0.4).translate(i, 0, 0))
  const joined = joinParts(pieces)
  assert.ok(joined.index.array instanceof Uint32Array)
  const i = joined.index.array.at(-1)
  assert.ok(i > 65534)
  assert.ok(joined.attributes.position.getX(i) > 303)
})
