import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PerspectiveCamera, Vector3 } from 'three'
import { solid } from '../src/clearance.js'
import { angleDelta, center } from '../src/world.js'
import { thumbCommands, thumbMode, thumbCamera, thumbVector } from '../src/thumb.js'
import { mayJump } from '../src/leap.js'
import { Game } from '../src/play.js'
import { badges, badgeDetails } from '../src/episode.js'
import {
  focusAngle,
  preciseAngle,
  orbitRadius,
  cameraRadius,
  lightHeight,
  orbitAngle,
  orbitPoint,
  lightAt,
  openSummer,
} from '../src/summer.js'
import { atriumYaw, inAtrium, hallSpace, tankX, tankZ } from '../src/steel-plan.js'
import qr from '../src/summer-qr.json' with { type: 'json' }
const core = readFileSync(new URL('../src/sim.wasm', import.meta.url))
function play(core) {
  const g = new Game(core)
  g.resumeData = { old: true }
  g.earned = 1 << 3
  openSummer(g)
  return g
}
const wait = (g, k) => {
  for (let i = 0; i < k; i++) g.update({})
}
function align(g) {
  for (let i = 0; i < 540 && !g.summer.perfect; i++) g.update({ turn: Math.sign(g.summer.delta) })
  assert.ok(g.summer.perfect)
  g.action()
  assert.equal(g.summer.phase, 'review')
}
test('All angles of camera walk stay inside the room and clear furniture', () => {
  for (let i = 0; i < 3600; i++) {
    const a = (i * Math.PI) / 1800
    for (const [r, h] of [
      [orbitRadius, 0],
      [cameraRadius, lightHeight],
    ]) {
      const [x, z] = orbitPoint(a, r)
      assert.ok(!solid(x, z, 0.36, h))
      if (r === orbitRadius) assert.ok(inAtrium(x, z, 0))
      assert.ok(Math.abs(angleDelta(a, orbitAngle(x, z))) < 1e-11)
    }
  }
})
test('Focal rails of the two sheets coincide in perspective at the reticle, including both sides of pi', () => {
  const [x, z] = orbitPoint(0, 0)
  const cam = new PerspectiveCamera(56, 1.37, 0.075, 1800)
  for (let i = 0; i < 360; i++) {
    const a = (i * Math.PI) / 180
    const [cx, cz] = orbitPoint(a, cameraRadius)
    cam.position.set(cx, lightHeight, cz)
    cam.lookAt(x, lightHeight, z)
    cam.updateMatrixWorld()
    for (let u of [-1.28, 0, 1.28])
      for (let v of [-0.75, 0.66]) {
        const projected = [-1, 1].map((side) => {
          const p = lightAt(a, side)
          const phi = atriumYaw + Math.PI + a
          const rail = new Vector3(
            p.x + Math.cos(phi) * u * p.scale,
            p.y + v * p.scale,
            p.z - Math.sin(phi) * u * p.scale
          )
          const [h, k] = hallSpace(rail.x, rail.z)
          assert.ok(Math.hypot(h - tankX, k - tankZ) < 1.978)
          return rail.project(cam)
        })
        assert.ok(Math.abs(projected[0].x - projected[1].x) < 1e-10)
        assert.ok(Math.abs(projected[0].y - projected[1].y) < 1e-10)
      }
  }
})
test('Sticks retain analog control, not walk-facing, a jump or a road steering assist', () => {
  const g = play(core)
  assert.equal(g.objective, null)
  assert.equal(thumbMode(g), 'summer')
  assert.equal(thumbCamera(g), false)
  assert.equal(mayJump(g), false)
  const progress = []
  for (const [x, brake] of [
    [0.45, false],
    [1, false],
    [1, true],
  ]) {
    openSummer(g)
    const c = thumbCommands(thumbVector(x, 0), thumbMode(g), 2, -1)
    assert.equal(c.face, undefined)
    assert.ok(c.analog)
    for (let i = 0; i < 24; i++) g.update({ ...c, brake, boost: true, dodge: 1 })
    progress.push(g.summer.angle)
    assert.equal(g.jump, null)
    assert.equal(g.dodge, null)
  }
  assert.ok(progress[0] > progress[2] && progress[1] > progress[0])
  assert.ok(!g.traffic.items.some((j) => j.priority))
  const traffic = g.s[8]
  wait(g, 150)
  assert.notEqual(g.s[8], traffic)
  assert.ok(Math.abs(g.s[7] - (g.x - center(g.z))) < 1e-6)
})
test('Perfect runs keep old saves and award all three badges in Wasm and JS', () => {
  for (const binary of [core, null]) {
    const g = play(binary)
    assert.equal(g.summer.score, 0)
    for (let i = 0; i < 3; i++) {
      align(g)
      const a = g.summer.angle
      g.action()
      assert.equal(g.summer.index, i)
      wait(g, 25)
      assert.equal(g.summer.angle, a)
      g.action()
    }
    assert.equal(g.summerBest, 1000)
    assert.deepEqual(g.newBadges, [20, 21, 22])
    assert.ok(g.earned & 8)
    assert.equal(g.completed, true)
    assert.equal(g.stage, 4)
    assert.equal(g.walk, true)
    assert.equal(g.prompt, '차량 안내')
    assert.deepEqual(g.resumeData, { old: true })
    assert.equal(g.summer.phase, 'done')
    g.newRun()
    assert.equal(g.summer, null)
    assert.equal(g.summerBest, 1000)
  }
  assert.equal(badges.length, badgeDetails.length)
})
test('No time limit. Off-axis shutter can be retried and replacing a shot cannot inflate the score', () => {
  const g = play(core)
  wait(g, 2400)
  assert.equal(g.summer.index, 0)
  g.action()
  assert.equal(g.summer.errors, 1)
  assert.equal(g.summer.phase, 'focus')
  align(g)
  g.summer.pictures.push({})
  g.recover()
  assert.equal(g.summer.pictures.length, 0)
  assert.equal(g.summer.points.length, 0)
  assert.equal(g.summer.retakes, 1)
  for (let i = 0; i < 3; i++) {
    align(g)
    wait(g, 30)
    g.action()
  }
  assert.equal(g.summerBest, 990)
  assert.deepEqual(g.newBadges, [20, 22])
})
test('Keepsake has a locally generated matrix for the published mission', () => {
  assert.equal(qr.address, 'https://shko241125.github.io/teheran-road/play/?mission=summer')
  for (const row of qr.rows) assert.equal(row.length, qr.rows.length)
})

test('The last fraction of a point cannot award a perfect shot outside the silver band', () => {
  for (const [diff, expected] of [
    [preciseAngle - 1e-5, 330],
    [preciseAngle + 1e-5, 329],
    [focusAngle - 1e-5, 250],
    [focusAngle + 1e-5, undefined],
  ]) {
    for (const direction of [-1, 1]) {
      const g = play(core)
      const p = g.summer
      p.angle = p.target + diff * direction
      g.action()
      assert.equal(p.points[0], expected)
      assert.equal(p.silver, Number(p.perfect))
      assert.equal(p.errors, Number(!p.near))
    }
  }
})
