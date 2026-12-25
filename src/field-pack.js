import { parts, section, addCloth, taper } from './cloth-parts.js'
const { sin, cos, PI, abs, exp } = Math
const rubber = 0x12151e,
  ink = 0x1c202d,
  slate = 0x303749,
  trim = 0x474851,
  copper = 0xce713c
// Circumference of the original night-shift radio bag in millimetres.
// Height below crown, half width, half depth, stand-off from the spine.
const bag = [
  [0, 43, 19, 33],
  [4, 68, 41, 36],
  [13, 87, 51, 37],
  [36, 103, 59, 40],
  [73, 112, 62, 43],
  [101, 116, 62, 44],
  [129, 114, 60, 44],
  [146, 114, 57, 45],
  [170, 118, 60, 46],
  [206, 117, 62, 44],
  [236, 115, 62, 43],
  [262, 112, 57, 43],
  [283, 104, 52, 40],
  [297, 87, 43, 37],
  [304, 61, 28, 36],
  [306, 42, 18, 36],
]
let cut
function shell() {
  const { grid, cord, finish } = parts()
  const path = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n))
  const bell = (x) => exp(-x * x)
  const at = (a, h, lift = 0) => {
    const [w, r, z] = section(bag, h)
    const x = taper(sin(a), 0.696),
      c = taper(cos(a), 0.678)
    const stress = bell((h - 151) / 17) + bell((h - 244) / 24) + 0.76 * bell((h - 51) / 33)
    const folds =
      stress * (1.82 * sin(13.1 * a + 0.32 * h) + 1.13 * sin(19 * a - 0.196 * h)) +
      0.92 * cos(7.9 * a + 0.162 * h)
    return [
      x * (w + lift + folds),
      156 - h + 1.52 * sin(7 * a + 0.041 * h) * abs(x),
      z + c * (r + lift + folds),
      0.887 + 0.093 * folds + 0.114 * c,
    ]
  }
  grid(
    64,
    58,
    (u, v) => at(PI * 2 * u, v * 306),
    (u, v) => (v < 0.04 || v > 0.931 ? ink : abs(sin(2 * PI * u)) > 0.87 ? 0x282c3c : 0x323446),
    { loop: true, flip: true }
  )
  for (const k of [0, 306])
    grid(
      56,
      5,
      (u, v) => {
        const [x, y, z] = at(2 * PI * u, k)
        return [x * (1 - 0.998 * v), y + (k ? -1 : 1) * sin(PI * v), z + (36 - z) * v]
      },
      ink,
      { loop: true, flip: !k }
    )
  // Curved instrument face and recessed label holder. Trace the zipper
  // across the crown, down both sides and around the reinforced heel.
  function panel(u, v, pad = 0) {
    const t = u * 2 - 1,
      q = 2 * v - 1,
      c = 1 - 0.211 * abs(q) ** 3.91
    return [
      t * 96 * c,
      122 - v * 246 - 7.9 * t * t + 3.29 * sin(t * PI),
      111 + 8.7 * (1 - t * t) - 2.9 * q ** 4 - 12.92 * t ** 4 + pad,
      0.92 + 0.061 * cos(11 * t + v * 7.31),
    ]
  }
  grid(
    38,
    42,
    (u, v) => panel(u, v),
    (u, v) => (u < 0.052 || u > 0.948 || v < 0.062 || v > 0.934 ? ink : 0x282b38),
    { flip: true }
  )
  for (const d of [0, 1]) {
    const u = 0.02 + 0.036 * d
    const rim = [
      ...path(36, (t) => panel(u + (1 - 2 * u) * t, u, 1)),
      ...path(35, (t) => panel(1 - u, u + ((1 - 2 * u) * (t + 0.02)) / 1.02, 1)),
      ...path(26, (t) => panel(1 - u - ((1 - 2 * u) * (t + 0.02)) / 1.02, 1 - u, 1)),
      ...path(35, (t) => panel(u, 1 - u - ((1 - 2 * u) * (t + 0.02)) / 1.02, 1)),
    ]
    cord(rim, d ? 1.03 : 3.04, d ? trim : rubber, 139, 6)
  }
  for (const s of [-1, 1]) {
    function zip(t, lift, offset = 0) {
      const a = s * (1.151 + 0.772 * (1 - t) ** 10 + 0.205 * t ** 8 + 0.087 * sin(t * 5.3) + offset)
      return at(a, 10 + 282 * t, lift)
    }
    for (const k of [-0.043, 0.043])
      cord(
        path(31, (t) => zip(t, 2.2, k)),
        2.87,
        rubber,
        61,
        7
      )
    cord(
      path(32, (t) => zip(t, 2.91)),
      1.94,
      0x69636a,
      61
    )
    const u = s < 0 ? 0.195 : 0.289
    const [x, y, z] = zip(u, 4.38)
    cord(
      [
        [x, y + 7, z],
        [x + 4 * s, y + 1, z + 4],
        [x, y - 8, z + 2],
      ],
      3.25,
      trim,
      8,
      6
    )
    cord(
      [
        [x, y + 2, z + 5],
        [x + 8 * s, y - 15, z + 6],
        [x + 9 * s, y - 30, z],
        [x + 5 * s, y - 27, z],
        [x + 2 * s, y - 8, z + 5],
      ],
      1.57,
      copper,
      17,
      5
    )
    for (const h of [138, 249]) {
      const strap = (u, v) => at(s * (0.646 + 1.83 * u), h + v * 25.4 - 5.1 * sin(4.63 * u), 5.75)
      grid(29, 7, strap, (u, v) => (v < 0.2 || v > 0.8 ? rubber : ink), { flip: s > 0 })
      for (const t of [0.116, 0.86])
        cord(
          path(19, (u) => strap(u, t)),
          0.713,
          trim,
          28,
          4
        )
      for (const v of [0, 0.99])
        cord(
          path(7, (t) => at(s * (0.73 + t * 0.289), h + 25.5 * v - 3, 9)),
          2.72,
          0x62575b,
          9
        )
      for (const a of [0.732, 1.036])
        cord(
          path(6, (t) => at(s * a, h + 25.5 * t - 3, 9)),
          2.37,
          0x62575b,
          7
        )
      cord(
        path(6, (t) => at(s * 0.911, h + 25.53 * t - 3, 9.26)),
        1.81,
        copper,
        8
      )
    }
    // Vertical compression pleats and reinforced reflective patches.
    grid(
      18,
      21,
      (u, v) => {
        const a = s * (1.506 + 0.541 * (u - 0.5))
        return at(a, 171 + v * 91, 5.31 + 6.13 * sin(v * PI))
      },
      (u, v) => (v < 0.08 ? rubber : v < 0.16 ? 0xaab0b5 : v < 0.198 ? copper : ink),
      { flip: s > 0 }
    )
  }
  // Two flat, recessed housings let the number and charge lights read
  // through the changing angle of the bag. They are not extra boxes.
  for (const [y, w, h] of [
    [65, 71, 43],
    [-54, 78, 38],
  ]) {
    grid(
      48,
      8,
      (u, v) => {
        const a = 2 * PI * u,
          r = [0.006, 0.566, 0.837, 0.906, 0.955, 1, 1.042, 1.104, 1.109][Math.round(v * 8)]
        return [
          w * r * taper(cos(a), 0.415),
          y + h * r * taper(sin(a), 0.403),
          122.63 + (v > 0.55 ? 3.23 * sin((v - 0.55) * 11) : 0) - 52 * Math.max(0, v - 0.75) * 2,
        ]
      },
      (u, v) => (v < 0.581 ? ink : v < 0.724 ? trim : rubber),
      { loop: true, flip: true }
    )
  }
  return finish()
}
export function radioBag(pack) {
  addCloth(pack, (cut ??= shell()), '219 • field receiver')
}

