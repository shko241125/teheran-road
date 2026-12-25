// Start with a clear lane at the last frame of green. All inputs after
// that frame go through the public game loop, including side traffic.
import { Game } from '../src/play.js'
import { installVehicle } from '../src/vehicles.js'
import { bearing, center, crossings } from '../src/world.js'
import { cycle, line } from '../src/junctions.js'
import { N, stepTime } from '../src/sim.js'
import { readFileSync, writeFileSync } from 'node:fs'
const wasm = readFileSync('src/sim.wasm')
const speeds = [1.16, 3.16, 5.44, 8.72, 11.1, 16.6, 21.25, 29.35, 35.9, 42.12]
const ratios = [0.12, 0.56, 0.966, 1.02, 1.143, 1.37, 2, 3.4, 7.2]
const all = [],
  fails = []
function run(i, dir, id, speed, ratio, lane = 5.76) {
  const g = new Game(wasm)
  g.newRun(true)
  installVehicle(g, id)
  const junction = g.traffic.items[i],
    k = crossings[i],
    clear = line(k)
  const room = Math.min(196, ratio * ((speed * speed) / 24 + 0.85))
  const z = k + (clear + 0.65 + room) * dir
  g.place(z, lane * dir, bearing(z) + (dir === 1 ? 0 : Math.PI))
  g.s[3] = speed
  junction.phase = cycle.amber - 0.5 * stepTime
  // Preserve the 128 traffic slots but clear the approach and exit for
  // this experiment. Judge free-road braking independently of lead cars.
  for (let n = 0; n < N; n++) {
    const j = 8 + 4 * n
    g.s[j] = k > 1250 ? 140 : 2400
    g.s[j + 3] = 0
  }
  const p = (Math.sqrt(0.67 ** 2 + (1.32 * speed) / g.vehicle.top) - 0.67) / 0.66
  let red = 0,
    conflict = 0,
    reverse = 0,
    released = 0,
    brake = 0,
    switches = 0,
    passed = 0,
    park = 0,
    restart = 0
  let margin = Infinity,
    stop = false,
    previous = 0,
    near = false,
    lat = 0,
    first = -1
  const maxSteps = speed < 3 ? 2700 : 1940
  for (let n = 0; n < maxSteps; n++) {
    const v = g.s[3],
      prev = (g.z - k) * dir - clear,
      was = prev >= 0
    g.update({ gas: p, analog: true })
    const gap = (g.z - k) * dir - clear
    const dv = g.s[3] - v
    if (gap < 0 && was) {
      passed++
      if (junction.main === 2) red++
    }
    if (Math.abs(g.z - k) < clear - 0.25 && junction.side < 2) conflict++
    if ((dv > 0.028 && previous < -0.028) || (dv < -0.028 && previous > 0.028)) switches++
    if (g.s[3] < -0.0001) reverse++
    if (junction.main !== 0 && g.signalHold && g.s[3] < 0.05) {
      stop = true
      park++
    }
    if (stop && !released && g.s[3] > 0.7) {
      if (junction.main !== 0) restart++
      else released++
    }
    if (junction.main !== 0 && ratio > 1) margin = Math.min(margin, gap)
    brake = Math.max(brake, -dv * 60)
    lat = Math.max(lat, Math.abs(g.x - center(g.z) - dir * lane))
    if (first < 0 && (red || conflict || reverse || restart || g.mission.collisions || brake > 22))
      first = n
    previous = dv
    if (gap < -(2 * clear + 4)) break
    if (released && n > 1360) break
  }
  const row = {
    i,
    dir,
    id,
    speed,
    ratio,
    lane,
    room,
    margin,
    red,
    conflict,
    reverse,
    restart,
    passed,
    brake,
    switches,
    collisions: g.mission.collisions,
    park,
    released,
    first,
    lat,
  }
  all.push(row)
  if (first >= 0) fails.push(row)
}
const extra = process.argv.includes('--all')
for (const i of extra ? [0, 1, 2, 3, 4] : [1])
  for (const dir of [1, -1])
    for (const speed of speeds)
      for (const ratio of ratios) {
        const id = (speeds.indexOf(speed) + ratios.indexOf(ratio) + i) % 3
        run(i, dir, id, speed, ratio, 1.92 + 3.84 * ((i + ratios.indexOf(ratio)) % 4))
      }
const total = (key) => all.reduce((s, r) => s + r[key], 0)
const summary = {
  trials: all.length,
  stopped: all.filter((r) => r.park).length,
  held: all.filter((r) => r.park && !r.released).length,
  failed: fails.length,
  red: total('red'),
  conflict: total('conflict'),
  reverse: total('reverse'),
  restart: total('restart'),
  collisions: total('collisions'),
  peakBrake: Math.max(...all.map((r) => r.brake)),
  maxLateral: Math.max(...all.map((r) => r.lat)),
}
console.log(summary)
for (let {
  i,
  dir,
  id,
  speed,
  ratio,
  room,
  red,
  conflict,
  restart,
  brake,
  collisions,
  first,
} of fails.slice(0, 9))
  console.log(
    i,
    dir,
    id,
    speed,
    ratio,
    room.toFixed(3),
    red,
    conflict,
    restart,
    brake.toFixed(1),
    collisions,
    first
  )
if (process.argv[2])
  writeFileSync(
    process.argv[2],
    JSON.stringify({ summary, fails, all }, (k, v) => (typeof v === 'number' ? +v.toFixed(6) : v)) + '\n'
  )
if (summary.failed || summary.held || all.some((r) => r.passed !== 1))
  throw Error('A car failed to cross cleanly')
