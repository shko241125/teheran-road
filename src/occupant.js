import * as T from 'three'
import { box, oval, mesh, bar, bake, unlit } from './models.js'
import { cord } from './coachwork.js'
import { skinPoint } from './cranium.js'

// An upper body for each driving position. The street version has no
// external textures or morph buffers. The garage uses the full head rig.
function shell(parent, rows, n = 18) {
  const vertices = [],
    colors = [],
    indices = []
  const tone = new T.Color()
  for (const [j, [h, w, d, z, c]] of rows.entries()) {
    tone.setHex(c)
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n,
        k = j * n + i,
        l = j * n + ((i + 1) % n)
      vertices.push(w * Math.sin(a), h, z - d * Math.cos(a))
      colors.push(tone.r, tone.g, tone.b)
      if (j) indices.push(k - n, k, l, l, l - n, k - n)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  mesh(parent, g, new T.MeshPhongMaterial({ vertexColors: true, side: T.DoubleSide, specular: 0x231b13 }))
}
function jacket(parent, climb, unit) {
  const panel = unit ? 0x263950 : climb ? 0xd96633 : 0xce7893,
    ink = 0x212336
  shell(
    parent,
    [
      [-0.595, 0.128, 0.096, -0.008, ink],
      [-0.552, 0.155, 0.126, -0.008, ink],
      [-0.5, 0.158, 0.102, -0.012, ink],
      [-0.456, 0.152, 0.102, -0.012, unit ? ink : climb ? 0x1c3046 : 0x8a432c],
      [-0.398, 0.139, 0.099, -0.004, unit ? ink : panel],
      [-0.315, 0.157, 0.117, -0.014, panel],
      [-0.274, 0.165, 0.127, -0.006, unit ? 0x8b919a : climb ? 0x27485a : 0xc95528],
      [-0.241, 0.18, 0.112, 0.003, panel],
      [-0.22, 0.195, 0.097, 0.009, panel],
      [-0.195, 0.189, 0.091, 0.012, unit ? 0x636a74 : climb ? 0x152b41 : 0xf07e37],
      [-0.177, 0.143, 0.088, 0.015, unit ? ink : climb ? 0x172d43 : 0xc74a22],
      [-0.156, 0.073, 0.064, 0.011, ink],
      [-0.135, 0.066, 0.056, 0.009, 0x2e3044],
      [-0.127, 0.061, 0.052, 0.007, ink],
      [-0.137, 0.046, 0.041, 0.006, 0x985947],
      [-0.079, 0.045, 0.042, 0.006, 0x995f47],
    ],
    18
  )
  for (const s of [-1, 1]) {
    oval(
      parent,
      0.18 * s,
      -0.209,
      0.015,
      0.071,
      0.069,
      0.081,
      unit ? 0xc0c5ca : climb ? 0x193049 : 0xc35326
    )
    box(parent, 0.119 * s, -0.269, -0.079, 0.045, 0.185, 0.018, ink, 0.007).rotation.z = s * 0.223
    box(parent, 0.119 * s, -0.264, -0.089, 0.046, 0.016, 0.005, unit ? 0xef7d36 : 0xb3caab)
  }
  cord(
    parent,
    [
      [0, -0.14, -0.051],
      [0, -0.22, -0.104],
      [0, -0.283, -0.138],
      [0, -0.371, -0.124],
      [0, -0.47, -0.112],
    ],
    0.009,
    ink,
    10,
    5
  )
  // Three-point safety belt over the left shoulder to the right hip.
  const line = [
    [-0.241, -0.146, 0.089],
    [-0.167, -0.157, -0.044],
    [-0.121, -0.205, -0.104],
    [-0.079, -0.263, -0.145],
    [0.014, -0.36, -0.143],
    [0.126, -0.48, -0.12],
    [0.156, -0.524, -0.015],
  ]
  for (let j = 1; j < line.length; j++) {
    const a = new T.Vector3(...line[j - 1]),
      b = new T.Vector3(...line[j])
    const dir = b.clone().sub(a),
      w = new T.Vector3(0.75, 0.66, 0)
    const normal = w.clone().cross(dir).normalize()
    w.copy(dir).cross(normal).normalize()
    const strip = box(parent, 0, 0, 0, 0.046, dir.length() + 0.011, 0.008, 0x1a1c27)
    strip.position.lerpVectors(a, b, 0.5)
    strip.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(w, dir.normalize(), normal))
  }
  box(parent, 0.159, -0.505, -0.028, 0.043, 0.067, 0.056, ink, 0.014)
  box(parent, 0.159, -0.48, -0.03, 0.033, 0.019, 0.038, 0xd43a20)
  bake(parent)
}
let roadFace
function smallHead(parent) {
  const n = 30,
    m = 25
  if (!roadFace) {
    const p = [],
      colors = [],
      idx = [],
      c = new T.Color()
    for (let j = 0; j <= m; j++)
      for (let i = 0; i < n; i++) {
        const a = (i / n - 0.5) * Math.PI * 2,
          h = 1176 - (1249 * j) / m,
          k = j * n + i,
          l = j * n + ((i + 1) % n)
        const point = skinPoint(a, h)
        const scalp = h < 192 + Math.min(655, Math.abs(a) ** 2 * 172) || Math.abs(a) > 1.84
        c.setHex(scalp ? 0x241b24 : 0xc88b74)
        if (!scalp) c.multiplyScalar(1 - 0.27 * Math.exp(-(((h - 578) / 109) ** 2)))
        p.push(...point)
        colors.push(c.r, c.g, c.b)
        if (j) idx.push(k - n, k, l, l, l - n, k - n)
      }
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    roadFace = g
  }
  mesh(parent, roadFace, new T.MeshPhongMaterial({ vertexColors: true, side: T.DoubleSide }))
  for (const s of [-1, 1]) {
    oval(parent, s * 0.032, 0, -0.078, 0.013, 0.004, 0.005, 0x312022)
    oval(parent, s * 0.078, -0.016, 0.001, 0.01, 0.027, 0.014, s > 0 ? 0x242439 : 0xba7961)
  }
  oval(parent, 0, -0.074, -0.087, 0.02, 0.004, 0.004, 0x73362c)
  oval(parent, 0, -0.022, 0.093, 0.035, 0.031, 0.037, 0x241b24)
  oval(parent, 0, -0.07, 0.128, 0.032, 0.071, 0.032, 0x382832).rotation.x = -0.41
  oval(parent, 0, -0.16, 0.136, 0.027, 0.079, 0.026, 0x392833).rotation.x = 0.19
  bake(parent)
  const cap = new T.Group()
  parent.add(cap)
  oval(cap, 0, 0.065, 0.004, 0.092, 0.082, 0.119, 0x161e30)
  oval(cap, 0, 0.055, -0.054, 0.105, 0.012, 0.099, 0xf16f34)
  box(cap, 0, 0.085, -0.11, 0.077, 0.018, 0.009, unlit(0x88e9eb))
  bake(cap)
  return {
    update(t, dt, a, b, c, d, helmet) {
      cap.visible = helmet
    },
  }
}
export function seatedDriver(cabin, seat, detail = null, climb = false, unit = false) {
  const torso = new T.Group(),
    head = new T.Group()
  torso.name = detail ? 'driver close' : 'driver street'
  torso.position.copy(seat)
  cabin.add(torso)
  const arms = detail ? (climb ? detail.seatedAscent(torso) : detail.drivingSuit(torso, unit)) : null
  if (detail) restraint(torso)
  else jacket(torso, climb, unit)
  torso.add(head)
  head.position.z = -0.016
  const rig = detail ? detail.createHead(head, climb) : smallHead(head)
  let t = 0,
    yaw = 0
  return {
    torso,
    head,
    arms,
    update(dt, steer, speed, helmet = true) {
      t += dt
      yaw += (-steer * 0.35 - yaw) * (1 - Math.exp(-dt * 8.4))
      head.rotation.set(
        0.014 * Math.cos(3.15 * t) - Math.min(0.061, Math.abs(speed) * 0.0013),
        yaw + 0.024 * Math.sin(t * 1.14),
        -0.074 * steer
      )
      arms?.throat(head)
      head.position.y = 0.0028 * Math.sin(3.15 * t)
      rig.update(t, dt, 0, 0, head.rotation.y, 0, helmet, -0.34, steer * 0.72)
    },
  }
}

