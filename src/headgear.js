import { pinnae } from './pinna.js'
import { coiffure } from './coiffure.js'
import * as T from 'three'
import { mesh, box, bar, oval, bake, unlit, material, lacquer } from './models.js'
import { hash } from './world.js'
import { face } from './face.js'

const group = (parent) => {
  const g = new T.Group()
  parent.add(g)
  return g
}
const curve = (points) => new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
const colors = [0x17111a, 0x211925, 0x2f1e24, 0x171423, 0x201521, 0x3c2425, 0x15111d]
function shell(panel, nu, nv) {
  const p = [],
    idx = []
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) {
      p.push(...panel(i / nu, j / nv))
      const a = p.length / 3 - 1
      if (i && j) idx.push(a - nu - 2, a - 1, a, a, a - nu - 1, a - nu - 2)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}
function strands() {
  const p = [],
    norm = [],
    tint = [],
    index = []
  let id = 0
  function line(points, base, root = 0.92, tip = 0.015, color = null, w = 1.17, res = 12, rad = 6) {
    const path = curve(points),
      fs = path.computeFrenetFrames(res, false)
    let origin = p.length / 3
    id++
    const col = new T.Color(color || colors[Math.floor(hash(id * 18) * colors.length)])
    for (let i = 0; i <= res; i++) {
      const t = i / res,
        r = base * (root + (0.99 - root) * Math.sin(Math.PI * t)) * (1 - (1 - tip) * t ** 2.62)
      const a = path.getPointAt(t),
        n = fs.normals[i],
        b = fs.binormals[i]
      for (let j = 0; j < rad; j++) {
        const angle = (j * 2 * Math.PI) / rad,
          cs = Math.cos(angle),
          sn = Math.sin(angle)
        const l = n
          .clone()
          .multiplyScalar(cs / w)
          .addScaledVector(b, sn)
          .normalize()
        const v = a
          .clone()
          .addScaledVector(n, cs * r * w)
          .addScaledVector(b, sn * r)
        p.push(v.x, v.y, v.z)
        norm.push(l.x, l.y, l.z)
        const m = 0.61 + 0.34 * t + 0.19 * hash(id * 34 + j)
        tint.push(col.r * m, col.g * m, col.b * m)
        if (i) {
          const u = origin + i * rad + j,
            vv = origin + i * rad + ((j + 1) % rad)
          index.push(u - rad, vv - rad, vv, vv, u, u - rad)
        }
      }
    }
  }
  function make(parent) {
    const g = new T.BufferGeometry()
    for (const [k, v] of [
      ['position', p],
      ['normal', norm],
      ['color', tint],
    ])
      g.setAttribute(k, new T.Float32BufferAttribute(v, 3))
    g.setIndex(index)
    const mat = new T.MeshPhongMaterial({
      vertexColors: true,
      shininess: 17,
      specular: 0x28202d,
      side: T.DoubleSide,
    })
    const m = mesh(parent, g, mat)
    m.userData.keep = true
    return m
  }
  return { line, make }
}
function hair(parent, field = false) {
  const hair = group(parent)
  const roots = strands(),
    tail = strands()
  coiffure(hair, roots)
  // Short flyaways from two separate temple anchors. The asymmetric forelock
  // leaves the radio on her right clear and follows the head even on a dive.
  if (field) {
    for (const side of [-1, 1]) {
      for (let j = 0; j < 68; j++) {
        const travel = hash(j * 319 + side),
          a = hash(138 + j * 0.442 + side),
          loose = j > 48
        const l = side < 0 ? 0.081 : 0.039
        const sweep = loose ? 0.009 + 0.018 * travel : 0.009 * travel
        const line = [
          [side * (0.019 + 0.016 * a), 0.094 + a * 0.003, -0.022 - 0.009 * travel],
          [side * (0.038 + 0.012 * a), 0.086 + travel * 0.008, -0.061],
          [side * (0.051 + 0.009 * a), 0.066 + travel * 0.007, -0.078 - 0.003 * a],
          [side * (0.06 + 0.006 * a + sweep * 0.34), 0.043 + travel * 0.005, -0.079 + 0.008 * a],
          [side * (0.061 + 0.009 * a + sweep * 0.64), 0.012 - 0.005 * a, -0.073 + 0.009 * a],
          [side * (0.062 + 0.006 * a + sweep * 0.67), -0.011 - l * 0.28, -0.066 + 0.008 * a],
          [side * (0.056 + 0.008 * a + sweep), -0.008 - l * (0.79 + 0.27 * a), -0.064 + 0.016 * travel],
        ]
        roots.line(
          line,
          loose ? 0.000155 : 0.00044 + 0.00046 * travel,
          0.23,
          0.007,
          j % 8 === 0 ? 0x49302c : null,
          1.39,
          19,
          4
        )
      }
    }
  }
  roots.make(hair)
  // A flexible, asymmetric tied ponytail. The lower third follows a spring
  // with the head as its rest frame. Separate strands taper into flyaways.
  const pony = group(parent)
  pony.position.set(0, field ? -0.012 : -0.033, 0.111)
  for (let i = 0; i < 62; i++) {
    const a = i * 2.39995,
      cs = Math.cos(a),
      sn = Math.sin(a),
      r = Math.sqrt((i + 1) / 62)
    const d = hash(i + 231),
      f = hash(i * 9 - 12)
    tail.line(
      [
        [cs * 0.015 * r, sn * 0.018 * r, 0],
        [0.016 + cs * 0.028 * r, 0.013 + sn * 0.033 * r, 0.053],
        [0.041 + cs * 0.037 * r, -0.018 + sn * 0.035 * r, 0.116],
        [0.07 + cs * 0.043 * r, -0.086 + sn * 0.034 * r, 0.156],
        [0.072 + cs * 0.035 * r, -0.137 + sn * 0.044 * r, 0.192],
        [0.032 + cs * 0.039 * r + f * 0.032, -0.201 - d * 0.085, 0.224 + sn * 0.041 * r],
      ],
      0.005 + f * 0.009,
      0.51,
      0.02,
      null,
      1.39,
      18,
      6
    )
  }
  for (let i = 0; i < 40; i++) {
    const s = hash(i + 75) - 0.5,
      f = hash(i * 7)
    tail.line(
      [
        [0, 0, 0.009],
        [s * 0.063 + 0.019, 0.03, 0.079],
        [s * 0.141 + 0.077, -0.013 - f * 0.051, 0.156],
        [0.079 + s * 0.11, -0.152, 0.242 + s * 0.077],
        [s * 0.134 + 0.03, -0.19 - f * 0.144, 0.205 + 0.076 * f],
      ],
      0.00032 + f * 0.00049,
      1,
      0.001,
      null,
      1.09,
      18,
      4
    )
  }
  if (field) {
    for (let i = 0; i < 68; i++) {
      const drift = hash(721 + i),
        offset = drift - 0.5,
        long = hash(i * 7 + 231)
      tail.line(
        [
          [0, 0, 0.011],
          [0.017 + offset * 0.063, 0.042 - long * 0.024, 0.061],
          [0.068 + offset * 0.088, -0.023, 0.136 + long * 0.032],
          [0.089 + offset * 0.121, -0.111, 0.225 + long * 0.013],
          [0.034 + offset * 0.086, -0.232, 0.204 + 0.071 * long],
          [offset * 0.081, -0.316 - long * 0.067, 0.156 + 0.052 * long],
        ],
        0.00064 + long * 0.00166,
        0.16,
        0.009,
        i % 8 ? null : 0x553327,
        1.32,
        22,
        5
      )
    }
    for (let i = 0; i < 5; i++) {
      const t = mesh(
        pony,
        new T.TorusGeometry(0.022 + 0.001 * i, 0.003, 7, 27),
        material(i % 2 ? 0x442b29 : 0xc46932),
        0.004 + i * 0.001,
        0.002 + i * 0.001,
        0.013 + 0.004 * i
      )
      t.rotation.y = 0.16
    }
  }
  tail.make(pony)
  oval(pony, 0, 0.001, 0.013, 0.029, 0.027, 0.016, 0x603d31)
  oval(pony, 0, 0.001, 0.018, 0.028, 0.026, 0.012, 0xe79145)
  bake(pony)
  let swing = 0,
    rate = 0,
    nod = 0,
    velocity = 0
  return function (t, dt, gait, amp, yaw, crouch) {
    let left = Math.min(0.094, dt)
    while (left > 0) {
      const d = Math.min(left, 0.011)
      const target =
        -yaw * 0.57 + Math.sin(gait - 0.96) * 0.218 * amp + 0.028 * Math.sin(t * 2.31) + 0.31 * crouch
      rate += ((target - swing) * 123 - rate * 12) * d
      swing += rate * d
      const pitch =
        Math.sin(gait * 2 - 1) * 0.204 * amp - 0.04 * Math.cos(t * 2) - 0.252 * amp - 0.32 * crouch
      velocity += ((pitch - nod) * 167 - velocity * 15) * d
      nod += velocity * d
      left -= d
    }
    pony.rotation.set(nod, swing, 0, 'YXZ')
  }
}
function helmet(parent) {
  const helmet = group(parent),
    carbon = lacquer(0x131f32),
    black = 0x0b1220,
    orange = 0xec601e,
    alloy = 0x7e8494
  const lamp = unlit(0x5cfff9)
  function dome(a, f, r = 1) {
    const co = Math.cos(a),
      sn = Math.sin(a)
    const tilt = (1.647 - 0.422 * co + 0.218 * (1 - co * co)) * f + 0.002
    return [
      r * 0.101 * Math.sin(tilt) * sn,
      0.015 + 0.135 * r * Math.cos(tilt),
      0.007 - 0.123 * r * Math.sin(tilt) * co,
    ]
  }
  const lid = (from, to, r, mat) =>
    mesh(
      helmet,
      shell((u, v) => dome((0.5 - u) * Math.PI * 2, from + v * (to - from), r), 72, 21),
      mat
    )
  lid(0.01, 1, 1, carbon)
  lid(0.953, 1.025, 1.009, material(black))
  const loop = (points, r, c) =>
    mesh(helmet, new T.TubeGeometry(curve(points), Math.max(8, points.length), r, 6), material(c))
  const arc = (from, to, y, rad, c) =>
    loop(
      Array.from({ length: 49 }, (_, i) => dome(from + ((to - from) * i) / 48, y, 1.012)),
      rad,
      c
    )
  arc(-Math.PI, Math.PI, 0.966, 0.0022, alloy)
  arc(2, 4.28, 0.872, 0.0047, orange)
  for (const s of [-1, 1]) {
    const line = []
    for (let i = -12; i <= 12; i++) {
      const d = i / 12
      line.push(
        dome((d < 0 ? Math.PI : 0) + s * (0.271 + Math.abs(d) * 0.06), Math.abs(d) * 0.678 + 0.057, 1.01)
      )
    }
    loop(line, 0.002, 0xee782e)
    const x = s * 0.091
    oval(helmet, x, 0.0004, -0.003, 0.017, 0.058, 0.048, black)
    for (const [offset, r, h, c] of [
      [0.008, 0.042, 0.024, alloy],
      [0.021, 0.036, 0.012, black],
      [0.029, 0.026, 0.006, orange],
      [0.033, 0.015, 0.003, 0x2a3044],
    ]) {
      mesh(
        helmet,
        new T.CylinderGeometry(r, r, h, 32),
        material(c),
        s * (0.09 + offset),
        0.003,
        -0.005
      ).rotation.z = 1.571
    }
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      oval(
        helmet,
        s * 0.118,
        0.003 + Math.sin(a) * 0.032,
        -0.005 + Math.cos(a) * 0.032,
        0.002,
        0.002,
        0.002,
        alloy
      )
    }
    // The chin strap sits behind the jaw, with a quick-release buckle.
    const strap = curve([
      [x, -0.019, 0.009],
      [s * 0.077, -0.068, -0.001],
      [s * 0.06, -0.106, -0.032],
      [s * 0.03, -0.121, -0.051],
      [0, -0.122, -0.055],
    ])
    const geo = new T.TubeGeometry(strap, 15, 0.0066, 6)
    mesh(helmet, geo, material(black))
    box(helmet, s * 0.061, -0.102, -0.029, 0.014, 0.024, 0.024, s > 0 ? orange : black, 0.004)
    box(helmet, s * 0.064, 0.065, -0.082, 0.021, 0.008, 0.009, lamp, 0.002).rotation.y = -s * 0.72
  }
  const visor = new T.MeshPhongMaterial({
    color: 0xaccfde,
    specular: 0xf5e0fa,
    shininess: 77,
    opacity: 0.27,
    depthWrite: false,
    transparent: true,
    side: T.DoubleSide,
  })
  function glass(u, v) {
    const a = (u - 0.5) * 2.78
    const r = 1 - Math.sin(v * 1.12) ** 2 * 0.39
    return [
      Math.sin(a) * 0.119 * r,
      0.006 + Math.cos(a) * 0.059 + 0.083 * v,
      0.002 - Math.cos(a) * 0.149 * r,
    ]
  }
  const window = mesh(helmet, shell(glass, 42, 11), visor)
  window.renderOrder = 4
  window.userData.keep = true
  for (const v of [0, 1])
    loop(
      Array.from({ length: 32 }, (_, i) => glass(i / 31, v)),
      0.00166,
      alloy
    )
  box(helmet, 0, 0.054, 0.124, 0.077, 0.031, 0.017, black, 0.007)
  box(helmet, 0, 0.053, 0.134, 0.06, 0.008, 0.007, lamp, 0.002)
  bake(helmet)
  return helmet
}
export function createHead(parent, field = false) {
  const skin = group(parent)
  const faceUpdate = face(skin, field),
    hairUpdate = hair(parent, field),
    cap = helmet(parent)
  const ears = group(parent),
    radio = group(parent)
  for (const s of [-1, 1]) {
    oval(ears, s * 0.0776, -0.039, -0.0039, 0.00185, 0.00235, 0.00208, 0xe9b671)
    oval(ears, s * 0.07854, -0.03864, -0.004, 0.00133, 0.00148, 0.00145, 0xffe9cb)
  }
  pinnae(parent)
  const comm = 0x151523
  oval(radio, 0.084, -0.018, -0.002, 0.011, 0.024, 0.017, comm)
  oval(radio, 0.092, -0.018, -0.002, 0.004, 0.016, 0.011, 0x374561)
  mesh(
    radio,
    new T.TubeGeometry(
      curve([
        [0.095, -0.011, -0.002],
        [0.093, -0.047, -0.029],
        [0.073, -0.071, -0.072],
        [0.042, -0.081, -0.1],
      ]),
      19,
      0.0027,
      8
    ),
    material(comm)
  )
  oval(radio, 0.041, -0.081, -0.102, 0.011, 0.0065, 0.007, comm)
  oval(radio, 0.036, -0.081, -0.108, 0.003, 0.002, 0.002, unlit(0x6bffec))
  // Offset the darker gasket, control and status ring from the transducer.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    oval(
      radio,
      0.096,
      -0.018 + 0.012 * Math.cos(a),
      -0.002 + 0.008 * Math.sin(a),
      0.0007,
      0.00109,
      0.00082,
      0x080b15
    )
  }
  oval(radio, 0.096, -0.018, -0.002, 0.002, 0.0078, 0.0057, 0x142031)
  oval(radio, 0.0976, -0.0145, -0.002, 0.001, 0.001, 0.0027, unlit(0x6bffec))
  bake(ears)
  bake(radio)
  return {
    cap,
    update(t, dt, gait, amp, yaw, crouch, cover = true, emotion = 0, look = 0, breath = 0, shut = 0) {
      cap.visible = cover
      faceUpdate(t, cover, emotion, look, breath, shut)
      hairUpdate(t, dt, gait, amp, yaw, crouch)
    },
  }
}
