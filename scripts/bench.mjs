import { makeSim, N } from '../src/sim.js'
import { Game } from '../src/play.js'
import { installVehicle, profileIndex } from '../src/vehicles.js'
import { pilot, useControl } from './driver.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { cpus } from 'node:os'
const binary = readFileSync('src/sim.wasm')
assert.equal(makeSim(binary).mode, 'Rust / Wasm')
const report = {
  node: process.version,
  platform: process.platform,
  arch: process.arch,
  processor: cpus()[0].model,
  N,
  bytes: binary.length,
  unit: 'microseconds per 60Hz tick',
  results: {},
}
const trials = 7
const round = (n) => +n.toFixed(4)
const summary = (arr) => {
  const sorted = arr.slice().sort((a, b) => a - b)
  return {
    min: round(sorted[0]),
    median: round(sorted[trials >> 1]),
    max: round(sorted.at(-1)),
    all: arr.map(round),
  }
}
function compare(name, n, init, run) {
  let maxError = 0
  const js = [],
    wasm = []
  const obj = [init(), init(binary)]
  for (let i = -2; i < trials; i++) {
    for (const j of i % 2 ? [1, 0] : [0, 1]) {
      const t = performance.now()
      run(obj[j], n)
      const cost = ((performance.now() - t) * 1000) / n
      if (i >= 0) (j ? wasm : js).push(cost)
    }
    for (let k = 0; k < 1024; k++) maxError = Math.max(maxError, Math.abs(obj[0].s[k] - obj[1].s[k]))
    assert.ok(maxError < 1e-7)
  }
  const r = (report.results[name] = { ticks: n, trials, maxError, js: summary(js), wasm: summary(wasm) })
  r.ratio = round(r.js.median / r.wasm.median)
  console.log(name, r.js.median, r.wasm.median, r.ratio + 'x', maxError)
}
compare('traffic', 100000, makeSim, (sim, n) => {
  for (let i = 0; i < n; i++)
    sim.run(i % 490 < 380 ? 1 : -1, Math.sin(i * 0.03), i % 49 < 3, i % 580 < 12, 5)
})
compare('signals', 100000, makeSim, (sim, n) => {
  for (let i = 0; i < n; i++) {
    if (i % 120 === 0) {
      sim.s[profileIndex] = Math.floor(i / 2400) % 2
      for (let j = 0; j < 5; j++) {
        const t = (i / 120 + 5 * j) % 21
        sim.s[520 + j] = t < 11 ? 0 : t <= 12 ? 1 : 2
      }
    }
    sim.run(
      i % 490 < 380 ? 1 : -1,
      Math.sin(i * 0.03),
      i % 49 < 3,
      i % 580 < 12,
      i % 1200 < 600 ? 5.75 : -9.6
    )
  }
})
for (const [route, id] of [
  ['decoy', 0],
  ['escort', 1],
]) {
  const tape = [],
    subject = new Game(),
    driver = pilot(route)
  installVehicle(subject, id)
  while (!subject.completed && tape.length < 24000) {
    const input = driver(subject)
    tape.push(input)
    useControl(subject, input)
  }
  assert.ok(subject.completed)
  // Reset both systems to identical initial traffic before each replay outside the measurement.
  const all = [[], []]
  let error = 0
  for (let i = -2; i < trials; i++) {
    const pair = [new Game(), new Game(binary)]
    for (const j of i % 2 ? [1, 0] : [0, 1]) {
      const g = pair[j]
      installVehicle(g, id)
      const start = performance.now()
      for (let k = 0; k < tape.length; k++) useControl(g, tape[k])
      const cost = ((performance.now() - start) * 1000) / tape.length
      if (i >= 0) all[j].push(cost)
      assert.ok(g.completed)
      assert.equal(g.mission.route, route)
    }
    for (let k = 0; k < 1024; k++) error = Math.max(error, Math.abs(pair[0].s[k] - pair[1].s[k]))
  }
  assert.ok(error < 1e-7)
  const r = (report.results[route] = {
    ticks: tape.length,
    trials,
    maxError: error,
    js: summary(all[0]),
    wasm: summary(all[1]),
  })
  r.ratio = round(r.js.median / r.wasm.median)
  console.log(route, r.js.median, r.wasm.median, r.ratio + 'x', error)
}
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(report, null, 2) + '\n')
