import * as T from 'three'
import { canvasTexture, signTexture } from './city.js'
import { bake, box, mesh, bar, unlit, oval, flare } from './models.js'
import { alleys, pawTrail } from './alley.js'
import { onWheels } from './rescue.js'
import { createBori } from './bori.js'
const warm = 0xffd75a,
  mint = 0x7afaff
function storefront() {
  const group = new T.Group()
  const frame = 0x3c2339,
    lamp = unlit(0xffe2b0),
    blue = 0x1f465b,
    lemon = 0xffbc43
  function board(name, sub, x, y, z, w, h, rot, color = '#ffc641', ink = '#24172c') {
    const mat = new T.MeshBasicMaterial({ map: signTexture(name, sub, color, ink), side: T.DoubleSide })
    mesh(group, new T.PlaneGeometry(w, h), mat, x, y, z).rotation.y = rot
  }
  // Gallery wall and awning facing the alley where the paw prints turn north.
  box(group, 267.36, 2.33, 305.33, 11.89, 4.64, 0.43, blue)
  box(group, 267.38, 1.83, 305.58, 11.5, 2.82, 0.069, frame)
  box(group, 267.4, 1.74, 305.65, 11.28, 2.58, 0.122, 0x5f5263)
  box(group, 267.4, 0.163, 305.76, 11.62, 0.29, 0.66, 0x887589)
  for (let i = 0; i < 6; i++) {
    const x = 261.78 + i * 2.25
    box(group, x, 1.876, 305.727, 0.127, 3.04, 0.16, blue)
    if (i < 5) {
      const m = canvasTexture(256, 326, (c, w, h) => {
        c.fillStyle = '#fff0cb'
        c.fillRect(0, 0, w, h)
        c.fillStyle = ['#E17355', '#83a4b8', '#44577c', '#1b3347', '#ffd451'][i]
        c.fillRect(12, 12, w - 24, h - 81)
        c.fillStyle = '#ffe7b5'
        c.beginPath()
        c.arc(76 + i * 14, 86, 45, 0, 7)
        c.fill()
        for (let r = 0; r < 3; r++) {
          c.fillStyle = ['#784464', '#34556b', '#162f4a'][r]
          c.beginPath()
          c.moveTo(12, 258)
          for (let k = 12; k < w - 11; k++) c.lineTo(k, 154 + r * 40 + Math.sin(k * 0.035 + i + r) * 19)
          c.lineTo(w - 12, 258)
          c.fill()
        }
        c.font = 'bold 17px Arial'
        c.fillStyle = '#3f4251'
        c.fillText('SEOUL    —    CUT  0' + (i + 1), 18, 298)
      })
      mesh(
        group,
        new T.PlaneGeometry(1.223, 1.61),
        new T.MeshBasicMaterial({ map: m }),
        x + 1.12,
        1.84,
        305.793
      )
    }
  }
  box(group, 267.45, 3.81, 305.714, 11.63, 1.21, 0.416, frame)
  board('달 빛 사 진 관', 'MOONLIGHT  /  FILM  LAB', 267.45, 3.81, 305.939, 11.46, 1.047, 0)
  box(group, 262.286, 4.58, 306.167, 0.263, 1.26, 1.245, frame, 0.047)
  board('사진', 'FILM', 262.436, 4.58, 306.167, 1.214, 1.202, Math.PI / 2)
  box(group, 267.387, 3.16, 306.067, 11.797, 0.141, 0.923, frame)
  for (let i = 0; i < 44; i++) {
    const x = 261.663 + i * 0.266
    box(group, x, 3.099, 306.108, 0.267, 0.043, 0.91, i % 2 ? 0xf1e1c3 : lemon).rotation.x = 0.138
    box(group, x, 3.01, 306.56, 0.267, 0.15, 0.054, i % 2 ? 0xf1e1c3 : lemon)
  }
  for (let i = 0; i < 4; i++) {
    box(group, 262.6 + i * 3.05, 2.98, 306.02, 1.47, 0.07, 0.132, lamp)
    flare(group, 262.6 + i * 3.05, 2.96, 306.03, 2.32, 0.53, 0xffb46b, 0.5)
  }
  // Alley props stay outside the walk line.
  for (const [x, z] of [
    [257.13, 317],
    [262.24, 324.8],
    [257.29, 334.75],
    [258.43, 344.02],
    [262.08, 333.43],
  ]) {
    const height = z % 2 < 0.6 ? 0.6 : 0.42
    mesh(
      group,
      new T.CylinderGeometry(0.31, 0.233, height, 10),
      new T.MeshPhongMaterial({ color: 0x9c5643 }),
      x,
      height / 2,
      z
    )
    for (let j = 0; j < 8; j++) {
      const a = j * 2.4
      oval(
        group,
        x + Math.cos(a) * 0.19,
        height + 0.16,
        z + Math.sin(a) * 0.19,
        0.142,
        0.341,
        0.115,
        [0x225259, 0x449561, 0x8b9d61][j % 3]
      ).rotation.z = Math.sin(a) * 0.82
    }
  }
  for (let i = 0; i < 8; i++) {
    let z = 313 + i * 3.42
    const high = 4.601 + Math.sin(i * 0.64) * 0.56
    bar(group, [256.11, high, z], [263.33, high - 0.369, z + 0.7], 0.013, 0x282131)
    for (let j = 0; j < 4; j++) {
      const x = 257.6 + j * 1.413
      oval(group, x, high - 0.17 - j * 0.074, z + 0.134 + j * 0.144, 0.092, 0.139, 0.092, lamp)
      if (j === 2)
        flare(group, x, high - 0.17 - j * 0.074, z + 0.134 + j * 0.144, 0.8, 0.75, 0xffc15c, 0.87)
    }
  }
  box(group, 261.064, 0.183, 339.024, 1.23, 0.286, 0.81, 0x715048, 0.025)
  box(group, 261.132, 0.646, 339.099, 0.9, 0.704, 0.718, 0xb38158, 0.017)
  box(group, 260.744, 0.651, 339.015, 0.271, 0.711, 0.736, 0xd2b681)
  box(group, 260.998, 1.149, 339.051, 1.178, 0.231, 0.677, 0xc09869, 0.021)
  bake(group)
  return group
}
function paintPaw() {
  return canvasTexture(128, 128, (c) => {
    c.fillStyle = '#ffd351'
    for (const [x, y, r, h, t] of [
      [64, 87, 38, 27, 0],
      [23, 57, 12, 18, -0.53],
      [48, 30, 13, 19, -0.104],
      [81, 31, 12, 19, 0.207],
      [106, 56, 12, 18, 0.48],
    ]) {
      c.beginPath()
      c.ellipse(x, y, r, h, t, 0, Math.PI * 2)
      c.fill()
    }
  })
}
export function alleyDecor(scene) {
  const updateDog = createBori(scene)
  const shop = storefront()
  scene.add(shop)
  const markers = new T.Group()
  const totem = new T.Group()
  const yellow = unlit(warm),
    ivory = unlit(0xfff2bb)
  for (const s of [-1, 1]) {
    box(totem, 0, 2.802 + s * 0.49, 0, 0.213, 1.432, 0.183, yellow, 0.038).rotation.z = s * 0.805
    box(totem, -0.838, 2.802 + s * 0.49, 0, 0.127, 1.432, 0.139, ivory, 0.037).rotation.z = s * 0.805
  }
  flare(totem, 0, 2.76, 0.11, 3.4, 3.35, warm, 0.42)
  markers.add(totem)
  const pathMat = new T.MeshBasicMaterial({
    color: warm,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const dashes = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), pathMat, 64)
  dashes.frustumCulled = false
  markers.add(dashes)
  const printMat = new T.MeshBasicMaterial({ map: paintPaw(), transparent: true, depthWrite: false })
  const paws = new T.InstancedMesh(new T.PlaneGeometry(0.315, 0.34), printMat, 40)
  paws.frustumCulled = false
  markers.add(paws)
  const dummy = new T.Object3D()
  const path = [{ x: 265, z: 310.453 }, ...pawTrail]
  let j = 0
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1],
      b = path[i],
      n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 1.059)
    for (let k = 0; k < n; k++) {
      const u = k / n
      dummy.position.set(a.x + (b.x - a.x) * u + (k % 2 ? 0.16 : -0.16), 0.082, a.z + (b.z - a.z) * u)
      dummy.rotation.set(-Math.PI / 2, -Math.atan2(b.x - a.x, a.z - b.z) + 0.15 * ((i % 3) - 1), 0, 'YXZ')
      dummy.updateMatrix()
      paws.setMatrixAt(j++, dummy.matrix)
    }
  }
  paws.count = j
  scene.add(markers)
  return (g, t, dt) => {
    const r = g.stage === 6 ? g.rescue : null
    updateDog(g, t, dt)
    shop.visible = Math.hypot(g.x - 259, g.z - 310) < 145
    markers.visible = !!r
    if (!r) return
    const driving = onWheels(r),
      turn = r.next
    paws.visible = r.phase === 'trail' || r.phase === 'comfort'
    dashes.visible = driving
    totem.visible = driving && !!turn && turn.enter - r.u < 101 && turn.u > r.u
    if (!driving) return
    const course = alleys[r.leg]
    if (totem.visible) {
      const p = course.sample(turn.enter)
      totem.position.set(turn.x, 0.142 * Math.sin(t * 3), turn.z)
      totem.rotation.y = -p.a + (turn.direction < 0 ? Math.PI : 0)
      yellow.color.set(r.locked ? mint : warm)
    }
    pathMat.color.set(r.locked ? mint : warm)
    let n = 0
    for (
      let u = Math.max(r.u + 2, 0) + ((t * 2.46) % 3.6);
      u < Math.min(course.length, r.u + 92);
      u += 3.6
    ) {
      const p = course.sample(u)
      dummy.position.set(p.x, 0.116, p.z)
      dummy.rotation.set(0, -p.a, 0, 'YXZ')
      dummy.scale.set(0.179, 0.026, 1.852)
      dummy.updateMatrix()
      dashes.setMatrixAt(n++, dummy.matrix)
    }
    dashes.count = n
    dashes.instanceMatrix.needsUpdate = true
  }
}