function restraint(torso) {
  const belt = new T.Group()
  torso.add(belt)
  const rail = new T.CatmullRomCurve3(
    [
      [-0.322, -0.127, 0.468],
      [-0.301, -0.131, 0.3],
      [-0.252, -0.15, 0.142],
      [-0.165, -0.167, 0.014],
      [-0.137, -0.179, -0.075],
      [-0.093, -0.235, -0.124],
      [-0.044, -0.289, -0.154],
      [0.014, -0.354, -0.159],
      [0.107, -0.46, -0.119],
      [0.154, -0.52, -0.052],
      [0.157, -0.522, 0.011],
    ].map((p) => new T.Vector3(...p))
  )
  const steps = 45,
    p = [],
    c = [],
    faces = []
  for (let j = 0; j <= steps; j++) {
    const v = j / steps
    const normal = rail.getTangentAt(v)
    const across = new T.Vector3(0.74, 0.67, 0)
    across.addScaledVector(normal, -across.dot(normal)).normalize()
    const center = rail.getPointAt(v)
    for (let i = 0; i < 9; i++) {
      const point = center.clone().addScaledVector(across, (i - 4) * 0.006)
      point.z += Math.abs(i - 4) * 0.00089
      p.push(point.x, point.y, point.z)
      const tone = i === 1 || i === 7 ? 0.071 : i === 0 || i === 8 ? 0.017 : 0.029
      c.push(tone, tone * 1.1, tone * 1.25)
      const k = j * 9 + i
      if (j && i) faces.push(k - 10, k - 9, k, k, k - 1, k - 10)
    }
  }
  box(belt, -0.322, -0.127, 0.468, 0.054, 0.102, 0.056, 0x292b38, 0.014)
  const strip = new T.BufferGeometry()
  strip.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  strip.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  strip.setIndex(faces)
  strip.computeVertexNormals()
  mesh(
    belt,
    strip,
    new T.MeshPhongMaterial({ side: T.DoubleSide, vertexColors: true, shininess: 17, specular: 0x211b27 })
  )
  box(belt, 0.159, -0.513, -0.014, 0.045, 0.062, 0.044, 0x191c21, 0.012)
  box(belt, 0.159, -0.487, -0.016, 0.036, 0.015, 0.035, 0xc14121, 0.003)
  bake(belt)
}

