import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { neck } from '../src/neck.js'
import { skinPoint } from '../src/cranium.js'
import { fixation, blinkAt } from '../src/eye-motion.js'
import { fixationTarget } from '../src/look-at.js'

test('the jaw tapers continuously below both cheeks', () => {
  for (const sign of [-1, 1]) {
    let slope = 0
    for (let h = 817; h <= 1115; h++) {
      const radius = (y) => skinPoint(sign * Math.PI * 0.5, y)[0] * sign * 1000
      const v = radius(h) - radius(h - 1)
      assert.ok(v < 0)
      if (h > 817) assert.ok(v - slope < 0.001, 'jaw turns back at ' + h + ' / ' + (v - slope))
      slope = v
    }
  }
})

test('neck motion leaves the collar anchored, with no folds or gaps in blended shapes', () => {
  const body = new Group(),
    head = new Group(),
    follow = neck(body)
  const mesh = body.children[0]
  const g = mesh.geometry
  const a = g.attributes.position,
    n = g.attributes.normal
  assert.deepEqual(mesh.morphTargetDictionary, { TurnLeft: 0, TurnRight: 1, LookUp: 2, LookDown: 3 })
  const points = Array.from({ length: a.count }, () => new Vector3())
  const u = new Vector3(),
    v = new Vector3(),
    normal = new Vector3()
  for (const x of [-0.33, -0.14, 0, 0.17, 0.33])
    for (const y of [-0.58, -0.27, 0, 0.22, 0.58]) {
      head.rotation.set(x, y, 0)
      follow(head)
      const [left, right, up, down] = mesh.morphTargetInfluences
      assert.equal(left * right + up * down, 0)
      let motion = 0
      for (const [i, p] of points.entries()) {
        mesh.getVertexPosition(i, p)
        const offset = u.fromBufferAttribute(a, i).distanceTo(p)
        assert.ok(Number.isFinite(offset))
        if (a.getY(i) < 0.49) assert.ok(offset < 1e-9)
        motion = Math.max(motion, offset)
      }
      assert.ok(motion < 0.049)
      if (x || y) assert.ok(motion > 0.001)
      else assert.equal(motion, 0)
      const idx = g.index.array
      for (let i = 0; i < idx.length; i += 3) {
        const j = idx[i]
        const p = points[j],
          q = points[idx[i + 1]],
          r = points[idx[i + 2]]
        const cross = u.subVectors(q, p).cross(v.subVectors(r, p)).normalize()
        assert.ok(
          cross.dot(normal.fromBufferAttribute(n, j)) > 0.29,
          'reversed triangle ' + i + ' @ ' + x + ',' + y
        )
      }
    }
})

test('actors share neck geometry but keep independent poses', () => {
  const a = new Group(),
    b = new Group()
  const left = neck(a),
    right = neck(b)
  const look = new Group()
  look.rotation.y = 0.21
  left(look)
  look.rotation.y = -0.39
  right(look)
  const x = a.children[0],
    y = b.children[0]
  assert.equal(x.geometry, y.geometry)
  assert.ok(x.morphTargetInfluences[0] > 0.4 && y.morphTargetInfluences[1] > 0.7)
  assert.equal(x.morphTargetInfluences[1], 0)
  assert.equal(y.morphTargetInfluences[0], 0)
})

test('eyes lead the head and the simulated time offset survives different render rates', () => {
  const a = fixationTarget()
  a.aim(9, -2)
  assert.equal(a.x, 1)
  assert.equal(a.y, -1)
  const first = { ...a.tick(1 / 30) }
  assert.ok(-first.look > 0.5 && first.yaw > 0 && first.yaw < 0.04)
  assert.ok(first.pitch > 0 && first.down < 0)
  const trial = (hz) => {
    const target = fixationTarget()
    const frames = []
    for (const [x, y] of [
      [0.9, -0.4],
      [-1, 0.8],
      [0.3, -1],
      [0, 0],
    ]) {
      target.aim(x, y)
      for (let i = 0; i < hz / 3; i++) target.tick(1 / hz)
      frames.push({ ...target.tick(0) })
    }
    return frames
  }
  const reference = trial(60)
  for (const rate of [24, 30, 48, 90, 120, 144]) {
    const seq = trial(rate)
    for (const [i, frame] of seq.entries())
      for (const k of Object.keys(frame))
        assert.ok(Math.abs(frame[k] - reference[i][k]) < 1e-10, k + ' @ ' + rate)
  }
  assert.ok(a.control('Space'))
  assert.ok(!a.control('Escape'))
  assert.equal(a.x, 0)
  assert.equal(a.y, 0)
  assert.deepEqual(first, a.tick(0))
  a.reset()
  assert.equal(Math.abs(a.tick(0).pitch), 0)
})

test('a held point suppresses idle glances without stopping blinks', () => {
  const target = fixationTarget()
  target.aim(0.35, -0.53)
  const beacon = target.tick(2)
  const effort = { beacon, vertical: beacon.down, attention: beacon.interest }
  let closed = 0
  for (let i = 0; i <= 960; i++) {
    const t = i / 60
    const [x, y] = fixation(t, beacon.look, 0, effort)
    assert.ok(Math.abs(x - 11.9 * beacon.look) <= 0.761)
    assert.ok(Math.abs(y - 1.78 - beacon.down) <= 0.911)
    if (blinkAt(t, 0, effort.attention) > 0.99) closed++
  }
  assert.ok(closed >= 4)
  assert.ok(fixation(4, 0, 0)[1] > 5)
})
