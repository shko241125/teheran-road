import * as T from 'three'
import { box, bar, mesh, material, unlit, trim, chrome, rubber } from './models.js'
import { cord } from './coachwork.js'
const { PI, cos, sin } = Math
// Dimensions in cabin coordinates. All fixed controls are batched by
// material with the tub and leave the display and steering pivots free.
export function consoleDetails(g, id, driver, y, accent) {
  const ink = 0x11141d,
    leather = id === 2 ? 0x512925 : id === 1 ? 0x2b403d : 0x252433,
    alloy = 0x777983
  const orange = unlit(id === 2 ? 0x92d8e2 : id === 1 ? 0x6be5c6 : 0xf58f42)
  const light = unlit(0xc7e5fa)
  const level = y - 0.124
  function dial(x, cy, z, r, raised = false) {
    const group = raised ? 1 : 0
    const base = mesh(g, new T.CylinderGeometry(r, r * 1.04, 0.021, 26), material(ink), x, cy, z)
    if (!group) base.rotation.x = PI / 2
    const rim = mesh(
      g,
      new T.TorusGeometry(r * 0.916, 0.0025, 5, 30),
      material(alloy),
      x,
      cy + group * 0.012,
      z + (1 - group) * 0.012
    )
    if (group) rim.rotation.x = PI / 2
    for (let i = 0; i < 16; i++) {
      const a = (2 * PI * i) / 16
      const dx = sin(a) * r * 0.977,
        d = cos(a) * r * 0.977
      const rib = box(
        g,
        x + dx,
        cy + d * (1 - group),
        z + d * group,
        0.003,
        group ? 0.017 : 0.004,
        group ? 0.004 : 0.018,
        i ? trim : orange
      )
      if (group) rib.rotation.y = a
      else rib.rotation.z = -a
    }
    box(
      g,
      x,
      cy + (group ? 0.012 : r * 0.516),
      z + (group ? r * 0.491 : 0.012),
      0.0024,
      group ? 0.002 : r * 0.43,
      group ? r * 0.46 : 0.002,
      orange
    )
  }
  // Door audio perforations, release pockets, window switches and stitching.
  for (const s of [-1, 1]) {
    const px = 0.679 * s
    box(g, px, y - 0.126, -0.307, 0.053, 0.077, 0.219, ink, 0.018)
    box(g, px - s * 0.022, y - 0.112, -0.302, 0.022, 0.022, 0.127, alloy, 0.008).rotation.x = -0.144
    box(g, px - s * 0.044, y - 0.183, -0.109, 0.054, 0.051, 0.27, leather, 0.013)
    for (let k = 0; k < 3; k++) {
      const z = -0.196 + 0.062 * k
      box(g, px - s * 0.048, y - 0.15, z, 0.03, 0.014, 0.051, ink, 0.004)
      box(g, px - s * 0.048, y - 0.142, z, 0.019, 0.001, 0.003, light)
    }
    for (let i = 0; i < 10; i++)
      box(g, px - s * 0.008, y - 0.161, -0.477 + 0.009 * i, 0.016, 0.085, 0.004, i % 3 ? trim : alloy)
    for (let i = 0; i < 28; i++)
      box(g, s * 0.685, y - 0.059, -0.56 + 0.038 * i, 0.002, 0.002, 0.023, accent)
    // Mount each stalk on the column. Its end stays behind the paddle
    // even at full lock when the rim and the thumb cross its silhouette.
    const x = driver + s * 0.18
    const cable = [
      [driver + s * 0.024, y - 0.104, -0.487],
      [driver + s * 0.097, y - 0.087, -0.497],
      [x, y - 0.057, -0.486],
    ]
    cord(g, cable, 0.008, ink, 9)
    box(g, x, y - 0.057, -0.486, 0.077, 0.022, 0.026, trim, 0.008).rotation.z = 0.061 * s
    for (let j = 0; j < 3; j++)
      box(g, x + s * (0.003 + j * 0.009), y - 0.057, -0.473, 0.002, 0.011, 0.001, j === 1 ? light : alloy)
  }
  // Footwell, ribbed aluminium brake and accelerator, anchored to the floor.
  for (const x of [driver, -driver]) {
    box(g, x, 0.531, -0.365, 0.429, 0.012, 0.573, ink)
    for (let i = -7; i <= 7; i++) box(g, x + 0.026 * i, 0.538, -0.36, 0.003, 0.003, 0.487, 0x21222d)
  }
  for (const j of [-1, 0, 1]) {
    const x = driver + j * 0.123,
      w = j === 0 ? 0.095 : 0.064,
      h = j === 0 ? 0.066 : 0.129
    const depth = -0.588 + j * 0.026
    bar(g, [x, y - 0.083, -0.679], [x, 0.622, depth], 0.012, ink)
    box(g, x, 0.625, depth, w, h, 0.023, alloy, 0.009).rotation.x = -0.32
    for (let i = -2; i <= 2; i++)
      box(g, x, 0.625 + i * h * 0.162, depth + 0.013 - i * h * 0.054, w * 0.84, 0.008, 0.004, rubber)
  }
  // Centre tunnel. GT gets a short shift lever, Moa a knurled selector.
  box(g, 0, level, -0.037, 0.205, 0.018, 0.674, leather, 0.008)
  for (const s of [-1, 1]) {
    box(g, s * 0.1, level + 0.007, -0.039, 0.005, 0.007, 0.661, alloy)
    box(g, s * 0.091, level + 0.011, -0.049, 0.0025, 0.003, 0.641, orange)
  }
  box(g, 0, level + 0.019, -0.235, 0.173, 0.021, 0.228, ink, 0.01)
  if (id === 1) dial(-0.024, level + 0.045, -0.238, 0.048, true)
  else {
    box(g, -0.013, level + 0.04, -0.237, 0.085, 0.023, 0.157, trim, 0.011)
    bar(g, [-0.013, level + 0.031, -0.228], [-0.013, level + 0.11, -0.204], 0.014, alloy)
    box(g, -0.013, level + 0.128, -0.206, 0.052, 0.067, 0.073, leather, 0.022)
    box(g, -0.013, level + 0.136, -0.17, 0.036, 0.009, 0.003, alloy)
  }
  for (let i = 0; i < 4; i++) {
    box(g, 0.059, level + 0.034, -0.309 + 0.045 * i, 0.034, 0.009, 0.033, trim, 0.004)
    box(g, 0.059, level + 0.039, -0.307 + 0.045 * i, 0.016, 0.001, 0.004, i === 0 ? orange : light)
  }
  for (const s of [-1, 1]) {
    dial(0.079 + 0.179 * s, y - 0.068, -0.515, 0.026)
    const z = s * 0.061 - 0.001
    mesh(g, new T.CylinderGeometry(0.047, 0.047, 0.004, 28), material(0x05080c), 0, level + 0.011, z)
    mesh(g, new T.TorusGeometry(0.049, 0.004, 5, 34), material(alloy), 0, level + 0.014, z).rotation.x =
      PI / 2
    for (let k = 0; k < 3; k++)
      box(g, 0.04 * s, level + 0.021, z + 0.013 * (k - 1), 0.015, 0.014, 0.01, trim)
  }
  box(g, 0, level + 0.036, 0.306, 0.213, 0.072, 0.35, leather, 0.032)
  for (const s of [-1, 1])
    bar(g, [s * 0.082, level + 0.071, 0.154], [s * 0.082, level + 0.071, 0.421], 0.0018, accent)
  box(g, 0.413, y - 0.156, -0.56, 0.436, 0.09, 0.056, leather, 0.022)
  box(g, 0.411, y - 0.127, -0.531, 0.147, 0.014, 0.011, alloy, 0.005)
  for (let k = 0; k < 2; k++) {
    const x = driver + (k ? -0.265 : 0.269)
    box(g, x, y + 0.012, -0.56, 0.096, 0.065, 0.025, ink, 0.01)
    for (let i = -2; i <= 2; i++) box(g, x, y + 0.012 + 0.01 * i, -0.542, 0.087, 0.003, 0.014, alloy)
  }
}
