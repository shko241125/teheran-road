import { night, airShader } from './weather.js'
import * as T from 'three'
import district from '../data/district.json' with { type: 'json' }
import { finish, noise } from './sky.js'
export function skyline(scene) {
  const cells = new Map(),
    range = 525
  const mat = new T.ShaderMaterial({
    uniforms: { night },
    vertexShader: `
       varying vec3 P;
       varying vec2 V;
       varying float scale,seed,facing;
       void main(){
          vec4 world=instanceMatrix*vec4(position,1.);
          P=world.xyz;
          vec3 norm=normalize(mat3(instanceMatrix)*normal);
          facing=norm.y>.5?1.:norm.x*.28+norm.z*.11;
          scale=length(instanceMatrix[1].xyz);
          seed=fract(abs(instanceMatrix[3].x*.41274+instanceMatrix[3].z*.63375));
          V=vec2(dot(P.xz,vec2(norm.z,-norm.x)),P.y);
          gl_Position=projectionMatrix*viewMatrix*world;
       }
     `,
    fragmentShader:
      `
       varying vec3 P;varying vec2 V;varying float scale,seed,facing;
       ` +
      airShader +
      noise +
      `
       void main(){
          vec3 dir=normalize(P-cameraPosition);
          float d=distance(cameraPosition,P);
          vec3 wall=mix(vec3(.066,.103,.172),vec3(.24,.22,.28),seed);
          vec3 col=wall+facing*.152;
          vec2 grid=V/vec2(2.2+seed,3.35);
          float shade=H(floor(grid)+seed);
          float f=step(.12,fract(grid.x))*step(.22,fract(grid.y));
          vec3 lit=mix(vec3(.53,.81,.94),vec3(1.,.67,.36),step(.5,fract(seed*13.7)));
          float l=step(.78,shade)*f;
          col+=l*lit*.57*(1.-smoothstep(224.,699.,d));
          col+=vec3(.11,.094,.046)*step(scale-.6,P.y)*step(.42,seed);
          vec3 haze=mix(vec3(.93,.533,.526),vec3(.518,.37,.569),smoothstep(.01,.39,dir.y));
          float fog=.23+.58*smoothstep(24.,663.,d)+.19*smoothstep(680.,1330.,d);
          col*=mix(vec3(1.),vec3(.45,.47,.69),night);
          col=mix(col,mix(haze,twilight(dir),night),clamp(fog,0.,1.));
          ` +
      finish,
  })
  for (const b of district.context) {
    const x = Math.floor(b[1] / range),
      z = Math.floor(b[2] / range),
      key = x * 100 + z
    if (!cells.has(key)) cells.set(key, { x: (x + 0.5) * range, z: (z + 0.5) * range, items: [] })
    cells.get(key).items.push(b)
  }
  const cube = new T.BoxGeometry(),
    dummy = new T.Object3D()
  for (const c of cells.values()) {
    const m = (c.mesh = new T.InstancedMesh(cube, mat, c.items.length))
    for (const [i, [id, x, z, w, d, h, rotation]] of c.items.entries()) {
      dummy.position.set(x, (h - 1) / 2, z)
      dummy.rotation.y = rotation / 100
      dummy.scale.set(w, h + 1, d)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.computeBoundingSphere()
    scene.add(m)
    delete c.items
  }
  return (x, z, quality) => {
    for (const c of cells.values()) {
      const dx = Math.max(0, Math.abs(c.x - x) - range * 0.5),
        dz = Math.max(0, Math.abs(c.z - z) - range * 0.5)
      c.mesh.visible = dx * dx + dz * dz < (quality === 0 ? 500 : quality === 1 ? 810 : 1140) ** 2
    }
  }
}
