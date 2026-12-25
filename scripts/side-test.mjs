import { Game } from '../src/play.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { alleys } from '../src/alley.js'
import { distance } from '../src/driving.js'
import { dogPilot } from './rescue-driver.mjs'
import { useControl } from './driver.mjs'
import { installVehicle } from '../src/vehicles.js'
const binary = readFileSync('src/sim.wasm')
const debug = process.argv.includes('--trace')
const scenarios = ['calm', 'late', 'early', 'mistake', 'rush']
const record = []
for (let i = 0; i < 2; i++)
  for (let mode of scenarios) {
    const g = new Game(binary),
      next = dogPilot(mode)
    installVehicle(g, i)
    g.startSide()
    const r = g.rescue
    let maxGap = 0,
      last = ''
    for (let t = 0; t < 60 * 200 && !g.completed; t++) {
      useControl(g, next(g))
      const b = alleys[r.leg].sample(r.u),
        d = distance(g, b)
      if (!g.walk) maxGap = Math.max(d, maxGap)
      const key = r.phase + '/' + r.index
      if (debug && i === 0 && mode === 'calm' && (t % 180 === 0 || key !== last)) {
        console.log(
          t / 60,
          key,
          g.x.toFixed(2),
          g.z.toFixed(2),
          g.a.toFixed(2),
          g.speed.toFixed(),
          d.toFixed(2),
          r.u.toFixed(),
          r.trail,
          r.dog.z.toFixed(),
          r.waited
        )
        last = key
      }
    }
    record.push({
      car: i,
      mode,
      finished: g.completed,
      phase: r.phase,
      turns: r.safe,
      precise: r.precise,
      misread: r.misses,
      stops: r.stops,
      bumps: g.mission.collisions,
      startles: r.startles,
      called: r.usedCall,
      maxGap: +maxGap.toFixed(2),
      time: +g.time.toFixed(2),
    })
  }
console.table(record)
if (process.argv.includes('--report'))
  writeFileSync('docs/simulation/alley.json', JSON.stringify(record, null, 2))
