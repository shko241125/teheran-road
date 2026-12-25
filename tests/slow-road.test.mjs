import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Game, spawn } from '../src/play.js'
import { installVehicle } from '../src/vehicles.js'
import { bearing, center } from '../src/world.js'
import { thumbCommands, thumbVector } from '../src/thumb.js'
import { controlJunctions, cycle } from '../src/junctions.js'
const binary = readFileSync('src/sim.wasm')
const command = (r) => thumbCommands(thumbVector(0, r), 'drive', 0, 0)
test('A neutral disc cannot turn the wheels or creep with the meter still at zero', () => {
  for (let i = 0; i < 72; i++) {
    const a = (i * Math.PI) / 36
    const p = thumbVector(0.13999 * Math.cos(a), 0.13999 * Math.sin(a))
    assert.ok(!p.turn && !p.gas && !p.power)
  }
  let last = 0
  for (let i = 0; i <= 1e3; i++) {
    const { gas } = command(i * 0.001)
    assert.ok(gas >= last && gas - last < 0.006)
    last = gas
  }
})
test('The outer lane follows the bend even with a stick held at sixteen percent', () => {
  for (const binaryOrJS of [binary, null]) {
    const g = new Game(binaryOrJS)
    g.newRun(true)
    g.place(spawn, 13.44)
    const c = command(0.16)
    let worst = 0,
      minimum = 10
    for (let i = 0; i < 8700; i++) {
      g.update(c)
      worst = Math.max(worst, Math.abs(g.x - center(g.z) - 13.44))
      if (i > 140) minimum = Math.min(minimum, g.s[3])
    }
    assert.ok(g.z < 2210 && worst < 0.01 && minimum > 1.84)
    assert.equal(g.mission.collisions, 0)
  }
})
test('At parking speed a steering command is direct, stationary yaw stays still, assist-off stays manual', () => {
  const c = command(0.16)
  const g = new Game(binary)
  g.newRun(true)
  g.place(2296, 5.83)
  const a = g.a
  for (let i = 0; i < 75; i++) g.update({ gas: 0, turn: 1 })
  assert.equal(g.a, a)
  g.place(2296, 5.83)
  for (let i = 0; i < 92; i++) g.update({ ...c, turn: 0.475 })
  assert.ok(g.a > a + 0.07 && !g.autoSteer && g.lane === null)
  g.place(2296, 5.83)
  g.steeringAssist = false
  for (let i = 0; i < 100; i++) g.update(c)
  assert.equal(g.a, a)
  assert.equal(g.lane, null)
})
test('The Eonju amber deceleration cannot release in the last metre before red', () => {
  for (const lane of [1.92, 5.76, 9.6, 13.44]) {
    const g = new Game(binary)
    g.newRun(true)
    installVehicle(g, 2)
    g.place(74, -lane, Math.PI + bearing(74))
    const c = command(0.235),
      j = g.traffic.items[1]
    let stopped = 0
    for (let k = 0; k < 7360; k++) {
      const v = g.s[3]
      g.update(c)
      if (k > 5300 && k < 6450) {
        assert.ok(g.z < 554.55)
        assert.ok(g.s[3] - v < 0.00001)
        if (g.s[3] < 0.045 && j.main === 2) stopped++
      }
    }
    assert.ok(stopped > 850 && g.z > 619)
    assert.equal(g.mission.collisions, 0)
    assert.equal(g.stopPlan, null)
  }
})
test('The side road waits for a driver who passed on yellow and clears when the lane opens', () => {
  const g = new Game(binary)
  g.newRun(true)
  g.place(575, 9.6)
  const j = g.traffic.items[1]
  j.phase = cycle.side - 0.01
  for (let k = 8; k < 520; k += 4) g.s[k] = 1440
  for (let i = 0; i < 100; i++) {
    controlJunctions(g)
    assert.ok(j.side === 2 && j.main === 2 && j.blocked > 0)
  }
  g.place(534, 9.6)
  controlJunctions(g)
  assert.equal(j.side, 0)
  assert.equal(j.blocked, 0)
})
