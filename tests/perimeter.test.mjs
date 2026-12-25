import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'
import raw from '../data/district.json' with { type: 'json' }
import { splitSurroundings, unpackSurroundings, keyAt } from '../src/perimeter.js'
import { encodeMap } from '../scripts/pack-map.mjs'

const { seed, later, limits } = splitSurroundings(raw)
const [, [, n, stream]] = encodeMap({ context: later })
const body = [n, stream]
const layer = { ...limits, bytes: stream.length }
test('Initial city includes every high-rise and transit POI, late cells preserve the complete survey', (t) => {
  assert.deepEqual(seed.nodes, raw.nodes)
  assert.ok(later.every((b) => b[5] < 45))
  assert.deepEqual({ ...seed, context: unpackSurroundings(seed.context, layer, body) }, raw)
  const size = (x) => gzipSync(JSON.stringify(x)).length
  t.diagnostic(
    [
      seed.context.length,
      later.length,
      'rows, gzip',
      size(encodeMap(raw)),
      size(encodeMap({ ...seed, layer })),
      size(body),
    ].join(' ')
  )
  assert.ok(size(encodeMap({ ...seed, layer })) < 0.4 * size(encodeMap(raw)))
})
test('Partial or stale perimeter does not replace the available buildings', () => {
  const initial = structuredClone(seed.context)
  const badKey = keyAt(later[0])
  for (const [info, payload] of [
    [layer, null],
    [layer, [n - 1, stream]],
    [layer, [n, stream.slice(0, -1)]],
    [layer, [n, ' '.repeat(stream.length)]],
    [{ ...layer, cells: { ...layer.cells, [badKey]: 0 } }, body],
  ])
    assert.throws(() => unpackSurroundings(seed.context, info, payload))
  assert.deepEqual(seed.context, initial)
})
