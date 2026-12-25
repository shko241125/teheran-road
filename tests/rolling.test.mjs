import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { hold, paths, pursuit } from '../scripts/comfort.mjs'
import { sampling } from '../scripts/frame-sampling.mjs'
import { roadView } from '../src/road-view.js'
import { Game } from '../src/play.js'
import { center, bearing, roadSteering } from '../src/world.js'
import { stepTime } from '../src/sim.js'
import { fleet } from '../src/vehicles.js'
const bin = readFileSync('src/sim.wasm')
test('Holding gas through congestion never pushes the car backward, drops speed abruptly or bounces the camera', () => {
  for (let i = 0; i < fleet.length; i++)
    for (const phase of [0, 2877, 4247]) {
      const flow = hold(i, true, phase, bin, phase > 0)
      assert.equal(
        flow.back + flow.negative + flow.surges + flow.bounce + flow.collisions,
        0,
        JSON.stringify(flow)
      )
      assert.ok(flow.flips <= 4 && flow.slip < 0.002 && flow.maxDecel < 16 && flow.z < 850)
    }
})
test('The kerb approach stays in contact with the road and yields to traffic in the next lane', () => {
  for (let i = 0; i < fleet.length; i++)
    for (const phase of [0, 3562, 3699]) {
      const approach = hold(i, false, phase, bin, phase > 0)
      assert.equal(approach.stage, 1)
      assert.equal(approach.z, 1254)
      assert.ok(Math.abs(approach.lane - 13.52) < 0.0001)
      assert.ok(approach.slip < 0.006 && approach.maxDecel < 16)
      assert.equal(
        approach.negative + approach.back + approach.bounce + approach.surges + approach.collisions,
        0
      )
    }
})
test('The JS fallback agrees with the binary through a real stop queue, a restart and the station merge', () => {
  for (const [free, phase] of [
    [true, 2877],
    [false, 3562],
  ])
    assert.deepEqual(hold(0, free, phase, null, true), hold(0, free, phase, bin, true))
})
test('Red-light hold releases on green. Manual steering and backing out are still possible', () => {
  const g = new Game(bin)
  g.newRun(true)
  for (let i = 0; i < 2877; i++) g.update()
  let stopped = false,
    proceeded = false
  for (let i = 0; i < 3600; i++) {
    g.update({ gas: 1 })
    if (g.signalHold === '삼성로' && g.speed < 0.08) stopped = true
    if (stopped && g.z < 1913) proceeded = true
  }
  assert.ok(stopped && proceeded)
  g.place(1939, 5.76)
  const j = g.traffic.items[3]
  j.phase = 27
  g.steeringAssist = false
  for (let i = 0; i < 10; i++) g.update({ gas: 1 })
  assert.ok(!g.signalHold && g.speed > 4)
  g.steeringAssist = true
  for (let i = 0; i < 65; i++) g.update({ gas: -1 })
  assert.ok(!g.signalHold && g.s[3] < -1)
})
test('A lane tap actually turns the wheels, unwinds and settles one lane over', () => {
  const g = new Game(bin)
  let peak = 0,
    counter = 0,
    yaw = 0
  for (let i = 0; i < 234; i++) {
    const prior = g.a
    g.update({ gas: 1, turn: i === 76 ? 1 : 0 })
    peak = Math.max(peak, g.wheelTurn)
    counter = Math.min(counter, g.wheelTurn)
    yaw = Math.max(yaw, Math.abs(g.a - prior) * 60)
  }
  assert.ok(peak > 0.38 && counter < -0.07 && yaw <= 0.91)
  assert.ok(Math.abs(g.x - center(g.z) - 9.6) < 0.04)
  assert.ok(Math.abs(g.a - bearing(g.z)) < 0.01)
})
test('Ten cross-street paths and the main corridor use tangent-matched heading and a finite kingpin angle', () => {
  const rows = paths()
  assert.equal(rows.length, 11)
  for (const r of rows) assert.ok(r.maxError < 0.002 && r.peakYaw < 14, JSON.stringify(r))
  assert.ok(Math.abs(roadSteering(2490, 1, 2.712)) > 0.002)
  assert.ok(Math.abs(roadSteering(2490, -1, 2.712) + roadSteering(2490, 1, 2.712)) < 1e-11)
})
test('90, 120, 144 and 240 Hz sampling is continuous and adds at most a single step of latency', () => {
  for (const hz of [59.94, 60, 90, 120, 144, 240]) {
    const r = sampling(hz, 3)
    assert.ok(r.filteredPeak < 1e-5 && r.maxDiff <= 0.4000001 && r.duplicates === 0)
    if (hz > 60) assert.ok(r.rawDuplicates > 0)
  }
})
test('Rendering between simulation ticks never mutates physics or interpolates across traffic wraps or recovery', () => {
  const g = new Game(bin),
    road = roadView(g)
  g.resetCamera = false
  g.s[8] = -289.9
  road.capture()
  const z = g.z
  g.s[1] -= 0.24
  g.s[8] = 2889.8
  const snapshot = g.s.slice(),
    sample = road.sample(stepTime / 2)
  assert.ok(Math.abs(sample.z - z + 0.12) < 1e-8)
  assert.equal(sample.s[8], 2889.8)
  assert.deepEqual(g.s, snapshot)
  g.place(1320, 9.6)
  assert.equal(road.sample(0).z, 1320)
})
test('Chase vehicles travel along curved arcs during merges and cannot rotate on the spot', () => {
  for (const r of pursuit(2)) {
    assert.equal(r.skid, 0)
    assert.ok(r.slipDistance < 0.01 && r.stoppedYaw < 0.01 && r.peakStep < 0.83)
  }
})
