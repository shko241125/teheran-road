import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { solid } from '../src/clearance.js'
import { fleet, installVehicle } from '../src/vehicles.js'
import {
  atGrove,
  roundBeds,
  gardenFrame,
  gardenY,
  upstairs,
  top,
  toe,
  axis,
  end,
} from '../src/grove-plan.js'
import { depth, stepSurface } from '../src/square-plan.js'
import { buildings, center } from '../src/world.js'
import { walkBack } from '../src/walk-back.js'
import detail from '../data/details.json' with { type: 'json' }
const binary = readFileSync('src/sim.wasm')
test('Both mapped pedestrian access points and the 35 / 36-storey pair stay in place', () => {
  for (const [id, levels] of [
    [836753661, 35],
    [836753662, 36],
  ]) {
    const b = buildings.find((v) => v.id === id)
    assert.equal(b.levels, levels)
    assert.equal(b.h, 159)
  }
  for (const [id, join] of [
    [919018188, [66, 535]],
    [919018189, [83.07, 535]],
  ]) {
    const path = detail.walkways.find((row) => row[0] === id)[2]
    const [x, z] = path[0]
    for (let i = 0; i <= 300; i++) {
      const X = x + ((join[0] - x) * i) / 300,
        Z = z + ((join[1] - z) * i) / 300
      assert.ok(!solid(X, Z, 0.55), id + ' ' + [X, Z])
    }
  }
})
test('The terrace shares the reversed tread frame without lowering the street', () => {
  for (let x = toe; x <= end - 0.55; x += 0.024) {
    const h = gardenY(x, axis)
    assert.ok(h >= 0 && h <= depth + 0.00001)
    assert.ok(!solid(x, axis, 0.36))
    if (x < top) {
      const f = gardenFrame(x, axis, Math.PI / 2)
      assert.ok(Math.abs(h - f.base - depth) < 1e-6)
      assert.ok(Math.abs(f.back - 1) < 1e-8 && Math.abs(f.across) < 1e-8)
    }
  }
  for (const side of [-1, 1])
    for (let x = toe; x <= end; x += 0.14) {
      assert.ok(solid(x, axis + side * 4.5, 0.36, 1.65))
      assert.equal(gardenY(x, axis + side * 4.65), 0)
    }
  for (let z = axis - 4.51; z <= axis + 4.51; z += 0.1) assert.ok(solid(end, z, 0.36, 1.65))
})
test('Every coupe stops at the apron, even in a gap between the lights', () => {
  for (let k = 0; k < fleet.length; k++)
    for (let z = axis - 4.2; z <= axis + 4.2; z += 0.3) {
      const g = new Game(binary)
      g.newRun(true)
      installVehicle(g, k)
      g.s.set([toe - 10, z, Math.PI / 2, 0, 0])
      for (let i = 0; i < 260; i++) {
        g.update({ gas: 1 })
        assert.ok(g.x < toe - 0.9, [k, z, i, g.x])
      }
    }
})
test('The direct visit can walk from the street to the terrace and get car guidance', () => {
  const g = new Game(binary)
  g.visitGrove()
  assert.equal(g.stage, 4)
  assert.ok(g.walk && atGrove(g.x, g.z))
  assert.equal(g.objective, null)
  assert.ok(!solid(g.car.x, g.car.z, 1.68))
  for (let i = 0; i < 3000 && g.x < top + 4; i++) g.update({ gas: 1, brake: true })
  assert.ok(g.x >= top + 3.9, g.x)
  assert.ok(upstairs(g.x, g.z))
  for (const x of [top - 4, top + 2, top + 9, end - 1]) {
    for (let z = axis - 3.6; z < axis + 3.8; z += 1.2) assert.ok(walkBack(x, z, g.car), [x, z])
  }
})

