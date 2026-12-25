import * as T from 'three'
import { mesh, box, bar, oval, material, bake } from './models.js'
import { pivot, braid } from './workwear.js'

const black = 0x141924,
  grey = 0x42434d,
  rust = 0xb84f21,
  copper = 0xf58d3b,
  silver = 0xb6c6ca
// A rectangular sweep parallel to the garment. The designated width axis
// is projected onto the plane perpendicular to the strap's centre line.
export function web(group, points, width, tint, along = [1, 0, 0], depth = 0.005) {
  const spline = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)))
  const ref = new T.Vector3(...along).normalize()
  const verts = [],
    index = [],
    count = Math.max(9, points.length * 3)
  for (let i = 0; i <= count; i++) {
    const p = spline.getPoint(i / count),
      t = spline.getTangent(i / count)
    const normal = new T.Vector3()
      .crossVectors(t, ref)
      .normalize()
      .multiplyScalar(depth * 0.5)
    const lateral = new T.Vector3()
      .crossVectors(normal, t)
      .normalize()
      .multiplyScalar(width * 0.5)
    for (const [a, b] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      const v = p.clone().addScaledVector(lateral, a).addScaledVector(normal, b)
      verts.push(v.x, v.y, v.z)
    }
    if (i)
      for (let j = 0; j < 4; j++) {
        const a = i * 4 + j,
          b = i * 4 + ((j + 1) % 4)
        index.push(a - 4, b - 4, b, a - 4, b, a)
      }
  }
  const n = 4 * count
  index.push(2, 1, 0, 0, 3, 2, n, n + 1, n + 2, n + 2, n + 3, n)
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(verts, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return mesh(group, g, material(tint))
}

export function karabiner(parent, x, y, z, angle, color = copper) {
  const g = pivot(parent, x, y, z)
  g.rotation.z = angle
  braid(
    g,
    [
      [0.023, -0.012, 0],
      [0.01, 0.004, 0],
      [-0.013, 0.001, 0],
      [-0.025, -0.012, 0],
      [-0.018, -0.057, 0],
      [-0.01, -0.08, 0],
      [0.008, -0.085, 0],
      [0.019, -0.08, 0],
      [0.02, -0.059, 0],
    ],
    0.0052,
    color,
    30
  )
  const a = [0.02, -0.064, 0],
    b = [0.022, -0.011, 0]
  bar(g, a, b, 0.0042, silver)
  bar(g, [0.02, -0.044, 0], [0.022, -0.02, 0], 0.0074, 0x637888)
  for (let j = 0; j < 5; j++)
    bar(g, [0.021, -0.026 - j * 0.0038, 0], [0.021, -0.0272 - j * 0.0038, 0], 0.0077, black)
  oval(g, 0.02, -0.064, 0, 0.006, 0.007, 0.006, color)
  oval(g, 0.02, -0.064, -0.0055, 0.0025, 0.0025, 0.0016, black)
  bake(g)
  return g
}

export function utilityBelt(hips, sides) {
  const hanging = []
  for (const s of [-1, 1]) {
    const front = karabiner(hips, s * 0.137, -0.003, -0.082, -s * 0.23, s === 1 ? 0xeb7526 : 0x98bfcb)
    front.rotation.y = -s * 0.61
    const rear = karabiner(hips, s * 0.142, -0.006, 0.084, s * 0.19, s === 1 ? 0xa7a4ac : 0x2e9fc7)
    rear.rotation.y = s * 0.53
    const loops = [
      [
        [s * 0.109, 0.044, -0.095],
        [s * 0.123, 0.01, -0.114],
        [s * 0.156, -0.005, -0.08],
        [s * 0.174, -0.003, -0.035],
        [s * 0.165, 0.035, -0.027],
      ],
      [
        [s * 0.168, 0.035, 0.038],
        [s * 0.169, -0.007, 0.063],
        [s * 0.137, -0.008, 0.101],
        [s * 0.088, 0.002, 0.127],
        [s * 0.077, 0.048, 0.106],
      ],
    ]
    for (const line of loops) {
      braid(hips, line, 0.005, black, 18)
      for (const target of [line[0], line.at(-1)]) box(hips, ...target, 0.019, 0.031, 0.014, rust, 0.004)
    }
    hanging.push({ front, rear, s, velocity: 0, swing: 0 })
  }
  const anchors = []
  const mat = material(0x37313a)
  for (const { thigh, s } of sides) {
    const fixed = [
      [-0.103, 0.011, 0.015],
      [0.105, 0.01, 0.075],
    ]
    for (let j = 0; j < 2; j++) {
      const [z, y, off] = fixed[j]
      const start = new T.Vector3(off * s, y, z)
      const local = new T.Vector3(s * (j === 0 ? -0.044 : 0.025), -0.137, j === 0 ? -0.082 : 0.094)
      const strap = mesh(hips, new T.BoxGeometry(0.024, 1, 0.008), mat)
      strap.name = 'Thigh link'
      strap.userData.keep = true
      anchors.push({ thigh, start, local, strap })
    }
  }
  const axis = new T.Vector3(0, 1, 0),
    delta = new T.Vector3(),
    tip = new T.Vector3()
  return (dt, t, beat, amp, turn, land) => {
    for (const a of anchors) {
      tip.copy(a.local).applyQuaternion(a.thigh.quaternion).add(a.thigh.position)
      delta.subVectors(tip, a.start)
      a.strap.position.copy(a.start).lerp(tip, 0.5)
      a.strap.scale.y = delta.length()
      a.strap.quaternion.setFromUnitVectors(axis, delta.normalize())
    }
    for (const h of hanging) {
      const target =
        amp * 0.29 * Math.cos(beat - 0.22) * h.s + 0.09 * turn + 0.14 * land + 0.017 * Math.sin(2.43 * t)
      let remain = Math.min(dt, 0.09)
      while (remain > 0) {
        const d = Math.min(1 / 100, remain)
        h.velocity += ((target - h.swing) * 135 - h.velocity * 14) * d
        h.swing += h.velocity * d
        remain -= d
      }
      h.front.rotation.x = 0.24 + h.swing * 0.7
      h.rear.rotation.x = -0.24 + h.swing * 0.8
    }
  }
}