export function dressedSleeves(arms, driver, tilt, wheel) {
  const elbow = new T.Vector3(),
    wrist = new T.Vector3(),
    pole = new T.Vector3(),
    axis = new T.Vector3(),
    down = new T.Vector3(0, -1, 0)
  const fore = 0.281,
    upper = 0.303
  return () => {
    for (const a of arms) {
      const { side, shoulder } = a
      const cuff = wheel.userData.wrist
      if (cuff) wrist.set(side * cuff[0], cuff[1], cuff[2])
      else wrist.set(side * 0.171, -0.02, 0.058)
      wrist.applyQuaternion(wheel.quaternion).applyQuaternion(tilt.quaternion)
      wrist.add(tilt.position).sub(driver.position)
      wrist.y += 0.644
      axis.subVectors(shoulder.position, wrist)
      const d = Math.max(0.005, axis.length())
      axis.divideScalar(d)
      const reach = (fore * fore - upper * upper + d * d) / (2 * d)
      pole.set(side * 0.393, -1, 0.07)
      pole.addScaledVector(axis, -axis.dot(pole)).normalize()
      elbow
        .copy(wrist)
        .addScaledVector(axis, reach)
        .addScaledVector(pole, Math.sqrt(Math.max(0, fore * fore - reach * reach)))
      a.elbow.position.copy(elbow)
      const point = (bone, to, len) => {
        axis.subVectors(to, bone.position)
        bone.scale.y = axis.length() / len
        bone.quaternion.setFromUnitVectors(down, axis.normalize())
      }
      point(shoulder, elbow, 0.263)
      point(a.elbow, wrist, 0.224)
    }
  }
}
