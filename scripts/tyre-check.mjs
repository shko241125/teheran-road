import { angleDelta } from '../src/world.js'
const radius = 0.351
const metrics = () => ({
  contacts: 0,
  max: 0,
  worst: null,
  mean: 0,
  rollingMax: 0,
  rollingMean: 0,
  bad: 0,
  negative: 0,
})
export const group = () => ({ front: metrics(), rear: metrics(), steering: 0 })

function hub(t, side, front, wb, result) {
  const off = front ? 0.5 * wb : -0.5 * wb,
    track = (t.legacy ? 0.879 : 0.813) * side,
    s = Math.sin(t.yaw),
    c = Math.cos(t.yaw)
  result.x = t.x + off * s + track * c
  result.z = t.z - off * c + track * s
  result.a = t.yaw + (front ? Math.atan(Math.tan(t.angle) / (1 - (track * Math.tan(t.angle)) / wb)) : 0)
  result.phase = front ? (side > 0 ? t.fr : t.fl) : side > 0 ? t.rr : t.rl
}
export function interval(oldp, cur, result, fps, road, pos, wb) {
  result.steering = Math.max(result.steering, Math.abs(cur.angle))
  for (const front of [true, false])
    for (const side of [1, -1]) {
      const m = front ? result.front : result.rear
      const u = {},
        v = {}
      hub(oldp, side, front, wb, u)
      hub(cur, side, front, wb, v)
      const a = u.a + 0.5 * angleDelta(u.a, v.a)
      const s = Math.sin(a),
        c = Math.cos(a),
        dx = v.x - u.x,
        dz = v.z - u.z
      const sideways = Math.abs(dx * c + dz * s) * fps
      const forward = dx * s - dz * c
      const spin = radius * angleDelta(u.phase, v.phase)
      const error = Math.abs(forward - spin) * fps
      if (sideways > m.max) {
        m.worst = { road, pos, side, wb }
        m.max = sideways
      }
      if (forward < -0.000001 || spin < -0.000001) m.negative++
      m.contacts++
      m.mean += sideways
      m.rollingMean += error
      m.rollingMax = Math.max(m.rollingMax, error)
      if (sideways > 0.01) m.bad++
    }
}
