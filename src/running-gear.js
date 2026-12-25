import { fastback } from './fastback.js'
import * as T from 'three'

// Dimensions of the fictional chassis in metres. All section sweeps,
// wheel centres and suspension travel read these common hard points.
export const axles = [
  {
    front: -1.487,
    back: 1.468,
    frontTrack: 0.878,
    rearTrack: 0.891,
    radius: 0.362,
    width: 0.256,
    rim: 0.253,
    clearance: 0.402,
  },
  {
    front: -1.179,
    back: 1.228,
    frontTrack: 0.776,
    rearTrack: 0.779,
    radius: 0.338,
    width: 0.209,
    rim: 0.229,
    clearance: 0.374,
  },
  fastback.axles,
]
export function axleAt(spec, z) {
  return z > 0 && spec.rear ? spec.rear : spec
}
const tau = 2 * Math.PI,
  { sin, cos, abs } = Math
// The mobile path keeps each complete wheel in two indexed meshes.
// Local X points towards the outside. Coordinates are mirrored by rotation
// on the other half of the car, so all four tyre profiles share one buffer.
function builder() {
  const p = [],
    uv = [],
    colors = [],
    faces = [],
    rgb = new T.Color()
  function sheet(u, v, fn) {
    for (let j = 0; j <= v; j++)
      for (let i = 0; i <= u; i++) {
        const [x, y, z, c, a = 0, b = 3] = fn(i / u, j / v, i, j)
        const k = p.length / 3
        p.push(x, y, z)
        uv.push(a, b)
        rgb.setHex(c)
        colors.push(rgb.r, rgb.g, rgb.b)
        if (i && j) faces.push(k - u - 2, k - 1, k, k, k - u - 1, k - u - 2)
      }
  }
  function ring(profile, segments = 56, y = 0, z = 0) {
    sheet(segments, profile.length - 1, (u, v, i, j) => {
      const [x, r, c, kind = 3] = profile[j]
      return [x, y + r * cos(u * tau), z + r * sin(u * tau), c, u, kind]
    })
  }
  function torus(x, r, size, col, segments = 60) {
    sheet(segments, 6, (u, v) => {
      const b = tau * v,
        rad = r + size * sin(b),
        t = tau * u
      return [x + size * cos(b), rad * cos(t), rad * sin(t), col]
    })
  }
  function finish() {
    const g = new T.BufferGeometry()
    for (const [key, arr, n] of [
      ['position', p, 3],
      ['color', colors, 3],
      ['uv', uv, 2],
    ])
      g.setAttribute(key, new T.Float32BufferAttribute(arr, n))
    g.setIndex(faces)
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }
  return { sheet, ring, torus, finish }
}
const silver = 0xc9d0d8,
  dark = 0x10141c,
  steel = 0x515964,
  black = 0x06070a
