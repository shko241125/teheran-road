import * as T from 'three'
import { buildCity } from '../src/city.js'
import { traffic, identity } from '../src/motorpool.js'
import { N, clamp } from '../src/sim.js'
import { names, controlJunctions, makeJunctions, cycle } from '../src/junctions.js'
import { trafficLights } from '../src/traffic-lights.js'
import { rollingPose, rollTo } from '../src/tire-track.js'
import { angleDelta } from '../src/world.js'
import { atmosphere } from '../src/sky.js'
import { skyline } from '../src/skyline.js'
import { updateEnvironment } from '../src/weather.js'
const by = (id) => document.getElementById(id)
const canvas = by('city')
const models = Array.from(by('models').children)
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(44, 1, 0.042, 1600)
const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
const city = buildCity(scene),
  outer = skyline(scene),
  render = atmosphere(scene),
  lights = trafficLights(scene)
const show = traffic(scene)
render.paving()
const state = new Float64Array(1024).fill(5000)
const set = Array.from({ length: 40 }, () => ({ reserved: true }))
const ids = [1, 0, 2, 3].map((style) => set.findIndex((_, i) => identity(i + N).style === style))
const duration = 480
const cameraNames = ['차체', '앞바퀴', '상공']
let current = 0,
  mode = 0,
  time = 0,
  visible = false,
  dirty = true,
  record = null,
  slots = null,
  track = null
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches
let axes, spin, pitch, zoom, vehicleIndex, wb
const redraw = () => {
  dirty = true
}
const play = (value) => {
  playing = value
  by('play').setAttribute('aria-label', playing ? '일시 정지' : time >= duration ? '다시 재생' : '재생')
  by('play')
    .querySelector('use')
    .setAttribute('href', playing ? '#wait' : time >= duration ? '#circle' : '#start')
  redraw()
}
function recordPass() {
  const traffic = makeJunctions(),
    street = Number(by('street').value)
  const lane = traffic.items[street]
  lane.phase = cycle.side + 0.02
  const path = lane.movements[current === 2 ? 1 : 0]
  // Hold other through traffic out of shot. The selected convoy has the
  // whole green interval. Use the same fixed-step path and axle solver.
  const g = { traffic, stage: 4, x: 2990, z: 4981, a: 0, s: new Float64Array(1024).fill(5000) }
  const u0 = street === 2 ? (current === 2 ? -194 : 102) : street === 4 ? -63 : -34
  const car = path.convoy[0]
  wb = current === 3 ? 2.78 : 2.712
  for (const [i, c] of path.convoy.entries()) {
    c.u = ((u0 + i * 100 + 200) % 400) - 200
    c.v = 11.6
    path.route.locate(c)
  }
  const pose = rollingPose()
  record = []
  for (let k = 0; k <= duration; k++) {
    if (k) controlJunctions(g)
    const { x, z, a, curvature, u, v } = car
    rollTo(pose, x, z, a, Math.atan(wb * curvature), wb)
    record.push({ x, z, a, u, v, curvature, ...pose })
  }
  makeTrails()
  track = traffic
  set.forEach((v) => (v.reserved = true))
  vehicleIndex = ids[current]
  axes = rollingPose()
  slots = set[vehicleIndex] = { reserved: false, stop: false, recordedAxles: axes }
  time = street === 2 ? (current === 2 ? 98 : 372) : street === 4 ? 215 : 179
  by('tag').textContent = names[street] + '  /  주행 관찰'
  by('label').textContent = ['꽃담 택시', '세단', '왜건', '배송 밴'][current]
  models.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)))
  play(playing)
}
function setCamera(i) {
  mode = i
  spin = [-2.388, -1.856, -0.416][mode]
  pitch = [0.089, 0.052, 1.25][mode]
  zoom = 1
  by('camera').querySelector('span').textContent = cameraNames[i]
  redraw()
}
const toggle = () => {
  if (time === duration) time = 0
  play(!playing)
}
const seek = (t) => {
  time = clamp(t, 0, duration)
  play(false)
}
const view = () => setCamera((mode + 1) % 3)
const mark = () => {
  visible = !visible
  by('marks').setAttribute('aria-pressed', String(visible))
  redraw()
}
by('camera').onclick = view
by('marks').onclick = mark
by('play').onclick = toggle
by('timeline').oninput = (e) => seek(+e.target.value)
by('light').onchange = redraw
by('street').onchange = recordPass
models.forEach((b, i) => {
  b.onclick = () => {
    current = i
    recordPass()
  }
})
const buttons = new Map()
let gap = 0
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId)
  buttons.set(e.pointerId, [e.clientX, e.clientY])
  gap = 0
}
canvas.onpointermove = (e) => {
  const old = buttons.get(e.pointerId)
  if (!old) return
  buttons.set(e.pointerId, [e.clientX, e.clientY])
  if (buttons.size === 1) {
    spin -= (e.clientX - old[0]) * 0.009
    pitch = clamp(pitch + (e.clientY - old[1]) * 0.006, -0.052, 1.535)
  } else {
    const [a, b] = buttons.values()
    const next = Math.hypot(a[0] - b[0], a[1] - b[1])
    if (gap && next > 3) zoom = clamp((zoom * gap) / next, 0.59, 1.73)
    gap = next
  }
  redraw()
}
canvas.onpointerup =
  canvas.onpointercancel =
  canvas.onlostpointercapture =
    (e) => {
      buttons.delete(e.pointerId)
      gap = 0
    }
