import { weather } from './weather.js'
import { callSite } from './story-stops.js'
import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { population, move, yieldTo } from './footpaths.js'
import { hash } from './world.js'
import { finish } from './sky.js'

// A shared, hand-built articulated figure. Joint tags let the vertex shader pose
// all commuters in one draw per outfit regardless of how many are in view.
const jacket = 0xfefefe,
  pants = 0x35304a,
  sole = 0xeee7e1,
  ink = 0x211c30,
  steel = 0x718596
const wardrobe = [
  0xf1ae65, 0x6376a1, 0x664b5d, 0x344161, 0x237572, 0xff7958, 0xf7e7db, 0x73b5cf, 0x9f4d6c, 0x7e7591,
  0xedb9c4, 0xb4aa99,
]
function human(style, detail) {
  const parts = [],
    body = new T.Object3D()
  const ball = new T.SphereGeometry(1, detail ? 10 : 6, detail ? 7 : 4)
  const box = new T.BoxGeometry(),
    n = detail ? 10 : 6
  function piece(base, x, y, z, w, h, d, tint, rig, ax = 0, az = 0) {
    const g = base.index ? base.toNonIndexed() : base.clone()
    g.deleteAttribute('uv')
    body.position.set(x, y, z)
    body.rotation.set(ax, 0, az)
    body.scale.set(w, h, d)
    body.updateMatrix()
    g.applyMatrix4(body.matrix)
    const surface = new Float32Array(g.attributes.position.count * 4)
    for (let i = 0; i < surface.length; i += 4) {
      surface[i] = (tint >>> 16) / 255
      surface[i + 1] = ((tint >>> 8) & 255) / 255
      surface[i + 2] = (tint & 255) / 255
      surface[i + 3] = rig
    }
    g.setAttribute('surface', new T.BufferAttribute(surface, 4))
    parts.push(g)
  }
  function tube(x, y, z, w, h, d, top, c, a, rx = 0, rz = 0) {
    piece(new T.CylinderGeometry(top, 1, 1, n), x, y, z, w, h, d, c, a, rx, rz)
  }
  const backpack = style === 0,
    coffee = style === 1,
    umbrella = style === 2,
    phone = style === 3
  const coat = style === 1 || style === 3
  const hair = [0x302438, 0x3a2730, 0x271b27, 0x603b38][style]
  const skin = [0xe9ab84, 0xcc886e, 0xeeb891, 0xf5c5a3][style]
  const trouser = style === 0 ? 0x374469 : style === 1 ? 0x26243b : style === 2 ? 0x3f3849 : 0x57485c
  tube(0, 0.928, 0.012, 0.18, 0.173, 0.128, 0.94, trouser, 0)
  tube(0, 1.15, 0, 0.16, 0.468, 0.122, 1.235, jacket, 0)
  piece(ball, 0, 1.362, 0, 0.229, 0.105, 0.137, jacket, 0)
  if (coat) tube(0, 0.933, 0.014, 0.223, 0.309, 0.174, 0.83, jacket, 0)
  tube(0, 1.457, 0, 0.065, 0.188, 0.061, 0.93, skin, 0)

  // Elliptical sections with a narrow chin and a forward jaw. Only the closest
  // instance batch needs the separate eyelids, bridge, ear and cheek detail.
  const small = new T.SphereGeometry(1, 6, 4)
  if (detail) {
    const profile = [
      [1.474, 0.008, -0.062, 0.014],
      [1.484, 0.042, -0.057, 0.047],
      [1.507, 0.066, -0.034, 0.074],
      [1.539, 0.082, -0.017, 0.094],
      [1.571, 0.094, -0.009, 0.104],
      [1.608, 0.092, -0.006, 0.104],
      [1.651, 0.094, -0.004, 0.106],
      [1.688, 0.084, 0.004, 0.096],
      [1.712, 0.061, 0.004, 0.069],
      [1.728, 0.004, 0.004, 0.004],
    ]
    const head = new T.SphereGeometry(1, 16, profile.length - 1)
    const v = head.attributes.position
    for (let k = 0; k < v.count; k++) {
      const [y, w, d, r] = profile.at(-1 - Math.floor(k / 17))
      const a = ((k % 17) * Math.PI) / 8
      const zz = Math.sin(a)
      v.setXYZ(k, -w * Math.cos(a), y, d + r * zz - (zz < 0 ? 0.007 * Math.sin(a * 2) ** 2 : 0))
    }
    head.computeVertexNormals()
    piece(head, 0, 0, 0, 1, 1, 1, skin, 6)
    piece(small, 0, 1.565, -0.112, 0.012, 0.029, 0.012, skin, 6, 0.19)
    piece(small, 0, 1.548, -0.121, 0.015, 0.009, 0.011, skin, 6)
    piece(small, 0, 1.523, -0.111, 0.023, 0.005, 0.005, 0x9e484a, 6)
    piece(small, 0, 1.516, -0.109, 0.016, 0.004, 0.004, 0xce826d, 6)
  } else piece(ball, 0, 1.603, -0.012, 0.097, 0.133, 0.111, skin, 6)
  piece(ball, 0, 1.672, 0.005, 0.106, 0.083, 0.121, hair, 6)
  piece(ball, 0, 1.613, 0.055, 0.103, 0.111, 0.075, hair, 6)
  if (phone) piece(ball, 0, 1.686, 0.12, 0.065, 0.069, 0.063, hair, 6)
  if (coffee) piece(ball, 0, 1.554, 0.089, 0.109, 0.145, 0.065, hair, 6, -0.19)
  if (detail) {
    const part = phone || umbrella ? 1 : -1
    piece(ball, part * 0.039, 1.678, -0.084, 0.082, 0.033, 0.04, hair, 6, 0.08, -part * 0.46)
    piece(ball, -part * 0.054, 1.665, -0.078, 0.059, 0.031, 0.037, hair, 6, 0.24, part * 0.65)
    for (const side of [-1, 1]) {
      piece(small, side * 0.095, 1.569, -0.002, 0.017, 0.026, 0.014, skin, 6)
      piece(small, side * 0.095, 1.61, -0.023, 0.009, 0.047, 0.031, hair, 6, -0.24)
      piece(small, side * 0.034, 1.583, -0.107, 0.017, 0.006, 0.004, 0xf1dfcf, 6)
      piece(small, side * 0.034, 1.583, -0.111, 0.006, 0.006, 0.003, ink, 6)
      piece(small, side * 0.034, 1.589, -0.108, 0.019, 0.0027, 0.003, hair, 6, 0, side * 0.04)
      piece(small, side * 0.036, 1.606, -0.107, 0.022, 0.004, 0.004, hair, 6, 0, -side * 0.11)
      if (phone) {
        piece(box, side * 0.036, 1.583, -0.117, 0.058, 0.036, 0.008, 0x423752, 6)
        piece(box, side * 0.036, 1.583, -0.122, 0.048, 0.024, 0.004, 0x726877, 6)
        piece(box, side * 0.076, 1.588, -0.064, 0.008, 0.007, 0.11, ink, 6)
        if (side > 0) piece(box, 0, 1.584, -0.116, 0.023, 0.006, 0.006, ink, 6)
      }
      if (coat) {
        piece(box, side * 0.051, 1.322, -0.126, 0.043, 0.21, 0.019, 0xdfd6d0, 0, 0, -side * 0.393)
        piece(box, side * 0.118, 1.072, -0.091, 0.074, 0.018, 0.016, ink, 0, 0, side * 0.38)
      }
    }
    if (coat) {
      piece(box, 0, 1.349, -0.133, 0.027, 0.102, 0.011, 0x3e4355, 0)
      for (const y of [1.018, 1.103, 1.188]) piece(small, 0.015, y, -0.13, 0.008, 0.008, 0.005, steel, 0)
    }
    piece(box, 0, 1.156, -0.131, 0.012, 0.419, 0.014, ink, 0)
    if (!coat) {
      tube(0, 1.432, 0, 0.118, 0.065, 0.111, 1.01, ink, 0)
      piece(box, -0.083, 1.296, -0.121, 0.06, 0.025, 0.011, sole, 0)
    }
  }
  if (backpack) {
    piece(ball, 0, 1.183, 0.182, 0.166, 0.228, 0.114, 0x343850, 0)
    if (detail) {
      piece(box, 0, 1.132, 0.269, 0.244, 0.166, 0.057, 0x493e55, 0)
      piece(box, 0, 1.177, 0.301, 0.129, 0.024, 0.012, 0xf4a95a, 0)
      for (const s of [-1, 1])
        piece(box, s * 0.137, 1.285, -0.104, 0.047, 0.31, 0.053, ink, 0, 0.07, s * 0.075)
    }
  }
  for (const s of [-1, 1]) {
    const x = 0.092 * s
    tube(x, 0.715, 0, 0.084, 0.445, 0.086, 1.118, trouser, s)
    tube(x, 0.314, 0.006, 0.063, 0.449, 0.071, 1.264, trouser, s * 2)
    piece(ball, x, 0.082, -0.051, 0.084, 0.079, 0.153, style === 0 ? 0xebe6de : ink, s * 3)
    if (detail) {
      piece(box, x, 0.035, -0.045, 0.144, 0.042, 0.261, sole, s * 3)
      piece(ball, x, 0.506, 0.003, 0.078, 0.084, 0.084, trouser, s)
      tube(x, 0.136, 0.005, 0.065, 0.049, 0.074, 1, ink, s * 2)
    }
    const arm = 0.221 * s
    tube(arm, 1.231, 0, 0.066, 0.343, 0.071, 1.16, jacket, s * 4, 0, s * -0.078)
    piece(ball, s * 0.211, 1.359, 0, 0.085, 0.079, 0.082, jacket, s * 4)
    if (s === 1 && (coffee || phone || umbrella)) {
      const up = phone ? 0.155 : umbrella ? 0.1 : 0.037
      const angle = Math.atan2(0.269, -up)
      tube(0.231, 1.087 + up * 0.5, -0.124, 0.058, Math.hypot(up, 0.27), 0.06, 1.104, jacket, 0, angle)
      piece(ball, 0.225, 1.087 + up, -0.286, 0.05, 0.069, 0.061, skin, 0)
      if (phone) {
        piece(box, 0.191, 1.29, -0.325, 0.079, 0.155, 0.019, ink, 0, -0.53)
        if (detail) piece(box, 0.191, 1.296, -0.315, 0.067, 0.143, 0.012, 0x83ebfa, 0, -0.53)
      } else if (coffee) {
        tube(0.187, 1.157, -0.302, 0.039, 0.154, 0.039, 1.256, 0xf6e8d1, 0)
        tube(0.187, 1.239, -0.302, 0.051, 0.018, 0.051, 1, ink, 0)
        if (detail) tube(0.187, 1.169, -0.302, 0.045, 0.055, 0.045, 1.077, 0xb26949, 0)
      } else {
        tube(0.227, 1.567, -0.19, 0.012, 1.029, 0.012, 1, steel, 0, 0.209)
        tube(0.227, 1.127, -0.288, 0.025, 0.138, 0.025, 1, ink, 0, 0.209)

        // Eight stitched gores with a scalloped edge. A thin open annulus
        // around the rim keeps the underside hollow when seen at eye level.
        const steps = detail ? 48 : 16,
          bands = detail ? 6 : 3
        const canopy = new T.SphereGeometry(1, steps, bands, 0, Math.PI * 2, 0, Math.PI * 0.5)
        const cv = canopy.attributes.position
        for (let i = 0; i < cv.count; i++) {
          const a = ((i % (steps + 1)) / steps) * Math.PI * 2
          const u = Math.floor(i / (steps + 1)) / bands
          const rib = 1 - Math.cos(a * 8)
          const radius = u * (1 - 0.024 * rib)
          cv.setXYZ(i, -Math.cos(a) * radius, 1 - u * u + 0.085 * rib * u, Math.sin(a) * radius)
        }
        canopy.computeVertexNormals()
        piece(canopy, 0.185, 1.85, -0.048, 0.585, 0.226, 0.59, jacket, 0, -0.052)
        const inside = canopy.clone()
        for (let i = 0; i < inside.index.count; i += 3) {
          const a = inside.index.getX(i)
          inside.index.setX(i, inside.index.getX(i + 1))
          inside.index.setX(i + 1, a)
        }
        inside.computeVertexNormals()
        piece(inside, 0.185, 1.849, -0.048, 0.585, 0.226, 0.59, ink, 0, -0.052)
        if (detail) tube(0.183, 2.075, -0.066, 0.022, 0.059, 0.023, 0.72, ink, 0)
      }
    } else {
      tube(s * 0.235, 0.948, -0.026, 0.056, 0.27, 0.057, 1.18, jacket, s * 5, 0.199)
      piece(ball, s * 0.235, 0.766, -0.068, 0.048, 0.074, 0.047, skin, s * 5)
      if (detail) tube(s * 0.235, 0.831, -0.05, 0.058, 0.044, 0.057, 1, ink, s * 5, 0.199)
    }
  }
  return mergeGeometries(parts)
}
const vertexShader = `
 attribute vec4 surface;
 attribute vec4 stride;
 attribute vec3 jacket;
 varying vec3 P,N,tone;
 varying float fade;
 mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   vec3 p=position,n=normal;
   float rig=abs(surface.w),side=sign(surface.w);
   float phase=stride.x,amp=stride.y;
   float step1=sin(phase)*side*amp;
   float lift=max(0.,cos(phase)*side)*amp;
   float swing=step1*.396+.117*lift;
   if(rig>.5&&rig<3.5){
      float knee=-lift*.616;
      if(rig>2.5){
        mat2 toe=spin(-.77*swing-knee-.209*lift);
        p.yz=toe*(p.yz-vec2(.104,0.))+vec2(.104,0.);
        n.yz=toe*n.yz;
      }
      if(rig>1.5){
        mat2 bend=spin(knee);
        p.yz=bend*(p.yz-vec2(.512,0.))+vec2(.512,0.);
        n.yz=bend*n.yz;
      }
      mat2 hip=spin(swing);
      p.yz=hip*(p.yz-vec2(.923,0.))+vec2(.923,0.);
      n.yz=hip*n.yz;
   }else if(rig>3.5&&rig<5.5){
      mat2 arm=spin(-step1*.356+.031);
      p.yz=arm*(p.yz-vec2(1.361,0.))+vec2(1.361,0.);
      n.yz=arm*n.yz;
   }else if(rig>5.5){
      mat2 nod=spin(stride.z+.022*amp*sin(phase*2.));
      mat2 turn=spin(.22*cos(phase*.52)*(1.-amp));
      p.yz=nod*(p.yz-vec2(1.458,0.))+vec2(1.458,0.);
      p.xz=turn*p.xz;
      n.yz=nod*n.yz;
      n.xz=turn*n.xz;
   }
   p.y-=.049*step1*step1;
   p.x+=.018*amp*cos(phase)*smoothstep(.19,1.287,p.y);
   vec4 world=instanceMatrix*vec4(p,1.);
   P=world.xyz;N=mat3(instanceMatrix)*n;
   tone=surface.x>.995?jacket:surface.rgb;
   fade=stride.w;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`
