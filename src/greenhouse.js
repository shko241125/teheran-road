import * as T from 'three'
import { box, bar, mesh, material, unlit, rubber, trim, chrome, bake } from './models.js'
import { patch, cord, run } from './coachwork.js'
import { coachFinish } from './finish.js'
import { weather } from './weather.js'

const { abs, min, max, sin, cos, PI } = Math
const mix = (a, b, t) => a + (b - a) * t
const ink = 0x0b111a
const seal = new T.MeshPhongMaterial({
  color: 0x11141c,
  side: T.DoubleSide,
  specular: 0x22283a,
  shininess: 28,
})
const glassTrim = new T.MeshPhongMaterial({
  color: 0x27303e,
  side: T.DoubleSide,
  specular: 0x676c75,
  shininess: 54,
})
export function glazing(g, id, chart, paint, roof = paint) {
  const mirrors = []
  const glass = coachFinish(id ? 0x101c27 : 0x121a2c, true)
  const start = id ? -0.326 : -0.321,
    end = id ? 1.446 : 0.644
  const front = id ? -1.031 : -1.134,
    back = id ? 1.725 : 1.49
  const height = id ? 1.552 : 1.253
  function ceiling(x, t) {
    const z = mix(start, end, t)
    const width = (id ? 0.692 : 0.652) + (id ? 0.009 : 0.023) * sin(t * PI) + 0.018 * t
    const arch = (id ? 0.04 : 0.057) * sin(t * PI)
    return [
      width * x,
      height + arch + (id ? 0.038 : 0.047) * (1 - x * x) + 0.008 * t,
      z + (0.914 - x * x) * mix(-0.093, 0.064, t),
    ]
  }
  function pane(rear, x, v) {
    const z = (rear ? back : front) + (rear ? 0.106 : -0.111) * (1 - x * x)
    const shoulder = chart.sample(z)
    const a = (rear ? (id ? 0.744 : 0.773) : id ? 0.753 : 0.803) * x
    const b = ceiling(x, +rear)
    const y = shoulder.deck(a) + 0.003
    return [
      mix(a, b[0], v) + x * 0.019 * sin(PI * v),
      mix(y, b[1], v) + (rear ? 0.034 : 0.019) * sin(v * PI),
      mix(z, b[2], v) + (rear ? 0.027 : -0.031) * sin(v * PI),
    ]
  }
  function flank(side, u, v) {
    const a = pane(false, side, v),
      b = pane(true, side, v)
    const z = mix(a[2], b[2], u)
    const bottom = chart.sample(z),
      top = ceiling(side, u)
    const xBase = mix(id ? 0.753 : 0.803, id ? 0.744 : 0.773, u) + (id ? 0.023 : 0.035) * sin(PI * u)
    const yBase = bottom.deck(xBase) + 0.003
    const x = mix(xBase, abs(top[0]), v) + 0.019 * sin(PI * v)
    const y = mix(yBase, top[1], v) + mix(0.019, 0.034, u) * sin(PI * v)
    const tie = min(1, min(u, 1 - u) * 14)
    return [x * side, mix(mix(a[1], b[1], u), y, tie), z]
  }
  for (const rear of [false, true]) {
    patch(g, glass, 34, 17, (u, v) => pane(rear, 2 * u - 1, v))
    for (const top of [0, 1]) {
      const p = run(-1, 1, 29, (x) => pane(rear, x, top))
      cord(g, p, top ? 0.022 : 0.016, seal, 34, 7)
    }
    if (rear) {
      for (let j = 0; j < 10; j++) {
        const line = run(-0.893, 0.893, 17, (x) => pane(true, x, 0.11 + j * 0.077))
        cord(g, line, 0.0016, 0x483c35, 19, 4)
      }
      if (!id)
        for (let i = 0; i < 2; i++) {
          const p = run(-0.893, 0.893, 17, (x) => pane(true, x, 0.127 + 0.153 * i))
          cord(g, p, 0.0086, trim, 20, 6)
        }
    }
  }
  // Windshield pillars, polished belt rail, B-pillar and rear shoulder.
  for (const s of [-1, 1]) {
    patch(g, glass, 36, 14, (u, v) => flank(s, u, v))
    for (const y of [0, 1]) {
      const path = run(0, 1, 35, (u) => flank(s, u, y))
      cord(g, path, y ? 0.029 : 0.018, seal, 37, 7)
      cord(
        g,
        path.map(([x, y, z]) => [x + s * 0.015, y - 0.005, z]),
        0.0067,
        brushed(),
        34,
        6
      )
    }
    for (const rear of [false, true]) {
      const pillar = run(0, 1, 26, (v) => pane(rear, s, v))
      cord(g, pillar, rear ? (id ? 0.05 : 0.065) : 0.043, seal, 29, 9)
      cord(
        g,
        pillar.map(([x, y, z]) => [x + s * 0.019, y + 0.018, z]),
        rear ? (id ? 0.046 : 0.052) : 0.033,
        roof,
        29,
        9
      )
    }
    for (const q of [0, 1]) {
      const [px, py, pz] = ceiling(s, q)
      const path = run(0.923, 1, 5, (v) => pane(!!q, s, v)).map(([x, y, z], i) => [
        x + s * (0.019 - (0.019 * i) / 5),
        y + 0.018 - (0.018 * i) / 5,
        z,
      ])
      path.push(...run(0.025, 0.092, 4, (v) => ceiling(s, q ? 1 - v : v)))
      cord(g, path, q ? 0.037 : 0.034, roof, 13, 9)
    }
    const joint = (v) => mix(id ? 0.46 : 0.674, id ? 0.329 : 0.748, v)
    patch(g, seal, 5, 17, (u, v) => {
      const p = flank(s, joint(v) + (u - 0.5) * (id ? 0.048 : 0.031), v)
      p[0] += s * 0.005
      return p
    })
    cord(
      g,
      run(0, 1, 20, (v) => flank(s, joint(v), v)).map(([x, y, z]) => [x + s * 0.012, y, z]),
      0.0054,
      trim,
      22,
      5
    )
    const quarter = (v) => mix(id ? 0.923 : 0.852, id ? 0.949 : 0.901, v)
    patch(g, roof, 8, 15, (u, v) => {
      const p = flank(s, mix(quarter(v), 1, u), v)
      p[0] += s * (0.006 + 0.03 * sin(u * PI))
      return p
    })
    cord(
      g,
      run(0, 1, 22, (v) => flank(s, quarter(v), v)),
      0.009,
      seal,
      24,
      5
    )
    const a = flank(s, 0.112, 0.132)
    const x = id ? 0.929 : 1.013,
      z = id ? -0.622 : -0.674
    const y = id ? 1.057 : 0.949
    bar(g, a, [s * x, y, z], 0.026, trim)
    bar(g, [a[0], a[1] + 0.043, a[2]], [s * (x - 0.035), y + 0.006, z - 0.021], 0.02, ink)
    box(g, s * x, y, z, id ? 0.208 : 0.228, 0.105, 0.154, seal, 0.047)
    box(g, s * x, y + 0.021, z - 0.006, id ? 0.214 : 0.236, 0.072, 0.161, roof, 0.034)
    box(g, s * x, y, z + 0.069, id ? 0.186 : 0.207, 0.084, 0.031, seal, 0.015)
    const plate = new T.PlaneGeometry(id ? 0.161 : 0.178, 0.062)
    const uv = plate.attributes.uv
    for (let k = 0; k < uv.count; k++) uv.setX(k, 1 - (s > 0 ? 0.44 : 0) - uv.getX(k) * 0.56)
    const backing = material(0x5d7589)
    const paneGlass = mesh(g, plate, backing, s * x, y + 0.004, z + 0.089)
    paneGlass.userData.keep = true
    paneGlass.name = 'side view'
    mirrors.push({ pane: paneGlass, backing })
    box(g, s * (x + 0.048), y - 0.004, z - 0.081, 0.112, 0.015, 0.006, 0x292c37, 0.003)
  }
  patch(g, roof, 24, 18, (u, v) => ceiling(2 * u - 1, v))
  // Headlining is inset from the coloured roof panel. The glass seals and
  // visors are seen only by the passenger and driver.
  patch(
    g,
    seal,
    24,
    18,
    (u, v) => {
      const [x, y, z] = ceiling(2 * u - 1, v)
      return [x, y - 0.011, z]
    },
    true
  )
  for (const s of [-1, 1]) {
    const corner = ceiling(s * 0.538, 0.153)
    const visor = box(g, corner[0], corner[1] - 0.028, corner[2], 0.397, 0.021, 0.168, 0x262b34, 0.01)
    visor.rotation.x = -0.148
    visor.rotation.z = -s * 0.058
    box(
      g,
      corner[0],
      corner[1] - 0.042,
      corner[2] - 0.013,
      0.194,
      0.007,
      0.097,
      0x131821,
      0.002
    ).rotation.x = -0.148
  }
  for (const k of [0, 1])
    cord(
      g,
      run(-1, 1, 23, (x) => ceiling(x, k)),
      0.022,
      roof,
      30
    )
  for (const s of [-1, 1])
    cord(
      g,
      run(0, 1, 23, (v) => ceiling(s, v)),
      0.036,
      roof,
      26,
      8
    )
  if (!id) {
    patch(g, glassTrim, 19, 14, (u, v) => {
      const p = ceiling((2 * u - 1) * 0.807, 0.123 + 0.764 * v)
      p[1] += 0.006
      return p
    })
    for (const s of [-1, 1])
      cord(
        g,
        run(0.124, 0.884, 19, (v) => ceiling(0.807 * s, v)).map(([x, y, z]) => [x, y + 0.008, z]),
        0.005,
        rubber,
        22,
        4
      )
  }
  return fitBlades(g, glass, pane, mirrors)
}
export function fitBlades(g, glass, pane, mirrors) {
  const blades = []
  // Windscreen wipers follow the curved pane. The support and blade are
  // separate so the wipe never travels through the dashboard.
  for (const sign of [-1, 1]) {
    const blade = new T.Group()
    blade.name = 'wiper'
    g.add(blade)
    const pivot = pane(false, sign * 0.48 - 0.193, 0.045)
    const v1 = pane(false, sign * 0.48 - 0.193, 0.8)
    const x = Math.atan2(v1[2] - pivot[2], v1[1] - pivot[1])
    blade.position.set(pivot[0], pivot[1] + 0.014, pivot[2] - 0.014)
    blade.rotation.order = 'XYZ'
    blade.rotation.x = x
    bar(blade, [0, 0, 0], [0.274, 0.034, -0.009], 0.0084, trim)
    bar(blade, [0.094, 0.05, -0.011], [0.641, 0.05, -0.011], 0.0097, ink)
    box(blade, 0.316, 0.04, -0.014, 0.12, 0.018, 0.014, trim, 0.005)
    bake(blade)
    blades.push(blade)
  }
  glass.userData.wiperMounts.value.set(
    blades[0].position.x,
    blades[1].position.x,
    blades[0].position.y - 0.008,
    1 / Math.max(0.32, cos(blades[0].rotation.x))
  )
  let sweep = 0
  const wipe = (dt, inside = false, motion = true) => {
    const rain = weather.value.y
    if (!motion) sweep = 0
    else if (rain > 0.13 || sweep > 0) {
      sweep += dt * (1.11 + rain * 5.3)
      if (sweep > 2 * PI) sweep = rain > 0.13 ? sweep % (2 * PI) : 0
    }
    for (const blade of blades) blade.rotation.z = 0.051 + 1.36 * (0.5 - 0.5 * cos(sweep))
    glass.userData.sweepPhase.value = sweep
    glass.opacity = inside ? 0.075 : 0.518
    glass.userData.inside = inside
  }
  wipe.mirrors = mirrors
  return wipe
}
function brushed() {
  return 0x747c88
}
