import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { center } from '../src/world.js'
import { readEcho, links } from '../src/echo.js'
import { installVehicle } from '../src/vehicles.js'
import { echoDriver } from '../scripts/echo-driver.mjs'

const binary = readFileSync('src/sim.wasm')
function drive(g, options = {}, stop = () => g.completed) {
  const input = echoDriver(options)
  for (let n = 0; n < 9700; n++) {
    if (stop()) return
    const c = input(g)
    if (c.action) g.action()
    g.update(c)
    const t = g.echo.truck
    if (g.echo.index < 3 && Math.abs(t.z - g.z) < 5.25)
      assert.ok(Math.abs(center(g.z) - g.x + t.lane) >= 2.14)
  }
  assert.fail('Echo stalled in ' + g.echo.phase + ', z=' + g.z)
}
test('Both cars can restore both destinations. The first circuit is chosen on the road', () => {
  for (const car of [0, 1]) {
    const g = new Game(binary)
    installVehicle(g, car)
    for (const side of ['shuttle', 'station']) {
      g.startEcho()
      drive(g, { delay: 25, side })
      assert.equal(g.stage, 4)
      assert.equal(g.echo.primary, side)
      assert.equal(g.echo.perfect, 3)
      assert.ok(g.echo.both)
      assert.equal(g.echo.rating.rank, 'S')
      assert.equal(g.echo.retries, 0)
      assert.equal(g.echoSave, null)
      assert.equal(g.time, g.echoBest)
    }
    assert.equal(g.earned >> 12, 31)
  }
})
test('A wrong side must be retried. Slow taps can finish in either car without a full reset', () => {
  for (const car of [0, 1]) {
    const g = new Game()
    installVehicle(g, car)
    g.startEcho()
    drive(g, { error: true, delay: 102, side: 'station' })
    assert.equal(g.echo.primary, 'station')
    assert.equal(g.echo.both, false)
    assert.equal(g.echo.retries, 0)
    assert.equal(g.echo.faults, 1)
    assert.equal((g.earned >> 12) & 31, 3)
  }
})
test('Route recovery begins behind the acquired packet. Saves survive a different episode', () => {
  const g = new Game(binary)
  g.newRun()
  const original = { version: 1, stage: 1, scans: 3, next: 5 }
  g.resumeData = original
  g.startEcho()
  let last = 0
  for (let index = 1; index <= 3; index++) {
    drive(g, { side: 'shuttle' }, () => g.echo.index === index)
    const snap = readEcho(structuredClone(g.echoSave))
    assert.equal(snap.index, index)
    assert.ok(snap.z <= g.z && snap.z >= links[index - 1].open)
    assert.ok(snap.elapsed > last)
    last = snap.elapsed
    g.startSide()
    assert.deepEqual(readEcho(g.echoSave), snap)
    g.startEcho(snap)
    assert.equal(g.z, snap.z)
    assert.equal(g.time, last)
    assert.equal(g.echo.perfect, index)
    assert.equal(g.rescue, null)
  }
  drive(g, { side: 'shuttle' })
  assert.ok(g.echo.both)
  assert.equal(g.echoBest, 0)
  assert.equal(g.resumeData, original)
})
test('An idle driver cannot collect packets. Restarts preserve the completed part and stay parked', () => {
  const g = new Game(binary)
  g.startEcho()
  g.action()
  for (let i = 0; i < 600; i++) g.update({})
  assert.equal(g.time, 0)
  assert.equal(g.z, 74)
  assert.equal(g.echo.index, 0)
  drive(g, {}, () => g.echo.index === 1)
  const saved = g.echoSave
  g.recover()
  for (let i = 0; i < 300; i++) g.update()
  assert.equal(g.z, saved.z)
  assert.equal(g.echo.retries, 1)
  assert.equal(g.echo.phase, 'seek')
  assert.equal(g.echo.index, 1)
  drive(g)
  assert.ok(g.completed)
  assert.equal(g.echoBest, 0)
})
test('Reject malformed episode progress and clamp a modified resume coordinate', () => {
  const d = { version: 1, index: 1, perfect: 1, elapsed: 10, faults: 1, retries: 0, collisions: 0, z: 2900 }
  for (const bad of [
    null,
    {},
    { ...d, index: 0 },
    { ...d, index: 4 },
    { ...d, elapsed: NaN },
    { ...d, perfect: 2 },
    { ...d, retries: -1 },
    { ...d, faults: '3' },
  ])
    assert.equal(readEcho(bad), null)
  assert.equal(readEcho(d).z, links[0].deadline)
})
