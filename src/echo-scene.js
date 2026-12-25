import * as T from 'three'
import { carrier } from './carrier.js'
import { center, bearing } from './world.js'
import {
  links,
  destination,
  forkZ,
  bonusZ,
  otherWay,
  forkChoice,
  receiverLane,
  carrierLane,
} from './echo.js'
import { canvasTexture, haloTexture } from './city.js'
const cyan = 0x60edff,
  purple = 0xe8b1ff,
  gold = 0xffc356,
  lime = 0xcaff52
const spritePlane = new T.PlaneGeometry()
function decal(root, map, colour, x, z, width, length) {
  const m = new T.Mesh(
    spritePlane,
    new T.MeshBasicMaterial({ map, color: colour, transparent: true, depthWrite: false, opacity: 0.95 })
  )
  m.rotation.x = -Math.PI / 2
  m.position.set(x, 0.088, z)
  m.scale.set(width, length, 1)
  root.add(m)
  return m
}
function trim(root, mat, x, y, z, sx, sy, sz) {
  const m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), mat)
  m.position.set(x, y, z)
  root.add(m)
  return m
}
function projection() {
  return canvasTexture(256, 1024, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h)
    for (const [s, a] of [
      [0, 0.02],
      [0.17, 0.21],
      [0.82, 0.19],
      [1, 0.02],
    ])
      grad.addColorStop(s, 'rgba(255,255,255,' + a + ')')
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
    for (let i = 0; i < 10; i++) {
      const y = i * 102 + 35
      c.fillStyle = '#ffffffec'
      c.fillRect(3, y - 32, 9, 86)
      c.fillRect(244, y - 32, 9, 86)
      c.strokeStyle = '#ffffffaf'
      c.lineWidth = 10
      c.beginPath()
      c.moveTo(59, y + 35)
      c.lineTo(128, y - 12)
      c.lineTo(197, y + 35)
      c.stroke()
    }
  })
}
function gate(parent, z, key, pad) {
  const spec = destination[key],
    color = key === 'station' ? cyan : gold
  const group = new T.Group()
  group.position.set(center(z) - spec.lane, 0, z)
  group.rotation.y = -Math.PI - bearing(z)
  parent.add(group)
  const metal = new T.MeshStandardMaterial({ color: 0x252443, metalness: 0.4, roughness: 0.36 })
  const led = new T.MeshBasicMaterial({ color })
  const strip = decal(group, pad, color, 0, 7.6, 3.43, 16.7)
  for (const s of [-1, 1]) {
    trim(group, metal, 1.82 * s, 2.25, 0, 0.168, 4.53, 0.181)
    trim(group, led, 1.82 * s, 2.25, 0.099, 0.096, 4.34, 0.033)
    trim(group, led, 1.37 * s, 3.51, 0.123, 0.8, 0.077, 0.043)
  }
  trim(group, metal, 0, 4.26, 0, 3.81, 1.34, 0.19)
  trim(group, led, 0, 0.12, 0, 3.712, 0.032, 0.27)
  const label = canvasTexture(768, 256, (c, w, h) => {
    c.fillStyle = '#131731'
    c.fillRect(0, 0, w, h)
    c.fillStyle = key === 'station' ? '#5aecff' : '#ffc951'
    c.fillRect(0, 0, w, 14)
    c.fillRect(0, h - 14, w, 14)
    c.font = '800 48px Pretendard, sans-serif'
    c.textAlign = 'center'
    c.fillText(key === 'station' ? '02     SAMSEONG' : '219     NIGHTLINE', 384, 70)
    c.font = '900 126px Pretendard, sans-serif'
    c.fillStyle = '#fff'
    c.fillText(spec.name, 384, 207)
  })
  const sign = new T.Mesh(spritePlane, new T.MeshBasicMaterial({ map: label }))
  sign.scale.set(3.67, 1.23, 1)
  sign.position.set(0, 4.26, 0.119)
  group.add(sign)
  const light = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTexture(),
      color,
      transparent: true,
      opacity: 0.69,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
  )
  light.position.set(0, 3.54, 0.31)
  light.scale.set(7, 1.3, 1)
  group.add(light)
  return {
    group,
    show(visible, on) {
      group.visible = visible
      strip.material.opacity = on ? 0.89 : 0.36
      light.visible = on
      led.color.set(color).multiplyScalar(on ? 1 : 0.43)
    },
  }
}
function arrows(parent) {
  const group = new T.Group()
  parent.add(group)
  const map = canvasTexture(256, 192, (c, w, h) => {
    c.fillStyle = '#18223b'
    c.beginPath()
    c.roundRect(5, 5, 246, 182, 24)
    c.fill()
    c.strokeStyle = '#fff'
    c.lineWidth = 7
    c.stroke()
    c.lineWidth = 22
    c.lineJoin = 'round'
    for (const x of [40, 118]) {
      c.beginPath()
      c.moveTo(x, 36)
      c.lineTo(x + 69, 96)
      c.lineTo(x, 156)
      c.stroke()
    }
  })
  const plane = new T.Mesh(
    spritePlane,
    new T.MeshBasicMaterial({ color: lime, map, transparent: true, depthWrite: false, side: T.DoubleSide })
  )
  group.add(plane)
  plane.position.set(0, 2.984, 1.81)
  return (side, visible, t) => {
    group.visible = visible
    if (!visible) return
    plane.scale.set(side * 1.6, 1.2, 1)
    plane.position.x = side * (0.78 + t * 0.112)
  }
}
export function echoScene(scene) {
  const root = new T.Group()
  scene.add(root)
  const tender = carrier(root)
  const arrow = arrows(tender.root)
  const shape = projection()
  const ribbon = decal(root, shape, cyan, 0, 0, 3.34, 39.2)
  ribbon.rotation.order = 'YXZ'
  const pulse = decal(root, haloTexture(), purple, 0, 0, 6.71, 7.32)
  const gates = {}
  for (const key of Object.keys(destination))
    gates[key] = [gate(root, forkZ, key, shape), gate(root, bonusZ, key, shape)]
  let lastChoice
  return (g, time, motion, visualTruck) => {
    const e = g.echo
    root.visible = g.stage === 7
    if (!root.visible) return
    const active = e.index < 3,
      t = e.truck
    const returning = e.phase === 'return'
    tender.root.visible = active
    ribbon.visible = active && !returning
    pulse.visible = active
    if (active) {
      tender.update(visualTruck || t, time, e.phase, motion)
      const passing = e.phase === 'pass',
        dir = links[e.index].side
      const hue = passing ? lime : e.phase === 'ready' ? 0xf2ff72 : e.cached ? purple : cyan
      const wave = motion ? Math.sin(6 * time) : 0.43
      arrow(dir, passing, wave)
      const z = t.z - (passing ? 9 : 31.6)
      const lane = passing ? carrierLane + 3.84 * dir : receiverLane(e)
      ribbon.position.set(center(z) - lane, 0.086, z)
      ribbon.rotation.y = -Math.PI - bearing(z)
      ribbon.scale.y = passing ? 36 : 39.2
      ribbon.material.color.set(hue)
      ribbon.material.opacity = 0.69 + 0.105 * wave
      pulse.position.set(t.x, 0.091, t.z - 2.2)
      pulse.material.color.set(hue)
      pulse.material.opacity = 0.8 + 0.17 * wave
    }
    lastChoice = e.primary ?? forkChoice(g)
    for (const key of Object.keys(destination)) {
      gates[key][0].show(!active && Math.abs(g.z - forkZ) < 405 && g.z < forkZ + 13, key === lastChoice)
      gates[key][1].show(
        e.perfect >= 2 && !!e.primary && key === otherWay(e.primary) && g.z < bonusZ + 13,
        true
      )
    }
  }
}
