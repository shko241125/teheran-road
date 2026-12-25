import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const records = ['slow', 'normal'].map((name) => {
  const all = JSON.parse(readFileSync('docs/simulation/start-' + name + '35.json'))
  const kind = name === 'slow' ? 'slow' : 'mobile'
  const med = (old) => {
    const samples = all
      .filter((r) => r.kind === kind && !r.cached && r.reference34 === old)
      .map((r) => r.active)
      .sort((x, y) => x - y)
    assert.equal(samples.length, 3)
    return samples[1]
  }
  return { old: med(true), latest: med(false), runs: 3 }
})
writeFileSync(
  'gallery/v35/times.js',
  '// Regenerate with node scripts/ride-timing.mjs\nconst starts=' + JSON.stringify(records, null, 2) + '\n'
)
