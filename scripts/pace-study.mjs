import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { gates } from '../src/episode.js'
import { fleet } from '../src/vehicles.js'
import { guidance } from '../src/coach.js'
import { runLine, schedule } from './pace-stints.mjs'

// Isolate guidance by running the same current physics on each side.
// The reference coach imports its own unmodified traffic advice and thresholds.
const prior = process.argv.find((a) => /^--prior\d\d$/.test(a))?.slice(7) || '35'
const old = await import('../.tools/prior' + prior + '/src/coach.js')
const small = process.argv.includes('--quick')
const holdout = process.argv.includes('--holdout')
const phases = small ? 4 : holdout ? 12 : 24
const pauses = holdout ? [21, 32, 42] : [15, 28, 38]
const counts = small ? [1] : holdout ? [3, 8] : [1, 5]
const stride = holdout ? 239 : 137
const offset = holdout ? 83 : 0
const pairs = []
function summary(runs) {
  const sum = (fn) => runs.reduce((n, r) => n + fn(r), 0)
  const avg = (fn) => +(sum(fn) / runs.length).toFixed(3)
  const top = (k) => Math.max(...runs.map((r) => r[k]))
  const misses = gates.map((_, i) => sum((r) => +(r.splits[i] < 0)))
  const med = (k) => runs.map((r) => r[k]).sort((a, b) => a - b)[Math.floor(runs.length / 2)]
  return {
    n: runs.length,
    time: avg((r) => r.time),
    score: avg((r) => r.score),
    median: med('score'),
    collisions: sum((r) => r.collisions),
    all: sum((r) => +(r.hits === 10)),
    clean: sum((r) => +(r.hits === 10 && !r.collisions)),
    hits: avg((r) => r.hits),
    misses,
    traces: sum((r) => +r.hasTrail),
    chars: avg((r) => r.length),
    longest: top('length'),
    error: { x: top('maxX'), z: top('maxZ'), yaw: top('maxA') },
  }
}
const group = (rows) =>
  Object.fromEntries(['prior', 'latest'].map((key) => [key, summary(rows.map((r) => r[key]))]))
for (const hold of counts)
  for (const delay of pauses)
    for (const id of fleet.keys()) {
      for (let i = 0; i < phases; i++) {
        const params = { id, phase: offset + i * stride, delay, hold }
        const pair = { ...params }
        for (const [name, co] of [
          ['prior', old.guidance],
          ['latest', guidance],
        ]) {
          const result = runLine({ ...params, steer: schedule(delay, Infinity, hold, co) })
          const {
            score,
            time,
            hits,
            splits,
            turns,
            stops,
            collisions,
            hasTrail,
            length,
            maxX,
            maxZ,
            maxA,
          } = result.stats
          assert.ok(score !== null && splits.length === 10)
          pair[name] = {
            score,
            time,
            hits,
            splits,
            turns,
            stops,
            collisions,
            hasTrail,
            length,
            maxX,
            maxZ,
            maxA,
          }
        }
        pairs.push(pair)
      }
      console.log(hold, delay, id, pairs.length)
    }
const total = group(pairs)
const by = (list, key) =>
  list.map((value) => ({ [key]: value, ...group(pairs.filter((q) => q[key] === value)) }))
const report = {
  prior,
  phases,
  stride,
  offset,
  pauses,
  counts,
  total,
  byCar: by([...fleet.keys()], 'id'),
  byDelay: by(pauses, 'delay'),
  byHold: by(counts, 'hold'),
  pairs,
}
writeFileSync(
  'docs/simulation/' + (small ? 'short' : holdout ? 'holdout' : 'guide') + '36.json',
  JSON.stringify(report) + '\n'
)
console.log(JSON.stringify(total))
