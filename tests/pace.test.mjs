import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Game, gates } from '../src/play.js'
import { fleet, installVehicle } from '../src/vehicles.js'
import { readPace, startPace, personal, guest, paceLink } from '../src/pace.js'
import {
  trailPoint,
  poseAt,
  readSplits,
  readTrail,
  compressTrail,
  splitKey,
  traceLimit,
} from '../src/pace-path.js'
import { openPace } from '../src/pace-entry.js'
import { runLine, schedule } from '../scripts/pace-stints.mjs'
import { center } from '../src/world.js'
import { thumbCommands, thumbVector } from '../src/thumb.js'
import leaders from '../data/pace.json' with { type: 'json' }
const binary = readFileSync('src/sim.wasm')
const line = readPace(leaders[0], 'line')
const memory = () => {
  const data = new Map()
  return { setItem: (k, v) => data.set(k, v), getItem: (k) => data.get(k) }
}
const blocked = {
  getItem() {
    throw Error('blocked')
  },
  setItem() {
    throw Error('full')
  },
}
function ride(g, drive = schedule(18)) {
  for (let i = 0; !g.completed && i < 60 * 230; i++) g.update(drive(g, i))
  assert.ok(g.completed && g.trialResult)
}

test('The vehicle lead runs are reproducible from physical throttle and lane controls', () => {
  assert.equal(leaders.length, fleet.length)
  for (const id of fleet.keys()) {
    const { stats, key } = runLine({ id, phase: 0, delay: 18, limit: 118 })
    assert.equal(key, leaders[id])
    assert.equal(stats.hits, 10)
    assert.equal(stats.collisions, 0)
    assert.ok(stats.hasTrail && stats.maxX < 0.17 && stats.maxZ < 0.42)
    assert.ok(stats.maxA < 0.045)
    assert.ok(stats.length < 1560)
    assert.ok(stats.time > 74 && stats.time < (id < 3 ? 82 : 105))
    const { frames, splits } = readPace(key)
    assert.equal(frames[0].t, 0)
    assert.equal(frames.at(-1).t, splits.at(-1).tick)
    let z = 74
    for (let t = 0; t < frames.at(-1).t; t += 0.5) {
      const p = poseAt(frames, t)
      assert.ok(Number.isFinite(p.x + p.z + p.a) && p.z >= z - 0.0000001)
      z = p.z
    }
    assert.equal(poseAt(frames, -1), null)
    assert.equal(poseAt(frames, frames.at(-1).t + 0.01), null)
  }
})

test('The ghost has no effect on traffic, timing, score or collisions', () => {
  const a = new Game(binary),
    b = new Game(binary)
  a.startTrial()
  const race = openPace(b)
  assert.equal(b.pace.rival.kind, 'line')
  for (let i = 0; i < 150; i++) {
    a.update()
    b.update()
  }
  assert.equal(b.time, 0)
  assert.equal(race.splits.length, 0)
  b.action()
  assert.equal(race.hide, true)
  b.action()
  assert.equal(race.hide, false)
  const input = schedule(15)
  for (let i = 0; i < 16000 && !a.completed; i++) {
    const c = input(a, i)
    a.update(c)
    b.update(c)
    if (i % 61 === 0) assert.deepEqual(a.s, b.s)
  }
  assert.ok(a.completed && b.completed)
  assert.equal(a.score, b.score)
  assert.equal(a.mission.collisions, b.mission.collisions)
  assert.equal(a.hits, b.hits)
  assert.equal(b.pace.splits.length, gates.length)
  assert.equal(b.pace.splits.at(-1).total, Math.round(b.score * 60))
  b.newRun(true)
  assert.equal(b.pace, null)
})

test('Guest times, per-car bests and storage errors stay separate from medals', () => {
  const storage = memory(),
    g = new Game(binary)
  const r = startPace(g, line, null, storage)
  ride(g)
  assert.ok(r.saved && r.record && r.booked)
  assert.ok(g.earned & (1 << 24))
  assert.equal(r.delta, Math.round(g.score * 60) - line.total)
  const first = personal(0, storage)
  assert.equal(first.key, r.key)
  assert.equal(personal(1, storage), null)
  const s = new Game(binary),
    st = startPace(s, line, first, storage)
  ride(s, () => ({ gas: 1 }))
  assert.equal(st.won, false)
  assert.equal(st.booked, false)
  assert.equal(st.saved, false)
  assert.equal(personal(0, storage).key, first.key)
  assert.equal(st.splits.filter((q) => q.miss).length * 5, s.penalties)
  assert.equal(st.splits.at(-1).total, Math.round(s.score * 60))
  const b = new Game(binary),
    record = startPace(b, line, null, blocked)
  assert.equal(record.prior, null)
  ride(b)
  assert.ok(record.key && record.record && !record.saved)
  const url = new URL(paceLink('https://example.org/play/?qa&foo=99#old', b, record.key, true))
  assert.equal(url.search, '?mission=pace&ride=gt&paint=0&lite=1')
  assert.equal(guest(url.hash).total, Math.round(b.score * 60))
  assert.equal(guest(url.hash).kind, 'friend')
  assert.equal(openPace(b, 'link', url.hash).rival.key, record.key)
  assert.ok(!b.earned || b.best === 0)
})

