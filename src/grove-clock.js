import * as T from 'three'
import { night, weather } from './weather.js'
import { finish, noise } from './glsl.js'
import { stamps, goal, duration } from './grove-story.js'
import { canvasTexture } from './surface.js'
import { pools } from './grove-plan.js'
const tau = 2 * Math.PI

// Both arcs are authored around one arbor. A brushed champagne finish
// turns around the edge of the ribbon. The reflection rolls as we walk.
function ribbon(sign) {
  const points = [],
    uv = [],
    index = []
  for (let i = 0; i <= 142; i++) {
    const t = i / 142,
      theta = sign * (0.135 + t * 3.81) - 0.293
    const x = Math.sin(theta),
      y = Math.cos(theta)
    const width = 0.046 + 0.315 * Math.sin(Math.PI * t) ** 1.38
    const radius = 2.786 + 0.118 * Math.cos(t * 7.8 + 0.347)
    const twist = t * 3.928 - 0.583,
      c = Math.cos(twist),
      s = Math.sin(twist)
    for (let j = 0; j <= 12; j++) {
      const angle = (j * tau) / 12
      const u = width * Math.cos(angle),
        v = 0.073 * Math.sin(angle)
      const r = radius + u * c - v * s
      points.push(x * r, y * r, u * s + v * c + sign * (0.29 * Math.cos(t * 5.473) + 0.096))
      uv.push(t, j / 12)
      if (i && j) {
        const n = i * 13 + j
        index.push(n - 14, n - 1, n, n - 14, n, n - 13)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}
function bellMetal() {
  return new T.ShaderMaterial({
    uniforms: { night, weather },
    side: T.DoubleSide,
    vertexShader: `
    varying vec3 N,V;
    varying vec2 U;
    void main(){
      U=uv;
      V=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
      N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:
      noise +
      `
   varying vec3 N,V;
   varying vec2 U;
   uniform float night;
   void main(){
     vec3 v=normalize(V),n=normalize(N);
     vec3 R=reflect(v,n);
     float sky=smoothstep(-.04,.073,R.y);
     float e=abs(dot(n,v));
     float q=atan(R.x,R.z+.00001);
     float scratch=noise2(vec2(U.x*28.,U.y*247.));
     float sliver=pow(.5+.5*cos(q*14.1),9.);
     vec3 metal=mix(vec3(.197,.133,.095),vec3(.931,.678,.333),sky);
     metal+=vec3(.931,.769,.562)*exp(-11.*abs(R.y-.118));
     metal=mix(metal,vec3(.24,.346,.375),night*.578);
     metal+=vec3(.78,.771,.496)*sliver*(.31+.48*night)*step(R.y,.34);
     metal+=vec3(.173,.109,.021)*scratch;
     vec3 col=mix(metal,vec3(1.,.93,.712),pow(1.-e,3.)*.79);
   ` +
      finish,
  })
}

function jets(parent) {
  // Every point follows a ballistic arc in world units. Phase offsets
  // along the stream keep its density independent of the refresh rate.
  const dots = [],
    vel = []
  for (let i = 0; i < 16; i++) {
    const side = i < 8 ? -1 : 1,
      u = i % 8
    const high = 0.58 + 1.213 * Math.sin((Math.PI * (u + 0.5)) / 8) ** 2
    const flight = Math.sqrt((8 * high) / 9.81)
    for (let k = 0; k < 43; k++) {
      dots.push(86.66 + 1.98 * u, 0.344, 543.02 + side * 2.316)
      vel.push(0.11 - side * 0.13, flight, -side * 2.28, k / 43)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(dots, 3))
  g.setAttribute('flow', new T.Float32BufferAttribute(vel, 4))
  const power = { value: 0 },
    time = { value: 0 }
  const mat = new T.ShaderMaterial({
    uniforms: { power, time, night },
    vertexShader: `
   uniform float power,time;
   attribute vec4 flow;
   varying float opacity;
   void main(){
     float t=fract(flow.w+time/flow.y);
     float q=flow.y*t;
     float gain=.72+.157*sin(time*1.685+position.x*.9)+.96*power;
     vec3 p=position+vec3(flow.x*t,4.905*q*(flow.y-q)*gain,flow.z*t);
     p.x+=.054*t*t*sin(113.6*flow.w+position.z);
     vec4 v=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     gl_PointSize=clamp((66.-29.*t)/max(.16,-v.z),1.,10.);
     opacity=.479+.38*(1.-t);
   }`,
    fragmentShader: `
    uniform float night,power;
    varying float opacity;
    void main(){
      float d=length(gl_PointCoord-.5);
      vec3 hue=mix(vec3(.29,.864,1.),vec3(.994,.701,.266),power);
      gl_FragColor=vec4(hue,opacity*(1.-smoothstep(.19,.47,d))*(.58+.4*night));
    }`,
    depthWrite: false,
    transparent: true,
    blending: T.AdditiveBlending,
  })
  const spray = new T.Points(g, mat)
  spray.name = 'Field • gravity jets'
  spray.frustumCulled = false
  parent.add(spray)
  return (t, a) => {
    time.value = t
    power.value = a
  }
}

function plates(group) {
  const discs = stamps.map(([x, z, y, num], i) => {
    const tex = canvasTexture(256, 256, (c) => {
      c.fillStyle = '#282832'
      c.beginPath()
      c.arc(128, 128, 125, 0, tau)
      c.fill()
      c.strokeStyle = c.fillStyle = '#fff8e1'
      for (let j = 0; j < 60; j++) {
        const u = (j * tau) / 60
        c.lineWidth = j % 5 ? 1.4 : 3.48
        c.beginPath()
        c.moveTo(128 + 109 * Math.sin(u), 128 + 109 * Math.cos(u))
        const r = j % 5 ? 102 : 93
        c.lineTo(128 + r * Math.sin(u), 128 + r * Math.cos(u))
        c.stroke()
      }
      c.beginPath()
      c.arc(128, 128, 119, 0, tau)
      c.lineWidth = 4
      c.stroke()
      c.font = '700 141px Georgia,serif'
      c.textAlign = 'center'
      c.fillText(num, 128, 172)
    })
    // Text faces the player on the approach from Teheran-ro.
    const tile = new T.Mesh(
      new T.PlaneGeometry(2.22, 2.22),
      new T.MeshBasicMaterial({
        map: tex,
        alphaTest: 0.58,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      })
    )
    tile.rotation.order = 'YXZ'
    tile.rotation.x = -Math.PI / 2
    tile.rotation.y = -Math.PI / 2
    tile.position.set(x, y + 0.019, z)
    tile.name = 'Minute • ' + num
    const ring = new T.Mesh(new T.TorusGeometry(1.178, 0.034, 6, 60), new T.MeshBasicMaterial())
    ring.rotation.x = Math.PI / 2
    ring.position.set(x, y + 0.052, z)
    const tag = new T.Mesh(
      new T.PlaneGeometry(0.778, 0.778),
      new T.MeshBasicMaterial({ map: tex, alphaTest: 0.573, side: T.DoubleSide })
    )
    tag.name = 'Step • ' + num
    tag.rotation.y = -Math.PI / 2
    tag.position.set(x, y + 0.89, z)
    group.add(tile, ring, tag)
    return { tile, ring, tag }
  })
  return (g, time) => {
    const state = g.grove
    const near = g.walk && g.stage === 4 && !g.guide && !g.pin && !state?.film
    const next = near ? goal(g) : -1
    for (let i = 0; i < 3; i++) {
      const { tile, ring, tag } = discs[i]
      const on = !!(state?.bits & (1 << i))
      const blink = 0.5 + 0.5 * Math.cos(3.48 * time)
      const ink = on ? 0x58fff2 : 0xffca61
      ring.material.color.set(ink)
      tile.material.color.set(ink)
      tag.material.color.set(ink)
      const gap = Math.hypot(g.x - tile.position.x, g.z - tile.position.z)
      tag.visible = near && !on && gap < 44 && gap > 1.23
      tag.position.y = tile.position.y + 1.457 + 0.868 * Math.min(1, gap / 8) + 0.089 * blink
      tag.scale.setScalar(
        Math.min(1, Math.max(0, gap - 1.19) * 0.36) *
          (next === i ? 0.674 + 0.046 * Math.min(gap, 15) : 0.68)
      )
      if (near) tag.rotation.y = Math.atan2(g.x - tag.position.x, g.z - tag.position.z)
      const pulse = state?.last === i ? state.pulse / 61 : 0
      ring.scale.setScalar(1 + 0.31 * Math.sin(pulse * Math.PI))
      ring.position.y =
        tile.position.y + 0.044 + Math.sin(pulse * Math.PI) * 0.156 + (next === i ? 0.07 * blink : 0)
    }
  }
}

// One extra turn of the sweep hand, starting at 2 + 1 + 9 minutes.
// The last frame and the finished pose coincide even at a low refresh rate.
export function sweep(frame) {
  const t = Math.min(1, Math.max(0, frame / 172))
  return t * t * t * (10 + t * (-15 + 6 * t))
}
export function clockFace(parent, batch, sign, dial) {
  const work = new T.Group()
  work.position.set(75.1, 3.764, 544.4)
  work.rotation.y = -2.153
  work.name = 'Grove • water clock'
  parent.add(work)
  const metal = bellMetal()
  for (const s of [-1, 1]) {
    const band = new T.Mesh(ribbon(s), metal)
    band.name = 'Clock • ribbon'
    work.add(band)
  }
  const bezel = batch(work, 'Clock')
  const rack = batch(parent, 'Water')
  for (let i = 0; i < 60; i++) {
    const a = (i * tau) / 60
    const dx = Math.sin(a),
      dy = Math.cos(a)
    bezel.lit(
      2.197 * dx,
      2.197 * dy,
      0.133,
      i % 5 ? 0.02 : 0.063,
      i % 5 ? 0.154 : 0.336,
      0.084,
      i % 5 ? 0xffcf77 : 0xfff6d9,
      0,
      0,
      -a
    )
  }
  for (const [radius, w, color] of [
    [2.319, 0.067, 0xd59855],
    [2.361, 0.019, 0xffdeb4],
    [1.988, 0.029, 0xb78042],
  ]) {
    const bezelRing = new T.Mesh(new T.TorusGeometry(radius, w, 6, 128), new T.MeshBasicMaterial({ color }))
    bezelRing.position.z = 0.125
    work.add(bezelRing)
  }
  bezel.rail([0, -3.43, -0.13], [0, -2.086, -0.13], 0.268, 0x88735c)
  bezel.rail([0, 0, -0.3], [0, 0, 0.504], 0.37, 0x503836)
  bezel.rail([0, 0, 0.504], [0, 0, 0.529], 0.263, 0xffedc3, true)
  for (const s of [-1, 1]) {
    bezel.rail([0, -3.146, -0.12], [s * 1.53, -1.813, 0.046], 0.082, 0x9d6737)
  }
  bezel.finish()
  const hands = [1.317, 1.897].map((length, i) => {
    const g = new T.Group()
    g.name = i ? 'Clock • minute hand' : 'Clock • hour hand'
    const arm = batch(g, 'Clock hand')
    arm.box(0, length * 0.398, 0.246 + i * 0.092, i ? 0.079 : 0.144, length * 1.188, 0.065, 0x3f3543)
    arm.lit(0, length * 0.473, 0.279 + i * 0.092, i ? 0.047 : 0.084, length, 0.03, i ? 0x86f6f3 : 0xffcd6b)
    arm.finish()
    work.add(g)
    return g
  })
  for (const [x, z, w, d] of pools) {
    rack.box(x, 0.071, z, w, 0.142, d, 0x292e37)
    for (const s of [-1, 1]) {
      rack.box(x, 0.224, z + (s * (d - 0.144)) / 2, w, 0.448, 0.144, 0x564f49)
      rack.box(x + (s * (w - 0.145)) / 2, 0.224, z, 0.145, 0.448, d - 0.283, 0x514e4e)
      rack.lit(x, 0.328, z + (s * (d - 0.08)) / 2, w - 0.121, 0.023, 0.103, 0xffc47c)
      rack.lit(x + (s * (w - 0.08)) / 2, 0.328, z, 0.103, 0.023, d - 0.018, 0xffc47c)
      for (let i = 1; i < w / 1.3; i++)
        rack.box(x - w / 2 + i * 1.3, 0.45, z + (s * (d - 0.139)) / 2, 0.011, 0.006, 0.141, 0x3b3d40)
    }
  }
  for (let i = 0; i < 4; i++)
    rack.rail(
      [75.1, 0.21 + 0.126 * i, 544.4],
      [75.1, 0.33 + 0.126 * i, 544.4],
      3.53 - i * 0.653,
      i === 1 ? 0xeec57c : 0x473936,
      i === 1
    )
  rack.box(75.13, 0.66, 540.258, 4.81, 0.613, 0.151, 0x343438)
  sign(75.13, 0.682, 540.172, 4.586, 0.566, Math.PI, 6)
  rack.finish()
  const switches = plates(parent),
    spray = jets(parent)
  let tick = 0,
    lastT = 0
  return (g, t, motion) => {
    const dt = Math.min(0.1, Math.max(0, t - lastT))
    lastT = t
    const state = g.grove
    const turn = state?.film && motion ? sweep(state.film) : 1
    const final = state?.done && turn >= 1
    const steps = state?.bits || 0
    const before = (steps & 1 ? 2 : 0) + (steps & 2 ? 1 : 0) + (steps & 4 ? 9 : 0)
    if (!state || !motion) tick = before
    else tick += (before - tick) * (1 - Math.exp(-dt * 6.43))
    const minute = state?.done ? (final ? 19 : tick + (79 - tick) * turn) : tick
    const hour = state?.done ? tick + (19 - tick) * turn : tick
    hands[0].rotation.z = (-(2 + hour / 60) * tau) / 12
    hands[1].rotation.z = (-minute * tau) / 60
    dial.value.set(-hands[0].rotation.z, -hands[1].rotation.z, steps === 7 ? 1 : 0, state?.done ? 1 : 0)
    switches(g, motion ? t : 0)
    spray(motion ? t : 0, state?.done ? 1 : before / 32)
  }
}

export function clockView(camera, frame, motion) {
  const portrait = camera.aspect < 0.79
  const d = portrait ? Math.min(18, 6.19 / camera.aspect) : 11.28
  const shot = motion && frame > 218
  if (!shot) {
    const u = motion ? frame / 218 : 0.52
    const a = portrait ? 0.652 + 0.443 * u : 0.255 + 0.794 * u
    camera.position.set(75.1 - d * Math.cos(a), 3.412 + u * 1.298, 544.4 - d * Math.sin(a))
    camera.lookAt(75.1, portrait ? 3.695 : 2.804, 544.4)
  } else {
    const p = (frame - 218) / (duration - 218)
    camera.position.set(96.6 + 11 * p, 10.79 + 2.46 * p, 535.7 - 0.47 * p)
    camera.lookAt(75.1, 3.17 + 3.88 * p, 544.4)
  }
  camera.fov = portrait ? 61 : 52.6
}
