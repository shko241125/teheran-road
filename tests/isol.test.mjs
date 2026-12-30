import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const b = readFileSync('play/characters/han_isol.glb'),
  l = b.readUInt32LE(12),
  j = JSON.parse(b.subarray(20, 20 + l))
const acc = (i) => {
  const a = j.accessors[i],
    v = j.bufferViews[a.bufferView],
    n = { SCALAR: 1, VEC3: 3, VEC4: 4 }[a.type],
    k = { 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }[a.componentType]
  if (v.byteStride || a.sparse) throw Error('Expected dense, tightly packed GLB attributes')
  const u = new k(b.buffer, b.byteOffset + l + 28 + (v.byteOffset || 0) + (a.byteOffset || 0), a.count * n)
  return Array.from({ length: a.count }, (_, i) => Array.from(u.subarray(n * i, n * (i + 1))))
}
// Pair the two open edges in bind space at one-micrometre resolution.
// UV duplicates represent one position. A shared triangle edge cancels out.
function inspect(i) {
  const p = j.meshes[i].primitives[0],
    v = acc(p.attributes.POSITION),
    w = acc(p.attributes.WEIGHTS_0),
    idx = acc(p.attributes.JOINTS_0),
    faces = acc(p.indices).flat(),
    lines = new Map(),
    tag = v.map((a) => a.map((x) => Math.round(x * 1e6)).join('/'))
  for (let k = 0; k < faces.length; k += 3)
    for (let h = 0; h < 3; h++) {
      const a = faces[k + h],
        b = faces[k + ((h + 1) % 3)],
        key = [tag[a], tag[b]].sort().join(';')
      if (lines.has(key)) lines.delete(key)
      else lines.set(key, [a, b])
    }
  const key = new Map([...new Set([...lines.values()].flat())].map((i) => [tag[i], i]))
  const bones = (i) =>
    idx[i]
      .flatMap((n, k) => (w[i][k] > 0 ? [[n, w[i][k]]] : []))
      .sort()
      .join('|')
  return { key, bones, p, v }
}
const a = inspect(0),
  d = inspect(1),
  pairs = [...a.key.keys()].filter((k) => d.key.has(k))
test('Han Isol retains all 323 face and neck seam pairs, weights and expression boundaries', () => {
  assert.equal(pairs.length, 323)
  assert.equal(j.skins[0].joints.length, 52)
  for (const k of pairs) assert.equal(a.bones(a.key.get(k)), d.bones(d.key.get(k)), k)
  assert.equal(a.p.targets.length, 9)
  for (const t of a.p.targets) {
    const move = acc(t.POSITION)
    for (const k of pairs) assert.equal(Math.hypot(...move[a.key.get(k)]), 0)
  }
})
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { AnimationMixer, LoopOnce, Vector3 } from 'three'
test('Isol face stays attached in all 30 supplied clips at 30 Hz', async () => {
  // Omit textures in this CPU-only sweep. Position, skin, morph and animation buffers are unchanged.
  delete j.images
  delete j.textures
  j.materials = j.materials.map((m) => ({ name: m.name }))
  const str = Buffer.from(JSON.stringify(j)),
    len = (str.length + 3) & ~3
  const glb = Buffer.concat([
    b.subarray(0, 20),
    str,
    Buffer.alloc(len - str.length, 32),
    b.subarray(l + 20),
  ])
  glb.writeUInt32LE(glb.length, 8)
  glb.writeUInt32LE(len, 12)
  const { scene, animations } = await new GLTFLoader().parseAsync(
    glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.length),
    ''
  )
  let face, body
  scene.traverse((o) => {
    const count = o.geometry?.attributes.position.count
    if (count === a.v.length) face = o
    if (count === d.v.length) body = o
  })
  const mixer = new AnimationMixer(scene),
    x = new Vector3(),
    y = new Vector3(),
    coords = pairs.map((k) => [a.key.get(k), d.key.get(k)])
  let peak = 0,
    frames = 0
  for (const clip of animations) {
    mixer.stopAllAction()
    mixer.clipAction(clip).reset().setLoop(LoopOnce, 1).play().clampWhenFinished = true
    for (let i = 0; i <= Math.ceil(clip.duration * 30); i++) {
      mixer.update(i === 0 ? 0 : 1 / 30)
      scene.updateMatrixWorld(true)
      frames++
      for (const [u, v] of coords) {
        face.getVertexPosition(u, x).applyMatrix4(face.matrixWorld)
        body.getVertexPosition(v, y).applyMatrix4(body.matrixWorld)
        peak = Math.max(peak, x.distanceTo(y))
      }
    }
  }
  assert.equal(animations.length, 30)
  assert.ok(frames >= 1600)
  assert.ok(peak < 1e-6, 'peak separation ' + peak * 1000 + ' mm')
  console.log({ frames, paired: coords.length, peakMM: peak * 1000 })
})
