import * as T from 'three'
import { normalField, smoothPanels } from './stitched-normals.js'
import { skinGrain } from './skin-grain.js'
const turn = 0.46,
  pitch = 0.31
const ease = (x) => {
  const t = Math.max(0, Math.min(1, x))
  return t * t * (3 - 2 * t)
}
// The clavicles and jaw are in different frames. Centre the throat on the
// upper body, bury its curved upper edge under the jaw through full yaw.
let shape
function build() {
  const { sin, cos, exp, abs, PI } = Math
  const bell = (x) => exp(-x * x)
  const p = [],
    tint = [],
    faces = [],
    light = new T.Color(0xe7ad94),
    shadow = new T.Color(0x875d4c),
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
      const tendons = 3.14 * chord + 1.58 * throat - 1.34 * hollow
      const flare = bell((t - 0.738) / 0.25)
      const base = bell(t / 0.267)
      const width = 38.5 + 18.3 * base + 8.93 * flare + 2.84 * t + tendons
      const depth =
        39.64 + 10.11 * base + 6.83 * flare + 10.21 * bell((t - 0.562) / 0.162) * u + 2.45 * t + tendons
      const x = side * width
      const z = -front * depth + 2.25 - 12.1 * t + 3.61 * sin(t * PI)
      p.push(x * 0.001, y * 0.001, z * 0.001)
      // Ambient occlusion follows the mandible from the chin to the
      // mastoid. A second softer shadow falls from the turned-up collar.
      const gap = 525 + 31 * (1 - u) + 6 * s - y
      const dark = 1 / (1 + exp((gap - 8) / 8.3))
      const collar = 1 / (1 + exp((y - 493 + 9 * u) / 4.7))
      const grain = 0.016 * sin(3.17 * x + 2.35 * y) * cos(z * 1.07)
      const occlusion =
        0.05 + 0.64 * dark + 0.39 * collar + 0.137 * hollow - 0.076 * chord + 0.031 * throat + grain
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
  smoothPanels(geometry)
  // Four poses reuse one mesh for the full figure and the driver. Lock the
  // collar, twist progressively into the mastoid, and flex around the small
  // volume below the skull. Preserve rest-space normals in each expression.
  const rest = geometry.attributes.position.array
  const basis = geometry.attributes.normal.array
  geometry.morphTargetsRelative = true
  geometry.morphAttributes.position = []
  geometry.morphAttributes.normal = []
  for (const [name, yaw, nod] of [
    ['TurnLeft', turn, 0],
    ['TurnRight', -turn, 0],
    ['LookUp', 0, pitch],
    ['LookDown', 0, -pitch],
  ]) {
    const shape = rest.slice()
    for (let i = 0; i < rest.length; i += 3) {
      const x = rest[i],
        y = rest[i + 1],
        z = rest[i + 2]
      const k = ease((y - 0.491) / 0.101)
      if (k === 0) continue
      // Twist on the centreline, away from the shoulder, rather than
      // translating the whole neck in a circle about the ear.
      const a = yaw * k * 0.9,
        b = nod * k * 0.61
      const turnZ = z + 0.009
      const h = y - 0.57
      shape[i] = cos(a) * x + sin(a) * turnZ
      const v = cos(a) * turnZ - sin(a) * x
      shape[i + 1] = 0.57 + cos(b) * h - sin(b) * v
      shape[i + 2] = cos(b) * v + sin(b) * h - 0.009
    }
    const normals = normalField(shape, geometry.index.array)
    for (let i = 0; i < shape.length; i++) {
      shape[i] -= rest[i]
      normals[i] -= basis[i]
    }
    const pose = new T.BufferAttribute(shape, 3)
    pose.name = name
    geometry.morphAttributes.position.push(pose)
    geometry.morphAttributes.normal.push(new T.BufferAttribute(normals, 3))
  }
  const material = new T.MeshPhongMaterial({
    vertexColors: true,
    specular: 0x211412,
    shininess: 24,
    side: T.DoubleSide,
  })
  material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 throat;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nthroat=position*1000.;')
    s.fragmentShader =
      skinGrain +
      'varying vec3 throat;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec2 sheet=throat.xy+throat.zz*vec2(.248,.152);
      float fine=1.-smoothstep(.31,1.,max(length(dFdx(sheet)),length(dFdy(sheet))));
      float grain=pore(sheet*1.084+.47)-.5;
      float cell=pore(sheet*2.94)-.5;
      float fleck=smoothstep(.75,.95,pore(sheet*.671));
      float furrow=throat.y-503.+.0021*throat.x*throat.x+1.11*grain;
      float crease=exp(-furrow*furrow*.67);
      diffuseColor.rgb*=1.+(.093*cell+.064*grain-.15*fleck-.07*crease)*fine;
    `
      )
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
      outgoingLight=outgoingLight*.76+diffuseColor.rgb*.32;
      #include <opaque_fragment>`
    )
  }
  return { geometry, material }
}
export function neck(body) {
  const { geometry, material } = (shape ??= build())
  const joint = new T.Mesh(geometry, material)
  joint.userData.keep = true
  joint.name = 'Haesol • throat'
  body.add(joint)
  const mix = joint.morphTargetInfluences
  return (head) => {
    const yaw = Math.min(1, Math.max(-1, head.rotation.y / turn))
    const nod = Math.min(1, Math.max(-1, head.rotation.x / pitch))
    mix[0] = Math.max(yaw, 0)
    mix[1] = Math.max(-yaw, 0)
    mix[2] = Math.max(nod, 0)
    mix[3] = Math.max(-nod, 0)
  }
}
