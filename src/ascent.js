import * as T from 'three'
import { mesh, box, bar, oval, bake, unlit } from './models.js'
import { pattern, pivot, braid, gloved, shoes } from './workwear.js'
import { neck } from './neck.js'
import { clamp } from './sim.js'
import { utilityBelt, web, karabiner } from './rigging.js'

const ink = 0x161a26,
  slate = 0x303847,
  basalt = 0x252a35,
  rust = 0xc65b2a,
  copper = 0xec813e,
  steel = 0xabb9bc,
  bone = 0xefe6ce,
  ocean = 0x24516a,
  navy = 0x172d43,
  night = 0x102131,
  sand = 0x82715e,
  glove = 0x161923
const { sin, cos, abs, PI } = Math
const expo = (x) => Math.exp(-x * x)
let woven, skin
// Warp and weft are measured in metres in each rigid garment's own space.
// Filter the weave with screen derivatives to avoid shimmering on mobile.
function textile() {
  if (woven) return woven
  woven = new T.MeshPhongMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    shininess: 17,
    specular: 0x20242b,
  })
  woven.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 threadPt;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n threadPt=position;')
    s.fragmentShader =
      'varying vec3 threadPt;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
    #include <color_fragment>
    vec2 yarn=vec2(threadPt.x+threadPt.z*.63,threadPt.y)*vec2(2260.,2710.);
    float area=max(fwidth(yarn.x),fwidth(yarn.y));
    float weft=sin(yarn.x+yarn.y)*cos(yarn.y*.46);
    float fuzz=(1.-smoothstep(.55,3.,area))*.095*weft;
    float coarse=sin(yarn.x*.15+yarn.y*.07)*sin(yarn.y*.112);
    diffuseColor.rgb*=1.+fuzz+.034*coarse*(1.-smoothstep(5.,32.,area));
   `
        )
        .replace(
          '#include <opaque_fragment>',
          `
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=diffuseColor.rgb*.075+vec3(.023,.034,.037)*rim;
    #include <opaque_fragment>
   `
        )
  }
  return woven
}
function knit(group, base, sections, opts) {
  return pattern(group, base, sections, { surface: textile(), color: ink, ...opts })
}
function zip(root, line) {
  braid(root, line, 0.0058, ink, 27)
  braid(
    root,
    line.map(([x, y, z]) => [x, y, z - 0.0048]),
    0.0016,
    0x887673,
    29
  )
  const [x, y, z] = line[1]
  box(root, x, y, z - 0.006, 0.011, 0.018, 0.008, steel, 0.002)
  box(root, x + 0.001, y - 0.017, z - 0.011, 0.009, 0.026, 0.003, ink, 0.001)
  box(root, x + 0.001, y - 0.025, z - 0.013, 0.009, 0.004, 0.002, copper)
}
function torso(body, seat) {
  const yarn = knit(
    body,
    565,
    [
      [217, 42, 59, 66],
      [223, 59, 66, 79],
      [237, 90, 77, 90],
      [250, 112, 86, 93],
      [269, 128, 95, 98],
      [290, 129, 101, 97],
      [313, 124, 109, 94],
      [341, 119, 123, 90],
      [364, 115, 124, 88],
      [387, 108, 111, 84],
      [414, 99, 94, 82],
      [439, 93, 90, 80],
      [469, 96, 93, 87],
      [497, 105, 97, 96],
      [532, 108, 99, 98],
      [552, 110, 96, 98],
    ],
    {
      power: 0.906,
      nu: 45,
      nv: 70,
      color: ocean,
      crease: 0.00255,
      panels: (h, a, front) => {
        const edge = abs(a)
        const yoke = h < 250 + 55 * edge ** 3
        const side = edge > 0.76 - 0.14 * expo((h - 425) / 75)
        const shade =
          1 -
          0.22 * expo((h - 393) / 27) -
          0.23 * edge ** 3 -
          0.26 * expo((h - 529) / 21) +
          0.074 * sin(0.23 * h + 7 * a)
        return { color: yoke ? navy : side ? night : !front ? 0x263b50 : ocean, shade }
      },
      warp: (h, c, s, a) => ({
        wrinkle: 0.3 + 1.2 * expo((h - 485) / 54) + 0.61 * expo((h - 402) / 28),
        swell:
          0.0017 * cos(8 * a) * Math.max(0, c) * expo((h - 348) / 51) +
          0.002 * expo((h - 446 - 23 * a) / 6),
      }),
    }
  )
  // Stand collar and the inset gusset under the zip.
  knit(
    body,
    565,
    [
      [204, 43, 62, 61],
      [206, 47, 68, 65],
      [222, 50, 70, 67],
      [238, 60, 83, 79],
      [255, 66, 90, 81],
    ],
    {
      color: night,
      nu: 28,
      nv: 12,
      power: 0.96,
      panels: (h) => ({ color: h < 209 ? rust : night }),
      warp: (h, co) => ({ hem: Math.max(0, co) ** 4 * (254 - h) * 0.49 }),
    }
  )
  zip(
    body,
    [236, 247, 260, 282, 313, 338, 363, 387, 409, 435, 468, 499, 529].map((h) =>
      yarn(h, 0, h < 259 ? 0.0089 : 0.0023)
    )
  )
  for (const s of [-1, 1]) {
    const seam = [
      [266, 68],
      [294, 97],
      [317, 94],
      [353, 83],
      [395, 71],
      [448, 57],
      [475, 59],
      [515, 70],
    ]
    for (const k of [0, 1])
      braid(
        body,
        seam.map(([h, x]) => yarn(h, (x + k * 2.5) * s, 0.0018)),
        k ? 0.00075 : 0.0015,
        k ? 0x577380 : navy,
        26
      )
    const strap = [
      [247, 75],
      [269, 83],
      [299, 83],
      [332, 81],
      [351, 79],
      [385, 78],
      [413, 77],
      [455, 85],
      [476, 90],
      [502, 92],
      [516, 93],
    ]
    const path = strap.map(([h, x]) => yarn(h, s * x, 0.012))
    path.unshift([s * 0.11, 0.471, -0.051], [s * 0.103, 0.474, -0.073])
    web(body, path, 0.042, basalt, [1, 0, 0], 0.007)
    braid(
      body,
      path.map(([x, y, z]) => [x - 0.015 * s, y, z - 0.004]),
      0.0017,
      0x655d57,
      22
    )
    const buckle = yarn(292, 83 * s, 0.022)
    box(body, ...buckle, 0.049, 0.044, 0.014, ink, 0.004).rotation.y = -s * 0.41
    for (let j = -1; j <= 1; j++)
      box(
        body,
        buckle[0],
        buckle[1] + j * 0.011,
        buckle[2] - 0.009,
        0.037,
        0.003,
        0.006,
        j ? 0x596171 : rust,
        0.001
      ).rotation.y = -s * 0.41
    web(
      body,
      [
        [s * 0.105, 0.468, -0.068],
        [s * 0.106, 0.472, 0.008],
        [s * 0.1, 0.455, 0.074],
        [s * 0.09, 0.39, 0.098],
        [s * 0.084, 0.26, 0.103],
        [s * 0.113, 0.118, 0.088],
      ],
      0.042,
      slate,
      [1, 0, 0],
      0.009
    )
    // A sternum strap spreads the weight of the cable pack.
    web(
      body,
      [
        [s * 0.109, 0.356, -0.105],
        [s * 0.062, 0.355, -0.116],
        [s * 0.026, 0.354, -0.12],
        [0, 0.354, -0.121],
      ],
      0.017,
      ink,
      [0, 1, 0]
    )
    box(body, s * 0.022, 0.355, -0.123, 0.009, 0.027, 0.011, s < 0 ? steel : ink, 0.002)
  }
  box(body, 0, 0.354, -0.129, 0.036, 0.025, 0.011, basalt, 0.003)
  box(body, 0, 0.354, -0.136, 0.019, 0.015, 0.005, copper, 0.002)
  // Shoulder radio, rotary knobs and an elastic lead behind the webbing.
  const radio = pivot(body, -0.113, 0.285, -0.112)
  radio.rotation.set(0.05, 0.5, -0.05)
  box(radio, 0, 0, 0, 0.048, 0.081, 0.031, basalt, 0.006)
  box(radio, 0, 0.013, -0.017, 0.04, 0.032, 0.004, ink, 0.001)
  box(radio, 0, 0.014, -0.02, 0.03, 0.014, 0.002, unlit(0x62dcd1))
  for (let i = 0; i < 5; i++) box(radio, 0, -0.009 - i * 0.0047, -0.017, 0.034, 0.0018, 0.004, 0x101824)
  bar(radio, [-0.015, 0.035, 0], [-0.017, 0.126, 0.008], 0.003, ink)
  bar(radio, [-0.015, 0.037, 0], [-0.017, 0.065, 0.002], 0.0062, ink)
  bar(radio, [0.013, 0.039, 0], [0.013, 0.047, 0], 0.0063, copper)
  bake(radio)
  if (seat) return
  // Low-profile rescue pack, with a coil pocket and a framed rescue light.
  const pack = pivot(body, 0, 0.288, 0.089)
  const curve = knit(
    pack,
    134,
    [
      [11, 42, 29, 27],
      [19, 68, 36, 55],
      [44, 82, 41, 73],
      [87, 84, 46, 84],
      [161, 80, 46, 87],
      [212, 72, 44, 75],
      [243, 52, 32, 57],
      [249, 29, 20, 23],
    ],
    {
      color: basalt,
      nu: 32,
      nv: 36,
      crease: 0.0025,
      power: 0.69,
      panels: (h, a, f) => ({
        color: abs(a) > 0.8 ? ink : h < 71 ? rust : 0x48505a,
        shade: 0.95 + 0.065 * Math.cos(h * 0.17 + 4 * a),
      }),
    }
  )
  for (const s of [-1, 1]) {
    braid(
      pack,
      [
        [18, 29],
        [34, 52],
        [74, 70],
        [111, 68],
        [153, 65],
        [218, 53],
        [243, 25],
      ].map(([h, x]) => curve(h, s * x, 0.004, true)),
      0.0033,
      ink,
      26
    )
    const line = [
      [33, 32],
      [66, 47],
      [123, 48],
      [175, 45],
      [222, 35],
    ]
    web(
      pack,
      line.map(([h, x]) => curve(h, x * s, 0.005, true)),
      0.023,
      ink,
      [1, 0, 0]
    )
    for (let j = 0; j < 5; j++) {
      const p = curve(84 + j * 22, s * (48 - j), 0.012, true)
      box(pack, ...p, 0.026, 0.009, 0.01, j === 4 ? rust : slate, 0.001).rotation.y = 0.26 * s
    }
  }
  braid(
    pack,
    [
      [-0.038, 0.149, 0.022],
      [-0.035, 0.183, 0.01],
      [0.033, 0.183, 0.01],
      [0.042, 0.147, 0.02],
    ],
    0.007,
    ink
  )
  for (let j = 0; j < 4; j++) {
    const h = 109 + j * 26
    braid(
      pack,
      [curve(h, -46, 0.014, true), curve(h + 17, 0, 0.012, true), curve(h + 26, 46, 0.014, true)],
      0.0024,
      0xd4a569
    )
    braid(
      pack,
      [curve(h, 46, 0.014, true), curve(h + 17, 0, 0.013, true), curve(h + 26, -46, 0.014, true)],
      0.0024,
      0xd4a569
    )
  }
  box(pack, 0, 0.061, 0.085, 0.096, 0.05, 0.02, ink, 0.008)
  box(pack, 0, 0.061, 0.097, 0.081, 0.034, 0.009, 0x28505d, 0.004)
  for (const [i, num] of [2, 1, 9].entries()) {
    const layout = [0x5d, 0x24, 0x6f][i]
    for (let j = 0; j < 7; j++)
      if ((layout >> j) & 1) {
        const dx = [0, -1, 1, 0, -1, 1, 0][j],
          dy = [2, 1, 1, 0, -1, -1, -2][j]
        box(
          pack,
          (i - 1) * 0.019 + dx * 0.005,
          0.061 + dy * 0.005,
          0.102,
          dx ? 0.0023 : 0.011,
          dx ? 0.009 : 0.002,
          0.002,
          bone
        )
      }
  }
  box(pack, 0, 0.095, 0.078, 0.042, 0.005, 0.005, unlit(0x95fadb), 0.001)
  // Rolled line clipped horizontally to the lower pack.
  for (let i = 0; i < 9; i++) {
    const x = (i - 4) * 0.017
    const points = Array.from({ length: 20 }, (_, k) => [
      x + 0.002 * sin(k * 0.9),
      -0.114 + 0.031 * cos((k * PI * 2) / 19),
      0.083 + 0.03 * sin((k * PI * 2) / 19),
    ])
    braid(pack, points, 0.0085, i % 3 === 0 ? 0xa44824 : 0xd9742f, 22)
  }
  for (const s of [-1, 1])
    web(
      pack,
      [
        [s * 0.054, -0.062, 0.092],
        [s * 0.054, -0.083, 0.116],
        [s * 0.054, -0.126, 0.121],
        [s * 0.054, -0.151, 0.09],
        [s * 0.054, -0.142, 0.037],
      ],
      0.019,
      ink,
      [1, 0, 0]
    )
  karabiner(pack, 0.097, -0.009, 0.095, -0.26, 0x8fb9c2)
  bake(pack)
}

function arm(body, s, seat) {
  // A continuous sleeve opening to wrist surface. Layering two rigid
  // cylinders left a hard shadow at the crook of the elbow.
  const shoulder = new T.Bone(),
    elbow = new T.Bone()
  shoulder.position.set(s * 0.17, 0.414, 0.003)
  elbow.position.set(0, -0.268, 0)
  body.add(shoulder)
  shoulder.add(elbow)
  const hand = pivot(elbow, 0, -0.237, 0)
  if (!skin)
    skin = new T.MeshPhongMaterial({
      vertexColors: true,
      shininess: 17,
      specular: 0x291d19,
      side: T.DoubleSide,
    })
  const rest = new T.Group()
  pattern(
    rest,
    276,
    [
      [258, 19, 29, 32, -7],
      [277, 30, 45, 45],
      [304, 32, 51, 52],
      [342, 33, 51, 51],
      [371, 31, 52, 52],
      [389, 30, 53, 54],
      [410, 29, 48, 48],
      [432, 27, 41, 43],
      [449, 24, 36, 41, 0, 2],
      [460, 25, 35, 42, 0, 4],
      [470, 25, 34, 42, 0, 4],
      [484, 26, 37, 41, 0, 2],
      [498, 29, 41, 40],
      [510, 30, 44, 40],
      [530, 29, 41, 37],
      [554, 26, 37, 32],
      [575, 23, 32, 29],
      [605, 19, 27, 25],
      [631, 18, 27, 24],
      [651, 19, 26, 27],
    ],
    {
      side: s,
      power: 0.987,
      color: 0xc88360,
      nu: 26,
      nv: 68,
      surface: skin,
      panels: (h, a, f) => ({
        color: f ? 0xce8969 : 0xc58061,
        shade:
          1 -
          0.22 * expo((h - 345) / 16) -
          0.14 * expo((h - 465) / 11) -
          0.08 * expo((h - 560) / 15) +
          a * 0.055,
      }),
      warp: (h, c, a) => ({
        swell:
          0.0026 * c * expo((h - 396) / 30) +
          0.0025 * a * expo((h - 448) / 16) +
          0.0021 * sin(a * 6) * expo((h - 507) / 22) -
          0.0016 * expo((h - 465) / 3) * Math.max(0, c),
      }),
    }
  )
  const g = rest.children[0].geometry,
    position = g.attributes.position
  const joint = [],
    weight = []
  for (let i = 0; i < position.count; i++) {
    // A broader influence along the inside crease prevents folding through
    // the flexors on a large bend. Protect the outline of the olecranon.
    const span = 0.052 - 0.38 * position.getZ(i)
    const u = clamp(0.5 - (position.getY(i) + 0.268) / (span * 2), 0, 1)
    const f = u * u * (3 - 2 * u)
    joint.push(0, f > 0 ? 1 : 0, 0, 0)
    weight.push(1 - f, f, 0, 0)
  }
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(joint, 4))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(weight, 4))
  g.translate(...shoulder.position.toArray())
  const bind = [0.414, 0.146].map((y) => new T.Matrix4().makeTranslation(-s * 0.17, -y, -0.003))
  const surface = new T.SkinnedMesh(g, skin)
  surface.name = s < 0 ? 'Left arm' : 'Right arm'
  surface.userData.keep = true
  surface.bind(new T.Skeleton([shoulder, elbow], bind), new T.Matrix4())
  surface.frustumCulled = false
  body.add(surface)
  knit(
    shoulder,
    276,
    [
      [226, 8, 10, 12, -28],
      [233, 23, 39, 42, -19],
      [246, 31, 49, 52, -8],
      [261, 36, 56, 56],
      [288, 39, 61, 62],
      [311, 38, 58, 58],
      [337, 36, 57, 56],
      [342, 36, 56, 57],
      [346, 35, 56, 56],
      [350, 33, 53, 55],
    ],
    {
      side: s,
      power: 0.951,
      crease: 0.0021,
      nu: 26,
      nv: 31,
      color: navy,
      panels: (h, a) => ({
        color: h > 341 ? rust : h > 335 ? ink : h < 280 ? navy : ocean,
        shade: 1 + 0.09 * sin(a * 8 + 0.11 * h),
      }),
      warp: (h, co, a) => ({ hem: h > 310 ? 2.8 * a : 0 }),
    }
  )
  // Embroidered two-stripe field badge and reflective chevron.
  box(shoulder, 0.055 * s, -0.027, 0.005, 0.006, 0.059, 0.052, night, 0.003)
  for (let j = 0; j < 2; j++) {
    for (const k of [-1, 1]) {
      const stripe = box(
        shoulder,
        0.058 * s,
        -0.022 - j * 0.012,
        k * 0.009 + 0.005,
        0.002,
        0.005,
        0.022,
        j ? copper : bone,
        0.001
      )
      stripe.rotation.x = 0.31 * k
    }
  }
  knit(
    elbow,
    455,
    [
      [549, 23, 37, 34],
      [553, 26, 39, 36],
      [562, 26, 37, 35],
      [579, 23, 34, 31],
      [612, 22, 32, 31],
      [621, 21, 31, 32],
    ],
    {
      side: s,
      color: ink,
      crease: 0.00135,
      power: 0.937,
      nu: 21,
      nv: 18,
      panels: (h, a) => ({
        color: h > 613 ? 0x704736 : h < 557 ? 0xa4512b : basalt,
        shade: 0.77 + 0.16 * sin(h * 0.7),
      }),
    }
  )
  for (let j = 0; j < 4; j++) {
    const h = 552 + j * 12
    knit(
      elbow,
      455,
      [
        [h, 27 - j, 39 - j * 1.4, 36 - j * 0.9],
        [h + 3, 27 - j, 40 - j * 1.4, 36 - j * 0.9],
        [h + 7, 27 - j, 39 - j * 1.4, 36 - j * 0.9],
      ],
      { side: s, nu: 12, nv: 2, color: j === 1 ? 0x67594e : glove, warp: (_, c, a) => ({ hem: a * 4 }) }
    )
  }
  if (s === -1) {
    const x = -0.036,
      y = -0.18
    box(elbow, x, y, 0.001, 0.016, 0.046, 0.044, ink, 0.006)
    box(elbow, x - 0.008, y, 0, 0.004, 0.042, 0.04, steel, 0.001)
    box(elbow, x - 0.011, y, 0, 0.003, 0.038, 0.035, 0x10222b, 0.001)
    for (let j = 0; j < 4; j++)
      box(
        elbow,
        x - 0.014,
        y - 0.005 + j * 0.003,
        0.004,
        0.001,
        0.001,
        0.009 + j * 0.004,
        j % 2 ? 0x218fa2 : unlit(0x73e9ea)
      )
    oval(elbow, x, y + 0.006, -0.024, 0.003, 0.005, 0.003, rust)
  }
  if (!seat) gloved(hand, s)
  return { shoulder, elbow, hand }
}
function harness(hips) {
  knit(
    hips,
    565,
    [
      [514, 98, 94, 94],
      [526, 107, 101, 107],
      [550, 114, 106, 119],
      [584, 123, 113, 124],
      [610, 122, 111, 122],
      [624, 114, 103, 115],
      [643, 80, 77, 82],
      [657, 48, 50, 52],
      [664, 14, 19, 20],
    ],
    {
      color: 0x565044,
      power: 0.917,
      crease: 0.0027,
      nu: 40,
      nv: 28,
      panels: (h, a) => ({
        color: abs(a) > 0.83 ? basalt : 0x554e49,
        shade: 0.87 + 0.1 * cos(12 * a) - 0.16 * expo((h - 541) / 21),
      }),
    }
  )
  knit(
    hips,
    565,
    [
      [507, 105, 99, 105],
      [510, 114, 106, 109],
      [527, 119, 111, 116],
      [551, 126, 119, 129],
      [562, 123, 118, 127],
      [565, 112, 109, 112],
    ],
    {
      color: ink,
      power: 0.909,
      nu: 40,
      nv: 16,
      panels: (h) => ({ color: h < 514 || h > 556 ? 0xa95a2a : h > 524 && h < 548 ? 0x37363d : ink }),
    }
  )
  for (const s of [-1, 1]) {
    for (const j of [0, 1, 2]) {
      const a = s * (0.36 + j * 0.56)
      const buckle = box(hips, 0.171 * sin(a), 0.04, -0.121 * cos(a), 0.017, 0.072, 0.011, 0x111824, 0.004)
      buckle.rotation.y = -a
    }
    box(hips, 0.063 * s, 0.04, -0.116, 0.055, 0.043, 0.014, ink, 0.004).rotation.y = -0.36 * s
    box(hips, 0.059 * s, 0.04, -0.125, 0.028, 0.028, 0.006, steel, 0.001).rotation.y = -0.36 * s
    box(hips, 0.059 * s, 0.04, -0.128, 0.018, 0.017, 0.006, ink, 0.001).rotation.y = -0.36 * s
  }
  box(hips, 0, 0.04, -0.122, 0.062, 0.06, 0.025, night, 0.009)
  box(hips, 0, 0.04, -0.138, 0.05, 0.036, 0.007, copper, 0.003)
  box(hips, 0, 0.04, -0.143, 0.035, 0.022, 0.006, ink, 0.002)
  braid(
    hips,
    [
      [-0.013, 0.025, -0.137],
      [-0.022, 0.009, -0.159],
      [0, -0.032, -0.16],
      [0.022, 0.009, -0.159],
      [0.013, 0.025, -0.137],
    ],
    0.0059,
    0xd48844,
    25
  )
  // Padded roll at the small of the back, first-aid tab and zipper.
  box(hips, 0, 0.01, 0.136, 0.146, 0.084, 0.054, basalt, 0.014)
  box(hips, 0, 0.009, 0.162, 0.126, 0.071, 0.02, 0x49444a, 0.007)
  box(hips, 0.018, 0.012, 0.174, 0.009, 0.037, 0.003, bone)
  box(hips, 0.018, 0.012, 0.174, 0.037, 0.009, 0.003, bone)
  box(hips, -0.041, 0.014, 0.174, 0.007, 0.049, 0.003, copper)
}
function legs(hips, s) {
  const thigh = pivot(hips, s * 0.081, -0.031, 0),
    shin = pivot(thigh, 0, -0.416, 0),
    foot = pivot(shin, 0, -0.395, 0)
  const pantTone = (h, a, f) => ({
    color: abs(a) > 0.82 ? 0x35343a : f ? 0x60574c : 0x504a43,
    shade:
      0.92 +
      0.055 * sin(15 * a + 0.13 * h) -
      0.2 * expo((h - 654) / 21) -
      0.23 * expo((h - 880) / 21) +
      0.09 * cos(11 * a),
  })
  const fabric = knit(
    thigh,
    587,
    [
      [546, 32, 59, 63],
      [557, 44, 76, 89],
      [582, 54, 91, 103],
      [609, 60, 98, 106],
      [645, 61, 96, 101],
      [674, 59, 92, 94],
      [707, 57, 94, 89],
      [740, 55, 91, 86],
      [773, 51, 82, 75],
      [817, 46, 73, 73],
      [847, 43, 67, 67],
      [876, 42, 63, 62],
      [896, 39, 59, 61],
      [919, 23, 36, 38],
      [923, 12, 15, 19],
    ],
    {
      side: s,
      panels: pantTone,
      power: 0.956,
      nu: 27,
      nv: 55,
      crease: 0.0035,
      warp: (h, c, a) => ({
        wrinkle: 0.53 + 1.18 * expo((h - 841) / 41),
        swell: 0.0026 * sin(0.121 * h + 9 * a) * expo((h - 746) / 105),
      }),
    }
  )
  // Climbing harness follows each femur, with a separate binding around the padding.
  knit(
    thigh,
    587,
    [
      [651, 59, 96, 101],
      [654, 63, 101, 103],
      [662, 64, 102, 103],
      [681, 63, 101, 101],
      [690, 61, 98, 98],
      [694, 58, 93, 94],
    ],
    {
      side: s,
      nu: 31,
      nv: 12,
      power: 0.934,
      panels: (h) => ({ color: h < 657 || h > 686 ? rust : h < 662 || h > 681 ? ink : 0x383842 }),
      warp: (h, c, a) => ({ hem: 7 * a - 7 * c }),
    }
  )
  box(thigh, 0.087 * s, -0.134, -0.041, 0.012, 0.053, 0.057, ink, 0.006).rotation.y = 0.335 * s
  box(thigh, 0.094 * s, -0.134, -0.044, 0.01, 0.031, 0.042, steel, 0.004).rotation.y = 0.335 * s
  box(thigh, 0.099 * s, -0.134, -0.045, 0.01, 0.022, 0.024, basalt, 0.003).rotation.y = 0.335 * s
  for (const off of [-1, 1])
    braid(
      thigh,
      [
        [695, 56],
        [721, 54],
        [768, 50],
        [812, 45],
        [843, 42],
        [878, 40],
      ].map(([h, n]) => fabric(h, n, 0.0018, off === -1)),
      0.0014,
      0x7e705a,
      23
    )
  const patch = knit(
    shin,
    885,
    [
      [846, 26, 42, 41],
      [862, 38, 57, 56],
      [885, 42, 67, 61],
      [903, 42, 69, 69],
      [931, 39, 61, 71, 0, 4],
      [981, 39, 54, 69, 0, 7],
      [1010, 34, 49, 63, 0, 5],
      [1051, 30, 42, 53, 0, 2],
      [1082, 28, 41, 47],
      [1113, 25, 36, 43],
      [1139, 22, 32, 35],
    ],
    {
      side: s,
      panels: (h, a, f) => (h > 1025 ? { color: basalt } : pantTone(h, a, f)),
      color: basalt,
      power: 0.94,
      nu: 26,
      nv: 45,
      crease: 0.0037,
      warp: (h) => ({ wrinkle: 0.68 + 0.96 * expo((h - 1018) / 42) }),
    }
  )
  for (const h of [852, 924]) {
    const base = h === 852 ? thigh : shin
    const r = h === 852 ? 46 : 44
    knit(
      base,
      h === 852 ? 587 : 885,
      [
        [h - 5, r - 3, 65, 65],
        [h, r, 73, 73],
        [h + 10, r, 72, 74],
        [h + 14, r - 2, 67, 65],
      ],
      {
        side: s,
        color: ink,
        power: 0.95,
        nu: 19,
        nv: 6,
      }
    )
  }
  // Contoured articulated guards.
  const pad = pivot(shin, 0, -0.004, -0.061)
  oval(pad, 0, 0, 0, 0.056, 0.078, 0.025, ink)
  oval(pad, 0, 0.001, -0.009, 0.052, 0.064, 0.021, 0x45454a)
  for (let j = -2; j <= 2; j++) {
    const y = 0.019 * j,
      z = -0.032 + 0.0024 * j * j
    const w = 0.035 - 0.003 * j * j
    braid(
      pad,
      [
        [-w, y + 0.003, z + 0.011],
        [0, y - 0.004, z],
        [w, y + 0.003, z + 0.011],
      ],
      0.0027,
      0x242632,
      10
    )
  }
  box(pad, 0, 0.042, -0.028, 0.016, 0.004, 0.002, copper)
  bake(pad)
  for (const n of [1, 2])
    braid(
      shin,
      [
        [947, 31],
        [971, 29],
        [1013, 25],
        [1041, 23],
        [1082, 19],
      ].map(([h, x]) => patch(h, x + n * 1.7, 0.0022)),
      0.0011,
      n === 1 ? sand : ink
    )
  if (s === 1) {
    box(thigh, 0.078 * s, -0.229, 0.009, 0.029, 0.124, 0.113, 0x35353c, 0.009)
    box(thigh, 0.094 * s, -0.199, 0.009, 0.012, 0.05, 0.109, basalt, 0.004)
    box(thigh, 0.102 * s, -0.215, 0.007, 0.004, 0.017, 0.045, copper, 0.002)
  } else {
    box(thigh, -0.08, -0.21, 0.024, 0.025, 0.097, 0.079, basalt, 0.011)
    for (let j = 0; j < 3; j++)
      box(thigh, -0.095, -0.187 - j * 0.022, 0.024, 0.007, 0.013, 0.066, ink, 0.003)
  }
  shoes(foot, s)
  return { thigh, shin, foot }
}
export function ascentSuit(body, hips) {
  torso(body, false)
  neck(body)
  harness(hips)
  const sides = [-1, 1].map((s) => {
    const nodes = { ...legs(hips, s), ...arm(body, s, false) }
    for (const part of Object.values(nodes)) bake(part)
    return { s, ...nodes }
  })
  sides.tick = utilityBelt(hips, sides)
  bake(body)
  bake(hips)
  return sides
}
export function seatedAscent(parent) {
  const body = pivot(parent, 0, -0.644, 0)
  torso(body, true)
  neck(body)
  const arms = [-1, 1].map((side) => {
    const { shoulder, elbow, hand } = arm(body, side, true)
    hand.removeFromParent()
    body.add(elbow)
    bake(shoulder)
    bake(elbow)
    return { side, shoulder, elbow }
  })
  bake(body)
  return arms
}
