import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
const source = JSON.parse(readFileSync(process.argv[2] || 'docs/simulation/signal-views25.json', 'utf8'))
const target = 'gallery/v25'
mkdirSync(target, { recursive: true })
const data = source.map(({ case: c, pair }) => {
  const frames = c.shots.map(([stem, t]) => {
    for (const { photos } of pair) {
      const next = photos.find((r) => r.tick === t)
      assert.equal(next.stem.endsWith('-' + stem), true)
      copyFileSync('docs/screens/' + next.stem + '.jpg', target + '/' + next.stem + '.jpg')
    }
    return [t, stem]
  })
  const nearest = (r) => +r.toFixed(4)
  const logs = pair.map(({ rows }) =>
    rows.map(([tick, x, z, speed, delta, steer, main, side, hits, hold]) => [
      nearest(speed),
      nearest(Math.abs(delta)),
      main,
      hits,
      hold,
    ])
  )
  assert.equal(logs[0].length, logs[1].length)
  return { start: c.start, every: c.every, frames, logs }
})
writeFileSync(target + '/runs.js', 'const runs=' + JSON.stringify(data) + '\n')
console.log(data.map((d) => [d.frames.length, d.logs[0].length]))