test('Road recovery keeps exact splits, drops a discontinuous trace and cannot replace best', () => {
  const g = new Game(binary),
    storage = memory()
  const current = startPace(g, line, null, storage)
  const aim = schedule(18)
  let restored = false
  ride(g, (game, t) => {
    if (game.gate === 2 && !restored) {
      game.recover()
      restored = true
    }
    return aim(game, t)
  })
  assert.equal(restored, true)
  assert.ok(current.key && !current.hasTrail && !current.booked && !current.record)
  assert.equal(personal(0, storage), null)
  const code = readPace(current.key)
  assert.ok(!code.frames)
  assert.equal(code.total, Math.round(g.score * 60))
  assert.equal(guest('#lap=' + current.key).total, code.total)
  assert.equal(current.key, splitKey(current.splits))
})

test('Malformed or oversized challenge data cannot render a path or change personal storage', () => {
  const game = new Game(binary)
  const raw = leaders[0].split('~')[0]
  const path = leaders[0].split('~')[1]
  for (const bad of [
    '',
    '1.2.3',
    'a.'.repeat(9) + 'a',
    'zzz.'.repeat(9) + '20',
    raw + '!',
    'abc~' + path,
    '-3.',
    'x'.repeat(2000),
    raw + '~a~b',
  ]) {
    assert.equal(guest('#lap=' + bad), null)
    assert.equal(openPace(game, 'link', '#lap=' + bad).rival.kind, 'line')
  }
  for (const bad of [
    path.slice(6),
    path.slice(0, -6),
    path + '?',
    path.slice(0, 6) + 'AAAAAA' + path.slice(12),
    '_'.repeat(1500),
    path + 'a'.repeat(30),
  ]) {
    assert.equal(readTrail(bad, line.splits), null)
  }
  assert.equal(readSplits(raw)[0].tick, line.splits[0].tick)
  assert.equal(guest('#lap=' + raw + '~broken').key, raw)
  assert.equal(poseAt(null, 1), null)
  assert.equal(guest('#lap=' + raw + '?evil'), null)
  assert.equal(compressTrail(Array(traceLimit + 2)), '')
  assert.equal(
    compressTrail([
      [0, 74, 0],
      [NaN, 80, 0],
    ]),
    ''
  )
  assert.equal(compressTrail([trailPoint(game), [center(75) + 20, 75, 0]]), '')
  assert.equal(game.earned, 0)
  assert.equal(game.record, 0)
  for (const id of fleet.keys()) {
    installVehicle(game, id)
    assert.equal(openPace(game).car, id)
  }
})

test('A shared score cannot award medals or set bests before the player drives', () => {
  const storage = memory()
  const long = line.splits.map(({ tick }, i) => ({ tick: tick + 8100 * (i + 1), miss: i === 3 }))
  const challenge = guest('#lap=' + splitKey(long))
  assert.equal(challenge.total, long.at(-1).tick + 300)
  assert.equal(challenge.frames, null)
  assert.ok(challenge.key.length <= 49)
  const g = new Game(binary)
  const d = startPace(g, line, challenge, storage)
  assert.equal(g.earned, 0)
  assert.equal(g.record, 0)
  assert.equal(personal(g.vehicleId, storage), null)
  ride(g, schedule(18, 97))
  assert.equal(d.won, true)
  assert.equal(d.booked, false)
  assert.ok(!(g.earned & (1 << 24)))
  assert.equal(d.rival, challenge)
  assert.equal(personal(0, storage).total, Math.round(g.score * 60))
  assert.ok(personal(0, storage).total < challenge.total)
  assert.equal(readSplits(splitKey([...long.slice(0, -1), { tick: 216001, miss: false }])), null)
})

test('A truncated or corrupt path still provides the ten original sector times', () => {
  for (const id of fleet.keys()) {
    const [splits, raw] = leaders[id].split('~')
    const complete = readPace(leaders[id])
    for (const available of [0, 2, 36, raw.length - 6, raw.length - 1]) {
      const run = guest('#lap=' + splits + '~' + raw.slice(0, available))
      assert.equal(run.total, complete.total)
      assert.deepEqual(run.splits, complete.splits)
      assert.equal(run.frames, null)
      assert.equal(run.key, splits)
    }
    const game = new Game(binary)
    installVehicle(game, id)
    const short = paceLink('https://example.org/play/', game, splits, false)
    assert.ok(short.length < 150)
    const p = openPace(game, 'link', new URL(short).hash)
    game.action()
    assert.equal(p.hide, false)
    assert.equal(p.rival.frames, null)
    assert.equal(p.label, '친구')
  }
})

test('Held thumb and short lane flicks produce the same gate times and paths with and without Wasm', () => {
  for (const id of fleet.keys()) {
    const native = new Game(binary),
      js = new Game()
    for (const g of [native, js]) {
      installVehicle(g, id)
      openPace(g)
    }
    const step = schedule(18, Infinity, 4)
    for (let t = 0; t < 60 * 150 && !native.completed; t++) {
      const { turn } = step(native, t)
      const v = thumbVector(turn * 0.8, turn ? 0.44 : 0.94)
      const controls = thumbCommands(v, 'drive', 0, 0)
      const before = native.z
      native.update({ ...controls })
      js.update({ ...controls })
      assert.ok(native.z >= before - 1e-6)
    }
    assert.ok(native.completed && js.completed)
    assert.equal(native.pace.key, js.pace.key)
    assert.ok(native.pace.hasTrail)
    assert.equal(native.mission.collisions, 0)
    assert.deepEqual(native.pace.splits, js.pace.splits)
  }
})
