import { pathToFileURL } from 'node:url'
import { Game } from '../src/play.js'
import { roadView } from '../src/road-view.js'
import { readFileSync, writeFileSync } from 'node:fs'
const bin = readFileSync('src/sim.wasm')
// Compare the very same tick history with the prior step-and-hold display.
// Both receive a continuous 24 m/s path so that no game physics is inferred
// from the refresh rate of the machine running this script.
export function sampling(hz, seconds = 10) {
  const g = new Game(bin)
  g.newRun(true)
  g.resetCamera = false
  g.s.set([0, 2400, 0, 24, 0])
  const lerp = roadView(g),
    step = 1 / 60
  let frames = 0,
    acc = 0,
    old = g.z,
    shown = g.z,
    duplicates = 0,
    rawDuplicates = 0,
    rawPeak = 0,
    filteredPeak = 0,
    maxDiff = 0
  for (let n = 0; n < hz * seconds; n++) {
    acc += 1 / hz
    while (acc + 1e-12 >= step) {
      lerp.capture()
      g.s[1] -= 24 * step
      g.s[8] -= 16 * step
      acc -= step
    }
    const current = lerp.sample(acc),
      z = current.z
    if (n > hz * 0.25) {
      const vRaw = (old - g.z) * hz,
        display = (shown - z) * hz
      if (vRaw < 0.0001) rawDuplicates++
      if (display < 0.0001) duplicates++
      rawPeak = Math.max(rawPeak, Math.abs(vRaw - 24))
      filteredPeak = Math.max(filteredPeak, Math.abs(display - 24))
      maxDiff = Math.max(maxDiff, Math.abs(g.z - z))
      frames++
    }
    old = g.z
    shown = z
  }
  return { hz, frames, rawDuplicates, duplicates, rawPeak, filteredPeak, maxDiff }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const results = [30, 59.94, 60, 72, 75, 90, 120, 144, 165, 240].map((hz) => sampling(hz))
  console.table(
    results.map((r) => [
      r.hz,
      r.rawDuplicates,
      r.duplicates,
      r.rawPeak.toFixed(3),
      r.filteredPeak.toFixed(5),
    ])
  )
  if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(results, null, 2) + '\n')
}
