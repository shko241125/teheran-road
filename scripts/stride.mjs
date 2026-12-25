import { writeFileSync } from 'node:fs'
import { gait, footPose, hipHeight, upper, lower } from '../src/stride.js'

const mm = (n) => Math.round(n * 1e5) / 100
const rows = []
for (const speed of process.argv.includes('--range')
  ? [2.35, 2.4, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.35]
  : [2.35, 6.35]) {
  const g = gait(speed),
    steps = 2400
  let min = 1e8,
    max = -1e8,
    contact = -1,
    drift = 0,
    over = 0,
    knee = 0,
    peak = 0,
    travel = 0,
    samples = 0
  for (let i = 0; i < steps; i++) {
    const t = i / steps,
      hip = hipHeight(t, g.sprint, 1),
      yaw = (0.104 + 0.083 * g.sprint) * Math.cos(t * 2 * Math.PI)
    for (const s of [-1, 1]) {
      const f = footPose(g, t, s, 1, hip, yaw)
      const y = hip - 0.031 - Math.cos(f.thigh) * upper - Math.cos(f.thigh + f.knee) * lower
      const z =
        -0.081 * s * Math.sin(yaw) +
        Math.cos(yaw) * (-Math.sin(f.thigh) * upper - Math.sin(f.thigh + f.knee) * lower)
      const floor = y - 0.099 * Math.cos(f.pitch) + 0.209 * Math.sin(f.pitch)
      min = Math.min(floor, min)
      max = Math.max(floor, max)
      if (f.support) {
        contact = Math.max(contact, floor)
        drift = Math.max(drift, Math.abs(z - (f.phase - g.contact / 2) * g.stride))
        samples++
        travel += Math.abs(z - (f.phase - g.contact / 2) * g.stride)
      }
      peak = Math.max(peak, y)
      knee = Math.max(knee, Math.abs(f.knee))
      over = Math.max(over, Math.hypot(f.z, f.y) - upper - lower)
    }
  }
  rows.push({
    speed,
    samples: steps * 2,
    stance: samples,
    stride: g.stride,
    minToe: mm(min),
    maxToe: mm(max),
    maxSupportHeight: mm(contact),
    meanSlide: mm(travel / samples),
    maxSlide: mm(drift),
    anklePeak: mm(peak),
    unreachable: mm(over),
    maxKnee: Math.round((knee * 180) / Math.PI),
  })
}
console.table(rows)
if (process.argv[2])
  writeFileSync(
    process.argv[2],
    JSON.stringify(
      {
        about:
          'Sagittal IK in millimetres. Full stride at fixed speed. Phase samples, both legs. Physical reference plane through the sole, excludes the mesh detail and lateral foot roll.',
        rows,
      },
      null,
      2
    ) + '\n'
  )
