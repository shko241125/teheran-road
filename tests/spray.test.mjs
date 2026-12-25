import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { wheelSpray } from '../src/spray.js'
import { weather } from '../src/weather.js'

function drive() {
  const scene = new T.Scene(),
    frame = wheelSpray(scene)
  const g = { vehicleId: 0, x: 0, z: 0, a: 0, s: [0, 0, 0, 25] }
  const draw = (t, level = 2, rain = 0.94) => {
    weather.value.set(t, rain, 0, 0)
    frame(g, level, 720, false)
    return scene.getObjectByName('Wheel spray')
  }
  return { draw, frame, g, scene }
}
test('No GPU allocation for parked, dry, reduced motion, interior or lite rendering', () => {
  const { draw, g } = drive()
  assert.equal(draw(0), undefined)
  assert.equal(draw(1, 2, 0), undefined)
  assert.equal(draw(1, 0), undefined)
  g.s[3] = 0
  assert.equal(draw(1), undefined)
  g.s[3] = 30
  g.walk = true
  assert.equal(draw(1), undefined)
})
test('Both rear tracks stay in world space, reset after a teleport and stop drawing outside the main pass', () => {
  const { draw, frame, g } = drive()
  const spray = draw(1),
    geo = spray.geometry
  const attr = geo.attributes.position
  const first = attr.array.slice(0, geo.drawRange.count * 3)
  assert.ok(first.some((v, i) => !(i % 3) && v > 0.8) && first.some((v, i) => !(i % 3) && v < -0.8))
  g.z -= 1
  draw(1.04)
  assert.deepEqual(attr.array.slice(0, first.length), first)
  frame(null)
  assert.equal(spray.visible, false)
  for (let j = 1; j < 100; j++) {
    g.z -= 0.5
    draw(1.04 + j * 0.02)
  }
  assert.equal(geo.drawRange.count, 1536)
  g.z = 2550
  draw(3.04)
  assert.ok(geo.drawRange.count <= 28)
  for (let i = 0; i < geo.drawRange.count; i++) assert.ok(attr.getZ(i) > 2548)
  assert.equal(draw(3.06, 0).visible, false)
  assert.equal(geo.drawRange.count, 0)
  g.vehicleId = 1
  draw(3.08)
  assert.ok(geo.drawRange.count <= 28)
  assert.equal(draw(3.1, 2, 0).visible, false)
})
