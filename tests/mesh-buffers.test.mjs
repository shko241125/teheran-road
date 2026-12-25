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

import { packRigid } from '../src/mesh-buffers.js'
test('One-pass rigid assembly matches Three transforms and preserves shared geometry', () => {
  const source = curvedBox(0.164, 0.591, 0.31, 0.02)
  const original = source.clone()
  const a = new T.Matrix4().compose(
    new T.Vector3(0.5, 1, -0.4),
    new T.Quaternion().setFromEuler(new T.Euler(0.78, -0.43, 0.24)),
    new T.Vector3(2, 0.81, 0.347)
  )
  const b = new T.Matrix4()
  const items = [
    { geometry: source, matrix: a, tint: new T.Color(0xf36823) },
    { geometry: source, matrix: b, tint: new T.Color(0x809185) },
  ]
  const actual = packRigid(items)
  const expected = joinParts(
    items.map(({ geometry, matrix, tint }) => {
      const g = geometry.clone().applyMatrix4(matrix)
      const rgb = new Float32Array(g.attributes.position.count * 3)
      for (let i = 0; i < rgb.length; i += 3) tint.toArray(rgb, i)
      g.setAttribute('color', new T.BufferAttribute(rgb, 3))
      return g
    })
  )
  equalGeometry(actual, expected, ['position', 'normal', 'color', 'uv'])
  equalGeometry(source, original)
  assert.equal(source.hasAttribute('color'), false)
  actual.attributes.position.setX(0, 3000)
  assert.notEqual(source.attributes.position.getX(0), 3000)
})
test('Rigid packing supports missing UVs, mixed indexing and 32-bit indices', () => {
  const mesh = new T.BoxGeometry(),
    matrix = new T.Matrix4()
  const bare = mesh.toNonIndexed()
  bare.deleteAttribute('uv')
  const mixed = packRigid([
    { geometry: bare, matrix },
    { geometry: mesh, matrix },
  ])
  assert.ok(mixed.attributes.uv.array.slice(0, 72).every((v) => v === 0))
  equalGeometry(
    mixed,
    joinParts([bare.clone().setAttribute('uv', new T.BufferAttribute(new Float32Array(72), 2)), mesh])
  )
  const big = packRigid(Array.from({ length: 2820 }, () => ({ geometry: mesh, matrix })))
  assert.ok(big.index.array instanceof Uint32Array)
  assert.ok(big.index.array.at(-1) > 65535)
})
