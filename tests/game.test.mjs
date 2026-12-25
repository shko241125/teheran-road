import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { Game, relay, distance, spawn } from '../src/play.js'
import { center, buildings, blocked, exits } from '../src/world.js'
import { pilot, useControl } from '../scripts/driver.mjs'
import { calibrationStats, stationBay, trace } from '../src/episode.js'
import { makeSim } from '../src/sim.js'
const binary = fs.readFileSync('src/sim.wasm')
const advance = (g, ticks, controls = {}, target = -1) => {
  for (let n = 0; n < ticks && g.stage !== target; n++) g.update(controls)
}
test('Rust binary and the fallback agree across 20,000 mixed inputs', () => {
  const a = makeSim(binary),
    b = makeSim()
  assert.equal(a.mode, 'Rust / Wasm')
  for (let i = 0; i < 20000; i++) {
    const vals = [i % 970 < 800 ? 1 : -1, Math.cos(i / 57), i % 256 < 20, i % 1024 < 160, 5.75]
    a.run(...vals)
    b.run(...vals)
  }
  for (let i = 0; i < a.s.length; i++) assert.ok(Math.abs(a.s[i] - b.s[i]) < 1e-7)
})
test('Main lanes are clear. Polygon collision, borders and exits work', () => {
  assert.equal(exits.length, 26)
  assert.ok(buildings.length > 3300)
  for (let z = -275; z <= 2880; z++)
    for (let lane of [-13.4, -5.7, 5.7, 13.4]) assert.equal(blocked(center(z) + lane, z, 1.1), false)
  assert.equal(blocked(0, 3000), true)
  let b = buildings.find((b) => b.name === '트레이드타워')
  assert.equal(blocked(...b.p[0]), true)
  assert.ok(!blocked(relay.x, relay.z))
})
test('A moving car cannot be exited. Braking, walking, re-entry and recovery work', () => {
  const g = new Game(binary)
  advance(g, 60, { gas: 1, turn: 1 })
  assert.ok(g.speed > 9)
  g.action()
  assert.equal(g.walk, false)
  advance(g, 120, { brake: true })
  g.action()
  assert.ok(g.walk)
  advance(g, 40, { turn: 1 })
  const a = g.a
  advance(g, 30, { gas: 1 })
  assert.equal(g.a, a)
  g.recover()
  assert.ok(!g.walk)
  assert.equal(g.z, spawn)
  g.action()
  g.action()
  assert.equal(g.walk, false)
  advance(g, 30, { gas: -1 })
  assert.ok(g.s[3] < 0)
})
function play(g, route, skill = 'skilled', limit = 210, keep = () => true) {
  const next = pilot(route, skill)
  for (let i = 0; i < 60 * limit && !g.completed && keep(g); i++) useControl(g, next(g))
  return g
}
test('Ten traffic phases complete each branch using the actual driving and walking controls', () => {
  for (const route of ['decoy', 'escort'])
    for (let trial = 0; trial < 10; trial++) {
      const saves = [],
        g = new Game(binary, (state) => saves.push(state.earned))
      advance(g, 131 * trial)
      play(g, route)
      assert.equal(g.stage, 4)
      assert.ok(g.completed)
      const m = g.mission
      assert.equal(m.route, route)
      assert.equal(m.locks, m.required)
      assert.ok(m.locks >= 2 && m.locks <= 4)
      assert.equal(m.next, trace.length)
      assert.ok(m.scans > 0)
      assert.ok(m.checkpoint)
      assert.ok(saves.some((a) => (a & 1) !== 0))
      assert.equal(g.earned & 7, 7)
      assert.equal(g.earned & 24, route === 'escort' ? 8 : 16)
      assert.equal(g.bests[route], g.time)
      assert.ok(g.best > 40 && g.best < 210)
      const earned = g.earned
      g.newRun(true)
      assert.equal(g.completed, false)
      assert.equal(g.earned, earned)
      g.pin = { x: g.x, z: g.z - 5 }
      g.update()
      assert.equal(g.pin, null)
    }
})
test('A pilot staying on the throttle misses clues and fails to evade until they steer', () => {
  const g = new Game(binary)
  play(g, 'decoy', 'straight', 160)
  assert.equal(g.stage, 3)
  assert.ok(g.mission.restarts > 0)
  assert.ok(g.mission.scans < 5)
  play(g, 'decoy')
  assert.ok(g.completed)
})
test('Missing a radio beat widens the band. A completed lock and a choice survive re-entry', () => {
  const g = new Game(binary)
  play(g, 'escort', 'casual', 110, (game) => !game.interaction)
  assert.equal(g.interaction?.kind, 'tuning')
  assert.ok(distance(g, relay) < 3.15)
  const tolerance = calibrationStats(g.interaction).tolerance
  advance(g, 9)
  g.action()
  assert.equal(g.mission.misses, 1)
  assert.ok(calibrationStats(g.interaction).tolerance > tolerance)
  play(g, 'escort', 'skilled', 15, (game) => !game.mission.locks)
  assert.equal(g.mission.locks, 1)
  g.interaction = null
  g.action()
  assert.equal(g.interaction.index, 1)
  play(g, 'escort', 'skilled', 15, (game) => game.interaction?.kind !== 'choice')
  assert.equal(g.interaction.kind, 'choice')
  g.choose('wrong')
  assert.equal(g.stage, 1)
  g.choose('escort')
  assert.equal(g.stage, 2)
  g.recover()
  assert.ok(g.walk)
  g.action()
  assert.ok(g.bus && !g.chaser)
  assert.equal(g.stage, 3)
})
test('A checkpoint retry preserves the branch and its past gates. Replay cannot replace full mission times', () => {
  const g = play(new Game(binary), 'escort')
  const full = g.best
  g.startReplay('decoy')
  play(g, 'decoy', 'skilled', 80, (game) => !game.mission.checkpoint)
  const checkpoint = g.mission.checkpoint
  assert.equal(checkpoint.mark, 2)
  g.recover()
  assert.equal(g.z, checkpoint.z)
  assert.equal(g.mission.mark, checkpoint.mark)
  assert.equal(g.mission.cleared, checkpoint.cleared)
  assert.equal(g.mission.route, 'decoy')
  play(g, 'decoy')
  assert.ok(g.completed)
  assert.equal(g.best, full)
  assert.equal(g.bests.decoy, undefined)
  assert.equal(g.earned & 31, 31)
})
test('Tap assist changes lanes, a long hold gives manual control, and a boost costs charge', () => {
  const g = new Game(binary)
  advance(g, 40, { gas: 1 })
  const lane = g.lane
  g.update({ gas: 1, turn: 1 })
  assert.ok(Math.abs(g.lane - lane - 3.84) < 0.05)
  advance(g, 16, { gas: 1, turn: 1 })
  assert.ok(g.lane !== null)
  advance(g, 15, { gas: 1, turn: 1 })
  assert.equal(g.lane, null)
  const before = g.charge
  g.update({ gas: 1, boost: true })
  assert.equal(g.charge, before - 40)
  assert.ok(g.boostTime > 0)
  advance(g, 4, { gas: 1, boost: true })
  assert.equal(g.mission.boosts, 1)
  g.update({ brake: true })
  assert.equal(g.boostTime, 0)
})
test('Chase failure restarts at the checkpoint while preserving earned badges', () => {
  let messages = [],
    g = new Game(
      binary,
      () => {},
      (m) => messages.push(m)
    )
  g.stage = 3
  g.earned = 3
  g.recover()
  advance(g, 690)
  assert.ok(messages.some((m) => m.includes('포착')))
  assert.equal(g.stage, 3)
  assert.equal(g.earned, 3)
})
test('Re-entering from beyond arm’s reach is rejected', () => {
  let g = new Game(binary)
  g.action()
  // Acceleration changes the elapsed frames to the boundary. Approach it
  // with real control input, then check both sides of the actual radius.
  let frames = 0
  while (distance(g, g.car) <= 4.8 && frames++ < 180) g.update({ gas: 1 })
  assert.ok(distance(g, g.car) > 4.8 && distance(g, g.car) < 4.85)
  g.action()
  assert.equal(g.walk, true)
  for (let i = 0; i < 20 && distance(g, g.car) > 4.8; i++) g.update({ gas: 1 })
  assert.ok(distance(g, g.car) <= 4.8)
  g.action()
  assert.equal(g.walk, false)
})
test('Eastbound time trial counts gates and applies a five-second miss penalty', () => {
  const g = new Game(binary)
  g.startTrial()
  g.action()
  assert.ok(!g.walk)
  play(g, 'trial', 'straight', 260)
  assert.ok(g.completed && g.trialResult)
  assert.equal(g.gate, 10)
  assert.equal(g.penalties, (10 - g.hits) * 5)
  assert.equal(g.score, g.time + g.penalties)
  assert.equal(g.record, g.score)
})
import { routeTo } from '../src/navigation.js'
test('Navigation follows real streets from the boulevard into a side street', () => {
  const route = routeTo({ x: center(2477) + 6, z: 2477 }, { x: center(580) + 124, z: 571 })
  assert.ok(route.length > 330)
  for (const [x, z] of route) assert.ok(!blocked(x, z, 1.6))
})
import { guidance } from '../src/coach.js'
test('Coaching counts taps already issued and parking stays safe while the driver holds gas', () => {
  const g = new Game(binary)
  advance(g, 250, { gas: 1 })
  while (g.mission.next === 0) g.update({ gas: 1 })
  while (g.z > 2210) g.update({ gas: 1 })
  assert.equal(guidance(g, false).msg, '→ D 짧게 2번')
  g.update({ gas: 1, turn: 1 })
  assert.equal(guidance(g, false).msg, '→ D 짧게 1번')
  g.update({ gas: 1 })
  g.update({ gas: 1, turn: 1 })
  assert.equal(guidance(g, true), null)
  advance(g, 6000, { gas: 1 }, 1)
  advance(g, 300, { gas: 1, turn: 1 })
  assert.equal(g.z, stationBay.z)
  assert.equal(g.speed, 0)
  assert.equal(guidance(g, true).code, 'KeyE')
})
import { readCheckpoint, restore, whereSaved, rate } from '../src/progress.js'
test('A full trip resumes safely at each saved gate, after calibration and on either side of a junction', () => {
  for (const route of ['decoy', 'escort']) {
    const points = new Map()
    const g = new Game(binary, (game) => {
      const d = game.resumeData
      if (!d) return
      points.set([d.stage, d.next, d.locks, d.atJunction].join('-'), JSON.parse(JSON.stringify(d)))
    })
    play(g, route)
    assert.ok(g.completed)
    assert.equal(g.resumeData, null)
    assert.ok(points.size >= 11)
    assert.ok(g.evaluation.total >= 0 && g.evaluation.total <= 100)
    for (const data of points.values()) {
      let resumed = new Game(binary)
      resumed.earned = g.earned
      assert.ok(restore(resumed, data))
      assert.ok(whereSaved(data))
      assert.ok(!blocked(resumed.x, resumed.z))
      assert.equal(resumed.stage, data.stage)
      const previousTime = resumed.time
      play(resumed, route)
      assert.ok(resumed.completed, JSON.stringify(data))
      assert.equal(resumed.mission.route, route)
      assert.ok(resumed.time > previousTime)
      assert.equal(resumed.mission.resumes, 1)
      assert.ok(resumed.evaluation.penalties.assists >= 2)
    }
  }
})
test('Corrupt saves are rejected. Scores reflect misses and cannot exceed 100', () => {
  const g = new Game(binary)
  for (const data of [
    null,
    {},
    { version: 1, stage: 3, route: 'wrong', time: 100 },
    { version: 1, stage: 0, time: 0 },
  ]) {
    assert.equal(readCheckpoint(data), null)
    assert.equal(restore(g, data), false)
  }
  const a = {
    version: 1,
    stage: 1,
    time: 50,
    next: 5,
    scans: 5,
    locks: 9,
    counters: [-4, 'wrong'],
    charge: 120,
  }
  const valid = readCheckpoint(a)
  assert.equal(valid.locks, 2)
  assert.equal(valid.charge, 100)
  assert.deepEqual(valid.counters.slice(0, 2), [0, 0])
  const m = g.mission
  Object.assign(m, { scans: 5, cleared: 4, route: 'escort' })
  assert.equal(rate(g).rank, 'S')
  assert.equal(rate(g).total, 100)
  m.collisions++
  m.misses++
  assert.equal(rate(g).total, 94)
})
test('Repeated bumper contact only causes one impact until there is a new separation', () => {
  const g = new Game(binary)
  const laneCar = 12
  g.s[laneCar] = g.z - 4.53
  g.s[laneCar + 3] = 7
  g.cooldown = 0
  for (let i = 0; i < 4; i++) {
    g.s[3] = 25
    g.s[laneCar] = g.z - 4.53
    g.update({ gas: 1 })
    advance(g, 40, { gas: 1 })
  }
  assert.equal(g.mission.collisions, 1)
  g.s[laneCar] = g.z - 30
  g.update({ gas: 1 })
  g.s[laneCar] = g.z - 4.53
  g.s[3] = 25
  g.update({ gas: 1 })
  assert.equal(g.mission.collisions, 2)
})
import { installVehicle } from '../src/vehicles.js'
test('Electric hatchback physics agree with Rust for mixed inputs. Sprint, turning and top speed differ.', () => {
  const a = new Game(binary),
    b = new Game(),
    gt = new Game(binary)
  installVehicle(a, 1)
  installVehicle(b, 1)
  assert.ok(!installVehicle(gt, 77))
  for (let i = 0; i < 20000; i++) {
    let args =
      i < 1200
        ? [1, i < 100 ? 0.5 : 0, false, false, 5.75]
        : [i % 940 < 800 ? 1 : -1, Math.sin(i / 67), i % 270 < 30, i % 2048 < 120, 5.75]
    for (const g of [a, b, gt]) g.sim.run(...args)
    if (i === 75) {
      assert.ok(a.speed > gt.speed)
      assert.ok(a.a > gt.a)
    }
    if (i === 1100) assert.ok(gt.speed > a.speed)
  }
  for (let j = 0; j < a.s.length; j++) assert.ok(Math.abs(a.s[j] - b.s[j]) < 1e-7)
})
