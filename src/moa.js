// MOA R. A compact electric hatch with a raised two-tone roof and a
// detachable communications pod. All hard points are in metres.
import * as T from 'three'
import { glazing } from './greenhouse.js'
import { cockpit } from './cockpit.js'
import { buildBody, cord, patch, run } from './coachwork.js'
import { coachFinish } from './finish.js'
import { createWheels, suspension } from './running-gear.js'
import { runningLights } from './auto-lights.js'
import { plateTag, lattice } from './fascia.js'
import {
  mesh,
  unlit,
  box,
  bar,
  oval,
  flare,
  bake,
  charcoal,
  trim,
  rubber,
  chrome,
  material,
} from './models.js'
import { canvasTexture } from './surface.js'
import { night } from './weather.js'
const ice = 0x85ffe2,
  obsidian = 0x0b101b
const { PI, cos, sin, abs } = Math
function mount(g, part) {
  part.updateMatrix()
  for (const child of [...part.children]) {
    child.applyMatrix4(part.matrix)
    g.add(child)
  }
  g.remove(part)
}
function front(g, paint, roof) {
  const white = unlit(0xe9fdff),
    teal = unlit(ice)
  const halo = []
  const lens = new T.MeshPhongMaterial({ color: 0x0e1728, shininess: 76, specular: 0xa4c5d9 })
  const fascia = (x, y, depth = 0) => [
    x,
    y,
    -1.935 + 0.139 * abs(x / 0.832) ** 5 + 0.11 * (y - 0.626) ** 2 - depth,
  ]
  patch(g, paint, 42, 11, (u, v) => fascia((2 * u - 1) * 0.856, 0.246 + v * 0.446))
  patch(g, lens, 42, 6, (u, v) => fascia((2 * u - 1) * 0.639, 0.635 + v * 0.108, 0.016))
  cord(
    g,
    run(-0.634, 0.634, 24, (x) => fascia(x, 0.693 - 0.031 * x * x, 0.021)),
    0.009,
    teal,
    26
  )
  cord(
    g,
    run(-0.462, 0.462, 24, (x) => fascia(x, 0.731 - 0.031 * x * x, 0.024)),
    0.005,
    chrome,
    26
  )
  box(g, 0, 0.38, -1.899, 1.07, 0.274, 0.126, 0x101722, 0.063)
  lattice(g, 0.979, 0.214, 0.387, -1.965)
  plateTag(g, 1, 0.414, -1.984, 0.842)
  const dam = (x, d = 0) => [x, 0.197 + 0.074 * abs(x) ** 3, -1.984 + 0.208 * x ** 4 + d]
  patch(g, lens, 44, 6, (u, v) => {
    const x = (u * 2 - 1) * 0.849
    const p = dam(x, v * 0.207)
    p[1] += 0.093 * sin(v * PI)
    return p
  })
  cord(
    g,
    run(-0.577, 0.577, 21, (x) => dam(x, -0.003)),
    0.022,
    roof,
    31,
    9
  )
  for (const s of [-1, 1]) {
    const lamp = new T.Group()
    lamp.position.set(0.623 * s, 0.644, -1.886)
    lamp.rotation.y = -s * 0.181
    g.add(lamp)
    // Concentric graphite reflector, anodized rim and six segmented guides.
    const cap = (r, z, col, d) => {
      mesh(lamp, new T.CylinderGeometry(r, r * 0.93, d, 41), material(col), 0, 0, z).rotation.x = -PI / 2
    }
    cap(0.157, 0, lens, 0.144)
    cap(0.133, -0.076, 0x384355, 0.022)
    cap(0.117, -0.086, obsidian, 0.011)
    for (const [r, t, z, col] of [
      [0.149, 0.005, -0.071, chrome],
      [0.139, 0.007, -0.079, trim],
      [0.107, 0.007, -0.09, white],
    ])
      mesh(lamp, new T.TorusGeometry(r, t, 7, 48), material(col), 0, 0, z)
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3
      cord(
        lamp,
        run(a + 0.059, a + 0.979, 7, (q) => [0.123 * cos(q), 0.123 * sin(q), -0.09]),
        0.0081,
        white,
        9,
        5
      )
    }
    for (const s2 of [-1, 1]) {
      const x = s2 * 0.043
      oval(lamp, x, 0, -0.091, 0.043, 0.047, 0.023, 0x424e5f)
      oval(lamp, x, 0, -0.104, 0.035, 0.034, 0.021, 0x638a9c)
      oval(lamp, x, 0, -0.118, 0.027, 0.02, 0.011, white)
    }
    mount(g, lamp)
    halo.push(flare(g, 0.641 * s, 0.651, -2.037, 0.751, 0.584, 0xc0ffff, 0.44))
    const chin = box(g, s * 0.678, 0.371, -1.863, 0.193, 0.218, 0.103, 0x0f1822, 0.049)
    chin.rotation.y = -s * 0.312
    for (let i = 0; i < 3; i++) {
      const vent = box(g, s * 0.667, 0.313 + 0.047 * i, -1.912, 0.139, 0.014, 0.029, 0x38484f, 0.006)
      vent.rotation.y = -s * 0.3
    }
    bar(g, [s * 0.045, 0.568, -1.941], [0, 0.606, -1.942], 0.008, roof)
    bar(g, [s * 0.043, 0.582, -1.941], [s * 0.053, 0.604, -1.941], 0.006, chrome)
  }
  return halo
}
function hatch(g, paint, roof) {
  const brakes = [],
    pulses = []
  const red = unlit(0xfd2443),
    guide = unlit(0xff6366)
  const graphite = 0x1b2330
  const lens = new T.MeshPhongMaterial({ color: 0x46101e, shininess: 66, specular: 0xf49c99 })
  const curve = (x, y, d = 0) => [
    x,
    y,
    1.91 - 0.116 * abs(x / 0.868) ** 5 + 0.017 * Math.cos((y - 0.42) * 12) + d,
  ]
  patch(g, paint, 46, 11, (u, v) => curve((2 * u - 1) * 0.853, 0.272 + v * 0.334))
  patch(g, material(graphite), 46, 6, (u, v) => curve((2 * u - 1) * 0.814, 0.754 + v * 0.168, 0.023))
  cord(
    g,
    run(-0.797, 0.797, 35, (x) => curve(x, 0.771, 0.032)),
    0.011,
    red,
    38
  )
  box(g, 0, 0.413, 1.896, 0.934, 0.204, 0.094, 0x10151e, 0.046)
  plateTag(g, 1, 0.426, 1.961)
  box(g, 0, 0.583, 1.891, 0.345, 0.047, 0.078, graphite, 0.023)
  box(g, 0, 0.578, 1.931, 0.147, 0.017, 0.009, chrome, 0.004)
  oval(g, -0.115, 0.586, 1.926, 0.018, 0.016, 0.017, 0x0a111c)
  box(g, 0, 0.238, 1.811, 1.685, 0.183, 0.239, rubber, 0.072)
  box(g, 0, 0.218, 1.909, 1.181, 0.124, 0.089, trim, 0.041)
  cord(
    g,
    run(-0.592, 0.592, 28, (x) => [x, 0.216 + 0.024 * x * x, 1.951 - 0.041 * x * x]),
    0.021,
    roof,
    30
  )
  const logo = canvasTexture(512, 98, (c, w, h) => {
    c.fillStyle = '#18212b'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#edf9fa'
    c.textAlign = 'center'
    c.font = 'bold 73px Arial'
    c.fillText('M  O  A    R', 256, 75)
  })
  mesh(g, new T.PlaneGeometry(0.399, 0.074), new T.MeshBasicMaterial({ map: logo }), 0, 0.858, 1.937)
  for (const s of [-1, 1]) {
    const tower = new T.Group()
    tower.position.set(s * 0.715, 0.792, 1.869)
    tower.rotation.y = s * 0.217
    g.add(tower)
    box(tower, 0, 0, 0, 0.235, 0.364, 0.124, graphite, 0.049)
    box(tower, 0, 0, 0.046, 0.198, 0.326, 0.068, lens, 0.031)
    for (let k = 0; k < 4; k++) {
      const y = -0.091 + 0.066 * k
      box(tower, 0, y, 0.081, 0.149, 0.041, 0.019, red, 0.009)
      for (let j = -3; j <= 3; j++) box(tower, 0.02 * j, y, 0.092, 0.006, 0.022, 0.008, guide)
    }
    bar(tower, [s * 0.079, -0.083, 0.079], [s * 0.079, 0.109, 0.079], 0.009, red)
    mount(g, tower)
    for (let i = 0; i < 3; i++) {
      const reflector = box(
        g,
        s * (0.645 + 0.039 * i),
        0.309,
        1.912 - 0.011 * i,
        0.023,
        0.063,
        0.023,
        0x811932,
        0.008
      )
      reflector.rotation.z = -s * 0.298
    }
    oval(g, s * 0.722, 0.486, 1.888, 0.016, 0.016, 0.008, 0x32363a)
    brakes.push(flare(g, s * 0.733, 0.817, 1.984, 0.943, 0.773, 0xff1c32, 1.21))
    pulses.push(flare(g, s * 0.524, 0.237, 2.062, 1.285, 0.624, 0x44faff, 0.85))
    pulses.at(-1).name = 'exhaust'
    box(g, s * 0.511, 0.22, 1.953, 0.167, 0.036, 0.026, 0x246275, 0.011)
  }
  // Separate bumper vents, towing cover, rear fog cells and tailgate jamb.
  for (const s of [-1, 1]) {
    box(g, s * 0.635, 0.247, 1.945, 0.203, 0.073, 0.051, 0x222835, 0.015)
    for (let i = 0; i < 6; i++) {
      box(g, s * (0.566 + i * 0.026), 0.245, 1.971, 0.013, 0.037, 0.007, 0x9a303c)
      box(g, s * (0.566 + i * 0.026), 0.255, 1.976, 0.009, 0.006, 0.004, guide)
    }
    for (let i = 0; i < 4; i++)
      box(g, s * (0.154 + i * 0.101), 0.155, 1.912, 0.013, 0.065, 0.149, graphite, 0.004).rotation.x =
        -0.164
    oval(g, s * 0.533, 0.377, 1.913, 0.019, 0.019, 0.008, graphite)
    oval(g, s * 0.533, 0.377, 1.921, 0.013, 0.013, 0.004, 0x6caaa5)
    cord(
      g,
      run(0.37, 0.737, 16, (y) => curve(s * 0.576, y, 0.012)),
      0.0032,
      graphite,
      20,
      5
    )
    box(g, s * 0.146, 0.476, 1.947, 0.052, 0.008, 0.016, 0xadbac4)
  }
  box(g, 0, 0.201, 1.96, 0.367, 0.019, 0.008, 0x1c2931)
  for (let i = -5; i <= 5; i++) box(g, i * 0.029, 0.2, 1.966, 0.018, 0.008, 0.006, 0x76ada6)
  // Rain rail and upper hatch spoiler.
  box(g, 0, 1.527, 1.54, 1.499, 0.066, 0.31, graphite, 0.031)
  box(g, 0, 1.562, 1.548, 1.529, 0.059, 0.366, roof, 0.029)
  box(g, 0, 1.527, 1.718, 0.725, 0.036, 0.025, lens, 0.011)
  // Tailgate pivot sits outside the heated backlight.
  oval(g, 0, 1.053, 1.849, 0.041, 0.034, 0.029, rubber)
  bar(g, [0, 1.053, 1.873], [0.37, 1.115, 1.798], 0.017, rubber)
  bar(g, [0.182, 1.111, 1.836], [0.604, 1.129, 1.756], 0.011, rubber)
  return { brakes, pulses }
}
function pod(g, roof) {
  const shell = 0x202734
  for (const s of [-1, 1]) {
    for (const z of [-0.183, 0.863, 1.254]) {
      box(g, s * 0.615, 1.593, z, 0.095, 0.103, 0.176, shell, 0.041)
      box(g, s * 0.615, 1.61, z, 0.101, 0.012, 0.148, chrome, 0.005)
    }
    box(g, s * 0.617, 1.637, 0.524, 0.073, 0.061, 1.648, shell, 0.029)
    box(g, s * 0.618, 1.658, 0.522, 0.041, 0.019, 1.598, chrome, 0.009)
  }
  for (const z of [-0.12, 1.16]) {
    box(g, 0, 1.693, z, 1.419, 0.048, 0.092, shell, 0.023)
    for (const s of [-1, 1]) box(g, s * 0.62, 1.68, z, 0.128, 0.083, 0.131, rubber, 0.032)
  }
  box(g, 0, 1.766, 0.571, 1.015, 0.131, 1.507, shell, 0.064)
  box(g, 0, 1.816, 0.616, 0.936, 0.067, 1.305, trim, 0.033)
  for (let i = -3; i <= 3; i++)
    box(g, i * 0.114, 1.849, 0.582, 0.037, 0.021, 1.042, i % 2 ? chrome : shell, 0.009)
  box(g, 0, 1.767, 1.322, 0.83, 0.021, 0.024, unlit(ice), 0.009)
  for (const s of [-1, 1]) box(g, s * 0.507, 1.767, 0.572, 0.009, 0.015, 1.289, roof, 0.004)
  oval(g, -0.64, 1.565, 1.41, 0.054, 0.037, 0.08, shell)
  bar(g, [-0.64, 1.58, 1.41], [-0.646, 1.908, 1.592], 0.008, shell)
  oval(g, -0.646, 1.908, 1.592, 0.012, 0.017, 0.012, shell)
}
export function moa(cabinMap) {
  const root = new T.Group(),
    g = new T.Group()
  root.add(g)
  g.name = 'coach'
  const paint = coachFinish(0x009887),
    roof = coachFinish(0xf2e9c9)
  const spring = suspension(1, g)
  const roll = createWheels(root, 1)
  const body = buildBody(g, 1, paint)
  const wipe = glazing(g, body, paint, roof)
  const tickCab = cockpit(g, 1, cabinMap)
  const headlights = front(g, paint, roof)
  const { brakes, pulses } = hatch(g, paint, roof)
  const lights = runningLights(g, 1)
  pod(g, roof)
  bake(g)
  return {
    root,
    paint,
    cabin: g,
    mirrors: wipe.mirrors,
    update(v, turn, brake, dt, boost = 0, t = 0, inside = false, charge = 50, state = null, motion = true) {
      tickCab(v, turn, dt, boost, inside, charge, state)
      wipe(dt, inside, motion)
      lights(v, turn, brake, dt, motion)
      roll(v, turn, dt)
      spring(v, turn, brake, dt, motion)
      for (const sp of headlights) sp.material.opacity = 0.265 + night.value * 0.53
      for (const sp of brakes) sp.material.opacity = brake ? 2.14 : 0.69 + night.value * 0.117
      for (const sp of pulses) {
        sp.visible = boost > 0
        sp.material.opacity = 1.17 + 0.22 * cos(t * 31)
      }
    },
  }
}
