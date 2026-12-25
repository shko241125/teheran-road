import { readFileSync, writeFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { route, paperCoach } from '../src/paper.js'
import { solid } from '../src/clearance.js'
import { installVehicle } from '../src/vehicles.js'
import assert from 'node:assert/strict'
const binary = readFileSync('src/sim.wasm')
const report = []
for (const frames of [12, 30, 48, 64, 80, 98]) {
  for (const slow of [false, true]) {
    let win = 0,
      perfect = 0,
      hits = 0,
      leaps = 0,
      clears = 0
    const misses = Array(10).fill(0)
    for (let seed = 0; seed < 20; seed++) {
      const g = new Game(binary)
      installVehicle(g, seed % 2)
      g.startPaper()
      g.action()
      let last = -1,
        delay = 0,
        second = 0,
        direction = 0,
        sent = false
      for (let tick = 0; tick < 2500 && g.paper.phase === 'run'; tick++) {
        const p = g.paper,
          r = route[p.index]
        if (p.index !== last) {
          if (last >= 0 && !(p.mask & (1 << last))) misses[last]++
          last = p.index
          delay = frames + Math.round(7 * Math.sin(seed * 74.56 + last * 164.156))
          second = 0
          sent = false
        }
        const c = { gas: slow ? -1 : 0 }
        const skip = seed > 7 && p.index === (seed * 3) % 10
        if (r && !skip) {
          if (r.jump) {
            if (paperCoach(g, seed % 2 === 0)?.urgency && --delay <= 0 && !sent) {
              c.boost = true
              sent = true
            }
          } else if (--delay === 0) {
            direction = Math.sign(r.lane - p.target)
            c.turn = direction
            if (Math.abs(r.lane - p.target) > 1) second = 16
          } else if (second && --second === 0) c.turn = direction
        }
        g.update(c)
        assert.ok(!solid(g.x, g.z, 0.36))
      }
      assert.ok(g.paper.index === 10)
      const p = g.paper
      win += +(p.phase === 'choice')
      perfect += +(p.hits === 10)
      hits += p.hits
      for (let i = 0; i < 10; i++) if (p.mask & (1 << i)) route[i].jump ? leaps++ : clears++
    }
    report.push({
      reactionMs: Math.round((1000 * frames) / 60),
      slow,
      win,
      perfect,
      hits,
      leaps,
      clears,
      misses,
    })
  }
}
console.table(report.map(({ misses, ...s }) => s))
if (process.argv.includes('--report'))
  writeFileSync(
    'docs/simulation/paper-runs.json',
    JSON.stringify(
      {
        trialsPerCell: 20,
        total: report.length * 20,
        step: 60,
        jitterTicks: 7,
        omission: '12 of 20 runs skip one input on purpose',
        report,
      },
      null,
      2
    ) + '\n'
  )
