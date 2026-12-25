import * as T from 'three'
import { eased } from './cloth-parts.js'
export function bone(parent, x, y, z) {
  const joint = new T.Bone()
  joint.position.set(x, y, z)
  parent.add(joint)
  return joint
}
// Bind one continuous panel in parent space. A half-angle helper joint
// on deep bends carries the outer kneecap through the arc. Distribute its
// weight across the other two bones behind the knee so cloth can gather.
// Let the cloth slide further on the inside of a bend, preserving volume
// across the point of the elbow or knee on the opposite side.
export function bendPanel(parent, rest, upper, lower, name, span = 0.061, direction = 1, guide = null) {
  const g = rest.geometry
  const vertices = g.attributes.position
  const joints = new Uint16Array(vertices.count * 4),
    weight = new Float32Array(vertices.count * 4)
  for (let k = 0; k < vertices.count; k++) {
    const extent = Math.max(0.024, span - 0.367 * vertices.getZ(k) * direction)
    const t = (lower.position.y - vertices.getY(k)) / extent
    const f = eased(0.5 + t * 0.5)
    if (guide) {
      const outer = 1 - 0.68 * eased(0.5 + vertices.getZ(k) / 0.115)
      const centre = outer * (1 - eased(Math.abs(t)))
      const lo = outer * eased(t) + (1 - outer) * f
      weight[4 * k] = Math.max(0, 1 - lo - centre)
      weight[4 * k + 1] = lo
      weight[4 * k + 2] = centre
      joints[4 * k + 2] = weight[4 * k + 2] ? 2 : 0
    } else {
      weight[4 * k] = 1 - f
      weight[4 * k + 1] = f
    }
    joints[4 * k + 1] = weight[4 * k + 1] ? 1 : 0
  }
  g.setAttribute('skinIndex', new T.Uint16BufferAttribute(joints, 4))
  g.setAttribute('skinWeight', new T.Float32BufferAttribute(weight, 4))
  g.translate(upper.position.x, upper.position.y, upper.position.z)
  const inverse = [upper.position, upper.position.clone().add(lower.position)].map((v) =>
    new T.Matrix4().makeTranslation(-v.x, -v.y, -v.z)
  )
  const rig = [upper, lower]
  if (guide) {
    rig.push(guide)
    inverse.push(inverse[1].clone())
  }
  const surface = new T.SkinnedMesh(g, rest.material)
  surface.name = name
  surface.bind(new T.Skeleton(rig, inverse), new T.Matrix4())
  surface.frustumCulled = false
  surface.userData.keep = true
  parent.add(surface)
  return surface
}
