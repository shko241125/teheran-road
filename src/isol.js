import * as T from 'three'
import { mesh } from './models.js'
import { canvasTexture } from './city.js'
import { fitTreads, matchStairs, stairPosture } from './stair-pose.js'
import { earpiece } from './ear-contact.js'
import { gait, hipHeight, footPose } from './stride.js'
import { perform } from './effort.js'
import { weightShift } from './balance.js'
import { clamp } from './sim.js'

function pivot(parent, x = 0, y = 0, z = 0) {
  const joint = new T.Group()
  parent.add(joint)
  joint.position.set(x, y, z)
  return joint
}
// Simulation anchors for stairs, hand props and contact shadows. Only the
// native GLB is drawn, including during equipment and mission changes.
function targets(body, hips, s) {
  const shoulder = pivot(body, 0.171 * s, 0.466, 0.005),
    elbow = pivot(shoulder, 0, -0.263),
    hand = pivot(elbow, 0, -0.227)
  hand.userData.grip = (amount) => {
    hand.userData.curl = amount
  }
  const thigh = pivot(hips, 0.081 * s, -0.031),
    shin = pivot(thigh, 0, -0.416),
    foot = pivot(shin, 0, -0.395)
  const sole = new Float32Array([
    -0.038, -0.098, -0.176, 0.038, -0.098, -0.176, -0.039, -0.098, 0.045, 0.039, -0.098, 0.045,
  ])
  return { s, thigh, shin, foot, shoulder, elbow, hand, sole }
}
// A lightweight silhouette covers the first driving frame. Only switch
// after the player has requested the original GLB in the field or studio.
let decoded = false
export const hasIsol = () => decoded
export function driver(parent, seat, climb, classic) {
  const torso = pivot(parent, ...seat.toArray())
  torso.name = 'driver close'
  let drive, attempt
  // A failed download must never turn into a request on every draw.
  let retryAt = 0,
    backoff = 2500
  const load = () => {
    attempt = import('./field-unit.js')
      .then((m) => m.drivingIsol(torso, climb, classic))
      .then((fn) => {
        drive = fn
        decoded = true
      })
      .catch((e) => {
        console.warn('Isol driver', e)
        retryAt = performance.now() + backoff
        backoff = Math.min(30000, backoff * 2)
        attempt = null
      })
  }
  load()
  return {
    torso,
    get ready() {
      return !!drive
    },
    update(dt, steer, helmet, outfit, wheel) {
      if (drive) drive(dt, steer, helmet, outfit, wheel)
      else if (!attempt && performance.now() >= retryAt) load()
    },
  }
}
export function runner(climb = false, classic = false) {
  const root = new T.Group(),
    hips = pivot(root, 0, 0.935),
    body = pivot(hips)
  const head = pivot(body, 0, 0.644, -0.014)
  const sides = [-1, 1].map((s) => targets(body, hips, s))
  const shadeMap = canvasTexture(96, 96, (c) => {
    const gradient = c.createRadialGradient(48, 48, 6, 48, 48, 48)
    gradient.addColorStop(0, '#030511c0')
    gradient.addColorStop(1, '#03041100')
    c.fillStyle = gradient
    c.fillRect(0, 0, 96, 96)
  })
  const shade = new T.MeshBasicMaterial({ map: shadeMap, depthWrite: false, transparent: true })
  const footOrient = new T.Quaternion(),
    setFoot = new T.Euler(0, 0, 0, 'YXZ')
  const shadow = mesh(root, new T.PlaneGeometry(1.04, 1.05), shade, 0, 0.035, 0)
  shadow.rotation.x = -Math.PI / 2
  for (const s of sides) {
    s.contact = mesh(root, new T.PlaneGeometry(0.285, 0.456), shade, 0, 0.034, 0)
    s.contact.rotation.x = -Math.PI / 2
  }
  const balance = weightShift(),
    expressionRig = perform()
  let shifting, field, frame, outfit
  let status = 'loading'
  function load() {
    status = 'loading'
    import('./field-unit.js')
      .then((m) => m.fieldUnit(root, hips, body, head, sides, climb, classic))
      .then((result) => {
        field = result
        decoded = true
        field.dress(outfit)
        status = 'ready'
      })
      .catch((error) => {
        status = 'fallback'
        console.warn('한이솔 모델을 불러오지 못했습니다', error)
      })
  }
  load()
  let cycle = 0,
    t = 0,
    motion = 0,
    crouch = 0,
    speed = 0,
    emotion = 0,
    look = 0
  return {
    root,
    classic,
    outfit(value) {
      if (value === outfit) return
      outfit = value
      field?.dress(outfit)
    },
    retry() {
      if (status === 'fallback') load()
      else if (field?.unit.userData.fit === 'fallback') field.dress(outfit, true)
    },
    get model() {
      return field?.unit
    },
    get uniform() {
      return status === 'ready' ? field.unit.userData.fit : status
    },
    street() {
      if (frame?.listen) field.pose(frame)
    },
    gesture() {
      if (frame) frame.listen = 1
    },
    listen: (helmet, t) => earpiece(sides[1], head, helmet, t),
    climb,
    head,
    body,
    hips,
    sides,
    get stride() {
      return {
        cycle,
        speed,
        motion,
        air: !!shifting?.jump.air,
        bank: shifting?.bank,
        dodge: shifting?.dodge,
        pivot: shifting?.pivot,
        land: shifting?.jump.land,
      }
    },
    update(
      dt,
      v,
      handTime = 0,
      helmet = true,
      expression = 0,
      gaze = 0,
      articulation = 0,
      shut = 0,
      travel = null
    ) {
      body.position.set(0, 0, 0)
      emotion += (clamp(expression, -1, 1) - emotion) * (1 - Math.exp(-dt * 7.84))
      // Target tracking already integrates eye & neck lag in world time.
      // A second filter here would let the head catch up to the eyes.
      const lab = travel?.lab
      const scan = lab?.scan != null && field ? field.scan(lab.scan) : null
      if (lab) {
        if (lab.mood != null) emotion = lab.mood
        look = scan ? clamp(scan.y * 0.67, -0.94, 0.94) : lab.gaze
      }
      const watch = travel?.fixation
      if (watch) look = -watch.look
      else if (!lab) look += (clamp(gaze, -1, 1) - look) * (1 - Math.exp(-dt * 14))
      t += dt
      const target = clamp(Math.abs(v) / 1.52, 0, 1)
      motion += (target - motion) * (1 - Math.exp(-dt * 19))
      if (Math.abs(v) > 0.1) speed += (Math.abs(v) - speed) * (1 - Math.exp(-dt * 15))
      const ease = clamp(handTime / 0.83, 0, 1)
      crouch = handTime ? ease * ease * (3 - 2 * ease) : crouch * Math.exp(-dt * 9)
      const weight = (shifting = balance(dt, v, travel, crouch))
      const j = weight.jump
      const walk = gait(speed),
        pace = walk.sprint
      cycle = (cycle + 1 + ((dt * v) / walk.stride) * (1 - j.tuck)) % 1
      const stairs = travel?.stair
      if (stairs && Math.abs(v) > 0.21 && !j.air && !weight.dodge)
        cycle = matchStairs(walk, cycle, stairs, dt, speed)
      const beat = cycle * 2 * Math.PI,
        step = motion * Math.sin(beat),
        reach = motion * Math.cos(beat)
      const active = motion * (1 - crouch) * (1 - 0.5 * j.tuck)
      const relaxed =
        climb && !weight.dodge && !j.air
          ? (1 - motion) ** 3 * (1 - crouch) ** 3 * (1 - j.land) * (1 - j.launch)
          : 0
      const rest = relaxed * (0.86 + 0.14 * Math.sin(t * 1.36))
      weight.ready = relaxed
      weight.rest = rest
      const height =
        hipHeight(cycle, pace, active) -
        0.346 * crouch -
        weight.sink -
        0.016 * relaxed -
        (stairs ? stairPosture(stairs, active) : 0)
      hips.position.set(
        0.016 * step + 0.024 * weight.bank + weight.shift + 0.027 * rest,
        height + j.height,
        0.076 * crouch + 0.048 * j.land + 0.034 * j.launch
      )
      shadow.scale.setScalar(1 + 0.41 * j.height)
      hips.rotation.y = (0.104 + 0.083 * pace) * reach
      body.rotation.set(
        -0.094 * active -
          0.145 * pace * active -
          0.566 * crouch +
          0.009 * Math.sin(t * 2.96) +
          weight.pitch,
        -(0.221 + pace * 0.164) * reach - 0.117 * crouch + weight.twist - 0.124 * relaxed,
        0.04 * step - 0.027 * crouch + weight.roll + 0.036 * rest
      )
      head.rotation.set(
        0.079 * active +
          0.097 * pace * active +
          0.149 * crouch +
          0.014 * Math.cos(t * 3.03) -
          weight.pitch * 0.61,
        0.111 * reach + 0.058 * Math.sin(t * 1.334) + weight.headTurn + 0.108 * relaxed,
        -0.019 * step - weight.roll * 0.55 - 0.083 * rest
      )
      const voice = travel?.voice
      if (voice) {
        head.rotation.x += voice.pitch || 0
        head.rotation.y += voice.turn || 0
        head.rotation.z += voice.lean || 0
      }
      if (watch) {
        head.rotation.x += watch.pitch
        head.rotation.y += watch.yaw - 0.047 * Math.sin(t * 1.334)
        head.rotation.z += watch.roll
      }
      if (lab) {
        head.rotation.x += clamp(lab.nod + (scan ? (scan.x + 0.12) * 0.68 : 0), -0.31, 0.32)
        head.rotation.y += clamp(lab.turn + (scan ? scan.y * 0.635 : 0), -0.85, 0.85)
        if (scan) head.rotation.z += scan.z * 0.49
      }

      const effort = expressionRig(dt, v, j, weight.dodge)
      const detail = watch
        ? {
            ...effort,
            beacon: watch,
            vertical: effort.vertical + watch.down,
            attention: Math.max(effort.attention, watch.interest),
          }
        : effort
      const breath = (0.11 + 0.38 * effort.heat) * Math.max(0, 0.34 + 0.66 * Math.sin(2.96 * t + 0.16))
      // A deliberate smile or a radio line still takes precedence over a
      // passing effort. A neutral face is free to react to the whole move.
      const feeling = emotion - (1 - Math.abs(emotion)) * effort.brow
      field?.face(
        t,
        dt,
        beat,
        active,
        head.rotation.y,
        crouch,
        helmet,
        feeling,
        clamp(look + 0.84 * weight.look, -1, 1),
        voice
          ? voice.drive * voice.jaw +
              (1 - voice.drive) * Math.max(breath * (1 - 0.54 * effort.brow), effort.exhale)
          : Math.max(breath * (1 - 0.54 * effort.brow), articulation, effort.exhale),
        shut,
        voice
          ? {
              ...effort,
              vertical: effort.vertical + (voice.down || 0),
              round: voice.round,
              spread: voice.spread,
            }
          : detail
      )
      for (const limb of sides) {
        const { s, thigh, shin, foot, shoulder, elbow, hand, contact } = limb
        const pose = footPose(walk, cycle, s, active, height, hips.rotation.y, crouch, weight)
        limb.pose = pose
        if (weight.dodge || relaxed > 0.001 || travel?.stair)
          thigh.rotation.set(pose.thigh, 0, pose.spread, 'ZXY')
        else thigh.rotation.set(pose.thigh, 0, s * (0.094 * active * pose.lift + 0.161 * crouch), 'XYZ')
        shin.rotation.x = pose.knee
        setFoot.set(pose.pitch, 0.053 * s + pose.turning - s * 0.126 * relaxed, -0.038 * s * crouch, 'YXZ')
        footOrient.setFromEuler(setFoot)
        foot.quaternion
          .copy(hips.quaternion)
          .multiply(thigh.quaternion)
          .multiply(shin.quaternion)
          .invert()
          .multiply(footOrient)
        const pet = s === -1 ? crouch : 0
        const dodge = weight.dodge
        const counter = dodge
          ? s * dodge.side * (0.431 * dodge.load - 0.839 * dodge.reach + 0.61 * dodge.plant)
          : 0
        const reverse = Math.cos(pose.phase * 2 * Math.PI - Math.PI * walk.contact + 0.531) * active
        const swing = Math.sin(pose.phase * 2 * Math.PI - Math.PI * walk.contact) * active
        shoulder.rotation.set(
          (0.463 + 0.427 * pace) * swing -
            0.086 -
            0.226 * active -
            0.131 * pace * active +
            crouch * 0.362 +
            pet * 0.67 -
            s * j.lead * j.tuck * 0.673 -
            0.481 * j.launch +
            0.119 * j.land +
            counter +
            (s === 1 ? -0.19 : 0.089) * rest,
          -0.076 * s * active,
          s *
            (0.137 +
              0.05 * active +
              0.095 * pace * active -
              0.319 * pet +
              weight.spring * 0.62 +
              0.125 * Math.abs(weight.bank))
        )
        elbow.rotation.set(
          0.198 +
            (s === 1 ? 0.436 : 0.103) * rest +
            active * (0.356 + 0.799 * pace + 0.107 * reverse) +
            pet * 0.653 +
            0.295 * j.launch +
            (dodge?.reach || 0) * 0.739 -
            0.22 * j.tuck * active,
          s * 0.122 * active,
          0
        )
        hand.rotation.set(-0.071 + 0.182 * pet, -s * (0.044 + 0.787 * pet), 0.027 * s)
        const grip =
          0.24 +
          0.296 * active * pace +
          0.044 * active * (1 + s * Math.sin(beat)) +
          0.113 * j.tuck +
          0.024 * Math.sin(t * 1.79)
        hand.userData.grip(grip * (1 - 0.968 * pet))
        contact.visible = !j.air && pose.plantar < 0.18
        contact.position.set(s * 0.091 + hips.position.x + pose.lateral, 0.032, pose.z - 0.052)
        contact.scale.setScalar(1 - 0.61 * pose.plantar)
      }
      if (travel?.stair) fitTreads(hips, sides, shadow, travel.stair, j)
      else shadow.position.y = 0.035
      if (field) {
        frame = {
          t,
          v,
          cycle,
          motion,
          crouch,
          weight,
          scan: lab?.scan,
          preview: lab?.clip,
          time: lab?.time,
          radio: !!voice,
        }
        field.pose(frame)
      }
    },
  }
}
