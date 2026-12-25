import { patch, cord, run } from './coachwork.js'
import { gtCorners } from './gt-shell.js'
import * as T from 'three'

const mix = (a, b, t) => a + (b - a) * t
const { cos, sin, PI, abs, max, min, sqrt } = Math
export const ink = 0x0a1018
export const graphite = new T.MeshPhongMaterial({
  color: 0x141924,
  specular: 0x454f59,
  shininess: 41,
  side: T.DoubleSide,
})
export const dark = new T.MeshPhongMaterial({
  color: 0x070a0f,
  specular: 0x0e1521,
  shininess: 22,
  side: T.DoubleSide,
})
export const alloy = new T.MeshPhongMaterial({
  color: 0x858f9b,
  specular: 0xfaffff,
  shininess: 88,
  side: T.DoubleSide,
})
export const lens = new T.MeshPhongMaterial({
  color: 0x0d1725,
  specular: 0x9bb1c2,
  shininess: 86,
  side: T.DoubleSide,
})
export const milled = new T.MeshPhongMaterial({
  color: 0x293039,
  specular: 0x818998,
  shininess: 54,
  side: T.DoubleSide,
})

// Follow the sloping surface over the front wheel, including the roll
// where the top panel turns down into the side skin.
export function deck(chart, x, z, d = 0) {
  const q = chart.sample(z)
  const t = min(1, max(0, (abs(x) - q.crest) / (q.faceX(q.belt) - q.crest)))
  const y = q.belt + (q.deck(x) - q.belt) * sqrt(1 - t * t)
  return gtCorners([x, y + d, z])
}
export { fascia } from './gt-sections.js'

// A section with flat centre and rounded lips, each row following its
// own height and plan curve. v=-1 at lower edge, v=1 at upper edge.
export function band(g, mat, point, segments = 48, rings = 6, flip = false) {
  return patch(g, mat, segments, rings, (u, v) => point(2 * u - 1, 2 * v - 1), flip)
}

export function flank(g, chart, paint, s) {
  const side = (z, t, d = 0.0028) => {
    const q = chart.sample(z),
      y = q.floor + (q.belt - q.floor) * t
    return [s * (q.faceX(y) + d), y, z]
  }
  const line = (edge, torque, bottom) => {
    const points = run(0, 1, 30, (u) =>
      side(bottom + (edge - bottom) * (u * u * (3 - 2 * u)) + torque * sin(PI * u), 0.126 + 0.874 * u)
    )
    const q = chart.sample(edge)
    for (let i = 1; i <= 12; i++) {
      const [x, y] = q.profile(1 + i / 12)
      points.push([s * (x + 0.0035), y + 0.0024, edge])
    }
    cord(g, points, 0.0034, ink, 49, 5)
  }
  line(-1.011, -0.019, -0.948)
  line(0.609, 0.041, 0.334)
  cord(
    g,
    run(-0.948, 0.334, 40, (z) => side(z, 0.122)),
    0.004,
    ink,
    45,
    5
  )
  // Recessed handle and the slim lower rocker.
  for (const [d, w, h, mat] of [
    [0.004, 0.108, 0.026, dark],
    [0.009, 0.094, 0.016, paint],
  ]) {
    patch(
      g,
      mat,
      28,
      5,
      (u, v) => {
        const a = 2 * u - 1
        return side(0.435 + w * a, 0.877 + h * (2 * v - 1) * sqrt(max(0, 1 - a ** 8)), d)
      },
      s < 0
    )
  }
  // Close the rocker against the floor and taper it up at both arches.
  const sill = (u, v) => {
    const z = -1.044 + 2.063 * u
    const rise = 0.022 + u ** 6 * 0.066 + 0.022 * (1 - u) ** 4
    const base = side(z, 0.012, -0.011)
    const pos = side(z, 0.057 + 0.155 * u ** 6, -0.012)
    return [mix(base[0], pos[0], v) + s * 0.045 * sin(PI * v), mix(base[1], pos[1] + rise * 0.24, v), z]
  }
  patch(g, graphite, 60, 6, (u, v) => sill(u, 0.434 * v), s < 0)
  patch(g, paint, 60, 8, (u, v) => sill(u, 0.434 + 0.566 * v), s < 0)
  cord(
    g,
    run(0, 1, 57, (t) => sill(t, 0.426)),
    0.0051,
    milled,
    58
  )

  // A narrow brake duct reshapes the trailing end of the door. The
  // colour surfaces turn into a black return around the intake.
  const vent = (u, v, d) => {
    const k = 2 * v - 1
    const z = 0.712 + 0.157 * k + 0.063 * sin(PI * v)
    const w = 0.107 * sqrt(max(0, 1 - k ** 4)) * (0.74 + 0.26 * v)
    return side(z + u * w, 0.235 + 0.577 * v, d)
  }
  band(g, dark, (u, k) => vent(u, 0.5 + 0.5 * k, 0.005), 13, 26, s < 0)
  patch(g, graphite, 5, 22, (u, v) => vent(-0.976 + 0.264 * u, v, 0.007 + 0.013 * (1 - u)), s < 0)
  patch(
    g,
    paint,
    10,
    24,
    (u, v) => vent(0.7 + 0.561 * u, v, 0.001 + (0.016 + 0.009 * sin(PI * u)) * sin(PI * v)),
    s < 0
  )
  cord(
    g,
    run(0.016, 0.962, 28, (v) => vent(-0.971, v, 0.021)),
    0.0047,
    milled,
    28
  )
  cord(
    g,
    run(0.176, 0.915, 21, (v) => vent(0.342, v, 0.009)),
    0.0038,
    graphite,
    24,
    5
  )
  // Taper the shut line into the headlamp and shoulder.
  cord(
    g,
    run(0, 1, 40, (t) =>
      deck(chart, s * (0.424 + 0.281 * t + 0.038 * sin(t * PI)), -2.293 + 1.185 * t, 0.004)
    ),
    0.0035,
    ink,
    43,
    5
  )
  cord(
    g,
    run(0, 1, 31, (t) => deck(chart, s * (0.711 - 0.127 * t), 1.34 + 0.738 * t, 0.0037)),
    0.0034,
    ink,
    35,
    5
  )
}
