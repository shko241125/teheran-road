import { Game } from '../src/play.js'
import { center } from '../src/world.js'
import { readFileSync } from 'node:fs'
import { pilot, useControl } from './driver.mjs'
const binary = readFileSync('src/sim.wasm')
let hits = 0,
  repeats = 0,
  pileups = 0,
  side = 0,
  wall = 0,
  near = 0,
  nearDouble = 0,
  afterGate = 0,
  front = 0,
  wrongway = 0
const count = Number(process.argv[2] || 40)
for (let run = 0; run < count; run++) {
  let previousTime = -300,
    previousCar = -2,
    previousMark = -300,
    last = 0,
    passes = 0,
    prevPass = -300
  const g = new Game(binary)
  const input = pilot('decoy', 'casual')
  for (let i = 0; i < 137 * run; i++) g.update()
  for (let i = 0; i < 60 * 210 && !g.completed; i++) {
    const control = input(g)
    const a = g.mission.collisions,
      old = g.s[3],
      oldX = g.x
    useControl(g, control)
    if (g.mission.cleanPasses !== passes) {
      prevPass = i
      passes = g.mission.cleanPasses
      near++
    }
    if (last !== g.mission.mark) {
      last = g.mission.mark
      previousMark = i
    }
    if (a !== g.mission.collisions) {
      let id = -1,
        dist = Infinity,
        dx = 0
      for (let j = 8; j < 520; j += 4) {
        const gap = center(g.s[j]) + g.s[j + 2] - g.x,
          r = Math.hypot(gap, g.s[j] - g.z)
        if (r < dist) {
          dist = r
          id = j
          dx = gap
        }
      }
      if (dist > 5.6) wall++
      else if (g.s[id + 1] > 0) wrongway++
      else if (Math.abs(dx) >= 1.95) side++
      else front++
      hits++
      if (i - previousTime < 140) pileups++
      if (previousCar === id && i - previousTime < 180) repeats++
      if (i - previousMark < 135) afterGate++
      if (i - prevPass < 35) nearDouble++
      previousTime = i
      previousCar = id
      if (!run && process.argv.includes('--trace'))
        console.log(
          i,
          g.stage,
          g.z.toFixed(),
          old.toFixed(),
          g.s[3].toFixed(),
          id,
          dx.toFixed(2),
          dist.toFixed(2),
          (g.lane ?? 0).toFixed(1)
        )
    }
  }
}
console.log({ count, hits, repeats, pileups, side, wall, near, nearDouble, afterGate, front, wrongway })
