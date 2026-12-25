import * as T from 'three'
import { reef } from './steel-reef.js'
import { tankX, tankZ, tankRadius } from './steel-plan.js'
import { noise, finish } from './glsl.js'
import { hash } from './world.js'

// Local +X is the forward axis. Include the tail fork, paired pectoral
// fins and the asymmetric dorsal outline in the same indexed surface.
export function swimmer() {
  const xyz = [],
    tri = [],
    ids = []
  const p = (x, y, z, f = 0) => {
    ids.push(f)
    xyz.push(x, y, z)
    return ids.length - 1
  }
  const sections = [
    [-0.293, 0.029, 0.022, 0.008],
    [-0.238, 0.053, 0.031, 0.004],
    [-0.111, 0.113, 0.05, 0.017],
    [0.013, 0.147, 0.069, 0.016],
    [0.13, 0.12, 0.061, 0.018],
    [0.208, 0.074, 0.04, 0.016],
    [0.254, 0.035, 0.027, 0.001],
    [0.275, 0.008, 0.008, -0.005],
  ]
  const sides = 10
  for (let j = 0; j < sections.length; j++) {
    const [x, h, w, a] = sections[j]
    for (let i = 0; i < sides; i++) {
      const t = (Math.PI * 2 * i) / sides
      p(x, a + h * Math.cos(t), w * Math.sin(t))
      if (j > 0) {
        const m = j * sides + i,
          n = j * sides + ((i + 1) % sides)
        tri.push(m - sides, n - sides, n, m - sides, n, m)
      }
    }
  }
  function blade(q, f = 1) {
    const list = q.map((x) => p(...x, f))
    for (let i = 2; i < list.length; i++) tri.push(list[0], list[i - 1], list[i])
  }
  blade([
    [-0.262, 0.04, 0],
    [-0.41, 0.136, 0],
    [-0.37, 0.045, 0],
    [-0.342, 0.006, 0],
    [-0.298, -0.024, 0],
  ])
  blade([
    [-0.27, -0.027, 0],
    [-0.395, -0.107, 0],
    [-0.366, -0.038, 0],
    [-0.342, 0.006, 0],
    [-0.27, 0.032, 0],
  ])
  blade(
    [
      [0.09, 0.099, 0],
      [0.081, 0.185, 0],
      [-0.087, 0.224, 0],
      [-0.162, 0.18, 0],
      [-0.184, 0.059, 0],
    ],
    2
  )
  blade(
    [
      [-0.032, -0.069, 0],
      [-0.152, -0.153, 0],
      [-0.18, -0.02, 0],
    ],
    2
  )
  for (const s of [-1, 1])
    blade(
      [
        [0.077, -0.011, s * 0.062],
        [-0.05, -0.119, s * 0.117],
        [-0.122, -0.087, s * 0.142],
        [-0.015, -0.032, s * 0.058],
      ],
      3
    )
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3))
  g.setAttribute('part', new T.Float32BufferAttribute(ids, 1))
  g.setIndex(tri)
  g.computeVertexNormals()
  return g
}

const caustics = `
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`
const body = `
 attribute float part;
 uniform float clockTime;
 varying vec3 p,normalL;
 varying float code,hue;
 void main(){
    vec4 params=instanceMatrix[3];
    float number=params.x;
    float speed=params.y;
    float r=params.z;
    float a=number+clockTime*speed;
    float centre=instanceMatrix[0].y;
    float radius=r+.084*sin(number*12.8+clockTime*.71);
    vec3 start=vec3(cos(a)*radius,centre+.139*sin(a*2.63+number*17.),sin(a)*radius);
    vec3 q=position;
    float tick=6.7*clockTime+17.12*number;
    float body=1.-smoothstep(-.49,.18,q.x);
    q.z+=sin(tick+5.4*q.x)*body*body*.092;
    if(part>2.5)q.y+=.024*sin(tick*.56);
    // Orient the nose along the actual path, including the changing
    // radius and the vertical drift at the leading edge of each school.
    float dr=.084*.71*cos(number*12.8+clockTime*.71);
    float rise=.139*2.63*speed*cos(a*2.63+number*17.);
    vec3 fwd=normalize(vec3(cos(a)*dr-sin(a)*radius*speed,rise,sin(a)*dr+cos(a)*radius*speed));
    vec3 across=normalize(cross(fwd,vec3(0.,1.,0.)));
    vec3 up=cross(across,fwd);
    mat3 frame=mat3(fwd,up,across);
    vec3 x=start+frame*q*instanceMatrix[0].x;
    normalL=frame*normal;
    code=part;hue=instanceMatrix[0].z;
    p=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(x,1.);
 }`
