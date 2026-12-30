// Landmarks are measured on the front of the source mesh, in millimetres.
// The same curves drive the skin, wet lid margins, lashes and oral cavity.
const { sin, cos, abs, exp, PI, max, min, sign } = Math
export const ease = (x) => {
  const u = max(0, min(1, x))
  return u * u * (3 - 2 * u)
}
const bell = (x) => exp(-x * x)
export const channels = ['focus', 'relief', 'jaw', 'round', 'spread', 'upperLid', 'lowerLid']
export const lipLine = (x) => 1598.8 + 0.44 * cos(x * 0.27 + PI) + 0.018 * max(0, abs(x) - 30) ** 2
export function orbit(x) {
  const ax = abs(x)
  const t = max(0, min(1, (ax - 21) / 33))
  const edge = sin(PI * t) ** 0.69
  const y = 1665.83 + 2.32 * t + 1.96 * edge
  const top = y + 6.18 * edge,
    bottom = y - 3.91 * edge
  return { top, bottom, t, edge }
}
export function globe(x, y) {
  const u = abs(x) - 32
  return 125.75 - 0.137 * u - 0.027 * u * u - 0.017 * (y - 1669) ** 2
}
export function mouth(x, y, z, lower) {
  const u = abs(x),
    s = sign(x),
    d = y - lipLine(x)
  const front = ease((z - 64) / 38)
  const muscle = front * bell(d / 13.2) * ease((40 - u) / 17)
  const opening = ease((24.6 - u) / 22)
  const corner = bell((u - 24) / 13) * bell(d / 17) * front
  const mandible = lower
    ? ease((1589 - y) / 23) * ease((y - 1543) / 13) * ease((76 - u) / 33) * ease((z - 12) / 85)
    : 0
  const fall = bell(d / 14)
  const pull = (lower ? -10.9 : 2.18) * opening * fall * front - 8.35 * mandible * (1 - fall)
  return [
    [s * corner * -0.94, -corner * 1.8, -0.5 * corner],
    [s * corner * 4.13, corner * 3.94 + muscle * 0.56, -1.34 * corner],
    [s * pull * 0.05, pull, pull * (lower ? 0.379 : 0.08)],
    [-x * 0.212 * muscle, -0.091 * d * opening * muscle, 4.22 * muscle],
    [x * 0.138 * muscle, 0.93 * corner, -1.05 * muscle],
  ]
}
export function shapes(x, y, z, lower, lid) {
  const u = abs(x),
    s = sign(x)
  const { top, bottom, edge } = orbit(x)
  const b = lid ? top : bottom
  const above = y - b
  const follow = ease(1 - abs(above) / (lid ? 16 : 13))
  // Affect both margins equally at closure, including the cheek lift
  // from a smile. Fade back to the actual vertex as we leave the orbit.
  const ordinate = y + ((top + bottom) * 0.5 - b) * follow
  const a = mouth(x, ordinate, z, lower)
  const brow = bell((ordinate - 1697) / 10) * ease((u - 4) / 14) * ease((62 - u) / 13)
  const inner = ease((50 - u) / 32)
  const cheek = bell((u - 41) / 16) * bell((ordinate - 1637) / 22) * ease((64 - u) / 15)
  a[0][0] -= s * 2.04 * inner * brow
  a[0][1] += brow * (1.44 - 6.65 * inner)
  a[0][2] += brow * inner * 1.23
  a[1][1] += brow * (0.4 + 1.75 * inner) + cheek * 2.48
  a[1][2] += cheek * 2.05
  const up = [0, 0, 0],
    down = [0, 0, 0],
    v = lid ? up : down
  v[1] = (bottom - top) * (lid ? 1 : -1) * follow
  v[2] = (0.15 * edge * follow) / (lid ? 0.774 : 0.226)
  a.push(up, down)
  return a
}
export function lids(feeling, blink, elevation) {
  const up = 0.075 * max(0, -feeling) + 0.015 * max(0, feeling) + 0.016 * (elevation - 1.78)
  const down = 0.068 * max(0, -feeling) + 0.118 * max(0, feeling) - 0.006 * (elevation - 1.78)
  const close = blink
  return [max(0, up) + (0.774 - max(0, up)) * close, max(0, down) + (0.226 - max(0, down)) * close]
}
