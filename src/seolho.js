// Seolho S • original rear-engine coupe for Nightline.
import * as T from 'three'
import { mesh, box, bar, bake, material, unlit, trim, rubber, chrome } from './models.js'
import { buildBody, patch, cord, run } from './coachwork.js'
import { touringGlass } from './fastback-glass.js'
import { fastback } from './fastback.js'
import { coachFinish } from './finish.js'
import { cockpit } from './cockpit.js'
import { createWheels, suspension } from './running-gear.js'
import { canvasTexture } from './surface.js'
import { phaseAt } from './light-bars.js'

const { sin, cos, abs, PI } = Math,
  tau = 2 * PI
const ink = 0x10161d,
  carbon = 0x1e2531,
  metal = 0x626d7c
const black = new T.MeshPhongMaterial({
  color: 0x080b13,
  shininess: 38,
  specular: 0x303941,
  side: T.DoubleSide,
})
const smoked = new T.MeshPhongMaterial({
  color: 0x141d26,
  shininess: 84,
  specular: 0xb1beca,
  side: T.DoubleSide,
})
const reflection = new T.MeshPhongMaterial({
  color: 0xbdd9e6,
  specular: 0xe2f6ff,
  transparent: true,
  opacity: 0.154,
  depthWrite: false,
  side: T.DoubleSide,
  shininess: 128,
})
const white = new T.MeshBasicMaterial({ color: 0xdaefff, side: T.DoubleSide })
const satin = new T.MeshPhongMaterial({
  color: 0xc9d5df,
  specular: 0xcedbee,
  shininess: 71,
  side: T.DoubleSide,
})
const both = [-1, 1]
const ease = (x) => x * x * (3 - 2 * x)
const mix = (a, b, u) => a + (b - a) * u

