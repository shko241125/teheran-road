import { clamp } from './sim.js'
// Landmark coordinates on Yun Haesol's original 1254 x 1254 albedo reference.
// Horizontal loops follow jaw, cheek, temple and cranium. Front and back
// dimensions are in millimetres measured from the axis through the ear canals.
const sections = [
  [1176, 0.15, 70.8, -70.65],
  [1173, 34, 74.5, -60.1],
  [1168, 57, 77.3, -52.6],
  [1159, 86, 80.1, -42.3],
  [1128, 162, 83.5, -19],
  [1070, 236, 84.7, 9.2],
  [1007, 282, 84.8, 31],
  [948, 311.5, 84, 46],
  [851, 339.5, 86, 69],
  [789, 351, 88, 89],
  [717, 364, 88, 99],
  [654, 369, 87, 105],
  [581, 368, 85, 108],
  [495, 364, 89, 108],
  [423, 366, 90, 107],
  [347, 371, 88, 104],
  [251, 367, 84, 96],
  [165, 351, 80, 90],
  [80, 312, 69, 77],
  [6, 246, 52, 62],
  [-45, 148, 32, 39],
  [-73, 0.15, 0.1, 0.1],
]
export const smooth = (u) => u * u * (3 - 2 * u)
export function profile(py) {
  let i = 0
  while (i < sections.length - 2 && py < sections[i + 1][0]) i++
  const lo = sections[Math.max(0, i - 1)],
    a = sections[i],
    b = sections[i + 1],
    hi = sections[Math.min(sections.length - 1, i + 2)]
  const d = b[0] - a[0],
    t = clamp((py - a[0]) / d, 0, 1),
    u = smooth(t)
  return [1, 2, 3].map(
    (k) =>
      a[k] * (1 - u) +
      b[k] * u +
      d *
        t *
        (1 - t) *
        (((1 - t) * (b[k] - lo[k])) / (b[0] - lo[0]) - (t * (hi[k] - a[k])) / (hi[0] - a[0]))
  )
}
export const peaked = (x, y) => Math.exp(-x * x - y * y)
function relief(x, h) {
  // Nasal bridge, tip and alae, orbital sockets, zygomatic arch,
  // philtrum, lips, mental groove and chin. x is lateral distance in mm.
  const side = Math.tanh(x * 0.19)
  const noseAxis = Math.abs(x - 0.49 * peaked(0, (h - 759) / 108) + 0.28 * peaked(0, (h - 540) / 132))
  x = Math.abs(x)
  const cheek =
    (6.15 + 0.56 * side) * peaked((x - 43) / 21, (h - 669) / 108) -
    1.89 * peaked((x - 48) / 13, (h - 857) / 82) +
    0.78 * peaked((x - 29) / 15, (h - 623) / 20) -
    0.47 * peaked((x - 28) / 14, (h - 647) / 14) +
    2.21 * peaked((x - 22) / 24, (h - 806) / 143)
  const eye = -6.85 * peaked((x - 29) / 18, (h - 565) / 64) + 4.85 * peaked((x - 31) / 12, (h - 568) / 39)
  const brow =
    (3.48 + side * 0.25) * peaked((x - 31) / 23, (h - 466) / 52) -
    1.03 * peaked((x - 26) / 17, (h - 516) / 14)
  const nose =
    9.61 * peaked(noseAxis / 11.1, (h - 677) / 125) -
    1.91 * peaked(noseAxis / 13.1, (h - 540) / 56) +
    10.67 * peaked(noseAxis / 10.73, (h - 756) / 53) +
    2.01 * peaked(noseAxis / 4.06, (h - 793) / 20) -
    3.82 * peaked(noseAxis / 10.87, (h - 830) / 30.1) +
    7.32 * peaked((x - 12.39) / 5.45, (h - 785) / 34) -
    3.19 * peaked((x - 8.86) / 3.72, (h - 803) / 12) -
    1.02 * peaked((x - 17.2) / 2.31, (h - 789) / 28) -
    1.15 * peaked((x - 17.37 - 0.065 * (h - 799)) / 3.85, (h - 842) / 55)
  const mouth =
    6.41 * peaked(x / 23, (h - 924) / 95) +
    1.29 * peaked(x / 14, (h - 890) / 26) +
    3.14 * peaked(x / 18, (h - 916) / 21) +
    1.01 * peaked((x - 5.65) / 3.23, (h - 906) / 13) +
    3.62 * peaked(x / 16, (h - 964) / 22) -
    1.47 * peaked(x / 19, (h - 940) / 7) -
    1.29 * peaked((x - 22.7) / 3.9, (h - 939) / 15) -
    1.68 * peaked(x / 17.7, (h - 1017) / 36) +
    2.62 * peaked(x / 21, (h - 1088) / 53) +
    1.02 * peaked((x - 4) / 2.3, (h - 858) / 39) -
    0.63 * peaked(x / 2.14, (h - 865) / 27)
  return eye + cheek + brow + nose + mouth
}
export const scale = 0.196
// z at the widest point of a horizontal contour. Towards the chin the
// meeting point of the two arcs moves forward as the jaw narrows.
export const seamZ = (h) => -70.69 * Math.pow(clamp((h - 824) / 352, 0, 1), 2.67)
export function sample(x, py, width, front) {
  const w = clamp(Math.abs(x) / (width * scale), 0, 1)
  // Square off the cheek and temple instead of extruding an oval cylinder.
  const flatten = 2.29 + 0.31 * peaked(0, (py - 643) / 229)
  const side = seamZ(py),
    arc = Math.sqrt(Math.max(0, 1 - w ** flatten))
  return side - (front + side) * arc - relief(x, py) * smooth(clamp(arc / 0.44, 0, 1))
}
// Shared contour for hair roots, brows and eyewear. Offset is measured
// along the horizontal plane in millimetres.
export function skinPoint(angle, h, offset = 0) {
  const [radius, front, back] = profile(h)
  const x = radius * scale * Math.sin(angle),
    c = Math.cos(angle),
    edge = seamZ(h)
  const z = c > 0 ? sample(x, h, radius, front) : edge - (back - edge) * c
  return [
    (physicalX(x, h) + offset * Math.sin(angle)) * 0.001,
    vertical(h) * 0.001,
    (z - offset * c) * 0.001,
  ]
}
// Remap illustration coordinates into local millimetres. Keep the
// temporal hair roots and headset mounts fixed. Use the same warp
// for the lids, lashes, corneal film and their supporting skin.
export function physicalX(x, h) {
  const k = Math.abs(x)
  const zone = smooth(clamp((k - 12) / 22, 0, 1)) * (1 - smooth(clamp((k - 52) / 17, 0, 1)))
  const eyes = 0.088 * zone * peaked(0, (h - 568) / 147)
  const jaw = 0.023 * peaked((k - 45) / 23, (h - 992) / 127)
  return x * (1 - eyes - jaw)
}
export function vertical(h) {
  const lower = smooth(clamp((h - 706) / 510, 0, 1))
  return (565 - h) * scale + 5.52 * lower - 1.51 * peaked(0, (h - 201) / 109)
}
