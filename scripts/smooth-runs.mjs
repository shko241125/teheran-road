import { hold } from './comfort.mjs'
import { writeFileSync } from 'node:fs'
import { fleet } from '../src/vehicles.js'
const count = Number(process.argv[2] || 16),
  all = []
for (let i = 0; i < count; i++)
  for (let id = 0; id < fleet.length; id++)
    for (let free of [true, false]) {
      const r = hold(id, free, i * 137, undefined, i % 2 === 1)
      all.push(r)
    }
const results = all.map((a) =>
  Object.fromEntries(Object.entries(a).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(6) : v]))
)
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(results, null, 2) + '\n')
for (let id = 0; id < fleet.length; id++)
  for (let free of [true, false]) {
    const samples = all.filter((a) => a.free === free && a.id === id)
    const sum = (key) => samples.reduce((t, x) => t + x[key], 0)
    const max = (key) => Math.max(...samples.map((x) => x[key]))
    console.log(
      id,
      free ? 'free' : 'park',
      count,
      'back',
      sum('back'),
      'surges',
      sum('surges'),
      'bump',
      sum('collisions'),
      'failed',
      samples.filter((a) => !free && a.stage !== 1).length,
      'slip',
      max('slip').toFixed(3),
      'flips',
      max('flips'),
      'peak decel',
      max('maxDecel').toFixed(2)
    )
  }
