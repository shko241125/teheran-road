// Compile the 219 suit, retargeted motion and editable portrait together.
// They share the original texture atlas and load as one gameplay module.
import { createHash } from 'node:crypto'
import { readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs'
import { Quaternion } from 'three'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
import { portraitKit } from './portrait-kit.mjs'
import { queryGCD } from './opengame.mjs'

const character = 'seoyeon-ahn'
const hashes = {
  'seoyeon-ahn': 'ef869513b919a2fc8c3f5461dbd3a998d2a34841b76b8a3e5e855010117d0bf5',
  breathing_idle: 'f5a519d8f340e369cf12ea446cd39fe47b3d4742deb61d61e44ac3bf65e8ac86',
  standard_walk: 'da95cdace572dee25b7bd427a8495293369dde84c8a9a6be3b05b530892cfa60',
  standard_run: '07233c2be0aab520f732e89e681ddb25a95e85a2c3be9ce49b80589f296be44f',
  walk_backward: 'd053be9728facdde403eb6da2f4877ba51f736072c3bc141a4d1bc102e2efc83',
  running_jump: '2db860273ddc13ff40ca20e0c431df2e86dd252aaf95c4a5417ebddbd6520903',
  look_around_idle: '9ebfc2ffd82bec2fc776f0c88f6be966758015119eeb524577a289fefb3331fa',
}
async function asset(id) {
  const path = '.tools/hero/' + id + '.glb',
    cached = existsSync(path)
  let b
  if (cached) b = readFileSync(path)
  else {
    const model =
      id === character
        ? (await queryGCD('get_character', { id, include_image: false })).model
        : await queryGCD('get_animation', { id })
    const url = new URL(model.glb)
    if (
      url.origin !== 'https://characters.opengame.io' ||
      !url.pathname.startsWith('/' + (id === character ? 'p' : 'a') + '/' + id + '.')
    )
      throw Error('Unexpected OpenGame source')
    const res = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(90000) })
    if (!res.ok) throw Error('GCD ' + id + ' ' + res.status)
    b = Buffer.from(await res.arrayBuffer())
  }
  assert.equal(
    createHash('sha256').update(b).digest('hex'),
    hashes[id],
    'Review new rig and terms for ' + id
  )
  if (!cached) {
    mkdirSync('.tools/hero', { recursive: true })
    writeFileSync(path, b)
  }
  const end = 20 + b.readUInt32LE(12)
  const j = JSON.parse(b.subarray(20, end)),
    bin = b.subarray(end + 8)
  function view(i) {
    const { byteOffset: start = 0, byteLength } = j.bufferViews[i]
    return bin.subarray(start, start + byteLength)
  }
  function floats(i) {
    const a = j.accessors[i],
      data = view(a.bufferView)
    return new Float32Array(
      data.buffer,
      data.byteOffset + (a.byteOffset || 0),
      a.count * (a.type === 'VEC4' ? 4 : 1)
    )
  }
  return { j, view, floats }
}
export async function fieldKit() {
  const { j, view } = await asset(character)
  const primitive = j.meshes[0].primitives[0],
    pos = j.accessors[primitive.attributes.POSITION]
  const vertices = view(pos.bufferView),
    index = view(j.accessors[primitive.indices].bufferView)
  // Position, normal, UV, joint IDs and normalized weights are interleaved.
  assert.equal(j.bufferViews[pos.bufferView].byteStride, 40)
  const ids = new Map(),
    triangles = []
  for (let i = 0; i < index.length; i += 12) {
    const face = [0, 4, 8].map((d) => index.readUInt32LE(i + d))
    if (
      face.some((v) => {
        const x = vertices.readFloatLE(v * 40),
          z = vertices.readFloatLE(v * 40 + 8)
        const y = vertices.readFloatLE(v * 40 + 4)
        return y > 1.524 - 0.023 * Math.max(0, z / Math.max(0.05, Math.hypot(x, z))) ** 2
      })
    )
      continue
    for (const v of face) {
      if (!ids.has(v)) ids.set(v, ids.size)
      triangles.push(ids.get(v))
    }
  }
  const bones = j.skins[0].joints.map((i) => {
    const node = j.nodes[i]
    return {
      name: node.name.slice(10),
      p: node.translation,
      q: node.rotation,
      parent: j.skins[0].joints.findIndex((k) => j.nodes[k].children?.includes(i)),
    }
  })
  const base = j.nodes.find((n) => n.name === 'Armature')
  const n = ids.size,
    positions = new Int16Array(n * 3),
    normal = new Int8Array(n * 3),
    uv = new Uint16Array(n * 2)
  const joints = new Uint8Array(n * 4),
    weights = new Uint8Array(n * 4)
  for (const [v, i] of ids) {
    const k = v * 40
    for (let c = 0; c < 3; c++) {
      positions[3 * i + c] = Math.round(vertices.readFloatLE(k + c * 4) * 18000)
      normal[3 * i + c] = Math.round(vertices.readFloatLE(k + 12 + c * 4) * 127)
    }
    for (let c = 0; c < 2; c++) uv[2 * i + c] = vertices.readUInt16LE(k + 24 + c * 2)
    let sum = 0,
      largest = i * 4
    for (let c = 0; c < 4; c++) {
      const b = vertices[k + 28 + c]
      // The original face also carried the rigid collar. Anchor it to
      // the upper spine so it stays still when the new head looks around.
      joints[i * 4 + c] = bones[b].name === 'Head' ? bones.findIndex((o) => o.name === 'Spine2') : b
      weights[i * 4 + c] = Math.round(vertices.readUInt16LE(k + 32 + c * 2) / 257)
      if (weights[i * 4 + c] > weights[largest]) largest = i * 4 + c
      sum += weights[i * 4 + c]
    }
    weights[largest] += 255 - sum
  }
  const tracks = [],
    clips = []
  for (const id of Object.keys(hashes).slice(1)) {
    const { j, floats } = await asset(id),
      a = j.animations[0]
    const channels = new Map(
      a.channels
        .filter((c) => c.target.path === 'rotation')
        .map((c) => [j.nodes[c.target.node].name.slice(10), a.samplers[c.sampler]])
    )
    const times = floats(channels.get('Hips').input),
      duration = times.at(-1)
    const frames = times.length,
      turns = new Int16Array(frames * bones.length * 4)
    for (const [i, bone] of bones.entries()) {
      const track = channels.get(bone.name)
      assert.ok(track, id + ' ' + bone.name)
      const values = floats(track.output)
      const short = values.length === 8
      if (!short) assert.deepEqual(floats(track.input), times)
      const start = new Quaternion().fromArray(values),
        end = new Quaternion().fromArray(values, 4),
        q = new Quaternion()
      for (let f = 0; f < frames; f++) {
        assert.ok(Math.abs(times[f] - (duration * f) / (frames - 1)) < 0.0001)
        if (short) q.slerpQuaternions(start, end, f / (frames - 1))
        else q.fromArray(values, f * 4)
        q.normalize()
          .toArray()
          .forEach((value, c) => (turns[(f * bones.length + i) * 4 + c] = Math.round(value * 32767)))
      }
    }
    clips.push({ id, frames, duration })
    tracks.push(turns)
  }
  const images = j.images.map((o) => view(o.bufferView))
  const head = portraitKit(vertices, index, images[0])
  const parts = [
    new Uint32Array(triangles),
    positions,
    uv,
    ...tracks,
    normal,
    joints,
    weights,
    ...head.parts,
    ...images,
  ]
  const meta = {
    portrait: head.info,
    bones,
    base,
    clips,
    n,
    indices: triangles.length,
    textures: images.map((b) => b.length),
  }
  const header = Buffer.from(JSON.stringify(meta))
  const lead = Buffer.alloc((header.length + 7) & ~3)
  lead.writeUInt32LE(header.length)
  header.copy(lead, 4)
  return gzipSync(
    Buffer.concat([lead, ...parts.map((v) => Buffer.from(v.buffer, v.byteOffset, v.byteLength))])
  )
}