import * as T from 'three'
import { fittings } from '../src/grove-batch.js'
import { gardenSteps, platforms } from '../src/grove-steps.js'
test('All thirty visible treads meet the sole target across both outer lanes and the centre', () => {
  const root = new T.Group()
  const rack = fittings()(root, 'Treads')
  gardenSteps(rack)
  rack.finish()
  root.updateMatrixWorld(true)
  const steps = platforms()
  assert.equal(steps.length, 30)
  const ray = new T.Raycaster()
  const surface = root.getObjectByName('Treads • stone')
  for (const [x, b, h] of steps)
    for (const z of [531.92, 535, 538.08]) {
      for (const s of [0.15, 0.4, 0.77, 0.93]) {
        const u = x + (b - x) * s
        ray.set(new T.Vector3(u, 12, z), new T.Vector3(0, -1, 0))
        const actual = ray.intersectObject(surface)[0].point.y
        assert.ok(Math.abs(h - actual) < 0.0055, [x, b, h, actual])
        assert.ok(Math.abs(depth + stepSurface(top - u) - actual) < 0.0055, [x, b, h, actual])
      }
    }
})

import { stamps, duration } from '../src/grove-story.js'
import { stoneRect } from '../src/grove-scene.js'
import { survey, plantings, footprint, plazas } from '../src/grove-lawn.js'
import { badges, badgeDetails } from '../src/episode.js'
test('All original pedestrian and planting rings survive the 231 extraction', () => {
  assert.equal(survey.ways.length, 29)
  assert.equal(plantings.length, 17)
  assert.equal(plantings.filter((r) => r.type === 'garden').length, 12)
  const rings = new Map(survey.ways.map(([id, type, p]) => [id, { type, p }]))
  assert.equal(survey.relations.length, 4)
  for (const [, type, links] of survey.relations) {
    assert.equal(type, 'pedestrian')
    assert.equal(links.filter(([, role]) => role === 'outer').length, 1)
    for (const [ref] of links) assert.ok(rings.has(ref))
  }
  for (const [i, [x, z]] of roundBeds.entries()) {
    const row = rings.get(836753684 - i)
    const [u, v] = row.p.slice(0, -1).reduce(([a, b], [l, r]) => [a + l / 19, b + r / 19], [0, 0])
    assert.equal(row.type, 'grass')
    assert.ok(Math.hypot(u - x, v - z) < 0.008)
    assert.ok(solid(x, z, 0.33))
  }
  assert.equal(plazas.length, 4)
  assert.equal(
    plazas.reduce((s, r) => s + r.holes.length, 0),
    13
  )
  for (const row of [...plantings, ...plazas]) {
    const geometry = footprint([row])
    const polygon = row.p.slice(0, -1).map((p) => new T.Vector2(...p))
    const expected =
      Math.abs(T.ShapeUtils.area(polygon)) -
      (row.holes || []).reduce(
        (total, ring) =>
          total + Math.abs(T.ShapeUtils.area(ring.slice(0, -1).map((p) => new T.Vector2(...p)))),
        0
      )
    let area = 0
    const attr = geometry.getAttribute('position')
    for (let i = 0; i < attr.count; i += 3)
      area += new T.Triangle(
        ...[0, 1, 2].map((j) => new T.Vector3().fromBufferAttribute(attr, i + j))
      ).getArea()
    assert.ok(Math.abs(expected - area) < 0.009, [expected, area])
  }
})
test('Memory on the terrace works in any order and only once per visit', () => {
  for (const order of [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
    [1, 0, 2],
    [0, 2, 1],
    [2, 1, 0],
  ]) {
    const g = new Game(binary)
    g.visitGrove()
    const visit = (i) => {
      const [x, z] = stamps[i]
      g.s.set([x, z, Math.PI / 2, 0, 0])
      g.update()
    }
    g.pin = { x: 123, z: 517 }
    visit(order[0])
    assert.ok(!g.grove)
    g.pin = null
    visit(order[0])
    visit(order[0])
    visit(order[1])
    assert.equal(g.grove.bits, 7 - (1 << order[2]))
    g.s.set([110, 535, 1.57, 0, 0])
    assert.equal(g.prompt, '차량 안내')
    visit(order[2])
    assert.equal(g.grove.bits, 7)
    assert.equal(g.prompt, '차량 안내')
    g.s.set([110, 535, 1.57, 0, 0])
    assert.equal(g.prompt, '바늘 돌리기')
    g.action()
    assert.equal(g.prompt, '건너뛰기')
    let who = new Set()
    for (let i = 0; i <= duration; i++) {
      if (g.grove.film) who.add(g.radio?.who)
      g.update({ gas: 1 })
      if (i < duration - 1) assert.equal(g.x, 110)
    }
    assert.deepEqual([...who], ['byeol', 'haesol'])
    assert.equal(g.grove.film, 0)
    assert.equal(g.prompt, '차량 안내')
    assert.deepEqual(g.newBadges, [23])
    assert.equal(g.earned, 1 << 23)
    g.visitGrove()
    for (const i of order) visit(i)
    g.s.set([110, 535, 1.57, 0, 0])
    g.action()
    g.action()
    assert.deepEqual(g.newBadges, [])
    assert.equal(g.grove.film, 0)
    g.newRun()
    assert.equal(g.grove, null)
  }
  assert.equal(badges.length, badgeDetails.length)
})
test('Reflections keep both objects at a boundary and never reach the road inside a slab', () => {
  assert.equal(stoneRect({ x: 58, z: 535 }), 1)
  assert.equal(stoneRect({ x: 61, z: 487 }), 2)
  assert.equal(stoneRect({ x: 49, z: 535 }), 0)
  assert.equal(stoneRect({ x: 50.8, z: 535 }, 3.38), 0)
  assert.equal(stoneRect({ x: 58, z: 516.24 }, 1.28), 0)
  for (const [l, r, u, v] of [
    [49.5, 133, 516.23, 561],
    [49.5, 71, 456, 516.23],
  ]) {
    const p = { x: l + 0.51, z: u + 0.46 },
      q = { x: r - 3.93, z: v - 3.94 }
    assert.equal(stoneRect(p), stoneRect(q, 3.38))
    for (let a = 0; a < Math.PI * 2; a += 0.017)
      for (let h = 0.02; h < 10; h += 0.18) {
        const k = 1.51 / (1.51 + h)
        const x = (q.x + Math.cos(a) * 3.38) * k + (1 - k) * p.x
        const z = (q.z + Math.sin(a) * 3.38) * k + (1 - k) * p.z
        assert.ok(x >= l && x <= r && z >= u && z <= v)
      }
  }
})

