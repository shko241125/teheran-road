import { N, clamp, stepTime } from './sim.js'
import { angleDelta } from './world.js'

// One fixed step of latency. The render clock may fall between any two
// physics samples. The camera and every nearby vehicle share the same clock.
// Never blend a reset, a rescue checkpoint or a wrapped traffic actor.
const mix = (a, b, u) => a + (b - a) * u
const heading = (a, b, u) => a + angleDelta(a, b) * u
const span = 8 + 4 * N
function movingPose() {
  let saved = null,
    x,
    z,
    a,
    travel
  const frame = {}
  return {
    save(p) {
      saved = p
      if (!p) return
      x = p.x
      z = p.z
      a = p.a
      travel = p.travel
    },
    view(p, u) {
      if (!p || saved !== p || Math.abs(x - p.x) > 2 || Math.abs(z - p.z) > 2 || u === 1) return p
      // Use current lamps and lock state, only blend the rigid transform.
      frame.x = mix(x, p.x, u)
      frame.z = mix(z, p.z, u)
      frame.a = heading(a, p.a, u)
      frame.travel = travel == null ? p.travel : mix(travel, p.travel, u)
      frame.steer = p.steer
      frame.braking = p.braking
      frame.signal = p.signal
      frame.v = p.v
      frame.u = p.u
      frame.stop = p.stop
      frame.reserved = p.reserved
      frame.curvature = p.curvature
      return frame
    },
  }
}
export function roadView(g) {
  const prior = new Float64Array(span),
    current = new Float64Array(span)
  const chaser = movingPose(),
    bus = movingPose(),
    truck = movingPose()
  const cross = g.traffic.cars.map(() => movingPose())
  let valid = false,
    walk,
    stage,
    turn
  const frame = { s: current, cross: Array(cross.length) }
  return {
    capture() {
      if (g.resetCamera) {
        valid = false
        return
      }
      prior.set(g.s.subarray(0, span))
      chaser.save(g.chaser)
      bus.save(g.bus)
      truck.save(g.echo?.truck)
      for (let i = 0; i < cross.length; i++) cross[i].save(g.traffic.cars[i])
      walk = g.walk
      stage = g.stage
      turn = g.wheelTurn || 0
      valid = true
    },
    sample(remainder) {
      const s = g.s
      if (
        g.resetCamera ||
        walk !== g.walk ||
        stage !== g.stage ||
        Math.abs(prior[0] - g.x) > 2 ||
        Math.abs(prior[1] - g.z) > 2
      )
        valid = false
      const u = valid ? clamp(remainder / stepTime, 0, 1) : 1
      frame.x = current[0] = mix(prior[0], s[0], u)
      frame.z = current[1] = mix(prior[1], s[1], u)
      frame.a = current[2] = u === 1 ? s[2] : heading(prior[2], s[2], u)
      frame.speed = current[3] = mix(prior[3], s[3], u)
      frame.turn = mix(turn || 0, g.wheelTurn || 0, u)
      for (let j = 8; j < span; j += 4) {
        current[j] = Math.abs(prior[j] - s[j]) > 2 ? s[j] : mix(prior[j], s[j], u)
        current[j + 1] = s[j + 1]
        current[j + 2] = s[j + 2]
        current[j + 3] = mix(prior[j + 3], s[j + 3], u)
      }
      for (let i = 0; i < cross.length; i++) frame.cross[i] = cross[i].view(g.traffic.cars[i], u)
      frame.chaser = chaser.view(g.chaser, u)
      frame.bus = bus.view(g.bus, u)
      frame.truck = truck.view(g.echo?.truck, u)
      return frame
    },
  }
}
