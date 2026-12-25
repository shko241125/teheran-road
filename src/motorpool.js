import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { loft } from './models.js'
import { center, bearing, roadSteering, hash } from './world.js'
import { night, airShader } from './weather.js'
import { finish } from './sky.js'
import { N } from './sim.js'

const paint = 1,
  glass = 2,
  alloy = 3,
  lamp = 4,
  tail = 5,
  amberL = 6,
  amberR = 7,
  sweep = 8,
  rubber = 0x171721,
  trim = 0x222334
const box = new T.BoxGeometry(1, 1, 1)
const wheel = new T.CylinderGeometry(1, 1, 1, 14).rotateZ(Math.PI / 2)
const styles = ['saloon', 'taxi', 'estate', 'van', 'retriever']
// Model along -Z in metres. Horizontal lofts, glasshouse and surface codes
// are authored locally. A whole style, including windows and lamps, draws once.
function buildBody(model, detail) {
  let wheelZ = 0
  const list = [],
    tool = new T.Object3D()
  function part(shape, color, code = 0, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0) {
    const geom = shape.index ? shape.toNonIndexed() : shape.clone()
    geom.deleteAttribute('uv')
    const attr = geom.attributes.position
    const data = new Float32Array(attr.count * 4)
    for (let i = 0; i < attr.count; i++) {
      data[4 * i] = ((color >>> 16) & 255) / 255
      data[4 * i + 1] = ((color >>> 8) & 255) / 255
      data[4 * i + 2] = (color & 255) / 255
      data[4 * i + 3] = code
    }
    geom.setAttribute('surface', new T.BufferAttribute(data, 4))
    geom.setAttribute('wheelZ', new T.BufferAttribute(new Float32Array(attr.count).fill(wheelZ), 1))
    tool.position.set(x, y, z)
    tool.rotation.set(rx, ry, rz, 'YXZ')
    tool.scale.set(w, h, d)
    tool.updateMatrix()
    geom.applyMatrix4(tool.matrix)
    list.push(geom)
  }
  const b = (x, y, z, w, h, d, color, code = 0, a = 0, yaw = 0, roll = 0) =>
    part(box, color, code, x, y, z, w, h, d, a, yaw, roll)
  const body = (rows, c = 0xffffff, code = paint) => part(loft(rows).geometry, c, code)
  const van = model === 'van',
    taxi = model === 'taxi',
    agent = model === 'retriever'
  const long = model === 'estate' || agent
  const high = van || long
  const hood = van ? 0.966 : long ? 0.927 : 0.825
  const roof = van ? 2.022 : long ? 1.667 : 1.465
  const front = -2.255,
    rear = van ? 2.263 : 2.221
  const nose = van ? 0.899 : agent ? 0.934 : 0.825
  const drop = van ? 0.066 : 0.105
  const wheelbase = van ? 1.39 : 1.356
  // Stamped lower body. Broad shoulders and a shorter commercial bonnet.
  body([
    [front, nose, 0.224, hood - drop, nose * 0.895],
    [-2.068, 0.941, 0.147, hood - 0.037, 0.839],
    ...(detail
      ? [
          [-1.507, 0.951, 0.164, hood, 0.834],
          [-1.021, 0.936, 0.139, hood + 0.025, 0.833],
        ]
      : []),
    [0.57, 0.939, 0.146, hood + 0.08, 0.845],
    [1.702, 0.963, 0.168, hood + 0.126, 0.847],
    [rear - 0.125, 0.948, 0.209, hood + 0.083, 0.85],
    [rear, 0.876, 0.233, hood + 0.031, 0.812],
  ])
  const start = van ? -1.967 : -1.361,
    arch = van ? -1.361 : -0.563,
    tailEnd = high ? 2.148 : 1.685
  const slope = high ? 1.616 : 0.868
  body(
    [
      [start, 0.831, hood - 0.08, hood + 0.047, 0.777],
      [arch, 0.812, hood - 0.08, roof - 0.027, 0.692],
      [arch + 0.234, 0.813, hood - 0.064, roof, 0.702],
      [slope, high ? 0.84 : 0.804, hood - 0.049, roof - 0.027, high ? 0.777 : 0.694],
      [tailEnd, high ? 0.875 : 0.865, hood, hood + 0.135, 0.793],
    ],
    (Math.round(roof * 100) << 16) | (Math.round(hood * 100) << 8) | (van ? 255 : 0),
    glass
  )
  b(0, roof - 0.013, (arch + slope) / 2, van ? 1.738 : 1.443, 0.086, slope - arch + 0.11, 0xffffff, paint)
  if (van) {
    b(0, (roof + hood) / 2, 0.952, 1.805, roof - hood, 2.512, 0xffffff, paint)
    b(0, 1.428, 2.193, 1.802, 1.157, 0.108, 0xc3c9d0)
    if (detail) {
      for (const sign of [-1, 1]) {
        b(sign * 0.429, 1.535, 2.254, 0.759, 0.878, 0.031, 0xf5f4ec)
        b(sign * 0.429, 1.275, 2.28, 0.349, 0.039, 0.042, trim)
        b(sign * 0.916, 1.272, 0.894, 0.033, 0.16, 2.485, 0x3b6979)
        b(sign * 0.916, 1.502, 0.894, 0.025, 0.145, 2.485, 0x19b196)
        b(sign * 0.918, 1.47, 1.286, 0.038, 0.591, 0.438, 0xe6e9d7)
        b(sign * 0.919, 1.448, 1.313, 0.04, 0.289, 0.4, 0x348a79)
        b(sign * 0.896, 1.091, 2.15, 0.088, 0.613, 0.115, 0xc42920, tail)
      }
      b(0, 1.482, 2.286, 0.026, 1.044, 0.021, trim)
      b(0, 1.953, 2.269, 0.54, 0.069, 0.034, 0xd44027, tail)
    }
  }
  if (taxi) {
    b(0, roof + 0.138, 0.032, 0.722, 0.173, 0.261, 0xfff7ce, lamp)
    b(0, roof + 0.067, 0.033, 0.781, 0.06, 0.293, trim)
    if (detail) {
      for (const face of [-1, 1]) {
        b(0, roof + 0.144, 0.034 + 0.133 * face, 0.529, 0.111, 0.019, 0x163541)
        for (const k of [-1, 0, 1])
          b(k * 0.142, roof + 0.153, 0.031 + 0.151 * face, 0.098, 0.054, 0.013, 0xffe8bb, lamp)
      }
    }
  }
  if (agent) {
    b(0, roof + 0.065, 0.096, 1.536, 0.103, 0.487, trim)
    b(0, roof + 0.177, 0.071, 1.319, 0.162, 0.343, 0x8e142f, sweep)
    b(0, roof + 0.271, 0.076, 1.348, 0.042, 0.359, 0x303045)
    b(0, roof + 0.166, 0.061, 0.225, 0.218, 0.386, 0x353346)
    b(0, 0.884, -2.268, 1.514, 0.063, 0.042, 0xb52e48, sweep)
    b(0, 0.651, -2.31, 0.416, 0.266, 0.118, 0x14101c)
    b(0, 0.677, -2.38, 0.243, 0.084, 0.038, 0xf53554, sweep)
    for (const sign of [-1, 1]) {
      b(sign * 0.74, 0.511, -2.354, 0.088, 0.613, 0.099, 0x141724)
      b(sign * 0.74, 0.511, -2.418, 0.038, 0.453, 0.014, 0xc6ac75)
      b(sign * 0.849, 1.047, 1.721, 0.156, 0.617, 0.973, trim)
      b(sign * 0.938, 0.639, 0, 0.055, 0.219, 2.287, 0x711e41)
      for (let l = 0; l < 5; l++)
        b(sign * 0.969, 0.64, -0.64 + l * 0.296, 0.026, 0.188, 0.127, 0xefac65, 0, 0.51)
      b(sign * 0.691, roof + 0.091, 1.125, 0.075, 0.152, 1.607, trim)
      b(sign * 0.671, roof + 0.218, 1.423, 0.053, 0.474, 0.064, 0x352133)
    }
    b(0, 0.259, -2.352, 1.892, 0.152, 0.147, 0x222236)
    b(0, 0.352, 2.236, 1.883, 0.211, 0.134, 0x161b2a)
  }
  const white = agent ? 0xeab5f2 : 0xffedd3
  b(0, hood - 0.341, front - 0.026, agent ? 1.636 : 1.105, 0.331, 0.049, trim)
  b(0, hood - 0.32, rear + 0.023, 1.762, 0.209, 0.049, 0x2a1a2b)
  b(0, hood - 0.26, rear + 0.058, 0.445, 0.141, 0.028, taxi ? 0xffcc3d : 0xebead9, 4)
  if (detail) {
    b(0, hood - 0.401, front - 0.066, 0.526, 0.146, 0.043, taxi ? 0xf9c844 : 0xe9e7da, lamp)
    for (let i of [-2, -1, 0, 1, 2]) b(i * 0.062, hood - 0.258, rear + 0.079, 0.034, 0.072, 0.01, 0x172234)
    for (let i = 0; i < 4; i++)
      b(0, hood - 0.219 - i * 0.054, front - 0.051, 0.842, 0.014, 0.019, 0x828992, alloy)
    b(0, hood - 0.556, front - 0.058, 1.615, 0.076, 0.089, 0x2a3040)
    b(0, 0.304, rear + 0.038, 1.739, 0.124, 0.081, 0x242233)
    b(0, 0.639, rear + 0.084, 1.113, 0.03, 0.016, 0xea242b, tail)
    for (const side of [-1, 1]) {
      const x = side * 0.846
      // Side frames and mirrors follow the angle of the windscreen.
      b(side * 0.825, hood + 0.074, 0.22, 0.065, 0.068, 3.083, 0x99949b, alloy)
      b(side * 0.816, (roof + hood) * 0.5, van ? -0.357 : 0.205, 0.085, roof - hood, 0.125, 0x171d26)
      b(
        x,
        (roof + hood) * 0.5,
        (start + arch) * 0.5,
        0.078,
        Math.hypot(arch - start, roof - hood),
        0.073,
        0xd3d3db,
        paint,
        Math.atan2(arch - start, roof - hood)
      )
      if (!van)
        b(
          x,
          (roof + hood) * 0.5,
          (slope + tailEnd) * 0.5,
          0.08,
          Math.hypot(tailEnd - slope, roof - hood),
          0.16,
          0xbec8ce,
          paint,
          -Math.atan2(tailEnd - slope, roof - hood)
        )
      b(side * 0.909, hood + 0.127, arch + 0.02, 0.255, 0.087, 0.197, trim)
      b(side * 0.966, hood + 0.184, arch + 0.045, 0.221, 0.111, 0.189, 0xd7d7df, paint)
      b(side * 0.968, hood + 0.19, arch + 0.143, 0.181, 0.076, 0.034, 0x62727f, alloy)
      b(side * 0.942, 0.287, 0.085, 0.045, 0.068, 2.096, trim)
      b(side * 0.946, 0.581, 0.228, 0.024, 0.467, 0.021, 0x554f5a)
      for (let h of [-0.05, 1.015]) b(side * 0.95, hood - 0.085, h, 0.026, 0.029, 0.218, 0xb0b2bb, alloy)
      if (taxi) for (let j of [-1, 1]) b(side * 0.952, 0.567, j * 0.683, 0.02, 0.117, 0.837, 0xffd36d)
      if (long && !agent) b(side * 0.663, roof + 0.053, 0.661, 0.046, 0.104, 2.092, trim)
    }
  }
  for (const side of [-1, 1]) {
    const x = side * (agent ? 0.567 : 0.632)
    const turn = side < 0 ? amberL : amberR
    b(x, hood - 0.153, front - 0.047, agent ? 0.491 : 0.384, long ? 0.104 : 0.089, 0.074, white, lamp)
    b(side * 0.641, hood - 0.107, rear + 0.046, van ? 0.288 : 0.48, 0.127, 0.077, 0xe01c27, tail)
    if (detail) {
      b(side * 0.626, hood - 0.065, rear + 0.06, 0.461, 0.028, 0.072, 0xff6476, tail)
      b(side * 0.618, hood - 0.093, front - 0.043, 0.458, 0.034, 0.067, 0xd9fbff, lamp)
      b(side * 0.838, hood - 0.281, front - 0.063, 0.132, 0.059, 0.056, trim, turn)
      b(side * 0.783, hood - 0.212, rear + 0.062, 0.178, 0.061, 0.048, trim, turn)
      b(side * 0.682, 0.335, rear + 0.088, 0.194, 0.044, 0.04, 0x882337)
      b(side * 0.697, 0.364, front - 0.069, 0.197, 0.05, 0.039, 0xf3f8ff, lamp)
    }
  }
  for (const end of [-1, 1]) {
    const z = end * wheelbase
    wheelZ = z
    // Wheels have independent kingpins. A single full-width cylinder
    // would swing the whole front axle like a door.
    for (const side of [-1, 1]) part(wheel, rubber, 0, side * 0.879, 0.352, z, 0.236, 0.351, 0.351)
    if (detail)
      for (const side of [-1, 1]) {
        part(wheel, 0xa6a7ac, alloy, side * 1.005, 0.352, z, 0.031, 0.226, 0.226)
        part(wheel, trim, 0, side * 1.028, 0.352, z, 0.021, 0.166, 0.166)
        part(wheel, 0x9e9ca7, alloy, side * 1.045, 0.352, z, 0.023, 0.084, 0.084)
        for (let k = 0; k < 3; k++)
          b(side * 1.048, 0.352, z, 0.025, 0.045, 0.351, 0x9c9aa3, van ? 10 : 9, (k * Math.PI) / 3)
      }
  }
  const merged = mergeGeometries(list)
  return merged
}

