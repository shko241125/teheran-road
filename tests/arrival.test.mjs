import { strict as assert } from 'node:assert'
import test from 'node:test'
import { arrival } from '../src/arrival.js'

test('a warm-up, a key and a touch share one flight and one module', async () => {
  const hits = []
  const data = { name: 'detail' }
  const kit = arrival((n) => {
    hits.push(n)
    return data
  })
  assert.equal(kit.status(), 'cold')
  const init = kit.request()
  assert.equal(kit.request(), init)
  assert.equal(kit.request(), init)
  assert.equal(kit.status(), 'loading')
  assert.equal(await init, data)
  assert.equal(kit.current, data)
  assert.equal(kit.status(), 'ready')
  assert.equal(await kit.request(), data)
  assert.deepEqual(hits, [0])
})
test('a cached failure does not become a permanently rejected module promise', async () => {
  const hits = []
  const kit = arrival((n) => {
    hits.push(n)
    if (!n) throw Error('broken connection')
    return { n }
  })
  await assert.rejects(kit.request(), /broken connection/)
  assert.equal(kit.status(), 'failed')
  const retry = kit.request()
  assert.equal(retry, kit.request())
  assert.equal((await retry).n, 1)
  assert.deepEqual(hits, [0, 1])
})
test('a response that arrives after a timeout cannot replace the current module', async () => {
  let late
  const kit = arrival((n) => (n ? { n } : new Promise((done) => (late = done))), { limit: 14 })
  await assert.rejects(kit.request(), /too long/)
  assert.equal(kit.status(), 'failed')
  assert.equal((await kit.request()).n, 1)
  late({ n: 0 })
  await new Promise((done) => setImmediate(done))
  assert.equal(kit.current.n, 1)
})
