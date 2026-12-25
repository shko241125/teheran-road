// Sensitivity of the decoy route to a short pause on foot before reboarding.
import { Game } from '../src/play.js'
import { pilot, useControl } from './driver.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { center } from '../src/world.js'
const wasm = readFileSync('src/sim.wasm')
const count = Math.min(250, Math.max(1, Number(process.argv[2] || 60)))
const scenarios = [0, 0.75, 1.5, 2.25, 3, 4.5, 6]
const report = {
  count,
  skill: 'casual',
  delay: 'seconds after choosing the decoy path, before starting the return walk',
  rows: [],
}
for (const delay of scenarios) {
  const series = [],
    areas = new Array(13).fill(0),
    lost = new Array(13).fill(0)
  for (let i = 0; i < count; i++) {
    const g = new Game(wasm),
      step = pilot('decoy', 'casual')
    for (let tick = 0; tick < 137 * i; tick++) g.update()
    let left = delay * 60,
      early = 0,
      behind = 0,
      starting = 0,
      first = 0
    for (let t = 0; t < 60 * 210 && !g.completed; t++) {
      if (g.stage === 2 && left > 0) {
        g.update()
        left--
        continue
      }
      const s = g.stage,
        z = g.z,
        m = g.mission,
        p = m.collisions,
        r = m.restarts
      useControl(g, step(g))
      if (g.stage === 3 && s !== 3) {
        starting = p
        first = g.time
      }
      if (s !== 3) continue
      if (m.collisions > p) {
        areas[Math.max(0, Math.min(12, Math.floor(z * 0.01)))]++
        if (g.time - first < 7) early++
        if (g.s[3] < 14) behind++
      }
      if (m.restarts > r) lost[Math.max(0, Math.min(12, Math.floor(z * 0.01)))]++
    }
    series.push({
      finish: +g.completed,
      before: starting,
      chase: g.mission.collisions - starting,
      early,
      slow: behind,
      seconds: g.time - first,
      restarts: g.mission.restarts,
    })
  }
  const row = { delay }
  for (const key of Object.keys(series[0]))
    row[key] = +(series.reduce((s, x) => s + x[key], 0) / count).toFixed(2)
  const sorted = series.map((s) => s.seconds).sort((a, b) => a - b)
  row.p90 = +sorted[Math.floor(count * 0.9)].toFixed(1)
  console.log(JSON.stringify(row))
  report.rows.push({ ...row, crashBy100m: areas, retriesBy100m: lost })
}
const dest = process.argv[3]
if (dest) writeFileSync(dest, JSON.stringify(report, null, 2))
