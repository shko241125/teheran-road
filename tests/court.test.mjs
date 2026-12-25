import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { glassPoint as p } from '../src/glass-plan.js'
import { courtYaw } from '../src/glass-layout.js'
import { solid } from '../src/clearance.js'
import { walkCamera } from '../src/foot-camera.js'
import { walkBack, byCar } from '../src/walk-back.js'
import { thumbMode } from '../src/thumb.js'
import { crossContact, controlJunctions } from '../src/junctions.js'
const wasm = readFileSync('src/sim.wasm')

test('The door camera sees the court without crossing the wall during a full orbit', () => {
  const [x, z] = p(0, 12.058)
  const sweep = walkCamera()
  let near = 0,
    full = 0
  for (let j = 0; j < 720; j++) {
    const a = -courtYaw + (Math.PI * j) / 180,
      sx = Math.sin(a),
      cz = Math.cos(a)
    const { range, near: eye } = sweep(x, z, sx, cz, 3.46, 1.88, 1 / 60, j === 0)
    if (eye) near++
    if (range > 3.43) full++
    for (let k = 1; k <= 10; k++)
      assert.equal(solid(x - (sx * range * k) / 10, z + (cz * range * k) / 10, 0.145, 1.56), false)
  }
  assert.ok(near > 210 && full > 220)
  const view = (v, reset) =>
    sweep(...p(0, v), -Math.sin(-courtYaw), -Math.cos(-courtYaw), 3.46, 1.88, 1 / 60, reset)
  assert.ok(view(12.1, true).near)
  for (let i = 0; i < 55; i++) assert.ok(view(12.99, false).near)
  assert.ok(!view(12.99, true).near)
  assert.ok(!view(13.99, true).near)
})
test('A planted island between car and walker blocks boarding even within 4.8 m', () => {
  const g = new Game(wasm)
  g.visitGlass()
  g.s.set([...p(-6.4, 31)])
  const [x, z] = p(-6.4, 35.45)
  g.car = { x, z, a: Math.PI / 2 - courtYaw }
  assert.ok(Math.hypot(x - g.x, z - g.z) < 4.8)
  assert.equal(byCar(g), false)
  assert.equal(g.prompt, '차량 안내')
  g.action()
  assert.ok(g.walk && g.guide?.next)
  assert.equal(g.prompt, '안내 끄기')
  assert.equal(g.objective.stairs, false)
  assert.equal(thumbMode(g), 'trail')
  for (let j = 0; j < 500 && !byCar(g); j++) {
    g.update({ gas: 1, brake: true })
    assert.ok(!solid(g.x, g.z, 0.36))
  }
  assert.equal(g.prompt, '탑승')
  g.action()
  assert.ok(!g.walk && g.x === x && g.z === z)
})
test('A detour preserves the chosen destination and manual steering can interrupt it', () => {
  for (const controls of [{ turn: 1 }, { gas: -1 }, { boost: true }, { dodge: -1 }, null]) {
    const g = new Game(null)
    g.visitGlass()
    const pin = (g.pin = { x: g.x + 1, z: g.z + 127 })
    g.s.set([...p(0, 12.06)])
    g.action()
    assert.ok(g.guide?.next)
    assert.notEqual(g.objective, pin)
    const last = [g.x, g.z]
    for (let k = 0; k < 12; k++) g.update()
    assert.deepEqual([g.x, g.z], last)
    if (controls) g.update(controls)
    else g.action()
    assert.equal(g.guide, null)
    assert.equal(g.objective, pin)
    assert.equal(thumbMode(g), 'walk')
  }
  assert.equal(walkBack(100, 0, { x: 172.1, z: 0 }), null)
})
test('Rust and JS both reach the parked car from the threshold at walking and running speeds', () => {
  for (const binary of [wasm, null])
    for (const brake of [true, false]) {
      const g = new Game(binary)
      g.visitGlass()
      g.s.set([...p(0, 12.06)])
      g.action()
      for (let k = 0; k < 890 && g.guide; k++) {
        g.update({ gas: 1, brake })
        assert.ok(!solid(g.x, g.z, 0.36))
      }
      assert.equal(g.prompt, '탑승')
      assert.equal(g.guide, null)
      assert.equal(g.mission.collisions, 0)
      g.action()
      assert.ok(!g.walk)
    }
})
test('A pedestrian can leave a stopped car to either side, without a false odometer increment', () => {
  for (const dir of [-1, 1])
    for (const flank of [-1, 1]) {
      const g = new Game(wasm)
      g.visitGlass()
      const a = {
        x: 45,
        z: 1189,
        a: (dir * Math.PI) / 2,
        u: 1.02,
        prev: 1,
        v: 1.21,
        travel: 88.15,
        prevTravel: 88.129,
      }
      g.traffic.items = [
        {
          k: 1189,
          movements: [
            {
              convoy: [a],
              route: {
                locate(o) {
                  o.x = 45 + dir * (o.u - 1)
                },
              },
            },
          ],
        },
      ]
      const ox = 44.99,
        oz = a.z + flank * 1.247
      g.s.set([ox + 0.03, oz - flank * 0.025, 0, 2.35])
      assert.equal(crossContact(g, ox, oz), 0)
      assert.equal(a.v, 0)
      assert.equal(a.u, 1)
      assert.equal(a.travel, 88.129)
      assert.ok(g.x > ox && flank * (g.z - oz) > 0)
      assert.ok(Math.hypot(g.x - ox, g.z - oz) <= 2.35 / 60 + 0.000001)
      assert.ok(g.s[3] > 0 && g.s[3] <= 2.35)
    }
})
test('Crossing traffic anticipates a running pedestrian before they enter the lane', () => {
  const speeds = [true, false].map((running) => {
    const g = new Game(null)
    g.visitGlass()
    const m = g.traffic.items[2].movements[0],
      a = m.convoy[2]
    a.u = 48
    a.v = 10
    m.route.locate(a)
    g.s.set([a.x + 11, m.route.at(a.u + 11) + 5.12, 0, running ? 6.35 : 0])
    controlJunctions(g)
    return a.v
  })
  assert.ok(speeds[0] < 10 && speeds[1] > 10)
})
