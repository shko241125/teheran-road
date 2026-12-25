import * as T from 'three'
import { night, weather, letterLights } from './weather.js'
import { finish } from './glsl.js'
import { chime } from './square-plan.js'
// Each rising ribbon is a bent strip of metal with two enamel edges.
// The route's three stations are echoed in the different pitches and hues.
export function soundGarden(group, item, pole, glow) {
  const [x, z] = chime,
    tau = 2 * Math.PI
  const base = new T.CylinderGeometry(0.5, 0.5, 1, 72)
  for (const [diam, y, h, c] of [
    [9.66, 0.128, 0.256, 0x514955],
    [9.29, 0.288, 0.132, 0xba9e75],
    [8.93, 0.39, 0.1, 0x343a47],
    [7.8, 0.472, 0.06, 0x536977],
  ]) {
    item(x, y, z, diam, h, diam, c, 0, base)
  }
  const p = [],
    uv = [],
    tri = []
  for (let n = 0; n < 3; n++) {
    const start = p.length / 3
    for (let i = 0; i <= 104; i++) {
      const t = i / 104,
        theta = (n * tau) / 3 + t * tau * 0.892
      const f = Math.sin(t * Math.PI),
        radius = 2.43 + 1.35 * Math.cos(5.62 * t) - 0.63 * t,
        half = 0.09 + f * 0.43
      const y = 0.4 + t * (n === 0 ? 10.9 : 9.92 - n * 0.493),
        twist = 6.9 * t - n * 0.91
      for (const [j, s] of [-1, -0.91, -0.79, -0.34, 0.34, 0.79, 0.91, 1].entries()) {
        const r = radius + s * Math.cos(twist) * half
        const a = theta + (s * half * Math.sin(twist)) / Math.max(0.32, radius)
        p.push(x + Math.cos(a) * r, y - 0.064 * s * s, z + Math.sin(a) * r)
        uv.push(n + t * 0.985, s)
        if (i && j) {
          const l = start + i * 8 + j
          tri.push(l - 9, l - 8, l, l - 9, l, l - 1)
        }
      }
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(tri)
  geo.computeVertexNormals()
  const metal = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { night, weather, letterLights },
    vertexShader: `varying vec3 P,N;varying vec2 X;
   void main(){P=position;N=normal;X=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
    fragmentShader:
      `
   varying vec3 P,N;varying vec2 X;
   uniform float night;uniform vec4 weather;uniform vec3 letterLights;
   void main(){
    vec3 v=normalize(P-cameraPosition);
    vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
    vec3 r=reflect(v,n);
    float az=atan(r.z,r.x);
    float skyline=.18+.62*pow(.5+.5*sin(floor(az*5.)*26.72),2.);
    float sky=smoothstep(skyline-.06,skyline+.04,r.y);
    vec3 col=mix(vec3(.18,.22,.34),vec3(.98,.78,.67),sky);
    col=mix(col,vec3(.63,.74,.97),smoothstep(.3,.96,r.y));
    col+=vec3(.51,.33,.19)*(1.-sky)*step(.13,r.y)*smoothstep(.77,.94,cos(r.y*181.))*smoothstep(.28,.94,cos(az*54.));
    col=mix(col,vec3(.52,.49,.52),1.-smoothstep(-.21,.02,r.y));
    col*=1.-night*.44;
    vec3 ink=X.x<1.?vec3(.99,.37,.35):X.x<2.?vec3(.39,.85,1.):vec3(.93,.99,.46);
    float s=fract(X.x);
    float pulse=pow(.5+.5*cos(3.*s*6.283-2.4*weather.x+floor(X.x)*2.094),6.);
    float on=letterLights.x>.5?step(s*10.,letterLights.x-1.):.67;
    col+=ink*(.25+.59*on+.43*pulse)*(smoothstep(.76,.92,abs(X.y))+.21);
    col+=.24*pow(1.-abs(dot(n,v)),3.);
   ` + finish,
  })
  const signal = new T.Mesh(geo, metal)
  signal.name = '세 개의 파장'
  group.add(signal)
  for (let j = 0; j < 36; j++) {
    const t = (j * tau) / 36
    const u = x + 4.22 * Math.cos(t),
      v = z + 4.22 * Math.sin(t)
    item(u, 0.48, v, 0.145, 0.082, 0.145, 0xffdc8f, 0, pole)
    if (j % 3 === 0) glow(u, 0.583, v, 0.93, 0.91, 0xffac67, -t)
  }
}
