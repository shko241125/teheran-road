import"./chunk-JTPQJNBW.js";import{h as qt,i as Pt,j as ft,k as pt,l as X,p as ut}from"./chunk-DVDB4UDZ.js";import{C as yt,K as kt,O as wt,R as zt,Ra as it,Y as Mt,aa as St,ba as Tt,c as ot,da as lt,ea as _t,fa as Lt,n as gt,u as bt,v as E}from"./chunk-3KS4V75I.js";import{k as D}from"./chunk-Q3MAUXMX.js";import{loadIsol as pe,fittedLook as ue}from"./actors-7dfed4c654d2.js";var nt=t=>Math.min(1,Math.max(0,t)),rt=t=>t*t*(3-2*t);function Ct(t,s=0,m=0){let o=(n,a,i,f)=>{let r=((t-n)%15.94+15.94)%15.94;return r>=a+i+f?0:r<a?rt(r/a):1-rt(nt((r-a-i)/f))};return Math.max(rt(nt(s)),(1-.91*nt(m))*Math.max(o(2.126,.087,.026,.16),o(5.335,.086,.023,.147),o(5.782,.072,.009,.118)*.67,o(8.88,.085,.018,.178),o(13.354,.074,.021,.134)))}function Vt(t,s,m,o){let n=(t%11.18+11.18)%11.18,a=(x,e)=>rt(nt((n-x)/.064))-rt(nt((n-e)/.09)),i=o?.beacon?0:a(1.317,2.224)-.73*a(5.39,6.43)+.66*a(8.55,9.98),f=o?.beacon?0:a(3.8,4.27)+.68*a(8.65,9.07),r=(1-.38*Math.abs(m))*(1-.94*(o?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*s+r*(3.86*i+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(o?.vertical||0)+r*(3.96*f+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*m))]}var Wt=`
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
`;function mt(t,s,m,o,n="",a=""){t.customProgramCacheKey=()=>"isol44-"+s,t.onBeforeCompile=i=>{Object.assign(i.uniforms,m);let f=`varying vec3 bindPt;uniform vec3 eyeDir,feeling,tail;
`;i.vertexShader=f+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    bindPt=position*1000.;
    ${a}
   `),i.fragmentShader=f+Wt+i.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 p=bindPt+vec3(3.,0.,0.);
     float x=abs(p.x),y=p.y;
     ${o}
   `).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)}}var Et=`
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
`,Xt=`
 float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight=outgoingLight*.82+diffuseColor.rgb*vec3(.295,.258,.237);
 outgoingLight+=vec3(.037,.013,.009)*pow(grazing,.86)*smoothstep(.18,.43,c.r);
 outgoingLight+=lips*vec3(.052,.026,.023)*max(.0,1.+grain)*smoothstep(.65,1.,1.-grazing);
`,Zt=`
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
`,$t=`
 vec2 lens=pos-eyeDir.xy*.46-normal.xy*1.54;
 vec2 reflection=lens-vec2(-1.73,2.25);
 float hit=1.-smoothstep(.28,.78+2.*w,length(reflection*vec2(.75,1.)));
 float dot2=exp(-dot(lens-vec2(2.,.85),lens-vec2(2.,.85))*6.);
 outgoingLight=eye*.84+outgoingLight*.19+vec3(.9,.94,1.)*(.87*hit+.37*dot2);
`,Kt=`
 float u=(p.z>50.?p.x*.75+y*.28:p.x*.36+y*.54)+.32*p.z+.0017*p.x*p.x;
 float mask=1.-smoothstep(.28,1.1,fwidth(u));
 float strand=(pore(vec2(u*2.6,y*.034))-.5)+.35*sin(u*8.61+.45*sin(y*.08));
 diffuseColor.rgb*=vec3(.62,.54,.56)*(1.+.49*mask*strand);
`,Jt=`
 float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 outgoingLight+=vec3(.035,.047,.076)*pow(rim,2.)+vec3(.006,.005,.007)*(1.+.16*strand);
`,te=`
 float k=smoothstep(0.,1.,(1582.-bindPt.y)/275.);
 float dx=tail.x*k, dz=tail.y*k;
 transformed.x+=dx; transformed.z+=dz;
 transformed.y+=(dx*dx+dz*dz)*1.38+tail.z*k;
 objectNormal.y+=k*(objectNormal.x*tail.x+objectNormal.z*tail.y)*3.4;
`;function ee(t){let s=new ot;s.name="Isol radio",t.add(s),X(s,.072,.042,.004,.012,.02,.015,2369082),X(s,.081,.042,.004,.005,.015,.012,4609131),X(s,.085,.042,.004,.002,.009,.007,792097),X(s,.087,.042,.004,.001,.003,.003,ft(8387037));let m=new yt([[.078,.038,.006],[.077,.015,-.021],[.063,-.002,-.064],[.039,-.008,-.093]].map(n=>new E(...n)));qt(s,new St(m,24,.0018,8,!1),Pt(2369848),0,0,0),X(s,.039,-.008,-.093,.008,.0048,.0043,1514278),X(s,-.076,.026,.008,.003,.005,.003,14396521),ut(s);let o=new ot;return t.add(o),o.name="Isol helmet",X(o,-.003,.13,.003,.101,.077,.122,1516858),X(o,-.003,.121,-.046,.106,.011,.119,15689265),pt(o,-.003,.141,-.116,.081,.025,.014,3225921,.005),pt(o,-.003,.141,-.125,.065,.012,.004,ft(12386290),.002),ut(o),o}var jt;function Dt(t,s,m){t.roughness=.71,jt??(jt=it(512,224,n=>{n.fillStyle="#0d1a29",n.fillRect(0,0,512,224),n.fillStyle="#fc793d",n.fillRect(16,17,18,190),n.fillStyle="#fffaf0",n.font="900 102px sans-serif",n.fillText("한이솔",55,118),n.fillStyle="#76eade",n.font="bold 45px sans-serif",n.fillText("219   /   NIGHTLINE",59,190,433)}));let o=s?"vec3(.92,.181,.038)":m?"vec3(.76,.424,.46)":"vec3(.032,.078,.137)";t.customProgramCacheKey=()=>"isol-work-"+o,t.onBeforeCompile=n=>{n.uniforms.label={value:jt},n.vertexShader=`varying vec3 rest;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position*1000.;`),n.fragmentShader=`varying vec3 rest;uniform sampler2D label;
`+n.fragmentShader.replace("#include <color_fragment>",`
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
   `)}}function At(t,s){let m={value:new E},o={value:new E},n={value:new E},a={feeling:m,eyeDir:o,tail:n},i=[],f=ee(s.head);t.traverse(u=>{if(!u.isSkinnedMesh)return;let l=u.material,d=l.name;u.morphTargetDictionary?.smile!=null&&(i.push(u),d==="skin"&&(u.name="Isol • face")),d==="skin"?(l.roughness=.62,l.normalScale?.setScalar(.37),mt(l,"skin",a,Et,Xt)):d==="eyes"?(l.roughness=.31,mt(l,"eyes",a,Zt,$t),u.name="Isol eyes",u.userData.gaze=o.value):(d==="hair"||d==="ponytail")&&(l.roughness=.52,mt(l,d,a,Kt,Jt,d==="ponytail"?te:""))});let r=0,x=0,e=0,c=0,p=0;return(u,l,d,y,S,h,b,k,T,q=0,w=0,v={})=>{f.visible=!!b;let[g,z]=Vt(u,T,k,v);o.value.set(-.335*g,-.34*(z-1.78),.426+.052*(v.attention||0));let P=Ct(u,w,v.attention),_=Math.max(0,k),R=Math.max(0,-k),V=D(q,0,1),W=D(v.round||0,0,1);m.value.set(_,V,v.heat||0);for(let L of i){let M=L.morphTargetInfluences,C=L.morphTargetDictionary;M[C.blink]=P,M[C.up]=.035+.19*_+.13*(v.attention||0),M[C.smile]=.055+.52*_+.16*(v.spread||0),M[C.open]=.86*V,M[C.round]=.47*W,M[C.knit]=R*.54,M[C.press]=.16*R*(1-V),M[C.sad]=.082*R,M[C.pain]=.09*(v.heat||0)}let A=D((S-r)*.27,-.045,.045);if(l>0){r=S,x+=A*3;let L=Math.ceil(l*90),M=l/L;for(let C=0;C<L;C++)x+=(.048*y*Math.sin(d-.7)+.008*Math.sin(u*1.75)-e)*M*111,x*=Math.exp(-M*9),e+=M*x,p+=(y*(.094+.045*Math.sin(d*2))+.056*h-c)*M*117,p*=Math.exp(-M*10),c+=M*p}n.value.set(D(e,-.095,.095),D(c,0,.17),.006*y*Math.cos(d*2))}}var Q=t=>{let s=D(t,0,1);return s*s*(3-2*s)},{sin:$,cos:tt,abs:oe,max:B,min:Z,PI:Gt,exp:ne}=Math,dt=15120032,et=2106167,st=7270618,at=4344422,Qt=15986408,U=t=>ne(-t*t),Ht=(t,s,m)=>t+(s-t)*m;function Ut(t){return t<1150?["Hips","Spine",Q((t-1040)/110)]:t<1270?["Spine","Spine1",Q((t-1150)/120)]:["Spine1","Spine2",Q((t-1270)/128)]}function Bt(t){let s=[],m=[],o=[],n=[],a=[],i=[],f=[],r=new zt;function x(c,p,u){let l=s.length/3;for(let d=0;d<c.length;d++)for(let y=0;y<p;y++){let S=y*2*Gt/p,[h,b,k,T,[q,w,v],g=1]=u(c[d],$(S),tt(S),S,d);r.setHex(T),m.push(l?1:0,d),o.push(h,b,k);let z=/Arm|Hand/.test(q),P=/Leg|Foot/.test(q),_=D((1444-b)/433,0,1),R=P?Q((b-170)/485):1,V=z?h+Math.sign(h)*(-12+55*_):.91*h,W=z?b-29+35*_:b*(.996-.041*R)+B(0,b-1300)*.097,A=z?k+10+21*U((b-1220)/120):P?k*.9+52*(1-R):k*.89;s.push(-V*.001,W*.001,-A*.001),n.push(r.r*g,r.g*g,r.b*g),i.push(t[q],t[w],0,0),f.push(1-v,v,0,0);let L=l+d*p+y,M=l+d*p+(y+1)%p;d&&a.push(L-p,M-p,L,L,M-p,M)}}function e(){let c=new lt;for(let[p,u,l]of[["position",s,3],["uv",m,2],["pattern",o,3],["color",n,3],["skinWeight",f,4]])c.setAttribute(p,new Tt(u,l));return c.setAttribute("skinIndex",new Mt(new Uint8Array(i),4)),c.setIndex(a),c.computeVertexNormals(),c}return{loft:x,finish:e}}var re;function se(){return re??(re=it(512,256,t=>{t.fillStyle="#141c31",t.fillRect(0,0,512,256),t.fillStyle="#ff6934",t.fillRect(15,14,28,228),t.fillStyle="#f1f8ff",t.font="italic 1000 149px sans-serif",t.fillText("219",61,150),t.font="bold 50px sans-serif",t.fillText("N I G H T L I N E",65,221,420),t.fillStyle="#82f4de";for(let s=0;s<5;s++)t.fillRect(371+s*24,137-24*s,13,16+24*s)}))}var ie={tee:`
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
  `};function Rt(t){let s=t==="tee"||t==="sport",m=ie[t]||"",o=new Lt({vertexColors:!0,side:wt,shininess:21,specular:1184026});return o.customProgramCacheKey=()=>"tailor-"+t,o.onBeforeCompile=n=>{s&&(n.uniforms.stamp={value:se()}),n.vertexShader=`attribute vec3 pattern;varying float panel;varying vec3 cut;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 cut=pattern;panel=uv.x;`),n.fragmentShader=`varying float panel; uniform sampler2D stamp; varying vec3 cut;
`+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      ${m}
      ${s?`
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
    `)},o}function ae(t,s){let m=[[1106,159,126],[1110,161,126],[1113,160,124],[1116,159,123],[1122,156,119],[1136,148,108],[1159,141,101],[1187,144,102],[1217,147,104]],o=[[1091,135,88],[1122,132,88],[1153,123,84],[1183,122,82],[1208,128,85],[1221,132,89],[1224,135,92],[1229,136,93],[1232,136,94],[1237,136,95],[1247,135,95],[1250,135,96]],n=[[1265,138,98],[1281,142,103],[1304,149,109],[1330,154,114],[1353,157,116],[1371,160,114],[1386,165,111],[1402,174,107],[1418,182,104],[1434,190,101],[1448,197,98],[1461,197,93],[1473,190,89],[1485,174,83],[1494,144,76],[1504,110,68],[1510,87,61],[1518,68,56],[1524,49,47],[1527,26,31],[1528,1,2]];t.loft([...s?m:o,...n],112,([a,i,f],r,x,e)=>{let c=s||a>=1224,p=U((a-1346)/61)*B(0,x),u=s?(2.9*$(a*.092+4*r)+1.4*tt(a*.177-3*x))*U((a-1148)/106)+1.6*$(12*e+.015*a):0,l=s&&a>1220&&a<1504?5:0,d=-4+r*(i+u+l),y=-14+x*(f+u+l)+p*(21+9*U((oe(d)-65)/36)),S=c?s?Qt:et:dt;return!s&&c&&a<1250&&(S=a===1232||a===1247?st:at),[d,a,y,S,Ut(a),(.96-.2*U((a-1270)/34)*B(0,x)-.2*U((a-1519)/26))*(1-.09*r*r)]});for(let a of[-1,1]){let i=a>0?"Left":"Right",f=[[568,26,25],[550,42,41],[542,43,44],[512,42,44],[507,43,44],[501,41,42],[497,36,37],[490,32,32],[470,33,34],[442,36,37],[416,40,41],[382,44,46],[352,46,47],[328,46,46],[295,40,42],[269,39,42],[252,42,44],[235,43,44],[204,46,47],[182,49,49],[169,50,51],[162,52,52],[158,53,53],[153,54,55],[145,55,57],[136,56,57],[108,58,60],[80,59,63],[52,63,67],[26,65,69],[4,62,66],[-20,54,57],[-37,38,42],[-51,15,23],[-53,1,1]];t.loft(f,48,([r,x,e],c,p,u)=>{let l=Q((r-210)/111),d=Q((80-r)/101),y=r>450?[i+"ForeArm",i+"Hand",Q((r-484)/77)]:r<138?[i+"Arm","Spine2",d*.82]:[i+"Arm",i+"ForeArm",l],S=s&&r<=162,h=S?11+2.4*$(u*8+.04*r):0,b=c*(x+h),k=a*(181+.553*Z(r,260)+.598*B(0,r-260)-25*d)+.82*b,T=1444-.836*Z(r,260)-.801*B(0,r-260)+.57*a*b,q=-22-.097*Z(r,260)+.17*B(0,r-260)+p*(e+h);return[k,T,q,r>=497?r===507?st:et:S?r>=153?et:r===145?16738612:Qt:dt,y,.96-.18*U((r-171)/18)*+s]})}}function ce(t,s){let m=s==="denim",o=s==="base"||s==="skirt",n=m?4614542:o?et:3553105,a=m?13276773:st,i=[[916,54,66],[923,112,96],[934,151,110],[958,173,119],[991,182,125],[1020,179,122],[1044,172,119],[1060,164,116],[1073,156,111],[1077,156,111],[1081,156,110],[1088,154,109],[1100,150,105],[1110,146,103],[1114,145,102],[1118,143,100],[1120,136,95],[1116,115,81]];t.loft(i,112,([f,r,x],e,c,p)=>{let l=f===1081||f===1114?a:f>1077?at:n;return[r*e-5,f,-10+c*(x+(m?3:0)),l,Ut(f),.98-.17*e*e-.06*U((f-914)/33)]});for(let f of[-1,1]){let r=f>0?"Left":"Right",x=[[102,44,46],[146,62,72],[164,74,80],[184,74,78],[192,73,77],[196,72,76],[201,63,71],[206,36,39],[222,39,40],[241,39,39],[262,42,41],[300,45,48],[339,52,54],[375,56,59],[402,55,58],[445,50,52],[475,50,51],[496,53,55],[511,55,58],[525,56,58],[543,57,57],[569,60,61],[618,66,68],[682,73,75],[739,80,82],[775,83,87],[794,84,89],[799,85,90],[803,86,92],[811,86,93],[817,86,94],[829,87,96],[855,90,100],[882,92,103],[912,92,107],[942,89,108],[965,85,104],[987,82,98],[1012,76,87],[1033,59,70],[1046,39,43],[1050,2,6]];t.loft(x,68,([e,c,p],u,l,d)=>{let y=u*f,S=Q((e-440)/144),h=e>750?[r+"UpLeg","Hips",Q((e-862)/174)]:e<192?[r+"Foot",r+"Leg",Q((e-83)/103)]:[r+"Leg",r+"UpLeg",S],b=e<206,k=!o||e>=799,T=126-.032*(e-108)-8*Q((e-720)/200),q=-84+62*Z(1,(e-108)/407)+.044*B(0,e-515)+7*U((e-508)/33)-8*U((e-377)/58),w=Q((e-212)/30)*(1-Q((e-853)/129)),v=($(e*.145+l*2.3)+.6*tt(e*.086+2.9*u))*(U((e-508)/50)+U((e-262)/75)),g=w*(m?9+3*v:o?0:2+v),z=b?e===192?st:et:k?n:dt;return!b&&k&&(y>.982&&(z=m?2637918:at),(y>.998&&e<936||o&&e===811)&&(z=a),o&&e<=803&&(z=at)),[-5+f*T+(c+g)*u,e,q+(p+g)*l,z,h,(1-.18*U((e-211)/24)-.13*U((e-791)/23)*+o)*(1+.18*B(l,0)*+m*w)]})}}function le(t){let s=new lt,m=[],o=t.attributes.position;for(let[i,f]of Object.entries(t.attributes))s.setAttribute(i,f);let n=t.index.array,a=i=>o.getY(i)<.175;for(let i=0;i<n.length;i+=3)a(n[i])&&a(n[i+1])&&a(n[i+2])&&m.push(n[i],n[i+1],n[i+2]);return s.setIndex(m),s}function fe(t,s,m){let o=Bt({Hips:0}),n=120,a=26;o.loft(Array.from({length:a+1},(c,p)=>p),n,(c,p,u,l)=>{let d=c===1||c===23?st:c===2||c>=24?et:3950179;return[p,c,u,d,["Hips","Hips",0],.86+.14*tt(l*20)]});let i=o.finish(),f=new _t(i,m);f.name="Isol • skirt",f.frustumCulled=!1,t.add(f);let r=i.attributes.position,x=["Right","Left"].map(c=>[s[c+"UpLeg"],s[c+"Leg"]].map(p=>({b:p,v:new E})));function e(){for(let c of x)for(let{b:p,v:u}of c)t.worldToLocal(p.getWorldPosition(u)).multiplyScalar(1e3);for(let c=0;c<=a;c++){let p=1-c/a,u=Q(p*4.6),l=Q(p*2),[[{v:d},{v:y}],[{v:S},{v:h}]]=x,b=B(0,378*p-128),k=B(318,d.y-y.y),T=B(318,S.y-h.y),q=d.z+(y.z-d.z)*Z(.77,b/k),w=S.z+(h.z-S.z)*Z(.77,b/T),v=d.x+(y.x-d.x)*b/423,g=S.x+(h.x-S.x)*b/423,z=(g-v)/2,P=(w-q)/2,_=B(0,Z(1,1-Z(d.y-y.y,S.y-h.y)/445)),R=Q(B(0,(p-.22)/.78));for(let V=0;V<n;V++){let W=V*2*Gt/n,A=$(W),L=tt(W),M=Math.tanh((A*z+L*P)/41),C=(9*tt(W*20)+2.6*$(W*40))*l,N=Ht(-5+154*A,(v+g)*.5+z*M+A*(118+p*31+C),u),G=Ht(-8+118*L,(q+w)*.5+P*M+L*(156+p*16+C+10*_+B(0,-L)*22),u),F=1105-365*p+l*3*$(5*W)+R*_*(166+112*L);r.setXYZ(c*n+V,N*.001,F*.001,G*.001),i.attributes.pattern.setXYZ(c*n+V,N,F,G)}}r.needsUpdate=!0,i.attributes.pattern.needsUpdate=!0,i.computeVertexNormals()}return{obj:f,update:e}}function Ft(t,s){let m=s.skeleton.bones,o=Object.fromEntries(m.map(e=>[e.name,e])),n={Hips:"hips",Spine:"spine",Spine1:"chest",Spine2:"chest"};for(let e of["Left","Right"])for(let[c,p]of Object.entries({Arm:"upperarm",ForeArm:"forearm",Hand:"hand",UpLeg:"thigh",Leg:"shin",Foot:"foot"}))n[e+c]=p+"_"+e[0];let a={};for(let[e,c]of Object.entries(n))if(o[e]=o[c],a[e]=m.indexOf(o[c]),a[e]<0)throw Error("Missing joint "+c);let i=new Map,f;function r(e,c,p=Rt(e)){let u=new gt(c,p);u.bind(s.skeleton,s.bindMatrix),u.frustumCulled=!1,u.name="Isol • "+e,t.add(u),i.set(e,u)}r("shoes",le(s.geometry),s.material);function x(e,c){if(i.has(e))return;let p=Bt(a);c(p),r(e,p.finish())}return{choose(e){for(let[l,d]of i)d.visible=!!e&&l==="shoes";if(f&&(f.obj.visible=!1),!e)return;let{top:c,bottom:p}=e,u=p==="skirt"?"base":p;if(x(c,l=>ae(l,c==="tee")),x(u,l=>ce(l,u)),i.get(c).visible=!0,i.get(u).visible=!0,p==="skirt"){if(!f){let l=new ot;l.matrix.copy(s.skeleton.boneInverses[a.Hips]),l.matrix.decompose(l.position,l.quaternion,l.scale),l.rotation.y=Math.PI,l.scale.set(.91,.955,.89),o.Hips.add(l),f=fe(l,o,Rt("skirt"))}f.obj.visible=!0}},drape(){f?.obj.visible&&f.update()}}}var H=()=>new E,O=()=>new bt,{PI:me,sin:ht,cos:Ve,abs:Nt,max:ct,min:de}=Math;async function Yt(t,s,m){let{root:o,animations:n,bones:a}=await pe(),i=[],f,r,x,e,c=new Map;o.traverse(h=>{if(!h.isSkinnedMesh)return;let b=h.material.name;b==="cloth"&&(f=h,f.name="Isol • field suit",(s||m)&&Dt(h.material,s,m)),b==="hands"&&(r=h),["zip","hem","zip_slider","cloth"].includes(b)&&i.push(h)});let p=At(o,a),u=new Map,l=O();function d(h,b,k=1,T=!1){if(!k)return;let q=u.get(h);if(!q){let w=n.find(v=>v.name===h);q={duration:w.duration,tracks:w.tracks.map(v=>{let[g,z]=v.name.split(".");return{bone:a[g],rotation:z==="quaternion",curve:v.createInterpolant()}})},u.set(h,q)}for(let{bone:w,rotation:v,curve:g}of q.tracks)if(w)if(v){let z=l.fromArray(g.evaluate(q.duration*b)).normalize();k===1?w.quaternion.copy(z):w.quaternion.slerp(z,k)}else T&&w.position.fromArray(g.evaluate(q.duration*b))}o.userData.fit="ready",o.userData.look="jacket";function y(h){let b=h?.look,k=h&&!b;k&&(x??(x=Ft(o,f))),x?.choose(k?h:null);for(let T of i)T.visible=!h;r.visible=!b;for(let[T,q]of c)for(let w of q)w.visible=b===T;o.userData.look=b||(k?"custom":"jacket"),o.userData.fit="ready"}function S(h,b=!1){if(!b&&e===h)return;e=h;let k=h?.look;if(!k||c.has(k))return y(h);o.userData.fit="loading",ue(k,f).then(T=>{e===h&&(c.has(k)||(c.set(k,T),f.parent.add(...T)),y(h))}).catch(T=>{e===h&&(o.userData.fit="fallback",console.warn("의상을 불러오지 못했습니다",T))})}return t.add(o),{unit:o,by:a,sample:d,face:p,dress:S,drape:()=>x?.drape()}}function Ot(){let t=O(),s=O(),m=H(),o=H();return(n,a,i,f,r=1)=>{n.parent.getWorldQuaternion(t).invert(),m.copy(a.position).applyQuaternion(n.quaternion).normalize(),o.subVectors(f,i).normalize().applyQuaternion(t),s.setFromUnitVectors(m,o).multiply(n.quaternion),n.quaternion.slerp(s,r)}}async function We(t,s,m,o,n,a,i){let f=await Yt(t,a,i),{by:r,unit:x,sample:e}=f,c=O(),p=O(),u=H(),l=H(),d=H(),y=H(),S=H(),h=H(),b=new kt,k=Ot(),T=n.map(w=>{let v=w.s>0?"R":"L",g=z=>r[z+"_"+v];return{l:w,leg:g("thigh"),shin:g("shin"),ankle:g("foot"),upper:g("upperarm"),arm:g("forearm"),hand:g("hand")}});function q({l:w,leg:v,shin:g,ankle:z,upper:P,arm:_,hand:R},V){let W=g.position.length(),A=z.position.length();v.getWorldPosition(d),w.foot.getWorldPosition(l),l.y-=.01,y.subVectors(l,d);let L=D(y.length(),.04,W+A-1e-4);y.normalize();let M=(W*W-A*A+L*L)/(2*L);S.set(w.s*.104,0,-1).applyQuaternion(s.getWorldQuaternion(c)),S.addScaledVector(y,-y.dot(S)).normalize(),u.copy(d).addScaledVector(y,M).addScaledVector(S,Math.sqrt(ct(0,W*W-M*M))),k(v,g,d,u),k(g,z,u,l),g.getWorldQuaternion(c).invert(),z.quaternion.copy(c).multiply(w.foot.getWorldQuaternion(p)),V>0&&(P.getWorldPosition(d),w.elbow.getWorldPosition(u),w.hand.getWorldPosition(l),k(P,_,d,u,V),_.getWorldPosition(u),k(_,R,u,l,V))}return{...f,scan(w){let v=me*.5*w;return b.set(-.1+.113*ht(2*v+.8),1.15*Math.tanh(1.45*ht(v+.34)),-.108*ht(v+.4))},pose({t:w,v,cycle:g,motion:z,crouch:P,weight:_,listen:R,scan:V,preview:W,time:A,radio:L}){let M=_.jump,C=M.tuck,N=D((Nt(v)-2.35)/4,0,1),G=v<0?(1-g)%1:g,F=v<0?"reverse":N>.65?"sprint":N>.1?"run":"walk";if(x.userData.motion=W||(V!=null?"scan":C>.08?"jump_up":z>.08?F:"idle"),r.root.position.set(0,0,0),e("idle",w%4.2/4.2),W){let j=A%3.4,I=j<.86?"enter_car":j<2.53?"drive":j<3.3?"exit_car":"idle",Y=I==="enter_car"?j/.86:I==="exit_car"?(j-2.53)/.77:I==="drive"?(j-.86)/1.67:0;e(I,Y,1,!0),x.userData.motion=I}else{e("walk",G,z),e("run",G,D(N*2,0,1)*z),e("sprint",G,D(N*2-1,0,1)*z),C>0&&e("jump_up",D(.12+M.s*.84,0,1),de(1,C*1.4)),L&&z<.1&&e("talk",w%4.2/4.2,.52),r.hips.position.copy(s.position),r.hips.position.y+=.013,r.hips.quaternion.slerp(s.quaternion,.77),r.spine.rotateX(m.rotation.x*.5),r.chest.rotateX(m.rotation.x*.32),r.chest.rotateY(m.rotation.y*.64),r.spine.rotateZ(m.rotation.z*.76);let j=D(P*1.16+(_.dodge?1:0)+(R||0),0,1);for(let I of T)q(I,j)}for(let[j,I]of[[r.neck,.33],[r.head,.67]])j.rotateY(o.rotation.y*I),j.rotateX(o.rotation.x*I),j.rotateZ(o.rotation.z*I);r.head.localToWorld(h.set(-.003,.061,-.013)),o.position.copy(m.worldToLocal(h)),f.drape()}}}async function je(t,s,m){let o=await Yt(t,s,m),{by:n,unit:a}=o,i=H(),f=H(),r=H(),x=H(),e=H(),c=O(),p=Ot(),u=O(),l=O(),d=H(),y=H(),S=H(),h={L:O(),R:O()};a.position.set(0,0,0),a.name="Isol • driver";let b=0;return(k,T,q,w,v)=>{b+=k,o.dress(w);let g=v.userData.nativeVehicle==="scooter",z=g?-.163:0;a.rotation.set(z,Math.PI,0),a.position.set(0,.782*(1-Math.cos(z)),-.782*Math.sin(z)),o.sample(g?"ride":"drive",b%3/3,1,!0),t.getWorldQuaternion(l).invert();for(let P of["L","R"])n["hand_"+P].getWorldQuaternion(h[P]).premultiply(l);g||o.sample("steer",.5-T*.47,Nt(T)*.82);for(let P of[-1,1]){let _=P<0?"L":"R",R=n["upperarm_"+_],V=n["forearm_"+_],W=n["hand_"+_],A=n["finger3_1_"+_];y.copy(A.position).applyQuaternion(h[_]).normalize(),d.set(g?0:-P*.016,g?-.019:.011,-.09).normalize(),u.setFromUnitVectors(y,d).multiply(h[_]),v.getWorldQuaternion(c),u.premultiply(c),v.localToWorld(g?i.set(P*.294,.029,-.043):i.set(P*.192,.003,-.005)),i.sub(S.copy(A.position).applyQuaternion(u)),R.getWorldPosition(r),x.subVectors(i,r);let L=V.position.length(),M=W.position.length(),C=D(x.length(),.04,L+M-.001);x.normalize();let N=(L*L-M*M+C*C)/(2*C);e.set(.44*P,-1,.18).applyQuaternion(t.getWorldQuaternion(c)),e.addScaledVector(x,-x.dot(e)).normalize(),f.copy(r).addScaledVector(x,N).addScaledVector(e,Math.sqrt(ct(0,L*L-N*N))),p(R,V,r,f),p(V,W,f,i),W.quaternion.copy(V.getWorldQuaternion(c).invert()).multiply(u);for(let G=2;G<=5;G++){let F=n["finger"+G+"_1_"+_],j=n["finger"+G+"_2_"+_],I=n["finger"+G+"_3_"+_];v.worldToLocal(F.getWorldPosition(y));let Y=y.y,K=y.x,J=vt=>Math.sqrt(ct(.01,vt*vt-Y*Y)),xt=-.035+(Math.abs(K)-.294)*.49;v.localToWorld(g?i.set(K,.002,xt-.032):i.set(P*J(.158),Y,-.023)),p(F,j,F.getWorldPosition(r),i),v.localToWorld(g?i.set(K,-.027,xt-.009):i.set(P*J(.149),Y,.006)),p(j,I,j.getWorldPosition(r),i)}if(g){let G=n["thigh_"+_],F=n["shin_"+_],j=n["foot_"+_];G.getWorldPosition(r),t.localToWorld(i.set(P*.142,.318,-.239)),x.subVectors(i,r);let I=F.position.length(),Y=j.position.length(),K=D(x.length(),.04,I+Y-.001);x.normalize();let J=(I*I-Y*Y+K*K)/(2*K);e.set(.28*P,0,-1).applyQuaternion(t.getWorldQuaternion(c)),e.addScaledVector(x,-x.dot(e)).normalize(),f.copy(r).addScaledVector(x,J).addScaledVector(e,Math.sqrt(ct(0,I*I-J*J))),p(G,F,r,f),p(F,j,f,i)}}n.neck.rotateY(-T*.13),n.head.rotateY(-T*.24),o.face(b,k,0,0,-T*.37,0,q,-.19,T*.81),o.drape()}}export{je as drivingIsol,We as fieldUnit};
