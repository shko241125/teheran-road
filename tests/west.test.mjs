import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { startZone } from '../scripts/start-zone.mjs'
import { restorePaths } from '../src/unpack-map.js'
import { decodeWest } from '../src/west.js'
import { siteBlockers } from '../src/transit-layout.js'
import { names } from '../src/tower-plan.js'

const raw = JSON.parse(readFileSync(new URL('../data/corridor.json', import.meta.url)))
const { start, west, extra } = startZone(raw)
const seed = { west, buildings: start },
  bytes = Buffer.from(extra)
test('Samseong has all the named towers and all collision inputs to public spaces', () => {
  const initial = new Set(start.map((b) => b[0]))
  assert.ok(start.length > 800 && start.length < 1600)
  for (const id of [...siteBlockers, ...names.keys()]) assert.ok(initial.has(id), 'Missing input ' + id)
  for (const [id, , path] of raw.buildings)
    if (path.some(([z]) => z >= west.seam - 24)) assert.ok(initial.has(id))
})
test('the road-first build rejoins every OSM outline in source order and native precision', async () => {
  const rows = await decodeWest(seed, bytes)
  assert.ok(rows.length > 2000)
  assert.deepEqual(
    [...start, ...rows].sort((a, b) => a[0] - b[0]),
    raw.buildings
  )
  assert.equal(seed.buildings.length, start.length)
})
test('mismatched data is refused before installing any buildings', async () => {
  const corrupt = Buffer.from(bytes)
  corrupt[bytes.length >> 1] ^= 1
  const orig = structuredClone(seed)
  await assert.rejects(decodeWest(seed, bytes.subarray(0, -12)), /district size/)
  await assert.rejects(decodeWest(seed, corrupt), /revision/)
  // A well-formed but mismatched pack must also pass row-level validation.
  const altered = JSON.parse(extra)
  altered[1] = altered[1].map(() => null)
  const other = Buffer.from(JSON.stringify(altered))
  const version = createHash('sha256').update(other).digest('hex')
  await assert.rejects(
    decodeWest({ ...seed, west: { ...west, version, bytes: other.length } }, other),
    /footprint/
  )
  assert.deepEqual(seed, orig)
})
test('path readers reject short records, invalid counts, tag indexes and trailing deltas', () => {
  for (const bad of [
    [1, [{}], '((+'],
    [1, [{}], '(()'],
    [1, [], '((('],
    [5, [{}], '((('],
    [0, [], '('],
    [1, [{}], 'ggggggg('],
  ])
    assert.throws(() => restorePaths(bad), /survey/)
})
