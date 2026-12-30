import * as T from 'three'
import bytes from './bori.pelt'
import { bake, mesh, oval, unlit } from './models.js'
import { clamp } from './sim.js'
import { canvasTexture } from './surface.js'

const vec = (...a) => new T.Vector3(...a)
const PI = Math.PI
function group(parent, name, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.name = name
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
function line(parent, points, radius, color, steps = 16) {
  return mesh(
    parent,
    new T.TubeGeometry(new T.CatmullRomCurve3(points.map((p) => vec(...p))), steps, radius, 7),
    color
  )
}
function shape(parent, mat, x, y, z, w, h, d) {
  const m = mesh(parent, new T.SphereGeometry(1, 36, 24), mat, x, y, z)
  m.scale.set(w, h, d)
  return m
}
const phong = (color, specular = 0x342422, shininess = 28) =>
  new T.MeshPhongMaterial({ color, specular, shininess })

// One watertight skin across the shoulder, hock, cheek and ear. All short
// guard hairs inherit the root vertex's four skin weights and pigment.
function coat() {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const n = view.getUint32(0, true),
    faces = view.getUint32(4, true)
  const index = n > 65535 ? Uint32Array : Uint16Array
  const triangles = new index(bytes.buffer, bytes.byteOffset + 8, faces * 3)
  const quant = new Int16Array(bytes.buffer, bytes.byteOffset + 8 + triangles.byteLength, n * 3)
  const channels = bytes.subarray(8 + triangles.byteLength + quant.byteLength)
  const a = new T.BufferGeometry()
  const p = Float32Array.from(quant, (x) => x / 30000)
  const c = new Float32Array(n * 3),
    joints = new Uint8Array(n * 4),
    weights = new Uint8Array(n * 4)
  const color = new T.Color()
  for (let i = 0; i < n; i++) {
    const k = i * 12
    color
      .setRGB(channels[k] / 255, channels[k + 1] / 255, channels[k + 2] / 255, T.SRGBColorSpace)
      .toArray(c, i * 3)
    for (let j = 0; j < 4; j++) {
      joints[i * 4 + j] = channels[k + 4 + j]
      weights[i * 4 + j] = channels[k + 8 + j]
    }
  }
  function bind(g, p, c, j, w) {
    g.setAttribute('position', new T.BufferAttribute(p, 3))
    g.setAttribute('color', new T.BufferAttribute(c, 3))
    g.setAttribute('skinIndex', new T.BufferAttribute(j, 4))
    g.setAttribute('skinWeight', new T.BufferAttribute(w, 4, true))
  }
  bind(a, p, c, joints, weights)
  a.setIndex(new T.BufferAttribute(triangles, 1))
  a.computeVertexNormals()
  const normal = a.attributes.normal.array
  const count = n * 3
  const hp = new Float32Array(count * 3),
    hc = new Float32Array(count * 3),
    hn = new Float32Array(count * 3)
  const hj = new Uint8Array(count * 4),
    hw = new Uint8Array(count * 4)
  let seed = 219
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const N = vec(),
    D = vec(),
    B = vec(),
    P = vec(),
    Q = vec()
  for (let i = 0; i < n; i++) {
    P.fromArray(p, i * 3)
    N.fromArray(normal, i * 3)
    const { x, y, z } = P
    const head = y > 0.45 && z < -0.22
    const l = channels[i * 12 + 3] * (0.00052 + random() * 0.00082)
    const r = (0.00035 + random() * 0.00064) * Math.min(1, l * 145)
    // Comb away from the eyes, down the bib and up the ear rims.
    if (y > 0.68) D.set(x, -0.1 + random() * 0.8, 0.06)
    else if (head) D.set(x * 4, (y - 0.568) * 4 - 0.12, 0.48)
    else if (joints[i * 4] >= 22) D.set(0, 0.315 - z, y - 0.488)
    else D.set(x * 0.36, -0.8 + 0.7 * Math.max(0, N.y), z < -0.16 ? 0.24 : 0.84)
    D.normalize()
      .addScaledVector(N, -D.dot(N))
      .addScaledVector(N, 0.22 + random() * 0.32)
    D.x += 0.31 * (random() - 0.5)
    D.normalize()
    B.crossVectors(N, D).normalize()
    P.addScaledVector(N, -0.00048).addScaledVector(B, (random() - 0.5) * 0.003)
    const tone = 0.78 + random() * 0.36
    for (let k = 0; k < 3; k++) {
      const v = i * 3 + k
      Q.copy(P)
      if (k === 2) Q.addScaledVector(D, l)
      else Q.addScaledVector(B, k === 0 ? -r : r)
      Q.toArray(hp, v * 3)
      for (let j = 0; j < 3; j++) {
        hc[v * 3 + j] = c[i * 3 + j] * tone * (k === 2 ? 1.14 : 0.91)
        hn[v * 3 + j] = normal[i * 3 + j]
      }
      for (let j = 0; j < 4; j++) {
        hj[v * 4 + j] = joints[i * 4 + j]
        hw[v * 4 + j] = weights[i * 4 + j]
      }
    }
  }
  const guard = new T.BufferGeometry()
  bind(guard, hp, hc, hj, hw)
  guard.setAttribute('normal', new T.BufferAttribute(hn, 3))
  return [a, guard]
}
let surfaces
function face(head) {
  const cocoa = phong(0x291719),
    wet = phong(0x17111a, 0x625453, 55)
  const pink = phong(0xdd687b),
    white = unlit(0xfff7e5),
    eyes = []
  const muzzle = group(head, 'Muzzle')
  // Glossy, tapered leather nose with an indented centre and two alae.
  const nose = shape(muzzle, wet, 0, -0.026, -0.239, 0.045, 0.027, 0.028)
  const pos = nose.geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i)
    pos.setX(i, x * (0.88 + 0.27 * y))
    pos.setZ(i, pos.getZ(i) + 0.065 * Math.exp(-x * x * 115))
  }
  nose.geometry.computeVertexNormals()
  const jaw = group(head, 'Jaw', 0, -0.087, -0.097)
  shape(jaw, phong(0xffebcc), 0, -0.039, -0.031, 0.067, 0.036, 0.079)
  shape(jaw, cocoa, 0, -0.016, -0.061, 0.071, 0.032, 0.07)
  const tongue = group(jaw, 'Tongue', 0, -0.029, -0.085)
  const lip = shape(tongue, pink, 0, -0.006, -0.02, 0.033, 0.01, 0.05)
  const vertices = lip.geometry.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const z = vertices.getZ(i),
      x = vertices.getX(i)
    vertices.setY(i, vertices.getY(i) - 2.35 * Math.min(0, z + 0.1) ** 2 - 0.26 * Math.exp(-x * x * 65))
  }
  lip.geometry.computeVertexNormals()
  line(
    tongue,
    [
      [0, 0.002, -0.006],
      [0, 0.001, -0.031],
      [0, -0.009, -0.05],
    ],
    0.00065,
    phong(0xb7445c)
  )
  for (const s of [-1, 1]) {
    const dot = shape(muzzle, phong(0x0b0609), 0.022 * s, -0.026, -0.263, 0.0103, 0.006, 0.0035)
    dot.rotation.z = -s * 0.38
    line(
      muzzle,
      [
        [0, -0.044, -0.249],
        [0, -0.075, -0.227],
        [0.026 * s, -0.087, -0.215],
        [0.063 * s, -0.087, -0.188],
        [0.098 * s, -0.068, -0.139],
      ],
      0.003,
      cocoa
    )
    for (let i = 0; i < 4; i++) {
      const y = -0.053 - i * 0.007
      const a = [s * (0.059 + i * 0.005), y, -0.214 + i * 0.007]
      oval(muzzle, ...a, 0.002, 0.002, 0.002, 0x6f4733)
      line(
        muzzle,
        [
          a,
          [s * 0.119, y + 0.005, -0.215 + i * 0.007],
          [s * (0.162 + i * 0.006), y - 0.007 - i * 0.004, -0.221 + i * 0.009],
        ],
        0.00065,
        0x7e5c49,
        8
      )
    }
    const eye = group(head, 'Eye', s * 0.076, 0.003, -0.132)
    eye.rotation.y = -s * 0.32
    eye.rotation.z = 0.13 * s
    eyes.push(eye)
    shape(eye, cocoa, 0, 0, 0, 0.033, 0.025, 0.015)
    shape(eye, phong(0x64331a, 0x8f7463, 65), 0, -0.001, -0.003, 0.027, 0.023, 0.017)
    shape(eye, phong(0x090713, 0x69667a, 63), -0.001 * s, 0.001, -0.011, 0.02, 0.02, 0.012)
    oval(eye, -0.007, 0.009, -0.022, 0.0054, 0.0054, 0.0024, white)
    oval(eye, 0.009, -0.006, -0.022, 0.002, 0.002, 0.001, white)
    line(
      eye,
      [
        [-0.031, 0, -0.003],
        [-0.018, 0.016, -0.013],
        [0, 0.022, -0.009],
        [0.018, 0.016, -0.013],
        [0.031, 0, -0.003],
      ],
      0.0026,
      cocoa
    )
    bake(eye)
  }
  bake(muzzle)
  bake(jaw)
  bake(tongue)
  return (t, happy, shy) => {
    const blink = Math.min(1, Math.abs((t % 3.73) - 2.81) * 12, Math.abs((t % 6.45) - 0.82) * 13)
    for (const e of eyes) e.scale.y = 0.08 + 0.92 * blink * (1 - 0.18 * shy)
    const pant = 0.5 + 0.5 * Math.cos(9 * t)
    jaw.position.y = -0.063 - 0.008 * happy - 0.004 * pant
    jaw.rotation.x = -happy * 0.19
    tongue.scale.z = 0.78 + 0.3 * happy + 0.092 * pant
    tongue.visible = shy < 0.65
  }
}
function collar(neck) {
  const yellow = phong(0xffbf14, 0x634106, 16),
    brass = phong(0xe49717, 0xffd98a, 49)
  const band = group(neck, 'Bori • collar', 0, -0.02, 0.006)
  band.rotation.x = -0.455
  const loop = (y, r, m) => {
    const torus = mesh(band, new T.TorusGeometry(0.153, r, 9, 48), m, 0, y, 0)
    torus.rotation.x = PI / 2
    torus.scale.y = 1.08
  }
  const strap = mesh(band, new T.CylinderGeometry(0.152, 0.155, 0.041, 64, 1, true), yellow)
  strap.scale.z = 1.08
  for (const s of [-1, 1]) loop(s * 0.019, 0.004, brass)
  // Paired saddle stitches along the two rounded edges.
  for (let i = 0; i < 68; i++) {
    const a = (i * Math.PI) / 34
    for (const side of [-1, 1]) {
      const loop = oval(
        band,
        Math.cos(a) * 0.155,
        side * 0.013,
        Math.sin(a) * 0.167,
        0.001,
        0.001,
        0.0035,
        0xffefad
      )
      loop.rotation.y = -a
    }
  }
  const tag = group(band, 'Bori • engraved tag', 0, -0.015, -0.175)
  mesh(tag, new T.TorusGeometry(0.012, 0.0037, 8, 22), brass)
  const print = canvasTexture(192, 192, (c) => {
    c.fillStyle = '#fff3bf'
    c.fillRect(0, 0, 192, 192)
    c.fillStyle = '#5e3416'
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.font = '900 68px sans-serif'
    c.fillText('보리', 96, 99)
  })
  const badge = mesh(tag, new T.CylinderGeometry(0.041, 0.041, 0.009, 36), brass, 0, -0.051, 0)
  badge.rotation.x = -PI / 2
  const label = mesh(
    tag,
    new T.CircleGeometry(0.035, 40),
    new T.MeshBasicMaterial({ map: print }),
    0,
    -0.051,
    -0.005
  )
  label.rotation.y = PI
  bake(band)
  return tag
}
function shade(parent) {
  const map = canvasTexture(64, 64, (c) => {
    const a = c.createRadialGradient(32, 32, 2, 32, 32, 32)
    a.addColorStop(0, '#130917e5')
    a.addColorStop(1, '#02061000')
    c.fillStyle = a
    c.fillRect(0, 0, 64, 64)
  })
  const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  const shadow = (w, d) => {
    const m = mesh(parent, new T.PlaneGeometry(w, d), mat)
    m.rotation.x = -PI / 2
    return m
  }
  const main = shadow(0.65, 1.13)
  main.position.y = 0.006
  return () => shadow(0.2, 0.23)
}
export function puppy() {
  const root = new T.Group()
  root.name = 'Bori'
  const bones = []
  const pawShadow = shade(root)
  function joint(parent, name, x, y, z) {
    const b = new T.Bone()
    b.name = name
    b.position.set(x, y, z)
    b.userData.home = b.position.clone()
    if (parent !== root) b.position.sub(parent.userData.home)
    parent.add(b)
    bones.push(b)
    return b
  }
  const hip = joint(root, 'Pelvis', 0, 0.341, 0.181)
  const chest = joint(hip, 'Sternum', 0, 0.34, -0.133)
  const neck = joint(chest, 'Neck', 0, 0.438, -0.207)
  const skull = joint(neck, 'Skull', 0, 0.561, -0.278)
  const ears = [-1, 1].map((s) => joint(skull, 'Ear ' + s, s * 0.11, 0.664, -0.25))
  const legs = []
  for (const s of [-1, 1])
    for (const front of [true, false]) {
      const prefix = (front ? 'Fore' : 'Hind') + (s < 0 ? ' R ' : ' L ')
      const upper = joint(
        front ? chest : hip,
        prefix + (front ? 'shoulder' : 'hip'),
        s * 0.096,
        front ? 0.328 : 0.341,
        front ? -0.158 : 0.204
      )
      const shin = joint(
        upper,
        prefix + (front ? 'elbow' : 'stifle'),
        s * 0.096,
        front ? 0.205 : 0.207,
        front ? -0.112 : 0.126
      )
      const wrist = joint(
        shin,
        prefix + (front ? 'carpus' : 'hock'),
        s * 0.096,
        front ? 0.082 : 0.108,
        front ? -0.158 : 0.259
      )
      const paw = joint(wrist, prefix + 'paw', s * 0.096, 0.043, front ? -0.174 : 0.227)
      legs.push({ s, front, upper, shin, wrist, paw, shadow: pawShadow(), sign: s * (front ? 1 : -1) })
    }
  const tail = []
  let prev = hip
  for (const [y, z] of [
    [0.373, 0.258],
    [0.415, 0.342],
    [0.49, 0.393],
    [0.564, 0.377],
    [0.598, 0.305],
  ]) {
    prev = joint(prev, 'Brush ' + tail.length, 0, y, z)
    tail.push(prev)
  }
  root.updateMatrixWorld(true)
  const skeleton = new T.Skeleton(bones)
  surfaces ??= coat()
  const [skin, hairs] = surfaces.map((geometry, i) => {
    const mat = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.89,
      ...(i ? { side: T.DoubleSide } : {}),
    })
    // A hair card carries the underlying skin's normal on both sides.
    // Three otherwise inverts the lighting on the reverse face.
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader =
        'varying vec3 growth;\n' +
        shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ngrowth=position;')
      shader.fragmentShader =
        `varying vec3 growth;
        float strand(vec3 q) {
          q = fract(q * vec3(.1031,.1030,.0973));
          q += dot(q,q.yxz+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float fibre(vec3 p){
          vec3 a=floor(p),b=fract(p);
          b=b*b*(3.-2.*b);
          vec2 c=vec2(0.,1.);
          return mix(
          mix(mix(strand(a),strand(a+c.yxx),b.x),mix(strand(a+c.xyx),strand(a+c.yyx),b.x),b.y),
          mix(mix(strand(a+c.xxy),strand(a+c.yxy),b.x),mix(strand(a+c.xyy),strand(a+c.yyy),b.x),b.y),b.z);
        }
      ` +
        shader.fragmentShader
          .replace(
            '#include <normal_fragment_begin>',
            `#include <normal_fragment_begin>
          #ifdef DOUBLE_SIDED
            normal*=faceDirection;
          #endif`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
          vec3 g=growth*vec3(790.,147.,625.);
          g.y+=10.*sin(growth.x*14.);
          float band=1.-smoothstep(.7,3.1,length(fwidth(g)));
          float tone=fibre(g*.33)*.146 + fibre(g)*band*.36;
          diffuseColor.rgb*=.927-band*.18+tone;
        `
          )
    }
    const m = new T.SkinnedMesh(geometry, mat)
    m.name = i ? 'Guard hairs' : 'Sable double coat'
    m.frustumCulled = false
    root.add(m)
    m.bind(skeleton, new T.Matrix4())
    return m
  })
  const tag = collar(neck),
    express = face(skull)
  const home = (b) => b.userData.home
  // Solve shoulder-elbow-wrist or hip-stifle-hock in the sagittal
  // plane. Angles measured from down towards +Z have opposite X rotations.
  function place(leg, height, forward, rest) {
    const { upper, shin, wrist, paw, front, shadow } = leg
    const parent = upper.parent
    const y = home(upper).y + parent.position.y + (front ? hip.position.y : 0) - home(parent).y
    const z = home(upper).z
    const p = home(paw)
    const py = p.y + height,
      pz = p.z + forward
    const wy = home(wrist).y + height - (front ? 0 : 0.048 * rest)
    const wz = home(wrist).z + forward + (front ? 0 : 0.035 * rest)
    const len1 = shin.position.length(),
      len2 = wrist.position.length()
    const bend =
      (front ? -1 : 1) *
      Math.acos(clamp(((wy - y) ** 2 + (wz - z) ** 2 - len1 ** 2 - len2 ** 2) / (2 * len1 * len2), -1, 1))
    const a = Math.atan2(wz - z, y - wy) - Math.atan2(len2 * Math.sin(bend), len1 + len2 * Math.cos(bend))
    const angle = (b) => Math.atan2(b.position.z, -b.position.y)
    const u = angle(shin) - a,
      v = angle(wrist) - a - bend
    const h =
      Math.atan2(home(paw).z - home(wrist).z, home(wrist).y - home(paw).y) - Math.atan2(pz - wz, wy - py)
    upper.rotation.x = u
    shin.rotation.x = v - u
    wrist.rotation.x = h - v
    paw.rotation.x = -h
    const reach = Math.hypot(wz - z, wy - y)
    const adjust = Math.max(0, reach - len1 - len2)
    upper.position.y = home(upper).y - home(parent).y + (adjust * (wy - y)) / reach
    upper.position.z = home(upper).z - home(parent).z + (adjust * (wz - z)) / reach
    paw.position.set(0, py - wy, pz - wz).applyAxisAngle(axis, -h)
    shadow.position.set(p.x, 0.007, pz - 0.035)
    shadow.scale.setScalar(1 - height * 5)
  }
  const axis = vec(1, 0, 0)
  let phase = 0,
    time = 0,
    rest = 1,
    fast = 0
  function pose(state, dt, velocity = 0, cut = false, shy = 0, buddy = false, detail = true, look = 0) {
    const follow = cut ? 1 : 1 - Math.exp(-dt * 10)
    rest += ((state === 'sit' || state === 'idle' ? 1 : 0) - rest) * follow
    fast += (Math.min(1, velocity / 1.7) - fast) * follow
    time += dt
    const t = time
    const sprint = clamp((velocity - 1.85) / 2.7, 0, 1)
    // Match stance travel to ground speed and shorten contact at a run.
    const stride = clamp(velocity * 0.48, 0.13, 0.54) + sprint * 0.96
    phase = (phase + (dt * velocity) / stride) % 1
    const beat = Math.sin(phase * PI * 4)
    hip.position.y = 0.341 - rest * 0.184 + fast * 0.013 * beat
    chest.position.y =
      0.34 - hip.position.y + 0.019 * rest + 0.005 * Math.sin(t * 3.3) - fast * 0.012 * beat
    neck.rotation.x = 0.035 * Math.sin(t * 2) + 0.031 * rest
    skull.rotation.set(
      0.037 * Math.sin(t * 3.8) + look - 0.042 * rest - 0.135 * shy + 0.16 * (state === 'greet'),
      0.091 * Math.sin(t * 1.67),
      0.052 * Math.sin(t * 2.73) + (state === 'greet' ? 0.24 : 0)
    )
    express(t, clamp(0.36 + 0.4 * buddy + 0.5 * fast, 0, 1), shy)
    tag.rotation.set(
      0.27 + 0.22 * fast * beat,
      0,
      0.1 * Math.sin(t * 3.1) + 0.25 * fast * Math.sin(phase * 2 * PI)
    )
    for (const [i, ear] of ears.entries()) {
      ear.rotation.x = 0.06 * Math.sin(t * 3 + i) + shy * 0.61 + 0.12 * fast * beat
      ear.rotation.z =
        (i ? 1 : -1) *
        (0.06 * Math.sin(2 * t + i) + 0.19 * Math.exp(-((Math.sin(0.81 * t + i) * 9) ** 2)) - 0.45 * shy)
    }
    for (const [i, b] of tail.entries()) {
      b.rotation.y = (i ? 0.124 : 0.57) * Math.sin(t * (buddy ? 12 : 7.3) - i * 0.37) * (1 - 0.81 * shy)
      b.rotation.x = (i ? 0.045 : 0.22) * Math.cos(6 * t - 0.3 * i) + shy * (i ? 0.16 : 0.46)
    }
    for (const l of legs) {
      const u = (phase + (l.sign > 0 ? 0 : 0.5)) % 1
      const duty = 0.59 - 0.33 * sprint
      const swing = clamp((u - duty) / (1 - duty), 0, 1)
      const height = (0.071 + 0.055 * sprint) * fast * Math.sin(PI * swing) ** 2
      const push =
        Math.min(1, fast * 7) *
        stride *
        duty *
        (u < duty ? u / duty - 0.5 : 0.5 - swing * swing * (3 - 2 * swing))
      place(l, height, push - (l.front ? 0.033 : 0.18) * rest, rest)
    }
    hairs.visible = detail
  }
  pose('sit', 0, 0, true)
  return { root, pose, skin, hairs, legs, skeleton }
}
