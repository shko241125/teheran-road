import { cluster, touringDash } from './touring-dash.js'
import { consoleDetails } from './console.js'
import { seatedDriver, dressedSleeves } from './occupant.js'
import { createSleeves } from './sleeves.js'
import * as T from 'three'
import { mesh, box, bar, oval, material, unlit, rubber, charcoal, chrome, trim, bake } from './models.js'
import { canvasTexture } from './surface.js'
import { cord, run } from './coachwork.js'
import { clamp } from './sim.js'

const leather = 0x1c1c26,
  inner = 0x262831,
  support = 0x101620
const { cos, sin, PI } = Math
export const seatCentre = (id) => (id === 1 ? -0.339 : id === 2 ? -0.351 : -0.368)
export function eyePoint(id) {
  return [seatCentre(id), id === 1 ? 1.376 : id === 2 ? 1.114 : 1.151, id === 1 ? 0.126 : 0.122]
}
function screen(parent, size, at, texture, pitch = -0.12) {
  const m = mesh(
    parent,
    new T.PlaneGeometry(...size),
    new T.MeshBasicMaterial({ map: texture, toneMapped: false }),
    ...at
  )
  m.rotation.x = pitch
  return m
}
function instruments(ctx, id, v, turn, charge, boost) {
  if (id === 2) return cluster(ctx, v, turn, charge, boost)
  const speed = Math.round(Math.abs(v) * 3.6)
  const accent = id === 1 ? '#85ffe1' : '#ffad6c'
  ctx.fillStyle = '#080f1b'
  ctx.fillRect(0, 0, 640, 224)
  ctx.save()
  ctx.translate(320, 124)
  ctx.fillStyle = accent
  ctx.lineWidth = 5
  for (const sign of [-1, 1]) {
    for (let i = 0; i <= 26; i++) {
      const t = i / 26
      const a = -1.112 + t * 1.884
      ctx.beginPath()
      ctx.strokeStyle = t < (sign < 0 ? speed / (id === 1 ? 198 : 227) : charge / 100) ? accent : '#3a4759'
      ctx.moveTo(sign * (117 + 89 * cos(a)), 97 * sin(a))
      ctx.lineTo(sign * (117 + (i % 5 === 0 ? 110 : 103) * cos(a)), 117 * sin(a))
      ctx.stroke()
    }
  }
  ctx.textAlign = 'center'
  ctx.fillStyle = '#baccdf'
  ctx.font = 'bold 23px Arial'
  ctx.fillText(id === 1 ? 'MOA   R' : 'HAETAE   GT', 0, -91)
  ctx.fillText('km/h', 0, 66)
  ctx.fillText('PWR', 153, 48)
  ctx.fillStyle = '#f6ffff'
  ctx.font = '900 115px Arial'
  ctx.fillText(String(speed), 0, 29)
  ctx.font = 'bold 57px Arial'
  ctx.fillStyle = accent
  ctx.fillText(v < -0.1 ? 'R' : speed > 0 ? 'D' : 'P', -144, 15)
  ctx.font = 'bold 43px Arial'
  ctx.fillText(String(Math.round(charge)), 147, 11)
  if (boost > 0) {
    ctx.fillStyle = '#94efff'
    ctx.fillRect(-106, 81, (212 * boost) / 1.85, 6)
  }
  if (Math.abs(turn) > 0.39) {
    const x = turn > 0 ? 261 : -261
    ctx.font = 'bold 49px Arial'
    ctx.fillStyle = '#c2fe73'
    ctx.fillText(turn > 0 ? '›' : '‹', x, 0)
  }
  ctx.restore()
}
function chair(g, x, id, accent) {
  const h = id === 1 ? 0.191 : id === 2 ? -0.035 : 0
  const z = id === 1 ? 0.395 : 0.401
  const shell = id === 2 ? 0x66332d : id === 1 ? 0x314039 : 0x282633
  const stripe = id === 2 ? 0xccb58c : id === 1 ? 0x9fbdae : 0xa05a3a
  box(g, x, 0.497 + h, z - 0.19, 0.49, 0.14, 0.541, leather, 0.062)
  box(g, x, 0.802 + h, z, 0.466, 0.625, 0.132, shell, 0.059).rotation.x = 0.169
  box(g, x, 0.821 + h, z - 0.042, 0.316, 0.511, 0.107, inner, 0.045).rotation.x = 0.169
  for (const s of [-1, 1]) {
    box(g, x + s * 0.182, 0.793 + h, z - 0.047, 0.076, 0.526, 0.14, leather, 0.035).rotation.x = 0.183
    box(g, x + s * 0.16, 0.854 + h, z - 0.108, 0.009, 0.371, 0.011, stripe, 0.004).rotation.x = 0.183
    bar(g, [x + s * 0.061, 1.049 + h, z + 0.038], [x + s * 0.061, 1.16 + h, z + 0.038], 0.0089, chrome)
  }
  for (let i = 0; i < 6; i++)
    box(g, x, 0.681 + h + 0.051 * i, z - 0.113 + i * 0.009, 0.275, 0.004, 0.008, support)
  box(g, x, 1.127 + h, z + 0.045, 0.273, 0.206, 0.142, shell, 0.067)
  box(g, x, 1.128 + h, z - 0.021, 0.193, 0.139, 0.027, inner, 0.013)
  box(g, x, 1.131 + h, z - 0.041, 0.089, 0.004, 0.012, accent)
}
function gloves(rig) {
  const hands = new T.Group()
  hands.name = 'grip'
  rig.add(hands)
  for (const s of [-1, 1]) {
    const x = s * 0.171
    const glove = 0x1b2532
    oval(hands, x, -0.008, 0.016, 0.044, 0.067, 0.044, glove)
    oval(hands, x + s * 0.008, 0.003, 0.046, 0.039, 0.053, 0.017, 0x2b3742)
    for (let n = 0; n < 4; n++) {
      const y = 0.036 - n * 0.022
      const dx = x + s * (0.028 - 0.004 * Math.abs(n - 1.2))
      oval(hands, dx, y, 0.006, 0.018, 0.0123, 0.033, 0x263442)
      oval(hands, dx - 0.018 * s, y, -0.022, 0.024, 0.01, 0.014, 0x182232)
      oval(hands, dx + 0.013 * s, y, 0.022, 0.0085, 0.01, 0.016, support)
    }
    const thumb = oval(hands, x - 0.029 * s, 0.019, 0.025, 0.014, 0.042, 0.019, 0x2c3a46)
    thumb.rotation.z = -0.454 * s
    box(hands, x, -0.019, 0.061, 0.05, 0.006, 0.004, 0x73d3d6, 0.002)
  }
  bake(hands)
  hands.visible = false
  return hands
}
export function cockpit(parent, id, cabinMap = () => {}) {
  const g = new T.Group()
  g.name = 'cabin'
  parent.add(g)
  const x = seatCentre(id),
    y = id === 1 ? 0.992 : id === 2 ? 0.807 : 0.854
  const accent = id === 2 ? 0x9fdfeb : id === 1 ? 0x72ead2 : 0xf18c47
  const ambient = unlit(id === 2 ? 0x85aabb : id === 1 ? 0x64cfbc : 0xc7774e)
  box(g, 0, 0.439, 0.106, id === 2 ? 1.132 : 1.579, 0.169, 2.217, support, 0.072)
  box(g, 0, 0.669, 1.061, id === 2 ? 1.114 : 1.616, 0.471, 0.372, leather, 0.073)
  box(g, 0, y - 0.079, -0.793, id === 2 ? 1.315 : 1.604, 0.188, 0.469, leather, 0.083)
  box(g, 0, y - 0.044, -0.605, 1.484, 0.108, 0.109, inner, 0.046)
  box(g, 0, y - 0.051, -0.548, 1.421, 0.009, 0.007, ambient)
  const dashY = y + 0.092
  const dashZ = -0.598
  const passenger = -x
  for (const s of [-1, 1]) {
    const sx = s * -0.995 * x
    chair(g, sx, id, accent)
    box(
      g,
      s * 0.749,
      y - 0.208,
      id === 2 ? -0.03 : 0.069,
      0.118,
      0.404,
      id === 2 ? 1.493 : 1.899,
      leather,
      0.056
    )
    box(g, s * 0.686, y - 0.072, -0.039, 0.026, 0.015, 1.238, trim, 0.007)
    box(g, s * 0.683, y - 0.081, -0.024, 0.007, 0.004, 1.351, ambient)
    box(g, s * 0.704, y - 0.145, 0.039, 0.071, 0.071, 0.43, inner, 0.034)
    for (let k = 0; k < 3; k++) {
      box(g, s * 0.576, y - 0.106 + k * 0.013, -0.543, 0.167, 0.004, 0.011, chrome, 0.002)
    }
  }
  box(g, 0, y - 0.221, 0.012, 0.216, 0.188, 1.159, leather, 0.067)
  box(g, 0, y - 0.139, -0.317, 0.128, 0.117, 0.227, trim, 0.043)
  box(g, x, dashY, dashZ - 0.015, 0.411, 0.158, 0.079, support, 0.037).rotation.x = -0.204
  box(g, x, dashY + 0.079, dashZ - 0.005, 0.398, 0.019, 0.122, leather, 0.009)
  const panel = canvasTexture(640, 224, (c) => instruments(c, id, 0, 0, 50, 0))
  panel.generateMipmaps = false
  panel.minFilter = T.LinearFilter
  screen(g, [0.368, 0.129], [x, dashY, dashZ + 0.028], panel, -0.204)
  box(g, 0.079, y + 0.016, -0.569, 0.321, 0.153, 0.049, rubber, 0.02).rotation.x = -0.168
  const route = canvasTexture(640, 280, (c, w, h) => cabinMap(c, w, h, id))
  route.generateMipmaps = false
  route.minFilter = T.LinearFilter
  screen(g, [0.293, 0.131], [0.079, y + 0.017, -0.534], route, -0.168)
  for (let n = 0; n < 9; n++)
    box(g, -0.039 + n * 0.031, y - 0.081, -0.531, 0.021, 0.009, 0.012, n === 4 ? 0xd85244 : trim, 0.003)
  const tilt = new T.Group(),
    wheel = new T.Group()
  tilt.rotation.x = -0.266
  tilt.position.set(x, y - 0.089, -0.382)
  wheel.name = 'steering'
  tilt.add(wheel)
  g.add(tilt)
  const wheelColor = id === 1 ? 0x364d43 : 0x111822
  const rim = mesh(wheel, new T.TorusGeometry(0.173, 0.019, 10, 56), material(wheelColor))
  rim.scale.y = 0.939
  box(wheel, 0, 0.163, 0, 0.014, 0.039, 0.038, accent, 0.006)
  box(wheel, 0, 0, 0.006, 0.159, 0.126, 0.064, support, 0.03)
  box(wheel, 0, 0, 0.037, 0.077, 0.039, 0.019, trim, 0.009)
  box(wheel, 0, -0.003, 0.048, 0.053, 0.008, 0.005, accent, 0.002)
  bar(g, [x, y - 0.157, -0.629], [x, y - 0.093, -0.396], 0.043, leather)
  for (const s of [-1, 1]) {
    box(wheel, s * 0.118, 0.007, 0.001, 0.087, 0.049, 0.024, trim, 0.009).rotation.z = 0.119 * s
    bar(wheel, [s * 0.069, -0.026, 0], [s * 0.025, -0.153, 0], 0.0123, brushed())
    for (let n = 0; n < 3; n++)
      box(
        wheel,
        s * (0.094 + n * 0.014),
        0.01,
        0.016,
        0.009,
        0.014,
        0.006,
        n === 0 ? accent : 0x647382,
        0.002
      )
  }
  consoleDetails(g, id, x, y, accent)
  const clock = id === 2 ? touringDash(g, wheel, x, y) : null
  const hands = gloves(wheel)
  const sleeves = createSleeves(g, tilt, wheel, x, y)
  bake(wheel)
  // The cabin display and wheel remain separate from the static tub.
  bake(g)
  let streetDriver, outerKit
  const outfits = []
  let last = -1,
    lastMap = '',
    elapsed = 0
  return (v, turn, dt, boost, inside, charge = 50, state) => {
    clock?.(state?.time ?? 0)
    const occupied = !!state && !state.walk
    const climb = !!state?.climb
    const unit = !climb && !state?.classic
    const outfit = unit ? 2 : +climb
    if (occupied && !inside && outerKit !== outfit) {
      streetDriver?.torso.removeFromParent()
      outerKit = outfit
      streetDriver = outfits[outfit] ??= seatedDriver(g, drivingPosition(id), null, climb, unit)
      if (!streetDriver.torso.parent) g.add(streetDriver.torso)
    }
    if (streetDriver) {
      streetDriver.torso.visible = occupied && !inside
      if (streetDriver.torso.visible) streetDriver.update(dt, turn, v, state.helmet !== false)
    }
    hands.visible = inside || occupied
    wheel.rotation.z += (-clamp(turn, -1, 1) * 1.204 - wheel.rotation.z) * (1 - Math.exp(-dt * 18))
    sleeves(inside || occupied, climb, unit)
    elapsed += dt
    if (inside && state && elapsed >= 1 / 8) {
      elapsed = 0
      const aim = state.objective
      const key = [
        Math.round(state.x),
        Math.round(state.z),
        Math.round(state.a * 35),
        Math.round(aim?.x),
        Math.round(aim?.z),
      ].join('|')
      if (key !== lastMap) {
        lastMap = key
        cabinMap(route.image.getContext('2d'), 640, 280, id, state)
        route.needsUpdate = true
      }
    }
    const value =
      Math.round(Math.abs(v) * 3.6) +
      1000 * Math.round(charge) +
      (Math.abs(turn) > 0.39 ? Math.sign(turn) * 1e6 : 0) +
      1e7 * Math.ceil(boost * 18) +
      (v < -0.1 ? 1e9 : 0)
    if ((inside || v === 0) && last !== value) {
      last = value
      instruments(panel.image.getContext('2d'), id, v, turn, charge, boost)
      panel.needsUpdate = true
    }
  }
}
function brushed() {
  return 0x778190
}

