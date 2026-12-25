import * as T from 'three'
import { servicePanel } from './field.js'
import { haloTexture, canvasTexture } from './city.js'
import { center, bearing } from './world.js'
import { distance } from './driving.js'
import { relay, trace, lamps, screens, finishLine, stationBay } from './episode.js'
const box = new T.BoxGeometry(),
  plane = new T.PlaneGeometry()
const cyan = 0x43ecff,
  lime = 0xcaff50,
  coral = 0xff4559
function painted(color, extra = {}) {
  return new T.MeshBasicMaterial({ color, ...extra })
}
function make(parent, geo, mat, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1) {
  const m = new T.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.scale.set(w, h, d)
  parent.add(m)
  return m
}
const halo = new T.SpriteMaterial({
  map: haloTexture(),
  transparent: true,
  blending: T.AdditiveBlending,
  depthWrite: false,
})
function glow(parent, x, y, z, w, h, color, opacity) {
  const mat = halo.clone()
  mat.color.set(color)
  mat.opacity = opacity
  const s = new T.Sprite(mat)
  s.position.set(x, y, z)
  s.scale.set(w, h, 1)
  parent.add(s)
  return s
}
function antenna(scene) {
  const group = new T.Group()
  scene.add(group)
  group.position.set(relay.x, 0.16, relay.z)
  const dark = painted(0x162435),
    rim = painted(0x5e748a),
    light = painted(cyan),
    white = painted(0xe0ffff)
  make(group, box, dark, 0, 1, 0, 0.83, 2, 0.82)
  make(group, box, rim, 0, 0.09, 0, 1.02, 0.18, 1.02)
  make(group, box, rim, 0, 1.98, 0, 0.96, 0.09, 0.96)
  make(group, box, dark, 0, 2.48, 0, 0.11, 1, 0.11)
  const dot = glow(group, 0, 3, 0, 2.15, 2.15, cyan, 1.1)
  make(group, new T.SphereGeometry(0.08, 12, 8), white, 0, 3, 0)
  for (const s of [-1, 1]) {
    make(group, box, light, 0.415 * s, 1.61, 0, 0.033, 0.62, 0.61)
    make(group, box, rim, 0.33 * s, 1.01, 0.431, 0.076, 1.85, 0.052)
  }
  for (let j = 0; j < 5; j++) make(group, box, rim, 0, 0.41 + j * 0.086, 0.426, 0.443, 0.024, 0.014)
  make(group, box, light, 0, 1.55, 0.422, 0.63, 0.65, 0.024)
  make(group, box, light, 0, 2.055, 0, 0.88, 0.07, 0.88)
  const terminal = canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#082541'
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#75efff'
    ctx.lineWidth = 13
    ctx.lineCap = 'round'
    for (let j = 1; j < 4; j++) {
      ctx.beginPath()
      ctx.arc(128, 137, j * 33, 1.23 * Math.PI, 1.77 * Math.PI)
      ctx.stroke()
    }
    ctx.fillStyle = '#efffff'
    ctx.font = 'bold 48px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('SL   219', 128, 211)
  })
  make(group, plane, painted(0xffffff, { map: terminal }), 0, 1.55, 0.439, 0.59, 0.61)
  const sync = servicePanel(group)
  return (g, t) => {
    sync(g)
    group.visible = Math.abs(g.z - relay.z) < 375 && Math.abs(g.x - relay.x) < 300
    light.color.set(g.stage >= 2 ? lime : cyan)
    dot.scale.setScalar(2.55 + 0.75 * Math.sin(t * 3.7))
  }
}
function arches(scene) {
  const root = new T.Group()
  scene.add(root)
  const material = painted(lime),
    rim = painted(0xeafff6),
    add = painted(cyan, {
      transparent: true,
      opacity: 0.41,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
    })
  const ring = make(root, new T.TorusGeometry(2.7, 0.083, 8, 52, Math.PI), material, 0, 0.04, 0)
  const inner = make(root, new T.TorusGeometry(2.51, 0.023, 5, 52, Math.PI), rim, 0, 0.04, 0)
  const stripe = make(root, new T.RingGeometry(2.53, 2.95, 50, 1, 0, Math.PI), add, 0, 0.04, 0)
  const pad = make(root, plane, add, 0, 0.09, 0, 5.33, 1.15)
  pad.rotation.x = -Math.PI / 2
  const dot = glow(root, 0, 2.72, 0.02, 4, 1.92, cyan, 0.79)
  const crown = new T.Group()
  root.add(crown)
  const core = make(crown, new T.OctahedronGeometry(0.46), rim)
  const gem = make(crown, new T.OctahedronGeometry(0.71), material)
  gem.material = material.clone()
  gem.material.wireframe = true
  const flares = []
  for (let s of [-1, 1]) {
    const f = glow(root, 2.68 * s, 0.5, 0, 3.25, 3, cyan, 0.82)
    flares.push(f)
    make(root, box, material, 2.65 * s, 0.46, 0, 0.09, 0.91, 0.08)
  }
  return (g, t) => {
    const p = g.objective
    root.visible =
      !!p &&
      !g.walk &&
      ((g.stage === 0 && trace.includes(p)) || (g.stage === 3 && lamps.includes(p))) &&
      distance(g, p) < 360
    if (!root.visible) return
    root.position.set(p.x, 0, p.z)
    root.rotation.y = -p.a
    const c = g.stage === 3 ? lime : cyan
    material.color.set(c)
    add.color.set(c)
    gem.material.color.set(c)
    dot.material.color.set(c)
    flares.forEach((f) => f.material.color.set(c))
    crown.position.y = 1.45 + Math.sin(4 * t) * 0.16
    crown.rotation.y = t * 2.13
    inner.scale.setScalar(0.98 + 0.015 * Math.sin(5 * t))
    stripe.material.opacity = 0.37 + 0.07 * Math.cos(t * 4)
    core.scale.setScalar(0.87 + 0.092 * Math.cos(t * 5))
    root.scale.x = p.r / 2.7
  }
}
function barriers(scene) {
  const root = new T.Group()
  scene.add(root)
  const membrane = canvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#e72e4c80'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = '#ff544cc4'
      ctx.fillRect(0, i * 13, w, 3)
    }
    ctx.strokeStyle = '#ffedb6'
    ctx.lineWidth = 11
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath()
      ctx.moveTo(x + 17, 28)
      ctx.lineTo(x + 48, 62)
      ctx.lineTo(x + 17, 96)
      ctx.stroke()
    }
    ctx.fillStyle = '#ff5b39'
    ctx.fillRect(0, 0, w, 8)
    ctx.fillRect(0, h - 7, w, 8)
  })
  const m = painted(0xffffff, { map: membrane, side: T.DoubleSide, transparent: true, depthWrite: false })
  const side = [-1, 1].map((s) => {
    const group = new T.Group()
    root.add(group)
    make(group, plane, m, 0, 1.14, 0, s < 0 ? 1 : -1, 2.19)
    const track = make(
      group,
      plane,
      painted(0xfc3352, { transparent: true, opacity: 0.26, depthWrite: false }),
      0,
      0.115,
      2.2,
      1,
      5.2
    )
    track.rotation.x = -Math.PI / 2
    make(group, box, painted(coral), 0, 0.14, 0, 1, 0.07, 0.25)
    return group
  })
  const stripe = painted(lime)
  for (const s of [-1, 1]) {
    make(root, box, stripe, s * 3.96, 1.64, 0, 0.22, 3.23, 0.2)
    glow(root, s * 3.96, 2, 0, 2.6, 6, lime, 0.65)
  }
  make(root, box, stripe, 0, 3.22, 0, 8, 0.11, 0.15)
  make(root, box, stripe, 0, 0.12, 0, 8, 0.05, 0.42)
  return (g, t) => {
    const p = screens[g.mission.mark]
    root.visible = !!g.chaser && !!p && distance(g, p) < 410
    if (!root.visible) return
    root.position.set(p.x, 0, p.z)
    root.rotation.y = -p.a
    m.opacity = 0.92 + 0.08 * Math.sin(t * 5)
    let [l, r] = side
    l.scale.x = 16 + p.lane - 3.96
    l.position.x = -3.96 - l.scale.x / 2
    r.scale.x = Math.max(0.1, 16 - p.lane - 3.96)
    r.position.x = 3.96 + r.scale.x / 2
  }
}
function roadGuide(scene) {
  const arrows = canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#fff'
    c.beginPath()
    c.moveTo(64, 8)
    c.lineTo(126, 75)
    c.lineTo(126, 116)
    c.lineTo(64, 55)
    c.lineTo(2, 116)
    c.lineTo(2, 75)
    c.fill()
  })
  const mat = painted(0xffffff, { map: arrows, transparent: true, depthWrite: false, opacity: 0.78 })
  const guide = new T.InstancedMesh(plane, mat, 10),
    tmp = new T.Object3D()
  guide.frustumCulled = false
  scene.add(guide)
  return {
    arrows,
    step: (g, t) => {
      let p = g.objective
      guide.visible =
        !!p &&
        g.stage !== 6 &&
        g.stage !== 4 &&
        !g.walk &&
        !g.interaction &&
        g.stage !== 1 &&
        Math.abs(g.x - center(g.z)) < 20
      if (!guide.visible) return
      let dir = Math.sign(g.z - p.z)
      const lane = p.x - center(p.z),
        color = g.stage === 0 && trace.includes(p) ? cyan : lime
      mat.color.set(color)
      let count = 0
      const length = Math.min(75, Math.abs(g.z - p.z) - 1)
      const dist0 = 5 + ((t * 8) % 6)
      for (let i = 0; i < 10; i++) {
        const dz = dist0 + i * 6.4
        if (dz > length) break
        const z = g.z - dir * dz
        tmp.position.set(center(z) + lane, 0.094, z)
        tmp.rotation.set(-Math.PI / 2, -bearing(z) + (dir < 0 ? Math.PI : 0), 0, 'YXZ')
        const scale = 0.62 + 0.44 * Math.min(1, i / 3)
        tmp.scale.set(1.25 * scale, 2.12 * scale, 1)
        tmp.updateMatrix()
        guide.setMatrixAt(count++, tmp.matrix)
      }
      guide.count = count
      guide.instanceMatrix.needsUpdate = true
    },
  }
}
function burst(scene, arrows) {
  const dots = 64
  const mat = painted(cyan, {
    transparent: true,
    depthWrite: false,
    map: arrows,
    blending: T.AdditiveBlending,
  })
  // Match the guide's existing instanced texture program. Sample one
  // opaque white texel inside the chevron. The particles add light and
  // never write depth, so front/back ordering is immaterial. Winding each
  // face both ways also retains the rear light when partly occluded.
  const shape = new T.OctahedronGeometry(0.083)
  const index = []
  for (let i = 0; i < shape.attributes.uv.count; i += 3) {
    for (let j = i; j < i + 3; j++) shape.attributes.uv.setXY(j, 0.5, 1 - 38 / 128)
    index.push(i, i + 1, i + 2, i + 2, i + 1, i)
  }
  shape.setIndex(index)
  const mesh = new T.InstancedMesh(shape, mat, dots)
  mesh.name = 'Signal • sparks'
  mesh.frustumCulled = false
  scene.add(mesh)
  const tmp = new T.Object3D()
  return (g) => {
    const f = g.flash
    mesh.visible = !!f?.point && f.type !== 'lost'
    if (!mesh.visible) return
    const p = f.point,
      u = 1 - f.left / 0.68
    mat.color.set(f.type === 'miss' ? coral : f.type === 'clear' ? lime : cyan)
    mat.opacity = (1 - u) * 0.96
    for (let i = 0; i < dots; i++) {
      const a = i * 2.4,
        r = 1 + u * 4 + (i % 5) * 0.33
      tmp.position.set(
        p.x + Math.cos(a) * r,
        Math.abs(Math.sin(a)) * r + 0.4 - u * u * 2,
        p.z + ((i % 7) - 3) * u * 2.4
      )
      tmp.rotation.set(i + u * 7, 2 * i - u * 3, i)
      tmp.scale.set(1, 1 + (i % 3), 1)
      tmp.updateMatrix()
      mesh.setMatrixAt(i, tmp.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }
}
export function missionScenery(scene) {
  const guide = roadGuide(scene)
  const parts = [antenna(scene), arches(scene), barriers(scene), guide.step, burst(scene, guide.arrows)]
  return (g, t) => {
    for (const part of parts) part(g, t)
  }
}
