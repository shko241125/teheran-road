import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { encodeMap } from '../scripts/pack-map.mjs'
import * as unpack from '../src/unpack-map.js'

function roundTrip(raw) {
  const [method, params] = encodeMap(raw)
  const json = JSON.stringify(params)
  const result = unpack[method](...JSON.parse(json))
  assert.deepStrictEqual(result, raw)
  return { result, json }
}

for (const id of ['district', 'corridor', 'footpaths']) {
  test('Every attribute and vertex survives the release codec for ' + id, () => {
    const original = readFileSync(new URL('../data/' + id + '.json', import.meta.url))
    const { json } = roundTrip(JSON.parse(original))
    assert.ok(gzipSync(json).length < gzipSync(original).length * 0.75)
  })
}
test('Sub-metre corners, shared tags, signed zero and positive 32-bit IDs', () => {
  const tags = { 'building:levels': '8' }
  const { result } = roundTrip({
    roads: [
      [0, {}, []],
      [
        4294967295,
        {},
        [
          [0, 0],
          [-0, 2.1],
          [1.1, -0],
        ],
      ],
    ],
    buildings: [
      [
        17,
        tags,
        [
          [12.3, -1],
          [12.3, -3],
          [13.9, -3],
          [14, -1],
          [12.3, -1],
        ],
      ],
      [
        21,
        tags,
        [
          [21.5, 5.8],
          [23, 7.2],
          [15, 4.4],
          [21.5, 5.8],
        ],
      ],
    ],
    parks: [],
  })
  const points = result.buildings[0][2]
  assert.notEqual(points.at(-1), points[0])
  assert.ok(Object.is(-0, result.roads[1][2][1][0]))
})
test('Reject geometry that cannot be represented without rounding or reordered identifiers', () => {
  assert.throws(() => encodeMap({ roads: [], buildings: [[8, {}, [[3.02, 0]]]], parks: [] }), /precision/)
  assert.throws(
    () =>
      encodeMap({
        context: [
          [2, 0, 0, 5, 5, 2, 0, 'e'],
          [1, 0, 0, 2, 2, 2, 0, 'l'],
        ],
      }),
    /delta/
  )
  assert.throws(() => encodeMap({ paths: [[1, [1, 2, 3]]] }), /delta/)
  assert.throws(() => encodeMap({ context: [[1, 0, 0, 1, 2, 3, 4, 'x']] }), /delta/)
})
