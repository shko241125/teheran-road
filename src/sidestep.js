import { solid } from './clearance.js'
// Keep the lateral impulse in the same fixed 60Hz clock as ordinary steps.
// The endpoints are at rest. Position is integrated by differences, so the
// distance is independent of render rate and each substep tests obstacles.
export const evadeTicks = 35,
  strideLength = 1.78
const smooth = (t) => t * t * (3 - 2 * t)
function ease(t) {
  return smooth(Math.max(0, Math.min(1, t)))
}
function at(tick) {
  return ease((tick - 4) / 22)
}
export function dodgeFrame(tick, side = 1, room = 1) {
  const load = ease(tick / 5) * (1 - ease((tick - 5) / 7))
  const reach = ease((tick - 3) / 9) * (1 - ease((tick - 14) / 11))
  const plant = ease((tick - 16) / 8) * (1 - ease((tick - 24) / 11))
  const trail = ease((tick - 11) / 10) * (1 - ease((tick - 22) / 10))
  const strength = 0.24 + 0.76 * room
  return {
    tick,
    side,
    room,
    load: load * strength,
    reach: reach * strength,
    plant: plant * strength,
    trail: trail * strength,
    delta: room * side * strideLength * (at(tick) - at(tick - 1)),
  }
}
// Probe at launch for space to swing the leading boot and shoulder.
// The normal collision solver still checks every tick of diagonal travel.
export function roomToStep(g, side) {
  const c = Math.cos(g.a),
    s = Math.sin(g.a)
  const car = g.car,
    cc = Math.cos(car.a),
    cs = Math.sin(car.a)
  const halfW = g.vehicle.width / 2,
    halfD = g.vehicle.length / 2
  for (let i = 1; i <= 28; i++) {
    const offset = (side * i * strideLength) / 28
    const x = g.x + c * offset,
      z = g.z + s * offset
    const dx = x - car.x,
      dz = z - car.z
    if (
      solid(x, z, 0.487) ||
      (Math.abs(cc * dx + cs * dz) < halfW + 0.487 && Math.abs(cc * dz - cs * dx) < halfD + 0.478)
    )
      return (i - 1) / 28
  }
  return 1
}
export function sidestep(g, requested) {
  if (!g.walk || g.interaction || g.rescue?.phase === 'comfort' || g.stun > 0 || g.jump) {
    g.dodge = null
    return
  }
  if (g.dodge) {
    if (g.dodge.tick >= evadeTicks) g.dodge = null
    else g.dodge = dodgeFrame(g.dodge.tick + 1, g.dodge.side, g.dodge.room)
  } else if (requested && g.physicsTime >= g.nextDodge) {
    const side = Math.sign(requested)
    g.dodge = dodgeFrame(1, side, roomToStep(g, side))
    g.nextDodge = g.physicsTime + 0.72
  }
}
// Quick taps are measured on the input clock, independent of how often
// a browser draws the game. Clear the trace when leaving the street.
export function doubleTurn() {
  let last = 0,
    time = -100
  return (direction, t) => {
    const act = !!direction && last === direction && t - time >= 36 && t - time <= 316
    last = act ? 0 : direction
    time = t
    return act ? direction : 0
  }
}
