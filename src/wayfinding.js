import raw from '../data/drive-grid.json' with { type: 'json' }
import { currentStreet } from './road-index.js'
import { center } from './world.js'
import { solid } from './clearance.js'
import { clamp } from './sim.js'
const { minX, minZ, step, w, h, neighbors } = raw,
  size = w * h
const X = (i) => minX + (i % w) * step,
  Z = (i) => minZ + Math.floor(i / w) * step
const idx = (x, z) =>
  clamp(Math.round((x - minX) / step), 0, w - 1) + clamp(Math.round((z - minZ) / step), 0, h - 1) * w
function decode(data) {
  const bytes = atob(data),
    out = new Uint8Array(size)
  let p = 0
  for (let i = 0; i < bytes.length; i += 2) {
    const n = bytes.charCodeAt(i + 1)
    out.fill(bytes.charCodeAt(i), p, p + n)
    p += n
  }
  if (p !== size) throw Error('Corrupt drive grid')
  return out
}
let fees,
  links,
  previous,
  closed,
  scores,
  queue,
  rank,
  stamp = 0,
  tail = 0
let loading
function mount(data) {
  const a = decode(data.fees),
    b = decode(data.links)
  // Publish both arrays together so a failed response can be retried.
  fees = a
  links = b
}
function init() {
  if (!fees) mount(raw)
}
export function gridReady() {
  return !!fees || !raw.url
}
export async function loadGrid() {
  if (gridReady()) {
    init()
    return
  }
  if (!loading)
    loading = (async () => {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 10000)
      try {
        const response = await fetch(raw.url, { signal: controller.signal })
        if (!response.ok) throw Error('Route grid unavailable')
        const data = await response.json()
        if (
          data.minX !== minX ||
          data.minZ !== minZ ||
          data.w !== w ||
          data.h !== h ||
          data.step !== step ||
          JSON.stringify(data.neighbors) !== JSON.stringify(neighbors)
        )
          throw Error('Wrong route coordinates')
        mount(data)
      } finally {
        clearTimeout(timer)
        loading = null
      }
    })()
  return loading
}
export function clearSegment(x, z, u, v, r = 1.3) {
  const n = Math.ceil(Math.hypot(u - x, v - z) / 0.72)
  for (let i = 1; i < n; i++) if (solid(x + ((u - x) * i) / n, z + ((v - z) * i) / n, r)) return false
  return true
}
export function anchor(x, z, mode = 'pin') {
  init()
  const root = idx(x, z),
    j0 = Math.floor(root / w),
    i0 = root % w
  const pin = mode === 'pin'
  let near = -1,
    best = Infinity
  for (let radius = 0; radius <= (pin ? 50 : 8); radius++) {
    for (let dx = -radius; dx <= radius; dx++) {
      let i = i0 + dx
      if (i < 0 || i >= w) continue
      const skip = Math.abs(dx) === radius ? 1 : Math.max(1, 2 * radius)
      for (let dz = -radius; dz <= radius; dz += skip) {
        const j = j0 + dz
        if (j < 0 || j >= h) continue
        const k = i + j * w,
          f = fees[k]
        if (!f || (pin && f > 8)) continue
        const a = X(k),
          b = Z(k)
        let score = (x - a) ** 2 + (z - b) ** 2 + (f - 1) * (pin ? 3 : 0.21)
        if (score >= best) continue
        if (!pin && !clearSegment(x, z, a, b, 0.92)) continue
        near = k
        best = score
      }
    }
    if (best < ((radius + 0.42) * step) ** 2) break
  }
  if (near === -1) return null
  const u = X(near),
    v = Z(near)
  return { x: u, z: v, cell: near, name: currentStreet(u, v), snap: Math.hypot(x - u, z - v) }
}
// A* scratch storage is allocated only after the first free-drive map request.
// A generation counter avoids clearing the entire corridor at each turn.
function prepare() {
  init()
  if (!previous) {
    previous = new Int32Array(size)
    closed = new Int32Array(size)
    scores = new Float32Array(size)
    queue = new Int32Array(4096)
    rank = new Float32Array(4096)
  }
  if (++stamp > 1e9) {
    stamp = 1
    closed.fill(0)
  }
  tail = 0
}
function push(k, priority) {
  if (tail === queue.length) {
    const n = new Int32Array(tail * 2),
      r = new Float32Array(tail * 2)
    n.set(queue)
    r.set(rank)
    queue = n
    rank = r
  }
  let j = tail++
  while (j > 0) {
    const q = (j - 1) >> 1
    if (rank[q] <= priority) break
    queue[j] = queue[q]
    rank[j] = rank[q]
    j = q
  }
  queue[j] = k
  rank[j] = priority
}
function pop() {
  const first = queue[0],
    k = queue[--tail],
    r = rank[tail]
  let i = 0
  while (2 * i + 1 < tail) {
    let j = 2 * i + 1
    if (j + 1 < tail && rank[j + 1] < rank[j]) j++
    if (rank[j] >= r) break
    queue[i] = queue[j]
    rank[i] = rank[j]
    i = j
  }
  rank[i] = r
  queue[i] = k
  return first
}
function reduce(raw) {
  let result = [raw[0]]
  for (let i = 0; i < raw.length - 1; ) {
    let j = i + 1
    while (j < raw.length - 1 && j - i < 21) {
      const [x, z] = raw[i],
        [a, b] = raw[j + 1]
      let error = 0
      const length = Math.hypot(a - x, b - z)
      for (let k = i + 1; k <= j; k++) {
        const [u, v] = raw[k]
        error = Math.max(error, Math.abs((u - x) * (b - z) - (v - z) * (a - x)))
      }
      if (error > length * 2.3) break
      j++
    }
    while (j > i + 1 && !clearSegment(...raw[i], ...raw[j], 1.6)) j--
    i = j
    result.push(raw[i])
  }
  return result
}
export function itinerary(from, to) {
  if (!from || !to) return []
  const start = from.cell !== undefined ? from : anchor(from.x, from.z, 'start')
  const goal = to.cell !== undefined ? to : anchor(to.x, to.z)
  if (!start || !goal) return []
  prepare()
  const a = start.cell,
    b = goal.cell
  closed[a] = stamp
  scores[a] = 0
  previous[a] = -1
  push(a, 0)
  while (tail) {
    const k = pop()
    if (k === b) break
    if (closed[k] === -stamp) continue
    closed[k] = -stamp
    const mask = links[k]
    for (let d = 0; d < 8; d++) {
      if (!(mask & (1 << d))) continue
      const v = k + neighbors[d]
      if (closed[v] === -stamp) continue
      const x = X(v),
        z = Z(v)
      let expense = fees[v]
      if (expense === 1 && (x - center(z)) * (z - Z(k)) > 0) expense += 1.87
      const trial = scores[k] + expense * (d < 4 ? 1 : Math.SQRT2)
      if (closed[v] === stamp && scores[v] <= trial) continue
      closed[v] = stamp
      previous[v] = k
      scores[v] = trial
      const u = Math.abs(x - goal.x),
        r = Math.abs(z - goal.z)
      push(v, trial + ((Math.max(u, r) + 0.414 * Math.min(u, r)) * 1.32) / step)
    }
  }
  if (closed[b] !== stamp) return []
  const points = []
  for (let k = b; k !== -1; k = previous[k]) points.push([X(k), Z(k)])
  return reduce(points.reverse())
}
