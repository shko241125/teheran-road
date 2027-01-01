import * as T from 'three'
import { packRigid } from './mesh-buffers.js'
import { vehicleFit as axles } from './vehicle-fit.js'
import { poseAt } from './pace-path.js'
import { gates } from './episode.js'
import { clamp } from './sim.js'

// Reuse the selected car's painted, swept surfaces and glazing. Bake only
// those meshes, leaving out all cabin detail, mirrors and headlamp sprites.
// The trail is a visual recording. It has no traffic index or collision slot.
function silhouette(car, id, material) {
  const body = car.cabin,
    parts = []
  body.updateWorldMatrix(true, true)
  const inverse = new T.Matrix4().copy(body.matrixWorld).invert()
  const part = (geometry, matrix) => {
    const geo = new T.BufferGeometry()
    for (const name of ['position', 'normal']) geo.setAttribute(name, geometry.attributes[name])
    if (geometry.index) geo.setIndex(geometry.index)
    parts.push({ geometry: geo, matrix })
  }
  body.traverse((node) => {
    if (!node.isMesh || !node.geometry.attributes.normal || node.isSkinnedMesh || node.isInstancedMesh)
      return
    const m = node.material
    if (m !== car.paint && !(m.transparent && m.opacity > 0.12 && !m.map && !m.isMeshBasicMaterial)) return
    part(node.geometry, new T.Matrix4().multiplyMatrices(inverse, node.matrixWorld))
  })
  const spec = axles[id]
  for (const z of [spec.front, spec.back]) {
    const { radius, widthAtTyre: width } = spec,
      track = z > 0 ? spec.rearTrack : spec.frontTrack
    const tyre = new T.CylinderGeometry(radius, radius, width, 28).rotateZ(Math.PI / 2)
    for (const s of track ? [-1, 1] : [0]) part(tyre, new T.Matrix4().makeTranslation(s * track, radius, z))
  }
  const geometry = packRigid(parts)
  const mesh = new T.Mesh(geometry, material)
  mesh.name = 'Eastbound recording'
  mesh.renderOrder = 7
  return mesh
}
function ghostGlass() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { fade: { value: 1 } },
    vertexShader: `
    varying vec3 v,p,n;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      v=-mv.xyz; n=normalMatrix*normal; p=position;
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader: `
    varying vec3 v,p,n;
    uniform float fade;
    void main(){
      float rim=pow(1.-abs(dot(normalize(v),normalize(n))),2.);
      float q=p.y*10.0;
      float stripes=(1.-smoothstep(.026,.072,abs(fract(q)-.5)))*(1.-smoothstep(.09,.4,fwidth(q)));
      float lamp=smoothstep(1.72,2.15,p.z)*(1.-smoothstep(.021,.05,abs(p.y-.67)));
      vec3 ice=mix(vec3(.035,.54,.91),vec3(.72,1.,1.),min(1.,rim*1.25+stripes*.52+lamp*.8));
      gl_FragColor=vec4(ice,fade*(.25+.59*rim+.17*stripes+.32*lamp));
    }`,
  })
}

function surface(w, h) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  return { ctx: canvas.getContext('2d'), texture }
}

function panel(parent, tex, w, h, x, y, z, ground = false) {
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({
      map: tex,
      depthWrite: false,
      transparent: true,
      side: T.DoubleSide,
    })
  )
  m.position.set(x, y, z)
  m.rotation.y = Math.PI
  if (ground) m.rotation.x = -Math.PI / 2
  parent.add(m)
  return m
}
function archway() {
  const gate = new T.Group()
  gate.name = '219 · timed gate'
  const { ctx: c, texture } = surface(768, 144)
  const board = panel(gate, texture, 7.96, 1.49, 0, 5.1, 0)
  const foot = surface(512, 256),
    ink = foot.ctx
  let a = ink.createLinearGradient(0, 0, 0, 256)
  a.addColorStop(0, '#c7ff58a8')
  a.addColorStop(0.56, '#bfff671e')
  a.addColorStop(1, '#bfff6700')
  ink.fillStyle = a
  ink.fillRect(0, 0, 512, 256)
  ink.fillStyle = '#edffae'
  ink.fillRect(0, 2, 512, 8)
  ink.fillRect(0, 16, 512, 3)
  for (let i = 0; i < 3; i++) {
    ink.strokeStyle = 'rgba(222,255,157,' + (1 - i * 0.28) + ')'
    ink.lineWidth = 8
    ink.beginPath()
    ink.moveTo(160, 80 + i * 70)
    ink.lineTo(256, 38 + i * 70)
    ink.lineTo(352, 80 + i * 70)
    ink.stroke()
  }
  panel(gate, foot.texture, 7.18, 5.2, 0, 0.039, -2.58, true)
  const mask = surface(128, 512),
    b = mask.ctx
  const halo = b.createLinearGradient(0, 0, 128, 0)
  for (const [s, t] of [
    [0, 0],
    [0.25, 0.17],
    [0.4, 0.54],
    [0.5, 0.98],
    [0.6, 0.54],
    [0.75, 0.17],
    [1, 0],
  ])
    halo.addColorStop(s, 'rgba(192,255,75,' + t + ')')
  b.fillStyle = halo
  b.fillRect(0, 0, 128, 512)
  for (const side of [-1, 1]) panel(gate, mask.texture, 1.16, 5, side * 3.6, 2.5, -0.012)
  let number = -1
  function reset(i) {
    if (i === number) return
    number = i
    const end = i === gates.length - 1
    c.clearRect(0, 0, 768, 144)
    c.fillStyle = end ? '#ffdb55' : '#d5ff57'
    c.beginPath()
    c.roundRect(4, 9, 760, 128, 38)
    c.fill()
    c.fillStyle = '#12182a'
    c.beginPath()
    c.roundRect(12, 17, 744, 112, 32)
    c.fill()
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = end ? '#ffdb55' : '#d5ff57'
    c.font = '900 italic 91px Arial'
    c.fillText(end ? 'FINISH' : '0' + (i + 1), 384, 79)
    for (const s of [-1, 1]) {
      c.save()
      c.translate(384, 0)
      c.scale(s, 1)
      if (!end) {
        c.beginPath()
        c.roundRect(128, 68, 107, 9, 4)
        c.fill()
        for (const j of [258, 303]) {
          c.beginPath()
          c.moveTo(j, 28)
          c.lineTo(j + 26, 28)
          c.lineTo(j + 1, 73)
          c.lineTo(j + 26, 118)
          c.lineTo(j, 118)
          c.lineTo(j - 25, 73)
          c.fill()
        }
      } else
        for (let x = 0; x < 5; x++)
          for (let y = 0; y < 4; y++) if ((x + y) % 2 === 0) c.fillRect(205 + x * 25, 23 + y * 25, 25, 25)
      c.restore()
    }
    board.material.map.needsUpdate = true
  }
  return { gate, reset }
}

export function paceScene(scene, arch) {
  const mat = ghostGlass(),
    bodies = []
  const { gate, reset } = archway()
  arch.add(gate)
  let current
  return function drawPace(g, car, tick, inside) {
    if (current) current.visible = false
    const pace = g.stage === 5 && g.pace
    gate.visible = !!pace
    if (!pace) return
    reset(g.gate)
    if (pace.hide) return
    const frames = pace.rival.frames
    const p = poseAt(frames, tick)
    if (!p) return
    const distance = Math.hypot(p.x - g.x, p.z - g.z)
    if (distance < 2.6 || distance > 132 || p.z < g.z - 22) return
    current = bodies[g.vehicleId]
    if (!current) {
      current = bodies[g.vehicleId] = silhouette(car, g.vehicleId, mat)
      scene.add(current)
    }
    current.visible = true
    mat.uniforms.fade.value =
      clamp((distance - 2.6) / 4, 0, 1) * clamp((132 - distance) / 33, 0, 1) * (inside ? 0.78 : 1)
    current.position.set(p.x, 0.028, p.z)
    current.rotation.y = -p.a
  }
}