function drivingPosition(id) {
  return new T.Vector3(seatCentre(id), id === 1 ? 1.334 : id === 2 ? 1.072 : 1.113, 0.148)
}
// The showroom is an independent copy. Its steering and gear preview
// must not steer the parked car, nor leave the player's camera inside it.
export function withDriver(preview, id, kit, climb = false, cache = [], classic = false) {
  const g = preview.getObjectByName('cabin')
  const wheel = g.getObjectByName('steering')
  const grip = g.getObjectByName('grip')
  g.getObjectByName('driver arms')?.removeFromParent()
  g.getObjectByName('driver street')?.removeFromParent()
  // Move the same fitted body to the currently inspected seat. Only the
  // wrist targets depend on this particular wheel. Keeping one under each
  // detached preview used to leak GPU buffers every time the car changed.
  const seat = drivingPosition(id)
  const unit = !climb && !classic
  const outfit = unit ? 2 : +climb
  let driver = cache[outfit]
  if (!driver) {
    driver = cache[outfit] = seatedDriver(g, seat, kit, climb, unit)
    const links = new T.Group()
    links.name = 'driver arms'
    links.add(...driver.arms.flatMap((a) => [a.shoulder, a.elbow]))
    links.position.y = -0.644
    driver.torso.add(links)
    driver.links = links
  } else {
    driver.torso.position.copy(seat)
    g.add(driver.torso)
  }
  const { links } = driver
  const sleeves = dressedSleeves(driver.arms, driver.torso, wheel.parent, wheel)
  let t = 0
  return (visible, dt, helmet, motion) => {
    grip.visible = driver.torso.visible = visible
    if (visible) {
      t += dt
      const steer = motion ? 0.485 * Math.sin(t * 1.32) : 0
      wheel.rotation.z = -steer * 1.204
      driver.update(dt, steer, 0, helmet)
    } else wheel.rotation.z = 0
    links.visible = visible
    if (visible) sleeves()
  }
}
