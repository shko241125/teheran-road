import * as T from 'three'
import { channels, shapes, mouth, orbit, lipLine, globe, ease } from './portrait-motion.js'
const { PI, abs, max, min, sin, exp } = Math
// Interpolation on the actual GLB surface. Keep the rim just outside the
// eyeball even when both lids meet, with one continuous curve at each canthus.
function relief(depth) {
  return (x, y) => {
    const u = (75 + x) * 2,
      v = (1730 - y) * 2
    const i = Math.floor(u),
      j = Math.floor(v)
    const k = 300 * j + i,
      a = u - i,
      b = v - j
    const d =
      ((depth[k] * (1 - a) + depth[k + 1] * a) * (1 - b) +
        (depth[k + 300] * (1 - a) + depth[k + 301] * a) * b) /
      256
    const ax = abs(x),
      { top, bottom } = orbit(x)
    const dist = max(0, y - top, bottom - y)
    const zone = ease((ax - 13) / 7) * ease((61 - ax) / 7) * ease((13 - dist) / 12)
    const eye = globe(x, 1669) + 0.33 - 0.027 * dist * dist
    const edge = min(65 - ax, y - 1569 - 0.0106 * x * x, 1716 - y)
    const crease = exp(-((y - lipLine(x)) ** 2) * 0.52) * ease((26 - ax) / 10)
    return d + (eye - d) * zone + 0.16 * ease((edge + 2.1) / 3) - crease * 0.92
  }
}
function surface() {
  const p = [],
    uv = [],
    faces = [],
    land = [],
    flex = channels.map(() => [])
  function vertex(x, y, z, u, v, offsets, kind = 0) {
    const n = p.length / 3
    p.push(x * 0.001, (y - 1667) * 0.001, (z - 25) * 0.001)
    uv.push(u, v)
    land.push(kind, 937 - (y - 1599) * 5)
    flex.forEach((a, i) => {
      const d = offsets[i]
      a.push(d ? d[0] * 0.001 : 0, d ? d[1] * 0.001 : 0, d ? d[2] * 0.001 : 0)
    })
    return n
  }
  function panel(cols, rows, add, reverse = false) {
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const n = add(i / cols, j / rows, i, j)
        if (i && j) {
          const l = n - cols - 1
          if (reverse) faces.push(l - 1, n - 1, n, l - 1, n, l)
          else faces.push(l - 1, l, n, l - 1, n, n - 1)
        }
      }
  }
  function build() {
    const g = new T.BufferGeometry()
    for (const [name, array, width] of [
      ['position', p, 3],
      ['uv', uv, 2],
      ['land', land, 2],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(array, width))
    g.setIndex(faces)
    g.computeVertexNormals()
    g.morphTargetsRelative = true
    g.morphAttributes.position = flex.map((a, i) => {
      const attr = new T.Float32BufferAttribute(a, 3)
      attr.name = channels[i]
      return attr
    })
    return g
  }
  return { vertex, panel, build }
}
export function reliefRig(depth) {
  const read = relief(depth)
  const skin = surface(),
    lashes = surface(),
    cavity = surface()
  const cols = 204
  // Four patches share all borders except the lash lines and lip seam.
  // Extra rings near those two openings keep the mouth corners soft.
  for (let row = 0; row < 4; row++) {
    const upper = row === 3,
      lower = row === 0
    skin.panel(cols, [33, 48, 31, 39][row], (u, v) => {
      const x = (u * 2 - 1) * 68
      const { top, bottom } = orbit(x)
      const m = lipLine(x)
      const ranges = [
        [1565 + 0.0106 * x * x, m],
        [m, 1635],
        [1635, bottom],
        [top, 1720],
      ]
      const [a, b] = ranges[row]
      const t = upper || row === 1 ? v ** 1.45 : 1 - (1 - v) ** 1.45
      const y = a + (b - a) * t
      const z = read(x, y)
      return skin.vertex(
        x,
        y,
        z,
        (75 + x) / 150,
        (1730 - y) / 180,
        shapes(x, y, z, lower, upper),
        abs(y - m) < 6 && abs(x) < 27 ? 1 : 0
      )
    })
  }
  // A tiny raised waterline and individual tapered lashes. Lash roots are
  // evaluated with the same relative targets as the adjacent lid margin.
  for (const s of [-1, 1]) {
    for (const top of [true, false]) {
      lashes.panel(
        72,
        3,
        (u, v) => {
          const x = s * (21 + 33 * u),
            e = orbit(x),
            y = top ? e.top : e.bottom,
            z = read(x, y)
          const w = (top ? 0.84 + 1.48 * u : 0.21) * e.edge
          return lashes.vertex(
            x,
            y + (top ? 1 : -1) * (v - 0.22) * w,
            z + 0.26 + sin(v * PI) * 0.24,
            0,
            0,
            shapes(x, y, z, false, top)
          )
        },
        s < 0 === top
      )
    }
    for (let k = 0; k < 52; k++) {
      const u = 0.098 + k * 0.0169 + 0.003 * sin(k * 34)
      const x = s * (21 + 33 * u),
        e = orbit(x),
        y = e.top,
        z = read(x, y)
      const size = (2.3 + 4.2 * u + 0.82 * sin(k * 1.94)) * e.edge ** 0.58
      const a = shapes(x, y, z, false, true)
      lashes.panel(1, 4, (f, t) => {
        const d = a.slice()
        d[5] = [0, a[5][1] - size * t * 1.29, a[5][2]]
        return lashes.vertex(
          x +
            s * (size * t * (u * 0.58 + 0.18) + 0.43 * t * sin(k * 11.5)) +
            (f - 0.5) * 0.234 * (1 - t * 0.952),
          y + 0.12 + size * t * (0.31 + 0.54 * t),
          z + 0.17 + t * size * (1.02 - 0.38 * t),
          0,
          0,
          d
        )
      })
    }
  }
  // Recessed mouth: side walls follow the lip borders; the centre recedes
  // into the opening. Shade the upper teeth relative to the fixed maxilla.
  cavity.panel(
    88,
    18,
    (u, v) => {
      const x = 50 * (u - 0.5),
        y = lipLine(x),
        z = read(x, y)
      const A = mouth(x, y, z, false),
        B = mouth(x, y, z, true)
      const d = A.map((a, i) => a.map((value, c) => value + (B[i][c] - value) * v))
      d[2][2] -= sin(v * PI) * 3.25
      return cavity.vertex(x, y + (0.5 - v) * 1.45, z - 0.29 - sin(v * PI) * 0.62, u, v, d)
    },
    true
  )
  const points = [],
    uv = [],
    region = [],
    faces = []
  for (const s of [-1, 1]) {
    for (let j = 0; j <= 20; j++)
      for (let i = 0; i <= 60; i++) {
        const u = i / 60,
          v = j / 20,
          x = s * (20 + 35 * u),
          e = orbit(x)
        const y = e.top + 2.4 - (e.top - e.bottom + 4.8) * v
        const z = globe(x, y)
        const n = points.length / 3
        points.push(x * 0.001, (y - 1667) * 0.001, (z - 25) * 0.001)
        uv.push(u, (e.top - y) / Math.max(0.5, e.top - e.bottom))
        region.push((x - s * 36.15) * 4.49, (1670.15 - y) * 4.61)
        if (i && j) faces.push(n - 62, n - 1, n, n, n - 61, n - 62)
      }
  }
  const eye = new T.BufferGeometry()
  for (const [name, array, w] of [
    ['position', points, 3],
    ['uv', uv, 2],
    ['region', region, 2],
  ])
    eye.setAttribute(name, new T.Float32BufferAttribute(array, w))
  eye.setIndex(faces)
  return { skin: skin.build(), lashes: lashes.build(), cavity: cavity.build(), eye }
}
