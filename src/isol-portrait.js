// All shader coordinates use the unmodified Han Isol GLB rest frame, in mm.
// Both skin sections use the same light response, even at their shared edge.
import * as T from 'three'
import { blinkAt, fixation } from './eye-motion.js'
import { clamp } from './sim.js'
import { skinGrain } from './skin-grain.js'
import { oval, box, mesh, material, unlit, bake } from './models.js'
import { canvasTexture } from './surface.js'

function finish(m, kind, uniforms, paint, lighting = '', warp = '') {
  m.customProgramCacheKey = () => 'isol44-' + kind
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms)
    const globals = 'varying vec3 bindPt;uniform vec3 eyeDir,feeling,tail;\n'
    s.vertexShader =
      globals +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
    #include <begin_vertex>
    bindPt=position*1000.;
    ${warp}
   `
      )
    s.fragmentShader =
      globals +
      skinGrain +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
     #include <color_fragment>
     vec3 p=bindPt+vec3(3.,0.,0.);
     float x=abs(p.x),y=p.y;
     ${paint}
   `
        )
        .replace('#include <opaque_fragment>', lighting + '\n#include <opaque_fragment>')
  }
}
const skin = `
 float front=1.-smoothstep(-85.,-42.,p.z);
 float grain=pore(p.xy*2.62+p.z*.32)-.5;
 float low=pore(p.xy*.56-p.z*.12)-.5;
 float aa=1.-smoothstep(.38,1.3,length(fwidth(p.xy)));
 float lips=front*(1.-smoothstep(16.,25.,x))*(1.-smoothstep(4.6,9.7,abs(y-1549.+x*.03)));
 float flush=front*exp(-dot((vec2(x,y)-vec2(42.,1587.))/vec2(20.,14.),(vec2(x,y)-vec2(42.,1587.))/vec2(20.,14.)));
 float orbit=front*exp(-pow(abs((x-29.)/18.),4.));
 float crease=orbit*exp(-pow(abs(y-1625.-2.*sin(.18*(x-15.)))*.65,2.));
 float shadow=orbit*exp(-pow(abs(y-1621.)*.12,2.));
 vec3 c=diffuseColor.rgb;
 c=pow(max(vec3(.0001),c),vec3(.94,1.02,1.05));
 c=mix(c,vec3(.716,.377,.253),smoothstep(.13,.45,c.r)*.17);
 c*=1.+(grain*.119+low*.055)*aa;
 c*=1.+flush*vec3(.13,-.076,-.071)*(1.+.36*feeling.x+.32*feeling.z);
 c*=1.+lips*vec3(.12,-.24,-.13);
 c*=1.-shadow*.14-crease*.14;
 diffuseColor.rgb=c;
`
const light = `
 float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight=outgoingLight*.82+diffuseColor.rgb*vec3(.295,.258,.237);
 outgoingLight+=vec3(.037,.013,.009)*pow(grazing,.86)*smoothstep(.18,.43,c.r);
 outgoingLight+=lips*vec3(.052,.026,.023)*max(.0,1.+grain)*smoothstep(.65,1.,1.-grazing);
`
const iris = `
 vec2 pos=vec2(p.x-sign(p.x)*29.55,y-1617.73);
 vec2 uv=(pos-eyeDir.xy)/6.47;
 float r=length(uv),a=atan(uv.y,uv.x);
 float w=clamp(fwidth(r)*.64,.026,.2);
 float veins=pore(vec2(a*46.+sin(r*17.),r*5.));
 vec3 white=mix(vec3(.72,.667,.627),vec3(.45,.25,.222),smoothstep(7.,13.6,abs(pos.x)));
 white*=.85-.32*smoothstep(0.,6.,pos.y);
 float fiber=.4*pore(vec2(a*27.,r*4.))+.25*sin(a*46.+r*7.)+.25*sin(r*25.+a*8.);
 vec3 amber=mix(vec3(.043,.018,.012),vec3(.247,.105,.036),clamp(.48+fiber-.47*uv.y,.0,1.));
 vec3 disk=mix(amber,vec3(.012,.007,.009),smoothstep(.69,1.,r));
 disk=mix(vec3(.004,.003,.006),disk,smoothstep(eyeDir.z-w,eyeDir.z+w,r));
 vec3 eye=mix(white*(1.-.03*veins),disk,1.-smoothstep(.97-w,.99+w,r));
 diffuseColor.rgb=eye;
`
const glint = `
 vec2 lens=pos-eyeDir.xy*.46-normal.xy*1.54;
 vec2 reflection=lens-vec2(-1.73,2.25);
 float hit=1.-smoothstep(.28,.78+2.*w,length(reflection*vec2(.75,1.)));
 float dot2=exp(-dot(lens-vec2(2.,.85),lens-vec2(2.,.85))*6.);
 outgoingLight=eye*.84+outgoingLight*.19+vec3(.9,.94,1.)*(.87*hit+.37*dot2);
`
const strands = `
 float u=(p.z>50.?p.x*.75+y*.28:p.x*.36+y*.54)+.32*p.z+.0017*p.x*p.x;
 float mask=1.-smoothstep(.28,1.1,fwidth(u));
 float strand=(pore(vec2(u*2.6,y*.034))-.5)+.35*sin(u*8.61+.45*sin(y*.08));
 diffuseColor.rgb*=vec3(.62,.54,.56)*(1.+.49*mask*strand);
`
const sheen = `
 float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight+=vec3(.035,.047,.076)*pow(rim,2.)+vec3(.006,.005,.007)*(1.+.16*strand);
`
const sway = `
 float k=smoothstep(0.,1.,(1582.-bindPt.y)/275.);
 float dx=tail.x*k, dz=tail.y*k;
 transformed.x+=dx; transformed.z+=dz;
 transformed.y+=(dx*dx+dz*dz)*1.38+tail.z*k;
 objectNormal.y+=k*(objectNormal.x*tail.x+objectNormal.z*tail.y)*3.4;
`
function radio(head) {
  const comm = new T.Group()
  comm.name = 'Isol radio'
  head.add(comm)
  oval(comm, 0.072, 0.042, 0.004, 0.012, 0.02, 0.015, 0x24263a)
  oval(comm, 0.081, 0.042, 0.004, 0.005, 0.015, 0.012, 0x46546b)
  oval(comm, 0.085, 0.042, 0.004, 0.002, 0.009, 0.007, 0x0c1621)
  oval(comm, 0.087, 0.042, 0.004, 0.001, 0.003, 0.003, unlit(0x7ff9dd))
  const curve = new T.CatmullRomCurve3(
    [
      [0.078, 0.038, 0.006],
      [0.077, 0.015, -0.021],
      [0.063, -0.002, -0.064],
      [0.039, -0.008, -0.093],
    ].map((p) => new T.Vector3(...p))
  )
  mesh(comm, new T.TubeGeometry(curve, 24, 0.0018, 8, false), material(0x242938), 0, 0, 0)
  oval(comm, 0.039, -0.008, -0.093, 0.008, 0.0048, 0.0043, 0x171b26)
  oval(comm, -0.076, 0.026, 0.008, 0.003, 0.005, 0.003, 0xdbac69)
  bake(comm)
  const cap = new T.Group()
  head.add(cap)
  cap.name = 'Isol helmet'
  oval(cap, -0.003, 0.13, 0.003, 0.101, 0.077, 0.122, 0x17253a)
  oval(cap, -0.003, 0.121, -0.046, 0.106, 0.011, 0.119, 0xef6631)
  box(cap, -0.003, 0.141, -0.116, 0.081, 0.025, 0.014, 0x313941, 0.005)
  box(cap, -0.003, 0.141, -0.125, 0.065, 0.012, 0.004, unlit(0xbcfff2), 0.002)
  bake(cap)
  return cap
}
let badge
export function uniformMaterial(m, climb, classic) {
  m.roughness = 0.71
  badge ??= canvasTexture(512, 224, (c) => {
    c.fillStyle = '#0d1a29'
    c.fillRect(0, 0, 512, 224)
    c.fillStyle = '#fc793d'
    c.fillRect(16, 17, 18, 190)
    c.fillStyle = '#fffaf0'
    c.font = '900 102px sans-serif'
    c.fillText('한이솔', 55, 118)
    c.fillStyle = '#76eade'
    c.font = 'bold 45px sans-serif'
    c.fillText('219   /   NIGHTLINE', 59, 190, 433)
  })
  const colors = climb ? 'vec3(.92,.181,.038)' : classic ? 'vec3(.76,.424,.46)' : 'vec3(.032,.078,.137)'
  m.customProgramCacheKey = () => 'isol-work-' + colors
  m.onBeforeCompile = (s) => {
    s.uniforms.label = { value: badge }
    s.vertexShader =
      'varying vec3 rest;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nrest=position*1000.;')
    s.fragmentShader =
      'varying vec3 rest;uniform sampler2D label;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
    #include <color_fragment>
    vec3 p=rest+vec3(3.,0.,0.);
    float x=abs(p.x), y=p.y;
    float shade=clamp(dot(diffuseColor.rgb,vec3(.52,.32,.16))*1.46,.32,1.12);
    float tex=sin(y*4.8)*cos(p.x*4.3+p.z*3.)*(1.-smoothstep(.3,1.,fwidth(y)));
    if(y>1032.&&y<1555.){
      vec3 dye=${colors};
      float sleeve=smoothstep(161.,185.,x);
      float path=y-.03*x-.48*max(0.,x-158.);
      float seam=abs(x-116.-.13*(y-1300.));
      dye*=1.-.23*smoothstep(112.,132.,x)*(1.-sleeve);
      dye*=1.-.32*(1.-smoothstep(.7,2.,seam));
      if(y>1418.-.12*x&&y<1450.&&x<201.)dye*=1.45;
      if((abs(path-1388.)<3.&&x<174.)||(x>190.&&abs(y-1283.)<8.))dye=vec3(.37,.86,.8);
      if((x>195.&&abs(y-1304.)<6.)||abs(y-1069.)<3.)dye=vec3(1.,.245,.055);
      if(p.z>49.&&x<14.&&y>1220.&&y<1380.)dye=vec3(.15,.32,.39);
      vec2 uv=(p.xy-vec2(-122.,1307.))/vec2(87.,39.);
      if(p.z<0.&&min(uv.x,uv.y)>0.&&max(uv.x,uv.y)<1.)dye=texture2D(label,vec2(1.-uv.x,uv.y)).rgb;
      diffuseColor.rgb=dye*shade*(1.+.08*tex);
    }else if(y>230.&&y<1032.)diffuseColor.rgb*=vec3(.73,.86,1.21)*(1.+.12*tex);
    else if(y<227.)diffuseColor.rgb*=y<24.?vec3(.23,.32,.41):vec3(.77,.82,.88);
   `
      )
  }
}
export function portrait(unit, by) {
  const feeling = { value: new T.Vector3() },
    eyeDir = { value: new T.Vector3() },
    tail = { value: new T.Vector3() }
  const uniforms = { feeling, eyeDir, tail },
    faces = []
  const cap = radio(by.head)
  unit.traverse((o) => {
    if (!o.isSkinnedMesh) return
    const m = o.material,
      key = m.name
    if (o.morphTargetDictionary?.smile != null) {
      faces.push(o)
      if (key === 'skin') o.name = 'Isol • face'
    }
    if (key === 'skin') {
      m.roughness = 0.62
      m.normalScale?.setScalar(0.37)
      finish(m, 'skin', uniforms, skin, light)
    } else if (key === 'eyes') {
      m.roughness = 0.31
      finish(m, 'eyes', uniforms, iris, glint)
      o.name = 'Isol eyes'
      o.userData.gaze = eyeDir.value
    } else if (key === 'hair' || key === 'ponytail') {
      m.roughness = 0.52
      finish(m, key, uniforms, strands, sheen, key === 'ponytail' ? sway : '')
    }
  })
  let last = 0,
    velocity = 0,
    drag = 0,
    back = 0,
    vBack = 0
  return (t, dt, beat, amp, yaw, crouch, helmet, emotion, look, jaw = 0, shut = 0, detail = {}) => {
    cap.visible = !!helmet
    const [gx, gy] = fixation(t, look, emotion, detail)
    eyeDir.value.set(-0.335 * gx, -0.34 * (gy - 1.78), 0.426 + 0.052 * (detail.attention || 0))
    const blink = blinkAt(t, shut, detail.attention)
    const smile = Math.max(0, emotion),
      focus = Math.max(0, -emotion)
    const lip = clamp(jaw, 0, 1),
      round = clamp(detail.round || 0, 0, 1)
    feeling.value.set(smile, lip, detail.heat || 0)
    for (const f of faces) {
      const w = f.morphTargetInfluences,
        d = f.morphTargetDictionary
      w[d.blink] = blink
      w[d.up] = 0.035 + 0.19 * smile + 0.13 * (detail.attention || 0)
      w[d.smile] = 0.055 + 0.52 * smile + 0.16 * (detail.spread || 0)
      w[d.open] = 0.86 * lip
      w[d.round] = 0.47 * round
      w[d.knit] = focus * 0.54
      w[d.press] = 0.16 * focus * (1 - lip)
      w[d.sad] = 0.082 * focus
      w[d.pain] = 0.09 * (detail.heat || 0)
    }
    // Damped secondary motion in the head frame. The tied end is fixed.
    const impulse = clamp((yaw - last) * 0.27, -0.045, 0.045)
    if (dt > 0) {
      last = yaw
      velocity += impulse * 3
      const steps = Math.ceil(dt * 90),
        h = dt / steps
      for (let i = 0; i < steps; i++) {
        velocity += (0.048 * amp * Math.sin(beat - 0.7) + 0.008 * Math.sin(t * 1.75) - drag) * h * 111
        velocity *= Math.exp(-h * 9)
        drag += h * velocity
        vBack += (amp * (0.094 + 0.045 * Math.sin(beat * 2)) + 0.056 * crouch - back) * h * 117
        vBack *= Math.exp(-h * 10)
        back += h * vBack
      }
    }
    tail.value.set(clamp(drag, -0.095, 0.095), clamp(back, 0, 0.17), 0.006 * amp * Math.cos(beat * 2))
  }
}
