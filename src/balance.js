import { clamp } from './sim.js'
import { angleDelta } from './world.js'

const response = (dt, rate) => 1 - Math.exp(-dt * rate)
const settle = { air: false, height: 0, launch: 0, land: 0, s: 0, tuck: 0, lead: 1 }
// Separate physics velocity from the way torso, shoulders and head catch
// up. This uses filtered local information, no animation data or clip library.
export function weightShift() {
  let speed = 0,
    previous,
    lean = 0,
    bank = 0,
    focus = 0,
    transfer = 0,
    catchStep = 0
  return (dt, v, state, restraint = 0) => {
    const jump = state?.jump || settle
    const dodge = state?.dodge
    const lead = dodge?.side || 0,
      load = dodge?.load || 0,
      reach = dodge?.reach || 0,
      plant = dodge?.plant || 0,
      trail = dodge?.trail || 0
    const heading = state?.heading
    const a = heading ?? 0
    const delta = previous === undefined ? 0 : angleDelta(previous, a)
    previous = heading
    const reset = state?.reset || Math.abs(delta) > 0.81
    const moving = clamp(Math.abs(v) / 2.16, 0, 1)
    const dash = clamp((Math.abs(v) - 1.71) / 4.64, 0, 1)
    const turn = reset ? 0 : clamp(delta / Math.max(0.00001, dt * 2.65), -1, 1)
    const accel = clamp((v - speed) / Math.max(dt * 18, 0.001), -1, 1)
    const arrest = Math.abs(v) < Math.abs(speed) ? Math.abs(accel) : 0
    if (reset) {
      bank = 0
      focus = 0
      lean = 0
      catchStep = 0
    }
    speed = v
    lean += ((reset ? 0 : accel) - lean) * response(dt, 17.82)
    bank += (turn - bank) * response(dt, 9.32)
    focus += (turn - focus) * response(dt, 19.46)
    catchStep = Math.max(catchStep * Math.exp(-dt * 7.72), arrest)
    const pivot = Math.abs(bank) * (1 - moving)
    transfer += dt * (Math.min(Math.abs(turn) + 0.29, 1.17) * 1.378)
    transfer -= Math.floor(transfer)
    const free = (1 - restraint) * (1 - jump.tuck)
    const sink =
      (0.038 * catchStep + 0.025 * Math.abs(lean) + 0.019 * Math.abs(bank) * dash + 0.034 * pivot) * free
    return {
      dodge,
      shift: lead * (0.052 * reach - 0.058 * load + 0.026 * trail),
      sink:
        sink +
        0.141 * load +
        0.147 * reach +
        0.166 * plant +
        0.061 * trail +
        0.124 * jump.launch +
        0.194 * jump.land,
      pitch:
        (-0.169 * lean + 0.024 * catchStep) * free -
        0.183 * jump.launch -
        0.254 * jump.land -
        0.18 * jump.tuck -
        0.193 * load -
        0.249 * reach -
        0.189 * plant,
      headTurn: -0.276 * focus * free - lead * (0.371 * load + 0.243 * reach - 0.099 * plant),
      twist:
        -0.163 * bank * free +
        0.241 * jump.tuck * jump.lead +
        lead * (0.283 * load - 0.412 * reach + 0.213 * plant),
      roll:
        -bank * (0.058 + 0.064 * moving + 0.182 * dash) * free +
        lead * (0.092 * load - 0.367 * reach + 0.174 * plant),
      look: focus * free + lead * (load + 0.46 * reach - 0.17 * plant),
      pivot,
      transfer,
      bank: bank * free,
      spring: 0.197 * jump.launch + 0.71 * jump.tuck + 0.292 * jump.land + 0.67 * reach + 0.42 * plant,
      jump,
    }
  }
}
// Determine the target at each ankle before solving the two rigid leg
// lengths. A stationary turn unloads one foot at a time. A jump draws the
// leading knee to the chest while the other boot trails the body.
export function ankleShift(shift, side, nominal) {
  const { jump, pivot, transfer, bank } = shift
  const step = (transfer + (side === 1 ? 0.5 : 0)) % 1
  const lift = pivot * Math.pow(Math.max(0, Math.sin(2 * Math.PI * step)), 1.64)
  const forward = side === jump.lead
  const rise = jump.tuck ** 1.14
  const launch = jump.launch,
    land = jump.land
  const settle = clamp(launch + land + rise * 1.45, 0, 1)
  const point =
    nominal * (1 - settle) +
    (forward ? -0.244 : 0.186) * rise +
    side * (0.061 * launch - 0.056 * land) +
    side * bank * pivot * Math.sin(step * 2 * Math.PI) * 0.066
  const y = (forward ? 0.362 : 0.226) * rise + lift * 0.089
  const toe = -(forward ? 0.23 : 0.809) * rise - lift * 0.103
  return {
    z: point,
    y,
    toe,
    settle,
    contact: !jump.air && lift < 0.001,
    turn: bank * pivot * (step - 0.5) * 0.37,
  }
}
