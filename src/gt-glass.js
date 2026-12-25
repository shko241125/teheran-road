import * as T from 'three'
import { patch, cord, run } from './coachwork.js'
import { bar, mesh, material, box } from './models.js'
import { mix, ease, gtCanopy, scuttle, front, rear, base } from './gt-sections.js'
import { fitBlades } from './greenhouse.js'
import { coachFinish } from './finish.js'

const { abs, min, max, PI, sin, cos } = Math
const seal = new T.MeshPhongMaterial({
  color: 0x0c121b,
  side: T.DoubleSide,
  specular: 0x292d35,
  shininess: 42,
})
const graphite = new T.MeshPhongMaterial({
  color: 0x21272d,
  side: T.DoubleSide,
  specular: 0x79818f,
  shininess: 75,
})

function mirror(g, s, paint, signal) {
  const x = 1.018 * s,
    y = 0.952,
    z = -0.674
  const edge = (u, t, d) => {
    const angle = PI * 2 * u,
      a = cos(angle),
      b = sin(angle)
    return [x + 0.121 * a * t, y + (0.055 * b + 0.009 * s * a) * t, z + 0.076 - 0.013 * a * s * t + d]
  }
  bar(g, [0.812 * s, 0.874, -0.685], [0.983 * s, 0.93, z], 0.023, seal)
  bar(g, [0.815 * s, 0.913, -0.724], [0.989 * s, 0.929, z - 0.017], 0.012, graphite)
  patch(g, paint, 40, 13, (u, v) => edge(u, cos(1.57 * v), -0.037 - 0.129 * sin(v * 1.57)), true)
  patch(g, seal, 40, 6, (u, v) => edge(u, 1.012 - 0.11 * v, -0.043 + 0.055 * v), true)
  const strip = run(-0.062, 0.102, 18, (t) => [
    x + s * t,
    y + 0.002 + t * 0.082,
    z + 0.032 - 0.13 * Math.sqrt(1 - (t / 0.122) ** 2),
  ])
  cord(g, strip, 0.0053, signal, 19)
  const backing = material(0x53687c)
  const plate = new T.CircleGeometry(1, 40)
  const uv = plate.attributes.uv,
    pos = plate.attributes.position
  for (let k = 0; k < pos.count; k++) {
    const a = pos.getX(k),
      b = pos.getY(k)
    pos.setXYZ(k, a * 0.108, b * 0.048 + 0.009 * s * a, -0.013 * s * a)
    uv.setX(k, 1 - (s > 0 ? 0.44 : 0) - uv.getX(k) * 0.56)
  }
  const pane = mesh(g, plate, backing, x, y, z + 0.089)
  pane.userData.keep = true
  pane.name = 'side view'
  return { pane, backing }
}

export function gtGlass(g, chart, paint, signals, stop) {
  const { spine, side } = gtCanopy(chart)
  const glass = coachFinish(0x142334, true)
  const pane = (back, x, v) => spine(x, mix(back ? base : scuttle, back ? rear : front, v))
  for (const back of [false, true]) {
    patch(g, glass, 42, 26, (u, v) => pane(back, 2 * u - 1, v), back)
    for (const v of [0, 1]) {
      cord(
        g,
        run(-1, 1, 44, (x) => pane(back, x, v)),
        v ? 0.009 : 0.012,
        seal,
        46,
        6
      )
    }
  }
  // Ceramic frit and a central brake lamp behind the rear glass.
  for (let j = 0; j < 12; j++)
    cord(
      g,
      run(-0.962, 0.962, 22, (x) => pane(true, x, 0.067 + j * 0.0706)),
      0.00128,
      0x644635,
      23,
      4
    )
  cord(
    g,
    run(-0.53, 0.53, 32, (x) => pane(true, x, 0.953)),
    0.014,
    seal,
    34,
    7
  )
  cord(
    g,
    run(-0.504, 0.504, 32, (x) => {
      const [a, b, k] = pane(true, x, 0.953)
      return [a, b + 0.008, k + 0.008]
    }),
    0.0072,
    stop,
    34,
    6
  )
  const cap = (u, v, d) => spine(2 * u - 1, mix(front, rear, v), d)
  patch(g, paint, 42, 26, (u, v) => cap(u, v, 0))
  patch(g, seal, 22, 16, (u, v) => cap(u, v, -0.017), true)
  const mirrors = []
  const cutoff = (v) => 1.081 + 0.174 * Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 2)) - 0.165 * v
  for (const s of [-1, 1]) {
    const paneSide = (u, v, d = 0) => side(s, mix(scuttle, cutoff(v), u), v, d)
    const post = (v) => 0.655 - 0.102 * v + 0.016 * sin(PI * v)
    patch(g, glass, 57, 22, (u, v) => paneSide(u, v), s > 0)
    patch(g, paint, 34, 22, (u, v) => side(s, mix(cutoff(v), base, u), v), s > 0)
    patch(g, seal, 4, 14, (u, v) => side(s, post(v) + (u - 0.5) * 0.046, v, 0.005), s > 0)
    patch(g, graphite, 2, 13, (u, v) => side(s, post(v) + 0.018 + u * 0.004, v, 0.01), s > 0)
    // Flush painted rails over a narrow rubber reveal. The roof drops
    // into the side light rather than sitting on a pair of separate bars.
    const rail = (z, t, d = 0) => {
      const a = spine(s, z)
      const width = 0.06 + 0.033 * ease((z - 0.665) / 0.543)
      const b = side(s, z, 1 - Math.min(0.93, width / Math.max(0.081, a[1] - side(s, z, 0)[1])))
      const c = spine(s * (1 - width / 0.728), z)
      const q = 1 - t
      return [
        q * q * c[0] + 2 * q * t * (a[0] + s * (0.016 + d)) + t * t * (b[0] + 0.005 * s),
        q * q * c[1] + 2 * q * t * (a[1] + 0.036 + d) + t * t * b[1] + 0.002,
        q * q * c[2] + 2 * q * t * a[2] + t * t * b[2],
      ]
    }
    patch(g, paint, 10, 72, (u, v) => rail(mix(scuttle, base, v), u), s < 0)
    cord(
      g,
      run(scuttle, 1.06, 64, (z) => rail(z, 1)),
      0.009,
      seal,
      63,
      6
    )
    cord(
      g,
      run(0, 1, 51, (u) => paneSide(u, 0, 0.005)),
      0.015,
      seal,
      55,
      7
    )
    cord(
      g,
      run(0, 1, 51, (u) => paneSide(u, 0, 0.016)),
      0.0044,
      0xb8bdbb,
      55,
      6
    )
    cord(
      g,
      run(0, 1, 32, (v) => paneSide(1, v, 0.004)),
      0.0095,
      seal,
      34,
      6
    )
    const [a, h, k] = spine(s * 0.514, -0.193)
    const visor = box(g, a, h - 0.043, k, 0.387, 0.024, 0.146, 0x202631, 0.009)
    visor.rotation.x = -0.195
    visor.rotation.z = -s * 0.078
    mirrors.push(mirror(g, s, paint, signals[s > 0 ? 1 : 0]))
  }
  return fitBlades(g, glass, pane, mirrors)
}