function assembly(id, car) {
  const rr = id === 2,
    ev = id === 1
  const R = car.radius,
    hw = car.width / 2,
    rim = car.rim
  const { sheet, ring, torus, finish } = builder()
  const matte = 0x212129
  // Sidewall, bead, two raised sidewall markings and the outer shoulder.
  const side = [
    [0.82, rim - 0.009, black, 1.4],
    [0.97, rim + 0.008, matte, 1.4],
    [1.01, rim + 0.023, 0x17181f, 1.4],
    [1.013, rim + 0.027, 0x373942, 1.4],
    [1.006, rim + 0.029, matte, 1.4],
    [1.014, R - 0.045, matte, 1.4],
    [0.992, R - 0.035, 0x252632, 1.4],
    [0.964, R - 0.023, 0x191a1f, 1.4],
    [0.924, R - 0.013, 0x252731, 1.4],
  ]
  const bevel = (sign) => side.map(([d, r, c, k]) => [(sign * d * hw) / (rr ? 1.014 : 1), r, c, k])
  const rows = [...bevel(-1)]
  for (const d of [
    -0.873, -0.798, -0.576, -0.534, -0.484, -0.218, -0.171, -0.133, 0.133, 0.171, 0.218, 0.484, 0.534,
    0.576, 0.798, 0.873,
  ]) {
    const slot = abs(d) === 0.534 || abs(d) === 0.171
    const y = R - (slot ? 0.0058 : abs(d) > 0.81 ? 0.005 : 0.0031 * d * d)
    rows.push([hw * d, y, slot ? black : 0x25262c, 0.5 + d * 0.5])
  }
  rows.push(...bevel(1).reverse())
  ring(rows, 64)
  // Clear opening in the forged barrel. No opaque disk behind the spokes.
  const face = car.rimWidth ? car.rimWidth * 0.5 : hw + 0.002
  ring(
    [
      [car.rimWidth ? face - car.rimWidth : -hw * 0.91, rim, steel],
      [car.rimWidth ? face - car.rimWidth + 0.002 : -hw * 0.9, rim - 0.019, black],
      [hw - 0.017, rim - 0.019, 0x191f2a],
      [face - 0.004, rim - 0.013, steel],
      [face, rim - 0.009, silver],
      [face, rim, silver],
      [face - 0.006, rim + 0.003, dark],
    ],
    68
  )
  torus(face + (rr ? -0.00145 : 0.0006), rim - 0.006, 0.0028, ev ? 0xe6cfa4 : silver)
  torus(face - 0.013, rim - 0.018, 0.0034, ev ? 0x2d9f91 : rr ? 0x464c53 : 0xbd4f35)
  const rotor = hw - 0.055,
    rd = car.rotor ?? rim * 0.781
  // Cast rotor, concentric wear bands and drilled cooling holes.
  ring(
    [
      [rotor - (car.depth ?? 0.025), 0.003, black],
      [rotor - (car.depth ?? 0.025), rd, steel],
      [rotor - 0.002, rd, 0x84868a],
      [rotor, rd - 0.003, 0x989a9e],
      [rotor, rd - 0.011, steel],
      [rotor, rd - 0.021, 0x8d8d90],
      [rotor, rd - 0.029, 0x777a81],
      [rotor, rd - 0.042, 0x929397],
      [rotor, rd - 0.057, 0x686971],
      [rotor, 0.093, 0x53545f],
      [rotor + 0.005, 0.089, dark],
      [rotor + 0.006, 0.001, steel],
    ],
    52
  )
  for (let k = 0; k < 22; k++)
    for (const track of [0, 1]) {
      const theta = (k / 22) * tau + track * 0.075,
        r = rd - 0.018 - track * 0.03
      const x = rotor + 0.001
      ring(
        [
          [x, 0.0049, 0x38383f],
          [x + 0.0004, 0.0036, black],
          [x + 0.0004, 0.00002, black],
        ],
        7,
        r * cos(theta),
        r * sin(theta)
      )
    }
  ring(
    [
      [rotor, 0.002, steel],
      [rotor, 0.089, steel],
      [face - 0.018, 0.081, dark],
      [face - 0.006, 0.067, steel],
      [face - 0.005, 0.056, 0x373f4a],
      [face - 0.007, 0.015, dark],
      [face - 0.007, 0.0001, dark],
    ],
    36
  )
  torus(face - 0.002, 0.0315, 0.0035, silver, 24)
  ring(
    [
      [face - 0.005, 0.03, black],
      [face, 0.028, dark],
      [face + (rr ? 0.0013 : 0.003), 0.0002, 0x29313c],
    ],
    28
  )
  // Five fasteners, each with a recessed hexagonal socket.
  for (let k = 0; k < 5; k++) {
    const a = (tau * (k + 0.5)) / 5
    ring(
      [
        [face - 0.008, 0.012, dark],
        [face, 0.0098, silver],
        [face + (rr ? 0.0013 : 0.003), 0.0067, silver],
        [face + (rr ? 0.001 : 0.002), 0.005, black],
        [face + (rr ? 0.001 : 0.002), 0.0001, black],
      ],
      6,
      0.049 * cos(a),
      0.049 * sin(a)
    )
  }
  // The GT has Y-split spokes. The R has broad, offset aero blades.
  const cross = [
    [-1, -0.018, dark],
    [-1, -0.006, steel],
    [-0.92, -0.001, silver],
    [-0.67, 0.002, silver],
    [0.639, 0.002, ev ? 0xf1dfbd : rr ? 0xc0c7cf : 0x7a8491],
    [0.87, 0.001, silver],
    [1, -0.002, steel],
    [1, -0.018, dark],
    [-1, -0.018, dark],
  ]
  const count = rr ? 7 : ev ? 6 : 5
  for (let k = 0; k < count; k++) {
    for (const sign of ev ? [0] : [-1, 1]) {
      sheet(cross.length - 1, 8, (u, t, i) => {
        const [w, x, c] = cross[i],
          r = 0.058 + t * (rim - 0.069)
        const a =
          (tau * k) / count +
          (rr ? -0.091 : ev ? 0.317 : 0.136) * t +
          sign * (rr ? 0.098 + 0.094 * t : 0.094 + 0.151 * t * t)
        const width =
          (rr
            ? 0.0091 + 0.004 * (1 - t) ** 3
            : ev
              ? 0.019 + 0.027 * t * t
              : 0.0126 + 0.004 * Math.sin(t * Math.PI)) *
          (1 + 0.23 * Math.sin(PI2(t)))
        const bend = rr
          ? 0.006 * Math.sin(t * 3.1)
          : ev
            ? 0.018 * Math.sin(t * 3.1)
            : 0.014 * Math.sin(t * 3.35)
        const faceX = face - 0.008 + bend * 0.87 + x
        return [faceX, r * cos(a) - sin(a) * width * w, r * sin(a) + cos(a) * width * w, c]
      })
    }
  }
  const wheel = finish()
  const caliper = builder()
  const line = [
    [-0.008, -0.033, 0x591b1b],
    [0.009, -0.034, 0xdb4227],
    [0.021, -0.028, 0xff532c],
    [0.023, -0.017, 0xff5c39],
    [0.023, 0.007, 0xd62b24],
    [0.016, 0.017, 0xaf271f],
    [-0.02, 0.017, 0x6b1f1a],
    [-0.034, 0.007, 0x460f12],
    [-0.038, -0.03, 0x360d15],
    [-0.008, -0.033, 0x451511],
  ]
  caliper.sheet(9, 14, (u, t, j) => {
    const [x, y, c] = line[j]
    const theta = 1.3 + (t - 0.5) * (rr ? (car.pistons === 6 ? 1.29 : 1.074) : 0.981)
    const f = 0.33 + 0.67 * Math.min(1, Math.min(t, 1 - t) * 8.2)
    return [
      rotor + x * f,
      (rd + y * f) * cos(theta),
      (rd + y * f) * sin(theta),
      ev ? (j < 2 ? 0x2b333a : j < 6 ? 0x39bcbc : 0x154f4d) : c,
    ]
  })
  if (rr)
    for (let k = 0; k < car.pistons / 2; k++) {
      const angle = 1.3 + (k - (car.pistons / 2 - 1) * 0.5) * 0.309
      const radial = rd - 0.009
      caliper.ring(
        [
          [rotor + 0.019, 0.022, 0x7a1108],
          [rotor + 0.024, 0.019, 0xff533a],
          [rotor + 0.024, 0.013, 0xa31a0a],
          [rotor + 0.025, 0.001, 0xd53212],
        ],
        14,
        radial * cos(angle),
        radial * sin(angle)
      )
    }
  return { wheel, caliper: caliper.finish() }
}
function PI2(t) {
  return tau * t
}
const alloy = new T.MeshPhongMaterial({
  vertexColors: true,
  shininess: 46,
  specular: 0x85898e,
  side: T.DoubleSide,
})
alloy.onBeforeCompile = (s) => {
  s.vertexShader =
    'varying vec2 rimUV;\n' +
    s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nrimUV=uv;')
  s.fragmentShader =
    'varying vec2 rimUV;\n' +
    s.fragmentShader
      .replace(
        '#include <color_fragment>',
        `
    #include <color_fragment>
    float band=abs(rimUV.y-.5);
    float zig=fract(rimUV.x*54.+band*2.2+step(.5,rimUV.y)*.5);
    float groove=(1.-smoothstep(.068,.145,abs(zig-.5)))*(1.-smoothstep(.08,.76,fwidth(rimUV.x)*54.));
    if(rimUV.y<=1.)diffuseColor.rgb*=1.-groove*.64;
 `
      )
      .replace(
        '#include <lights_phong_fragment>',
        `
    #include <lights_phong_fragment>
    float alloyMix=smoothstep(1.45,2.55,rimUV.y);
    material.specularStrength*=mix(.046,1.,alloyMix);
    material.specularShininess=mix(17.,53.,alloyMix);
 `
      )
      .replace(
        '#include <opaque_fragment>',
        `
    vec3 ray=reflect(-normalize(vViewPosition),normal);
    float edge=.28+.72*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=vec3(.155,.194,.239)*edge*smoothstep(.26,.8,ray.y)*alloyMix;
    outgoingLight+=diffuseColor.rgb*.132;
    #include <opaque_fragment>
 `
      )
}
const sets = new WeakMap()
export function createWheels(root, id) {
  const spec = axles[id],
    units = []
  for (const sign of [-1, 1])
    for (const z of [spec.front, spec.back]) {
      const tyre = axleAt(spec, z)
      if (!sets.has(tyre)) sets.set(tyre, assembly(id, tyre))
      const parts = sets.get(tyre)
      const holder = new T.Group(),
        rolling = new T.Group()
      const wheel = new T.Mesh(parts.wheel, alloy),
        brake = new T.Mesh(parts.caliper, alloy)
      holder.name = 'knuckle'
      rolling.name = 'rolling'
      brake.name = 'caliper'
      wheel.name = 'wheel'
      wheel.rotation.y = brake.rotation.y = sign < 0 ? Math.PI : 0
      if (sign < 0) brake.rotation.x = Math.PI
      holder.position.set(sign * (z < 0 ? spec.frontTrack : spec.rearTrack), tyre.radius, z)
      holder.add(rolling, brake)
      rolling.add(wheel)
      root.add(holder)
      units.push({ holder, rolling, z, sign, tyre })
    }
  return (v, turn, dt) => {
    for (const item of units) {
      item.rolling.rotation.x = (item.rolling.rotation.x - (v * dt) / item.tyre.radius) % tau
      if (item.z < 0)
        item.holder.rotation.y =
          -turn * (id === 2 ? 0.404 : id ? 0.419 : 0.379) * (1 + 0.103 * item.sign * turn)
    }
  }
}