const scaleTint = `
 varying vec3 p,normalL;
 varying float code,hue;
 void main(){
    vec3 tone=mix(vec3(.223,.762,.893),vec3(.966,.563,.157),step(.44,hue));
    if(hue>.77)tone=vec3(.817,.851,.776);
    float cheek=sin(p.x*66.+p.y*3.);
    float top=smoothstep(-.067,.095,p.y);
    vec3 col=mix(vec3(.837,.906,.867),tone,.29+.7*top);
    float flank=cos(164.*p.x+sin(74.*p.y)*1.94)*cos(p.y*157.);
    col*=.91+.092*cheek+.057*flank;
    float cover=abs(length((p.xy-vec2(.18,.024))*vec2(.947,.9))-.099);
    col*=1.-.26*(1.-smoothstep(.002,.005,cover))*smoothstep(-.16,.05,p.x);
    col+=vec3(.171,.148,.102)*(1.-smoothstep(.003,.007,abs(p.y-.012-.008*sin(16.*p.x))));
    if(hue<.44||hue>.77)col*=1.-.38*smoothstep(.47,.84,cos(p.x*47.+.56));
    float eye=length(p.xy-vec2(.177,.051));
    if(eye<.026)col=vec3(1.,.924,.467);
    if(eye<.018)col=vec3(.063,.085,.114);
    if(length(p.xy-vec2(.182,.058))<.006)col=vec3(.96,.983,.999);
    if(code>.5)col=mix(tone*.76,vec3(.941,.867,.32),.36+.14*sin(p.y*419.));
    col*=.763+.214*normalL.y+.144*abs(normalL.x);
    col+=vec3(.15,.19,.17)*pow(max(0.,dot(normalize(normalL),normalize(vec3(.36,.828,.32)))),14.);
    col+=vec3(.035,.095,.116);
`

const tankVertex = `
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`
const under = `
 varying vec3 p,W,N;
 void main(){
   float h=p.y/4.12+.5;
   vec2 q=vec2(atan(p.z,p.x+.000001)*2.,p.y);
   float a=laces(q);
   vec3 col=mix(vec3(.034,.122,.174),vec3(.023,.691,.769),h);
   float beam=.1+.21*sin(5.*q.x+h*.7+sin(clockTime*.578+q.x));
   col+=vec3(.089,.448,.437)*beam*(.2+.8*h);
   col+=vec3(.045,.281,.304)*a*(.43+.57*h);
   col+=vec3(.121,.47,.468)*smoothstep(.924,1.,h);
   float blades=H(vec2(floor(q.x*9.),920.))*.24;
   col*=.534+.47*smoothstep(blades-.029,blades+.012,h);
   vec2 bubble=vec2(q.x*6.,q.y*3.51-clockTime*1.21);
   bubble.y+=sin(floor(bubble.x)*32.9)*14.;
   float ring=abs(length(fract(bubble)-.5)-.08);
   col+=vec3(.34,.655,.71)*step(.79,H(floor(bubble)))*(1.-smoothstep(.006,.028,ring));
`
const closeGlass = `
 varying vec3 p,W,N;
 void main(){
   vec3 n=normalize(N),v=normalize(cameraPosition-W);
   vec3 r=reflect(-v,n);
   float edge=pow(1.-max(0.,dot(n,v)),2.);
   float light=pow(abs(dot(r.xz,vec2(.768,.64))),39.);
   float strip=1.-smoothstep(.016,.034,abs(fract(r.y*9.)-.5));
   float a=clamp(.091+.5*edge+light*.28+strip*.081,.08,.9);
   vec3 col=vec3(.062,.481,.529)+vec3(.913,.721,.518)*light+vec3(.261)*strip;
   col+=.144*laces(vec2(atan(p.z,p.x+.00001)*1.7,p.y+clockTime*.141));
   gl_FragColor=vec4(pow(col,vec3(2.2)),a);
   #include <colorspace_fragment>
 }`
