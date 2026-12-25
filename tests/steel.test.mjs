import { swimStudy } from '../scripts/shoal-study.mjs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from 'three'
import { buildings, blocked } from '../src/world.js'
import { solid } from '../src/clearance.js'
import { walkBack } from '../src/walk-back.js'
import { hallView } from '../src/steel-view.js'
import {
  steelStack,
  hallSpace,
  hallPoint,
  shear,
  deskZ,
  tankX,
  tankZ,
  tankRadius,
  seats,
  planters,
  entryHalf,
  steelPoint,
} from '../src/steel-plan.js'
const area = (p) => Math.abs(p.slice(1).reduce((s, [x, z], i) => s + p[i][0] * z - x * p[i][1], 0) / 2)
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, a + ' vs ' + b)
test('West tower and separate hall cover exactly one building, with independent upper storey counts', () => {
  for (const [id, floors, height, base] of [
    [466291216, 20, 91.25, 6301.09],
    [840263996, 30, 136, 3455.49],
  ]) {
    const record = buildings.find((b) => b.id === id)
    const layers = steelStack(record)
    near(
      layers.filter((l) => l.low === 0).reduce((n, l) => n + area(l.p), 0),
      area(record.p)
    )
    near(area(record.p), base, 0.01)
    near(
      layers
        .filter((l) => l.kind === 20 || l.kind === 24)
        .reduce((s, l) => s + (l.high - l.low) / l.floor, 0),
      floors
    )
    near(layers.at(-1).high, height)
  }
})
test('Rotated gate and dry paving connect to the footway only for pedestrians', () => {
  for (let d = -16.6; d < 14; d += 0.047) {
    const [x, z] = hallPoint(0, d),
      [u, v] = hallSpace(x, z)
    near(u, 0)
    near(v, d)
    assert.equal(solid(x, z, 0.36), false, d + ' m')
  }
  for (const side of [-1, 1]) {
    assert.equal(solid(...hallPoint(side * (entryHalf - 0.41), 0.05), 0.36), false)
    assert.equal(solid(...hallPoint(side * (entryHalf - 0.27), 0.05), 0.36), true)
    assert.equal(solid(...hallPoint(side * 9, 0), 0.36), true)
  }
  assert.ok(blocked(...hallPoint(0, 9), 0.36))
  for (const r of [0.87, 1.17, 2.25]) for (const d of [0.03, 3, 17]) assert.ok(solid(...hallPoint(0, d), r))
  assert.ok(!solid(...hallPoint(-12.4, -18.6), 2.33))
  for (const [u, d] of planters) assert.ok(solid(...hallPoint(u, d), 0.36))
  for (const [u, d] of seats) assert.ok(solid(...hallPoint(u - shear * d, d), 0.36))
  assert.ok(solid(...hallPoint(0, deskZ - 0.16), 0.36))
  for (let n = 0; n < 360; n++) {
    const angle = (n * Math.PI) / 180
    for (const gap of [0.34, 0.38]) {
      const r = tankRadius + gap
      assert.equal(
        solid(...hallPoint(tankX + Math.cos(angle) * r, tankZ + Math.sin(angle) * r), 0.36),
        gap < 0.36
      )
    }
  }
})
test('Return from behind the water tank takes a clear route through the narrow door', () => {
  const [x, z] = steelPoint(-24.4, 18.6)
  for (const [u, d] of [
    [0, 14.95],
    [-5, 23],
    [-9, 26.6],
    [2, 22],
    [6, 19],
    [5, 10],
  ]) {
    let p = hallPoint(u, d)
    let node = walkBack(...p, { x, z })
    assert.ok(node, u + ' ' + d)
    while (node) {
      for (let n = 0; n <= 100; n++)
        assert.ok(!solid(...p.map((a, i) => a + ((node.p[i] - a) * n) / 100), 0.36), [u, d, n].join(' '))
      p = node.p
      node = node.next
    }
    assert.deepEqual(p, [x, z])
  }
})
test('Keep the street whenever even one sampled corner or centre of the glass is visible', () => {
  const cam = new PerspectiveCamera(68, 1, 0.075, 1800)
  const place = (u, y, d) => {
    const [x, z] = hallPoint(u, d)
    return new Vector3(x, y, z)
  }
  let kept = 0,
    closed = 0
  for (const aspect of [0.46, 1, 1.8, 2.4]) {
    cam.aspect = aspect
    cam.updateProjectionMatrix()
    for (const d of [1.6, 8, 22])
      for (const u of [-7, 0, 6]) {
        cam.position.copy(place(u, 1.83, d))
        for (let i = 0; i < 72; i++) {
          cam.rotation.set(0.5 * Math.sin(i * 0.67), (i * Math.PI) / 36, 0, 'YXZ')
          cam.updateMatrixWorld()
          const state = hallView(cam)
          if (state === 2) closed++
          else kept++
          for (const v of [-11.94, -4, 0, 4, 11.94])
            for (const y of [0.02, 3.6, 12, 22.78]) {
              const t = place(v, y, 0).project(cam)
              if (Math.max(Math.abs(t.x), Math.abs(t.y), Math.abs(t.z)) <= 1)
                assert.equal(state, 1, [aspect, d, u, i, v, y].join(' '))
            }
        }
      }
  }
  assert.ok(kept > 1000 && closed > 400, [kept, closed].join(' '))
  cam.position.copy(place(0, 1.8, -0.51))
  assert.equal(hallView(cam), 0)
})
test('Moving shoals clear both tank caps and glass and keep a gap between the body axes', () => {
  const r = swimStudy(1200, 10)
  assert.equal(r.swimmers, 56)
  assert.equal(r.contacts, 0)
  assert.ok(r.wallClearance > 0.12 && r.floorClearance > 0.09 && r.capClearance > 0.09)
  assert.ok(r.sphereClearance > 0.37 && r.innerRadius > 0.5)
})
