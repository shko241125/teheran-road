import { physicalX, vertical } from './cranium.js'
import * as T from 'three'
import { aperture, fixation, centre, orbital } from './eye-motion.js'
import { night } from './weather.js'

// Coordinates on the tear film are measured from the iris at rest. Separate
// the iris parallax from the corneal catchlights and the occluding upper lid.
const vertexShader = `
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`
const fragmentShader = `
 varying vec2 locationPx,edges,viewFacing;
 uniform vec2 gaze;
 uniform float shield,evening;
 uniform vec3 irisMotion,beacon;
 float square(float a){return a*a;}
 float random2(vec2 p) {
   vec3 q=fract(p.xyx*vec3(.1073,.1031,.0973));
   q+=dot(q,q.yzx+37.49);
   return fract((q.x+q.y)*q.z);
 }
 float fibre(float phase,float freq,float blur){
   vec2 v=vec2(phase*freq,1.499);
   float rate=fract(v.x);
   float x=mix(random2(floor(v)),random2(floor(v)+vec2(1.,0.)),smoothstep(.0,1.,rate));
   return (x-.5)*(1.-smoothstep(.64,1.33,blur*freq));
 }
 void main(){
   float u=edges.x, v=edges.y;
   float up=irisMotion.x,down=1.-irisMotion.y;
   float aperture=clamp((v-up)/max(.002,down-up),0.,1.);
   // A shallow convex lens over the stroma. The iris sits back from the
   // surface, so it appears to shift with respect to the reflected light.
   vec2 view=viewFacing*vec2(1.,-1.);
   // Seoyeon faces +Z in the GLB; the original procedural head faces -Z.
   vec2 aim=gaze;
   vec2 target=beacon.xy;
   #ifdef SCANNED_LIDS
   aim.x=-aim.x;
   target.x=-target.x;
   #endif
   vec2 relative = locationPx-aim;
   float dome = 1.-smoothstep(24.,47.,length(relative));
   vec2 disk=(relative-view*(2.63+1.23*dome))*vec2(.03335,.0333);
   disk.x*=1.-.038*abs(view.x);
   disk*=1.-.066*min(1.,dot(disk,disk));
   float r=length(disk),b=atan(disk.y,disk.x+.0001);
   float aa=clamp(fwidth(r)*.51,.016,.19);
   float limbus=1.-smoothstep(.934-aa,1.015+aa,r);
   float burn=smoothstep(.18,.445,r)*(1.-smoothstep(.728,.956,r));
   float pixel=aa/max(.24,r);
   float angle=b+.033*cos(7.*b+3.8*r)+.021*sin(22.*b+r)+.066*(r-.54);
   float spokes=fibre(angle,17.,pixel)+.72*fibre(angle-r*.11,31.,pixel)+.28*fibre(angle+r*.101,49.,pixel);
   float collarette=exp(-square((r-.56-.043*cos(11.*b)-.017*sin(19.*b))*17.));
   float sun=.34+.187*disk.y+.385*spokes+.16*collarette+.083*cos(19.*r+2.77*sin(9.*b));
   vec3 brown=mix(vec3(.098,.059,.053),vec3(.531,.342,.186),clamp(sun,0.,1.));
   brown*=.6+.49*burn;
   // The secondary arc reflects the warm pavement beneath the horizon.
   float arc=exp(-square((r-.78)*12.))*smoothstep(.34,.79,disk.y);
   brown+=arc*vec3(.073,.044,.019);
   brown=mix(brown,vec3(.072,.046,.042),smoothstep(.754,.969,r));
   float pupil=.415+irisMotion.z;
   vec3 iris=mix(vec3(.018,.016,.022),brown,smoothstep(pupil-aa,pupil+.044+aa,r));
   vec3 white=mix(vec3(.55,.338,.312),vec3(.702,.665,.64),smoothstep(.01,.302,u));
   white=mix(white,vec3(.521,.399,.377),smoothstep(.583,1.,u));
   float tearDuct=exp(-square((u-.076)/.081)-square((v-.53)/.34));
   white=mix(white,vec3(.63,.283,.21),tearDuct*.83);
   float veins=0.;
   for(int i=0;i<5;++i){
      float k=float(i);
      float wave=.155+k*.172+.087*sin(u*(7.+k)+2.9*k)+.016*cos(46.*u+.117*k)+.008*cos(152.*u+5.*k);
      veins+=exp(-square((v-wave)*98.));
   }
   white*=1.-vec3(.03,.177,.205)*veins*(1.-smoothstep(.11,.33,min(u,1.-u)));
   white*=1.-.085*(1.-smoothstep(.944,1.171,r));
   #ifdef SCANNED_LIDS
   iris*=vec3(.81,.755,.763);
   white*=vec3(.99,.969,.954)*(.64+.36*sin(3.14159*u));
   #endif
   vec3 c=mix(white,iris,limbus);
   float occlusion=1.-.48*exp(-4.72*aperture)-.148*exp(-9.35*(1.-aperture));
   float warm = 1.-.156*pow(abs(2.*u-1.),1.52);
   c*=occlusion*(.957-.11*evening)*warm;
   c*=1.-.216*shield;
   // Horizon strip and two distinct reflected sources at eye height.
   vec2 cornea=locationPx-aim*.45-view*14.25;
   float broadBand=exp(-square((cornea.y+9.6+.004*cornea.x*cornea.x)*.113))*(1.-smoothstep(12.,43.,abs(cornea.x)));
   c+=vec3(.066,.086,.105)*broadBand*(1.-.3*evening);
   vec2 lamp=cornea+vec2(-8.11,9.56);
   lamp.x-=lamp.y*.31;
   vec2 reach=abs(lamp);
   float lowpass=aa*14.;
   float catchlight=(1.-smoothstep(.86,2.29+lowpass,max(reach.x*.65,reach.y)))*.68;
   vec2 streak=vec2(lamp.x-4.4,lamp.y+1.12);
   catchlight+=.36*exp(-dot(streak,streak)*.34);
   catchlight+=.1*exp(-square((cornea.y-12.+.022*cornea.x*cornea.x)*.524))*limbus;
   catchlight+=.125*exp(-dot(lamp,lamp)*.021);
   vec2 second=cornea+vec2(11.46,5.2);
   vec2 pane=abs(cornea+vec2(5.4,10.6));
   float window=(1.-smoothstep(1.4,2.54,pane.y))*(1.-smoothstep(5.5,6.63,pane.x));
   c+=vec3(.085,.131,.17)*window*(1.-.4*shield)*smoothstep(.025,.22,aperture);
   catchlight+=.25*exp(-dot(second,second)*.219);
   catchlight*=1.-.26*evening-.11*shield;
   c+=vec3(.96,.994,1.)*catchlight*smoothstep(.017,.148,aperture);
   // A warm local reflection remains on the convex film as the
   // pupil follows the screen target. Clip it to both moving margins.
   if(beacon.z>.0){
     vec2 lightDelta=cornea-target;
     float halo=exp(-dot(lightDelta,lightDelta)*.054);
     float pin=exp(-dot(lightDelta,lightDelta)/(1.54+aa*11.));
     c+=vec3(.91,.741,.39)*(.22*halo+.74*pin)*beacon.z*
       smoothstep(.03,.19,aperture)*(1.-smoothstep(.81,.98,aperture));
   }
   float water=exp(-square((aperture-.952)*24.))*(.65+.19*sin(23.*u)+.14*cos(72.*u));
   c+=vec3(.13,.142,.158)*water*smoothstep(.032,.19,u)*(1.-smoothstep(.68,.95,u));
   c+=vec3(.134,.128,.154)*tearDuct*exp(-square((v-.46)*9.));
   float fade=smoothstep(.0,.065,v)*(1.-smoothstep(.945,1.,v))*smoothstep(.0,.069,u)*(1.-smoothstep(.915,1.,u));
   fade*=smoothstep(up-.044,up+.026,v)*(1.-smoothstep(down-.017,down+.038,v));
   #ifdef SCANNED_LIDS
   fade=smoothstep(up-.078,up+.055,v)*(1.-smoothstep(down-.06,down+.066,v));
   c*=1.-.225*exp(-4.82*aperture)-.13*exp(-9.*(1.-aperture));
   c+=vec3(.094,.055,.041)*exp(-square((aperture-.904)*23.))*sin(u*3.14159);
   #endif
   gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(2.2)),fade);
   #include <colorspace_fragment>
 }
`
export function eyes(parent, eyeline, scale) {
  const points = [],
    st = [],
    region = [],
    ids = []
  const cols = 56,
    rows = 20
  for (const s of [-1, 1]) {
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        const u = i / cols,
          v = j / rows
        const { x, top, bottom, edge } = orbital(s, u)
        const h = top + (bottom - top) * v
        const n = points.length / 3
        const bulge = edge * Math.sin(Math.PI * v)
        points.push(
          physicalX(x * scale, h) * 0.001,
          vertical(h) * 0.001,
          eyeline(x, h) - 0.000315 - 0.000764 * bulge
        )
        st.push(u, v)
        // Evaluate the disk in physical space. A horizontal adjustment to
        // the socket must not compress the circular iris with the skin UVs.
        region.push(
          (physicalX(x * scale, h) - physicalX(centre(s) * scale, 565)) / scale,
          (vertical(s > 0 ? 568.1 : 568.9) - vertical(h)) / scale
        )
        if (i && j) ids.push(n - cols - 2, n - 1, n, n, n - cols - 1, n - cols - 2)
      }
  }
  const g = new T.BufferGeometry()
  for (const [name, data, n] of [
    ['position', points, 3],
    ['uv', st, 2],
    ['region', region, 2],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, n))
  g.setIndex(ids)
  return corneas(parent, g)
}
export function corneas(parent, g, margins = aperture) {
  const gaze = { value: new T.Vector2() },
    shield = { value: 0 },
    beacon = { value: new T.Vector3() },
    irisMotion = { value: new T.Vector3() }
  const evening = { value: 0 }
  const material = new T.ShaderMaterial({
    defines: margins === aperture ? {} : { SCANNED_LIDS: 1 },
    uniforms: { gaze, shield, irisMotion, evening, beacon },
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader,
    fragmentShader,
  })
  const eyes = new T.Mesh(g, material)
  eyes.name = 'Haesol • corneas'
  eyes.onBeforeRender = (_, scene) => {
    evening.value = scene.userData.depot ? 0 : night.value
  }
  parent.add(eyes)
  let pupil = 0.025,
    lastTime = -1
  return (time, look, cover, shut, feeling, effort) => {
    const dt = Math.min(0.12, Math.max(0, time - lastTime))
    lastTime = time
    gaze.value.set(...fixation(time, look, feeling, effort))
    const b = effort?.beacon
    if (b)
      beacon.value.set(
        b.look * 23,
        b.down * 3.71 - 4.6,
        Math.min(1, Math.abs(b.look) * 2.6 + Math.abs(b.down) * 0.44)
      )
    else beacon.value.set(0, 0, 0)
    const light =
      -0.044 * beacon.value.z + (cover ? 0.046 : 0) + evening.value * 0.076 + 0.018 * Math.sin(0.914 * time)
    pupil += (light - pupil) * (1 - Math.exp(-dt * 4.67))
    const margin = margins(feeling, shut, gaze.value.y)
    irisMotion.value.set(...margin, pupil)
    shield.value = cover ? 1 : 0
    eyes.visible = shut < 0.934
    return margin
  }
}
