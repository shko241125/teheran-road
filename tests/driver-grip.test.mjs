import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { gripHand, gripSection, rimGeometry, rimSteps } from '../src/driver-grip.js'
import { makeCuff } from '../src/gauntlet.js'
import { normalField } from '../src/stitched-normals.js'
import { contactStudy } from '../scripts/hand-study.mjs'
import { construct } from '../src/head-mesh.js'

test('Hand grips meet all three steering wheels along every finger without hidden glove vertices', () => {
  const rows = contactStudy()
  assert.equal(rows.length, 6)
  for (const row of rows) {
    assert.equal(row.inside, 0)
    assert.equal(row.closestMM.length, 6)
    assert.ok(row.closestMM.slice(1).every((m) => m > 0.04 && m < 0.35))
    assert.ok(row.under075.slice(1).every((n) => n > 4))
  }
})
test('The wheel seam has continuous lighting on both axes and the GT is 360 mm across', () => {
  for (let i = 0; i < 3; i++) {
    const rim = rimGeometry(i, 0)
    const p = rim.attributes.position,
      n = rim.attributes.normal
    const same = (a, b) => {
      for (const channel of [p, n])
        assert.ok(
          new T.Vector3()
            .fromBufferAttribute(channel, a)
            .distanceTo(new T.Vector3().fromBufferAttribute(channel, b)) < 1e-6
        )
    }
    const step = rimSteps + 1
    for (let k = 0; k <= 20; k++) same(k * step, k * step + rimSteps)
    for (let k = 0; k < step; k++) same(k, step * 20 + k)
    if (i === 0) {
      const [x, , r] = gripSection(0)
      assert.ok(Math.abs(2 * (x + r) - 360) < 0.01)
      rim.computeBoundingBox()
      assert.ok(Math.abs(rim.boundingBox.max.x * 2 - 0.36) < 0.00001)
    }
  }
})
test('Both forearm cuts share cached geometry across cars and mirrored gloves keep the same materials', () => {
  for (const ascent of [false, true])
    for (const side of [-1, 1]) {
      const m = makeCuff(side, ascent)
      assert.equal(makeCuff(side, ascent).geometry, m.geometry)
      assert.notEqual(makeCuff(side, !ascent).geometry, m.geometry)
      const p = m.geometry.attributes.position
      assert.ok(p.array.every(Number.isFinite))
      assert.ok(m.geometry.attributes.normal.array.every(Number.isFinite))
      m.geometry.computeBoundingBox()
      assert.ok(m.geometry.boundingBox.max.y > 0.33)
      assert.equal(m.material, gripHand(side, 2).material)
    }
})
test('Typed normals preserve Three.js rounding on the face, a sparse bent panel and zero-area cloth', () => {
  const g = construct()
  const compare = (p, index) => {
    const engine = new T.BufferGeometry()
    engine.setAttribute('position', new T.BufferAttribute(p, 3))
    engine.setIndex(new T.BufferAttribute(index, 1))
    engine.computeVertexNormals()
    assert.deepEqual(normalField(p, index), engine.attributes.normal.array)
  }
  compare(g.attributes.position.array, g.index.array)
  compare(
    new Float32Array([1.3, 5.4, -9.2, 2.2, 2.25, 3, 0, 3, -1.88, 3, 4, 5, 6, 7, 8]),
    new Uint32Array([0, 1, 2, 3, 2, 1, 4, 4, 4])
  )
  compare(new Float32Array(3 * 4), new Uint16Array([1, 2, 3]))
})
