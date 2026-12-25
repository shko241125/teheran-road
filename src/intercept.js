import { N, clamp, stepTime as dt } from './sim.js'
import { center } from './world.js'

// The retriever has only local observations. It cannot predict future player inputs.
export function chooseStart(g, p) {
  const goal = p.x - center(p.z)
  let best = -Infinity,
    lane = 13.44
  for (let k = 0; k < 4; k++) {
    const l = 1.92 + 3.84 * k
    let closest = 29
    for (let j = 8; j < 8 + 4 * N; j += 4) {
      if (Math.abs(l - g.s[j + 2]) < 1.8) closest = Math.min(closest, Math.abs(p.z - g.s[j]))
    }
    const score = Math.min(closest, 14) * 2 - Math.abs(goal - l)
    if (score > best) {
      best = score
      lane = l
    }
  }
  p.x = center(p.z) + lane
  p.follow = lane
  p.signal = 0
  p.hold = 0
  p.braking = false
  p.ahead = new Float64Array(4)
  p.behind = new Float64Array(4)
  p.speeds = new Float64Array(4)
}
export function trafficAhead(g, p, tx, tz) {
  const s = g.s
  p.hold -= dt
  p.braking = false
  const lateral = p.x - center(p.z)
  let lane = clamp(Math.round((lateral - 1.92) / 3.84), 0, 3)
  const ahead = p.ahead,
    behind = p.behind,
    speeds = p.speeds
  ahead.fill(151)
  behind.fill(151)
  speeds.fill(18)
  for (let j = 8; j < 8 + 4 * N; j += 4) {
    const d = p.z - s[j]
    if (d < -24 || d > 132 || s[j + 2] < 0) continue
    const k = ((j - 8) / 4) % 8
    if (d >= 0 && d < ahead[k]) {
      ahead[k] = d
      speeds[k] = s[j + 3]
    }
    if (d < 0 && -d < behind[k]) behind[k] = -d
  }
  const target = tx - center(tz)
  const free = (lane) => ahead[lane] - Math.max(0, p.v - speeds[lane]) * 1.32
  const front = free(lane)
  const near = front < 10 || ahead[lane] < Math.min(15, p.v + 4)
  // Choose an adjacent gap and finish the move before turning back.
  if (p.hold <= 0 || (near && Math.abs(lateral - p.follow) < 1)) {
    const wanted = clamp(Math.round((target - 1.92) / 3.84), 0, 3)
    let best = lane,
      value = -Infinity
    for (let k = Math.max(0, lane - 1); k <= Math.min(3, lane + 1); k++) {
      if (k !== lane && (behind[k] < 9 || ahead[k] < 8)) continue
      const cost = free(k)
      const score = Math.min(18, cost) * 0.93 - Math.abs(k - wanted) * 4.3 + (k === lane ? 1.55 : 0)
      if (score > value) {
        value = score
        best = k
      }
    }
    p.follow = 1.92 + 3.84 * best
    p.hold = best === lane ? 0.095 : 0.51
  }
  let chosen = p.follow
  let cap = Infinity
  for (let k = 0; k < 4; k++) {
    const dx = Math.abs(1.92 + 3.84 * k - lateral)
    const diff = chosen - lateral
    if (dx > 2.19) continue
    const d = ahead[k] - 5.3,
      closing = Math.max(0, p.v - speeds[k])
    const bypassing = Math.abs(diff) > 1.4
    const slowing = d < closing * (bypassing ? 0.32 : 0.66) + 1.5
    if (slowing) cap = Math.min(cap, speeds[k] + Math.max(0, d) * 0.84)
  }
  if (Math.abs(chosen - target) < 2.03 && !near) chosen = target
  const delta = chosen - lateral
  p.signal = Math.abs(delta) > 1.25 ? Math.sign(delta) : 0
  const turn = clamp(p.v * 0.39 + 4.22, 6.6, 19.6)
  const frontZ = Math.max(tz, p.z - turn)
  return { tx: center(frontZ) + chosen, tz: frontZ, cap }
}
export function protectTraffic(g, p, x, z) {
  // Leave the same bumper clearance for a stopped or turning player. At low
  // speed the pursuer must not pivot through the car when its target changes.
  const car = g.activeCar
  if (Math.abs(x - car.x) < 1.988 && Math.abs(car.z - z) < 4.71) {
    const side = x - car.x
    if (Math.abs(side) > 1.63) {
      x = car.x + Math.sign(side) * 2.007
    } else {
      z = car.z + Math.sign(p.z - car.z || 1) * 4.725
      p.v = Math.min(p.v, Math.max(0, g.s[3]))
      p.braking = true
    }
  }
  const s = g.s,
    offset = x - center(z),
    travel = p.z - z
  for (let j = 8; j < 8 + N * 4; j += 4) {
    const ahead = p.z - s[j]
    if (Math.abs(ahead) > 7.5 || Math.abs(s[j + 2] - offset) > 2.04) continue
    const margin = 4.68
    if (ahead >= margin + travel || ahead <= -margin + travel) {
      // Behind the retriever the traffic stream anticipates its braking.
      if (ahead < 0 && Math.abs(offset - s[j + 2]) < 1.94 && s[j + 1] < 0)
        s[j + 3] = Math.min(s[j + 3], Math.max(0, p.v + (-ahead - margin) * 0.92))
      continue
    }
    const close = offset - s[j + 2]
    if (Math.abs(close) > 1.6 || Math.abs(p.x - center(p.z) - s[j + 2]) > 2.04) {
      x += Math.sign(close || 1) * (2.057 - Math.abs(close))
    } else if (ahead > 0) {
      z = s[j] + margin
      p.v = Math.min(p.v, s[j + 3])
      p.braking = true
    } else {
      s[j] = z + margin
      s[j + 3] = Math.min(s[j + 3], p.v)
    }
  }
  return [x, z]
}
