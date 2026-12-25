import { glazing } from './greenhouse.js'
import { runningLights } from './auto-lights.js'
import { cockpit } from './cockpit.js'
import { haetaeFascia } from './fascia.js'
import { buildBody } from './coachwork.js'
import { coachFinish } from './finish.js'
import { createWheels, suspension } from './running-gear.js'
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { canvasTexture, haloTexture } from './city.js'

const cube = new T.BoxGeometry(),
  sphere = new T.SphereGeometry(1, 16, 12)
function mesh(parent, geo, mat, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geo, mat)
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
const mats = new Map()
const solidColors = new WeakSet()
const vertexPhong = new T.MeshPhongMaterial({ vertexColors: true, shininess: 24, specular: 0x242432 })
const vertexBasic = new T.MeshBasicMaterial({ vertexColors: true })
function material(color) {
  if (color?.isMaterial) return color
  if (!mats.has(color)) {
    const mat = new T.MeshPhongMaterial({ color, shininess: 24, specular: 0x242432 })
    solidColors.add(mat)
    mats.set(color, mat)
  }
  return mats.get(color)
}
const unlit = (color) => {
  const mat = new T.MeshBasicMaterial({ color })
  solidColors.add(mat)
  return mat
}
function box(parent, x, y, z, w, h, d, color, r = 0) {
  const m = mesh(parent, r ? new RoundedBoxGeometry(w, h, d, 2, r) : cube, material(color), x, y, z)
  if (!r) m.scale.set(w, h, d)
  return m
}
function oval(parent, x, y, z, w, h, d, color) {
  const m = mesh(parent, sphere, material(color), x, y, z)
  m.scale.set(w, h, d)
  return m
}
function bar(parent, p, q, r, color) {
  const a = new T.Vector3(...p),
    b = new T.Vector3(...q),
    m = mesh(parent, new T.CylinderGeometry(r, r, a.distanceTo(b), 8), material(color))
  m.position.lerpVectors(a, b, 0.5)
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize())
  return m
}
function loft(rows, mat) {
  const pos = [],
    idx = []
  // Bodywork sections run from the nose to the tail.
  for (let i = 0; i < rows.length; i++) {
    let [z, w, y, h, t] = rows[i],
      a = i * 10
    for (let [x, l] of [
      [-w * 0.88, y],
      [-w, y + 0.14],
      [-w, h - 0.118],
      [-w * 0.954, h - 0.038],
      [-t, h],
      [t, h],
      [w * 0.954, h - 0.038],
      [w, h - 0.118],
      [w, y + 0.14],
      [w * 0.88, y],
    ])
      pos.push(x, l, z)
    if (i)
      for (let j = 0; j < 10; j++) {
        let b = a + j,
          c = a + ((j + 1) % 10)
        idx.push(b - 10, b, c, c, c - 10, b - 10)
      }
  }
  for (let i = 1; i < 9; i++) {
    let a = (rows.length - 1) * 10
    idx.push(0, i, i + 1, a, a + i + 1, a + i)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return new T.Mesh(geo, mat)
}
function lacquer(color, glass = false) {
  let m = new T.MeshPhongMaterial({
    color,
    specular: 0xf4ddff,
    shininess: glass ? 88 : 43,
    side: T.DoubleSide,
  })
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 vec3 r=inverseTransformDirection(reflected,viewMatrix);
 float f=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.);
 float sky=smoothstep(.1,.75,r.y);
 vec3 env=mix(vec3(.08,.075,.125),vec3(.65,.32,.39),sky);
 env+=vec3(.21,.24,.35)*smoothstep(.64,.96,r.y);
 env+=vec3(.78,.61,.46)*smoothstep(.972,.998,cos(r.x*18.+r.z*4.))*smoothstep(.02,.09,r.y)*(1.-sky);
 env+=vec3(.58,.29,.17)*smoothstep(.97,1.,cos(r.y*22.))*sky;
 outgoingLight+=env*(${glass ? '.29+f*.55' : '.075+f*.48'});
 #include <opaque_fragment>`
    )
  }
  m.customProgramCacheKey = () => (glass ? 'glazed' : 'metallic')
  return m
}
const charcoal = 0x11131e,
  trim = 0x232330,
  rubber = 0x10111a,
  chrome = 0x939fb2,
  halo = haloTexture()
