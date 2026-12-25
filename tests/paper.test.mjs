import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { route, plaza, paperCoach, paperPrompt } from '../src/paper.js'
import { solid } from '../src/clearance.js'
import { installVehicle } from '../src/vehicles.js'
const binary = readFileSync('src/sim.wasm')
function run(g, skip = [], slow = false) {
  g.startPaper()
  for (let i = 0; i < 130; i++) g.update()
  assert.equal(g.time, 0)
  assert.equal(g.paper.phase, 'ready')
  g.action()
  for (let tick = 0; tick < 2400 && g.paper.phase === 'run'; tick++) {
    const p = g.paper,
      gate = route[p.index],
      c = { gas: slow ? -1 : 0 }
    if (gate && !skip.includes(p.index)) {
      if (gate.jump) c.boost = !!paperCoach(g, false)?.urgency
      else if (tick % 2) c.turn = Math.sign(gate.lane - p.target)
    }
    g.update(c)
    assert.ok(!solid(g.x, g.z, 0.37))
  }
  return g.paper
}
test('Both simulation engines can clear all ten signals with a single lane tap per target', () => {
  const scores = []
  for (const bin of [binary, null]) {
    const g = new Game(bin)
    const p = run(g)
    assert.equal(p.index, 10)
    assert.equal(p.hits, 10)
    assert.ok(g.time > 20 && g.time < 21)
    assert.equal(p.phase, 'choice')
    assert.equal(p.score, 1000)
    scores.push([g.time, p.score, g.x, g.z])
  }
  assert.deepEqual(...scores)
})
test('One held turn is one lane, repeated jump presses cannot launch a second jump in the air', () => {
  const g = new Game(binary)
  g.startPaper()
  for (let i = 0; i < 90; i++) g.update({ gas: 1, turn: 1 })
  assert.equal(g.paper.target, 1)
  assert.ok(Math.abs(g.z - plaza.z - 1.78) < 1e-5)
  for (let i = 0; i < 16; i++) g.update({ boost: true })
  const lead = g.jump.lead
  g.update()
  g.update({ boost: true })
  assert.equal(g.jump.lead, lead)
  assert.equal(g.jump.tick, 18)
  g.recover()
  assert.equal(g.jump, null)
  assert.equal(g.paper.phase, 'ready')
})
test('Seven signals unlock the letter, a slow route preserves the story save and both endings award a medal', () => {
  const g = new Game(binary)
  g.resumeData = { stage: 1 }
  g.echoSave = { index: 1 }
  g.rescueSave = { leg: 2 }
  for (const side of [-1, 1]) {
    const p = run(g, [3, 6, 9], true)
    assert.equal(p.hits, 7)
    assert.equal(p.phase, 'choice')
    assert.ok(g.time > 30)
    g.action()
    assert.equal(p.phase, 'choice')
    g.update({ turn: side })
    g.action()
    assert.equal(p.phase, 'sent')
    if (side < 0) g.action()
    else for (let i = 0; i < 432; i++) g.update()
    assert.ok(g.completed)
    assert.equal(g.stage, 4)
    assert.ok(g.earned & (1 << 17))
    assert.ok(!(g.earned & (1 << 18)))
    assert.equal(g.resumeData.stage, 1)
    assert.equal(g.echoSave.index, 1)
    assert.equal(g.rescueSave.leg, 2)
  }
  assert.equal(g.paperReplies, 3)
  assert.ok(g.earned & (1 << 19))
})
test('Failing to collect a letter never awards a badge. Retrying and leaving return to valid play', () => {
  const g = new Game(binary)
  installVehicle(g, 1)
  const p = run(
    g,
    route.map((_, i) => i)
  )
  assert.ok(p.hits < 7)
  assert.equal(p.phase, 'miss')
  assert.equal(paperPrompt(p), '재도전')
  assert.equal(g.earned, 0)
  g.action()
  assert.equal(g.paper.phase, 'ready')
  assert.equal(g.paper.mask, 0)
  assert.equal(g.x, plaza.x)
  g.newRun(true)
  assert.equal(g.stage, 4)
  assert.equal(g.walk, false)
  assert.equal(g.paper, null)
})
test('The full three-lane course clears curbs and buildings, including the parked car area', () => {
  for (let x = plaza.x - 6; x < plaza.finish + 11; x += 0.25)
    for (let z = plaza.z - 2.45; z <= plaza.z + 3.7; z += 0.25) assert.ok(!solid(x, z, 0.52))
})
