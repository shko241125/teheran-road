// Test ordinary free drive with the player parked off the network.
// Distances refer to vehicle centres on each simulation path. Keep
// measurements outside HUD and projection code.
import { readFileSync, writeFileSync } from 'node:fs'
import { controlJunctions, makeJunctions, line } from '../src/junctions.js'
import { N, makeSim } from '../src/sim.js'
import { crossings } from '../src/world.js'
import assert from 'node:assert/strict'
const duration = Number(process.argv[2]) || 1200
const binary = readFileSync('src/sim.wasm')
const sim = makeSim(process.argv.includes('--js') ? null : binary)
const { s } = sim
const g = { s, stage: 4, traffic: makeJunctions(), walk: false, x: 9999, z: 9999, a: 0 }
s[0] = s[1] = 9999
const stats = () => ({
  crossed: [0, 0, 0],
  stopEvents: 0,
  creeps: 0,
  restarts: 0,
  rollbacks: 0,
  peakAcceleration: 0,
  peakBrake: 0,
  nearMiss: 0,
  minGap: Infinity,
  passedOnOpposingGreen: 0,
})
const main = stats(),
  side = stats(),
  examples = {}
const states = Array.from({ length: N + 40 }, () => ({
  v: null,
  braking: false,
  holding: false,
  previous: 0,
}))
let time
function observe(t, id, j, k, light, other, dist, prev, v, gap) {
  const state = states[id],
    last = state.v
  const entry = (label) => {
    examples[label] ??= []
    if (examples[label].length < 5)
      examples[label].push({ time, id, j, k, light, other, dist, prev, v, last, gap })
  }
  if (last !== null && Math.abs(dist - prev) < 2) {
    const dv = v - last
    t.peakAcceleration = Math.max(t.peakAcceleration, dv * 60)
    t.peakBrake = Math.max(t.peakBrake, -dv * 60)
    if (prev >= 0 && dist < 0) {
      t.crossed[light]++
      if (light === 2) entry('red')
    }
    // Use the very same intersection clearance regions as controlJunctions.
    const box = t === main ? k - 3.2 : 18.19
    if (Math.abs(dist + k) < box && other === 0 && state.other !== 0) {
      t.passedOnOpposingGreen++
      entry('inside')
    }
    if (dist - prev > 1e-5) t.rollbacks++
    if (light > 0 && dist >= 0 && dist < 36) {
      if (dv < -0.025) state.braking = true
      if (dv > 0.03 && state.braking && dist < 2.5) {
        t.creeps++
        entry('creep')
        state.braking = false
      }
      if (v < 0.04 && !state.holding) {
        state.holding = true
        t.stopEvents++
      }
      if (v > 0.45 && state.holding) {
        t.restarts++
        entry('restart')
        state.holding = false
      }
    } else {
      state.braking = false
      state.holding = false
    }
    if (gap > 0 && gap < t.minGap) t.minGap = gap
    if (gap > 0 && gap < 4.6) {
      if (!state.following) {
        t.nearMiss++
        entry('tail')
      }
      state.following = true
    } else state.following = false
  }
  state.v = v
  state.other = other
}
const green = g.traffic.items.map(() => ({ road: 0, branch: 0 }))
const prior = new Float64Array(N)
for (time = 0; time < duration * 60; time++) {
  for (let i = 0; i < N; i++) prior[i] = s[i * 4 + 8]
  controlJunctions(g)
  sim.run(0, 0, false, false, 9999)
  for (let i = 0; i < N; i++) {
    const p = 8 + i * 4,
      z = s[p],
      d = Math.sign(s[p + 1]),
      k = z < 313 ? 0 : z < 884 ? 1 : z < 1551 ? 2 : z < 2220 ? 3 : 4
    const j = g.traffic.items[k],
      mark = line(j.k),
      front = (i + 8) % N
    observe(
      main,
      i,
      k,
      mark,
      j.main,
      j.side,
      (j.k - z) * d - mark,
      (j.k - prior[i]) * d - mark,
      s[p + 3],
      (s[front * 4 + 8] - z) * d
    )
  }
  for (let k = 0; k < 5; k++) {
    const j = g.traffic.items[k]
    green[k].road += +(j.main === 0)
    green[k].branch += +(j.side === 0)
    for (const m of j.movements)
      for (let i = 0; i < m.convoy.length; i++) {
        const a = m.convoy[i],
          b = m.convoy[(i + 1) % 4]
        observe(side, N + a.id, k, 20.5, j.side, j.main, -20.5 - a.u, -20.5 - a.prev, a.v, b.u - a.u)
      }
  }
}
const out = {
  seconds: duration,
  steps: duration * 60,
  mode: sim.mode,
  vehicles: states.length,
  crossings,
  main,
  side,
  green,
  examples,
}
console.log(main, side, green)
if (process.argv[3])
  writeFileSync(
    process.argv[3],
    JSON.stringify(out, (k, v) => (typeof v === 'number' ? +v.toFixed(6) : v), 2) + '\n'
  )
if (process.argv.includes('--check'))
  for (const t of [main, side]) {
    assert.equal(t.crossed[2], 0)
    assert.equal(t.creeps, 0)
    assert.equal(t.passedOnOpposingGreen, 0)
    assert.equal(t.rollbacks, 0)
    assert.ok(t.crossed[0] > 100 && t.minGap > 4.6)
  }
