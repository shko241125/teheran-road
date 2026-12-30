import { makeCuff } from './gauntlet.js'
import { gripSection, gripHand, accent, rimPoint, rimGeometry } from './driver-grip.js'
import * as T from 'three'
import { parts, section, taper } from './cloth-parts.js'
import { mesh, box, bake } from './models.js'
import { createSleeves } from './sleeves.js'

const { sin, cos, PI } = Math,
  tau = 2 * PI

const base = [0x20202a, 0x233e3d, 0x292732]
const alloy = 0x8894a4,
  dark = 0x11151d
const presets = []
const fitted = new WeakMap()
const wet = new T.MeshPhongMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  specular: 0x30303b,
  shininess: 47,
})

const rimMat = new T.MeshPhongMaterial({
  vertexColors: true,
  side: T.DoubleSide,
  specular: 0x303139,
  shininess: 32,
})
rimMat.onBeforeCompile = (s) => {
  s.vertexShader =
    'varying vec3 grain;\n' +
    s.vertexShader.replace(
      '#include <begin_vertex>',
      `
 #include <begin_vertex>
 grain=position*1000.;`
    )
  s.fragmentShader =
    'varying vec3 grain;\n' +
    s.fragmentShader
      .replace(
        '#include <color_fragment>',
        `
 #include <color_fragment>
 float u=atan(grain.y,grain.x),x=length(grain.xy);
 float across=atan(grain.z,x-161.)*18.;
 vec2 uv=vec2(162.*u,across);
 float px=max(length(dFdx(uv)),length(dFdy(uv)));
 float pores=sin(uv.x*8.841+sin(uv.y*3.41))*cos(uv.y*9.53+sin(uv.x*1.37));
 float patina=sin(uv.x*1.74+sin(uv.y*2.33))*sin(uv.y*1.98+cos(uv.x*1.012));
 vec2 pt=uv/3.82;
 pt.x+=.5*mod(floor(pt.y),2.);
 vec2 part=fract(pt)-.5;
 float dotR=length(part);
 float wrap=1.-smoothstep(.41,.52,abs(sin(u)));
 float holes=(1.-smoothstep(.128,.236,dotR))*(1.-smoothstep(.8,2.1,px));
 float rimShine=exp(-230.*(dotR-.236)*(dotR-.236))*max(0.,-part.y)*(1.-smoothstep(.6,1.8,px));
 diffuseColor.rgb*=1.+.21*pores*(1.-smoothstep(.14,.4,px))+.081*patina*(1.-smoothstep(.59,1.89,px));
 diffuseColor.rgb*=1.+wrap*(-.89*holes+rimShine*3.5);
 `
      )
      .replace(
        '#include <opaque_fragment>',
        `
 float lint=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 outgoingLight+=vec3(.019,.018,.023)*lint+diffuseColor.rgb*.13;
 #include <opaque_fragment>`
      )
}
function buildRim(group, id) {
  const tone = accent[id]
  const band = (a, q, offset) => rimPoint(id, a, q, offset)
  const rubber = mesh(group, rimGeometry(id, base[id]), rimMat)
  rubber.name = 'Wrap'
  const trim = parts()
  const marker = (a, w, l, c) => trim.grid(5, 22, (u, v) => band(a + (u - 0.5) * w, tau * v, l), c)
  marker(PI / 2, 0.104, 0.64, dark)
  marker(PI / 2, 0.074, 1.02, tone)
  for (const side of [-1, 1]) {
    marker(PI / 2 + side * 0.071, 0.012, 0.777, alloy)
    for (const y of [-0.45, 0.47]) marker(y + (side < 0 ? PI - 2 * y : 0), 0.016, 0.43, dark)
  }
  // Two raised seams on the inner face with a contrasting ladder stitch.
  for (const a0 of [0.51, PI + 0.5]) {
    const length = PI - 1.02
    for (const q of [2.155, 2.345]) {
      const path = Array.from({ length: 61 }, (_, i) => band(a0 + (length * i) / 60, q, 0.33))
      trim.cord(path, 0.78, dark, 75, 5)
    }
    for (let i = 0; i < 57; i++) {
      const a = a0 + (length * (i + 0.11)) / 57
      const p = band(a, 2.15, 0.73),
        end = band(a + 0.019, 2.36, 0.73)
      trim.cord([p, band(a + 0.009, 2.255, 1.08), end], 0.475, id === 0 ? 0xc56b38 : tone, 2, 4)
    }
  }
  mesh(group, trim.finish(), wet).name = 'Top index and thread'
}
function hub(group, id) {
  const p = parts()
  // Continuous asymmetric rounded horn pad with a recessed lower edge.
  const layers = [
    [0, 4, 3, -26],
    [1, 63, 51, -19],
    [2, 73, 56, -11],
    [3, 77, 58, 4],
    [4, 77, 57, 18],
    [5, 73, 55, 25],
    [6, 67, 52, 29],
    [7, 66, 51, 30],
    [8, 65, 51, 32],
    [9, 66, 51, 34],
    [10, 65, 50, 39],
    [11, 61, 46, 44],
    [12, 47, 37, 47],
    [13, 21, 16, 49],
    [14, 0.01, 0.01, 49.5],
  ]
  p.grid(
    66,
    28,
    (u, v) => {
      const a = tau * u,
        c = taper(cos(a), 0.78),
        s = taper(sin(a), 0.8)
      const [w, h, z] = section(layers, v * 14)
      return [w * c * (1 + 0.19 * s), h * s - 5, z]
    },
    (u, v) => (v < 0.34 ? dark : v < 0.46 ? alloy : v < 0.59 ? 0x0a0e16 : v < 0.64 ? 0x595e68 : 0x282a34),
    { loop: true }
  )
  const tooth = accent[id]
  for (const s of [-1, 1]) {
    // Thumb controls and a three-layer forged spoke.
    for (const k of [0, 1])
      p.grid(
        18,
        16,
        (u, t) => {
          const a = tau * u
          const h = (k ? 14 : 18) + 6 * t ** 3 + 7 * (1 - t) ** 2
          return [
            s * ((k ? 72 : 54) + (k ? 68 : 101) * t),
            4 - 9 * t + (h - 3 * k) * taper(cos(a), 0.44),
            (k ? 15 : 3) + (k ? 5 : 10) * taper(sin(a), 0.5) - 6 * t,
          ]
        },
        k ? 0x202430 : 0x77818c,
        { loop: true, flip: s < 0 }
      )
    for (const sign of [-1, 1]) {
      box(group, s * (0.096 + 0.017 * sign), 0.0017, 0.019, 0.015, 0.018, 0.004, 0x10141b, 0.002)
    }
    p.grid(
      24,
      17,
      (u, t) => {
        const a = tau * u,
          b = 15 + 7 * (1 - t) ** 3
        return [s * (43 - 15 * t + cos(a) * b), -43 - 91 * t, 5 - 8 * t + 7.3 * sin(a)]
      },
      (u, v) => (cos(tau * u) > 0.6 ? 0x778697 : 0x232733),
      { loop: true, flip: s === -1 }
    )
    p.cord(
      [
        [s * 51, -45, 9],
        [s * 44, -77, 9],
        [s * 37, -104, 5],
        [s * 29, -134, 3],
      ],
      1.6,
      tooth,
      15,
      6
    )
    // Each paddle has a neck behind the spoke, flared blade and raised lip.
    p.grid(
      18,
      24,
      (u, v) => {
        const a = tau * u,
          bend = sin(v * PI)
        return [
          s * (108 - 11 * v * v + (10.5 + 2 * bend) * taper(cos(a), 0.49)),
          -36 + 119 * v,
          -36 + 11 * v * v + 3.2 * taper(sin(a), 0.55),
        ]
      },
      (u, v) => (v > 0.945 ? 0x444955 : 0x9eabb8),
      { loop: true, flip: s > 0 }
    )
    p.cord(
      [
        [s * 95, 67, -25],
        [s * 105, 67, -25],
      ],
      1.04,
      dark,
      3,
      6
    )
    if (s > 0)
      p.cord(
        [
          [100, 62, -25],
          [100, 72, -25],
        ],
        1.04,
        dark,
        3,
        6
      )
    for (let k = 0; k < 11; k++) {
      const x = s * (92 + k * 1.08)
      p.cord(
        [
          [x, -5, 21],
          [x, 2, 23.8],
          [x, 9, 21],
        ],
        0.73,
        k === 5 ? tooth : 0x727c86,
        5,
        5
      )
    }
  }
  mesh(group, p.finish(), wet).name = 'Hub'
}

