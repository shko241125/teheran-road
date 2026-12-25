import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { footPose, gait, hipHeight } from '../src/stride.js'
// Source data is kept outside the project. Record aggregate extrema only.
const folder = process.argv[2] || '.tools/pose-ref'
const subset = process.argv.includes('--holdout') ? 16 : 4
const sample = Array.from({ length: 12 }, (_, i) => {
  const name = 'RBDS' + ('00' + (i + subset)).slice(-3) + 'processed.txt'
  const table = readFileSync(resolve(folder, name), 'utf8')
    .trim()
    .split(/\r?\n/)
    .map((v) => v.trim().split(/\s+/))
  const header = table.shift()
  assert.equal(table.length, 101)
  return (column) => {
    const k = header.indexOf(column)
    assert.ok(k > 0)
    return table.map((v) => +v[k])
  }
})
const med = (a) => {
  const s = a.filter(Number.isFinite).sort((a, b) => a - b)
  const l = (s.length - 1) * 0.5
  return Number(((s[Math.floor(l)] + s[Math.ceil(l)]) * 0.5).toFixed(2))
}
const metrics = (seq) => {
  const max = Math.max(...seq),
    min = Math.min(...seq)
  return [min, max, seq.indexOf(max), seq.indexOf(min)]
}
const experiment = []
for (const v of [2.5, 3.5, 4.5]) {
  const g = gait(v)
  const simulated = Array.from({ length: 101 }, (_, i) => {
    const u = i / 100
    return footPose(g, u, 1, 1, hipHeight(u, g.sprint, 1))
  })
  const forcePhase = sample.map((get) => get('RgrfY' + Math.round(v * 10)).findLastIndex(Number.isFinite))
  const stat = (joint, abbr, dir) => {
    const traces = sample.map((get) => get('R' + joint + 'AngZ' + Math.round(v * 10)))
    const study = traces.map(metrics).filter((row) => row.every(Number.isFinite))
    const estimated = simulated.map((f) => (f[abbr] * dir * 180) / Math.PI)
    const error = traces.map(
      (row) => row.reduce((acc, x, j) => acc + Math.abs(x - estimated[j]), 0) / row.length
    )
    return {
      records: study.length,
      medianMeanAbsoluteError: med(error),
      median: study[0].map((_, i) => med(study.map((row) => row[i]))),
      game: metrics(estimated).map((v) => Number(v.toFixed(2))),
    }
  }
  experiment.push({
    speed: v,
    finalFiniteVerticalForcePhase: med(forcePhase),
    supportEnd: Number((100 * g.contact).toFixed(2)),
    hip: stat('hip', 'thigh', 1),
    knee: stat('knee', 'knee', -1),
  })
}
const report = {
  source: 'Fukuchi et al. https://doi.org/10.6084/m9.figshare.4543435.v5',
  sample:
    (subset === 4 ? 'RBDS004 through RBDS015, fitting' : 'RBDS016 through RBDS027, held out') +
    ', right side. Mean cycle per record. Median across records. Vertical force window is an approximate endpoint, not a threshold-based contact measurement.',
  format:
    '[minimum degrees, maximum degrees, peak phase %, minimum phase %]. Game thigh is measured from vertical. Its hip reference is approximate.',
  experiment,
}
console.table(
  experiment.flatMap((o) =>
    ['hip', 'knee'].map((j) => ({
      speed: o.speed,
      j,
      n: o[j].records,
      study: o[j].median.join(' '),
      game: o[j].game.join(' '),
    }))
  )
)
if (process.argv[3] && !process.argv[3].startsWith('--'))
  writeFileSync(process.argv[3], JSON.stringify(report, null, 2) + '\n')
