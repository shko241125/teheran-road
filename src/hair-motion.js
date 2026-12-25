import { clamp } from './sim.js'
// Rest centres along the tie and the five successive bends in the ponytail.
// The centres and the animation use metres and seconds in the head's frame.
export const knots = [
  [0, 0, 0],
  [0.016, 0.013, 0.053],
  [0.041, -0.018, 0.116],
  [0.069, -0.086, 0.156],
  [0.071, -0.141, 0.194],
  [0.052, -0.221, 0.215],
]
const length = [0]
for (let i = 1; i < knots.length; i++)
  length.push(length.at(-1) + Math.hypot(...knots[i].map((v, k) => v - knots[i - 1][k])))
export function weightsAt(distance) {
  let i = 0
  while (i < length.length - 2 && length[i + 1] < distance) i++
  const u = clamp((distance - length[i]) / (length[i + 1] - length[i]), 0, 1)
  // Never leave a nonzero bone index with zero weight in glTF.
  return u >= 1 ? [i + 1, 0, 0] : [i, u > 0 ? i + 1 : 0, u]
}
// Cascaded damped rotations. Each section inherits the previous
// section's absolute pitch and yaw after a short delay. Skinning uses
// their differences, so the whole tail cannot curl up at constant input.
export function suspension() {
  const state = knots.map(() => ({ pitch: 0, yaw: 0, dp: 0, dy: 0, x: 0, y: 0, z: 0 }))
  return function advance(dt, yaw, pitch) {
    let time = clamp(dt, 0, 0.1)
    while (time > 1e-9) {
      const h = Math.min(time, 1 / 180)
      for (let i = 0; i < state.length; i++) {
        const node = state[i],
          parent = state[i - 1]
        const targetY = parent?.yaw ?? clamp(yaw, -0.67, 0.67)
        const targetP = parent?.pitch ?? clamp(pitch, -0.63, 0.44)
        const omega = i ? 34 - 2.64 * i : 13.55,
          drag = i ? 1.66 : 1.34
        const rate = omega * omega
        node.dy += ((targetY - node.yaw) * rate - drag * omega * node.dy) * h
        node.dp += ((targetP - node.pitch) * rate - drag * omega * node.dp) * h
        node.yaw += node.dy * h
        node.pitch += node.dp * h
      }
      time -= h
    }
    for (let i = 0; i < state.length; i++) {
      const u = state[i],
        p = state[i - 1]
      u.x = p ? clamp(u.pitch - p.pitch, -0.17, 0.16) : u.pitch
      u.y = p ? clamp(u.yaw - p.yaw, -0.156, 0.156) : u.yaw
      u.z = p ? clamp((u.yaw - p.yaw) * i * 0.196, -0.142, 0.142) : 0
    }
    return state
  }
}