// A pair of critically damped axes for sprung body roll and pitch. The wheel
// contact patches stay on the road and the chassis travel is jointly bounded.
export function suspension(id, body) {
  let lean = 0,
    pitch = 0,
    rollRate = 0,
    pitchRate = 0
  const a = axles[id]
  return (v, turn, brake, dt, motion = true) => {
    const lateral = Math.min(1, Math.abs(v) / 16)
    const targetRoll = motion ? (id === 2 ? 0.012 : id ? 0.018 : 0.015) * turn * lateral : 0
    const targetPitch = motion && brake ? -0.0078 * Math.min(1, Math.abs(v) / 6) : 0
    const decay = Math.exp(-14 * dt)
    const rollImpulse = rollRate + 14 * (lean - targetRoll),
      pitchImpulse = pitchRate + 14 * (pitch - targetPitch)
    lean = targetRoll + (lean - targetRoll + dt * rollImpulse) * decay
    pitch = targetPitch + (pitch - targetPitch + dt * pitchImpulse) * decay
    rollRate = (rollRate - 14 * dt * rollImpulse) * decay
    pitchRate = (pitchRate - 14 * dt * pitchImpulse) * decay
    const travel = Math.abs(lean) * (a.frontTrack + 0.16) + Math.abs(pitch) * (a.back + 0.24)
    const gain = Math.min(1, (a.clearance - a.radius - 0.021) / Math.max(0.00001, travel))
    body.rotation.z = lean * gain
    body.rotation.x = pitch * gain
  }
}
