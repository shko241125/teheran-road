// A single environment state drives fog, reflected sky, buildings and traffic.
import * as T from 'three'
import { clamp } from './sim.js'
import { hallPoint, steelAngle, shear } from './steel-plan.js'
export const night = { value: 0 }
export const weather = { value: new T.Vector4(0, 0, 0, 0) }
export const letterLights = { value: new T.Vector3() }
export const feeder = { value: new T.Vector3(0, 1, 1) }
export const timeNames = ['이야기', '노을', '저녁', '심야']
export const rainNames = ['이야기', '그침', '이슬비', '소나기']
export function climate(g) {
  const echo = !!g.echo,
    alley = !!g.rescue
  const time = [echo ? 1 : alley ? 0.59 : 0, 0, 0.59, 1][g.lighting] ?? 0
  const rain = [echo ? 0.18 : alley ? 0.47 : 0, 0, 0.41, 0.94][g.precip] ?? 0
  return { time, rain }
}
export function updateEnvironment(g, t, dt, motion) {
  const { time, rain } = climate(g)
  const p = g.stage === 8 && g.paper
  if (p) letterLights.value.set(1 + p.hits, p.choice, motion ? p.elapsed : 0)
  else letterLights.value.set(0, 0, 0)
  night.value = time
  const v = g.walk ? 0 : g.s[3]
  weather.value.set(motion ? t : 0, rain, Math.sin(g.a) * v, -Math.cos(g.a) * v)
  const f = feeder.value,
    e = g.echo
  if (!e) {
    f.set(0, 1, 1)
    return
  }
  if (!f.x) f.set(1, 0, 0)
  const step = motion ? dt * 1.6 : 1
  for (const [key, k] of [
    ['station', 'y'],
    ['shuttle', 'z'],
  ]) {
    const on = e.both || e.primary === key
    f[k] = on ? clamp(f[k] + step, 0, 1) : 0
  }
}
export const airShader = `
 uniform float night;
 vec3 twilight(vec3 d){
   return mix(vec3(.135,.192,.335),vec3(.038,.074,.185),smoothstep(-.025,.32,d.y));
 }
`

// Render world-locked streaks in the main view only. The periodic volume
// slides across the camera with no spawn/despawn cost. Near rain is streaked
// according to the relative velocity of the camera and wind.
export function drizzle(scene) {
  const count = 9900
  const positions = new Float32Array(count * 6)
  let seed = 44
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  for (let i = 0; i < count; i++) {
    const x = rand(),
      y = rand(),
      z = rand(),
      k = i * 6
    positions[k] = positions[k + 3] = x
    positions[k + 1] = positions[k + 4] = y
    positions[k + 2] = z
    positions[k + 5] = 1 + z
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.BufferAttribute(positions, 3))
  const material = new T.ShaderMaterial({
    uniforms: {
      weather,
      night,
      entrance: { value: new T.Vector4(...hallPoint(0, 0), Math.sin(steelAngle), Math.cos(steelAngle)) },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
     uniform vec4 weather,entrance;
     varying float strength;
     void main(){
       float top=step(1.,position.z);
       float drift=position.y*2.1-1.05;
       float now=weather.x;
       vec3 seed=vec3(position.x,position.y,fract(position.z));
       vec3 size=vec3(45.,18.,55.);
       vec3 v=vec3(-1.85+drift,-12.4-6.1*seed.x,.85);
       vec3 delta=mod(seed*size+now*v-cameraPosition+.5*size,size)-.5*size;
       vec3 w=cameraPosition+delta;
       vec3 streak=(v-vec3(weather.z,0.,weather.w))*(.009+seed.y*.012);
       vec3 pos=w-top*streak;
       float r=length(delta);
       float fade=smoothstep(.25,2.9,r)*(1.-smoothstep(8.,24.,r));
       strength=fade*smoothstep(.07,.3,w.y)*(.18+seed.y*.14)*(1.-top*.84);
       vec2 q=w.xz-entrance.xy;
       float z=dot(q,vec2(-entrance.w,entrance.z));
       float x=dot(q,entrance.zw);
       if((z>=0.&&z<28.&&abs(x+z*${shear.toFixed(7)})<12.&&w.y<22.8)
          || (z<0.&&z>-4.22&&abs(x)<12.1&&w.y<4.72))strength=0.;
       gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
     }`,
    fragmentShader: `
    uniform float night;
    varying float strength;
    void main(){
      gl_FragColor=vec4(mix(vec3(.68,.73,.9),vec3(.33,.62,.94),night),strength);
      #include <colorspace_fragment>
    }`,
  })
  const drops = new T.LineSegments(geo, material)
  drops.frustumCulled = false
  drops.renderOrder = 20
  scene.add(drops)
  return (live, level) => {
    const r = weather.value.y
    drops.visible = !!(live && r > 0 && weather.value.x > 0)
    if (drops.visible)
      geo.setDrawRange(0, Math.floor(count * r * (level === 2 ? 1 : level === 1 ? 0.74 : 0.4)) * 2)
  }
}
