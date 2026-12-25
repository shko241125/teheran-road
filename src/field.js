import * as T from 'three'
import { relay, calibrationStats } from './episode.js'
import { clamp } from './sim.js'
import { box, mesh, unlit, bar, bake } from './models.js'
import { canvasTexture } from './city.js'
const down = new T.Vector3(0, -1, 0)
const unit = new T.Vector3(),
  u = new T.Vector3(),
  joint = new T.Vector3(),
  pole = new T.Vector3(),
  target = new T.Vector3()
const bend = new T.Quaternion()
export function reach(arm, goal, preference) {
  const { shoulder, elbow, hand } = arm
  // The hand follows the wrist ray. Solve both links analytically and keep
  // the elbow on the outside of the reach plane even during the contact tap.
  const a = 0.263,
    b = 0.34
  u.subVectors(goal, shoulder.position)
  const len = clamp(u.length(), b - a + 0.004, a + b - 0.002)
  u.normalize()
  const p = (a * a + len * len - b * b) / (2 * len)
  preference.addScaledVector(u, -preference.dot(u)).normalize()
  joint
    .copy(shoulder.position)
    .addScaledVector(u, p)
    .addScaledVector(preference, Math.sqrt(a * a - p * p))
  shoulder.quaternion.setFromUnitVectors(down, unit.subVectors(joint, shoulder.position).normalize())
  bend.setFromUnitVectors(down, unit.subVectors(goal, joint).normalize())
  elbow.quaternion.copy(shoulder.quaternion).invert().multiply(bend)
  hand.rotation.set(0.014, -0.117, 0)
}
export function operateRadio(rig, g, t) {
  const { body, hips, head, sides } = rig,
    choice = g.interaction.kind === 'choice'
  const sig = choice ? 0.62 : calibrationStats(g.interaction).value
  const wave = choice ? 0 : Math.max(0, g.interaction.cooldown)
  const tap = wave > 0 ? Math.sin(Math.PI * Math.min(1, wave / 0.28)) : 0
  hips.rotation.set(0, 0, 0)
  body.rotation.set(
    choice ? 0.023 : -0.057 + 0.009 * Math.sin(t * 2.1),
    choice ? -0.311 : -0.044,
    choice ? -0.034 : 0.001
  )
  head.rotation.set(
    choice ? 0.018 : -0.068 + 0.055 * sig - 0.032 * tap,
    choice ? -0.281 + 0.072 * Math.sin(1.9 * t) : -0.145 + 0.19 * sig,
    choice ? -0.114 : 0.043
  )
  const active = sides[1]
  active.hand.userData.grip(choice ? 0.195 : 0.64, choice ? 0.106 : 0.025 + 0.057 * tap)
  if (choice) {
    // Listen with a gloved hand on the earpiece, turning toward the approaching shuttle.
    target.set(g.helmet === false ? 0.104 : 0.133, -0.023, -0.018)
    target.applyQuaternion(head.quaternion).add(head.position)
    pole.set(0.87, -0.714, -0.872)
    reach(active, target, pole)
  } else {
    target.set(0.169 + sig * 0.136, 1.693 - 0.082 * tap, 0.508 - 0.029 * tap)
    target.x += relay.x
    target.z += relay.z
    body.worldToLocal(target)
    pole.set(0.237, -1, 0.099)
    reach(active, target, pole)
  }
  const other = sides[0]
  other.shoulder.rotation.set(-0.09, 0, -0.152)
  other.elbow.rotation.set(0.419, 0, 0)
}
export function terminalShot(camera, g, t, motion) {
  const choice = g.interaction.kind === 'choice'
  const w = innerWidth,
    h = innerHeight,
    aspect = w / h
  const bottom = aspect <= 0.96 || w < 685
  const sway = motion ? 0.012 * Math.sin(t * 1.55) : 0
  const dx = choice ? 0.912 : 1.537
  camera.position.set(
    relay.x + dx,
    choice ? 1.736 + sway : 1.883 + sway,
    relay.z + (choice ? 0.259 : 0.593) + sway
  )
  camera.lookAt(relay.x - 0.094, choice ? 1.624 : 1.493, relay.z + (choice ? 0.866 : 0.715))
  const frame = choice ? 0.341 : 0.526
  const shift = bottom ? 0 : Math.min(0.222, (Math.min(543, w * 0.446) * 0.536) / w)
  const vertical = bottom ? Math.min(0.313, 214 / h) : 0
  const half = bottom ? Math.max((frame / aspect) * 0.943, frame * 1.81) : frame
  camera.fov = (2 * Math.atan(half / (choice ? 1.133 : 1.6)) * 180) / Math.PI
  camera.setViewOffset(w, h, w * shift, h * vertical, w, h)
}
export function servicePanel(parent) {
  const p = new T.Group()
  parent.add(p)
  const plate = 0x152335,
    steel = 0x586278
  const light = unlit(0x49f3ff),
    amber = unlit(0xffb33f),
    red = unlit(0xff576b)
  box(p, 0, 1.117, 0.425, 0.707, 0.239, 0.043, plate, 0.014)
  for (const s of [-1, 1]) {
    bar(p, [s * 0.372, 0.293, 0.438], [s * 0.372, 1.88, 0.438], 0.012, 0x728096)
    box(p, s * 0.412, 1.242, 0, 0.018, 1.27, 0.627, plate, 0.006)
    for (let j = 0; j < 21; j++) box(p, s * 0.427, 0.897 + 0.023 * j, 0.025, 0.011, 0.01, 0.451, 0x354461)
    for (const z of [-0.355, 0.355])
      for (let y = 0.22; y < 1.85; y += 0.364) box(p, s * 0.426, y, z, 0.016, 0.038, 0.018, steel, 0.003)
  }
  for (let i = 0; i < 9; i++) {
    box(
      p,
      -0.188 + 0.046 * i,
      1.112,
      0.45,
      0.038,
      0.076,
      0.017,
      i === 7 ? amber : i === 5 ? light : steel,
      0.002
    )
  }
  const badge = canvasTexture(768, 102, (c, w, h) => {
    c.fillStyle = '#081425'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#b1f7f1'
    c.font = '800 64px Arial,sans-serif'
    c.fillText('NIGHTLINE   /   219', 27, 73, 610)
    c.fillStyle = '#baff49'
    for (let i = 0; i < 4; i++) c.fillRect(634 + i * 25, 65 - i * 13, 17, 11 + i * 13)
  })
  mesh(p, new T.PlaneGeometry(0.492, 0.066), new T.MeshBasicMaterial({ map: badge }), 0, 1.034, 0.455)
  const plate2 = canvasTexture(512, 222, (c, w, h) => {
    c.fillStyle = '#0c1e32'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#cee9ea'
    c.font = '900 64px Arial,sans-serif'
    c.fillText('선릉역', 35, 81)
    c.font = 'bold 49px Arial'
    c.fillText('SL  /  219', 35, 162)
    c.fillStyle = '#75f1f1'
    for (let i = 0; i < 21; i++) c.fillRect(327 + 7 * i, 34, 2 + (i % 3) * 2, 151)
  })
  mesh(
    p,
    new T.PlaneGeometry(0.475, 0.205),
    new T.MeshBasicMaterial({ map: plate2 }),
    0.431,
    1.567,
    -0.016
  ).rotation.y = Math.PI / 2
  bake(p)
  const scale = box(p, 0, 1.297, 0.459, 0.065, 0.027, 0.012, light, 0.002)
  const ticks = []
  for (let i = 0; i < 4; i++)
    ticks.push(box(p, 0.306, 0.978 + 0.073 * i, 0.461, 0.021, 0.051, 0.017, steel, 0.003))
  return (g) => {
    const active = g.interaction?.kind === 'tuning',
      m = g.mission
    scale.position.x = active ? (calibrationStats(g.interaction).value - 0.5) * 0.48 : 0
    scale.material = active && g.interaction.error && g.interaction.cooldown > 0 ? red : light
    for (let i = 0; i < 4; i++) {
      ticks[i].visible = i < (m.required || 4)
      ticks[i].material = i < m.locks ? light : amber
    }
  }
}
