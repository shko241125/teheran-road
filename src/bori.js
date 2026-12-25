import * as T from 'three'
import { mesh, material, oval, bar, box, bake, charcoal, unlit } from './models.js'
import { center } from './world.js'
import { owner } from './rescue.js'
import { clamp } from './sim.js'
import { canvasTexture } from './city.js'

const fur = 0xcd6c24,
  toast = 0x9a451c,
  cream = 0xffe7c6,
  belly = 0xfff3df,
  eye = 0x23121b
function shadow(radius) {
  const map = canvasTexture(96, 96, (c) => {
    const a = c.createRadialGradient(48, 48, 7, 48, 48, 48)
    a.addColorStop(0, '#000412cc')
    a.addColorStop(1, '#00041200')
    c.fillStyle = a
    c.fillRect(0, 0, 96, 96)
  })
  const p = new T.Mesh(
    new T.PlaneGeometry(radius, radius),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  )
  p.rotation.x = -Math.PI / 2
  return p
}
function newGroup(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
function guardian() {
  const root = new T.Group(),
    hips = newGroup(root, 0, 0.878),
    chest = newGroup(hips),
    head = newGroup(chest, 0, 0.703, -0.035)
  const dress = 0x3a506c,
    leather = 0x37212a,
    yellow = 0xffbb22,
    skin = 0xe6a783,
    navy = 0x1d2842
  const legs = [],
    eyes = []
  for (const s of [-1, 1]) {
    const thigh = newGroup(hips, s * 0.095),
      knee = newGroup(thigh, 0, -0.413),
      foot = newGroup(knee, 0, -0.39)
    bar(thigh, [0, 0.04, 0], [0, -0.41, 0], 0.104, navy)
    oval(knee, 0, 0, 0, 0.099, 0.104, 0.103, navy)
    bar(knee, [0, 0, 0], [0, -0.361, 0], 0.086, navy)
    box(foot, 0, 0.022, -0.052, 0.177, 0.135, 0.311, leather, 0.046)
    box(foot, 0, -0.048, -0.052, 0.182, 0.044, 0.327, 0x160e19, 0.015)
    box(foot, 0, 0.075, -0.069, 0.156, 0.039, 0.085, 0x735548, 0.013)
    for (const part of [thigh, knee, foot]) bake(part)
    legs.push({ thigh, knee, foot, s })
  }
  mesh(chest, new T.CylinderGeometry(0.198, 0.274, 0.669, 18), material(dress), 0, 0.173).scale.z = 0.705
  oval(chest, 0, 0.469, 0, 0.245, 0.146, 0.163, dress)
  for (let i = 0; i < 4; i++) oval(chest, -0.04, 0.323 - i * 0.138, -0.166, 0.017, 0.017, 0.018, 0xdec890)
  for (let s of [-1, 1]) bar(chest, [0.135 * s, 0.11, -0.164], [0.202 * s, 0.037, -0.118], 0.018, navy)
  oval(head, 0, 0.001, -0.007, 0.157, 0.19, 0.16, skin)
  oval(head, 0, 0.056, 0.057, 0.169, 0.167, 0.165, leather)
  oval(head, 0, 0.023, 0.179, 0.114, 0.124, 0.135, leather)
  oval(head, -0.046, 0.109, -0.085, 0.137, 0.059, 0.086, leather).rotation.z = 0.32
  oval(head, 0.097, 0.093, -0.066, 0.083, 0.053, 0.086, leather).rotation.z = -0.7
  oval(head, 0, -0.021, -0.162, 0.017, 0.021, 0.014, 0xeb9c81)
  for (const s of [-1, 1]) {
    const eyeGroup = newGroup(head, s * 0.058, 0.011, -0.157)
    eyes.push(eyeGroup)
    oval(eyeGroup, 0, 0, 0, 0.017, 0.023, 0.011, eye)
    oval(eyeGroup, -0.004, 0.008, -0.009, 0.005, 0.005, 0.004, 0xfffff1)
    oval(head, s * 0.059, 0.049, -0.146, 0.032, 0.008, 0.009, leather).rotation.z = -s * 0.146
    oval(head, s * 0.092, -0.029, -0.135, 0.03, 0.013, 0.008, 0xea8c77)
    oval(head, s * 0.143, 0.038, -0.017, 0.042, 0.103, 0.088, leather)
    oval(head, s * 0.153, -0.028, 0.014, 0.032, 0.046, 0.027, skin)
    oval(head, s * 0.166, -0.054, 0.013, 0.011, 0.014, 0.011, yellow)
    bar(head, [0, -0.076, -0.158], [s * 0.043, -0.059, -0.15], 0.0054, 0xa14a51)
    bake(eyeGroup)
  }
  oval(chest, 0, 0.552, -0.03, 0.213, 0.076, 0.184, yellow)
  bar(chest, [0, 0.522, -0.159], [0.106, 0.198, -0.201], 0.049, yellow)
  for (let i = -1; i <= 1; i++)
    bar(chest, [0.098 + 0.025 * i, 0.23, -0.198], [0.109 + 0.026 * i, 0.13, -0.206], 0.009, 0xffcc3a)
  const sleeve = newGroup(chest, 0.203, 0.469),
    elbow = newGroup(sleeve, 0, -0.29)
  oval(sleeve, 0, 0, 0, 0.103, 0.112, 0.109, dress)
  bar(sleeve, [0, 0, 0], [0, -0.29, 0], 0.085, dress)
  oval(elbow, 0, 0, 0, 0.083, 0.091, 0.088, dress)
  bar(elbow, [0, 0.005, 0], [0, -0.237, 0], 0.074, dress)
  bar(elbow, [0, -0.176, 0], [0, -0.224, 0], 0.079, 0x202c46)
  oval(elbow, 0, -0.278, 0, 0.052, 0.084, 0.076, skin)
  oval(elbow, -0.038, -0.266, -0.031, 0.037, 0.043, 0.037, skin)
  for (let i = -1; i <= 2; i++) oval(elbow, 0, -0.341, i * 0.026 - 0.014, 0.031, 0.065, 0.014, skin)
  bar(chest, [-0.204, 0.483, 0], [-0.269, 0.256, -0.027], 0.081, dress)
  bar(chest, [-0.269, 0.256, -0.027], [-0.263, 0.331, -0.253], 0.069, dress)
  oval(chest, -0.263, 0.331, -0.253, 0.067, 0.085, 0.062, skin)
  const umbrella = newGroup(chest, -0.263, 0.331, -0.253)
  bar(umbrella, [0, -0.17, 0], [0, 1.105, 0], 0.013, leather)
  oval(umbrella, 0, -0.162, 0, 0.022, 0.053, 0.023, 0xc18831)
  const top = newGroup(umbrella, 0, 0.739, 0)
  const cloth = [yellow, 0xffd744].map((color) => new T.MeshPhongMaterial({ color, side: T.DoubleSide }))
  for (let i = 0; i < 10; i++) {
    const p = []
    for (let ring = 0; ring < 4; ring++) {
      const r = ring * 0.242,
        h = 0.315 - ring * ring * 0.035
      for (let k = 0; k <= 4; k++) {
        const a = ((i + k / 4) * Math.PI) / 5
        p.push(Math.cos(a) * r, h + Math.sin(k * Math.PI * 0.25) * 0.015 * ring, Math.sin(a) * r)
      }
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    const index = []
    for (let r = 0; r < 3; r++)
      for (let k = 0; k < 4; k++) {
        let a = r * 5 + k
        index.push(a, a + 1, a + 5, a + 1, a + 6, a + 5)
      }
    geo.setIndex(index)
    geo.computeVertexNormals()
    mesh(top, geo, cloth[i % 2])
    bar(top, [0, 0.303, 0], p.slice(45, 48), 0.006, 0x422d26)
  }
  const shade = shadow(1.44)
  shade.position.y = 0.015
  root.add(shade)
  for (const o of [top, umbrella, chest, sleeve, elbow, head]) bake(o)
  root.userData.greet = (d, t, u) => {
    const dist = Math.hypot(d.x - owner.x, d.z - owner.z)
    const p = clamp((4.4 - dist) / 3.36, 0, 1),
      bend = p * p * (3 - 2 * p)
    root.rotation.y = -Math.atan2(d.x - owner.x, owner.z - d.z)
    hips.position.y = 0.875 - 0.372 * bend
    chest.rotation.x = -0.075 - 0.48 * bend + 0.013 * Math.sin(t * 3)
    head.rotation.x = -0.15 - 0.15 * bend + 0.056 * Math.sin(t * 4.1)
    head.rotation.z = 0.106 * bend
    for (const eye of eyes) eye.scale.y = Math.max(0.09, Math.min(1, Math.abs((t % 2.4) - 0.67) * 11.2))
    sleeve.rotation.x = 0.21 + 1.163 * bend + 0.068 * bend * Math.sin(u * 7.6)
    sleeve.rotation.z = 0.166 - 0.451 * bend
    elbow.rotation.x = 0.791 - 0.448 * bend + 0.09 * bend * Math.sin(u * 7.6)
    umbrella.rotation.x = -chest.rotation.x + 0.086
    umbrella.rotation.z = 0.092 + 0.126 * bend + 0.029 * Math.sin(u * 1.79)
    for (const { thigh, knee, foot, s } of legs) {
      const z = s * 0.344 * bend + 0.048 * s,
        y = hips.position.y - 0.075
      const alpha = Math.acos(clamp((y * y + z * z - 0.413 ** 2 - 0.39 ** 2) / (2 * 0.413 * 0.39), -1, 1))
      thigh.rotation.x =
        Math.atan2(-z, y) + Math.atan2(0.39 * Math.sin(alpha), 0.413 + 0.39 * Math.cos(alpha))
      knee.rotation.x = -alpha
      foot.rotation.x = alpha - thigh.rotation.x
    }
  }
  root.position.set(owner.x, 0.175, owner.z)
  root.rotation.y = -owner.a
  return root
}
export function createBori(scene) {
  const root = newGroup(scene)
  const body = newGroup(root, 0, 0.333, 0.02)
  const chest = newGroup(body, 0, 0, -0.153)
  oval(body, 0, 0, 0.034, 0.155, 0.176, 0.32, fur)
  oval(body, 0, -0.068, 0.025, 0.146, 0.12, 0.276, cream)
  oval(chest, 0, -0.017, -0.019, 0.168, 0.193, 0.17, cream)
  oval(body, 0, 0.089, 0.026, 0.152, 0.119, 0.266, toast)
  const head = newGroup(chest, 0, 0.236, -0.116)
  oval(head, 0, 0, 0, 0.204, 0.194, 0.197, fur)
  oval(head, 0, 0.067, -0.087, 0.039, 0.13, 0.111, cream)
  oval(head, 0, -0.054, -0.087, 0.195, 0.126, 0.139, belly)
  oval(head, 0, -0.073, -0.208, 0.106, 0.061, 0.087, cream)
  oval(head, 0, -0.037, -0.274, 0.056, 0.035, 0.036, eye)
  oval(head, -0.012, -0.018, -0.304, 0.014, 0.005, 0.004, 0xfff6f4)
  oval(head, 0, -0.112, -0.206, 0.071, 0.045, 0.044, eye)
  const tongue = oval(head, 0, -0.146, -0.222, 0.035, 0.038, 0.015, 0xe37587)
  tongue.userData.keep = true
  const ears = []
  for (const s of [-1, 1]) {
    oval(head, s * 0.077, 0.006, -0.183, 0.032, 0.037, 0.024, eye)
    oval(head, s * 0.077 - 0.007, 0.019, -0.206, 0.009, 0.009, 0.006, 0xffffff)
    oval(head, s * 0.085, 0.064, -0.175, 0.041, 0.019, 0.012, cream).rotation.z = s * 0.2
    const ear = newGroup(head, s * 0.121, 0.102, 0.023)
    ear.rotation.z = -s * 0.29
    mesh(ear, new T.ConeGeometry(0.106, 0.225, 12), material(toast), 0, 0.061).scale.z = 0.67
    mesh(ear, new T.ConeGeometry(0.065, 0.172, 12), material(0xf1a298), 0, 0.051, -0.027).scale.z = 0.64
    ears.push(ear)
    bake(ear)
  }
  const collar = mesh(chest, new T.TorusGeometry(0.149, 0.025, 9, 28), material(0xffac00), 0, 0.108, -0.057)
  collar.rotation.x = 1.71
  const medallion = mesh(
    chest,
    new T.CylinderGeometry(0.04, 0.04, 0.014, 16),
    unlit(0xffde3b),
    0,
    0.068,
    -0.208
  )
  medallion.rotation.x = Math.PI / 2
  oval(chest, 0, 0.062, -0.218, 0.015, 0.013, 0.004, 0x89531a)
  const tail = newGroup(body, 0, 0.04, 0.27)
  bar(tail, [0, 0, 0], [0, 0.139, 0.126], 0.061, fur)
  oval(tail, 0, 0.129, 0.122, 0.067, 0.103, 0.088, fur)
  oval(tail, 0, 0.197, 0.082, 0.073, 0.084, 0.121, cream)
  oval(tail, 0, 0.211, -0.016, 0.069, 0.061, 0.084, cream)
  const legs = []
  for (const s of [-1, 1])
    for (const b of [-1, 1]) {
      const front = b < 0
      const leg = newGroup(root, s * 0.105, 0.344, front ? -0.144 : 0.208)
      oval(leg, 0, -0.07, 0, 0.069, 0.12, 0.078, front ? cream : fur)
      const ankle = newGroup(leg, 0, -0.143, 0)
      bar(ankle, [0, 0, 0], [0, -0.143, 0], 0.046, front ? cream : fur)
      oval(ankle, 0, -0.153, -0.022, 0.059, 0.058, 0.082, belly)
      legs.push({ leg, ankle, sign: s * b, front })
      bake(leg)
      bake(ankle)
    }
  bake(head)
  bake(chest)
  bake(body)
  bake(tail)
  const s = shadow(1.13)
  s.scale.x = 0.74
  s.position.y = 0.008
  root.add(s)
  const friend = guardian()
  scene.add(friend)
  let step = 0,
    rest = 1
  return (g, t, dt) => {
    const r = g.stage === 6 ? g.rescue : null,
      d = r?.dog
    friend.visible = !!r && g.z < 150 && Math.abs(g.x - owner.x) < 100 && r.leg === 1
    if (friend.visible) friend.userData.greet(r.carried ? g : d, t, r.reunion || 0)
    root.visible = !!d && !r.carried && (g.walk || r.phase === 'reunion' || r.phase === 'trail')
    if (!root.visible) return
    const curb = Math.abs(d.x - center(d.z))
    const lift = r.phase === 'reunion' ? clamp((curb - 15.95) / 0.48, 0, 1) : 0
    root.position.set(d.x, 0.038 + 0.14 * lift, d.z)
    root.rotation.y = -d.a
    const speed = Math.min(1, d.v / 3.5)
    rest += ((d.pose === 'sit' ? 1 : 0) - rest) * (1 - Math.exp(-dt * 6))
    step += dt * d.v * 3.24
    body.rotation.x = -0.36 * rest + 0.037 * speed * Math.cos(step)
    body.position.y =
      0.351 - 0.061 * rest + 0.015 * Math.sin(t * 4) + 0.042 * speed * Math.abs(Math.cos(step))
    chest.position.y = 0.128 * rest
    head.rotation.x = 0.34 * rest + 0.096 + 0.063 * Math.sin(t * 4.2)
    head.rotation.z = Math.sin(t * 2.6) * 0.055 + (r.phase === 'comfort' ? 0.31 : 0)
    head.rotation.y = 0.097 * Math.sin(t * 1.73)
    tongue.scale.y = 0.036 + 0.007 * Math.sin(t * 9)
    tail.rotation.y = Math.sin(t * (r.buddy ? 16 : 10)) * (r.buddy ? 0.84 : 0.47)
    tail.rotation.x = -0.23 * rest + 0.17 * Math.cos(t * 8)
    for (let i = 0; i < 2; i++) ears[i].rotation.x = 0.16 * Math.sin(t * 3 + i) + (r.hide > 0 ? 0.78 : 0)
    for (const { leg, ankle, sign, front } of legs) {
      const back = front ? 0 : rest
      leg.position.y = 0.348 - back * 0.172 + speed * 0.025 * Math.abs(Math.cos(step))
      leg.rotation.x = 0.66 * sign * Math.sin(step) * speed + 0.93 * back
      ankle.rotation.x = -0.41 * Math.max(0, sign * Math.cos(step)) * speed - 0.73 * back
    }
  }
}
