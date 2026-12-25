// Road costs only. The browser does the route search. The eight bits of an
// adjacency mask encode line-of-sight between neighbouring drivable cells.
import { writeFileSync } from 'node:fs'
import { solid } from '../src/clearance.js'
import { center } from '../src/world.js'
import { segments } from '../src/road-index.js'
const minX = -325,
  minZ = -280,
  step = 2.5,
  w = 307,
  h = 1269,
  length = w * h
const idx = (x, z) => Math.round((x - minX) / step) + Math.round((z - minZ) / step) * w
const X = (i) => minX + (i % w) * step,
  Z = (i) => minZ + Math.floor(i / w) * step
const fees = new Uint8Array(length).fill(13),
  links = new Uint8Array(length)
const neighbors = [1, -1, w, -w, w + 1, -w - 1, w - 1, -w + 1]
for (const s of segments) {
  const radius = s.w * 0.63
  for (
    let i = Math.max(0, Math.floor((Math.min(s.x, s.u) - minX - radius - 5) / step));
    i <= Math.min(w - 1, Math.ceil((Math.max(s.x, s.u) - minX + radius + 5) / step));
    i++
  ) {
    for (
      let j = Math.max(0, Math.floor((Math.min(s.z, s.v) - minZ - radius - 5) / step));
      j <= Math.min(h - 1, Math.ceil((Math.max(s.z, s.v) - minZ + radius + 5) / step));
      j++
    ) {
      const k = i + j * w
      const a = X(k) - s.x,
        b = Z(k) - s.z
      const t = Math.max(0, Math.min(s.l, a * s.dx + b * s.dz))
      const distance = Math.hypot(a - t * s.dx, b - t * s.dz)
      const grade = s.w >= 12 ? 2 : s.w >= 6 ? 3 : 4
      const cost =
        distance < radius - 0.84
          ? grade
          : distance < radius + 0.56
            ? grade + 2
            : distance < radius + 2
              ? 7
              : 13
      fees[k] = Math.min(fees[k], cost)
    }
  }
}
let start = performance.now()
for (let i = 0; i < length; i++) {
  const x = X(i),
    z = Z(i),
    a = Math.abs(x - center(z))
  if (a < 15) fees[i] = 1
  if (solid(x, z, 1.675)) fees[i] = 0
  else if (solid(x, z, 2.38)) fees[i] = Math.min(15, fees[i] + 4)
}
function line(i, k) {
  const x = X(i),
    z = Z(i),
    dx = X(k) - x,
    dz = Z(k) - z
  for (let n = 1; n < 5; n++) if (solid(x + (dx * n) / 5, z + (dz * n) / 5, 1.67)) return false
  return true
}
for (let i = 0; i < length; i++) {
  if (!fees[i]) continue
  for (let n = 0; n < 8; n += 2) {
    const k = i + neighbors[n]
    if (k >= length || !fees[k] || Math.abs((i % w) - (k % w)) > 1) continue
    if (!line(i, k)) continue
    links[i] |= 1 << n
    links[k] |= 1 << (n + 1)
  }
}
const used = new Uint8Array(length),
  queue = [idx(center(1200), 1200)]
used[queue[0]] = 1
for (let i = 0; i < queue.length; i++) {
  const k = queue[i]
  for (let n = 0; n < 8; n++)
    if (links[k] & (1 << n)) {
      const j = k + neighbors[n]
      if (!used[j]) {
        queue.push(j)
        used[j] = 1
      }
    }
}
for (let i = 0; i < length; i++) if (!used[i]) fees[i] = links[i] = 0
function pack(values) {
  const saved = []
  for (let i = 0; i < length; ) {
    let n = 1
    while (n < 255 && i + n < length && values[i] === values[i + n]) n++
    saved.push(values[i], n)
    i += n
  }
  return Buffer.from(saved).toString('base64')
}
const json = JSON.stringify({ minX, minZ, w, h, step, neighbors, fees: pack(fees), links: pack(links) })
writeFileSync('data/drive-grid.json', json + '\n')
console.log({ nodes: queue.length, length, bytes: json.length, ms: Math.round(performance.now() - start) })
