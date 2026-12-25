import * as T from 'three'
// The clavicles and jaw are in different frames. Centre the throat on the
// upper body, bury its curved upper edge under the jaw through full yaw.
let shape
function build() {
  const { sin, cos, exp, abs, PI } = Math
  const bell = (x) => exp(-x * x)
  const p = [],
    tint = [],
    faces = [],
    light = new T.Color(0xdca182),
    shadow = new T.Color(0x6b3429),
    c = new T.Color()
  const steps = 76,
    rows = 44
  for (let j = 0; j <= rows; j++) {
    const t = j / rows,
      y = 465 + t * 146
    for (let i = 0; i < steps; i++) {
      const a = (i * 2 * PI) / steps,
        side = sin(a),
        front = cos(a)
      const s = abs(side),
        u = Math.max(0, front)
      // Twin oblique tendons sweep back to the ear, with a subtle
      // hollow behind each and a softer roll into the underside of the jaw.
      const q = Math.acos(front)
      const chord = bell((q - 0.256 - 1.81 * t) / 0.183) * bell((t - 0.435) / 0.496)
      const hollow = bell((q - 0.544 - 1.856 * t) / 0.273)
      const throat = bell(s / 0.285) * bell((t - 0.362) / 0.136) * u
      const tendons = 3.51 * chord + 1.738 * throat - 1.513 * hollow
      const flare = bell((t - 0.699) / 0.191)
      const base = bell(t / 0.211)
      const width = 40.25 + 15.3 * base + 7.29 * flare + 2.74 * t + tendons
      const depth =
        41.35 + 9.21 * base + 6.28 * flare + 6.18 * bell((t - 0.545) / 0.133) * u + 2.45 * t + tendons
      const x = side * width
      const z = -front * depth + 2.25 - 12.1 * t + 3.61 * sin(t * PI)
      p.push(x * 0.001, y * 0.001, z * 0.001)
      // Ambient occlusion follows the mandible from the chin to the
      // mastoid. A second softer shadow falls from the turned-up collar.
      const gap = 528 + 33 * (1 - u) + 7 * s - y
      const dark = 1 / (1 + exp((gap - 6) / 6.8))
      const collar = 1 / (1 + exp((y - 489 + 10 * u) / 6))
      const grain = 0.016 * sin(3.17 * x + 2.35 * y) * cos(z * 1.07)
      const occlusion =
        0.102 + 0.714 * dark + 0.37 * collar + 0.113 * hollow - 0.059 * chord + 0.033 * throat + grain
      c.copy(light).lerp(shadow, Math.min(1, occlusion))
      tint.push(c.r, c.g, c.b)
      if (j) {
        const k = j * steps + i,
          l = j * steps + ((i + 1) % steps)
        faces.push(k - steps, k, l, l, l - steps, k - steps)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(tint, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  const material = new T.MeshPhongMaterial({
    vertexColors: true,
    specular: 0x211412,
    shininess: 24,
    side: T.DoubleSide,
  })
  return { geometry, material }
}
export function neck(body) {
  const { geometry, material } = (shape ??= build())
  const joint = new T.Mesh(geometry, material)
  joint.userData.keep = true
  body.add(joint)
}
