import * as T from 'three'
import { bar, box, bake, material, mesh } from './models.js'

const up = new T.Vector3(0, 1, 0)
function makeSegment(parent, forearm, sign, climb, unit) {
  const part = new T.Group()
  part.name = forearm ? 'sleeve' : 'upper sleeve'
  parent.add(part)
  // Wrist -> elbow -> shoulder. Cuff, piping and transverse creases
  // share a single draw, independent of the hand on the steering wheel.
  const shape = climb
    ? forearm
      ? [
          [0, 0.029, 0x191d2a],
          [0.045, 0.035, 0x252531],
          [0.084, 0.038, 0x141823],
          [0.09, 0.039, 0xa04a27],
          [0.094, 0.037, 0x151927],
          [0.127, 0.037, 0xbc7758],
          [0.182, 0.038, 0xc9825f],
          [0.231, 0.044, 0xd18e6e],
          [0.281, 0.046, 0xcd8261],
          [0.333, 0.041, 0xbc7858],
        ]
      : [
          [0, 0.041, 0xb87456],
          [0.07, 0.046, 0xd59271],
          [0.181, 0.053, 0xcb835f],
          [0.19, 0.058, 0xc4532b],
          [0.242, 0.062, 0x24516a],
          [0.323, 0.067, 0x1d364b],
        ]
    : forearm
      ? [
          [0, 0.029, 0x222d37],
          [0.029, 0.039, 0x28313a],
          [0.051, 0.044, 0x1b2633],
          [0.062, 0.047, 0x0d151f],
          [0.074, 0.047, 0x0d151f],
          [0.078, 0.048, 0x78bfc7],
          [0.086, 0.049, 0x101924],
          [0.091, 0.052, 0xcb5931],
          [0.119, 0.056, 0xee7b3c],
          [0.131, 0.053, 0xc55229],
          [0.138, 0.055, 0xe27036],
          [0.181, 0.059, 0xdc592d],
          [0.225, 0.061, 0xd96031],
          [0.241, 0.059, 0xb34526],
          [0.252, 0.063, 0xea6f31],
          [0.276, 0.064, 0xe16532],
          [0.3, 0.059, 0xa8492f],
          [0.333, 0.062, 0xa94322],
        ]
      : [
          [0, 0.062, 0xc7522b],
          [0.055, 0.066, 0xe46a36],
          [0.104, 0.064, 0xcd4826],
          [0.222, 0.067, 0xe26c36],
          [0.323, 0.081, 0xab4729],
        ]
  const count = 16
  for (let i = 1; i < shape.length; i++) {
    const [b, r, color] = shape[i],
      [a, q] = shape[i - 1]
    const length = b - a
    const shade = unit && (!forearm || b > 0.11) ? (forearm || b < 0.13 ? 0xb792a1 : 0xdcb4bf) : color
    mesh(part, new T.CylinderGeometry(r, q, length, count, 1, true), material(shade), 0, (b + a) * 0.5, 0)
  }
  if (forearm && climb) {
    box(part, 0, 0.051, 0.035, 0.042, 0.048, 0.012, 0x19202c, 0.005)
    box(part, 0, 0.051, 0.042, 0.031, 0.033, 0.004, 0x244454, 0.002)
    for (let j = 0; j < 3; j++)
      box(part, 0, 0.043 + 0.007 * j, 0.045, 0.019 - 0.003 * j, 0.0018, 0.001, 0x92d9d8)
  } else if (forearm) {
    box(part, sign * 0.004, 0.178, 0.057, 0.026, 0.168, 0.005, 0x343746, 0.002)
    bar(part, [sign * 0.024, 0.097, 0.047], [sign * 0.027, 0.273, 0.057], 0.0018, 0xf2a46f)
    box(part, 0, 0.057, 0.044, 0.04, 0.022, 0.008, 0x4a6369, 0.002)
    box(part, 0, 0.054, 0.048, 0.024, 0.006, 0.0016, 0x7cffff)
  }
  bake(part)
  return part
}
const fore = 0.331,
  upper = 0.323
function align(m, a, b, l, d) {
  d.subVectors(b, a)
  m.position.copy(a)
  m.scale.y = d.length() / l
  m.quaternion.setFromUnitVectors(up, d.normalize())
}
export function createSleeves(cabin, tilt, wheel, seat, height, seatZ = 0.163) {
  const rig = new T.Group()
  rig.name = 'driver arms'
  cabin.add(rig)
  const sets = []
  let sides, active
  const makeSides = (climb, unit) =>
    [-1, 1].map((sign) => ({
      sign,
      upper: makeSegment(rig, false, sign, climb, unit),
      fore: wheel.makeCuff?.(sign, climb, unit) ?? makeSegment(rig, true, sign, climb, unit),
      shoulder: new T.Vector3(seat + sign * 0.194, height + 0.065, seatZ),
    }))
  const wrist = new T.Vector3(),
    pole = new T.Vector3(),
    axis = new T.Vector3(),
    elbow = new T.Vector3()
  rig.visible = false
  return (inside, climb = false, unit = false) => {
    rig.visible = inside
    if (!inside) return
    const pattern = (wheel.makeCuff ? 3 : 0) + (unit ? 2 : Number(climb))
    if (active !== pattern) {
      active = pattern
      rig.clear()
      sides = sets[pattern] ??= makeSides(climb, unit)
      for (const pair of sides) rig.add(pair.upper, pair.fore)
    }
    for (const item of sides) {
      const { sign, shoulder } = item
      const cuff = wheel.userData.wrist
      if (cuff) wrist.set(sign * cuff[0], cuff[1], cuff[2])
      else wrist.set(sign * 0.171, -0.019, 0.038)
      wrist.applyQuaternion(wheel.quaternion).applyQuaternion(tilt.quaternion).add(tilt.position)
      axis.subVectors(shoulder, wrist)
      const d = Math.max(0.001, axis.length())
      axis.divideScalar(d)
      const ratio = (fore * fore - upper * upper + d * d) / (2 * d)
      const span = Math.sqrt(Math.max(0, fore * fore - ratio * ratio))
      pole.set(0.38 * sign, -1, 0.18)
      pole.addScaledVector(axis, -pole.dot(axis)).normalize()
      elbow.copy(wrist).addScaledVector(axis, ratio).addScaledVector(pole, span)
      align(item.fore, wrist, elbow, fore, pole)
      align(item.upper, elbow, shoulder, upper, pole)
    }
  }
}
