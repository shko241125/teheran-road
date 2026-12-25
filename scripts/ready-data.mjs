// Compact measured times for the player-facing comparison. No network
// fetch is needed, so the copy in the offline gallery works as well.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
const output = {}
for (const [p, protocol] of [
  ['h2', 'h2'],
  ['h1', 'http/1.1'],
]) {
  const profiles = (output[p] = {})
  for (const [key, rate, kind] of [
    ['busy', 'slow', 'slow'],
    ['light', 'slow', 'slow-lite'],
    ['quick', 'fast', 'mobile'],
  ]) {
    const source = 'docs/simulation/start-' + p + rate + '37.json'
    const rows = JSON.parse(readFileSync(source, 'utf8')).filter((r) => r.kind === kind)
    assert.equal(rows.length, 6)
    profiles[key] = [true, false].map((prior) =>
      rows
        .filter((r) => r.reference36 === prior)
        .map((r) => {
          assert.ok(r.protocol === protocol && !r.cached)
          const { active, fcp, critical } = r
          const stamps = Object.fromEntries(r.marks)
          const done = (prefix) => r.requests.find((q) => q.path.startsWith(prefix)).finish
          const engine = done('engine-')
          const driver = done('device-')
          const vehicle = stamps['body-ready']
          const city = stamps['town-ready']
          const geometry = stamps['body-start']
          const released = stamps['lane-two'] ?? 0
          const game = done('game.js')
          assert.ok(engine > 0 && driver > 0 && vehicle > 0 && city > 0 && geometry > 0 && game > 0)
          assert.ok(Math.max(engine, driver, vehicle, city, game) < active)
          assert.ok(prior ? !released : released > 0)
          return {
            run: r.run + 1,
            active,
            fcp,
            critical,
            engine,
            geometry,
            vehicle,
            city,
            driver,
            game,
            released,
          }
        })
    )
  }
}
writeFileSync('gallery/v37/measure.js', 'const timingSamples = ' + JSON.stringify(output, null, 2) + '\n')
