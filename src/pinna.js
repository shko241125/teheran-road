import * as T from 'three'
import { clamp } from './sim.js'
import { skinGrain } from './skin-grain.js'
// Helix and antihelix are volumes in an asymmetric polar patch. Share one
// indexed draw across both ears. Local coordinates are in millimetres.
let shape
function build() {
  const { sin, cos, exp } = Math
  const p = [],
    idx = [],
    tint = []
  const normal = new T.Color(0xc7826c),
    edge = new T.Color(0xe19e7c),
    pit = new T.Color(0x681e19),
    v = new T.Color()
  const bell = (x, y = 0) => exp(-x * x - y * y)
  const rows = 43,
    columns = 84
  for (const side of [-1, 1])
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= columns; i++) {
        const a = (i / columns) * 2 * Math.PI,
          r = j / rows
        const turn = clamp((r - 0.804) / 0.196, 0, 1)
        const radius = r - 0.201 * turn * turn
        const u = radius * sin(a),
          h = radius * cos(a)
        // The helix tilts toward the occiput. The thin lobe hangs forward.
        const y =
          -18.25 +
          h * (31.78 + 1.17 * h + u * 1.76) +
          1.21 * turn * turn -
          5.4 * h * turn * turn -
          1.16 * bell((u + 0.19) / 0.38, (h + 0.66) / 0.31)
        const z =
          1.71 +
          u * (18.26 + 4.3 * h) -
          0.92 * h * h +
          h * 5.6 -
          1.63 * turn +
          0.68 * bell((u + 0.79) / 0.2, h / 0.35) -
          1.31 * bell((u - 0.63) / 0.28, (h + 0.3) / 0.24)
        const rim =
          bell((r - 0.778 - 0.037 * u - 0.021 * sin(3 * a)) / 0.089) * (1 - clamp(-1.37 * h, 0, 0.87))
        const bowl = bell((u + 0.1) / 0.41, (h + 0.021) / 0.37)
        const tragus = bell((u + 0.554) / 0.139, (h + 0.093) / 0.17)
        const lobe = bell((u + 0.127) / 0.389, (h + 0.742) / 0.25)
        const crus = bell((u - 0.16 + 0.48 * h) / 0.172, (h - 0.296) / 0.173)
        const ridge = bell((u - 0.396 + 0.69 * (h - 0.09) ** 2) / 0.103, (h - 0.06) / 0.484)
        const shelf = bell((h - 0.136 - 0.21 * u - 0.17 * u * u) / 0.081, (u + 0.254) / 0.351)
        const notch = bell((u + 0.387) / 0.09, (h + 0.24) / 0.133)
        const anti = bell((u + 0.059) / 0.21, (h + 0.373) / 0.16)
        const fossa = bell((u + 0.116 + 0.62 * h) / 0.184, (h - 0.463) / 0.144)
        const canal = bell((u + 0.21 - 0.15 * h) / 0.196, (h + 0.027) / 0.221)
        const branch = bell((u - 0.316 + 0.36 * h) / 0.1, (h - 0.432) / 0.24)
        const fold =
          2.79 * shelf -
          1.51 * notch +
          3.13 * branch -
          1.47 * fossa +
          rim * 3.87 +
          ridge * 3.43 +
          tragus * 4.29 +
          lobe * 2.31 +
          anti * 1.74 +
          1.93 * crus
        const shell = 4.93 + 4.35 * u + 2.62 * h + fold - 2.19 * bowl - 2.21 * canal
        const f = turn
        // Roll the upper arc toward the skull and round out the bottom of
        // the lobe beneath the earring, including its hidden rear surface.
        const crown = 4.19 * bell((h - 0.867) / 0.158)
        const hem = 3.09 * bell((h + 0.878) / 0.134)
        const x = 72.44 + shell - crown - hem - (14.3 + Math.max(0, -h) * 1.6) * f * f
        const n = p.length / 3
        p.push(x * side * 0.001, y * 0.001, z * 0.001)
        const cavity = clamp(
          0.13 +
            0.62 * bowl +
            0.52 * canal +
            0.47 * fossa +
            0.44 * bell((r - 0.612 - 0.025 * u) / 0.08) +
            0.27 * notch +
            0.43 * f -
            0.24 * rim -
            0.03 * fold,
          0,
          1
        )
        v.copy(normal)
          .lerp(edge, clamp(fold * 0.178, 0, 1))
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
  // Periodic seam normals and the polar centres are shared logically.
  const normalAt = g.attributes.normal
  for (const base of [0, (rows + 1) * (columns + 1)]) {
    for (let j = 0; j <= rows; j++) {
      const start = base + j * (columns + 1)
      const mean = new T.Vector3()
      const end = j ? columns : 1
      for (let k = 0; k <= columns; k += end)
        mean.add(new T.Vector3().fromBufferAttribute(normalAt, start + k))
      mean.normalize()
      for (let k = 0; k <= columns; k += end) normalAt.setXYZ(start + k, mean.x, mean.y, mean.z)
    }
  }
  const m = new T.MeshPhongMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    specular: 0x31211c,
    emissive: 0x321412,
    shininess: 23,
  })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 auricle;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nauricle=position*1000.;')
    s.fragmentShader =
      skinGrain +
      'varying vec3 auricle;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
     #include <color_fragment>
     vec2 uvSkin=auricle.zy+auricle.xx*vec2(.243,.116);
     float fine=1.-smoothstep(.28,1.16,max(length(dFdx(uvSkin)),length(dFdy(uvSkin))));
     float grain=pore(uvSkin*2.89)-.5;
     float pink=pore(uvSkin*.371)-.5;
     diffuseColor.rgb*=1.+fine*(.082*grain+vec3(.015,-.074,-.081)*pink);
     float rim=smoothstep(79.,85.,abs(auricle.x));
     diffuseColor.rgb+=rim*vec3(.039,.005,.003);
    `
      )
  }
  return { g, m }
}
export function pinnae(parent) {
  const { g, m } = (shape ??= build())
  parent.add(new T.Mesh(g, m))
}
