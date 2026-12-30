// Closed sections below the scan's open jaw and hairline. In the source
// coordinate system +Z is forward. Both end caps sit inside adjoining volumes.
import * as T from 'three'
import { skinGrain, jawBlend } from './skin-grain.js'
import { ease, mouth } from './portrait-motion.js'
const { sin, cos, PI, abs, max } = Math
const rows = [
  // height, half-width, front, occiput
  [1534, 26, 39, -14],
  [1543, 32, 46, -21],
  [1550, 36, 58, -24],
  [1557, 39, 80, -26],
  [1563, 44, 97, -29],
  [1571, 52, 107, -34],
  [1582, 58, 108, -46],
  [1594, 64, 111, -56],
  [1605, 69, 114, -68],
  [1618, 74, 111, -80],
  [1634, 76.5, 112, -88],
  [1650, 79, 113, -93],
  [1666, 81, 111, -93],
  [1681, 84, 107, -94],
  [1697, 83, 107, -87],
  [1713, 77, 94, -82],
  [1739, 60, 77, -55],
  [1754, 43, 59, -32],
]
function profile(a, t) {
  const i = Math.min(rows.length - 2, Math.floor(t)),
    v = t - i
  const [y, w, f, b] = rows[i].map((x, c) => {
    const l = rows[max(0, i - 1)][c],
      r = rows[Math.min(rows.length - 1, i + 2)][c],
      d = rows[i + 1][c]
    return x + 0.5 * v * (d - l + v * (2 * l - 5 * x + 4 * d - r + v * (3 * (x - d) + r - l)))
  })
  const side = sin(a),
    front = cos(a),
    base = ease((y - 1556) / 49)
  const x = w * side * (1 + 0.054 * base * front - 0.065 * ease((-front - 0.06) / 0.52))
  const z =
    (f + b + (f - b) * front) * 0.5 -
    5 * base * side ** 2 +
    8 * ease((-front - 0.25) / 0.59) * ease((y - 1621) / 48)
  // Stay under the original gathered hair and the headset band. The
  // rear radius falls off much faster below the ears than at the crown.
  const limit = 51 + 30 * ease((y - 1567) / 99) + 12 * ease((y - 1664) / 51)
  const radius = Math.hypot(x, z - 25)
  const inset = 1 - ease((26 - z) / 54) * ease((y - 1542) / 36) * max(0, 1 - limit / radius)
  return [x * inset, y, 25 + (z - 25) * inset]
}
export function cranialSeal() {
  const points = [],
    colors = [],
    jaw = [],
    indices = []
  const n = 112,
    m = (rows.length - 1) * 4
  const shade = new T.Color(0xb2806a),
    skin = new T.Color(0xdeb19a),
    hair = new T.Color(0x15111b)
  const c = new T.Color()
  function add(x, y, z, a) {
    points.push(x * 0.001, (y - 1667) * 0.001, (z - 25) * 0.001)
    const front = cos(a)
    const hairline = 1591 + 66 * ease((front + 0.72) / 0.91) + 3 * sin(9 * a) + 1.2 * sin(22 * a)
    const amount = ease((y - hairline) / 9) * (1 - ease((front - 0.06) / 0.33))
    c.copy(shade)
      .lerp(skin, 0.71 * ease((y - 1558) / 48))
      .lerp(hair, amount)
    colors.push(c.r, c.g, c.b)
    const d = mouth(x, y, z, true)[2][1] * ease((1598 - y) / 24)
    jaw.push(d * 0.001 * 0.05 * Math.sign(x), d * 0.001, d * 0.000379)
  }
  for (let j = 0; j <= m; j++)
    for (let k = 0; k < n; k++) {
      const a = (k * 2 * PI) / n
      add(...profile(a, j * 0.25), a)
      if (j) {
        const h = j * n + k,
          l = j * n + ((k + 1) % n)
        indices.push(h - n, l - n, h, h, l - n, l)
      }
    }
  const bottom = points.length / 3
  add(0, 1534, 25, 0)
  add(0, 1754, 10, Math.PI)
  for (let k = 0; k < n; k++) {
    const l = (k + 1) % n
    indices.push(bottom, l, k, bottom + 1, m * n + k, m * n + l)
  }
  const g = new T.BufferGeometry()
  for (const [id, arr, s] of [
    ['position', points, 3],
    ['color', colors, 3],
  ])
    g.setAttribute(id, new T.Float32BufferAttribute(arr, s))
  g.setIndex(indices)
  g.computeVertexNormals()
  g.morphTargetsRelative = true
  g.morphAttributes.position = [new T.Float32BufferAttribute(jaw, 3)]
  return g
}
let shared
export function fitNape(parent) {
  if (!shared) {
    const material = new T.MeshPhongMaterial({
      vertexColors: true,
      shininess: 23,
      specular: 0x191721,
      side: T.DoubleSide,
    })
    material.onBeforeCompile = (s) => {
      s.vertexShader =
        'varying vec3 nape;\n' +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n nape=position*1000.;')
      s.fragmentShader =
        skinGrain +
        jawBlend +
        'varying vec3 nape;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
       float strand=nape.y*.36-abs(nape.x)*.14+.04*sin(nape.y*.08)*nape.x+.5*sin(nape.z*.12)+.00075*nape.x*nape.x;
       float fiber=sin(7.*strand)+.56*sin(3.31*strand)+sin(strand*1.01)+.72*(pore(nape.xy*2.13)-.5);
       float dark=1.-smoothstep(.04,.22,diffuseColor.r);
       float noise=pore(nape.xy*1.84+nape.z*.78);
       outgoingLight=(outgoingLight*.75+diffuseColor.rgb*.32)*(1.+.12*(noise-.5))+dark*vec3(.007,.008,.011)*(1.+.23*fiber);
       vec3 rest=nape+vec3(0.,1667.,25.);
       outgoingLight=mandible(outgoingLight,rest,(1.-dark)*(.69+.27*smoothstep(0.,46.,rest.z)));
       #include <opaque_fragment>`
        )
    }
    shared = { geometry: cranialSeal(), material }
  }
  const base = new T.Mesh(shared.geometry, shared.material)
  base.name = 'Haesol • occiput'
  parent.add(base)
  // A closed coil inside the original bun covers the underside of its shell.
  const coil = new T.Mesh(
    new T.SphereGeometry(1, 48, 32),
    new T.MeshPhongMaterial({ color: 0x201b23, specular: 0x282432, shininess: 27 })
  )
  coil.name = 'Haesol • chignon'
  coil.position.set(-0.003, -0.045, -0.125)
  coil.scale.set(0.038, 0.038, 0.025)
  coil.material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 roll;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n roll=position;')
    s.fragmentShader =
      'varying vec3 roll;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
    float wave=atan(roll.x,roll.y)+.6*roll.z;
    float band=sin(wave*9.);
    float fiber=sin(320.*wave+6.*band);
    outgoingLight=outgoingLight*(1.+.24*band+.17*fiber)+vec3(.008,.007,.011);
    #include <opaque_fragment>`
      )
  }
  parent.add(coil)
  return (open, sway) => {
    base.morphTargetInfluences[0] = open
    coil.position.x = -0.003 + 0.0028 * sway
  }
}
