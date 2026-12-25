import * as T from 'three'
import { run, cord, patch } from './coachwork.js'
import { plateTag } from './fascia.js'
import { flare, bake, bar } from './models.js'
import { canvasTexture } from './surface.js'
import { fascia, deck, band, graphite, dark, alloy, milled, lens } from './gt-panel.js'
const { sin, cos, PI, abs, max, min, sqrt } = Math
const ruby = new T.MeshPhongMaterial({
  color: 0x53051a,
  specular: 0xf66575,
  shininess: 65,
  side: T.DoubleSide,
})
const thread = new T.MeshBasicMaterial({ color: 0xff2340, side: T.DoubleSide })
import { lampPoint, ease } from './gt-sections.js'

function lamp(g, chart, stop, glows) {
  const at = (...args) => lampPoint(chart, ...args)
  for (const [h, d, mat] of [
    [1.046, 0.004, dark],
    [0.946, 0.008, ruby],
    [0.694, 0.012, lens],
  ]) {
    band(g, mat, (u, v) => at(u * 1.067, v * h, d), 144, 7, true)
  }
  cord(
    g,
    run(-1.045, 1.045, 160, (t) => at(t, 0.525, 0.019)),
    0.0088,
    thread,
    168,
    6
  )
  for (const s of [-1, 1]) {
    const point = (u, v, d) => at(s * (0.364 + 0.662 * u), v, d)
    const angle = run(0, 1, 72, (t) => point(t, -0.586 + 0.91 * ease((t - 0.74) / 0.26), 0.021))
    cord(g, angle, 0.008, stop, 73, 6)
    for (let i = 0; i < 17; i++) {
      const t = (i + 0.5) / 17
      const u = 0.154 + 0.681 * t
      cord(
        g,
        run(0, 1, 6, (k) => point(u + 0.015 * k, -0.46 + 0.476 * k, 0.02)),
        0.0055,
        ruby,
        7,
        6
      )
    }
    const [x, h, z] = at(s * 0.685, 0.52, 0.038)
    glows.push(flare(g, x, h, z, 0.681, 0.226, 0xff172c, 0.44))
  }
  const tag = canvasTexture(768, 88, (c) => {
    c.font = '700 62px Arial'
    c.fillStyle = '#efede9'
    c.textAlign = 'center'
    c.shadowBlur = 4
    c.shadowColor = '#000'
    c.shadowOffsetY = 4
    c.fillText('H   A   E   T   A   E', 384, 67, 745)
  })
  const badge = new T.MeshBasicMaterial({ map: tag, alphaTest: 0.26, side: T.DoubleSide })
  band(g, badge, (u, v) => fascia(1, 0.286 * u, 0.656 + 0.032 * v, 0.008), 24, 4, true)
}

function exhaust(g, s) {
  const mouth = (a, r, z) => {
    const x = s * (0.619 + 0.117 * cos(a) * r),
      y = 0.338 + 0.064 * sin(a) * r + 0.009 * cos(a)
    return fascia(1, x, y, z)
  }
  const lip = (r, z, mat) => {
    cord(
      g,
      run(0, PI * 2, 42, (t) => mouth(t, r, z)),
      0.0068,
      mat,
      44,
      6
    )
  }
  patch(g, dark, 46, 4, (u, v) => mouth(PI * 2 * u, v, 0.026))
  patch(g, milled, 46, 5, (u, v) => mouth(PI * 2 * u, 1 - 0.125 * v, 0.067 - 0.04 * v))
  patch(g, alloy, 46, 7, (u, v) => mouth(PI * 2 * u, 1 + 0.11 * v, 0.067 - 0.045 * v))
  lip(1, 0.067, alloy)
  lip(0.866, 0.029, graphite)
  for (let i = 0; i < 5; i++)
    cord(
      g,
      run(0.31, 2.78, 24, (t) => mouth(t, 0.742 - i * 0.055, 0.028)),
      0.0025,
      graphite,
      26,
      4
    )
}

