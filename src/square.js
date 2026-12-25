import { soundGarden } from './sound-garden.js'
import * as T from 'three'
import { lowerDeck } from './square-ground.js'
import { squareSigns } from './square-signs.js'
import {
  edges,
  depth,
  bollards,
  islands,
  tower,
  kiosks,
  lindens,
  flights,
  tread,
  stepPoint,
  ramp,
  stairHeading,
} from './square-plan.js'
const steel = 0x687480,
  ink = 0x283044,
  gold = 0xac825c
export function furnishSquare({ item, bright, glow, chunk, tree, canvasTexture }) {
  const group = chunk(191, 2433).group
  const { put, finish } = squareSigns(group, canvasTexture)
  lowerDeck(group)
  const cube = new T.BoxGeometry(),
    glass = new T.MeshPhongMaterial({
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      shininess: 81,
      specular: 0xa0ebff,
    })
  function fence(x, y, z, w, h, d, r) {
    item(x, y, z, w, h, d, 0x95e1ee, r, cube, glass)
  }
  function local(x, z, yaw) {
    const place = (u, y, v) => [
      x + Math.cos(yaw) * u + Math.sin(yaw) * v,
      y,
      z - Math.sin(yaw) * u + Math.cos(yaw) * v,
    ]
    return {
      prop: (u, y, v, w, h, d, c) => item(...place(u, y, v), w, h, d, c, yaw),
      light: (u, y, v, w, h, d, c) => bright(...place(u, y, v), w, h, d, c, yaw),
      sign: (id, u, y, v, w, h, s = 1) => put(id, ...place(u, y, v), w, h, yaw + (s < 0 ? Math.PI : 0)),
    }
  }
  // A continuous retaining wall closes the complete opening, including
  // the short dog-leg beside the base of the stairs. The local +Z faces in.
  for (const { i, point, len, yaw, a } of edges) {
    const { prop, light, sign } = local(...a, yaw),
      u = len / 2
    const retail = i === 1 || i === 14
    prop(u, -depth / 2 - 0.08, retail ? -1.46 : -0.02, len + 0.08, depth + 0.16, 0.21, 0x605965)
    if (retail) {
      prop(u, -4.86, -0.7, len, 0.17, 1.88, 0x8c685d)
      prop(u, -0.775, -0.59, len, 1.44, 1.8, 0x3d353f)
      for (const m of [0.06, len - 0.06]) prop(m, -2.64, -0.67, 0.28, 4.36, 1.82, 0x44363b)
      const [fx, fz] = point(u, 0.138)
      fence(fx, -3.048, fz, len, 2.931, 0.027, yaw)
    }
    prop(u, 0.059, 0, len + 0.06, 0.19, 0.352, 0x979baa)
    prop(u, 1.173, 0, len + 0.08, 0.078, 0.104, steel)
    light(u, 1.119, 0.008, len, 0.026, 0.044, 0xeddcc6)
    const [fx, fz] = point(u)
    fence(fx, 0.62, fz, len, 1.03, 0.026, yaw)
    const parts = Math.ceil(len / 1.68),
      wide = len / parts
    for (let n = 0; n < parts; n++) {
      const m = wide * n
      prop(m, 0.617, 0, 0.057, 1.17, 0.082, steel)
      if (i !== 9 && i !== 12) prop(m, -2.3, 0.096, 0.036, 4.62, 0.044, 0x3b3643)
      prop(m + 0.088, 0.238, 0, 0.108, 0.099, 0.095, steel)
      prop(m + 0.088, 0.99, 0, 0.108, 0.099, 0.095, steel)
    }
    if ([0, 1, 14].includes(i)) {
      // Recessed retail windows, fluted metal piers, stone kickers and
      // two rows of lights beneath a tapered projecting soffit.
      prop(u, -0.364, 0.46, len, 0.69, 1.07, 0x433947)
      prop(u, -0.65, 1, len, 0.24, 0.154, gold)
      light(u, -0.746, 0.839, len, 0.053, 0.18, 0xffdfb5)
      light(u, -1.43, 0.216, len, 0.048, 0.13, 0xffce89)
      prop(u, -4.633, 0.162, len, 0.32, 0.21, 0x292838)
      for (let n = 0; n < parts; n++) {
        const m = (n + 0.5) * wide
        const v = n % 7 === 0 || n % 7 === 1
        const wall = retail ? -1.31 : 0.128
        light(
          m,
          -2.954,
          wall,
          wide - 0.016,
          2.99,
          0.039,
          v ? 0x303951 : n < 9 ? 0x8f6052 : n < 18 ? 0x405866 : 0x774645
        )
        light(m, -1.74, 0.132, wide - 0.185, 0.063, 0.07, 0xffdda2)
        if (retail && !v) {
          const airy = Math.sin(n * 257 + i)
          if (airy > 0.2) {
            for (let k = 0; k < 3; k++) {
              const l = m + wide * (k - 1) * 0.28,
                h = -2.19 - 0.25 * Math.sin(l * 7)
              prop(l, (h - 1.51) / 2, -0.71, 0.021, -1.51 - h, 0.021, ink)
              light(l, h, -0.71, 0.211, 0.173, 0.161, 0xffce8b)
            }
            prop(m, -4.24, -0.76, wide, 1.09, 0.57, 0x60473f)
            prop(m, -3.68, -0.75, wide, 0.078, 0.65, 0x987966)
            light(m, -3.76, -0.45, wide, 0.03, 0.032, 0xffc178)
          } else {
            for (let k = 0; k < 4; k++) {
              const y = -4.36 + k * 0.54
              prop(m, y, -1.079, wide - 0.085, 0.063, 0.386, 0x79482f)
              light(m, y + 0.088, -0.96, wide - 0.17, 0.123, 0.089, k % 2 ? 0xb76e45 : 0xaa8760)
              for (let l = 0; l < 3; l++) {
                const h = 0.31 + 0.12 * Math.sin(121 * n + k * 7 + l)
                prop(
                  m + 0.47 * (l - 1),
                  y + h * 0.5,
                  -0.845,
                  0.181,
                  h,
                  0.124,
                  (n + k + l) % 2 ? 0x933543 : 0x605245
                )
              }
            }
          }
        }
        prop(m - wide * 0.5, -3.033, 0.181, 0.083, 3.444, 0.137, gold)
        if (v) prop(m + (n % 7 === 0 ? 0.38 : -0.38) * wide, -3.64, 0.211, 0.048, 0.656, 0.087, 0xded2b7)
        if (n % 7 === 0) prop(m + 1.5 * wide, -2.76, 0.213, 0.404, 4, 0.44, 0x947d70)
        if (n % 2 === 0) light(m, -0.733, 0.404, 0.25, 0.044, 0.219, 0xffd0ac)
      }
      if (i === 0) {
        prop(u, -2.382, 0.593, 7.57, 4.62, 0.316, ink)
        sign('radio2', u, -2.413, 0.757, 7.2, 4.4)
        for (const s of [-1, 1]) light(u + s * 3.683, -2.393, 0.76, 0.042, 4.39, 0.029, 0x7cfff5)
      }
      const count = i === 0 ? 0 : 3
      for (let j = 0; j < count; j++)
        sign(
          'shop' + (i === 0 ? 0 : 1 + ((j + i) % 3)),
          (len * (j + 0.5)) / count,
          -1.068,
          0.235,
          i === 0 ? 6.48 : 4.93,
          0.631
        )
    } else {
      for (let k = 0; k < 6; k++) prop(u, -0.69 - k * 0.708, 0.087, len, 0.022, 0.03, 0x443a42)
      if (i !== 9 && i !== 12) {
        light(u, -0.456, 0.092, len, 0.052, 0.048, 0xffdd9d)
        light(u, -4.506, 0.104, len, 0.05, 0.05, 0xadeaff)
      }
    }
  }
  // Paired timber seats surround recessed planting on the lower level.
  const hedge = new T.IcosahedronGeometry(0.5, 0)
  for (const [x, z, yaw] of islands) {
    const { prop, light } = local(x, z, yaw)
    prop(0, -4.512, 0, 4.46, 0.524, 1.31, 0x4c484d)
    prop(0, -4.239, 0, 4.48, 0.085, 1.39, 0x8f7972)
    for (const s of [-1, 1]) {
      light(0, -4.423, 0.62 * s, 4.43, 0.078, 0.17, 0xf9be77)
      for (let j = 0; j < 5; j++)
        prop(0, -4.312, s * (0.431 + j * 0.096), 4.784, 0.078, 0.081, j % 2 ? 0x976453 : 0xae7051)
      for (const k of [-1, 1]) prop(2.26 * k, -4.54, s * 0.718, 0.143, 0.52, 0.327, 0x46434a)
    }
    for (let n = 0; n < 16; n++) {
      const u = n * 0.265 - 1.91,
        v = 0.213 * Math.cos(13 * n + x)
      const h = 0.47 + 0.23 * Math.sin(n * 7)
      item(
        x + u,
        -4.08 + h * 0.11,
        z + v - 0.068 * u,
        0.658,
        h,
        0.62,
        n % 3 ? 0x546c56 : 0x94a05e,
        n * 0.57,
        hedge
      )
    }
  }
  const pole = new T.CylinderGeometry(0.5, 0.5, 1, 14)
  for (const [x, z] of bollards) {
    item(x, 0.438, z, 0.17, 0.876, 0.17, steel, 0, pole)
    item(x, 0.77, z, 0.172, 0.106, 0.172, 0xfac64e, 0, pole)
  }
  for (const s of [0.057, 0.943]) {
    const line = [0, ...flights.flatMap((f) => [f, f + tread * 10])]
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i],
        dy = ramp(b) - ramp(a),
        [x, z] = stepPoint(a, s),
        [p, q] = stepPoint(b, s),
        l = Math.hypot(p - x, q - z)
      // Rail and handrail light run parallel to each flight.
      for (const h of [0.95, 0.46])
        item(
          (x + p) / 2,
          ramp(a) + dy / 2 + h,
          (z + q) / 2,
          0.065,
          0.062,
          Math.hypot(l, dy) + 0.04,
          h > 0.5 ? 0xe3cca1 : steel,
          Math.atan2(p - x, q - z),
          undefined,
          undefined,
          -Math.atan2(dy, l)
        )
      const n = Math.ceil(l / 1.47)
      for (let j = 0; j < n; j++) {
        const u = a + ((b - a) * j) / n,
          [px, pz] = stepPoint(u, s)
        item(px, ramp(u) + 0.384, pz, 0.064, 1.16, 0.064, steel)
        bright(px, ramp(u) + 0.315, pz, 0.068, 0.17, 0.068, 0xffdfab)
      }
    }
  }
  const [bx, bz] = stepPoint(-0.91, 0.027)
  const entry = local(bx, bz, Math.PI - stairHeading)
  entry.prop(0, 1.75, 0, 0.13, 3.5, 0.134, ink)
  entry.prop(2.12, 3.22, 0, 4.42, 0.73, 0.159, ink)
  entry.sign('shop5', 2.12, 3.221, -0.088, 4.33, 0.61, -1)
  entry.sign('shop4', 2.12, 3.221, 0.088, 4.33, 0.61)
  const main = local(...tower)
  main.prop(0, 14.125, 0, 12.82, 28.25, 1.73, ink)
  for (const s of [-1, 1]) {
    main.sign('night', 0, 14.96, s * 0.872, 12.3, 26, s)
    main.light(0, 1.26, s * 0.874, 12.3, 0.064, 0.056, 0xffd7a7)
  }
  for (let j = 0; j < kiosks.length; j++) {
    const frames = local(...kiosks[j])
    frames.prop(0, 1.872, 0, 7.41, 3.744, 0.704, ink)
    for (const s of [-1, 1]) {
      frames.sign('radio' + j, 0, 2.033, s * 0.369, 7, 3, s)
      frames.light(0, 0.184, s * 0.361, 7.13, 0.071, 0.055, 0xffcc86)
    }
  }
  for (const [x, z] of lindens) {
    item(x, 0.162, z, 1.56, 0.33, 1.56, 0x73707c, 0.075)
    item(x, 0.339, z, 1.32, 0.044, 1.32, 0x373947, 0.075)
    tree(x, z, 0.8, false)
  }
  soundGarden(group, item, pole, glow)
  finish()
}
