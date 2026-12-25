import { construct, sculpt } from './head-mesh.js'
import { upperArch } from './incisors.js'
import { orbital, blinkAt } from './eye-motion.js'
import { eyes } from './cornea.js'
import * as T from 'three'
import { skinSurface } from './dermis.js'
import { clamp } from './sim.js'
import { smooth, scale, profile, sample, physicalX, vertical } from './cranium.js'
export { skinPoint } from './cranium.js'
let geometry
// Shared parametric contour for the corneal surface, both lids, waterline,
// and individual lashes. The eyelids meet below the iris centre.
function eyeline(x, h) {
  const [w, f] = profile(h)
  return sample(x * scale, h, w, f) * 0.001
}
function eyelid(group, side, mat) {
  const n = 72,
    levels = 7,
    count = n + 1,
    p = new Float32Array(count * 2 * levels * 3),
    uv = new Float32Array(count * 2 * levels * 2),
    folds = new Float32Array(count * 2 * levels * 2),
    idx = []
  const coords = Array.from({ length: count }, (_, i) => orbital(side, i / n))
  for (const top of [0, levels])
    for (let j = 0; j < levels - 1; j++)
      for (let i = 0; i < n; i++) {
        const a = i + (j + top) * count
        idx.push(a, a + 1, a + count, a + 1, a + count + 1, a + count)
      }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(p, 3).setUsage(T.DynamicDrawUsage))
  g.setAttribute('uv', new T.BufferAttribute(uv, 2))
  g.setAttribute('lidFold', new T.BufferAttribute(folds, 2))
  g.setIndex(idx)
  const skin = new T.Mesh(g, mat)
  skin.frustumCulled = false
  group.add(skin)
  const roots = [],
    l = [],
    faces = []
  const pigments = []
  const strand = (x) => {
    const v = Math.sin(x * 5.12837 + side * 2.43) * 149.459
    return v - Math.floor(v)
  }
  for (const lower of [false, true])
    for (let i = lower ? 13 : 7; i < n - 1; i++) {
      if (lower && strand(i * 11.32) < 0.69) continue
      const u = i / n,
        rnd = strand(i * 31),
        cluster = strand(Math.floor(i / 3) + 43),
        sway = strand(i * 13.43) - 0.5
      const k = roots.length * 5
      roots.push({
        i,
        lower,
        spread:
          side * (u * u * 0.46 + 0.045 + 0.192 * (cluster - 0.5) + sway * 0.172 + 0.065 * (1 - (i % 3))),
        width: (lower ? 0.000045 : 0.000101) + (lower ? 0.000038 : 0.000061) * rnd,
        length:
          ((lower ? 0.00055 : 0.00181) + (lower ? 0.00129 : 0.00279) * Math.sin((u - 0.12) * 2.82)) *
          (0.63 + 0.41 * rnd + 0.205 * cluster),
        rnd,
        sway,
      })
      faces.push(k, k + 1, k + 2, k + 1, k + 2, k + 3, k + 2, k + 3, k + 4)
      l.push(...Array(15).fill(0))
      for (let j = 0; j < 5; j++) {
        const b = (lower ? 0.053 : 0.014) + 0.009 * rnd + (j === 4 ? 0.029 : 0)
        pigments.push(b * 1.36, b * 0.68, b * 0.59)
      }
    }
  const liner = roots.length * 5
  for (let i = 0; i < count; i++) {
    l.push(0, 0, 0, 0, 0, 0)
    pigments.push(0.017, 0.006, 0.007, 0.026, 0.012, 0.011)
    const k = liner + i * 2
    if (i > 0) faces.push(k - 2, k - 1, k, k - 1, k, k + 1)
  }
  const lashes = new T.BufferGeometry()
  lashes.setIndex(faces)
  const curl = new T.Float32BufferAttribute(l, 3).setUsage(T.DynamicDrawUsage)
  lashes.setAttribute('position', curl)
  lashes.setAttribute('color', new T.Float32BufferAttribute(pigments, 3))
  const fringe = new T.Mesh(lashes, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))
  fringe.frustumCulled = false
  group.add(fringe)
  let last = -1,
    lastHigh = -1,
    lastLow = -1
  return (shut, [high, low]) => {
    // Sub-pixel changes from eye drift do not require a new mesh.
    if (last === shut && Math.abs(high - lastHigh) < 0.0028 && Math.abs(low - lastLow) < 0.0028) return
    last = shut
    lastHigh = high
    lastLow = low
    for (let i = 0; i <= n; i++) {
      const { x, top, bottom, edge } = coords[i]
      const d = bottom - top
      const hTop = top + d * high,
        hBottom = bottom - d * low
      for (let j = 0; j < 2 * levels; j++) {
        const topRow = j < levels
        const n2 = topRow ? j : 2 * levels - 1 - j
        const w = n2 / (levels - 1)
        const a = topRow ? top - 12 - 7 * edge * shut : bottom + 7 + 4 * edge * shut
        const b = topRow ? hTop + 0.85 : hBottom - 0.84
        const h = a + (b - a) * w
        const thickness =
          0.000011 +
          0.00124 * edge * smooth(Math.min(1, w * (1.17 + 0.26 * shut))) +
          0.00035 * edge * (topRow ? 1 : 0.28) * Math.sin(w * Math.PI) ** 2 +
          0.000455 * edge * shut * Math.sin(w * Math.PI) ** 2
        const id = i + j * count
        p[3 * id] = physicalX(x * scale, h) * 0.001
        p[3 * id + 1] = vertical(h) * 0.001
        p[3 * id + 2] = eyeline(x, h) - thickness
        uv[2 * id] = (634 - 0.993 * x) / 1254
        // Sample the skin bordering the original illustration's eyes.
        // The fold shader transitions into a clean patch as it stretches.
        const swatch = topRow ? a + 16 * w : a - 8 * w
        uv[2 * id + 1] = 1 - swatch / 1254
        folds[2 * id] = i / n
        folds[2 * id + 1] = (topRow ? 1 : -1) * (1 + w)
      }
    }
    for (let j = 0; j < roots.length; j++) {
      const { i, lower, length, spread, width, rnd, sway } = roots[j]
      const a = 3 * (i + (lower ? levels : levels - 1) * count)
      const x = p[a] + sway * 0.000255,
        y = p[a + 1],
        z = p[a + 2] - 0.00006
      const rise = length * (lower ? -0.46 - 0.14 * rnd : 0.324 + 0.293 * rnd - 0.823 * shut)
      const dx = length * spread
      const dip = lower ? -0.000044 : -0.00032
      const k = j * 5
      curl.setXYZ(k, x - width, y, z)
      curl.setXYZ(k + 1, x + width, y, z)
      curl.setXYZ(k + 2, x + dx * 0.4 - width * 0.76, y + rise * 0.3 + dip, z - length * 0.57)
      curl.setXYZ(k + 3, x + dx * 0.4 + width * 0.76, y + rise * 0.3 + dip, z - length * 0.57)
      curl.setXYZ(k + 4, x + dx, y + rise, z - length)
    }
    for (let i = 0; i < count; i++) {
      const id = 3 * (i + (levels - 1) * count)
      const edge = coords[i].edge
      const rise = 0.00059 * edge * (0.57 + (0.78 * i) / n)
      const v = liner + i * 2,
        z = p[id + 2] - 0.000165
      curl.setXYZ(v, p[id], p[id + 1] - 0.000022, z)
      curl.setXYZ(v + 1, p[id], p[id + 1] + rise, z - 0.00009)
    }
    curl.needsUpdate = true
    g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true
    g.computeVertexNormals()
  }
}
// Separate, tapered brow fibres. Reuse the same displacement fields used
// by the upper face so the strands follow a brow raise or contraction.
let browShape
function brows(parent, skin) {
  if (!browShape) {
    const g = new T.BufferGeometry(),
      xyz = [],
      uv = [],
      tri = []
    const pick = (k) => {
      const f = Math.sin(k * 123.456) * 83.718
      return f - Math.floor(f)
    }
    for (const s of [-1, 1])
      for (let i = 0; i < 122; i++) {
        const t = (i + pick(i * 8 + s)) / 122
        const root = 12.4 + 44 * t
        const base =
          499 - 22 * t - 18 * Math.sin(t * Math.PI) + 9.5 * Math.cos(t * 2.85) - 22 * pick(i + s * 634)
        const l = 3.2 + 3.6 * pick(i * 117) + 2.44 * Math.sin(Math.PI * t)
        const slope = 0.18 + Math.min(1, t * 3.45) * 0.83
        const lift = 25.6 * Math.exp(-t * 3.42) + 3.3 - 16.2 * t
        const amount = 0.033 + 0.053 * pick(i * 52 + 0.43)
        for (let k = 0; k <= 3; k++) {
          const u = k / 3
          const x = (root + l * u * slope) * s
          const py =
            base -
            (lift + 5.8 * (pick(i * 131.4 + s) - 0.5)) * u -
            (3.5 + 3.7 * pick(i + 78)) * Math.sin(Math.PI * u)
          for (const side of [-1, 1]) {
            const h = py + (side * amount * (1 - u * 0.97)) / scale
            const id = xyz.length / 3
            xyz.push(
              physicalX(x, h) * 0.001,
              vertical(h) * 0.001,
              eyeline(x / scale, h) - (0.00024 + 0.00051 * Math.sin(Math.PI * u))
            )
            uv.push(0.526, h, 0)
            if (k && side === 1) tri.push(id - 3, id - 2, id, id, id - 1, id - 3)
          }
        }
      }
    g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
    g.setAttribute('land', new T.Float32BufferAttribute(uv, 3))
    g.setIndex(tri)
    g.computeVertexNormals()
    sculpt(g)
    browShape = g
  }
  const m = new T.Mesh(browShape, new T.MeshBasicMaterial({ color: 0x2f1a16, side: T.DoubleSide }))
  m.morphTargetInfluences = skin.morphTargetInfluences
  parent.add(m)
}
export function face(parent, field = false) {
  geometry ??= construct()
  const mat = skinSurface(field)
  const skin = new T.Mesh(geometry, mat)
  skin.name = 'Haesol • face'
  parent.add(skin)
  brows(parent, skin)
  parent.add(upperArch())
  const shade = new T.MeshPhongMaterial({
    map: mat.map,
    side: T.DoubleSide,
    emissive: 0x341916,
    specular: 0x1e1411,
    shininess: 23,
  })
  shade.userData.shut = { value: 0 }
  shade.onBeforeCompile = (shader) => {
    shader.uniforms.shut = shade.userData.shut
    shader.vertexShader =
      'attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nmargin=lidFold;lidPoint=position;'
      )
    shader.fragmentShader =
      'varying vec2 margin;varying vec3 lidPoint;uniform float shut;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      float w=abs(margin.y)-1.;
      float top=step(0.,margin.y);
      float mid=sin(3.14159*margin.x);
      float skinH=724.+lidPoint.y*5150.+3.*sin(11.*margin.x);
      vec3 pigment=texture2D(map,vec2(vMapUv.x,1.-skinH/1254.)).rgb;
      float edge=1.-smoothstep(.046,.133,abs(w-.93));
      float inner=1.-smoothstep(.025,.26,margin.x);
      vec3 tone=pigment*mix(vec3(.872,.69,.753),vec3(.901,.755,.686),top);
      tone*=.82+.185*mid;
      tone*=1.-.209*top*exp(-97.*(w-.274)*(w-.274));
      tone=mix(tone,vec3(.41,.174,.128),inner*.47);
      float weight=smoothstep(.0,.5,w)*(.4+top*shut*.6)*smoothstep(.0,.44,mid);
      diffuseColor.rgb=mix(diffuseColor.rgb,tone,weight);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.852,.689,.76),edge*(.32+.68*top));
      diffuseColor.rgb+=vec3(.064,.049,.039)*(1.-top)*edge*mid;
    `
      )
  }
  const pupils = eyes(parent, eyeline, scale)
  const lids = [eyelid(parent, 1, shade), eyelid(parent, -1, shade)]
  return (t, covered, emotion = 0, look = 0, breath = 0, shut = 0, effort) => {
    skin.morphTargetInfluences[2] = clamp(breath, 0, 1)
    skin.morphTargetInfluences[3] = effort?.round || 0
    skin.morphTargetInfluences[4] = effort?.spread || 0
    mat.userData.expression.value.set(emotion, breath, effort?.heat || 0)
    skin.morphTargetInfluences[0] = clamp(-emotion, 0, 1)
    skin.morphTargetInfluences[1] = clamp(emotion, 0, 1)
    mat.userData.helmet.value = covered ? 1 : 0
    const blink = blinkAt(t, shut, effort?.attention)
    shade.userData.shut.value = blink
    const margins = pupils(t, look, covered, blink, emotion, effort)
    for (const f of lids) f(blink, margins)
  }
}
