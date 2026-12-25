import * as T from 'three'
import {
  mesh,
  unlit,
  box,
  oval,
  material,
  bar,
  trim,
  rubber,
  chrome,
  charcoal,
  flare,
  bake,
} from './models.js'
import { patch, cord, run } from './coachwork.js'
import { canvasTexture } from './city.js'
import { night } from './weather.js'
const { abs, min, max, PI, sin, cos, sqrt } = Math
const black = 0x080b10,
  smoke = 0x191a26,
  brushed = 0x758196
const darkGlass = new T.MeshPhongMaterial({
  color: 0x111829,
  shininess: 64,
  specular: 0x526378,
  side: T.DoubleSide,
})
const redGlass = new T.MeshPhongMaterial({
  color: 0x560619,
  specular: 0xff7c84,
  shininess: 54,
  side: T.DoubleSide,
})
const metal = new T.MeshPhongMaterial({
  color: 0x9ba2aa,
  specular: 0xdee4f8,
  shininess: 62,
  side: T.DoubleSide,
})
// Project lamp housings onto the forward body contour. A panel stays flush
// even when a designer changes the bonnet curve and wheel arch below it.
function projector(chart) {
  const rows = run(chart.nose, chart.nose + 0.58, 145, (z) => chart.sample(z))
  return (x, y) => {
    const extent = abs(x)
    let prev = -1
    for (const row of rows) {
      const q = row.profile(1)
      let top = row.deck(extent)
      if (extent > row.crest) {
        const d = (extent - row.crest) / (q[0] - row.crest)
        top =
          d > 1 ? row.belt - (d - 1) * 0.188 : row.belt + sqrt(1 - d * d) * (row.deck(row.crest) - row.belt)
      }
      const f = min(top - y, row.faceX(min(y, row.belt)) - extent)
      if (f >= 0) return row.z - (0.004 * f) / (f - prev)
      prev = f
    }
    return rows.at(-1).z
  }
}
export function lattice(group, width, height, y, z) {
  const bg = canvasTexture(640, 160, (ctx, w, h) => {
    ctx.fillStyle = '#080a0f'
    ctx.fillRect(0, 0, w, h)
    for (let j = -1; j < 9; j++)
      for (let k = -1; k <= 27; k++) {
        const cx = k * 25 + (j % 2) * 12.5,
          cy = 21 * j
        for (const [dy, tint] of [
          [0, '#393e48'],
          [2.4, '#141721'],
        ]) {
          ctx.beginPath()
          for (let l = 0; l < 6; l++) {
            const a = ((l + 0.5) * PI) / 3
            ctx.lineTo(cx + 13 * cos(a), cy + dy + 11.7 * sin(a))
          }
          ctx.closePath()
          ctx.strokeStyle = tint
          ctx.lineWidth = 3.2
          ctx.stroke()
        }
      }
  })
  const mat = new T.MeshBasicMaterial({ map: bg })
  const r = mesh(group, new T.PlaneGeometry(width, height), mat, 0, y, z)
  r.rotation.y = PI
}
export function plateTag(group, id, y, z, scale = 1) {
  const map = canvasTexture(640, 146, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, id ? '#8badbe' : '#caccc8')
    grad.addColorStop(0.29, id ? '#bce4f2' : '#f4f3e7')
    grad.addColorStop(1, id ? '#b6dce9' : '#e3e2de')
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#1d426c'
    c.fillRect(0, 0, 38, h)
    c.fillStyle = '#dae9ee'
    c.font = 'bold 18px Arial'
    c.fillText('KR', 6, 124)
    c.fillStyle = '#121c2d'
    c.textAlign = 'center'
    c.font = '900 117px Arial, sans-serif'
    c.fillText(id ? '39모 0219' : '21가 0219', w * 0.526, 116, 548)
  })
  box(group, 0, y, z, 0.565 * scale, 0.151 * scale, 0.023, black, 0.01)
  const m = mesh(
    group,
    new T.PlaneGeometry(0.536 * scale, 0.124 * scale),
    new T.MeshBasicMaterial({ map }),
    0,
    y,
    z + Math.sign(z) * 0.013
  )
  if (z < 0) m.rotation.y = PI
  for (const sign of [-1, 1])
    oval(group, sign * 0.253 * scale, y, z + Math.sign(z) * 0.015, 0.005, 0.005, 0.003, brushed)
}
function haetaeFront(g, chart, paint, beams) {
  const white = unlit(0xe2faff),
    ice = unlit(0x9bd3ef),
    amber = unlit(0xffbc50)
  const locate = projector(chart)
  const nose = chart.nose
  // Split lower grille, central duct and a curved two-tier air dam.
  box(g, 0, 0.347, nose - 0.012, 1.207, 0.283, 0.091, black, 0.045)
  lattice(g, 1.095, 0.204, 0.344, nose - 0.061)
  for (const sign of [-1, 1]) {
    box(g, sign * 0.36, 0.347, nose - 0.067, 0.009, 0.225, 0.012, smoke)
    const channel = new T.Group()
    channel.rotation.y = -sign * 0.258
    channel.position.set(sign * 0.771, 0.347, -2.353)
    g.add(channel)
    box(channel, 0, 0.018, 0, 0.342, 0.267, 0.09, charcoal, 0.043)
    box(channel, 0, 0.014, -0.048, 0.259, 0.209, 0.018, black, 0.008)
    for (let k = 0; k < 3; k++) {
      const l = box(channel, 0, -0.048 + k * 0.062, -0.064, 0.246, 0.014, 0.05, 0x444657, 0.006)
      l.rotation.z = -sign * 0.049
    }
    box(channel, sign * 0.151, 0.022, -0.019, 0.024, 0.184, 0.053, paint, 0.011).rotation.z = sign * 0.104
    bake(channel)
    const xAt = (u) => 0.483 + u * 0.426
    const lens = (u, v, d = 0) => {
      const x = xAt(u)
      const outline = 0.54 + 0.058 * u + 0.058 * u ** 3
      const k = 0.34 + 0.62 * Math.pow(max(0, sin(PI * u)), 0.49)
      const y = outline + v * 0.139 * k + 0.017 * (1 - k)
      return [sign * x, y, locate(x, y) - 0.014 - d]
    }
    patch(g, darkGlass, 28, 7, (u, v) => lens(u, v))
    for (let u of [0, 1])
      cord(
        g,
        run(0, 1, 9, (v) => lens(u, v, 0.004)),
        0.0066,
        0x2d3647,
        11,
        5
      )
    for (const v of [0, 1])
      cord(
        g,
        run(0, 1, 22, (u) => lens(u, v, 0.004)),
        0.0069,
        0x182031,
        26,
        6
      )
    cord(
      g,
      run(0.057, 0.947, 22, (u) => lens(u, 0.913, 0.014)),
      0.0119,
      white,
      28
    )
    cord(
      g,
      run(0.253, 0.905, 18, (u) => lens(u, 0.112, 0.014)),
      0.0058,
      ice,
      24
    )
    // The daytime signature turns down at the inside edge. The actual
    // projectors are recessed behind the light guide in separate sockets.
    cord(
      g,
      run(0.17, 0.92, 8, (v) => lens(0.15 - 0.08 * v, v, 0.013)),
      0.0094,
      white,
      11
    )
    for (let i = 0; i < 3; i++) {
      const [x, y, z] = lens(0.237 + 0.189 * i, 0.495, 0.002)
      oval(g, x, y, z, 0.043, 0.036, 0.045, 0x0a111c)
      oval(g, x, y, z - 0.013, 0.032, 0.03, 0.037, brushed)
      oval(g, x, y, z - 0.024, 0.029, 0.027, 0.032, 0x7191a6)
      oval(g, x, y, z - 0.034, 0.022, 0.022, 0.025, i === 2 ? ice : white)
    }
    cord(
      g,
      run(0.79, 0.958, 7, (u) => lens(u, 0.488, 0.016)),
      0.0098,
      amber,
      11
    )
    beams.push(flare(g, sign * 0.663, 0.628, -2.445, 0.77, 0.47, 0xbeeaff, 0.17))
    const line = run(0.455, 0.958, 14, (x) => [
      sign * x,
      0.202 + 0.033 * Math.cos(x * 7.1),
      -2.464 + 0.164 * x ** 3,
    ])
    cord(g, line, 0.0143, trim, 18)
    const marker = [sign * 0.054, 0.552, -2.404]
    bar(g, [0, 0.526, -2.405], marker, 0.0071, metal)
    bar(g, [0, 0.54, -2.406], [sign * 0.037, 0.56, -2.404], 0.0041, metal)
  }
  patch(g, darkGlass, 36, 4, (u, v) => {
    const f = u * 2 - 1
    return [
      f * (0.96 + 0.018 * (1 - v)),
      0.144 + 0.048 * v + 0.019 * f ** 2,
      -2.499 + 0.273 * abs(f) ** 3 + 0.117 * v ** 3,
    ]
  })
  box(g, 0, 0.249, -2.452, 0.852, 0.021, 0.043, trim, 0.008)
  plateTag(g, 0, 0.347, -2.468, 0.82)
}
function haetaeRear(g, paint, lamps) {
  const ribbon = unlit(0xd8183c),
    hot = unlit(0xff6253)
  box(g, 0, 0.53, 2.305, 1.782, 0.279, 0.082, 0x141720, 0.039)
  box(g, 0, 0.53, 2.339, 1.067, 0.197, 0.021, black, 0.01)
  box(g, 0, 0.742, 2.289, 1.882, 0.196, 0.114, smoke, 0.054)
  box(g, 0, 0.735, 2.342, 1.826, 0.151, 0.042, redGlass, 0.02)
  box(g, 0, 0.819, 2.356, 1.72, 0.034, 0.027, rubber, 0.013)
  box(g, 0, 0.78, 2.372, 1.798, 0.02, 0.014, ribbon, 0.006)
  box(g, 0, 0.686, 2.367, 1.683, 0.007, 0.009, ribbon)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const x = 0.435 + i * 0.055
      const y = 0.718 + 0.032 * (i / 9) ** 3
      box(g, s * x, y, 2.37, 0.039, 0.057, 0.012, i < 2 ? ribbon : hot, 0.0057).rotation.z = -s * 0.457
      box(g, s * x, y, 2.378, 0.022, 0.056, 0.004, ribbon).rotation.z = -s * 0.457
    }
    box(g, s * 0.772, 0.53, 2.327, 0.282, 0.131, 0.065, charcoal, 0.029)
    box(g, s * 0.754, 0.549, 2.363, 0.212, 0.029, 0.013, ribbon, 0.006)
    for (let j = 0; j < 3; j++) box(g, s * 0.721, 0.451 + j * 0.025, 2.362, 0.281, 0.01, 0.011, 0x42414f)
    lamps.push(flare(g, s * 0.719, 0.746, 2.403, 1.186, 0.62, 0xff1937, 0.58))
    for (let i = 0; i < 2; i++) {
      const x = s * (0.674 + i * 0.143)
      const tube = mesh(g, new T.CylinderGeometry(0.061, 0.072, 0.167, 30, 1, true), metal, x, 0.321, 2.32)
      tube.rotation.x = PI * 0.5
      mesh(g, new T.TorusGeometry(0.062, 0.0068, 6, 36), metal, x, 0.321, 2.405)
      mesh(
        g,
        new T.CylinderGeometry(0.055, 0.061, 0.122, 24),
        material(0x08070c),
        x,
        0.321,
        2.31
      ).rotation.x = PI * 0.5
    }
  }
  box(g, 0, 0.312, 2.233, 1.884, 0.245, 0.251, 0x11141c, 0.085)
  box(g, 0, 0.237, 2.26, 1.38, 0.173, 0.246, trim, 0.049)
  for (let i = -3; i <= 3; i++) {
    const edge = box(g, 0.151 * i, 0.225, 2.339, 0.018, 0.15, 0.271, 0x0e1016, 0.006)
    edge.rotation.x = -0.358
  }
  // A recessed graphite grille with a continuous lower return, parking
  // sensors, number plate lamps and raised facets inside the red strip.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 30; i++) {
      const u = 0.081 + 0.0262 * i
      box(g, s * u, 0.782, 2.38, 0.0018, 0.014, 0.0018, 0xff9393)
    }
    for (const x of [0.398, 0.865]) {
      oval(g, s * x, 0.489, 2.364, 0.018, 0.018, 0.007, 0x0f1016)
      oval(g, s * x, 0.489, 2.37, 0.013, 0.013, 0.004, 0x66616b)
    }
    box(g, s * 0.151, 0.612, 2.361, 0.051, 0.009, 0.016, 0x949ea2)
    for (let i = 0; i < 8; i++) box(g, s * (0.195 + i * 0.048), 0.311, 2.388, 0.028, 0.009, 0.008, 0x33313b)
    for (let k = 0; k < 2; k++) {
      const x = s * (0.674 + k * 0.143)
      mesh(g, new T.TorusGeometry(0.049, 0.0031, 5, 26), material(0x3e3a42), x, 0.321, 2.4)
    }
  }
  for (let i = -2; i <= 2; i++) box(g, 0.143 * i, 0.262, 2.381, 0.123, 0.008, 0.012, 0x242432)
  cord(
    g,
    run(-1, 1, 24, (t) => [t * 0.641, 0.158 + 0.029 * t * t, 2.427 - 0.091 * t * t]),
    0.008,
    0x79777d,
    29,
    6
  )
  plateTag(g, 0, 0.517, 2.36)
  const logo = canvasTexture(768, 88, (c) => {
    c.font = '700 61px Arial'
    c.textAlign = 'center'
    c.fillStyle = '#faf1df'
    c.fillText('H  A  E  T  A  E', 384, 65, 712)
  })
  mesh(
    g,
    new T.PlaneGeometry(0.567, 0.065),
    new T.MeshBasicMaterial({ map: logo, transparent: true }),
    0,
    0.732,
    2.377
  )
  // Hinged aero surface. The side silhouette changes with deployment.
  const wing = new T.Group()
  g.add(wing)
  wing.position.set(0, 0.945, 2.126)
  patch(wing, darkGlass, 42, 8, (u, v) => {
    const t = u * 2 - 1
    return [
      t * (0.908 + 0.018 * v),
      0.017 + 0.024 * v + 0.009 * cos(v * PI) + 0.04 * abs(t) ** 4,
      -0.108 + 0.207 * v - 0.114 * t * t,
    ]
  })
  cord(
    wing,
    run(-1, 1, 32, (t) => [0.922 * t, 0.034 + 0.04 * t ** 4, 0.101 - 0.114 * t * t]),
    0.0144,
    paint,
    37,
    7
  )
  for (const s of [-1, 1]) {
    box(wing, s * 0.617, -0.066, -0.024, 0.037, 0.155, 0.064, charcoal, 0.015).rotation.x = 0.523
  }
  bake(wing)
  wing.name = 'active spoiler'
  return wing
}
export function haetaeFascia(g, chart, paint) {
  const beams = [],
    lamps = []
  haetaeFront(g, chart, paint, beams)
  const wing = haetaeRear(g, paint, lamps)
  let height = 0
  return (speed, brake, time) => {
    const deploy = min(1, max(0, (abs(speed) - 23) / 12))
    height += (deploy - height) * (1 - Math.exp(-time * 4.1))
    wing.position.y = 0.945 + 0.091 * height
    wing.rotation.x = -0.139 * height
    for (const l of lamps) l.material.opacity = brake ? 1.64 : 0.57 + 0.21 * night.value
    for (const b of beams) b.material.opacity = 0.19 + 0.42 * night.value
  }
}
