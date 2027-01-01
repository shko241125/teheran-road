import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { fleet } from '../src/vehicles.js'
import { vehicleFit, spinWheels, wheelStep } from '../src/vehicle-fit.js'
import { decodeVehicle } from '../src/vehicle-parts.js'
import hashes from './vehicle-hashes.json' with { type: 'json' }
import * as T from 'three'

const almost = (a, b, t = 1e-6) => assert.ok(Math.abs(a - b) < t, a + ' vs ' + b)
test('The garage, vehicle GLB identities, axle centres and single-file copy match the supplied ten models', () => {
  const page = readFileSync('Nightline.html', 'utf8')
  assert.equal(fleet.length, 10)
  assert.deepEqual(fleet.map((v) => v.key).sort(), Object.keys(hashes).sort())
  let hubs = 0
  for (const fit of vehicleFit) {
    const { key } = fit
    const data = readFileSync('play/vehicles/' + key + '.glb')
    assert.equal(createHash('sha256').update(data).digest('hex'), hashes[key])
    const tag = 'id="vehicle-' + key + '">'
    const start = page.indexOf(tag)
    assert.ok(start > 0)
    const unpacked = gunzipSync(
      Buffer.from(page.slice(start + tag.length, page.indexOf('</script>', start)), 'base64')
    )
    assert.deepEqual(unpacked, data)
    const { parts, wheels } = decodeVehicle(
      data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
      fit
    )
    const body = new T.Box3()
    for (const [name, g] of Object.entries(parts)) {
      g.computeBoundingBox()
      assert.ok(g.index.count > 0)
      if (!['wheel', 'steering', 'mirrors'].includes(name)) body.union(g.boundingBox)
    }
    almost(body.max.z - body.min.z, fit.length, 0.003)
    almost(body.max.y, fit.height, 0.003)
    if (!fit.bike) almost(parts.steering.boundingBox.max.x, 0.1925, 0.002)
    const pos = parts.wheel.attributes.position
    let radius = 0
    for (let j = 0; j < pos.count; j++) radius = Math.max(radius, Math.hypot(pos.getY(j), pos.getZ(j)))
    almost(radius, fit.radius, 0.001)
    for (const {
      p: [x, y, z],
      mirror,
      name,
    } of wheels) {
      const front = name.includes('front')
      assert.equal(mirror, x < 0)
      almost(Math.abs(x), front ? fit.frontTrack : fit.rearTrack)
      almost(z, front ? fit.front : fit.back)
      almost(y, fit.radius)
      hubs++
    }
  }
  assert.equal(hubs, 38)
})
test('Each hub rolls one circumference, holds still at rest and unwinds in reverse, even on the mirrored side', () => {
  for (const fit of vehicleFit) {
    const car = new T.Group()
    for (const z of [fit.front, fit.back]) {
      const track = z < 0 ? fit.frontTrack : fit.rearTrack
      for (const x of track ? [-track, track] : [0]) {
        const pivot = new T.Group(),
          wheel = new T.Group()
        pivot.name = 'knuckle'
        pivot.position.set(x, fit.radius, z)
        pivot.add(wheel)
        car.add(pivot)
        const step = wheelStep(fit, x, z < 0, 0, 2 * Math.PI * fit.radius)
        almost(step.roll, -2 * Math.PI)
      }
    }
    for (const turn of [-0.42, 0, 0.42]) {
      const curve = Math.tan(turn) / fit.wheelbase
      spinWheels(car, fit, curve, 0.46)
      for (const pivot of car.children) {
        const { x, z } = pivot.position
        const yaw = pivot.rotation.y
        if (z > 0) almost(yaw, 0)
        else if (turn) almost(x + fit.wheelbase / Math.tan(-yaw), 1 / curve)
        const roll = pivot.children[0].rotation.x
        almost(-roll * fit.radius, 0.46 * Math.hypot(1 - x * curve, z < 0 ? fit.wheelbase * curve : 0))
      }
      spinWheels(car, fit, 0, 0)
      spinWheels(car, fit, curve, -0.46)
      for (const pivot of car.children) almost(pivot.children[0].rotation.x, 0)
    }
  }
})
