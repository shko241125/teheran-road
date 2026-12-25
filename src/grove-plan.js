// Teheran-ro 231. Coordinates are metres in the OSM corridor frame.
// Keep an unbroken line from the mapped pedestrian crossings 919018188
// and 919018189. Terrace, water, trees and furniture are authored here.
import { depth, ramp, stairEnd } from './square-plan.js'

export const axis = 535,
  top = 106,
  toe = top - stairEnd
export const bays = [
  [69.69, 488.9, 0.0173],
  [132.48, 550.2, 0.01895],
]
export const pools = [
  [75.1, 544.4, 11.8, 8.4],
  [93.6, 543.02, 16.8, 5.64],
]
export const beds = [
  [55.4, 469, 5.6, 14.8],
  [55.4, 505.7, 5.6, 16.2],
  [64.1, 526, 3.6, 11.6],
  [64.1, 541, 3.6, 7.8],
  [62.4, 550.5, 12.24, 7.4],
  [76.4, 556, 8.4, 5.4],
  [91, 556, 10, 5.4],
  [109.6, 556, 16.2, 5.4],
  [121.9, 556, 5.6, 5.4],
  [155, 486, 31.5, 9.4],
  [151, 460, 20, 7.2],
  [178, 475, 5.2, 17.5],
]
export const kiosks = [
  [110, 518.62, 32, 4.14],
  [114, 544.45, 24, 10.1],
]
// Centroids of the four surveyed grass circles. The tree wells are
// small, the rest of the lawn is traversable.
export const roundBeds = [
  [77.65, 526.48],
  [88.92, 525.51],
  [103.76, 526.01],
  [115.23, 525.67],
]
export const posts = [axis - 2.7, axis - 0.9, axis + 0.9, axis + 2.7]
export const end = 126
export function atGrove(x, z) {
  return z > 455 && z < 560 && x > 49 && x < 131 && (z > 516.6 || x < 70)
}
export function upstairs(x, z) {
  return x >= toe && x <= end && Math.abs(z - axis) < 4.5
}
export function gardenY(x, z) {
  return upstairs(x, z) ? depth + ramp(top - x) : 0
}
// Reverse the direction of Samseong's three flights, but also translate
// the reference plane so heel and toe contact remain in tread-local space.
export function gardenFrame(x, z, a) {
  if (x < toe - 0.94 || x > top + 0.94 || Math.abs(z - axis) > 4.5) return null
  const u = top - x
  return { u, across: -Math.cos(a), back: Math.sin(a), base: ramp(u) }
}
export function groveFixtures(add) {
  for (const [x, z] of roundBeds) add(x, z, 0, 2.49, 2.49, 1.64)
  for (const [x, z, w, d] of beds) add(x, z, 0, w, d, 1.55)
  for (const [x, z, w, d] of pools) add(x, z, 0, w, d, 1.46)
  for (const [x, z, w, d] of kiosks) add(x, z, 0, w, d, 12.4)
  // A continuous parapet stops diagonal corner cuts onto the lower path.
  for (const s of [-1, 1]) add((toe + end) / 2, axis + s * 4.5, 0, end - toe + 0.2, 0.23, 3)
  add(end, axis, 0, 0.26, 9.26, 3)
  for (const z of posts) add(toe - 2.52, z, 0, 0.182, 0.182, 0.87)
  for (const [x, z, yaw] of bays) add(x - 1.4, z, yaw, 3.25, 13, 5)
}
