import { Game } from '../src/play.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { openSummer, focusAngle } from '../src/summer.js'
import { solid } from '../src/clearance.js'
import { thumbVector } from '../src/thumb.js'
import { stepTime } from '../src/sim.js'
import assert from 'node:assert/strict'

const core = readFileSync(new URL('../src/sim.wasm', import.meta.url))
function simulate(delay, device, style, seed) {
  const g = new Game(core)
  openSummer(g)
  const p = g.summer
  let turns = 0,
    ticks = 0,
    off = 0,
    maxSpeed = 0,
    corrections = 0
  function tick(turn = 0, brake = false) {
    g.update({ turn, brake })
    if (solid(g.x, g.z, 0.36)) off++
    if (turn) turns++
    maxSpeed = Math.max(maxSpeed, g.s[3])
    ticks++
  }
  const wait = (k) => {
    for (let i = 0; i < k; i++) tick()
  }
  // A reproducible input model. Vary reaction time, dwell on dialogue and
  // lateral stick travel. There is no direct write to the pose or target.
  const factor = device === 'stick' ? thumbVector(0.54 + (0.4 * (seed % 9)) / 8, 0).turn : 1
  for (let i = 0; i < 3; i++) {
    wait(33 + ((seed * 23 + i * 7) % 95))
    let attempt = 0
    while (attempt++ < 9) {
      const side = Math.sign(p.delta)
      const precise = style !== 'regular' || attempt > 1
      // Notice the wide cyan zone, then continue holding for the
      // reaction delay. Attempt the shot after releasing direction.
      let limit = 1200
      const cue = style === 'compose' ? 0.046 : focusAngle
      while (side * p.delta > cue && limit-- > 0) tick(side * factor, precise && Math.abs(p.delta) < 0.32)
      if (limit < 0) break
      for (let j = 0; j < delay; j++) tick(side * factor, precise)
      for (let j = 0; j < delay; j++) tick(0, precise)
      g.action()
      if (p.phase === 'review') break
      corrections++
      wait(24)
    }
    if (p.phase !== 'review') break
    wait(90 + (seed % 60))
    g.action()
  }
  return {
    steps: ticks,
    duration: +(ticks * stepTime).toFixed(2),
    turns,
    corrections,
    errors: p.errors,
    success: p.phase === 'done',
    off,
    maxSpeed: +maxSpeed.toFixed(2),
    points: p.score,
    silver: p.silver,
  }
}
const report = {
  total: 0,
  steps: 0,
  complete: 0,
  clean: 0,
  risks: 0,
  retries: 0,
  allPrecise: 0,
  groups: [],
}
const sorted = (rows, key, p = 0.5) =>
  rows.map((x) => x[key]).sort((a, b) => a - b)[Math.floor(p * (rows.length - 1))]
for (const device of ['keyboard', 'stick'])
  for (const style of ['regular', 'fine', 'compose'])
    for (const delay of [6, 12, 18, 24]) {
      const rows = []
      for (let seed = 0; seed < 24; seed++) {
        const r = simulate(delay, device, style, seed)
        report.total++
        report.steps += r.steps
        report.complete += Number(r.success)
        report.clean += Number(r.success && !r.errors)
        report.risks += r.off
        report.retries += r.corrections
        report.allPrecise += Number(r.silver === 3)
        rows.push(r)
      }
      report.groups.push({
        device,
        style,
        reactionMs: Math.round((delay / 60) * 1000),
        trials: rows.length,
        success: rows.filter((r) => r.success).length,
        clean: rows.filter((r) => r.success && !r.errors).length,
        maxRetries: sorted(rows, 'corrections', 1),
        maxSpeed: sorted(rows, 'maxSpeed', 1),
        p50: sorted(rows, 'duration'),
        p95: sorted(rows, 'duration', 0.95),
        medianScore: sorted(rows, 'points'),
        allPrecise: rows.filter((r) => r.silver === 3).length,
      })
    }
if (process.argv.includes('--report'))
  writeFileSync('docs/simulation/summer-study30.json', JSON.stringify(report, null, 2) + '\n')
console.log(
  JSON.stringify({
    ...report,
    groups: report.groups.map((r) => [
      r.reactionMs,
      r.success,
      r.clean,
      r.maxRetries,
      r.p50,
      r.medianScore,
      r.allPrecise,
    ]),
  })
)
assert.equal(report.risks, 0)
assert.equal(report.total, report.complete)
