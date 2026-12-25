import { headway } from './headway.js'
import { throttle } from './thumb.js'
import { stairFrame } from './square-plan.js'
import { sidestep } from './sidestep.js'
import { stepLeap } from './leap.js'
import { crossContact } from './junctions.js'
import { N, clamp, stepTime as dt } from './sim.js'
import { center, bearing, angleDelta } from './world.js'
import { solid as blocked } from './clearance.js'
export { angleDelta }
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const laneAt = (x) => clamp(Math.round((x - 1.92) / 3.84) * 3.84 + 1.92, -13.44, 13.44)
export function resetDrive(g) {
  g.signalHold = null
  g.stopPlan = null
  g.assistRate = 0
  g.wheelTurn = 0
  g.followBrake = false
  g.docking = null
  g.arrivalLimit = null
  g.parkingTurn = 0
  g.jump = null
  g.footLead = 1
  g.nextDodge = 0
  g.dodge = null
  g.turnTime = 0
  g.lastTurn = 0
  g.lastShift = 0
  g.shiftAt = -10
  g.lane = null
  g.manual = 0
  g.stun = 0
  g.hit = 0
  g.cooldown = 0.72
  g.boostTime = 0
  g.boostHeld = false
  g.contact = new Uint8Array(N)
  g.nearPass = new Float64Array(N).fill(-30)
  g.physicsTime = 0
}
export function addCharge(g, amount) {
  g.charge = clamp(g.charge + amount, 0, 100)
}
export function impact(g, intensity, i = -1) {
  // Register a new impact only after the cars have genuinely separated. Bumping
  // the same bumper while trying to pull away must not keep adding heat.
  if (i !== -1) {
    if (g.contact[i]) return
    g.contact[i] = 1
    g.nearPass[i] = g.physicsTime
  }
  if (g.cooldown > 0 || intensity < 3.5) return
  g.cooldown = 0.64
  g.hit = 0.34
  g.boostTime = 0
  g.mission.collisions++
  g.combo = 0
  addCharge(g, -7)
  g.effect('crash', Math.min(1, intensity / 24))
  if (g.stage === 3 && g.chaser) g.heat = clamp(g.heat + 0.095, 0, 1)
}
function nearPass(g, i) {
  if (g.physicsTime - g.nearPass[i] < 18 || g.hit > 0) return
  g.nearPass[i] = g.physicsTime
  g.mission.cleanPasses++
  g.combo = Math.min(5, g.combo + 1)
  g.comboTime = 4.2
  addCharge(g, 10 + g.combo)
  g.effect('near', g.combo)
}
export function activateBoost(g) {
  if (g.walk || g.boostTime > 0 || g.stage === 1 || g.stage === 2 || g.interaction || g.stun > 0) return
  if (g.charge < 40) {
    g.notify('신호를 모으거나 가까이 추월해 충전하세요')
    return
  }
  if (g.s[3] < -1) return
  g.charge -= 40
  g.boostTime = 1.85
  g.mission.boosts++
  g.effect('surge')
}
function steer(g, gas, turn, brake, lateral, analog) {
  let s = g.s
  const direction = Math.cos(g.a) >= 0 ? 1 : -1
  const forward = bearing(g.z) + (direction < 0 ? Math.PI : 0)
  const delta = angleDelta(g.a, forward)
  // A thumb can hold the car below the usual lane-change threshold
  // indefinitely. Track a nearby lane at walking pace only in neutral steer.
  const crawl =
    !turn &&
    gas > 0 &&
    s[3] > 0.074 &&
    s[3] <= 4.1 &&
    Math.abs(delta) < 0.19 &&
    direction * lateral > 0.35 &&
    Math.abs(lateral - laneAt(lateral)) < 0.73
  const aligned = Math.abs(delta) < 0.42 && Math.abs(lateral) < 16.6 && (s[3] > 4.1 || crawl) && gas >= 0
  // A deliberate flick on the outer rim can request one assisted lane.
  // Varying pressure must not look like a stream of separate button taps.
  const intent = analog ? (Math.abs(turn) > 0.677 ? Math.sign(turn) : 0) : turn
  if (analog && turn && !intent) {
    g.lane = null
    g.lastTurn = 0
    g.turnTime = 0
    g.manual = 0.145
    return turn
  }
  if (intent !== g.lastTurn) {
    g.turnTime = 0
    g.lastTurn = intent
  }
  if (turn) g.turnTime += dt
  // A short tap is a lane change. Held input, braking and off-road turns take full control.
  if (!g.steeringAssist || !aligned || brake || (g.turnTime > 0.42 && turn)) {
    if (turn && !brake) g.manual = 0.045
    g.lane = null
    return turn
  }
  if (g.manual > 0) return turn
  if (turn && g.turnTime <= dt) {
    const base = g.lane ?? laneAt(lateral)
    g.lane = clamp(base + intent * direction * 3.84, -13.44, 13.44)
    if (Math.abs(base - g.lane) > 1) {
      g.shiftAt = g.physicsTime
      g.lastShift = intent
    }
  }
  if (g.lane === null) g.lane = laneAt(lateral)
  const aim = clamp(((g.lane - lateral) * 1.93) / Math.max(s[3], 10), -0.278, 0.278) * direction
  const maxRate = Math.min(0.89, 14.5 / s[3], crawl ? 0.115 * s[3] : Infinity)
  const desired = clamp((delta + aim) * 7.15, -maxRate, maxRate)
  g.assistRate += clamp(desired - g.assistRate, -dt * 6.8, dt * 6.8)
  if (crawl) g.assistRate = clamp(g.assistRate, -maxRate, maxRate)
  s[2] += g.assistRate * dt
  g.autoSteer = true
  s[4] *= 0.6
  return 0
}
export function drive(g, controls) {
  let { gas = 0, turn = 0, brake = false, boost = false } = controls
  const s = g.s,
    x = g.x,
    z = g.z
  g.physicsTime += dt
  g.comboTime -= dt
  if (g.comboTime <= 0) g.combo = 0
  g.cooldown -= dt
  g.manual -= dt
  g.stun -= dt
  g.hit = Math.max(0, g.hit - dt)
  if (g.stun > 0) {
    gas = 0
    turn = 0
    brake = true
  }
  sidestep(g, controls.dodge)
  if (g.dodge && g.dodge.tick < 27) turn = 0
  stepLeap(g, boost && !g.boostHeld && !g.dodge)
  if (boost && !g.boostHeld && !g.walk) activateBoost(g)
  g.boostHeld = boost
  if (brake || g.walk || gas < 0) g.boostTime = 0
  const lateral = x - center(z)
  if (g.walk && controls.face !== undefined && !g.dodge && !g.jump?.air && g.stun <= 0) {
    const delta = angleDelta(g.a, controls.face)
    s[2] += clamp(delta, -dt * 7.5, dt * 7.5)
    gas *= clamp(Math.cos(delta) * 1.16, 0, 1)
    turn = 0
  }
  const previousHeading = g.a
  g.autoSteer = false
  const actualTurn = controls.guided
    ? 0
    : g.walk
      ? turn
      : steer(g, gas, turn, brake, lateral, controls.analog)
  if (!g.walk && controls.analog && !controls.guided) gas = brake ? 0 : throttle(s[3], gas, g.vehicle)
  if (g.boostTime > 0) {
    g.boostTime = Math.max(0, g.boostTime - dt)
    gas = 1
  }
  const west = Math.cos(g.a) >= 0 ? 1 : -1
  const oldSpeed = s[3]
  g.signalHold = null
  g.followBrake = false
  if (!g.walk && (!controls.guided || g.docking) && !brake && g.boostTime <= 0)
    gas = headway(g, west, lateral, gas)
  if (g.walk && gas && x > 141 && x < 167 && z > 2409 && z < 2429) {
    const f = stairFrame(x, z, g.a)
    if (f) {
      // Approach the flight at a shorter stride. Scale the target, leaving
      // acceleration, airborne momentum and steering to the same core.
      const uphill = f.back * gas > 0
      gas *= gas < 0 ? 0.715 : brake ? (uphill ? 3.67 : 4.08) / 6.35 : 1.68 / 2.35
    }
  }
  g.sim.run(gas, actualTurn, brake, g.walk, lateral, g.jump?.air)
  if (g.dodge) {
    s[0] += Math.cos(g.a) * g.dodge.delta
    s[1] += Math.sin(g.a) * g.dodge.delta
    if (g.dodge.tick === 24) g.effect('land')
  }
  if (g.boostTime > 0) s[3] = Math.min(g.vehicle.boost, Math.max(s[3], oldSpeed) + g.vehicle.impulse * dt)
  else if (oldSpeed > g.vehicle.top && !g.walk)
    s[3] = Math.max(g.vehicle.top, oldSpeed - (brake ? 38 : 9.5) * dt)
  if (!g.walk && !controls.guided && Math.abs(lateral) > 16.15) {
    const offRoad = Math.abs(lateral) < 22
    s[3] *= offRoad ? 0.975 : 0.991
  }
  if (!g.autoSteer) g.assistRate = 0
  if (!g.walk) {
    if (g.arrivalLimit != null && s[3] > g.arrivalLimit) {
      s[3] = g.arrivalLimit
      if (s[3] < oldSpeed - 0.033) g.followBrake = true
    }
    const yaw = angleDelta(previousHeading, g.a)
    const mid = previousHeading + yaw * 0.5
    // Advance by the actual distance after a boost, braking or coasting.
    // The front hubs follow the curvature even during an assisted lane change.
    s[0] = x + Math.sin(mid) * s[3] * dt
    s[1] = z - Math.cos(mid) * s[3] * dt
    const ratio = g.docking
      ? g.parkingTurn
      : g.autoSteer
        ? clamp(Math.atan((2.68 * yaw) / (Math.max(1, s[3]) * dt)) / 0.38, -1, 1)
        : s[4]
    g.wheelTurn += clamp(ratio - g.wheelTurn, -dt * 8, dt * 8)
  } else g.wheelTurn = 0
  const [middle, offset, corner, sideWidth, bumper] = g.vehicle.envelope
  const r = g.walk ? 0.36 : middle
  let wall = blocked(g.x, g.z, r, g.jump?.height ?? 0)
  if (!wall && !g.walk && Math.abs(lateral) > 15) {
    for (const sign of [-1, 1])
      if (blocked(g.x + Math.sin(g.a) * sign * offset, g.z - Math.cos(g.a) * sign * offset, corner)) {
        wall = true
        break
      }
  }
  if (wall) {
    if (g.walk && !blocked(g.x, z, r)) s[1] = z
    else if (g.walk && !blocked(x, g.z, r)) s[0] = x
    else {
      s[0] = x
      s[1] = z
      if (!g.walk) {
        impact(g, Math.abs(s[3]))
        g.lane = null
        if (g.cooldown <= 0) {
          g.notify('끼었다면 도로 복귀를 누르세요')
          g.cooldown = 3
        }
        s[3] = Math.abs(s[3]) > 4 ? s[3] * -0.18 : 0
      }
    }
  }
  if (g.walk) {
    const dx = g.x - g.car.x,
      dz = g.z - g.car.z,
      c = Math.cos(g.car.a),
      t = Math.sin(g.car.a)
    if (
      Math.abs(c * dx + t * dz) < g.vehicle.width * 0.5 + 0.35 &&
      Math.abs(c * dz - t * dx) < g.vehicle.length * 0.5 + 0.21
    ) {
      s[0] = x
      s[1] = z
    }
  }
  if (g.walk) {
    const travelled = Math.hypot(g.x - x, g.z - z)
    s[3] = Math.sign(s[3]) * Math.min(Math.abs(s[3]), travelled / dt)
  }
  const severity = crossContact(g, x, z)
  if (severity > 0) impact(g, severity)
  const car = g.activeCar

  for (let i = 0; i < N; i++) {
    if (((g.bus || g.stage === 6) && i % 8 === 3) || (g.stage === 7 && i % 8 >= 5)) continue
    const j = 8 + 4 * i,
      dz = s[j] - car.z
    if (Math.abs(dz) > 7.4) {
      g.contact[i] = 0
      continue
    }
    const dx = center(s[j]) + s[j + 2] - car.x
    const dir = Math.sign(s[j + 1])
    if (g.walk) {
      if (Math.abs(dx) < 2.07 && -dz * dir >= 0 && -dz * dir < 5.5) {
        s[j] = car.z - dir * 5.5
        s[j + 3] = 0
      }
      continue
    }
    const sep = Math.abs(dx)
    if (sep > 3.85) g.contact[i] = 0
    if (sep > sideWidth) {
      if (
        !g.contact[i] &&
        sep < 3.42 &&
        Math.abs(dz) < 0.62 &&
        s[3] > 17 &&
        s[3] + dir * west * s[j + 3] > 7
      )
        nearPass(g, i)
      continue
    }
    if (Math.abs(dz) > bumper) continue
    const toward = west * (s[3] >= 0 ? 1 : -1)
    const edge = Math.abs(center(s[j]) + s[j + 2] - x)
    // Rounded corners make a last-second pass read as a glancing hit. Never
    // shove the player a lane sideways to solve a contact.
    const scraping = sep > sideWidth - 0.29 && sep > edge && Math.abs(dz) > 3.3 && s[3] > 12
    if (scraping || (Math.abs(dz) < bumper - 0.56 && edge > sideWidth - 0.03)) {
      // Side scrape. Slide along the adjacent vehicle instead of jumping a lane.
      s[0] = center(s[j]) + s[j + 2] - Math.sign(dx) * (sideWidth + 0.01)
      s[3] *= scraping ? 0.94 : 0.996
      if (!g.contact[i]) {
        impact(g, Math.abs(s[3]) * 0.35, i)
        if (g.lane !== null && (g.lane - (s[0] - center(s[1]))) * dx > 0)
          g.lane = laneAt(s[0] - center(s[1]))
      }
    } else if (dir === -toward) {
      if (dz * toward <= 0) {
        const close = Math.abs(s[3]) - s[j + 3]
        if (close > 3.5) {
          impact(g, close, i)
          s[3] = Math.sign(s[3]) * Math.max(2, s[j + 3] - 0.1 * close)
        } else if (close > 0) s[3] = Math.sign(s[3]) * s[j + 3]
        const contactZ = s[j] + toward * (bumper + 0.002)
        s[1] = toward > 0 ? Math.min(z, contactZ) : Math.max(z, contactZ)
      } else {
        s[j] = s[1] + toward * (bumper + 0.02)
        s[j + 3] = Math.min(s[j + 3], Math.abs(s[3]))
      }
    } else if (dz * toward <= 0) {
      impact(g, Math.abs(s[3]) + s[j + 3], i)
      // The opposing car brakes. At low speed the driver can still steer past it.
      s[j + 3] = 0
      s[j] = s[1] - (bumper + 0.03) * toward
      if (Math.abs(s[3]) > 6) s[3] *= -0.18
      else {
        const step = Math.sign(dx || 1)
        s[0] -= step * 0.056
        g.lane = laneAt(s[0] - center(s[1]))
      }
    }
  }
}
