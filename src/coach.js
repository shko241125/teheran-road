import { laneAdvice } from './trafficguide.js'
import { center, bearing } from './world.js'
import { angleDelta, distance, laneAt } from './driving.js'
import { stationBay, finishLine } from './episode.js'
// Hints are based on the requested lane as well as the current car position.
// A line of three quick taps should never produce a fourth suggestion in transit.
export function guidance(g, touch) {
  if (g.interaction || g.stage === 9) return null
  if (g.stage === 8) return g.stories.paperCoach(g, touch)
  if (g.stage === 7) return g.stories.echoCoach(g, touch)
  if (g.stage === 6) return g.stories.instructions(g, touch)
  const use = touch ? '버튼' : 'E'
  const gas = touch ? '↑' : 'W'
  if (g.stage === 1 && !g.walk) return { code: 'KeyE', msg: touch ? '하차 버튼' : 'E로 하차' }
  if (g.walk) {
    if (g.stage === 1 || g.stage === 2) {
      const ready = distance(g, g.objective) < (g.stage === 1 ? 3.15 : 4.8)
      if (ready)
        return {
          code: 'KeyE',
          msg: touch
            ? g.stage === 1
              ? '조율 시작'
              : '탑승'
            : use + '로 ' + (g.stage === 1 ? '조율' : '탑승'),
        }
      const yaw = angleDelta(g.a, Math.atan2(g.objective.x - g.x, g.z - g.objective.z))
      if (Math.abs(yaw) > 0.46)
        return { code: yaw > 0 ? 'KeyD' : 'KeyA', msg: yaw > 0 ? '오른쪽으로 회전' : '왼쪽으로 회전' }
      return { code: 'KeyW', msg: gas + ' 누르기' }
    }
    return null
  }
  if (![0, 3, 5].includes(g.stage)) return null
  const m = g.mission,
    o = g.objective
  if (!o) return null
  const sign = g.stage === 5 ? -1 : 1
  const heading = bearing(g.z) + (sign === 1 ? 0 : Math.PI)
  if (Math.abs(angleDelta(g.a, heading)) > 0.42 || Math.abs(g.x - center(g.z)) > 16.6) return null
  const dist = (g.z - o.z) * sign,
    v = g.s[3]
  const slow = (msg) => ({ code: 'Space', msg: touch ? msg : 'Space ' + msg, urgency: true })
  if (o === stationBay && dist < 54 && v > 6) return slow('정차')
  if (g.bus && m.gap > 72 && g.z > 80 && v > 16) return slow('셔틀 대기')
  if (!g.steeringAssist || v < 4.1 || g.stun > 0) return null
  const trial = g.stage === 5
  const near = o !== finishLine && dist > 5 && dist < (trial ? 195 : Math.min(215, Math.max(157, 4 * v)))
  // While steering into a bend the wheels follow the old tangent briefly.
  // Project that tangent over 16 metres (0.4 s at 144 km/h), so the
  // preferred lane is still inside the arch as the front axle crosses.
  const drift = trial ? center(o.z) - center(o.z - 16) + Math.tan(bearing(o.z - 16)) * 16 : 0
  const desired = sign * (o.x - center(o.z)) - drift,
    lane = sign * (g.lane ?? laneAt(g.x - center(g.z)))
  const tolerance = o.gate ? 2.4 : g.chaser ? 3.9 : o === stationBay ? 3.8 : g.stage === 5 ? 3.6 : 3
  const aim = near && Math.abs(desired - lane) > tolerance
  const tip = laneAdvice(g, sign, lane, aim ? desired : null, dist, trial ? desired : null)
  const returning = Math.abs(lane - (g.x - center(g.z)) * sign) > 2.04
  const inverse = (d) => g.lastShift === -d && g.physicsTime - g.shiftAt < 0.89
  if (tip.avoid && (!returning || tip.ttc < 1.02) && (!inverse(tip.avoid) || tip.ttc < 0.981)) {
    const right = tip.avoid === 1
    if (!aim || right !== desired > lane)
      return {
        code: right ? 'KeyD' : 'KeyA',
        msg: (right ? '→ ' : '← ') + (touch ? '' : right ? 'D ' : 'A ') + '앞차 피하기',
        urgency: true,
      }
  }
  // Braking releases lane assist. A fast brake hint midway through an
  // accepted move would cancel the shift. Keep emergency stops available.
  if (tip.brake && (!trial || (!returning && (!aim || tip.wait)) || tip.ttc < 0.68))
    return slow('앞차 감속')
  if (g.chaser && m.gap < 19 && g.charge >= 40 && g.boostTime <= 0 && tip.boost) {
    return { code: 'ShiftLeft', msg: touch ? '번개로 부스트' : 'Shift 부스트', urgency: true }
  }
  if (!aim || tip.wait || (inverse(Math.sign(desired - lane)) && dist > v * 0.98)) return null
  const turn = desired > lane ? 1 : -1
  let n = 1
  while (Math.abs(desired - (lane + n * turn * 3.84)) > tolerance && n < 7) n++
  const key = turn > 0 ? 'D' : 'A'
  return {
    code: 'Key' + key,
    msg: (turn > 0 ? '→ ' : '← ') + (touch ? '' : key + ' ') + '짧게 ' + n + '번',
  }
}
