import { parts, section, taper, addCloth } from './cloth-parts.js'
const { sin, cos, PI, abs, exp } = Math
const coal = 0x222331,
  edging = 0x151722,
  russet = 0xb46c41
const cut = [
  [0, 54, 15, 61],
  [0.047, 58, 17, 63],
  [0.25, 59, 19, 63],
  [0.36, 60, 19, 61],
  [0.69, 61, 21, 61],
  [0.84, 60, 20, 60],
  [0.94, 57, 18, 57],
  [0.987, 52, 15, 54],
  [1, 45, 9, 49],
]
function tailor(side, rescue) {
  const { grid, cord, finish } = parts(side)
  const small = rescue && side < 0
  const breadth = small ? 0.743 : rescue ? 0.889 : 1
  const length = small ? 99 : rescue ? 123 : 142
  const top = small ? 163 : rescue ? 171 : 141
  const z0 = small ? 13 : rescue ? 5 : -5
  // Roll the pocket around the thigh. The x centre follows the leg
  // taper, leaving a flat back and an accordion pleat on each side.
  function at(a, v, r = 0) {
    const [width, depth, mid] = section(cut, v)
    const c = taper(cos(a), 0.613),
      s = taper(sin(a), 0.733)
    const fold = 1.7 * cos(s * 10.91 - v * 4.44) + 1.32 * sin(v * 11.26 + s * 9.73)
    const flap = 2.91 * exp(-(((v - 0.29) / 0.08) ** 2))
    const y = top + v * length + s * (2.37 + 2.54 * v)
    const z =
      z0 + s * (width * breadth + 1.19 * sin(v * 17.16 + s * 8.17)) - 3.76 * s * exp(-((c / 0.32) ** 2))
    const x = mid + 16 - 0.00283 * z * z + c * (depth + r + fold - flap) - v * 3.19
    return [x, -y, z, 0.765 + 0.15 * c + 0.066 * fold - 0.124 * flap]
  }
  grid(
    40,
    22,
    (u, v) => at(u * PI * 2, v),
    (u, v) => (v < 0.109 || v > 0.9 ? edging : rescue ? 0x393640 : 0x313243),
    { loop: true }
  )
  for (const end of [0, 1])
    grid(
      40,
      5,
      (u, v) => {
        const [x, y, z] = at(u * 2 * PI, end)
        const t = v * 0.986
        return [x + (59 - x) * t, y - (end ? 2 : -2) * sin(v * PI), z + (z0 - z) * t]
      },
      coal,
      { loop: true, flip: !end }
    )
  function lid(t, v, d = 0) {
    const a = 1.39 * t * (1 - 0.14 * v ** 8)
    const f = 0.016 + v * (0.345 - 0.095 * t * t) + 0.03 * cos(1.7 * a)
    const p = at(a, f, 3.2 + 4.9 * f + d)
    p[1] += 6.89 * (1 - v)
    p[3] = 0.858 + 0.13 * sin(v * PI) + 0.079 * cos(4.1 * a)
    return p
  }
  grid(
    26,
    11,
    (u, v) => lid(2 * u - 1, v),
    (u, v) => (v > 0.92 ? edging : 0x3c3b4b)
  )
  const line = (count, make) => Array.from({ length: count + 1 }, (_, i) => make(i / count))
  for (const t of [0.786, 0.966])
    cord(
      line(19, (u) => lid(u * 1.945 - 0.972, t, 0.48)),
      t < 0.9 ? 0.66 : 1.26,
      t < 0.9 ? 0x766456 : edging,
      27,
      5
    )
  for (const s of [-1, 1]) {
    cord(
      line(13, (t) => at((0.93 + 0.046 * sin(t * PI)) * s, 0.313 + 0.632 * t, 1.39)),
      1.32,
      edging,
      19,
      5
    )
    cord(
      line(13, (t) => at(0.853 * s, 0.34 + 0.603 * t, 0.953)),
      0.596,
      0x6f5e52,
      17,
      4
    )
  }
  // Woven pull tab, matching safety marker and two press studs.
  grid(
    10,
    12,
    (u, v) => {
      const p = lid((u - 0.5) * 0.286, v * 0.747 + 0.446, 3.23 + sin(PI * v) * 2.11)
      p[0] += v ** 4 * 5
      return p
    },
    (u, v) => (v > 0.63 && v < 0.8 ? (rescue ? russet : 0x948675) : edging)
  )
  for (const side of [-1, 1]) {
    const [x, y, z] = lid(side * 0.483, 0.557, 1.025)
    grid(
      12,
      7,
      (u, v) => {
        const a = 2 * PI * u,
          b = PI * (v * 0.963 + 0.018)
        return [x + 1.896 * cos(b), y + 4.64 * cos(a) * sin(b), z + 4.64 * sin(a) * sin(b)]
      },
      (u, v) => (v > 0.288 && v < 0.46 ? 0x62585b : edging),
      { loop: true, flip: true }
    )
  }
  return finish()
}
const pockets = new Map()
export function pouch(thigh, side, rescue = false) {
  const k = side * (rescue ? 2 : 1)
  if (!pockets.has(k)) pockets.set(k, tailor(side, rescue))
  addCloth(thigh, pockets.get(k), 'Canvas pouch')
}
