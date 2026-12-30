import"./chunk-JTPQJNBW.js";import{F as ct,v as zt,w as Mt,x as at,y as it,z as U}from"./chunk-Z6ICL2XQ.js";import"./chunk-PG3SWBTU.js";import{$ as bt,D as dt,J as xt,N as vt,Q as ht,Ra as nt,X as gt,aa as yt,c as K,ca as st,ea as wt,fa as kt,n as ut,u as mt,v as N}from"./chunk-LEFT4V5S.js";import{i as I}from"./chunk-ESC5ABED.js";import{loadIsol as ie}from"./actors-37c003da6a00.js";var J=t=>Math.min(1,Math.max(0,t)),tt=t=>t*t*(3-2*t);function St(t,o=0,d=0){let r=(s,i,c,p)=>{let n=((t-s)%15.94+15.94)%15.94;return n>=i+c+p?0:n<i?tt(n/i):1-tt(J((n-i-c)/p))};return Math.max(tt(J(o)),(1-.91*J(d))*Math.max(r(2.126,.087,.026,.16),r(5.335,.086,.023,.147),r(5.782,.072,.009,.118)*.67,r(8.88,.085,.018,.178),r(13.354,.074,.021,.134)))}function Tt(t,o,d,r){let s=(t%11.18+11.18)%11.18,i=(x,e)=>tt(J((s-x)/.064))-tt(J((s-e)/.09)),c=r?.beacon?0:i(1.317,2.224)-.73*i(5.39,6.43)+.66*i(8.55,9.98),p=r?.beacon?0:i(3.8,4.27)+.68*i(8.65,9.07),n=(1-.38*Math.abs(d))*(1-.94*(r?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*o+n*(3.86*c+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(r?.vertical||0)+n*(3.96*p+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*d))]}var Lt=`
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
`;function lt(t,o,d,r,s="",i=""){t.customProgramCacheKey=()=>"isol44-"+o,t.onBeforeCompile=c=>{Object.assign(c.uniforms,d);let p=`varying vec3 bindPt;uniform vec3 eyeDir,feeling,tail;
`;c.vertexShader=p+c.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    bindPt=position*1000.;
    ${i}
   `),c.fragmentShader=p+Lt+c.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 p=bindPt+vec3(3.,0.,0.);
     float x=abs(p.x),y=p.y;
     ${r}
   `).replace("#include <opaque_fragment>",s+`
#include <opaque_fragment>`)}}var Ut=`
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
`,Ft=`
 float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight=outgoingLight*.82+diffuseColor.rgb*vec3(.295,.258,.237);
 outgoingLight+=vec3(.037,.013,.009)*pow(grazing,.86)*smoothstep(.18,.43,c.r);
 outgoingLight+=lips*vec3(.052,.026,.023)*max(.0,1.+grain)*smoothstep(.65,1.,1.-grazing);
`,Yt=`
 vec2 pos=vec2(p.x-sign(p.x)*29.31,y-1617.84);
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
`,Ot=`
 vec2 lens=pos-eyeDir.xy*.46-normal.xy*1.54;
 vec2 reflection=lens-vec2(-1.73,2.25);
 float hit=1.-smoothstep(.28,.78+2.*w,length(reflection*vec2(.75,1.)));
 float dot2=exp(-dot(lens-vec2(2.,.85),lens-vec2(2.,.85))*6.);
 outgoingLight=eye*.84+outgoingLight*.19+vec3(.9,.94,1.)*(.87*hit+.37*dot2);
`,Et=`
 float u=(p.z>50.?p.x*.75+y*.28:p.x*.36+y*.54)+.32*p.z+.0017*p.x*p.x;
 float mask=1.-smoothstep(.28,1.1,fwidth(u));
 float strand=(pore(vec2(u*2.6,y*.034))-.5)+.35*sin(u*8.61+.45*sin(y*.08));
 diffuseColor.rgb*=vec3(.62,.54,.56)*(1.+.49*mask*strand);
`,Xt=`
 float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight+=vec3(.035,.047,.076)*pow(rim,2.)+vec3(.006,.005,.007)*(1.+.16*strand);
`,$t=`
 float k=smoothstep(0.,1.,(1582.-bindPt.y)/275.);
 float dx=tail.x*k, dz=tail.y*k;
 transformed.x+=dx; transformed.z+=dz;
 transformed.y+=(dx*dx+dz*dz)*1.38+tail.z*k;
 objectNormal.y+=k*(objectNormal.x*tail.x+objectNormal.z*tail.y)*3.4;
`;function Zt(t){let o=new K;o.name="Isol radio",t.add(o),U(o,.072,.042,.004,.012,.02,.015,2369082),U(o,.081,.042,.004,.005,.015,.012,4609131),U(o,.085,.042,.004,.002,.009,.007,792097),U(o,.087,.042,.004,.001,.003,.003,at(8387037));let d=new dt([[.078,.038,.006],[.077,.015,-.021],[.063,-.002,-.064],[.039,-.008,-.093]].map(s=>new N(...s)));zt(o,new bt(d,24,.0018,8,!1),Mt(2369848),0,0,0),U(o,.039,-.008,-.093,.008,.0048,.0043,1514278),U(o,-.076,.026,.008,.003,.005,.003,14396521),ct(o);let r=new K;return t.add(r),r.name="Isol helmet",U(r,-.003,.13,.003,.101,.077,.122,1516858),U(r,-.003,.121,-.046,.106,.011,.119,15689265),it(r,-.003,.141,-.116,.081,.025,.014,3225921,.005),it(r,-.003,.141,-.125,.065,.012,.004,at(12386290),.002),ct(r),r}var _t;function qt(t,o,d){t.roughness=.71,_t??(_t=nt(512,224,s=>{s.fillStyle="#0d1a29",s.fillRect(0,0,512,224),s.fillStyle="#fc793d",s.fillRect(16,17,18,190),s.fillStyle="#fffaf0",s.font="900 102px sans-serif",s.fillText("한이솔",55,118),s.fillStyle="#76eade",s.font="bold 45px sans-serif",s.fillText("219   /   NIGHTLINE",59,190,433)}));let r=o?"vec3(.92,.181,.038)":d?"vec3(.76,.424,.46)":"vec3(.032,.078,.137)";t.customProgramCacheKey=()=>"isol-work-"+r,t.onBeforeCompile=s=>{s.uniforms.label={value:_t},s.vertexShader=`varying vec3 rest;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position*1000.;`),s.fragmentShader=`varying vec3 rest;uniform sampler2D label;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 p=rest+vec3(3.,0.,0.);
    float x=abs(p.x), y=p.y;
    float shade=clamp(dot(diffuseColor.rgb,vec3(.52,.32,.16))*1.46,.32,1.12);
    float tex=sin(y*4.8)*cos(p.x*4.3+p.z*3.)*(1.-smoothstep(.3,1.,fwidth(y)));
    if(y>1032.&&y<1555.){
      vec3 dye=${r};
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
   `)}}function jt(t,o){let d={value:new N},r={value:new N},s={value:new N},i={feeling:d,eyeDir:r,tail:s},c=[],p=Zt(o.head);t.traverse(u=>{if(!u.isSkinnedMesh)return;let f=u.material,a=f.name;u.morphTargetDictionary?.smile!=null&&(c.push(u),a==="skin"&&(u.name="Isol • face")),a==="skin"?(f.roughness=.62,f.normalScale?.setScalar(.37),lt(f,"skin",i,Ut,Ft)):a==="eyes"?(f.roughness=.31,lt(f,"eyes",i,Yt,Ot),u.name="Isol eyes",u.userData.gaze=r.value):(a==="hair"||a==="ponytail")&&(f.roughness=.52,lt(f,a,i,Et,Xt,a==="ponytail"?$t:""))});let n=0,x=0,e=0,l=0,m=0;return(u,f,a,v,b,S,g,y,L,T=0,w=0,h={})=>{p.visible=!!g;let[k,M]=Tt(u,L,y,h);r.value.set(-.335*k,-.34*(M-1.78),.426+.052*(h.attention||0));let P=St(u,w,h.attention),V=Math.max(0,y),Q=Math.max(0,-y),j=I(T,0,1),q=I(h.round||0,0,1);d.value.set(V,j,h.heat||0);for(let _ of c){let z=_.morphTargetInfluences,C=_.morphTargetDictionary;z[C.blink]=P,z[C.up]=.035+.19*V+.13*(h.attention||0),z[C.smile]=.055+.52*V+.16*(h.spread||0),z[C.open]=.86*j,z[C.round]=.47*q,z[C.knit]=Q*.54,z[C.press]=.16*Q*(1-j),z[C.sad]=.082*Q,z[C.pain]=.09*(h.heat||0)}let H=I((b-n)*.27,-.045,.045);if(f>0){n=b,x+=H*3;let _=Math.ceil(f*90),z=f/_;for(let C=0;C<_;C++)x+=(.048*v*Math.sin(a-.7)+.008*Math.sin(u*1.75)-e)*z*111,x*=Math.exp(-z*9),e+=z*x,m+=(v*(.094+.045*Math.sin(a*2))+.056*S-l)*z*117,m*=Math.exp(-z*10),l+=z*m}s.value.set(I(e,-.095,.095),I(l,0,.17),.006*v*Math.cos(a*2))}}var A=t=>{let o=I(t,0,1);return o*o*(3-2*o)},{sin:Y,cos:X,abs:Kt,max:W,min:F,PI:At,exp:Jt}=Math,ft=15120032,$=2106167,et=7270618,rt=4344422,It=15986408,D=t=>Jt(-t*t),Pt=(t,o,d)=>t+(o-t)*d;function Dt(t){return t<1150?["Hips","Spine",A((t-1040)/110)]:t<1270?["Spine","Spine1",A((t-1150)/120)]:["Spine1","Spine2",A((t-1270)/128)]}function Wt(t){let o=[],d=[],r=[],s=[],i=[],c=[],p=[],n=new ht;function x(l,m,u){let f=o.length/3;for(let a=0;a<l.length;a++)for(let v=0;v<m;v++){let b=v*2*At/m,[S,g,y,L,[T,w,h],k=1]=u(l[a],Y(b),X(b),b,a);n.setHex(L),d.push(f?1:0,a),r.push(S,g,y);let M=/Arm|Hand/.test(T),P=/Leg|Foot/.test(T),V=I((1444-g)/433,0,1),Q=P?A((g-170)/485):1,j=M?S+Math.sign(S)*(-12+55*V):.91*S,q=M?g-29+35*V:g*(.996-.041*Q)+W(0,g-1300)*.097,H=M?y+10+21*D((g-1220)/120):P?y*.9+52*(1-Q):y*.89;o.push(-j*.001,q*.001,-H*.001),s.push(n.r*k,n.g*k,n.b*k),c.push(t[T],t[w],0,0),p.push(1-h,h,0,0);let _=f+a*m+v,z=f+a*m+(v+1)%m;a&&i.push(_-m,z-m,_,_,z-m,z)}}function e(){let l=new st;for(let[m,u,f]of[["position",o,3],["uv",d,2],["pattern",r,3],["color",s,3],["skinWeight",p,4]])l.setAttribute(m,new yt(u,f));return l.setAttribute("skinIndex",new gt(new Uint8Array(c),4)),l.setIndex(i),l.computeVertexNormals(),l}return{loft:x,finish:e}}var te;function ee(){return te??(te=nt(512,256,t=>{t.fillStyle="#141c31",t.fillRect(0,0,512,256),t.fillStyle="#ff6934",t.fillRect(15,14,28,228),t.fillStyle="#f1f8ff",t.font="italic 1000 149px sans-serif",t.fillText("219",61,150),t.font="bold 50px sans-serif",t.fillText("N I G H T L I N E",65,221,420),t.fillStyle="#82f4de";for(let o=0;o<5;o++)t.fillRect(371+o*24,137-24*o,13,16+24*o)}))}var oe={tee:`
    // A continuous ribbed collar with two rows of edge stitching.
    float rim=length(vec2((cut.x+4.)*.96,(cut.z+14.)*1.15));
    if(panel<.5&&cut.y>1434.){
      float neck=smoothstep(74.,76.,rim);
      vec3 collar=mix(vec3(.018,.020,.048),vec3(.065,.08,.12),.5+.5*sin(1.32*rim));
      vec3 band=mix(collar,vec3(.85,.82,.77),smoothstep(91.,94.,rim));
      diffuseColor.rgb=mix(vec3(.72,.437,.312),band,neck);
    }
    if(panel<.5&&cut.y<1110.)diffuseColor.rgb=vec3(.021,.024,.046);
  `,sport:`
    if(panel<.5&&cut.y>1250.){
      float arm=abs(cut.x+4.);
      float strap=abs(arm-89.+.16*(cut.y-1430.))-23.;
      float neckline=cut.y-1411.-.007*arm*arm;
      float fabric=min(max(neckline,cut.y-1468.),strap);
      fabric=max(fabric,cut.y-1509.);
      vec3 cloth=mix(vec3(.013,.018,.041),vec3(.055,.069,.119),smoothstep(98.,136.,arm));
      cloth=mix(cloth,vec3(.124,.652,.528),.88*(1.-smoothstep(1.,2.6,abs(fabric+5.))));
      diffuseColor.rgb=mix(cloth,vec3(.74,.469,.361),smoothstep(-1.,1.,fabric));
    }
  `,denim:`
    if(cut.y>211.){
      vec3 denim=vec3(.048,.111,.222);
      float u=abs(cut.x+5.),v=cut.y;
      float abrasion=sin(.142*v+.028*u)+.4*cos(.197*v-.08*u);
      float streak=sin(cut.y*1.3+u*.19)*.034+.022*cos(.62*cut.y);
      float wash=exp(-pow(abs((u-91.)/51.),2.))*(.35+.16*abrasion);
      float seam=abs(u-185.+max(0.,v-1010.)*.32);
      float edge=abs(v-1113.);
      float pocket=abs(v-1071.+.0036*(u-50.)*(u-50.));
      if(cut.z<0.)pocket=min(abs(v-1020.),min(abs(u-44.),abs(u-137.)));
      float join=min(min(seam,min(edge,abs(v-1077.))),u+max(0.,966.-v));
      if(v>932.&&u>43.&&u<175.)join=min(join,pocket);
      vec3 cloth=denim*(1.+streak+.19*abrasion*(1.-smoothstep(0.,70.,abs(v-516.)))+wash);
      if(v>1078.)cloth*=.73;
      if(cut.z>0.&&length(vec2(u,v-1096.))<8.)cloth=vec3(.41,.24,.092);
      cloth*=.59+.41*smoothstep(0.,3.,join);
      float thread=1.-smoothstep(.45,1.4,abs(join-3.8));
      diffuseColor.rgb=mix(cloth,vec3(.55,.34,.151),thread*(.48+.27*sin(1.3*(u+v))));
    }
  `};function Vt(t){let o=t==="tee"||t==="sport",d=oe[t]||"",r=new kt({vertexColors:!0,side:vt,shininess:21,specular:1184026});return r.customProgramCacheKey=()=>"tailor-"+t,r.onBeforeCompile=s=>{o&&(s.uniforms.stamp={value:ee()}),s.vertexShader=`attribute vec3 pattern;varying float panel;varying vec3 cut;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 cut=pattern;panel=uv.x;`),s.fragmentShader=`varying float panel; uniform sampler2D stamp; varying vec3 cut;
`+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${d}
      ${o?`
        vec2 decal=(cut.xy-vec2(37.,1344.))/vec2(78.,39.);
        if(cut.z>0.&&panel<.5&&min(decal.x,decal.y)>.0&&max(decal.x,decal.y)<1.)
          diffuseColor.rgb=texture2D(stamp,decal).rgb;
      `:""}
    `).replace("#include <opaque_fragment>",`
      vec2 st=vec2(cut.x+.74*cut.z,cut.y);
      float f=1.-smoothstep(.3,2.,length(fwidth(st)));
      float thread=(sin(st.y*4.6)+cos(st.x*4.4-st.y*1.6))*.044*f;
      float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
      outgoingLight=outgoingLight*.885+diffuseColor.rgb*.17+vec3(.031,.046,.072)*edge;
      outgoingLight*=1.+thread;
      #include <opaque_fragment>
    `)},r}function ne(t,o){let d=[[1106,159,126],[1110,161,126],[1113,160,124],[1116,159,123],[1122,156,119],[1136,148,108],[1159,141,101],[1187,144,102],[1217,147,104]],r=[[1091,135,88],[1122,132,88],[1153,123,84],[1183,122,82],[1208,128,85],[1221,132,89],[1224,135,92],[1229,136,93],[1232,136,94],[1237,136,95],[1247,135,95],[1250,135,96]],s=[[1265,138,98],[1281,142,103],[1304,149,109],[1330,154,114],[1353,157,116],[1371,160,114],[1386,165,111],[1402,174,107],[1418,182,104],[1434,190,101],[1448,197,98],[1461,197,93],[1473,190,89],[1485,174,83],[1494,144,76],[1504,110,68],[1510,87,61],[1518,68,56],[1524,49,47],[1527,26,31],[1528,1,2]];t.loft([...o?d:r,...s],112,([i,c,p],n,x,e)=>{let l=o||i>=1224,m=D((i-1346)/61)*W(0,x),u=o?(2.9*Y(i*.092+4*n)+1.4*X(i*.177-3*x))*D((i-1148)/106)+1.6*Y(12*e+.015*i):0,f=o&&i>1220&&i<1504?5:0,a=-4+n*(c+u+f),v=-14+x*(p+u+f)+m*(21+9*D((Kt(a)-65)/36)),b=l?o?It:$:ft;return!o&&l&&i<1250&&(b=i===1232||i===1247?et:rt),[a,i,v,b,Dt(i),(.96-.2*D((i-1270)/34)*W(0,x)-.2*D((i-1519)/26))*(1-.09*n*n)]});for(let i of[-1,1]){let c=i>0?"Left":"Right",p=[[568,26,25],[550,42,41],[542,43,44],[512,42,44],[507,43,44],[501,41,42],[497,36,37],[490,32,32],[470,33,34],[442,36,37],[416,40,41],[382,44,46],[352,46,47],[328,46,46],[295,40,42],[269,39,42],[252,42,44],[235,43,44],[204,46,47],[182,49,49],[169,50,51],[162,52,52],[158,53,53],[153,54,55],[145,55,57],[136,56,57],[108,58,60],[80,59,63],[52,63,67],[26,65,69],[4,62,66],[-20,54,57],[-37,38,42],[-51,15,23],[-53,1,1]];t.loft(p,48,([n,x,e],l,m,u)=>{let f=A((n-210)/111),a=A((80-n)/101),v=n>450?[c+"ForeArm",c+"Hand",A((n-484)/77)]:n<138?[c+"Arm","Spine2",a*.82]:[c+"Arm",c+"ForeArm",f],b=o&&n<=162,S=b?11+2.4*Y(u*8+.04*n):0,g=l*(x+S),y=i*(181+.553*F(n,260)+.598*W(0,n-260)-25*a)+.82*g,L=1444-.836*F(n,260)-.801*W(0,n-260)+.57*i*g,T=-22-.097*F(n,260)+.17*W(0,n-260)+m*(e+S);return[y,L,T,n>=497?n===507?et:$:b?n>=153?$:n===145?16738612:It:ft,v,.96-.18*D((n-171)/18)*+o]})}}function re(t,o){let d=o==="denim",r=o==="base"||o==="skirt",s=d?4614542:r?$:3553105,i=d?13276773:et,c=[[916,54,66],[923,112,96],[934,151,110],[958,173,119],[991,182,125],[1020,179,122],[1044,172,119],[1060,164,116],[1073,156,111],[1077,156,111],[1081,156,110],[1088,154,109],[1100,150,105],[1110,146,103],[1114,145,102],[1118,143,100],[1120,136,95],[1116,115,81]];t.loft(c,112,([p,n,x],e,l,m)=>{let f=p===1081||p===1114?i:p>1077?rt:s;return[n*e-5,p,-10+l*(x+(d?3:0)),f,Dt(p),.98-.17*e*e-.06*D((p-914)/33)]});for(let p of[-1,1]){let n=p>0?"Left":"Right",x=[[102,44,46],[146,62,72],[164,74,80],[184,74,78],[192,73,77],[196,72,76],[201,63,71],[206,36,39],[222,39,40],[241,39,39],[262,42,41],[300,45,48],[339,52,54],[375,56,59],[402,55,58],[445,50,52],[475,50,51],[496,53,55],[511,55,58],[525,56,58],[543,57,57],[569,60,61],[618,66,68],[682,73,75],[739,80,82],[775,83,87],[794,84,89],[799,85,90],[803,86,92],[811,86,93],[817,86,94],[829,87,96],[855,90,100],[882,92,103],[912,92,107],[942,89,108],[965,85,104],[987,82,98],[1012,76,87],[1033,59,70],[1046,39,43],[1050,2,6]];t.loft(x,68,([e,l,m],u,f,a)=>{let v=u*p,b=A((e-440)/144),S=e>750?[n+"UpLeg","Hips",A((e-862)/174)]:e<192?[n+"Foot",n+"Leg",A((e-83)/103)]:[n+"Leg",n+"UpLeg",b],g=e<206,y=!r||e>=799,L=126-.032*(e-108)-8*A((e-720)/200),T=-84+62*F(1,(e-108)/407)+.044*W(0,e-515)+7*D((e-508)/33)-8*D((e-377)/58),w=A((e-212)/30)*(1-A((e-853)/129)),h=(Y(e*.145+f*2.3)+.6*X(e*.086+2.9*u))*(D((e-508)/50)+D((e-262)/75)),k=w*(d?9+3*h:r?0:2+h),M=g?e===192?et:$:y?s:ft;return!g&&y&&(v>.982&&(M=d?2637918:rt),(v>.998&&e<936||r&&e===811)&&(M=i),r&&e<=803&&(M=rt)),[-5+p*L+(l+k)*u,e,T+(m+k)*f,M,S,(1-.18*D((e-211)/24)-.13*D((e-791)/23)*+r)*(1+.18*W(f,0)*+d*w)]})}}function se(t){let o=new st,d=[],r=t.attributes.position;for(let[c,p]of Object.entries(t.attributes))o.setAttribute(c,p);let s=t.index.array,i=c=>r.getY(c)<.175;for(let c=0;c<s.length;c+=3)i(s[c])&&i(s[c+1])&&i(s[c+2])&&d.push(s[c],s[c+1],s[c+2]);return o.setIndex(d),o}function ae(t,o,d){let r=Wt({Hips:0}),s=120,i=26;r.loft(Array.from({length:i+1},(l,m)=>m),s,(l,m,u,f)=>{let a=l===1||l===23?et:l===2||l>=24?$:3950179;return[m,l,u,a,["Hips","Hips",0],.86+.14*X(f*20)]});let c=r.finish(),p=new wt(c,d);p.name="Isol • skirt",p.frustumCulled=!1,t.add(p);let n=c.attributes.position,x=["Right","Left"].map(l=>[o[l+"UpLeg"],o[l+"Leg"]].map(m=>({b:m,v:new N})));function e(){for(let l of x)for(let{b:m,v:u}of l)t.worldToLocal(m.getWorldPosition(u)).multiplyScalar(1e3);for(let l=0;l<=i;l++){let m=1-l/i,u=A(m*4.6),f=A(m*2),[[{v:a},{v}],[{v:b},{v:S}]]=x,g=W(0,378*m-128),y=W(318,a.y-v.y),L=W(318,b.y-S.y),T=a.z+(v.z-a.z)*F(.77,g/y),w=b.z+(S.z-b.z)*F(.77,g/L),h=a.x+(v.x-a.x)*g/423,k=b.x+(S.x-b.x)*g/423,M=(k-h)/2,P=(w-T)/2,V=W(0,F(1,1-F(a.y-v.y,b.y-S.y)/445)),Q=A(W(0,(m-.22)/.78));for(let j=0;j<s;j++){let q=j*2*At/s,H=Y(q),_=X(q),z=Math.tanh((H*M+_*P)/41),C=(9*X(q*20)+2.6*Y(q*40))*f,O=Pt(-5+154*H,(h+k)*.5+M*z+H*(118+m*31+C),u),E=Pt(-8+118*_,(T+w)*.5+P*z+_*(156+m*16+C+10*V+W(0,-_)*22),u),ot=1105-365*m+f*3*Y(5*q)+Q*V*(166+112*_);n.setXYZ(l*s+j,O*.001,ot*.001,E*.001),c.attributes.pattern.setXYZ(l*s+j,O,ot,E)}}n.needsUpdate=!0,c.attributes.pattern.needsUpdate=!0,c.computeVertexNormals()}return{obj:p,update:e}}function Ht(t,o){let d=o.skeleton.bones,r=Object.fromEntries(d.map(e=>[e.name,e])),s={Hips:"hips",Spine:"spine",Spine1:"chest",Spine2:"chest"};for(let e of["Left","Right"])for(let[l,m]of Object.entries({Arm:"upperarm",ForeArm:"forearm",Hand:"hand",UpLeg:"thigh",Leg:"shin",Foot:"foot"}))s[e+l]=m+"_"+e[0];let i={};for(let[e,l]of Object.entries(s))if(r[e]=r[l],i[e]=d.indexOf(r[l]),i[e]<0)throw Error("Missing joint "+l);let c=new Map,p;function n(e,l,m=Vt(e)){let u=new ut(l,m);u.bind(o.skeleton,o.bindMatrix),u.frustumCulled=!1,u.name="Isol • "+e,t.add(u),c.set(e,u)}n("shoes",se(o.geometry),o.material);function x(e,l){if(c.has(e))return;let m=Wt(i);l(m),n(e,m.finish())}return{choose(e){for(let[f,a]of c)a.visible=!!e&&f==="shoes";if(p&&(p.obj.visible=!1),!e)return;let{top:l,bottom:m}=e,u=m==="skirt"?"base":m;if(x(l,f=>ne(f,l==="tee")),x(u,f=>re(f,u)),c.get(l).visible=!0,c.get(u).visible=!0,m==="skirt"){if(!p){let f=new K;f.matrix.copy(o.skeleton.boneInverses[i.Hips]),f.matrix.decompose(f.position,f.quaternion,f.scale),f.rotation.y=Math.PI,f.scale.set(.91,.955,.89),r.Hips.add(f),p=ae(f,r,Vt("skirt"))}p.obj.visible=!0}},drape(){p?.obj.visible&&p.update()}}}var R=()=>new N,Z=()=>new mt,{PI:ce,sin:pt,cos:Le,abs:Rt,max:Qt,min:le}=Math;async function Gt(t,o,d){let{root:r,animations:s,bones:i}=await ie(),c=[],p,n,x;r.traverse(a=>{if(!a.isSkinnedMesh)return;let v=a.material.name;v==="cloth"&&(p=a,p.name="Isol • field suit",qt(a.material,o,d)),["zip","hem","zip_slider","cloth"].includes(v)&&c.push(a)});let e=jt(r,i),l=new Map,m=Z();function u(a,v,b=1,S=!1){if(!b)return;let g=l.get(a);if(!g){let y=s.find(L=>L.name===a);g={duration:y.duration,tracks:y.tracks.map(L=>{let[T,w]=L.name.split(".");return{bone:i[T],rotation:w==="quaternion",curve:L.createInterpolant()}})},l.set(a,g)}for(let{bone:y,rotation:L,curve:T}of g.tracks)if(y)if(L){let w=m.fromArray(T.evaluate(g.duration*v)).normalize();b===1?y.quaternion.copy(w):y.quaternion.slerp(w,b)}else S&&y.position.fromArray(T.evaluate(g.duration*v))}function f(a){if(x!==a){a&&(n??(n=Ht(r,p))),n?.choose(a);for(let v of c)v.visible=!a;x=a}}return t.add(r),{unit:r,by:i,sample:u,face:e,dress:f,drape:()=>n?.drape()}}function Bt(){let t=Z(),o=Z(),d=R(),r=R();return(s,i,c,p,n=1)=>{s.parent.getWorldQuaternion(t).invert(),d.copy(i.position).applyQuaternion(s.quaternion).normalize(),r.subVectors(p,c).normalize().applyQuaternion(t),o.setFromUnitVectors(d,r).multiply(s.quaternion),s.quaternion.slerp(o,n)}}async function _e(t,o,d,r,s,i,c){let p=await Gt(t,i,c),{by:n,unit:x,sample:e}=p,l=Z(),m=Z(),u=R(),f=R(),a=R(),v=R(),b=R(),S=R(),g=new xt,y=Bt(),L=s.map(w=>{let h=w.s>0?"R":"L",k=M=>n[M+"_"+h];return{l:w,leg:k("thigh"),shin:k("shin"),ankle:k("foot"),upper:k("upperarm"),arm:k("forearm"),hand:k("hand")}});function T({l:w,leg:h,shin:k,ankle:M,upper:P,arm:V,hand:Q},j){let q=k.position.length(),H=M.position.length();h.getWorldPosition(a),w.foot.getWorldPosition(f),f.y-=.01,v.subVectors(f,a);let _=I(v.length(),.04,q+H-1e-4);v.normalize();let z=(q*q-H*H+_*_)/(2*_);b.set(w.s*.104,0,-1).applyQuaternion(o.getWorldQuaternion(l)),b.addScaledVector(v,-v.dot(b)).normalize(),u.copy(a).addScaledVector(v,z).addScaledVector(b,Math.sqrt(Qt(0,q*q-z*z))),y(h,k,a,u),y(k,M,u,f),k.getWorldQuaternion(l).invert(),M.quaternion.copy(l).multiply(w.foot.getWorldQuaternion(m)),j>0&&(P.getWorldPosition(a),w.elbow.getWorldPosition(u),w.hand.getWorldPosition(f),y(P,V,a,u,j),V.getWorldPosition(u),y(V,Q,u,f,j))}return{...p,scan(w){let h=ce*.5*w;return g.set(-.1+.113*pt(2*h+.8),1.15*Math.tanh(1.45*pt(h+.34)),-.108*pt(h+.4))},pose({t:w,v:h,cycle:k,motion:M,crouch:P,weight:V,listen:Q,scan:j,preview:q,time:H,radio:_}){let z=V.jump,C=z.tuck,O=I((Rt(h)-2.35)/4,0,1),E=h<0?(1-k)%1:k,ot=h<0?"reverse":O>.65?"sprint":O>.1?"run":"walk";if(x.userData.motion=q||(j!=null?"scan":C>.08?"jump_up":M>.08?ot:"idle"),n.root.position.set(0,0,0),e("idle",w%4.2/4.2),q){let G=H%3.4,B=G<.86?"enter_car":G<2.53?"drive":G<3.3?"exit_car":"idle",Nt=B==="enter_car"?G/.86:B==="exit_car"?(G-2.53)/.77:B==="drive"?(G-.86)/1.67:0;e(B,Nt,1,!0),x.userData.motion=B}else{e("walk",E,M),e("run",E,I(O*2,0,1)*M),e("sprint",E,I(O*2-1,0,1)*M),C>0&&e("jump_up",I(.12+z.s*.84,0,1),le(1,C*1.4)),_&&M<.1&&e("talk",w%4.2/4.2,.52),n.hips.position.copy(o.position),n.hips.position.y+=.013,n.hips.quaternion.slerp(o.quaternion,.77),n.spine.rotateX(d.rotation.x*.5),n.chest.rotateX(d.rotation.x*.32),n.chest.rotateY(d.rotation.y*.64),n.spine.rotateZ(d.rotation.z*.76);let G=I(P*1.16+(V.dodge?1:0)+(Q||0),0,1);for(let B of L)T(B,G)}for(let[G,B]of[[n.neck,.33],[n.head,.67]])G.rotateY(r.rotation.y*B),G.rotateX(r.rotation.x*B),G.rotateZ(r.rotation.z*B);n.head.localToWorld(S.set(-.003,.061,-.013)),r.position.copy(d.worldToLocal(S)),p.drape()}}}async function Ce(t,o,d){let r=await Gt(t,o,d),{by:s,unit:i}=r,c=R(),p=R(),n=R(),x=R(),e=R(),l=Z(),m=Bt();i.position.set(0,-1.13,-.112),i.name="Isol • driver";let u=0;return(f,a,v,b,S)=>{u+=f,r.dress(b),r.sample("drive",u%3/3,1,!0),r.sample("steer",.5+a*.47,Rt(a)*.82);for(let g of[-1,1]){let y=g<0?"L":"R",L=s["upperarm_"+y],T=s["forearm_"+y],w=s["hand_"+y];S.localToWorld(c.set(g*.176,-.026,.086)),L.getWorldPosition(n),x.subVectors(c,n);let h=T.position.length(),k=w.position.length(),M=I(x.length(),.04,h+k-.001);x.normalize();let P=(h*h-k*k+M*M)/(2*M);e.set(.44*g,-1,.18).applyQuaternion(t.getWorldQuaternion(l)),e.addScaledVector(x,-x.dot(e)).normalize(),p.copy(n).addScaledVector(x,P).addScaledVector(e,Math.sqrt(Qt(0,h*h-P*P))),m(L,T,n,p),m(T,w,p,c)}s.neck.rotateY(-a*.13),s.head.rotateY(-a*.24),r.face(u,f,0,0,-a*.37,0,v,-.19,a*.81),r.drape()}}export{Ce as drivingIsol,_e as fieldUnit};
