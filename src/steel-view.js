import * as T from 'three'
import { hallPoint, hallSpace, shear, innerWidth, lowRoof, deskZ } from './steel-plan.js'

// The front is the only transparent wall. Test all of it in homogeneous
// clip coordinates (including the part above the door). A corner behind the
// eye cannot be divided by w. Cull only if all eight miss the SAME plane.
const portal = []
for (const edge of [-12.2, 12.2])
  for (const depth of [-0.24, 0.38]) {
    const [x, z] = hallPoint(edge, depth)
    for (const y of [-0.2, lowRoof + 0.2]) portal.push(new T.Vector4(x, y, z, 1))
  }
const clip = new T.Matrix4(),
  p = new T.Vector4()
export function hallView(camera) {
  const { x, y, z } = camera.position
  if (y < 0.14 || y > lowRoof - 0.55 || z < 1809 || z > 1842 || x > 21 || x < -11) return 0
  const [u, d] = hallSpace(x, z)
  if (d < 0.58 || d > deskZ - 0.1 || Math.abs(u + d * shear) > innerWidth - 0.16) return 0
  clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  let all = 31
  for (const corner of portal) {
    p.copy(corner).applyMatrix4(clip)
    const w = p.w + 0.035
    all &=
      (p.x < -w ? 1 : 0) | (p.x > w ? 2 : 0) | (p.y < -w ? 4 : 0) | (p.y > w ? 8 : 0) | (p.z < -w ? 16 : 0)
    if (!all) return 1
  }
  return 2
}
