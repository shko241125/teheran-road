import { hash } from './world.js'
import { glassPoint } from './glass-plan.js'
import { courtYaw, planters, posts, supports } from './glass-layout.js'

// The paved entrance is set back between station exits 3 and 4. Use the
// same coordinates as the walking and driving obstacles, in metres.
export function furnishCourt({ item, bright, glow, tree }) {
  const place =
    (put) =>
    (u, y, v, w, h, d, c, a = 0, tilt = 0) => {
      const [x, z] = glassPoint(u, v)
      put(x, y, z, w, h, d, c, courtYaw + a, undefined, undefined, tilt)
    }
  const box = place(item),
    light = place(bright)
  const stone = 0x6c6973,
    steel = 0xbcc6c6,
    frame = 0x304555,
    tint = 0x20334b,
    white = 0xffdb9b
  // The ground shader handles paving and rain. Give planting boxes inset lights.
  for (const [u, v, w, d] of planters) {
    box(u, 0.27, v, w - 0.15, 0.54, d - 0.12, stone)
    box(u, 0.528, v, w, 0.122, d, 0xaaa5a5)
    box(u, 0.614, v, w - 0.27, 0.139, d - 0.28, 0x384837)
    for (const s of [-1, 1]) {
      const n = Math.ceil(w / 0.49),
        width = (w - 0.44) / n
      for (let i = 0; i < n; i++) {
        const t = hash(456 * i + 17 * u + 9 * s)
        const [x, z] = glassPoint(
          u + width * (i - (n - 1) * 0.5),
          v + (d * 0.5 - 0.494) * s + 0.072 * (t - 0.5)
        )
        tree.shrub(
          x,
          0.617,
          z,
          width * 1.527,
          0.37 + 0.21 * t,
          0.75,
          t < 0.49 ? 0x799e46 : t < 0.88 ? 0x548659 : 0xadad4f,
          courtYaw + 0.38 * t
        )
      }
      box(u, 0.56, v + (d * 0.5 + 0.075) * s, w - 0.22, 0.062, 0.259, 0x977456)
      light(u, 0.427, v + d * 0.498 * s, w - 0.39, 0.038, 0.022, 0xffcf97)
    }
    tree(...glassPoint(u, v), 0.93, false)
  }
  for (const u of posts) {
    box(u, 0.452, 21.2, 0.189, 0.91, 0.189, frame)
    light(u, 0.822, 21.2, 0.194, 0.081, 0.194, white)
    box(u, 0.078, 21.2, 0.29, 0.08, 0.29, stone)
  }
  // Recessed doors with push bars, a transom and a dark mat.
  box(0, 0.059, 12.9, 13.3, 0.035, 3.16, 0x354153)
  box(0, 1.83, 11.285, 15.98, 3.67, 0.29, frame)
  for (let i = -5; i <= 5; i++) {
    const u = 1.388 * i
    box(u, 2.997, 11.532, 1.37, 0.079, 0.067, steel)
    light(u, 3.533, 11.524, 1.27, 0.021, 0.026, 0xffe6cb)
    box(u, 0.16, 11.504, 1.359, 0.21, 0.046, steel)
    box(u, 1.226, 11.525, 1.34, 0.043, 0.022, 0x82999e)
    box(u - 0.681, 1.875, 11.55, 0.068, 3.55, 0.113, steel)
    if (Math.abs(i) < 4) {
      const handle = u + 0.476 * (i % 2 ? 1 : -1)
      box(handle, 1.19, 11.61, 0.047, 1.113, 0.074, 0xc7c0a2)
      for (const y of [0.69, 1.7]) box(handle, y, 11.56, 0.07, 0.06, 0.159, 0x575956)
    }
  }
  box(7.632, 1.875, 11.55, 0.068, 3.55, 0.113, steel)
  // Cable-supported rain canopy and steel trusses.
  for (const u of supports) {
    box(u, 2.21, 16, 0.568, 4.37, 0.551, steel)
    box(u, 0.365, 16, 0.687, 0.68, 0.674, stone)
    box(u, 2.48, 16.28, 0.127, 3.42, 0.086, frame)
    light(u, 2.5, 16.337, 0.038, 3.2, 0.024, white)
  }
  box(0, 4.53, 14.23, 19.8, 0.22, 6.64, frame)
  box(0, 4.392, 14.23, 19.73, 0.08, 6.57, 0x92816e)
  box(0, 4.522, 17.52, 19.95, 0.458, 0.213, steel)
  light(0, 4.334, 17.636, 19.72, 0.048, 0.079, white)
  for (let i = -6; i <= 6; i++) {
    const u = 1.555 * i
    box(u, 4.293, 14.28, 0.123, 0.176, 6.54, 0x52606c)
    for (const v of [13, 15.9]) light(u + 0.511, 4.34, v, 0.474, 0.049, 0.21, 0xfff0ca)
    if (i % 2 !== 0) continue
    box(u, 6.82, 14.095, 0.081, 0.091, 6.858, steel, 0, 0.704)
    box(u, 6.958, 11.414, 0.214, 5.4, 0.32, frame)
    light(u, 6.74, 11.581, 0.055, 3.97, 0.035, white)
    box(u, 4.698, 16.673, 0.257, 0.217, 0.365, steel)
  }
  for (const u of [-6, 0, 6]) {
    const [x, z] = glassPoint(u, 17.56)
    glow(x, 4.306, z, 3.1, 1.72, 0xffcd9f, courtYaw)
  }
  // Low plant enclosures on the roof, with louvres and marker lights.
  for (const u of [-12, 0, 12]) {
    box(u, 139.36, -4, 9.4, 2.78, 7.2, 0x51545c)
    for (let j = 0; j < 4; j++) box(u, 138.65 + j * 0.48, -0.348, 9.26, 0.17, 0.164, 0x303542)
    box(u, 140.8, -4, 9.55, 0.18, 7.34, 0x838489)
  }
  for (const u of [-28, 28]) {
    box(u, 138.82, 0, 0.129, 1.78, 0.136, steel)
    light(u, 139.78, 0, 0.269, 0.268, 0.273, 0xf02c3f)
    const [x, z] = glassPoint(u, 0)
    glow(x, 139.78, z, 2.9, 2.9, 0xff3841)
  }
}
