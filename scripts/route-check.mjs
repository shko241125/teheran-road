import { anchor, clearSegment, itinerary } from '../src/wayfinding.js'
import { buildings, center } from '../src/world.js'
import { solid } from '../src/clearance.js'
import { writeFileSync } from 'node:fs'
import { routeTo } from '../src/navigation.js'
const list = buildings.filter(
  (b) => b.x >= -310 && b.x <= 421 && b.z > -254 && b.z < 2860 && solid(b.x, b.z, 1.85)
)
const chosen = list.filter((b, i) => i % Math.max(1, Number(process.argv[2] || 15)) === 0)
let missed = 0,
  blocked = 0,
  wrong = 0,
  count = 0,
  old = 0
const distances = [],
  oldD = [],
  times = [],
  oldT = []
const start = { x: center(2477) + 5.75, z: 2477 }
const measure = (arr) => {
  const a = arr.slice().sort((a, b) => a - b)
  return {
    median: +a[a.length >> 1].toFixed(3),
    p95: +a[Math.floor(0.95 * a.length)].toFixed(3),
    max: +a.at(-1).toFixed(3),
  }
}
for (const b of chosen) {
  const z = b.z
  let t = performance.now()
  const pin = anchor(b.x, b.z)
  const route = itinerary(start, pin)
  times.push(performance.now() - t)
  if (!pin || route.length < 1) {
    missed++
    continue
  }
  distances.push(pin.snap)
  oldD.push(Math.abs(b.x - center(z) - 5))
  if (solid(pin.x, pin.z, 1.56)) blocked++
  function segmentIssue(points) {
    for (let j = 1; j < points.length; j++) {
      if (!clearSegment(...points[j - 1], ...points[j], 1.435)) return 1
    }
    return 0
  }
  wrong += segmentIssue(route)
  count += route.length
  t = performance.now()
  const prev = routeTo(start, pin)
  oldT.push(performance.now() - t)
  if (prev.length < 1 || segmentIssue(prev)) old++
}
const result = {
  targets: chosen.length,
  projection_m: measure(distances),
  previousProjection_m: measure(oldD),
  unreachable: missed,
  blocked,
  blockedEdges: wrong,
  previousBlockedOrNoPath: old,
  waypoints: count,
  searchMs: measure(times),
  previousMs: measure(oldT),
}
console.log(JSON.stringify(result))
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(result, null, 2) + '\n')
