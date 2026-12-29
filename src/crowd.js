import { streetCast } from './cast.js'
import { weather } from './weather.js'
import { callSite } from './story-stops.js'
import * as T from 'three'
import { crowdShapes } from './street-cast.js'
import { move, yieldTo } from './footpaths.js'
import { hash } from './world.js'
import { finish } from './sky.js'

const wardrobe = [
  0xf1ae65, 0x6376a1, 0x664b5d, 0x344161, 0x237572, 0xff7958, 0xf7e7db, 0x73b5cf, 0x9f4d6c, 0x7e7591,
  0xedb9c4, 0xb4aa99,
]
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
export function pedestrians(scene, list, pool) {
  const max = 184,
    people = streetCast(scene, list, pool),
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
  const groups = [],
    shapes = crowdShapes.take()
  for (let i = 0; i < 8; i++) {
    const geo = shapes[i]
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
    const dt = t - last
    last = t
    const car = game.activeCar
    const radius = [74, 111, 155][quality],
      near = [13, 22, 32][quality]
    for (const m of groups) m.count = 0
    shade.count = 0
    const greeting = people.start(game, dt)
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
      if (
        !(a.person && people.greeting(a, game, ds)) &&
        (ds < 30 || (game.walk && Math.abs(a.x - car.x) < 5 && Math.abs(a.z - car.z) < 5))
      )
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
      // Leave a clear line of sight around a free-roam conversation.
      if (greeting && !a.person && dist < 4.2) continue
      if (fade <= 0) continue
      const style = a.style === 2 && weather.value.y < 0.05 ? a.id % 2 : a.style
      const m = groups[style + (ds < near * near ? 4 : 0)]
      if (m.count >= max) continue
      if (!a.person || !people.draw(a, game, t, dt, dist, fade)) {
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
      }
      if (shade.count < max && fade > 0.32) {
        temp.position.set(a.x, a.y + 0.017, a.z)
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
    people.end()
    shade.instanceMatrix.needsUpdate = true
  }
}
