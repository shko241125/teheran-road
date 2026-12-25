import { parts, addCloth, taper, eased, section } from './cloth-parts.js'
const { abs, sin, cos, PI, exp } = Math
const rubber = 0x141622,
  dark = 0x231f28,
  graphite = 0x33303b,
  ash = 0x484552,
  suede = 0x433940,
  copper = 0xbc6e37
// Coordinates in millimetres. The ankle is the animation pivot. Keep the
// contact patches 99 mm below it so the calibrated stride stays planted.
// y, half-width, toe reach, heel reach
const upper = [
  [-78, 53, 192, 69],
  [-68, 54, 198, 67],
  [-54, 53, 192, 66],
  [-45, 52, 178, 65],
  [-39, 51, 158, 64],
  [-31, 49, 129, 62],
  [-20, 47, 103, 60],
  [-5, 46, 82, 57],
  [12, 45, 67, 57],
  [31, 44, 57, 58],
  [52, 44, 51, 59],
  [70, 45, 49, 57],
  [88, 44, 50, 56],
  [99, 40, 46, 51],
]
const outsole = [
  [-92, 54, 199, 73],
  [-90, 56, 202, 74],
  [-84, 57, 205, 75],
  [-80, 57, 207, 75],
  [-76, 56, 206, 74],
  [-70, 55, 204, 72],
  [-67, 53, 199, 70],
]
function last(rows, y, a, lift = 0) {
  const [w, front, back] = section(rows, y)
  const sn = sin(a),
    cs = cos(a)
  const u = taper(sn, 0.843),
    v = taper(cs, 0.787)
  const z = (back - front) * 0.5 - v * ((back + front) * 0.5 + lift)
  const arch = eased((-y - 12) / 41)
  // A close heel, a higher inside arch and room on the big toe side.
  const archCut = 0.103 * exp(-(((z + 18) / 39) ** 2)) * (1 - 0.7 * sn)
  const width = w * (1 + arch * (0.095 * cs - 0.06 - archCut)) + lift
  const x = u * width - 8 * arch * eased((-z - 104) / 78) + 2.1 * arch * cs
  const rise = arch * (8.2 * eased((-z - 149) / 49) + 2.3 * eased((z - 41) / 30))
  return [x, y + rise, z]
}
const vamp = (y, a, lift = 0) => last(upper, y, a, lift)
const base = (y, a, lift = 0) => last(outsole, y, a, lift)
const ring = (point, n = 42) => Array.from({ length: n + 1 }, (_, i) => point((i * 2 * PI) / n))
export function bootShape(sign = 1) {
  const { grid, cord, finish } = parts(sign)
  grid(
    52,
    50,
    (u, v) => {
      const y = -78 + 177 * v,
        a = u * 2 * PI
      const fold = 0.77 * cos(y * 0.321 + 0.37 * sin(a * 7)) * exp(-(((y - 16) / 32) ** 2))
      return [...vamp(y, a, fold), 0.92 + 0.066 * sin(4 * a + y * 0.051) + fold * 0.054]
    },
    (u, v) => (v < 0.42 ? dark : graphite),
    { loop: true }
  )
  grid(54, 16, (u, v) => base(-92 + 25 * v, 2 * PI * u), rubber, { loop: true })
  grid(54, 5, (u, v) => base(-84 + 8 * v, 2 * PI * u, 1.21), ash, { loop: true })
  grid(
    54,
    2,
    (u, v) => {
      const [x, y, z] = base(-92, 2 * PI * u)
      return [x * (1 - 0.997 * v), y, -62 + (z + 62) * (1 - 0.997 * v), 0.73]
    },
    rubber,
    { loop: true }
  )
  // Rubber toe bumper and heel counter climb onto the leather.
  grid(
    56,
    12,
    (u, v) => {
      const a = u * PI * 2
      const tip = eased((cos(a) - 0.31) / 0.61),
        heel = eased((-cos(a) - 0.19) / 0.69)
      const end = -58 + 17.9 * tip + 31.9 * heel
      const y = -74 + (end + 74) * v
      return [...vamp(y, a, 1.9 + 2.1 * sin(v * PI)), 0.83 + 0.16 * sin(PI * v)]
    },
    0x242531,
    { loop: true }
  )
  cord(
    ring((a) =>
      vamp(-58 + 17.9 * eased((cos(a) - 0.31) / 0.61) + 31.9 * eased((-cos(a) - 0.19) / 0.69), a, 2.24)
    ),
    1.08,
    ash,
    64
  )
  // Padded topline, rolled lip and a dark lining.
  grid(
    50,
    15,
    (u, v) => {
      const a = u * 2 * PI
      const y = 52 + v * 43 + 6 * cos(a)
      const r = 2.2 + 4.1 * sin(PI * v) - 5.8 * eased((v - 0.84) / 0.16)
      return [...vamp(y, a, r), 0.83 + 0.17 * sin(v * PI)]
    },
    (u, v) => (v > 0.88 ? dark : 0x302f39),
    { loop: true }
  )
  grid(52, 5, (u, v) => vamp(95 + 6 * cos(2 * PI * u) - 16 * v, 2 * PI * u, -3.5 - 12 * v), 0x161620, {
    loop: true,
  })
  cord(
    ring((a) => vamp(54 + 6 * cos(a), a, 3)),
    1.26,
    0x1a1823,
    49
  )
  // Tongue and facings use the same surface as the lace guides.
  const top = (y, a, extra = 0) => vamp(y, a, 2.7 + 3.94 * exp(-((a / 0.319) ** 2)) + extra)
  grid(16, 32, (u, v) => top(-37 + 131 * v, (u - 0.5) * 0.98), 0x252434)
  const levels = [65, 44, 23, 4, -12, -25, -34]
  const eyeA = [0.635, 0.63, 0.625, 0.583, 0.543, 0.502, 0.459]
  for (const side of [-1, 1]) {
    const edge = (v) => side * (0.412 + 0.132 * v)
    grid(
      11,
      32,
      (u, v) => {
        const y = -38 + 105 * v,
          a = edge(v) + side * (0.51 + 0.136 * Math.sin(PI * v)) * u
        return top(y, a, 1.95 + 0.59 * sin(PI * u))
      },
      suede
    )
    for (const d of [0.048, 0.44]) {
      const path = Array.from({ length: 17 }, (_, i) =>
        top(-37.4 + (104 * i) / 16, edge(i / 16) + side * d, 2.29)
      )
      cord(path, 0.73, d > 0.3 ? 0x7d6858 : 0x171725, 22, 4)
    }
    for (const [i, y] of levels.entries()) {
      const a = side * eyeA[i]
      // Resolve both local tangents. The slope near the toe changes
      // rapidly. Equal increments in y would stretch the bottom eyelets.
      const delta = (b, c, d) => b.map((v, j) => (v - c[j]) / d)
      const dy = delta(top(y + 0.2, a, 3), top(y - 0.2, a, 3), 0.4)
      const da = delta(top(y, a + 0.006, 3), top(y, a - 0.006, 3), 0.012)
      const step = Math.hypot(...dy),
        projected = dy.reduce((v, k, j) => v + k * da[j], 0) / step
      const transverse = Math.sqrt(Math.max(1, Math.hypot(...da) ** 2 - projected ** 2))
      grid(
        14,
        5,
        (u, v) => {
          const b = PI * 2 * u,
            rad = 2.3 + 2.17 * v
          const turn = (rad * cos(b)) / transverse
          return top(y + (rad * sin(b) - projected * turn) / step, a + turn, 3 + sin(v * PI) * 0.981)
        },
        i < 2 ? copper : 0x857563,
        { loop: true }
      )
      if (i === levels.length - 1) {
        if (side === 1)
          cord(
            Array.from({ length: 12 }, (_, i) => top(y, a * (1 - (i * 2) / 11), 4.23)),
            1.81,
            0x5c524e,
            16,
            6
          )
        continue
      }
      const path = Array.from({ length: 11 }, (_, j) => {
        const t = j / 10,
          arc = sin(t * PI)
        const h = y * (1 - t) + levels[i + 1] * t
        const across = a * (1 - t) - side * eyeA[i + 1] * t
        return top(h, across, 4.73 + arc * (side === 1 ? 4.95 : 1.63))
      })
      cord(path, 1.87, i === 0 ? 0x8e5436 : 0x554952, 13, 6)
    }
  }
  // Soft heel webbing, a folded pull loop and two rows of side stitching.
  grid(
    8,
    23,
    (u, v) => vamp(-32 + 117 * v, PI + (u - 0.5) * 0.362, 4.8 + 1.07 * cos((u - 0.5) * PI)),
    0x292930
  )
  cord(
    [
      [0, 62, 66],
      [0, 84, 68],
      [0, 105, 65],
      [0, 114, 58],
      [0, 108, 51],
      [0, 86, 51],
    ],
    3.7,
    copper,
    18,
    7,
    1.43
  )
  for (const side of [-1, 1]) {
    for (const offset of [0, 0.091]) {
      cord(
        Array.from({ length: 18 }, (_, i) => {
          const t = i / 17
          return vamp(-48 + t * 103, side * (1.107 + 1.18 * t + 0.14 * sin(PI * t) + offset), 2.66)
        }),
        0.64,
        offset ? 0x83726b : 0x635453,
        24,
        4
      )
    }
    grid(
      8,
      22,
      (u, v) => {
        const a = 1.14 + (2.35 - 1.14) * v
        const y = -41 + u * 9.75 + v * 72
        return vamp(y, a * side, 2.29 + sin(PI * u))
      },
      0x4a4144
    )
  }
  // Split heel, chevrons under the forefoot and outer shoulder blocks.
  // Flat bearing faces all terminate at the existing stride contact plane.
  function tread(x, z, wide, deep, turn, raise = 0) {
    const co = cos(turn),
      si = sin(turn)
    grid(
      16,
      5,
      (u, v, i, j) => {
        const a = u * 2 * PI,
          h = [0.85, 0.98, 1, 0.96, 0.85, 0.01][j]
        const sx = wide * h * taper(sin(a), 0.48),
          dz = deep * h * taper(cos(a), 0.48)
        const level = [-87.4, -89.8, -94.7, -97.9, -99, -99][j]
        return [x + sx * co - dz * si, level + v * raise, z + dz * co + sx * si, 0.93 - 0.17 * v]
      },
      0x191822,
      { loop: true }
    )
  }
  for (const s of [-1, 1]) {
    for (const [k, z] of [50, 28, 3, -27, -56, -85, -114, -143, -169].entries()) {
      const toe = k === 8
      const width = toe ? 29 : k === 0 ? 24 : k === 1 ? 29 : k === 2 || k === 3 ? 31 : 38
      tread(width * s - (toe ? 4 : 0), z, 9.45, 9.4, -s * 0.236, toe ? 5 : 0)
      if (k !== 3)
        tread(
          s * (k === 0 ? 8.5 : 13.2) - (toe ? 4 : 0),
          z - 2,
          k === 0 ? 6.54 : 10.4,
          7.7,
          0.372 * s,
          toe ? 4 : 0
        )
    }
    tread(s * 11 - 6, -187, 11, 9, 0.191 * s, 8)
  }
  return finish()
}
const cache = new Map()
export function shoes(foot, s) {
  if (!cache.has(s)) cache.set(s, bootShape(s))
  return addCloth(foot, cache.get(s), 'field boot')
}
