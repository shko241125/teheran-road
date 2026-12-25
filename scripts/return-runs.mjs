import { Game } from '../src/play.js'
import { solid } from '../src/clearance.js'
import { glassPoint as p } from '../src/glass-plan.js'
import { byCar } from '../src/walk-back.js'
import { angleDelta } from '../src/world.js'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const wasm = readFileSync('src/sim.wasm')
const spots = [
  [-12, 35.3],
  [-13.8, 32.4],
  [-16.5, 34],
  [11, 37.3],
]
const line = spots.flatMap((loc) => Array.from({ length: 55 }, (_, i) => [0, 12.06 + i * 0.476, ...loc]))
const corners = []
for (let u = -23.5; u <= 23.5; u += 1.34)
  for (let v = 11.655; v <= 40; v += 1.22) {
    const [x, z] = p(u, v),
      [a, b] = p(...spots[0])
    if (solid(x, z, 0.361) || Math.hypot(x - a, z - b) < 4.9) continue
    corners.push([u, v, ...spots[0]])
  }
const round = (n) => Number(n.toFixed(4))
const pct = (list, p) => round([...list].sort((a, b) => a - b)[Math.ceil(p * list.length) - 1] || 0)
const rows = []
function run(samples, name, binary, manual, sprint = true) {
  let fail = [],
    maximumBend = 0,
    turns = 0,
    detours = 0,
    collisions = 0,
    missed = 0,
    elapsed = [],
    arrival = [],
    distance = []
  const g = new Game(binary)
  const start = performance.now()
  for (const [u, v, a, b] of samples) {
    g.visitGlass()
    const [x, z] = p(a, b)
    g.car.x = x
    g.car.z = z
    g.s.set([...p(u, v), 0, 0, 0])
    const direct = Math.hypot(x - g.x, z - g.z)
    if (manual) {
      g.s[2] = Math.atan2(x - g.x, g.z - z)
    } else {
      const t = performance.now()
      g.action()
      elapsed.push(performance.now() - t)
      if (!g.guide) missed++
      if (g.guide?.next) detours++
      for (let n = g.guide; n?.next; n = n.next) turns++
    }
    const surroundings = () =>
      g.traffic.items[4].movements
        .flatMap((m) => m.convoy)
        .filter((c) => Math.hypot(c.x - g.x, c.z - g.z) < 4)
        .map((c) => [c.id, ...[c.x, c.z, c.a, c.v].map(round)])
    const nearby = surroundings()
    let reached = false,
      progress = 0,
      still = 0
    for (let i = 0; i < 1620; i++) {
      const prevA = g.a,
        px = g.x,
        pz = g.z
      g.update({ gas: 1, brake: sprint })
      const moved = Math.hypot(g.x - px, g.z - pz)
      progress += moved
      if (moved < 0.00001) still++
      else still = 0
      maximumBend = Math.max(maximumBend, Math.abs(angleDelta(prevA, g.a)))
      if (solid(g.x, g.z, 0.3599)) collisions++
      if (byCar(g)) {
        if (!manual) {
          g.action()
          assert.equal(g.walk, false)
        }
        reached = true
        arrival.push((i + 1) / 60)
        distance.push(progress / direct)
        break
      }
      if (still > 32) break
    }
    if (!reached) fail.push([round(u), round(v), a, b, round(g.x), round(g.z), nearby, surroundings()])
  }
  const row = {
    name,
    engine: g.sim.mode,
    sprint,
    trials: samples.length,
    failed: fail.length,
    missed,
    collisions,
    detours,
    turns,
    maxHeadingStepDegrees: round((maximumBend * 180) / Math.PI),
    inputMs: { median: pct(elapsed, 0.5), p95: pct(elapsed, 0.95), worst: pct(elapsed, 1) },
    arrivalSeconds: { median: pct(arrival, 0.5), p95: pct(arrival, 0.95), worst: pct(arrival, 1) },
    ratioP95: pct(distance, 0.95),
    cpuMs: Math.round(performance.now() - start),
    fail: fail.slice(0, 12),
  }
  console.log(
    name,
    row.trials,
    row.failed,
    missed,
    collisions,
    detours,
    row.inputMs,
    row.cpuMs,
    row.fail.slice(0, 2)
  )
  rows.push(row)
}
run(line, 'straight', wasm, true)
run(line, 'guide', wasm, false)
run(corners, 'corners', wasm, false)
if (!process.argv.includes('--quick')) {
  run(line, 'walk', null, false, false)
  run(corners, 'cornerWalk', null, false, false)
}
if (process.argv.includes('--report'))
  writeFileSync('docs/simulation/return24.json', JSON.stringify(rows, null, 2) + '\n')
assert.ok(rows[0].failed > 15)
for (const r of rows.slice(1)) {
  assert.equal(r.failed, 0)
  assert.equal(r.missed, 0)
  assert.equal(r.collisions, 0)
}
