import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { Game } from '../src/play.js'
import { dodgeFrame, evadeTicks, doubleTurn, strideLength } from '../src/sidestep.js'
import { weightShift } from '../src/balance.js'
import { footPose, hipHeight, gait } from '../src/stride.js'
const wasm = fs.readFileSync('src/sim.wasm')
const player = (core) => {
  const g = new Game(core)
  g.newRun(true)
  g.action()
  return g
}
test('each tap sequence has one direction and releases on a mode change', () => {
  const tap = doubleTurn()
  assert.deepEqual(
    [
      [1, 0],
      [1, 120],
      [1, 180],
      [-1, 240],
      [1, 310],
      [1, 660],
      [0, 670],
      [1, 700],
      [1, 830],
      [-1, 930],
      [-1, 1090],
    ].map((pair) => tap(...pair)),
    [0, 1, 0, 0, 0, 0, 0, 0, 1, 0, -1]
  )
})
test('same sideways stride in WASM and JS, stops against the parked car', () => {
  for (const side of [-1, 1]) {
    const a = player(wasm),
      b = player()
    const { x, z } = a
    for (let i = 0; i <= evadeTicks; i++) {
      for (const g of [a, b]) g.update({ dodge: i === 0 ? side : 0 })
      assert.equal(a.x, b.x)
      assert.equal(a.z, b.z)
      assert.ok(Math.hypot(a.x - a.car.x, a.z - a.car.z) >= a.vehicle.width / 2 + 0.35)
    }
    const travelled = Math.hypot(a.x - x, a.z - z)
    if (side < 0) assert.ok(Math.abs(travelled - strideLength) < 1e-7)
    else assert.ok(travelled < 0.31 + (2.04 - a.vehicle.width) / 2 && travelled > 0.1)
    assert.equal(a.dodge, null)
  }
})
test('the lead foot and the trailing foot stay finite at every tick, direction and speed', () => {
  for (const direction of [-1, 1])
    for (const v of [-3.28, 0, 2.35, 6.35]) {
      const shift = weightShift()
      for (let i = 0; i <= evadeTicks; i++) {
        const d = dodgeFrame(i, direction)
        const state = shift(1 / 60, v, { dodge: d })
        const g = gait(Math.abs(v)),
          motion = v === 0 ? 0 : 1
        const cycle = (1 + ((((i / 60) * v) / g.stride) % 1)) % 1
        const hip = hipHeight(cycle, g.sprint, motion) - state.sink
        for (const side of [-1, 1]) {
          const p = footPose(g, cycle, side, motion, hip, 0, 0, state)
          assert.ok([p.knee, p.thigh, p.spread, p.pitch, p.z, p.plantar].every(Number.isFinite))
          assert.ok(p.knee < 0 && p.knee > -2.68)
          assert.ok(Math.abs(p.spread) < 1.25)
        }
      }
    }
})
test('cannot combine dodge with jumping, interaction or boarding, recovery clears pending steps', () => {
  const g = player(wasm)
  g.update({ dodge: -1 })
  g.update({ boost: true })
  assert.ok(g.dodge && !g.jump)
  g.action()
  assert.ok(g.walk)
  g.recover()
  assert.equal(g.dodge, null)
  g.update({ dodge: 1 })
  assert.ok(!g.dodge)
  g.action()
  g.update({ boost: true })
  g.update({ dodge: 1 })
  assert.ok(g.jump && !g.dodge)
})
