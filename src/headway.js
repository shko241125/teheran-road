import { N, clamp } from './sim.js'
import { line } from './junctions.js'
import { stationBay } from './episode.js'
import { bearing, angleDelta } from './world.js'

// Estimate a comfortable closing speed for one lane. The powertrain still
// provides all acceleration. A sudden cut-in can exceed the available brake
// force, leaving collision resolution and the driver's emergency brake active.
export function headway(g, west, lateral, gas) {
  const s = g.s,
    v = s[3],
    envelope = g.vehicle.envelope
  g.followBrake = false
  if (v < 0 || gas < 0 || Math.abs(lateral) > 16.5 || lateral * west < 0.3) return gas
  const yaw = angleDelta(bearing(s[1]) + (west < 0 ? Math.PI : 0), s[2])
  if (Math.abs(yaw) > 0.37) return gas
  const horizon = Math.max(22, 14 + v * 0.55 + (v * v) / 15)
  const target = g.lane ?? lateral
  let limit = Infinity
  // Free drive has ordinary red phases. The assist observes the stop line
  // instead of driving into cross traffic when the lead lane is empty.
  if (g.stage === 4 && g.steeringAssist && Math.abs(yaw) < 0.21) {
    for (const j of g.traffic.items) {
      if (!j.main) continue
      const distance = (g.z - j.k) * west - line(j.k) - 0.65
      if (distance < -0.2 || distance > horizon) continue
      // Once committed to braking on amber, don't reinterpret the last
      // 85 cm as permission to accelerate with the car nearly stationary.
      if (g.stopPlan !== j && j.main === 1 && distance < (v * v) / 24 + 0.85) continue
      g.stopPlan = j
      const room = Math.max(0, distance - 0.12)
      const speed = Math.min(room * 1.29, Math.sqrt(21.4 * room + 4) - 2)
      if (speed < limit) limit = speed
      if (speed < v + 1.2 || room < 4) g.signalHold = j.name
    }
  }
  const merging = g.stage === 0 && g.arrivalLimit != null
  const left = merging ? g.z - stationBay.z : 0
  for (let i = 0; i < N; i++) {
    if (((g.bus || g.stage === 6) && i % 8 === 3) || (g.stage === 7 && i % 8 >= 5)) continue
    const j = 8 + 4 * i,
      gap = west * (s[1] - s[j])
    if (gap <= 0 || gap > horizon || west * s[j + 1] > 0) continue
    const lane = s[j + 2]
    // The upcoming kerb merge crosses up to three streams. Look past
    // the immediate target lane while there is still distance to brake.
    const approachLane = merging && gap < left + 6 && lane > lateral + 0.5 && lane < 14.1
    const crossing = approachLane || Math.abs(target - lane) < 1.85
    if (Math.abs(lateral - lane) > envelope[3] + 0.22 && !crossing) continue
    const lead = s[j + 3]
    if (!crossing && Math.abs(target - lane) > 2.9 && gap > envelope[4] + Math.max(2, (v - lead) * 0.49))
      continue
    // Allow space for the bumpers and some reaction time. A linear
    // response close to the target removes the hard on/off cycle.
    const room = gap - envelope[4] - 1.08 - 0.24 * lead
    const safe = lead + Math.min(room * 1.17, Math.sqrt(15.8 * Math.max(0, room) + 9) - 3)
    limit = Math.min(limit, Math.max(0, safe))
  }
  if (!Number.isFinite(limit)) return gas
  const acceleration = (limit - v) * 4.9
  const drag = 0.8 + g.vehicle.resistance * v * v
  const force = acceleration + drag
  g.followBrake = acceleration < -2.6 || (limit < 0.42 && v < 0.52)
  if (v < 0.04 && limit < 0.038) return 0
  // Air resistance already supplies part of the deceleration at speed.
  // Reserve harder braking for a manual emergency stop.
  const brake = clamp((15.4 - drag) / 19, 0.06, 0.79)
  return Math.min(gas, force >= 0 ? force / g.vehicle.sprint : clamp(force / 19, -brake, 0))
}
