// Keep the three original runs, including individual outliers. Pick each
// median by first usable frame, never by combining mismatched samples.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = (key) => JSON.parse(readFileSync('docs/simulation/' + key + '.json'))
const drive = [...read('start-normal31'), ...read('start-slow31').filter((r) => r.kind.startsWith('slow'))]
const photo = read('photo-time31').filter((r) => r.case === 'time')
const boarding = read('boarding31').filter((r) => r.case === 'board')
const table = {}
for (const [key, rows] of [
  ['ride', drive.filter((r) => r.kind === 'slow')],
  ['lite', drive.filter((r) => r.kind === 'slow-lite')],
  ['quick', drive.filter((r) => r.kind === 'mobile')],
  ['board', boarding.filter((r) => r.slow)],
  ['fastBoard', boarding.filter((r) => !r.slow)],
  ['photo', photo.filter((r) => r.slow)],
  ['fastPhoto', photo.filter((r) => !r.slow)],
]) {
  table[key] = [true, false].map((previous) => {
    const samples = rows
      .filter((r) => (r.reference30 ?? r.previous) === previous)
      .sort((a, b) => a.run - b.run)
    assert.deepEqual(
      samples.map((r) => r.run),
      [0, 1, 2]
    )
    const trials = samples.map((r) => {
      if (r.case === 'board') {
        const active = r.tap - r.pressed
        const received = Math.max(0, r.files.find((f) => f[0].startsWith('crew-kit-'))[2] - r.pressed)
        assert.ok(active >= received && r.pressed >= r.active)
        return { active, download: [0, received], display: [received, active], fromLaunch: r.tap }
      }
      const m = Array.isArray(r.marks) ? Object.fromEntries(r.marks) : r.marks
      const body = m['body-used'] ? [m['body-start'], m['body-ready']] : [m.traffic, m.vehicle]
      const assembly = [m['nightline-2'], m['nightline-4']]
      const display = [m['nightline-4'], r.active]
      const files =
        r.files ??
        r.requests
          .filter((q) => q.start < r.active && q.path.endsWith('.js'))
          .map((q) => [q.path, q.start, q.finish, q.transferred])
      const download = [Math.min(...files.map((f) => f[1])), Math.max(...files.map((f) => f[2]))]
      for (const [from, to] of [body, assembly, display, download]) {
        assert.ok(
          from > 0 && to >= from && r.active >= to,
          key + ' ' + JSON.stringify([from, to, r.active])
        )
      }
      return { active: r.active, body, assembly, display, download, files: files.length }
    })
    const middle = [...trials].sort((a, b) => a.active - b.active)[1]
    return { middle: trials.indexOf(middle), trials }
  })
}
writeFileSync('gallery/v31/departures.js', 'const departures = ' + JSON.stringify(table, null, 2) + '\n')
