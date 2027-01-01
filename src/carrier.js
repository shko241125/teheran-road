// Original urban battery exchange tender, BR-07. Metres, forward is local -Z.
// All static trim and ribs share a vertex-coloured draw, separate from LEDs.
import * as T from 'three'
import { serviceVehicle } from './mission-vehicle.js'
import { curvedBox, joinParts } from './mesh-buffers.js'
import { canvasTexture, haloTexture } from './city.js'
const metal = 0x6b7188,
  rim = 0xb4c2df,
  black = 0x111426,
  rubber = 0x131524,
  glass = 0x183450,
  paint = 0x703ac4,
  accent = 0xb779ff,
  white = 0xd4cbe7,
  neon = 0x57faff
function collect(parent, material) {
  const queue = []
  function put(c, x, y, z, w, h, d, a = 0, b = 0, r = 0, source) {
    const geo = source || new T.BoxGeometry()
    geo.scale(w, h, d)
    geo.rotateX(a)
    geo.rotateY(b)
    geo.rotateZ(r)
    geo.translate(x, y, z)
    const g = geo
    const col = new T.Color(c),
      n = g.attributes.position.count,
      data = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) col.toArray(data, i * 3)
    g.setAttribute('color', new T.BufferAttribute(data, 3))
    queue.push(g)
  }
  put.round = (c, x, y, z, w, h, d, b = 0.062) => put(c, x, y, z, 1, 1, 1, 0, 0, 0, curvedBox(w, h, d, b))
  put.finish = () => {
    const g = joinParts(queue)
    const mesh = new T.Mesh(g, material)
    parent.add(mesh)
    for (const part of queue) part.dispose()
    queue.length = 0
    return mesh
  }
  return put
}
function placard(group, x, y, z, w, h, map, angle = 0) {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map }))
  m.position.set(x, y, z)
  m.rotation.y = angle
  group.add(m)
}
function stamp(side = false) {
  return canvasTexture(768, 256, (c, w, h) => {
    c.fillStyle = '#100e26'
    c.fillRect(0, 0, w, h)
    const font = ' Pretendard, sans-serif'
    c.fillStyle = '#ab91ff'
    c.fillRect(10, 14, 748, 9)
    c.fillRect(10, 234, 748, 9)
    c.font = '900 150px' + font
    c.fillText('07', 34, 175)
    c.fillStyle = '#f4efff'
    c.font = '900 82px' + font
    c.fillText(side ? '전력 이송' : '심야선', 255, 125, 445)
    c.font = '700 41px' + font
    c.fillStyle = '#83eaff'
    c.fillText('B A T T E R Y   /   219', 263, 198, 470)
  })
}
function wheel(material) {
  const parent = new T.Group(),
    b = collect(parent, material)
  const disk = (x, h, r, c) =>
    b(c, x, 0, 0, 1, 1, 1, 0, 0, Math.PI / 2, new T.CylinderGeometry(r, r, h, 32))
  disk(0, 0.312, 0.427, rubber)
  disk(0.158, 0.012, 0.338, 0x313348)
  disk(0.166, 0.025, 0.293, rim)
  disk(0.18, 0.01, 0.23, black)
  disk(0.196, 0.025, 0.139, metal)
  disk(0.215, 0.015, 0.076, accent)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    b(rim, 0.188, 0.205 * Math.cos(a), 0.205 * Math.sin(a), 0.03, 0.164, 0.064, a)
    b(black, 0.223, 0.104 * Math.cos(a), 0.104 * Math.sin(a), 0.014, 0.034, 0.031, a)
  }
  b.finish()
  return parent
}
export function carrier(parent) {
  const root = new T.Group()
  parent.add(root)
  const skin = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.3, roughness: 0.49 })
  const bright = new T.MeshBasicMaterial({ vertexColors: true })
  const b = collect(root, skin),
    led = collect(root, bright)
  // Ladder chassis, front end and the canted cab.
  b(black, 0, 0.49, 0, 1.86, 0.29, 5.25)
  b.round(paint, 0, 0.948, -1.74, 2.095, 0.836, 1.99, 0.145)
  b.round(metal, 0, 0.546, -2.669, 2.12, 0.268, 0.216)
  b(black, 0, 0.885, -2.74, 1.48, 0.215, 0.038)
  b.round(glass, 0, 1.667, -1.547, 1.991, 0.968, 1.493)
  b(glass, 0, 1.67, -2.36, 1.897, 0.956, 0.082, 0.391)
  b(black, 0, 1.244, -2.582, 1.928, 0.109, 0.108, 0.391)
  b.round(paint, 0, 2.18, -1.473, 2.088, 0.18, 1.613, 0.077)
  b.round(white, 0, 2.299, -1.11, 1.26, 0.136, 0.675)
  led(neon, 0, 2.31, -1.462, 1.156, 0.05, 0.024)
  for (let i = -3; i <= 3; i++) b(metal, i * 0.16, 0.86, -2.766, 0.022, 0.123, 0.042)
  // Composite cell rack. Each removable cassette is separately seated.
  b.round(black, 0, 0.872, 1, 2.148, 0.26, 3.464)
  b.round(0x2a2448, 0, 1.638, 1, 2.072, 1.445, 3.316, 0.13)
  b.round(paint, 0, 2.332, 0.995, 2.154, 0.19, 3.414)
  b(black, 0, 2.43, 1, 1.81, 0.05, 2.83)
  led(accent, 0, 2.349, 2.718, 1.903, 0.061, 0.018)
  for (let i = 0; i < 13; i++) {
    const z = -0.315 + i * 0.219
    b(metal, 0, 2.465, z, 1.617, 0.052, 0.036)
  }
  for (const s of [-1, 1]) {
    b(paint, s * 1.004, 1.683, -0.879, 0.085, 1, 0.188)
    b(paint, s * 0.96, 1.707, -2.345, 0.085, 0.961, 0.101, 0.391)
    b(paint, s * 1.011, 1.242, -1.558, 0.089, 0.094, 1.662)
    b(black, s * 1.049, 1.149, -1.225, 0.04, 0.065, 0.22)
    b(black, s * 1.09, 1.63, -2.012, 0.22, 0.062, 0.063)
    b.round(black, s * 1.201, 1.65, -2.01, 0.094, 0.32, 0.155, 0.039)
    b(rim, s * 1.198, 1.665, -1.936, 0.08, 0.235, 0.016)
    led(0xc9f7ff, s * 0.795, 1.039, -2.716, 0.36, 0.142, 0.062)
    led(neon, s * 0.53, 1.061, -2.748, 0.25, 0.053, 0.027)
    b(metal, s * 1.058, 0.501, -0.037, 0.086, 0.207, 2.128)
    for (let i = 0; i < 4; i++) {
      const z = -0.277 + i * 0.825
      b.round(0x463178, s * 1.049, 1.618, z, 0.099, 1.037, 0.746, 0.036)
      b(black, s * 1.111, 1.62, z, 0.042, 0.842, 0.607)
      for (let k = 0; k < 4; k++) {
        b(0x856eac, s * 1.129, 1.339 + k * 0.18, z, 0.049, 0.118, 0.482)
        led(k === 3 ? accent : neon, s * 1.154, 1.335 + k * 0.18, z - 0.018, 0.008, 0.044, 0.395)
      }
      b(metal, s * 1.124, 1.624, z + 0.336, 0.099, 1.206, 0.069)
    }
    b(white, s * 1.083, 2.26, 0.993, 0.065, 0.083, 3.416)
    b(black, s * 0.886, 1.636, 2.667, 0.26, 1.156, 0.072)
    led(0xff314f, s * 0.895, 1.708, 2.718, 0.096, 0.912, 0.045)
    b(metal, s * 0.694, 1.577, 2.7, 0.061, 1.17, 0.07)
    for (let k = 0; k < 3; k++) b(rim, s * 0.714, 1.125 + k * 0.464, 2.744, 0.102, 0.075, 0.033)
    for (let n = 0; n < 6; n++) led(0xff4d75, s * (0.48 + n * 0.087), 0.801, 2.757, 0.062, 0.097, 0.044)
    for (let z of [-1.755, 1.714]) {
      for (let k = 0; k < 9; k++) {
        const a = -0.445 + 1.135 * (k / 8)
        b(black, s * 1.008, 0.43 + 0.497 * Math.cos(a), z + 0.51 * Math.sin(a), 0.221, 0.085, 0.092, a)
      }
    }
  }
  b.round(black, 0, 0.577, 2.718, 2.16, 0.252, 0.181)
  b(rim, 0, 0.541, 2.815, 1.975, 0.074, 0.021)
  b(black, 0, 1.485, 2.687, 1.257, 1.012, 0.068)
  for (let n = 0; n < 4; n++) b(metal, 0, 1.14 + n * 0.095, 2.727, 1.065, 0.031, 0.024)
  for (let j = 0; j < 8; j++)
    b(j % 2 === 0 ? 0xf0be4b : 0x161424, -0.826 + j * 0.23, 0.322, 2.746, 0.205, 0.131, 0.03, 0, 0, -0.19)
  // Dual induction aerials on vibration-isolated mounts.
  for (const side of [-1, 1]) {
    b(black, side * 0.853, 2.492, 2.36, 0.138, 0.127, 0.141)
    b(rim, side * 0.853, 2.723, 2.36, 0.034, 0.418, 0.034)
    led(accent, side * 0.853, 2.926, 2.36, 0.054, 0.066, 0.054)
  }
  b.finish()
  led.finish()
  const sideLabel = stamp(true)
  for (const s of [-1, 1])
    placard(root, s * 1.166, 1.623, 0.554, 1.113, 0.371, sideLabel, s * Math.PI * 0.5)
  placard(root, 0, 1.772, 2.749, 1.186, 0.396, stamp())
  const badge = canvasTexture(512, 128, (c, w, h) => {
    c.fillStyle = '#e6f2fa'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#14172b'
    c.font = '900 94px Pretendard,sans-serif'
    c.textAlign = 'center'
    c.fillText('서울 07 0219', 256, 97, 493)
  })
  placard(root, 0, 0.761, 2.821, 0.628, 0.157, badge)
  const wheels = [],
    axle = wheel(skin)
  for (const sign of [-1, 1])
    for (const z of [-1.755, 1.714]) {
      const wrapper = new T.Group(),
        w = axle.clone()
      wrapper.rotation.y = sign === 1 ? 0 : Math.PI
      wrapper.position.set(sign * 0.942, 0.434, z)
      wrapper.add(w)
      wheels.push({ w, sign, wrapper, front: z < 0 })
      root.add(wrapper)
    }
  const oldBody = [...root.children]
  const truck = serviceVehicle(root, 'truck', paint)
  truck.ready
    .then(() => {
      for (const obj of oldBody) obj.visible = false
      placard(truck.root, 0, 1.65, 2.762, 1.186, 0.396, stamp())
      for (const s of [-1, 1])
        placard(truck.root, s * 1.019, 1.64, 0.65, 1.23, 0.41, sideLabel, s * Math.PI * 0.5)
    })
    .catch(() => {})
  const glow = new T.SpriteMaterial({
    map: haloTexture(),
    color: 0xbf6dff,
    opacity: 0.7,
    blending: T.AdditiveBlending,
    depthWrite: false,
  })
  const beacon = new T.Sprite(glow)
  beacon.scale.set(4, 2.05, 1)
  beacon.position.set(0, 2.37, 2.79)
  root.add(beacon)
  const base = new T.Mesh(
    new T.PlaneGeometry(4.55, 9.45),
    new T.MeshBasicMaterial({
      map: haloTexture(),
      color: 0x28154e,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    })
  )
  base.rotation.x = -Math.PI / 2
  base.position.y = 0.072
  root.add(base)
  const lamp = new T.MeshBasicMaterial({ color: 0x74fcff })
  const pulse = new T.Mesh(new T.BoxGeometry(1.158, 0.097, 0.078), lamp)
  pulse.position.set(0, 2.166, 2.738)
  root.add(pulse)
  return {
    root,
    update(t, elapsed, phase, motion) {
      root.position.set(t.x, 0, t.z)
      root.rotation.y = -t.a
      truck.step(t)
      for (const { w, sign, wrapper, front } of wheels) {
        w.rotation.x = (-sign * (t.travel ?? t.z)) / 0.425
        if (front) wrapper.rotation.y = (sign === 1 ? 0 : Math.PI) - (t.steer || 0)
      }
      lamp.color.set(phase === 'ready' ? 0xdaff56 : phase === 'pass' ? 0xffce5c : 0x68f5ff)
      glow.color.copy(lamp.color)
      glow.opacity = motion ? 0.58 + Math.sin(elapsed * 8) * 0.27 : 0.62
      pulse.scale.x = 0.87 + (motion ? 0.13 * Math.sin(elapsed * 4) : 0)
    },
  }
}
