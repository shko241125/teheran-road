// A deliberately simple test player. Sample a visible suggestion at the
// requested human reaction interval and keep accelerating in its absence.
import { readFileSync, writeFileSync } from 'node:fs'
import { Game } from '../src/play.js'
import { pilot, useControl } from './driver.mjs'
import { guidance } from '../src/coach.js'
import { installVehicle } from '../src/vehicles.js'
const wasm = readFileSync('src/sim.wasm'),
  reps = Number(process.argv[2] || 20)
const report = []
for (const route of ['decoy', 'escort'])
  for (const delay of [16, 27, 39]) {
    let totals = {
      complete: 0,
      time: 0,
      hits: 0,
      chase: 0,
      early: 0,
      retries: 0,
      scans: 0,
      gates: 0,
      turns: 0,
      brakes: 0,
      boost: 0,
      reversals: 0,
    }
    for (let i = 0; i < reps; i++) {
      const g = new Game(wasm),
        auto = pilot(route, 'casual')
      installVehicle(g, i % 2)
      for (let k = 0; k < i * 157; k++) g.update()
      let pointer = 0,
        clock = 0,
        last = 0,
        lastTime = 0
      const trace = []
      for (let k = 0; k < 60 * 192 && !g.completed; k++) {
        if (g.stage === 1 || g.stage === 2 || g.interaction) {
          useControl(g, auto(g))
          continue
        }
        let turn = 0,
          boost = false
        if (clock-- <= 0) {
          clock = delay - 1
          const next = guidance(g, i % 2)
          pointer = next?.code
          if (pointer === 'KeyD' || pointer === 'KeyA') turn = pointer === 'KeyD' ? 1 : -1
          if (turn) {
            totals.turns++
            if (last === -turn && k - lastTime < 51) totals.reversals++
            last = turn
            lastTime = k
          }
          if (pointer === 'ShiftLeft') boost = true
          if (pointer === 'Space') totals.brakes++
        }
        const brake = pointer === 'Space',
          old = g.mission.collisions
        if (process.env.DRIVE_TRACE && g.stage === 3 && clock === delay - 1) {
          const slots = [999, 999, 999, 999]
          for (let j = 8; j < 520; j += 4)
            if (g.s[j + 2] > 0 && g.s[j] < g.z) {
              const h = ((j - 8) / 4) % 4
              slots[h] = Math.min(slots[h], Math.round(g.z - g.s[j]))
            }
          trace.push([
            g.z.toFixed(1),
            g.s[3].toFixed(1),
            g.lane?.toFixed(1),
            slots.join('/'),
            pointer || '-',
            g.boostTime.toFixed(2),
          ])
          if (trace.length > 5) trace.shift()
        }
        g.update({ gas: brake ? 0 : 1, turn, boost, brake })
        if (g.stage === 3 && g.mission.collisions > old) {
          if (process.env.DRIVE_TRACE && trace.length) console.log('impact', i, k, JSON.stringify(trace))
          totals.chase++
          if (g.mission.branchTime < 7) totals.early++
        }
      }
      const m = g.mission
      totals.complete += +g.completed
      totals.time += g.time
      totals.hits += m.collisions
      totals.retries += m.restarts
      totals.scans += m.scans
      totals.gates += m.cleared
      totals.boost += m.boosts
    }
    const result = {
      route,
      reps,
      interval: delay / 60,
      ...Object.fromEntries(Object.entries(totals).map(([k, n]) => [k, +(n / reps).toFixed(3)])),
    }
    report.push(result)
    console.log(JSON.stringify(result))
  }
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(report, null, 2) + '\n')
