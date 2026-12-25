import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { buildings, center } from '../src/world.js'
import { steelPoint, steelStack, frontage, toForecourt, steelAngle } from '../src/steel-plan.js'
import map from '../data/details.json' with { type: 'json' }
const byId = (id) => buildings.find((b) => b.id === id)
export const west = byId(466291216),
  east = byId(840263996)
const round = (x) => Math.round(1e4 * x) / 1e4
export const area = (p) =>
  Math.abs(p.slice(1).reduce((sum, [x, z], i) => sum + p[i][0] * z - x * p[i][1], 0) * 0.5)
const lengths = (p) => p.slice(1).map(([x, z], i) => round(Math.hypot(x - p[i][0], z - p[i][1])))
function measure(b) {
  const layers = steelStack(b)
  const base = layers.filter((l) => l.low === 0).reduce((sum, l) => sum + area(l.p), 0)
  const above = layers.filter((l) => l.kind === 20 || l.kind === 24)
  const floors = above.reduce((s, l) => s + Math.round((l.high - l.low) / l.floor), 0)
  assert.ok(Math.abs(area(b.p) - base) < 0.001)
  return {
    id: b.id,
    original: {
      name: b.name,
      source: b.source,
      levels: b.levels,
      height: b.h,
      footprint: round(area(b.p)),
      perimeter: lengths(b.p),
    },
    reconstructed: {
      officeAndPodiumBands: floors,
      area: round(base),
      offset: round(base - area(b.p)),
      levels: layers.map((l) => ({
        kind: l.kind,
        low: round(l.low),
        high: round(l.high),
        interval: round(l.floor),
        rows: Math.round((l.high - l.low) / l.floor),
        edges: lengths(l.p),
      })),
    },
  }
}
const crossing = map.walkways.find((u) => u[0] === 471821887)[2]
const cycle = map.walkways.find((u) => u[0] === 1528035973)[2]
let error = 0
for (let i = 0; i <= 100; i++)
  for (let j = 0; j < 50; j++) {
    const u = i - 60,
      v = j - 12
    const [x, z] = steelPoint(u, v),
      [a, b] = toForecourt(x, z)
    error = Math.max(error, Math.hypot(a - u, b - v))
  }
const combined = round(area(west.p) + area(east.p))
const data = {
  west: measure(west),
  east: measure(east),
  footprint: combined,
  projectRecord: 7280.7,
  footprintDifference: round(combined - 7280.7),
  street: {
    frontEdge: round(frontage),
    angle: round((180 * steelAngle) / Math.PI),
    stepsToWorldError: error,
    hall: steelPoint(-12).map(round),
    crossing,
    cycle,
    frontageToCentre: round(center(1838.7) - 20.7),
  },
}
console.log(JSON.stringify(data))
if (process.argv.includes('--report'))
  writeFileSync('docs/simulation/steel-study29.json', JSON.stringify(data, null, 2) + '\n')