function badge(group, id) {
  const p = parts()
  // Raised twin chevron and a recessed centre medallion, with a split gap
  // for the station number. No texture is needed for these fine edges.
  const stripe = accent[id]
  const cap = (radius, height, z, col) => {
    p.grid(
      60,
      7,
      (u, v) => {
        const a = u * tau
        return [
          radius * cos(a) * (1 - 0.995 * v ** 4),
          radius * sin(a) * (1 - 0.995 * v ** 4) - 4,
          z + height * (1 - (v - 1) ** 4),
        ]
      },
      col,
      { loop: true }
    )
  }
  cap(24, 2.7, 48, 0x546271)
  cap(22, 1.35, 50.4, 0x141822)
  for (const sign of [-1, 1]) {
    p.cord(
      [
        [sign * 13, 5, 52],
        [sign * 11, -2, 52.5],
        [sign * 2, -12, 53],
      ],
      2,
      alloy,
      8,
      7
    )
    p.cord(
      [
        [sign * 8, 5, 52],
        [sign * 6, 1, 53],
        [sign * 1, -5, 53],
      ],
      1.62,
      stripe,
      8,
      7
    )
  }
  // Icons on the spoke switches are solid in the GLB.
  for (const s of [-1, 1]) {
    const x = s * 113
    p.cord(
      [
        [x - 3, 2, 21.8],
        [x + 3, 2, 21.8],
      ],
      0.81,
      0xd3eaff,
      2,
      5
    )
    if (s > 0)
      p.cord(
        [
          [x, -1, 21.8],
          [x, 5, 21.8],
        ],
        0.81,
        0xd3eaff,
        2,
        5
      )
    p.cord(
      [
        [s * 79, -2, 22],
        [s * 82, 2, 22],
        [s * 79, 6, 22],
      ],
      0.91,
      0xe0edff,
      5,
      5
    )
  }
  mesh(group, p.finish(), wet).name = 'Relay crest'
}

