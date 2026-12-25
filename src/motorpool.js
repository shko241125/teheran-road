import { rollingPose, rollTo } from './tire-track.js'
import * as T from 'three'
import { joinParts } from './mesh-buffers.js'
import { fleetBody } from './fleet-body.js'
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
const tread = new T.LatheGeometry(
  [
    [0.21, -0.092],
    [0.289, -0.107],
    [0.334, -0.1],
    [0.351, -0.079],
    [0.351, 0.079],
    [0.334, 0.1],
    [0.289, 0.107],
    [0.21, 0.092],
  ].map((p) => new T.Vector2(...p)),
  22
).rotateZ(-Math.PI / 2)
const rim = new T.LatheGeometry(
  [
    [0.189, -0.008],
    [0.207, -0.008],
    [0.221, 0],
    [0.218, 0.007],
    [0.205, 0.013],
    [0.189, 0.009],
  ].map((p) => new T.Vector2(...p)),
  24
).rotateZ(-Math.PI / 2)
const styles = ['saloon', 'taxi', 'estate', 'van', 'retriever']
// Model along -Z in metres. Horizontal lofts, glasshouse and surface codes
// are authored locally. A whole style, including windows and lamps, draws once.
function buildBody(model, detail) {
  let wheelZ = 0
  const list = [],
    tool = new T.Object3D()
  function part(shape, color, code = 0, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0) {
    // The grids are unique final-position meshes. Only stamps such as
    // mirrors, lamps and tyres reuse a geometry with a local transform.
    const ready =
      !shape.attributes.uv &&
      x === 0 &&
      y === 0 &&
      z === 0 &&
      w === 1 &&
      h === 1 &&
      d === 1 &&
      rx === 0 &&
      ry === 0 &&
      rz === 0
    const geom = ready ? shape : new T.BufferGeometry().copy(shape)
    if (!ready) geom.deleteAttribute('uv')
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
    if (!ready) {
      tool.position.set(x, y, z)
      tool.rotation.set(rx, ry, rz, 'YXZ')
      tool.scale.set(w, h, d)
      tool.updateMatrix()
      geom.applyMatrix4(tool.matrix)
    }
    list.push(geom)
  }
  const b = (x, y, z, w, h, d, color, code = 0, a = 0, yaw = 0, roll = 0) =>
    part(box, color, code, x, y, z, w, h, d, a, yaw, roll)
  const van = model === 'van',
    taxi = model === 'taxi',
    agent = model === 'retriever'
  const roof = fleetBody(model, detail, part, b)
  const wheelbase = van ? 1.39 : 1.356
  if (taxi) {
    b(0, roof - 0.008, 0.06, 0.574, 0.028, 0.25, trim)
    b(0, roof + 0.019, 0.04, 0.724, 0.043, 0.271, trim)
    b(0, roof + 0.095, 0.04, 0.663, 0.132, 0.246, 0xffe5a4, lamp)
    if (detail)
      for (const face of [-1, 1]) {
        b(0, roof + 0.095, 0.04 + 0.124 * face, 0.563, 0.113, 0.012, 0x173147)
        const mark = (x, y, w, h, a = 0) =>
          b(face * x, roof + 0.096 + y, 0.04 + 0.134 * face, w, h, 0.006, 0xffe5a4, lamp, 0, 0, a * face)
        mark(-0.185, 0.035, 0.092, 0.016)
        mark(-0.185, 0, 0.019, 0.072)
        mark(-0.084, 0, 0.019, 0.091, -0.381)
        mark(-0.054, 0, 0.019, 0.091, 0.381)
        mark(-0.069, -0.016, 0.044, 0.014)
        for (const d of [-1, 1]) mark(0.062, 0, 0.022, 0.099, d * 0.672)
        mark(0.179, 0, 0.021, 0.085)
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
  for (const end of [-1, 1]) {
    const z = end * wheelbase
    wheelZ = z
    // Wheels have independent kingpins. A single full-width cylinder
    // would swing the whole front axle like a door.
    for (const side of [-1, 1]) {
      if (detail) part(tread, rubber, 0, side * 0.813, 0.352, z)
      else part(wheel, rubber, 0, side * 0.813, 0.352, z, 0.214, 0.351, 0.351)
    }
    if (detail)
      for (const side of [-1, 1]) {
        part(wheel, 0x272634, 0, side * 0.813, 0.352, z, 0.191, 0.221, 0.221)
        part(rim, 0xd4d8e2, alloy, side * 0.916, 0.352, z, 1, 1, 1, 0, side < 0 ? Math.PI : 0)
        part(wheel, 0x545565, alloy, side * 0.91, 0.352, z, 0.009, 0.154, 0.154)
        part(wheel, 0x242934, alloy, side * 0.932, 0.352, z, 0.026, 0.054, 0.054)
        const spokes = van ? 6 : taxi ? 7 : 5
        for (let k = 0; k < spokes; k++) {
          const q = (2 * k * Math.PI) / spokes
          const y = 0.352 + 0.121 * Math.cos(q),
            dz = z + 0.121 * Math.sin(q)
          b(side * 0.926, y, dz, 0.018, 0.179, 0.032, 0xbfc1cb, 9, q + 0.157 * side)
          if (!van) b(side * 0.935, y, dz, 0.009, 0.175, 0.014, 0x878b98, 10, q - 0.272 * side)
        }
      }
  }
  const merged = joinParts(list)
  return merged
}

const carVertex = `
 uniform vec2 focus;
 uniform float sweepPosition;
 uniform float blinkPhase;
 attribute float wheelZ;
 attribute vec4 surface;
 attribute vec4 report;
 attribute vec4 rotationAtWheel;
 varying vec3 P;
 varying vec3 norm;
 varying vec3 localPosition;
 varying vec3 incoming;
 varying vec4 skin;
 varying vec3 enamel;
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
      vec3 pivot=vec3(sign(position.x)*.813,.352,wheelZ);
      local-=pivot;
      vec2 axle=wheelZ<0.?rotationAtWheel.xy:rotationAtWheel.zw;
      float a=position.x<0.?-axle.x:-axle.y;
      mat2 rolling=mat2(cos(a),sin(a),-sin(a),cos(a));
      local.yz=rolling*local.yz;
      n.yz=rolling*n.yz;
      if(wheelZ<0.){
         float angle=report.z;
         angle=atan(tan(angle)/(1.-sign(position.x)*.813*tan(angle)/(-2.*wheelZ)));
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
   enamel=instanceColor;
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
 varying vec3 enamel;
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
       vec3 front=mix(vec3(.085,.104,.158),vec3(.768,.502,.548),sky)*(.37+.41*highrise+.12*sheen);
       float tower=.5+.5*sin(29.*r.x-16.*r.z+.23*P.x-.02*P.z);
       float mullion=smoothstep(.76,.88,fract(r.x*17.+r.z*25.+P.y*.035));
       float lineY=1.-smoothstep(.015,.081,abs(r.y-.071-.19*tower));
       float clouds=smoothstep(.06,.31,r.y-tower*.23);
       float edgeLight=pow(clamp(1.-abs(dot(n,dir)),0.,1.),3.);
       front+=vec3(.21,.25,.36)*clouds+vec3(.26,.19,.129)*lineY*(1.-mullion);
       vec3 enamelLight=skin.rgb*light+front*(.055+.31*edgeLight)+vec3(.078,.069,.072)*clouds;
       if(code==2.){
          float roof=skin.r*2.55;
          float sill=skin.g*2.55;
          vec3 ray=normalize(incoming);
          vec3 q=localPosition;
          bool facing=ray.z>0.;
          float facingZ=abs(ray.z);
          float depth=facing?(skin.b>.6?-.912:-.084):.957;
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
          bool sideWindow=mod(floor(skin.b*255./32.+.5),3.)>.5;
          bool cargo=skin.b>.6;
          bool high=skin.b>.3;
          if(sideWindow){
             float rise=q.y-.898;
             float limit=high?1.72-.433*rise:1.278-1.635*rise;
             float start=cargo?-1.59+.81*rise:-.977+(high?1.018:1.39)*rise;
             float edge=max(start-q.z,q.z-limit);
             float post=abs(q.z-(cargo?-.426:.15)-rise*.226);
             float divider=1.-smoothstep(.048,.073,post);
             float tint=1.-smoothstep(.19,.44,abs(q.z-.74));
             vec3 glassSkin=vec3(.043,.067,.105)+front*.414+vec3(.079,.076,.092)*tint;
             col=mix(glassSkin,vec3(.037,.044,.059)+.11*front,divider);
             col*=1.-.61*smoothstep(-.048,-.032,edge);
             float panel=smoothstep(-.016,0.,edge);
             if(cargo)panel=max(panel,smoothstep(-.397,-.31,q.z));
             col=mix(col,enamel*light+front*(.107+.28*fade),panel);
             if(high&&q.z>1.24&&q.z<1.3&&!cargo)col*=.44;
             if(cargo&&q.z>-.356){
                float strip=abs(q.y-1.321+.048*q.z);
                col=mix(col,vec3(.093,.392,.433),1.-smoothstep(.047,.054,strip));
                col=mix(col,vec3(.128,.792,.734),1.-smoothstep(.014,.023,abs(strip-.088)));
                col*=1.-.42*(1.-smoothstep(.004,.013,abs(q.z-.719)));
             }
          }else if(cargo&&q.z>0.){
             float pane=max(abs(q.y-1.537)-.221,abs(abs(q.x)-.363)-.285);
             col=mix(enamel*light+front*.118,vec3(.046,.064,.095)+front*.29,1.-smoothstep(-.014,.033,pane));
             col*=1.-.68*(1.-smoothstep(.006,.014,abs(q.x)));
             if(abs(q.x)<.28&&q.y>1.771&&q.y<1.814)col=vec3(.84,.06,.073);
          }else if(facing&&q.z<-.31){
             float h=q.y-sill;
             float wiper=(1.-smoothstep(.006,.014,abs(h-.107-q.x*.033)))*step(abs(q.x),.721);
             float rearMirror=step(abs(q.x),.127)*step(abs(q.y-roof+.124),.038);
             col=mix(col,vec3(.027,.032,.064),.85*max(wiper,rearMirror));
          }else if(!facing&&q.z>.41){
             col+=vec3(.083,.043,.033)*step(.905,fract(q.y*14.))*visible;
          }
       }
       else if(code==1.){
          vec3 q=localPosition;
          col=enamelLight;
          if(abs(q.x)>.832&&q.y<.971){
            float belt=.761+q.z*.037;
            float shoulder=q.y-belt;
            float lineSun=exp(-abs(shoulder)*42.);
            float t=clamp((q.y-.347)/.64,0.,1.);
            float frontEdge=abs(q.z+.868+.042*t-.049*t*t);
            float backEdge=abs(q.z-.928-.31*t*t);
            float split=abs(q.z-.137-.032*t);
            float lane=min(frontEdge,min(backEdge,split));
            float aa=min(.036,max(.002,.62*fwidth(q.z)));
            float groove=(1.-smoothstep(.002,.005+aa,lane))*min(1.,.009/aa);
            col*=1.-.55*groove*smoothstep(.217,.254,q.y);
            col+=vec3(.118,.101,.1)*lineSun;
            col*=.817+.193*smoothstep(.21,.4,q.y);
            col+=vec3(.055,.048,.036)*exp(-abs(q.y-.332-.045*q.z)*37.);
            if(enamel.r>.957&&enamel.g>.37&&enamel.g<.706&&abs(q.z)<.884){
               float dash=q.y-.516-.043*sin(4.*q.z+.76);
               float ink=1.-smoothstep(.009,.016,abs(dash));
               float dotLine=1.-smoothstep(.038,.047,length(vec2(abs(q.z)-.53,dash)));
               col=mix(col,vec3(.985,.839,.629),max(ink,dotLine));
               col=mix(col,vec3(.334,.167,.113),1.-smoothstep(.016,.028,length(vec2(abs(q.z)-.53,dash))));
            }
          }
       }else col=mix(col,front,.212+.32*fade);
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
         float shoulder=(1.-smoothstep(.67,1.43,r.x))*(1.-smoothstep(1.741,2.836,r.y));
         float contact=1.-smoothstep(.22,1.22,length((r-vec2(.813,1.36))/vec2(.238,.457)));
         float shadow=shoulder+.58*contact;
         float rear=exp(-abs(r.x-.66)*5.4-abs(q.y-2.546)*1.75)*(.36+.45*tone.x);
         float front=exp(-abs(r.x-.69)*3.05-abs(q.y+2.84)*1.126)*.36;
         vec3 col=vec3(.002,.003,.009);
         col+=(vec3(.532,.008,.004)*rear+vec3(.43,.352,.281)*front)*(1.-.986*contact);
         gl_FragColor=vec4(col,clamp(.868*shadow+.89*rear+front,0.,.99));
         #include <colorspace_fragment>
      }`,
  })
}
const colors = [0xf3ece6, 0x8e9aaf, 0x294376, 0x24223a, 0x6d1f3c, 0xe9eef2, 0xd6d0c6, 0x275750, 0x535166]
export function identity(i) {
  const vehicle = hash(i * 163 + 41)
  const style = vehicle < 0.245 ? 1 : vehicle < 0.478 ? 2 : vehicle < 0.61 ? 3 : 0
  const hex =
    style === 1 ? 0xfb8235 : style === 3 ? 0xdeeaed : colors[Math.floor(hash(i + 26) * colors.length)]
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
  const tyres = Array.from({ length: N + 41 }, rollingPose)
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
      const rotation = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4)
      rotation.setUsage(T.DynamicDrawUsage)
      geo.setAttribute('rotationAtWheel', rotation)
      scene.add(mesh)
      pool[i * 2 + (near ? 0 : 1)] = { mesh, signal, rotation }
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
      if (side) stop = Number(!!side.stop)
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
      const tyresHere = side?.recordedAxles || rollTo(tyres[i], x, z, a, steering, wb)
      const batch = pool[who * 2 + (alert || d < high * high ? 0 : 1)]
      const mesh = batch.mesh,
        k = mesh.count++
      target.position.set(x, 0.021, z)
      target.rotation.set(0, -tyresHere.yaw, 0, 'YXZ')
      target.updateMatrix()
      mesh.setMatrixAt(k, target.matrix)
      mesh.setColorAt(k, alert ? agent : car.color)
      batch.signal.setXYZW(k, stop, indicator, tyresHere.angle, tyresHere.rl)
      batch.rotation.setXYZW(k, tyresHere.fl, tyresHere.fr, tyresHere.rl, tyresHere.rr)
      if (d < (quality ? 170 : 90) ** 2) {
        const ix = shadow.count++
        target.position.y = 0.061
        target.rotation.x = -Math.PI / 2
        target.updateMatrix()
        shadow.setMatrixAt(ix, target.matrix)
        tint.setXYZ(ix, stop, 0, 0)
      }
    }
    for (const { mesh, signal, rotation } of pool) {
      mesh.visible = !!mesh.count
      if (!mesh.visible) continue
      mesh.instanceColor.needsUpdate = true
      mesh.instanceMatrix.needsUpdate = true
      signal.needsUpdate = true
      rotation.needsUpdate = true
    }
    shadow.visible = !!shadow.count
    shadow.instanceMatrix.needsUpdate = true
    tint.needsUpdate = true
  }
}
