import { gtCorners } from './gt-shell.js'
import * as T from 'three'
import { chassis } from './chassis.js'
import { axles, axleAt } from './running-gear.js'
import { box, mesh, material, rubber, chrome } from './models.js'

const ink = 0x10141b,
  alloy = 0x969ca8
const round = (u) => u * u * (3 - 2 * u)
const { abs, cos, sin, PI, max, min } = Math
export function patch(parent, mat, w, h, point, flip = false, fair = false) {
  const n = (w + 1) * (h + 1)
  const p = new Float32Array(n * 3),
    st = new Float32Array(n * 2)
  const inds = n < 65535 ? new Uint16Array(w * h * 6) : new Uint32Array(w * h * 6)
  let k = 0,
    q = 0
  for (let j = 0; j <= h; j++)
    for (let i = 0; i <= w; i++, k++) {
      const u = i / w,
        v = j / h,
        position = point(u, v, i, j)
      p[3 * k] = position[0]
      p[3 * k + 1] = position[1]
      p[3 * k + 2] = position[2]
      st[k * 2] = u
      st[k * 2 + 1] = v
      if (!i || !j) continue
      const a = k - w - 2,
        b = a + 1,
        c = k - 1
      inds[q++] = a
      inds[q++] = flip ? b : c
      inds[q++] = k
      inds[q++] = a
      inds[q++] = k
      inds[q++] = flip ? c : b
    }
  const g = new T.BufferGeometry()
  g.setIndex(new T.BufferAttribute(inds, 1))
  g.setAttribute('position', new T.BufferAttribute(p, 3))
  g.setAttribute('uv', new T.BufferAttribute(st, 2))
  if (fair) {
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n * 3), 3))
    fairNormals(g, w + 1, h + 1)
  } else g.computeVertexNormals()
  return mesh(parent, g, material(mat))
}
export function cord(parent, path, r, c, segments = 20, radial = 6) {
  const curve = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)))
  curve.arcLengthDivisions = Math.min(200, Math.max(22, segments * 2))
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
  const chart = chassis(id)
  // Mirror halves, layers of lamp glass and roof rails repeatedly ask
  // for the same cross-section. This cache is local to one model build.
  const { sample: section, stations, nose, tail } = chart
  const byStation = new Map(stations.map((q) => [q.z, q]))
  const sample = (chart.sample = (z) => {
    let q = byStation.get(z)
    if (!q) {
      q = section(z)
      byStation.set(z, q)
    }
    return q
  })
  const spec = axles[id]
  const limit = stations.length - 1
  const rr = id === 2
  // Shorten the corners in plan view. Keep the rim of each wheel well on
  // its circular arc, even where the front wing turns under the lamps.
  const corners = ([x, y, z]) => {
    if (id === 0) return gtCorners([x, y, z])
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
  const shell = patch(
    g,
    paint,
    path.length - 1,
    limit,
    (_, v, i, j) => corners(closure(stations[j], ...path[i])),
    false,
    !id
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
      id === 0 ? 22 : 6,
      (u, v) => {
        const x = (2 * u - 1) * s.crest
        return corners([
          x,
          s.floor + v * (s.deck(x) - s.floor),
          s.z + (id !== 1 ? 0 : end * 0.0056 * sin(u * PI) * sin(v * PI)),
        ])
      },
      end > 0
    )
    for (const side of [-1, 1]) {
      patch(
        g,
        paint,
        id === 0 ? 6 : 1,
        shaft.length - 1,
        (u, v, i, j) => {
          const [x, y] = s.profile(shaft[j])
          return corners([side * (s.crest + (x - s.crest) * u), y, s.z])
        },
        end * side > 0
      )
    }
  }
  if (id !== 1) return { ...chart, corners }
  // Moa R door shut lines follow the changing sections of the lower panel.
  const edge = (side, z, t, push = 0.0035) => {
    const q = sample(z),
      y = q.floor + (q.belt - q.floor) * t
    return [side * (q.faceX(y) + push), y, z]
  }
  for (const side of [-1, 1]) {
    const pillars = [-0.717, 0.19, 0.752]
    for (const [i, z] of pillars.entries()) {
      const line = run(0, 1, 20, (u) => {
        const t = 0.096 + u * 0.904
        const offset = i === 0 ? -0.061 * round(u) : i === 1 ? 0.051 * u : 0.242 * round(u)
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
    for (const z of [0.04, 0.698]) {
      const [x, y, l] = edge(side, z, 0.886, 0.007)
      box(g, x, y, l, 0.028, 0.046, 0.192, rubber, 0.013)
      box(g, x + side * 0.014, y + 0.004, l + 0.004, 0.018, 0.031, 0.169, alloy, 0.009)
      box(g, x + side * 0.024, y + 0.006, l + 0.064, 0.003, 0.014, 0.008, 0x1e2731)
    }
    const lip = (z, up, d) => {
      const q = sample(z)
      return [side * (q.width + d), q.floor + up, z]
    }
    const steps = [-0.74, 0.796]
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
      0.009,
      chrome
    )
    // Bonnet and tailgate joints lie on the generated deck, not on a plane.
    const seam = (z, ratio, up = 0.003) => {
      const q = sample(z),
        x = q.crest * ratio
      return [side * x, q.deck(x) + up, z]
    }
    const hood = run(nose + 0.095, -1.012, 28, (z, t) => seam(z, 0.68 + 0.11 * t))
    cord(g, hood, 0.0044, 0x27232d, 30, 5)
    const back = run(1.749, tail - 0.086, 16, (z, t) => seam(z, 0.826 - 0.085 * t))
    cord(g, back, 0.0051, 0x141523, 21, 5)
  }
  return chart
}

// Face areas differ by orders of magnitude where wheel cuts and tail
// stations meet. Average the two unit chord directions before taking the
// normal so the larger triangle cannot pull a highlight out of line.
function fairNormals(geometry, w, h) {
  const { position: p, normal: n } = geometry.attributes
  const here = new T.Vector3(),
    tmp = new T.Vector3(),
    along = new T.Vector3(),
    across = new T.Vector3()
  function direction(a, i, step, start, end) {
    if (start) return a.fromBufferAttribute(p, i + step).sub(here)
    a.copy(here)
      .sub(tmp.fromBufferAttribute(p, i - step))
      .normalize()
    if (!end)
      a.add(
        tmp
          .fromBufferAttribute(p, i + step)
          .sub(here)
          .normalize()
      )
    return a
  }
  for (let j = 0; j < h; j++)
    for (let k = 0; k < w; k++) {
      const i = j * w + k
      here.fromBufferAttribute(p, i)
      if (!j || j === h - 1) {
        const { x, y } = here
        along.set(
          2 * (j ? 0.226 : 0.273) * x + 0.156 * x ** 3,
          (2 * (j ? 0.052 : 0.047) * (y - (j ? 0.516 : 0.371))) / 0.411 ** 2,
          j ? 1 : -1
        )
      } else {
        direction(across, i, 1, k === 0, k === w - 1)
        direction(along, i, w, false, false)
        along.cross(across)
      }
      if (along.lengthSq() > 1e-18) {
        along.normalize()
        n.setXYZ(i, along.x, along.y, along.z)
      }
    }
}
