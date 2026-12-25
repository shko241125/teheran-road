import * as T from 'three'
import { chassis } from './chassis.js'
import { axles, axleAt } from './running-gear.js'
import { bar, box, mesh, material, trim, rubber, charcoal, chrome, unlit } from './models.js'

const ink = 0x10141b,
  rubberEdge = 0x151724,
  alloy = 0x969ca8
const round = (u) => u * u * (3 - 2 * u)
const { abs, cos, sin, PI, max, min } = Math
export function patch(parent, mat, w, h, point, flip = false) {
  const p = [],
    st = [],
    inds = []
  for (let j = 0; j <= h; j++)
    for (let i = 0; i <= w; i++) {
      const u = i / w,
        v = j / h,
        k = p.length / 3
      p.push(...point(u, v, i, j))
      st.push(u, v)
      if (i && j) {
        const a = k - w - 2,
          b = a + 1,
          c = k - 1
        if (flip) inds.push(a, b, k, a, k, c)
        else inds.push(a, c, k, a, k, b)
      }
    }
  const g = new T.BufferGeometry()
  g.setIndex(inds)
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(st, 2))
  g.computeVertexNormals()
  return mesh(parent, g, material(mat))
}
export function cord(parent, path, r, c, segments = 20, radial = 6) {
  const curve = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)))
  return mesh(parent, new T.TubeGeometry(curve, segments, r, radial), material(c))
}
export const run = (a, b, n, point) =>
  Array.from({ length: n + 1 }, (_, i) => point(a + ((b - a) * i) / n, i / n))
