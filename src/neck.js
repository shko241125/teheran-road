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
    light = new T.Color(0xd79273),
    shadow = new T.Color(0x50231d),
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
      const chord = bell((s - 0.27 - 0.83 * t) / 0.13) * Math.min(1, u * 5) * bell((t - 0.46) / 0.52)
      const throat = bell(s / 0.315) * bell((t - 0.38) / 0.16) * u
      const hollow = bell((s - 0.54 - 0.71 * t) / 0.19) * u
      const tendons = 3.65 * chord + 2.52 * throat - 1.36 * hollow
      const width = 41.8 + 36.9 * (t - 0.47) ** 2 + 2.18 * bell((t - 0.74) / 0.11) + tendons
      const depth = 43.2 + 27.1 * (t - 0.48) ** 2 + tendons
      const x = side * width
      const z = -front * depth + 1.7 - 8.9 * t + 2.7 * sin(t * PI)
      p.push(x * 0.001, y * 0.001, z * 0.001)
      // Ambient occlusion follows the mandible from the chin to the
      // mastoid. A second softer shadow falls from the turned-up collar.
      const gap = 518 + 33 * (1 - u) + 9 * s - y
      const dark = 1 / (1 + exp((gap - 6) / 6.8))
      const collar = 1 / (1 + exp((y - 489 + 10 * u) / 6))
      const grain = 0.016 * sin(3.17 * x + 2.35 * y) * cos(z * 1.07)
      const occlusion =
        0.12 + 0.73 * dark + 0.39 * collar + 0.14 * hollow - 0.075 * chord + 0.05 * throat + grain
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
