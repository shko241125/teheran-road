// Motion drives performance, including when the same actor is shown in the
// street and in slow motion. Time is the actor's clock, never the page clock.
// Vertical offsets are in the portrait atlas, positive towards the ground.
const unit = (x) => Math.max(0, Math.min(1, x))
const smooth = (x) => {
  const a = unit(x)
  return a * a * (3 - 2 * a)
}
const follow = (old, next, k, dt) => old + (next - old) * (1 - Math.exp(-k * dt))

export function perform() {
  // Reuse the result object. A paused camera can redraw this pose as many
  // times as necessary without advancing breathing or clearing a reaction.
  const pose = { attention: 0, vertical: 0, brow: 0, exhale: 0, heat: 0 }
  return (dt, v, j, d) => {
    if (!dt) return pose
    const run = unit((Math.abs(v) - 2.35) * 0.25)
    const load = d?.load || 0,
      reach = d?.reach || 0,
      plant = d?.plant || 0
    const action = unit(j.launch + (j.air ? 1 : 0) + 0.8 * j.land + load + reach + 0.79 * plant)
    const brace = unit(
      0.78 * j.launch + 0.44 * j.tuck + 0.78 * j.land + 0.74 * load + 0.36 * reach + 0.42 * plant
    )
    // Sight the gap during compression, then acquire the landing patch
    // before the impact rather than after the knees have already flexed.
    const ground = smooth((j.s - 0.24) / 0.43)
    const pitch =
      -2.76 * j.launch +
      (j.air ? -2.42 + 7.42 * ground : 0) +
      3.56 * j.land -
      0.91 * load +
      0.86 * reach +
      3.94 * plant
    const attention = Math.max(0.42 * run, action)
    const brow = unit(0.28 * run + brace)
    const out = unit(0.13 * j.launch + 0.59 * j.land + 0.18 * reach + 0.41 * plant)
    const effort = Math.max(run, 0.76 * action)
    pose.attention = follow(pose.attention, attention, attention > pose.attention ? 39 : 9, dt)
    pose.vertical = follow(pose.vertical, pitch, action > 0.2 ? 29 : 12, dt)
    pose.brow = follow(pose.brow, brow, brow > pose.brow ? 24 : 8.5, dt)
    pose.exhale = follow(pose.exhale, out, out > pose.exhale ? 20 : 7.3, dt)
    pose.heat = follow(pose.heat, effort, effort > pose.heat ? 1.64 : 0.48, dt)
    return pose
  }
}
