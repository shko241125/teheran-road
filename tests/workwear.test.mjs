import test from 'node:test'
import { strict as assert } from 'node:assert'
import * as T from 'three'
import { bootShape, shoes } from '../src/boots.js'
import { pad } from '../src/patella.js'
import { gloved } from '../src/gloves.js'
import { pouch } from '../src/pouch.js'
import { radioBag } from '../src/field-pack.js'
import { neck } from '../src/neck.js'
import { bone, bendPanel } from '../src/gear-bend.js'
import { garmentUV } from '../src/garment-uv.js'

test('the two field boots mirror the last, reverse each quad, and meet the stride plane', () => {
  const left = bootShape(-1),
    right = bootShape(1),
    a = left.attributes.position,
    b = right.attributes.position
  right.computeBoundingBox()
  const { min, max } = right.boundingBox
  assert.ok(Math.abs(min.y + 0.099) < 1e-6 && max.z - min.z > 0.281 && max.z - min.z < 0.286)
  assert.ok(max.x - min.x > 0.108 && max.x - min.x < 0.112)
  let heel = 0,
    toe = 0
  for (let i = 0; i < a.count; i++) {
    assert.ok(Math.abs(a.getX(i) + b.getX(i)) < 1e-6)
    assert.equal(a.getY(i), b.getY(i))
    assert.equal(a.getZ(i), b.getZ(i))
    if (a.getY(i) < -0.09899) {
      if (a.getZ(i) > 0.021) heel++
      if (a.getZ(i) < -0.09) toe++
    }
  }
  assert.ok(heel > 220 && toe > 130)
  for (let k = 0; k < left.index.count; k += 6) {
    // Both triangles on each quad are emitted in reverse order.
    for (let j = 0; j < 6; j++) assert.equal(left.index.getX(k + j), right.index.getX(k + 5 - j))
  }
})
test('equipment has finite unit normals and valid linear colours including pockets in deep shade', () => {
  const group = new T.Group()
  for (const s of [-1, 1])
    for (const fn of [pad, gloved, shoes, pouch, (g, s) => pouch(g, s, true)]) fn(group, s)
  radioBag(group)
  neck(group)
  const v = new T.Vector3()
  group.traverse((m) => {
    if (!m.isMesh) return
    const { color, normal, position } = m.geometry.attributes
    assert.ok(
      color.array.every((x) => x >= 0 && x <= 1),
      m.name
    )
    assert.ok(position.array.every(Number.isFinite), m.name)
    for (let i = 0; i < normal.count; i++)
      assert.ok(Math.abs(v.fromBufferAttribute(normal, i).length() - 1) < 1e-4, m.name)
  })
})
test('gloves retain the palm, bend all digits and allow one index finger to reach the tuner', () => {
  for (const s of [-1, 1]) {
    const hand = new T.Group()
    gloved(hand, s)
    const mesh = hand.children.find((m) => m.isSkinnedMesh)
    const bones = mesh.skeleton.bones
    assert.equal(bones.length, 16)
    const { skinIndex: idx, skinWeight: w } = mesh.geometry.attributes
    const used = new Set()
    for (let i = 0; i < w.count; i++) {
      assert.ok(Math.abs(w.getX(i) + w.getY(i) - 1) < 1e-6)
      used.add(idx.getX(i))
      if (w.getY(i)) used.add(idx.getY(i))
    }
    assert.equal(used.size, 16)
    const tip = () => new T.Vector3(0, -0.018, 0).applyMatrix4(bones[3].matrixWorld)
    hand.userData.grip(0)
    hand.updateMatrixWorld(true)
    const extended = tip()
    hand.userData.grip(1)
    hand.updateMatrixWorld(true)
    const bent = tip()
    assert.ok(extended.distanceTo(bent) > 0.069 && s * bent.x < -0.019)
    hand.userData.grip(1, 0)
    hand.updateMatrixWorld(true)
    assert.ok(tip().distanceTo(extended) < 1e-7)
    assert.ok(Math.abs(bones[5].rotation.z) > 1)
    assert.ok(bones[0].quaternion.angleTo(new T.Quaternion()) < 1e-8)
  }
})
test('the trouser panel keeps the front of the knee round through deep flexion', () => {
  const body = new T.Group(),
    thigh = bone(body, 0.081, -0.031, 0),
    shin = bone(thigh, 0, -0.416, 0),
    guide = bone(thigh, 0, -0.416, 0)
  const vertices = []
  for (let i = -50; i <= 50; i++) for (const z of [-0.067, 0.061]) vertices.push(0, -0.416 + i * 0.003, z)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  const mesh = bendPanel(body, new T.Mesh(g), thigh, shin, 'probe', 0.102, -1, guide)
  const { position, skinWeight: w, skinIndex: idx } = g.attributes
  for (let k = 0; k < w.count; k++) {
    const sum = w.getX(k) + w.getY(k) + w.getZ(k)
    assert.ok(Math.abs(sum - 1) < 1e-6)
    for (let j = 0; j < 4; j++) if (!w.getComponent(k, j)) assert.equal(idx.getComponent(k, j), 0)
  }
  const q = new T.Vector3(),
    prev = new T.Vector3()
  for (let i = 0; i <= 48; i++) {
    thigh.rotation.x = i * 0.029
    shin.rotation.x = -0.05 * i
    guide.rotation.x = shin.rotation.x * 0.5
    body.updateMatrixWorld(true)
    const mid = guide.matrixWorld.clone().invert()
    for (let j = 0; j < position.count; j += 2) {
      mesh.applyBoneTransform(j, q.fromBufferAttribute(position, j)).applyMatrix4(mid)
      if (j === 100) assert.ok(Math.abs(q.z + 0.067) < 1e-6 && Math.abs(q.y) < 1e-6)
      if (j) assert.ok(q.distanceTo(prev) < 0.0121)
      prev.copy(q)
    }
  }
})
test('garment UV islands stay on their own side of the hand-measured atlas', () => {
  for (const leg of [true, false])
    for (const side of [-1, 1])
      for (const front of [true, false]) {
        const [top, bottom] = leg ? [542, 1113] : [242, 599]
        for (let y = top; y <= bottom; y += 3)
          for (const u of [-1, -0.73, 0, 0.73, 1]) {
            const x = garmentUV(leg, y, u, front, side)
            assert.ok(front ? x > 142 && x < 565 : x > 680 && x < 1090)
          }
      }
})
