import { Game } from '../src/play.js'
import { pilot, useControl } from './driver.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { center } from '../src/world.js'
const bin = readFileSync('src/sim.wasm')
const count = Number(process.argv[2] || 30)
const report = {}
for (const skill of ['casual', 'skilled', 'straight']) {
  let stats = (report[skill] = {
    count,
    ticks: 0,
    overlaps: 0,
    spawnOverlaps: 0,
    worst: 0,
    playerOverlap: 0,
    minGap: 1e3,
    sideStep: 0,
    jump: 0,
    peakSpeed: 0,
    weaves: 0,
    brakes: 0,
    trace: [],
  })
  for (let i = 0; i < count; i++) {
    const g = new Game(bin),
      run = pilot('decoy', skill)
    for (let n = 0; n < i * 137; n++) g.update()
    let prev = 0
    for (let t = 0; t < 60 * (skill === 'straight' ? 109 : 200) && !g.completed; t++) {
      const p = g.chaser,
        x = p?.x,
        z = p?.z,
        signal = p?.signal,
        brake = p?.braking
      useControl(g, run(g))
      if (!p || p !== g.chaser) continue
      stats.ticks++
      if (!signal && p.signal) stats.weaves++
      if (!brake && p.braking) stats.brakes++
      stats.peakSpeed = Math.max(stats.peakSpeed, p.v)
      const gap = Math.hypot(g.x - p.x, g.z - p.z)
      stats.minGap = Math.min(stats.minGap, gap)
      if (Math.abs(g.x - p.x) < 1.83 && Math.abs(g.z - p.z) < 4.42) stats.playerOverlap++
      stats.sideStep = Math.max(stats.sideStep, Math.abs(p.x - x))
      stats.jump = Math.max(stats.jump, Math.hypot(p.x - x, p.z - z))
      for (let j = 8; j < 520; j += 4) {
        const dz = g.s[j] - p.z
        if (Math.abs(dz) >= 4.43) continue
        const dx = Math.abs(center(g.s[j]) + g.s[j + 2] - p.x)
        if (dx >= 1.89) continue
        stats.overlaps++
        if (g.mission.wait > 0) stats.spawnOverlaps++
        if (t > prev + 12 && stats.trace.length < 8) {
          prev = t
          stats.trace.push({
            i,
            t,
            z: Math.round(p.z),
            dx: +dx.toFixed(2),
            dz: +dz.toFixed(2),
            v: Math.round(p.v),
            signal: p.signal,
            angle: +p.a.toFixed(1),
            gap: Math.round(gap),
          })
        }
        stats.worst = Math.max(stats.worst, Math.min(1.89 - dx, 4.43 - Math.abs(dz)))
      }
    }
  }
  for (const k of ['worst', 'sideStep', 'jump', 'peakSpeed', 'minGap']) stats[k] = +stats[k].toFixed(3)
  console.log(skill, JSON.stringify({ ...stats, trace: stats.trace.slice(0, 2) }))
}
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(report, null, 2))
