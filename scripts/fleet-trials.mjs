import fs from 'node:fs'
import { roll } from './balance.mjs'
import { fleet, profileIndex } from '../src/vehicles.js'
import { makeSim } from '../src/sim.js'
import assert from 'node:assert/strict'
const binary = fs.readFileSync('src/sim.wasm')
const round = (x) => Math.round(x * 100) / 100
const count = Number(process.argv.find((v) => v.startsWith('--count='))?.slice(8) || 24)
const output = process.argv.find((v) => v.startsWith('--out='))?.slice(6)
const report = {
  count,
  method:
    'Identical discrete control policy for all three cars. Starting traffic phase = trial number from 0 multiplied by 137 ticks. Score and time for finished runs only. Fixed simulation at 60 Hz. No wall-clock timing.',
  summary: [],
}
function mechanics(id) {
  const sim = makeSim(binary)
  sim.s[profileIndex] = id
  let ticks = 0,
    zeroTo100
  while (ticks < 1200) {
    sim.run(1, 0, false, false, 0)
    ticks++
    if (!zeroTo100 && sim.s[3] * 3.6 >= 100) zeroTo100 = round(ticks / 60)
  }
  const max = round(sim.s[3] * 3.6)
  sim.s[3] = 100 / 3.6
  let metres = 0
  for (let i = 0; i < 300 && sim.s[3] > 0; i++) {
    sim.run(0, 0, true, false, 0)
    metres += sim.s[3] / 60
  }
  return { id, zeroTo100, topWithoutBoost: max, stopMetres: round(metres) }
}
report.physics = fleet.map((c, i) => mechanics(i))
console.log(report.physics)
for (const route of ['decoy', 'escort', 'trial'])
  for (const mode of ['casual', 'skilled']) {
    for (const [id, car] of fleet.entries()) {
      const samples = Array.from({ length: count }, (_, n) => roll(route, mode, n * 137, id))
      const finished = samples.filter((r) => r.success)
      const mean = (k, a = finished) =>
        a.length ? round(a.reduce((s, r) => s + r[k], 0) / a.length) : null
      const row = {
        route,
        mode,
        car: car.name,
        completed: finished.length,
        seconds: mean('seconds'),
        score: mean('score'),
        bumps: mean('bumps', samples),
        retries: mean('retries', samples),
        peak: mean('peak', samples),
        failures: samples.flatMap((r, i) => (r.success ? [] : [i])),
      }
      report.summary.push(row)
      assert.ok(samples.every((r) => Number.isFinite(r.seconds)))
      console.log(
        route,
        mode,
        id,
        [row.completed, row.seconds, row.score, row.bumps, row.retries].join(' ')
      )
    }
  }
if (output) fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n')
