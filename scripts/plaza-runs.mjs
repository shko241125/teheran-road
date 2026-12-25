// Run from the project directory. The dense grid is optional for unit tests.
import { Game } from '../src/play.js'
import { readFileSync, writeFileSync } from 'node:fs'
import { downstairs } from '../src/square-plan.js'
import { solid } from '../src/clearance.js'
import assert from 'node:assert/strict'
const g = new Game(readFileSync('src/sim.wasm'))
let ms = [],
  failures = []
const spacing = 0.378
for (let x = 143; x < 218; x += spacing)
  for (let z = 2412; z < 2450; z += spacing) {
    if (!downstairs(x, z) || solid(x, z, 0.37)) continue
    g.visitPlaza()
    g.s.set([x, z, 1.4, 0, 0])
    g.action()
    let tick = 0
    while (tick < 975 && downstairs(g.x, g.z)) {
      g.update({ gas: 1, brake: true })
      tick++
    }
    if (downstairs(g.x, g.z) || !g.walk || g.x >= 146) failures.push([x, z, g.x, g.z])
    ms.push(Math.round((1000 * tick) / 60))
  }
ms.sort((a, b) => a - b)
const report = {
  spacing,
  started: ms.length,
  failures,
  maxMs: ms.at(-1),
  medianMs: ms[Math.floor(ms.length / 2)],
  p95Ms: ms[Math.floor(ms.length * 0.95)],
}
console.log(JSON.stringify(report))
if (process.argv.includes('--report'))
  writeFileSync('docs/simulation/plaza-runs.json', JSON.stringify(report, null, 2) + '\n')
assert.equal(failures.length, 0)
