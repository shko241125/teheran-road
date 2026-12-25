import { pathToFileURL } from 'node:url'
// Reproducible drive traces. No teleports or velocity edits once the run starts.
import { Game } from '../src/play.js'
import { installVehicle, fleet } from '../src/vehicles.js'
import { center, bearing, angleDelta } from '../src/world.js'
import { crossLanes } from '../src/junctions.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { pilot, useControl } from './driver.mjs'
const wasm = readFileSync('src/sim.wasm')
const tidy = (value) => (typeof value === 'number' ? +value.toFixed(6) : value)
export function hold(id, free, offset = 0, core = wasm, analog = false) {
  const g = new Game(core)
  installVehicle(g, id)
  g.newRun(free)
  for (let i = 0; i < offset; i++) g.update()
  let previous = 0,
    prevStep = 0
  const r = {
    id,
    free,
    offset,
    analog,
    ticks: 0,
    back: 0,
    flips: 0,
    surges: 0,
    bounce: 0,
    slip: 0,
    maxDecel: 0,
    top: 0,
    negative: 0,
  }
  for (let n = 0; n < 8400 && (free || g.stage === 0); n++) {
    const { x, z, a } = g,
      v = g.s[3]
    g.update({ gas: 1, analog })
    const dx = g.x - x,
      dz = g.z - z,
      delta = g.s[3] - v
    const along = dx * Math.sin(a) - dz * Math.cos(a)
    const across = Math.abs(dx * Math.cos(a) + dz * Math.sin(a))
    if (along < -0.00002) r.back++
    if (g.s[3] < -0.002) r.negative++
    if (Math.abs(delta) > 0.8) r.surges++
    if (Math.abs(along - prevStep) * 60 > 6.1) r.bounce++
    if (Math.sign(delta) !== Math.sign(previous) && Math.abs(delta - previous) > 0.09) r.flips++
    r.slip = Math.max(r.slip, across)
    r.top = Math.max(r.top, v)
    r.maxDecel = Math.max(r.maxDecel, -delta * 60)
    r.ticks++
    previous = delta
    prevStep = along
    if (g.z < 5) break
  }
  return { ...r, z: g.z, lane: g.x - center(g.z), collisions: g.mission.collisions, stage: g.stage }
}
export function paths() {
  const rows = []
  for (const route of [null, ...crossLanes.flat()]) {
    const stats = {
      street: route ? route.i : -1,
      d: route ? route.d : -1,
      samples: 0,
      maxError: 0,
      peakYaw: 0,
      maxSlip: 0,
    }
    const locate = route
      ? (u) => {
          const a = { u }
          route.locate(a)
          return a
        }
      : (u) => ({ x: center(-u), z: -u, a: bearing(-u) })
    const step = (route ? 11.6 : 16) / 60
    for (let u = route ? -200 : -2875; u + step < (route ? 200 : 275); u += step) {
      const a = locate(u),
        b = locate(u + step)
      const yaw = angleDelta(a.a, b.a)
      const dx = b.x - a.x,
        dz = b.z - a.z
      const err = Math.abs(angleDelta(a.a + yaw * 0.5, Math.atan2(dx, -dz)))
      stats.maxError = Math.max(stats.maxError, (err * 180) / Math.PI)
      stats.peakYaw = Math.max(stats.peakYaw, (Math.abs(yaw) * 60 * 180) / Math.PI)
      stats.maxSlip = Math.max(stats.maxSlip, Math.hypot(dx, dz) * Math.sin(err))
      stats.samples++
    }
    if (!Number.isFinite(stats.maxError + stats.maxSlip + stats.peakYaw))
      throw new Error('Non-finite road sample ' + stats.street + '/' + stats.d)
    rows.push(stats)
  }
  return rows
}
export function pursuit(count) {
  const rows = []
  for (const level of ['casual', 'skilled', 'straight']) {
    const r = {
      level,
      count,
      ticks: 0,
      moving: 0,
      turning: 0,
      stoppedYaw: 0,
      swerve: 0,
      sideSlip: 0,
      skid: 0,
      peakYaw: 0,
      peakStep: 0,
      movingYaw: 0,
      slipDistance: 0,
      distance: 0,
      completed: 0,
    }
    for (let i = 0; i < count; i++) {
      const g = new Game(wasm),
        run = pilot('decoy', level)
      for (let n = 0; n < i * 137; n++) g.update()
      for (let t = 0; t < 60 * (level === 'straight' ? 109 : 200) && !g.completed; t++) {
        const p = g.chaser,
          x = p?.x,
          z = p?.z,
          a = p?.a
        useControl(g, run(g))
        if (!p || p !== g.chaser || g.mission.wait > 0) continue
        const dx = p.x - x,
          dz = p.z - z,
          ds = Math.hypot(dx, dz)
        const yaw = angleDelta(a, p.a),
          mid = a + yaw * 0.5
        const across = Math.abs(dx * Math.cos(mid) + dz * Math.sin(mid))
        r.ticks++
        r.peakYaw = Math.max(r.peakYaw, (Math.abs(yaw) * 60 * 180) / Math.PI)
        r.peakStep = Math.max(r.peakStep, ds)
        r.sideSlip = Math.max(r.sideSlip, across)
        r.slipDistance += across
        r.distance += ds
        if (across > 0.03) r.skid++
        if (ds < 0.003) r.stoppedYaw += Math.abs(yaw)
        else {
          r.moving++
          const miss = (Math.abs(angleDelta(mid, Math.atan2(dx, -dz))) * 180) / Math.PI
          if (Math.abs(yaw) > 0.0003) r.turning++
          if (miss > 4) r.swerve++
          r.movingYaw = Math.max(r.movingYaw, miss)
        }
      }
      if (g.completed) r.completed++
    }
    rows.push(r)
  }
  return rows
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const count = Number(process.argv[3] || 6)
  const report = {
    run: '60 Hz, untouched default spawns. Hold acceleration for 140 s or until exiting the episode. Distances in m. Speeds in m/s. Path headings compare a chord against the midpoint orientation in degrees.',
    hold: fleet.flatMap((v, i) => [hold(i, false), hold(i, true)]),
    paths: paths(),
    chase: pursuit(count),
  }
  const out = JSON.parse(JSON.stringify(report, (k, v) => tidy(v)))
  if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(out, null, 2) + '\n')
  console.table(
    out.hold.map(({ id, free, back, flips, surges, bounce, slip, negative, maxDecel }) => ({
      id,
      free,
      back,
      flips,
      surges,
      bounce,
      slip,
      negative,
      maxDecel,
    }))
  )
  console.log(
    'Roads',
    out.paths.reduce(
      (o, p) => [Math.max(o[0], p.maxError), Math.max(o[1], p.peakYaw), o[2] + p.samples],
      [0, 0, 0]
    )
  )
  console.table(
    out.chase.map(
      ({ level, completed, skid, swerve, sideSlip, peakYaw, stoppedYaw, slipDistance, distance }) => ({
        level,
        completed,
        skid,
        swerve,
        sideSlip,
        peakYaw,
        stoppedYaw,
        slipDistance,
        distance,
      })
    )
  )
}