const carVertex = `
 uniform vec2 focus;
 uniform float sweepPosition;
 uniform float blinkPhase;
 attribute float wheelZ;
 attribute vec4 surface;
 attribute vec4 report;
 varying vec3 P;
 varying vec3 norm;
 varying vec3 localPosition;
 varying vec3 incoming;
 varying vec4 skin;
 varying float flash;
 varying float opacity;
 void main(){
   vec2 towardCamera=cameraPosition.xz-focus;
   float arm=length(towardCamera);
   vec2 rel=instanceMatrix[3].xz-focus;
   vec2 axis=towardCamera/max(.01,arm);
   float depth=dot(rel,axis);
   float offset=abs(dot(rel,vec2(axis.y,-axis.x)));
   // Fade only traffic between the follow camera and the player. The rear
   // camera is right against the bumper and must still show the pursuer.
   opacity=1.;
   if(arm>3.12&&depth>2.4)opacity=max(smoothstep(1.52,2.68,offset),smoothstep(arm+.51,arm+2.57,depth));
   vec3 local=position;
   vec3 n=normal;
   if(abs(wheelZ)>.01){
      vec3 pivot=vec3(sign(position.x)*.879,.352,wheelZ);
      local-=pivot;
      float a=-report.w;
      mat2 rolling=mat2(cos(a),sin(a),-sin(a),cos(a));
      local.yz=rolling*local.yz;
      n.yz=rolling*n.yz;
      if(wheelZ<0.){
         float angle=report.z;
         angle=atan(tan(angle)/(1.-sign(position.x)*.879*tan(angle)/(-2.*wheelZ)));
         mat2 yaw=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
         local.xz=yaw*local.xz;
         n.xz=yaw*n.xz;
      }
      local+=pivot;
   }
   vec4 world=instanceMatrix*vec4(local,1.);
   localPosition=local;
   incoming=(world.xyz-cameraPosition)*mat3(instanceMatrix);
   P=world.xyz;
   norm=normalize(mat3(instanceMatrix)*n);
   skin=surface;
   float code=floor(skin.a+.5);
   if(code>=9.)skin.a=3.;
   flash=0.;
   if(code==1.)skin.rgb*=instanceColor;
   if(code==5.)flash=report.x;
   if(code==6.&&report.y<-.5||code==7.&&report.y>.5)flash=blinkPhase;
   if(code==8.)flash=sweepPosition< -1.? .75 : (1.-smoothstep(.04,.563,abs(position.x-sweepPosition)));
   gl_Position=projectionMatrix*viewMatrix*world;
 }`