const fragmentShader =
  `
 varying vec3 P,N,tone;
 varying float fade;
 void main(){
    if(fade<.999&&fract(dot(floor(gl_FragCoord.xy),vec2(.5863,.2371)))>fade)discard;
    vec3 n=normalize(N),v=normalize(cameraPosition-P);
    float glow=pow(1.-max(0.,dot(n,v)),3.);
    float sun=max(0.,dot(n,normalize(vec3(-.33,.46,-.81))));
    vec3 col=tone*(vec3(.724,.739,.913)+.106*n.y+sun*vec3(.47,.31,.16));
    col+=vec3(.097,.063,.091)*glow+vec3(.29,.124,.042)*glow*sun;
    col=mix(col,vec3(.864,.571,.656),smoothstep(76.,321.,distance(P,cameraPosition)));
 ` + finish

const shadow = new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `
 varying vec2 q;
 void main(){q=position.xy;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader: `
 varying vec2 q;
 void main(){
  float d=length(q);
  gl_FragColor=vec4(.006,.004,.014,.68*(1.-smoothstep(.093,.486,d)));
  #include <colorspace_fragment>
 }`,
})
export function pedestrians(scene) {
  const max = 184,
    list = population(),
    temp = new T.Object3D()
  const paint = new T.ShaderMaterial({ vertexShader, fragmentShader })
  function instances(geom, mat) {
    const m = new T.InstancedMesh(geom, mat, max)
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    m.frustumCulled = false
    scene.add(m)
    return m
  }
  const shade = instances(new T.PlaneGeometry(), shadow)
  const groups = []
  for (let i = 0; i < 8; i++) {
    const geo = human(i % 4, i >= 4)
    geo.setAttribute('stride', new T.InstancedBufferAttribute(new Float32Array(max * 4), 4))
    geo.setAttribute('jacket', new T.InstancedBufferAttribute(new Float32Array(max * 3), 3))
    groups.push(instances(geo, paint))
  }
  for (const a of list) {
    a.c = new T.Color(wardrobe[Math.floor(hash(a.id + 131) * wardrobe.length)]).convertLinearToSRGB()
    if (a.fixed !== undefined && a.style === 2) a.style = 1
  }
  let last = 0
  return (game, t, quality) => {
    const stamp = t,
      dt = Math.min(0.1, t - last)
    last = t
    const car = game.activeCar
    const radius = [74, 111, 155][quality],
      near = [13, 22, 32][quality]
    for (const m of groups) m.count = 0
    shade.count = 0
    for (const a of list) {
      if (Math.abs(a.homeZ - game.z) > radius + 19 || Math.abs(a.homeX - game.x) > radius + 19) continue
      move(a, t)
      const dx = a.x - game.x,
        dz = a.z - game.z,
        ds = dx * dx + dz * dz
      if (ds > radius * radius) continue
      if (
        game.echo?.phase === 'call' &&
        Math.abs(a.z - callSite.z) < 4 &&
        Math.abs(a.x - callSite.x) < 2.75
      )
        continue
      if (ds < 30 || (game.walk && Math.abs(a.x - car.x) < 5 && Math.abs(a.z - car.z) < 5))
        yieldTo(a, t, dt, game, car)
      const dist = Math.sqrt(ds)
      let fade = Math.min(1, (radius - dist) * 0.08)
      if (dist < 1.19 && game.walk) fade = Math.min(fade, Math.max(0, (dist - 0.46) * 1.43))
      const u = a.x - car.x,
        v = a.z - car.z
      if (Math.abs(u) < 4 && Math.abs(v) < 4) {
        const s = Math.sin(car.a),
          c = Math.cos(car.a)
        fade = Math.min(
          fade,
          Math.max(Math.abs(u * c + v * s) - 0.96, Math.abs(u * s - v * c) - 2.385) * 2.21
        )
      }
      if (fade <= 0) continue
      const style = a.style === 2 && weather.value.y < 0.05 ? a.id % 2 : a.style
      const m = groups[style + (ds < near * near ? 4 : 0)]
      if (m.count >= max) continue
      const i = m.count++,
        g = m.geometry.attributes
      temp.position.set(a.x, a.y, a.z)
      temp.scale.setScalar(a.size)
      temp.rotation.set(0, -a.a, 0)
      temp.updateMatrix()
      m.setMatrixAt(i, temp.matrix)
      const idle = a.fixed !== undefined
      const nod = (a.style === 3 ? -0.382 : -0.022) + 0.052 * Math.sin(t * 1.57 + a.id)
      g.stride.setXYZW(i, idle ? t * 1.61 + a.id : a.phase, a.amp, nod, fade)
      g.jacket.setXYZ(i, a.c.r, a.c.g, a.c.b)
      if (shade.count < max && fade > 0.32) {
        temp.position.y += 0.017
        temp.scale.set(1.02, 1.53, 1)
        temp.rotation.set(-Math.PI / 2, 0, 0)
        temp.updateMatrix()
        shade.setMatrixAt(shade.count++, temp.matrix)
      }
    }
    for (const m of groups) {
      m.visible = m.count > 0
      if (!m.visible) continue
      m.instanceMatrix.needsUpdate = true
      m.geometry.attributes.stride.needsUpdate = true
      m.geometry.attributes.jacket.needsUpdate = true
    }
    shade.instanceMatrix.needsUpdate = true
  }
}