const shaft = [
  0, 0.018, 0.049, 0.099, 0.164, 0.245, 0.369, 0.466, 0.561, 0.63, 0.69, 0.731, 0.817, 0.854, 0.889, 0.926,
  0.976, 1, 1.117, 1.222, 1.344, 1.486, 1.64, 1.786, 1.916, 2,
]
const dome = [
  -0.966, -0.923, -0.88, -0.846, -0.802, -0.76, -0.721, -0.682, -0.627, -0.563, -0.483, -0.36, -0.213, 0,
  0.213, 0.36, 0.483, 0.563, 0.627, 0.682, 0.721, 0.76, 0.802, 0.846, 0.88, 0.923, 0.966,
]
const path = [
  ...shaft.map((k) => [-1, k]),
  ...dome.map((k) => [0, k]),
  ...[...shaft].reverse().map((k) => [1, k]),
]
function closure(s, which, k) {
  if (!which) {
    const x = s.crest * k
    return [x, s.deck(x), s.z]
  }
  const [x, y] = s.profile(k)
  return [x * which, y, s.z]
}
const lining = new T.MeshPhongMaterial({ color: 0x090911, side: T.DoubleSide, specular: 0x141622 })
export function buildBody(g, id, paint) {
  const chart = chassis(id),
    { sample, stations, nose, tail } = chart
  const spec = axles[id]
  const limit = stations.length - 1
  const rr = id === 2
  // Shorten the corners in plan view. Keep the rim of each wheel well on
  // its circular arc, even where the front wing turns under the lamps.
  const corners = ([x, y, z]) => {
    if (!rr) return [x, y, z]
    const edge = round(min(1, max(0, (abs(z) - 1.729) / 0.542)))
    const roll = (z < 0 ? 0.029 : 0.028) * ((y - (z < 0 ? 0.466 : 0.525)) / 0.37) ** 2
    const cheek =
      z < 0
        ? 0.055 * round(min(1, max(0, (y - 0.427) / 0.198)))
        : 0.025 * round(min(1, max(0, (y - 0.67) / 0.115)))
    return [
      x,
      y,
      z -
        Math.sign(z) * (x * x * (z < 0 ? 0.337 : 0.292) + roll + cheek + (z < 0 ? 0.0097 : 0.0226)) * edge,
    ]
  }
  // A single sheet flows up one side, across compound bonnet sections
  // and down the opposite flank. No hidden slab passes through the tyres.
  const shell = patch(g, paint, path.length - 1, limit, (_, v, i, j) =>
    corners(closure(stations[j], ...path[i]))
  )
  shell.name = 'body shell'
  // Cut the middle of the deck away under the glazing. The dash and
  // interior tub attach behind the painted scuttle and rear parcel shelf.
  const keep = [],
    p = shell.geometry.attributes.position,
    f = shell.geometry.index.array
  for (let i = 0; i < f.length; i += 3) {
    const a = f[i],
      b = f[i + 1],
      c = f[i + 2]
    const x = Math.max(abs(p.getX(a)), abs(p.getX(b)), abs(p.getX(c)))
    const z = (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3
    if (
      x < (rr ? 0.69 : id ? 0.705 : 0.733) &&
      z > (rr ? -0.736 : id ? -0.763 : -0.922) &&
      z < (rr ? 1.122 : id ? 1.312 : 1.176)
    )
      continue
    keep.push(a, b, c)
  }
  shell.geometry.setIndex(keep)
  for (const side of [-1, 1]) {
    patch(
      g,
      lining,
      4,
      limit,
      (t, v, i, j) => {
        const q = stations[j],
          [x, y] = q.profile(0)
        return corners([
          side * (x + (id ? 0.542 - x : 0.615 - x) * t),
          y - 0.012 * t - 0.023 * sin(PI * t),
          q.z,
        ])
      },
      side > 0
    )
    for (const z of [spec.front, spec.back]) {
      const tyre = axleAt(spec, z),
        radius = tyre.clearance
      const skin = run(0, PI, 42, (a) => {
        const pos = z + cos(a) * radius
        const q = sample(pos)
        const y = tyre.radius + sin(a) * radius
        return [side * (q.faceX(y) + 0.004), y, pos]
      })
      for (const p of [skin[0], skin.at(-1)]) {
        const dz = p[2] > z ? 1 : -1
        for (const t of [0.23, 0.44, 0.73, 0.96]) {
          const z2 = p[2] + dz * 0.043 * t,
            s = sample(z2)
          const pt = [side * (s.faceX(s.bottom) + 0.003), s.bottom, z2]
          if (dz > 0) skin.unshift(pt)
          else skin.push(pt)
        }
      }
      const arc = skin.map(([x, y, l]) => {
        const ratio = (l - z) / radius
        return [x, y, l, ratio, max(0, (y - tyre.radius) / radius)]
      })
      // Raised lip and a shadow return folded into the wheel housing.
      const thickness = rr ? 0.022 : id ? 0.036 : 0.019
      const profile = [
        [-0.008, -0.002],
        [0.003, -0.001],
        [0.012, 0.14],
        [0.014, 0.46],
        [0.009, 0.78],
        [-0.005, 1],
      ]
      patch(
        g,
        id === 1 ? lining : paint,
        5,
        arc.length - 1,
        (_, v, i, j) => {
          const [x, y, l, dz, dy] = arc[j],
            [out, k] = profile[i]
          return [x + side * (rr ? out * 0.225 : out), y + dy * k * thickness, l + dz * k * thickness]
        },
        side < 0
      )
      cord(g, skin, rr ? 0.0046 : 0.0065, 0x0c1018, 58, 5)
      // Inner tub, with a dark back wall behind the spokes and suspension.
      const x = side * (id ? 0.533 : 0.601)
      const well = mesh(
        g,
        new T.CylinderGeometry(radius + 0.025, radius + 0.025, 0.044, 40),
        material(0x090a11),
        x,
        tyre.radius,
        z
      )
      well.rotation.z = PI / 2
      well.scale.x = 0.77
    }
  }
  box(
    g,
    0,
    0.19,
    -0.032,
    rr ? 1.107 : id ? 1.15 : 1.306,
    0.12,
    rr ? 4.106 : id ? 3.56 : 4.35,
    0x0a0d14,
    0.027
  )
  for (const [index, end] of [
    [0, -1],
    [limit, 1],
  ]) {
    const s = stations[index]
    patch(
      g,
      paint,
      56,
      6,
      (u, v) => {
        const x = (2 * u - 1) * s.crest
        return corners([
          x,
          s.floor + v * (s.deck(x) - s.floor),
          s.z + (rr ? 0 : end * 0.0056 * sin(u * PI) * sin(v * PI)),
        ])
      },
      end > 0
    )
    for (const side of [-1, 1]) {
      patch(
        g,
        paint,
        1,
        shaft.length - 1,
        (u, v, i, j) => {
          const [x, y] = s.profile(shaft[j])
          return corners([side * (s.crest + (x - s.crest) * u), y, s.z])
        },
        end * side > 0
      )
    }
  }
  if (rr) return { ...chart, corners }
  // Door shut lines follow the changing sections of the lower panel.
  const edge = (side, z, t, push = 0.0035) => {
    const q = sample(z),
      y = q.floor + (q.belt - q.floor) * t
    return [side * (q.faceX(y) + push), y, z]
  }
  for (const side of [-1, 1]) {
    const pillars = id ? [-0.717, 0.19, 0.752] : [-0.936, 0.629]
    for (const [i, z] of pillars.entries()) {
      const line = run(0, 1, 20, (u) => {
        const t = 0.096 + u * 0.904
        const offset =
          i === 0 ? -0.061 * round(u) : i === 1 && id ? 0.051 * u : (id ? 0.242 : 0.19) * round(u)
        return edge(side, z + offset, t)
      })
      const end = sample(line.at(-1)[2])
      for (let t of [1.18, 1.36, 1.6, 1.85, 2]) {
        const [x, y] = end.profile(t)
        line.push([side * (x + 0.002), y + 0.002, end.z])
      }
      cord(g, line, 0.0051, ink, 25, 5)
    }
    cord(
      g,
      run(pillars[0], pillars.at(-1), 23, (z) => edge(side, z, 0.092)),
      0.0059,
      ink,
      29,
      5
    )
    for (const z of id ? [0.04, 0.698] : [0.533]) {
      const [x, y, l] = edge(side, z, 0.886, 0.007)
      box(g, x, y, l, 0.028, 0.046, 0.192, rubber, 0.013)
      box(g, x + side * 0.014, y + 0.004, l + 0.004, 0.018, 0.031, 0.169, id ? alloy : paint, 0.009)
      box(g, x + side * 0.024, y + 0.006, l + 0.064, 0.003, 0.014, 0.008, 0x1e2731)
    }
    const lip = (z, up, d) => {
      const q = sample(z)
      return [side * (q.width + d), q.floor + up, z]
    }
    const steps = id ? [-0.74, 0.796] : [-1.013, 1.009]
    const flares = [
      [-0.011, 0.084],
      [0.027, 0.027],
      [0.032, 0.004],
      [0.018, -0.031],
      [-0.082, -0.027],
      [-0.101, 0.117],
    ]
    patch(g, lining, flares.length - 1, 38, (u, v, i) => {
      const [dx, dy] = flares[i]
      const z = steps[0] + (steps[1] - steps[0]) * v
      return lip(z, dy + 0.029 * (1 - v) ** 3 + 0.023 * v ** 5, dx - 0.023 * sin(v * PI))
    })
    cord(
      g,
      run(steps[0] + 0.042, steps[1] - 0.039, 26, (z, t) =>
        lip(z, 0.031 + 0.061 * t ** 6, 0.03 - 0.024 * sin(t * PI))
      ),
      id ? 0.009 : 0.007,
      id ? chrome : paint
    )
    // Bonnet and tailgate joints lie on the generated deck, not on a plane.
    const seam = (z, ratio, up = 0.003) => {
      const q = sample(z),
        x = q.crest * ratio
      return [side * x, q.deck(x) + up, z]
    }
    const hood = run(nose + 0.095, id ? -1.012 : -1.127, 28, (z, t) =>
      seam(z, (id ? 0.68 : 0.59) + 0.11 * t)
    )
    cord(g, hood, 0.0044, 0x27232d, 30, 5)
    const back = run(id ? 1.749 : 1.406, tail - 0.086, 16, (z, t) => seam(z, 0.826 - 0.085 * t))
    cord(g, back, 0.0051, 0x141523, 21, 5)
    if (!id) {
      // An intake lip at the rear of each door sits in a shallow hollow.
      const row = run(0.787, 0.999, 14, (z, t) => edge(side, z, 0.276 + 0.433 * round(t), 0.008))
      cord(g, row, 0.0081, 0x0e111b, 18, 6)
    }
  }
  return chart
}
