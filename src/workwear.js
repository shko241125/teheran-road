import { smoothPanels } from './stitched-normals.js'
import { portraitMap } from './texture-levels.js'
import preview from './gear-mip.webp'
import { radioBag, rigStraps } from './field-pack.js'
import { pouch } from './pouch.js'
import { bone, bendPanel } from './gear-bend.js'
import { gloved } from './gloves.js'
import { garmentUV } from './garment-uv.js'
import { shoes } from './boots.js'
import { neck } from './neck.js'
import * as T from 'three'
import suitMap from './haesol-gear.jpg'
import { mesh, bar, box, oval, material, trim, chrome, bake, unlit } from './models.js'
import { clamp } from './sim.js'
const graphite = 0x242636,
  midnight = 0x161925,
  steel = 0x6d7183,
  orange = 0xd5612b,
  rubber = 0x13141e,
  webbing = 0x30303d,
  cloth = 0x2a3045
const signpow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p)
const unit = 0.001398
let fabric
let statusLED
const lime = () => (statusLED ??= unlit(0x74fff7))
export function pivot(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  parent.add(g)
  g.position.set(x, y, z)
  return g
}
function fabricMaterial() {
  if (fabric) return fabric
  const map = portraitMap(suitMap, preview, [65, 68, 83], 8, 'gear')
  fabric = new T.MeshPhongMaterial({ map, specular: 0x171421, shininess: 16, side: T.DoubleSide })
  fabric.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute vec4 panel;varying vec4 patchTint;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n patchTint=panel;')
    shader.fragmentShader =
      'varying vec4 patchTint;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
       #include <map_fragment>
       vec2 thread=vMapUv*vec2(1194.,1350.);
       float mip=dot(fwidth(thread),vec2(.5));
       float rib=sin(3.14*thread.x)*cos(2.87*thread.y);
       float twill=sin((thread.x+thread.y)*2.1)*.046+rib*.065;
       // Orange fabric borders on the grey cutting guide. Suppress cool edge
       // bleed at the folded cuff, retaining the separate silver bands.
       float isShell=step(.42,patchTint.r)*step(patchTint.g,.24);
       float spill=smoothstep(.57,.98,diffuseColor.b/max(.002,diffuseColor.r));
       float mask=isShell*spill*smoothstep(.059,.22,diffuseColor.b);
       float grey=smoothstep(.04,.113,diffuseColor.b-diffuseColor.r)*smoothstep(.12,.27,diffuseColor.b);
       diffuseColor.rgb=mix(patchTint.rgb,diffuseColor.rgb,patchTint.a*(1.-max(mask,grey)));
       diffuseColor.rgb*=1.+(.99-smoothstep(.29,1.19,mip))*twill*patchTint.a;
    `
        )
        .replace(
          '#include <opaque_fragment>',
          `
       float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
       outgoingLight+=diffuseColor.rgb*.145+vec3(.038,.042,.054)*rim;
       #include <opaque_fragment>
    `
        )
  }
  return fabric
}
function interpolate(rows, h) {
  let i = 0
  while (i < rows.length - 2 && rows[i + 1][0] < h) i++
  const a = rows[i],
    b = rows[i + 1],
    t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1)
  const m = rows[Math.max(0, i - 1)],
    p = rows[Math.min(i + 2, rows.length - 1)]
  const point = (k) => {
    const a0 = a[k] ?? 0,
      b0 = b[k] ?? 0,
      delta = b0 - a0
    const r = 0.5 * (b0 - (m[k] ?? 0)),
      s = 0.5 * ((p[k] ?? 0) - a0)
    return a0 + delta * t * t * (3 - 2 * t) + t * (1 - t) * (r * (1 - t) - s * t)
  }
  return [point(1), point(2), point(3), point(4), point(5)]
}
// Garment cross sections: vertical landmark, half width, front and rear
// depth in mm, optional lateral and sagittal offsets. Limbs stay cylindrical
// through bends. UV seams fall on the inside and outside of each garment.
function pattern(
  parent,
  base,
  rows,
  {
    side = 1,
    power = 0.9,
    color = graphite,
    crease = 0,
    panels,
    warp,
    lining = null,
    surface = null,
    nu = 24,
    nv = 28,
  } = {}
) {
  const positions = [],
    uv = [],
    tags = [],
    index = []
  const tone = new T.Color()
  const direction = (a) => {
    const co = Math.cos(a),
      sn = Math.sin(a)
    return { a, co, sn, across: signpow(sn, power), depth: signpow(co, power) }
  }
  function at(h, { a, co, sn, across, depth }, offset = 0, row = interpolate(rows, h)) {
    const [r, f, b, x, z] = row
    const ripple =
      crease *
      (0.43 * Math.sin(h * 0.171 + sn * 2.91 + co * 5.4) +
        0.31 * Math.cos(h * 0.307 + sn * 4.64 - co * 2.14) +
        0.226 * Math.sin(h * 0.072 + 5 * a))
    const w = warp?.(h, co, sn, across) || {}
    const radius = offset + ripple * (w.wrinkle ?? 1) + (w.swell || 0)
    const px = x * unit + across * (r * unit + radius)
    const pz = z * 0.001 - depth * ((co > 0 ? f : b) * 0.001 + radius)
    return [px * side, (base - h - (w.hem || 0)) * unit, pz]
  }
  const start = rows[0][0],
    finish = rows.at(-1)[0]
  for (let face = 0; face < 2; face++) {
    const front = face === 0
    // Every horizontal ring samples the same angular columns.
    const columns = Array.from({ length: nu + 1 }, (_, i) => direction((i / nu - 0.5 + face) * Math.PI))
    for (let j = 0; j <= nv; j++) {
      const h = start + ((finish - start) * j) / nv
      const row = interpolate(rows, h)
      for (let i = 0; i <= nu; i++) {
        const angle = columns[i]
        const { co, across } = angle
        const v = panels?.(h, across, front, co) || {}
        const [x, y, z] = at(h, angle, 0, row)
        positions.push(x, y, z)
        uv.push((v.x || 354) / 1246, 1 - (v.y ?? h) / 1263)
        tone.setHex(v.color ?? color)
        if (v.shade !== undefined) tone.multiplyScalar(v.shade)
        const alpha = (v.opacity ?? (panels ? 0.956 : 0)) * clamp((Math.abs(co) - 0.065) / 0.31, 0, 1)
        tags.push(tone.r, tone.g, tone.b, alpha)
        const k = positions.length / 3 - 1
        if (i && j) {
          const a = k - nu - 2,
            b = k - nu - 1,
            c = k - 1
          if (side > 0) index.push(a, b, k, k, c, a)
          else index.push(a, c, k, k, b, a)
        }
      }
    }
  }
  // Cap hem and cuff openings. Give the cap its own vertices so the cloth
  // normals do not get pulled into the cross section.
  if (lining !== null) {
    // Follow the warped front opening with a rolled lip and recessed lining.
    // The hollow collar leaves room for the rib-knit undershirt and neck.
    const loops = nu * 2,
      span = loops + 1
    const baseIndex = positions.length / 3
    const sections = [
      [0, 0.0001, 0, 0xce622e],
      [0, -0.0015, 0.00154, 0xe38652],
      [0, -0.004, 0.00189, 0x884124],
      [1, -0.0055, 0, lining],
      [11, -0.0074, 0, lining],
      [26, -0.009, 0, 0x251e2a],
      [57, -0.012, 0, 0x1c1927],
      [85, -0.014, 0, 0x191728],
    ]
    for (let j = 0; j < sections.length; j++) {
      const [drop, offset, dy, col] = sections[j]
      for (let i = 0; i <= loops; i++) {
        const theta = (i / nu - 0.5) * Math.PI
        const p = at(start + drop, direction(theta), offset)
        positions.push(p[0], p[1] + dy, p[2])
        uv.push((i / loops) * 0.66, j * 0.121)
        tone.setHex(col)
        tags.push(tone.r, tone.g, tone.b, 0)
        if (i > 0 && j > 0) {
          const k = baseIndex + j * span + i
          index.push(k - span - 1, k - 1, k, k, k - span, k - span - 1)
        }
      }
    }
  }
  for (const bottom of [false, true]) {
    if (lining !== null && !bottom) continue
    const refs = []
    for (let face = 0; face < 2; face++) {
      const offset = (face * (nv + 1) + (bottom ? nv : 0)) * (nu + 1)
      for (let j = 0; j < nu; j++) refs.push(offset + j)
    }
    const first = positions.length / 3
    let xx = 0,
      yy = 0,
      zz = 0
    tone.setHex(color)
    for (const id of refs) {
      const [x, y, z] = positions.slice(id * 3, id * 3 + 3)
      positions.push(x, y, z)
      xx += x
      yy += y
      zz += z
      uv.push(0.29, 0.6)
      tags.push(tone.r, tone.g, tone.b, 0)
    }
    const total = refs.length,
      k = first + total
    positions.push(xx / total, yy / total, zz / total)
    uv.push(0.29, 0.6)
    tags.push(tone.r, tone.g, tone.b, 0)
    for (let j = 0; j < total; j++) {
      const a = first + j,
        b = first + ((j + 1) % total)
      if (bottom === (side === 1)) index.push(k, a, b)
      else index.push(k, b, a)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  if (surface) {
    const rgb = new Float32Array((tags.length / 4) * 3)
    for (let k = 0, i = 0; k < tags.length; k += 4) {
      rgb[i++] = tags[k]
      rgb[i++] = tags[k + 1]
      rgb[i++] = tags[k + 2]
    }
    geo.setAttribute('color', new T.BufferAttribute(rgb, 3))
  } else geo.setAttribute('panel', new T.Float32BufferAttribute(tags, 4))
  geo.sheets = [0, 1].map((i) => ({
    vertex: i * (nu + 1) * (nv + 1),
    offset: i * 6 * nu * nv,
    n: nu,
    m: nv,
    reverse: side < 0,
  }))
  geo.setIndex(index)
  smoothPanels(geo)
  // The two UV islands share the same physical seam. Average their
  // normals after closing both sides, keeping separate UV coordinates.
  const normal = geo.attributes.normal,
    avg = new T.Vector3(),
    adjacent = new T.Vector3()
  const offset = (nu + 1) * (nv + 1)
  for (let j = 0; j <= nv; j++)
    for (const k of [0, nu]) {
      const a = j * (nu + 1) + k,
        b = j * (nu + 1) + offset + nu - k
      for (const attr of [normal, geo.attributes.color]) {
        if (!attr) continue
        avg.fromBufferAttribute(attr, a).add(adjacent.fromBufferAttribute(attr, b))
        if (attr === normal) avg.normalize()
        else avg.multiplyScalar(0.5)
        attr.setXYZ(a, avg.x, avg.y, avg.z)
        attr.setXYZ(b, avg.x, avg.y, avg.z)
      }
    }
  mesh(parent, geo, surface || fabricMaterial())
  // Return attachment points for recessed pockets and straps.
  return (h, x, dist = 0.0018, rear = false) => {
    const [r, , , mid] = interpolate(rows, h)
    const a = Math.asin(signpow(clamp((x - mid) / r, -1, 1), 1 / power))
    return at(h, direction(rear ? Math.PI - a : a), dist)
  }
}
function braid(parent, path, r, c, n = 18) {
  const line = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)))
  return mesh(parent, new T.TubeGeometry(line, n, r, 5), material(c))
}
function tag(parent, x, y, z, w, h, atlas, facing = 1) {
  const [left, top, right, bottom] = atlas
  const g = new T.PlaneGeometry(w, h)
  const uv = g.attributes.uv
  for (let i = 0; i < 4; i++)
    uv.setXY(
      i,
      (left + (right - left) * uv.getX(i)) / 1246,
      1 - (top + (bottom - top) * (1 - uv.getY(i))) / 1263
    )
  g.setAttribute('panel', new T.Float32BufferAttribute(Array(4).fill([1, 1, 1, 1]).flat(), 4))
  mesh(parent, g, fabricMaterial(), x, y, z).rotation.y = facing > 0 ? 0 : Math.PI
}
function chest(body) {
  const rows = [
    [212, 48, 48, 58, 0, 2],
    [224, 69, 73, 75],
    [235, 91, 83, 85],
    [254, 114, 94, 99],
    [281, 129, 105, 104],
    [318, 134, 122, 105],
    [351, 130, 136, 103],
    [379, 122, 132, 99],
    [411, 109, 112, 96],
    [444, 100, 99, 92],
    [485, 109, 104, 102],
    [510, 111, 106, 104],
    [531, 104, 98, 97],
    [544, 101, 96, 95],
  ]
  const front = (h) =>
    interpolate(
      [
        [212, 47],
        [245, 88],
        [300, 109],
        [342, 108],
        [385, 102],
        [425, 96],
        [477, 103],
        [531, 100],
      ],
      h
    )[0]
  const jacket = pattern(body, 565, rows, {
    color: graphite,
    crease: 0.0047,
    nu: 46,
    nv: 66,
    power: 0.89,
    panels: (h, a, frontFace, co) => {
      const x = frontFace ? 355 - front(h) * a : 888 + 0.927 * front(h) * a
      const edge = Math.abs(a)
      return { x, color: h < 324 ? orange : graphite, opacity: edge > 0.91 ? 0.58 : 0.986 }
    },
    warp: (h, c, s, a) => ({
      wrinkle: 0.6 + 0.53 * (h > 370),
      swell: h > 290 && h < 425 ? 0.0033 * Math.cos(a * 8) * Math.abs(c) : 0,
    }),
  })
  // Soft rib-knit neck seal, inner collar and a raised open storm flap.
  pattern(
    body,
    565,
    [
      [197, 34, 48, 53],
      [198, 37, 54, 58],
      [201, 38, 57, 59],
      [204, 38, 58, 61],
      [215, 41, 65, 65],
      [233, 46, 68, 69],
      [284, 43, 106, 69],
    ],
    {
      color: midnight,
      nu: 82,
      nv: 38,
      warp: (h, c, s) => ({
        hem: ((5.41 * Math.max(0, c) ** 3 - 2.77 * s + 1.46 * Math.cos(4 * s)) * (281 - h)) / 84,
        swell: 0.00086 * Math.cos(59 * Math.acos(c)) + 0.00162 * Math.cos(0.386 * h + 4 * s),
      }),
      panels: (h, a, c, co) => ({
        x: 355 - 21 * a,
        y: clamp(h, 212, 228),
        opacity: 0.36,
        color: h < 201 ? 0x46404a : 0x202230,
        shade: 1 + 0.33 * Math.cos(59 * Math.acos(co)),
      }),
    }
  )
  const storm = pattern(
    body,
    565,
    [
      [181, 59, 87, 82],
      [188, 63, 88, 86],
      [207, 60, 81, 87],
      [221, 64, 81, 86],
      [238, 78, 85, 91],
      [261, 90, 91, 95],
      [280, 88, 95, 99],
    ],
    {
      color: orange,
      lining: 0x392331,
      crease: 0.00285,
      nu: 48,
      nv: 30,
      warp: (h, co, s, a) => ({
        hem:
          (Math.max(0, co) ** 7 * 66 + 4.2 * s + 1.82 * Math.sin(7.1 * a)) *
          Math.max(0, 1 - (h - 181) / 90),
        swell: -0.008 * Math.max(0, co) ** 4 + 0.001 * Math.sin(h * 0.7),
      }),
      panels: (h, a, front) => ({
        x: front ? 355 - a * 58 : 896 + a * 56,
        y: front ? Math.max(202, h + Math.max(0, 1 - Math.abs(a) * 1.8) * 21) : Math.max(191, h),
        opacity: 0.86,
      }),
    }
  )
  for (const sign of [-1, 1]) {
    const lip = Array.from({ length: 71 }, (_, k) =>
      storm(185, sign * 62.02 * Math.sin((Math.PI * k) / 70), 0.00087, k > 35)
    )
    braid(body, lip, 0.00084, 0xa64a23, 76)
    const tape = Array.from({ length: 27 }, (_, k) => storm(182 + 3.58 * k, sign * 4.4, 0.00332))
    braid(body, tape, 0.0031, midnight, 31)
  }
  // Contoured zip tape and narrow reflective piping on each side.
  const columns = Array.from({ length: 28 }, (_, i) => 280 + i * 9.4)
  const seam = (x, extra) => columns.map((h) => jacket(h, x, extra))
  braid(body, seam(0, 0.0036), 0.0043, midnight, 34)
  for (const s of [-1, 1]) {
    braid(body, seam(s * 5, 0.0021), 0.0011, 0xab461c, 28)
    const pocket = Array.from({ length: 10 }, (_, i) => jacket(422 + 9.02 * i, s * (63 + i * 1.96), 0.0048))
    braid(body, pocket, 0.0041, graphite, 12)
    const [a, b, c] = pocket[0]
    box(body, a, b - 0.012, c - 0.002, 0.008, 0.03, 0.007, midnight, 0.002)
    const [x, y, z] = jacket(326, 89 * s, 0.017)
    const adjust = box(body, x, y, z, 0.044, 0.032, 0.013, midnight, 0.004)
    adjust.rotation.y = -0.473 * s
    adjust.rotation.z = 0.23 * s
    box(body, x, y, z - 0.007, 0.036, 0.007, 0.005, steel, 0.001).rotation.y = -0.473 * s
  }
  rigStraps(body, jacket)
  const v = jacket(290, 0, 0.026)
  box(body, 0, v[1], v[2] - 0.005, 0.046, 0.023, 0.016, midnight, 0.004)
  for (const s of [-1, 1]) box(body, s * 0.017, v[1], v[2] - 0.013, 0.005, 0.021, 0.003, steel)
  const zip = jacket(310, 0, 0.008)
  box(body, ...zip, 0.009, 0.031, 0.006, 0x4f5362, 0.002)
  const radio = pivot(body, ...jacket(262, -77, 0.035))
  radio.rotation.y = 0.49
  box(radio, 0, 0, 0, 0.054, 0.074, 0.032, midnight, 0.009)
  box(radio, 0, 0.003, -0.016, 0.045, 0.057, 0.008, webbing, 0.004)
  for (let j = 0; j < 5; j++) box(radio, 0, -0.011 + j * 0.005, -0.021, 0.036, 0.002, 0.003, rubber)
  box(radio, 0.011, 0.02, -0.022, 0.014, 0.003, 0.003, lime())
  bar(radio, [-0.019, 0.016, 0.003], [-0.019, 0.064, 0.001], 0.004, midnight)
  bake(radio)
  const coil = []
  for (let i = 0; i <= 84; i++) {
    const u = i / 84,
      angle = u * 2 * Math.PI * 13
    coil.push([
      radio.position.x - 0.054 * u + 0.005 * Math.cos(angle),
      radio.position.y - 0.029 - 0.132 * Math.sin(u * 2.41),
      radio.position.z - 0.062 * Math.sin(u * 2.6) + 0.006 * Math.sin(angle) + 0.066 * u,
    ])
  }
  braid(body, coil, 0.0029, midnight, 126)
}

function radioPack(parent) {
  const pack = pivot(parent, 0, 0.275, 0.104)
  radioBag(pack)
  tag(pack, 0, 0.064, 0.1235, 0.117, 0.051, [860, 308, 942, 344])
  box(pack, 0, 0.099, 0.125, 0.052, 0.004, 0.004, lime(), 0.001)
  for (const s of [-1, 1])
    for (const y of [0.093, 0.041, -0.028, -0.08])
      oval(pack, s * 0.059, y, 0.123, 0.00276, 0.00276, 0.0017, 0x555364)
  for (let j = 0; j < 6; j++)
    box(pack, -0.031, -0.065 + 0.009 * j, 0.124, 0.082, 0.004, 0.003, rubber, 0.001)
  box(pack, 0.043, -0.048, 0.126, 0.038, 0.033, 0.004, midnight, 0.002)
  for (let i = 0; i < 4; i++)
    box(pack, 0.032 + i * 0.0074, -0.048, 0.13, 0.003, 0.017, 0.001, i > 2 ? 0xb97142 : lime())
  bar(pack, [0.08, 0.111, 0.074], [0.1, 0.232, 0.084], 0.0044, rubber)
  bar(pack, [0.08, 0.111, 0.074], [0.087, 0.153, 0.078], 0.0094, webbing)
  bar(pack, [0.086, 0.149, 0.078], [0.087, 0.156, 0.078], 0.0096, steel)
  oval(pack, 0.1, 0.232, 0.084, 0.0054, 0.0054, 0.0054, rubber)
  braid(
    pack,
    [
      [-0.044, 0.141, 0.057],
      [-0.038, 0.16, 0.057],
      [0.036, 0.16, 0.057],
      [0.044, 0.141, 0.057],
    ],
    0.006,
    midnight
  )
  bake(pack)
}
function belt(hips) {
  pattern(
    hips,
    565,
    [
      [518, 97, 94, 95],
      [534, 114, 105, 111],
      [558, 119, 108, 113],
      [589, 125, 112, 119],
      [624, 126, 111, 123],
      [640, 107, 93, 104],
      [650, 66, 72, 79],
      [654, 14, 14, 18],
    ],
    {
      power: 0.9,
      crease: 0.0036,
      color: cloth,
      nu: 36,
      nv: 23,
      panels: (h, a, f) => ({ x: f ? 354 - 103 * a : 888 + 103 * a, y: h, opacity: 0.95 }),
    }
  )
  pattern(
    hips,
    565,
    [
      [521, 109, 98, 97],
      [525, 114, 109, 111],
      [538, 116, 111, 115],
      [556, 118, 112, 116],
      [558, 113, 109, 110],
    ],
    {
      power: 0.95,
      color: webbing,
      nu: 36,
      nv: 8,
      panels: (h, a, f) => ({ x: f ? 358 - 106 * a : 895 + 106 * a, y: clamp(h, 531, 550), opacity: 0.88 }),
    }
  )
  box(hips, 0, 0.034, -0.112, 0.062, 0.041, 0.016, midnight, 0.005)
  for (const s of [-1, 1]) {
    box(hips, 0.026 * s, 0.034, -0.122, 0.007, 0.038, 0.003, steel, 0.001)
    box(hips, 0.075 * s, 0.034, -0.102, 0.013, 0.055, 0.012, cloth, 0.002).rotation.y = -s * 0.426
    box(hips, 0.081 * s, 0.033, 0.108, 0.015, 0.057, 0.012, cloth, 0.002).rotation.y = s * 0.489
    box(hips, 0.152 * s, 0.038, 0.023, 0.037, 0.058, 0.077, midnight, 0.007)
    box(hips, 0.172 * s, 0.04, 0.023, 0.008, 0.04, 0.063, webbing, 0.002)
  }
}
function sleeve(body, s, seated = false) {
  const shoulder = bone(body, 0.171 * s, (565 - 276) * unit, 0.005),
    elbow = bone(shoulder, 0, -0.263, 0),
    hand = pivot(elbow, 0, -0.227, 0)
  const armPanels = (h, a, f, co) => {
    const stripe = (h > 330 && h < 344) || (h > 352 && h < 366)
    const x = garmentUV(false, h - 4 * a, a, f, s)
    return {
      x,
      y: h - 4 * a,
      color: stripe ? 0xddd5cb : !f && h > 433 && h < 517 ? webbing : orange,
      opacity: h > 244 && h < 577 ? (stripe ? 0.36 : 0.89) : 0.27,
    }
  }
  const rest = new T.Group()
  pattern(
    rest,
    276,
    [
      [229, 2, 5, 6, -30],
      [238, 23, 39, 48, -20],
      [251, 35, 51, 57, -11],
      [270, 36, 58, 59],
      [297, 39, 63, 66],
      [331, 38, 61, 66],
      [355, 39, 59, 64],
      [385, 35, 58, 61],
      [414, 34, 54, 54],
      [435, 32, 51, 54],
      [450, 31, 51, 53],
      [463, 32, 49, 54],
      [476, 32, 48, 52],
      [495, 35, 52, 56],
      [523, 34, 52, 54],
      [553, 29, 45, 44],
      [577, 25, 38, 39],
      [594, 22, 34, 34],
      [606, 21, 31, 32],
      [615, 18, 25, 26],
    ],
    {
      side: s,
      power: 0.952,
      color: orange,
      crease: 0.0041,
      nu: 24,
      nv: 82,
      panels: armPanels,
      warp: (h, c, a) => ({
        wrinkle:
          h > 597 ? 0.18 : h > 406 ? 0.87 + 0.46 * Math.cos(a * 2.74) : h > 329 && h < 366 ? 0.32 : 0.721,
        swell:
          -0.00382 * Math.exp(-(((h - 463) / 8) ** 2)) * Math.max(0, c) +
          0.00123 * Math.sin(a * 8.7) * Math.max(0, c),
      }),
    }
  )
  bendPanel(body, rest.children[0], shoulder, elbow, s < 0 ? 'Left sleeve' : 'Right sleeve', 0.071)
  // Sewn silver safety bands follow the conic sleeve instead of floating cylinders.
  for (const h of [333, 352]) {
    pattern(
      shoulder,
      276,
      [
        [h, 40, 64, 68],
        [h + 1, 41, 65, 69],
        [h + 11, 41, 65, 69],
        [h + 12, 39, 64, 67],
      ],
      {
        side: s,
        power: 0.95,
        color: 0xc5c4c3,
        crease: 0.00095,
        nu: 22,
        nv: 4,
        warp: (_, co, sn) => ({ hem: -5 * sn }),
        panels: (_, a, f) => ({ x: f ? 210 - 19 * a : 750 + 19 * a, y: 340 - 6 * a, opacity: 0.215 }),
      }
    )
  }
  box(shoulder, 0.051 * s, -0.026, 0.004, 0.011, 0.045, 0.057, 0x973f29, 0.003)
  box(shoulder, 0.056 * s, -0.025, 0.005, 0.004, 0.038, 0.051, orange, 0.002)
  for (let i = 0; i < 2; i++)
    box(shoulder, 0.059 * s, -0.032 + i * 0.01, 0.004, 0.002, 0.004, 0.029, i ? graphite : 0xeee4cb)
  pattern(
    elbow,
    447,
    [
      [573, 24, 36, 36],
      [580, 28, 43, 43],
      [584, 28, 43, 43],
      [593, 24, 38, 38],
      [604, 22, 37, 37],
      [607, 22, 36, 36],
      [609, 21, 34, 34],
    ],
    {
      side: s,
      color: graphite,
      nu: 25,
      nv: 12,
      panels: (h) => ({
        color: h < 582 ? 0x9d482c : h > 605 ? midnight : graphite,
        opacity: 0,
        shade: 0.84 + 0.16 * Math.sin(h * 1.04),
      }),
    }
  )
  if (!seated) gloved(hand, s)
  return { shoulder, elbow, hand }
}

function trousers(hips, s) {
  const rest = new T.Group(),
    thigh = bone(hips, s * 0.081, -0.031, 0)
  const shin = bone(thigh, 0, -0.416, 0),
    kneeGuide = bone(thigh, 0, -0.416, 0),
    foot = pivot(shin, 0, -0.395, 0)
  const paint = (h, a, f) => {
    const seam = f
      ? Math.abs(((Math.abs(h - 883) / 60) ** 3 + (Math.abs(a) / 0.821) ** 3) ** (1 / 3) - 1)
      : 9
    return {
      x: garmentUV(true, h, a, f, s),
      y: h,
      opacity: 0.916 - 0.312 * Math.exp(-890 * seam * seam),
      color: seam < 0.078 ? 0x775f51 : cloth,
    }
  }
  const leg = pattern(
    rest,
    587,
    [
      [542, 30, 49, 62],
      [559, 47, 81, 93],
      [587, 56, 97, 107],
      [617, 62, 104, 109],
      [645, 63, 99, 103],
      [688, 60, 99, 92],
      [733, 58, 94, 93],
      [767, 54, 89, 91],
      [825, 47, 74, 78],
      [856, 44, 69, 66],
      [880, 43, 68, 63],
      [891, 43, 67, 64],
      [911, 44, 65, 69],
      [942, 41, 61, 74, 0, 4],
      [984, 41, 58, 72, 0, 7],
      [1015, 39, 53, 68, 0, 6],
      [1045, 36, 52, 58, 0, 3],
      [1077, 36, 55, 57],
      [1091, 33, 48, 54],
      [1106, 26, 43, 47],
      [1113, 27, 41, 48],
    ],
    {
      side: s,
      power: 0.924,
      color: cloth,
      crease: 0.0043,
      nu: 30,
      nv: 112,
      panels: paint,
      warp: (h, co, sn) => ({
        wrinkle: 0.8 + 0.4 * Math.exp(-(((h - 844) / 54) ** 2)),
        swell: 0.0038 * Math.max(0, co) * Math.exp(-(((h - 883) / 49) ** 4 + (sn / 0.85) ** 4)),
      }),
    }
  )
  bendPanel(hips, rest.children[0], thigh, shin, 'Patrol • articulated trousers', 0.102, -1, kneeGuide)
  pouch(thigh, s)
  braid(thigh, [leg(667, 61, 0.001), leg(763, 55, 0.002), leg(804, 49, 0.001)], 0.0016, 0x665142)
  shoes(foot, s)
  return { thigh, shin, foot, kneeGuide }
}
export function suit(body, hips) {
  chest(body)
  radioPack(body)
  belt(hips)
  const throat = neck(body)
  const sides = []
  for (const s of [-1, 1]) {
    const limbs = { ...trousers(hips, s), ...sleeve(body, s) }
    for (const o of Object.values(limbs)) bake(o)
    sides.push({ s, ...limbs })
  }
  sides.throat = throat
  bake(body)
  bake(hips)
  return sides
}

// Only the parts visible above the door line are needed in the studio.
// Keep the sleeve pivots independent to solve both arms in cabin space.
let seatedPanels
function fieldPanels() {
  if (seatedPanels) return seatedPanels
  const base = fabricMaterial()
  seatedPanels = base.clone()
  seatedPanels.onBeforeCompile = (shader) => {
    base.onBeforeCompile(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `
       #include <color_fragment>
       float suitDye=smoothstep(.065,.31,diffuseColor.r-diffuseColor.b);
       vec3 neutral=vec3(.68,.73,.8)*diffuseColor.r;
       diffuseColor.rgb=mix(diffuseColor.rgb,neutral,suitDye);
    `
    )
  }
  return seatedPanels
}
export function drivingSuit(parent, field = false) {
  const body = pivot(parent, 0, -0.644, 0)
  chest(body)
  const throat = neck(body)
  const arms = [-1, 1].map((side) => {
    const { shoulder, elbow, hand } = sleeve(body, side, true)
    hand.removeFromParent()
    elbow.removeFromParent()
    body.add(elbow)
    bake(shoulder)
    bake(elbow)
    return { side, shoulder, elbow }
  })
  arms.throat = throat
  bake(body)
  if (field)
    body.traverse((o) => {
      if (o.material === fabric) o.material = fieldPanels()
    })
  return arms
}

export { pattern, braid, gloved, shoes }