const carFragment =
  airShader +
  `
 varying vec3 P;
 varying vec3 norm;
 varying vec3 localPosition;
 varying vec3 incoming;
 varying vec4 skin;
 varying float flash;
 varying float opacity;
 void main(){
    if(opacity<.999&&opacity<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
    vec3 dir=normalize(P-cameraPosition);
    vec3 r=reflect(dir,n);
    float code=floor(skin.a+.5);
    float sky=smoothstep(-.3,.6,r.y);
    float light=clamp(.595+.25*n.y+.205*dot(n,vec3(-.41,.75,-.522)),.32,1.);
    vec3 col=skin.rgb*light;
    if(code>.5&&code<3.5){
       float fade=pow(clamp(1.-abs(dot(n,dir)),0.,1.),2.25);
       float highrise=smoothstep(.08,.125,fract(.003*P.z+.017*P.x+r.x*3.5-r.z*2.37));
       float sheen=step(.877,fract(r.y*9.+P.y*.021));
       vec3 front=mix(vec3(.157,.131,.21),vec3(.811,.46,.5),sky)*(.45+.27*highrise+.17*sheen);
       if(code==2.){
          float roof=skin.r*2.55;
          float sill=skin.g*2.55;
          vec3 ray=normalize(incoming);
          vec3 q=localPosition;
          bool facing=ray.z>0.;
          float facingZ=abs(ray.z);
          float depth=facing?(skin.b>.5?-.912:-.084):.957;
          vec3 mid=q+ray*clamp((depth-q.z)/(sign(ray.z)*max(.046,facingZ)+.0001),.05,3.);
          vec2 seat=mid.xy-vec2(sign(mid.x)*.406,roof-.334);
          float sun=smoothstep(sill+.15,roof,q.y);
          vec3 interior=mix(vec3(.052,.052,.098),vec3(.228,.162,.224),sun);
          float visible=smoothstep(.33,.76,facingZ);
          float back=1.-smoothstep(.94,1.,length(seat/vec2(.164,.145)));
          back=max(back,step(abs(seat.x),.204)*step(seat.y,-.132));
          vec2 body=vec2(mid.x+.401,mid.y-roof+.279);
          float face=1.-smoothstep(.92,1.,length(body/vec2(.127,.167)));
          float shoulder=1.-smoothstep(.948,1.,length((body+vec2(0.,.259))/vec2(.262,.216)));
          float driver=facing?max(face,shoulder):0.;
          interior=mix(interior,vec3(.054,.055,.092),visible*max(back,driver));
          float border=smoothstep(.684,.8,abs(q.x));
          float dash=1.-smoothstep(sill+.144,sill+.212,q.y);
          interior*=1.-(.62*dash+.29*border);
          col=interior*.82+front*(.32+fade*.27);
          if(facing&&q.z<-.31){
             float h=q.y-sill;
             float wiper=(1.-smoothstep(.006,.014,abs(h-.107-q.x*.033)))*step(abs(q.x),.721);
             float rearMirror=step(abs(q.x),.127)*step(abs(q.y-roof+.124),.038);
             col=mix(col,vec3(.027,.032,.064),.85*max(wiper,rearMirror));
          }else if(!facing&&q.z>.41){
             col+=vec3(.083,.043,.033)*step(.905,fract(q.y*14.))*visible;
          }
       }
       else col=mix(col,front,.122+.4*fade);
       col+=vec3(.174,.176,.244)*pow(max(0.,dot(r,normalize(vec3(.089,.268,-1.)))),33.);
    }else if(code>3.5&&code<4.5)col=skin.rgb;
    else if(code>4.5&&code<5.5)col=mix(skin.rgb*.865,vec3(1.2,.195,.165),flash);
    else if(code>5.5&&code<7.5)col=mix(col,vec3(1.18,.528,.067),flash);
    else if(code>7.5)col=mix(vec3(.47,.048,.157),vec3(1.28,.409,.53),flash);
    float d=distance(cameraPosition,P);
    if(code<3.5)col*=mix(vec3(1.),vec3(.62,.68,.83),night);
    col=mix(col,mix(vec3(.85,.547,.624),twilight(dir),night),smoothstep(74.,399.,d));
 ` +
  finish
