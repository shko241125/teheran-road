import * as T from 'three'
// A shallow arc fixed to the maxilla. The edge is round in sagittal
// section. It stays behind the lips at rest, and reads through the
// recessed lining when a radio syllable opens the jaw.
export const crowns = [
  // width, height, thickness, azimuth, offset of the incisal edge
  [8.54, 9.89, 3.14, 0.122, 0],
  [6.65, 8.43, 3.22, 0.454, 1.05],
  [6.5, 9.41, 3.41, 0.893, 0.75],
]
const soft = (x, p) => Math.sign(x) * Math.pow(Math.abs(x), p)
let dentition
function shape() {
  const pos = [],
    rgb = [],
    index = []
  const cols = 24,
    rows = 12
  for (const side of [-1, 1]) {
    let start = -0.045,
      depth = 87.59
    for (const [k, [w, h, d, a, rise]] of crowns.entries()) {
      const cs = Math.cos(a),
        sn = Math.sin(a)
      const center = start + 0.5 * w * cs,
        z = depth - 0.5 * w * sn - 0.5 * d
      const bottom = -72.78 + rise + side * (k === 1 ? 0.18 : 0.055)
      for (let j = 0; j <= rows; j++) {
        const lat = (j / rows - 0.5) * Math.PI
        const f = soft(Math.cos(lat), 0.285)
        const t = (soft(Math.sin(lat), 0.459) + 1) * 0.5
        for (let i = 0; i <= cols; i++) {
          const angle = (2 * Math.PI * i) / cols
          const u = soft(Math.sin(angle), 0.659)
          const v = soft(Math.cos(angle), 0.792)
          const x = 0.5 * w * f * u * (1 - 0.061 * t)
          const offset = 0.5 * d * f * v + t * 0.61
          const base = bottom + (0.231 + 0.078 * k) * u * u + 0.158 * u + (k === 2 ? 0.69 * Math.abs(u) : 0)
          const n = pos.length / 3
          pos.push(
            (center + cs * x + sn * offset) * side * 0.001,
            (base + h * t) * 0.001,
            -(z - sn * x + cs * offset) * 0.001
          )
          const light = (0.43 + 0.57 * Math.max(v, 0)) * (1.13 - 0.9 * t) * (1 - 0.186 * k)
          rgb.push(light * 0.377, light * 0.311, light * 0.258)
          if (i && j) {
            const l = n - cols - 1
            if (side > 0) index.push(l - 1, n - 1, n, n, l, l - 1)
            else index.push(l - 1, l, n, n, n - 1, l - 1)
          }
        }
      }
      start += w * cs - 0.083
      depth -= w * sn
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}
export function upperArch() {
  const mesh = new T.Mesh(
    (dentition ??= shape()),
    new T.MeshPhongMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      specular: 0x171315,
      shininess: 35,
      emissive: 0x261515,
    })
  )
  mesh.name = 'Haesol • upper arch'
  return mesh
}