export function rigStraps(body, jacket) {
  const { grid, cord, finish } = parts()
  // Paired edge paths hug the fitted shell. Each strap travels from the
  // back, around the flank, over the shoulder and back into the pack.
  for (const s of [-1, 1]) {
    const points = []
    for (let i = 0; i <= 8; i++) {
      const u = i / 4 - 1
      const m = (x, y, z) => [x * s, y, z]
      const front = (h, x, spread, gap) => jacket(h, (x + u * spread) * s, gap).map((v) => v * 1000)
      points.push([
        m(93, 158 + u * 13, 138),
        m(135, 141 + u * 12, 83),
        m(157, 128 + u * 12, 49),
        m(168, 127 + u * 13, 5),
        m(161, 134 + u * 13, -35),
        m(147 + u * 4, 153 + u * 11, -60),
        front(441, 88, 7, 0.011),
        front(415, 85, 7, 0.012),
        front(391, 84, 8, 0.011),
        front(360, 85, 9, 0.013),
        front(328, 89, 11, 0.014),
        front(308, 81, 12, 0.014),
        front(284, 78, 12, 0.014),
        front(258, 78, 14, 0.013),
        front(243, 76, 12, 0.014),
        m(103 + u * 19, 472 - u * 6, -27),
        m(102 + u * 19, 481 - u * 5, 4),
        m(102 + u * 18, 471 - u * 5, 41),
        m(101 + u * 17, 453 - u * 4, 66),
        m(89 + u * 18, 415, 92),
        m(76 + u * 16, 395, 119),
        m(68 + u * 15, 371, 142),
      ])
    }
    const paths = points.map((set) => set.map((p, i) => [i, ...p]))
    const at = (i, t) => section(paths[i], t * (paths[i].length - 1))
    grid(
      8,
      72,
      (u, v, i) => [...at(i, v), 0.76 + 0.218 * sin(u * PI)],
      (u) => (u < 0.14 || u > 0.86 ? ink : slate),
      { flip: s > 0 }
    )
    for (const k of [0, 8, 2, 6])
      cord(
        Array.from({ length: 49 }, (_, i) => at(k, i / 48)),
        k === 0 || k === 8 ? 1.78 : 0.621,
        k === 0 || k === 8 ? rubber : 0x66574b,
        62,
        4
      )
  }
  const across = (u, v) =>
    jacket(285 + 11 * v + 1.58 * sin(u * PI), -83 + u * 166, 0.024).map((c) => c * 1000)
  grid(41, 6, across, (u, v) => (v < 0.18 || v > 0.82 ? rubber : slate))
  for (const y of [0.12, 0.88])
    cord(
      Array.from({ length: 28 }, (_, k) => across(k / 27, y)),
      0.872,
      0x544b48,
      36,
      4
    )
  addCloth(body, finish(), '219 • padded straps')
}