function diffuser(g, paint, reverse) {
  const skin = (u, v, d = 0.008) => {
    const y = 0.295 + 0.027 * u * u
    const h = 0.084 + 0.035 * ease((abs(u) - 0.46) / 0.229)
    return fascia(1, 0.833 * u, y + v * h * sqrt(max(0, 1 - u ** 10)), d)
  }
  band(g, graphite, skin, 82, 14, true)
  band(g, dark, (u, v) => skin(u * 0.967, v * 0.859, 0.014), 65, 9, true)
  patch(g, graphite, 56, 8, (u, v) => {
    const [x, y, z] = skin(2 * u - 1, -1, 0.014)
    return [x, y - 0.024 * sin(PI * v), z - 0.299 * v]
  })
  cord(
    g,
    run(-0.976, 0.976, 60, (t) => skin(t, 0.958, 0.013)),
    0.0067,
    milled,
    61
  )
  cord(
    g,
    run(-0.973, 0.973, 60, (t) => skin(t, -0.931, 0.013)),
    0.008,
    milled,
    61
  )
  for (const s of [-1, 1]) {
    exhaust(g, s)
    // Marker reflector and reverse optic in a body-coloured bumper.
    cord(
      g,
      run(0.627, 0.797, 26, (t) => fascia(1, s * t, 0.483 + (t - 0.627) * 0.144, 0.007)),
      0.0166,
      ruby,
      28
    )
    cord(
      g,
      run(0.635, 0.789, 26, (t) => fascia(1, s * t, 0.487 + (t - 0.627) * 0.144, 0.016)),
      0.005,
      thread,
      28
    )
    cord(
      g,
      run(0.315, 0.435, 14, (t) => fascia(1, s * t, 0.337 + 0.042 * t, 0.025)),
      0.0092,
      reverse,
      19
    )
    for (const t of [0.094, 0.236, 0.377]) {
      const [x, y, z] = skin(s * t, -0.76, 0.048)
      patch(g, graphite, 10, 6, (u, v) => [
        x + s * 0.024 * (u - 0.5),
        y - 0.044 + 0.089 * v,
        z - 0.391 * u + 0.036 * sin(PI * v),
      ])
      cord(
        g,
        run(0, 1, 9, (u) => [x, y - 0.038 + u * 0.057, z - 0.319 * u]),
        0.011,
        graphite,
        10
      )
    }
  }
  // Recessed surround follows the bumper curvature.
  band(
    g,
    milled,
    (u, v) =>
      fascia(
        1,
        u * (0.312 + 0.012 * v * sqrt(max(0, 1 - u ** 10))),
        0.507 + 0.081 * v * sqrt(max(0, 1 - u ** 10)),
        0.004
      ),
    46,
    7,
    true
  )
  plateTag(g, 0, 0.508, 2.38, 0.95)
}

function wing(g, chart, paint) {
  const group = new T.Group()
  group.name = 'active spoiler'
  const pivot = 0.926
  group.userData.rest = pivot - 0.014
  group.position.set(0, group.userData.rest, 2.12)
  const tip = (u, v, d = 0) => {
    const z = 2.133 + 0.127 * v * sqrt(max(0, 1 - u ** 12)) - 0.047 * u * u
    const [x, y, k] = deck(chart, u * 0.727, z)
    return [x, y - pivot + 0.007 + d + 0.013 * (1 - v * v) + 0.019 * v, k - 2.12]
  }
  for (const [d, mat] of [
    [-0.014, graphite],
    [0.002, paint],
  ])
    band(group, mat, (u, v) => tip(u, v, d), 54, 11, d < 0)
  patch(group, paint, 52, 4, (u, v) => tip(2 * u - 1, 1, 0.003 - 0.018 * v))
  for (const s of [-1, 1]) {
    bar(group, [s * 0.476, -0.157, 0.023], [s * 0.476, -0.004, -0.027], 0.016, graphite)
    bar(group, [s * 0.486, -0.156, 0.039], [s * 0.486, -0.004, 0.039], 0.014, milled)
  }
  cord(
    group,
    run(-0.987, 0.987, 53, (u) => tip(u, 1, 0)),
    0.0066,
    paint,
    56
  )
  bake(group)
  g.add(group)
  let amount = 0
  return (v, dt, motion) => {
    const target = motion ? ease((v - 19) / 12) : 0
    amount += (target - amount) * (1 - Math.exp(-7 * dt))
    group.position.y = group.userData.rest + 0.11 * amount
    group.rotation.x = -0.122 * amount
  }
}
export function gtTail(g, chart, paint, stop, reverse, glows) {
  lamp(g, chart, stop, glows)
  diffuser(g, paint, reverse)
  return wing(g, chart, paint)
}
