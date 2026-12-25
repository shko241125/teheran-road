import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { Game } from '../src/play.js'
import { alleys, pawTrail } from '../src/alley.js'
import { blocked } from '../src/world.js'
import { dogPilot } from '../scripts/rescue-driver.mjs'
import { useControl } from '../scripts/driver.mjs'
import { installVehicle } from '../src/vehicles.js'
import { loadSide, saveSide, onWheels } from '../src/rescue.js'
import { distance } from '../src/driving.js'
const binary = fs.readFileSync('src/sim.wasm')
const drive = (g, mode = 'calm', stop = () => false, seed = 1) => {
  const next = dogPilot(mode, seed)
  let furthest = 0
  for (let i = 0; i < 60 * 175 && !g.completed && !stop(g); i++) {
    useControl(g, next(g))
    const r = g.rescue
    if (g.stage === 6 && onWheels(r)) furthest = Math.max(furthest, distance(g, alleys[r.leg].sample(r.u)))
  }
  return furthest
}
test('The side route, including fitted bends, clears both cars and the footpath is walkable', () => {
  assert.equal(alleys[0].required.length, 4)
  assert.equal(alleys[1].required.length, 3)
  for (const road of alleys) {
    assert.ok(road.length > 600)
    for (let p of road.points) assert.equal(blocked(p.x, p.z, 2.2), false)
  }
  for (let j = 1; j < pawTrail.length; j++) {
    const a = pawTrail[j - 1],
      b = pawTrail[j]
    for (let u = 0; u <= 1; u += 0.01)
      assert.ok(!blocked(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u, 0.52))
  }
})
test('No steering waits before the first turn. A manual override and recovery work', () => {
  const g = new Game(binary)
  g.startSide()
  for (let i = 0; i < 60 * 20; i++) g.update({ gas: 1 })
  assert.ok(!g.rescue.index && g.rescue.waited)
  assert.equal(g.speed, 0)
  for (let i = 0; i < 44; i++) g.update({ gas: 1, turn: 1 })
  assert.ok(g.rescue.manual)
  g.recover()
  assert.equal(g.rescue.manual, false)
  assert.equal(g.mission.recoveryCount, 1)
  assert.ok(distance(g, alleys[0].points[0]) < 0.2)
})
test('Both vehicles complete seven turns, trust, following and reunion without a forced collision', () => {
  for (const id of [0, 1])
    for (const mode of ['calm', 'late', 'early', 'mistake', 'rush']) {
      const g = new Game(binary)
      installVehicle(g, id)
      g.startSide()
      const max = drive(g, mode)
      const r = g.rescue
      assert.ok(g.completed, id + ' ' + mode + ' stalled at ' + r.phase)
      assert.ok(max < 0.8, 'Off route ' + max)
      assert.equal(g.mission.collisions, 0)
      assert.equal(g.earned & 768, 768)
      assert.equal(g.earned & 255, 0)
      assert.equal(g.rescueSave, null)
      assert.equal(g.rescueBest, g.time)
      assert.equal(g.best, 0)
      assert.equal(r.safe, 7)
      if (mode === 'rush') {
        assert.ok(r.startles >= 1)
        assert.ok(r.usedCall)
        assert.equal(g.earned & 2048, 0)
      }
      if (mode === 'calm') {
        assert.equal(r.precise, 7)
        assert.equal(r.rank, 'S')
        assert.equal(g.earned & 3840, 3840)
      }
      if (mode === 'late') assert.equal(r.stops, 7)
      if (mode === 'mistake') {
        assert.equal(r.misses, 7)
        assert.equal(r.precise, 0)
      }
    }
})
test('Each side checkpoint reloads from a serialized copy without replacing the 219 checkpoint', () => {
  const saves = []
  const g = new Game(binary, (s) => {
    if (s.rescueSave) saves.push(JSON.parse(JSON.stringify(s.rescueSave)))
  })
  g.startSide()
  drive(g)
  assert.ok(saves.length >= 10)
  for (const data of saves) {
    const b = new Game(binary)
    b.resumeData = { version: 1, stage: 1 }
    assert.ok(loadSide(b, data))
    drive(b)
    assert.ok(b.completed, JSON.stringify(data))
    assert.equal(b.resumeData.stage, 1)
    assert.equal(b.rescueSave, null)
  }
  assert.equal(loadSide(g, { version: 1, index: -2, phase: 'heel', leg: 0, time: 11 }), false)
})

test('Reloading retains driving mistakes and shortcuts with both checkpoint formats', () => {
  const g = new Game(binary)
  g.startSide()
  drive(g, 'mistake', (g) => g.rescue.safe === 5)
  const save = saveSide(g)
  assert.equal(save.misses, 5)
  const b = new Game(binary)
  assert.ok(loadSide(b, { ...save, rough: true }))
  assert.equal(b.rescue.misses, 5)
  assert.ok(b.rescue.buddy && b.rescue.carried && b.rescue.rough)
  drive(b)
  assert.ok(b.completed)
  assert.notEqual(b.rescue.rank, 'S')
  assert.equal(b.earned & 2048, 0)
  delete save.misses
  delete save.rough
  assert.ok(loadSide(b, save))
  assert.equal(b.rescue.misses, 0)
  assert.equal(b.rescue.rough, false)
})
