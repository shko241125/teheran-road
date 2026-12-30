import * as T from 'three'
import { blinkAt } from './eye-motion.js'
import { corneas } from './cornea.js'
import { reliefRig } from './portrait-relief.js'
import { mouth, lids, ease } from './portrait-motion.js'
import { fitNape } from './nape.js'
import { skinGrain, jawBlend } from './skin-grain.js'

export function faceParts({ head, tris, groups, depth, map, front }) {
  const tint = [],
    p = [],
    n = [],
    uv = [],
    jaw = [],
    bun = []
  const signed = new Int16Array(head.buffer, head.byteOffset, head.length)
  for (let i = 0; i < head.length; i += 11) {
    const x = signed[i] / 128,
      y = signed[i + 1] / 128 + 1667,
      z = signed[i + 2] / 128 + 25
    p.push(x * 0.001, (y - 1667) * 0.001, (z - 25) * 0.001)
    n.push(signed[i + 3] / 32767, signed[i + 4] / 32767, signed[i + 5] / 32767)
    tint.push(head[i + 8] / 255, head[i + 9] / 255, head[i + 10] / 255)
    uv.push(head[i + 6] / 65535, head[i + 7] / 65535)
    const d = mouth(x, y, z, y < 1599)[2]
    const w = ease((-z - 76) / 53) * ease((1676 - y) / 44)
    jaw.push(...d.map((c) => c * 0.001))
    bun.push(2.8 * w * 0.001, w * (y - 1650) * 0.000034, w * (z + 84) * 0.000023)
  }
  const shell = new T.BufferGeometry()
  shell.setAttribute('position', new T.Float32BufferAttribute(p, 3))
  shell.setAttribute('normal', new T.Float32BufferAttribute(n, 3))
  shell.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  shell.setAttribute('tint', new T.Float32BufferAttribute(tint, 3))
  shell.setIndex(new T.BufferAttribute(tris, 1))
  shell.morphTargetsRelative = true
  shell.morphAttributes.position = [jaw, bun].map((v) => new T.Float32BufferAttribute(v, 3))
  let offset = 0
  groups.forEach((count, i) => {
    shell.addGroup(offset, count, i)
    offset += count
  })
  return { shell, map, front, ...reliefRig(depth) }
}

