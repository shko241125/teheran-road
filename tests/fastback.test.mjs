import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { makeSim } from '../src/sim.js'
import { Game } from '../src/play.js'
import { fastback } from '../src/fastback.js'
import { axles, createWheels } from '../src/running-gear.js'
import { fleet, profileIndex, installVehicle } from '../src/vehicles.js'
import * as T from 'three'

test('Seolho production dimensions constrain both axles and tyre profiles', () => {
  const a = fastback.axles
  assert.equal(axles[2], a)
  assert.equal(fastback.length, 4.542)
  assert.equal(fastback.width, 1.852)
  assert.equal(a.back - a.front, 2.45)
  assert.equal(a.frontTrack * 2000, 1591)
  assert.equal(a.rearTrack * 2000, 1557)
  const root = new T.Group()
  createWheels(root, 2)
  for (const holder of root.children) {
    const rear = holder.position.z > 0
    const b = rear ? a.rear : a
    const geo = holder.getObjectByName('wheel').geometry
    geo.computeBoundingBox()
    const dims = geo.boundingBox.getSize(new T.Vector3())
    assert.ok(Math.abs(1000 * dims.x - (rear ? 295 : 235)) < 0.1)
    assert.ok(Math.abs(1000 * dims.y - (rear ? 714.5 : 670.6)) < 0.5)
    assert.ok(Math.abs((2 * b.rim) / 0.0254 - (rear ? 20 : 19)) < 1e-9)
    assert.equal(b.rotor * 2000, 350)
    assert.equal(b.depth * 1000, rear ? 28 : 34)
    assert.equal(b.pistons, rear ? 4 : 6)
  }
})
test('All profiles agree across Rust and JS at intermediate frames, after braking and reversing', () => {
  for (const id of fleet.keys()) {
    const a = makeSim(fs.readFileSync('src/sim.wasm')),
      b = makeSim()
    a.s[profileIndex] = b.s[profileIndex] = id
    assert.equal(a.mode, 'Rust / Wasm')
    for (let i = 0; i < 6000; i++) {
      const steer = Math.sin(i * 0.0091)
      const input = [i % 1234 < 906 ? 1 : -1, steer, i % 1234 > 884 && i % 1234 < 952, false, 2.45]
      a.run(...input)
      b.run(...input)
      for (let j = 0; j < 5; j++) assert.ok(Math.abs(a.s[j] - b.s[j]) < 1e-8)
    }
  }
})
test('A third car preserves older preferences and cannot grant boost charge or extra speed', () => {
  const g = new Game()
  g.paint[0] = 3
  g.paint[1] = 4
  const initial = { v: g.speed, x: g.x, z: g.z, charge: g.charge }
  assert.equal(installVehicle(g, 2), true)
  assert.deepEqual(g.paint, [3, 4, ...Array(8).fill(0)])
  assert.deepEqual({ v: g.speed, x: g.x, z: g.z, charge: g.charge }, initial)
  assert.equal(g.vehicle, fleet[2])
  assert.equal(installVehicle(g, fleet.length), false)
  assert.equal(g.vehicleId, 2)
  g.s[3] = 65
  assert.equal(installVehicle(g, 1), true)
  assert.equal(g.s[3], 55)
})
