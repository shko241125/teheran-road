import { Game } from '../src/play.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { center } from '../src/world.js'
import { N } from '../src/sim.js'
import { line } from '../src/junctions.js'
const bin = readFileSync('src/sim.wasm')
export function observe(seconds = 180, variant = 'clear', binary = bin) {
  const g = new Game(binary)
  g.newRun(true)
  if (variant === 'clear') g.place(1619, 13.44)
  if (variant === 'busy') g.place(1188, 13.44)
  const stats = g.traffic.items.map((j) => ({
    name: j.name,
    changes: 0,
    redPass: 0,
    sidePass: 0,
    through: 0,
    crossing: 0,
    hold: 0,
    overlap: 0,
  }))
  const old = new Float64Array(N)
  const sample = []
  let total = 0,
    minFollowing = 100,
    minSide = 100
  for (let i = 0; i < seconds * 60; i++) {
    for (let n = 0; n < N; n++) old[n] = g.s[8 + 4 * n]
    const before = g.traffic.items.map((j) => j.main)
    g.update()
    for (let k = 0; k < 5; k++) {
      const j = g.traffic.items[k],
        count = stats[k],
        span = line(j.k)
      if (j.main !== before[k]) count.changes++
      if (j.blocked > 0) count.hold++
      const active = []
      for (let h = 0; h < 2; h++) {
        const m = j.movements[h]
        for (let q = 0; q < m.convoy.length; q++) {
          const a = m.convoy[q],
            b = m.convoy[(q + 1) % m.convoy.length]
          const gap = (b.u - a.u + 400) % 400
          minSide = Math.min(minSide, gap)
          if (a.u > 0 && a.u <= a.v / 60) count.crossing++
          if (a.u > -20.5 && a.u <= -20.5 + a.v / 60 && j.side === 2) count.sidePass++
          if (Math.abs(a.u) < 17.6) active.push(a)
        }
      }
      for (let n = 0; n < N; n++) {
        const t = 8 + 4 * n,
          z = g.s[t]
        if (Math.abs(z - j.k) > span + 2) continue
        const sign = Math.sign(g.s[t + 1]),
          stop = j.k - sign * span
        if ((z - j.k) * sign > 0 && (old[n] - j.k) * sign <= 0) count.through++
        if ((z - stop) * sign > 0 && (old[n] - stop) * sign <= 0 && j.main === 2) count.redPass++
        const x = center(z) + g.s[t + 2]
        for (const c of active) {
          if (Math.abs(c.x - x) < 3.13 && Math.abs(c.z - z) < 3.13) {
            count.overlap++
            total++
            if (sample.length < 9 && i % 10 === 0)
              sample.push([
                i,
                j.k,
                j.phase.toFixed(1),
                c.id,
                n,
                +(c.x - x).toFixed(1),
                +(c.z - z).toFixed(1),
                c.v.toFixed(1),
                g.s[t + 3].toFixed(1),
              ])
          }
        }
      }
    }
    for (let n = 0; n < N; n++) {
      const j = 8 + 4 * n,
        front = 8 + 4 * ((n + 8) % N),
        gap = (3180 + (g.s[front] - g.s[j]) * Math.sign(g.s[j + 1])) % 3180
      if (gap < minFollowing) minFollowing = gap
    }
  }
  return {
    seconds,
    variant,
    stats,
    total,
    minFollowing: +minFollowing.toFixed(3),
    minSide: +minSide.toFixed(3),
    sample,
  }
}
if (process.argv[1]?.endsWith('intersections.mjs')) {
  const results = ['clear', 'busy'].map((v) => observe(Number(process.argv[2] || 180), v))
  for (const r of results) console.log(JSON.stringify(r))
  if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(results, null, 2))
}