function flare(g, x, y, z, w, h, color, opacity) {
  const sp = new T.Sprite(
    new T.SpriteMaterial({
      map: halo,
      color,
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
    })
  )
  sp.position.set(x, y, z)
  sp.scale.set(w, h, 1)
  g.add(sp)
  return sp
}
// Merge rigid details by material. Articulated wheels and emissive parts stay independent.
function bake(parent) {
  const groups = new Map()
  for (const m of [...parent.children]) {
    if (!m.isMesh || m.isInstancedMesh || m.userData.keep) continue
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
    if (!geo.hasAttribute('uv'))
      geo.setAttribute('uv', new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2))
    m.updateMatrix()
    geo.applyMatrix4(m.matrix)
    let mat = m.material
    // Plain colors share a vertex-colored buffer. Leave custom paint, lamps
    // with animation, textures and transparent surfaces as distinct materials.
    if (
      solidColors.has(mat) &&
      !mat.map &&
      !mat.transparent &&
      !mat.vertexColors &&
      !mat.userData.dynamic
    ) {
      const rgb = new Float32Array(geo.attributes.position.count * 3)
      for (let i = 0; i < rgb.length; i += 3) mat.color.toArray(rgb, i)
      geo.setAttribute('color', new T.BufferAttribute(rgb, 3))
      mat = mat.isMeshBasicMaterial ? vertexBasic : vertexPhong
    }
    if (!groups.has(mat)) groups.set(mat, [])
    groups.get(mat).push(geo)
    parent.remove(m)
  }
  for (let [mat, list] of groups) mesh(parent, mergeGeometries(list), mat)
}
export function coupe() {
  const root = new T.Group(),
    g = new T.Group()
  g.name = 'coach'
  root.add(g)
  const paint = coachFinish(0xff620c)
  const spring = suspension(0, g)
  const roll = createWheels(root, 0)
  const body = buildBody(g, 0, paint)
  const trimLights = haetaeFascia(g, body, paint)
  const wipe = glazing(g, 0, body, paint)
  const tickCab = cockpit(g, 0)
  const lights = runningLights(g, 0)
  bake(g)
  const jets = []
  for (const sign of [-1, 1]) {
    const flame = flare(g, sign * 0.76, 0.34, 2.55, 1.38, 0.7, 0x2aeaff, 1.8)
    const jet = mesh(
      g,
      new T.ConeGeometry(0.103, 1.52, 12),
      new T.MeshBasicMaterial({
        color: 0x8cfaff,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      sign * 0.76,
      0.37,
      3.05
    )
    jet.rotation.x = Math.PI * 0.5
    jet.name = flame.name = 'exhaust'
    jets.push({ flame, jet })
  }
  return {
    root,
    paint,
    cabin: g,
    mirrors: wipe.mirrors,
    update(v, turn, brake, dt, surge = 0, t = 0, inside = false, charge = 50, state = null, motion = true) {
      tickCab(v, turn, dt, surge, inside, charge, state)
      wipe(dt, inside, motion)
      for (let { flame, jet } of jets) {
        jet.visible = flame.visible = surge > 0
        jet.scale.y = 0.65 + 0.35 * Math.sin(t * 37) ** 2
        flame.material.opacity = 0.9 + 0.35 * Math.sin(t * 23)
      }
      spring(v, turn, brake, dt, motion)
      roll(v, turn, dt)
      trimLights(v, brake, dt)
      lights(v, turn, brake, dt, motion)
    },
  }
}
// Compact electric evacuation shuttle. Passenger silhouettes, a recessed destination
// display and its route number stay legible in the pursuit camera.
export function shuttle(scene) {
  const root = new T.Group()
  const paint = lacquer(0x175bd7),
    glass = lacquer(0x0f1931, true),
    steel = material(0x63738b)
  const led = unlit(0xd4ffff),
    cyan = unlit(0x42ffe8),
    red = unlit(0xff2b46),
    amber = unlit(0xffac3b)
  const route = canvasTexture(768, 122, (ctx, w, h) => {
    ctx.fillStyle = '#070d19'
    ctx.fillRect(0, 0, w, h)
    ctx.font = '900 103px Arial, sans-serif'
    ctx.fillStyle = '#ffe547'
    ctx.fillText('219', 13, 99)
    ctx.font = '800 75px "Apple SD Gothic Neo",sans-serif'
    ctx.fillStyle = '#9bffe7'
    ctx.fillText('선릉 → 역삼', 232, 90, 520)
    ctx.fillStyle = '#0e173460'
    for (let x = 0; x < w; x += 5) ctx.fillRect(x, 0, 1, h)
    for (let y = 0; y < h; y += 5) ctx.fillRect(0, y, w, 1)
  })
  const ledBoard = unlit(0xffffff)
  ledBoard.map = route
  box(root, 0, 1.58, 0, 2.53, 2.69, 8.3, paint, 0.21)
  box(root, 0, 2.034, 0, 2.574, 1.375, 8.335, glass, 0.16)
  box(root, 0, 2.94, -0.04, 2.43, 0.127, 8.01, 0xc4d6e7, 0.053)
  box(root, 0, 3.137, 1.19, 1.94, 0.273, 3.43, 0x657b90, 0.083)
  box(root, 0, 0.43, 0, 2.58, 0.215, 8.306, trim, 0.074)
  box(root, 0, 2.589, -4.17, 2.273, 0.425, 0.05, charcoal)
  mesh(root, new T.PlaneGeometry(2.11, 0.341), ledBoard, 0, 2.585, -4.203).rotation.y = Math.PI
  mesh(root, new T.PlaneGeometry(2.11, 0.341), ledBoard, 0, 2.585, 4.203)
  box(root, 0, 0.996, -4.163, 1.64, 0.061, 0.038, cyan)
  box(root, 0, 0.735, -4.172, 0.513, 0.14, 0.025, amber)
  box(root, 0, 0.75, 4.17, 0.55, 0.152, 0.026, amber)
  for (let i = 0; i < 4; i++) box(root, 0, 0.85 + i * 0.069, 4.162, 1.41, 0.034, 0.03, trim)
  for (const s of [-1, 1]) {
    box(root, s * 0.94, 0.967, -4.142, 0.39, 0.132, 0.098, led, 0.042)
    box(root, s * 1.097, 0.865, 4.134, 0.11, 0.59, 0.058, red, 0.021)
    flare(root, s * 0.94, 0.973, -4.25, 2, 0.92, 0xb7ebff, 0.95)
    flare(root, s * 1.098, 0.92, 4.22, 0.68, 1.22, 0xff4358, 0.7)
    box(root, s * 1.27, 0.952, 0, 0.04, 0.1, 7.77, cyan)
    box(root, s * 1.3, 2.2, -3.89, 0.66, 0.075, 0.13, trim)
    box(root, s * 1.604, 1.99, -3.91, 0.177, 0.46, 0.182, charcoal, 0.063)
    for (let j = 0; j < 6; j++) {
      box(root, s * 1.285, 2.004, -3.46 + j * 1.38, 0.058, 1.33, 0.072, 0x080e1e)
      box(root, s * 1.292, 2.597, -2.77 + j * 1.38, 0.018, 0.029, 1.23, 0x4598ad)
    }
    for (let z of [-2.72, 2.71]) {
      mesh(
        root,
        new T.CylinderGeometry(0.478, 0.478, 0.31, 28),
        material(rubber),
        s * 1.13,
        0.476,
        z
      ).rotation.z = Math.PI / 2
      mesh(root, new T.CylinderGeometry(0.29, 0.29, 0.067, 24), steel, s * 1.293, 0.476, z).rotation.z =
        Math.PI / 2
      mesh(
        root,
        new T.CylinderGeometry(0.145, 0.145, 0.095, 16),
        material(trim),
        s * 1.308,
        0.476,
        z
      ).rotation.z = Math.PI / 2
    }
    for (let z of [-3.71, 0, 3.77]) box(root, s * 1.274, 0.6, z, 0.038, 0.09, 0.184, amber)
    box(root, s * 0.48, 1.77, -4.17, 0.056, 1.12, 0.042, trim)
    bar(root, [s * 0.75, 1.43, -4.189], [s * 0.17, 1.735, -4.189], 0.017, charcoal)
  }
  for (let z of [-1.96, 1.37]) {
    box(root, 1.306, 1.409, z, 0.048, 2.185, 1.026, trim)
    for (let s of [-1, 1]) box(root, 1.338, 1.459, z + s * 0.241, 0.026, 1.856, 0.434, glass)
    box(root, 1.333, 0.41, z, 0.042, 0.064, 0.99, amber)
  }
  bake(root)
  scene.add(root)
  return (bus) => {
    root.visible = !!bus
    if (bus) {
      root.position.set(bus.x, 0.022, bus.z)
      root.rotation.y = -bus.a
    }
  }
}
export { mesh, material, unlit, box, oval, bar, loft, lacquer, flare, bake, charcoal, trim, rubber, chrome }
