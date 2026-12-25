import { Game, spawn } from '../src/play.js'
import { fleet, installVehicle } from '../src/vehicles.js'
import { thumbVector, thumbCommands } from '../src/thumb.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { angleDelta, bearing, center } from '../src/world.js'
const wasm = readFileSync('src/sim.wasm')
const trials = +process.argv[2] || 2
const directions = process.argv.includes('--both') ? [1, -1] : process.argv.includes('--east') ? [-1] : [1]
const controls = [0.16, 0.235, 0.346, 0.5, 0.666, 0.79, 0.94]
function observe(id, lane, radius, offset, dir) {
  const g = new Game(wasm)
  installVehicle(g, id)
  g.newRun(true)
  g.place(dir === 1 ? spawn : 74, lane * dir, dir === 1 ? undefined : Math.PI + bearing(74))
  for (let i = 0; i < offset; i++) g.update()
  const cmd = thumbCommands(thumbVector(0, radius), 'drive', g.a, 0)
  let back = 0,
    negative = 0,
    surges = 0,
    stopped = 0,
    restarts = 0,
    alternating = 0,
    hard = 0
  let drift = 0,
    fastest = 0,
    peakSide = 0,
    peakBrake = 0,
    step = 0,
    previous = 0,
    braking = 0
  let halt = false,
    rolling = false
  const incidents = []
  for (let i = 0; i < 8400; i++) {
    const { x, z, a } = g,
      v = g.s[3]
    g.update(cmd)
    drift = Math.max(drift, Math.abs(g.x - center(g.z) - lane * dir))
    const dx = g.x - x,
      dz = g.z - z
    const mid = a + angleDelta(a, g.a) * 0.5
    const run = dx * Math.sin(mid) - dz * Math.cos(mid)
    const side = dx * Math.cos(mid) + dz * Math.sin(mid)
    const a1 = g.s[3] - v
    let fail = false
    if (run < -0.00002) {
      back++
      fail = true
    }
    if (g.s[3] < -0.002) {
      negative++
      fail = true
    }
    if (Math.abs(a1) > 0.8) {
      surges++
      fail = true
    }
    if (Math.abs(side) > 0.005) {
      hard++
      fail = true
    }
    if (Math.sign(previous) * Math.sign(a1) < 0 && Math.abs(a1 - previous) > 0.09) {
      alternating++
    }
    previous = a1
    if (g.followBrake) braking++
    if (g.s[3] > 0.45) rolling = true
    if (rolling && g.s[3] < 0.047) {
      halt = true
      stopped++
    }
    if (halt && g.s[3] > 0.45) {
      halt = false
      restarts++
    }
    if (fail && incidents.length < 3) incidents.push({ i, x, z, v, a1, run, side })
    peakSide = Math.max(peakSide, Math.abs(side))
    peakBrake = Math.max(peakBrake, -a1 * 60)
    fastest = Math.max(fastest, g.s[3])
    step++
    if (dir > 0 ? g.z < 8 : g.z > 2465) break
  }
  return {
    id,
    lane,
    radius,
    offset,
    dir,
    gas: cmd.gas,
    ticks: step,
    z: g.z,
    back,
    negative,
    surges,
    alternating,
    hard,
    stopped,
    restarts,
    braking,
    peakSide,
    fastest,
    peakBrake,
    drift,
    collisions: g.mission.collisions,
    incidents,
  }
}
const rows = []
for (const dir of directions)
  for (let j = 0; j < trials; j++)
    for (const radius of controls) {
      for (let id = 0; id < fleet.length; id++)
        for (let k = 0; k < 4; k++) rows.push(observe(id, 1.92 + k * 3.84, radius, j * 761, dir))
    }
const sum = (a, k) => a.reduce((v, q) => v + q[k], 0)
const byInput = (data) =>
  controls.map((radius) => {
    const runs = data.filter((t) => t.radius === radius)
    return {
      radius,
      runs: runs.length,
      ...Object.fromEntries(
        [
          'ticks',
          'back',
          'negative',
          'surges',
          'hard',
          'alternating',
          'stopped',
          'restarts',
          'collisions',
        ].map((k) => [k, sum(runs, k)])
      ),
      maxDrift: Math.max(...runs.map((r) => r.drift)),
      maxSide: Math.max(...runs.map((r) => r.peakSide)),
      maxBrake: Math.max(...runs.map((r) => r.peakBrake)),
    }
  })
console.table(
  byInput(rows).map(({ maxSide, maxBrake, ...row }) => ({
    ...row,
    maxSide: +maxSide.toFixed(6),
    maxBrake: +maxBrake.toFixed(2),
  }))
)
const report = {
  totals: {
    runs: rows.length,
    ...Object.fromEntries(
      [
        'ticks',
        'back',
        'negative',
        'surges',
        'hard',
        'collisions',
        'stopped',
        'restarts',
        'alternating',
      ].map((k) => [k, sum(rows, k)])
    ),
  },
  directions: directions.map((d) => {
    const run = rows.filter((r) => r.dir === d)
    return { dir: d === 1 ? 'Yeoksam' : 'Samseong', byInput: byInput(run), rows: run }
  }),
}
if (process.argv[3])
  writeFileSync(
    process.argv[3],
    JSON.stringify(report, (k, v) => (typeof v === 'number' ? +v.toFixed(7) : v), 2) + '\n'
  )
console.log(report.totals)
if (['back', 'negative', 'surges', 'hard', 'collisions'].some((key) => report.totals[key] !== 0))
  throw Error('A held throttle failed the regression check')
