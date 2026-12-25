// Haetae GT. Metres in the axle frame, +Z aft. The exterior, glass,
// lighting and shut lines all use the same design coordinates.
const { max, min, abs, sin, PI, exp } = Math
const band = (u) => exp(-u * u)
const ease = (u) => {
  const k = max(0, min(1, u))
  return k * k * (3 - 2 * k)
}
const mix = (a, b, u) => a + (b - a) * u

// Interpolate full sections with continuous curvature on uneven station
// spacing. Solve once at construction, well away from the animation loop.
export function fairSections(rows) {
  const n = rows.length - 1
  const second = rows.map((r) => r.slice(1).fill(0))
  const k = new Float64Array(n)
  for (let i = 1; i < n; i++) {
    const a = rows[i - 1],
      b = rows[i],
      c = rows[i + 1]
    const l = b[0] - a[0],
      r = c[0] - b[0]
    const denom = 2 * (l + r) - l * k[i - 1]
    k[i] = r / denom
    for (let j = 1; j < b.length; j++) {
      const change = (c[j] - b[j]) / r - (b[j] - a[j]) / l
      second[i][j - 1] = (6 * change - l * second[i - 1][j - 1]) / denom
    }
  }
  for (let i = n - 1; i > 0; i--)
    for (let j = 0; j < second[i].length; j++) second[i][j] -= k[i] * second[i + 1][j]
  return (z) => {
    let i = 0
    while (i + 1 < n && z > rows[i + 1][0]) i++
    const a = rows[i],
      b = rows[i + 1],
      h = b[0] - a[0]
    const u = max(0, min(1, (z - a[0]) / h)),
      v = 1 - u
    const p = (h * h * (v ** 3 - v)) / 6,
      q = (h * h * (u ** 3 - u)) / 6
    return second[i].map((d, j) => a[j + 1] * v + b[j + 1] * u + p * d + q * second[i + 1][j])
  }
}

export const gtSections = [
  // station, half breadth, floor, fender, bonnet or luggage lid
  [-2.37, 0.845, 0.183, 0.599, 0.529],
  [-2.354, 0.875, 0.173, 0.626, 0.546],
  [-2.303, 0.914, 0.162, 0.664, 0.581],
  [-2.21, 0.947, 0.154, 0.725, 0.609],
  [-2.063, 0.976, 0.157, 0.794, 0.647],
  [-1.874, 0.999, 0.164, 0.857, 0.688],
  [-1.626, 1.014, 0.166, 0.897, 0.734],
  [-1.41, 1.014, 0.163, 0.9, 0.772],
  [-1.17, 0.997, 0.156, 0.875, 0.813],
  [-0.892, 0.973, 0.151, 0.843, 0.842],
  [-0.539, 0.955, 0.149, 0.827, 0.832],
  [-0.146, 0.939, 0.149, 0.823, 0.82],
  [0.16, 0.938, 0.149, 0.832, 0.823],
  [0.472, 0.951, 0.149, 0.851, 0.842],
  [0.726, 0.976, 0.15, 0.879, 0.86],
  [0.99, 1.003, 0.154, 0.93, 0.88],
  [1.247, 1.016, 0.157, 0.986, 0.893],
  [1.495, 1.02, 0.165, 1.004, 0.893],
  [1.773, 1.011, 0.178, 0.99, 0.894],
  [1.998, 0.998, 0.195, 0.967, 0.908],
  [2.137, 0.982, 0.215, 0.944, 0.921],
  [2.25, 0.955, 0.24, 0.911, 0.917],
  [2.323, 0.924, 0.257, 0.864, 0.893],
  [2.358, 0.888, 0.273, 0.822, 0.861],
  [2.37, 0.861, 0.281, 0.79, 0.828],
]
// Parameterise the last 21 cm by arc angle. At the bumper the station
// tangent lies in the closing face, avoiding a hard reflection seam.
const arcZ = (z) =>
  abs(z) <= 2.16 ? z : Math.sign(z) * (2.16 + 0.21 * Math.asin(min(1, (abs(z) - 2.16) / 0.21)))
const profileAt = fairSections(gtSections.map(([z, ...q]) => [arcZ(z), ...q]))
export const gtAt = (z) => profileAt(arcZ(z))

export function gtFlank(width, u, z, wheel) {
  const hip = band((z - 0.58) / 0.48)
  const hollow = (1 - wheel) * (0.036 + 0.035 * hip)
  return (
    width -
    hollow * band((u - 0.437) / 0.283) -
    (0.055 + 0.017 * hip) * (1 - ease(u / 0.34)) -
    (0.007 + 0.01 * wheel) * (1 - u) ** 3 +
    (0.006 + 0.005 * hip) * band((u - 0.809) / 0.094) -
    0.011 * (1 - wheel) * band((u - 0.672) / 0.114)
  )
}

// Ease the bonnet up between the high wheel arches. A narrow swage at
// the shoulder turns into the concave return under the C pillar aft.
export function gtDeck(z, u, hood, ridge) {
  const f = ease((-z - 0.83) / 0.417)
  const r = ease((z - 0.52) / 0.919)
  const valley = 0.026 * f * band((u - 0.597) / 0.096) + 0.025 * r * band((u - 0.62) / 0.141)
  const top = mix(hood, ridge, ease((u - 0.276) / 0.724))
  return (
    top +
    0.016 * (1 - u * u) ** 2 +
    (0.014 * f + 0.011 * r) * band((u - 0.872) / 0.12) * ease((1 - u) / 0.155) -
    valley * ease((1 - u) / 0.095)
  )
}

// Bow the end faces in plan and profile, with a smooth run-out beyond
// the wheel wells. The longitudinal derivative stays positive, even on
// the outer wing. All bumper trim and lamps share the same warp.
export function gtCorners([x, y, z]) {
  const front = z < 0
  const u = max(0, min(1, (abs(z) - 1.936) / 0.434))
  if (!u) return [x, y, z]
  const t = min(1, u / 0.3)
  const edge = (u - 0.15 * (t + sin(PI * t) / PI)) / 0.85
  const wrap = x * x * (front ? 0.273 : 0.226) + 0.039 * x ** 4
  const roll = (front ? 0.047 : 0.052) * ((y - (front ? 0.371 : 0.516)) / 0.411) ** 2
  return [x, y, z - Math.sign(z) * edge * (wrap + roll)]
}
