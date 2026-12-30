// A single, lazy-loaded uniform and performance shared by street and studio.
// Geometry and animation are compiled for Nightline by scripts/field-kit.mjs.
import * as T from 'three'
import { faceParts, mountFace } from './seoyeon.js'
import { wardrobe } from './wardrobe.js'
import packed from 'nightline:field'
import { clamp } from './sim.js'
import { canvasTexture } from './surface.js'
import { box, mesh, unlit, bake, bar, oval } from './models.js'
const V = () => new T.Vector3(),
  Q = () => new T.Quaternion()
let data
async function surface() {
  const buffer = await new Response(
    new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))
  ).arrayBuffer()
  const length = new DataView(buffer).getUint32(0, true)
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, length)))
  const { n, indices, bones, clips } = meta
  let at = (length + 7) & ~3
  function read(Type, size) {
    const a = new Type(buffer, at, size)
    at += a.byteLength
    return a
  }
  const geo = new T.BufferGeometry()
  const set = (name, attributes, size, normalized = false) =>
    geo.setAttribute(name, new T.BufferAttribute(attributes, size, normalized))
  geo.setIndex(new T.BufferAttribute(read(Uint32Array, indices), 1))
  set(
    'position',
    Float32Array.from(read(Int16Array, n * 3), (v) => v / 18000),
    3
  )
  set('uv', read(Uint16Array, n * 2), 2, true)
  for (const c of clips)
    c.rotations = Float32Array.from(read(Int16Array, c.frames * bones.length * 4), (v) => v / 32767)
  set('normal', read(Int8Array, n * 3), 3, true)
  set('skinIndex', read(Uint8Array, n * 4), 4)
  set('skinWeight', read(Uint8Array, n * 4), 4, true)
  const { points, groups, bytes } = meta.portrait
  const head = read(Uint16Array, points * 11)
  const tris = read(
    Uint16Array,
    groups.reduce((a, b) => a + b)
  )
  const depth = read(Uint16Array, 300 * 360)
  async function texture(size) {
    const blob = new Blob([read(Uint8Array, size)], { type: 'image/jpeg' })
    // Downsample before GPU upload on compact or low-power devices.
    if (
      size === meta.textures[0] &&
      (matchMedia('(pointer: coarse)').matches ||
        new URLSearchParams(location.search).get('lite') === '1') &&
      typeof createImageBitmap === 'function'
    ) {
      try {
        const bitmap = await createImageBitmap(blob, {
          resizeWidth: 2048,
          resizeHeight: 2048,
          resizeQuality: 'high',
        })
        const t = new T.Texture(bitmap)
        t.flipY = false
        t.needsUpdate = true
        return t
      } catch {}
    }
    const image = new Image()
    image.src = URL.createObjectURL(blob)
    try {
      await image.decode()
    } finally {
      URL.revokeObjectURL(image.src)
    }
    const t = new T.Texture(image)
    t.flipY = false
    t.needsUpdate = true
    return t
  }
  const [front, map, normalMap, orm] = await Promise.all([bytes, ...meta.textures].map(texture))
  front.colorSpace = T.SRGBColorSpace
  front.anisotropy = 4
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const mat = new T.MeshStandardMaterial({
    map,
    normalMap,
    roughnessMap: orm,
    metalnessMap: orm,
    metalness: 1,
    aoMap: orm,
    aoMapIntensity: 0.77,
    side: T.DoubleSide,
  })
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <map_fragment>',
      `
      #include <map_fragment>
      vec3 dye=diffuseColor.rgb;
      float seam=smoothstep(.04,.23,dye.r-max(dye.g,dye.b));
      diffuseColor.rgb=mix(dye*vec3(.95,1.02,1.09),vec3(1.64,.43,.047)*dye.r,seam);
    `
    )
  }
  const headRig = faceParts({ head, tris, groups, depth, map, front })
  return { geo, mat, headRig, ...meta }
}
function shared() {
  return (data ??= surface().catch((e) => {
    data = null
    throw e
  }))
}
export async function portraitFactory() {
  const { headRig } = await shared()
  return (parent) => mountFace(parent, headRig)
}
function harness(chest) {
  const badge = new T.Group()
  badge.name = 'NL • 219'
  const label = canvasTexture(512, 192, (c) => {
    c.fillStyle = '#112432'
    c.fillRect(0, 0, 512, 192)
    c.fillStyle = '#f98132'
    c.fillRect(16, 18, 18, 156)
    c.fillStyle = '#eaf5fc'
    c.font = '900 84px sans-serif'
    c.fillText('윤해솔', 52, 96)
    c.fillStyle = '#a8c8d8'
    c.font = 'bold 40px sans-serif'
    c.fillText('NIGHTLINE   /   219', 53, 157)
    c.fillStyle = '#a5f5e4'
    c.beginPath()
    c.arc(454, 52, 16, 0, 2 * Math.PI)
    c.fill()
  })
  box(badge, 0, 0, 0, 0.103, 0.041, 0.009, 0x141e28, 0.004)
  mesh(badge, new T.PlaneGeometry(0.099, 0.0375), new T.MeshBasicMaterial({ map: label }), 0, 0, 0.0047)
  badge.position.set(-0.061, 1.391, 0.136)
  badge.rotation.set(-0.57, -0.126, 0.021)
  chest.attach(badge)
  const pack = new T.Group()
  pack.position.set(0, 1.343, -0.15)
  pack.rotation.x = -0.19
  const shell = 0x212a37,
    edge = 0x49576a,
    insert = 0x121822,
    orange = 0xf36f21
  box(pack, 0, 0, 0.019, 0.195, 0.263, 0.058, insert, 0.023)
  box(pack, 0, 0, -0.003, 0.188, 0.256, 0.059, edge, 0.017)
  box(pack, 0, 0, -0.011, 0.182, 0.245, 0.059, shell, 0.016)
  box(pack, 0, -0.004, -0.037, 0.136, 0.185, 0.02, 0x3a4454, 0.01)
  box(pack, 0, 0.031, -0.047, 0.119, 0.09, 0.012, insert, 0.006)
  for (let i = 0; i < 6; i++) {
    const w = 0.082 + 0.01 * Math.sin(i * 0.62)
    box(pack, 0, -0.079 + i * 0.009, -0.049, w, 0.005, 0.004, insert, 0.002)
  }
  for (const side of [-1, 1]) {
    box(pack, side * 0.077, -0.013, -0.032, 0.015, 0.135, 0.024, insert, 0.005)
    box(pack, side * 0.077, -0.045, -0.047, 0.016, 0.025, 0.011, orange, 0.003)
    for (const y of [-0.097, 0.091]) {
      box(pack, side * 0.067, y, -0.029, 0.037, 0.038, 0.038, 0x151c27, 0.009)
      oval(pack, side * 0.067, y, -0.049, 0.006, 0.006, 0.002, 0x83909b)
    }
    box(pack, side * 0.081, 0.061, -0.04, 0.015, 0.034, 0.009, 0xc6d4dc, 0.002)
  }
  box(pack, 0, -0.109, -0.041, 0.084, 0.012, 0.009, orange, 0.002)
  const monitor = canvasTexture(480, 320, (c) => {
    c.fillStyle = '#062232'
    c.fillRect(0, 0, 480, 320)
    c.fillStyle = '#b1f8ea'
    c.font = '900 174px sans-serif'
    c.fillText('219', 18, 183)
    c.font = 'bold 48px sans-serif'
    c.fillText('NIGHTLINE', 32, 262)
    for (let i = 0; i < 5; i++) c.fillRect(326 + i * 25, 170 - i * 26, 16, 35 + i * 26)
  })
  mesh(
    pack,
    new T.PlaneGeometry(0.104, 0.07),
    new T.MeshBasicMaterial({ map: monitor }),
    0,
    0.032,
    -0.0535
  ).rotation.y = Math.PI
  for (let i = 0; i < 3; i++)
    box(
      pack,
      -0.026 + i * 0.026,
      0.096,
      -0.041,
      0.019,
      0.005,
      0.004,
      unlit(i === 2 ? 0xe17d47 : 0x69ffef),
      0.001
    )
  bar(pack, [0.077, 0.092, -0.016], [0.086, 0.146, -0.012], 0.011, insert)
  bar(pack, [0.086, 0.145, -0.012], [0.102, 0.226, -0.009], 0.0035, 0x303745)
  oval(pack, 0.102, 0.226, -0.009, 0.004, 0.008, 0.004, 0x1c1c20)
  bake(pack)
  // Seal the seam at the collar with rolled edging and a ribbed neck seal.
  const collar = new T.Group()
  const at = (a, x, y, z) => [x * Math.sin(a), y - 0.022 * Math.max(0, Math.cos(a)) ** 2, z * Math.cos(a)]
  const rows = [
    [0.098, 1.479, 0.104],
    [0.111, 1.513, 0.12],
    [0.113, 1.525, 0.123],
    [0.112, 1.529, 0.121],
    [0.107, 1.537, 0.115],
    [0.104, 1.541, 0.11],
    [0.088, 1.544, 0.093],
    [0.07, 1.539, 0.076],
    [0.054, 1.536, 0.061],
    [0.045, 1.525, 0.047],
    [0.043, 1.494, 0.044],
  ]
  const points = [],
    faces = []
  rows.forEach(([x, y, z], i) => {
    for (let k = 0; k <= 80; k++) {
      points.push(...at((k * Math.PI) / 40, x, y, z))
      const n = i * 81 + k
      if (i && k) faces.push(n - 82, n - 81, n, n - 82, n, n - 1)
    }
  })
  const seal = new T.BufferGeometry()
  seal.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  seal.setIndex(faces)
  seal.computeVertexNormals()
  mesh(collar, seal, new T.MeshStandardMaterial({ color: 0x222833, roughness: 0.8, side: T.DoubleSide }))
  for (const [x, y, z, r, tint] of [
    [0.111, 1.532, 0.119, 0.0028, orange],
    [0.113, 1.523, 0.123, 0.0018, 0xa9b5c2],
    [0.071, 1.54, 0.076, 0.0027, edge],
    [0.091, 1.544, 0.098, 0.0017, insert],
  ]) {
    const p = Array.from({ length: 80 }, (_, i) => new T.Vector3(...at((i * Math.PI) / 40, x, y, z)))
    mesh(
      collar,
      new T.TubeGeometry(new T.CatmullRomCurve3(p, true), 80, r, 7, true),
      new T.MeshStandardMaterial({ color: tint, metalness: 0.32, roughness: 0.37 })
    )
  }
  chest.attach(collar)
  chest.attach(pack)
  return [badge, collar, pack]
}
export async function fieldUnit(root, hips, body, sides, hide) {
  const { geo, mat, bones, base, clips } = await shared()
  const unit = new T.Group(),
    armature = new T.Group()
  unit.name = 'Haesol • Nightline 219'
  unit.add(armature)
  armature.quaternion.fromArray(base.rotation)
  armature.scale.fromArray(base.scale)
  const rig = bones.map((o) => {
    const b = new T.Bone()
    b.name = o.name
    b.position.fromArray(o.p)
    if (o.q) b.quaternion.fromArray(o.q)
    return b
  })
  const by = Object.fromEntries(rig.map((b) => [b.name, b]))
  bones.forEach(({ parent }, i) => (rig[parent] || armature).add(rig[i]))
  const shell = new T.SkinnedMesh(geo, mat)
  shell.name = 'Haesol • field suit'
  shell.frustumCulled = false
  unit.add(shell)
  unit.updateMatrixWorld(true)
  shell.bind(new T.Skeleton(rig))
  const props = harness(by.Spine2)
  const scale = 0.963
  const flip = Q().setFromAxisAngle(new T.Vector3(0, 1, 0), Math.PI)
  const rest = rig.map((b) => b.quaternion.clone())
  const legs = sides.map((l) => {
    const prefix = l.s === 1 ? 'Right' : 'Left'
    const upper = by[prefix + 'UpLeg'],
      shin = by[prefix + 'Leg'],
      foot = by[prefix + 'Foot']
    const shoulder = by[prefix + 'Arm'],
      elbow = by[prefix + 'ForeArm'],
      hand = by[prefix + 'Hand']
    const len = (bone) => bone.position.length() * base.scale[0] * scale
    return {
      l,
      upper,
      shin,
      foot,
      shoulder,
      elbow,
      hand,
      a: len(shin),
      b: len(foot),
      sole: foot.getWorldQuaternion(Q()),
    }
  })
  unit.scale.setScalar(scale)
  unit.quaternion.copy(flip)
  root.add(unit)
  unit.visible = false
  const q0 = Q(),
    q1 = Q(),
    q2 = Q(),
    q3 = Q(),
    sampleEnd = Q(),
    frame = Q()
  const start = V(),
    end = V(),
    dir = V(),
    knee = V(),
    src = V(),
    dest = V(),
    offset = V()
  function position(object, v) {
    return root.worldToLocal(object.getWorldPosition(v))
  }
  function align(bone, child, target, weight) {
    bone.parent.getWorldQuaternion(q0).invert()
    src.copy(child.position).applyQuaternion(bone.quaternion).normalize()
    dest.copy(target).normalize().applyQuaternion(frame).applyQuaternion(q0)
    q1.setFromUnitVectors(src, dest).multiply(bone.quaternion)
    bone.quaternion.slerp(q1, weight)
  }
  function solve({ l, upper, shin, foot, shoulder, elbow, hand, a, b, sole }, jump, gesture) {
    // Preserve the clip's twist and free leg. Constrain the planted boot to
    // the same heel target as the fixed-step simulation, including stairs.
    position(upper, start)
    position(l.foot, end)
    end.z += 0.027
    end.y += 0.008
    dir.subVectors(end, start)
    const length = Math.min(a + b - 0.0001, dir.length())
    dir.normalize()
    const along = (a * a + length * length - b * b) / (2 * length)
    knee.set(l.s * 0.113, 0, -1)
    knee
      .addScaledVector(dir, -knee.dot(dir))
      .setLength(Math.sqrt(Math.max(0, a * a - along * along)))
      .addScaledVector(dir, along)
    const weight = 1 - 0.8 * jump - 0.2 * clamp(l.pose.plantar * 6, 0, 1) * (1 - jump)
    align(upper, shin, knee, weight)
    dir.multiplyScalar(length).sub(knee)
    align(shin, foot, dir, weight)
    foot.parent.getWorldQuaternion(q0).invert()
    l.foot.getWorldQuaternion(q1)
    foot.quaternion.slerp(q0.multiply(q1).multiply(flip).multiply(sole), weight)
    if (gesture > 0.001) {
      position(l.shoulder, start)
      position(l.elbow, end)
      align(shoulder, elbow, dir.subVectors(end, start), gesture)
      position(l.hand, start)
      align(elbow, hand, dir.subVectors(start, end), gesture)
    }
  }
  function sample(clip, phase, i, q) {
    const f = clamp(phase, 0, 1) * (clip.frames - 1)
    const a = Math.floor(f),
      b = Math.min(clip.frames - 1, a + 1)
    const tracks = clip.rotations
    sampleEnd.fromArray(tracks, 4 * (b * rig.length + i)).normalize()
    return q
      .fromArray(tracks, 4 * (a * rig.length + i))
      .normalize()
      .slerp(sampleEnd, f - a)
  }
  let last, rack
  const turn = new T.Euler(),
    headIndex = rig.indexOf(by.Head),
    neckIndex = rig.indexOf(by.Neck)
  return {
    unit,
    dress(outfit) {
      if (outfit) rack ??= wardrobe(unit, shell)
      rack?.choose(outfit)
      for (const object of [shell, ...props]) object.visible = !outfit
    },
    scan(t) {
      const phase = (t / clips[5].duration) % 1
      sample(clips[5], phase, neckIndex, q0)
      sample(clips[5], phase, headIndex, q1)
      return turn.setFromQuaternion(q0.multiply(q1), 'YXZ')
    },
    pose({ t, v, cycle, motion, crouch, weight, listen, scan }) {
      if (!unit.visible) {
        for (const o of hide) o.visible = false
        unit.visible = true
      }
      const jump = weight.jump.tuck
      const reverse = v < -0.05
      const blend = clamp((Math.abs(v) - 2.18) / 1.34, 0, 1)
      // Right heel contact occurs at different frames in the three cycles.
      const phase = reverse ? (1.28 - cycle) % 1 : (cycle + 0.737) % 1
      const runPhase = (cycle + 0.77) % 1
      const id = scan != null ? 5 : jump > 0.1 ? 4 : motion < 0.18 ? 0 : reverse ? 3 : blend > 0.5 ? 2 : 1
      if (id !== last) {
        unit.userData.motion = clips[id].id
        last = id
      }
      const gesture = clamp(crouch * 1.18 + (weight.dodge ? 1 : 0) + (listen || 0), 0, 1)
      root.getWorldQuaternion(frame)
      for (let i = 0; i < rig.length; i++) {
        const b = rig[i],
          q = b.quaternion
        sample(clips[0], (t / clips[0].duration) % 1, i, q)
        if (scan != null && i > 0) q.slerp(sample(clips[5], (scan / clips[5].duration) % 1, i, q2), 0.67)
        if (motion > 0.001) {
          sample(clips[reverse ? 3 : 1], phase, i, q2)
          if (!reverse && blend > 0) q2.slerp(sample(clips[2], runPhase, i, q3), blend)
          q.slerp(q2, motion)
        }
        if (jump > 0) q.slerp(sample(clips[4], 0.06 + 0.71 * weight.jump.s, i, q2), Math.min(1, jump * 1.5))
        if (b === by.Head || b === by.Neck) q.copy(rest[i])
        else if (b === by.Hips) q.slerp(rest[i], 0.24 + 0.65 * gesture)
        else if (b === by.Spine || b === by.Spine1 || b === by.Spine2) q.slerp(rest[i], gesture * 0.9)
      }
      by.Spine.rotateX(0.49 * crouch - weight.pitch * 0.78)
      by.Spine.rotateZ(-weight.roll * 0.84)
      by.Spine2.rotateY(-weight.twist)
      unit.position.copy(hips.position)
      unit.position.y += 0.035 - 1.01048 * scale
      // Keep the animated collar under the original face and headset. Work in
      // the parent frame even when the turntable or street camera is rotated.
      hips.worldToLocal(by.Neck.getWorldPosition(offset))
      body.position.copy(offset).sub(dir.set(0, 0.508, 0.018).applyQuaternion(body.quaternion))
      for (const leg of legs) solve(leg, jump, gesture)
      rack?.drape()
    },
  }
}
