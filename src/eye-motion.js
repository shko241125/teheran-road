// Values here use the portrait's source pixels. The eyelid, tear meniscus
// and cornea each consult the same margins to avoid gaps during a blink.
const clamp = (x) => Math.min(1, Math.max(0, x))
const ease = (x) => x * x * (3 - 2 * x)
export function aperture(emotion, blink, elevation = 1.78) {
  const focus = Math.max(0, -emotion),
    smile = Math.max(0, emotion)
  // As the eyes turn down, the upper margin follows part of their travel.
  // Keep a little less movement below. Both still meet in a full blink.
  const follow = Math.max(-0.028, Math.min(0.058, (elevation - 1.78) * 0.0106))
  const high = 0.199 + 0.035 * focus + 0.005 * smile + follow
  const low = 0.072 + 0.026 * focus + 0.077 * smile - 0.49 * follow
  const close = clamp(blink)
  return [high + (0.782 - high) * close, low + (0.247 - low) * close]
}
export function blinkAt(t, held = 0, attention = 0) {
  // The downstroke leads the recovery, including the shorter second
  // closure when Haesol refocuses. No variable timer or frame dependence.
  const at = (start, down, hold, rise) => {
    const v = (((t - start) % 15.94) + 15.94) % 15.94
    if (v >= down + hold + rise) return 0
    if (v < down) return ease(v / down)
    return 1 - ease(clamp((v - down - hold) / rise))
  }
  return Math.max(
    ease(clamp(held)),
    (1 - 0.91 * clamp(attention)) *
      Math.max(
        at(2.126, 0.087, 0.026, 0.16),
        at(5.335, 0.086, 0.023, 0.147),
        at(5.782, 0.072, 0.009, 0.118) * 0.67,
        at(8.88, 0.085, 0.018, 0.178),
        at(13.354, 0.074, 0.021, 0.134)
      )
  )
}
export function fixation(t, look, expression, effort) {
  const a = ((t % 11.18) + 11.18) % 11.18
  const step = (begin, end) => ease(clamp((a - begin) / 0.064)) - ease(clamp((a - end) / 0.09))
  // A selected point takes priority over idle glances. Retain fine motion
  // and normal blinks even while the player keeps a fixed target for a photo.
  const outward = effort?.beacon
    ? 0
    : step(1.317, 2.224) - 0.73 * step(5.39, 6.43) + 0.66 * step(8.55, 9.98)
  const down = effort?.beacon ? 0 : step(3.8, 4.27) + 0.68 * step(8.65, 9.07)
  const amplitude = (1 - 0.38 * Math.abs(expression)) * (1 - 0.94 * (effort?.attention || 0))
  return [
    Math.max(
      -14.6,
      Math.min(
        14.6,
        11.9 * look + amplitude * (3.86 * outward + 0.49 * Math.sin(2.03 * t) + 0.27 * Math.cos(8.61 * t))
      )
    ),
    Math.max(
      -2.2,
      Math.min(
        7.5,
        1.78 +
          (effort?.vertical || 0) +
          amplitude * (3.96 * down + 0.52 * Math.sin(1.543 * t) + 0.39 * Math.cos(2.47 * t)) -
          0.75 * expression
      )
    ),
  ]
}
export function orbital(side, t) {
  const x = (side > 0 ? 89 + 164 * t : 98 + 159 * t) * side
  const edge = Math.pow(Math.max(0, Math.sin(t * Math.PI)), 0.723)
  const middle = (side > 0 ? 589.75 : 590.2) - 20.34 * t + 1.39 * Math.sin(2 * Math.PI * t)
  const top = middle - (45.27 - 2.63 * t) * edge
  const bottom = middle + (16.81 + 1.88 * t) * edge
  return { x, top, bottom, edge }
}
export const centre = (side) => (side > 0 ? 169.65 : -175.05)

export { radioCue } from './walkie.js'
