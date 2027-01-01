import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { chassis } from '../src/chassis.js'
import { createWheels, axles, suspension } from '../src/running-gear.js'
import { fleet } from '../src/vehicles.js'

for (const [id, spec] of axles.entries()) {
  const car = fleet[id].code
  test(car + ' — sections are continuous, roof and outer shoulders clear the tyre wells', () => {
    const shape = chassis(id)
    let prev = null
    assert.ok(shape.stations.length > 155)
    assert.ok(Math.abs(shape.tail - shape.nose - [4.74, 3.79, 4.542][id]) < 0.06)
    for (const q of shape.stations) {
      if (prev) {
        assert.ok(q.z > prev.z)
        assert.ok(Math.abs(q.width - prev.width) < 0.16)
      }
      for (let k = 0; k <= 40; k++) {
        const [x, y] = q.profile(k * 0.05)
        assert.ok(Number.isFinite(x) && Number.isFinite(y) && x > 0.435 && y > 0.134)
        assert.ok(q.deck(x) > 0.516)
        assert.ok(Math.abs(q.deck(-x) - q.deck(x)) < 1e-9)
      }
      assert.ok(Math.abs(q.deck(q.crest) - q.profile(2)[1]) < 0.00001)
      prev = q
    }
  })
  test(car + ' — travel rolls wheels and turn-in angles differ while the brake remains fixed', () => {
    const root = new T.Group()
    const wheels = createWheels(root, id)
    wheels(spec.radius * Math.PI, 0.84, 0.5)
    const all = root.children,
      fronts = all.filter((x) => x.position.z < 0)
    assert.equal(all.length, 4)
    assert.ok(Math.abs(fronts[0].rotation.y) < Math.abs(fronts[1].rotation.y))
    for (const m of all) {
      const tyre = m.position.z > 0 && spec.rear ? spec.rear : spec
      assert.equal(m.position.y, tyre.radius)
      const radians = (spec.radius * Math.PI) / 2 / tyre.radius
      assert.ok(Math.abs(m.getObjectByName('rolling').rotation.x + radians) < 1e-6)
      assert.equal(m.getObjectByName('caliper').parent, m)
      const reference = tyre === spec ? all[0] : all[1]
      assert.equal(m.getObjectByName('wheel').geometry, reference.getObjectByName('wheel').geometry)
      if (tyre !== spec)
        assert.notEqual(m.getObjectByName('wheel').geometry, all[0].getObjectByName('wheel').geometry)
      if (m.position.z > 0) assert.equal(m.rotation.y, 0)
    }
    wheels(-spec.radius * Math.PI, -0.84, 0.5)
    assert.ok(Math.abs(fronts[0].rotation.y) > Math.abs(fronts[1].rotation.y))
    assert.equal(all[0].getObjectByName('rolling').rotation.x, 0)
  })
  test(car + ' — tyre samples stay inside the arch at full lock, roll and braking', (t) => {
    const root = new T.Group(),
      body = new T.Group(),
      spring = suspension(id, body)
    const wheels = createWheels(root, id)
    const pt = new T.Vector3(),
      matrix = new T.Matrix4()
    let least = 1,
      samples = 0
    for (const steer of [-1, -0.66, -0.35, 0, 0.35, 0.66, 1])
      for (const brake of [true, false]) {
        for (let i = 0; i < 70; i++) spring(28, steer, brake, 1 / 60)
        wheels(27.45, steer, 0.31)
        root.updateMatrixWorld(true)
        body.updateMatrixWorld(true)
        for (const holder of root.children) {
          const tyre = holder.position.z > 0 && spec.rear ? spec.rear : spec
          const m = holder.getObjectByName('wheel')
          const p = m.geometry.attributes.position
          matrix.copy(body.matrixWorld).invert().multiply(m.matrixWorld)
          for (let i = 0; i < p.count; i++) {
            pt.fromBufferAttribute(p, i).applyMatrix4(matrix)
            const u = pt.z - holder.position.z,
              v = Math.max(0, pt.y - tyre.radius)
            least = Math.min(least, tyre.clearance - Math.hypot(u, v))
            samples++
          }
        }
      }
    t.diagnostic(samples + ' wheel vertices, minimum radial clearance ' + (least * 1000).toFixed(1) + ' mm')
    assert.ok(least > 0.003)
  })
}