import { sweep } from '../src/grove-clock.js'
test('Clock winds one complete extra turn with a gentle stop on the nineteenth minute', () => {
  const phases = Array.from({ length: 180 }, (_, i) => 12 + sweep(i) * 67)
  assert.equal(phases[0], 12)
  assert.equal(phases[172] % 60, 19)
  assert.ok(phases[172] - phases[171] < 0.001)
  for (let i = 1; i < phases.length; i++)
    assert.ok(phases[i] >= phases[i - 1] && phases[i] - phases[i - 1] < 0.75)
})

test('A guide can descend to both sides of the avenue from every corner of the terrace', () => {
  let count = 0,
    longest = 0
  for (const x of [108.92, 124.65])
    for (const right of [-3.62, 0, 3.62])
      for (const z of [489, 500, 516, 525, 535, 545, 554, 563, 575])
        for (const lane of [-12, 12]) {
          const u = center(z) + lane
          const key = [x, right, z, lane].join(' / ')
          assert.ok(!solid(u, z, 1.85), key)
          const g = new Game(binary)
          g.visitGrove()
          g.s.set([x, axis + right, -1.57, 0, 0])
          g.car = { x: u, z, a: 0 }
          longest = Math.max(longest, Math.hypot(x - u, axis + right - z))
          g.action()
          assert.ok(g.guide?.car, key)
          for (let tick = 0; tick < 2350 && g.guide; tick++) g.update({ gas: 1, brake: true })
          assert.equal(g.prompt, '탑승', key)
          g.action()
          assert.equal(g.walk, false, key)
          count++
        }
  assert.equal(count, 108)
  assert.ok(longest > 124)
})
