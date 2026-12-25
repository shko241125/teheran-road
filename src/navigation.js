import { solid as blocked } from './clearance.js'
import { roads, center } from './world.js'
// A five-metre search grid keeps local streets usable even when adjacent OSM
// ways end on different sides of an intersection. The search is game-only.
const minX = -325,
  minZ = -280,
  w = 154,
  h = 635,
  size = w * h
const index = (x, z) => Math.round((x - minX) / 5) + Math.round((z - minZ) / 5) * w
const X = (i) => (i % w) * 5 + minX,
  Z = (i) => Math.floor(i / w) * 5 + minZ
const weights = new Uint8Array(size),
  mask = new Int8Array(size)
let built = false
function grid() {
  weights.fill(5)
  for (let { t, p } of roads) {
    const r = { primary: 10, secondary: 9, tertiary: 6, residential: 4.5, service: 3.8, trunk: 10 }[
      t.highway
    ]
    if (!r) continue
    for (let j = 1; j < p.length; j++) {
      let [a, b] = p[j - 1],
        [c, d] = p[j],
        m = Math.ceil(Math.hypot(a - c, b - d) / 2)
      for (let n = 0; n < m; n++) {
        const x = a + ((c - a) * n) / m,
          z = b + ((d - b) * n) / m
        if (x < minX || x > 440 || z < minZ || z > 2890) continue
        const i = index(x, z)
        for (let u = -2; u <= 2; u++)
          for (let v = -2; v <= 2; v++) {
            let k = i + u * w + v
            if ((X(k) - x) ** 2 + (Z(k) - z) ** 2 <= r * r) weights[k] = 1
          }
      }
    }
  }
  for (let i = 0; i < size; i++) if (Math.abs(X(i) - center(Z(i))) < 14) weights[i] = 1
  built = true
}
function open(i) {
  if (!mask[i]) mask[i] = blocked(X(i), Z(i), 1.65) ? -1 : 1
  return mask[i] > 0
}
function nearest(x, z) {
  let start = index(x, z),
    best = start,
    d = Infinity
  for (let u = -3; u <= 3; u++)
    for (let v = -3; v <= 3; v++) {
      const i = start + u * w + v
      if (i < 0 || i >= size) continue
      let score = (x - X(i)) ** 2 + (z - Z(i)) ** 2 + weights[i] * 4
      if (score < d && open(i)) {
        best = i
        d = score
      }
    }
  return best
}
const offsets = [1, -1, w, -w, w - 1, -w - 1, w + 1, -w + 1]
export function routeTo(player, target) {
  if (!built) grid()
  const start = nearest(player.x, player.z),
    goal = nearest(target.x, target.z)
  const parent = new Int32Array(size).fill(-1),
    cost = new Float32Array(size).fill(Infinity)
  let heap = []
  function put(i, f) {
    let n = heap.length
    while (n > 0) {
      const p = (n - 1) >> 1
      if (heap[p][1] <= f) break
      heap[n] = heap[p]
      n = p
    }
    heap[n] = [i, f]
  }
  function take() {
    let item = heap[0],
      end = heap.pop()
    if (heap.length) {
      let i = 0
      while (i * 2 + 1 < heap.length) {
        let k = i * 2 + 1
        if (k + 1 < heap.length && heap[k + 1][1] < heap[k][1]) k++
        if (heap[k][1] >= end[1]) break
        heap[i] = heap[k]
        i = k
      }
      heap[i] = end
    }
    return item[0]
  }
  cost[start] = 0
  put(start, 0)
  const closed = new Uint8Array(size)
  while (heap.length) {
    let i = take()
    if (i === goal) break
    if (closed[i]) continue
    closed[i] = 1
    for (let n = 0; n < 8; n++) {
      let k = i + offsets[n]
      if (k < 0 || k >= size || closed[k] || Math.abs((k % w) - (i % w)) > 1 || !open(k)) continue
      if (n >= 4 && (!open(i + (k % w) - (i % w)) || !open(k + (i % w) - (k % w)))) continue
      const next = cost[i] + weights[k] * (n >= 4 ? Math.SQRT2 : 1)
      if (next >= cost[k]) continue
      cost[k] = next
      parent[k] = i
      put(k, next + Math.hypot(X(k) - X(goal), Z(k) - Z(goal)) / 5)
    }
  }
  if (!Number.isFinite(cost[goal])) return []
  let path = []
  for (let i = goal; i !== -1; i = parent[i]) path.push([X(i), Z(i)])
  return path.reverse()
}
