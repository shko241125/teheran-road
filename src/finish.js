import * as T from 'three'
import { night, weather } from './weather.js'
// Thin clearcoat over pigmented metal. Use a world-locked analytical light
// field so the reflection moves as a panel rotates. No external HDR files or
// six extra camera passes are needed in either the depot or the street.
const lighting = `
 varying vec3 panelCoords;
 uniform float depotView;
 uniform float urbanNight;
 uniform vec4 squall;
 #ifdef WINDOW_FINISH
   uniform vec4 wiperMounts;
   uniform float sweepPhase;
   // Time since a blade last crossed this patch in the current wipe cycle.
   float droplets(vec2 point,float origin){
      vec2 d=point-vec2(origin,0.);
      float r=length(d);
      float angle=atan(d.y,d.x);
      float cover=smoothstep(.023,.083,angle)*(1.-smoothstep(1.32,1.416,angle))
         *smoothstep(.04,.117,r)*(1.-smoothstep(.575,.65,r));
      float t=acos(clamp(1.-2.*(angle-.051)/1.36,-1.,1.));
      float dt=min(mod(sweepPhase-t,6.2831853),mod(sweepPhase+t,6.2831853));
      return 1.-cover*(1.-.79*smoothstep(.023,4.6,dt));
   }
 #endif
 float patchBox(vec2 uv, vec2 size, float soft){
    vec2 d=abs(uv)-size;
    return 1.-smoothstep(-soft,soft,max(d.x,d.y));
 }
 float grain3(vec3 p){
   p=fract(p*vec3(.1031,.103,.0973));
   p+=dot(p,p.zxy+33.33);
   return fract((p.x+p.y)*p.z);
 }
 vec3 bareRoom(vec3 d,float blur){
    // A line of high soft boxes, opposite cold and warm bounce cards,
    // and a long highlight low along the shoulder.
    float over=smoothstep(.0,.53,d.y);
    vec3 sky=mix(vec3(.045,.051,.072),vec3(.19,.233,.319),over);
    sky+=vec3(.39,.415,.48)*exp(-8.*abs(d.y+.154));
    float ob=blur+.017;
    vec2 ceilUV=d.xz/max(.065,d.y);
    float strip=patchBox(ceilUV-vec2(.48,.16),vec2(.123,1.15),ob+.009)
       +patchBox(ceilUV-vec2(-.68,-.37),vec2(.243,1.55),ob);
    vec2 wallUV=d.zy/max(.05,abs(d.x));
    float card=patchBox(wallUV-vec2(-.24,.44),vec2(1.2,.083),ob*.77);
    float slot=patchBox(wallUV-vec2(.62,.232),vec2(.053,.265),ob);
    vec2 backUV=d.xy/max(.1,abs(d.z));
    float soft=patchBox(backUV-vec2(.2,.47),vec2(.862,.066),ob*.92);
    sky+=vec3(2.97,3.44,4.03)*strip+vec3(1.65,1.96,2.4)*soft;
    sky+=mix(vec3(.91,1.58,1.91),vec3(2.14,1.585,1.28),step(0.,d.x))*(card+slot);
    return sky;
 }
 vec3 boulevard(vec3 d,vec3 origin,float blur){
    // Vertical bands reflect the rhythm of the towers along the boulevard.
    float b=clamp(squall.y,0.,1.);
    float day=1.-urbanNight;
    float level=clamp(d.y*.961,0.,1.);
    vec3 sky=mix(vec3(.084,.147,.328),vec3(.012,.034,.098),level)*1.46;
    sky=mix(sky,mix(vec3(1.785,.8,.47),vec3(.287,.45,.91),smoothstep(.09,.96,level)),day);
    sky=mix(sky,sky.bgr,b*.148);
    float k=max(.001,abs(d.x));
    vec2 street=vec2(origin.z+d.z*25./k,origin.y+d.y*25./k);
    float h=floor(street.x*.043);
    float ht=11.+61.*grain3(vec3(h,.233,2.1));
    float top=(1.-smoothstep(ht-2.,ht+2.,street.y))*smoothstep(.115,.78,k);
    vec2 window=street*vec2(.325,.246);
    vec2 box=abs(fract(window)-.5);
    float bright=1.-smoothstep(.31-blur,.35+blur,max(box.x,box.y));
    float light=grain3(vec3(floor(window),4.1));
    vec3 tower=vec3(.063,.087,.164)+.029*(.5+sin(h*19.));
    tower+=vec3(.67,.58,.51)*smoothstep(.72,.98,light)*bright*(1.+.7*urbanNight);
    float signs=smoothstep(.837,.963,cos(street.x*.45))*patchBox(vec2(0.,street.y-4.),vec2(1.,1.3),.48);
    tower+=mix(vec3(1.7,.13,.243),vec3(.056,1.85,2.08),step(0.,sin(h)))*signs;
    return mix(vec3(.034,.037,.061),mix(sky,tower,top),smoothstep(-.15,.097,d.y));
 }
`
const layer = `
 vec3 direction=normalize(vViewPosition);
 vec3 ray=inverseTransformDirection(reflect(-direction,normal),viewMatrix);
 float grazing=1.-clamp(abs(dot(normal,direction)),0.,1.);
 float glancing=pow(grazing,3.);
 vec3 world=cameraPosition-inverseTransformDirection(direction,viewMatrix)*length(vViewPosition);
 float blur=roughness*.143;
 vec3 studio=depotView>.5?bareRoom(ray,blur):boulevard(ray,world,blur);
 float scale=length(fwidth(panelCoords));
 float moisture=squall.y*(1.-depotView);
 #ifdef WINDOW_FINISH
   vec3 gl=studio*(.157+.47*glancing);
   outgoingLight=outgoingLight*.48+gl+vec3(.012,.023,.034);
   float alpha=depotView>1.5?.154:depotView>.5?.518:opacity;
   diffuseColor.a=alpha<.15?.008:clamp(alpha+.416*glancing+.087*max(gl.x,gl.y),alpha,.968);
   if(moisture>.05 && panelCoords.z<-.278){
     vec2 local=vec2(panelCoords.x,(panelCoords.y-wiperMounts.z)*wiperMounts.w);
     float bead=min(droplets(local,wiperMounts.x),droplets(local,wiperMounts.y));
     vec2 cells=local*vec2(64.,43.);
     vec2 cell=floor(cells);
     float raw=grain3(vec3(cell,1.377));
     vec2 seed=vec2(raw,grain3(vec3(cell,2.56)));
     vec2 delta=fract(cells)-.183-.625*seed;
     delta.y+=.063*sin(squall.x*1.43+seed.x*9.5);
     float activeBead=smoothstep(.52,.987,seed.y);
     float r=length(delta)*5.;
     float k=moisture*bead*activeBead*(1.-smoothstep(.26,1.03,r));
     float edge=smoothstep(.02,.12,delta.y);
     outgoingLight+=k*(.046+edge*.71)*vec3(.63,.85,1.19);
     diffuseColor.a+=k*(.49-.1*urbanNight)*(1.-diffuseColor.a);
   }
 #else
   float fleck=grain3(floor(panelCoords*410.))-.43;
   float visibility=1.-smoothstep(.001,.008,scale);
   float foil=.061+.046*moisture+.47*glancing;
   vec3 pigment=diffuseColor.rgb;
   outgoingLight+=studio*(foil+.16*pigment)+pigment*(.11+grazing*.207);
   outgoingLight+=visibility*fleck*(.142*pigment+.031)*(.25+studio);
   outgoingLight*=1.-.068*moisture;
 #endif
 #include <opaque_fragment>
`
export function coachFinish(color, glazed = false) {
  const material = new T.MeshPhysicalMaterial({
    color,
    metalness: glazed ? 0.06 : 0.24,
    roughness: glazed ? 0.138 : 0.279,
    clearcoat: glazed ? 0.82 : 0.99,
    clearcoatRoughness: glazed ? 0.173 : 0.141,
    transparent: glazed,
    opacity: glazed ? 0.536 : 1,
    depthWrite: !glazed,
    side: T.DoubleSide,
  })
  material.forceSinglePass = true
  if (glazed) {
    material.defines.WINDOW_FINISH = 1
    material.userData.wiperMounts = { value: new T.Vector4(-0.533, 0.226, 0.91, 1.944) }
    material.userData.sweepPhase = { value: 0 }
  }
  const depotView = { value: 0 }
  material.onBeforeRender = (_, scene) => {
    depotView.value = scene?.userData?.occupant ? 2 : scene?.userData?.depot ? 1 : 0
  }
  material.onBeforeCompile = (s) => {
    s.uniforms.depotView = depotView
    s.uniforms.urbanNight = night
    s.uniforms.squall = weather
    if (glazed) {
      s.uniforms.wiperMounts = material.userData.wiperMounts
      s.uniforms.sweepPhase = material.userData.sweepPhase
    }
    s.vertexShader =
      'varying vec3 panelCoords;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n panelCoords=position;')
    s.fragmentShader = lighting + s.fragmentShader.replace('#include <opaque_fragment>', layer)
  }
  material.customProgramCacheKey = () => (glazed ? 'laminatedGlass:1' : 'bodyFinish:1')
  return material
}
