import { stationBay } from './episode.js'
import { angleDelta, bearing, center } from './world.js'
import { clamp, stepTime as dt } from './sim.js'
const finish = bearing(stationBay.z)
const slope = Math.tan(finish)
const offset = (x, distance) => x - stationBay.x + slope * distance
// A cubic Hermite merge begins at the current wheel heading, then runs
// parallel to the kerb. Parameterise by distance, not by a countdown. If
// the driver or a lead vehicle brakes, the lateral motion stops as well.
function join(g, left) {
  return { length: left, from: offset(g.x, left), tangent: Math.tan(g.a) - slope }
}
function path(track, left) {
  const { length: L, from, tangent } = track
  const u = clamp(left / L, 0, 1)
  return u * u * ((3 - 2 * u) * from + (1 - u) * L * tangent)
}
export function approach(g, input) {
  const left = g.z - stationBay.z
  const lane = g.x - center(g.z)
  if (
    left > 174 ||
    left <= 0 ||
    Math.abs(lane) > 16.75 ||
    Math.abs(angleDelta(g.a, finish)) > 0.61 ||
    input.gas < 0 ||
    g.s[3] < 0
  ) {
    g.docking = null
    return input
  }
  const s = g.s,
    v = s[3]
  if (left < 105 && !g.mission.coast) {
    g.mission.coast = true
    g.notify('선릉역 진입  ·  오른쪽에서 제동하면 추가 충전')
  }
  g.boostTime = 0
  // Leave room even when approaching at the end of a boost.
  g.arrivalLimit = Math.sqrt(2 * (5.2 * left + 9.5 * Math.max(0, left - 21))) - 5.2 * dt * 0.48
  if (left > 76 || (!g.docking && v < 0.16 && left > 8)) return { ...input, boost: false }
  const lateral = offset(g.x, left)
  let track = g.docking
  if (!track || left > track.length + 0.02 || Math.abs(lateral - path(track, left)) > 0.18) {
    track = g.docking = join(g, left)
  }
  const d = Math.min(left, Math.max(0.002, v * dt * Math.cos(g.a)))
  const nx = path(track, left - d)
  const course = Math.atan(slope + (nx - lateral) / d)
  const delta = angleDelta(g.a, course)
  const heading = clamp(delta, -0.013, 0.013)
  s[2] += heading
  g.lane = lane + path(track, Math.max(0, left - Math.max(v * 0.5, 4))) - lateral
  g.parkingTurn = clamp(Math.atan((2.68 * heading * 60) / Math.max(1, v)) / 0.38, -1, 1)
  // A driver can stop before the bay. The last few metres operate as the
  // station's parking assist and roll to an exact stop even on held gas.
  const crawl = left < 8
  g.arrivalLimit = Math.min(left / (dt * Math.max(0.78, Math.cos(s[2]))), Math.max(0.058, g.arrivalLimit))
  return { gas: crawl ? 1 : input.gas || 0, brake: !crawl && !!input.brake, guided: true }
}
export function atBay(g) {
  const d = g.z - stationBay.z
  return d <= 0.0011 && d >= -0.95 && Math.abs(g.x - center(g.z)) < 20
}
export function halt(g) {
  const close = Math.abs(g.x - stationBay.x) < 0.04
  g.s.set([close ? stationBay.x : g.x, stationBay.z, close ? finish : g.a, 0, 0])
  g.boostTime = 0
  g.docking = null
  g.arrivalLimit = null
  g.parkingTurn = 0
  g.lane = null
  g.hit = 0
  g.stun = 0.65
}
