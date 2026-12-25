// Automated test drivers see only current positions, speeds and indicators. They operate
// discrete controls through Game.action/update/choose. They never assign game state.
import { distance, angleDelta } from '../src/driving.js'
import { center, bearing } from '../src/world.js'
import { gates, relay, stationBay, calibrationStats } from '../src/episode.js'
import { N } from '../src/sim.js'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const slot = (l) => clamp(Math.round((l - 1.92) / 3.84), 0, 3)
export function pilot(route = 'decoy', skill = 'skilled') {
  let idle = 0,
    decision = 0,
    last = 0,
    lastE = 0,
    seq = 0
  const throttle = skill === 'straight',
    novice = skill === 'casual'
  return function next(g) {
    seq++
    let gas = 1,
      turn = 0,
      boost = false,
      brake = false
    const s = g.s,
      v = s[3],
      m = g.mission
    if (g.interaction) {
      const c = g.interaction
      if (c.kind === 'choice') {
        if (++idle >= 30) {
          idle = 0
          return { route }
        }
      } else if (calibrationStats(c).valid && c.cooldown <= 0 && seq - lastE > 15) {
        lastE = seq
        return { action: true }
      }
      return {}
    }
    if (g.stage === 1 || g.stage === 2) {
      if (
        seq - lastE > 14 &&
        (!g.walk || (g.stage === 1 ? distance(g, relay) < 2.55 : distance(g, g.car) < 3.5))
      ) {
        lastE = seq
        return { action: true }
      }
      return { gas: g.walk ? 1 : 0, brake: !novice && g.walk }
    }
    if (g.stage === 4) return {}
    if (throttle) return { gas }
    const sign = g.stage === 5 ? -1 : 1
    const lane = (g.x - center(g.z)) * sign
    const slotNow = slot(lane),
      laneTarget = slot((g.lane ?? g.x - center(g.z)) * sign)
    const o = g.objective
    if (!o) return { gas }
    const toGoal = (g.z - o.z) * sign
    const goalLane = slot((o.x - center(o.z)) * sign)
    const final = g.stage === 3 && o.z === 56
    let goalWeight = toGoal < Math.max(74, v * 2.8) ? 6 : toGoal < 142 ? 2.5 : 0.55
    if (final) goalWeight = 0.05
    const front = [Infinity, Infinity, Infinity, Infinity],
      rear = [Infinity, Infinity, Infinity, Infinity]
    const speed = [0, 0, 0, 0]
    for (let i = 0; i < N; i++) {
      const j = 8 + i * 4,
        offset = s[j + 2] * sign
      if (offset < 0 || (g.bus && i % 8 === 3)) continue
      const ix = slot(offset),
        gap = sign * (g.z - s[j])
      if (gap >= 0 && front[ix] > gap) {
        front[ix] = gap
        speed[ix] = s[j + 3]
      }
      if (gap < 0) rear[ix] = Math.min(rear[ix], -gap)
    }
    let needBoost = false
    if (g.bus) {
      const follow = clamp(19 + (m.gap - 38) * -0.6, 5, 25)
      if (v > follow + 1.5) {
        gas = 0
        brake = v > follow + 3
      }
      if (g.z < 78) {
        gas = 1
        brake = false
      }
    }
    if (g.stage === 0 && m.next === 5 && toGoal < 60 && v > Math.max(6, Math.sqrt(17 * toGoal))) {
      gas = 0
      brake = true
    }
    if (g.stage === 3 && !g.bus && m.gap < 25 && front[slotNow] > 38) needBoost = true
    if (g.stage === 5 && front[slotNow] > 86 && toGoal > 75) needBoost = true
    if (g.stage === 0 && g.charge >= 85 && front[slotNow] > 88 && !m.coast) needBoost = true
    if (g.charge >= 40 && g.boostTime <= 0 && needBoost && !brake && !novice) boost = true
    decision--
    let desired = laneTarget
    if (decision <= 0 && v > 4.5 && !brake) {
      if (novice) {
        if (toGoal < 133 && !final) desired = goalLane
        else if (front[laneTarget] < 30) desired = laneTarget > 1 ? laneTarget - 1 : laneTarget + 1
      } else {
        let high = -Infinity
        for (let i = 0; i < 4; i++) {
          const gap = front[i],
            ttc = gap / Math.max(1, v - speed[i])
          const conflict = gap < 12 || rear[i] < 8
          const urgency = front[laneTarget] < Math.max(16, (v - speed[laneTarget]) * 1.12)
          const risk = conflict && i !== laneTarget ? 25 : ttc < 1.3 && gap < 75 ? 7 : ttc < 2.3 ? 3 : 0
          const move = Math.abs(i - laneTarget)
          const score =
            Math.min(gap, 120) * 0.027 -
            risk -
            move * (urgency ? 1.76 : 0.76) -
            Math.abs(goalLane - i) * goalWeight +
            (i === laneTarget ? 0.42 : 0)
          if (score > high) {
            high = score
            desired = i
          }
        }
      }
      if (laneTarget !== desired) {
        turn = Math.sign(desired - laneTarget)
        if (g.stage === 3 && g.bus && front[laneTarget] > 28 && toGoal > 115 && laneTarget !== 3) turn = 0
        decision = novice ? 31 : 14
        last = turn
      }
    }
    return { gas, turn, brake, boost }
  }
}
export function useControl(g, input) {
  if (input.action) g.action()
  if (input.route) g.choose(input.route)
  g.update(input)
}