function prototype(id) {
  if (presets[id]) return presets[id]
  const hardware = new T.Group(),
    leather = new T.Group()
  hardware.name = 'Fitted wheel'
  leather.name = 'Grip pads'
  buildRim(hardware, id)
  hub(hardware, id)
  badge(hardware, id)
  for (const m of hardware.children) if (m.name) m.userData.keep = true
  bake(hardware)
  for (const s of [-1, 1]) leather.add(gripHand(s, id))
  return (presets[id] = { hardware, leather })
}
export function equipWheel(root, id, on = true) {
  let kit = fitted.get(root)
  if (!kit) {
    const wheel = root.getObjectByName('steering'),
      grip = wheel.getObjectByName('grip')
    let hardware = wheel.getObjectByName('Fitted wheel'),
      leather = grip.getObjectByName('Grip pads')
    if (!hardware) {
      const set = prototype(id)
      hardware = set.hardware.clone(true)
      leather = set.leather.clone(true)
      wheel.add(hardware)
      grip.add(leather)
    }
    kit = { wheel, grip, hardware, leather, enabled: null }
    fitted.set(root, kit)
  }
  if (kit.enabled !== on) {
    const { wheel, grip, hardware, leather } = kit
    for (const m of wheel.children) if (m.isMesh) m.visible = !on
    for (const m of grip.children) if (m.isMesh) m.visible = !on
    hardware.visible = leather.visible = on
    kit.enabled = on
    wheel.makeCuff = on ? makeCuff : null
    wheel.userData.wrist = on ? [gripSection(0, id)[0] * 0.001 + 0.011, -0.025, 0.084] : null
  }
  return kit
}
export function turnPreview(root, id, cache) {
  const { wheel, grip } = equipWheel(root, id)
  const tilt = wheel.parent,
    origin = tilt.position
  if (!cache[id]) {
    const anchor = new T.Group(),
      bind = new T.Group()
    anchor.name = 'Wheel preview'
    bind.userData.wrist = wheel.userData.wrist
    bind.makeCuff = makeCuff
    const sleeves = createSleeves(
      anchor,
      { position: origin.clone(), quaternion: tilt.quaternion.clone() },
      bind,
      origin.x,
      origin.y + 0.089
    )
    anchor.children[0].name = 'Preview sleeves'
    cache[id] = { anchor, bind, sleeves }
  }
  const { anchor, bind, sleeves } = cache[id]
  tilt.parent.add(anchor)
  return (enabled, angle, climb, unit) => {
    anchor.visible = enabled
    grip.visible = enabled
    wheel.rotation.z = enabled ? angle : 0
    if (enabled) {
      bind.quaternion.copy(wheel.quaternion)
      sleeves(true, climb, unit)
    }
    return origin
  }
}
