import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import {
  plazaY,
  stepPoint,
  flights,
  tread,
  stepSurface,
  depth,
  rise,
  stairHeading,
  downstairs,
  edges,
  descent,
  atriumPit,
} from '../src/square-plan.js'
import { streetPlane, lowerDeck } from '../src/square-ground.js'
import { solid } from '../src/clearance.js'
import { fleet, installVehicle } from '../src/vehicles.js'
import { population, move } from '../src/footpaths.js'
import { plazaGuide } from '../src/plaza-route.js'
import * as T from 'three'
const binary = readFileSync('src/sim.wasm')
test('Street and stair ray intersections agree with the OSM opening and 30 tread heights', () => {
  const street = new T.Mesh(streetPlane(), new T.MeshBasicMaterial())
  street.position.z = 1350
  street.rotation.x = -Math.PI / 2
  const site = new T.Group()
  site.add(street)
  lowerDeck(site)
  site.updateMatrixWorld()
  assert.equal(atriumPit.length, 15)
  const ray = new T.Raycaster()
  ray.layers.enable(2)
  function height([x, z]) {
    ray.set(new T.Vector3(x, 1, z), new T.Vector3(0, -1, 0))
    const hits = ray.intersectObject(site, true)
    assert.ok(hits[0])
    return hits[0].point.y
  }
  for (let i = 0; i < 30; i++) {
    const u = flights[Math.floor(i / 10)] + ((i % 10) + 0.42) * tread
    for (const f of [0.17, 0.5, 0.817]) {
      const point = stepPoint(u, f)
      assert.ok(Math.abs(descent(...point) - u) < 1e-8)
      assert.ok(Math.abs(height(point) + (i + 1) * rise) < 0.003)
      assert.ok(Math.abs(stepSurface(u) - height(point)) < 0.003)
    }
  }
  for (const [x, z] of [
    [193, 2434],
    [170, 2434],
    [207, 2430],
    [186, 2427],
  ])
    assert.ok(Math.abs(height([x, z]) + depth) < 0.001)
  for (const p of [
    [152, 2439],
    [186, 2418],
    [185, 2462],
    [72, 2219],
  ])
    assert.ok(Math.abs(height(p)) < 0.001)
})
test('Every side of the drop is guarded, all ten vehicles stop before the top step', () => {
  for (const { point, len } of edges)
    for (let d = 0; d < len; d += 0.16) assert.ok(solid(...point(d), 0.36, 1.55))
  for (let k = 0; k < fleet.length; k++)
    for (const f of [0.23, 0.48, 0.75]) {
      const g = new Game(binary)
      g.newRun(true)
      installVehicle(g, k)
      g.s.set([...stepPoint(-6, f), stairHeading, 0, 0])
      for (let i = 0; i < 240; i++) {
        g.update({ gas: 1 })
        assert.ok(!downstairs(g.x, g.z))
      }
      assert.ok(descent(g.x, g.z) < -1.2)
    }
})
test('Concourse and street commuters keep their assigned levels', () => {
  const people = population().slice(-20)
  for (const [i, w] of people.entries()) {
    w.start = 0
    for (let t = 0; t <= w.elapsed; t += 0.047) {
      move(w, t)
      assert.equal(downstairs(w.x, w.z), i < 12)
      assert.ok(Math.abs(w.y - plazaY(w.x, w.z) - 0.009) < 0.001)
      assert.ok(!solid(w.x, w.z, 0.55))
    }
  }
})
test('Pedestrian exit guide routes around the corner, past benches and across the landing', () => {
  const g = new Game(binary)
  let n = 0
  for (let x = 143; x < 218; x += 3.5)
    for (let z = 2412; z < 2450; z += 3.5) {
      if (!downstairs(x, z) || solid(x, z, 0.37)) continue
      g.visitPlaza()
      g.s.set([x, z, 0, 0, 0])
      g.action()
      assert.ok(g.guide)
      for (let i = 0; i < 970 && g.guide; i++) g.update({ gas: 1, brake: true })
      assert.ok(!downstairs(g.x, g.z))
      assert.ok(g.walk)
      assert.ok(g.x < 146)
      n++
    }
  assert.ok(n > 85)
})
test('Guidance never supplies acceleration. Lateral input, cancellation and recovery leave free movement intact', () => {
  const g = new Game()
  g.visitPlaza()
  for (const c of [{ turn: 1 }, { turn: -1 }, { gas: -1 }, { boost: true }, { dodge: 1 }]) {
    g.visitPlaza()
    g.s.set([194, 2432.2, 0, 0, 0])
    g.action()
    g.update()
    assert.ok(g.guide)
    assert.equal(g.s[3], 0)
    g.update(c)
    assert.equal(g.guide, null)
  }
  g.visitPlaza()
  g.s.set([192, 2434.3, 0.3, 0, 0])
  g.action()
  assert.equal(g.prompt, '안내 끄기')
  g.action()
  assert.equal(g.guide, null)
  g.action()
  g.recover()
  assert.ok(!g.guide)
  assert.ok(!g.walk)
  assert.ok(plazaGuide(169.2, 2448))
})
