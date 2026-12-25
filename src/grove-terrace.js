import * as T from 'three'
import { vert, noise, finish } from './glsl.js'
import { night, weather } from './weather.js'
import { axis } from './grove-plan.js'
import { platforms } from './grove-steps.js'

// Water-cut brass in a bed of dark stone. Both hands share the angle
// uniforms used for the free-standing clock at the foot of the stair.
const marble =
  noise +
  `
 varying vec3 P;
 varying vec2 U;
 uniform float night;
 uniform vec4 weather,dial;
 float cut(float d,float width){
   float a=clamp(.52*fwidth(d),.001,.25);
   return min(1.,width/a)*(1.-smoothstep(width-a,width+a,abs(d)));
 }
 float grout(float x,float w){return cut(fract(x+.5)-.5,w);}
 float hand(vec2 d,float angle,float length,float width) {
    vec2 a=vec2(cos(angle),sin(angle));
    float tip=dot(a,d), u=dot(vec2(-a.y,a.x),d);
    return cut(u,width*(1.-.47*clamp(tip/length,0.,1.)))*step(-.31,tip)*step(tip,length);
 }
 void main(){
   vec2 p=P.xz;
   vec2 d=p-vec2(110.86,535.);
   float r=length(d),bearing=atan(d.y,d.x+.000001);
   float minute=bearing*9.54929659;
   float plane=step(4.77,P.y);
   float y=abs(p.y-535.);
   vec2 uv=vec2((p.x-104.63)/1.29,p.y/.917);
   float group=H(floor(uv));
   float joint=max(grout(uv.x,.005),grout(uv.y,.006));
   float fleck=noise2(p*45.);
   float mineral=noise2(p*2.2+.3*noise2(p*2.9));
   float crystal=noise2(vec2(1.12*p.x,4.5*p.y)+.58*mineral);
   float streak=.81+.11*mineral+.134*fleck+.057*crystal;
   float dark=step(3.664,y);
   vec3 slab=mix(vec3(.773,.722,.677),vec3(.41,.386,.389),dark);
   slab*=streak*(.91+.13*group)*(1.-.42*joint);
   float radial=cut(r-3.49,.035);
   radial=max(radial,cut(r-3.37,.014));
   radial=max(radial,cut(r-2.61,.013));
   radial=max(radial,cut(r-2.48,.02));
   radial=max(radial,cut(r-1.93,.014));
   float marks=grout(minute,.047)*step(abs(r-3.13),.106);
   float hour=grout(minute/5.,.012)*step(abs(r-2.93),.284);
   float star=abs(sin(6.*bearing));
   float petal=cut(r-(.96+.808*star),.022)*step(.1,r);
   float lathe=cut(r-.231,.037)+cut(r-.511,.013);
   float sweep=max(hand(d,dial.x,1.66,.085),hand(d,dial.y,2.42,.051));
   float inlay=clamp(max(max(radial,petal),max(hour,marks))+lathe,0.,1.);
   float line=max(cut(y-3.422,.018),cut(y-3.646,.029));
   float groove=step(114.,p.x)*step(y,2.7)*cut(length(vec2(fract(.62*p.x)-.5,fract(.62*p.y)-.5))-.242,.019);
   vec3 brass=mix(vec3(.63,.391,.169),vec3(1.,.834,.48),crystal);
   float edge=smoothstep(3.37,3.51,r);
   vec3 enamel=mix(vec3(.119,.231,.242),vec3(.18,.154,.177),step(2.48,r));
   enamel*=.76+.329*mineral+.27*fleck-.18*joint;
   vec3 marble=mix(enamel,slab,edge);
   marble=mix(marble,brass,max(inlay,max(line,groove*.34)));
   vec3 col=mix(slab,marble,plane);
   float slant=max(cut(y-3.422,.015),cut(y-3.646,.028));
   col=mix(col,brass,slant);
   vec3 v=normalize(cameraPosition-P);
   float graze=pow(1.-abs(v.y),4.);
   float rail=exp(-2.86*abs(y-4.36));
   float drip=noise2(p*2.1+.231*mineral);
   float wet=weather.y*smoothstep(.17,.63,drip);
   col*=mix(vec3(1.),vec3(.36,.391,.563),night);
   col=mix(col,vec3(.716,.781,.864)*(1.-.68*night),(.12+.46*wet)*graze);
   col+=rail*vec3(.273,.16,.065)*(.47+.53*night);
   col*=.61+.39*smoothstep(.11,.94,4.4-y);
   col+=plane*max(inlay,line)*vec3(.422,.244,.092)*(.217+.6*night+.36*dial.z);
   col=mix(col,mix(vec3(1.,.823,.41),vec3(.377,1.,.956),dial.w),plane*max(sweep,1.-smoothstep(.11,.131,r)));
 ` +
  finish

export function terrace(parent) {
  const dial = { value: new T.Vector4() }
  const data = []
  for (const [i, [x, b, h]] of platforms().entries()) {
    // Leave the brass nosing and initial two tactile bands uncovered.
    const left = x + (i % 10 === 9 || !i ? 0.428 : 0.062)
    for (const [u, v] of [
      [0, 0],
      [0, 1],
      [1, 1],
      [0, 0],
      [1, 1],
      [1, 0],
    ])
      data.push(left + (b - left) * u, h + 0.002, axis + 8.69 * (v - 0.5), u, v)
  }
  const geo = new T.BufferGeometry()
  const b = new T.InterleavedBuffer(new Float32Array(data), 5)
  geo.setAttribute('position', new T.InterleavedBufferAttribute(b, 3, 0))
  geo.setAttribute('uv', new T.InterleavedBufferAttribute(b, 2, 3))
  const material = new T.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: marble,
    uniforms: { night, weather, dial },
    polygonOffset: true,
    polygonOffsetUnits: -2,
    polygonOffsetFactor: -1,
  })
  const floor = new T.Mesh(geo, material)
  floor.name = 'Field • water-cut brass'
  parent.add(floor)
  return dial
}
