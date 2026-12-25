import * as T from 'three'
import { fastback } from './fastback.js'
import { spline } from './chassis.js'
import { patch, cord, run } from './coachwork.js'
import { mesh, box, bar, material } from './models.js'
import { fitBlades } from './greenhouse.js'
import { coachFinish } from './finish.js'

const { cos, sin, PI, abs } = Math
const mix = (a, b, u) => a + (b - a) * u
const seal = new T.MeshPhongMaterial({ color: 0x101520, specular: 0x333843, side: T.DoubleSide })
// Roof spine with changing transverse crown. The cowl and backlight have
// independently swept corners rather than a trapezoidal greenhouse.
const dims = [
  [-0.968, 0.845, 0.747, -0.041, 0.176],
  [-0.836, 0.942, 0.736, 0.016, 0.167],
  [-0.536, 1.096, 0.688, 0.047, 0.129],
  [-0.221, 1.237, 0.64, 0.052, 0.089],
  [-0.13, 1.266, 0.639, 0.053, 0.074],
  [0.012, 1.288, 0.637, 0.051, 0.038],
  [0.192, fastback.height, 0.632, 0.05, 0.015],
  [0.435, 1.289, 0.617, 0.053, -0.008],
  [0.715, 1.253, 0.595, 0.056, -0.038],
  [0.94, 1.203, 0.571, 0.058, -0.059],
  [1.213, 1.127, 0.541, 0.049, -0.074],
  [1.455, 1.048, 0.516, 0.032, -0.071],
  [1.66, 0.966, 0.484, -0.006, -0.053],
]
const first = dims[0][0],
  last = dims.at(-1)[0]
const bow = -0.194,
  aft = 0.72
