import { restoreLook } from '../src/restore-look.js'
import { isolFiles } from '../src/isol-looks.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { gunzipSync } from 'node:zlib'
import { validateBytes } from 'gltf-validator'
import { solid } from '../src/clearance.js'
import { Game } from '../src/play.js'
import { cast } from '../src/cast-list.js'
import { actorPool, meetOnFoot } from '../src/cast.js'
import { population } from '../src/footpaths.js'
import originals from './cast-hashes.json' with { type: 'json' }

test('all fifteen web and offline character files match the original GLBs', async () => {
  const html = readFileSync('Nightline.html', 'utf8')
  assert.equal(cast.length, 10)
  assert.ok(!cast.some((p) => p.id === 'han_isol'))
  const actors = [...isolFiles.map((id) => ({ id })), ...cast]
  assert.deepEqual(actors.map((p) => p.id).sort(), Object.keys(originals).sort())
  for (const { id } of actors) {
    const data = readFileSync('play/characters/' + id + '.glb')
    assert.equal(createHash('sha256').update(data).digest('hex'), originals[id], id)
    const index = html.indexOf('id="glb-' + id + '">')
    assert.ok(index > 0)
    const packed = html.slice(html.indexOf('>', index) + 1, html.indexOf('</script>', index))
    const plain = gunzipSync(Buffer.from(packed, 'base64'))
    const isOutfit = html.slice(html.lastIndexOf('<script', index), index).includes('data-outfit')
    assert.equal(isOutfit, id.startsWith('han_isol_'))
    const restored = isOutfit ? restoreLook(plain, readFileSync('play/characters/han_isol.glb')) : plain
    assert.ok(data.equals(restored), id)
    const model = JSON.parse(data.subarray(20, 20 + data.readUInt32LE(12)))
    const actor = isolFiles.includes(id) ? 'han_isol' : id
    const scene = model.scenes[model.scene ?? 0]
    assert.equal(scene.name, actor)
    assert.equal(model.nodes[scene.nodes[0]].name, actor)
    assert.ok(model.images.every((img) => !img.uri))
    assert.equal(model.skins[0].joints.length, 52)
    assert.equal(model.animations.length, 30)
    for (const name of ['idle', 'walk', 'talk']) assert.ok(model.animations.some((a) => a.name === name))
    assert.equal(model.meshes[0].extras.targetNames.length, 9)
    const { issues } = await validateBytes(new Uint8Array(data))
    assert.equal(issues.numErrors, 0, id)
  }
})

test('every meeting starts on a separate walkable footpath with the car nearby', () => {
  const people = population()
  const game = new Game(readFileSync('src/sim.wasm'))
  assert.equal(new Set(cast.map((c) => c.path)).size, cast.length)
  for (const { path, id } of cast) {
    const a = people[path]
    assert.ok(a.main, id)
    meetOnFoot(game, a, 1200)
    assert.equal(game.stage, 4)
    assert.equal(game.walk, true)
    assert.ok(!solid(game.x, game.z, 0.42), id)
    assert.ok(!solid(a.x, a.z, 0.28), id)
    assert.ok(Math.hypot(a.x - game.x, a.z - game.z) < 3.3)
    assert.ok(Math.hypot(game.car.x - game.x, game.car.z - game.z) < 12)
    for (let i = 0; i < 60; i++) game.update({})
    assert.ok(Math.hypot(a.x - game.x, a.z - game.z) < 3.3)
  }
})

test('duplicate requests share work and a late decode cannot replace a new selection', async () => {
  const pending = {},
    disposed = []
  const pool = actorPool(
    (id) =>
      new Promise((resolve) => {
        pending[id] = () => resolve({ id, dispose: () => disposed.push(id) })
      })
  )
  const first = pool.get('a')
  assert.equal(first, pool.get('a'))
  const second = pool.get('b')
  pending.b()
  await second
  pending.a()
  await assert.rejects(first, { name: 'AbortError' })
  assert.equal(pool.current.id, 'b')
  const third = pool.get('c')
  pending.c()
  await third
  assert.deepEqual(disposed, ['a', 'b'])
  assert.equal(pool.current.id, 'c')
})
test('an interrupted model request can be retried', async () => {
  let fail = true
  const pool = actorPool(async (id) => {
    if (fail) throw Error('offline')
    return { id }
  })
  await assert.rejects(pool.get('a'), /offline/)
  assert.equal(pool.loading, undefined)
  fail = false
  assert.equal((await pool.get('a')).id, 'a')
})

// A clothing swap reuses the live skeleton. It is valid only if the bind
// transforms, joint order and retained face geometry really are identical.
test('all five Isol looks have the same bind pose, face and body seam', () => {
  const signatures = isolFiles.map((id) => {
    const data = readFileSync('play/characters/' + id + '.glb')
    const size = data.readUInt32LE(12)
    const doc = JSON.parse(data.subarray(20, 20 + size))
    const slice = (key) => {
      const a = doc.accessors[key],
        v = doc.bufferViews[a.bufferView]
      const start = 28 + size + (v.byteOffset || 0)
      return createHash('sha256')
        .update(data.subarray(start, start + v.byteLength))
        .digest('hex')
    }
    const skin = doc.skins[0]
    const upper = doc.meshes[0].primitives[0]
    const body = doc.meshes[1].primitives
    const names = body.map((p) => doc.materials[p.material].name)
    for (const part of ['hands', 'cloth']) assert.equal(names.filter((name) => name === part).length, 1)
    return {
      joints: skin.joints.map((i) => doc.nodes[i].name),
      bind: slice(skin.inverseBindMatrices),
      boundary: [upper, body[names.indexOf('skin')]].map((p) =>
        ['POSITION', 'WEIGHTS_0', 'JOINTS_0'].map((k) => slice(p.attributes[k]))
      ),
      shapes: upper.targets.map((t) => slice(t.POSITION)),
    }
  })
  for (const signature of signatures.slice(1)) assert.deepEqual(signature, signatures[0])
})
