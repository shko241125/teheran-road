import * as T from 'three'
import { fairSections } from './gt-shell.js'
const { sin, cos, PI, abs, min, max } = Math
const paint = 1,
  glass = 2,
  metal = 3,
  led = 4,
  stop = 5
const white = 0xffffff,
  ink = 0x161523,
  rim = 0xa8adbb
const mix = (a, b, t) => a + (b - a) * t
const curve = (a, b, t) => {
  const u = max(0, min(1, (t - a) / (b - a)))
  return u * u * (3 - 2 * u)
}
const sweep = (n, point) => Array.from({ length: n + 1 }, (_, i) => point(i / n, i))
// Rows run from the front to the back. Samples in each row climb from
// the sill to the roof centre. Keep common indices for smooth normals.
function grid(rows, flip) {
  const width = rows[0].length,
    height = rows.length,
    positions = new Float32Array(width * height * 3),
    indices = []
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const a = i + j * width
      positions.set(rows[j][i], a * 3)
      if (i && j) {
        const b = a - 1,
          c = a - width,
          d = c - 1
        if (flip) indices.push(d, b, a, d, a, c)
        else indices.push(d, c, a, d, a, b)
      }
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(positions, 3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
const ball = new T.SphereGeometry(1, 10, 6)
export function fleetBody(model, detail, part, b) {
  const van = model === 'van',
    agent = model === 'retriever',
    taxi = model === 'taxi',
    high = agent || model === 'estate',
    hatch = high || van
  const roof = van ? 1.983 : high ? 1.593 : 1.446
  const axle = van ? 1.39 : 1.356
  const nose = -2.285,
    end = 2.279
  const lead = van ? 0.969 : 0.752,
    rear = van ? 1.047 : high ? 0.98 : 0.928
  // Breadth, shoulder, centre deck, rocker. The arch returns stop short
  // of the rotating tyre. Short overhangs preserve the driving envelope.
  const section = fairSections([
    [nose, 0.801, lead - 0.046, lead, 0.212],
    [-2.224, 0.874, lead + 0.006, lead + 0.048, 0.181],
    [-2.055, 0.908, lead + 0.056, lead + 0.081, 0.167],
    [-1.72, 0.935, 0.87, 0.846, 0.159],
    [-1.37, 0.941, 0.895, 0.868, 0.153],
    [-0.91, 0.922, 0.898, 0.897, 0.144],
    [-0.31, 0.91, 0.913, 0.932, 0.142],
    [0.42, 0.92, 0.936, 0.95, 0.143],
    [1.02, 0.943, 0.976, 0.962, 0.151],
    [1.38, 0.951, 1.004, 0.977, 0.16],
    [1.84, 0.932, rear + 0.064, rear + 0.064, 0.181],
    [2.095, 0.916, rear + 0.036, rear + 0.04, 0.204],
    [2.21, 0.893, rear - 0.002, rear + 0.027, 0.222],
    [end, 0.842, rear - 0.068, rear, 0.252],
  ])
  const skew = (x, y, z) =>
    z -
    Math.sign(z) *
      curve(1.82, 2.28, abs(z)) *
      (0.13 * x * x +
        0.089 * x ** 6 +
        0.069 * curve(0.368, 0.18, y) +
        0.047 * curve(z < 0 ? 0.591 : 0.767, z < 0 ? 0.777 : 1.01, y))
  const panel = (rows, colour = white, code = paint, flip = false) => part(grid(rows, flip), colour, code)
  const levels = [[nose], [-2.224], [-2.055]]
  for (const k of [-axle, axle]) {
    const n = detail ? 14 : 7
    const arch = sweep(n, (t) => [k - 0.409 * cos(PI * t), 0.345 + 0.413 * sin(PI * t)])
    levels.push([k - 0.413], ...arch, [k + 0.413])
    if (k < 0) levels.push(...(detail ? [[-0.84], [-0.41], [0], [0.54], [0.86]] : [[0]]))
  }
  levels.push([2.095], [2.21], [end])
  for (const side of [1, -1]) {
    const wall = [],
      recess = [],
      liner = []
    for (const [z, cut] of levels) {
      const [w, h, deck, floor] = section(z),
        base = cut || floor
      const lift = van ? 0.051 : 0
      const p = (x, y) => [x * side, y, skew(x, y, z)]
      const y = h + lift
      const x = w - (cut ? 0.006 : 0.049)
      const shoulder = y - 0.09
      const row = [p(x, base)]
      if (detail) {
        row.push(
          p(x + 0.007, base + 0.013),
          p(w - (cut ? 0.012 : 0.02), mix(base, shoulder, 0.24)),
          p(w - 0.005, mix(base, shoulder, 0.73))
        )
      }
      row.push(p(w, shoulder), p(w - 0.012, y - 0.037), p(w - 0.047, y - 0.012))
      if (detail) row.push(p(0.826, y + 0.001), p(0.691, mix(y, deck + lift, 0.62)))
      row.push(p(0.446, deck + lift + 0.008), p(0, deck + lift + 0.014))
      wall.push(row)
      recess.push([p(0.48, base - 0.01), p(x, base)])
      liner.push([p(0.48, floor - 0.01), p(0.48, Math.max(base + 0.002, floor + 0.009))])
    }
    panel(wall, white, paint, side < 0)
    panel(recess, ink, 0, side < 0)
    panel(liner, 0x10101a, 0, side < 0)
    if (detail) b(side * 0.895, 0.168, 0, 0.033, 0.062, 1.87, ink)
  }
  b(0, 0.193, 0, 0.949, 0.078, 4.129, ink)
  // The outer corner of the windscreen sweeps back at the scuttle.
  // Both panes, headers and side windows meet the same roof curve.
  const crown = van
    ? [
        [-1.89, 0.913, 0.77, 0.113],
        [-1.72, 1.208, 0.762, 0.107],
        [-1.27, 1.785, 0.744, 0.092],
        [-1.051, 1.928, 0.73, 0.061],
        [-0.756, 1.971, 0.731, 0.044],
        [0.32, roof, 0.759, 0],
        [1.65, 1.964, 0.767, -0.05],
        [1.963, 1.913, 0.764, -0.06],
        [2.085, 1.777, 0.78, -0.067],
        [2.144, 1.566, 0.786, -0.069],
        [2.198, 1.022, 0.801, -0.081],
      ]
    : high
      ? [
          [-1.276, 0.848, 0.795, 0.165],
          [-1.042, 1.045, 0.752, 0.139],
          [-0.651, 1.347, 0.699, 0.1],
          [-0.37, 1.504, 0.678, 0.068],
          [-0.057, 1.576, 0.68, 0.022],
          [0.471, roof, 0.693, -0.009],
          [1.152, 1.564, 0.703, -0.032],
          [1.625, 1.495, 0.708, -0.094],
          [1.885, 1.323, 0.731, -0.134],
          [2.092, 0.985, 0.762, -0.142],
        ]
      : [
          [-1.276, 0.848, 0.793, 0.17],
          [-1.041, 1.03, 0.737, 0.142],
          [-0.692, 1.254, 0.68, 0.104],
          [-0.419, 1.377, 0.657, 0.055],
          [-0.146, 1.429, 0.646, 0.032],
          [0.238, roof, 0.642, 0.003],
          [0.601, 1.422, 0.641, -0.026],
          [0.982, 1.337, 0.624, -0.081],
          [1.444, 1.159, 0.6, -0.139],
          [1.943, 0.952, 0.626, -0.175],
        ]
  const top = fairSections(crown)
  const windowColor =
    (Math.round(roof * 100) << 16) |
    (Math.round((van ? 0.94 : 0.829) * 100) << 8) |
    (van ? 192 : high ? 96 : 0)
  const aPost = van ? -1.027 : -0.348,
    cPost = van ? 1.911 : high ? 1.654 : 0.85
  const points = [crown[0][0], aPost, cPost, crown.at(-1)[0]]
  for (const sign of [1, -1]) {
    for (let span = 0; span < 3; span++) {
      const topRows = [],
        edge = [],
        sideRows = [],
        seal = [],
        pillar = [],
        belt = []
      const count = detail ? [8, 11, 8][span] : [4, 5, 4][span]
      for (let j = 0; j <= count; j++) {
        const z = mix(points[span], points[span + 1], j / count)
        const [hc, w, shift] = top(z)
        const spine = (u) => [sign * w * u, hc - 0.041 * u * u - 0.016 * u ** 10, z + shift * u * u]
        const [x, roofEdge, k] = spine(1)
        const [width, h] = section(k)
        const waist = h + (van ? 0.046 : -0.006)
        const side = (t, eps = 0) => [
          sign * (mix(width - 0.085, w, t) + 0.021 * sin(t * PI) + eps),
          mix(waist, roofEdge, t),
          k,
        ]
        const row = sweep(detail ? 7 : 4, (t) => spine(0.94 * (1 - t)))
        topRows.push(row)
        edge.push([spine(1), spine(0.94)])
        sideRows.push([side(0), side(0.41), side(0.883), side(1)])
        if (detail) {
          seal.push([side(0.924, 0.004), side(1, 0.004)])
          belt.push([side(-0.014, 0.006), side(0.036, 0.006)])
          pillar.push([side(0.826, 0.003), side(0.929, 0.004)])
        }
      }
      panel(topRows, span === 1 ? white : windowColor, span === 1 ? paint : glass, sign < 0)
      panel(edge, white, paint, sign < 0)
      panel(sideRows, windowColor + 32, glass, sign < 0)
      if (detail) {
        panel(seal, white, paint, sign < 0)
        panel(belt, rim, metal, sign < 0)
        panel(pillar, ink, 0, sign < 0)
      }
    }
    if (!detail) continue
    const mirror = van ? -1.36 : -0.785
    b(sign * 0.884, van ? 1.106 : 0.972, mirror, 0.207, 0.046, 0.129, ink, 0, 0.2)
    part(ball, white, paint, sign * 0.985, van ? 1.184 : 1.012, mirror, 0.117, 0.066, 0.115)
    part(ball, rim, metal, sign * 0.985, van ? 1.192 : 1.018, mirror + 0.078, 0.103, 0.047, 0.044)
    for (const z of van ? [-0.585, 0.688] : [0.015, 1.033]) {
      const [width, h] = section(z)
      part(ball, rim, metal, sign * width, h - 0.15, z, 0.016, 0.022, 0.141)
    }
    if (high && !agent) b(sign * 0.581, 1.551, 0.626, 0.046, 0.061, 1.646, ink, 0, 0.023)
  }
  // Lamp bezels, grilles and light guides follow the bumper in plan.
  for (const s of [-1, 1]) {
    const z = s < 0 ? nose : end
    const [w, h, t, low] = section(z)
    const dest = (x, y, d = 0) => [x, y, skew(x, y, z) + s * d]
    const m = detail ? 12 : 6
    const rows = sweep(7, (v) =>
      sweep(m, (u) => {
        const x = (2 * u - 1) * (w - 0.026 * curve(0.238, 0, v))
        return dest(x, mix(low - 0.008, t + 0.011 - 0.065 * (x / w) ** 6, v))
      })
    )
    panel(rows, white, paint, s < 0)
    const stripe = (lo, hi, bottom, height, d, c, code = 0, bend = 0, taper = 0, n = detail ? 5 : 2) => {
      panel(
        [0, 1].map((v) =>
          sweep(n, (t) => {
            const x = mix(lo, hi, t)
            const y = bottom + bend * t * t + height * (v - 0.5) * (1 - taper * t * t)
            return dest(x, y, d)
          })
        ),
        c,
        code,
        s * (hi - lo) < 0
      )
    }
    const lampZ = (s < 0 ? lead : rear) - 0.138
    if (detail) {
      stripe(-0.786, 0.786, s < 0 ? 0.271 : 0.312, 0.078, 0.026, 0x262432, 0, 0, 0, 18)
      stripe(-0.762, 0.762, s < 0 ? 0.258 : 0.296, 0.014, 0.034, 0x757888, metal, 0, 0, 18)
      if (s > 0) {
        stripe(-0.341, 0.341, 0.547, 0.203, 0.016, 0x312536, 0, 0, 0, 8)
        stripe(-0.358, 0.358, 0.653, 0.028, 0.021, rim, metal, 0, 0, 8)
        stripe(-0.188, 0.188, 0.703, 0.028, 0.015, 0x231827, 0, 0, 0, 6)
      }
    }
    for (const sign of [-1, 1]) {
      const front = s < 0
      stripe(0, 0.799 * sign, 0.298, 0.122, 0.015, ink, 0, 0.052, 0.128)
      stripe(0.447 * sign, 0.773 * sign, lampZ - 0.088, 0.032, 0.035, 0x453948, metal, 0.031, 0.519)
      if (detail) {
        stripe(0.59 * sign, 0.757 * sign, 0.407, 0.191, 0.012, ink, 0, 0.003, 0.476)
        stripe(0.636 * sign, 0.75 * sign, 0.339, 0.015, 0.021, 0xd7bfa6, front ? led : 0, 0.018, 0.62)
        stripe(0.542 * sign, 0.651 * sign, 0.385, 0.115, 0.022, 0x858aa1, metal, 0.069, 0.94)
      }
      stripe(0.414 * sign, 0.827 * sign, lampZ, 0.149, 0.02, front ? 0x212534 : 0x4a101c, 0, 0.046, 0.53)
      stripe(
        0.466 * sign,
        0.811 * sign,
        lampZ + 0.038,
        0.023,
        0.031,
        front ? 0xe7f6ff : 0xf52232,
        front ? led : stop,
        0.041,
        0.448
      )
      stripe(
        0.563 * sign,
        0.786 * sign,
        lampZ - 0.015,
        0.036,
        0.03,
        front ? 0xc8d7ff : 0xe92235,
        front ? led : stop,
        0.02,
        0.42
      )
      if (detail)
        stripe(0.721 * sign, 0.791 * sign, lampZ - 0.026, 0.021, 0.041, 0x57362b, sign < 0 ? 6 : 7, 0.017)
      if (front) {
        stripe(0, 0.502 * sign, 0.498, 0.334, 0.02, ink, 0, 0.056, 0.431)
        stripe(0, 0.485 * sign, 0.659, 0.025, 0.027, 0x6d6876, metal, -0.016, 0.012)
        if (detail) stripe(0, 0.45 * sign, 0.595, 0.024, 0.027, 0x4d5363, metal, -0.005, 0.058)
        if (detail)
          for (let k = 0; k < 3; k++)
            stripe(0.277 * sign, 0.486 * sign, 0.392 + k * 0.062, 0.014, 0.029, rim, metal, 0.023)
      } else {
        stripe(0, 0.481 * sign, lampZ + 0.025, 0.029, 0.025, 0xdb2b34, stop, 0.016)
        stripe(0.539 * sign, 0.71 * sign, 0.323, 0.031, 0.022, 0xc73435, stop, 0.031)
      }
    }
    b(0, s < 0 ? 0.446 : 0.547, z + s * 0.039, 0.518, 0.145, 0.022, ink)
    b(0, s < 0 ? 0.446 : 0.547, z + s * 0.051, 0.49, 0.121, 0.009, taxi ? 0xffcb33 : 0xf3f1e6, led)
    if (detail)
      for (let i = -3; i <= 3; i++)
        b(
          0.058 * i,
          (s < 0 ? 0.446 : 0.547) + 0.004 * (i % 2),
          z + s * 0.059,
          i === 0 || i === 2 ? 0.017 : 0.031,
          0.07 - 0.009 * (i % 2),
          0.008,
          ink
        )
  }
  return roof
}
