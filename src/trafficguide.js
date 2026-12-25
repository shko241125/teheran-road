import { center } from './world.js'
import { clamp, N } from './sim.js'
import { screens } from './episode.js'

// Crossing a scanner in either illuminated lane is valid. Once its approaches
// are visible, point through the less congested lane. Vehicles retain their paths.
export function recommendOpening(g) {
  const m = g.mission,
    gate = screens[m.mark]
  if (!gate || g.walk) {
    m.opening = null
    return
  }
  if (m.opening?.gate === gate) return
  m.opening = null
  const d = g.z - gate.z
  if (d < 0 || d > 178) return
  const s = g.s,
    offset = g.lane ?? g.x - center(g.z)
  const v = Math.max(0, s[3]),
    acc = g.boostTime > 0 ? 17 : v > 35 ? 2.2 : 6.7
  const eta = Math.max(d / g.vehicle.top, (Math.sqrt(v * v + 2 * acc * d) - v) / acc)
  const first = gate.lane - 1.92,
    second = gate.lane + 1.92
  function risk(lane) {
    const moves = Math.abs(offset - lane) / 3.84
    const entry = Math.min(eta, Math.max(0, moves - 0.51) * 0.54)
    let penalty = 0.076 * moves
    for (let j = 8; j < 8 + 4 * N; j += 4) {
      if (Math.abs(lane - s[j + 2]) > 1.83) continue
      const gap = g.z - s[j],
        speed = s[j + 3]
      if (gap < -9 || gap > d + 43) continue
      const onEntry = gap + entry * (speed - v) - acc * entry * entry * 0.5
      const beyond = gap + speed * eta - d
      if (onEntry < -8) continue
      const clearance = Math.min(onEntry, beyond)
      // A car in our path before the gantry is costlier than one past it.
      penalty +=
        clearance <= 0 ? 3 + clamp(-clearance / 38, 0, 1) : 3 * clamp(1 - clearance / 34, 0, 1) ** 2
      if (onEntry < 10) penalty += 1.15
    }
    return penalty
  }
  const a = risk(first),
    b = risk(second)
  const lane = a <= b ? first : second
  m.opening = {
    gate,
    lane,
    z: gate.z,
    x: center(gate.z) + lane,
    a: gate.a,
    r: 1.9,
    danger: Math.min(a, b) > 2.6,
  }
}

// Time to the back bumper in each of four lanes, accounting for closing
// speed and acceleration. Empty road behind the player is not a hazard.
export function laneAdvice(g, sign, current, goal, toGoal, gateLane) {
  const v = Math.max(0, g.s[3]),
    s = g.s
  const acc = g.boostTime > 0 ? 17 : clamp(g.vehicle.sprint - 0.8 - g.vehicle.resistance * v * v, 0.12, 10)
  const window = 1.63
  const gap = [1e4, 1e4, 1e4, 1e4],
    rear = [1e4, 1e4, 1e4, 1e4],
    ttc = [60, 60, 60, 60]
  for (let i = 0; i < N; i++) {
    const j = 8 + 4 * i
    if (s[j + 2] * sign < 0 || (g.bus && i % 8 === 3)) continue
    const d = (g.z - s[j]) * sign
    if (d > 177 || d < -29) continue
    const k = i % 4,
      dv = v - s[j + 3]
    if (d < 0) {
      rear[k] = Math.min(rear[k], -d + Math.min(0, dv) * 0.52)
      continue
    }
    if (d >= gap[k]) continue
    gap[k] = d
    ttc[k] = (Math.sqrt(dv * dv + 2 * acc * Math.max(0.01, d - 5.38)) - dv) / acc
  }
  const at = clamp(Math.round((current - 1.92) / 3.84), 0, 3)
  const want = goal === null ? at : clamp(Math.round((goal - 1.92) / 3.84), 0, 3)
  const hazard = ttc[at] < window || gap[at] < 9
  const adjacent = (sign) => at + sign
  const clear = (k, t = 1.31) => k >= 0 && k < 4 && ttc[k] > t && rear[k] > 5.95 && gap[k] > 8.9
  let avoid = 0
  const intent = Math.sign(want - at)
  if (hazard) {
    let high = -Infinity
    for (const d of [-1, 1]) {
      const k = adjacent(d)
      if (!clear(k, Math.min(window, ttc[at] + 0.29))) continue
      // Keep both legal lanes available. Inside the last approach a
      // speculative pass outside the arch costs a second lane change.
      if (gateLane != null && toGoal < 170) {
        const next = Math.abs(gateLane - current - d * 3.84)
        if (next > 3.6 && next > Math.abs(gateLane - current)) continue
      }
      const score = Math.min(ttc[k], 4) * 0.584 + (d === intent ? 2.73 : 0) + Math.min(90, gap[k]) * 0.006
      if (score > high) {
        avoid = d
        high = score
      }
    }
  }
  const entering = adjacent(intent)
  const wait = intent !== 0 && !clear(entering, toGoal < 36 ? 0.946 : gateLane != null ? 1.12 : 1.51)
  const brake = hazard && !avoid && ttc[at] < 1.16 && v > 12
  const boost = !hazard && !wait && (!intent || toGoal > 214) && ttc[at] > 2.23 && gap[at] > 47
  return { avoid, wait, brake, boost, ttc: ttc[at], urgent: hazard }
}
