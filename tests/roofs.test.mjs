import { test } from 'node:test'
import assert from 'node:assert/strict'
import survey from '../data/register.json' with { type: 'json' }
import eastWest from '../data/corridor.json' with { type: 'json' }
import district from '../data/district.json' with { type: 'json' }
import { buildings } from '../src/world.js'
import { roofFor, roofHeight } from '../src/roof-book.js'
import { attachRoofs, streamedRoof } from '../src/unpack-map.js'
import { pickRoof, roofSummary, roofTint } from '../src/roof-map.js'
import { elevations } from '../scripts/pack-map.mjs'
const near = new Map(eastWest.buildings.map((r) => [r[0], r]))
const far = new Map(district.context.map((r) => [r[0], r]))
const byId = (id) => buildings.find((b) => b.id === id)

test('Joined titles have one footprint each, integer storeys, a possible height and at least one source', () => {
  const seen = new Set()
  for (const [records, index] of [
    [survey.records, near],
    [survey.context, far],
  ]) {
    let prev = 0
    for (const r of records) {
      const [id, cm, levels, year, use, mask] = r
      assert.equal(r.length, 6)
      assert.ok(index.has(id) && id > prev && !seen.has(id))
      prev = id
      seen.add(id)
      assert.ok(r.every(Number.isInteger) && levels > 0 && levels <= 72)
      assert.ok(!year || (year >= 1900 && year <= 2026))
      assert.ok(!cm || (cm / levels >= 235 && cm / levels <= 650))
      assert.ok(mask > 0 && mask < 8 && survey.use[use])
      const raw = index.get(id)
      if (index === near && raw[1]['building:levels'])
        assert.equal(levels, Number(raw[1]['building:levels']))
      if (index === far && raw[7] === 'l') assert.ok(Math.abs(levels * 3.65 - raw[5]) < 5)
      if (index === far) assert.ok(roofHeight(raw) > 0)
    }
  }
  assert.equal(seen.size, 4077)
  let prev = 0
  for (const [id, dm] of survey.estimates) {
    assert.ok((near.has(id) || far.has(id)) && id > prev && Number.isInteger(dm) && dm > 0)
    assert.equal(roofFor([id]).height, dm / 10)
    assert.ok(roofFor([id]).estimated)
    prev = id
  }
})

test('Explicit exceptions stay local, with the conflicting source values still available', () => {
  const check = (id, levels, h, source, year) => {
    const b = byId(id)
    assert.deepEqual([b.levels, b.h, b.source, b.year], [levels, h, source, year])
    if (['register', 'osm'].includes(source)) assert.doesNotMatch(roofSummary(b), /추정/)
    else assert.match(roofSummary(b), /추정/)
  }
  assert.equal(+near.get(85032873)[1].height, 118)
  check(85032873, 32, 138, 'register', 1995)
  assert.equal(+near.get(478771469)[1].height, 20)
  check(478771469, 20, 77.2, 'levels', 1991)
  check(562011059, 15, 77.9, 'register', 2025)
  check(562011061, 15, 77.5, 'register', 2025)
  check(296974453, 6, 18.9, 'register', 2003)
  check(466291216, 25, 91.25, 'levels', 0)
  check(840263996, 31, 136, 'osm', 0)
  assert.ok(!roofFor([466291216]) && !roofFor([840263996]))
})
test('Geometry, public map and height provenance stay separate for the entire district', () => {
  const tally = {},
    tints = new Set()
  let knownStoreys = 0
  for (const b of buildings) {
    assert.ok(b.h > 0 && Number.isFinite(b.h))
    if (b.levels) {
      knownStoreys++
      assert.ok(Number.isInteger(b.levels) && b.h >= 2.3 * b.levels)
    }
    tally[b.source] = (tally[b.source] || 0) + 1
    const info = roofSummary(b)
    tints.add(roofTint(b))
    assert.doesNotMatch(info, /undefined|NaN/)
    assert.equal(info.includes('추정'), !['osm', 'register'].includes(b.source))
  }
  assert.equal(knownStoreys, 2006)
  assert.equal(tints.size, 3)
  assert.deepEqual(tally, { osm: 501, register: 1260, levels: 245, neighbors: 1269, area: 140 })
})

test('Streaming height attributes round trip without touching any original row or adding public geometry fields', () => {
  for (const rows of [eastWest.buildings, district.context]) {
    const bytes = JSON.stringify(rows)
    const encoded = elevations(rows, roofFor)
    const list = JSON.parse(bytes)
    assert.equal(attachRoofs(list, encoded), list)
    for (const [i, b] of list.entries()) {
      assert.deepEqual(streamedRoof.get(b), roofFor(rows[i]))
      assert.equal(streamedRoof.get(rows[i]), undefined)
    }
    assert.equal(JSON.stringify(list), bytes)
    assert.equal(JSON.stringify(rows), bytes)
    assert.throws(() => attachRoofs(JSON.parse(bytes), encoded.slice(0, -1)), /delta/)
    assert.throws(() => attachRoofs(JSON.parse(bytes), encoded + '('), /Trailing/)
  }
})

test('Reject invalid heights, mismatched details and impossible storeys before rendering', () => {
  assert.throws(() => attachRoofs([[]], null), /Malformed/)
  for (const invalid of [
    { height: 0 },
    { height: 370 },
    { levels: 2, height: 22 },
    { levels: 0 },
    { levels: 80, height: 260 },
    { height: 3, levels: 2 },
    { year: 2027 },
  ]) {
    assert.throws(
      () =>
        elevations([[]], () => ({
          height: 12,
          estimated: false,
          levels: 3,
          use: 2,
          year: 2001,
          ...invalid,
        })),
      /elevation|survey year/
    )
  }
  assert.equal(attachRoofs([[8]], undefined)[0][0], 8)
})

test('Building selection handles concave plans, overlaps, touch radius and close pairs', () => {
  const shape = {
    left: 0,
    right: 10,
    top: 0,
    bottom: 10,
    w: 10,
    d: 10,
    p: [
      [0, 0],
      [10, 0],
      [10, 3],
      [3, 3],
      [3, 10],
      [0, 10],
    ],
  }
  const small = {
    left: 1,
    right: 2,
    top: 1,
    bottom: 2,
    w: 1,
    d: 1,
    p: [
      [1, 1],
      [2, 1],
      [2, 2],
      [1, 2],
      [1, 1],
    ],
  }
  assert.equal(pickRoof([shape], 8, 8, 2), null)
  assert.equal(pickRoof([shape], 8, 4, 1.5), shape)
  assert.equal(pickRoof([shape, small], 1.5, 1.5, 3), small)
  assert.equal(pickRoof([small, shape], 0.8, 1.5, 3), shape)
  for (const id of [562011059, 562011061, 1078788207, 85032873]) {
    const b = byId(id)
    assert.equal(pickRoof(buildings, b.x, b.z, 12), b)
  }
})
