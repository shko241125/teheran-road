import { readFileSync, writeFileSync } from 'node:fs'
import { makeSim } from '../src/sim.js'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
let seed = 20261225
const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
const files = [process.argv[2] || '.tools/prior24/src/sim.wasm', 'src/sim.wasm']
const runs = files.map((f) => makeSim(readFileSync(f)))
for (let r of runs) assert.equal(r.mode, 'Rust / Wasm')
const buffers = runs.map((r) => Buffer.from(r.s.buffer, r.s.byteOffset, r.s.byteLength))
let changes = 0,
  compares = 0
const times = []
for (let i = 0; i < 3; i++) {
  for (const mode of ['drive', 'walk']) {
    const w = mode === 'walk'
    const start = performance.now()
    for (let j = 0; j < 26703; j++) {
      const steer = rand() * 2 - 1,
        gas = rand() * 2 - 1,
        brake = rand() > 0.67,
        air = w && rand() > 0.812,
        offset = rand() * 32 - 16
      const phase = j % 60 === 0 ? Math.floor(rand() * 3) : null
      const init =
        j % 359 === 0
          ? [rand() * 94, rand() * 2640, rand() * 6 - 3, rand() * 78 - 14, rand() * 2 - 1]
          : null
      if (init) changes++
      for (let r of runs) {
        r.s[1020] = i
        if (init) r.s.set(init)
        if (phase != null) r.s[520 + Math.floor((j / 60) % 5)] = phase
        r.run(gas, steer, brake, w, offset, air)
      }
      if (!buffers[0].equals(buffers[1])) {
        let k = runs[0].s.findIndex((v, k) => !Object.is(v, runs[1].s[k]))
        throw Error([i, j, k, runs[0].s[k], runs[1].s[k]])
      }
      compares++
    }
    times.push({ id: i, mode, ticks: 26703, ms: Math.round(performance.now() - start) })
  }
}
const summary = {
  originalSeed: 20261225,
  changes,
  compares,
  fields: 1024,
  files: files.map((f) => {
    const buf = readFileSync(f)
    return { bytes: buf.length, compressedAsWeb: gzipSync(buf.toString('base64'), { level: 5 }).length }
  }),
  times,
}
console.log(summary)
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(summary, null, 2) + '\n')
