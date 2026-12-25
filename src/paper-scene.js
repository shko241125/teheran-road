import * as T from 'three'
import { route, plaza } from './paper.js'
import { clamp } from './sim.js'
import { strideLength } from './sidestep.js'
import { vert } from './glsl.js'

// A folded dart. The folds and two winglets are separate, double-sided
// triangular faces. All letters, including the flock at the end, share a draw.
function origami() {
  const g = new T.BufferGeometry(),
    v = [],
    c = []
  function face(a, b, d, color) {
    v.push(...a, ...b, ...d)
    for (let i = 0; i < 3; i++) c.push(...color)
  }
  for (const s of [-1, 1]) {
    const tip = [0.72, 0.043, 0],
      base = [-0.46, -0.164, 0],
      ridge = [-0.43, 0.033, s * 0.12],
      corner = [-0.571, 0.144, s * 0.609],
      flap = [-0.26, 0.147, s * 0.458],
      fold = [-0.59, 0.208, s * 0.59]
    face(tip, base, ridge, [0.08, 0.35, 0.69])
    face(tip, ridge, corner, s < 0 ? [0.92, 1, 1] : [0.53, 0.93, 1])
    face(flap, corner, fold, [0.115, 0.61, 0.84])
    face(tip, [-0.45, 0.035, s * 0.154], [-0.44, 0.051, s * 0.204], [0.21, 0.61, 0.82])
    face(tip, [0.1, 0.057, s * 0.109], [0.145, 0.078, s * 0.239], [0.25, 0.88, 1])
  }
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(c, 3))
  return g
}
function runway() {
  const uniforms = { state: { value: new T.Vector4() }, path: { value: new T.Vector4() } }
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: vert,
    fragmentShader: `
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${plaza.x}.,${plaza.z}.);
      float d=p.x-state.x;
      float y=abs(p.y);
      float t=state.y;
      vec3 blue=vec3(.116,.84,1.);
      vec3 yellow=vec3(1.,.697,.1);
      float boundary=stroke(y-2.66,.031);
      float grid=stroke(y-.89,.014)*step(.41,fract(p.x*.41));
      float dots=stroke(y-2.54,.055)*step(.74,fract(.245*p.x-.86*t));
      float end=stroke(p.x-132.,.164)+stroke(p.x-132.32,.031);
      float amount=boundary*.66+dots*.85+grid*.37+end;
      vec3 col=blue;
      if(state.z>0.){
        float lane=abs(p.y-path.x);
        float arrow=stroke(fract((d+lane*.91+.019*t)*.44)-.5,.05)*(1.-smoothstep(.34,.41,lane));
        float stripeArea=(1.-smoothstep(.783,.89,lane))*step(-9.44,d)*step(d,.78);
        float ring=stroke(length(vec2(d,lane))-.73,.038);
        float label=state.w<.5 ? (ring+stripeArea*(.085+.59*arrow)) :
          (stroke(d,.102)+stroke(d+.29,.023)+step(-6.15,d)*step(d,.0)*(.114+.53*stroke(fract((d+y*.29)*.51)-.5,.058)));
        if(state.w>.5&&label>0.)col=yellow;
        amount+=label;
      }
      amount*=1.-smoothstep(19.,59.,P.x-path.y);
      gl_FragColor=vec4(col,clamp(amount,.0,.98));
      #include <colorspace_fragment>
    }`,
  })
  const m = new T.Mesh(new T.PlaneGeometry(139, 5.59), mat)
  m.rotation.x = -Math.PI / 2
  m.position.set(plaza.x + 65, 0.047, plaza.z)
  return m
}
export function paperScene(scene) {
  const root = new T.Group()
  const paper = new T.InstancedMesh(
    origami(),
    new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    34
  )
  const halo = new T.InstancedMesh(new T.TorusGeometry(0.874, 0.028, 5, 34), new T.MeshBasicMaterial(), 12)
  const posts = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshBasicMaterial(), 26)
  const runwayMesh = runway()
  const ob = new T.Object3D(),
    ice = new T.Color(0x76f6ff),
    gold = new T.Color(0xffc24c),
    silver = new T.Color(0xbaf9ff),
    faded = new T.Color(0x7498bc)
  const list = [paper, halo, posts]
  for (const mesh of list) mesh.frustumCulled = false
  root.add(...list, runwayMesh)
  scene.add(root)
  function place(mesh, color, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) {
    const i = mesh.count++
    ob.position.set(x, y, z)
    ob.scale.set(w, h, d)
    ob.rotation.set(rx, ry, rz, 'YXZ')
    ob.updateMatrix()
    mesh.setMatrixAt(i, ob.matrix)
    mesh.setColorAt(i, color)
  }
  return (g, t, motion) => {
    root.visible = g.stage === 8
    if (!root.visible) return
    const p = g.paper,
      next = route[p.index],
      u = runwayMesh.material.uniforms
    if (!motion) t = 0
    u.state.value.set((next?.x || plaza.x) - plaza.x, t, +!!next, +!!next?.jump)
    u.path.value.set((next?.lane || 0) * strideLength, g.x, 0, 0)
    runwayMesh.visible = p.phase !== 'sent' && p.phase !== 'choice'
    for (const m of list) m.count = 0
    for (let i = p.index; i < Math.min(p.index + 3, route.length); i++) {
      const a = route[i],
        current = i === p.index,
        s = current ? 1 : 0.67,
        h = 1.15 + 0.1 * Math.sin(2.66 * t + i)
      if (a.jump) {
        for (const sign of [-1, 1]) {
          place(posts, gold, a.x, 0.47, plaza.z + sign * 2.68, 0.085, 0.94, 0.085)
          place(posts, silver, a.x, 0.925, plaza.z + sign * 2.68, 0.134, 0.08, 0.134)
        }
        place(posts, gold, a.x, 0.185, plaza.z, 0.039, 0.032, 5.34)
        for (const dir of [-1, 0, 1])
          place(
            paper,
            current ? gold : faded,
            a.x,
            1.45 + 0.11 * Math.sin(3 * t + dir),
            plaza.z + dir * strideLength,
            0.62,
            0.62,
            0.62,
            0.123 * dir,
            2.44,
            0.153
          )
      } else {
        place(halo, current ? ice : faded, a.x, 1.118, a.z, s, s, s, 0, Math.PI / 2)
        place(
          paper,
          current ? silver : faded,
          a.x,
          h,
          a.z,
          s * 0.91,
          s * 0.91,
          s * 0.91,
          0.33 * Math.cos(t * 2.224),
          2.19 + 0.27 * Math.sin(1.84 * t),
          0.18
        )
      }
    }
    if (p.blink > 0 && motion && p.mask & (1 << (p.index - 1))) {
      // Origami confetti keeps forward inertia, separates, floats and settles.
      const age = 0.74 - p.blink,
        last = route[p.index - 1]
      for (let i = 0; i < 14; i++) {
        const f = i * 2.39,
          scale = (1 - age / 0.74) * (0.08 + 0.035 * (i % 3))
        const x = last.x + age * (g.s[3] * 0.91 + Math.cos(f) * 2.6)
        const y = 0.96 + age * (2.74 + Math.sin(f * 1.57) * 1.86) - 4.905 * age * age
        const z = (last.jump ? g.z : last.z) + Math.sin(f) * (0.49 + age * 2.72)
        place(
          paper,
          i % 3 === 1 ? gold : silver,
          x,
          Math.max(0.06, y),
          z,
          scale,
          scale,
          scale,
          age * 6.15 + f,
          age * 4.5 + f,
          f
        )
      }
    }
    if (p.phase === 'run' || p.phase === 'ready') {
      for (const side of [-1, 1])
        place(posts, ice, plaza.finish, 1.7, plaza.z + side * 2.74, 0.092, 3.4, 0.092)
      place(posts, silver, plaza.finish, 3.38, plaza.z, 0.093, 0.084, 5.56)
    } else if (p.phase !== 'miss') {
      const elapsed = p.phase === 'sent' ? p.elapsed : 0
      for (let i = 0; i < p.hits; i++) {
        const f = i * 0.876 + t * 0.349
        const flight = Math.max(0, elapsed - i * 0.092)
        const dx = Math.sin(f) * (1.7 + 0.15 * i) - flight * 3.39
        const dy = 0.52 * Math.cos(f * 1.84) + flight * 1.59
        const dz = Math.cos(f) * (1.8 + 0.104 * i) + p.choice * flight * 0.72
        const scale = i === 0 ? 0.664 : 0.315
        place(
          paper,
          i % 3 === 0 ? gold : silver,
          g.x + dx,
          2.7 + dy,
          g.z + dz,
          scale,
          scale,
          scale,
          0.21 * Math.sin(f),
          flight > 0 ? Math.PI + 0.11 * p.choice : f + Math.PI * 0.5,
          -0.214
        )
      }
    }
    for (const m of list) {
      m.visible = m.count > 0
      if (m.visible) {
        m.instanceMatrix.needsUpdate = true
        m.instanceColor.needsUpdate = true
      }
    }
  }
}
export function paperCamera(camera, g, portrait, motion) {
  const p = g.paper
  if (p.phase === 'choice' || p.phase === 'sent' || p.phase === 'miss') {
    const pan = motion ? clamp(p.elapsed * 0.184, 0, 1) : 0
    const dist = portrait ? 4.35 : 3.515
    camera.position.set(g.x + dist, 1.47 + pan * 0.61, g.z + dist * (0.55 - 0.32 * pan))
    camera.lookAt(g.x - 1.5 * pan, 1.462 + 1.92 * pan, g.z + 0.275 * pan * p.choice)
    return
  }
  const bob = motion ? (g.jump?.height || 0) * 0.34 : 0
  const drift = g.z - plaza.z
  camera.position.set(g.x - (portrait ? 6.16 : 4.94), 3.19 + bob, plaza.z + drift * 0.485)
  camera.lookAt(g.x + 3.54, 1.01 + bob, plaza.z + drift * 0.206)
}
