import { parts, addCloth, taper } from './cloth-parts.js'
const { cos, sin, PI } = Math
let shell
function build() {
  const { grid, cord, finish } = parts()
  // A padded border rolls around the patella. Its edge turns underneath
  // the canvas of the pants, while the central impact shell stands proud.
  function profile(x, y, offset = 0) {
    const t = Math.max(0, 1 - x * x - y * y)
    return [x * (59 + 6 * y), 76 * y + 2, -52 - 26 * t + 30 * x * x - 6 * y - offset]
  }
  const layers = [
    [
      [0.07, 5],
      [0.44, 4],
      [0.74, 5],
      [0.83, 8],
      [0.94, 6],
      [0.974, 4],
      [1, 0.2],
      [0.987, -6],
      [0.907, -14],
      [0.6, -26],
      [0.07, -39],
    ],
    [
      [0.00026, 11],
      [0.301, 11],
      [0.521, 11],
      [0.668, 11],
      [0.742, 10],
      [0.768, 9],
      [0.803, 7],
      [0.803, 5],
      [0.749, 4],
    ],
  ]
  for (const [idx, rows] of layers.entries()) {
    grid(
      48,
      rows.length - 1,
      (u, v, i, j) => {
        const a = u * 2 * PI,
          [r, d] = rows[j],
          x = r * taper(cos(a), 0.87),
          y = r * taper(sin(a), 0.87)
        const p = profile(x, y, d)
        p[3] = 0.8 + 0.28 * sin(PI * v) + 0.064 * cos(26 * x) * sin(18 * y)
        if (!j) p[2] -= idx ? 0 : 14
        return p
      },
      (u, v) =>
        idx === 0 ? (v < 0.47 ? 0x26272e : 0x191a21) : v < 0.62 ? 0x40434a : v < 0.89 ? 0x282b33 : 0x12141f,
      { loop: true }
    )
  }
  for (const [r, d, c] of [
    [0.925, 6.58, 0x5c4f48],
    [0.79, 8.17, 0x1a1e24],
  ]) {
    const loop = Array.from({ length: 41 }, (_, i) =>
      profile(r * taper(cos((PI * i) / 20), 0.87), r * taper(sin((PI * i) / 20), 0.87), d)
    )
    cord(loop, 0.998, c, 66, 5)
  }
  // Five flexible ribs separated by fabric recesses. Mask the small
  // central cap and emboss a pair of safety ticks on the high ridge.
  for (let i = -2; i <= 2; i++) {
    const point = (v, s, d) => {
      const x = (v - 0.5) * (1.23 - 0.106 * i * i)
      const y = i * 0.215 - 0.063 + 0.218 * x * x + s
      return profile(x, y, 10.91 + (1 - x * x) * d)
    }
    grid(
      26,
      10,
      (v, t) => point(v, (t - 0.5) * 0.157, 6.872 * sin(PI * t) ** 1.06 * Math.max(0, sin(PI * v)) ** 0.51),
      (v, t) => (t > 0.79 ? 0x292a30 : 0x4d4f52),
      { flip: true }
    )
    const path = Array.from({ length: 13 }, (_, k) => point(k / 12, 0.099, 1.48))
    cord(path, (v) => 0.411 + 0.83 * sin(PI * v), 0x1a1b24, 16, 5)
  }
  for (const q of [-1, 1])
    cord([profile(0.036 * q, 0.559, 12.2), profile(0.18 * q, 0.589, 12.2)], 1.59, 0xe68342, 5)
  return finish()
}
export function pad(guide) {
  addCloth(guide, (shell ??= build()), 'Ascent • impact pad')
}
