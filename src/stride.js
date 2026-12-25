import { ankleShift } from './balance.js'
import { clamp } from './sim.js'
const smooth = (t) => t * t * (3 - 2 * t)
export const upper = 0.416,
  lower = 0.395
export function gait(speed) {
  const sprint = clamp((speed - 2.36) / 3.99, 0, 1)
  const stride = (1.427 + sprint * 1.693) * clamp(0.48 + speed * 0.321, 0.48, 1),
    contact = 0.515 - sprint * 0.272
  return { sprint, stride, contact }
}
export function hipHeight(cycle, sprint, motion) {
  const u = cycle * 2 - Math.floor(cycle * 2)
  const walk = 0.85 + 0.077 * Math.sin(u * Math.PI) ** 2
  const run = 0.842 - 0.052 * Math.cos((u - 0.237) * Math.PI * 2)
  return 0.935 + motion * ((1 - sprint) * walk + sprint * run - 0.935)
}
// Velocity-matched support. A cubic recovery clears the ground before the next
// foot strike. The two-link inverse-kinematic chain is solved in metres.
export function footPose(g, cycle, side, motion, hip, yaw = 0, crouch = 0, shift = null) {
  const { stride, contact, sprint } = g
  const phase = (cycle + (side === 1 ? 0 : 0.5)) % 1
  const extent = stride * contact * 0.5
  let z,
    lift = 0,
    pitch = 0
  if (phase < contact) {
    const f = phase / contact
    z = (f - 0.5) * contact * stride
  } else {
    const u = (phase - contact) / (1 - contact),
      sine = Math.sin(u * Math.PI)
    const velocity = Math.min(1.87, (1 - contact) * stride)
    z = extent * (1 - 2 * smooth(u)) + velocity * (2 * u - 1) * u * (u - 1)
    const fold = Math.sin(Math.pow(u, 0.731) * Math.PI)
    lift = 0.102 * sine + 0.282 * sprint * fold ** 1.343
    pitch = Math.max(
      -0.438 * sine - 0.605 * sprint * fold + 0.201 * Math.sin((u - 0.561) * Math.PI * 2) * sine,
      -lift * 4.24
    )
  }
  z = ((z - crouch * 0.086) * motion + 0.296 * crouch * side + 0.081 * side * Math.sin(yaw)) / Math.cos(yaw)
  pitch *= motion
  let plantar = motion * lift,
    toe = 0,
    turning = 0,
    grounded = true
  if (shift) {
    const target = ankleShift(shift, side, z)
    z = target.z
    plantar = plantar * (1 - target.settle) + target.y
    toe = target.toe
    turning = target.turn
    grounded = target.contact
    pitch = pitch * (1 - target.settle) + toe
  }
  const d = shift?.dodge
  let lateral = 0
  if (d) {
    const ahead = side === d.side
    const u = clamp(d.load + d.reach + d.trail + d.plant, 0, 1)
    lateral =
      side *
      (ahead
        ? 0.031 * d.load + 0.295 * d.reach + 0.16 * d.plant
        : 0.127 * d.load + 0.213 * d.reach + 0.11 * d.trail)
    z = z * (1 - 0.88 * u) + (ahead ? -0.106 : 0.151) * u
    plantar = plantar * (1 - u) + (ahead ? 0.142 * d.reach : 0.179 * d.trail)
    pitch = pitch * (1 - u) - (ahead ? 0.062 * d.reach : 0.351 * d.trail)
    grounded = plantar < 0.007
    turning = d.side * (ahead ? 0.226 : 0.487) * u
  }
  const reach = Math.sqrt(Math.max(0.001, (upper + lower - 0.002) ** 2 - z * z))
  const drop = hip - 0.031 - 0.099 - plantar
  const y = Math.min(reach, lateral ? Math.hypot(drop, lateral) : drop)
  const spread = lateral ? Math.atan2(lateral, drop) : 0
  const bend = Math.acos(
    clamp((y * y + z * z - upper * upper - lower * lower) / (2 * upper * lower), -1, 1)
  )
  const thigh = Math.atan2(-z, y) + Math.atan2(lower * Math.sin(bend), upper + lower * Math.cos(bend))
  return {
    phase,
    support: phase < contact && grounded,
    turning,
    spread,
    lateral,
    plantar,
    z,
    y,
    pitch,
    thigh,
    knee: -bend,
    ankle: pitch + bend - thigh,
    lift,
  }
}
