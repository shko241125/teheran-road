// Metres in the supplied body node's coordinates (forward = -Z).
// Hub heights, track half-widths and steering rim centres measured in the GLBs.
const fits = [
  ['sport', 4.581, 1.93, 1.215, 1.31, 0.815, 0.82, 0.352, 0.276, [-0.36, 0.685, -0.195]],
  ['hatch', 4.079, 1.942, 1.483, 1.275, 0.765, 0.765, 0.325, 0.204, [-0.35, 0.905, -0.465]],
  ['sedan', 4.883, 1.888, 1.426, 1.45, 0.8, 0.805, 0.35, 0.246, [-0.37, 0.835, -0.375]],
  ['taxi', 4.883, 1.888, 1.567, 1.45, 0.8, 0.805, 0.35, 0.246, [-0.37, 0.835, -0.375]],
  ['suv', 4.761, 2.098, 1.694, 1.375, 0.805, 0.805, 0.368, 0.246, [-0.37, 1.025, -0.415]],
  ['van', 5.247, 2.164, 2.008, 1.575, 0.845, 0.85, 0.352, 0.238, [-0.42, 1.145, -1.615]],
  ['truck', 5.22, 2.028, 2.305, 1.375, 0.755, 0.745, 0.345, 0.214, [-0.42, 1.395, -1.755]],
  ['bus', 11.572, 2.92, 3.3, 3, 1.075, 1.065, 0.485, 0.286, [-0.72, 1.365, -5.155]],
  ['patrol', 4.883, 1.888, 1.586, 1.45, 0.8, 0.805, 0.35, 0.246, [-0.37, 0.835, -0.375]],
  ['scooter', 1.976, 0.762, 1.186, 0.655, 0, 0, 0.245, 0.11, [0, 1.011, -0.227]],
]
export const vehicleFit = fits.map(
  ([key, length, width, height, back, frontTrack, rearTrack, radius, tread, hub]) => {
    const bike = key === 'scooter'
    const [x, y, z] = hub
    const origin = bike ? [0, 0.106, 0.17] : [x, y - 0.758, z + 0.39]
    return {
      key,
      length,
      width,
      height,
      bike,
      front: -back,
      back,
      frontTrack,
      rearTrack,
      radius,
      widthAtTyre: tread,
      hub,
      origin,
      eye: bike ? [0, 1.477, -0.054] : [x, y + 0.381, z + 0.389],
      face: bike ? [0, 1.49, 0.064] : [x, y + 0.332, z + 0.513],
      wheelbase: back * 2,
    }
  }
)
export const byModel = Object.fromEntries(vehicleFit.map((fit, i) => [fit.key, i]))

// Positive curvature is a right-hand turn. Each hub traces its own arc.
// Roll in the axle frame *before* the left rim's 180 degree installation.
export function wheelStep(fit, x, front, curvature, distance) {
  const along = 1 - x * curvature,
    across = front ? fit.wheelbase * curvature : 0
  return { yaw: -Math.atan2(across, along), roll: (-distance * Math.hypot(along, across)) / fit.radius }
}
export function spinWheels(root, fit, curvature, distance) {
  for (const pivot of root.children) {
    if (pivot.name !== 'knuckle') continue
    const p = pivot.position
    const { yaw, roll } = wheelStep(fit, p.x, p.z < 0, curvature, distance)
    pivot.rotation.y = yaw
    const spinner = pivot.children[0]
    spinner.rotation.x = (spinner.rotation.x + roll) % (2 * Math.PI)
  }
}
