import { fastback } from './fastback.js'
import { axles, axleAt } from './running-gear.js'
const { exp, sqrt, abs, max, min } = Math
// Centre-line station, half width, undertray, shoulder height and deck
// centre. These are original longitudinal sections in chassis metres.
const shapes = [
  [
    [-2.382, 0.724, 0.223, 0.537, 0.568],
    [-2.355, 0.835, 0.19, 0.598, 0.605],
    [-2.29, 0.925, 0.17, 0.681, 0.639],
    [-2.195, 0.972, 0.155, 0.743, 0.662],
    [-2.024, 0.995, 0.154, 0.799, 0.699],
    [-1.846, 1.017, 0.162, 0.852, 0.733],
    [-1.51, 1.021, 0.165, 0.889, 0.773],
    [-1.292, 1.009, 0.166, 0.884, 0.806],
    [-1.09, 0.989, 0.161, 0.858, 0.841],
    [-0.89, 0.972, 0.158, 0.836, 0.851],
    [-0.549, 0.965, 0.163, 0.828, 0.83],
    [-0.11, 0.958, 0.162, 0.827, 0.815],
    [0.323, 0.966, 0.162, 0.837, 0.82],
    [0.67, 0.986, 0.164, 0.862, 0.856],
    [0.93, 1.011, 0.165, 0.909, 0.901],
    [1.216, 1.032, 0.166, 0.981, 0.937],
    [1.46, 1.035, 0.164, 1.001, 0.958],
    [1.767, 1.029, 0.183, 0.987, 0.96],
    [2.026, 1.014, 0.212, 0.965, 0.943],
    [2.232, 0.976, 0.278, 0.917, 0.914],
    [2.311, 0.895, 0.322, 0.842, 0.853],
  ],
  [
    [-1.906, 0.675, 0.22, 0.673, 0.712],
    [-1.864, 0.783, 0.191, 0.738, 0.748],
    [-1.806, 0.849, 0.164, 0.824, 0.79],
    [-1.706, 0.888, 0.158, 0.872, 0.832],
    [-1.462, 0.897, 0.153, 0.913, 0.885],
    [-1.18, 0.901, 0.147, 0.948, 0.947],
    [-0.94, 0.89, 0.152, 0.956, 0.98],
    [-0.674, 0.878, 0.152, 0.95, 0.961],
    [-0.326, 0.876, 0.157, 0.939, 0.94],
    [0.375, 0.876, 0.157, 0.953, 0.956],
    [0.771, 0.891, 0.151, 0.982, 0.97],
    [1.2, 0.902, 0.153, 1.021, 1.001],
    [1.534, 0.9, 0.166, 1.044, 1.018],
    [1.744, 0.884, 0.168, 1.034, 1.021],
    [1.842, 0.851, 0.186, 0.984, 0.997],
    [1.895, 0.773, 0.213, 0.906, 0.954],
  ],
  // Rear-engined coupe. The low front luggage cover dips between the
  // headlamp pods. The waist pulls in before the rear quarter flares.
  [
    [-fastback.length / 2, 0.705, 0.193, 0.547, 0.513],
    [-2.245, 0.758, 0.179, 0.586, 0.537],
    [-2.176, 0.799, 0.166, 0.628, 0.566],
    [-2.076, 0.834, 0.158, 0.696, 0.585],
    [-1.943, 0.866, 0.156, 0.751, 0.628],
    [-1.762, 0.894, 0.153, 0.803, 0.669],
    [-1.562, 0.905, 0.151, 0.857, 0.725],
    [-1.29, 0.911, 0.149, 0.885, 0.779],
    [-1.047, 0.902, 0.149, 0.896, 0.831],
    [-0.849, 0.883, 0.148, 0.901, 0.868],
    [-0.65, 0.871, 0.148, 0.902, 0.884],
    [-0.29, 0.861, 0.148, 0.904, 0.891],
    [0.094, 0.864, 0.149, 0.913, 0.902],
    [0.411, 0.878, 0.149, 0.924, 0.917],
    [0.718, 0.897, 0.153, 0.944, 0.941],
    [0.993, 0.908, 0.157, 0.961, 0.973],
    [1.218, fastback.width / 2 - 0.018, 0.159, 0.975, 1.01],
    [1.41, 0.906, 0.165, 0.966, 1.002],
    [1.59, 0.898, 0.184, 0.938, 0.975],
    [1.766, 0.882, 0.202, 0.892, 0.92],
    [1.968, 0.854, 0.222, 0.846, 0.867],
    [2.118, 0.834, 0.235, 0.816, 0.823],
    [2.218, 0.801, 0.244, 0.784, 0.789],
    [fastback.length / 2, 0.727, 0.267, 0.735, 0.741],
  ],
]
export function spline(data, z) {
  let i = 0
  while (i < data.length - 2 && z > data[i + 1][0]) i++
  const a = data[i],
    b = data[i + 1],
    prev = data[max(0, i - 1)],
    next = data[min(data.length - 1, i + 2)]
  const h = b[0] - a[0],
    t = min(1, max(0, (z - a[0]) / h))
  const f = t * t * (3 - 2 * t),
    k = t * (1 - t) * h
  return a.slice(1).map((x, j) => {
    const q = j + 1
    return (
      x +
      (b[q] - x) * f +
      k * (((1 - t) * (b[q] - prev[q])) / (b[0] - prev[0]) - (t * (next[q] - x)) / (next[0] - a[0]))
    )
  })
}
const bell = (u) => exp(-u * u)
const mix = (a, b, u) => a + (b - a) * u
const smooth = (t) => {
  const x = min(1, max(0, t))
  return x * x * (3 - 2 * x)
}
export function chassis(id) {
  const rr = id === 2
  const rows = shapes[id],
    a = axles[id]
  const near = (z) => (abs(z - a.front) < abs(z - a.back) ? a.front : a.back)
  const nose = rows[0][0],
    tail = rows.at(-1)[0]
  const sample = (z) => {
    const [width, floor, ridge, hood] = spline(rows, z)
    const axle = near(z),
      dz = abs(z - axle)
    const a = axleAt(axles[id], axle)
    const arch =
      dz < a.clearance
        ? a.radius + sqrt(a.clearance ** 2 - dz ** 2)
        : mix(a.radius, floor, smooth((dz - a.clearance) / 0.043))
    const bottom = max(floor, arch)
    const normal = 1 - smooth((dz - a.clearance + 0.03) / 0.171)
    const belt = ridge - (id ? 0.073 : 0.078)
    // Compound radii over the wheel crowns continue into the panel break.
    const crest = width - (rr ? 0.097 : id ? 0.044 : 0.056)
    function faceX(y) {
      const u = min(1, max(0, (y - floor) / (belt - floor)))
      const hollow = (1 - normal) * (rr ? 0.024 : id ? 0.038 : 0.055)
      return (
        width -
        hollow * bell((u - 0.47) / 0.29) -
        (id ? 0.043 : 0.052) * (1 - smooth(u / 0.32)) +
        0.006 * bell((u - 0.843) / 0.068) -
        0.012 * (1 - normal) * bell((u - 0.718) / 0.079) -
        0.006 * normal * (1 - u) ** 3
      )
    }
    function deck(x) {
      const u = min(1, abs(x) / crest)
      if (rr) {
        const f = smooth((-z - 0.64) / 0.52)
        const rearWeight = smooth((z - 0.412) / 0.826)
        const valley = 0.027 * f * bell((u - 0.62) / 0.081)
        const pod = 0.032 * f * bell((u - 0.864) / 0.14)
        const lid = 0.026 * rearWeight * bell((u - 0.699) / 0.119)
        const section = mix(hood, ridge, smooth(u ** 1.78)) + 0.012 * (1 - u * u) + pod - valley - lid
        // Fair the lamp seat into the shoulder with a broad annular blend.
        const b = (z + 1.929) / 0.177
        const a = (abs(x) - 0.626 - 0.024 * b) / 0.139
        const r = Math.hypot(a, b)
        return mix(0.735 + 0.034 * a + 0.104 * b - 0.008 * r * r, section, smooth((r - 1.013) / 0.655))
      }
      const front = smooth((-z - (id ? 0.95 : 1.171)) / 0.39)
      const rear = smooth((z - (id ? 1.43 : 1.26)) / 0.394)
      const crown = mix(hood, ridge, smooth(u ** 2))
      const scoop = bell((u - 0.723) / 0.069) - 0.65 * bell((u - 0.835) / 0.098)
      return (
        crown +
        (id ? 0.024 : 0.029) * (1 - u * u) -
        0.004 * u ** 6 -
        (front * 0.024 + rear * 0.011) * scoop * (1 - smooth((u - 0.84) / 0.16))
      )
    }
    function profile(k) {
      if (k <= 1) {
        const y = mix(bottom, belt, k)
        return [faceX(y), y]
      }
      const theta = (k - 1) * Math.PI * 0.5
      return [
        crest + (faceX(belt) - crest) * Math.cos(theta),
        belt + (deck(crest) - belt) * Math.sin(theta),
      ]
    }
    return { z, width, floor, ridge, hood, arch, bottom, belt, crest, normal, faceX, profile, deck }
  }
  const knots = new Set(rows.map((r) => r[0]))
  for (let z = nose + 0.027; z < tail; z += 0.058) knots.add(z)
  for (const axle of [a.front, a.back]) {
    const gap = axleAt(a, axle).clearance
    for (let i = 0; i <= 34; i++) knots.add(axle + gap * Math.cos((Math.PI * i) / 34))
    for (const s of [-1, 1]) for (const k of [0.011, 0.022, 0.033, 0.043]) knots.add(axle + s * (gap + k))
  }
  const stations = [...knots]
    .sort((a, b) => a - b)
    .filter((v, i, all) => !i || v - all[i - 1] > 0.00008)
    .map(sample)
  return { nose, tail, sample, stations, near }
}
