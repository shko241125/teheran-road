import"./chunk-JTPQJNBW.js";import{F as ct,v as zt,w as Mt,x as at,y as it,z as U}from"./chunk-RDUESX5L.js";import"./chunk-PG3SWBTU.js";import{$ as bt,D as dt,J as xt,N as ht,Q as vt,Ra as nt,X as gt,aa as yt,c as K,ca as st,ea as kt,fa as wt,n as ut,u as mt,v as N}from"./chunk-LEFT4V5S.js";import{i as I}from"./chunk-ESC5ABED.js";import{loadIsol as ie,fittedLook as ce}from"./actors-7dfed4c654d2.js";var J=t=>Math.min(1,Math.max(0,t)),tt=t=>t*t*(3-2*t);function St(t,n=0,d=0){let o=(s,a,c,f)=>{let r=((t-s)%15.94+15.94)%15.94;return r>=a+c+f?0:r<a?tt(r/a):1-tt(J((r-a-c)/f))};return Math.max(tt(J(n)),(1-.91*J(d))*Math.max(o(2.126,.087,.026,.16),o(5.335,.086,.023,.147),o(5.782,.072,.009,.118)*.67,o(8.88,.085,.018,.178),o(13.354,.074,.021,.134)))}function Tt(t,n,d,o){let s=(t%11.18+11.18)%11.18,a=(g,e)=>tt(J((s-g)/.064))-tt(J((s-e)/.09)),c=o?.beacon?0:a(1.317,2.224)-.73*a(5.39,6.43)+.66*a(8.55,9.98),f=o?.beacon?0:a(3.8,4.27)+.68*a(8.65,9.07),r=(1-.38*Math.abs(d))*(1-.94*(o?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*n+r*(3.86*c+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(o?.vertical||0)+r*(3.96*f+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*d))]}var Lt=`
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
`;function lt(t,n,d,o,s="",a=""){t.customProgramCacheKey=()=>"isol44-"+n,t.onBeforeCompile=c=>{Object.assign(c.uniforms,d);let f=`varying vec3 bindPt;uniform vec3 eyeDir,feeling,tail;
`;c.vertexShader=f+c.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    bindPt=position*1000.;
    ${a}
   `),c.fragmentShader=f+Lt+c.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 p=bindPt+vec3(3.,0.,0.);
     float x=abs(p.x),y=p.y;
     ${o}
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
`;function Zt(t){let n=new K;n.name="Isol radio",t.add(n),U(n,.072,.042,.004,.012,.02,.015,2369082),U(n,.081,.042,.004,.005,.015,.012,4609131),U(n,.085,.042,.004,.002,.009,.007,792097),U(n,.087,.042,.004,.001,.003,.003,at(8387037));let d=new dt([[.078,.038,.006],[.077,.015,-.021],[.063,-.002,-.064],[.039,-.008,-.093]].map(s=>new N(...s)));zt(n,new bt(d,24,.0018,8,!1),Mt(2369848),0,0,0),U(n,.039,-.008,-.093,.008,.0048,.0043,1514278),U(n,-.076,.026,.008,.003,.005,.003,14396521),ct(n);let o=new K;return t.add(o),o.name="Isol helmet",U(o,-.003,.13,.003,.101,.077,.122,1516858),U(o,-.003,.121,-.046,.106,.011,.119,15689265),it(o,-.003,.141,-.116,.081,.025,.014,3225921,.005),it(o,-.003,.141,-.125,.065,.012,.004,at(12386290),.002),ct(o),o}var _t;function jt(t,n,d){t.roughness=.71,_t??(_t=nt(512,224,s=>{s.fillStyle="#0d1a29",s.fillRect(0,0,512,224),s.fillStyle="#fc793d",s.fillRect(16,17,18,190),s.fillStyle="#fffaf0",s.font="900 102px sans-serif",s.fillText("한이솔",55,118),s.fillStyle="#76eade",s.font="bold 45px sans-serif",s.fillText("219   /   NIGHTLINE",59,190,433)}));let o=n?"vec3(.92,.181,.038)":d?"vec3(.76,.424,.46)":"vec3(.032,.078,.137)";t.customProgramCacheKey=()=>"isol-work-"+o,t.onBeforeCompile=s=>{s.uniforms.label={value:_t},s.vertexShader=`varying vec3 rest;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position*1000.;`),s.fragmentShader=`varying vec3 rest;uniform sampler2D label;
`+s.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 p=rest+vec3(3.,0.,0.);
    float x=abs(p.x), y=p.y;
    float shade=clamp(dot(diffuseColor.rgb,vec3(.52,.32,.16))*1.46,.32,1.12);
    float tex=sin(y*4.8)*cos(p.x*4.3+p.z*3.)*(1.-smoothstep(.3,1.,fwidth(y)));
    if(y>1032.&&y<1555.){
      vec3 dye=${o};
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
   `)}}function qt(t,n){let d={value:new N},o={value:new N},s={value:new N},a={feeling:d,eyeDir:o,tail:s},c=[],f=Zt(n.head);t.traverse(p=>{if(!p.isSkinnedMesh)return;let l=p.material,m=l.name;p.morphTargetDictionary?.smile!=null&&(c.push(p),m==="skin"&&(p.name="Isol • face")),m==="skin"?(l.roughness=.62,l.normalScale?.setScalar(.37),lt(l,"skin",a,Ut,Ft)):m==="eyes"?(l.roughness=.31,lt(l,"eyes",a,Yt,Ot),p.name="Isol eyes",p.userData.gaze=o.value):(m==="hair"||m==="ponytail")&&(l.roughness=.52,lt(l,m,a,Et,Xt,m==="ponytail"?$t:""))});let r=0,g=0,e=0,i=0,u=0;return(p,l,m,z,M,x,v,b,L,T=0,y=0,h={})=>{f.visible=!!v;let[k,w]=Tt(p,L,b,h);o.value.set(-.335*k,-.34*(w-1.78),.426+.052*(h.attention||0));let P=St(p,y,h.attention),D=Math.max(0,b),Q=Math.max(0,-b),q=I(T,0,1),j=I(h.round||0,0,1);d.value.set(D,q,h.heat||0);for(let _ of c){let S=_.morphTargetInfluences,C=_.morphTargetDictionary;S[C.blink]=P,S[C.up]=.035+.19*D+.13*(h.attention||0),S[C.smile]=.055+.52*D+.16*(h.spread||0),S[C.open]=.86*q,S[C.round]=.47*j,S[C.knit]=Q*.54,S[C.press]=.16*Q*(1-q),S[C.sad]=.082*Q,S[C.pain]=.09*(h.heat||0)}let H=I((M-r)*.27,-.045,.045);if(l>0){r=M,g+=H*3;let _=Math.ceil(l*90),S=l/_;for(let C=0;C<_;C++)g+=(.048*z*Math.sin(m-.7)+.008*Math.sin(p*1.75)-e)*S*111,g*=Math.exp(-S*9),e+=S*g,u+=(z*(.094+.045*Math.sin(m*2))+.056*x-i)*S*117,u*=Math.exp(-S*10),i+=S*u}s.value.set(I(e,-.095,.095),I(i,0,.17),.006*z*Math.cos(m*2))}}var V=t=>{let n=I(t,0,1);return n*n*(3-2*n)},{sin:Y,cos:X,abs:Kt,max:W,min:F,PI:Vt,exp:Jt}=Math,ft=15120032,$=2106167,et=7270618,rt=4344422,It=15986408,A=t=>Jt(-t*t),Pt=(t,n,d)=>t+(n-t)*d;function At(t){return t<1150?["Hips","Spine",V((t-1040)/110)]:t<1270?["Spine","Spine1",V((t-1150)/120)]:["Spine1","Spine2",V((t-1270)/128)]}function Wt(t){let n=[],d=[],o=[],s=[],a=[],c=[],f=[],r=new vt;function g(i,u,p){let l=n.length/3;for(let m=0;m<i.length;m++)for(let z=0;z<u;z++){let M=z*2*Vt/u,[x,v,b,L,[T,y,h],k=1]=p(i[m],Y(M),X(M),M,m);r.setHex(L),d.push(l?1:0,m),o.push(x,v,b);let w=/Arm|Hand/.test(T),P=/Leg|Foot/.test(T),D=I((1444-v)/433,0,1),Q=P?V((v-170)/485):1,q=w?x+Math.sign(x)*(-12+55*D):.91*x,j=w?v-29+35*D:v*(.996-.041*Q)+W(0,v-1300)*.097,H=w?b+10+21*A((v-1220)/120):P?b*.9+52*(1-Q):b*.89;n.push(-q*.001,j*.001,-H*.001),s.push(r.r*k,r.g*k,r.b*k),c.push(t[T],t[y],0,0),f.push(1-h,h,0,0);let _=l+m*u+z,S=l+m*u+(z+1)%u;m&&a.push(_-u,S-u,_,_,S-u,S)}}function e(){let i=new st;for(let[u,p,l]of[["position",n,3],["uv",d,2],["pattern",o,3],["color",s,3],["skinWeight",f,4]])i.setAttribute(u,new yt(p,l));return i.setAttribute("skinIndex",new gt(new Uint8Array(c),4)),i.setIndex(a),i.computeVertexNormals(),i}return{loft:g,finish:e}}var te;function ee(){return te??(te=nt(512,256,t=>{t.fillStyle="#141c31",t.fillRect(0,0,512,256),t.fillStyle="#ff6934",t.fillRect(15,14,28,228),t.fillStyle="#f1f8ff",t.font="italic 1000 149px sans-serif",t.fillText("219",61,150),t.font="bold 50px sans-serif",t.fillText("N I G H T L I N E",65,221,420),t.fillStyle="#82f4de";for(let n=0;n<5;n++)t.fillRect(371+n*24,137-24*n,13,16+24*n)}))}var oe={tee:`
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
  `};function Dt(t){let n=t==="tee"||t==="sport",d=oe[t]||"",o=new wt({vertexColors:!0,side:ht,shininess:21,specular:1184026});return o.customProgramCacheKey=()=>"tailor-"+t,o.onBeforeCompile=s=>{n&&(s.uniforms.stamp={value:ee()}),s.vertexShader=`attribute vec3 pattern;varying float panel;varying vec3 cut;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 cut=pattern;panel=uv.x;`),s.fragmentShader=`varying float panel; uniform sampler2D stamp; varying vec3 cut;
`+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${d}
      ${n?`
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
    `)},o}function ne(t,n){let d=[[1106,159,126],[1110,161,126],[1113,160,124],[1116,159,123],[1122,156,119],[1136,148,108],[1159,141,101],[1187,144,102],[1217,147,104]],o=[[1091,135,88],[1122,132,88],[1153,123,84],[1183,122,82],[1208,128,85],[1221,132,89],[1224,135,92],[1229,136,93],[1232,136,94],[1237,136,95],[1247,135,95],[1250,135,96]],s=[[1265,138,98],[1281,142,103],[1304,149,109],[1330,154,114],[1353,157,116],[1371,160,114],[1386,165,111],[1402,174,107],[1418,182,104],[1434,190,101],[1448,197,98],[1461,197,93],[1473,190,89],[1485,174,83],[1494,144,76],[1504,110,68],[1510,87,61],[1518,68,56],[1524,49,47],[1527,26,31],[1528,1,2]];t.loft([...n?d:o,...s],112,([a,c,f],r,g,e)=>{let i=n||a>=1224,u=A((a-1346)/61)*W(0,g),p=n?(2.9*Y(a*.092+4*r)+1.4*X(a*.177-3*g))*A((a-1148)/106)+1.6*Y(12*e+.015*a):0,l=n&&a>1220&&a<1504?5:0,m=-4+r*(c+p+l),z=-14+g*(f+p+l)+u*(21+9*A((Kt(m)-65)/36)),M=i?n?It:$:ft;return!n&&i&&a<1250&&(M=a===1232||a===1247?et:rt),[m,a,z,M,At(a),(.96-.2*A((a-1270)/34)*W(0,g)-.2*A((a-1519)/26))*(1-.09*r*r)]});for(let a of[-1,1]){let c=a>0?"Left":"Right",f=[[568,26,25],[550,42,41],[542,43,44],[512,42,44],[507,43,44],[501,41,42],[497,36,37],[490,32,32],[470,33,34],[442,36,37],[416,40,41],[382,44,46],[352,46,47],[328,46,46],[295,40,42],[269,39,42],[252,42,44],[235,43,44],[204,46,47],[182,49,49],[169,50,51],[162,52,52],[158,53,53],[153,54,55],[145,55,57],[136,56,57],[108,58,60],[80,59,63],[52,63,67],[26,65,69],[4,62,66],[-20,54,57],[-37,38,42],[-51,15,23],[-53,1,1]];t.loft(f,48,([r,g,e],i,u,p)=>{let l=V((r-210)/111),m=V((80-r)/101),z=r>450?[c+"ForeArm",c+"Hand",V((r-484)/77)]:r<138?[c+"Arm","Spine2",m*.82]:[c+"Arm",c+"ForeArm",l],M=n&&r<=162,x=M?11+2.4*Y(p*8+.04*r):0,v=i*(g+x),b=a*(181+.553*F(r,260)+.598*W(0,r-260)-25*m)+.82*v,L=1444-.836*F(r,260)-.801*W(0,r-260)+.57*a*v,T=-22-.097*F(r,260)+.17*W(0,r-260)+u*(e+x);return[b,L,T,r>=497?r===507?et:$:M?r>=153?$:r===145?16738612:It:ft,z,.96-.18*A((r-171)/18)*+n]})}}function re(t,n){let d=n==="denim",o=n==="base"||n==="skirt",s=d?4614542:o?$:3553105,a=d?13276773:et,c=[[916,54,66],[923,112,96],[934,151,110],[958,173,119],[991,182,125],[1020,179,122],[1044,172,119],[1060,164,116],[1073,156,111],[1077,156,111],[1081,156,110],[1088,154,109],[1100,150,105],[1110,146,103],[1114,145,102],[1118,143,100],[1120,136,95],[1116,115,81]];t.loft(c,112,([f,r,g],e,i,u)=>{let l=f===1081||f===1114?a:f>1077?rt:s;return[r*e-5,f,-10+i*(g+(d?3:0)),l,At(f),.98-.17*e*e-.06*A((f-914)/33)]});for(let f of[-1,1]){let r=f>0?"Left":"Right",g=[[102,44,46],[146,62,72],[164,74,80],[184,74,78],[192,73,77],[196,72,76],[201,63,71],[206,36,39],[222,39,40],[241,39,39],[262,42,41],[300,45,48],[339,52,54],[375,56,59],[402,55,58],[445,50,52],[475,50,51],[496,53,55],[511,55,58],[525,56,58],[543,57,57],[569,60,61],[618,66,68],[682,73,75],[739,80,82],[775,83,87],[794,84,89],[799,85,90],[803,86,92],[811,86,93],[817,86,94],[829,87,96],[855,90,100],[882,92,103],[912,92,107],[942,89,108],[965,85,104],[987,82,98],[1012,76,87],[1033,59,70],[1046,39,43],[1050,2,6]];t.loft(g,68,([e,i,u],p,l,m)=>{let z=p*f,M=V((e-440)/144),x=e>750?[r+"UpLeg","Hips",V((e-862)/174)]:e<192?[r+"Foot",r+"Leg",V((e-83)/103)]:[r+"Leg",r+"UpLeg",M],v=e<206,b=!o||e>=799,L=126-.032*(e-108)-8*V((e-720)/200),T=-84+62*F(1,(e-108)/407)+.044*W(0,e-515)+7*A((e-508)/33)-8*A((e-377)/58),y=V((e-212)/30)*(1-V((e-853)/129)),h=(Y(e*.145+l*2.3)+.6*X(e*.086+2.9*p))*(A((e-508)/50)+A((e-262)/75)),k=y*(d?9+3*h:o?0:2+h),w=v?e===192?et:$:b?s:ft;return!v&&b&&(z>.982&&(w=d?2637918:rt),(z>.998&&e<936||o&&e===811)&&(w=a),o&&e<=803&&(w=rt)),[-5+f*L+(i+k)*p,e,T+(u+k)*l,w,x,(1-.18*A((e-211)/24)-.13*A((e-791)/23)*+o)*(1+.18*W(l,0)*+d*y)]})}}function se(t){let n=new st,d=[],o=t.attributes.position;for(let[c,f]of Object.entries(t.attributes))n.setAttribute(c,f);let s=t.index.array,a=c=>o.getY(c)<.175;for(let c=0;c<s.length;c+=3)a(s[c])&&a(s[c+1])&&a(s[c+2])&&d.push(s[c],s[c+1],s[c+2]);return n.setIndex(d),n}function ae(t,n,d){let o=Wt({Hips:0}),s=120,a=26;o.loft(Array.from({length:a+1},(i,u)=>u),s,(i,u,p,l)=>{let m=i===1||i===23?et:i===2||i>=24?$:3950179;return[u,i,p,m,["Hips","Hips",0],.86+.14*X(l*20)]});let c=o.finish(),f=new kt(c,d);f.name="Isol • skirt",f.frustumCulled=!1,t.add(f);let r=c.attributes.position,g=["Right","Left"].map(i=>[n[i+"UpLeg"],n[i+"Leg"]].map(u=>({b:u,v:new N})));function e(){for(let i of g)for(let{b:u,v:p}of i)t.worldToLocal(u.getWorldPosition(p)).multiplyScalar(1e3);for(let i=0;i<=a;i++){let u=1-i/a,p=V(u*4.6),l=V(u*2),[[{v:m},{v:z}],[{v:M},{v:x}]]=g,v=W(0,378*u-128),b=W(318,m.y-z.y),L=W(318,M.y-x.y),T=m.z+(z.z-m.z)*F(.77,v/b),y=M.z+(x.z-M.z)*F(.77,v/L),h=m.x+(z.x-m.x)*v/423,k=M.x+(x.x-M.x)*v/423,w=(k-h)/2,P=(y-T)/2,D=W(0,F(1,1-F(m.y-z.y,M.y-x.y)/445)),Q=V(W(0,(u-.22)/.78));for(let q=0;q<s;q++){let j=q*2*Vt/s,H=Y(j),_=X(j),S=Math.tanh((H*w+_*P)/41),C=(9*X(j*20)+2.6*Y(j*40))*l,O=Pt(-5+154*H,(h+k)*.5+w*S+H*(118+u*31+C),p),E=Pt(-8+118*_,(T+y)*.5+P*S+_*(156+u*16+C+10*D+W(0,-_)*22),p),ot=1105-365*u+l*3*Y(5*j)+Q*D*(166+112*_);r.setXYZ(i*s+q,O*.001,ot*.001,E*.001),c.attributes.pattern.setXYZ(i*s+q,O,ot,E)}}r.needsUpdate=!0,c.attributes.pattern.needsUpdate=!0,c.computeVertexNormals()}return{obj:f,update:e}}function Ht(t,n){let d=n.skeleton.bones,o=Object.fromEntries(d.map(e=>[e.name,e])),s={Hips:"hips",Spine:"spine",Spine1:"chest",Spine2:"chest"};for(let e of["Left","Right"])for(let[i,u]of Object.entries({Arm:"upperarm",ForeArm:"forearm",Hand:"hand",UpLeg:"thigh",Leg:"shin",Foot:"foot"}))s[e+i]=u+"_"+e[0];let a={};for(let[e,i]of Object.entries(s))if(o[e]=o[i],a[e]=d.indexOf(o[i]),a[e]<0)throw Error("Missing joint "+i);let c=new Map,f;function r(e,i,u=Dt(e)){let p=new ut(i,u);p.bind(n.skeleton,n.bindMatrix),p.frustumCulled=!1,p.name="Isol • "+e,t.add(p),c.set(e,p)}r("shoes",se(n.geometry),n.material);function g(e,i){if(c.has(e))return;let u=Wt(a);i(u),r(e,u.finish())}return{choose(e){for(let[l,m]of c)m.visible=!!e&&l==="shoes";if(f&&(f.obj.visible=!1),!e)return;let{top:i,bottom:u}=e,p=u==="skirt"?"base":u;if(g(i,l=>ne(l,i==="tee")),g(p,l=>re(l,p)),c.get(i).visible=!0,c.get(p).visible=!0,u==="skirt"){if(!f){let l=new K;l.matrix.copy(n.skeleton.boneInverses[a.Hips]),l.matrix.decompose(l.position,l.quaternion,l.scale),l.rotation.y=Math.PI,l.scale.set(.91,.955,.89),o.Hips.add(l),f=ae(l,o,Dt("skirt"))}f.obj.visible=!0}},drape(){f?.obj.visible&&f.update()}}}var R=()=>new N,Z=()=>new mt,{PI:le,sin:pt,cos:_e,abs:Rt,max:Qt,min:fe}=Math;async function Gt(t,n,d){let{root:o,animations:s,bones:a}=await ie(),c=[],f,r,g,e,i=new Map;o.traverse(x=>{if(!x.isSkinnedMesh)return;let v=x.material.name;v==="cloth"&&(f=x,f.name="Isol • field suit",(n||d)&&jt(x.material,n,d)),v==="hands"&&(r=x),["zip","hem","zip_slider","cloth"].includes(v)&&c.push(x)});let u=qt(o,a),p=new Map,l=Z();function m(x,v,b=1,L=!1){if(!b)return;let T=p.get(x);if(!T){let y=s.find(h=>h.name===x);T={duration:y.duration,tracks:y.tracks.map(h=>{let[k,w]=h.name.split(".");return{bone:a[k],rotation:w==="quaternion",curve:h.createInterpolant()}})},p.set(x,T)}for(let{bone:y,rotation:h,curve:k}of T.tracks)if(y)if(h){let w=l.fromArray(k.evaluate(T.duration*v)).normalize();b===1?y.quaternion.copy(w):y.quaternion.slerp(w,b)}else L&&y.position.fromArray(k.evaluate(T.duration*v))}o.userData.fit="ready",o.userData.look="jacket";function z(x){let v=x?.look,b=x&&!v;b&&(g??(g=Ht(o,f))),g?.choose(b?x:null);for(let L of c)L.visible=!x;r.visible=!v;for(let[L,T]of i)for(let y of T)y.visible=v===L;o.userData.look=v||(b?"custom":"jacket"),o.userData.fit="ready"}function M(x,v=!1){if(!v&&e===x)return;e=x;let b=x?.look;if(!b||i.has(b))return z(x);o.userData.fit="loading",ce(b,f).then(L=>{e===x&&(i.has(b)||(i.set(b,L),f.parent.add(...L)),z(x))}).catch(L=>{e===x&&(o.userData.fit="fallback",console.warn("의상을 불러오지 못했습니다",L))})}return t.add(o),{unit:o,by:a,sample:m,face:u,dress:M,drape:()=>g?.drape()}}function Bt(){let t=Z(),n=Z(),d=R(),o=R();return(s,a,c,f,r=1)=>{s.parent.getWorldQuaternion(t).invert(),d.copy(a.position).applyQuaternion(s.quaternion).normalize(),o.subVectors(f,c).normalize().applyQuaternion(t),n.setFromUnitVectors(d,o).multiply(s.quaternion),s.quaternion.slerp(n,r)}}async function Ce(t,n,d,o,s,a,c){let f=await Gt(t,a,c),{by:r,unit:g,sample:e}=f,i=Z(),u=Z(),p=R(),l=R(),m=R(),z=R(),M=R(),x=R(),v=new xt,b=Bt(),L=s.map(y=>{let h=y.s>0?"R":"L",k=w=>r[w+"_"+h];return{l:y,leg:k("thigh"),shin:k("shin"),ankle:k("foot"),upper:k("upperarm"),arm:k("forearm"),hand:k("hand")}});function T({l:y,leg:h,shin:k,ankle:w,upper:P,arm:D,hand:Q},q){let j=k.position.length(),H=w.position.length();h.getWorldPosition(m),y.foot.getWorldPosition(l),l.y-=.01,z.subVectors(l,m);let _=I(z.length(),.04,j+H-1e-4);z.normalize();let S=(j*j-H*H+_*_)/(2*_);M.set(y.s*.104,0,-1).applyQuaternion(n.getWorldQuaternion(i)),M.addScaledVector(z,-z.dot(M)).normalize(),p.copy(m).addScaledVector(z,S).addScaledVector(M,Math.sqrt(Qt(0,j*j-S*S))),b(h,k,m,p),b(k,w,p,l),k.getWorldQuaternion(i).invert(),w.quaternion.copy(i).multiply(y.foot.getWorldQuaternion(u)),q>0&&(P.getWorldPosition(m),y.elbow.getWorldPosition(p),y.hand.getWorldPosition(l),b(P,D,m,p,q),D.getWorldPosition(p),b(D,Q,p,l,q))}return{...f,scan(y){let h=le*.5*y;return v.set(-.1+.113*pt(2*h+.8),1.15*Math.tanh(1.45*pt(h+.34)),-.108*pt(h+.4))},pose({t:y,v:h,cycle:k,motion:w,crouch:P,weight:D,listen:Q,scan:q,preview:j,time:H,radio:_}){let S=D.jump,C=S.tuck,O=I((Rt(h)-2.35)/4,0,1),E=h<0?(1-k)%1:k,ot=h<0?"reverse":O>.65?"sprint":O>.1?"run":"walk";if(g.userData.motion=j||(q!=null?"scan":C>.08?"jump_up":w>.08?ot:"idle"),r.root.position.set(0,0,0),e("idle",y%4.2/4.2),j){let G=H%3.4,B=G<.86?"enter_car":G<2.53?"drive":G<3.3?"exit_car":"idle",Nt=B==="enter_car"?G/.86:B==="exit_car"?(G-2.53)/.77:B==="drive"?(G-.86)/1.67:0;e(B,Nt,1,!0),g.userData.motion=B}else{e("walk",E,w),e("run",E,I(O*2,0,1)*w),e("sprint",E,I(O*2-1,0,1)*w),C>0&&e("jump_up",I(.12+S.s*.84,0,1),fe(1,C*1.4)),_&&w<.1&&e("talk",y%4.2/4.2,.52),r.hips.position.copy(n.position),r.hips.position.y+=.013,r.hips.quaternion.slerp(n.quaternion,.77),r.spine.rotateX(d.rotation.x*.5),r.chest.rotateX(d.rotation.x*.32),r.chest.rotateY(d.rotation.y*.64),r.spine.rotateZ(d.rotation.z*.76);let G=I(P*1.16+(D.dodge?1:0)+(Q||0),0,1);for(let B of L)T(B,G)}for(let[G,B]of[[r.neck,.33],[r.head,.67]])G.rotateY(o.rotation.y*B),G.rotateX(o.rotation.x*B),G.rotateZ(o.rotation.z*B);r.head.localToWorld(x.set(-.003,.061,-.013)),o.position.copy(d.worldToLocal(x)),f.drape()}}}async function je(t,n,d){let o=await Gt(t,n,d),{by:s,unit:a}=o,c=R(),f=R(),r=R(),g=R(),e=R(),i=Z(),u=Bt();a.position.set(0,-1.13,-.112),a.name="Isol • driver";let p=0;return(l,m,z,M,x)=>{p+=l,o.dress(M),o.sample("drive",p%3/3,1,!0),o.sample("steer",.5+m*.47,Rt(m)*.82);for(let v of[-1,1]){let b=v<0?"L":"R",L=s["upperarm_"+b],T=s["forearm_"+b],y=s["hand_"+b];x.localToWorld(c.set(v*.176,-.026,.086)),L.getWorldPosition(r),g.subVectors(c,r);let h=T.position.length(),k=y.position.length(),w=I(g.length(),.04,h+k-.001);g.normalize();let P=(h*h-k*k+w*w)/(2*w);e.set(.44*v,-1,.18).applyQuaternion(t.getWorldQuaternion(i)),e.addScaledVector(g,-g.dot(e)).normalize(),f.copy(r).addScaledVector(g,P).addScaledVector(e,Math.sqrt(Qt(0,h*h-P*P))),u(L,T,r,f),u(T,y,f,c)}s.neck.rotateY(-m*.13),s.head.rotateY(-m*.24),o.face(p,l,0,0,-m*.37,0,z,-.19,m*.81),o.drape()}}export{je as drivingIsol,Ce as fieldUnit};
