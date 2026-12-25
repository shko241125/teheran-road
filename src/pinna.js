import * as T from 'three'
import { clamp } from './sim.js'
// Helix and antihelix are volumes in an asymmetric polar patch. Share one
// indexed draw across both ears. Local coordinates are in millimetres.
let shape
function build() {
  const { sin, cos, exp } = Math
  const p = [],
    idx = [],
    tint = []
  const normal = new T.Color(0xdd9679),
    edge = new T.Color(0xefad89),
    pit = new T.Color(0x6d302a),
    v = new T.Color()
  const bell = (x, y = 0) => exp(-x * x - y * y)
  const rows = 43,
    columns = 84
  for (const side of [-1, 1])
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= columns; i++) {
        const a = (i / columns) * 2 * Math.PI,
          r = j / rows
        const u = r * sin(a),
          h = r * cos(a)
        // The helix tilts toward the occiput. The thin lobe hangs forward.
        const y = -18.8 + h * (27.7 + 1.3 * h + u * 1.35)
        const z = 1.5 + u * (16.63 + 4.3 * h) - 0.95 * h * h + h * 4.8
        const rim = bell((r - 0.803) / 0.092) * (1 - clamp(-1.55 * h, 0, 0.87))
        const bowl = bell((u + 0.1) / 0.41, (h + 0.021) / 0.37)
        const tragus = bell((u + 0.554) / 0.139, (h + 0.093) / 0.17)
        const lobe = bell((u + 0.127) / 0.389, (h + 0.742) / 0.25)
        const crus = bell((u - 0.16 + 0.48 * h) / 0.172, (h - 0.296) / 0.173)
        const ridge = bell((u - 0.38 + 0.6 * (h - 0.09) ** 2) / 0.119, (h - 0.06) / 0.504)
        const anti = bell((u + 0.059) / 0.21, (h + 0.373) / 0.16)
        const fossa = bell((u + 0.116 + 0.62 * h) / 0.184, (h - 0.463) / 0.144)
        const canal = bell((u + 0.21 - 0.15 * h) / 0.196, (h + 0.027) / 0.221)
        const branch = bell((u - 0.316 + 0.36 * h) / 0.1, (h - 0.432) / 0.24)
        const fold =
          2.42 * branch -
          1.47 * fossa +
          rim * 4.86 +
          ridge * 3.97 +
          tragus * 3.84 +
          lobe * 2.31 +
          anti * 1.74 +
          1.93 * crus
        const shell = 5.09 + 4.37 * u + 3.86 * h + fold - 3.24 * bowl - 2.63 * canal
        const f = clamp((r - 0.85) / 0.15, 0, 1)
        const x = 74.4 + shell - (16.6 + Math.max(0, -h) * 3) * f * f
        const n = p.length / 3
        p.push(x * side * 0.001, y * 0.001, z * 0.001)
        const cavity = clamp(
          0.13 +
            0.78 * bowl +
            0.32 * canal +
            0.47 * fossa +
            0.52 * bell((r - 0.623) / 0.085) -
            0.24 * rim -
            0.03 * fold,
          0,
          1
        )
        v.copy(normal)
          .lerp(edge, clamp(fold * 0.15, 0, 1))
          .lerp(pit, cavity)
        tint.push(v.r, v.g, v.b)
        if (i && j) {
          const prev = n - columns - 1
          if (side > 0) idx.push(prev - 1, n - 1, n, n, prev, prev - 1)
          else idx.push(prev - 1, prev, n, n, n - 1, prev - 1)
        }
      }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return {
    g,
    m: new T.MeshPhongMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      specular: 0x31211c,
      emissive: 0x29110d,
      shininess: 17,
    }),
  }
}
export function pinnae(parent) {
  const { g, m } = (shape ??= build())
  parent.add(new T.Mesh(g, m))
}
