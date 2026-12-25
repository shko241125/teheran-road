import * as T from 'three'
import { axles } from './running-gear.js'
import { weather, night } from './weather.js'

// Store just the birth point, launch velocity and a seed for each drop.
// All later motion is evaluated by the GPU in world space.
function pool(scene) {
  const size = 1536,
    geometry = new T.BufferGeometry()
  const source = new T.BufferAttribute(new Float32Array(size * 3), 3).setUsage(T.DynamicDrawUsage)
  const launch = new T.BufferAttribute(new Float32Array(size * 4), 4).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position', source)
  geometry.setAttribute('launch', launch)
  const height = { value: 1 },
    stop = { value: 0 }
  const obj = new T.Points(
    geometry,
    new T.ShaderMaterial({
      uniforms: { weather, night, height, stop },
      transparent: true,
      depthWrite: false,
      vertexShader: `
      uniform vec4 weather;
      uniform float height,night,stop;
      attribute vec4 launch;
      varying vec4 tint;
      varying float mist;
      void main(){
        float age=max(0.,weather.x-position.y);
        float seed=abs(launch.w);
        mist=step(0.,launch.w);
        float life=mix(.48,.68,mist)*(.74+.26*seed);
        float glide=(1.-exp(-age*3.8))*.26316;
        float h=.055+launch.y*age-mix(4.905,1.32,mist)*age*age;
        vec3 point=vec3(position.x+glide*launch.x,h,position.z+glide*launch.z);
        vec4 eye=viewMatrix*vec4(point,1.);
        gl_Position=projectionMatrix*eye;
        float diameter=mix(.006+.014*seed,(.23+age*2.3)*(.66+seed*.64),mist);
        gl_PointSize=clamp(height*.5*projectionMatrix[1][1]*diameter/max(.3,-eye.z),1.,112.);
        if(age>life||h<.012)gl_Position=vec4(2.,2.,2.,1.);
        float backlight=exp(-age*8.)*(.48+stop*.67);
        vec3 light=mix(vec3(.87,.85,.94),vec3(.33,.54,.83),night);
        light=mix(light,vec3(1.,.115,.057),backlight);
        float fade=(1.-smoothstep(.03,life,age))*smoothstep(0.,.05,h)*weather.y;
        tint=vec4(light,fade*mix(.75,.206,mist));
      }`,
      fragmentShader: `
      varying vec4 tint;
      varying float mist;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float k=max(0.,1.-dot(d,d));
        gl_FragColor=vec4(tint.rgb,tint.a*k*mix(1.,k,mist));
        #include <colorspace_fragment>
      }`,
    })
  )
  obj.frustumCulled = false
  obj.name = 'Wheel spray'
  obj.renderOrder = 18
  obj.visible = false
  scene.add(obj)
  let index = 0,
    used = 0,
    seed = 847,
    tick = 0,
    last = -1,
    x = 0,
    z = 0,
    a = 0,
    id = -1
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  function clear() {
    used = index = 0
    last = -1
    obj.visible = false
    geometry.setDrawRange(0, 0)
  }
  function update(g, level, pixels, brake) {
    const now = weather.value.x,
      dt = now - last,
      v = g.s[3],
      speed = Math.abs(v),
      dir = Math.sign(v)
    if (dt > 0.16 || dt < 0 || id !== g.vehicleId || Math.hypot(g.x - x, g.z - z) > 1 + dt * 68) clear()
    if (last < 0) {
      x = g.x
      z = g.z
      a = g.a
      tick = now
      id = g.vehicleId
    }
    const spec = axles[id],
      force = Math.min(1, (speed - 2) / 22)
    const angle = Math.atan2(Math.sin(g.a - a), Math.cos(g.a - a))
    const step = 1 / (level === 2 ? 60 : 36)
    let dirty = false
    while (tick <= now) {
      const q = dt > 0 ? Math.max(0, 1 - (now - tick) / dt) : 1
      const ux = x + (g.x - x) * q,
        uz = z + (g.z - z) * q
      const sn = Math.sin(a + angle * q),
        cs = Math.cos(a + angle * q)
      const n = 2 * Math.ceil(force * (level === 2 ? 14 : 7))
      for (let j = 0; j < n; j++) {
        const side = j % 2 ? 1 : -1,
          front = random() < 0.19,
          cloud = j < Math.ceil(n * 0.33)
        const off =
          side *
          ((front ? spec.frontTrack : spec.rearTrack) +
            (random() - 0.22) * (!front && spec.rear ? spec.rear.width : spec.width))
        const back = (front ? spec.front : spec.back) + dir * (0.17 + random() * 0.18)
        const vx = side * (1 + random() * 5) * force,
          along = v * (0.25 + 0.51 * random())
        const up = (cloud ? 0.69 + random() * 1.11 : 0.45 + random() * 3.63) * Math.sqrt(force)
        source.setXYZ(index, ux + cs * off - sn * back, tick, uz + sn * off + cs * back)
        launch.setXYZW(index, cs * vx + sn * along, up, sn * vx - cs * along, (cloud ? 1 : -1) * random())
        index = (index + 1) % size
        used = Math.min(size, used + 1)
        dirty = true
      }
      tick += step
    }
    if (dirty) source.needsUpdate = launch.needsUpdate = true
    last = now
    x = g.x
    z = g.z
    a = g.a
    height.value = pixels
    stop.value = brake ? 1 : 0
    geometry.setDrawRange(0, used)
    obj.visible = used > 0
  }
  return { obj, clear, update }
}

export function wheelSpray(scene) {
  let poolState
  return (g, level, pixels, brake) => {
    if (!g) {
      if (poolState) poolState.obj.visible = false
      return
    }
    if (!level || g.walk || !weather.value.x || !weather.value.y || Math.abs(g.s[3]) <= 2) {
      poolState?.clear()
      return
    }
    poolState ??= pool(scene)
    poolState.update(g, level, pixels, brake)
  }
}
