import { pathToFileURL } from 'node:url'
import { installVehicle } from '../src/vehicles.js'
import { Game } from '../src/play.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { pilot, useControl } from './driver.mjs'
import { center } from '../src/world.js'
const binary = readFileSync('src/sim.wasm')
const count = Number(process.argv[2] || 36)
const debug = process.argv.includes('--trace')
const report = { runs: count, profiles: {} }
const summary = (a) => {
  let b = a.slice().sort((x, y) => x - y),
    n = b.length
  return {
    avg: +(a.reduce((s, x) => s + x, 0) / n).toFixed(2),
    min: +b[0].toFixed(2),
    median: +b[n >> 1].toFixed(2),
    max: +b[n - 1].toFixed(2),
  }
}
export function roll(route, mode, phase, id = 0) {
  const g = new Game(binary)
  if (!installVehicle(g, id)) throw Error('Unknown vehicle ' + id)
  if (process.env.CORRIDOR_WINDOW) g.traffic.window = Number(process.env.CORRIDOR_WINDOW)
  for (let i = 0; i < phase; i++) g.update()
  if (route === 'trial') g.startTrial()
  const step = pilot(route, mode)
  let chase = 0,
    first = 0,
    near = 0,
    maxHeat = 0,
    peak = 0,
    last = 0,
    achieved = 0
  for (let i = 0; i < 60 * 210 && !g.completed; i++) {
    let input = step(g)
    useControl(g, input)
    if (g.stage === 0) first++
    if (g.stage === 3) {
      if (g.mission.gap < 12) near++
      chase++
      maxHeat = Math.max(maxHeat, g.heat)
    }
    peak = Math.max(peak, g.speed)
    if (debug && phase === 0 && (i % 180 === 0 || g.stage !== last)) {
      console.log(
        mode,
        route,
        (i / 60).toFixed(),
        g.stage,
        g.z.toFixed(),
        (g.x - center(g.z)).toFixed(1),
        g.speed.toFixed(),
        g.mission.scans,
        g.mission.cleared,
        g.mission.collisions,
        g.mission.gap.toFixed(),
        g.heat.toFixed(2)
      )
      last = g.stage
    }
  }
  const m = g.mission
  return {
    success: +g.completed,
    seconds: g.time,
    first: first / 60,
    scans: m.scans,
    bumps: m.collisions,
    closePass: m.cleanPasses,
    boost: m.boosts,
    peak,
    nearSec: near / 60,
    chaseSec: chase / 60,
    maxHeat: maxHeat * 100,
    cleared: m.cleared,
    retries: m.restarts,
    gates: g.hits || 0,
    score: g.score || 0,
  }
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const route of ['decoy', 'escort', 'trial'])
    for (const mode of ['straight', 'casual', 'skilled']) {
      if (process.argv[3] && !process.argv[3].startsWith('-') && route !== process.argv[3]) continue
      const games = Array.from({ length: count }, (_, i) => roll(route, mode, i * 137))
      const stats = Object.fromEntries(
        Object.keys(games[0]).map((k) => [k, summary(games.map((x) => x[k]))])
      )
      report.profiles[route + ' ' + mode] = stats
      console.log(
        route,
        mode,
        JSON.stringify(Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, v.avg])))
      )
    }
  if (process.argv.includes('--report'))
    writeFileSync('docs/simulation/episode.json', JSON.stringify(report, null, 2))
}
