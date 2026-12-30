import { Mesh } from 'three'
import { cloth, parts, section } from './cloth-parts.js'

// One continuous cut from the glove opening to the elbow. Forearm length
// matches the two-link solver. Measurements are in the bone's frame, in mm.
const forms = [
  [
    [0, 27, 28],
    [18, 34, 32],
    [37, 37, 34],
    [48, 39, 38],
    [54, 38, 38],
    [65, 40, 39],
    [75, 41, 40],
    [84, 45, 44],
    [92, 44, 42],
    [97, 48, 46],
    [115, 52, 50],
    [139, 50, 47],
    [173, 54, 53],
    [207, 57, 55],
    [239, 60, 55],
    [259, 57, 51],
    [277, 59, 55],
    [304, 58, 55],
    [330, 60, 55],
    [340, 44, 42],
  ],
  [
    [0, 27, 27],
    [15, 33, 30],
    [43, 35, 31],
    [57, 37, 34],
    [82, 37, 34],
    [91, 39, 36],
    [100, 38, 35],
    [114, 35, 32],
    [124, 38, 32],
    [139, 37, 32],
    [167, 39, 34],
    [195, 42, 36],
    [230, 46, 41],
    [257, 48, 42],
    [290, 47, 41],
    [310, 43, 41],
    [333, 41, 39],
    [341, 27, 28],
  ],
]
const cache = []
const { cos, sin, exp, PI } = Math
const tau = PI * 2
const bump = (x) => exp(-x * x)
function sew(side, ascent, unit) {
  const shape = forms[+ascent],
    p = parts(side)
  const curves = (a, y, lift = 0) => {
    const [r, d] = section(shape, y)
    const dry = ascent && y > 124
    const groove = dry
      ? -0.92 * bump((y - 167 + 9 * cos(a)) / 19)
      : (0.32 + 0.68 * Math.min(1, y / 110)) *
        (1.44 * sin(0.195 * y + 3.82 * cos(a) + 2.55 * sin(a)) +
          1.045 * cos(0.126 * y - 3.69 * sin(a) + 1.94 * cos(a)) +
          0.75 * sin(0.062 * y + 5 * a))
    const hem = dry
      ? 0
      : -(
          3.39 * bump((y - 98 - 10 * sin(a)) / 4.77) +
          4.88 * bump((y - 137 - 16 * cos(a + 0.45)) / 7.2) +
          2.54 * bump((y - 213 + 29 * sin(a)) / 11.1) +
          3.04 * bump((y - 255 + 20 * sin(a + 0.84)) / 9.41)
        )
    const crinkle = groove + hem + lift
    const theta = a + 0.223 * sin(y * 0.008)
    const bulge = dry ? 1.29 * cos(3 * theta) * bump((y - 211) / 77) : 0
    return [
      (r + crinkle + bulge) * cos(theta) + 2.62 * sin(y * 0.021),
      y,
      (d + crinkle) * sin(theta) + 2.75 * sin(y * 0.018),
      (0.91 + 0.022 * groove + 0.077 * hem) * (1 + 0.062 * cos(theta)),
    ]
  }
  const dye = (u, v, [x, y]) =>
    y < 9
      ? 0x131923
      : y < 39
        ? 0x1f2d3e
        : y < 79
          ? 0x192533
          : y < 92
            ? 0x121924
            : unit
              ? y < 132
                ? 0x303341
                : y < 230
                  ? 0x393d48
                  : 0x262b38
              : ascent
                ? y < 125
                  ? 0x1c2332
                  : y < 202
                    ? 0xc47a57
                    : y < 300
                      ? 0xd5926c
                      : 0xd0895e
                : y < 137
                  ? 0xf77a36
                  : y < 167
                    ? 0xd54e22
                    : y < 255
                      ? 0xe36528
                      : 0xe57532
  p.grid(28, 98, (u, t) => curves(u * tau, 340 * t), dye, { loop: true, flip: true })
  const band = (h, w, size, col, cut = 0) =>
    p.grid(
      28,
      7,
      (u, v) => {
        const a = u * tau,
          edge = sin(v * PI)
        return curves(a, h + (v - 0.5) * w + cut * cos(a - 1.5), size * (0.25 + 0.75 * edge ** 0.27))
      },
      col,
      { loop: true, flip: true }
    )
  band(22, 8, 2.64, 0x384254)
  band(54, 25, 2.6, 0x344253, 3)
  band(55, 2.46, 3.15, 0x799396, 3)
  band(75, 15.2, 3.18, 0x161b2b)
  band(75, 4.3, 3.88, 0x82cfdb)
  band(92, 9.5, 3.81, 0x253045)
  band(99, 6.55, 3.61, ascent ? 0xe27c4a : 0xff9442)
  if (ascent) {
    band(116, 13.21, 2.21, 0x343849)
    band(122, 1.87, 2.8, 0x7e6e5e)
  } else {
    for (const a0 of [0.32, 3.364]) {
      const seam = (u, t, raise) =>
        curves(a0 + 0.28 * (u - 0.5) + 0.11 * sin(3.8 * t), 103 + 193 * t, raise)
      p.grid(6, 50, (u, t) => seam(u, t, 0.64 + 0.94 * sin(u * PI)), unit ? 0x121423 : 0x8e3421, {
        flip: true,
      })
      for (let k = 0; k < 23; k++) {
        p.grid(2, 3, (u, t) => seam(0.434 + 0.108 * u, (k + 0.15 + 0.54 * t) / 23, 1.87), 0xffb15d, {
          flip: true,
        })
      }
    }
    // Reflective chevrons run around the outside of the wrist. They break
    // at the panel seam so its darker piping remains continuous.
    for (const a of [0.93, 2.55, 4.11, 5.72]) {
      for (const k of [0, 1])
        p.grid(
          18,
          4,
          (u, t) => {
            const angle = a + 0.84 * (u - 0.5)
            return curves(angle, 111 + 13 * k + 7 * t + 12 * Math.abs(2 * u - 1), 1.04)
          },
          k ? 0xc84723 : 0xffb77d,
          { flip: true }
        )
    }
  }
  return p.finish()
}
export function makeCuff(side, ascent, unit = false) {
  const k = 2 * (unit ? 2 : Number(ascent)) + Number(side > 0)
  const sleeve = new Mesh((cache[k] ??= sew(side, ascent, unit)), cloth())
  sleeve.name = 'sleeve'
  return sleeve
}
