import { Game } from '../src/play.js'
import { installVehicle } from '../src/vehicles.js'
import { center } from '../src/world.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { echoDriver } from './echo-driver.mjs'
const binary = readFileSync('src/sim.wasm')
const trace = process.argv.includes('--trace')
const rows = []
let ix = 0
for (const delay of [14, 26, 40, 58, 77, 102])
  for (const car of [0, 1])
    for (const side of ['station', 'shuttle'])
      for (const error of [false, true]) {
        const config = { car, side, delay, error, initial: (++ix * 11) % 292 }
        if (trace && process.argv[3] && Number(process.argv[3]) !== ix) continue
        const g = new Game(binary),
          control = echoDriver(config)
        installVehicle(g, car)
        g.startEcho()
        let previous = '',
          inputs = 0,
          frames = 0,
          overlaps = 0
        for (; frames < 60 * 180 && !g.completed; frames++) {
          const c = control(g)
          if (c.action) g.action()
          if (c.action || c.turn || c.brake) inputs++
          g.update(c)
          const e = g.echo,
            t = e.truck
          if (e.index < 3 && Math.abs(t.z - g.z) < 5.25 && Math.abs(center(g.z) - g.x + t.lane) < 2.14)
            overlaps++
          if (trace && (previous !== e.phase || c.turn || c.action)) {
            console.log(
              (frames / 60).toFixed(1),
              e.index,
              e.phase,
              e.perfect,
              c.turn || '',
              c.action ? 'E' : '',
              Math.round(g.z),
              Math.round(g.s[3]),
              (center(g.z) - g.x).toFixed(1),
              Math.round(t.z - g.z),
              e.message
            )
            previous = e.phase
          }
        }
        const { perfect, primary, both, rating, faults, retries } = g.echo
        const row = {
          ...config,
          complete: g.completed,
          seconds: +g.time.toFixed(2),
          inputs,
          overlaps,
          perfect,
          primary,
          both,
          rank: rating?.rank,
          faults,
          retries,
          hits: g.mission.collisions,
        }
        rows.push(row)
        if (trace) {
          console.log(row)
          process.exit(0)
        }
      }
const summary = []
for (const delay of new Set(rows.map((r) => r.delay)))
  for (const error of [false, true]) {
    const group = rows.filter((r) => r.delay === delay && r.error === error),
      sum = (k) => group.reduce((a, r) => a + Number(r[k]), 0),
      avg = (k) => +(sum(k) / group.length).toFixed(2)
    summary.push({
      delay,
      error,
      n: group.length,
      finish: sum('complete'),
      both: sum('both'),
      choice: group.filter((r) => r.primary === r.side).length,
      seconds: avg('seconds'),
      perfect: avg('perfect'),
      hits: sum('hits'),
      retries: sum('retries'),
      faults: sum('faults'),
      overlaps: sum('overlaps'),
    })
  }
console.table(summary)
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify({ summary, rows }, null, 2) + '\n')