canvas.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault()
    zoom = clamp(zoom * Math.exp(e.deltaY * 0.0015), 0.59, 1.73)
    redraw()
  },
  { passive: false }
)
window.addEventListener('keydown', (e) => {
  if (e.target.matches('select,input') || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.code === 'KeyC') view()
  else if (e.code === 'KeyG') mark()
  else if (e.code === 'ArrowLeft') seek(Math.round(time) - 1)
  else if (e.code === 'ArrowRight') seek(Math.round(time) + 1)
  else if (e.code === 'Space' && !e.target.matches('button')) toggle()
  else return
  e.preventDefault()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) play(false)
})
let ratio = 1,
  level = 2
function size() {
  const w = innerWidth,
    h = innerHeight
  ratio = Math.min(devicePixelRatio, Math.sqrt(1850000 / (w * h)), 2)
  level = matchMedia('(pointer:coarse)').matches ? 1 : 2
  renderer.setPixelRatio(ratio)
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.setViewOffset(w, h, 0, h * (h > w ? 0.104 : h < 470 ? 0.041 : 0.073), w, h)
  redraw()
}
window.addEventListener('resize', size)
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  play(false)
})
canvas.addEventListener('webglcontextrestored', redraw)
function position() {
  const k = Math.floor(time),
    next = Math.min(duration, k + 1),
    p = record[k],
    q = record[next],
    s = time - k
  for (const name of ['x', 'z', 'a', 'u', 'curvature', 'v']) slots[name] = p[name] + s * (q[name] - p[name])
  for (const key of ['yaw', 'angle', 'fl', 'fr', 'rl', 'rr'])
    axes[key] = p[key] + s * angleDelta(p[key], q[key])
}
// Put strips just above the road surface. Depth testing hides portions
// passing behind a wheel, the body, or a street fixture during an orbit.
const paths = []
function makeTrails() {
  for (const m of paths) {
    scene.remove(m)
    m.geometry.dispose()
    m.material.dispose()
  }
  paths.length = 0
  for (const side of [-1, 1])
    for (const front of [-1, 1]) {
      const data = []
      const at = (i, edge) => {
        const p = record[i],
          s = Math.sin(p.yaw),
          c = Math.cos(p.yaw)
        const x = side * 0.813 + edge * 0.026,
          z = -front * 0.5 * wb
        data.push(p.x + c * x - s * z, 0.083, p.z + s * x + c * z)
      }
      const g = new T.BufferGeometry()
      for (let i = 0; i < duration; i++) {
        if (front === 1 && i % 4 >= 2) {
          for (let k = 0; k < 6; k++) at(i, 1)
          continue
        }
        at(i, 1)
        at(i, -1)
        at(i + 1, -1)
        at(i, 1)
        at(i + 1, -1)
        at(i + 1, 1)
      }
      g.setAttribute('position', new T.Float32BufferAttribute(data, 3))
      const m = new T.Mesh(
        g,
        new T.MeshBasicMaterial({
          color: side < 0 ? 0xe5ff4a : 0x6de4ff,
          side: T.DoubleSide,
          depthWrite: false,
        })
      )
      m.userData.front = front > 0
      m.layers.set(2)
      scene.add(m)
      paths.push(m)
    }
}
function overlay() {
  for (const m of paths) {
    m.visible = visible
    if (!visible) continue
    const i = Math.floor(time),
      start = m.userData.front ? i : Math.max(0, i - 62)
    const finish = m.userData.front ? Math.min(duration, i + 62) : i
    m.geometry.setDrawRange(6 * start, 6 * (finish - start))
  }
}
let last = performance.now()
function animate(now) {
  requestAnimationFrame(animate)
  const dt = clamp((now - last) * 0.001, 0, 0.06)
  last = now
  if ((!playing && !dirty) || renderer.getContext().isContextLost()) return
  dirty = false
  if (playing) {
    time = Math.min(duration, time + 60 * dt * +by('pace').value)
    if (time === duration) play(false)
  }
  position()
  const { x, z, a } = slots
  const car = axes.yaw
  const s = Math.sin(car),
    c = Math.cos(car)
  const focus = mode === 1 ? [-0.813, 0.423, -wb * 0.5] : [0, current === 3 ? 0.98 : 0.789, 0]
  const tx = x + c * focus[0] - s * focus[2],
    tz = z + s * focus[0] + c * focus[2]
  const radius = [6.82, 1.931, 10.42][mode] * zoom
  const phi = spin - car
  camera.position.set(
    tx + Math.sin(phi) * radius * Math.cos(pitch),
    Math.max(0.139, focus[1] + Math.sin(pitch) * radius),
    tz + Math.cos(phi) * radius * Math.cos(pitch)
  )
  camera.lookAt(tx, focus[1], tz)
  const tan = Math.max(0.359, mode === 1 ? 0.515 / camera.aspect : 0.462 / camera.aspect)
  camera.fov = (2 * Math.atan(tan) * 180) / Math.PI
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  state[0] = x
  state[1] = z
  state[3] = slots.v
  const onscreen = Number(by('light').value)
  updateEnvironment(
    { lighting: onscreen + 1, precip: onscreen === 1 ? 2 : 1, s: state, a },
    2 + time / 60,
    dt,
    true
  )
  city(x, z, level, 4, dt)
  outer(x, z, level)
  lights(x, z, track, level)
  show(state, null, time / 60, false, level, true, set)
  overlay()
  render(renderer, camera, x, z, a, level, null, null, false, time / 60, null, false)
  const elapsed = (time / 60).toFixed(1)
  by('clock').textContent = elapsed + ' s'
  by('timeline').value = Math.round(time)
  by('timeline').style.setProperty('--p', (100 * time) / duration + '%')
  const k = clamp(Math.floor(time), 0, duration - 1),
    u = record[k],
    w = record[k + 1]
  by('speed').textContent = (Math.hypot(w.x - u.x, w.z - u.z) * 216).toFixed(1)
  by('angle').textContent = ((axes.angle * 180) / Math.PI).toFixed(2).replace('-', '−')
  by('cover').hidden = true
}
size()
setCamera(0)
recordPass()
document.fonts.ready.then(redraw)
requestAnimationFrame(animate)
