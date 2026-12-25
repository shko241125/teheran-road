// Coordinates in the diagonal frame of the two rear OSM corners. Measured
// circular fits come from scripts/glass-study.mjs. The recessed joins,
// parapet, panel sizes and lobby are an architectural interpretation.
const along = -0.68231825036,
  front = 0.73105526824
export function glassPoint(u, v) {
  return [13.95 + along * u + front * v, 2468.2 + front * u - along * v]
}
export function inCourt(x, z) {
  const dx = x - 13.95,
    dz = z - 2468.2
  const u = dx * along + dz * front,
    v = dx * front - dz * along
  return Math.abs(u) < 23.75 && v > 10.1 && v < 40
}
const left = [-25.8241, -0.3078, 8.1319],
  right = [26.1308, 0.3029, 8.0027]
const main = [1.2357, -93.4617, 105.03005]
export function glassFront(u, out = 0) {
  const [x, y, r] = main
  return y + Math.sqrt((r + out) ** 2 - (u - x) ** 2)
}
export function glassPlan(cap = false) {
  const plate = []
  const runs = []
  function arc(c, start, end, n, kind) {
    const [x, y, r] = c
    const begin = plate.length
    for (let i = 0; i <= n; i++) {
      const q = start + ((end - start) * i) / n
      plate.push(glassPoint(x + r * Math.cos(q), y + r * Math.sin(q)))
    }
    runs.push({ begin, n, kind, start, end, length: r * (end - start) })
  }
  // Up the curve at one end, behind the service core and back around the other.
  const a = cap ? 1.76 : 1.291,
    b = cap ? 1.39 : 1.912
  arc(left, a, 5.17, 24, 12)
  plate.push(glassPoint(-17.37, -12.3134), glassPoint(17.5112, -12.3134))
  arc(right, -2.164, b, 24, 12)
  const offset = cap ? 0.34 : 0
  const [x, y, r] = main
  const l = cap ? -27.52 : -23.58,
    t = cap ? 27.64 : 23.47
  arc([x, y, r + offset], Math.acos((t - x) / (r + offset)), Math.acos((l - x) / (r + offset)), 32, 11)
  plate.push(plate[0])
  return { p: plate, runs }
}

export function glassStack(b) {
  const lower = 9.72,
    upper = b.h - 7.4
  const body = glassPlan(),
    cap = glassPlan(true)
  return [
    { p: b.p, low: 0, high: lower, kind: 15, floor: lower / 2 },
    { ...body, low: lower, high: upper, kind: 11, floor: (upper - lower) / (b.levels - 2) },
    { ...cap, low: upper, high: b.h, kind: 13, floor: b.h - upper },
  ]
}

// Tangents follow a continuous angular parameter on a run, including at
// the atan2 seam. Give adjacent quads a common texture distance and normal.
// Left-handed plan axes mean that the tangent rotates clockwise in world space.
const azimuth = Math.atan2(front, along) - Math.PI / 2
export function glassSpan(layer, i) {
  const r = layer.runs.find(({ begin, n }) => i > begin && i <= begin + n)
  if (!r) return null
  const index = i - 1 - r.begin,
    delta = (r.end - r.start) / r.n
  const a = azimuth - r.start - delta * index
  return {
    kind: layer.kind === 13 ? 13 : r.kind,
    u: (index * r.length) / r.n,
    v: ((index + 1) * r.length) / r.n,
    a,
    b: a - delta,
    length: r.length,
  }
}
