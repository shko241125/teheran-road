// Extract actual median runs, retaining their original phase timestamps.
// The remaining two samples can also be inspected in the local journal.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const json = (name) => JSON.parse(readFileSync('docs/simulation/start-' + name + '.json'))
const all = [...json('normal22'), ...json('slow22').filter((row) => row.kind.startsWith('slow'))]
const data = {}
for (const kind of ['mobile', 'slow', 'slow-lite', 'desktop', 'offline']) {
  data[kind] = [true, false].map((before) => {
    const runs = all
      .filter((row) => row.kind === kind && row.reference21 === before)
      .sort((a, b) => a.run - b.run)
    assert.equal(runs.length, 3)
    const trials = runs.map((row) => {
      const m = Object.fromEntries(row.marks)
      const stops = [m['nightline-2'], m['nightline-3'], m['nightline-4'], row.active]
      assert.ok(stops.every((s, j) => s > (stops[j - 1] || 0)))
      const initial = row.requests
        .filter((q) => q.path.endsWith('.js') && q.start < row.active)
        .reduce((sum, r) => sum + r.transferred, 0)
      return { stops, total: row.active, kib: Math.round((initial + row.net.transferred) / 1024) }
    })
    const median = [...trials].sort((a, b) => a.total - b.total)[1]
    return { index: trials.indexOf(median), trials }
  })
}
writeFileSync('gallery/v22/timings.js', 'const results = ' + JSON.stringify(data, null, 2) + '\n')
