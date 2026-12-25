import * as T from 'three'
import { stepSurface, tread, flights } from './square-plan.js'
import { upper, lower } from './stride.js'
import { clamp } from './sim.js'
const frame = new T.Matrix4(),
  rot = new T.Quaternion(),
  scratch = new T.Vector3()
function underside(foot) {
  // Cache local shoe vertices once, including heel blocks and toe cap.
  // Both outfits share the same sole design.
  const a = []
  for (const child of foot.children) {
    if (!child.isMesh) continue
    child.updateMatrix()
    const geo = child.geometry.attributes.position
    for (let i = 0; i < geo.count; i++) {
      scratch.fromBufferAttribute(geo, i).applyMatrix4(child.matrix)
      if (scratch.y < 0.046) a.push(scratch.x, scratch.y, scratch.z)
    }
  }
  return new Float32Array(a)
}
function shoeGap(f, hips, limb) {
  const { thigh, shin, foot } = limb
  thigh.updateMatrix()
  shin.updateMatrix()
  foot.updateMatrix()
  const m = frame
    .copy(hips.matrix)
    .multiply(thigh.matrix)
    .multiply(shin.matrix)
    .multiply(foot.matrix).elements
  const mesh = (limb.sole ??= underside(foot))
  const k = f.u + f.across * m[12] + f.back * m[14],
    a = f.across * m[0] + f.back * m[2],
    b = f.across * m[4] + f.back * m[6],
    c = f.across * m[8] + f.back * m[10]
  const base = f.base + 0.009 + m[13]
  let gap = 2
  for (let j = 0; j < mesh.length; j += 3) {
    const x = mesh[j],
      y = mesh[j + 1],
      z = mesh[j + 2]
    const du = k + a * x + b * y + c * z
    gap = Math.min(gap, base + m[1] * x + m[5] * y + m[9] * z - stepSurface(du))
  }
  return gap
}
// Match cadence to the actual tread spacing instead of an arbitrary phase.
export function matchStairs(walk, cycle, f, dt, speed) {
  const sign = Math.sign(-f.back)
  const direction = Math.abs(f.back)
  if (direction < 0.74) return cycle
  const count = speed > 3.22 ? 2 : 1
  const stride = (2 * tread * count) / direction
  const shift = flights[1] - flights[0] - 13 * tread
  // Extra length of the two flat landings is absorbed between flights.
  let distance = f.u - flights[0] - 0.5 * tread + sign * 0.067
  for (let i = 1; i < 3; i++) distance -= shift * clamp((f.u - flights[i] + 1.86) / 1.86, 0, 1)
  if (count === 2) walk.contact = Math.min(walk.contact, 0.224)
  const next = 0.5 * walk.contact + (sign * distance) / (2 * tread * count)
  const gap = next - cycle - Math.round(next - cycle)
  walk.stride = stride
  return (cycle + clamp(gap, -dt * 2.94, dt * 2.94) + 2) % 1
}
export function stairPosture(f, active) {
  const inFlight = Math.min(...flights.map((u) => Math.max(u - f.u, 0, f.u - u - 10 * tread)))
  return clamp(1 - 1.17 * Math.max(0, inFlight - 0.31), 0, 1) * (0.074 + 0.058 * active)
}
// Project each sole onto the tread it spans. Keep both shin lengths fixed
// and share any unreachable drop through the hips.
export function fitTreads(hips, sides, shadow, f, jump) {
  hips.updateMatrix()
  let sink = 0
  for (const limb of sides) {
    const { pose, thigh } = limb
    const gap = shoeGap(f, hips, limb)
    const edge = 0.004 - gap
    const lift = pose.support ? 0 : Math.min(1, pose.plantar * 12)
    const dz = Math.max(edge, edge * (1 - lift) + lift * 0.084)
    const cos = Math.cos(thigh.rotation.z)
    const reach = Math.sqrt(Math.max(0.001, (upper + lower - 0.002) ** 2 - pose.z ** 2))
    const need = pose.y - (jump.air ? Math.max(0, dz) : dz) / cos
    if (pose.support) sink = Math.min(sink, (reach - need) * cos)
    limb.rise = dz
    limb.drop = Math.min(need, pose.support ? Infinity : reach)
  }
  hips.position.y += sink
  for (const limb of sides) {
    const { thigh, shin, foot, pose, contact } = limb
    const y = clamp(limb.drop + sink / Math.cos(thigh.rotation.z), 0.01, upper + lower - 0.002)
    const bend = Math.acos(
      clamp((y * y + pose.z ** 2 - upper ** 2 - lower ** 2) / (2 * upper * lower), -1, 1)
    )
    // Preserve the original foot orientation around the repaired knee chain.
    rot.copy(thigh.quaternion).multiply(shin.quaternion).multiply(foot.quaternion)
    thigh.rotation.x =
      Math.atan2(-pose.z, y) + Math.atan2(lower * Math.sin(bend), upper + lower * Math.cos(bend))
    shin.rotation.x = -bend
    foot.quaternion.copy(thigh.quaternion).multiply(shin.quaternion).invert().multiply(rot)
    pose.y = y
    pose.thigh = thigh.rotation.x
    pose.knee = -bend
    contact.position.y += limb.rise
  }
  shadow.position.y = 0.032 + stepSurface(f.u) - f.base
}