function underbody() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 q;
      attribute vec3 tint;
      varying vec3 tone;
      void main(){
         tone=tint;
         q=vec2(position.x,-position.y);
         vec4 world=instanceMatrix*vec4(position,1.);
         gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader: `
      varying vec2 q;
      varying vec3 tone;
      void main(){
         vec2 r=abs(q);
         float shadow=(1.-smoothstep(.57,1.44,r.x))*(1.-smoothstep(1.877,2.93,r.y));
         float rear=exp(-abs(r.x-.66)*5.4-abs(q.y-2.546)*1.75)*(.36+.45*tone.x);
         float front=exp(-abs(r.x-.69)*3.05-abs(q.y+2.84)*1.126)*.36;
         vec3 col=vec3(.002,.003,.009);
         col+=vec3(.532,.008,.004)*rear+vec3(.43,.352,.281)*front;
         gl_FragColor=vec4(col,clamp(.81*shadow+.89*rear+front,0.,.936));
         #include <colorspace_fragment>
      }`,
  })
}
const colors = [0xf3ece6, 0x8e9aaf, 0x294376, 0x24223a, 0x6d1f3c, 0xe9eef2, 0xd6d0c6, 0x275750, 0x535166]
function identity(i) {
  const vehicle = hash(i * 163 + 41)
  const style = vehicle < 0.245 ? 1 : vehicle < 0.478 ? 2 : vehicle < 0.61 ? 3 : 0
  const hex =
    style === 1 ? 0xff9436 : style === 3 ? 0xdeeaed : colors[Math.floor(hash(i + 26) * colors.length)]
  return { style, color: new T.Color(hex).convertLinearToSRGB() }
}
export function traffic(scene) {
  const paintwork = new T.ShaderMaterial({
    uniforms: {
      night,
      blinkPhase: { value: 0 },
      sweepPosition: { value: 0 },
      focus: { value: new T.Vector2() },
    },
    vertexShader: carVertex,
    fragmentShader: carFragment,
  })
  const pool = []
  const movers = Array.from({ length: N + 40 }, (_, i) => identity(i))
  const agent = new T.Color(0x302b4c).convertLinearToSRGB()
  const target = new T.Object3D()
  for (let i = 0; i < styles.length; i++)
    for (let near of [true, false]) {
      if (i === 4 && !near) continue
      const count = i === 4 ? 1 : N
      const geo = buildBody(styles[i], near),
        mesh = new T.InstancedMesh(geo, paintwork, count)
      mesh.name = styles[i] + (near ? ' close' : ' distant')
      mesh.frustumCulled = false
      mesh.setColorAt(0, agent)
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      mesh.instanceColor.setUsage(T.DynamicDrawUsage)
      const signal = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4)
      signal.setUsage(T.DynamicDrawUsage)
      geo.setAttribute('report', signal)
      scene.add(mesh)
      pool[i * 2 + (near ? 0 : 1)] = { mesh, signal }
    }
  const plane = new T.PlaneGeometry(3.26, 9.4)
  const shadow = new T.InstancedMesh(plane, underbody(), N + 41)
  const tint = new T.InstancedBufferAttribute(new Float32Array((N + 41) * 3), 3)
  plane.setAttribute('tint', tint)
  shadow.frustumCulled = false
  scene.add(shadow)
  const previous = new Float64Array(N),
    brakes = new Float64Array(N)
  return (s, pursuer, time, reserved, quality, motion, cross, echo = false) => {
    for (const { mesh } of pool) mesh.count = 0
    shadow.count = 0
    paintwork.uniforms.focus.value.set(s[0], s[1])
    paintwork.uniforms.sweepPosition.value = motion ? Math.sin(time * 5.75) * 0.582 : -2
    const blink = motion ? (Math.sin(time * 7.62) > 0 ? 1 : 0) : 1
    paintwork.uniforms.blinkPhase.value = blink
    const range = quality === 2 ? 341 : quality === 1 ? 307 : 219
    const high = quality === 2 ? 96 : quality === 1 ? 58 : 38
    for (let i = 0; i <= N + cross.length; i++) {
      const side = i > N ? cross[i - N - 1] : null
      if (side?.reserved) continue
      const j = 8 + 4 * i,
        alert = i === N
      if (alert ? !pursuer : !side && ((reserved && i % 8 === 3) || (echo && i % 8 >= 5))) continue
      const z = alert ? pursuer.z : side ? side.z : s[j],
        dz = z - s[1]
      if (Math.abs(dz) > range) continue
      const x = alert ? pursuer.x : side ? side.x : center(z) + s[j + 2],
        dx = x - s[0],
        d = dx * dx + dz * dz
      if (d > range * range) continue
      const a = alert ? pursuer.a : side ? side.a : bearing(z) + (s[j + 1] > 0 ? Math.PI : 0)
      let stop = 0,
        indicator = 0
      if (side) stop = +side.stop
      else if (!alert) {
        if (s[j + 3] < previous[i] - 0.059) brakes[i] = time + 0.384
        previous[i] = s[j + 3]
        stop = +(time < brakes[i] || s[j + 3] < 1.35)
      } else {
        stop = +!!pursuer.braking
        indicator = pursuer.signal || 0
      }
      const car = movers[side ? i - 1 : i]
      const who = alert ? 4 : car.style
      const wb = who === 3 ? 2.78 : 2.712
      const steering = alert
        ? pursuer.steer || 0
        : side
          ? Math.atan(wb * side.curvature)
          : roadSteering(z, Math.sign(s[j + 1]), wb)
      const batch = pool[who * 2 + (alert || d < high * high ? 0 : 1)]
      const mesh = batch.mesh,
        k = mesh.count++
      target.position.set(x, 0.021, z)
      target.rotation.set(0, -a, 0, 'YXZ')
      target.updateMatrix()
      mesh.setMatrixAt(k, target.matrix)
      mesh.setColorAt(k, alert ? agent : car.color)
      batch.signal.setXYZW(
        k,
        stop,
        indicator,
        steering,
        (alert ? (pursuer.travel ?? -z) : side ? (side.travel ?? side.u) : z * Math.sign(s[j + 1])) / 0.351
      )
      if (d < (quality ? 170 : 90) ** 2) {
        const ix = shadow.count++
        target.position.y = 0.061
        target.rotation.x = -Math.PI / 2
        target.updateMatrix()
        shadow.setMatrixAt(ix, target.matrix)
        tint.setXYZ(ix, stop, 0, 0)
      }
    }
    for (const { mesh, signal } of pool) {
      mesh.visible = !!mesh.count
      if (!mesh.visible) continue
      mesh.instanceColor.needsUpdate = true
      mesh.instanceMatrix.needsUpdate = true
      signal.needsUpdate = true
    }
    shadow.visible = !!shadow.count
    shadow.instanceMatrix.needsUpdate = true
    tint.needsUpdate = true
  }
}
