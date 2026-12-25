import { clamp } from './sim.js'

// x grows to screen right, y toward the top. Projection to the unit
// disc also handles a captured finger that slides outside the outline.
const zone = (x, dead, full) => Math.sign(x) * clamp((Math.abs(x) - dead) / (full - dead), 0, 1)
export function thumbVector(x, y) {
  const radius = Math.hypot(x, y)
  const scale = 1 / Math.max(1, radius)
  x *= scale
  y *= scale
  const power = zone(radius, 0.14, 0.89)
  // Power, steering and throttle share the same neutral disc. Ramp
  // smoothly into the existing axis response at 16 percent travel.
  const edge = clamp((radius - 0.14) / 0.02, 0, 1)
  const gain = edge * edge * (3 - 2 * edge)
  const gas = gain * zone(y, 0.12 + 0.06 * Math.abs(x), 0.87)
  const turn = gain * zone(x, 0.117 + 0.083 * Math.abs(y), 0.83)
  const axis = Math.abs(turn)
  // A progressive wheel gives the thumb a wider straight-ahead sector.
  return { x, y, power, gas, turn: turn * (0.55 + 0.45 * axis) }
}
export function directionLatch(x, previous) {
  if (x >= 0.495) return 1
  if (x <= -0.495) return -1
  return x * previous > 0.268 ? previous : 0
}
export function thumbCommands(v, mode, azimuth, side) {
  if (mode === 'paper' || mode === 'guide') return { turn: side, gas: v.gas, analog: mode === 'guide' }
  if (mode === 'walk') {
    const angle = Math.atan2(!v.turn && v.gas ? 0 : v.x, !v.gas && v.turn ? 0 : v.y)
    return { turn: v.turn, gas: v.power, face: v.power > 0 ? azimuth + angle : undefined, analog: true }
  }
  if (mode === 'trail' && v.turn === 0 && v.gas >= 0) return { turn: 0, gas: v.gas }
  if (mode === 'trail')
    return { turn: v.turn || 1, gas: v.power, face: azimuth + Math.atan2(v.x, v.y), analog: true }
  return { turn: v.turn, gas: v.gas, analog: true }
}
// Use the car's normal powertrain for acceleration and braking. Half
// travel holds a lower target speed even if the finger stays still.
export function throttle(v, power, vehicle) {
  if (!power) return 0
  const dir = Math.sign(power)
  const speed = v * dir
  const p = Math.abs(power)
  const target = dir < 0 ? 13 * p : vehicle.top * p * (0.67 + 0.33 * p)
  if (speed < 0) return power
  const drag = dir < 0 ? 0.8 : 0.8 + vehicle.resistance * speed * speed
  const error = target - speed
  if (error < -0.76) return -dir * Math.min(0.62, (-error - 0.76) * 0.119)
  const accel = dir < 0 ? 6.5 : vehicle.sprint
  return dir * clamp((drag + error * 3.8) / accel, 0, 0.35 + 0.65 * p)
}
export function thumbCamera(g) {
  return g.walk && g.stage !== 9 && g.stage !== 8 && !g.guide && !g.rescue?.footAssist
}
export function thumbMode(g) {
  if (g.stage === 9) return 'summer'
  if (g.stage === 8) return 'paper'
  if (g.walk) return thumbCamera(g) ? 'walk' : 'trail'
  if (g.stage === 6 && g.steeringAssist && !g.rescue?.manual) return 'guide'
  return 'drive'
}