export function makeTank(parent, timer) {
  const root = new T.Group()
  root.position.set(tankX, 0, tankZ)
  root.name = 'Glass Hall • tide'
  parent.add(root)
  const uniforms = { clockTime: timer }
  function sheet(fragment, back) {
    const mat = new T.ShaderMaterial({
      uniforms,
      vertexShader: tankVertex,
      ...(back ? { side: T.BackSide } : {}),
      transparent: !back,
      depthWrite: back,
      fragmentShader: noise + caustics + fragment + (back ? finish : ''),
    })
    const r = back ? 1.978 : 2
    const mesh = new T.Mesh(new T.CylinderGeometry(r, r, 4.12, 76, 1, true), mat)
    mesh.position.y = 2.472
    mesh.renderOrder = back ? 0 : 1
    root.add(mesh)
  }
  sheet(under, true)
  sheet(closeGlass, false)
  reef(root, uniforms, caustics)
  const metal = new T.ShaderMaterial({
    uniforms,
    vertexShader: tankVertex,
    fragmentShader:
      noise +
      caustics +
      `
    varying vec3 p,W,N;
    void main(){
      float rim=step(2.,W.y);
      vec3 n=normalize(N),v=normalize(W-cameraPosition),r=reflect(v,n);
      float a=atan(n.z,n.x+.000001);
      float ribs=abs(fract(a*2.54648)-.5);
      float line=1.-smoothstep(.001,.006,ribs);
      float brushed=.064*noise2(vec2(a*7.,W.y*110.));
      float h=mix(W.y/.4,(W.y-4.51)/.194,rim);
      vec3 col=mix(vec3(.095,.184,.212),vec3(.467,.541,.534),.5+.5*sin(9.*a+.38));
      col*=.46+.44*smoothstep(.0,.18,h)+brushed;
      col*=1.-.71*line;
      col+=vec3(.51,.409,.264)*pow(max(0.,cos(r.x*6.68+r.z*3.15)),19.);
      col+=vec3(.066,.224,.209)*exp(-12.*abs(.934-h));
      col+=vec3(.699,.722,.621)*(1.-smoothstep(.002,.009,abs(h-.143)));
      if(abs(n.y)>.91){
        float k=length(p.xz);
        col=vec3(.074,.265,.27)*(.8+.27*laces(p.xz*2.));
        col+=vec3(.131,.422,.412)*smoothstep(1.69,2.12,k);
      }
    ` +
      finish,
  })
  const bright = new T.MeshBasicMaterial({ color: 0xaaf9ff })
  for (const [y, h, r, light] of [
    [0.195, 0.4, tankRadius],
    [0.401, 0.052, 2.09, 1],
    [4.603, 0.194, 2.12],
    [4.534, 0.04, 2.13, 1],
  ]) {
    const ring = new T.Mesh(new T.CylinderGeometry(r, r, h, 72), light ? bright : metal)
    ring.position.y = y
    root.add(ring)
  }
  const fish = new T.InstancedMesh(
    swimmer(),
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms,
      vertexShader: body,
      fragmentShader: scaleTint + finish,
    }),
    56
  )
  fish.name = 'Tide • shoals'
  // Keep the shader parameters in the instance matrix. No per-frame
  // transfers. Each fish swims its own circle inside the glass radius.
  const m = new T.Matrix4()
  for (let j = 0; j < fish.count; j++) {
    const school = j % 7,
      k = Math.floor(j / 7),
      size = 0.47 + 0.459 * hash(j * 7 + 33)
    const radius = 0.77 + 0.185 * (k % 5) + 0.057 * hash(school * 4.5 + j)
    const t = school * 5.43 + k * 0.631 + hash(j * 3.762) * 0.086
    const h = 0.86 + school * 0.527 + 0.121 * hash(j * 23.41) - 0.061
    m.identity()
    m.elements[0] = size
    m.elements[1] = h
    m.elements[2] = hash(school + 33.57)
    m.setPosition(t, (school % 2 ? -1 : 1) * (0.31 + 0.077 * hash(53 * school)), radius)
    fish.setMatrixAt(j, m)
  }
  fish.geometry.computeBoundingSphere()
  fish.boundingSphere = fish.geometry.boundingSphere.clone().set(new T.Vector3(0, 2.46, 0), 2.96)
  root.add(fish)
  return root
}
