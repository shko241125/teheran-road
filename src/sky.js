import { lighting } from './lighting.js'
import { wheelSpray } from './spray.js'
import { night, weather, airShader, drizzle } from './weather.js'
import * as T from 'three'
import { streetPlane } from './square-ground.js'
import { coverage } from './ground.js'
import asphalt from './asphalt.jpg'
import { vert, finish, noise } from './glsl.js'
export { vert, finish, noise }
export function atmosphere(scene) {
  const drops = drizzle(scene),
    spray = wheelSpray(scene)
  const sky = new T.Mesh(
    new T.SphereGeometry(1400, 48, 24),
    new T.ShaderMaterial({
      uniforms: { night, weather },
      side: T.BackSide,
      depthWrite: false,
      vertexShader: vert,
      fragmentShader:
        `varying vec3 P; uniform vec4 weather;` +
        airShader +
        noise +
        `
 void main(){
 vec3 d=normalize(P-cameraPosition);
 float h=max(d.y,0.);
 float w=smoothstep(-.55,1.,-d.z);
 vec3 col=mix(vec3(.93,.54,.6),vec3(1.,.62,.41),w);
 col=mix(col,vec3(.83,.39,.57),smoothstep(.01,.23,h));
 col=mix(col,vec3(.32,.27,.56),smoothstep(.09,.45,h));
 col=mix(col,vec3(.035,.09,.24),smoothstep(.32,.88,h));
 vec2 p=d.xz/(h+.055)*vec2(1.45,3.2);
 float cloud=noise2(p*.45)*.52+noise2(p)*.28+noise2(p*2.4)*.14+noise2(p*6.)*.06;
 col+=smoothstep(.48,.8,cloud)*vec3(.24,.12,.1)*(1.-smoothstep(.19,.67,h));
 float l=length(d-normalize(vec3(-.069,.129,-1.)));
 col+=vec3(.24,.29,.11)*exp(-l*5.)+vec3(.12,.16,.12)*exp(-l*17.);
 col=mix(col,vec3(1.,1.,.83),1.-smoothstep(.043,.045,l));
 float rain=weather.y;
 vec3 deep=twilight(d)+vec3(.055,.035,.087)*(1.-smoothstep(.0,.2,h));
 deep=mix(deep,vec3(.014,.024,.078),smoothstep(.13,.73,h));
 vec2 astro=d.xy*vec2(162.,162.)/max(.16,abs(d.z));
 vec2 tile=floor(astro);
 vec2 pt=fract(astro)-.5;
 float star=step(.985,H(tile))*(1.-smoothstep(.0,.14,length(pt)))*smoothstep(.04,.59,h);
 float moon=length(d-normalize(vec3(.12,.168,1.)));
 float disc=1.-smoothstep(.0294,.0307,moon);
 deep+=vec3(.78,.96,1.)*(star*.69+exp(-15.*moon)*.42+exp(-36.*moon)*.36);
 float sea=noise2(d.xy*113.)*.52+noise2(d.xy*260.)*.25;
 deep=mix(deep,vec3(.95,.951,.83)-.19*sea,disc);
 float cover=smoothstep(.42,.84,cloud);
 deep=mix(deep,twilight(d)*.91+vec3(.04,.029,.04),cover*(.47+rain*.5));
 col=mix(col,deep,night);
 col=mix(col,vec3(.259,.314,.468)+.09*cloud,rain*(.49-.24*night));
 ` +
        finish,
    })
  )
  scene.add(sky)
  const { hemi, sun } = lighting(scene)
  // A neutral surface keeps the street lit while the detail texture
  // is still in flight on a slow connection.
  const fallback = new T.DataTexture(new Uint8Array([128, 123, 126, 255]), 1, 1)
  fallback.needsUpdate = true
  // Leave the network to the first drive, the district and the crew.
  // Decoding can also happen off the paint path.
  render.paving = () => {
    const image = new Image()
    image.decoding = 'async'
    image.fetchPriority = 'low'
    image.src = asphalt
    image
      .decode()
      .then(() => {
        const surface = new T.Texture(image)
        surface.wrapS = surface.wrapT = T.RepeatWrapping
        surface.anisotropy = 4
        surface.needsUpdate = true
        uniforms.paving.value = surface
        fallback.dispose()
        performance.mark('asphalt')
      })
      .catch(() => {})
  }
  const target = new T.WebGLRenderTarget(640, 360, { depthBuffer: true, minFilter: T.LinearFilter })
  const uniforms = {
    night,
    weather,
    paving: { value: fallback },
    lanes: { value: coverage() },
    mirror: { value: target.texture },
    resolution: { value: new T.Vector2() },
    reflections: { value: 1 },
    car: { value: new T.Vector3() },
    footprint: { value: new T.Vector2() },
  }
  const road = new T.Mesh(
    streetPlane(),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: vert,
      fragmentShader:
        `
 varying vec3 P;
 uniform vec2 resolution;
 uniform vec3 car;
 uniform vec2 footprint;
 uniform sampler2D mirror,paving,lanes;
 uniform vec4 weather;
 uniform float reflections;
 ` +
        airShader +
        noise +
        `
 void main(){
   vec2 uv=gl_FragCoord.xy/resolution;
   float dist=distance(P,cameraPosition);
   float a=texture2D(paving,P.xz*.16).g;
   float b=texture2D(paving,P.xz*vec2(.053,.027)).r;
   float puddle=noise2(P.xz*vec2(.36,.135));
   float grit=(a-.48)*.36+(b-.5)*.22;
   float wet=smoothstep(.18,.79,puddle-.16*grit+weather.y*.17);
   if(weather.y>.01&&dist<43.&&wet>.18){
     vec2 xy=P.xz*2.6;
     float id=H(floor(xy));
     float t=fract(weather.x*(1.45+id*.64)+id*8.);
     float radius=length(fract(xy)-.5);
     float ring=(1.-smoothstep(.0,.072,abs(radius-t*.47)))*(1.-t);
     grit+=.072*wet*ring*weather.y*(1.-smoothstep(12.,43.,dist));
   }
   vec2 off=vec2(.032,.105)*(grit+(.5-puddle)*.047)*min(1.,18./dist);
   vec2 uv2=vec2(uv.x,1.-uv.y)+off*1.6;
   vec3 reflection=pow(texture2D(mirror,clamp(uv2,.001,.999)).rgb,vec3(.455));
   vec3 col=vec3(.102,.102,.16)+grit*.76;
   col*=mix(vec3(1.),vec3(.52,.62,.77),night);
   col+=mix(mix(vec3(.24,.16,.24),vec3(.08,.11,.21),night),reflection,reflections)*(.15+wet*.26+smoothstep(5.,100.,dist)*.16);
   vec3 land=texture2D(lanes,(P.xz+vec2(430.,500.))/vec2(1024.,4096.)).rgb;
   vec2 joints=abs(fract((P.xz+vec2(.42,.28))*vec2(.87,1.166))-.5);
   float edge=max(joints.x,joints.y);
   float pressure=smoothstep(.457,.499,edge)*(1.-smoothstep(9.,33.,dist));
   vec3 stone=vec3(.233,.227,.259)+.65*grit+vec3(.047,.051,.052)*noise2(P.xz*.47)-.069*pressure;
   stone*=mix(vec3(1.),vec3(.48,.54,.73),night);
   stone+=reflection*(reflections*.103*(.55+wet));
   stone=mix(stone,vec3(.115,.208,.18)+grit*.9,land.b*.91);
   // The green-only channel distinguishes footpaths and red cycle lanes.
   float path=(1.-smoothstep(.03,.24,land.r))*smoothstep(.08,.384,land.g);
   vec3 surface=mix(vec3(.34,.327,.34),vec3(.38,.136,.096),smoothstep(.53,.88,land.g));
   surface*=mix(vec3(1.),vec3(.45,.48,.62),night);
   stone=mix(stone,surface+grit*.55-pressure*.067+reflection*wet*.14,path);
   // Local paving runs diagonally toward Glass Tower. Apply before the
   // road mask so none of the tile seams can cross a marked carriageway.
   if(P.z>2433.&&P.z<2515.&&P.x<67.&&P.x>-14.){
      vec2 p=P.xz-vec2(13.95,2468.2);
      vec2 plaza=mat2(-.682318,.731055,.731055,.682318)*p;
      vec2 qp=plaza*vec2(.82,1.31);
      vec2 joints=abs(fract(qp)-.5);
      float jointsY=smoothstep(.467,.497,max(joints.x,joints.y));
      float group=H(floor(qp));
      float lateral=abs(plaza.x);
      float inset=1.-smoothstep(.083,.114,min(abs(lateral-2.39),abs(lateral-6.08)));
      float bands=1.-smoothstep(.063,.098,abs(fract(plaza.y/7.64)-.5)*7.64);
      float aisle=1.-smoothstep(6.07,6.18,lateral);
      vec3 rock=mix(vec3(.346,.341,.362),vec3(.468,.467,.462),aisle);
      rock*=.89+group*.22-.21*jointsY-.338*inset-.215*bands;
      rock=mix(rock,reflection,.13*reflections+.16*wet)+.635*grit;
      rock*=mix(vec3(1.),vec3(.46,.526,.647),night);
      rock+=vec3(.461,.259,.13)*exp(-.217*abs(plaza.y-11.43))*night;
      float edge=max(max(lateral-26.,plaza.y+.43*lateral-45.),6.-plaza.y);
      stone=mix(stone,rock,1.-smoothstep(-.12,.06,edge));
   }
   // Paving and flush marker lights in front of the convention halls.
   // Keep the road coverage mask authoritative over these decorative slabs.
   if(P.x>111.&&P.x<337.&&P.z>2240.&&P.z<2491.){
      vec2 p=P.xz-vec2(204.,2439.);
      vec2 slab=vec2(p.x-.068*p.y,p.y+.068*p.x);
      vec2 stoneCell=slab*vec2(.62,1.32);
      vec2 between=abs(fract(stoneCell)-.5);
      float grout=smoothstep(.456,.506,max(between.x,between.y));
      float width=smoothstep(.452,.46,abs(fract(slab.y*.0367)-.5));
      float marble=H(floor(stoneCell));
      vec3 tile=vec3(.398,.411,.446)*(.87+.24*marble-.26*grout-.15*width);
      float seam=smoothstep(.482,.497,abs(fract(slab.x*.092)-.5));
      tile+=vec3(.13,.128,.123)*seam;
      tile=mix(tile,reflection,.19+.29*wet);
      vec2 dial=(P.xz-vec2(149.27,2440.08))*vec2(1.23,1.);
      float d=length(dial);
      if(d<16.225){
        float spoke=abs(fract(atan(dial.y,dial.x)*5.09296)-.5);
        float edge=abs(fract((d-1.)*.328)-.5);
        float border=smoothstep(.428,.46,edge)+smoothstep(.464,.499,spoke);
        float rim=smoothstep(14.98,15.18,d);
        tile=mix(tile,vec3(.56,.535,.47)+grit*.48-.126*border-.123*rim,.84);
        tile+=vec3(.32,.22,.1)*(1.-smoothstep(.062,.105,abs(d-15.78)));
      }
      tile*=1.-.6*(1.-smoothstep(4.62,5.9,length(P.xz-vec2(151.24,2439.27))));
      tile*=1.-.31*(1.-smoothstep(1.26,2.3,length(vec2(mod(p.x+3.88-1.16,7.76)-3.88,slab.y+21.18))))*step(171.,P.x)*step(P.x,216.);
      tile*=mix(vec3(1.),vec3(.328,.39,.647),night);
      float light=seam*step(.943,fract(slab.y*.287));
      tile+=vec3(.87,.74,.68)*light;
      stone=mix(stone,tile,1.-smoothstep(2486.,2491.,P.z));
   }
   col=mix(stone,col,smoothstep(.13,.79,land.r));
   col+=vec3(.013,.008,.004)*land.r*(1.-land.g);
   vec2 q=P.xz-car.xy;float s=sin(car.z),c=cos(car.z);
   q=mat2(c,-s,s,c)*q;
   q*=vec2(1.93,4.58)/footprint;
   col+=vec3(.6,.038,.012)*exp(-abs(abs(q.x)-.7)*3.-abs(q.y-2.52)*.77)*(.66+wet);
   col+=vec3(.17,.2,.25)*exp(-abs(abs(q.x)-.83)*.6-abs(q.y+5.)*.33);
   col*=1.-.84*exp(-pow(abs(q.x)*.76,4.)-pow(abs(q.y)*.41,4.));
   float forward=-q.y;
   float beam=step(2.3,forward)*(1.-smoothstep(5.,33.,forward))*(1.-smoothstep(1.14,2.135,abs(q.x)*6./max(7.,forward)));
   col+=night*.26*vec3(.69,.81,1.)*beam*(.78+1.24*grit);
   col=mix(col,mix(vec3(.85,.55,.62),twilight(normalize(P-cameraPosition)),night),smoothstep(110.,640.,dist));
 ` +
        finish,
    })
  )
  road.rotation.x = -Math.PI / 2
  road.position.z = 1350
  scene.add(road)
  const reflected = new T.PerspectiveCamera(),
    dir = new T.Vector3()
  const rear = new T.PerspectiveCamera(36, 3.4, 0.15, 430)
  const warm = new T.Color(0xffd1ac),
    cold = new T.Color(0x9bbdff),
    dawn = new T.Color(0xd98c9f),
    dark = new T.Color(0x263557)
  // Both side mirrors share a rear pass and sample separate parts of it.
  // Mirror images stay out of the water/reflection pass and never read
  // from a texture being written. Drop to the static mirror on low quality.
  const sideTarget = new T.WebGLRenderTarget(384, 100, {
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  })
  const mirrorCoat = new T.MeshBasicMaterial({ map: sideTarget.texture, color: 0xe9f5ff, fog: false })
  const side = new T.PerspectiveCamera(35, 3.84, 0.25, 382)
  let lastSide = -1e9,
    priorCar = null
  const hallScene = new T.Scene()
  hallScene.fog = scene.fog
  return render
  function render(
    renderer,
    camera,
    x,
    z,
    a,
    level,
    inset,
    player,
    inside = false,
    time = 0,
    game,
    brake,
    room
  ) {
    hemi.intensity = 1.68 - night.value * 0.67
    sun.intensity = 2.3 - night.value * 1.04
    sun.color.copy(warm).lerp(cold, night.value)
    scene.fog.color.copy(dawn).lerp(dark, night.value)
    scene.fog.density = 0.00235 + weather.value.y * 0.00048
    // Lights, windows, treads and seating below the road cannot be reflected
    // in its top face. Keep the main view separate from the planar mirror.
    camera.layers.enable(2)
    sky.position.copy(camera.position)
    uniforms.car.value.set(x, z, a)
    uniforms.footprint.value.set(player?.fit?.width ?? 1.93, player?.fit?.length ?? 4.58)
    renderer.getDrawingBufferSize(uniforms.resolution.value)
    if (room?.sealed) {
      // Render a view list. Objects keep their original parents, transforms
      // and visibility for the very next frame, even if the door reappears.
      const list = hallScene.children
      list[0] = hemi
      list[1] = sun
      list[2] = room.group
      list[3] = room.actor
      uniforms.reflections.value = 0
      renderer.render(hallScene, camera)
      return
    }
    uniforms.reflections.value = level ? 1 : 0
    if (level) {
      const w = Math.max(1, Math.round(uniforms.resolution.value.x * (level === 2 ? 0.5 : 0.3)))
      target.setSize(w, Math.max(1, Math.round(w / camera.aspect)))
      reflected.copy(camera)
      reflected.layers.disable(2)
      reflected.position.y *= -1
      camera.getWorldDirection(dir)
      dir.y *= -1
      reflected.lookAt(dir.add(reflected.position))
      road.visible = false
      renderer.setRenderTarget(target)
      // The line from the mirrored camera to the actor only intersects
      // dry stone if both are in the hall. Stone uses its own reflection.
      const show = room?.actor?.visible
      if (room?.omit) for (const body of room.omit) body.visible = false
      if (show) room.actor.visible = false
      try {
        renderer.render(scene, reflected)
      } finally {
        if (show) room.actor.visible = true
        if (room?.omit) for (const body of room.omit) body.visible = true
      }
      renderer.setRenderTarget(null)
      road.visible = true
    }
    const useMirror =
      inside && level > 0 && (camera.aspect > 1.03 || Math.abs(Math.sin(camera.rotation.y + a)) > 0.38)
    if (useMirror && (time - lastSide > (level === 2 ? 0.066 : 0.104) || priorCar !== player)) {
      lastSide = time
      side.position.set(x - 1.77 * Math.sin(a), 1.275, z + 1.77 * Math.cos(a))
      side.rotation.set(-0.064, Math.PI - a, 0, 'YXZ')
      player.root.visible = false
      uniforms.reflections.value = 0
      renderer.setRenderTarget(sideTarget)
      renderer.render(scene, side)
      renderer.setRenderTarget(null)
      player.root.visible = true
      uniforms.reflections.value = level ? 1 : 0
    }
    if (priorCar && (!useMirror || priorCar !== player))
      for (const { pane, backing } of priorCar.mirrors) pane.material = backing
    if (useMirror && priorCar !== player) for (const { pane } of player.mirrors) pane.material = mirrorCoat
    priorCar = useMirror ? player : null
    drops(true, level)
    spray(game, inside ? 0 : level, uniforms.resolution.value.y, brake)
    renderer.render(scene, camera)
    drops(false, level)
    spray(null)
    if (inset) {
      const { width, height, left, bottom } = inset
      const top = innerHeight - bottom
      rear.aspect = width / height
      rear.updateProjectionMatrix()
      const beyondTail = player.fit.length * 0.5 + 0.26
      rear.position.set(x - Math.sin(a) * beyondTail, 1.48, z + Math.cos(a) * beyondTail)
      rear.rotation.set(-0.066, Math.PI - a, 0, 'YXZ')
      renderer.setViewport(left, top, width, height)
      renderer.setScissor(left, top, width, height)
      renderer.setScissorTest(true)
      uniforms.reflections.value = 0
      renderer.render(scene, rear)
      renderer.setScissorTest(false)
      renderer.setViewport(0, 0, innerWidth, innerHeight)
    }
  }
}
