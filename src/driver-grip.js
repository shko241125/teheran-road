import * as T from 'three'
import { parts, section, cloth, taper } from './cloth-parts.js'

const { sin, cos, PI } = Math,
  tau = 2 * PI
const dark = 0x11151d
const bell = (x) => Math.exp(-x * x)
export const accent = [0xfa8b37, 0x5addbf, 0x81cfe9]

// All dimensions are mm in the rotating wheel frame. The bottom arc
// flattens for knee clearance. Thicker bolsters meet the thumb webs.
export function gripSection(a, id = 0) {
  const right = cos(a),
    up = sin(a),
    crown = bell((up - 0.48) / 0.176)
  const low = Math.max(0, -up - 0.63) / 0.37
  const grip = bell(up / 0.54)
  const radius = [161, 167, 163][id]
  const rx = radius - 1.85 * crown
  return [
    rx * right,
    (radius - (id === 1 ? 4 : 12) * low * low) * up,
    18 + grip + 3.28 * crown,
    17.5 + 1.6 * grip + 2.53 * crown,
  ]
}
const hide = 0x242937,
  welt = 0x49556b,
  shadow = 0x171922
export function gripHand(s, id) {
  const p = parts(s),
    tone = accent[id]
  const center = gripSection(0, id)[0]
  const palm = [
    [0, 173, -28, 106, 25, 29],
    [1, 172, -25, 83, 31, 29],
    [2, 171, -20, 65, 34, 30],
    [3, 169, -10, 51, 38, 27],
    [4, 171, -6, 40, 39, 20],
    [5, 178, -4, 32, 37, 15],
    [6, 182, -2, 28, 32, 12],
    [7, 185, -2, 26, 9, 0.4],
  ]
  function back(t, a, lift = 0) {
    const [x, y, z, w, h] = section(palm, 7 * t)
    const dx = taper(cos(a), 0.8),
      dy = taper(sin(a), 0.82)
    const edge = lift + 0.48 * sin(1.23 * z + 4 * a) + 0.29 * sin(z + 2 * a)
    return [
      center + x - 161 + dx * (h + edge),
      y + dy * (w + edge),
      z + 4 * dx - 5.8 * dy,
      0.83 + 0.17 * dx,
    ]
  }
  p.grid(
    28,
    29,
    (u, v) => back(v, tau * u),
    (u, v) => (v < 0.172 ? dark : v < 0.354 ? shadow : hide),
    { loop: true, flip: true }
  )
  // Curved knuckle guards and diagonal gussets across the metacarpals.
  for (let i = 0; i < 4; i++) {
    p.grid(
      9,
      10,
      (u, v) => {
        const edge = sin(PI * v) * sin(PI * u)
        return back(
          0.286 + 0.474 * v,
          (1.5 - i) * 0.51 + (u - 0.5) * (0.27 + 0.18 * v),
          0.86 + 3.9 * edge ** 0.53
        )
      },
      (u, v) => (v < 0.123 || v > 0.946 ? shadow : 0x384051)
    )
    const stitch = Array.from({ length: 8 }, (_, k) =>
      back(0.32 + (0.4 * k) / 7, (1.5 - i) * 0.51 - 0.19, 1.05)
    )
    p.cord(stitch, 0.63, welt, 10, 4)
  }
  p.grid(
    30,
    9,
    (u, t) => {
      const a = tau * u
      return back(0.075 + 0.137 * t + 0.018 * sin(a), a, 1.3 + 2.1 * sin(PI * t) ** 0.31)
    },
    (u, v) => (v > 0.28 && v < 0.44 ? tone : 0x2c3140),
    { loop: true, flip: true }
  )
  // Four independently tapered digits curl about the actual local radius
  // of the rim. Compute their section in the outward and depth directions.
  const digitStart = p.count
  for (const [i, diameter] of [19.4, 20.3, 18.4, 16.7].entries()) {
    const y = [30, 9, -11, -30][i]
    const a0 = Math.asin(y / (center - 1))
    const sweep = [3.41, 3.59, 3.36, 3.18][i]
    const pad = (a, t, lift = 0) => {
      const theta = 1.272 - t * sweep
      const spread = (1.5 - i) * 0.011 * t
      const ang = a0 + spread
      const [cx, cy, r, d] = gripSection(ang, id)
      const taperEnd = Math.sqrt(Math.max(0.0006, 1 - (Math.max(0, t - 0.854) / 0.146) ** 2))
      const width =
        diameter *
        0.5 *
        (1.04 - 0.167 * t + 0.063 * bell((t - 0.36) / 0.08) + 0.069 * bell((t - 0.696) / 0.085)) *
        taperEnd
      const thick = width + lift
      const depth = cos(a) * thick
      const side = sin(a) * thick
      const ring = width + depth + 0.19 + (0.91 + sin(a * 2) * 0.36) * bell((t - 0.5) / 0.19)
      const dr = (r + ring) * cos(theta)
      const dz = (d + ring) * sin(theta)
      return [
        cx + dr * cos(ang) - side * sin(ang),
        cy + dr * sin(ang) + side * cos(ang),
        dz,
        0.776 + 0.22 * cos(a),
      ]
    }
    p.grid(
      16,
      24,
      (u, t) => pad(tau * u, t),
      (u, v) => (v > 0.71 || cos(u * tau) < -0.1 ? shadow : hide),
      { loop: true }
    )
    for (const v of [0.314, 0.625]) {
      const path = Array.from({ length: 10 }, (_, j) =>
        pad(-1.27 + j * 0.28, v + 0.012 * sin(j * 0.8), 0.66)
      )
      p.cord(path, 0.55, welt, 10, 4)
    }
    p.cord(
      Array.from({ length: 10 }, (_, j) => pad(-1.22, 0.11 + j * 0.085, 0.364)),
      0.52,
      0x666873,
      12,
      4
    )
  }
  const digitEnd = p.count
  const thumb = [
    [0, 159, -21, 66, 14],
    [1, 145, -12, 52, 18],
    [2, 139, 2, 36, 16],
    [3, 137, 15, 28, 13],
    [4, 132, 27, 22, 12.4],
    [5, 127, 36, 14, 11],
    [6, 126, 41, 5, 9.2],
    [7, 127, 42, 0, 0.3],
  ]
  const thumbBack = (u, t, w = 0) => {
    const [x, y, z, r] = section(thumb, 7 * t)
    const a = tau * u
    // Let the thumb relax slightly on the larger rim.
    const reach = (center - 161) * 0.068 * t
    return [
      center + x - 161 + reach + (r + w) * cos(a),
      y + (r + w) * 0.83 * sin(a),
      z + (r + w) * 0.6 * sin(a),
    ]
  }
  p.grid(
    19,
    23,
    (u, t) => thumbBack(u, t),
    (u, v) => (v > 0.83 ? shadow : 0x2e3543),
    { loop: true }
  )
  p.cord(
    Array.from({ length: 10 }, (_, j) => thumbBack(0.412, j * 0.096, 0.62)),
    0.66,
    welt,
    12,
    5
  )
  const glove = new T.Mesh(p.finish(), cloth())
  glove.name = s < 0 ? 'Grip left' : 'Grip right'
  glove.userData.pads = [digitStart, digitEnd]
  return glove
}

export function rimPoint(id, a, q, offset = 0) {
  const [x, y, r, d] = gripSection(a, id)
  const h = (r + offset) * cos(q)
  return [x + h * cos(a), y + h * sin(a), (d + offset) * sin(q)]
}
export const rimSteps = 160
export function rimGeometry(id, color) {
  const ring = parts(),
    n = rimSteps,
    m = 20
  ring.grid(n, m, (u, v) => rimPoint(id, tau * u, tau * v), color, { loop: true })
  const g = ring.finish()
  const normals = g.attributes.normal
  const a = new T.Vector3(),
    b = new T.Vector3()
  for (let i = 0; i <= n; i++) {
    const last = i + m * (n + 1)
    a.fromBufferAttribute(normals, i).add(b.fromBufferAttribute(normals, last)).normalize()
    normals.setXYZ(i, a.x, a.y, a.z)
    normals.setXYZ(last, a.x, a.y, a.z)
  }
  return g
}
