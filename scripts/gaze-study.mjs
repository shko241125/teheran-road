// Reproducible design-surface and animation checks. Can also read a prior
// checkout's src/ modules without importing its game or browser runtime.
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { facialMeasurements } from './measure-head.mjs'
import { fixationTarget } from '../src/look-at.js'

async function measure(base) {
  const load = (file) => import(pathToFileURL(resolve(base, 'src', file)).href)
  const curve = await load('cranium.js'),
    eyes = await load('eye-motion.js')
  const { values } = facialMeasurements(curve, eyes)
  const samples = []
  for (const side of [-1, 1]) {
    const radius = (h) => curve.skinPoint((side * Math.PI) / 2, h)[0] * side * 1000
    const widths = [],
      steps = [],
      gains = []
    for (let h = 817; h <= 1115; h += 12) {
      const step = radius(h + 6) - radius(h - 6)
      widths.push(+radius(h).toFixed(4))
      if (steps.length) gains.push(step - steps.at(-1))
      steps.push(step)
    }
    samples.push({ side, halfWidthMM: widths, maximumStepGainMM: Math.max(...gains) })
  }
  return { values, samples }
}
function motion() {
  const t = fixationTarget()
  t.aim(1, -1)
  const records = []
  for (let i = 0; i <= 120; i++) {
    const frame = t.tick(i === 0 ? 0 : 1 / 120)
    if ([0, 1, 2, 3, 4, 6, 8, 10, 12, 15, 18, 24, 36, 48, 60, 90, 120].includes(i))
      records.push({
        ms: +(i / 0.12).toFixed(2),
        horizontal: +frame.look.toFixed(6),
        vertical: +frame.down.toFixed(6),
        yawDeg: +((frame.yaw * 180) / Math.PI).toFixed(5),
        pitchDeg: +((frame.pitch * 180) / Math.PI).toFixed(5),
      })
  }
  return records
}
const reference = process.argv.find((x) => x.startsWith('--baseline='))?.slice(11)
const report = {
  sampling:
    'Model-space millimetres at the outer jaw. 25 rows on each side at twelve drawing-unit intervals from 817 through 1105. Step gain is the change of signed half-width difference between adjacent intervals.',
  ...(reference ? { baseline: await measure(reference) } : {}),
  current: await measure('.'),
  target:
    'Controller output when aiming at (1, -1) from rest. The idle posture and natural blink are not included.',
  aim: motion(),
}
console.log(JSON.stringify(report, null, 2))
if (process.argv.includes('--report'))
  writeFileSync('docs/simulation/gaze-geometry38.json', JSON.stringify(report, null, 2) + '\n')
