import { gtCorners, fairSections } from './gt-shell.js'
const { abs, max, min, sin, cos, PI, sqrt } = Math
export const mix = (a, b, u) => a + (b - a) * u
export const ease = (u) => {
  const t = max(0, min(1, u))
  return t * t * (3 - 2 * t)
}
// Centre height, half roof span, crown and plan sweep. One curve runs
// through both panes and the roof, so there is no step at a header.
const roof = fairSections([
  [-1.237, 0.817, 0.812, -0.042, 0.182],
  [-1.135, 0.879, 0.793, -0.009, 0.17],
  [-0.954, 0.981, 0.753, 0.026, 0.148],
  [-0.687, 1.123, 0.713, 0.04, 0.119],
  [-0.447, 1.231, 0.677, 0.049, 0.091],
  [-0.282, 1.292, 0.66, 0.05, 0.066],
  [-0.11, 1.335, 0.65, 0.051, 0.039],
  [0.106, 1.357, 0.641, 0.052, 0.015],
  [0.29, 1.36, 0.633, 0.051, 0.002],
  [0.47, 1.351, 0.623, 0.049, -0.014],
  [0.733, 1.308, 0.591, 0.046, -0.034],
  [0.997, 1.23, 0.549, 0.041, -0.061],
  [1.285, 1.113, 0.507, 0.032, -0.092],
  [1.56, 1.008, 0.499, 0.014, -0.126],
  [1.76, 0.945, 0.518, 0.005, -0.168],
  [1.909, 0.915, 0.551, 0.002, -0.189],
])
export const scuttle = -1.237,
  front = -0.284,
  rear = 0.675,
  base = 1.909

export function gtCanopy(chart) {
  function spine(u, z, d = 0) {
    const [h, w, c, q] = roof(z)
    const k = z + q * u * u
    const x = w * u
    const hem = ease((-z - 1.08) / 0.157) + ease((z - 1.724) / 0.185)
    const y = h - c * u * u - 0.021 * u ** 10
    return [x, (hem > 0 ? mix(y, chart.sample(k).deck(x) + 0.004, hem) : y) + d, k]
  }
  function side(s, z, v, d = 0) {
    const [a, b, k] = spine(1, z)
    const waist =
      0.824 + 0.022 * sin(((z - scuttle) / (base - scuttle)) * PI) + 0.021 * ease((z - 0.38) / 0.9)
    const h = chart.sample(k).deck(waist) - 0.004
    const level = mix(h, b, v)
    const fac = ease((z - 0.523) / 0.727)
    const bow = min(1, max(0, (b - h) * 5))
    const x = mix(waist, a, v) + (0.025 + 0.028 * fac) * sin(v * PI) * bow
    const flat = level - (0.006 + 0.033 * fac) * sin(PI * v) * bow
    // A low centre deck drops below the haunch. Trim the buttress to
    // the outer panel as the glass runs out behind the quarter light.
    const y = z > 1.241 ? max(flat, chart.sample(k).deck(x) - 0.002) : flat
    return [s * (x + d), y, k]
  }
  return { spine, side }
}

export function fascia(s, x, y, d = 0) {
  const p = gtCorners([x, y, s * 2.37])
  p[2] += s * d
  return p
}

// Arc length along the rear light. The outer 23 cm leave the back face
// and wrap around the shoulder. Depth is measured out along the return.
export function lampPoint(chart, a, v, d = 0.008) {
  const s = a < 0 ? -1 : 1,
    t = abs(a)
  const wide = ease((t - 0.293) / 0.286),
    end = 1 - ease((t - 0.663) / 0.415)
  const y =
    0.732 - 0.018 * wide + 0.019 * t * t - 0.012 * t ** 5 + v * (0.021 + 0.041 * wide) * (0.12 + 0.88 * end)
  const b = chart.sample(2.37)
  const elbow = (q) => {
    const r = min(1, max(0, (y - q.belt) / (q.deck(q.crest) - q.belt)))
    return q.crest + (q.faceX(min(y, q.belt)) - q.crest) * sqrt(1 - r * r)
  }
  const x = elbow(b)
  const u = max(0, (t - 0.842) / 0.225)
  const z = 2.37 - 0.268 * u * u * (1.38 - 0.38 * u)
  const xn = u ? elbow(chart.sample(z)) : (t * x) / 0.842
  const p = gtCorners([s * xn, y, z])
  const k = PI * 0.5 * ease((t - 0.762) / 0.2)
  p[0] += s * d * sin(k)
  p[2] += d * cos(k)
  return p
}
