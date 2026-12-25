import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { construct } from '../src/head-mesh.js'
import { parts } from '../src/cloth-parts.js'
import { streetMesh, streetFit } from '../src/street-stitch.js'
import { packRigid } from '../src/mesh-buffers.js'
import { bootShape } from '../src/boots.js'

test('Street rig preserves every face channel and all three matching sets of morph deltas', () => {
  const high = construct(),
    low = streetMesh(high)
  assert.ok(low.index.count < high.index.count * 0.17)
  assert.ok(low.attributes.position.count < high.attributes.position.count * 0.17)
  assert.equal(low.morphTargetsRelative, true)
  assert.deepEqual(Object.keys(low.attributes), Object.keys(high.attributes))
  for (const name of ['position', 'normal']) {
    const morph = low.morphAttributes[name]
    assert.equal(morph.length, 3)
    for (const a of morph) assert.equal(a.count, low.attributes.position.count)
  }
  const rows = new Set()
  for (let i = 0; i < low.attributes.position.count; i++) rows.add(low.attributes.land.getY(i))
  for (const y of [943, 942, 941, 940, 939, 936]) assert.ok(rows.has(y))
  for (const i of low.index.array) assert.ok(i < low.attributes.position.count)
  assert.equal(streetMesh(high), low)
})
test('Thresholds depend on projected size, retain a hysteresis band and leave inspection rigs alone', () => {
  const high = bootShape(),
    ref = new T.Mesh(high),
    obj = new T.Mesh(high)
  const root = new T.Group(),
    cam = new T.PerspectiveCamera(51, 1, 0.05, 90)
  const fit = streetFit(root)
  root.add(obj)
  for (const [px, full] of [
    [85, true],
    [73, false],
    [83, false],
    [95, false],
    [100, true],
    [90, true],
    [61, false],
  ]) {
    cam.position.set(0, 1.59, (0.12 * 768 * cam.projectionMatrix.elements[5]) / px)
    cam.updateMatrixWorld()
    fit(cam, 768)
    assert.equal(obj.geometry === high, full)
    assert.equal(ref.geometry, high)
    assert.equal(obj.geometry.attributes.position, high.attributes.position)
  }
})
test('Rigid batches preserve caps between sheets and mirrored seam winding', () => {
  for (const sign of [1, -1]) {
    const cloth = parts(sign)
    cloth.grid(20, 18, (u, v) => [100 * u, 200 * v, 1], 0xffffff)
    const g = cloth.finish(),
      mat = new T.Matrix4()
    const trim = new T.PlaneGeometry(1, 2)
    trim.deleteAttribute('uv')
    trim.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(12), 3))
    const full = packRigid([g, trim, g].map((geometry) => ({ geometry, matrix: mat })))
    const low = streetMesh(full)
    const count = streetMesh(g).index.count
    const start = g.attributes.position.count
    assert.equal(low.index.count, count * 2 + 6)
    assert.deepEqual(
      [...low.index.array.slice(count, count + 6)],
      [...trim.index.array].map((x) => x + start)
    )
    const a = new T.Vector3(),
      b = a.clone(),
      c = a.clone()
    for (let k = 0; k < count; k += 3) {
      const local = (v, j) => v.fromBufferAttribute(low.attributes.position, low.index.getX(k + j))
      local(a, 0)
      local(b, 1)
      local(c, 2)
      assert.ok(b.sub(a).cross(c.sub(a)).z > 0)
    }
  }
})