// All seams on the bonnet and rear engine lid follow the same compound skin.
function lid(chart, x, z, d = 0) {
  const q = chart.sample(z)
  return chart.corners([x, q.deck(x) + d, z])
}
function seams(g, chart, paint) {
  const side = (s, z, y, depth = 0.004) => [s * (chart.sample(z).faceX(y) + depth), y, z]
  for (const s of both) {
    const outline = [
      [-0.754, 0.891],
      [-0.793, 0.776],
      [-0.814, 0.662],
      [-0.801, 0.403],
      [-0.789, 0.248],
      [-0.662, 0.231],
      [-0.19, 0.244],
      [0.134, 0.258],
      [0.291, 0.305],
      [0.416, 0.412],
      [0.532, 0.617],
      [0.574, 0.752],
      [0.529, 0.916],
    ]
    cord(
      g,
      outline.map(([z, y]) => side(s, z, y)),
      0.0036,
      ink,
      52,
      5
    )
    for (const k of [0, 1]) {
      const line = run(-0.8, 0.773, 24, (z, t) => side(s, z, 0.173 + 0.011 * t + k * 0.021, 0.008))
      cord(g, line, k ? 0.009 : 0.021, k ? paint : carbon, 36)
    }
    const handle = side(s, 0.374, 0.699, 0.004)
    const rect = box(g, ...handle, 0.018, 0.045, 0.204, ink, 0.009)
    const cap = box(
      g,
      handle[0] + s * 0.011,
      handle[1] + 0.006,
      handle[2],
      0.019,
      0.032,
      0.192,
      paint,
      0.009
    )
    rect.rotation.y = cap.rotation.y = s * 0.045
    cord(
      g,
      run(-2.093, -0.947, 31, (z, u) => lid(chart, s * (0.399 + 0.108 * ease(u)), z, 0.0022)),
      0.0034,
      ink,
      35
    )
    cord(
      g,
      run(0.74, 1.757, 23, (z, u) => lid(chart, s * (0.704 - 0.116 * u), z, 0.002)),
      0.003,
      s === 1 ? ink : carbon,
      28
    )
    cord(
      g,
      run(-1.776, -1.555, 9, (z, t) => side(s, z, 0.594 + 0.032 * t)),
      0.009,
      unlit(0xffa33b),
      13
    )
  }
  cord(
    g,
    run(-1, 1, 21, (u) => lid(chart, u * 0.399, -2.093 - 0.039 * (1 - u * u), 0.0034)),
    0.0033,
    ink,
    26
  )
  // Fuel door with a small hinge break, on one front shoulder only.
  cord(
    g,
    run(0.12, tau - 0.04, 30, (a) => side(1, -1.015 + 0.071 * cos(a), 0.73 + 0.068 * sin(a), 0.003)),
    0.0028,
    ink,
    36
  )
}
function headlights(g, chart, s) {
  // Optical modules are nested inside an elliptical recessed rim on each
  // raised wing. Surface evaluation keeps the trim flush in every view.
  const point = (u, v, d = 0) => {
    const x = s * (0.626 + 0.139 * u + 0.024 * v)
    const z = -1.929 + 0.177 * v
    const t = lid(chart, x, z, 0.009 + 0.002 * (1 + v) + d)
    t[2] -= d * 0.4
    return t
  }
  const at = (a, r, o) => point(cos(a) * r, sin(a) * r, o)
  const rim = (r, d, rad, c) =>
    cord(
      g,
      run(0, tau, 47, (a) => at(a, r, d)),
      rad,
      c,
      53,
      7
    )
  patch(g, smoked, 54, 9, (u, v) => at(tau * u, 0.012 + 0.989 * v, 0.009 * (1 - v * v)), s < 0)
  rim(1.032, -0.006, 0.015, black)
  rim(1, 0.002, 0.0077, satin)
  rim(0.936, 0.005, 0.0085, ink)
  rim(0.876, 0.01, 0.0055, white)
  for (const [x, y, r] of [
    [-0.181, 0.144, 0.322],
    [0.374, 0.069, 0.18],
  ]) {
    const sub = (a, b, d) => point(x + cos(a) * b * r, y + sin(a) * b * r, d)
    patch(g, black, 28, 5, (u, v) => sub(tau * u, v, 0.013 + 0.016 * (1 - v * v)), s < 0)
    for (const [b, col] of [
      [1, satin],
      [0.714, 0x486582],
      [0.545, 0x101929],
    ])
      cord(
        g,
        run(0, tau, 30, (a) => sub(a, b, 0.017 + 0.014 * (1 - b * b))),
        0.0048,
        col,
        31,
        6
      )
    cord(
      g,
      run(0.53, 2.09, 9, (a) => sub(a, 0.406, 0.034)),
      0.0039,
      white,
      11
    )
  }
  for (const j of [0, 1, 2]) {
    const line = run(-0.48, 0.55, 17, (u) =>
      point(u, -0.297 - 0.137 * j + 0.116 * u * u, 0.029 - 0.006 * j)
    )
    cord(g, line, 0.006, white, 20)
  }
  cord(
    g,
    run(-0.514, 0.443, 13, (u) => point(u, 0.588 - 0.235 * u * u, 0.021)),
    0.005,
    0x96b8cc,
    15
  )
  patch(g, reflection, 49, 10, (u, v) => at(tau * u, 0.004 + 0.947 * v, 0.007 + 0.037 * (1 - v * v)), s < 0)
}
function face(chart, sign, x, y, lift = 0) {
  const p = chart.corners([x, y, sign * fastback.length * 0.5])
  p[2] += sign * lift
  return p
}
// Taper the ends of each slot to produce a rolled return around its opening.
function slot(g, chart, end, l, r, base, h, mat, side = 1, d = 0.006, taper = 0) {
  const width = r - l,
    round = Math.min(0.033, width * 0.17, h * 0.34)
  const point = (u, v, lift = 0) => {
    const k = (v - 0.5) * 2
    const bevel = round * (1 - Math.sqrt(Math.max(0, 1 - k * k)))
    const x = side * (l + u * width + (1 - 2 * u) * bevel + taper * (v - 0.5))
    return face(chart, end, x, base + h * v, d + lift)
  }
  patch(g, mat, 18, 8, (u, v) => point(u, v), end * side > 0)
  return point
}
function front(g, chart, paint, signals) {
  const lip = slot(g, chart, -1, -0.711, 0.711, 0.179, 0.052, black, 1, 0.008)
  cord(
    g,
    run(0, 1, 32, (u) => lip(u, 0.145, 0.008)),
    0.008,
    carbon,
    38
  )
  // A narrow bumper break and a continuous painted return above the apertures.
  cord(
    g,
    run(-0.716, 0.716, 42, (x) => face(chart, -1, x, 0.477 + 0.02 * x * x, 0.003)),
    0.0034,
    trim,
    44
  )
  for (const s of both) {
    cord(
      g,
      run(0.402, 0.718, 14, (x) => face(chart, -1, s * x, 0.482 + 0.029 * x * x, 0.005)),
      0.009,
      paint,
      17
    )
  }
  const grille = slot(g, chart, -1, -0.405, 0.405, 0.231, 0.193, black, 1, 0.004)
  for (let k = 0; k < 26; k++)
    cord(g, [grille(k / 26, 0.08, 0.003), grille(k / 26, 0.94, 0.003)], 0.0035, 0x1c2028, 2, 4)
  for (let k = 1; k < 5; k++)
    cord(
      g,
      run(0, 1, 22, (u) => grille(u, k / 5, 0.003)),
      0.0042,
      0x282e37,
      23,
      5
    )
  for (const s of both) {
    headlights(g, chart, s)
    const intake = slot(g, chart, -1, 0.446, 0.738, 0.222, 0.242, black, s, 0.01, -0.041)
    for (const k of [0, 1, 2, 3]) {
      const v = 0.155 + k * 0.214
      patch(g, smoked, 12, 3, (u, w) => intake(0.024 + 0.952 * u, v + w * 0.111, 0.003 + w * 0.012), s < 0)
      cord(
        g,
        run(0.025, 0.976, 12, (u) => intake(u, v + 0.1, 0.016)),
        0.0042,
        metal,
        13,
        4
      )
    }
    cord(
      g,
      run(0.05, 0.96, 15, (v) => intake(0.52, v, 0.014)),
      0.0075,
      trim,
      17
    )
    cord(
      g,
      run(0.05, 0.98, 17, (u) => intake(u, 0.941, 0.013)),
      0.0066,
      signals[s === 1 ? 1 : 0],
      20
    )
    for (const k of [0, 1])
      cord(
        g,
        run(0.03, 0.97, 16, (v) => intake(k, v, 0.004)),
        0.01,
        paint,
        20
      )
  }
  // Pair of angled inlays form the crest of the original Seolho badge.
  for (const s of both)
    cord(g, [lid(chart, s * 0.032, -2.037, 0.005), lid(chart, 0, -2.086, 0.006)], 0.007, satin, 5)
}
function label(g, word, y, z, w, h, light) {
  const img = canvasTexture(512, 96, (c, width, height) => {
    if (light) {
      c.fillStyle = '#e8ede8'
      c.fillRect(0, 0, width, height)
    }
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = light ? '900 71px Arial' : '700 59px Arial'
    c.fillStyle = light ? '#152033' : '#dce6eb'
    c.fillText(word, 256, 51, 482)
  })
  const m = new T.MeshBasicMaterial({ map: img, alphaTest: 0.35 })
  mesh(g, new T.PlaneGeometry(w, h), m, 0, y, z)
}
function pipes(g, s) {
  const r = 0.083,
    z = 2.1804,
    x = 0.547 * s,
    y = 0.313
  const p = (a, b, depth) => [
    x + cos(a) * b * 1.25,
    y + sin(a) * b * 0.805,
    z + depth + 0.002 * sin(a) - 0.031 * s * cos(a),
  ]
  patch(g, black, 32, 7, (u, v) => p(u * tau, 0.001 + r * v, 0.007))
  patch(g, smoked, 32, 5, (u, v) => p(u * tau, r, -0.046 + 0.061 * v))
  for (const v of [r, r - 0.014])
    cord(
      g,
      run(0, tau, 32, (a) => p(a, v, 0.017)),
      v === r ? 0.0068 : 0.0047,
      v === r ? satin : metal,
      34,
      8
    )
}
function back(g, chart, paint, stop, reverse, signals) {
  slot(g, chart, 1, -0.73, 0.73, 0.243, 0.178, black, 1, 0.011)
  const lens = slot(g, chart, 1, -0.746, 0.746, 0.631, 0.096, smoked, 1, 0.008)
  for (const [v, c, w] of [
    [0.818, 0x610819, 0.013],
    [0.792, stop, 0.007],
    [0.496, 0x40101a, 0.007],
  ]) {
    cord(
      g,
      run(-0.018, 1.018, 50, (u) => lens(u, v, 0.013)),
      w,
      c,
      57,
      7
    )
  }
  for (const s of both) {
    pipes(g, s)
    for (let k = 0; k < 11; k++) {
      const u = (s === 1 ? 0.797 : 0.203) + s * k * 0.0173
      const a = lens(u, 0.411, 0.016),
        b = lens(u + s * 0.012, 0.176, 0.014)
      bar(g, a, b, 0.0058, stop)
    }
    cord(
      g,
      run(0.314, 0.464, 14, (u) => lens(0.5 + s * u, 0.542, 0.018)),
      0.007,
      signals[s === 1 ? 1 : 0],
      16
    )
    cord(
      g,
      run(0.231, 0.288, 12, (u) => lens(0.5 + s * u, 0.28, 0.015)),
      0.006,
      reverse,
      14
    )
    cord(
      g,
      run(0.442, 0.712, 16, (x) => face(chart, 1, s * x, 0.443, 0.008)),
      0.012,
      0x8c0f23,
      19
    )
    const upper = run(0.68, 0.812, 18, (x, u) => [
      s * x,
      0.708 + 0.036 * u,
      2.112 - 0.227 * u - 0.042 * u * u,
    ])
    cord(g, upper, 0.014, 0x611023, 28)
    cord(
      g,
      upper.map(([x, y, z]) => [x, y + 0.007, z + 0.008]),
      0.005,
      stop,
      25
    )
  }
  // Slim embossed logotype centred in the dark glass band.
  label(g, 'S E O L H O', 0.663, 2.26, 0.395, 0.049, false)
  box(g, 0, 0.504, 2.2464, 0.433, 0.125, 0.015, black, 0.007)
  label(g, '219 N 0452', 0.504, 2.2554, 0.398, 0.096, true)
  for (let j = -3; j <= 3; j++)
    box(g, j * 0.106, 0.243, 2.154, 0.017, 0.067, 0.171, carbon, 0.006).rotation.x = -0.093
  // Engine cooling vanes follow the backlight, over a recessed heat shield.
  patch(g, black, 31, 9, (u, v) => lid(chart, (2 * u - 1) * (0.499 + 0.051 * v), 1.661 + 0.259 * v, 0.007))
  for (let k = -16; k <= 16; k++) {
    const x = k / 16
    cord(
      g,
      run(0, 1, 7, (v) => lid(chart, x * (0.493 + 0.05 * v), 1.668 + 0.247 * v, 0.013)),
      0.0078,
      0x2e3641,
      8,
      5
    )
  }
  const wing = new T.Group()
  wing.name = 'deck brake'
  const from = 1.971
  wing.position.set(0, 0, from)
  const panel = new T.Group()
  panel.position.y = 0.871
  wing.add(panel)
  g.add(wing)
  const lip = (u, v, d = 0) => {
    const x = (2 * u - 1) * (0.648 + 0.071 * v)
    const a = lid(chart, x, from + v * 0.196, 0.018 + d)
    a[2] -= from
    return a
  }
  patch(wing, paint, 39, 9, (u, v) => lip(u, v))
  patch(wing, black, 39, 5, (u, v) => lip(u, v, -0.012), true)
  cord(
    wing,
    run(0, 1, 33, (u) => lip(u, 1, -0.005)),
    0.009,
    paint,
    39
  )
  cord(
    wing,
    run(0.303, 0.697, 19, (u) => lip(u, 1, -0.014)),
    0.005,
    stop,
    24
  )
  for (const s of both) box(wing, s * 0.391, 0.757, 0.04, 0.047, 0.116, 0.055, black, 0.011)
  bake(wing)
  for (const part of [...wing.children])
    if (part !== panel) {
      part.position.y -= 0.871
      panel.add(part)
    }
  return { wing, panel }
}
export function seolho(cabinMap) {
  const root = new T.Group(),
    g = new T.Group()
  root.name = 'Seolho'
  g.name = 'coach'
  root.add(g)
  const paint = coachFinish(0xc9d7de),
    chart = buildBody(g, 2, paint)
  const roll = createWheels(root, 2),
    spring = suspension(2, g)
  const wipe = touringGlass(g, chart, paint)
  const cab = cockpit(g, 2, cabinMap)
  const stop = unlit(0xe92d34),
    reverse = unlit(0x4a5262),
    signals = [unlit(0x52291a), unlit(0x52291a)]
  for (const m of [stop, reverse, ...signals]) m.userData.dynamic = true
  seams(g, chart, paint)
  front(g, chart, paint, signals)
  const { wing, panel } = back(g, chart, paint, stop, reverse, signals)
  bake(g)
  let signalAge = 2,
    direction = 0,
    deploy = 0
  return {
    root,
    cabin: g,
    paint,
    mirrors: wipe.mirrors,
    update(v, turn, brake, dt, surge = 0, t = 0, inside = false, charge = 50, state = null, motion = true) {
      cab(v, turn, dt, surge, inside, charge, state)
      roll(v, turn, dt)
      spring(v, turn, brake, dt, motion)
      wipe(dt, inside, motion)
      stop.color.setHex(brake ? 0xff6954 : 0xe91a2c)
      reverse.color.setHex(v < -0.36 ? 0xd8f7ff : 0x485363)
      if (abs(turn) > 0.3) {
        if (direction !== Math.sign(turn) || signalAge > 1.34) signalAge = 0
        direction = Math.sign(turn)
      }
      for (let i = 0; i < 2; i++)
        signals[i].color.setHex(
          signalAge < 1.4 && direction === i * 2 - 1 && phaseAt(signalAge, 0.1, !motion) > 0.15
            ? 0xffb728
            : 0x5c281a
        )
      signalAge += dt
      const open = motion ? Math.max(0, Math.min(1, (v - 22) / 10)) : 0
      deploy += (open - deploy) * (1 - Math.exp(-dt * 4.8))
      wing.position.y = 0.095 * deploy
      panel.rotation.x = -0.148 * deploy
    },
  }
}