export function touringGlass(g, chart, paint) {
  const glass = coachFinish(0x102133, true)
  const pane = (rear, u, v) => spine(u, mix(rear ? last : first, rear ? aft : bow, v))
  const spine = (u, z) => {
    const [h, w, curve, lead] = spline(dims, z)
    const x = w * u,
      l = z + lead * u * u
    const y = h - curve * u * u
    const t = z < -0.893 ? (-z - 0.893) / 0.075 : z > 1.562 ? (z - 1.562) / 0.098 : 0
    return [x, t > 0 ? mix(y, chart.sample(l).deck(x) + 0.004, t) : y, l]
  }
  function side(s, z, v, d = 0) {
    const [x, y, k] = spine(s, z)
    const waist = 0.749 + 0.026 * Math.sin(((z - first) / (last - first)) * Math.PI)
    const bottom = chart.sample(k).deck(waist)
    const arch = Math.sin(v * PI) * Math.min(1, Math.max(0, y - bottom) * 6)
    return [
      s * (mix(waist, Math.abs(x), v) + 0.018 * arch + d),
      mix(bottom - 0.005, y, v) + arch * 0.003,
      k,
    ]
  }
  const edge = (v) => 1.095 + 0.094 * Math.sin(v * PI) - 0.072 * v
  for (const s of [-1, 1]) {
    // Drop glass and the pointed quarter light, framed by a separate C pillar.
    const lateral = (u, v, d = 0) => side(s, mix(first, edge(v), u), v, d)
    patch(g, glass, 51, 12, (u, v) => lateral(u, v), s > 0)
    patch(g, paint, 25, 16, (u, v) => side(s, mix(edge(v), last, u), v), s > 0)
    const front = (v) => -0.052 * v + 0.57
    patch(g, seal, 5, 10, (u, v) => side(s, front(v) + (u - 0.5) * 0.045, v, 0.006), s > 0)
    for (const [from, to, r, c] of [
      [first, bow, 0.032, paint],
      [bow, 1.081, 0.029, paint],
      [1.02, last, 0.035, paint],
    ]) {
      const border = run(from, to, 26, (z) => spine(s, z))
      cord(g, border, r, c, 32, 8)
    }
    cord(
      g,
      run(first, bow, 19, (z) => side(s, z, 0.946, 0.009)),
      0.014,
      seal,
      23
    )
    cord(
      g,
      run(bow, 1.027, 26, (z) => side(s, z, 0.935, 0.009)),
      0.014,
      seal,
      29
    )
    cord(
      g,
      run(0, 1, 12, (v) => side(s, edge(v), v, 0.007)),
      0.023,
      paint,
      18,
      8
    )
    cord(
      g,
      run(0, 1, 12, (v) => side(s, edge(v) - 0.034, v, 0.01)),
      0.014,
      seal,
      16
    )
    const line = run(first, 1.095, 38, (z) => side(s, z, 0, 0.004))
    cord(g, line, 0.018, seal, 46)
    cord(
      g,
      line.map(([x, y, z]) => [x + s * 0.011, y + 0.006, z]),
      0.0045,
      0x87959a,
      43
    )
    cord(
      g,
      run(1.073, last, 16, (z) => side(s, z, 0)),
      0.018,
      paint,
      26
    )
    // Pillar rises off the rear haunch and narrows the quarter glass.
    patch(
      g,
      paint,
      8,
      28,
      (u, v) => side(s, mix(0.66, 1.1, v), 1 - u * (0.082 + 0.338 * v ** 2), 0.012),
      s < 0
    )
    const arc = run(0.636, 1.102, 18, (z, t) => side(s, z, 0.927 - 0.345 * t * t, 0.013))
    cord(g, arc, 0.013, seal, 20)
    cord(
      g,
      arc.map(([x, y, z]) => [x, y + 0.015, z]),
      0.019,
      paint,
      20
    )
  }
  for (const rear of [false, true]) {
    patch(g, glass, 36, 21, (x, v) => pane(rear, 2 * x - 1, v), rear)
    for (const v of [0, 1]) {
      const line = run(-1, 1, 30, (u) => pane(rear, u, v))
      cord(g, line, v ? 0.017 : 0.014, seal, 36)
      if (v)
        cord(
          g,
          line.map(([x, y, z]) => [x, y + 0.007, z + (rear ? -0.014 : 0.014)]),
          0.016,
          paint,
          36
        )
    }
    if (rear) {
      for (let k = 0; k < 9; k++) {
        const line = run(-0.972, 0.972, 18, (u) => pane(true, u, 0.097 + k * 0.091))
        cord(
          g,
          line.map(([x, y, z]) => [x, y + 0.001, z]),
          0.00125,
          0x54403b,
          18,
          3
        )
      }
    }
  }
  const roof = (u, v) => spine(u * 2 - 1, mix(bow, aft, v))
  patch(g, paint, 34, 31, roof)
  patch(
    g,
    seal,
    23,
    16,
    (u, v) => {
      const a = roof(u, v)
      a[1] -= 0.013
      return a
    },
    true
  )
  // Compact rounded mirror shells. A separate plane holds each live view.
  const mirrors = []
  for (const s of [-1, 1]) {
    const w = 0.207,
      mid = fastback.mirrors * 0.5 - w / 2,
      y = 0.926,
      z = -0.495
    bar(g, [s * 0.784, y - 0.07, z + 0.018], [s * (mid - 0.035), y - 0.024, z], 0.023, seal)
    bar(g, [s * 0.781, y - 0.048, z - 0.022], [s * (mid - 0.013), y, z - 0.035], 0.014, 0x343a42)
    const shape = (u, v) => {
      const a = (u - 0.5) * Math.PI
      const b = (v - 0.5) * Math.PI
      return [
        s * (mid + 0.5 * w * sin(a)),
        y + 0.068 * sin(b) * cos(a) + 0.012 * sin(a),
        z + 0.036 - 0.147 * cos(b) * cos(a),
      ]
    }
    patch(g, seal, 24, 10, (u, v) => shape(u, v * 0.55), s < 0)
    patch(g, paint, 24, 12, (u, v) => shape(u, 0.55 + v * 0.45), s < 0)
    box(g, s * mid, y, z + 0.033, w - 0.006, 0.102, 0.043, seal, 0.02).rotation.z = s * 0.105
    const pane = new T.PlaneGeometry(0.168, 0.069),
      uv = pane.attributes.uv
    for (let k = 0; k < uv.count; k++) uv.setX(k, 1 - (s > 0 ? 0.44 : 0) - uv.getX(k) * 0.56)
    const backing = material(0x5d7589)
    const surface = mesh(g, pane, backing, s * mid, y + 0.002, z + 0.055)
    surface.rotation.z = s * 0.105
    surface.userData.keep = true
    surface.name = 'side view'
    mirrors.push({ pane: surface, backing })
  }
  return fitBlades(g, glass, pane, mirrors)
}
