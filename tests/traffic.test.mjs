import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { solid } from '../src/clearance.js'
import { crossLanes, controlJunctions, cycle } from '../src/junctions.js'
import { screens } from '../src/episode.js'
import { recommendOpening } from '../src/trafficguide.js'
import { observe } from '../scripts/intersections.mjs'
const binary = readFileSync('src/sim.wasm')
test('All 10 cross-street centre paths are continuous and clear for a car', () => {
  for (const pair of crossLanes) {
    for (const r of pair) {
      for (let u = -200; u < 200; u += 0.25) {
        assert.ok(!solid(r.x0 + u * r.d, r.at(u), 1.18))
        assert.ok(Math.abs(r.at(u + 0.25) - r.at(u)) < 0.1)
      }
    }
  }
})
test('Signals do not release conflicting traffic and no stream crosses a red stop line', () => {
  const a = observe(130, 'clear', binary),
    b = observe(130, 'clear', null)
  assert.deepEqual(a, b)
  for (const data of a.stats) {
    assert.equal(data.redPass + data.sidePass + data.overlap, 0, data.name)
    assert.ok(data.crossing > 7 && data.through > 20)
  }
  assert.equal(a.total, 0)
  assert.ok(a.minSide >= 6 && a.minFollowing >= 4.9)
  const jam = observe(80, 'busy', binary)
  assert.ok(jam.stats[2].hold > 0 && jam.total === 0)
})
test('Free traffic and signal slots evolve identically under Wasm and JS', () => {
  const a = new Game(binary),
    b = new Game(null)
  for (let g of [a, b]) g.newRun(true)
  for (let i = 0; i < 8250; i++) {
    a.update()
    b.update()
    assert.ok(a.traffic.items.every((t) => t.main !== 0 || t.side === 2))
  }
  for (let i = 0; i < a.s.length; i++) assert.ok(Math.abs(a.s[i] - b.s[i]) < 1e-7)
})
test('Priority finishes the active cross phase before preempting the avenue', () => {
  const g = new Game(binary),
    j = g.traffic.items[3]
  j.phase = cycle.side + 2
  controlJunctions(g)
  assert.equal(j.main, 2)
  assert.equal(j.side, 0)
  for (let i = 0; i < 60 * 35; i++) g.update()
  assert.ok(j.priority && j.main === 0 && j.side === 2)
})
test('A scanner recommends the clear lane once and keeps both lanes valid', () => {
  const g = new Game(binary)
  g.startReplay('decoy')
  g.place(screens[0].z + 144, 5.76)
  for (let i = 8; i < 520; i += 4) g.s[i] = 2601
  g.s[8] = g.z - 34
  g.s[10] = 5.76
  g.s[11] = 11
  recommendOpening(g)
  assert.ok(Math.abs(g.mission.opening.lane - 1.92) < 0.01)
  const target = g.mission.opening
  g.s[10] = 1.92
  recommendOpening(g)
  assert.equal(g.mission.opening, target)
  assert.equal(target.gate, screens[0])
  assert.ok(Math.abs(target.x - target.gate.x) < target.gate.r)
})

import { guidance } from '../src/coach.js'
test('A restart from Seolleung or Eonju-ro cannot release crossing traffic behind the escaping car', () => {
  const g = new Game(binary)
  g.startReplay('decoy')
  for (const [i, k, checkpoint] of [
    [2, 1189, null],
    [1, 580, { z: 629 }],
  ]) {
    g.mission.checkpoint = checkpoint
    g.s[1] = k - 433
    for (let tick = 0; tick < 60 * 50; tick++) {
      controlJunctions(g)
      assert.ok(g.traffic.items[i].priority)
      assert.equal(g.traffic.items[i].main, 0)
    }
  }
})
test('The coach favors an open lane over boosting into traffic and waits if both neighbors are blocked', () => {
  const g = new Game(binary)
  g.startReplay('decoy')
  for (let j = 8; j < 520; j += 4) g.s[j] = 2200
  g.s[3] = 28
  g.charge = 100
  g.mission.gap = 10
  g.s[8 + 4 * 3] = g.z - 26
  g.s[11 + 4 * 3] = 9
  assert.equal(guidance(g, false).code, 'KeyA')
  g.s[8 + 4 * 2] = g.z - 4
  assert.equal(guidance(g, false).code, 'Space')
  g.s[8 + 4 * 2] = 2200
  g.s[8 + 4 * 3] = 2200
  assert.equal(guidance(g, true).code, 'ShiftLeft')
})
