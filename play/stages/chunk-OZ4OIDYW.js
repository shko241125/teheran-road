import{n as q,o as D}from"./chunk-6EAANHR5.js";import{Ia as W,N as V,ba as L,da as E,fa as G,ka as H,t as F,v as T}from"./chunk-ANNOBGLH.js";var I={a:[.94,.03,.11],ae:[.69,0,.61],eo:[.79,.09,.07],e:[.59,.015,.67],o:[.52,.85,0],u:[.36,1,0],eu:[.31,.02,.33],i:[.33,0,.93]},S=[0,0,0],O=["a","ae","ia","iae","eo","e","ieo","ie","o","oa","oae","oe","io","u","ueo","ue","ui","iu","eu","eui","i"],Q=new Set([6,7,8,17]),U=new Set([10,14,16,17,18,26]),Y={jaw:0,round:0,spread:0,drive:0,seal:0,index:-1},$=e=>e*e*(3-2*e),M=(e,o,r)=>e+(o-e)*r,ee=e=>Math.min(1,Math.max(0,e));function te(e){let o=e.codePointAt(0)-44032;if(!(o>=0&&o<11172))return null;let r=Math.floor(o/588),a=Math.floor(o%588/28),n=o%28,s=O[a],i=I[s]?null:s==="eui"?"eu":s[0];return{onset:r,nucleus:a,coda:n,attack:Q.has(r),release:U.has(n),glide:i?I[i]:null,vowel:I[i?s.slice(i.length):s]}}function j(e,o=1/0){let r=[],a=[],n=0,s=0;for(let u of e.normalize("NFC").replaceAll("219번","이백십구번").replace(/[0-9]/g,t=>"영일이삼사오육칠팔구"[+t])){let t=te(u);if(t){let c=1+(t.coda?.094:0)+(t.glide?.091:0);r.push({...t,letter:u,index:s,units:n,step:c}),n+=c}else/[.,…!?，]/.test(u)?n+=u===","?.52:.88:/\s/.test(u)&&(n+=.135);s++}let i=Math.min(.266,Math.max(0,o)/(n+.98)),l=(u,t,c=1,h=0)=>{let[f,v,m]=t;a.push({at:u*i,jaw:f,round:v,spread:m,drive:c,seal:h})};l(0,S,0);for(let[u,t]of r.entries()){let c=.42+t.units,h=c+t.step,f=r[u+1];t.start=c*i,t.stop=h*i;let[v,m,x]=t.vowel;t.attack||r[u-1]?.release&&c-r[u-1]?.stop/i<.33?l(c,[0,.1*m,.04*x],1,1):t.glide?l(c,[.23,t.glide[1]*.83,t.glide[2]*.73]):l(c,[Math.min(.24,v*.46),m*.53,x*.51]),t.glide&&t.attack&&l(c+.22,[.22,t.glide[1]*.86,t.glide[2]*.67]),t.peak=(c+.53*t.step)*i,l(c+.53*t.step,t.vowel),t.release?l(h-.112,S,1,1):!f||f.units-t.units-t.step>.34?l(h-.017,[.065,m*.16,x*.16]):f.attack?l(h-.07,S,1,1):l(h-.195,[v*.72,m*.69+.21*f.vowel[1],x*.66+.24*f.vowel[2]])}let p=(r.at(-1)?.stop??0)+.38*i;return l(p,S,0),{text:e,beats:r,frames:a,end:p}}function C(e,o){if(!e||!(o>=0&&o<e.end))return Y;let r=0,a=e.frames.length-1;for(;a-r>1;){let p=r+a>>1;e.frames[p].at<=o?r=p:a=p}let n=e.frames[r],s=e.frames[a],i=$(ee((o-n.at)/(s.at-n.at))),l=e.beats.find(p=>p.start<=o&&o<p.stop);return{jaw:M(n.jaw,s.jaw,i),round:M(n.round,s.round,i),spread:M(n.spread,s.spread,i),drive:M(n.drive,s.drive,i),seal:M(n.seal,s.seal,i),index:l?.index??-1}}var Z=new WeakMap;function ie(e){if(e?.who!=="haesol"||!e.line)return null;let o=Z.get(e);if(!o){let a=e.duration??e.left;o={timing:j(e.line,a),total:a},Z.set(e,o)}let r=C(o.timing,o.total-e.left);return r.drive?r:null}var ce=`
 float cellhash(vec2 p) {
   vec3 q=fract(p.xyx*vec3(.1073,.1031,.0973));
   q+=dot(q,q.yzx+37.49);
   return fract((q.x+q.y)*q.z);
 }
 float pore(vec2 uv){
   vec2 p=floor(uv);
   vec2 f=fract(uv);
   f=f*f*(3.-2.*f);
   return mix(mix(cellhash(p),cellhash(p+vec2(1.,0.)),f.x),
     mix(cellhash(p+vec2(0.,1.)),cellhash(p+vec2(1.)),f.x),f.y);
 }
`,le=`
 uniform mat3 normalMatrix;
 vec3 mandible(vec3 lit,vec3 rest,float strength){
   float y=rest.y;
   vec3 axis=normalize(vec3(rest.x*.014, min(.18,(y-1615.)*.013), (rest.z-33.)*.011));
   vec3 n=normalMatrix*axis;
   float scatter=.58+.22*n.z+.08*n.x+.095*n.y;
   float warm=smoothstep(1551.,1632.,y);
   vec3 color=mix(vec3(.428,.216,.164),vec3(.71,.402,.287),warm);
   vec2 st=rest.xy+rest.zz*vec2(.181,.266);
   float grain=(pore(st*1.38)-.5)*.145+(pore(st*.67)-.5)*.06;
   return mix(lit,color*(scatter+grain),strength);
 }
`;var A=[{text:"별아, 내 말 들리니?",time:4.4,feeling:-.81,gaze:.48,nod:-.049},{text:"나 지금 삼성역이야.",time:3.32,feeling:-.32,gaze:-.51,nod:.073},{text:"보라색 우산 기억나?",time:3.85,feeling:.34,gaze:.35,nod:-.024},{text:"오늘은 내가 마중 갈게.",time:4.21,feeling:.74,gaze:-.16,nod:.072}],y=0;for(let e of A)e.start=y,e.score=j(e.text,Math.min(2.85,e.time-1.09)),y+=e.time;var R=e=>Math.min(1,Math.max(0,e)),_=e=>(e=R(e),e*e*(3-2*e)),N=(e,o)=>_(1-Math.abs(e)/o);function oe(e){let o=(e%y+y)%y,r=A.findIndex(m=>o<m.start+m.time),a=r<0?0:r,n=A[a],s=A[(a+3)%4],i=o-n.start,l=.165,p=C(n.score,i-l),u=R(i/n.time),t=N(u-.796,.235),c=N(i-.56,.433)+.55*N(i-1.98,.471),h=_((i+.02)/.51),f=s.feeling+(n.feeling-s.feeling)*h,v=s.gaze+(n.gaze-s.gaze)*_(i/.26);return{...p,idx:a,text:n.text,progress:u,elapsed:i,expression:f*(.86+.13*c),gaze:v*(.7+.3*c)-.36*t*(a%2?-1:1),pitch:n.nod*c-.037*t,turn:.061*(v-n.gaze*t)+.047*t,lean:(.034*c-.056*t)*(a%2?-1:1),down:3.64*t-1.23*c,listening:i>=n.score.end+l}}var w=e=>Math.min(1,Math.max(0,e)),k=e=>e*e*(3-2*e);function B(e,o,r=1.78){let a=Math.max(0,-e),n=Math.max(0,e),s=Math.max(-.028,Math.min(.058,(r-1.78)*.0106)),i=.199+.035*a+.005*n+s,l=.072+.026*a+.077*n-.49*s,p=w(o);return[i+(.782-i)*p,l+(.247-l)*p]}function fe(e,o=0,r=0){let a=(n,s,i,l)=>{let p=((e-n)%15.94+15.94)%15.94;return p>=s+i+l?0:p<s?k(p/s):1-k(w((p-s-i)/l))};return Math.max(k(w(o)),(1-.91*w(r))*Math.max(a(2.126,.087,.026,.16),a(5.335,.086,.023,.147),a(5.782,.072,.009,.118)*.67,a(8.88,.085,.018,.178),a(13.354,.074,.021,.134)))}function X(e,o,r,a){let n=(e%11.18+11.18)%11.18,s=(u,t)=>k(w((n-u)/.064))-k(w((n-t)/.09)),i=a?.beacon?0:s(1.317,2.224)-.73*s(5.39,6.43)+.66*s(8.55,9.98),l=a?.beacon?0:s(3.8,4.27)+.68*s(8.65,9.07),p=(1-.38*Math.abs(r))*(1-.94*(a?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*o+p*(3.86*i+.49*Math.sin(2.03*e)+.27*Math.cos(8.61*e)))),Math.max(-2.2,Math.min(7.5,1.78+(a?.vertical||0)+p*(3.96*l+.52*Math.sin(1.543*e)+.39*Math.cos(2.47*e))-.75*r))]}function J(e,o){let r=(e>0?89+164*o:98+159*o)*e,a=Math.pow(Math.max(0,Math.sin(o*Math.PI)),.723),n=(e>0?589.75:590.2)-20.34*o+1.39*Math.sin(2*Math.PI*o),s=n-(45.27-2.63*o)*a,i=n+(16.81+1.88*o)*a;return{x:r,top:s,bottom:i,edge:a}}var K=e=>e>0?169.65:-175.05;var ae=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,se=`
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
`;function be(e,o,r){let a=[],n=[],s=[],i=[];for(let t of[-1,1])for(let c=0;c<=20;c++)for(let h=0;h<=56;h++){let f=h/56,v=c/20,{x:m,top:x,bottom:b,edge:P}=J(t,f),d=x+(b-x)*v,g=a.length/3,z=P*Math.sin(Math.PI*v);a.push(q(m*r,d)*.001,D(d)*.001,o(m,d)-315e-6-764e-6*z),n.push(f,v),s.push((q(m*r,d)-q(K(t)*r,565))/r,(D(t>0?568.1:568.9)-D(d))/r),h&&c&&i.push(g-56-2,g-1,g,g,g-56-1,g-56-2)}let u=new E;for(let[t,c,h]of[["position",a,3],["uv",n,2],["region",s,2]])u.setAttribute(t,new L(c,h));return u.setIndex(i),ne(e,u)}function ne(e,o,r=B){let a={value:new F},n={value:0},s={value:new T},i={value:new T},l={value:0},p=new H({defines:r===B?{}:{SCANNED_LIDS:1},uniforms:{gaze:a,shield:n,irisMotion:i,evening:l,beacon:s},side:V,transparent:!0,depthWrite:!1,vertexShader:ae,fragmentShader:se}),u=new G(o,p);u.name="Haesol • corneas",u.onBeforeRender=(h,f)=>{l.value=f.userData.depot?0:W.value},e.add(u);let t=.025,c=-1;return(h,f,v,m,x,b)=>{let P=Math.min(.12,Math.max(0,h-c));c=h,a.value.set(...X(h,f,x,b));let d=b?.beacon;d?s.value.set(d.look*23,d.down*3.71-4.6,Math.min(1,Math.abs(d.look)*2.6+Math.abs(d.down)*.44)):s.value.set(0,0,0);let g=-.044*s.value.z+(v?.046:0)+l.value*.076+.018*Math.sin(.914*h);t+=(g-t)*(1-Math.exp(-P*4.67));let z=r(x,m,a.value.y);return i.value.set(...z,t),n.value=v?1:0,u.visible=m<.934,z}}export{ce as a,le as b,j as c,C as d,ie as e,A as f,oe as g,fe as h,J as i,be as j,ne as k};
