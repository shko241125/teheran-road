import * as T from 'three'
import { finish, noise, vert } from './glsl.js'
import { night, weather } from './weather.js'
import { pools } from './grove-plan.js'

// Rendering the lower pools and rain on the same plane as the paving
// would reflect boots inside the water. Each basin has its own meniscus.
// Mirror the planes of both towers in metres and break up their reflection
// with refraction normals. No extra render target on a phone.
const stone = `
varying vec3 P;
varying vec2 U;
uniform float night;
uniform vec4 weather;
float seam(float cell,float radius){
 float fw=clamp(fwidth(cell)*.48,.00025,.5);
 float d=abs(fract(cell+.5)-.5);
 return (1.-smoothstep(radius-fw,radius+fw,d))*min(1.,radius/fw);
}
float rectangle(vec2 p,vec2 b){
 vec2 e=abs(p)-b;
 return min(max(e.x,e.y),0.)+length(max(e,vec2(0.)));
}
float distanceToBeds(vec2 p) {
 float d=rectangle(p-vec2(64.1,526.),vec2(1.8,5.8));
 d=min(d,rectangle(p-vec2(64.1,541.),vec2(1.8,3.9)));
 d=min(d,rectangle(p-vec2(62.4,550.5),vec2(6.12,3.7)));
 d=min(d,rectangle(p-vec2(55.4,505.7),vec2(2.8,8.1)));
 d=min(d,rectangle(p-vec2(55.4,469.),vec2(2.8,7.4)));
 return min(d,rectangle(p-vec2(111.,556.),vec2(14.,2.7)));
}
vec3 mirror(vec3 v,float time) {
 vec3 hit=P;
 float east=(132.37-P.x)/max(.01,v.x), west=(516.-P.z)/min(-.01,v.z);
 float back=(69.56-P.x)/max(.01,v.x);
 bool lobby=P.z<516.;
 float t=lobby?back:east;
 bool nearWing=!lobby&&v.z<0.&&west>0.&&P.x+v.x*west<126.&&P.x+v.x*west>69.&&west<t;
 if(nearWing)t=west;
 hit+=t*v;
 vec3 env=mix(vec3(.988,.742,.556),vec3(.356,.582,.805),smoothstep(.0,.7,v.y));
 env=mix(env,vec3(.124,.193,.301),night);
 // Evaluate derivatives on both sides of the sky/window boundary.
 // An early return leaves adjacent GPU lanes without the input to fwidth.
 bool outside=t<=0.||hit.y>159.||(!nearWing&&((hit.z>560.||hit.z<506.)&&!lobby || v.x<0.));
 vec2 g=vec2(nearWing?hit.x:hit.z,hit.y)/vec2(1.84,4.23);
 float hood=max(seam(g.x,.056),seam(g.y,.034));
 float lit=step(.76,H(floor(g)));
 vec3 tint=env*(.43+hood*.24)+vec3(.08,.098,.111);
 return outside?env:tint+vec3(1.,.724,.387)*lit*(.16+.35*night)*(1.-hood)+.095*hood;
}
void main(){
 vec2 p=P.xz;
 float t=weather.x;
 vec3 v=normalize(P-cameraPosition);
 vec3 r=vec3(v.x,-v.y,v.z);
 float f=pow(1.-clamp(-v.y,0.,1.),3.);
 float n=noise2(p*2.24);
 float grit=noise2(p*47.);
 float tide=.5+.5*sin(p.x*6.-p.y*3.+n+t*2.);
 #ifdef WATER
  vec2 q=p-vec2(75.1,544.4);
  float wave=sin(18.*length(q)-t*4.4)*exp(-.33*length(q));
  vec2 w=vec2(noise2(p*vec2(2.4,5.)-.46*t),noise2(p*vec2(9.,3.)+.37*t))-.5;
  r.xz+=.073*w+.026*wave;
  r.y+=.129*w.y+.041*tide;
  vec3 bed=vec3(.06,.282,.249)+vec3(.27,.35,.294)*(.165+.19*grit+.123*n);
  vec2 joints=p*4.17+w*.26;
  bed*=1.-.29*max(seam(joints.x,.034),seam(joints.y,.034));
  float border=min(min(U.x,1.-U.x),min(U.y,1.-U.y));
  bed+=vec3(.36,.83,.743)*(.73+.17*tide)*exp(-border*34.);
  bed+=vec3(.275,.64,.544)*pow(max(0.,tide-abs(w.y)),7.);
  bed*=1.-.43*night;
  vec3 col=mix(bed,mirror(r,t),.31+.44*f);
  col+=vec3(.98,.669,.342)*max(0.,wave)*.22;
  float flare=pow(max(.0,dot(normalize(r),normalize(vec3(.877,.37,-.32)))),213.);
  col+=vec3(1.,.793,.39)*flare;
 #else
  float block=floor(p.y/.89);
  vec2 uv=vec2(p.x/1.63+.5*mod(block,2.),p.y/.89);
  float dark=step(.883,H(floor(uv)*7.113));
  float joint=max(seam(uv.x,.0031),seam(uv.y,.0051));
  float edge=max(seam(uv.x+.005,.0019),seam(uv.y+.01,.0029));
  float fleck=H(floor(uv));
  vec3 slab=mix(vec3(.64,.61,.589),vec3(.394,.392,.396),dark);
  slab*=.889+.116*fleck+.086*(n-.5)+.146*(grit-.5)-.46*joint+.091*edge;
  float margin=abs(p.y-535.);
  float grain=abs(margin-2.572);
  float rule=1.-smoothstep(.022,.042,grain);
  vec2 d=vec2(p.x-73.,margin);
  float inlay=1.-smoothstep(.042,.064,abs(length(d)-4.33));
  float thread=max(rule*step(p.x,84.),inlay);
  float shadow=distanceToBeds(p);
  float water=min(rectangle(p-vec2(75.1,544.4),vec2(5.9,4.2)),rectangle(p-vec2(93.6,543.02),vec2(8.4,2.82)));
  float shade=min(min(min(shadow,water),rectangle(p-vec2(97.,535.),vec2(12.73,4.5))), rectangle(p-vec2(97.73,489.),vec2(28.1,27.33)));
  float leaf=1.-smoothstep(2.2,6.4,distanceToBeds(p+vec2(2.8,-2.7))+n*1.45);
  slab*=1.-leaf*(.157+.25*smoothstep(.39,.69,noise2(p*4.21)));
  slab=mix(slab,vec3(.807,.588,.329),thread);
  slab*=mix(vec3(1.),vec3(.22,.298,.45),night);
  float wet=weather.y*(.24+.65*smoothstep(.245,.691,noise2(p*.55)+.32*fleck));
  vec3 tint=mirror(normalize(r+vec3(.65-n,.5-grit,.47-n)*(.095-.074*wet)),t);
  vec3 col=mix(slab,tint,.074+.204*f+.37*wet);
  col*=.51+.49*smoothstep(-.16,1.,shade);
  col+=vec3(.083,.258,.266)*exp(-1.46*abs(water));
  col+=vec3(.356,.209,.041)*thread*night;
  col+=vec3(.234,.117,.037)*exp(-abs(shadow)*1.436)*(.23+.77*night);
 #endif
`
function patch(parent, mat, label, x, z, w, d, y) {
  const panel = new T.Mesh(new T.PlaneGeometry(w, d), mat)
  panel.name = label
  panel.rotation.x = -Math.PI / 2
  panel.position.set(x, y, z)
  parent.add(panel)
}
export function paving(group) {
  const base = {
    vertexShader: vert,
    fragmentShader: noise + stone + finish,
    uniforms: { night, weather },
    polygonOffset: true,
    polygonOffsetFactor: -1.1,
    polygonOffsetUnits: -1,
  }
  const mat = new T.ShaderMaterial(base)
  const water = new T.ShaderMaterial({ ...base, defines: { WATER: 1 } })
  for (const [x, z, w, d] of pools) patch(group, water, 'Memory • pool', x, z, w - 0.22, d - 0.22, 0.283)
  for (const [l, r, a, b] of [
    [49.5, 133, 516.23, 561],
    [49.5, 71, 456, 516.23],
    [126, 188, 454, 505.9],
    [126, 133, 505.9, 516.23],
  ])
    patch(group, mat, 'Field • inlaid granite', (l + r) / 2, (a + b) / 2, r - l, b - a, 0.012)
  mat.side = T.DoubleSide
  return mat
}
