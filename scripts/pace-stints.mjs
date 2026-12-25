import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { Game } from '../src/play.js'
import { installVehicle, fleet } from '../src/vehicles.js'
import { guidance } from '../src/coach.js'
import { startPace, readPace } from '../src/pace.js'
import { gates } from '../src/episode.js'
import { angleDelta } from '../src/world.js'
import { poseAt } from '../src/pace-path.js'
const binary = readFileSync(new URL('../src/sim.wasm', import.meta.url))

// Issue only discrete commands. Phase advances the rest of the city at
// the start, before a trip, rather than repositioning any moving car.
export function schedule(delay, limit = Infinity, hold = 1, instructor = guidance) {
  let next = 0,
    until = 0,
    input = 0,
    brake = false
  return (g, tick) => {
    if (tick >= next) {
      const tip = instructor(g, false)
      input = tip?.code === 'KeyA' ? -1 : tip?.code === 'KeyD' ? 1 : 0
      brake = tip?.code === 'Space'
      next = tick + delay
      until = tick + hold
    }
    return { gas: g.speed > limit ? 0 : 1, turn: tick < until ? input : 0, brake: brake && tick < until }
  }
}

export function runLine({ id, phase, delay, limit, hold = 1, steer, store, source }) {
  const g = new Game(binary)
  installVehicle(g, id)
  for (let i = 0; i < phase; i++) g.update()
  const line = source || { splits: gates.map((_, i) => ({ total: 600 * (i + 1) })), total: 6000 }
  const pace = startPace(g, line, null, store)
  const step = steer || schedule(delay, limit, hold)
  const route = [[g.x, g.z, g.a]]
  let turns = 0,
    last = 0,
    stops = 0
  for (let tick = 0; tick < 60 * 240 && !g.completed; tick++) {
    const controls = step(g, tick)
    if (controls.turn && controls.turn !== last) turns++
    if (controls.brake) stops++
    last = controls.turn
    g.update(controls)
    route.push([g.x, g.z, g.a])
  }
  const parsed = readPace(pace.key)
  let maxX = 0,
    maxZ = 0,
    maxA = 0
  if (parsed?.frames) {
    route.forEach(([x, z, a], t) => {
      const point = poseAt(parsed.frames, t)
      maxX = Math.max(maxX, Math.abs(x - point.x))
      maxZ = Math.max(maxZ, Math.abs(z - point.z))
      maxA = Math.max(maxA, Math.abs(angleDelta(a, point.a)))
    })
  }
  return {
    key: pace.key,
    stats: {
      id,
      phase,
      delay,
      limit,
      hold,
      time: +g.time.toFixed(3),
      score: g.completed ? +g.score.toFixed(3) : null,
      turns,
      stops,
      collisions: g.mission.collisions,
      hits: g.hits,
      splits: pace.splits.map((r) => (r.miss ? -r.tick : r.tick)),
      hasTrail: !!parsed?.frames,
      length: pace.key.length,
      maxX: +maxX.toFixed(4),
      maxZ: +maxZ.toFixed(4),
      maxA: +maxA.toFixed(5),
    },
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const data = [],
    results = []
  for (const id of fleet.keys()) {
    const { key, stats } = runLine({ id, phase: 0, delay: 18, limit: 118 })
    if (stats.hits !== 10 || stats.collisions || !stats.hasTrail)
      throw Error('Expected a clean crossing for ' + id + ': ' + JSON.stringify(stats))
    data.push(key)
    results.push(stats)
  }
  writeFileSync('data/pace.json', JSON.stringify(data, null, 2) + '\n')
  writeFileSync('docs/simulation/leader36.json', JSON.stringify(results, null, 2) + '\n')
  console.log(results.map(({ time, length, maxX, maxZ }) => [time, length, maxX, maxZ]))
}
