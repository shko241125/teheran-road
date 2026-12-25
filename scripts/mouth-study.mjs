import * as T from 'three'
import { construct } from '../src/head-mesh.js'
import { upperArch } from '../src/incisors.js'
// Sub-millimetre virtual depth pass over both real indexed meshes.
// Include lip marker height (source h) so reveal outside the moving
// inner lip contour also fails, even if only one crown pokes through.
const rate = 7,
  width = 60 * rate,
  height = 33 * rate
function project(mesh, yaw) {
  const { index, attributes: a } = mesh.geometry
  const near = new Float32Array(width * height).fill(Infinity)
  const contour = new Float32Array(width * height)
  const x = new Float32Array(a.position.count),
    y = x.slice(),
    z = x.slice(),
    v = new T.Vector3()
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  for (let i = 0; i < x.length; i++) {
    if (a.land && (a.land.getX(i) < 0.45 || a.land.getY(i) < 800 || a.land.getY(i) > 1050)) {
      x[i] = NaN
      continue
    }
    mesh.getVertexPosition(i, v).multiplyScalar(1000)
    x[i] = width / 2 + rate * (v.x * c + (v.z + 87) * s)
    y[i] = height / 2 - rate * (v.y + 70)
    z[i] = (v.z + 87) * c - v.x * s
  }
  for (let i = 0; i < index.count; i += 3) {
    const j = index.array[i],
      k = index.array[i + 1],
      l = index.array[i + 2]
    if (!Number.isFinite(x[j] + x[k] + x[l])) continue
    const xmin = Math.max(0, Math.ceil(Math.min(x[j], x[k], x[l]))),
      xmax = Math.min(width - 1, Math.max(x[j], x[k], x[l])),
      ymin = Math.max(0, Math.ceil(Math.min(y[j], y[k], y[l]))),
      ymax = Math.min(height - 1, Math.max(y[j], y[k], y[l]))
    if (xmax < xmin || ymax < ymin) continue
    const dx = x[k] - x[j],
      dy = y[k] - y[j],
      du = x[l] - x[j],
      dv = y[l] - y[j]
    const den = dx * dv - du * dy
    if (Math.abs(den) < 1e-7) continue
    for (let row = ymin; row <= ymax; row++) {
      for (let col = xmin; col <= xmax; col++) {
        const b = ((col - x[j]) * dv - (row - y[j]) * du) / den
        const d = (dx * (row - y[j]) - dy * (col - x[j])) / den
        if (Math.min(b, d, 1 - b - d) < -1e-6) continue
        const key = row * width + col
        const depth = z[j] * (1 - b - d) + z[k] * b + z[l] * d
        if (depth >= near[key]) continue
        near[key] = depth
        if (a.land) contour[key] = a.land.getY(j) * (1 - b - d) + a.land.getY(k) * b + a.land.getY(l) * d
      }
    }
  }
  return { near, contour }
}
export function mouthStudy(round = 0, spread = 0) {
  const face = new T.Mesh(construct())
  face.morphTargetInfluences[3] = round
  face.morphTargetInfluences[4] = spread
  const arch = upperArch()
  const poses = []
  for (const yaw of [0, -0.6, 0.6]) {
    const teeth = project(arch, yaw).near
    for (const expression of [-1, 0, 1]) {
      for (const jaw of [0, 0.1, 0.25, 0.5, 0.75, 1]) {
        face.morphTargetInfluences.splice(0, 3, Math.max(0, -expression), Math.max(0, expression), jaw)
        const { near, contour } = project(face, yaw)
        let reveal = 0,
          outside = 0,
          min = Infinity,
          max = -Infinity
        for (let i = 0; i < near.length; i++) {
          if (teeth[i] >= near[i]) continue
          reveal++
          const h = contour[i]
          min = Math.min(min, h)
          max = Math.max(max, h)
          if (h < 937.5 || h > 943) outside++
        }
        poses.push({
          yaw,
          expression,
          jaw,
          mm2: +(reveal / rate ** 2).toFixed(2),
          outside,
          ...(reveal ? { min, max } : {}),
        })
      }
    }
  }
  return poses
}
