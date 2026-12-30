// Tailoring dimensions in millimetres, in the 219 bind pose (+Z forward).
// Each choice is a complete, opaque garment, including the sports base layer.
// Do not create a separate undressed torso, even briefly while changing.
import * as T from 'three'
import { canvasTexture } from './surface.js'
import { clamp } from './sim.js'
const ease = (x) => {
  const t = clamp(x, 0, 1)
  return t * t * (3 - 2 * t)
}

const { sin, cos, abs, max, min, PI, exp } = Math
const skin = 0xe6b6a0,
  ink = 0x202337,
  trim = 0x6ef0da,
  piping = 0x424a66,
  white = 0xf3eee8
const bell = (x) => exp(-x * x)
const mix = (a, b, v) => a + (b - a) * v
function spine(y) {
  if (y < 1150) return ['Hips', 'Spine', ease((y - 1040) / 110)]
  if (y < 1270) return ['Spine', 'Spine1', ease((y - 1150) / 120)]
  return ['Spine1', 'Spine2', ease((y - 1270) / 128)]
}
// Adjacent meridians share vertices (including the last and first). The
// fabric shader uses bind positions, so the knit follows the bent joints.
function panels(bones) {
  const p = [],
    uv = [],
    pattern = [],
    dye = [],
    index = [],
    joints = [],
    weights = [],
    color = new T.Color()
  function loft(rows, n, cut) {
    const start = p.length / 3
    for (let i = 0; i < rows.length; i++)
      for (let k = 0; k < n; k++) {
        const a = (k * 2 * PI) / n
        const [x, y, z, tint, [b, c, f], ao = 1] = cut(rows[i], sin(a), cos(a), a, i)
        color.setHex(tint)
        uv.push(start ? 1 : 0, i)
        pattern.push(x, y, z)
        // Convert tailoring coordinates to Isol's native -Z bind frame.
        const arm = /Arm|Hand/.test(b)
        const leg = /Leg|Foot/.test(b)
        const along = clamp((1444 - y) / 433, 0, 1)
        const u = leg ? ease((y - 170) / 485) : 1
        const ax = arm ? x + Math.sign(x) * (-12 + 55 * along) : 0.91 * x
        const ay = arm ? y - 29 + 35 * along : y * (0.996 - 0.041 * u) + max(0, y - 1300) * 0.097
        const az = arm ? z + 10 + 21 * bell((y - 1220) / 120) : leg ? z * 0.9 + 52 * (1 - u) : z * 0.89
        p.push(-ax * 0.001, ay * 0.001, -az * 0.001)
        dye.push(color.r * ao, color.g * ao, color.b * ao)
        joints.push(bones[b], bones[c], 0, 0)
        weights.push(1 - f, f, 0, 0)
        const h = start + i * n + k,
          l = start + i * n + ((k + 1) % n)
        if (i) index.push(h - n, l - n, h, h, l - n, l)
      }
  }
  function finish() {
    const g = new T.BufferGeometry()
    for (const [key, values, stride] of [
      ['position', p, 3],
      ['uv', uv, 2],
      ['pattern', pattern, 3],
      ['color', dye, 3],
      ['skinWeight', weights, 4],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(values, stride))
    g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(joints), 4))
    g.setIndex(index)
    g.computeVertexNormals()
    return g
  }
  return { loft, finish }
}
let transfer
function stamp() {
  return (transfer ??= canvasTexture(512, 256, (c) => {
    c.fillStyle = '#141c31'
    c.fillRect(0, 0, 512, 256)
    c.fillStyle = '#ff6934'
    c.fillRect(15, 14, 28, 228)
    c.fillStyle = '#f1f8ff'
    c.font = 'italic 1000 149px sans-serif'
    c.fillText('219', 61, 150)
    c.font = 'bold 50px sans-serif'
    c.fillText('N I G H T L I N E', 65, 221, 420)
    c.fillStyle = '#82f4de'
    for (let i = 0; i < 5; i++) c.fillRect(371 + i * 24, 137 - 24 * i, 13, 16 + 24 * i)
  }))
}
const patterns = {
  tee: `
    // A continuous ribbed collar with two rows of edge stitching.
    float rim=length(vec2((cut.x+4.)*.96,(cut.z+14.)*1.15));
    if(panel<.5&&cut.y>1434.){
      float neck=smoothstep(74.,76.,rim);
      vec3 collar=mix(vec3(.018,.020,.048),vec3(.065,.08,.12),.5+.5*sin(1.32*rim));
      vec3 band=mix(collar,vec3(.85,.82,.77),smoothstep(91.,94.,rim));
      diffuseColor.rgb=mix(vec3(.72,.437,.312),band,neck);
    }
    if(panel<.5&&cut.y<1110.)diffuseColor.rgb=vec3(.021,.024,.046);
  `,
  sport: `
    if(panel<.5&&cut.y>1250.){
      float arm=abs(cut.x+4.);
      float strap=abs(arm-89.+.16*(cut.y-1430.))-23.;
      float neckline=cut.y-1411.-.007*arm*arm;
      float fabric=min(max(neckline,cut.y-1468.),strap);
      fabric=max(fabric,cut.y-1509.);
      vec3 cloth=mix(vec3(.013,.018,.041),vec3(.055,.069,.119),smoothstep(98.,136.,arm));
      cloth=mix(cloth,vec3(.124,.652,.528),.88*(1.-smoothstep(1.,2.6,abs(fabric+5.))));
      diffuseColor.rgb=mix(cloth,vec3(.74,.469,.361),smoothstep(-1.,1.,fabric));
    }
  `,
  denim: `
    if(cut.y>211.){
      vec3 denim=vec3(.048,.111,.222);
      float u=abs(cut.x+5.),v=cut.y;
      float abrasion=sin(.142*v+.028*u)+.4*cos(.197*v-.08*u);
      float streak=sin(cut.y*1.3+u*.19)*.034+.022*cos(.62*cut.y);
      float wash=exp(-pow(abs((u-91.)/51.),2.))*(.35+.16*abrasion);
      float seam=abs(u-185.+max(0.,v-1010.)*.32);
      float edge=abs(v-1113.);
      float pocket=abs(v-1071.+.0036*(u-50.)*(u-50.));
      if(cut.z<0.)pocket=min(abs(v-1020.),min(abs(u-44.),abs(u-137.)));
      float join=min(min(seam,min(edge,abs(v-1077.))),u+max(0.,966.-v));
      if(v>932.&&u>43.&&u<175.)join=min(join,pocket);
      vec3 cloth=denim*(1.+streak+.19*abrasion*(1.-smoothstep(0.,70.,abs(v-516.)))+wash);
      if(v>1078.)cloth*=.73;
      if(cut.z>0.&&length(vec2(u,v-1096.))<8.)cloth=vec3(.41,.24,.092);
      cloth*=.59+.41*smoothstep(0.,3.,join);
      float thread=1.-smoothstep(.45,1.4,abs(join-3.8));
      diffuseColor.rgb=mix(cloth,vec3(.55,.34,.151),thread*(.48+.27*sin(1.3*(u+v))));
    }
  `,
}
function textile(style) {
  const print = style === 'tee' || style === 'sport'
  const fabric = patterns[style] || ''

  const m = new T.MeshPhongMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    shininess: 21,
    specular: 0x12111a,
  })
  m.customProgramCacheKey = () => 'tailor-' + style
  m.onBeforeCompile = (s) => {
    if (print) s.uniforms.stamp = { value: stamp() }
    s.vertexShader =
      'attribute vec3 pattern;varying float panel;varying vec3 cut;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n cut=pattern;panel=uv.x;')
    s.fragmentShader =
      'varying float panel; uniform sampler2D stamp; varying vec3 cut;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      ${fabric}
      ${
        print
          ? `
        vec2 decal=(cut.xy-vec2(37.,1344.))/vec2(78.,39.);
        if(cut.z>0.&&panel<.5&&min(decal.x,decal.y)>.0&&max(decal.x,decal.y)<1.)
          diffuseColor.rgb=texture2D(stamp,decal).rgb;
      `
          : ''
      }
    `
        )
        .replace(
          '#include <opaque_fragment>',
          `
      vec2 st=vec2(cut.x+.74*cut.z,cut.y);
      float f=1.-smoothstep(.3,2.,length(fwidth(st)));
      float thread=(sin(st.y*4.6)+cos(st.x*4.4-st.y*1.6))*.044*f;
      float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight=outgoingLight*.885+diffuseColor.rgb*.17+vec3(.031,.046,.072)*edge;
      outgoingLight*=1.+thread;
      #include <opaque_fragment>
    `
        )
  }
  return m
}
function upper(part, tee) {
  const waist = [
    [1106, 159, 126],
    [1110, 161, 126],
    [1113, 160, 124],
    [1116, 159, 123],
    [1122, 156, 119],
    [1136, 148, 108],
    [1159, 141, 101],
    [1187, 144, 102],
    [1217, 147, 104],
  ]
  const ribs = [
    [1091, 135, 88],
    [1122, 132, 88],
    [1153, 123, 84],
    [1183, 122, 82],
    [1208, 128, 85],
    [1221, 132, 89],
    [1224, 135, 92],
    [1229, 136, 93],
    [1232, 136, 94],
    [1237, 136, 95],
    [1247, 135, 95],
    [1250, 135, 96],
  ]
  const high = [
    [1265, 138, 98],
    [1281, 142, 103],
    [1304, 149, 109],
    [1330, 154, 114],
    [1353, 157, 116],
    [1371, 160, 114],
    [1386, 165, 111],
    [1402, 174, 107],
    [1418, 182, 104],
    [1434, 190, 101],
    [1448, 197, 98],
    [1461, 197, 93],
    [1473, 190, 89],
    [1485, 174, 83],
    [1494, 144, 76],
    [1504, 110, 68],
    [1510, 87, 61],
    [1518, 68, 56],
    [1524, 49, 47],
    [1527, 26, 31],
    [1528, 1, 2],
  ]
  part.loft([...(tee ? waist : ribs), ...high], 112, ([y, w, d], s, f, a) => {
    const cloth = tee || y >= 1224
    const t = bell((y - 1346) / 61) * max(0, f)
    const fold = tee
      ? (2.9 * sin(y * 0.092 + 4 * s) + 1.4 * cos(y * 0.177 - 3 * f)) * bell((y - 1148) / 106) +
        1.6 * sin(12 * a + 0.015 * y)
      : 0
    const out = tee && y > 1220 && y < 1504 ? 5 : 0
    const x = -4 + s * (w + fold + out)
    const z = -14 + f * (d + fold + out) + t * (21 + 9 * bell((abs(x) - 65) / 36))
    let dye = !cloth ? skin : tee ? white : ink
    if (!tee && cloth && y < 1250) dye = y === 1232 || y === 1247 ? trim : piping
    return [
      x,
      y,
      z,
      dye,
      spine(y),
      (0.96 - 0.2 * bell((y - 1270) / 34) * max(0, f) - 0.2 * bell((y - 1519) / 26)) * (1 - 0.09 * s * s),
    ]
  })
  for (const side of [-1, 1]) {
    const b = side > 0 ? 'Left' : 'Right'
    // Distance along the oblique arm, radius and depth. Cuffs overlap
    // the original articulated gloves, even with a flexed wrist.
    const arm = [
      [568, 26, 25],
      [550, 42, 41],
      [542, 43, 44],
      [512, 42, 44],
      [507, 43, 44],
      [501, 41, 42],
      [497, 36, 37],
      [490, 32, 32],
      [470, 33, 34],
      [442, 36, 37],
      [416, 40, 41],
      [382, 44, 46],
      [352, 46, 47],
      [328, 46, 46],
      [295, 40, 42],
      [269, 39, 42],
      [252, 42, 44],
      [235, 43, 44],
      [204, 46, 47],
      [182, 49, 49],
      [169, 50, 51],
      [162, 52, 52],
      [158, 53, 53],
      [153, 54, 55],
      [145, 55, 57],
      [136, 56, 57],
      [108, 58, 60],
      [80, 59, 63],
      [52, 63, 67],
      [26, 65, 69],
      [4, 62, 66],
      [-20, 54, 57],
      [-37, 38, 42],
      [-51, 15, 23],
      [-53, 1, 1],
    ]
    part.loft(arm, 48, ([h, w, d], s, f, a) => {
      const fore = ease((h - 210) / 111),
        shoulder = ease((80 - h) / 101)
      const bind =
        h > 450
          ? [b + 'ForeArm', b + 'Hand', ease((h - 484) / 77)]
          : h < 138
            ? [b + 'Arm', 'Spine2', shoulder * 0.82]
            : [b + 'Arm', b + 'ForeArm', fore]
      const sleeve = tee && h <= 162
      const extra = sleeve ? 11 + 2.4 * sin(a * 8 + 0.04 * h) : 0
      const r = s * (w + extra)
      const x = side * (181 + 0.553 * min(h, 260) + 0.598 * max(0, h - 260) - 25 * shoulder) + 0.82 * r
      const y = 1444 - 0.836 * min(h, 260) - 0.801 * max(0, h - 260) + 0.57 * side * r
      const z = -22 - 0.097 * min(h, 260) + 0.17 * max(0, h - 260) + f * (d + extra)
      return [
        x,
        y,
        z,
        h >= 497
          ? h === 507
            ? trim
            : ink
          : sleeve
            ? h >= 153
              ? ink
              : h === 145
                ? 0xff6934
                : white
            : skin,
        bind,
        0.96 - 0.18 * bell((h - 171) / 18) * +tee,
      ]
    })
  }
}
function lower(part, style) {
  const jeans = style === 'denim',
    sport = style === 'base' || style === 'skirt'
  const fabric = jeans ? 0x46698e : sport ? ink : 0x363751
  const seam = jeans ? 0xca9665 : trim
  const rise = [
    [916, 54, 66],
    [923, 112, 96],
    [934, 151, 110],
    [958, 173, 119],
    [991, 182, 125],
    [1020, 179, 122],
    [1044, 172, 119],
    [1060, 164, 116],
    [1073, 156, 111],
    [1077, 156, 111],
    [1081, 156, 110],
    [1088, 154, 109],
    [1100, 150, 105],
    [1110, 146, 103],
    [1114, 145, 102],
    [1118, 143, 100],
    [1120, 136, 95],
    [1116, 115, 81],
  ]
  part.loft(rise, 112, ([y, w, d], s, f, a) => {
    const line = y === 1081 || y === 1114
    const tint = line ? seam : y > 1077 ? piping : fabric
    return [
      w * s - 5,
      y,
      -10 + f * (d + (jeans ? 3 : 0)),
      tint,
      spine(y),
      0.98 - 0.17 * s * s - 0.06 * bell((y - 914) / 33),
    ]
  })
  for (const side of [-1, 1]) {
    const b = side > 0 ? 'Left' : 'Right'
    const leg = [
      [102, 44, 46],
      [146, 62, 72],
      [164, 74, 80],
      [184, 74, 78],
      [192, 73, 77],
      [196, 72, 76],
      [201, 63, 71],
      [206, 36, 39],
      [222, 39, 40],
      [241, 39, 39],
      [262, 42, 41],
      [300, 45, 48],
      [339, 52, 54],
      [375, 56, 59],
      [402, 55, 58],
      [445, 50, 52],
      [475, 50, 51],
      [496, 53, 55],
      [511, 55, 58],
      [525, 56, 58],
      [543, 57, 57],
      [569, 60, 61],
      [618, 66, 68],
      [682, 73, 75],
      [739, 80, 82],
      [775, 83, 87],
      [794, 84, 89],
      [799, 85, 90],
      [803, 86, 92],
      [811, 86, 93],
      [817, 86, 94],
      [829, 87, 96],
      [855, 90, 100],
      [882, 92, 103],
      [912, 92, 107],
      [942, 89, 108],
      [965, 85, 104],
      [987, 82, 98],
      [1012, 76, 87],
      [1033, 59, 70],
      [1046, 39, 43],
      [1050, 2, 6],
    ]
    part.loft(leg, 68, ([y, w, d], s, f, a) => {
      const dir = s * side
      const knee = ease((y - 440) / 144)
      const bind =
        y > 750
          ? [b + 'UpLeg', 'Hips', ease((y - 862) / 174)]
          : y < 192
            ? [b + 'Foot', b + 'Leg', ease((y - 83) / 103)]
            : [b + 'Leg', b + 'UpLeg', knee]
      const boot = y < 206,
        cloth = !sport || y >= 799
      const cx = 126 - 0.032 * (y - 108) - 8 * ease((y - 720) / 200)
      const cz =
        -84 +
        62 * min(1, (y - 108) / 407) +
        0.044 * max(0, y - 515) +
        7 * bell((y - 508) / 33) -
        8 * bell((y - 377) / 58)
      const fade = ease((y - 212) / 30) * (1 - ease((y - 853) / 129))
      const fold =
        (sin(y * 0.145 + f * 2.3) + 0.6 * cos(y * 0.086 + 2.9 * s)) *
        (bell((y - 508) / 50) + bell((y - 262) / 75))
      const lift = fade * (jeans ? 9 + 3 * fold : !sport ? 2 + fold : 0)
      let dye = boot ? (y === 192 ? trim : ink) : cloth ? fabric : skin
      if (!boot && cloth) {
        if (dir > 0.982) dye = jeans ? 0x28405e : piping
        if ((dir > 0.998 && y < 936) || (sport && y === 811)) dye = seam
        if (sport && y <= 803) dye = piping
      }
      return [
        -5 + side * cx + (w + lift) * s,
        y,
        cz + (d + lift) * f,
        dye,
        bind,
        (1 - 0.18 * bell((y - 211) / 24) - 0.13 * bell((y - 791) / 23) * +sport) *
          (1 + 0.18 * max(f, 0) * +jeans * fade),
      ]
    })
  }
}
function accessories(geo) {
  // Shoes remain part of the original cloth primitive. Hands have their own mesh.
  const result = new T.BufferGeometry(),
    ids = [],
    p = geo.attributes.position
  for (const [name, attr] of Object.entries(geo.attributes)) result.setAttribute(name, attr)
  const src = geo.index.array
  const inside = (i) => p.getY(i) < 0.175
  for (let i = 0; i < src.length; i += 3)
    if (inside(src[i]) && inside(src[i + 1]) && inside(src[i + 2])) ids.push(src[i], src[i + 1], src[i + 2])
  result.setIndex(ids)
  return result
}
// Pleated wrap on a pelvis-local frame. Fit a capsule around the animated
// thigh axes at each height instead of interpolating through the legs.
function pleats(anchor, by, mat) {
  const part = panels({ Hips: 0 }),
    n = 120,
    m = 26
  part.loft(
    Array.from({ length: m + 1 }, (_, j) => j),
    n,
    (j, s, f, a) => {
      const dye = j === 1 || j === 23 ? trim : j === 2 || j >= 24 ? ink : 0x3c4663
      return [s, j, f, dye, ['Hips', 'Hips', 0], 0.86 + 0.14 * cos(a * 20)]
    }
  )
  const g = part.finish(),
    obj = new T.Mesh(g, mat)
  obj.name = 'Isol • skirt'
  obj.frustumCulled = false
  anchor.add(obj)
  const p = g.attributes.position
  const legs = ['Right', 'Left'].map((side) =>
    [by[side + 'UpLeg'], by[side + 'Leg']].map((b) => ({ b, v: new T.Vector3() }))
  )
  function update() {
    for (const pair of legs)
      for (const { b, v } of pair) anchor.worldToLocal(b.getWorldPosition(v)).multiplyScalar(1000)
    for (let j = 0; j <= m; j++) {
      const v = 1 - j / m,
        fall = ease(v * 4.6),
        lift = ease(v * 2)
      const [[{ v: r }, { v: rk }], [{ v: l }, { v: lk }]] = legs
      const h = max(0, 378 * v - 128)
      // Slide along each thigh at high flexion to keep the hem continuous.
      const right = max(318, r.y - rk.y),
        left = max(318, l.y - lk.y)
      const z1 = r.z + (rk.z - r.z) * min(0.77, h / right),
        z2 = l.z + (lk.z - l.z) * min(0.77, h / left)
      const x1 = r.x + ((rk.x - r.x) * h) / 423,
        x2 = l.x + ((lk.x - l.x) * h) / 423
      const dx = (x2 - x1) / 2,
        dz = (z2 - z1) / 2
      const bend = max(0, min(1, 1 - min(r.y - rk.y, l.y - lk.y) / 445))
      const fold = ease(max(0, (v - 0.22) / 0.78))
      for (let k = 0; k < n; k++) {
        const a = (k * 2 * PI) / n,
          s = sin(a),
          f = cos(a)
        const bias = Math.tanh((s * dx + f * dz) / 41)
        const ripple = (9 * cos(a * 20) + 2.6 * sin(a * 40)) * lift
        const x = mix(-5 + 154 * s, (x1 + x2) * 0.5 + dx * bias + s * (118 + v * 31 + ripple), fall)
        const z = mix(
          -8 + 118 * f,
          (z1 + z2) * 0.5 + dz * bias + f * (156 + v * 16 + ripple + 10 * bend + max(0, -f) * 22),
          fall
        )
        const y = 1105 - 365 * v + lift * 3 * sin(5 * a) + fold * bend * (166 + 112 * f)
        p.setXYZ(j * n + k, x * 0.001, y * 0.001, z * 0.001)
        g.attributes.pattern.setXYZ(j * n + k, x, y, z)
      }
    }
    p.needsUpdate = true
    g.attributes.pattern.needsUpdate = true
    g.computeVertexNormals()
  }
  return { obj, update }
}
export function wardrobe(unit, shell) {
  const bones = shell.skeleton.bones
  const by = Object.fromEntries(bones.map((b) => [b.name, b]))
  const keys = { Hips: 'hips', Spine: 'spine', Spine1: 'chest', Spine2: 'chest' }
  for (const side of ['Left', 'Right'])
    for (const [label, joint] of Object.entries({
      Arm: 'upperarm',
      ForeArm: 'forearm',
      Hand: 'hand',
      UpLeg: 'thigh',
      Leg: 'shin',
      Foot: 'foot',
    }))
      keys[side + label] = joint + '_' + side[0]
  const ids = {}
  for (const [key, name] of Object.entries(keys)) {
    by[key] = by[name]
    ids[key] = bones.indexOf(by[name])
    if (ids[key] < 0) throw Error('Missing joint ' + name)
  }
  const items = new Map()
  let skirt
  function bind(id, geometry, fabric = textile(id)) {
    const mesh = new T.SkinnedMesh(geometry, fabric)
    mesh.bind(shell.skeleton, shell.bindMatrix)
    mesh.frustumCulled = false
    mesh.name = 'Isol • ' + id
    unit.add(mesh)
    items.set(id, mesh)
  }
  bind('shoes', accessories(shell.geometry), shell.material)
  function make(id, construct) {
    if (items.has(id)) return
    const part = panels(ids)
    construct(part)
    bind(id, part.finish())
  }
  return {
    choose(outfit) {
      for (const [key, m] of items) m.visible = !!outfit && key === 'shoes'
      if (skirt) skirt.obj.visible = false
      if (!outfit) return
      const { top, bottom } = outfit
      const legs = bottom === 'skirt' ? 'base' : bottom
      make(top, (p) => upper(p, top === 'tee'))
      make(legs, (p) => lower(p, legs))
      items.get(top).visible = true
      items.get(legs).visible = true
      if (bottom === 'skirt') {
        if (!skirt) {
          const anchor = new T.Group()
          // Inverse bind is defined in unit space, independent of the current pose.
          anchor.matrix.copy(shell.skeleton.boneInverses[ids.Hips])
          anchor.matrix.decompose(anchor.position, anchor.quaternion, anchor.scale)
          anchor.rotation.y = Math.PI
          anchor.scale.set(0.91, 0.955, 0.89)
          by.Hips.add(anchor)
          skirt = pleats(anchor, by, textile('skirt'))
        }
        skirt.obj.visible = true
      }
    },
    drape() {
      if (skirt?.obj.visible) skirt.update()
    },
  }
}
