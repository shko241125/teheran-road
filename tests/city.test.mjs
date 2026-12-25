import test from 'node:test'
import assert from 'node:assert/strict'
import district from '../data/district.json' with { type: 'json' }
import corridor from '../data/corridor.json' with { type: 'json' }
import { streetSites, forbidden } from '../src/transit-layout.js'
import { exits, blocked } from '../src/world.js'
test('Outer context uses unique building ids and records the height source', () => {
  const ids = new Set(corridor.buildings.map((b) => b[0]))
  const counts = { h: 0, l: 0, e: 0 }
  for (const [id, x, z, w, d, h, a, tag] of district.context) {
    assert.ok(!ids.has(id))
    ids.add(id)
    assert.ok([x, z, w, d, h, a].every(Number.isFinite))
    assert.ok(w >= 2 && d >= 2 && h > 0)
    counts[tag]++
  }
  assert.deepEqual(counts, { h: 1205, l: 363, e: 4409 })
  assert.equal(district.attribution, corridor.attribution)
})
test('Street furniture preserves all exit numbers, avoids the route and includes mapped stop names', () => {
  const groups = Object.groupBy(streetSites, (p) => p.type)
  assert.equal(groups.exit.length, exits.length)
  assert.equal(groups.bus.length, 37)
  const names = new Map(district.nodes.map((n) => [n[0], n[4]]))
  for (const p of groups.bus) assert.equal(names.get(p.id), p.label)
  for (const p of streetSites) {
    assert.ok(!blocked(p.x, p.z, 0.06), JSON.stringify(p))
    assert.ok(!forbidden(p.x, p.z))
    assert.ok(Math.hypot(p.x - p.rawX, p.z - p.rawZ) < 16)
  }
  assert.ok(groups.exit.some((p) => p.id === '선릉역 9' && p.w > 5))
})

import { solid, hitsFixture } from '../src/clearance.js'
import { center, bearing } from '../src/world.js'
import { stationBay, relay } from '../src/episode.js'
import { alleys } from '../src/alley.js'
test('The bus bay, dismount walk and seven guided turns remain open after adding physical props', () => {
  const z = stationBay.z
  const x0 = stationBay.x + 1.75 * Math.cos(bearing(z)),
    z0 = z + 1.75 * Math.sin(bearing(z))
  assert.equal(solid(relay.x, relay.z, 0.36), true)
  for (let i = 0; i <= 120; i++) {
    const u = i / 120
    assert.ok(!solid(x0 + (relay.x - 0.168 - x0) * u, z0 + (relay.z + 0.976 - z0) * u, 0.42))
  }
  for (const route of alleys) {
    for (const p of route.points) {
      for (const u of [-1.28, 0, 1.28]) {
        const x = p.x + Math.sin(p.a) * u,
          z = p.z - Math.cos(p.a) * u
        assert.ok(!solid(x, z, u ? 1.022 : 1.235), JSON.stringify([x, z, p.u]))
      }
    }
  }
  const stop = streetSites.find((s) => s.id === '선릉역 9')
  assert.equal(solid(stop.x, stop.z, 0.15), true)
  for (let z = -261; z < 2886; z += 2)
    for (let side of [-1, 1]) assert.equal(hitsFixture(center(z) + 13.44 * side, z, 1.36), false)
})

import { surfaceLinks } from '../src/ground.js'
import { facingRoad } from '../src/transit-layout.js'
import survey from '../data/details.json' with { type: 'json' }
test('Ground atlas has unique, correctly graded foot and cycle paths', () => {
  const ids = new Set(surfaceLinks.map((a) => a.id))
  assert.equal(ids.size, 159)
  assert.equal(surfaceLinks.length, ids.size)
  assert.equal(surfaceLinks.filter((a) => a.cycle).length, 17)
  for (const [id, t] of survey.walkways) if (t.bridge === 'yes' || +t.layer > 0) assert.ok(!ids.has(id))
  for (const { width, p } of surfaceLinks) assert.ok(width >= 1.45 && width <= 5 && p.length >= 2)
})
test('Surveyed side street lights stand clear of the vehicle surface', () => {
  const lamps = streetSites.filter((p) => p.type === 'light')
  assert.ok(lamps.length >= 70)
  for (const l of lamps) {
    assert.ok(survey.furniture.some(([id, t]) => id === l.id && t === 'street_lamp'))
    const road = facingRoad(l.x, l.z, false, 4)
    assert.ok(road && road.dist >= road.w * 0.56 + 0.15)
    assert.ok(hitsFixture(l.x, l.z, 0.1))
  }
})