function complexion(map, outer) {
  const m = new T.MeshPhongMaterial({ map, shininess: 38, specular: 0x181619, side: T.DoubleSide })
  const expression = { value: new T.Vector3() }
  m.userData.expression = expression
  m.customProgramCacheKey = () => (outer ? '219-bun' : '219-dermis')
  m.onBeforeCompile = (s) => {
    s.uniforms.expression = expression
    s.vertexShader =
      (outer ? 'attribute vec3 tint; varying vec3 original;' : '') +
      'varying vec3 rest;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
   #include <begin_vertex>
   ${outer ? 'original=tint;' : ''}
   rest=position*1000.+vec3(0.,1667.,25.);
   `
      )
    s.fragmentShader =
      (outer ? 'varying vec3 original;' : '') +
      skinGrain +
      jawBlend +
      'varying vec3 rest; uniform vec3 expression;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
    #include <color_fragment>
    float x=abs(rest.x),y=rest.y;
    float border=min(min(65.-x,y-1569.-.0106*x*x),1716.-y);
    ${outer ? 'if(border>1. && rest.z>78.)discard;' : 'if(border< -2.1)discard;'}
    ${
      outer
        ? `
    // Remove disconnected skin scraps at the clipped scan boundary.
    float under=min(1612.,1558.+.535*(89.-rest.z));
    if(rest.z> -31. && rest.z<62. && y<under && x>42.)discard;
    float cheekRepair=smoothstep(3.,14.,rest.x)*smoothstep(16.,54.,rest.z)*(1.-smoothstep(1662.,1682.,y));
    cheekRepair*=smoothstep(.06,.2,original.r);
    diffuseColor.rgb=mix(diffuseColor.rgb,pow(original,vec3(2.2))*1.057,cheekRepair);
    `
        : `
    // Thin brow hairs follow the original arch and turn outward.
    float q=clamp((x-13.)/49.,0.,1.);
    float arch=1691.+6.64*sin(2.81*q);
    float brow=smoothstep(.0,.17,q)*(1.-smoothstep(.79,1.,q))*(1.-smoothstep(2.3,5.6,abs(y-arch)));
    float surf=x-(y-arch)*(.21+q*1.65);
    float strands=pore(vec2(2.12*surf,.27*y)+.51*pore(rest.xy*.9));
    diffuseColor.rgb*=1.+brow*((strands-.56)*.58-.07)*(1.-smoothstep(.18,.62,fwidth(surf)));
    float u=clamp((x-21.)/33.,0.,1.);
    float span=pow(max(.0,sin(u*3.14159)),.69);
    float arc=1665.83+2.32*u+1.96*span;
    float top=y-arc-6.18*span,bot=y-arc+3.91*span;
    float lid=exp(-top*top*.18);
    float crease=exp(-pow(abs((top-4.75*span)*.82),2.));
    float rim=exp(-bot*bot*.35);
    float hollow=exp(-pow(abs((bot+4.6*span)*.47),2.));
    float weight=smoothstep(13.,24.,x)*(1.-smoothstep(51.,62.,x));
    float shadow=lid*.68+crease*.245+rim*.32+hollow*.105;
    diffuseColor.rgb*=1.-weight*shadow*vec3(.91,1.,.97);
    diffuseColor.rgb+=vec3(.042,.021,.017)*weight*exp(-pow(abs((bot+2.45*span)*.87),2.));
    `
    }
    // The portrait atlas contains baked studio shadows. Remove the
    // second layer of occlusion before applying the game lights.
    float hair=(1.-smoothstep(.018,.099,diffuseColor.r))*smoothstep(1648.,1735.,y);
    float region=smoothstep(17.,74.,rest.z)*(1.-smoothstep(1712.,1744.,y));
    float pigment=smoothstep(.017,.14,diffuseColor.r)*(1.-hair);
    float surround=1.-smoothstep(.0,1.,length(vec2((x-36.)/29.,(y-1670.)/13.)));
    float nose=1.-smoothstep(.0,1.,length(vec2(x/19.,(y-1620.)/8.)));
    float paint=1.-smoothstep(.0,1.,length(vec2(x/28.,(y-1599.)/13.)));
    float forward=smoothstep(50.,97.,rest.z);
    paint*=forward; nose*=forward;surround*=forward;
    float tissue=region*pigment*(1.-.78*paint)*(1.-.48*surround);
    vec3 albedo=pow(max(diffuseColor.rgb,vec3(.0001)),vec3(.83,.84,.845));
    diffuseColor.rgb=mix(diffuseColor.rgb,albedo,.77*region+.14);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.734,.405,.292),.20*tissue);
    diffuseColor.rgb+=vec3(.055,.020,.013)*nose;
    diffuseColor.rgb+=vec3(.018,.007,.006)*surround;
    diffuseColor.rgb*=1.+vec3(.11,.014,.028)*paint;
    float bridge=smoothstep(-18.,15.,rest.z)*smoothstep(28.,54.,x)*(1.-smoothstep(31.,82.,rest.z))*(1.-smoothstep(1604.,1631.,y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.246,.186),bridge*.92);
    if(y>1667.&&x>72.&&rest.z<54.&&rest.z>14.&&diffuseColor.r>.18)
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.054,.042,.044),smoothstep(1667.,1674.,y));
    float sideSkin=(1.-smoothstep(1580.,1616.,y))*(1.-smoothstep(48.,101.,rest.z))*smoothstep(-25.,15.,rest.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.202,.145),.7*sideSkin);
    vec2 plane=rest.xy+rest.zz*vec2(.181,.266);
    float fine=1.-smoothstep(.28,1.2,max(length(dFdx(plane)),length(dFdy(plane))));
    float grain=pore(plane*2.38)-.5;
    float fleck=pore(plane*.89)-.5;
    float pit=smoothstep(.31,.482,fleck);
    float cheek=exp(-dot((vec2(x,y)-vec2(44.,1634.))/vec2(19.,17.),(vec2(x,y)-vec2(44.,1634.))/vec2(19.,17.)));
    float warmth=forward*cheek*(.64+.49*expression.z+.2*expression.x);
    float lip=(1.-smoothstep(22.,28.,x))*(1.-smoothstep(6.,11.,abs(y-1599.)))*smoothstep(115.,125.,rest.z);
    diffuseColor.rgb*=1.+fine*(grain*.162+fleck*.103-pit*(.11+.23*cheek));
    diffuseColor.rgb*=1.+warmth*vec3(.09,-.10,-.073)+lip*vec3(.066,-.06,-.05);
    float strand=sin(plane.x*8.5+plane.y*1.27+3.*fleck);
    diffuseColor.rgb+=hair*vec3(.004,.0045,.007)*(1.+strand*.43*fine);
    `
        )
        .replace(
          '#include <opaque_fragment>',
          `
    float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight*=.76;
    outgoingLight+=vec3(.016,.009,.006)*region;
    outgoingLight+=diffuseColor.rgb*vec3(.394,.381,.374);
    outgoingLight+=vec3(.049,.017,.009)*tissue*pow(edge,.72);
    outgoingLight+=vec3(.056,.026,.021)*paint*pow(max(0.,1.-edge),5.);
    outgoingLight+=vec3(.039,.048,.071)*pow(edge,3.3)*(.45+hair);
    outgoingLight+=vec3(.89,.54,.48)*lip*max(.0,grain+.04)*fine*.068;
    float boundary=1.-smoothstep(6.,36.,y-min(1617.,1557.+.47*(91.-rest.z)));
    boundary*=smoothstep(-14.,9.,rest.z)*(1.-smoothstep(87.,113.,rest.z));
    float temple=smoothstep(56.,73.,x)*(1.-smoothstep(36.,78.,rest.z))*smoothstep(2.,21.,rest.z);
    temple*=1.-smoothstep(1613.,1648.,y);
    outgoingLight=mandible(outgoingLight,rest,max(boundary,temple)*.94);
    #include <opaque_fragment>
    `
        )
  }
  return m
}
function oralMaterial() {
  const material = new T.MeshBasicMaterial({ side: T.DoubleSide })
  material.userData.open = { value: 0 }
  material.onBeforeCompile = (s) => {
    s.vertexShader =
      'varying vec3 mouthPoint;\n' +
      s.vertexShader.replace(
        '#include <project_vertex>',
        `
    mouthPoint=vec3(uv,transformed.y*1000.+68.2);
    #include <project_vertex>
  `
      )
    s.uniforms.openJaw = material.userData.open
    s.fragmentShader =
      'uniform float openJaw; varying vec3 mouthPoint;\n' +
      s.fragmentShader.replace(
        '#include <color_fragment>',
        `
   #include <color_fragment>
   float x=(mouthPoint.x-.5)*50.,v=mouthPoint.y;
   float edge=sin(3.14159*v);
   float teeth=smoothstep(.14,.41,openJaw)*(1.-smoothstep(14.,21.,abs(x)))*smoothstep(-1.92,-1.45,mouthPoint.z+abs(x)*.032);
   float seam=pow(max(0.,cos(x*.827)),24.);
   float tongue=exp(-pow(abs((v-.8)*5.5),2.))*exp(-x*x/112.);
   vec3 inside=vec3(.037,.003,.006)+vec3(.176,.022,.033)*tongue;
   vec3 enamel=vec3(.49,.366,.315)*(1.-seam*.29)*(1.-.00125*x*x);
   diffuseColor.rgb=mix(inside,enamel,teeth)*edge*(1.-smoothstep(13.,24.,abs(x)));
  `
      )
  }
  return material
}
export function mountFace(parent, rig) {
  const actor = new T.Group()
  actor.name = 'Seoyeon Ahn • 219'
  actor.rotation.y = Math.PI
  actor.scale.setScalar(0.887)
  actor.position.set(0.001, -0.006, 0.001)
  const add = (g, m, name) => {
    const part = new T.Mesh(g, m)
    part.name = name
    actor.add(part)
    return part
  }
  const neck = fitNape(actor)
  const main = complexion(rig.map, true)
  const glass = new T.MeshPhongMaterial({
    color: 0xff9f47,
    opacity: 0.126,
    specular: 0x614133,
    shininess: 69,
    transparent: true,
    depthWrite: false,
  })
  const rim = new T.MeshPhongMaterial({ color: 0x3d404b, specular: 0x484654, side: T.DoubleSide })
  const shell = add(rig.shell, [main, rim, glass], 'Haesol • hair and headset')
  // Join the original earpiece and microphone at the attachment gap
  // previously concealed by the opaque shield.
  const headset = new T.Group()
  headset.name = '219 • radio bridge'
  actor.add(headset)
  const metal = new T.MeshPhongMaterial({ color: 0x262639, specular: 0x60616a, shininess: 38 })
  const trim = new T.MeshPhongMaterial({ color: 0x965535, specular: 0x7f6655 })
  const link = new T.CatmullRomCurve3(
    [
      [99, -25, 26],
      [100, 0, 22],
      [97, 12, 25],
      [88, 13, 41],
      [78, 13, 56],
      [68, 16, 68],
      [63, 17, 73],
    ].map((v) => new T.Vector3(...v).multiplyScalar(0.001))
  )
  headset.add(new T.Mesh(new T.TubeGeometry(link, 28, 0.0025, 8, false), metal))
  for (const [x, y, z, r, d, mat] of [
    [100, -8, 19, 15, 8, metal],
    [105, -8, 19, 11, 4, trim],
    [108, -8, 19, 9, 4, metal],
    [111, -8, 19, 3, 1.5, new T.MeshBasicMaterial({ color: 0x7ce7ea })],
  ]) {
    const stud = new T.Mesh(new T.CylinderGeometry(r * 0.001, r * 0.001, d * 0.001, 28), mat)
    stud.rotation.z = Math.PI / 2
    stud.position.set(x * 0.001, y * 0.001, z * 0.001)
    headset.add(stud)
  }
  const skin = add(rig.skin, complexion(rig.front, false), 'Haesol • face')
  const lashes = add(
    rig.lashes,
    new T.MeshPhongMaterial({ color: 0x251513, side: T.DoubleSide, specular: 0x131019 }),
    'Haesol • lashes'
  )
  const inner = add(rig.cavity, oralMaterial(), 'Haesol • articulation')
  const eyes = corneas(actor, rig.eye, lids)
  parent.add(actor)
  let spring = 0,
    drift = 0
  return (t, dt, gait, amp, yaw, crouch, cover, feeling, look, breath, shut, effort) => {
    const blink = blinkAt(t, shut, effort?.attention)
    const [high, low] = eyes(t, look, cover, blink, feeling, effort)
    const jaw = Math.min(1, Math.max(0, breath))
    inner.material.userData.open.value = jaw
    const weights = skin.morphTargetInfluences
    weights[0] = Math.max(0, -feeling)
    weights[1] = Math.max(0, feeling)
    weights[2] = jaw
    weights[3] = effort?.round || 0
    weights[4] = effort?.spread || 0
    weights[5] = high
    weights[6] = low
    for (const part of [inner, lashes])
      for (let i = 0; i < weights.length; i++) part.morphTargetInfluences[i] = weights[i]
    const h = Math.min(0.04, dt)
    spring += (amp * Math.sin(gait) * 0.85 - yaw * 1.35 - drift) * h * 137
    spring *= Math.exp(-14 * h)
    drift += spring * h
    neck(jaw, drift)
    shell.morphTargetInfluences[0] = jaw
    shell.morphTargetInfluences[1] = drift
    for (const m of [main, skin.material]) m.userData.expression.value.set(feeling, jaw, effort?.heat || 0)
    glass.visible = cover
    glass.opacity = 0.23
  }
}
