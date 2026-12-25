import * as T from 'three'
import { cord, run, patch } from './coachwork.js'
import { plateTag } from './fascia.js'
import { flare } from './models.js'
import { fascia, deck, band, graphite, dark, lens, alloy, milled, ink } from './gt-panel.js'
const { sin, cos, PI, sqrt, abs, max } = Math
const daytime = new T.MeshBasicMaterial({ color: 0xe2faff, side: T.DoubleSide })
const iris = new T.MeshPhongMaterial({
  color: 0x375877,
  shininess: 97,
  specular: 0xd2e9fa,
  side: T.DoubleSide,
})

function lamp(g, chart, s, beam, indicator) {
  const at = (u, v, d = 0) => {
    const z = -2.109 + 0.21 * v + 0.037 * u
    const x = s * (0.655 + 0.134 * u * (1 + 0.093 * v) + 0.038 * v)
    return deck(chart, x, z, 0.01 + d)
  }
  const rim = (a, b, d, r, m) =>
    cord(
      g,
      run(a, b, 56, (t) => at(r * cos(t), r * sin(t), d)),
      m === daytime ? 0.009 : 0.0047,
      m,
      61,
      6
    )
  const radial = (u, v, d, r) =>
    at(r * v * cos(PI * 2 * u), r * v * sin(PI * 2 * u), d + 0.004 * (1 - v * v))
  patch(g, dark, 54, 8, (u, v) => radial(u, v, -0.009, 1.071))
  patch(g, lens, 54, 10, (u, v) => radial(u, v, -0.002, 1))
  rim(0, 2 * PI, -0.002, 1.009, alloy)
  rim(0.12, PI * 1.86, 0.007, 0.846, daytime)
  for (const [a, b, r] of [
    [-0.16, 0.187, 0.388],
    [0.229, -0.273, 0.253],
  ]) {
    const round = (angle, scale, d) => at(a + r * scale * cos(angle), b + r * 0.777 * scale * sin(angle), d)
    for (const [scale, y, mat] of [
      [1, 0.008, graphite],
      [0.84, 0.011, alloy],
      [0.735, 0.015, iris],
      [0.458, 0.019, daytime],
    ]) {
      patch(g, mat, 25, 4, (u, v) => round(PI * 2 * u, v * scale, y + 0.002 * (1 - v * v)))
    }
    cord(
      g,
      run(-0.27, 2.71, 22, (t) => round(t, 0.648, 0.02)),
      0.0036,
      daytime,
      24,
      5
    )
  }
  cord(
    g,
    run(3.5, 5.23, 25, (t) => at(0.718 * cos(t), 0.693 * sin(t), 0.012)),
    0.005,
    daytime,
    26,
    5
  )
  cord(
    g,
    run(-0.53, 0.99, 24, (t) => at(1.053 * cos(t), 1.05 * sin(t), 0.003)),
    0.006,
    indicator,
    25,
    5
  )
  const [x, y, z] = at(-0.16, 0.187, 0.034)
  beam.push(flare(g, x, y + 0.016, z - 0.03, 0.382, 0.271, 0xb9ddff, 0.245))
}

export function gtNose(g, chart, paint, signals, beam) {
  // Each grille follows the same doubly curved panel as the nose. The
  // rolled edges project further than the slats inside them.
  const middle = (u, v, d = 0.006) => {
    const x = u * (0.471 - 0.034 * v * sqrt(max(0, 1 - u ** 8)))
    const y = 0.336 + 0.013 * u * u + 0.105 * v * sqrt(max(0, 1 - u ** 8))
    return fascia(-1, x, y, d)
  }
  band(g, dark, middle, 52, 12)
  for (let k = 0; k < 3; k++) {
    const t = (k - 1) * 0.463
    cord(
      g,
      run(-0.97, 0.97, 47, (u) => middle(u, t, 0.01)),
      0.008,
      graphite,
      52,
      6
    )
  }
  for (let k = -11; k <= 11; k++)
    cord(
      g,
      run(-0.9, 0.9, 7, (v) => middle(k / 12, v, 0.008)),
      0.0044,
      graphite,
      7,
      4
    )
  for (const s of [-1, 1]) {
    lamp(g, chart, s, beam, signals[s > 0 ? 1 : 0])
    const inlet = (u, v, d = 0.006) => {
      const x = s * (0.654 + 0.118 * u + 0.031 * v * sqrt(max(0, 1 - u ** 6)))
      const y = 0.349 + 0.022 * u + 0.106 * v * sqrt(max(0, 1 - u ** 6))
      return fascia(-1, x, y, d)
    }
    band(g, dark, inlet, 27, 11)
    for (let i = -1; i <= 1; i++) {
      const h = i * 0.489
      patch(g, graphite, 23, 4, (u, v) =>
        inlet(1.876 * u - 0.938, h + 0.117 * (v - 0.5), 0.019 + 0.007 * sin(PI * v))
      )
      cord(
        g,
        run(-0.895, 0.93, 23, (u) => inlet(u, h + 0.018, 0.025)),
        0.0028,
        milled,
        25,
        5
      )
    }
    cord(
      g,
      run(-0.96, 0.968, 29, (t) => inlet(t, 0.945, 0.011)),
      0.0061,
      daytime,
      32,
      5
    )
    cord(
      g,
      run(-0.98, 0.98, 30, (u) => middle(u, s, 0.009)),
      0.0066,
      graphite,
      34
    )
  }
  cord(
    g,
    run(-1, 1, 55, (u) => deck(chart, u * 0.424, -2.326 + 0.033 * u ** 6, 0.0045)),
    0.0035,
    ink,
    58,
    5
  )
  // A shallow chin with a continuous body-coloured return.
  band(
    g,
    graphite,
    (u, v) => fascia(-1, 0.79 * u, 0.19 + 0.012 * v + 0.04 * u ** 4, 0.008 + 0.009 * (1 - v * v)),
    72
  )
  band(
    g,
    paint,
    (u, v) => fascia(-1, 0.799 * u, 0.205 + 0.006 * v + 0.039 * u ** 4, 0.012 + 0.005 * (1 - v * v)),
    72
  )
  plateTag(g, 0, 0.333, -2.379, 0.915)
  // Folded copper badge on a dark enamel ground.
  patch(g, lens, 18, 4, (u, v) =>
    deck(chart, (u - 0.5) * 0.092, -2.302 + 0.042 * v + 0.009 * (2 * u - 1) ** 2, 0.008)
  )
  for (const s of [-1, 1])
    cord(
      g,
      run(0, 1, 13, (t) => deck(chart, s * t * 0.037, -2.294 + t * 0.035, 0.017)),
      0.005,
      0xedb675,
      14,
      5
    )
}
