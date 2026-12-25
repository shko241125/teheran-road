import * as T from 'three'
import { skinSurface } from './dermis.js'
import { clamp } from './sim.js'
// Landmark coordinates on Yun Haesol's original 1254 x 1254 albedo reference.
// Horizontal loops follow jaw, cheek, temple and cranium. Front and back
// dimensions are in millimetres measured from the axis through the ear canals.
const sections = [
  [1176, 0.15, 53, -52.9],
  [1168, 50, 66, -40],
  [1159, 85, 75, -31],
  [1128, 162, 83, -10],
  [1070, 237, 84, 10],
  [1007, 289, 82, 28],
  [948, 317, 84, 46],
  [851, 339, 86, 69],
  [789, 347, 88, 89],
  [717, 364, 88, 99],
  [654, 369, 87, 105],
  [581, 368, 85, 108],
  [495, 364, 89, 108],
  [423, 366, 90, 107],
  [347, 371, 88, 104],
  [251, 367, 84, 96],
  [165, 351, 80, 90],
  [80, 312, 69, 77],
  [6, 246, 52, 62],
  [-45, 148, 32, 39],
  [-73, 0.15, 0.1, 0.1],
]
const smooth = (u) => u * u * (3 - 2 * u)
function profile(py) {
  let i = 0
  while (i < sections.length - 2 && py < sections[i + 1][0]) i++
  const lo = sections[Math.max(0, i - 1)],
    a = sections[i],
    b = sections[i + 1],
    hi = sections[Math.min(sections.length - 1, i + 2)]
  const d = b[0] - a[0],
    t = clamp((py - a[0]) / d, 0, 1),
    u = smooth(t)
  return [1, 2, 3].map(
    (k) =>
      a[k] * (1 - u) +
      b[k] * u +
      d *
        t *
        (1 - t) *
        (((1 - t) * (b[k] - lo[k])) / (b[0] - lo[0]) - (t * (hi[k] - a[k])) / (hi[0] - a[0]))
  )
}
const peaked = (x, y) => Math.exp(-x * x - y * y)
function relief(x, h) {
  // Nasal bridge, tip and alae, orbital sockets, zygomatic arch,
  // philtrum, lips, mental groove and chin. x is lateral distance in mm.
  x = Math.abs(x)
  const cheek =
    7.54 * peaked((x - 41) / 21, (h - 669) / 108) -
    1.89 * peaked((x - 48) / 13, (h - 857) / 82) +
    1.13 * peaked((x - 29) / 15, (h - 623) / 18) -
    0.72 * peaked((x - 28) / 14, (h - 647) / 14) +
    2.21 * peaked((x - 22) / 24, (h - 806) / 143)
  const eye = -6.85 * peaked((x - 29) / 18, (h - 565) / 64) + 4.85 * peaked((x - 31) / 12, (h - 568) / 39)
  const brow = 4.22 * peaked((x - 31) / 23, (h - 466) / 52) - 1.03 * peaked((x - 26) / 17, (h - 516) / 14)
  const nose =
    12.7 * peaked(x / 9.1, (h - 664) / 128) +
    12.17 * peaked(x / 9.74, (h - 767) / 44) +
    2.7 * peaked(x / 3.7, (h - 804) / 18) +
    7.32 * peaked((x - 12.39) / 5.45, (h - 785) / 34) -
    3.19 * peaked((x - 8.86) / 3.72, (h - 803) / 12) -
    1.02 * peaked((x - 17.2) / 2.31, (h - 789) / 28) -
    1.15 * peaked((x - 17.37 - 0.065 * (h - 799)) / 3.85, (h - 842) / 55)
  const mouth =
    5.28 * peaked(x / 23, (h - 921) / 89) +
    3.36 * peaked(x / 19, (h - 921) / 18) +
    1.01 * peaked((x - 5.65) / 3.23, (h - 906) / 13) +
    4.35 * peaked(x / 16, (h - 970) / 21) -
    1.47 * peaked(x / 19, (h - 940) / 7) -
    1.29 * peaked((x - 22.7) / 3.9, (h - 939) / 15) -
    2.83 * peaked(x / 15, (h - 1015) / 24) +
    2.72 * peaked(x / 18, (h - 1082) / 57) +
    1.02 * peaked((x - 4) / 2.3, (h - 858) / 39) -
    0.63 * peaked(x / 2.14, (h - 865) / 27)
  return eye + cheek + brow + nose + mouth
}
const scale = 0.196
// z at the widest point of a horizontal contour. Towards the chin the
// meeting point of the two arcs moves forward as the jaw narrows.
const seamZ = (h) => -52.96 * Math.pow(clamp((h - 823) / 353, 0, 1), 2.087)
function sample(x, py, width, front) {
  const w = clamp(Math.abs(x) / (width * scale), 0, 1)
  // Square off the cheek and temple instead of extruding an oval cylinder.
  const flatten = 2.29 + 0.31 * peaked(0, (py - 643) / 229)
  const side = seamZ(py),
    arc = Math.sqrt(Math.max(0, 1 - w ** flatten))
  return side - (front + side) * arc - relief(x, py) * smooth(clamp(arc / 0.44, 0, 1))
}
// Shared contour for hair roots, brows and eyewear. Offset is measured
// along the horizontal plane in millimetres.
export function skinPoint(angle, h, offset = 0) {
  const [radius, front, back] = profile(h)
  const x = radius * scale * Math.sin(angle),
    c = Math.cos(angle),
    edge = seamZ(h)
  const z = c > 0 ? sample(x, h, radius, front) : edge - (back - edge) * c
  return [(x + offset * Math.sin(angle)) * 0.001, (565 - h) * scale * 0.001, (z - offset * c) * 0.001]
}
function construct() {
  const pos = [],
    uv = [],
    ind = [],
    info = []
  const nx = 184,
    rings = [1176]
  // Allocate most of the surface to the main facial plane. Separate rows
  // on the inner edges of the lips let the mandible move under the cheek.
  for (const [end, count] of [
    [1140, 7],
    [1010, 15],
    [951, 17],
    [943, 4],
    [941, 2],
    [939, 2],
    [936, 1],
    [890, 14],
    [817, 14],
    [782, 14],
    [705, 14],
    [621, 13],
    [517, 24],
    [423, 14],
    [255, 15],
    [80, 11],
    [-73, 15],
  ]) {
    const first = rings.at(-1)
    for (let i = 1; i <= count; i++) rings.push(first + ((end - first) * i) / count)
  }
  for (const [j, py] of rings.entries()) {
    const [width, f, b] = profile(py)
    for (let i = 0; i <= nx; i++) {
      const a0 = (i / nx - 0.5) * Math.PI * 2,
        angle = a0 - 0.54 * Math.sin(a0)
      const sa = Math.sin(angle),
        ca = Math.cos(angle)
      const x = width * scale * sa
      const seam = seamZ(py)
      const lip = smooth(clamp((22.6 - Math.abs(x)) / 6.8, 0, 1)) * smooth(clamp(ca * 1.4, 0, 1))
      const inner = smooth(clamp(1 - Math.abs(py - 940.5) / 2.5, 0, 1)) * lip
      const z = ca > 0 ? sample(x, py, width, f) + 1.48 * inner : seam + (b - seam) * -ca
      const y =
        (565 -
          py +
          (1.56 * Math.sin(0.45 * (Math.abs(x) - 3.5)) - 0.085 * x) * lip * peaked(0, (py - 940) / 24)) *
        scale
      const u = 634 - width * sa * 0.993
      pos.push(x * 0.001, y * 0.001, z * 0.001)
      uv.push(u / 1254, 1 - clamp(py / 1254, 0.002, 0.998))
      info.push(ca, py, inner)
      if (j && i) {
        const a = j * (nx + 1) + i
        ind.push(a - nx - 2, a - 1, a, a, a - nx - 1, a - nx - 2)
      }
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('land', new T.Float32BufferAttribute(info, 3))
  g.setIndex(ind)
  g.computeVertexNormals()
  sculpt(g)
  return g
}
// Neutral, concentration and relief are poses on the same head topology.
// Compute the corresponding surface normals once, not per frame. Displacements
// are in millimetres. The eyelid seam and hairline stay anchored.
function sculpt(g) {
  const neutral = g.attributes.position.array
  const rest = g.attributes.normal
  g.morphTargetsRelative = true
  g.morphAttributes.position = []
  g.morphAttributes.normal = []
  for (const mode of ['focus', 'relief', 'breath']) {
    const relief = mode === 'relief'
    const pose = neutral.slice()
    for (let i = 0; i < pose.length; i += 3) {
      const x = neutral[i] * 1000,
        y = neutral[i + 1] * 1000,
        z = neutral[i + 2] * 1000,
        u = Math.abs(x),
        s = Math.sign(x)
      const front = smooth(clamp((-z - 23) / 43, 0, 1))
      if (mode === 'breath') {
        const h = g.attributes.land.getY(i / 3)
        const centre = smooth(clamp((23.8 - u) / 11.1, 0, 1))
        const lower = smooth(clamp((h - 939) / 3, 0, 1))
        // Consecutive contours at the lip seam separate. Chin and lower
        // jaw move together, with the hinge just in front of the ear.
        const jaw = smooth(clamp((h - 944) / 89, 0, 1)) * (0.39 + 0.61 * front)
        const lip = centre * peaked(0, (h - 941) / 48) * front
        pose[i] -= s * lip * 0.00063
        pose[i + 1] += (lip * (0.84 - 6.54 * lower) - 3.87 * jaw) * 0.001
        pose[i + 2] += (jaw * 1.83 - lip * 0.68) * 0.001
        continue
      }
      const corner = peaked((u - 21) / 12, (y + 74) / 11.5)
      const mouth = peaked(u / 18, (y + 75) / 7)
      const jaw = peaked(u / 34, (y + 96) / 19)
      const apple = peaked((u - 36) / 18, (y + 32) / 16)
      const brow = peaked((u - 18) / 18, (y - 17.5) / 8.2)
      const arch = peaked((u - 38) / 16, (y - 24) / 8.3)
      const ala = peaked((u - 11.2) / 7.7, (y + 43) / 9)
      const temple = peaked((u - 47) / 12, (y + 3) / 13)
      const dx = relief
        ? 3.45 * corner + 0.82 * apple + 0.49 * ala
        : -2.22 * brow - 0.62 * corner - 0.83 * arch
      const dy = relief
        ? 5.37 * corner + 0.71 * mouth + 2.92 * apple + 0.84 * arch + 1.43 * temple + 0.77 * ala
        : -3.43 * brow + 0.67 * arch - 1.65 * corner + 0.4 * jaw - 0.43 * temple
      const dz = relief
        ? 3.28 * corner - 0.76 * mouth - 1.83 * apple + 0.72 * jaw
        : -1.11 * brow - 0.71 * mouth - 0.87 * arch
      pose[i] += dx * s * front * 0.001
      pose[i + 1] += dy * front * 0.001
      pose[i + 2] += dz * front * 0.001
    }
    const m = new T.BufferGeometry()
    m.setAttribute('position', new T.BufferAttribute(pose, 3))
    m.setIndex(g.index)
    m.computeVertexNormals()
    const n = m.attributes.normal.array
    for (let i = 0; i < pose.length; i++) {
      pose[i] -= neutral[i]
      n[i] -= rest.array[i]
    }
    g.morphAttributes.position.push(new T.BufferAttribute(pose, 3))
    g.morphAttributes.normal.push(new T.BufferAttribute(n, 3))
  }
}
let geometry
// Shared parametric contour for the corneal surface, both lids, waterline,
// and individual lashes. The eyelids meet below the iris centre.
function orbital(side, t) {
  const x = (side > 0 ? 89 + 164 * t : 98 + 159 * t) * side
  const edge = Math.pow(Math.max(0, Math.sin(t * Math.PI)), 0.723)
  const middle = (side > 0 ? 593 : 592) - 26.3 * t
  const top = middle - (46.13 - 2.79 * t) * edge
  const bottom = middle + (16.11 + 2.19 * t) * edge
  return { x, top, bottom, edge }
}
function eyeline(x, h) {
  const [w, f] = profile(h)
  return sample(x * scale, h, w, f) * 0.001
}
function eyelid(group, side, mat) {
  const n = 42,
    count = n + 1,
    p = new Float32Array(count * 10 * 3),
    uv = new Float32Array(count * 10 * 2),
    idx = []
  const coords = Array.from({ length: count }, (_, i) => orbital(side, i / n))
  for (const top of [0, 5])
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < n; i++) {
        const a = i + (j + top) * count
        idx.push(a, a + 1, a + count, a + 1, a + count + 1, a + count)
      }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(p, 3).setUsage(T.DynamicDrawUsage))
  g.setAttribute('uv', new T.BufferAttribute(uv, 2))
  g.setIndex(idx)
  const skin = new T.Mesh(g, mat)
  skin.frustumCulled = false
  group.add(skin)
  const roots = [],
    l = [],
    faces = []
  for (const lower of [false, true])
    for (let i = lower ? 8 : 5; i < n - 1; i++) {
      if (lower && i % 3 === 0) continue
      const u = i / n,
        rnd = 0.5 + 0.5 * Math.sin((i + side * 0.37) * 41.3434)
      const k = roots.length * 5
      roots.push({
        i,
        lower,
        spread: side * (u * u * 0.56 + 0.08 + 0.091 * Math.sin(i * 46)),
        width: (lower ? 0.000078 : 0.000121) + 0.000047 * rnd,
        length:
          (lower ? 0.00098 : 0.00191) +
          (lower ? 0.00115 : 0.00283) * Math.sin((u - 0.15) * 2.31) +
          0.00085 * rnd,
        rnd,
      })
      faces.push(k, k + 1, k + 2, k + 1, k + 2, k + 3, k + 2, k + 3, k + 4)
      l.push(...Array(15).fill(0))
    }
  const lashes = new T.BufferGeometry()
  lashes.setIndex(faces)
  const curl = new T.Float32BufferAttribute(l, 3).setUsage(T.DynamicDrawUsage)
  lashes.setAttribute('position', curl)
  const fringe = new T.Mesh(lashes, new T.MeshBasicMaterial({ color: 0x281419, side: T.DoubleSide }))
  fringe.frustumCulled = false
  group.add(fringe)
  let last = -1,
    mood = 0
  return (shut, expression) => {
    // Leave a slight natural squint during concentration or a smile.
    if (last === shut && Math.abs(mood - expression) < 0.008) return
    last = shut
    mood = expression
    const focus = Math.max(0, -expression),
      relaxed = Math.max(0, expression)
    const tClose = 0.058 + 0.073 * focus + 0.022 * relaxed
    const bClose = 0.039 + 0.058 * focus + 0.119 * relaxed
    const high = tClose + (0.8 - tClose) * shut,
      low = bClose + (0.245 - bClose) * shut
    for (let i = 0; i <= n; i++) {
      const { x, top, bottom, edge } = coords[i]
      const d = bottom - top
      const hTop = top + d * high,
        hBottom = bottom - d * low
      for (let j = 0; j < 10; j++) {
        const topRow = j < 5
        const n2 = topRow ? j : 9 - j
        const w = n2 / 4
        const a = topRow ? top - 4 - 17 * edge * shut : bottom + 4 + 6 * edge * shut
        const b = topRow ? hTop + 1.3 : hBottom - 1.3
        const h = a + (b - a) * w
        const thickness =
          0.00007 +
          0.00123 * edge * smooth(Math.min(1, w * 2.83)) +
          0.00062 * edge * shut * Math.sin(w * Math.PI)
        const id = i + j * count
        p[3 * id] = x * scale * 0.001
        p[3 * id + 1] = (565 - h) * scale * 0.001
        p[3 * id + 2] = eyeline(x, h) - thickness
        uv[2 * id] = (634 - x) / 1254
        const swatch = topRow
          ? n2 === 4
            ? top + 3
            : top - 15 - w * 11
          : n2 === 4
            ? bottom + 1
            : bottom + 8 + w * 5
        uv[2 * id + 1] = 1 - swatch / 1254
      }
    }
    for (let j = 0; j < roots.length; j++) {
      const { i, lower, length, spread, width, rnd } = roots[j]
      const a = 3 * (i + (lower ? 5 : 4) * count)
      const x = p[a],
        y = p[a + 1],
        z = p[a + 2] - 0.00006
      const rise = length * (lower ? -0.57 : 0.37 + 0.16 * rnd - 0.69 * shut)
      const dx = length * spread
      const dip = lower ? -0.00011 : -0.00048
      const k = j * 5
      curl.setXYZ(k, x - width, y, z)
      curl.setXYZ(k + 1, x + width, y, z)
      curl.setXYZ(k + 2, x + dx * 0.4 - width * 0.76, y + rise * 0.3 + dip, z - length * 0.57)
      curl.setXYZ(k + 3, x + dx * 0.4 + width * 0.76, y + rise * 0.3 + dip, z - length * 0.57)
      curl.setXYZ(k + 4, x + dx, y + rise, z - length)
    }
    curl.needsUpdate = true
    g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true
    g.computeVertexNormals()
  }
}
// The tear line and iris sit on two small curved surfaces fitted inside the
// eyelids. Gaze changes the direction of the iris. The corneal reflections
// move with the viewer, while the eyelid still occludes them during a blink.
function eyes(parent) {
  const points = [],
    st = [],
    region = [],
    ids = []
  const cols = 38,
    rows = 13
  for (const s of [-1, 1]) {
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const v = i / cols
        const { x, top, bottom, edge: lid } = orbital(s, v)
        const h = top + ((bottom - top) * j) / rows
        const [width, depth] = profile(h)
        const z = sample(x * scale, h, width, depth)
        const n = points.length / 3
        const bulge = lid * Math.sin((j * Math.PI) / rows)
        points.push(x * scale * 0.001, (565 - h) * scale * 0.001, (z - 0.32 - 0.63 * bulge) * 0.001)
        st.push(v, j / rows)
        region.push(x - (s > 0 ? 156 : -161), h - (s > 0 ? 565 : 566))
        if (i && j) ids.push(n - cols - 2, n - 1, n, n, n - cols - 1, n - cols - 2)
      }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(st, 2))
  g.setAttribute('region', new T.Float32BufferAttribute(region, 2))
  g.setIndex(ids)
  const eye = { value: new T.Vector2() },
    shield = { value: 0 },
    irisMotion = { value: new T.Vector3() }
  const material = new T.ShaderMaterial({
    uniforms: { gaze: eye, shield, irisMotion },
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader: `
     attribute vec2 region;varying vec2 locationPx,edges,viewFacing;
     void main(){
      vec4 eyePoint=modelViewMatrix*vec4(position,1.);
      vec3 toView=normalize(-eyePoint.xyz);
      viewFacing=vec2(dot(normalMatrix[0],toView),dot(normalMatrix[1],toView));
      locationPx=region;edges=uv;
      gl_Position=projectionMatrix*eyePoint;
     }`,
    fragmentShader: `
     varying vec2 locationPx,edges,viewFacing;
     uniform vec2 gaze;
     uniform float shield;
     uniform vec3 irisMotion;
     void main(){
       vec2 iris=(locationPx-gaze-viewFacing*vec2(3.1,-2.2))*vec2(.0293,.0296);
       float r=length(iris);
       float u=edges.x,v=edges.y;
       float aa=clamp(fwidth(r)*.48,.034,.165);
       float limbus=1.-smoothstep(.967-aa,1.016+aa,r);
       float b=atan(iris.y,iris.x+.00001);
       float threads=cos(102.*b+3.*sin(3.*b)+4.5*r)*.087+sin(53.*b+r*2.9)*.15+cos(81.*b-3.*r)*.13;
       float ring=.45+.245*iris.y+threads+.12*cos(21.*r+2.8*sin(9.*b));
       vec3 irisTone=mix(vec3(.094,.055,.059),vec3(.394,.219,.106),clamp(ring,0.,1.));
       irisTone*=.62+.33*sin(3.14*r);
       irisTone*=1.-.5*smoothstep(.718,.993,r);
       irisTone=mix(vec3(.041,.027,.038),irisTone,smoothstep(.365+irisMotion.z,.449+irisMotion.z,r));
       vec3 white=mix(vec3(.427,.253,.235),vec3(.615,.544,.533),smoothstep(.03,.33,u));
       white=mix(white,vec3(.335,.261,.248),smoothstep(.58,1.,u));
       vec3 c=mix(white,irisTone,limbus);
       float upper=irisMotion.x;
       float lower=1.-irisMotion.y;
       float aperture=clamp((v-upper)/max(.001,lower-upper),0.,1.);
       c*=.395+.564*smoothstep(.015,.73,aperture);
       c*=1.-.243*shield;
       // An overhead strip and two soft boxes reflect on the cornea.
       vec2 glint=locationPx+vec2(-6.1,8.8)+vec2(-1.,1.)*viewFacing*12.3-gaze*.38;
       vec2 softbox=abs(glint*vec2(.78,.94));
       float broad=1.-smoothstep(1.4,3.1+aa*12.,max(softbox.x,softbox.y));
       vec2 ghost=glint-vec2(8.,2.1);
       float gleam=.708*broad+.534*exp(-dot(ghost,ghost)*.16);
       c+=vec3(.86,.914,1.)*gleam;
       c+=vec3(.093,.128,.156)*exp(-28.*pow(abs(aperture-.255),2.))*(1.-smoothstep(.51,.81,u));
       float water=exp(-390.*pow(abs(aperture-.925),2.))*(.56+.22*sin(23.*u)+.19*cos(72.*u));
       c+=vec3(.115,.119,.125)*water*smoothstep(.08,.185,u)*(1.-smoothstep(.7,.93,u));
       float fade=smoothstep(.0,.067,v)*(1.-smoothstep(.957,1.,v))*smoothstep(.0,.085,u)*(1.-smoothstep(.868,1.,u));
       gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(2.2)),fade);
       #include <colorspace_fragment>
     }`,
  })
  const mesh = new T.Mesh(g, material)
  parent.add(mesh)
  return (t, look, cover, blink, emotion) => {
    const gaze = eye.value
    const flash = Math.tanh(4 * Math.sin(1.463 * t))
    gaze.set(
      look * 9.8 + 1.705 * flash + Math.sin(2.29 * t) * 0.91,
      1.12 * Math.sin(t * 1.07) + 0.85 * Math.cos(t * 3.4)
    )
    const relax = Math.max(0, emotion),
      focus = Math.max(0, -emotion)
    irisMotion.value.set(
      (0.058 + 0.073 * focus + 0.022 * relax) * (1 - blink) + 0.8 * blink,
      (0.039 + 0.058 * focus + 0.119 * relax) * (1 - blink) + 0.245 * blink,
      (cover ? 0.047 : 0) + 0.018 * Math.sin(0.91 * t)
    )
    shield.value = cover ? 1 : 0
    mesh.visible = blink < 0.86
  }
}
// Separate, tapered brow fibres. Reuse the same displacement fields used
// by the upper face so the strands follow a brow raise or contraction.
let browShape
function brows(parent, skin) {
  if (!browShape) {
    const g = new T.BufferGeometry(),
      xyz = [],
      uv = [],
      tri = []
    const pick = (k) => {
      const f = Math.sin(k * 123.456) * 83.718
      return f - Math.floor(f)
    }
    for (const s of [-1, 1])
      for (let i = 0; i < 122; i++) {
        const t = (i + pick(i * 8 + s)) / 122
        const root = 12.4 + 44 * t
        const base =
          502 - 26 * t - 16 * Math.sin(t * Math.PI) + 10.4 * Math.cos(t * 2.85) - 23 * pick(i + s * 634)
        const l = 3.2 + 3.6 * pick(i * 117) + 2.44 * Math.sin(Math.PI * t)
        const slope = 0.18 + Math.min(1, t * 3.45) * 0.83
        const lift = 25.6 * Math.exp(-t * 3.42) + 3.3 - 16.2 * t
        const amount = 0.047 + 0.061 * pick(i * 52 + 0.43)
        for (let k = 0; k <= 3; k++) {
          const u = k / 3
          const x = (root + l * u * slope) * s
          const py = base - lift * u - 6.7 * Math.sin(Math.PI * u)
          for (const side of [-1, 1]) {
            const h = py + (side * amount * (1 - u * 0.97)) / scale
            const id = xyz.length / 3
            xyz.push(
              x * 0.001,
              (565 - h) * scale * 0.001,
              eyeline(x / scale, h) - (0.00024 + 0.00051 * Math.sin(Math.PI * u))
            )
            uv.push(0.526, h, 0)
            if (k && side === 1) tri.push(id - 3, id - 2, id, id, id - 1, id - 3)
          }
        }
      }
    g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
    g.setAttribute('land', new T.Float32BufferAttribute(uv, 3))
    g.setIndex(tri)
    g.computeVertexNormals()
    sculpt(g)
    browShape = g
  }
  const m = new T.Mesh(browShape, new T.MeshBasicMaterial({ color: 0x2f1a16, side: T.DoubleSide }))
  m.morphTargetInfluences = skin.morphTargetInfluences
  parent.add(m)
}
export function face(parent) {
  geometry ??= construct()
  const mat = skinSurface()
  const skin = new T.Mesh(geometry, mat)
  skin.name = 'Haesol • face'
  parent.add(skin)
  brows(parent, skin)
  const shade = new T.MeshLambertMaterial({ map: mat.map, side: T.DoubleSide, emissive: 0x261212 })
  shade.userData.shut = { value: 0 }
  shade.onBeforeCompile = (shader) => {
    shader.uniforms.shut = shade.userData.shut
    shader.vertexShader =
      'varying vec3 lidPoint;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlidPoint=position;')
    shader.fragmentShader =
      'varying vec3 lidPoint;uniform float shut;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      float arch=abs(abs(lidPoint.x)-.032)*65.;
      float y=lidPoint.y+.0023-.0022*(abs(lidPoint.x)-.032)*65.;
      float crease=smoothstep(-.003,-.0018,y);
      float warm=1.-.16*arch;
      vec3 neutral=vec3(.417,.204,.139)*warm;
      float dim=1.-smoothstep(.123,.346,diffuseColor.r);
      diffuseColor.rgb=mix(diffuseColor.rgb,neutral,shut*crease*(.45+.55*dim));
    `
      )
  }
  const pupils = eyes(parent)
  const lids = [eyelid(parent, 1, shade), eyelid(parent, -1, shade)]
  return (t, covered, emotion = 0, look = 0, breath = 0, shut = 0) => {
    skin.morphTargetInfluences[2] = clamp(breath, 0, 1)
    mat.userData.expression.value.set(emotion, breath)
    skin.morphTargetInfluences[0] = clamp(-emotion, 0, 1)
    skin.morphTargetInfluences[1] = clamp(emotion, 0, 1)
    mat.userData.helmet.value = covered ? 1 : 0
    const blink = Math.max(
      shut,
      1 - Math.abs(((t + 1.03) % 4.77) - 2.97) / 0.137,
      1 - Math.abs((t % 7.294) - 5.49) / 0.101
    )
    shade.userData.shut.value = smooth(blink)
    pupils(t, look, covered, smooth(blink), emotion)
    for (const f of lids) f(smooth(blink), emotion)
  }
}
