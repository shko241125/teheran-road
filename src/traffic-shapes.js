import * as T from 'three'
import { joinParts } from './mesh-buffers.js'
import { fleetBody } from './fleet-body.js'
const paint = 1,
  glass = 2,
  alloy = 3,
  lamp = 4,
  tail = 5,
  amberL = 6,
  amberR = 7,
  sweep = 8,
  rubber = 0x171721,
  trim = 0x222334
const box = new T.BoxGeometry(1, 1, 1)
const wheel = new T.CylinderGeometry(1, 1, 1, 14).rotateZ(Math.PI / 2)
const tread = new T.LatheGeometry(
  [
    [0.21, -0.092],
    [0.289, -0.107],
    [0.334, -0.1],
    [0.351, -0.079],
    [0.351, 0.079],
    [0.334, 0.1],
    [0.289, 0.107],
    [0.21, 0.092],
  ].map((p) => new T.Vector2(...p)),
  22
).rotateZ(-Math.PI / 2)
const rim = new T.LatheGeometry(
  [
    [0.189, -0.008],
    [0.207, -0.008],
    [0.221, 0],
    [0.218, 0.007],
    [0.205, 0.013],
    [0.189, 0.009],
  ].map((p) => new T.Vector2(...p)),
  24
).rotateZ(-Math.PI / 2)
export const styles = ['saloon', 'taxi', 'estate', 'van', 'retriever']
// Model along -Z in metres. Horizontal lofts, glasshouse and surface codes
// are authored locally. A whole style, including windows and lamps, draws once.
function buildBody(model, detail) {
  let wheelZ = 0
  const list = [],
    tool = new T.Object3D()
  function part(shape, color, code = 0, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0) {
    // The grids are unique final-position meshes. Only stamps such as
    // mirrors, lamps and tyres reuse a geometry with a local transform.
    const ready =
      !shape.attributes.uv &&
      x === 0 &&
      y === 0 &&
      z === 0 &&
      w === 1 &&
      h === 1 &&
      d === 1 &&
      rx === 0 &&
      ry === 0 &&
      rz === 0
    const geom = ready ? shape : new T.BufferGeometry().copy(shape)
    if (!ready) geom.deleteAttribute('uv')
    const attr = geom.attributes.position
    const data = new Float32Array(attr.count * 4)
    for (let i = 0; i < attr.count; i++) {
      data[4 * i] = ((color >>> 16) & 255) / 255
      data[4 * i + 1] = ((color >>> 8) & 255) / 255
      data[4 * i + 2] = (color & 255) / 255
      data[4 * i + 3] = code
    }
    geom.setAttribute('surface', new T.BufferAttribute(data, 4))
    geom.setAttribute('wheelZ', new T.BufferAttribute(new Float32Array(attr.count).fill(wheelZ), 1))
    if (!ready) {
      tool.position.set(x, y, z)
      tool.rotation.set(rx, ry, rz, 'YXZ')
      tool.scale.set(w, h, d)
      tool.updateMatrix()
      geom.applyMatrix4(tool.matrix)
    }
    list.push(geom)
  }
  const b = (x, y, z, w, h, d, color, code = 0, a = 0, yaw = 0, roll = 0) =>
    part(box, color, code, x, y, z, w, h, d, a, yaw, roll)
  const van = model === 'van',
    taxi = model === 'taxi',
    agent = model === 'retriever'
  const roof = fleetBody(model, detail, part, b)
  const wheelbase = van ? 1.39 : 1.356
  if (taxi) {
    b(0, roof - 0.008, 0.06, 0.574, 0.028, 0.25, trim)
    b(0, roof + 0.019, 0.04, 0.724, 0.043, 0.271, trim)
    b(0, roof + 0.095, 0.04, 0.663, 0.132, 0.246, 0xffe5a4, lamp)
    if (detail)
      for (const face of [-1, 1]) {
        b(0, roof + 0.095, 0.04 + 0.124 * face, 0.563, 0.113, 0.012, 0x173147)
        const mark = (x, y, w, h, a = 0) =>
          b(face * x, roof + 0.096 + y, 0.04 + 0.134 * face, w, h, 0.006, 0xffe5a4, lamp, 0, 0, a * face)
        mark(-0.185, 0.035, 0.092, 0.016)
        mark(-0.185, 0, 0.019, 0.072)
        mark(-0.084, 0, 0.019, 0.091, -0.381)
        mark(-0.054, 0, 0.019, 0.091, 0.381)
        mark(-0.069, -0.016, 0.044, 0.014)
        for (const d of [-1, 1]) mark(0.062, 0, 0.022, 0.099, d * 0.672)
        mark(0.179, 0, 0.021, 0.085)
      }
  }
  if (agent) {
    b(0, roof + 0.065, 0.096, 1.536, 0.103, 0.487, trim)
    b(0, roof + 0.177, 0.071, 1.319, 0.162, 0.343, 0x8e142f, sweep)
    b(0, roof + 0.271, 0.076, 1.348, 0.042, 0.359, 0x303045)
    b(0, roof + 0.166, 0.061, 0.225, 0.218, 0.386, 0x353346)
    b(0, 0.884, -2.268, 1.514, 0.063, 0.042, 0xb52e48, sweep)
    b(0, 0.651, -2.31, 0.416, 0.266, 0.118, 0x14101c)
    b(0, 0.677, -2.38, 0.243, 0.084, 0.038, 0xf53554, sweep)
    for (const sign of [-1, 1]) {
      b(sign * 0.74, 0.511, -2.354, 0.088, 0.613, 0.099, 0x141724)
      b(sign * 0.74, 0.511, -2.418, 0.038, 0.453, 0.014, 0xc6ac75)
      b(sign * 0.849, 1.047, 1.721, 0.156, 0.617, 0.973, trim)
      b(sign * 0.938, 0.639, 0, 0.055, 0.219, 2.287, 0x711e41)
      for (let l = 0; l < 5; l++)
        b(sign * 0.969, 0.64, -0.64 + l * 0.296, 0.026, 0.188, 0.127, 0xefac65, 0, 0.51)
      b(sign * 0.691, roof + 0.091, 1.125, 0.075, 0.152, 1.607, trim)
      b(sign * 0.671, roof + 0.218, 1.423, 0.053, 0.474, 0.064, 0x352133)
    }
    b(0, 0.259, -2.352, 1.892, 0.152, 0.147, 0x222236)
    b(0, 0.352, 2.236, 1.883, 0.211, 0.134, 0x161b2a)
  }
  for (const end of [-1, 1]) {
    const z = end * wheelbase
    wheelZ = z
    // Wheels have independent kingpins. A single full-width cylinder
    // would swing the whole front axle like a door.
    for (const side of [-1, 1]) {
      if (detail) part(tread, rubber, 0, side * 0.813, 0.352, z)
      else part(wheel, rubber, 0, side * 0.813, 0.352, z, 0.214, 0.351, 0.351)
    }
    if (detail)
      for (const side of [-1, 1]) {
        part(wheel, 0x272634, 0, side * 0.813, 0.352, z, 0.191, 0.221, 0.221)
        part(rim, 0xd4d8e2, alloy, side * 0.916, 0.352, z, 1, 1, 1, 0, side < 0 ? Math.PI : 0)
        part(wheel, 0x545565, alloy, side * 0.91, 0.352, z, 0.009, 0.154, 0.154)
        part(wheel, 0x242934, alloy, side * 0.932, 0.352, z, 0.026, 0.054, 0.054)
        const spokes = van ? 6 : taxi ? 7 : 5
        for (let k = 0; k < spokes; k++) {
          const q = (2 * k * Math.PI) / spokes
          const y = 0.352 + 0.121 * Math.cos(q),
            dz = z + 0.121 * Math.sin(q)
          b(side * 0.926, y, dz, 0.018, 0.179, 0.032, 0xbfc1cb, 9, q + 0.157 * side)
          if (!van) b(side * 0.935, y, dz, 0.009, 0.175, 0.014, 0x878b98, 10, q - 0.272 * side)
        }
      }
  }
  const merged = joinParts(list)
  return merged
}

export function trafficShapes() {
  return styles.flatMap((style, i) =>
    i === 4 ? [buildBody(style, true)] : [buildBody(style, true), buildBody(style, false)]
  )
}
