import * as T from 'three'
import { eased } from './cloth-parts.js'

export function callGesture(t) {
  const ease = eased((t - 2.87) / 1.68),
    answer = eased((t - 3.16) / 0.65),
    end = eased((t - 5.2) / 1.56)
  const active = eased((t - 0.04) / 1.24) * (1 - end)
  return {
    ease,
    end,
    active,
    pitch: -0.104 + 0.167 * ease - 0.055 * Math.sin(3.32 * t) * answer - 0.132 * end,
    yaw: 0.205 - 0.283 * ease + 0.222 * end,
    lean: -0.045 - 0.072 * active + 0.041 * answer,
  }
}

const down = new T.Vector3(0, -1, 0)
const wrist = new T.Vector3(),
  ray = new T.Vector3(),
  fold = new T.Vector3(),
  joint = new T.Vector3()
const x = new T.Vector3(),
  y = new T.Vector3(),
  z = new T.Vector3()
const axes = new T.Matrix4(),
  lower = new T.Quaternion(),
  palm = new T.Quaternion()
const hold = new T.Quaternion().setFromEuler(new T.Euler(-2.49, 0.37, 0.02))
// In the right glove's listening pose, the index pad's outermost point
// lies (-56.249,102.353,93.116) mm from the wrist in the head axes.
// Solve in the torso frame, with the headset and helmet's different depths.
export function earpiece({ shoulder, elbow, hand }, head, helmet, t = 1) {
  const outward = 4 * t * (1 - t)
  wrist.set(
    (helmet ? 0.1245 : 0.098) + 0.05625,
    (helmet ? 0.003 : -0.018) - 0.10235,
    (helmet ? -0.005 : -0.002) - 0.09312
  )
  wrist.applyQuaternion(head.quaternion).add(head.position)
  wrist.lerp(ray.set(0.183, -0.094, -0.094), 1 - t)
  wrist.x += (0.022 + 0.096 * t * t) * outward
  wrist.z -= 0.131 * outward
  palm.copy(head.quaternion).multiply(hold)
  const a = elbow.position.length(),
    b = hand.position.length()
  ray.subVectors(wrist, shoulder.position)
  const d = Math.min(a + b - 0.001, Math.max(Math.abs(a - b) + 0.001, ray.length()))
  ray.normalize()
  const along = (a * a - b * b + d * d) / (2 * d)
  fold.set(0.196, -1, 0.396 - 1.111 * t)
  fold.addScaledVector(ray, -fold.dot(ray)).normalize()
  joint
    .copy(shoulder.position)
    .addScaledVector(ray, along)
    .addScaledVector(fold, Math.sqrt(Math.max(0, a * a - along * along)))
  shoulder.quaternion.setFromUnitVectors(down, y.subVectors(joint, shoulder.position).normalize())
  // Keep the back of the glove outwards as the forearm turns upwards.
  x.set(1, 0, 0).applyQuaternion(palm)
  x.lerp(z.set(1, 0, 0), 1 - t)
  y.subVectors(joint, wrist).normalize()
  z.crossVectors(x, y).normalize()
  x.crossVectors(y, z)
  lower.setFromRotationMatrix(axes.makeBasis(x, y, z))
  elbow.quaternion.copy(shoulder.quaternion).invert().multiply(lower)
  // Turn the hand into the pad after the elbow has risen. Early wrist
  // rotation causes a sharp bend as the forearm passes the shoulder.
  hand.quaternion.identity().slerp(lower.invert().multiply(palm), t ** 6)
  hand.userData.grip(0.236 + 0.222 * t, 0.21 + 0.203 * t, 0.097 * t)
}
