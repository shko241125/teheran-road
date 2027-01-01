// The centre of the car follows the simulated path. Find the yaw that
// cancels lateral travel at the rear axle over this render interval.
// angle = 0 points down -Z, positive angles turn toward +X.
const track = 0.813
const radius = 0.351
const wrap = Math.PI * 2
export function rollingPose() {
  return { x: 0, z: 0, yaw: 0, tangent: 0, angle: 0, fl: 0, fr: 0, rl: 0, rr: 0, ready: false }
}
function phase(value) {
  return value >= wrap ? value % wrap : value
}
export function rollTo(t, x, z, tangent, angle, wb, fit) {
  const frontTrack = fit?.frontTrack ?? track,
    rearTrack = fit?.rearTrack ?? track,
    r = fit?.radius ?? radius
  const dx = x - t.x,
    dz = z - t.z,
    a = t.yaw
  const distance2 = dx * dx + dz * dz
  const s = Math.sin(a),
    c = Math.cos(a)
  const ahead = dx * s - dz * c
  if (!t.ready || distance2 > 49 || ahead < -0.0001 || Math.cos(tangent - t.tangent) < 0.7) {
    // A newly visible vehicle or a jump across the end of a road.
    t.ready = true
    t.yaw = tangent - Math.atan(0.5 * Math.tan(angle))
    t.angle = angle
  } else if (distance2 > 1e-12) {
    const lateral = dx * c + dz * s
    const half = Math.atan2(lateral, wb + ahead)
    const chord = 2 * Math.sin(half)
    const advance = ahead * Math.cos(half) + lateral * chord * 0.5
    const left = advance + frontTrack * chord,
      right = advance - frontTrack * chord,
      front = wb * chord
    t.rl = phase(t.rl + (advance + rearTrack * chord) / r)
    t.rr = phase(t.rr + (advance - rearTrack * chord) / r)
    t.fl = phase(t.fl + Math.hypot(left, front) / r)
    t.fr = phase(t.fr + Math.hypot(right, front) / r)
    t.yaw = a + 2 * half
    // Forward velocity at the front axle is equal to that at the rear.
    // Its lateral component is twice that at the centre of the car.
    t.angle = Math.atan(2 * Math.tan(tangent - t.yaw))
  }
  t.tangent = tangent
  t.x = x
  t.z = z
  return t
}
