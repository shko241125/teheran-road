import { smoothPanels } from './stitched-normals.js'
import * as T from 'three'
// Millimetre-space surfaces for flexible gear. Emit all pieces of a
// garment into one indexed mesh. Share the normals across closed seams.
const { sin, cos, PI } = Math
export const taper = (x, p) => Math.sign(x) * Math.abs(x) ** p
export const clamp01 = (v) => Math.max(0, Math.min(1, v))
export const eased = (x) => {
  const u = clamp01(x)
  return u * u * (3 - 2 * u)
}
export function section(rows, value) {
  const last = rows.length - 1
  let i = 0
  while (i < last - 1 && value > rows[i + 1][0]) i++
  const a = rows[i],
    b = rows[i + 1],
    before = rows[Math.max(0, i - 1)],
    after = rows[Math.min(last, i + 2)]
  const dx = b[0] - a[0],
    t = clamp01((value - a[0]) / dx),
    u = t * t * (3 - 2 * t)
  const ans = []
  for (let k = 1; k < a.length; k++) {
    const da = (b[k] - before[k]) / (b[0] - before[0]),
      db = (after[k] - a[k]) / (after[0] - a[0])
    ans.push(a[k] + (b[k] - a[k]) * u + dx * t * (1 - t) * ((1 - t) * da - t * db))
  }
  return ans
}
const inks = new Map()
function ink(value) {
  if (!inks.has(value)) inks.set(value, new T.Color(value))
  return inks.get(value)
}
let material
export function cloth() {
  if (material) return material
  material = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 22,
    specular: 0x24232a,
    side: T.DoubleSide,
  })
  material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 loom;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nloom=position*1000.;')
    s.fragmentShader =
      'varying vec3 loom;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
       #include <color_fragment>
       vec2 xy=loom.xy+loom.zz*vec2(.445,.891);
       float rib=sin(10.38*xy.x+4.8*xy.y)*cos(11.4*xy.y-2.97*xy.x);
       float texel=max(length(dFdx(xy)),length(dFdy(xy)));
       float patina=sin(xy.x*1.665+sin(xy.y))*cos(xy.y*1.918+cos(xy.x));
       diffuseColor.rgb*=1.+.109*rib*(1.-smoothstep(.17,.44,texel))+.043*patina*(1.-smoothstep(.57,1.61,texel));
     `
        )
        .replace(
          '#include <opaque_fragment>',
          `
       float lint=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.27);
       outgoingLight+=diffuseColor.rgb*.124+vec3(.021,.022,.029)*lint;
       #include <opaque_fragment>
     `
        )
  }
  return material
}
export function parts(sign = 1) {
  const pos = [],
    tint = [],
    ids = [],
    pairs = [],
    sheets = []
  function point(v, col) {
    const [x, y, z, light = 1] = v
    pos.push(x * sign * 0.001, y * 0.001, z * 0.001)
    const c = ink(col)
    tint.push(c.r * light, c.g * light, c.b * light)
  }
  function grid(n, m, fn, color, { flip = false, loop = false } = {}) {
    const reverse = flip !== sign < 0
    sheets.push({ vertex: pos.length / 3, offset: ids.length, n, m, reverse })
    for (let j = 0; j <= m; j++) {
      const v = j / m
      const start = pos.length / 3
      for (let i = 0; i <= n; i++) {
        const u = i / n,
          p = fn(u, v, i, j)
        const d = pos.length / 3
        point(p, typeof color === 'function' ? color(u, v, p) : color)
        if (i && j) {
          const a = d - n - 2,
            b = a + 1,
            c = d - 1
          if (reverse) ids.push(a, c, d, d, b, a)
          else ids.push(a, b, d, d, c, a)
        }
      }
      if (loop) pairs.push([start, start + n])
    }
  }
  function cord(path, r, color, n = 16, rad = 5, flatten = 1) {
    const curve = new T.CatmullRomCurve3(path.map((a) => new T.Vector3(...a)))
    const frames = curve.computeFrenetFrames(n, false)
    const centers = curve.getSpacedPoints(n)
    grid(
      rad,
      n,
      (u, t, i, j) => {
        const q = centers[j],
          e = frames.normals[j],
          f = frames.binormals[j],
          h = typeof r === 'function' ? r(t) : r
        const a = h * cos(2 * PI * u),
          b = h * sin(2 * PI * u) * flatten
        return [
          q.x + a * e.x + b * f.x,
          q.y + a * e.y + b * f.y,
          q.z + a * e.z + b * f.z,
          0.92 + 0.08 * Math.cos(2 * PI * u),
        ]
      },
      color,
      { loop: true }
    )
  }
  function finish() {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geometry.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
    geometry.sheets = sheets
    geometry.setIndex(ids)
    smoothPanels(geometry)
    const normal = geometry.attributes.normal,
      u = new T.Vector3(),
      v = new T.Vector3()
    for (const [i, j] of pairs) {
      u.fromBufferAttribute(normal, i).add(v.fromBufferAttribute(normal, j)).normalize()
      normal.setXYZ(i, u.x, u.y, u.z)
      normal.setXYZ(j, u.x, u.y, u.z)
    }
    return geometry
  }
  return {
    grid,
    cord,
    finish,
    get count() {
      return pos.length / 3
    },
  }
}
export function addCloth(parent, g, name) {
  const mesh = new T.Mesh(g, cloth())
  mesh.name = name
  mesh.userData.keep = true
  parent.add(mesh)
  return mesh
}
