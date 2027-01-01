// Drive the complete, uncut Han Isol GLB. No secondary head, throat or
// face shell. GLB split boundaries keep the same bind matrix and bones.
import * as T from 'three'
import { loadIsol, fittedLook } from './cast-model.js'
import { portrait, uniformMaterial } from './isol-portrait.js'
import { wardrobe } from './wardrobe.js'
import { clamp } from './sim.js'
const V = () => new T.Vector3(),
  Q = () => new T.Quaternion()
const { PI, sin, cos, abs, max, min } = Math
async function actor(parent, climb, classic) {
  const { root: unit, animations, bones: by } = await loadIsol()
  const gear = []
  let shell, hands, closet, outfit
  const sets = new Map()
  unit.traverse((o) => {
    if (!o.isSkinnedMesh) return
    const key = o.material.name
    if (key === 'cloth') {
      shell = o
      shell.name = 'Isol • field suit'
      if (climb || classic) uniformMaterial(o.material, climb, classic)
    }
    if (key === 'hands') hands = o
    if (['zip', 'hem', 'zip_slider', 'cloth'].includes(key)) gear.push(o)
  })
  const face = portrait(unit, by)
  const samples = new Map(),
    blend = Q()
  // Source animations carry translations at root + hips. In the street
  // the simulation owns these two tracks to avoid double root motion.
  function sample(id, phase, weight = 1, position = false) {
    if (!weight) return
    let clip = samples.get(id)
    if (!clip) {
      const source = animations.find((c) => c.name === id)
      clip = {
        duration: source.duration,
        tracks: source.tracks.map((t) => {
          const [name, property] = t.name.split('.')
          return { bone: by[name], rotation: property === 'quaternion', curve: t.createInterpolant() }
        }),
      }
      samples.set(id, clip)
    }
    for (const { bone, rotation, curve } of clip.tracks) {
      if (!bone) continue
      if (rotation) {
        const q = blend.fromArray(curve.evaluate(clip.duration * phase)).normalize()
        if (weight === 1) bone.quaternion.copy(q)
        else bone.quaternion.slerp(q, weight)
      } else if (position) bone.position.fromArray(curve.evaluate(clip.duration * phase))
    }
  }
  // Change all visible pieces in one frame. A late download may fill the
  // cache, but cannot replace a newer selection, including a cancellation.
  unit.userData.fit = 'ready'
  unit.userData.look = 'jacket'
  function show(value) {
    const key = value?.look
    const mix = value && !key
    if (mix) closet ??= wardrobe(unit, shell)
    closet?.choose(mix ? value : null)
    for (const obj of gear) obj.visible = !value
    hands.visible = !key
    for (const [name, parts] of sets) for (const part of parts) part.visible = key === name
    unit.userData.look = key || (mix ? 'custom' : 'jacket')
    unit.userData.fit = 'ready'
  }
  function dress(value, retry = false) {
    if (!retry && outfit === value) return
    outfit = value
    const key = value?.look
    if (!key || sets.has(key)) return show(value)
    unit.userData.fit = 'loading'
    fittedLook(key, shell)
      .then((parts) => {
        if (outfit !== value) return
        if (!sets.has(key)) {
          sets.set(key, parts)
          shell.parent.add(...parts)
        }
        show(value)
      })
      .catch((e) => {
        if (outfit !== value) return
        unit.userData.fit = 'fallback'
        console.warn('의상을 불러오지 못했습니다', e)
      })
  }
  parent.add(unit)
  return { unit, by, sample, face, dress, drape: () => closet?.drape() }
}
// Rotate an existing link onto a desired direction, preserving its twist.
function solver() {
  const inverse = Q(),
    delta = Q(),
    from = V(),
    to = V()
  return (bone, child, src, dst, mix = 1) => {
    bone.parent.getWorldQuaternion(inverse).invert()
    from.copy(child.position).applyQuaternion(bone.quaternion).normalize()
    to.subVectors(dst, src).normalize().applyQuaternion(inverse)
    delta.setFromUnitVectors(from, to).multiply(bone.quaternion)
    bone.quaternion.slerp(delta, mix)
  }
}
export async function fieldUnit(root, hips, body, head, sides, climb, classic) {
  const a = await actor(root, climb, classic)
  const { by, unit, sample } = a
  const q = Q(),
    sole = Q(),
    joint = V(),
    goal = V(),
    start = V(),
    axis = V(),
    pole = V(),
    camera = V(),
    ang = new T.Euler()
  const solve = solver()
  const legs = sides.map((l) => {
    const side = l.s > 0 ? 'R' : 'L',
      get = (part) => by[part + '_' + side]
    return {
      l,
      leg: get('thigh'),
      shin: get('shin'),
      ankle: get('foot'),
      upper: get('upperarm'),
      arm: get('forearm'),
      hand: get('hand'),
    }
  })
  function limb({ l, leg, shin, ankle, upper, arm, hand }, gesture) {
    const first = shin.position.length(),
      second = ankle.position.length()
    leg.getWorldPosition(start)
    l.foot.getWorldPosition(goal)
    goal.y -= 0.01
    axis.subVectors(goal, start)
    const d = clamp(axis.length(), 0.04, first + second - 0.0001)
    axis.normalize()
    const along = (first * first - second * second + d * d) / (2 * d)
    pole.set(l.s * 0.104, 0, -1).applyQuaternion(hips.getWorldQuaternion(q))
    pole.addScaledVector(axis, -axis.dot(pole)).normalize()
    joint
      .copy(start)
      .addScaledVector(axis, along)
      .addScaledVector(pole, Math.sqrt(max(0, first * first - along * along)))
    solve(leg, shin, start, joint)
    solve(shin, ankle, joint, goal)
    shin.getWorldQuaternion(q).invert()
    ankle.quaternion.copy(q).multiply(l.foot.getWorldQuaternion(sole))
    if (gesture > 0) {
      upper.getWorldPosition(start)
      l.elbow.getWorldPosition(joint)
      l.hand.getWorldPosition(goal)
      solve(upper, arm, start, joint, gesture)
      arm.getWorldPosition(joint)
      solve(arm, hand, joint, goal, gesture)
    }
  }
  return {
    ...a,
    scan(t) {
      // Sweep, dwell, check the second side, return to the signal.
      const u = PI * 0.5 * t
      return ang.set(
        -0.1 + 0.113 * sin(2 * u + 0.8),
        1.15 * Math.tanh(1.45 * sin(u + 0.34)),
        -0.108 * sin(u + 0.4)
      )
    },
    pose({ t, v, cycle, motion, crouch, weight, listen, scan, preview, time, radio }) {
      const j = weight.jump,
        air = j.tuck
      const sprint = clamp((abs(v) - 2.35) / 4, 0, 1)
      const phase = v < 0 ? (1 - cycle) % 1 : cycle
      const gait = v < 0 ? 'reverse' : sprint > 0.65 ? 'sprint' : sprint > 0.1 ? 'run' : 'walk'
      unit.userData.motion =
        preview || (scan != null ? 'scan' : air > 0.08 ? 'jump_up' : motion > 0.08 ? gait : 'idle')
      by.root.position.set(0, 0, 0)
      sample('idle', (t % 4.2) / 4.2)
      if (preview) {
        // Keep the root travel in a seated rehearsal, separate from play.
        const u = time % 3.4
        const id = u < 0.86 ? 'enter_car' : u < 2.53 ? 'drive' : u < 3.3 ? 'exit_car' : 'idle'
        const f =
          id === 'enter_car'
            ? u / 0.86
            : id === 'exit_car'
              ? (u - 2.53) / 0.77
              : id === 'drive'
                ? (u - 0.86) / 1.67
                : 0
        sample(id, f, 1, true)
        unit.userData.motion = id
      } else {
        sample('walk', phase, motion)
        sample('run', phase, clamp(sprint * 2, 0, 1) * motion)
        sample('sprint', phase, clamp(sprint * 2 - 1, 0, 1) * motion)
        if (air > 0) sample('jump_up', clamp(0.12 + j.s * 0.84, 0, 1), min(1, air * 1.4))
        if (radio && motion < 0.1) sample('talk', (t % 4.2) / 4.2, 0.52)
        by.hips.position.copy(hips.position)
        by.hips.position.y += 0.013
        by.hips.quaternion.slerp(hips.quaternion, 0.77)
        by.spine.rotateX(body.rotation.x * 0.5)
        by.chest.rotateX(body.rotation.x * 0.32)
        by.chest.rotateY(body.rotation.y * 0.64)
        by.spine.rotateZ(body.rotation.z * 0.76)
        const gesture = clamp(crouch * 1.16 + (weight.dodge ? 1 : 0) + (listen || 0), 0, 1)
        for (const leg of legs) limb(leg, gesture)
      }
      for (const [bone, mix] of [
        [by.neck, 0.33],
        [by.head, 0.67],
      ]) {
        bone.rotateY(head.rotation.y * mix)
        bone.rotateX(head.rotation.x * mix)
        bone.rotateZ(head.rotation.z * mix)
      }
      // A camera locator on the original head. The skin never follows the locator.
      by.head.localToWorld(camera.set(-0.003, 0.061, -0.013))
      head.position.copy(body.worldToLocal(camera))
      a.drape()
    },
  }
}
export async function drivingIsol(torso, climb, classic) {
  const a = await actor(torso, climb, classic)
  const { by, unit } = a
  const target = V(),
    elbow = V(),
    shoulder = V(),
    axis = V(),
    pole = V(),
    q = Q(),
    solve = solver()
  const grip = Q(),
    inverse = Q(),
    direction = V(),
    local = V(),
    bias = V()
  const neutral = { L: Q(), R: Q() }
  unit.position.set(0, 0, 0)
  unit.name = 'Isol • driver'
  let t = 0
  return (dt, steer, helmet, outfit, wheel) => {
    t += dt
    a.dress(outfit)
    const bike = wheel.userData.nativeVehicle === 'scooter'
    // Pivot over the saddle, bringing the outside shoulder into reach
    // of the handlebar at full lock without stretching either forearm.
    const pitch = bike ? -0.163 : 0
    unit.rotation.set(pitch, Math.PI, 0)
    unit.position.set(0, 0.782 * (1 - Math.cos(pitch)), -0.782 * Math.sin(pitch))
    a.sample(bike ? 'ride' : 'drive', (t % 3) / 3, 1, true)
    // Save the unsteered palm basis relative to the seat. The native
    // steering clip poses the torso, while IK locks the knuckles to the rim.
    torso.getWorldQuaternion(inverse).invert()
    for (const side of ['L', 'R']) by['hand_' + side].getWorldQuaternion(neutral[side]).premultiply(inverse)
    if (!bike) a.sample('steer', 0.5 - steer * 0.47, abs(steer) * 0.82)
    for (const s of [-1, 1]) {
      const key = s < 0 ? 'L' : 'R'
      const upper = by['upperarm_' + key],
        fore = by['forearm_' + key],
        hand = by['hand_' + key]
      const knuckle = by['finger3_1_' + key]
      local.copy(knuckle.position).applyQuaternion(neutral[key]).normalize()
      direction.set(bike ? 0 : -s * 0.016, bike ? -0.019 : 0.011, -0.09).normalize()
      grip.setFromUnitVectors(local, direction).multiply(neutral[key])
      wheel.getWorldQuaternion(q)
      grip.premultiply(q)
      wheel.localToWorld(bike ? target.set(s * 0.294, 0.029, -0.043) : target.set(s * 0.192, 0.003, -0.005))
      target.sub(bias.copy(knuckle.position).applyQuaternion(grip))
      upper.getWorldPosition(shoulder)
      axis.subVectors(target, shoulder)
      const a = fore.position.length(),
        b = hand.position.length(),
        d = clamp(axis.length(), 0.04, a + b - 0.001)
      axis.normalize()
      const mid = (a * a - b * b + d * d) / (2 * d)
      pole.set(0.44 * s, -1, 0.18).applyQuaternion(torso.getWorldQuaternion(q))
      pole.addScaledVector(axis, -axis.dot(pole)).normalize()
      elbow
        .copy(shoulder)
        .addScaledVector(axis, mid)
        .addScaledVector(pole, Math.sqrt(max(0, a * a - mid * mid)))
      solve(upper, fore, shoulder, elbow)
      solve(fore, hand, elbow, target)
      hand.quaternion.copy(fore.getWorldQuaternion(q).invert()).multiply(grip)
      // Curl the four fingers around the measured 35 mm rim section.
      // The thumb keeps the opposing grip from drive/ride.
      for (let i = 2; i <= 5; i++) {
        const base = by['finger' + i + '_1_' + key],
          knuckle = by['finger' + i + '_2_' + key],
          tip = by['finger' + i + '_3_' + key]
        wheel.worldToLocal(base.getWorldPosition(local))
        const tangent = local.y
        const across = local.x
        const radius = (r) => Math.sqrt(max(0.01, r * r - tangent * tangent))
        const barZ = -0.035 + (Math.abs(across) - 0.294) * 0.49
        wheel.localToWorld(
          bike ? target.set(across, 0.002, barZ - 0.032) : target.set(s * radius(0.158), tangent, -0.023)
        )
        solve(base, knuckle, base.getWorldPosition(shoulder), target)
        wheel.localToWorld(
          bike ? target.set(across, -0.027, barZ - 0.009) : target.set(s * radius(0.149), tangent, 0.006)
        )
        solve(knuckle, tip, knuckle.getWorldPosition(shoulder), target)
      }
      if (bike) {
        const thigh = by['thigh_' + key],
          shin = by['shin_' + key],
          foot = by['foot_' + key]
        thigh.getWorldPosition(shoulder)
        torso.localToWorld(target.set(s * 0.142, 0.318, -0.239))
        axis.subVectors(target, shoulder)
        const l = shin.position.length(),
          r = foot.position.length(),
          len = clamp(axis.length(), 0.04, l + r - 0.001)
        axis.normalize()
        const along = (l * l - r * r + len * len) / (2 * len)
        pole.set(0.28 * s, 0, -1).applyQuaternion(torso.getWorldQuaternion(q))
        pole.addScaledVector(axis, -axis.dot(pole)).normalize()
        elbow
          .copy(shoulder)
          .addScaledVector(axis, along)
          .addScaledVector(pole, Math.sqrt(max(0, l * l - along * along)))
        solve(thigh, shin, shoulder, elbow)
        solve(shin, foot, elbow, target)
      }
    }
    by.neck.rotateY(-steer * 0.13)
    by.head.rotateY(-steer * 0.24)
    a.face(t, dt, 0, 0, -steer * 0.37, 0, helmet, -0.19, steer * 0.81)
    a.drape()
  }
}
