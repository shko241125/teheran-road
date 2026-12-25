import{Da as zs,Fa as As,H as Ne,I as Oe,N as Yn,Oa as Ss,Pa as Ps,Ra as x0,Sa as Cs,Ta as tr,U as Xn,Ua as ho,V as hs,Va as er,Xa as Bs,ea as Qe,fa as ds,ga as Ze,ha as ms,i as Z,ja as j0,ka as ne,l as p0,la as Ye,m as Tt,ma as Jo,na as zt,oa as xs,pa as bs,qa as st,r as G0,sa as at,ta as on,u as Qn,ua as it,v as lt,va as ht,w as E0,wa as Ts,xa as Jn}from"./chunk-7TDBZ6CV.js";import{$ as Yt,A as Uo,Aa as We,B as H,Ba as $0,C as is,Ca as Ft,Da as Vt,E as t0,Ea as _e,Eb as ws,F as cs,Fa as Rt,Fb as Ms,Ga as Ht,Gb as s0,Ha as ee,Hb as I0,I as yt,Ia as us,Ib as y0,Ja as Ee,Jb as I,Ka as Ko,Kb as V,La as Ue,Lb as f0,Mb as ks,O as P0,P as Q,Pa as Zn,Q as r0,Qb as en,R as ls,Ra as oe,Rb as e0,S as l0,Sa as $o,T as No,V as Ve,Y as fs,Z as u0,Za as Kn,a as ai,ab as $n,ca as Xt,d as Dt,da as Oo,e as Un,ea as F0,f as ns,h as K,i as q,ia as Kt,ib as C0,ja as $t,jb as Xe,k as _o,kb as pt,l as rs,la as Qo,lb as ut,m as Gt,ma as Zo,mb as vs,n as rt,na as ps,nb as tn,o as R0,oa as me,ob as uo,p as n0,pa as Re,pb as Wt,q as Eo,qa as Jt,qb as _t,r as Zt,ra as Yo,rb as B0,s as ss,sa as _,sb as Ke,t as m0,ta as K0,tb as ys,u as Nn,ua as Xo,v as X0,wa as te,wb as gs,x as as,y as X,ya as He,z as On,za as ft}from"./chunk-U2547Y4B.js";var{sin:ii,cos:ci,PI:or}=Math,z0=(t,e)=>Math.sign(t)*Math.abs(t)**e,Is=t=>Math.max(0,Math.min(1,t)),T0=t=>{let e=Is(t);return e*e*(3-2*e)};function dt(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let s=t[n],a=t[n+1],i=t[Math.max(0,n-1)],p=t[Math.min(o,n+2)],r=a[0]-s[0],c=Is((e-s[0])/r),f=c*c*(3-2*c),l=[];for(let h=1;h<s.length;h++){let u=(a[h]-i[h])/(a[0]-i[0]),d=(p[h]-s[h])/(p[0]-s[0]);l.push(s[h]+(a[h]-s[h])*f+r*c*(1-c)*((1-c)*u-c*d))}return l}var nr=new Map;function li(t){return nr.has(t)||nr.set(t,new m0(t)),nr.get(t)}var mo;function rr(){return mo||(mo=new l0({vertexColors:!0,shininess:22,specular:2368298,side:X}),mo.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
loom=position*1000.;`),t.fragmentShader=`varying vec3 loom;
`+t.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       vec2 xy=loom.xy+loom.zz*vec2(.445,.891);
       float rib=sin(10.38*xy.x+4.8*xy.y)*cos(11.4*xy.y-2.97*xy.x);
       float texel=max(length(dFdx(xy)),length(dFdy(xy)));
       float patina=sin(xy.x*1.665+sin(xy.y))*cos(xy.y*1.918+cos(xy.x));
       diffuseColor.rgb*=1.+.109*rib*(1.-smoothstep(.17,.44,texel))+.043*patina*(1.-smoothstep(.57,1.61,texel));
     `).replace("#include <opaque_fragment>",`
       float lint=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.27);
       outgoingLight+=diffuseColor.rgb*.124+vec3(.021,.022,.029)*lint;
       #include <opaque_fragment>
     `)},mo)}function gt(t=1){let e=[],o=[],n=[],s=[],a=[];function i(f,l){let[h,u,d,m=1]=f;e.push(h*t*.001,u*.001,d*.001);let b=li(l);o.push(b.r*m,b.g*m,b.b*m)}function p(f,l,h,u,{flip:d=!1,loop:m=!1}={}){let b=d!==t<0;a.push({vertex:e.length/3,offset:n.length,n:f,m:l,reverse:b});for(let x=0;x<=l;x++){let v=x/l,y=e.length/3;for(let g=0;g<=f;g++){let w=g/f,k=h(w,v,g,x),M=e.length/3;if(i(k,typeof u=="function"?u(w,v,k):u),g&&x){let P=M-f-2,S=P+1,z=M-1;b?n.push(P,z,M,M,S,P):n.push(P,S,M,M,z,P)}}m&&s.push([y,y+f])}}function r(f,l,h,u=16,d=5,m=1){let b=new Zt(f.map(y=>new _(...y))),x=b.computeFrenetFrames(u,!1),v=b.getSpacedPoints(u);p(d,u,(y,g,w,k)=>{let M=v[k],P=x.normals[k],S=x.binormals[k],z=typeof l=="function"?l(g):l,C=z*ci(2*or*y),T=z*ii(2*or*y)*m;return[M.x+C*P.x+T*S.x,M.y+C*P.y+T*S.y,M.z+C*P.z+T*S.z,.92+.08*Math.cos(2*or*y)]},h,{loop:!0})}function c(){let f=new n0;f.setAttribute("position",new H(e,3)),f.setAttribute("color",new H(o,3)),f.sheets=a,f.setIndex(n),f.computeVertexNormals();let l=f.attributes.normal,h=new _,u=new _;for(let[d,m]of s)h.fromBufferAttribute(l,d).add(u.fromBufferAttribute(l,m)).normalize(),l.setXYZ(d,h.x,h.y,h.z),l.setXYZ(m,h.x,h.y,h.z);return f}return{grid:p,cord:r,finish:c,get count(){return e.length/3}}}function Et(t,e,o){let n=new Q(e,rr());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:At,cos:$e,PI:re,abs:Xl,exp:qs}=Math,fi=2237233,Je=1382178,pi=11824193,ui=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function hi(t,e){let{grid:o,cord:n,finish:s}=gt(t),a=e&&t<0,i=a?.743:e?.889:1,p=a?99:e?123:142,r=a?163:e?171:141,c=a?13:e?5:-5;function f(u,d,m=0){let[b,x,v]=dt(ui,d),y=z0($e(u),.613),g=z0(At(u),.733),w=1.7*$e(g*10.91-d*4.44)+1.32*At(d*11.26+g*9.73),k=2.91*qs(-(((d-.29)/.08)**2)),M=r+d*p+g*(2.37+2.54*d),P=c+g*(b*i+1.19*At(d*17.16+g*8.17))-3.76*g*qs(-((y/.32)**2));return[v+16-.00283*P*P+y*(x+m+w-k)-d*3.19,-M,P,.765+.15*y+.066*w-.124*k]}o(40,22,(u,d)=>f(u*re*2,d),(u,d)=>d<.109||d>.9?Je:e?3749440:3224131,{loop:!0});for(let u of[0,1])o(40,5,(d,m)=>{let[b,x,v]=f(d*2*re,u),y=m*.986;return[b+(59-b)*y,x-(u?2:-2)*At(m*re),v+(c-v)*y]},fi,{loop:!0,flip:!u});function l(u,d,m=0){let b=1.39*u*(1-.14*d**8),x=.016+d*(.345-.095*u*u)+.03*$e(1.7*b),v=f(b,x,3.2+4.9*x+m);return v[1]+=6.89*(1-d),v[3]=.858+.13*At(d*re)+.079*$e(4.1*b),v}o(26,11,(u,d)=>l(2*u-1,d),(u,d)=>d>.92?Je:3947339);let h=(u,d)=>Array.from({length:u+1},(m,b)=>d(b/u));for(let u of[.786,.966])n(h(19,d=>l(d*1.945-.972,u,.48)),u<.9?.66:1.26,u<.9?7758934:Je,27,5);for(let u of[-1,1])n(h(13,d=>f((.93+.046*At(d*re))*u,.313+.632*d,1.39)),1.32,Je,19,5),n(h(13,d=>f(.853*u,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(u,d)=>{let m=l((u-.5)*.286,d*.747+.446,3.23+At(re*d)*2.11);return m[0]+=d**4*5,m},(u,d)=>d>.63&&d<.8?e?pi:9733749:Je);for(let u of[-1,1]){let[d,m,b]=l(u*.483,.557,1.025);o(12,7,(x,v)=>{let y=2*re*x,g=re*(v*.963+.018);return[d+1.896*$e(g),m+4.64*$e(y)*At(g),b+4.64*At(y)*At(g)]},(x,v)=>v>.288&&v<.46?6445147:Je,{loop:!0,flip:!0})}return s()}var sr=new Map;function nn(t,e,o=!1){let n=e*(o?2:1);sr.has(n)||sr.set(n,hi(e,o)),Et(t,sr.get(n),"Canvas pouch")}function St(t,e,o,n){let s=new Gt;return s.position.set(e,o,n),t.add(s),s}function xo(t,e,o,n,s,a=.061,i=1,p=null){let r=e.geometry,c=r.attributes.position,f=new Uint16Array(c.count*4),l=new Float32Array(c.count*4);for(let m=0;m<c.count;m++){let b=Math.max(.024,a-.367*c.getZ(m)*i),x=(n.position.y-c.getY(m))/b,v=T0(.5+x*.5);if(p){let y=1-.68*T0(.5+c.getZ(m)/.115),g=y*(1-T0(Math.abs(x))),w=y*T0(x)+(1-y)*v;l[4*m]=Math.max(0,1-w-g),l[4*m+1]=w,l[4*m+2]=g,f[4*m+2]=l[4*m+2]?2:0}else l[4*m]=1-v,l[4*m+1]=v;f[4*m+1]=l[4*m+1]?1:0}r.setAttribute("skinIndex",new Jt(f,4)),r.setAttribute("skinWeight",new H(l,4)),r.translate(o.position.x,o.position.y,o.position.z);let h=[o.position,o.position.clone().add(n.position)].map(m=>new P0().makeTranslation(-m.x,-m.y,-m.z)),u=[o,n];p&&(u.push(p),h.push(h[1].clone()));let d=new $t(r,e.material);return d.name=s,d.bind(new Kt(u,h),new P0),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:ar,sin:xe,PI:be}=Math,di;function mi(){let{grid:t,cord:e,finish:o}=gt();function n(a,i,p=0){let r=Math.max(0,1-a*a-i*i);return[a*(59+6*i),76*i+2,-52-26*r+30*a*a-6*i-p]}let s=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[a,i]of s.entries())t(48,i.length-1,(p,r,c,f)=>{let l=p*2*be,[h,u]=i[f],d=h*z0(ar(l),.87),m=h*z0(xe(l),.87),b=n(d,m,u);return b[3]=.8+.28*xe(be*r)+.064*ar(26*d)*xe(18*m),f||(b[2]-=a?0:14),b},(p,r)=>a===0?r<.47?2500398:1645089:r<.62?4211530:r<.89?2632499:1184799,{loop:!0});for(let[a,i,p]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let r=Array.from({length:41},(c,f)=>n(a*z0(ar(be*f/20),.87),a*z0(xe(be*f/20),.87),i));e(r,.998,p,66,5)}for(let a=-2;a<=2;a++){let i=(r,c,f)=>{let l=(r-.5)*(1.23-.106*a*a),h=a*.215-.063+.218*l*l+c;return n(l,h,10.91+(1-l*l)*f)};t(26,10,(r,c)=>i(r,(c-.5)*.157,6.872*xe(be*c)**1.06*Math.max(0,xe(be*r))**.51),(r,c)=>c>.79?2697776:5066578,{flip:!0});let p=Array.from({length:13},(r,c)=>i(c/12,.099,1.48));e(p,r=>.411+.83*xe(be*r),1710884,16,5)}for(let a of[-1,1])e([n(.036*a,.559,12.2),n(.18*a,.589,12.2)],1.59,15106882,5);return o()}function js(t){Et(t,di??(di=mi()),"Ascent • impact pad")}function rn(t,e,o,n,s){let a=new ps(new ImageData(new Uint8ClampedArray([...o,255]),1,1));a.colorSpace=Xt,a.anisotropy=n,a.needsUpdate=!0;let i=0,p=!1,r=!1,c;async function f(h,u){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=h;try{await d.decode()}catch{u===2&&i<2&&!t.startsWith("data:")&&(window.addEventListener("online",l),r||(r=!0,c=setTimeout(l,3e3)));return}finally{u===2&&(p=!1)}i>=u||(i=u,a.dispose(),a.image=d,a.needsUpdate=!0,performance.mark(s+(u===1?"-small":"-full")),i===2&&(clearTimeout(c),window.removeEventListener("online",l)))}function l(){p||i===2||(clearTimeout(c),p=!0,f(t,2))}return f(e,1),l(),a}var Ls="data:image/webp;base64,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";var{sin:J0,cos:sn,PI:Ut,abs:ir,exp:bi}=Math,ye=1185054,ve=1843245,Ds=3159881,an=4671569,cr=13529404,vi=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],yi;function gi(){let{grid:t,cord:e,finish:o}=gt(),n=(p,r)=>Array.from({length:p+1},(c,f)=>r(f/p)),s=p=>bi(-p*p),a=(p,r,c=0)=>{let[f,l,h]=dt(vi,r),u=z0(J0(p),.696),d=z0(sn(p),.678),b=(s((r-151)/17)+s((r-244)/24)+.76*s((r-51)/33))*(1.82*J0(13.1*p+.32*r)+1.13*J0(19*p-.196*r))+.92*sn(7.9*p+.162*r);return[u*(f+c+b),156-r+1.52*J0(7*p+.041*r)*ir(u),h+d*(l+c+b),.887+.093*b+.114*d]};t(64,58,(p,r)=>a(Ut*2*p,r*306),(p,r)=>r<.04||r>.931?ve:ir(J0(2*Ut*p))>.87?2632764:3290182,{loop:!0,flip:!0});for(let p of[0,306])t(56,5,(r,c)=>{let[f,l,h]=a(2*Ut*r,p);return[f*(1-.998*c),l+(p?-1:1)*J0(Ut*c),h+(36-h)*c]},ve,{loop:!0,flip:!p});function i(p,r,c=0){let f=p*2-1,l=2*r-1,h=1-.211*ir(l)**3.91;return[f*96*h,122-r*246-7.9*f*f+3.29*J0(f*Ut),111+8.7*(1-f*f)-2.9*l**4-12.92*f**4+c,.92+.061*sn(11*f+r*7.31)]}t(38,42,(p,r)=>i(p,r),(p,r)=>p<.052||p>.948||r<.062||r>.934?ve:2632504,{flip:!0});for(let p of[0,1]){let r=.02+.036*p,c=[...n(36,f=>i(r+(1-2*r)*f,r,1)),...n(35,f=>i(1-r,r+(1-2*r)*(f+.02)/1.02,1)),...n(26,f=>i(1-r-(1-2*r)*(f+.02)/1.02,1-r,1)),...n(35,f=>i(r,1-r-(1-2*r)*(f+.02)/1.02,1))];e(c,p?1.03:3.04,p?an:ye,139,6)}for(let p of[-1,1]){let r=function(u,d,m=0){let b=p*(1.151+.772*(1-u)**10+.205*u**8+.087*J0(u*5.3)+m);return a(b,10+282*u,d)};for(let u of[-.043,.043])e(n(31,d=>r(d,2.2,u)),2.87,ye,61,7);e(n(32,u=>r(u,2.91)),1.94,6906730,61);let c=p<0?.195:.289,[f,l,h]=r(c,4.38);e([[f,l+7,h],[f+4*p,l+1,h+4],[f,l-8,h+2]],3.25,an,8,6),e([[f,l+2,h+5],[f+8*p,l-15,h+6],[f+9*p,l-30,h],[f+5*p,l-27,h],[f+2*p,l-8,h+5]],1.57,cr,17,5);for(let u of[138,249]){let d=(m,b)=>a(p*(.646+1.83*m),u+b*25.4-5.1*J0(4.63*m),5.75);t(29,7,d,(m,b)=>b<.2||b>.8?ye:ve,{flip:p>0});for(let m of[.116,.86])e(n(19,b=>d(b,m)),.713,an,28,4);for(let m of[0,.99])e(n(7,b=>a(p*(.73+b*.289),u+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,b=>a(p*m,u+25.5*b-3,9)),2.37,6444891,7);e(n(6,m=>a(p*.911,u+25.53*m-3,9.26)),1.81,cr,8)}t(18,21,(u,d)=>{let m=p*(1.506+.541*(u-.5));return a(m,171+d*91,5.31+6.13*J0(d*Ut))},(u,d)=>d<.08?ye:d<.16?11186357:d<.198?cr:ve,{flip:p>0})}for(let[p,r,c]of[[65,71,43],[-54,78,38]])t(48,8,(f,l)=>{let h=2*Ut*f,u=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(l*8)];return[r*u*z0(sn(h),.415),p+c*u*z0(J0(h),.403),122.63+(l>.55?3.23*J0((l-.55)*11):0)-52*Math.max(0,l-.75)*2]},(f,l)=>l<.581?ve:l<.724?an:ye,{loop:!0,flip:!0});return o()}function Gs(t){Et(t,yi??(yi=gi()),"219 • field receiver")}function Fs(t,e){let{grid:o,cord:n,finish:s}=gt();for(let i of[-1,1]){let p=[];for(let f=0;f<=8;f++){let l=f/4-1,h=(d,m,b)=>[d*i,m,b],u=(d,m,b,x)=>e(d,(m+l*b)*i,x).map(v=>v*1e3);p.push([h(93,158+l*13,138),h(135,141+l*12,83),h(157,128+l*12,49),h(168,127+l*13,5),h(161,134+l*13,-35),h(147+l*4,153+l*11,-60),u(441,88,7,.011),u(415,85,7,.012),u(391,84,8,.011),u(360,85,9,.013),u(328,89,11,.014),u(308,81,12,.014),u(284,78,12,.014),u(258,78,14,.013),u(243,76,12,.014),h(103+l*19,472-l*6,-27),h(102+l*19,481-l*5,4),h(102+l*18,471-l*5,41),h(101+l*17,453-l*4,66),h(89+l*18,415,92),h(76+l*16,395,119),h(68+l*15,371,142)])}let r=p.map(f=>f.map((l,h)=>[h,...l])),c=(f,l)=>dt(r[f],l*(r[f].length-1));o(8,72,(f,l,h)=>[...c(h,l),.76+.218*J0(f*Ut)],f=>f<.14||f>.86?ve:Ds,{flip:i>0});for(let f of[0,8,2,6])n(Array.from({length:49},(l,h)=>c(f,h/48)),f===0||f===8?1.78:.621,f===0||f===8?ye:6707019,62,4)}let a=(i,p)=>e(285+11*p+1.58*J0(i*Ut),-83+i*166,.024).map(r=>r*1e3);o(41,6,a,(i,p)=>p<.18||p>.82?ye:Ds);for(let i of[.12,.88])n(Array.from({length:28},(p,r)=>a(r/27,i)),.872,5524296,36,4);Et(t,s(),"219 • padded straps")}var{sin:O0,cos:bo,PI:tt,exp:wi,abs:i2}=Math,ge=t=>wi(-t*t),cn=1381922,Mi=2368563;var ln=3618630,Vs=2697010,Rs=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],ki=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],Ti=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function zi(t){let e=gt(t),{grid:o,cord:n}=e,s=[],a=[[0,0,0]],i=[-1],p=(x,v,y,g=0)=>{let w=a.length;return a.push([x*t,v,y]),i.push(g),w},r=(x,v,y=0)=>{let[g,w,k]=dt(ki,v),M=bo(x),P=O0(x),S=2.77*ge((v-57)/23)*Math.max(0,-P);return[z0(M,.81)*(g+y)+.85*O0(v*.066),-v,k+z0(P,.87)*(w+S+y)]};o(32,34,(x,v)=>{let y=2*tt*x,g=-33+136*v;return[...r(y,g,.37*O0(g*.65+1.83*y)),.817+.17*Math.max(0,bo(y))]},(x,v)=>v<.41?cn:Mi,{loop:!0}),o(36,10,(x,v)=>r(x*tt*2,-20+31*v+5*O0(x*2*tt),2.1+1.46*O0(v*tt)),(x,v)=>v<.18||v>.82?ln:cn,{loop:!0}),o(14,7,(x,v)=>{let y=(x-.5)*1.57;return r(y,-14+19*v+5*O0(y),4.25+1.93*O0(v*tt)*O0(x*tt))},ln);for(let x of[0,6.4])n(Array.from({length:8},(v,y)=>r(-.38+.12*y,x-11+.37*y,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(y,g)=>{let w=Math.abs(y-.5)*2,k=33+10*w**2+(Rs[x][0]-28-15*w**2)*g,M=(x-1.5)*.479+(y-.5)*(.289+.193*g)*(.578+.42*O0(tt*g)),P=5.13*ge((g-.72)/.273)+2.31*g;return[...r(M,k,.53+P*O0(tt*y)**.77*O0(tt*g)**.52),.767+.231*O0(tt*y)]},x%2?3552322:3158334);let v=Array.from({length:9},(y,g)=>r((x-1.5)*.477-.169-.046*O0(g*tt/8),32+g*6.1,1.07));n(v,.74,x%2?6443329:1316641,11,4)}let c=e.count;for(let[x,[v,y,g,w,k,M]]of Rs.entries()){let P=p(0,-v,M);p(0,-v-y,M,P),p(0,-v-y-g,M,P+1);let S=y+g+w,z=e.count,C=(T,A,B=0)=>{let j=k*(1.036-.197*A+.065*ge((A-.44)/.082)+.071*ge((A-.76)/.086)),G=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,A)-.854)/.146)**2)),D=j*G+B;return[bo(T)*D,-v-S*A,M+O0(T)*D*.944+(x-1.5)*1.68*A]};o(14,22,(T,A)=>{let B=.048*bo(A*79)*ge((A-.45)/.109),j=C(tt*2*T,A,B*6),G=.95-.17*ge((A-.45)/.041)-.16*ge((A-.762)/.041)+B;return[...j,G]},(T,A)=>A>.835?cn:Math.cos(T*2*tt)>-.07?Vs:1776677,{loop:!0});for(let T of[-1,1])n(Array.from({length:10},(A,B)=>C(T*1.234,.018+B*.101,.09)),.49,ln,14,4);s.push([z,e.count,P])}let f=p(-10,-48,-23);p(-23,-72,-40,f),p(-28,-99,-48,f+1);let l=e.count,h=(x,v,y=0)=>{let g=34+v*85,[w,k,M]=dt(Ti,g);return[w+(M+y)*bo(x),-g,k+(M+y)*O0(x)]};o(19,26,(x,v)=>h(2*tt*x,v),(x,v)=>v>.682?cn:Vs,{loop:!0}),n(Array.from({length:11},(x,v)=>h(-1.33,v*.087,.1)),.65,ln,16,5),s.push([l,e.count,f]);let u=e.finish(),d=u.attributes.position,m=new Uint16Array(d.count*4),b=new Float32Array(d.count*4);for(let x=0;x<c;x++)b[x*4]=1;for(let[x,v,y]of s)for(let g=x;g<v;g++){let w=d.getY(g)*1e3,k=0;for(;k<2&&w<(a[y+k][1]+a[y+k+1][1])*.5;)k++;let M=y+k,P=T0(.5+(a[M][1]-w)/(k?13:21)),S=g*4;m[S]=P<1?i[M]:M,m[S+1]=P>0&&P<1?M:0,b[S]=P===1?1:1-P,b[S+1]=P===1?0:P}return u.setAttribute("skinIndex",new Jt(m,4)),u.setAttribute("skinWeight",new H(b,4)),{geometry:u,parents:i,joint:a}}var lr=new Map;function fn(t,e){lr.has(e)||lr.set(e,zi(e));let{geometry:o,parents:n,joint:s}=lr.get(e),a=s.map(()=>new Gt),i=[];for(let r=0;r<a.length;r++){let c=a[r],f=n[r];c.name=(e<0?"Left":"Right")+" glove "+r,c.position.fromArray(s[r]).multiplyScalar(.001),i.push(new P0().makeTranslation(-c.position.x,-c.position.y,-c.position.z)),r&&c.position.sub(new _().fromArray(s[f]).multiplyScalar(.001)),(r?a[f]:t).add(c)}let p=new $t(o,rr());p.name=e<0?"Left glove":"Right glove",p.userData.keep=!0,p.frustumCulled=!1,p.bind(new Kt(a,i),new P0),t.add(p),t.userData.grip=(r,c=r,f=0)=>{for(let l=0;l<4;l++){let h=1+l*3,u=l?r+(l-1)*f:c;a[h].rotation.set((1.5-l)*.036*(1-u),0,-e*(.046+(.85+l*.064)*u)),a[h+1].rotation.z=-e*(.054+1.28*u),a[h+2].rotation.z=-e*(.026+.875*u)}a[13].rotation.set(-.23*r,.27*e*r,-e*.096),a[14].rotation.set(-.416*r,0,.122*e*r),a[15].rotation.x=-.194*r},t.userData.grip(.267)}var Ai=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],Si=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function fr(t,e,o,n,s){let a=dt(t?Si:Ai,e),i=n?-s:s;return a[(n?0:2)+(i>0?1:0)]+i*o*a[4]}var{abs:u2,sin:Q0,cos:ct,PI:k0,exp:hr}=Math,Hs=1316386,Ws=2301736,Pi=3354683,_s=4736338,Ci=4405568,Es=12348983,Bi=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],Ii=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function Ns(t,e,o,n=0){let[s,a,i]=dt(t,e),p=Q0(o),r=ct(o),c=z0(p,.843),f=z0(r,.787),l=(i-a)*.5-f*((i+a)*.5+n),h=T0((-e-12)/41),u=.103*hr(-(((l+18)/39)**2))*(1-.7*p),d=s*(1+h*(.095*r-.06-u))+n,m=c*d-8*h*T0((-l-104)/78)+2.1*h*r,b=h*(8.2*T0((-l-149)/49)+2.3*T0((l-41)/30));return[m,e+b,l]}var Pt=(t,e,o=0)=>Ns(Bi,t,e,o),pr=(t,e,o=0)=>Ns(Ii,t,e,o),Us=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*k0/e));function qi(t=1){let{grid:e,cord:o,finish:n}=gt(t);e(52,50,(r,c)=>{let f=-78+177*c,l=r*2*k0,h=.77*ct(f*.321+.37*Q0(l*7))*hr(-(((f-16)/32)**2));return[...Pt(f,l,h),.92+.066*Q0(4*l+f*.051)+h*.054]},(r,c)=>c<.42?Ws:Pi,{loop:!0}),e(54,16,(r,c)=>pr(-92+25*c,2*k0*r),Hs,{loop:!0}),e(54,5,(r,c)=>pr(-84+8*c,2*k0*r,1.21),_s,{loop:!0}),e(54,2,(r,c)=>{let[f,l,h]=pr(-92,2*k0*r);return[f*(1-.997*c),l,-62+(h+62)*(1-.997*c),.73]},Hs,{loop:!0}),e(56,12,(r,c)=>{let f=r*k0*2,l=T0((ct(f)-.31)/.61),h=T0((-ct(f)-.19)/.69),d=-74+(-58+17.9*l+31.9*h+74)*c;return[...Pt(d,f,1.9+2.1*Q0(c*k0)),.83+.16*Q0(k0*c)]},2368817,{loop:!0}),o(Us(r=>Pt(-58+17.9*T0((ct(r)-.31)/.61)+31.9*T0((-ct(r)-.19)/.69),r,2.24)),1.08,_s,64),e(50,15,(r,c)=>{let f=r*2*k0,l=52+c*43+6*ct(f),h=2.2+4.1*Q0(k0*c)-5.8*T0((c-.84)/.16);return[...Pt(l,f,h),.83+.17*Q0(c*k0)]},(r,c)=>c>.88?Ws:3157817,{loop:!0}),e(52,5,(r,c)=>Pt(95+6*ct(2*k0*r)-16*c,2*k0*r,-3.5-12*c),1447456,{loop:!0}),o(Us(r=>Pt(54+6*ct(r),r,3)),1.26,1710115,49);let s=(r,c,f=0)=>Pt(r,c,2.7+3.94*hr(-((c/.319)**2))+f);e(16,32,(r,c)=>s(-37+131*c,(r-.5)*.98),2434100);let a=[65,44,23,4,-12,-25,-34],i=[.635,.63,.625,.583,.543,.502,.459];for(let r of[-1,1]){let c=f=>r*(.412+.132*f);e(11,32,(f,l)=>{let h=-38+105*l,u=c(l)+r*(.51+.136*Math.sin(k0*l))*f;return s(h,u,1.95+.59*Q0(k0*f))},Ci);for(let f of[.048,.44]){let l=Array.from({length:17},(h,u)=>s(-37.4+104*u/16,c(u/16)+r*f,2.29));o(l,.73,f>.3?8218712:1513253,22,4)}for(let[f,l]of a.entries()){let h=r*i[f],u=(g,w,k)=>g.map((M,P)=>(M-w[P])/k),d=u(s(l+.2,h,3),s(l-.2,h,3),.4),m=u(s(l,h+.006,3),s(l,h-.006,3),.012),b=Math.hypot(...d),x=d.reduce((g,w,k)=>g+w*m[k],0)/b,v=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(g,w)=>{let k=k0*2*g,M=2.3+2.17*w,P=M*ct(k)/v;return s(l+(M*Q0(k)-x*P)/b,h+P,3+Q0(w*k0)*.981)},f<2?Es:8746339,{loop:!0}),f===a.length-1){r===1&&o(Array.from({length:12},(g,w)=>s(l,h*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let y=Array.from({length:11},(g,w)=>{let k=w/10,M=Q0(k*k0),P=l*(1-k)+a[f+1]*k,S=h*(1-k)-r*i[f+1]*k;return s(P,S,4.73+M*(r===1?4.95:1.63))});o(y,1.87,f===0?9327670:5589330,13,6)}}e(8,23,(r,c)=>Pt(-32+117*c,k0+(r-.5)*.362,4.8+1.07*ct((r-.5)*k0)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,Es,18,7,1.43);for(let r of[-1,1]){for(let c of[0,.091])o(Array.from({length:18},(f,l)=>{let h=l/17;return Pt(-48+h*103,r*(1.107+1.18*h+.14*Q0(k0*h)+c),2.66)}),.64,c?8614507:6509651,24,4);e(8,22,(c,f)=>{let l=1.14+1.2100000000000002*f,h=-41+c*9.75+f*72;return Pt(h,l*r,2.29+Q0(k0*c))},4866372)}function p(r,c,f,l,h,u=0){let d=ct(h),m=Q0(h);e(16,5,(b,x,v,y)=>{let g=b*2*k0,w=[.85,.98,1,.96,.85,.01][y],k=f*w*z0(Q0(g),.48),M=l*w*z0(ct(g),.48),P=[-87.4,-89.8,-94.7,-97.9,-99,-99][y];return[r+k*d-M*m,P+x*u,c+M*d+k*m,.93-.17*x]},1644578,{loop:!0})}for(let r of[-1,1]){for(let[c,f]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let l=c===8;p((l?29:c===0?24:c===1?29:c===2||c===3?31:38)*r-(l?4:0),f,9.45,9.4,-r*.236,l?5:0),c!==3&&p(r*(c===0?8.5:13.2)-(l?4:0),f-2,c===0?6.54:10.4,7.7,.372*r,l?4:0)}p(r*11-6,-187,11,9,.191*r,8)}return n()}var ur=new Map;function pn(t,e){return ur.has(e)||ur.set(e,qi(e)),Et(t,ur.get(e),"field boot")}var ji;function Li(){let{sin:t,cos:e,exp:o,abs:n,PI:s}=Math,a=b=>o(-b*b),i=[],p=[],r=[],c=new m0(14459266),f=new m0(7025705),l=new m0,h=76,u=44;for(let b=0;b<=u;b++){let x=b/u,v=465+x*146;for(let y=0;y<h;y++){let g=y*2*s/h,w=t(g),k=e(g),M=n(w),P=Math.max(0,k),S=Math.acos(k),z=a((S-.256-1.81*x)/.183)*a((x-.435)/.496),C=a((S-.544-1.856*x)/.273),T=a(M/.285)*a((x-.362)/.136)*P,A=3.51*z+1.738*T-1.513*C,B=a((x-.699)/.191),j=a(x/.211),G=40.25+15.3*j+7.29*B+2.74*x+A,D=41.35+9.21*j+6.28*B+6.18*a((x-.545)/.133)*P+2.45*x+A,F=w*G,W=-k*D+2.25-12.1*x+3.61*t(x*s);i.push(F*.001,v*.001,W*.001);let R=528+33*(1-P)+7*M-v,$=1/(1+o((R-6)/6.8)),N=1/(1+o((v-489+10*P)/6)),O=.016*t(3.17*F+2.35*v)*e(W*1.07),Y=.102+.714*$+.37*N+.113*C-.059*z+.033*T+O;if(l.copy(c).lerp(f,Math.min(1,Y)),p.push(l.r,l.g,l.b),b){let E=b*h+y,J=b*h+(y+1)%h;r.push(E-h,E,J,J,J-h,E-h)}}}let d=new n0;d.setAttribute("position",new H(i,3)),d.setAttribute("color",new H(p,3)),d.setIndex(r),d.computeVertexNormals();let m=new l0({vertexColors:!0,specular:2167826,shininess:24,side:X});return{geometry:d,material:m}}function to(t){let{geometry:e,material:o}=ji??(ji=Li()),n=new Q(e,o);n.userData.keep=!0,t.add(n)}var Os="./media/haesol-gear.jpg?v=27acb1399be4";var we=2369078,et=1448229,mn=7172483,yo=13984043,hn=1250334,wo=3158077,go=2764869,un=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),dn=.001398,vo,Di,dr=()=>Di??(Di=y0(7667703));function H0(t,e=0,o=0,n=0){let s=new t0;return t.add(s),s.position.set(e,o,n),s}function Qs(){if(vo)return vo;let t=rn(Os,Ls,[65,68,83],8,"gear");return vo=new l0({map:t,specular:1512481,shininess:16,side:X}),vo.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 patchTint=panel;`),e.fragmentShader=`varying vec4 patchTint;
`+e.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec2 thread=vMapUv*vec2(1194.,1350.);
       float mip=dot(fwidth(thread),vec2(.5));
       float rib=sin(3.14*thread.x)*cos(2.87*thread.y);
       float twill=sin((thread.x+thread.y)*2.1)*.046+rib*.065;
       // Orange fabric borders on the grey cutting guide. Suppress cool edge
       // bleed at the folded cuff, retaining the separate silver bands.
       float isShell=step(.42,patchTint.r)*step(patchTint.g,.24);
       float spill=smoothstep(.57,.98,diffuseColor.b/max(.002,diffuseColor.r));
       float mask=isShell*spill*smoothstep(.059,.22,diffuseColor.b);
       float grey=smoothstep(.04,.113,diffuseColor.b-diffuseColor.r)*smoothstep(.12,.27,diffuseColor.b);
       diffuseColor.rgb=mix(patchTint.rgb,diffuseColor.rgb,patchTint.a*(1.-max(mask,grey)));
       diffuseColor.rgb*=1.+(.99-smoothstep(.29,1.19,mip))*twill*patchTint.a;
    `).replace("#include <opaque_fragment>",`
       float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
       outgoingLight+=diffuseColor.rgb*.145+vec3(.038,.042,.054)*rim;
       #include <opaque_fragment>
    `)},vo}function mr(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],s=t[o+1],a=q((e-n[0])/(s[0]-n[0]),0,1),i=t[Math.max(0,o-1)],p=t[Math.min(o+2,t.length-1)],r=c=>{let f=n[c]??0,l=s[c]??0,h=l-f,u=.5*(l-(i[c]??0)),d=.5*((p[c]??0)-f);return f+h*a*a*(3-2*a)+a*(1-a)*(u*(1-a)-d*a)};return[r(1),r(2),r(3),r(4),r(5)]}function mt(t,e,o,{side:n=1,power:s=.9,color:a=we,crease:i=0,panels:p,warp:r,lining:c=null,surface:f=null,nu:l=24,nv:h=28}={}){let u=[],d=[],m=[],b=[],x=new m0;function v(z,C,T=0){let[A,B,j,G,D]=mr(o,z),F=Math.cos(C),W=Math.sin(C),R=un(W,s),$=un(F,s),N=i*(.43*Math.sin(z*.171+W*2.91+F*5.4)+.31*Math.cos(z*.307+W*4.64-F*2.14)+.226*Math.sin(z*.072+5*C)),O=r?.(z,F,W,R)||{},Y=T+N*(O.wrinkle??1)+(O.swell||0),E=G*dn+R*(A*dn+Y),J=D*.001-$*((F>0?B:j)*.001+Y);return[E*n,(e-z-(O.hem||0))*dn,J]}let y=o[0][0],g=o.at(-1)[0];for(let z=0;z<2;z++){let C=z===0;for(let T=0;T<=h;T++){let A=y+(g-y)*T/h;for(let B=0;B<=l;B++){let j=(B/l-.5+z)*Math.PI,G=Math.cos(j),D=un(Math.sin(j),s),F=p?.(A,D,C,G)||{},[W,R,$]=v(A,j);u.push(W,R,$),d.push((F.x||354)/1246,1-(F.y??A)/1263),x.setHex(F.color??a),F.shade!==void 0&&x.multiplyScalar(F.shade);let N=(F.opacity??(p?.956:0))*q((Math.abs(G)-.065)/.31,0,1);m.push(x.r,x.g,x.b,N);let O=u.length/3-1;if(B&&T){let Y=O-l-2,E=O-l-1,J=O-1;n>0?b.push(Y,E,O,O,J,Y):b.push(Y,J,O,O,E,Y)}}}}if(c!==null){let z=l*2,C=z+1,T=u.length/3,A=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,c],[11,-.0074,0,c],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let B=0;B<A.length;B++){let[j,G,D,F]=A[B];for(let W=0;W<=z;W++){let R=(W/l-.5)*Math.PI,$=v(y+j,R,G);if(u.push($[0],$[1]+D,$[2]),d.push(W/z*.66,B*.121),x.setHex(F),m.push(x.r,x.g,x.b,0),W>0&&B>0){let N=T+B*C+W;b.push(N-C-1,N-1,N,N,N-C,N-C-1)}}}}for(let z of[!1,!0]){if(c!==null&&!z)continue;let C=[];for(let F=0;F<2;F++){let W=(F*(h+1)+(z?h:0))*(l+1);for(let R=0;R<l;R++)C.push(W+R)}let T=u.length/3,A=0,B=0,j=0;x.setHex(a);for(let F of C){let[W,R,$]=u.slice(F*3,F*3+3);u.push(W,R,$),A+=W,B+=R,j+=$,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let G=C.length,D=T+G;u.push(A/G,B/G,j/G),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let F=0;F<G;F++){let W=T+F,R=T+(F+1)%G;z===(n===1)?b.push(D,W,R):b.push(D,R,W)}}let w=new n0;if(w.setAttribute("position",new H(u,3)),w.setAttribute("uv",new H(d,2)),f){let z=new Float32Array(m.length/4*3);for(let C=0,T=0;C<m.length;C+=4)z[T++]=m[C],z[T++]=m[C+1],z[T++]=m[C+2];w.setAttribute("color",new R0(z,3))}else w.setAttribute("panel",new H(m,4));w.sheets=[0,1].map(z=>({vertex:z*(l+1)*(h+1),offset:z*6*l*h,n:l,m:h,reverse:n<0})),w.setIndex(b),w.computeVertexNormals();let k=w.attributes.normal,M=new _,P=new _,S=(l+1)*(h+1);for(let z=0;z<=h;z++)for(let C of[0,l]){let T=z*(l+1)+C,A=z*(l+1)+S+l-C;for(let B of[k,w.attributes.color])B&&(M.fromBufferAttribute(B,T).add(P.fromBufferAttribute(B,A)),B===k?M.normalize():M.multiplyScalar(.5),B.setXYZ(T,M.x,M.y,M.z),B.setXYZ(A,M.x,M.y,M.z))}return s0(t,w,f||Qs()),(z,C,T=.0018,A=!1)=>{let[B,,,j]=mr(o,z),G=Math.asin(un(q((C-j)/B,-1,1),1/s));return v(z,A?Math.PI-G:G,T)}}function w0(t,e,o,n,s=18){let a=new Zt(e.map(i=>new _(...i)));return s0(t,new Re(a,s,o,5),I0(n))}function Gi(t,e,o,n,s,a,i,p=1){let[r,c,f,l]=i,h=new u0(s,a),u=h.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,(r+(f-r)*u.getX(d))/1246,1-(c+(l-c)*(1-u.getY(d)))/1263);h.setAttribute("panel",new H(Array(4).fill([1,1,1,1]).flat(),4)),s0(t,h,Qs(),e,o,n).rotation.y=p>0?0:Math.PI}function Zs(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=l=>mr([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],l)[0],n=mt(t,565,e,{color:we,crease:.0047,nu:46,nv:66,power:.89,panels:(l,h,u,d)=>{let m=u?355-o(l)*h:888+.927*o(l)*h,b=Math.abs(h);return{x:m,color:l<324?yo:we,opacity:b>.91?.58:.986}},warp:(l,h,u,d)=>({wrinkle:.6+.53*(l>370),swell:l>290&&l<425?.0033*Math.cos(d*8)*Math.abs(h):0})});mt(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:et,nu:82,nv:38,warp:(l,h,u)=>({hem:(5.41*Math.max(0,h)**3-2.77*u+1.46*Math.cos(4*u))*(281-l)/84,swell:86e-5*Math.cos(59*Math.acos(h))+.00162*Math.cos(.386*l+4*u)}),panels:(l,h,u,d)=>({x:355-21*h,y:q(l,212,228),opacity:.36,color:l<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let s=mt(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:yo,lining:3744561,crease:.00285,nu:48,nv:30,warp:(l,h,u,d)=>({hem:(Math.max(0,h)**7*66+4.2*u+1.82*Math.sin(7.1*d))*Math.max(0,1-(l-181)/90),swell:-.008*Math.max(0,h)**4+.001*Math.sin(l*.7)}),panels:(l,h,u)=>({x:u?355-h*58:896+h*56,y:u?Math.max(202,l+Math.max(0,1-Math.abs(h)*1.8)*21):Math.max(191,l),opacity:.86})});for(let l of[-1,1]){let h=Array.from({length:71},(d,m)=>s(185,l*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));w0(t,h,84e-5,10897955,76);let u=Array.from({length:27},(d,m)=>s(182+3.58*m,l*4.4,.00332));w0(t,u,.0031,et,31)}let a=Array.from({length:28},(l,h)=>280+h*9.4),i=(l,h)=>a.map(u=>n(u,l,h));w0(t,i(0,.0036),.0043,et,34);for(let l of[-1,1]){w0(t,i(l*5,.0021),.0011,11224604,28);let h=Array.from({length:10},(g,w)=>n(422+9.02*w,l*(63+w*1.96),.0048));w0(t,h,.0041,we,12);let[u,d,m]=h[0];I(t,u,d-.012,m-.002,.008,.03,.007,et,.002);let[b,x,v]=n(326,89*l,.017),y=I(t,b,x,v,.044,.032,.013,et,.004);y.rotation.y=-.473*l,y.rotation.z=.23*l,I(t,b,x,v-.007,.036,.007,.005,mn,.001).rotation.y=-.473*l}Fs(t,n);let p=n(290,0,.026);I(t,0,p[1],p[2]-.005,.046,.023,.016,et,.004);for(let l of[-1,1])I(t,l*.017,p[1],p[2]-.013,.005,.021,.003,mn);let r=n(310,0,.008);I(t,...r,.009,.031,.006,5198690,.002);let c=H0(t,...n(262,-77,.035));c.rotation.y=.49,I(c,0,0,0,.054,.074,.032,et,.009),I(c,0,.003,-.016,.045,.057,.008,wo,.004);for(let l=0;l<5;l++)I(c,0,-.011+l*.005,-.021,.036,.002,.003,hn);I(c,.011,.02,-.022,.014,.003,.003,dr()),f0(c,[-.019,.016,.003],[-.019,.064,.001],.004,et),e0(c);let f=[];for(let l=0;l<=84;l++){let h=l/84,u=h*2*Math.PI*13;f.push([c.position.x-.054*h+.005*Math.cos(u),c.position.y-.029-.132*Math.sin(h*2.41),c.position.z-.062*Math.sin(h*2.6)+.006*Math.sin(u)+.066*h])}w0(t,f,.0029,et,126)}function Fi(t){let e=H0(t,0,.275,.104);Gs(e),Gi(e,0,.064,.1235,.117,.051,[860,308,942,344]),I(e,0,.099,.125,.052,.004,.004,dr(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])V(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)I(e,-.031,-.065+.009*o,.124,.082,.004,.003,hn,.001);I(e,.043,-.048,.126,.038,.033,.004,et,.002);for(let o=0;o<4;o++)I(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:dr());f0(e,[.08,.111,.074],[.1,.232,.084],.0044,hn),f0(e,[.08,.111,.074],[.087,.153,.078],.0094,wo),f0(e,[.086,.149,.078],[.087,.156,.078],.0096,mn),V(e,.1,.232,.084,.0054,.0054,.0054,hn),w0(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,et),e0(e)}function Vi(t){mt(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:go,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),mt(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:wo,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:q(e,531,550),opacity:.88})}),I(t,0,.034,-.112,.062,.041,.016,et,.005);for(let e of[-1,1])I(t,.026*e,.034,-.122,.007,.038,.003,mn,.001),I(t,.075*e,.034,-.102,.013,.055,.012,go,.002).rotation.y=-e*.426,I(t,.081*e,.033,.108,.015,.057,.012,go,.002).rotation.y=e*.489,I(t,.152*e,.038,.023,.037,.058,.077,et,.007),I(t,.172*e,.04,.023,.008,.04,.063,wo,.002)}function Ys(t,e,o=!1){let n=St(t,.171*e,289*dn,.005),s=St(n,0,-.263,0),a=H0(s,0,-.227,0),i=(r,c,f,l)=>{let h=r>330&&r<344||r>352&&r<366;return{x:fr(!1,r-4*c,c,f,e),y:r-4*c,color:h?14538187:!f&&r>433&&r<517?wo:yo,opacity:r>244&&r<577?h?.36:.89:.27}},p=new t0;mt(p,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:yo,crease:.0041,nu:24,nv:82,panels:i,warp:(r,c,f)=>({wrinkle:r>597?.18:r>406?.87+.46*Math.cos(f*2.74):r>329&&r<366?.32:.721,swell:-.00382*Math.exp(-(((r-463)/8)**2))*Math.max(0,c)+.00123*Math.sin(f*8.7)*Math.max(0,c)})}),xo(t,p.children[0],n,s,e<0?"Left sleeve":"Right sleeve",.071);for(let r of[333,352])mt(n,276,[[r,40,64,68],[r+1,41,65,69],[r+11,41,65,69],[r+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(c,f,l)=>({hem:-5*l}),panels:(c,f,l)=>({x:l?210-19*f:750+19*f,y:340-6*f,opacity:.215})});I(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),I(n,.056*e,-.025,.005,.004,.038,.051,yo,.002);for(let r=0;r<2;r++)I(n,.059*e,-.032+r*.01,.004,.002,.004,.029,r?we:15656139);return mt(s,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:we,nu:25,nv:12,panels:r=>({color:r<582?10307628:r>605?et:we,opacity:0,shade:.84+.16*Math.sin(r*1.04)})}),o||fn(a,e),{shoulder:n,elbow:s,hand:a}}function Ri(t,e){let o=new t0,n=St(t,e*.081,-.031,0),s=St(n,0,-.416,0),a=St(n,0,-.416,0),i=H0(s,0,-.395,0),r=mt(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:go,crease:.0043,nu:30,nv:112,panels:(c,f,l)=>{let h=l?Math.abs(((Math.abs(c-883)/60)**3+(Math.abs(f)/.821)**3)**.3333333333333333-1):9;return{x:fr(!0,c,f,l,e),y:c,opacity:.916-.312*Math.exp(-890*h*h),color:h<.078?7823185:go}},warp:(c,f,l)=>({wrinkle:.8+.4*Math.exp(-(((c-844)/54)**2)),swell:.0038*Math.max(0,f)*Math.exp(-(((c-883)/49)**4+(l/.85)**4))})});return xo(t,o.children[0],n,s,"Patrol • articulated trousers",.102,-1,a),nn(n,e),w0(n,[r(667,61,.001),r(763,55,.002),r(804,49,.001)],.0016,6705474),pn(i,e),{thigh:n,shin:s,foot:i,kneeGuide:a}}function Xs(t,e){Zs(t),Fi(t),Vi(e),to(t);let o=[];for(let n of[-1,1]){let s={...Ri(e,n),...Ys(t,n)};for(let a of Object.values(s))e0(a);o.push({s:n,...s})}return e0(t),e0(e),o}function Hi(t){let e=H0(t,0,-.644,0);Zs(e),to(e);let o=[-1,1].map(n=>{let{shoulder:s,elbow:a,hand:i}=Ys(e,n,!0);return i.removeFromParent(),a.removeFromParent(),e.add(a),e0(s),e0(a),{side:n,shoulder:s,elbow:a}});return e0(e),o}var xr=1317156;var Wi=12078881,_i=16092475,Ei=11978442;function eo(t,e,o,n,s=[1,0,0],a=.005){let i=new Zt(e.map(u=>new _(...u))),p=new _(...s).normalize(),r=[],c=[],f=Math.max(9,e.length*3);for(let u=0;u<=f;u++){let d=i.getPoint(u/f),m=i.getTangent(u/f),b=new _().crossVectors(m,p).normalize().multiplyScalar(a*.5),x=new _().crossVectors(b,m).normalize().multiplyScalar(o*.5);for(let[v,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let g=d.clone().addScaledVector(x,v).addScaledVector(b,y);r.push(g.x,g.y,g.z)}if(u)for(let v=0;v<4;v++){let y=u*4+v,g=u*4+(v+1)%4;c.push(y-4,g-4,g,y-4,g,y)}}let l=4*f;c.push(2,1,0,0,3,2,l,l+1,l+2,l+2,l+3,l);let h=new n0;return h.setAttribute("position",new H(r,3)),h.setIndex(c),h.computeVertexNormals(),s0(t,h,I0(n))}function xn(t,e,o,n,s,a=_i){let i=H0(t,e,o,n);i.rotation.z=s,w0(i,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,a,30),f0(i,[.02,-.064,0],[.022,-.011,0],.0042,Ei),f0(i,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let c=0;c<5;c++)f0(i,[.021,-.026-c*.0038,0],[.021,-.0272-c*.0038,0],.0077,xr);return V(i,.02,-.064,0,.006,.007,.006,a),V(i,.02,-.064,-.0055,.0025,.0025,.0016,xr),e0(i),i}function Ks(t,e){let o=[];for(let r of[-1,1]){let c=xn(t,r*.137,-.003,-.082,-r*.23,r===1?15430950:10010571);c.rotation.y=-r*.61;let f=xn(t,r*.142,-.006,.084,r*.19,r===1?10986668:3055559);f.rotation.y=r*.53;let l=[[[r*.109,.044,-.095],[r*.123,.01,-.114],[r*.156,-.005,-.08],[r*.174,-.003,-.035],[r*.165,.035,-.027]],[[r*.168,.035,.038],[r*.169,-.007,.063],[r*.137,-.008,.101],[r*.088,.002,.127],[r*.077,.048,.106]]];for(let h of l){w0(t,h,.005,xr,18);for(let u of[h[0],h.at(-1)])I(t,...u,.019,.031,.014,Wi,.004)}o.push({front:c,rear:f,s:r,velocity:0,swing:0})}let n=[],s=I0(3617082);for(let{thigh:r,s:c}of e){let f=[[-.103,.011,.015],[.105,.01,.075]];for(let l=0;l<2;l++){let[h,u,d]=f[l],m=new _(d*c,u,h),b=new _(c*(l===0?-.044:.025),-.137,l===0?-.082:.094),x=s0(t,new rt(.024,1,.008),s);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:r,start:m,local:b,strap:x})}}let a=new _(0,1,0),i=new _,p=new _;return(r,c,f,l,h,u)=>{for(let d of n)p.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),i.subVectors(p,d.start),d.strap.position.copy(d.start).lerp(p,.5),d.strap.scale.y=i.length(),d.strap.quaternion.setFromUnitVectors(a,i.normalize());for(let d of o){let m=l*.29*Math.cos(f-.22)*d.s+.09*h+.14*u+.017*Math.sin(2.43*c),b=Math.min(r,.09);for(;b>0;){let x=Math.min(.01,b);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,b-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var d0=1448486,$s=3160135,Nt=2435637,Me=12999466,no=15499582,ko=11254204,vn=15722190,br=2380138,yn=1518915,oo=1057073,Ui=8548702,Ni=1448227,{sin:wt,cos:se,abs:gn,PI:Js}=Math,A0=t=>Math.exp(-t*t),Mo,bn;function Oi(){return Mo||(Mo=new l0({vertexColors:!0,side:X,shininess:17,specular:2106411}),Mo.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 threadPt=position;`),t.fragmentShader=`varying vec3 threadPt;
`+t.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 yarn=vec2(threadPt.x+threadPt.z*.63,threadPt.y)*vec2(2260.,2710.);
    float area=max(fwidth(yarn.x),fwidth(yarn.y));
    float weft=sin(yarn.x+yarn.y)*cos(yarn.y*.46);
    float fuzz=(1.-smoothstep(.55,3.,area))*.095*weft;
    float coarse=sin(yarn.x*.15+yarn.y*.07)*sin(yarn.y*.112);
    diffuseColor.rgb*=1.+fuzz+.034*coarse*(1.-smoothstep(5.,32.,area));
   `).replace("#include <opaque_fragment>",`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=diffuseColor.rgb*.075+vec3(.023,.034,.037)*rim;
    #include <opaque_fragment>
   `)},Mo)}function Ct(t,e,o,n){return mt(t,e,o,{surface:Oi(),color:d0,...n})}function Qi(t,e){w0(t,e,.0058,d0,27),w0(t,e.map(([a,i,p])=>[a,i,p-.0048]),.0016,8943219,29);let[o,n,s]=e[1];I(t,o,n,s-.006,.011,.018,.008,ko,.002),I(t,o+.001,n-.017,s-.011,.009,.026,.003,d0,.001),I(t,o+.001,n-.025,s-.013,.009,.004,.002,no)}function ta(t,e){let o=Ct(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:br,crease:.00255,panels:(i,p,r)=>{let c=gn(p),f=i<250+55*c**3,l=c>.76-.14*A0((i-425)/75),h=1-.22*A0((i-393)/27)-.23*c**3-.26*A0((i-529)/21)+.074*wt(.23*i+7*p);return{color:f?yn:l?oo:r?br:2505552,shade:h}},warp:(i,p,r,c)=>({wrinkle:.3+1.2*A0((i-485)/54)+.61*A0((i-402)/28),swell:.0017*se(8*c)*Math.max(0,p)*A0((i-348)/51)+.002*A0((i-446-23*c)/6)})});Ct(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:oo,nu:53,nv:41,power:.974,panels:(i,p,r,c)=>({color:i<197?oo:i<202?Me:i<204?7554349:oo,shade:.88+.106*wt(62*Math.acos(c))+.058*se(p*8)}),warp:(i,p,r)=>({hem:(Math.max(0,p)**4*.356+.04*r)*(254-i),swell:58e-5*wt(62*Math.acos(p))+.00135*se(.36*i+2.43*r)})}),Qi(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(i=>o(i,0,i<259?.0089:.0023)));for(let i of[-1,1]){let p=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let l of[0,1])w0(t,p.map(([h,u])=>o(h,(u+l*2.5)*i,.0018)),l?75e-5:.0015,l?5731200:yn,26);let c=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([l,h])=>o(l,i*h,.012));c.unshift([i*.11,.471,-.051],[i*.103,.474,-.073]),eo(t,c,.042,Nt,[1,0,0],.007),w0(t,c.map(([l,h,u])=>[l-.015*i,h,u-.004]),.0017,6643031,22);let f=o(292,83*i,.022);I(t,...f,.049,.044,.014,d0,.004).rotation.y=-i*.41;for(let l=-1;l<=1;l++)I(t,f[0],f[1]+l*.011,f[2]-.009,.037,.003,.006,l?5857649:Me,.001).rotation.y=-i*.41;eo(t,[[i*.105,.468,-.068],[i*.106,.472,.008],[i*.1,.455,.074],[i*.09,.39,.098],[i*.084,.26,.103],[i*.113,.118,.088]],.042,$s,[1,0,0],.009),eo(t,[[i*.109,.356,-.105],[i*.062,.355,-.116],[i*.026,.354,-.12],[0,.354,-.121]],.017,d0,[0,1,0]),I(t,i*.022,.355,-.123,.009,.027,.011,i<0?ko:d0,.002)}I(t,0,.354,-.129,.036,.025,.011,Nt,.003),I(t,0,.354,-.136,.019,.015,.005,no,.002);let n=H0(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),I(n,0,0,0,.048,.081,.031,Nt,.006),I(n,0,.013,-.017,.04,.032,.004,d0,.001),I(n,0,.014,-.02,.03,.014,.002,y0(6479057));for(let i=0;i<5;i++)I(n,0,-.009-i*.0047,-.017,.034,.0018,.004,1054756);if(f0(n,[-.015,.035,0],[-.017,.126,.008],.003,d0),f0(n,[-.015,.037,0],[-.017,.065,.002],.0062,d0),f0(n,[.013,.039,0],[.013,.047,0],.0063,no),e0(n),e)return;let s=H0(t,0,.288,.089),a=Ct(s,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:Nt,nu:32,nv:36,crease:.0025,power:.69,panels:(i,p,r)=>({color:gn(p)>.8?d0:i<71?Me:4739162,shade:.95+.065*Math.cos(i*.17+4*p)})});for(let i of[-1,1]){w0(s,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([r,c])=>a(r,i*c,.004,!0)),.0033,d0,26),eo(s,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([r,c])=>a(r,c*i,.005,!0)),.023,d0,[1,0,0]);for(let r=0;r<5;r++){let c=a(84+r*22,i*(48-r),.012,!0);I(s,...c,.026,.009,.01,r===4?Me:$s,.001).rotation.y=.26*i}}w0(s,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,d0);for(let i=0;i<4;i++){let p=109+i*26;w0(s,[a(p,-46,.014,!0),a(p+17,0,.012,!0),a(p+26,46,.014,!0)],.0024,13935977),w0(s,[a(p,46,.014,!0),a(p+17,0,.013,!0),a(p+26,-46,.014,!0)],.0024,13935977)}I(s,0,.061,.085,.096,.05,.02,d0,.008),I(s,0,.061,.097,.081,.034,.009,2642013,.004);for(let[i,p]of[2,1,9].entries()){let r=[93,36,111][i];for(let c=0;c<7;c++)if(r>>c&1){let f=[0,-1,1,0,-1,1,0][c],l=[2,1,1,0,-1,-1,-2][c];I(s,(i-1)*.019+f*.005,.061+l*.005,.102,f?.0023:.011,f?.009:.002,.002,vn)}}I(s,0,.095,.078,.042,.005,.005,y0(9829083),.001);for(let i=0;i<9;i++){let p=(i-4)*.017,r=Array.from({length:20},(c,f)=>[p+.002*wt(f*.9),-.114+.031*se(f*Js*2/19),.083+.03*wt(f*Js*2/19)]);w0(s,r,.0085,i%3===0?10766372:14251055,22)}for(let i of[-1,1])eo(s,[[i*.054,-.062,.092],[i*.054,-.083,.116],[i*.054,-.126,.121],[i*.054,-.151,.09],[i*.054,-.142,.037]],.019,d0,[1,0,0]);xn(s,.097,-.009,.095,-.26,9419202),e0(s)}function ea(t,e,o){let n=new Gt,s=new Gt;n.position.set(e*.17,.414,.003),s.position.set(0,-.268,0),t.add(n),n.add(s);let a=H0(s,0,-.237,0);bn||(bn=new l0({vertexColors:!0,shininess:17,specular:2694425,side:X}));let i=new t0;mt(i,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:bn,panels:(u,d,m)=>({color:13337447,shade:1-.22*A0((u-345)/16)-.14*A0((u-465)/11)-.08*A0((u-560)/15)+d*.055}),warp:(u,d,m)=>({swell:.0026*d*A0((u-396)/30)+.0025*m*A0((u-448)/16)+.0021*wt(m*6)*A0((u-507)/22)-.0016*A0((u-465)/3)*Math.max(0,d)})});let p=i.children[0].geometry,r=p.attributes.position,c=[],f=[];for(let u=0;u<r.count;u++){let d=.052-.38*r.getZ(u),m=q(.5-(r.getY(u)+.268)/(d*2),0,1),b=m*m*(3-2*m);c.push(0,b>0?1:0,0,0),f.push(1-b,b,0,0)}p.setAttribute("skinIndex",new Jt(c,4)),p.setAttribute("skinWeight",new H(f,4)),p.translate(...n.position.toArray());let l=[.414,.146].map(u=>new P0().makeTranslation(-e*.17,-u,-.003)),h=new $t(p,bn);h.name=e<0?"Left arm":"Right arm",h.userData.keep=!0,h.bind(new Kt([n,s],l),new P0),h.frustumCulled=!1,t.add(h),Ct(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:yn,panels:(u,d)=>({color:u>341?Me:u>335?d0:u<280?yn:br,shade:1+.09*wt(d*8+.11*u)}),warp:(u,d,m)=>({hem:u>310?2.8*m:0})}),I(n,.055*e,-.027,.005,.006,.059,.052,oo,.003);for(let u=0;u<2;u++)for(let d of[-1,1]){let m=I(n,.058*e,-.022-u*.012,d*.009+.005,.002,.005,.022,u?no:vn,.001);m.rotation.x=.31*d}Ct(s,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:d0,crease:.00135,power:.937,nu:21,nv:18,panels:(u,d)=>({color:u>613?7358262:u<557?10768683:Nt,shade:.77+.16*wt(u*.7)})});for(let u=0;u<4;u++){let d=552+u*12;Ct(s,455,[[d,27-u,39-u*1.4,36-u*.9],[d+3,27-u,40-u*1.4,36-u*.9],[d+7,27-u,39-u*1.4,36-u*.9]],{side:e,nu:12,nv:2,color:u===1?6773070:Ni,warp:(m,b,x)=>({hem:x*4})})}if(e===-1){I(s,-.036,-.18,.001,.016,.046,.044,d0,.006),I(s,-.036-.008,-.18,0,.004,.042,.04,ko,.001),I(s,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)I(s,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:y0(7596522));V(s,-.036,-.18+.006,-.024,.003,.005,.003,Me)}return o||fn(a,e),{shoulder:n,elbow:s,hand:a}}function Zi(t){Ct(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:gn(o)>.83?Nt:5590601,shade:.87+.1*se(12*o)-.16*A0((e-541)/21)})}),Ct(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:d0,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:d0})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),s=I(t,.171*wt(n),.04,-.121*se(n),.017,.072,.011,1120292,.004);s.rotation.y=-n}I(t,.063*e,.04,-.116,.055,.043,.014,d0,.004).rotation.y=-.36*e,I(t,.059*e,.04,-.125,.028,.028,.006,ko,.001).rotation.y=-.36*e,I(t,.059*e,.04,-.128,.018,.017,.006,d0,.001).rotation.y=-.36*e}I(t,0,.04,-.122,.062,.06,.025,oo,.009),I(t,0,.04,-.138,.05,.036,.007,no,.003),I(t,0,.04,-.143,.035,.022,.006,d0,.002),w0(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),I(t,0,.01,.136,.146,.084,.054,Nt,.014),I(t,0,.009,.162,.126,.071,.02,4801610,.007),I(t,.018,.012,.174,.009,.037,.003,vn),I(t,.018,.012,.174,.037,.009,.003,vn),I(t,-.041,.014,.174,.007,.049,.003,no)}function Yi(t,e){let o=new t0,n=St(t,e*.081,-.031,0),s=St(n,0,-.416,0),a=St(n,0,-.416,0),i=H0(s,0,-.395,0),p=(f,l,h)=>({color:gn(l)>.82?3486778:h?6313804:5261891,shade:.92+.055*wt(15*l+.13*f)-.2*A0((f-654)/21)-.23*A0((f-880)/21)+.09*se(11*l)}),r=Ct(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(f,l,h,u)=>{let d=Math.abs(f-885+3.8*u-2*l);return d>28&&d<45?{color:d<31||d>42?d0:2698294,shade:.78+.25*se(d*1.4)}:f>1025?{color:Nt}:p(f,l,h)},power:.946,nu:28,nv:126,crease:.00356,warp:(f,l,h)=>({wrinkle:.515+.97*A0((f-841)/41)+1.11*A0((f-1018)/42),swell:.0026*wt(.121*f+9*h)*A0((f-746)/105)+.0043*A0((Math.abs(f-885+3.8*l-2*h)-37)/9)})});xo(t,o.children[0],n,s,"Ascent • articulated trousers",.099,-1,a),Ct(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:f=>({color:f<657||f>686?Me:f<662||f>681?d0:3684418}),warp:(f,l,h)=>({hem:7*h-7*l})}),I(n,.087*e,-.134,-.041,.012,.053,.057,d0,.006).rotation.y=.335*e,I(n,.094*e,-.134,-.044,.01,.031,.042,ko,.004).rotation.y=.335*e,I(n,.099*e,-.134,-.045,.01,.022,.024,Nt,.003).rotation.y=.335*e;for(let f of[-1,1])w0(n,[[695,56],[721,54],[768,50],[802,46]].map(([l,h])=>r(l,h,.0018,f===-1)),.0014,8286298,23);js(a);let c=(f,l,h)=>{let u=r(f,l,h);return u[1]-=s.position.y,u};for(let f of[1,2])w0(s,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([l,h])=>c(l,h+f*1.7,.0022)),.0011,f===1?Ui:d0);return nn(n,e,!0),pn(i,e),{thigh:n,shin:s,foot:i,kneeGuide:a}}function oa(t,e){ta(t,!1),to(t),Zi(e);let o=[-1,1].map(n=>{let s={...Yi(e,n),...ea(t,n,!1)};for(let a of Object.values(s))e0(a);return{s:n,...s}});return o.tick=Ks(e,o),e0(t),e0(e),o}function Xi(t){let e=H0(t,0,-.644,0);ta(e,!0),to(e);let o=[-1,1].map(n=>{let{shoulder:s,elbow:a,hand:i}=ea(e,n,!0);return i.removeFromParent(),e.add(a),e0(s),e0(a),{side:n,shoulder:s,elbow:a}});return e0(e),o}var Te=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],ke=[0];for(let t=1;t<Te.length;t++)ke.push(ke.at(-1)+Math.hypot(...Te[t].map((e,o)=>e-Te[t-1][o])));function na(t){let e=0;for(;e<ke.length-2&&ke[e+1]<t;)e++;let o=q((t-ke[e])/(ke[e+1]-ke[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function ra(){let t=Te.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,s){let a=q(o,0,.1);for(;a>1e-9;){let i=Math.min(a,.005555555555555556);for(let p=0;p<t.length;p++){let r=t[p],c=t[p-1],f=c?.yaw??q(n,-.67,.67),l=c?.pitch??q(s,-.63,.44),h=p?34-2.64*p:13.55,u=p?1.66:1.34,d=h*h;r.dy+=((f-r.yaw)*d-u*h*r.dy)*i,r.dp+=((l-r.pitch)*d-u*h*r.dp)*i,r.yaw+=r.dy*i,r.pitch+=r.dp*i}a-=i}for(let i=0;i<t.length;i++){let p=t[i],r=t[i-1];p.x=r?q(p.pitch-r.pitch,-.17,.16):p.pitch,p.y=r?q(p.yaw-r.yaw,-.156,.156):p.yaw,p.z=r?q((p.yaw-r.yaw)*i*.196,-.142,.142):0}return t}}function sa(t,e,o){let n=[],s=[];for(let[p,r]of Te.entries()){let c=new Gt;c.name="Tie "+p,c.position.fromArray(r),p&&c.position.sub(new _().fromArray(Te[p-1])),s.push(new P0().makeTranslation(-r[0],-r[1],-r[2])),(n[p-1]??t).add(c),n.push(c)}let a=new $t(e,o);a.name="Haesol • bound hair",a.bind(new Kt(n,s),new P0),a.userData.keep=!0,a.frustumCulled=!1,t.add(a);let i=ra();return(p,r,c)=>{let f=i(p,r,c),l=f[0];t.rotation.set(l.x,l.y,0,"YXZ");for(let h=1;h<n.length;h++){let{x:u,y:d,z:m}=f[h];n[h].rotation.set(u,d,m,"YXZ")}}}function aa(t=!1){let e=new l0({vertexColors:!0,shininess:22,specular:2103585,...t?{transparent:!0,depthWrite:!1}:{side:X}});return t&&(e.userData.pixels={value:1}),e.customProgramCacheKey=()=>t?"root-aa":"tail",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
`+o.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
       vec3 direction=fibre.xyz;
       #ifdef USE_SKINNING
         direction=(skinMatrix*vec4(direction,0.)).xyz;
       #endif
       axis=normalMatrix*direction;
       curl=vec4(wisp,fibre.w);
      `),o.fragmentShader=`varying vec3 axis; varying vec4 curl;
`+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float a=atan(curl.y,curl.x+.00005);
        float split=1.-smoothstep(.034,.62,fwidth(a));
        float march=curl.z*23.+curl.w*47.;
        float grain=.22*cos(17.*a+.46*sin(march))+.147*sin(34.*a+march*.24);
        float fibreColor=.994+split*grain;
        diffuseColor.rgb*=fibreColor;
      `).replace("#include <opaque_fragment>",`
        vec3 strandAxis=normalize(axis);
        vec3 spec=vec3(0.);
        #if NUM_DIR_LIGHTS > 0
        for(int i=0;i<NUM_DIR_LIGHTS;i++){
          vec3 lightDir=directionalLights[i].direction;
          vec3 halfWay=normalize(lightDir+normalize(vViewPosition));
          float s=dot(strandAxis,halfWay)+.044*(curl.w-.5);
          float dotL=max(.12,dot(lightDir,normal));
          vec3 bands=vec3(.015,.014,.018)*exp(-54.*(s-.128)*(s-.128))
              +vec3(.011,.006,.005)*exp(-23.*(s+.219)*(s+.219));
          spec+=bands*directionalLights[i].color*dotL;
        }
        #endif
        outgoingLight+=spec*fibreColor;
        #include <opaque_fragment>
      `),t&&(o.uniforms.viewHeight=e.userData.pixels,o.vertexShader=`attribute vec4 brush; varying vec2 fibreBand; uniform float viewHeight;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        float px=.5*viewHeight*projectionMatrix[1][1]/max(.008,-mvPosition.z);
        vec3 along=(modelViewMatrix*vec4(fibre.xyz,0.)).xyz;
        vec2 across=vec2(-along.y,along.x)/max(.001,length(along.xy));
        vec4 radial=brush*.002;
        vec3 offset=(modelViewMatrix*vec4(radial.xyz,0.)).xyz;
        float halfWidth=max(radial.w*px,.001);
        float edge=dot(across,offset.xy)*px;
        float broad=edge*(1.+.8/halfWidth);
        gl_Position.xy+=across*((broad-edge)/px)*vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
        fibreBand=vec2(broad,halfWidth);`),o.fragmentShader=`varying vec2 fibreBand;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
        diffuseColor.a*=clamp(min(fibreBand.y+.5-abs(fibreBand.x),2.*fibreBand.y),0.,1.);
        #include <opaque_fragment>`))},e}var Ki;function $i(){let{sin:t,cos:e,exp:o}=Math,n=[],s=[],a=[],i=new m0(13075052),p=new m0(14786172),r=new m0(6823449),c=new m0,f=(m,b=0)=>o(-m*m-b*b),l=43,h=84;for(let m of[-1,1])for(let b=0;b<=l;b++)for(let x=0;x<=h;x++){let v=x/h*2*Math.PI,y=b/l,g=q((y-.804)/.196,0,1),w=y-.201*g*g,k=w*t(v),M=w*e(v),P=-18.25+M*(30.81+.63*M+k*1.21)+1.4*g*g,S=1.71+k*(18.26+4.3*M)-.92*M*M+M*5.6-1.63*g,z=f((y-.786)/.103)*(1-q(-1.55*M,0,.87)),C=f((k+.1)/.41,(M+.021)/.37),T=f((k+.554)/.139,(M+.093)/.17),A=f((k+.127)/.389,(M+.742)/.25),B=f((k-.16+.48*M)/.172,(M-.296)/.173),j=f((k-.38+.6*(M-.09)**2)/.119,(M-.06)/.504),G=f((k+.059)/.21,(M+.373)/.16),D=f((k+.116+.62*M)/.184,(M-.463)/.144),F=f((k+.21-.15*M)/.196,(M+.027)/.221),R=2.91*f((k-.316+.36*M)/.1,(M-.432)/.24)-1.47*D+z*3.87+j*3.02+T*4.29+A*2.31+G*1.74+1.93*B,$=4.93+4.35*k+2.62*M+R-2.19*C-2.21*F,N=g,O=72.44+$-(14.3+Math.max(0,-M)*1.6)*N*N,Y=n.length/3;n.push(O*m*.001,P*.001,S*.001);let E=q(.13+.62*C+.52*F+.47*D+.39*f((y-.614)/.091)+.43*N-.24*z-.03*R,0,1);if(c.copy(i).lerp(p,q(R*.178,0,1)).lerp(r,E),a.push(c.r,c.g,c.b),x&&b){let J=Y-h-1;m>0?s.push(J-1,Y-1,Y,Y,J,J-1):s.push(J-1,J,Y,Y,Y-1,J-1)}}let u=new n0;u.setAttribute("position",new H(n,3)),u.setAttribute("color",new H(a,3)),u.setIndex(s),u.computeVertexNormals();let d=u.attributes.normal;for(let m of[0,(l+1)*(h+1)])for(let b=0;b<=l;b++){let x=m+b*(h+1),v=new _,y=b?h:1;for(let g=0;g<=h;g+=y)v.add(new _().fromBufferAttribute(d,x+g));v.normalize();for(let g=0;g<=h;g+=y)d.setXYZ(x+g,v.x,v.y,v.z)}return{g:u,m:new l0({vertexColors:!0,side:X,specular:3219740,emissive:3676438,shininess:17})}}function ia(t){let{g:e,m:o}=Ki??(Ki=$i());t.add(new Q(e,o))}var{sin:Ji,cos:tc,abs:ec}=Math,wn=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function ze(t){let e=ec(t),o=1;for(;o<wn.length-1&&e>wn[o][0];)o++;let[n,s]=wn[o-1],[a,i]=wn[o];return s+(e-n)/(a-n)*(i-s)+3.6*Ji(t*23)+2.7*tc(t*31.6)}var{sin:Bt,cos:To,PI:Ae}=Math;function ca(t,e){let o=uo(t,e,-1.2),n=o[0]/.079,s=(o[1]-.004)/.128,a=(o[2]-.006)/.112,i=Math.hypot(n,s,a),p=Math.atan2(n,s),r=Math.acos(-a/i),c=.013*Bt(t*21.7)+.008*Bt(t*47.2)+.005*To(t*84);return(f,l=0)=>{let h=Math.min(1,f*5.72),u=h*h*(3-2*h),d=r+(Ae-.146-r)*f,m=p+(t-p)*f+.04*Bt(Ae*f)+.011*Bt(6*f+t*5),b=(1.026+c*(1-f))*u+i*(1-u)+l,x=b*Bt(d),v=.009*Bt(Ae*f)*Math.max(0,To(t)),y=.079*x*Bt(m),g=.006-.112*b*To(d),w=.004+.126*x*To(m)+v*.47-.037*f**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*f);if(w>.022&&w<.129){let M=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/ut,[P,S,z]=Xe(M),C=.0031+.056*c+.092*l,T=Math.abs(y)/(.001*P*ut+C),A=g/(.001*(g>0?z:S)+C),B=T**(g>0?2:2.31)+A*A,j=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,B)))-1,G=.5*(j+Math.sqrt(j*j+.0016)),D=C0(Math.min(1,f*9.3))*C0(Math.min(1,(w-.022)/.034))*C0(Math.min(1,(.129-w)/.018));y*=1+D*G,g*=1+D*G}let k=C0(q((.021-w)/.013,0,1))*C0(q((.031-Math.abs(g-.002))/.015,0,1));return y-=Math.sign(y)*k*Math.max(0,Math.abs(y)-.0712),[y,w,g]}}var oc;function nc(){let t=[],e=[],o=[];for(let p=0;p<=287;p++){let r=(2*p/287-1)*Ae,c=ca(r,ze(r));for(let f=0;f<=44;f++){let l=f/44;t.push(...c(l)),e.push(p/287,l);let h=t.length/3-1;p&&f&&o.push(h-44-2,h-1,h,h-44-2,h,h-44-1)}}let a=new n0;a.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],a.setIndex(o),a.setAttribute("position",new H(t,3)),a.setAttribute("uv",new H(e,2)),a.computeVertexNormals(),a.computeTangents();let i=new l0({color:2167836,specular:3221296,shininess:29,side:X});return i.onBeforeCompile=p=>{p.vertexShader=`#ifndef USE_TANGENT
attribute vec4 tangent;
#endif
varying vec2 strand;varying vec3 flow;
`+p.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     strand=uv;flow=normalMatrix * cross(normal,tangent.xyz)*tangent.w;
   `),p.fragmentShader=`varying vec2 strand;varying vec3 flow;
`+p.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float w=strand.x*6.283185;
     float cut=sin(w*124.8)+.64*sin(w*793.)+.47*sin(w*317.)+.32*cos(w*1413.);
     if(strand.y<.0063+.0136*cut) discard;
     float comb=w-.0015*cos(w*39.+strand.y*10.);
     float coarse=sin(comb*174.)*.24+cos(342.*comb+1.)*.265;
     float thin=sin(comb*631.+sin(w*331.))*.196+sin(comb*899.+strand.y*8.)*.155;
     float fiber=clamp(.855+coarse+thin*(1.-smoothstep(.002,.014,fwidth(w))),.2,1.59);
     diffuseColor.rgb*=fiber;
   `).replace("#include <opaque_fragment>",`
     vec3 dir=normalize(flow);
     float band=dot(dir,normalize(vViewPosition));
     float hue=exp(-17.*(band-.132)*(band-.132));
     outgoingLight+=vec3(.018,.012,.011)*hue*fiber
       +vec3(.008,.013,.026)*(1.-abs(dot(normal,normalize(vViewPosition))))*fiber;
     #include <opaque_fragment>
   `)},{g:a,m:i}}function la(t,e){let{g:o,m:n}=oc??(oc=nc());t.add(new Q(o,n));for(let s=0;s<367;s++){let a=((s+Z(s+191)*.97)/367*2-1)*Ae,i=Z(121+s*17.3),p=Z(34+s*91),r=Z(915+s),c=s%3===0,f=ca(a,ze(a)+(c?1:0)*(3+26*i)+8*p),l=c?7:11,h=c?.27+.39*i:.96,u=[];for(let d=0;d<=l;d++){let m=h*d/l,b=Bt(Ae*d/l),x=(.002+.012*p)*b+.002*p+.002*To(m*13+i),v=f(m,x);c&&(v[0]+=.0019*Bt(m*16+.4*s)*b,v[1]+=.0022*Bt(m*22+s)*b),u.push(v)}e.line(u,c?11e-5+11e-5*p:184e-6+323e-6*r,.18,.028,null,c?1:1.55,l+3,4)}for(let s of[-1,1]){for(let a=0;a<113;a++){let i=Z(74.16*a+18*s+1),p=Z(672.86*a+69),r=Z(937.15*a+s*21),c=1.109+.266*i,f=c+.024*p,l=ze(c*s)-64-47*p,h=85+121*r+29*Math.sin(7.2*i),u=[];for(let d=0;d<=9;d++){let m=d/9,b=(f-(.092-.06*p)*m+.014*Math.sin(6*m+i*13)+.066*m*m)*s,x=uo(b,l+m*h,.59+.61*Math.sin(Ae*m)+.61*r);u.push(x)}e.line(u,86e-6+137e-6*p,.52,.006,null,1.13,10,4)}for(let a=0;a<36;a++){let i=Z(561+a*9.1+s*17),p=Z(654+a*11.1+s*16),r=Z(a+316+s*131),c=a<13,f=s*(c?.95+.095*i:1.096+.05*i),l=ze(f)-26+r*14,h=uo(f,l,.6),u=h[1],d=c?.062+.012*i:.034+.013*i;e.line([h,[s*(c?.064+.004*p:.072+.002*i),u-.016,-d+.001*r],[s*(c?.065+.003*i:.073+.002*i),.004+.005*p,-d+.009*r],[s*(c?.063+.005*p:.072+.004*p),-.018-.008*i,-d+.016*p],[s*(.056+.008*p+.004*i),-.038-(c?.039:.024)*p,-d+.009*r]],87e-6+218e-6*r,.24,.008,null,1.19,13,4)}}}function fa(){let t=[],e=[],o=[],n=[],a=[1176];for(let[r,c]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let f=a.at(-1);for(let l=1;l<=c;l++)a.push(f+(r-f)*l/c)}let i=Array.from({length:185},(r,c)=>{let f=(c/184-.5)*Math.PI*2,l=f-.54*Math.sin(f);return{sa:Math.sin(l),ca:Math.cos(l),hairline:ze(l)}});for(let[r,c]of a.entries()){let[f,l,h]=Xe(c);for(let u=0;u<=184;u++){let{sa:d,ca:m,hairline:b}=i[u],x=f*ut*d,v=vs(c),y=C0(q((22.6-Math.abs(x))/6.8,0,1))*C0(q(m*1.4,0,1)),g=C0(q(1-Math.abs(c-940.5)/2.5,0,1))*y,w=m>0?tn(x,c,f,l)+1.48*g:v+(h-v)*-m,k=_t(c)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*y*pt(0,(c-940)/24)*ut,M=634-f*d*.993;t.push(Wt(x,c)*.001,k*.001,w*.001);let P=c-54*C0(q((c-1070)/132,0,1));if(e.push(M/1254,1-q(P/1254,.002,.998)),n.push(m,c,g,b),r&&u){let S=r*185+u;o.push(S-184-2,S-1,S,S,S-184-1,S-184-2)}}}let p=new n0;return p.setAttribute("position",new H(t,3)),p.setAttribute("uv",new H(e,2)),p.setAttribute("land",new H(n,4)),p.sheets=[{vertex:0,offset:0,n:184,m:a.length-1,reverse:!0,chin:a}],p.setIndex(o),p.computeVertexNormals(),vr(p),p}function vr(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];for(let n of["focus","relief","breath","round","spread"]){let s=n==="relief",a=e.slice();for(let r=0;r<a.length;r+=3){let c=e[r]*1e3,f=e[r+1]*1e3,l=e[r+2]*1e3,h=Math.abs(c),u=Math.sign(c),d=C0(q((-l-23)/43,0,1));if(n==="round"||n==="spread"){let z=t.attributes.land.getY(r/3);if(z<826||z>1060||h>45||d<.001)continue;let C=C0(q((45-h)/19,0,1)),T=C0(q(1-Math.abs(z-941)/111,0,1)),A=C*T*d,B=C0(q(h/22,0,1)),j=pt(h/22,(z-941)/48),G=t.attributes.land.getZ(r/3);n==="round"?(a[r]-=u*4.68*B*A*.001,a[r+1]+=(.041*(941-z)*j-.8*B)*A*.001,a[r+2]-=(2.62+1.84*j-2.65*G)*A*.001):(a[r]+=u*3.25*B*A*.001,a[r+1]+=(1.33*B-.026*(941-z)*j)*A*.001,a[r+2]+=(.16+.83*B)*A*.001);continue}if(n==="breath"){let z=t.attributes.land.getY(r/3),C=C0(q((23.8-h)/11.1,0,1)),T=C0(q((z-939)/3,0,1)),A=C0(q((z-944)/89,0,1))*(.39+.61*d),B=C*pt(0,(z-941)/48)*d;a[r]-=u*B*63e-5,a[r+1]+=(B*(.84-6.54*T)-3.87*A)*.001;let j=t.attributes.land.getZ(r/3);a[r+2]+=(A*1.83-B*.68+8.29*j*C)*.001;continue}let m=pt((h-21)/12,(f+71)/11.5),b=pt(h/18,(f+71.5)/7),x=pt(h/34,(f+92)/19),v=pt((h-36)/18,(f+32)/16),y=pt((h-18)/18,(f-17.5)/8.2),g=pt((h-38)/16,(f-24)/8.3),w=pt((h-11.2)/7.7,(f+43)/9),k=pt((h-47)/12,(f+3)/13),M=s?3.45*m+.82*v+.49*w:-2.22*y-.62*m-.83*g,P=s?(3.61+.016*c)*m+1.2*b+2.92*v+.84*g+1.43*k+.77*w:-3.43*y+.67*g-1.65*m+.4*x-.43*k,S=s?2.69*m-.84*b-1.83*v+.72*x:-1.11*y-.71*b-.87*g;a[r]+=M*u*d*.001,a[r+1]+=P*d*.001,a[r+2]+=S*d*.001}let i=new n0;i.setAttribute("position",new R0(a,3)),i.setIndex(t.index),i.computeVertexNormals();let p=i.attributes.normal.array;for(let r=0;r<a.length;r++)a[r]-=e[r],p[r]-=o.array[r];t.morphAttributes.position.push(new R0(a,3)),t.morphAttributes.normal.push(new R0(p,3))}}var rc=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],Mn=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),sc;function ac(){let t=[],e=[],o=[];for(let i of[-1,1]){let p=-.045,r=87.59;for(let[c,[f,l,h,u,d]]of rc.entries()){let m=Math.cos(u),b=Math.sin(u),x=p+.5*f*m,v=r-.5*f*b-.5*h,y=-72.78+d+i*(c===1?.18:.055);for(let g=0;g<=12;g++){let w=(g/12-.5)*Math.PI,k=Mn(Math.cos(w),.285),M=(Mn(Math.sin(w),.459)+1)*.5;for(let P=0;P<=24;P++){let S=2*Math.PI*P/24,z=Mn(Math.sin(S),.659),C=Mn(Math.cos(S),.792),T=.5*f*k*z*(1-.061*M),A=.5*h*k*C+M*.61,B=y+(.231+.078*c)*z*z+.158*z+(c===2?.69*Math.abs(z):0),j=t.length/3;t.push((x+m*T+b*A)*i*.001,(B+l*M)*.001,-(v-b*T+m*A)*.001);let G=(.43+.57*Math.max(C,0))*(1.13-.9*M)*(1-.186*c);if(e.push(G*.377,G*.311,G*.258),P&&g){let D=j-24-1;i>0?o.push(D-1,j-1,j,j,D,D-1):o.push(D-1,D,j,j,j-1,D-1)}}}p+=f*m-.083,r-=f*b}}let a=new n0;return a.setAttribute("position",new H(t,3)),a.setAttribute("color",new H(e,3)),a.setIndex(o),a.computeVertexNormals(),a}function pa(){let t=new Q(sc??(sc=ac()),new l0({vertexColors:!0,side:X,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var yr={a:[.94,.03,.11],ae:[.69,0,.61],eo:[.79,.09,.07],e:[.59,.015,.67],o:[.52,.85,0],u:[.36,1,0],eu:[.31,.02,.33],i:[.33,0,.93]},kn=[0,0,0],ic=["a","ae","ia","iae","eo","e","ieo","ie","o","oa","oae","oe","io","u","ueo","ue","ui","iu","eu","eui","i"],cc=new Set([6,7,8,17]),lc=new Set([10,14,16,17,18,26]),fc={jaw:0,round:0,spread:0,drive:0,seal:0,index:-1},pc=t=>t*t*(3-2*t),zo=(t,e,o)=>t+(e-t)*o,uc=t=>Math.min(1,Math.max(0,t));function hc(t){let e=t.codePointAt(0)-44032;if(!(e>=0&&e<11172))return null;let o=Math.floor(e/588),n=Math.floor(e%588/28),s=e%28,a=ic[n],i=yr[a]?null:a==="eui"?"eu":a[0];return{onset:o,nucleus:n,coda:s,attack:cc.has(o),release:lc.has(s),glide:i?yr[i]:null,vowel:yr[i?a.slice(i.length):a]}}function Ao(t,e=1/0){let o=[],n=[],s=0,a=0;for(let c of t.normalize("NFC").replaceAll("219번","이백십구번").replace(/[0-9]/g,f=>"영일이삼사오육칠팔구"[+f])){let f=hc(c);if(f){let l=1+(f.coda?.094:0)+(f.glide?.091:0);o.push({...f,letter:c,index:a,units:s,step:l}),s+=l}else/[.,…!?，]/.test(c)?s+=c===","?.52:.88:/\s/.test(c)&&(s+=.135);a++}let i=Math.min(.266,Math.max(0,e)/(s+.98)),p=(c,f,l=1,h=0)=>{let[u,d,m]=f;n.push({at:c*i,jaw:u,round:d,spread:m,drive:l,seal:h})};p(0,kn,0);for(let[c,f]of o.entries()){let l=.42+f.units,h=l+f.step,u=o[c+1];f.start=l*i,f.stop=h*i;let[d,m,b]=f.vowel;f.attack||o[c-1]?.release&&l-o[c-1]?.stop/i<.33?p(l,[0,.1*m,.04*b],1,1):f.glide?p(l,[.23,f.glide[1]*.83,f.glide[2]*.73]):p(l,[Math.min(.24,d*.46),m*.53,b*.51]),f.glide&&f.attack&&p(l+.22,[.22,f.glide[1]*.86,f.glide[2]*.67]),f.peak=(l+.53*f.step)*i,p(l+.53*f.step,f.vowel),f.release?p(h-.112,kn,1,1):!u||u.units-f.units-f.step>.34?p(h-.017,[.065,m*.16,b*.16]):u.attack?p(h-.07,kn,1,1):p(h-.195,[d*.72,m*.69+.21*u.vowel[1],b*.66+.24*u.vowel[2]])}let r=(o.at(-1)?.stop??0)+.38*i;return p(r,kn,0),{text:t,beats:o,frames:n,end:r}}function So(t,e){if(!t||!(e>=0&&e<t.end))return fc;let o=0,n=t.frames.length-1;for(;n-o>1;){let r=o+n>>1;t.frames[r].at<=e?o=r:n=r}let s=t.frames[o],a=t.frames[n],i=pc(uc((e-s.at)/(a.at-s.at))),p=t.beats.find(r=>r.start<=e&&e<r.stop);return{jaw:zo(s.jaw,a.jaw,i),round:zo(s.round,a.round,i),spread:zo(s.spread,a.spread,i),drive:zo(s.drive,a.drive,i),seal:zo(s.seal,a.seal,i),index:p?.index??-1}}var ua=new WeakMap;function dc(t){if(t?.who!=="haesol"||!t.line)return null;let e=ua.get(t);if(!e){let n=t.duration??t.left;e={timing:Ao(t.line,n),total:n},ua.set(t,e)}let o=So(e.timing,e.total-t.left);return o.drive?o:null}var Se=[{text:"별아, 내 말 들리니?",time:4.4,feeling:-.81,gaze:.48,nod:-.049},{text:"나 지금 삼성역이야.",time:3.32,feeling:-.32,gaze:-.51,nod:.073},{text:"보라색 우산 기억나?",time:3.85,feeling:.34,gaze:.35,nod:-.024},{text:"오늘은 내가 마중 갈게.",time:4.21,feeling:.74,gaze:-.16,nod:.072}],Po=0;for(let t of Se)t.start=Po,t.score=Ao(t.text,Math.min(2.85,t.time-1.09)),Po+=t.time;var ha=t=>Math.min(1,Math.max(0,t)),wr=t=>(t=ha(t),t*t*(3-2*t)),gr=(t,e)=>wr(1-Math.abs(t)/e);function Tn(t){let e=(t%Po+Po)%Po,o=Se.findIndex(m=>e<m.start+m.time),n=o<0?0:o,s=Se[n],a=Se[(n+3)%4],i=e-s.start,p=.165,r=So(s.score,i-p),c=ha(i/s.time),f=gr(c-.796,.235),l=gr(i-.56,.433)+.55*gr(i-1.98,.471),h=wr((i+.02)/.51),u=a.feeling+(s.feeling-a.feeling)*h,d=a.gaze+(s.gaze-a.gaze)*wr(i/.26);return{...r,idx:n,text:s.text,progress:c,elapsed:i,expression:u*(.86+.13*l),gaze:d*(.7+.3*l)-.36*f*(n%2?-1:1),pitch:s.nod*l-.037*f,turn:.061*(d-s.gaze*f)+.047*f,lean:(.034*l-.056*f)*(n%2?-1:1),down:3.64*f-1.23*l,listening:i>=s.score.end+p}}var ro=t=>Math.min(1,Math.max(0,t)),Co=t=>t*t*(3-2*t);function da(t,e,o=1.78){let n=Math.max(0,-t),s=Math.max(0,t),a=Math.max(-.028,Math.min(.058,(o-1.78)*.0106)),i=.178+.056*n+.026*s+a,p=.065+.033*n+.084*s-.49*a,r=ro(e);return[i+(.782-i)*r,p+(.247-p)*r]}function ma(t,e=0,o=0){let n=(s,a,i,p)=>{let r=((t-s)%15.94+15.94)%15.94;return r>=a+i+p?0:r<a?Co(r/a):1-Co(ro((r-a-i)/p))};return Math.max(Co(ro(e)),(1-.91*ro(o))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function xa(t,e,o,n){let s=(t%11.18+11.18)%11.18,a=(c,f)=>Co(ro((s-c)/.064))-Co(ro((s-f)/.09)),i=a(1.317,2.224)-.73*a(5.39,6.43)+.66*a(8.55,9.98),p=a(3.8,4.27)+.68*a(8.65,9.07),r=(1-.38*Math.abs(o))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*e+r*(3.86*i+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+r*(3.96*p+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*o))]}function zn(t,e){let o=(t>0?89+164*e:98+159*e)*t,n=Math.pow(Math.max(0,Math.sin(e*Math.PI)),.723),s=(t>0?589.75:590.2)-20.34*e+1.39*Math.sin(2*Math.PI*e),a=s-(45.27-2.63*e)*n,i=s+(16.81+1.88*e)*n;return{x:o,top:a,bottom:i,edge:n}}var ba=t=>t>0?169.65:-175.05;var mc=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,xc=`
 varying vec2 locationPx,edges,viewFacing;
 uniform vec2 gaze;
 uniform float shield,evening;
 uniform vec3 irisMotion;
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
   vec2 relative = locationPx-gaze;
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
   vec3 brown=mix(vec3(.098,.059,.053),vec3(.413,.26,.169),clamp(sun,0.,1.));
   brown*=.59+.44*burn;
   brown=mix(brown,vec3(.072,.046,.042),smoothstep(.754,.969,r));
   float pupil=.441+irisMotion.z;
   vec3 iris=mix(vec3(.018,.016,.022),brown,smoothstep(pupil-aa,pupil+.044+aa,r));
   vec3 white=mix(vec3(.55,.338,.312),vec3(.727,.699,.677),smoothstep(.01,.302,u));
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
   vec3 c=mix(white,iris,limbus);
   float occlusion=1.-.462*exp(-5.41*aperture)-.127*exp(-12.*(1.-aperture));
   float warm = 1.-.156*pow(abs(2.*u-1.),1.52);
   c*=occlusion*(.957-.11*evening)*warm;
   c*=1.-.216*shield;
   // Horizon strip and two distinct reflected sources at eye height.
   vec2 cornea=locationPx-gaze*.45-view*14.25;
   float broadBand=exp(-square((cornea.y+9.6+.004*cornea.x*cornea.x)*.113))*(1.-smoothstep(12.,43.,abs(cornea.x)));
   c+=vec3(.077,.106,.138)*broadBand;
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
   catchlight+=.41*exp(-dot(second,second)*.219);
   c+=vec3(.96,.994,1.)*catchlight*smoothstep(.017,.148,aperture);
   float water=exp(-square((aperture-.952)*24.))*(.65+.19*sin(23.*u)+.14*cos(72.*u));
   c+=vec3(.13,.142,.158)*water*smoothstep(.032,.19,u)*(1.-smoothstep(.68,.95,u));
   c+=vec3(.134,.128,.154)*tearDuct*exp(-square((v-.46)*9.));
   float fade=smoothstep(.0,.065,v)*(1.-smoothstep(.945,1.,v))*smoothstep(.0,.069,u)*(1.-smoothstep(.915,1.,u));
   fade*=smoothstep(up-.044,up+.026,v)*(1.-smoothstep(down-.017,down+.038,v));
   gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(2.2)),fade);
   #include <colorspace_fragment>
 }
`;function va(t,e,o){let n=[],s=[],a=[],i=[];for(let v of[-1,1])for(let y=0;y<=20;y++)for(let g=0;g<=56;g++){let w=g/56,k=y/20,{x:M,top:P,bottom:S,edge:z}=zn(v,w),C=P+(S-P)*k,T=n.length/3,A=z*Math.sin(Math.PI*k);n.push(Wt(M*o,C)*.001,_t(C)*.001,e(M,C)-315e-6-764e-6*A),s.push(w,k),a.push((Wt(M*o,C)-Wt(ba(v)*o,565))/o,(_t(v>0?568.1:568.9)-_t(C))/o),g&&y&&i.push(T-56-2,T-1,T,T,T-56-1,T-56-2)}let c=new n0;for(let[v,y,g]of[["position",n,3],["uv",s,2],["region",a,2]])c.setAttribute(v,new H(y,g));c.setIndex(i);let f={value:new Yo},l={value:0},h={value:new _},u={value:0},d=new F0({uniforms:{gaze:f,shield:l,irisMotion:h,evening:u},side:X,transparent:!0,depthWrite:!1,vertexShader:mc,fragmentShader:xc}),m=new Q(c,d);m.name="Haesol • corneas",m.onBeforeRender=(v,y)=>{u.value=y.userData.depot?0:oe.value},t.add(m);let b=.025,x=-1;return(v,y,g,w,k,M)=>{let P=Math.min(.12,Math.max(0,v-x));x=v,f.value.set(...xa(v,y,k,M));let S=(g?.046:0)+u.value*.076+.018*Math.sin(.914*v);b+=(S-b)*(1-Math.exp(-P*4.67));let z=da(k,w,f.value.y);return h.value.set(...z,b),l.value=g?1:0,m.visible=w<.934,z}}var ya="data:image/webp;base64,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";var ga="./media/haesol-face.jpg?v=6057b6d96159";var Mr,vc=`
 uniform float cover;
 uniform float field;
 uniform vec3 expression;
 varying vec4 outline;
 varying vec3 mm;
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
 float patchAt(vec2 v){
    return exp(-dot(v,v));
 }
`,yc=`
 #include <map_fragment>
 float h=outline.y;
 float ax=abs(mm.x);
 float cheek=smoothstep(786.,1040.,h);
 float side=1.-smoothstep(.21+.075*cheek,.51+.27*cheek,outline.x);
 float temple=smoothstep(.03,.31,outline.x)*(1.-smoothstep(.32,.71,outline.x));
 float trace=mm.y-.084*mm.z+.0015*mm.z*mm.z;
 float flock=pore(vec2(trace*2.63,mm.z*.17))-.5;
 float hairline=outline.w+12.+11.*sin(mm.y*.284+mm.z*.24)+31.*flock;
 float hair=1.-smoothstep(hairline-41.,hairline+49.+22.*temple,h);
 // The temporal hairline runs behind the ear. Pigment and occlusion
 // change gradually so the skin can be lit from the back or side.
 float edge=smoothstep(-.05,.25,outline.x);
 vec3 sideSkin=mix(vec3(.337,.138,.089),vec3(.503,.246,.161),edge);
 float warmth=patchAt(vec2((ax-45.)/27.,(h-727.)/143.));
 sideSkin*=1.-.28*smoothstep(888.,1151.,h);
 float earpad=patchAt(vec2((mm.y+19.)/27.,(mm.z-3.)/16.8));
 sideSkin*=1.-.48*earpad;
 vec3 mid=mix(sideSkin,vec3(.015,.009,.012)*(.91+flock*.91),hair);
 diffuseColor.rgb=mix(diffuseColor.rgb,mid,max(side,hair*(1.-smoothstep(.38,.58,outline.x))));
 float brow=smoothstep(345.,726.,h);
 diffuseColor.rgb*=1.-cover*(.29-.29*brow);
 float skinOnly=(1.-hair)*smoothstep(-.64,.12,outline.x);
 float inner=outline.z;
 float nose=patchAt(vec2(ax/14.,(h-735.)/128.));
 float cheekHigh=patchAt(vec2((ax-39.)/22.,(h-672.)/83.));
 float mouth=(1.-smoothstep(14.,24.,ax))*(1.-smoothstep(36.-ax*.86,61.-ax*1.2,abs(h-945.)))*skinOnly;
 float eye=patchAt(vec2((ax-31.)/18.,(h-566.)/41.));
 float browOcclusion=patchAt(vec2((ax-24.)/19.,(h-522.)/25.));
 float nostrils=patchAt(vec2((ax-8.77)/3.12,(h-803.)/10.23));
 float socket=smoothstep(.45,.79,outline.x);
 float dimple=patchAt(vec2((ax-23.9)/3.1,(h-934.)/22.));
 float forehead=patchAt(vec2(ax/32.,(h-345.)/132.));
 float lower=(1.-smoothstep(13.,23.,ax))*patchAt(vec2(ax/20.,(h-971.)/22.))*skinOnly;
 vec2 uvDetail=mm.xy+mm.zz*vec2(.248,.152);
 float footprint=max(length(dFdx(uvDetail)),length(dFdy(uvDetail)));
 float fine=1.-smoothstep(.31,.97,footprint);
 vec2 lineUV=vec2(uvDetail.x+sin(uvDetail.y*.23+uvDetail.x)*.165,uvDetail.y*.37);
 vec2 detail=mix(uvDetail*2.94,lineUV*3.4,mouth);
 float cells=pore(detail)-.5;
 float grain=pore(uvDetail*1.084+.47)-.5;
 float height=(cells*.0185+grain*.0235)*(1.-eye)*(.62+.56*mouth+.28*nose);
 diffuseColor.rgb*=1.+(.079*cells+.046*grain)*fine*skinOnly;
 diffuseColor.rgb*=vec3(1.021,.988,.961)+vec3(.096,-.013,-.016)*warmth*skinOnly;
 diffuseColor.rgb*=1.+vec3(.114,-.079,-.057)*expression.z*(warmth+.24*nose)*skinOnly;
 if(field>.5){
    float residue=pore(uvDetail*.29+grain*.43);
    float freckles=smoothstep(.72,.94,pore(uvDetail*1.04+residue*.62))*fine;
    float tan=cheekHigh*(.34+.66*residue)+nose*.32;
    diffuseColor.rgb*=1.-vec3(.056,.127,.13)*tan;
    diffuseColor.rgb*=1.-vec3(.38,.41,.32)*freckles*(.47*forehead+.78*cheekHigh+.36*nose);
    float abrasion=patchAt(vec2((mm.x+41.+.05*(h-748.))/7.,(h-740.)/78.));
    float dust=abrasion*mix(.21,.61,smoothstep(.27,.71,residue+.28*grain))*fine;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.137,.066,.052),dust);
    float shadow=patchAt(vec2((ax-33.)/18.,(h-543.)/29.));
    diffuseColor.rgb*=1.-shadow*.16;
 }
 float smile=max(expression.x,0.);
 float focus=max(-expression.x,0.);
 diffuseColor.rgb*=1.-socket*(browOcclusion*(.075+.185*focus)+nostrils*.67+dimple*(.18+.38*smile));
 diffuseColor.rgb*=1.+vec3(.084,-.05,-.058)*mouth;
 // Mouth cavity is a narrow strip between the two actual lip ridges.
 // The static upper arch behind the lining is real geometry.
 float creasePath=14.46+.083*(h-788.)-.00021*(h-808.)*(h-808.);
 float fold=patchAt(vec2((ax-creasePath)/1.13,(h-867.)/83.));
 float foldShadow=patchAt(vec2((ax-creasePath+.78)/2.75,(h-873.)/85.));
 float worry=patchAt(vec2((ax-4.26+.012*(h-464.))/.72,(h-484.)/44.));
 float eyeCrease=patchAt(vec2((h-627.+.101*(ax-31.)*(ax-31.))/5.8,(ax-33.)/13.36));
 float orbit=patchAt(vec2((h-507.+.06*(ax-32.)*(ax-32.))/5.2,(ax-33.)/13.7));
 float detailFold=(.12+.88*smile)*fold+.67*focus*worry+.47*(.23+smile)*eyeCrease+.32*orbit;
 diffuseColor.rgb*=1.-socket*(detailFold*.14+(.029+.065*smile)*foldShadow);
 height-=socket*.25*detailFold;
 float jaw= smoothstep(952.,1153.,h)*(1.-smoothstep(-.62,-.33,outline.x)*.48);
 diffuseColor.rgb*=1.-.26*jaw;
 float gap=smoothstep(.12,.74,inner);
 vec3 oral=mix(vec3(.059,.011,.014),vec3(.018,.003,.006),smoothstep(.16,.87,inner));
 float tongue=patchAt(vec2((h-941.18)*2.06,ax/9.96))*smoothstep(.33,.94,expression.y);
 oral+=vec3(.063,.009,.012)*tongue;
 diffuseColor.rgb=mix(diffuseColor.rgb,oral,gap);
`,gc=`
 #include <normal_fragment_maps>
 // Reconstruct a perturbation along the smooth surface using the tangent
 // plane of this fragment. Height and tangent vectors have the same unit.
 vec3 du=dFdx(-vViewPosition)*1000.;
 vec3 dv=dFdy(-vViewPosition)*1000.;
 vec3 ta=cross(dv,normal);
 vec3 tb=cross(normal,du);
 float det=dot(du,ta);
 vec3 slope=(ta*dFdx(height)+tb*dFdy(height))*sign(det);
 normal=normalize(normal-slope/max(.0001,abs(det))*skinOnly*fine);
`,wc=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,Mc=`
 vec3 al=diffuseColor.rgb;
 vec3 viewDir=normalize(vViewPosition);
 float facing=clamp(abs(dot(normal,viewDir)),0.,1.);
 float rim=pow(1.-facing,3.);
 // A second, tighter reflection from the same scene lights. Soften
 // terminators in the red wavelengths, particularly on the nose.
 vec3 spark=vec3(0.);
 vec3 warm=vec3(0.);
 #if NUM_DIR_LIGHTS > 0
 for(int i=0;i<NUM_DIR_LIGHTS;i++){
    vec3 L=directionalLights[i].direction;
    float d=dot(normal,L);
    float nh=max(0.,dot(normalize(L+viewDir),normal));
    warm+=directionalLights[i].color*max(0.,1.-abs(d)*1.88);
    spark+=directionalLights[i].color*pow(nh,104.+76.*lower)*max(0.,d);
 }
 #endif
 outgoingLight+=al*vec3(.205,.205,.192)
      +skinOnly*(1.-gap)*(
      warm*al*vec3(.047,.019,.011)*(.77+.35*nose)
      +vec3(.139,.073,.046)*rim
      +spark*vec3(.033,.032,.032)*(.28+.72*oil+.6*lower)*(1.+cells*1.03*fine));
 #include <opaque_fragment>
`;function wa(t=!1){Mr||(Mr=rn(ga,ya,[187,133,106],4,"face"));let e=new l0({map:Mr}),o={value:0},n={value:new _};return e.userData={helmet:o,expression:n},e.onBeforeCompile=s=>{s.uniforms.cover=o,s.uniforms.field={value:t?1:0},s.uniforms.expression=n,s.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),s.fragmentShader=vc+s.fragmentShader.replace("#include <map_fragment>",yc).replace("#include <normal_fragment_maps>",gc).replace("#include <lights_phong_fragment>",wc).replace("#include <opaque_fragment>",Mc)},e}var Ma;function Tr(t,e){let[o,n]=Xe(e);return tn(t*ut,e,o,n)*.001}function ka(t,e,o){let i=new Float32Array(3066),p=new Float32Array(1022*2),r=new Float32Array(1022*2),c=[],f=Array.from({length:73},(S,z)=>zn(e,z/72));for(let S of[0,7])for(let z=0;z<6;z++)for(let C=0;C<72;C++){let T=C+(z+S)*73;c.push(T,T+1,T+73,T+1,T+73+1,T+73)}let l=new n0;l.setAttribute("position",new R0(i,3).setUsage(On)),l.setAttribute("uv",new R0(p,2)),l.setAttribute("lidFold",new R0(r,2)),l.setIndex(c);let h=new Q(l,o);h.frustumCulled=!1,t.add(h);let u=[],d=[],m=[],b=[],x=S=>{let z=Math.sin(S*5.12837+e*2.43)*149.459;return z-Math.floor(z)};for(let S of[!1,!0])for(let z=S?13:7;z<71;z++){if(S&&x(z*11.32)<.69)continue;let C=z/72,T=x(z*31),A=x(Math.floor(z/3)+43),B=x(z*13.43)-.5,j=u.length*5;u.push({i:z,lower:S,spread:e*(C*C*.46+.045+.192*(A-.5)+B*.172+.065*(1-z%3)),width:(S?45e-6:101e-6)+(S?38e-6:61e-6)*T,length:((S?55e-5:.00181)+(S?.00129:.00279)*Math.sin((C-.12)*2.82))*(.63+.41*T+.205*A),rnd:T,sway:B}),m.push(j,j+1,j+2,j+1,j+2,j+3,j+2,j+3,j+4),d.push(...Array(15).fill(0));for(let G=0;G<5;G++){let D=(S?.053:.014)+.009*T+(G===4?.029:0);b.push(D*1.36,D*.68,D*.59)}}let v=u.length*5;for(let S=0;S<73;S++){d.push(0,0,0,0,0,0),b.push(.017,.006,.007,.026,.012,.011);let z=v+S*2;S>0&&m.push(z-2,z-1,z,z-1,z,z+1)}let y=new n0;y.setIndex(m);let g=new H(d,3).setUsage(On);y.setAttribute("position",g),y.setAttribute("color",new H(b,3));let w=new Q(y,new r0({vertexColors:!0,side:X}));w.frustumCulled=!1,t.add(w);let k=-1,M=-1,P=-1;return(S,[z,C])=>{if(!(k===S&&Math.abs(z-M)<.0028&&Math.abs(C-P)<.0028)){k=S,M=z,P=C;for(let T=0;T<=72;T++){let{x:A,top:B,bottom:j,edge:G}=f[T],D=j-B,F=B+D*z,W=j-D*C;for(let R=0;R<14;R++){let $=R<7,O=($?R:13-R)/6,Y=$?B-12-7*G*S:j+7+4*G*S,E=$?F+.85:W-.84,J=Y+(E-Y)*O,M0=11e-6+.00124*G*C0(Math.min(1,O*(1.17+.26*S)))+35e-5*G*($?1:.28)*Math.sin(O*Math.PI)**2+455e-6*G*S*Math.sin(O*Math.PI)**2,V0=T+R*73;i[3*V0]=Wt(A*ut,J)*.001,i[3*V0+1]=_t(J)*.001,i[3*V0+2]=Tr(A,J)-M0,p[2*V0]=(634-.993*A)/1254;let S0=$?Y+16*O:Y-8*O;p[2*V0+1]=1-S0/1254,r[2*V0]=T/72,r[2*V0+1]=($?1:-1)*(1+O)}}for(let T=0;T<u.length;T++){let{i:A,lower:B,length:j,spread:G,width:D,rnd:F,sway:W}=u[T],R=3*(A+(B?7:6)*73),$=i[R]+W*255e-6,N=i[R+1],O=i[R+2]-6e-5,Y=j*(B?-.46-.14*F:.324+.293*F-.823*S),E=j*G,J=B?-44e-6:-32e-5,M0=T*5;g.setXYZ(M0,$-D,N,O),g.setXYZ(M0+1,$+D,N,O),g.setXYZ(M0+2,$+E*.4-D*.76,N+Y*.3+J,O-j*.57),g.setXYZ(M0+3,$+E*.4+D*.76,N+Y*.3+J,O-j*.57),g.setXYZ(M0+4,$+E,N+Y,O-j)}for(let T=0;T<73;T++){let A=3*(T+438),j=59e-5*f[T].edge*(.57+.78*T/72),G=v+T*2,D=i[A+2]-165e-6;g.setXYZ(G,i[A],i[A+1]-22e-6,D),g.setXYZ(G+1,i[A],i[A+1]+j,D-9e-5)}g.needsUpdate=!0,l.attributes.position.needsUpdate=l.attributes.uv.needsUpdate=!0,l.computeVertexNormals()}}}var kr;function kc(t,e){if(!kr){let n=new n0,s=[],a=[],i=[],p=r=>{let c=Math.sin(r*123.456)*83.718;return c-Math.floor(c)};for(let r of[-1,1])for(let c=0;c<122;c++){let f=(c+p(c*8+r))/122,l=12.4+44*f,h=499-22*f-18*Math.sin(f*Math.PI)+9.5*Math.cos(f*2.85)-22*p(c+r*634),u=3.2+3.6*p(c*117)+2.44*Math.sin(Math.PI*f),d=.18+Math.min(1,f*3.45)*.83,m=25.6*Math.exp(-f*3.42)+3.3-16.2*f,b=.033+.053*p(c*52+.43);for(let x=0;x<=3;x++){let v=x/3,y=(l+u*v*d)*r,g=h-(m+5.8*(p(c*131.4+r)-.5))*v-(3.5+3.7*p(c+78))*Math.sin(Math.PI*v);for(let w of[-1,1]){let k=g+w*b*(1-v*.97)/ut,M=s.length/3;s.push(Wt(y,k)*.001,_t(k)*.001,Tr(y/ut,k)-(24e-5+51e-5*Math.sin(Math.PI*v))),a.push(.526,k,0),x&&w===1&&i.push(M-3,M-2,M,M,M-1,M-3)}}}n.setAttribute("position",new H(s,3)),n.setAttribute("land",new H(a,3)),n.setIndex(i),n.computeVertexNormals(),vr(n),kr=n}let o=new Q(kr,new r0({color:3086870,side:X}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function Ta(t,e=!1){Ma??(Ma=fa());let o=wa(e),n=new Q(Ma,o);n.name="Haesol • face",t.add(n),kc(t,n),t.add(pa());let s=new l0({map:o.map,side:X,emissive:3414294,specular:1971217,shininess:23});s.userData.shut={value:0},s.onBeforeCompile=p=>{p.uniforms.shut=s.userData.shut,p.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
margin=lidFold;lidPoint=position;`),p.fragmentShader=`varying vec2 margin;varying vec3 lidPoint;uniform float shut;
`+p.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float w=abs(margin.y)-1.;
      float top=step(0.,margin.y);
      float mid=sin(3.14159*margin.x);
      float skinH=724.+lidPoint.y*5150.+3.*sin(11.*margin.x);
      vec3 pigment=texture2D(map,vec2(vMapUv.x,1.-skinH/1254.)).rgb;
      float edge=1.-smoothstep(.046,.133,abs(w-.93));
      float inner=1.-smoothstep(.025,.26,margin.x);
      vec3 tone=pigment*mix(vec3(.872,.69,.753),vec3(.901,.755,.686),top);
      tone*=.82+.185*mid;
      tone*=1.-.209*top*exp(-97.*(w-.274)*(w-.274));
      tone=mix(tone,vec3(.41,.174,.128),inner*.47);
      float weight=smoothstep(.0,.5,w)*(.4+top*shut*.6)*smoothstep(.0,.44,mid);
      diffuseColor.rgb=mix(diffuseColor.rgb,tone,weight);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.852,.689,.76),edge*(.32+.68*top));
      diffuseColor.rgb+=vec3(.064,.049,.039)*(1.-top)*edge*mid;
    `)};let a=va(t,Tr,ut),i=[ka(t,1,s),ka(t,-1,s)];return(p,r,c=0,f=0,l=0,h=0,u)=>{n.morphTargetInfluences[2]=q(l,0,1),n.morphTargetInfluences[3]=u?.round||0,n.morphTargetInfluences[4]=u?.spread||0,o.userData.expression.value.set(c,l,u?.heat||0),n.morphTargetInfluences[0]=q(-c,0,1),n.morphTargetInfluences[1]=q(c,0,1),o.userData.helmet.value=r?1:0;let d=ma(p,h,u?.attention);s.userData.shut.value=d;let m=a(p,f,r,d,c,u);for(let b of i)b(d,m)}}var so=t=>{let e=new t0;return t.add(e),e},An=t=>new Zt(t.map(e=>new _(...e))),za=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function Aa(t,e,o){let n=[],s=[];for(let i=0;i<=o;i++)for(let p=0;p<=e;p++){n.push(...t(p/e,i/o));let r=n.length/3-1;p&&i&&s.push(r-e-2,r-1,r,r,r-e-1,r-e-2)}let a=new n0;return a.setAttribute("position",new H(n,3)),a.setIndex(s),a.computeVertexNormals(),a}function Sa(t=!1){let e=[],o=[],n=[],s=[],a=[],i=[],p=[],r=[],c=[],f=[],l=0;function h(d,m,b=.92,x=.015,v=null,y=1.17,g=12,w=6){let k=An(d),M=k.computeFrenetFrames(g,!1),P=k.getLength(),S=i.length/3;f.push({vertex:S,offset:c.length,n:w,m:g,wrap:!0,radius:m}),l++;let z=new m0(v||za[Math.floor(Z(l*18)*za.length)]),C=Z(l*74.31);for(let T=0;T<=g;T++){let A=T/g,B=m*(b+(.99-b)*Math.sin(Math.PI*A))*(1-(1-x)*A**2.62),j=k.getPointAt(A),G=M.normals[T],D=M.binormals[T],F=M.tangents[T],W=t?na(A*P):null;for(let R=0;R<w;R++){let $=R*2*Math.PI/w,N=Math.cos($),O=Math.sin($),Y=N/y,E=N*B*y,J=O*B,M0=1/Math.sqrt(Y*Y+O*O);i.push(j.x+G.x*E+D.x*J,j.y+G.y*E+D.y*J,j.z+G.z*E+D.z*J),p.push((G.x*Y+D.x*O)*M0,(G.y*Y+D.y*O)*M0,(G.z*Y+D.z*O)*M0),n.push(F.x,F.y,F.z,C),a.push(N,O,A),t||s.push(G.x*E+D.x*J,G.y*E+D.y*J,G.z*E+D.z*J,B*Math.sqrt(y)),t&&(e.push(W[0],W[1],0,0),o.push(1-W[2],W[2],0,0));let V0=.61+.34*A+.19*Z(l*34+R);if(r.push(z.r*V0,z.g*V0,z.b*V0),T){let S0=S+T*w+R,q0=S+T*w+(R+1)%w;c.push(S0-w,q0-w,q0,q0,S0,S0-w)}}}}function u(d){let m=new n0;for(let[y,g]of[["position",i],["normal",p],["color",r]])m.setAttribute(y,new H(g,3));m.sheets=f,m.setIndex(c),m.setAttribute("fibre",new H(n,4)),m.setAttribute("wisp",new H(a,3));let b=aa(!t);if(t)return m.setAttribute("skinIndex",new Jt(e,4)),m.setAttribute("skinWeight",new H(o,4)),sa(d,m,b);m.setAttribute("brush",new R0(Int16Array.from(s,y=>Math.round(y*(32767/.002))),4,!0));let x=s0(d,m,b),v=new K0;return x.onBeforeRender=y=>{b.userData.pixels.value=y.getCurrentViewport(v).w},x.userData.keep=!0,x}return{line:h,make:u}}function Tc(t,e=!1){let o=so(t),n=Sa(),s=Sa(!0);if(la(o,n),e)for(let r of[-1,1])for(let c=0;c<68;c++){let f=Z(c*319+r),l=Z(138+c*.442+r),h=c>48,u=r<0?.081:.039,d=h?.009+.018*f:.009*f,m=[[r*(.019+.016*l),.094+l*.003,-.022-.009*f],[r*(.038+.012*l),.086+f*.008,-.061],[r*(.051+.009*l),.066+f*.007,-.078-.003*l],[r*(.06+.006*l+d*.34),.043+f*.005,-.079+.008*l],[r*(.061+.009*l+d*.64),.012-.005*l,-.073+.009*l],[r*(.062+.006*l+d*.67),-.011-u*.28,-.066+.008*l],[r*(.056+.008*l+d),-.008-u*(.79+.27*l),-.064+.016*f]];n.line(m,h?155e-6:44e-5+46e-5*f,.23,.007,c%8===0?4796460:null,1.39,19,4)}n.make(o);let a=so(t);a.position.set(0,e?-.012:-.033,.111);let i=48;for(let r=0;r<i+112;r++){let c=r>=i,f=r*2.39995,l=Z(r+614),h=Z(r*9-12),u=Z(r+231),d=c?1.05+.226*l:Math.sqrt((r+1)/i),m=.32*(u-.37),b=.002+.007*l,x=(Math.sin(f)*.5+.5)*.58+.42*h,v=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+h*.03,-.238-u*.079,.213+.031*l,.039,.044]].map(([y,g,w,k,M],P)=>{let S=P/7,z=f+m*P+.23*Math.sin(S*6.4+h),C=Math.cos(z)*d,T=Math.sin(z)*d,A=b*S*Math.sin(11*S+f);return[y+k*C+A,g+M*T*(1-S*S*.9)-x*.013*S*S,w+M*T*S+A*.44]});s.line(v,c?169e-6+h*465e-6:.00624+.0054*h,c?.31:.535,.009,r%19===11?4859940:null,c?1.1:1.358,c?22:32,c?4:7)}if(e){for(let r=0;r<68;r++){let c=Z(721+r),f=c-.5,l=Z(r*7+231);s.line([[0,0,.011],[.017+f*.063,.042-l*.024,.061],[.068+f*.088,-.023,.136+l*.032],[.089+f*.121,-.111,.225+l*.013],[.034+f*.086,-.232,.204+.071*l],[f*.081,-.316-l*.067,.156+.052*l]],64e-5+l*.00166,.16,.009,r%8?null:5583655,1.32,22,5)}for(let r=0;r<5;r++){let c=s0(a,new me(.022+.001*r,.003,7,27),I0(r%2?4467497:12871986),.004+r*.001,.002+r*.001,.013+.004*r);c.rotation.y=.16}}let p=s.make(a);V(a,.003,.004,.013,.0248,.0242,.018,4595488);for(let r=0;r<6;r++){let c=s0(a,new me(.0208+4e-4*r,.00269,9,46),I0(r===1||r===5?12409640:r%2?5384997:7420201),.0011*r,.0015+.00131*r,.002+.0046*r);c.rotation.set(-.193,.164+.091*Math.sin(r*3.23),0),c.scale.y=.963}return e0(a),function(r,c,f,l,h,u){let d=-h*.503+Math.sin(f-.96)*.211*l+.031*Math.sin(r*2.31)+.27*u,m=Math.sin(f*2-1)*.185*l-.028*Math.cos(r*2)-.207*l-.289*u;p(c,d,m)}}function zc(t){let e=so(t),o=ks(1253170),n=725536,s=15491102,a=8291476,i=y0(6094841);function p(d,m,b=1){let x=Math.cos(d),v=Math.sin(d),y=(1.647-.422*x+.218*(1-x*x))*m+.002;return[b*.101*Math.sin(y)*v,.015+.135*b*Math.cos(y),.007-.123*b*Math.sin(y)*x]}let r=(d,m,b,x)=>s0(e,Aa((v,y)=>p((.5-v)*Math.PI*2,d+y*(m-d),b),72,21),x);r(.01,1,1,o),r(.953,1.025,1.009,I0(n));let c=(d,m,b)=>s0(e,new Re(An(d),Math.max(8,d.length),m,6),I0(b)),f=(d,m,b,x,v)=>c(Array.from({length:49},(y,g)=>p(d+(m-d)*g/48,b,1.012)),x,v);f(-Math.PI,Math.PI,.966,.0022,a),f(2,4.28,.872,.0047,s);for(let d of[-1,1]){let m=[];for(let y=-12;y<=12;y++){let g=y/12;m.push(p((g<0?Math.PI:0)+d*(.271+Math.abs(g)*.06),Math.abs(g)*.678+.057,1.01))}c(m,.002,15628334);let b=d*.091;V(e,b,4e-4,-.003,.017,.058,.048,n);for(let[y,g,w,k]of[[.008,.042,.024,a],[.021,.036,.012,n],[.029,.026,.006,s],[.033,.015,.003,2764868]])s0(e,new X0(g,g,w,32),I0(k),d*(.09+y),.003,-.005).rotation.z=1.571;for(let y=0;y<6;y++){let g=y*Math.PI/3;V(e,d*.118,.003+Math.sin(g)*.032,-.005+Math.cos(g)*.032,.002,.002,.002,a)}let x=An([[b,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),v=new Re(x,15,.0066,6);s0(e,v,I0(n)),I(e,d*.061,-.102,-.029,.014,.024,.024,d>0?s:n,.004),I(e,d*.064,.065,-.082,.021,.008,.009,i,.002).rotation.y=-d*.72}let l=new l0({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:X});function h(d,m){let b=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(b)*.119*x,.006+Math.cos(b)*.059+.083*m,.002-Math.cos(b)*.149*x]}let u=s0(e,Aa(h,42,11),l);u.renderOrder=4,u.userData.keep=!0;for(let d of[0,1])c(Array.from({length:32},(m,b)=>h(b/31,d)),.00166,a);return I(e,0,.054,.124,.077,.031,.017,n,.007),I(e,0,.053,.134,.06,.008,.007,i,.002),e0(e),e}function zr(t,e=!1){let o=so(t),n=Ta(o,e),s=Tc(t,e),a=zc(t),i=so(t),p=so(t);for(let c of[-1,1])V(i,c*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),V(i,c*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);ia(t);let r=1381667;V(p,.084,-.018,-.002,.011,.024,.017,r),V(p,.092,-.018,-.002,.004,.016,.011,3622241),s0(p,new Re(An([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),I0(r)),V(p,.041,-.081,-.102,.011,.0065,.007,r),V(p,.036,-.081,-.108,.003,.002,.002,y0(7077868));for(let c=0;c<12;c++){let f=c/12*Math.PI*2;V(p,.096,-.018+.012*Math.cos(f),-.002+.008*Math.sin(f),7e-4,.00109,82e-5,527125)}return V(p,.096,-.018,-.002,.002,.0078,.0057,1318961),V(p,.0976,-.0145,-.002,.001,.001,.0027,y0(7077868)),e0(i),e0(p),{cap:a,update(c,f,l,h,u,d,m=!0,b=0,x=0,v=0,y=0,g){a.visible=m,n(c,m,b,x,v,y,g),s(c,f,l,h,u,d)}}}var Ar=(t,e)=>1-Math.exp(-t*e),Ac={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Pa(){let t=0,e,o=0,n=0,s=0,a=0,i=0;return(p,r,c,f=0)=>{let l=c?.jump||Ac,h=c?.dodge,u=h?.side||0,d=h?.load||0,m=h?.reach||0,b=h?.plant||0,x=h?.trail||0,v=c?.heading,g=e===void 0?0:G0(e,v??0);e=v;let w=c?.reset||Math.abs(g)>.81,k=q(Math.abs(r)/2.16,0,1),M=q((Math.abs(r)-1.71)/4.64,0,1),P=w?0:q(g/Math.max(1e-5,p*2.65),-1,1),S=q((r-t)/Math.max(p*18,.001),-1,1),z=Math.abs(r)<Math.abs(t)?Math.abs(S):0;w&&(n=0,s=0,o=0,i=0),t=r,o+=((w?0:S)-o)*Ar(p,17.82),n+=(P-n)*Ar(p,9.32),s+=(P-s)*Ar(p,19.46),i=Math.max(i*Math.exp(-p*7.72),z);let C=Math.abs(n)*(1-k);a+=p*(Math.min(Math.abs(P)+.29,1.17)*1.378),a-=Math.floor(a);let T=(1-f)*(1-l.tuck),A=(.038*i+.025*Math.abs(o)+.019*Math.abs(n)*M+.034*C)*T;return{dodge:h,shift:u*(.052*m-.058*d+.026*x),sink:A+.141*d+.147*m+.166*b+.061*x+.124*l.launch+.194*l.land,pitch:(-.169*o+.024*i)*T-.183*l.launch-.254*l.land-.18*l.tuck-.193*d-.249*m-.189*b,headTurn:-.276*s*T-u*(.371*d+.243*m-.099*b),twist:-.163*n*T+.241*l.tuck*l.lead+u*(.283*d-.412*m+.213*b),roll:-n*(.058+.064*k+.182*M)*T+u*(.092*d-.367*m+.174*b),look:s*T+u*(d+.46*m-.17*b),pivot:C,transfer:a,bank:n*T,spring:.197*l.launch+.71*l.tuck+.292*l.land+.67*m+.42*b,jump:l}}}function Ca(t,e,o){let{jump:n,pivot:s,transfer:a,bank:i}=t,p=(a+(e===1?.5:0))%1,r=s*Math.pow(Math.max(0,Math.sin(2*Math.PI*p)),1.64),c=e===n.lead,f=n.tuck**1.14,l=n.launch,h=n.land,u=q(l+h+f*1.45,0,1),d=o*(1-u)+(c?-.244:.186)*f+e*(.061*l-.056*h)+e*i*s*Math.sin(p*2*Math.PI)*.066,m=(c?.362:.226)*f+r*.089,b=-(c?.23:.809)*f-r*.103;return{z:d,y:m,toe:b,settle:u,contact:!n.air&&r<.001,turn:i*s*(p-.5)*.37}}var Bo=t=>t*t*(3-2*t),ot=.416,U0=.395;function Ba(t){return .4-.04*q(t-2.5,0,1)-.03*q(t-3.5,0,1)-.087*q((t-4.5)/1.85,0,1)}function Ia(t){let e=q((t-2.36)/3.99,0,1),o=Bo(q((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*q(.48+t*.321,.48,1),s=(1-o)*.515+o*Ba(t);return{sprint:e,stride:n,contact:s,run:o,speed:t}}function qa(t,e,o){let n=t*2-Math.floor(t*2),s=.85+.077*Math.sin(n*Math.PI)**2,a=2.36+3.99*e,i=Bo(q((a-2.36)/.14,0,1)),p=Ba(a),r=.847-.057*e,f=(.868-.036*q((a-2.5)/2,0,1)+.005*q((a-4.5)/1.85,0,1)-r)/(1-Math.cos(p*Math.PI*2)),l=r+f*(1-Math.cos((n-p)*Math.PI*2));return .935+o*((1-i)*s+i*l-.935-.017*i*(1-i))}function ja(t,e,o,n,s,a=0,i=0,p=null){let{stride:r,contact:c,sprint:f}=t,l=(e+(o===1?0:.5))%1,h=r*c*.5,u,d=0,m=0;if(l<c)u=(l/c-.5)*c*r;else{let T=(l-c)/(1-c),A=Math.sin(T*Math.PI),B=Math.min(1.87,(1-c)*r);u=h*(1-2*Bo(T))+B*(2*T-1)*T*(T-1);let j=Math.sin(Math.pow(T,.731)*Math.PI);if(d=.102*A+.282*f*j**1.343,t.run>0){let G=q((t.speed-2.5)*.5,0,1),D=.692-.022*G-.019*q((t.speed-4.5)/1.85,0,1),W=l<D?(l-c)/(D-c):(1-l)/(1-D),R=Math.sin(Math.PI*.5*W)**2,N=.17+((92+27*G+12*q((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*R,O=ot*ot+U0*U0+2*ot*U0*Math.cos(N),Y=.173-.025*G,E=Math.sin(Math.PI*T);u+=t.run*(Y-u)*R*(.87-.75*Bo(q((l-D)/.236,0,1)));let J=s-.13-Math.sqrt(Math.max(.018,O-u*u)),M0=Bo(q(Math.min(l-c,1-l)/.125,0,1));d+=(Math.max(.086*E,J)-d)*t.run*M0}m=Math.max(-.438*A-.605*f*j+.201*Math.sin((T-.561)*Math.PI*2)*A,-d*4.24)}u=((u-i*.086)*n+.296*i*o+.081*o*Math.sin(a))/Math.cos(a),m*=n;let b=n*d,x=0,v=0,y=!0;if(p){let T=Ca(p,o,u);u=T.z,b=b*(1-T.settle)+T.y,x=T.toe,v=T.turn,y=T.contact,m=m*(1-T.settle)+x}let g=p?.dodge,w=0;if(p?.ready&&(w+=o*.051*p.ready-.027*p.rest,u+=o*.104*p.ready),g){let T=o===g.side,A=q(g.load+g.reach+g.trail+g.plant,0,1);w=o*(T?.031*g.load+.295*g.reach+.16*g.plant:.127*g.load+.213*g.reach+.11*g.trail),u=u*(1-.88*A)+(T?-.106:.151)*A,b=b*(1-A)+(T?.142*g.reach:.179*g.trail),m=m*(1-A)-(T?.062*g.reach:.351*g.trail),y=b<.007,v=g.side*(T?.226:.487)*A}let k=Math.sqrt(Math.max(.001,(ot+U0-.002)**2-u*u)),M=s-.031-.099-b,P=Math.min(k,w?Math.hypot(M,w):M),S=w?Math.atan2(w,M):0,z=Math.acos(q((P*P+u*u-ot*ot-U0*U0)/(2*ot*U0),-1,1)),C=Math.atan2(-u,P)+Math.atan2(U0*Math.sin(z),ot+U0*Math.cos(z));return{phase:l,support:l<c&&y,turning:v,spread:S,lateral:w,plantar:b,z:u,y:P,pitch:m,thigh:C,knee:-z,ankle:m+z-C,lift:d}}var Sc=new P0,La=new Yt,Io=new _;function Pc(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let s=0;s<n.count;s++)Io.fromBufferAttribute(n,s).applyMatrix4(o.matrix),Io.y<.046&&e.push(Io.x,Io.y,Io.z)}return new Float32Array(e)}function Cc(t,e,o){let{thigh:n,shin:s,foot:a}=o;n.updateMatrix(),s.updateMatrix(),a.updateMatrix();let i=Sc.copy(e.matrix).multiply(n.matrix).multiply(s.matrix).multiply(a.matrix).elements,p=o.sole??(o.sole=Pc(a)),r=t.u+t.across*i[12]+t.back*i[14],c=t.across*i[0]+t.back*i[2],f=t.across*i[4]+t.back*i[6],l=t.across*i[8]+t.back*i[10],h=t.base+.009+i[13],u=2;for(let d=0;d<p.length;d+=3){let m=p[d],b=p[d+1],x=p[d+2],v=r+c*m+f*b+l*x;u=Math.min(u,h+i[1]*m+i[5]*b+i[9]*x-Yn(v))}return u}function Da(t,e,o,n,s){let a=Math.sign(-o.back),i=Math.abs(o.back);if(i<.74)return e;let p=s>3.22?2:1,r=2*Oe*p/i,c=Ne[1]-Ne[0]-13*Oe,f=o.u-Ne[0]-.5*Oe+a*.067;for(let u=1;u<3;u++)f-=c*q((o.u-Ne[u]+1.86)/1.86,0,1);p===2&&(t.contact=Math.min(t.contact,.224));let l=.5*t.contact+a*f/(2*Oe*p),h=l-e-Math.round(l-e);return t.stride=r,(e+q(h,-n*2.94,n*2.94)+2)%1}function Ga(t,e){let o=Math.min(...Ne.map(n=>Math.max(n-t.u,0,t.u-n-10*Oe)));return q(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function Fa(t,e,o,n,s){t.updateMatrix();let a=0;for(let i of e){let{pose:p,thigh:r}=i,f=.004-Cc(n,t,i),l=p.support?0:Math.min(1,p.plantar*12),h=Math.max(f,f*(1-l)+l*.084),u=Math.cos(r.rotation.z),d=Math.sqrt(Math.max(.001,(ot+U0-.002)**2-p.z**2)),m=p.y-(s.air?Math.max(0,h):h)/u;p.support&&(a=Math.min(a,(d-m)*u)),i.rise=h,i.drop=Math.min(m,p.support?1/0:d)}t.position.y+=a;for(let i of e){let{thigh:p,shin:r,foot:c,pose:f,contact:l}=i,h=q(i.drop+a/Math.cos(p.rotation.z),.01,ot+U0-.002),u=Math.acos(q((h*h+f.z**2-ot**2-U0**2)/(2*ot*U0),-1,1));La.copy(p.quaternion).multiply(r.quaternion).multiply(c.quaternion),p.rotation.x=Math.atan2(-f.z,h)+Math.atan2(U0*Math.sin(u),ot+U0*Math.cos(u)),r.rotation.x=-u,c.quaternion.copy(p.quaternion).multiply(r.quaternion).invert().multiply(La),f.y=h,f.thigh=p.rotation.x,f.knee=-u,l.position.y+=i.rise}o.position.y=.032+Yn(n.u)-n.base}function Va(t){let e=T0((t-2.87)/1.68),o=T0((t-3.16)/.65),n=T0((t-5.2)/1.56),s=T0((t-.04)/1.24)*(1-n);return{ease:e,end:n,active:s,pitch:-.104+.167*e-.055*Math.sin(3.32*t)*o-.132*n,yaw:.205-.283*e+.222*n,lean:-.045-.072*s+.041*o}}var Bc=new _(0,-1,0),Pe=new _,Ce=new _,Sn=new _,Sr=new _,qo=new _,jo=new _,Pn=new _,Ic=new P0,Pr=new Yt,Cr=new Yt,qc=new Yt().setFromEuler(new Uo(-2.49,.37,.02));function Ra({shoulder:t,elbow:e,hand:o},n,s,a=1){let i=4*a*(1-a);Pe.set((s?.1245:.098)+.05625,(s?.003:-.018)-.10235,(s?-.005:-.002)-.09312),Pe.applyQuaternion(n.quaternion).add(n.position),Pe.lerp(Ce.set(.183,-.094,-.094),1-a),Pe.x+=(.022+.096*a*a)*i,Pe.z-=.131*i,Cr.copy(n.quaternion).multiply(qc);let p=e.position.length(),r=o.position.length();Ce.subVectors(Pe,t.position);let c=Math.min(p+r-.001,Math.max(Math.abs(p-r)+.001,Ce.length()));Ce.normalize();let f=(p*p-r*r+c*c)/(2*c);Sn.set(.196,-1,.396-1.111*a),Sn.addScaledVector(Ce,-Sn.dot(Ce)).normalize(),Sr.copy(t.position).addScaledVector(Ce,f).addScaledVector(Sn,Math.sqrt(Math.max(0,p*p-f*f))),t.quaternion.setFromUnitVectors(Bc,jo.subVectors(Sr,t.position).normalize()),qo.set(1,0,0).applyQuaternion(Cr),qo.lerp(Pn.set(1,0,0),1-a),jo.subVectors(Sr,Pe).normalize(),Pn.crossVectors(qo,jo).normalize(),qo.crossVectors(jo,Pn),Pr.setFromRotationMatrix(Ic.makeBasis(qo,jo,Pn)),e.quaternion.copy(t.quaternion).invert().multiply(Pr),o.quaternion.identity().slerp(Pr.invert().multiply(Cr),a**6),o.userData.grip(.236+.222*a,.21+.203*a,.097*a)}var Br=new WeakMap;function jc(t){if(!t.sheets?.length||!t.index)return t;if(Br.has(t))return Br.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,s=0;function a(r){r>n&&(o.set(e.subarray(n,r),s),s+=r-n),n=r}for(let{vertex:r,offset:c,n:f,m:l,reverse:h,wrap:u,chin:d,radius:m}of t.sheets){if(a(c),u&&m<34e-5&&r%5!==0){n=c+f*l*6;continue}let b=f+(u?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),v=u?Math.min(f,Math.max(4,Math.ceil(f*.55))):x(f),y=u&&m<.001?Math.max(4,Math.ceil(l/3)):x(l),g=0;for(let w=1;w<=l;w++){let k=d?.[w];if(w<l&&!(k>=930&&k<=951)&&Math.floor((w+.5)*y/l)===Math.floor((w-.5)*y/l))continue;let M=0;for(let P=1;P<=v;P++){let S=u&&P===v?0:Math.round(P*f/v),z=r+g*b+M,C=r+g*b+S,T=r+w*b+M,A=r+w*b+S;o[s++]=z,o[s++]=h?T:C,o[s++]=A,o[s++]=A,o[s++]=h?C:T,o[s++]=z,M=S}g=w}n=c+f*l*6}if(a(e.length),s>=e.length)return t;let i=new n0,p=o.slice(0,s);if(i.name=t.name,t.morphAttributes.position){let f=function(l){let{array:h,itemSize:u,normalized:d}=l,m=new h.constructor(c.length*u);for(let b=0;b<c.length;b++)for(let x=0;x<u;x++)m[b*u+x]=h[c[b]*u+x];return new R0(m,u,d)},r=new Uint32Array(t.attributes.position.count),c=[];for(let l=0;l<s;l++){let h=p[l];r[h]||(r[h]=c.push(h)),p[l]=r[h]-1}for(let[l,h]of Object.entries(t.attributes))i.setAttribute(l,f(h));i.morphTargetsRelative=t.morphTargetsRelative;for(let[l,h]of Object.entries(t.morphAttributes))i.morphAttributes[l]=h.map(f)}else for(let[r,c]of Object.entries(t.attributes))i.setAttribute(r,c);return i.setIndex(new R0(p,1)),Br.set(t,i),i}function Ha(t){let e=!1,o;return(n,s,a)=>{if(!t.visible)return;let i=n.matrixWorldInverse.elements,p=t.position,r=-(p.x*i[2]+(p.y+1.59)*i[6]+p.z*i[10]+i[14]),c=.12*s*n.projectionMatrix.elements[5]/Math.max(.001,r),f=a??c<(e?97:78);if(f!==e){o||(o=[],t.traverse(l=>{if(!l.isMesh||!l.geometry.sheets)return;let h=l.geometry,u=jc(h);h!==u&&o.push({obj:l,full:h,far:u})}));for(let{obj:l,full:h,far:u}of o)l.geometry=f?u:h;e=f}}}var ao=t=>Math.max(0,Math.min(1,t)),Lc=t=>{let e=ao(t);return e*e*(3-2*e)},Lo=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function Wa(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,s)=>{if(!e)return t;let a=ao((Math.abs(o)-2.35)*.25),i=s?.load||0,p=s?.reach||0,r=s?.plant||0,c=ao(n.launch+(n.air?1:0)+.8*n.land+i+p+.79*r),f=ao(.78*n.launch+.44*n.tuck+.78*n.land+.74*i+.36*p+.42*r),l=Lc((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*l:0)+3.56*n.land-.91*i+.86*p+3.94*r,u=Math.max(.42*a,c),d=ao(.28*a+f),m=ao(.13*n.launch+.59*n.land+.18*p+.41*r),b=Math.max(a,.76*c);return t.attention=Lo(t.attention,u,u>t.attention?39:9,e),t.vertical=Lo(t.vertical,h,c>.2?29:12,e),t.brow=Lo(t.brow,d,d>t.brow?24:8.5,e),t.exhale=Lo(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=Lo(t.heat,b,b>t.heat?1.64:.48,e),t}}function Dc(t=!1){let e=new t0,o=H0(e,0,.935),n=H0(o),s=H0(n,0,.644,-.014),a=zr(s,t),i=t?oa(n,o):Xs(n,o),p=B0(96,96,k=>{let M=k.createRadialGradient(48,48,6,48,48,48);M.addColorStop(0,"#030511c0"),M.addColorStop(1,"#03041100"),k.fillStyle=M,k.fillRect(0,0,96,96)}),r=new r0({map:p,depthWrite:!1,transparent:!0}),c=new Yt,f=new Uo(0,0,0,"YXZ"),l=s0(e,new u0(1.04,1.05),r,0,.035,0);l.rotation.x=-Math.PI/2;for(let k of i)k.contact=s0(e,new u0(.285,.456),r,0,.034,0),k.contact.rotation.x=-Math.PI/2;let h=Pa(),u=Wa(),d,m=0,b=0,x=0,v=0,y=0,g=0,w=0;return{root:e,street:Ha(e),listen:(k,M)=>Ra(i[1],s,k,M),climb:t,head:s,body:n,hips:o,sides:i,get stride(){return{cycle:m,speed:y,motion:x,air:!!d?.jump.air,bank:d?.bank,dodge:d?.dodge,pivot:d?.pivot,land:d?.jump.land}},update(k,M,P=0,S=!0,z=0,C=0,T=0,A=0,B=null){g+=(q(z,-1,1)-g)*(1-Math.exp(-k*7.84)),w+=(q(C,-1,1)-w)*(1-Math.exp(-k*14)),b+=k;let j=q(Math.abs(M)/1.52,0,1);x+=(j-x)*(1-Math.exp(-k*19)),Math.abs(M)>.1&&(y+=(Math.abs(M)-y)*(1-Math.exp(-k*15)));let G=q(P/.83,0,1);v=P?G*G*(3-2*G):v*Math.exp(-k*9);let D=d=h(k,M,B,v),F=D.jump,W=Ia(y),R=W.sprint;m=(m+1+k*M/W.stride*(1-F.tuck))%1;let $=B?.stair;$&&Math.abs(M)>.21&&!F.air&&!D.dodge&&(m=Da(W,m,$,k,y));let N=m*2*Math.PI,O=x*Math.sin(N),Y=x*Math.cos(N),E=x*(1-v)*(1-.5*F.tuck),J=t&&!D.dodge&&!F.air?(1-x)**3*(1-v)**3*(1-F.land)*(1-F.launch):0,M0=J*(.86+.14*Math.sin(b*1.36));D.ready=J,D.rest=M0;let V0=qa(m,R,E)-.346*v-D.sink-.016*J-($?Ga($,E):0);o.position.set(.016*O+.024*D.bank+D.shift+.027*M0,V0+F.height,.076*v+.048*F.land+.034*F.launch),l.scale.setScalar(1+.41*F.height),o.rotation.y=(.104+.083*R)*Y,n.rotation.set(-.094*E-.145*R*E-.566*v+.009*Math.sin(b*2.96)+D.pitch,-(.221+R*.164)*Y-.117*v+D.twist-.124*J,.04*O-.027*v+D.roll+.036*M0),s.rotation.set(.079*E+.097*R*E+.149*v+.014*Math.cos(b*3.03)-D.pitch*.61,.111*Y+.058*Math.sin(b*1.334)+D.headTurn+.108*J,-.019*O-D.roll*.55-.083*M0);let S0=B?.voice;S0&&(s.rotation.x+=S0.pitch||0,s.rotation.y+=S0.turn||0,s.rotation.z+=S0.lean||0);let q0=u(k,M,F,D.dodge),pe=(.11+.38*q0.heat)*Math.max(0,.34+.66*Math.sin(2.96*b+.16)),Wn=g-(1-Math.abs(g))*q0.brow;a.update(b,k,N,E,s.rotation.y,v,S,Wn,q(w+.84*D.look,-1,1),S0?S0.drive*S0.jaw+(1-S0.drive)*Math.max(pe*(1-.54*q0.brow),q0.exhale):Math.max(pe*(1-.54*q0.brow),T,q0.exhale),A,S0?{...q0,vertical:q0.vertical+(S0.down||0),round:S0.round,spread:S0.spread}:q0);for(let Ge of i){let{s:L,thigh:o0,shin:c0,foot:g0,shoulder:_0,elbow:U,hand:xt,contact:ue}=Ge,v0=ja(W,m,L,E,V0,o.rotation.y,v,D);Ge.pose=v0,D.dodge||J>.001||B?.stair?o0.rotation.set(v0.thigh,0,v0.spread,"ZXY"):o0.rotation.set(v0.thigh,0,L*(.094*E*v0.lift+.161*v),"XYZ"),c0.rotation.x=v0.knee,f.set(v0.pitch,.053*L+v0.turning-L*.126*J,-.038*L*v,"YXZ"),c.setFromEuler(f),g0.quaternion.copy(o.quaternion).multiply(o0.quaternion).multiply(c0.quaternion).invert().multiply(c);let bt=L===-1?v:0,Lt=D.dodge,Ho=Lt?L*Lt.side*(.431*Lt.load-.839*Lt.reach+.61*Lt.plant):0,_n=Math.cos(v0.phase*2*Math.PI-Math.PI*W.contact+.531)*E,D0=Math.sin(v0.phase*2*Math.PI-Math.PI*W.contact)*E;_0.rotation.set((.463+.427*R)*D0-.086-.226*E-.131*R*E+v*.362+bt*.67-L*F.lead*F.tuck*.673-.481*F.launch+.119*F.land+Ho+(L===1?-.19:.089)*M0,-.076*L*E,L*(.137+.05*E+.095*R*E-.319*bt+D.spring*.62+.125*Math.abs(D.bank))),U.rotation.set(.198+(L===1?.436:.103)*M0+E*(.356+.799*R+.107*_n)+bt*.653+.295*F.launch+(Lt?.reach||0)*.739-.22*F.tuck*E,L*.122*E,0),xt.rotation.set(-.071+.182*bt,-L*(.044+.787*bt),.027*L);let Y0=.24+.296*E*R+.044*E*(1+L*Math.sin(N))+.113*F.tuck+.024*Math.sin(b*1.79);xt.userData.grip(Y0*(1-.968*bt)),ue.visible=!F.air&&v0.plantar<.18,ue.position.set(L*.091+o.position.x+v0.lateral,.032,v0.z-.052),ue.scale.setScalar(1-.61*v0.plantar)}B?.stair?Fa(o,i,l,B.stair,F):l.position.y=.035;for(let{kneeGuide:Ge,shin:L}of i)Ge.rotation.x=L.rotation.x*.5;i.tick?.(k,b,N,E,D.bank,F.land)}}}function Gc(t,e,o,n){let s=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*s)),Math.max(1,Math.floor(e*s))]}function Fc(t,e,o){let{scene:n,camera:s}=e,a=t.domElement,i=a.width,p=a.height,[r,c]=Gc(o.width,o.height,i,p),f=document.createElement("canvas");f.width=r,f.height=c;let l=f.getContext("2d",{alpha:!1}),h=s.aspect;try{let u=t.getPixelRatio();for(let d=0;d<c;d+=p)for(let m=0;m<r;m+=i){let b=Math.min(r-m,i),x=Math.min(c-d,p);t.setViewport(0,(p-x)/u,b/u,x/u),s.setViewOffset(r,c,m,d,b,x),t.render(n,s),l.drawImage(a,0,0,b,x,m,d,b,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return f}finally{s.aspect=h,s.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,s)}}function _a(){let t=M=>document.getElementById(M),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),s=t("photoTake"),a=t("photoSheet"),i=t("printShot"),p=t("photoSave"),r=t("photoStatus"),c=[1,.5,.25],f=!1,l=0,h=0,u=!1,d=0,m="";function b(){let M=f?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(f)),e.setAttribute("aria-label",M),e.title=M+" (P)",o.textContent=c[l]+"×",o.setAttribute("aria-label","재생 속도 "+c[l]+"배"),o.dataset.slow=String(l!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",p.removeAttribute("href"),i.removeAttribute("src"),p.hidden=i.hidden=!0}a.onclose=()=>{a.open||x()},t("photoClose").onclick=()=>a.close();function v(){f=!f,h=0,b()}function y(){l=(l+1)%c.length,b()}function g(){f=!0,h++,b()}function w(){u=!0}e.onclick=v,n.onclick=g,o.onclick=y,s.onclick=w;let k={KeyP:v,KeyL:y,Period:g,KeyF:w};return{get reviewing(){return a.open},reset(){f=u=!1,l=h=0,a.open&&a.close(),b()},control(M){return a.open?(M==="Escape"&&a.close(),!0):Object.hasOwn(k,M)?(k[M](),!0):!1},tick(M){return a.open?0:h?(h--,1/30):u||f?0:M*c[l]},capture(M,P,S,z){if(!u||h||a.open)return;u=!1,x();let C=d;r.textContent="사진 준비 중",a.showModal();let T=()=>{C===d&&(r.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let A=Fc(M,P,S),B=A.width+" × "+A.height;A.toBlob(j=>{if(!(!a.open||C!==d)){if(!j)return T();m=URL.createObjectURL(j),i.onerror=T,i.onload=()=>{!a.open||C!==d||(p.href=m,p.download="Nightline-"+z+".jpg",r.textContent=B,p.hidden=i.hidden=!1)},i.src=m}},"image/jpeg",.957)}catch{T()}}}}var i0=t=>document.getElementById(t),Vc=t=>"#"+t.toString(16).padStart(6,"0");function Rc(t){let e=$n[t],o=Dt[t];return B0(384,512,(n,s,a)=>{n.translate(s/2,a/2),n.scale(s/(o.width*1.7),a/(o.length*1.37));function i(p,r,c,f,l,h){n.save(),n.translate(p,r),n.scale(c,f);let u=n.createRadialGradient(0,0,h,0,0,1);u.addColorStop(0,"rgba(1,3,11,"+l+")"),u.addColorStop(.54,"rgba(1,3,12,"+l*.48+")"),u.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}i(0,0,o.width*.82,o.length*.675,.87,.26);for(let p of[-1,1]){i(p*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[r,c]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let f=p*c;i(f,r,.386,.484,.76,.13),i(f,r,.222,.263,1,.29),i(f,r,.154,.138,.91,.32)}}})}function Hc(){let t=new Oo,e=new fs(35,1,.05,48),o=y0(9957113),n=y0(14740735),s=y0(16363088),a=new t0;t.userData.depot=!0,t.add(a),t.background=new m0(1054500),t.fog=new is(1318197,9,27),t.add(new cs(14937855,10323104,1.46));let i=[];for(let[x,v,y,g,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let k=new as(x,v);k.position.set(y,g,w),t.add(k),i.push(k)}let p=B0(1024,1024,(x,v,y)=>{x.fillStyle="#444e61",x.fillRect(0,0,v,y),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=v;w+=128)x.strokeRect(w,0,128,y),x.strokeRect(0,w,v,128);x.translate(512,512);for(let[w,k,M]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=k,x.lineWidth=M,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let g=x.createRadialGradient(0,0,80,0,0,545);g.addColorStop(0,"#a4bfd137"),g.addColorStop(1,"#040c20b0"),x.fillStyle=g,x.fillRect(-512,-512,1024,1024)});I(a,0,-.15,0,60,.2,60,1514539),s0(a,new u0(10,10),new l0({map:p,shininess:5}),0,.001).rotation.x=-Math.PI/2;let r=B0(256,256,x=>{let v=x.createRadialGradient(128,128,34,128,128,128);v.addColorStop(0,"#00000aff"),v.addColorStop(.53,"#00000ae6"),v.addColorStop(1,"#00000a00"),x.fillStyle=v,x.fillRect(0,0,256,256)}),c=s0(t,new u0(1,1),new r0({map:r,transparent:!0,depthWrite:!1}),0,.012,0);c.rotation.x=-Math.PI/2;let f=B0(2048,512,(x,v,y)=>{x.fillStyle="#283549",x.fillRect(0,0,v,y),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let g=0;g<512;g+=24)x.fillRect(0,g,v,4)}),l=new r0({map:f});for(let x=0;x<4;x++){let v=new t0;v.rotation.y=x*Math.PI/2,t.add(v),I(v,0,4,-8.4,16.8,9,.25,2108994),s0(v,new u0(10.6,2.65),l,0,2.86,-8.21);for(let y=-8;y<=8;y++)Math.abs(y)>=6&&(I(v,y,3,-8,.27,6,.42,1253684),I(v,y,2,-7.77,.046,3.63,.027,y%2?o:n)),I(v,y,.4,-8,.981,.8,.48,1054501),I(v,y,.397,-7.74,.55,.041,.023,s);for(let y=-7;y<0;y+=2.1)I(v,0,5.5,y,14,.142,.366,1515314),I(v,0,5.414,y,12,.037,.189,n);I(v,0,1.146,-8.11,16,.045,.11,o),I(v,0,4.441,-8.025,16,.102,.14,n),e0(v)}e0(a);let h=new t0;t.add(h);let u=B0(1024,1024,(x,v,y)=>{let g=x.createRadialGradient(v*.62,y*.46,15,v*.55,y*.5,v*.56);g.addColorStop(0,"#516375"),g.addColorStop(.45,"#2a3c50"),g.addColorStop(1,"#0c1224"),x.fillStyle=g,x.fillRect(0,0,v,y);let w=x.createLinearGradient(0,0,v,y);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,v,y)}),d=s0(t,new u0(2,2),new r0({map:u,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function b(x){c.material.map=x==null?r:m[x]??(m[x]=Rc(x))}return{scene:t,camera:e,turntable:h,shadow:c,shell:a,lamps:i,sweep:d,setGround:b}}function Wc(t,e,o,n,s){let a=null,i=0,p,r=0,c=0,f=null,l=0,h=_a(),u=i0("turntable"),d,m=[],b=!1,x=0,v=[...i0("carView").children],y=new _,g=new _,w=new _(0,1,0);function k(L){x=L,r=[.82,Math.PI-.288,1.934,-.054,.329,2.115][L],c=[.245,.157,.134,.286,.213,.089][L];for(let[o0,c0]of v.entries())c0.setAttribute("aria-pressed",o0===L?"true":"false");i0("dragText").textContent=L===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",l=performance.now()}for(let[L,o0]of v.entries())o0.onclick=()=>k(L);let M=!1,P,S=!0,z=!1,C=0,T=0,A=0,B=1,j=i0("broadcast"),G=i0("airSay"),D=i0("airNo"),F=-1,W=-1,R=-1;function $(L){if(j.hidden!==!L&&(j.hidden=!L),!L)return;W!==L.idx&&(W=L.idx,R=-1,j.setAttribute("aria-label",L.text+"　다음 대사"),G.replaceChildren(...Array.from(L.text,g0=>{let _0=document.createElement("span");return _0.textContent=g0,_0})));let o0=L.listening?"수신 대기":"송신 0"+(L.idx+1);D.textContent!==o0&&(D.textContent=o0,j.classList.toggle("listening",L.listening)),L.index!==R&&(G.children[R]?.classList.remove("saying"),R=L.index,G.children[R]?.classList.add("saying"));let c0=Math.round(L.progress*400);F!==c0&&(F=c0,j.style.setProperty("--read",c0*.25+"%"))}j.onclick=()=>{!M||T!==3||(A=Se[(Tn(A).idx+1)%Se.length].start+.06)};let N=new Map;function O(L){z=L,N.has(z)||N.set(z,n().runner(z)),P=N.get(z),a.turntable.clear(),a.turntable.add(P.root),i0("profession").textContent=z?"심야선 복구반　·　고층 구조 장비":"심야선 통신 복구반　·　현장 기사"}let Y=["frameRack","paceRack","gearRack","moodRack"];function E(){j.hidden=!M||T!==3,i0("dragText").hidden=!j.hidden,u.classList.toggle("airing",!j.hidden);for(let[L,o0]of Y.entries())for(let[c0,g0]of[...i0(o0).children].entries())g0.setAttribute("aria-pressed",c0===[B,C,z?2:S?0:1,T][L]?"true":"false")}for(let[L,o0]of Y.entries())for(let[c0,g0]of[...i0(o0).children].entries())g0.onclick=()=>{L===0&&(B=c0),L===1&&(C=c0,A=0,c0&&(B=0)),L===2&&(S=c0===0,z!==(c0===2)&&(O(c0===2),B=0,C=0,A=0)),L===3&&(T=c0,A=0,B=Math.max(2,B),C=0),l=performance.now()+3400,E()};function J(L){M=L,j.hidden=!M||T!==3,i0("dragText").hidden=!j.hidden,u.classList.toggle("airing",!j.hidden),i0("gearPage").hidden=!M,i0("carPage").hidden=M,i0("inspectMode").textContent=M?"차량 보기　↗":"윤해솔 보기　↗",i0("inspectMode").ariaLabel=M?"차량 보기":"윤해솔 인물 보기",i0("dragText").textContent=M?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",l=performance.now(),M?(O(z),r=Math.PI+.281,c=.016,a.turntable.clear(),a.turntable.add(P.root),a.setGround(null),a.shadow.scale.set(.88,1.11,1),E()):(k(0),M0())}i0("inspectMode").onclick=()=>J(!M),i0("gearApply").onclick=()=>q0(!0);function M0(){let L=i,o0=Dt[L],c0=o(L);a.turntable.clear(),d=null;let g0=c0.root.clone(!0);g0.visible=!0,g0.traverse(U=>{(U.name==="driver street"||U.name==="grip"||U.name==="driver arms"||U.name==="exhaust")&&(U.visible=!1),["steering","knuckle","rolling","coach"].includes(U.name)&&U.rotation.set(0,0,0),U.name==="wiper"&&(U.rotation.z=.051),U.name==="deck brake"&&(U.children[0].rotation.x=0,U.position.y=0),U.name==="active spoiler"&&(U.rotation.x=0,U.position.y=U.userData.rest??.945),U.name==="side view"&&(U.material=I0(6124937))}),g0.position.set(0,.012,0),g0.rotation.set(0,0,0),a.turntable.add(g0),a.setGround(L),a.shadow.scale.set(o0.width*1.7,o0.length*1.37,1),i0("carName").textContent=o0.name,b=z!==!!e.climb||S!==(e.helmet!==!1),i0("carChoose").textContent=b?"장비와 차량 함께 적용":"이 차량 선택",i0("carCode").textContent=o0.code,i0("carInfo").textContent=o0.summary,i0("carIndex").textContent="0"+(L+1)+"   /   0"+Dt.length,i0("vehicleSpecs").innerHTML=[["길이",o0.length.toFixed(2)+" m"],["주행 상한",Math.round(o0.top*3.6)+" km/h"],["부스트 상한",Math.round(o0.boost*3.6)+" km/h"]].map(([U,xt])=>"<div><span>"+U+"</span><b>"+xt+"</b></div>").join("");let _0=i0("swatches");_0.replaceChildren();for(let[U,[xt,ue]]of o0.colors.entries()){let v0=document.createElement("button");v0.style.setProperty("--paint",Vc(ue)),v0.title=xt,v0.setAttribute("aria-label",xt),v0.onclick=()=>{p[i]=U,V0()},_0.appendChild(v0)}V0()}function V0(){let L=i,o0=p[L];o(L).paint.color.setHex(Un(L,o0)),i0("colorName").textContent=Dt[L].colors[o0][0];for(let[c0,g0]of[...i0("swatches").children].entries())g0.setAttribute("aria-pressed",c0===o0?"true":"false")}function S0(L=!1,o0,c0=!1){h.reset(),A=0,a||(a=Hc()),i=o0??e.vehicleId,p=[...e.paint],r=.82,c=.245,l=performance.now(),i0("showroom").hidden=!1,document.body.classList.add("inGarage"),i0("hud").inert=!0,S=!c0&&e.helmet!==!1,z=c0||!!e.climb,b=!1,C=0,T=0,B=1,J(L),c0&&k(5)}function q0(L){if(i0("showroom").hidden)return;L&&((M||b)&&(e.helmet=S,e.climb=z),M||(ns(e,i),e.paint=p),e.save(e));for(let c0=0;c0<Dt.length;c0++)o(c0,!1)?.paint.color.setHex(Un(c0,e.paint[c0]));i0("showroom").hidden=!0,document.body.classList.remove("inGarage"),i0("hud").inert=!1,a.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),f=null;let o0=b&&!M?z?"등강복":S?"현장 헬멧":"무전 이어셋":"";for(let c0 of m)c0?.torso.removeFromParent();d=null,s(L,M,o0)}function pe(L){if(M){B=(B+L+5)%5,E();return}i=(i+L+Dt.length)%Dt.length,M0()}i0("carPrev").onclick=()=>pe(-1),i0("carNext").onclick=()=>pe(1),i0("carChoose").onclick=()=>q0(!0),i0("carBack").onclick=()=>q0(!1),u.onpointerdown=L=>{L.target.closest("button")||(u.setPointerCapture(L.pointerId),f={id:L.pointerId,x:L.clientX,y:L.clientY})},u.onpointermove=L=>{if(!f||L.pointerId!==f.id)return;r+=(L.clientX-f.x)*.009;let o0=!M&&x===3;c=q(c+(L.clientY-f.y)*.0045,M||o0?-.375:.045,M?.565:1.07),o0&&(r=q(r,-1.33,1.33)),f.x=L.clientX,f.y=L.clientY,l=performance.now()+3100},u.onlostpointercapture=u.onpointercancel=u.onpointerup=()=>{f=null};function Wn(L){h.control(L)||((L==="ArrowLeft"||L==="KeyA")&&pe(-1),(L==="ArrowRight"||L==="KeyD")&&pe(1),(L==="Escape"||L==="KeyG")&&q0(!1),L==="KeyH"&&J(!M),L==="Enter"&&q0(!0))}function Ge(L,o0,c0){if(!a||i0("showroom").hidden||h.reviewing)return;o0=h.tick(o0),!f&&c0&&L-l>2e3&&!M&&!x&&(r+=o0*.118);let g0=u.getBoundingClientRect(),_0=g0.width/g0.height,{camera:U,turntable:xt,shadow:ue}=a;U.aspect=_0;let v0=!M&&x===5;if(a.scene.userData.occupant=v0,v0&&!d&&(d=gs(xt.children[0],i,n(),z,m)),!M&&d&&d(v0,o0,S,c0),M){let D0=[3.67,1.589,.884,1.143,1.204][B],Y0=[C===4?.975:.5,.405,.184,.152,.074][B],Fe=[C===3?1.35:1.19,.48,.208,.147,.061][B],Wo=C===3?1.052:.877;if(!B&&g0.height<480){let Qt=Math.min(.29,65/g0.height),vt=.072,de=C===3?2.24:1.86;Fe=Math.max(Fe,de/(2*(1-Qt-vt))),Wo=de*.5+Math.max(Fe,Y0/_0)*(vt-Qt)}U.fov=2*Math.atan(Math.max(Fe,Y0/_0)/D0)*180/Math.PI,A+=o0;let he=null;if(C===3){let Qt=A,vt=(Qt%2.12-.618)*60,de=Math.floor(Qt/2.12)%2?1:-1;he={jump:vt<0||vt>Ss?null:{...Ps(vt),lead:de}}}if(M&&(P.root.position.x=0),C===4){let Qt=A,vt=(Qt%1.337-.318)*60,de=Math.floor(Qt/1.337)%2?1:-1;he={dodge:vt>0&&vt<ds?ms(vt,de):null};let En=q((vt-4)/22,0,1);P.root.position.x=(En*En*(3-2*En)-.5)*.56*de}let kt=T===3?Tn(A):null;kt&&($(kt),he={...he,voice:kt}),P.update(o0,[0,2.35,6.35,5.33,0][C],0,S,kt?.expression??[0,-1,1][T],kt?.gaze??[0,.45,-.36][T],kt?.jaw??0,0,he),xt.rotation.y=r,B>=2?(g.set(0,B===4?-.003:-.012,B===4?-.081:B===3?-.023:-.016),P.head.localToWorld(g)):B===1?(g.set(0,.397,-.024),P.body.localToWorld(g)):g.set(0,Wo,0),U.position.copy(g),U.position.z+=D0*Math.cos(c),U.position.y+=D0*Math.sin(c),U.lookAt(g)}else if(v0)y.set(ys(i),i===1?1.235:i===2?1.012:1.044,.017).applyAxisAngle(w,r),U.position.copy(y),U.position.z+=2.43*Math.cos(c),U.position.y+=2.43*Math.sin(c),U.fov=Math.atan(Math.max(.31,.398/_0)/2.43)*360/Math.PI,U.lookAt(y);else if(x===3)U.fov=q(Math.atan(1.228/_0)*360/Math.PI,62,94),U.position.set(-.071,i===1?1.368:i===2?1.121:1.17,.303),U.rotation.set(-c,-r,0,"YXZ");else if(x){let D0=$n[i],Y0=x===2,Fe=x===1,Wo=Y0?.636:1.19,he=Y0?.798:1.768,kt=Y0?1.86:5.491;y.set(Y0?-D0.frontTrack:0,Y0?D0.radius+.056:i===1?.834:.646,Y0?D0.front:Fe?-1.131:1.212).applyAxisAngle(w,r),U.position.copy(y),U.position.z+=kt*Math.cos(c),U.position.y+=kt*Math.sin(c),U.fov=Math.atan(Math.max(Wo,he/_0)/kt)*360/Math.PI,U.lookAt(y)}else{let D0=Math.min(7.15,4.42/Math.max(.001,Math.sin(c)));U.fov=Math.max(31,2*Math.atan((Dt[i].length*.5+.84)/(_0*D0))*180/Math.PI,2*Math.atan((1.57+Math.sin(c)*1.36)/D0)*180/Math.PI),U.position.set(0,.78+Math.sin(c)*D0,Math.cos(c)*D0),U.lookAt(0,i===1?.88:.74,0)}let bt=M&&(B>=1||z);if(a.shell.visible=!bt,a.sweep.visible=bt,a.shadow.visible=!bt||M&&B===0,bt){let D0=B===0?5.6:4,Y0=Math.tan(Math.PI*U.fov/360)*D0;a.sweep.quaternion.copy(U.quaternion),a.sweep.position.copy(U.position).addScaledVector(U.getWorldDirection(new _),D0),a.sweep.scale.set(Y0*Math.max(1,_0)*1.001,Y0*1.001,1)}let[Lt,Ho,_n]=a.lamps;Lt.position.set(...M?[4.6,6.7,6.92]:[6,12,3]),Lt.intensity=M?2.06:2.43,Ho.position.set(...M?[-5,3,-3]:[-8,6,-4]),Ho.intensity=M?2.55:2.03,_n.intensity=M?2.07:1.24,U.updateProjectionMatrix(),xt.rotation.y=!M&&x===3?0:r,ue.rotation.set(-Math.PI/2,0,r,"YXZ"),t.setViewport(0,innerHeight-g0.bottom,g0.width,g0.height),t.info.reset(),t.render(a.scene,U),h.capture(t,a,g0,M?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][i])}return{enter:S0,command:Wn,draw:Ge,previewCharacter(L){M&&(S=!1,O(L==="ascent"),L==="gear"&&(C=1),L==="motion"&&(C=3,A=.914,h.control("KeyL"),h.control("KeyL")),L==="radio"&&(T=3),B=L==="eyes"?4:L==="haesol"||L==="motion"||L==="radio"?3:0,z||(r=Math.PI+(L==="gear"?.667:.193),c=.013),E())},get display(){return a?.turntable.children[0]},get inspecting(){return M?P:null},get open(){return!i0("showroom").hidden}}}var Bn=3.39,qr=6.98,W0=9.6,ae=2226,qe=2441,In=2486,Z0={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},It=t=>t==="station"?"shuttle":"station",Be=(t,e)=>({x:p0(t)-e,z:t,lane:-e}),ie=t=>p0(t.z)-t.x<W0?"station":"shuttle",Ea=t=>t&&t.index<3,qn=t=>t.echo.truck.z-t.z,qt=t=>-t.truck.lane;function Ua(t){let{index:e,perfect:o,retries:n,faults:s}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:s,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function Na(t,e=!1){let o=t.echo,n=j0[o.index],s=o.z??n?.start??1942;t.place(s,n?-5.76:-9.6,Math.PI+Tt(s));let a=s+83;Object.assign(o,{phase:n?"seek":"route",truck:{...Be(a,W0),v:12,a:Math.PI+Tt(a)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:s,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,Ka(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function Oa(t,e=null){let o=bs(e);t.newRun(),t.stage=7,t.echo={...o||xs(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,Na(t)}function Ie(t,e,o=1.85){t.message=e,t.flash=o}function Cn(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,Na(t,!0),Ie(o,e,2.5),Ua(t)}function Qa(t){let e=t.echo;return ne(e)||e.phase==="done"?null:e.phase==="home"?Be(In,Z0[e.both?It(e.primary):e.primary].lane):e.phase==="bonus"?Be(qe,Z0[It(e.primary)].lane):e.phase==="route"?Be(ae,Z0[ie(t)].lane):e.phase==="return"?Be(t.z+47,e.returnLane):e.phase==="pass"?Be(e.truck.z+11,W0+3.84*j0[e.index].side):Be(e.truck.z-21,qt(e))}function Za(t){let e=t.echo;return ne(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function jr(t){let e=t.echo;if(ne(e))return Ya(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&Ie(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function _c(t){let e=t.echo,o=q(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function Ya(t){let e=t.echo;e.phase="done",t.place(Ye,Jo,Math.PI+Tt(Ye)),e.rating=_c(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function Ec(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=W0+3.84*j0[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),ho(t,e.index===3?65:21),Ie(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...j0[e.index].line,6),Ua(t)}function Ir(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=p0(t.z)-t.x<W0?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,Ie(o,e,2.3),t.effect("miss")}function Uc(t,e){let o=p0(t.z)-t.x;if(e.phase==="route")t.z>=ae&&(e.primary=ie(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),Ie(e,Z0[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=qe)e.both=Math.abs(o-Z0[It(e.primary)].lane)<=2.33,e.phase="home",e.both&&(Ie(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=In){let n=q(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-p0(t.z),elapsed:0,duration:2*(Ye-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function Xa(t){let e=t.echo,o=e.arrival;if(o.elapsed+=K,t.sim.run(0,0,!0,!1,t.x-p0(t.z)),e.phase==="parking"){let n=q(o.elapsed/o.duration,0,1),s=1-(1-n)*(1-n),a=o.z0+(Ye-o.z0)*s,i=$a(s),p=o.lane+(Jo-o.lane)*i,r=(Jo-o.lane)*6*s*(1-s)/(Ye-o.z0);t.s.set([p0(a)+p,a,Math.PI+Tt(a)-Math.atan(r),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>qr?Ya(t):o.elapsed>Bn&&!o.replied&&(o.replied=!0,t.effect("radio"))}function Ka(t){let e=j0[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function $a(t){return t=q(t,0,1),t*t*(3-2*t)}function Do(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return W0;let n=Math.min((o.b-o.a)*.355,62);return W0+o.sign*3.84*$a(Math.min(e-o.a,o.b-e)/n)}function Nc(t,e,o,n){let s=e.truck,a=s.z-t.z,i=p0(t.z)-t.x-qt(e),p=e.phase==="return",r=p?Math.max(o.speed+8,t.s[3]+15):o.speed;!p&&a>91&&(r=Math.max(4,o.speed-(a-91)*.34)),p&&a>20&&(r=Math.max(o.speed,t.s[3]+(37-a)*.56)),p&&a<0&&Math.abs(i)<2.36&&(r=Math.min(r,Math.max(0,t.s[3]-(a+10)*1.6))),s.v+=q(r-s.v,-17*n,(p?13:6)*n);let c=s.x,f=s.z,l=s.a;s.z+=s.v*n,s.lane=-Do(e),s.x=p0(s.z)+s.lane;let h=(p0(s.z+.2)-Do(e,s.z+.2)-p0(s.z-.2)+Do(e,s.z-.2))/.4;s.a=Math.PI-Math.atan(h);let u=Math.hypot(s.z-f,s.x-c);s.travel=(s.travel||0)+u,s.steer=u>.012?q(Math.atan(3.469*G0(l,s.a)/u),-.48,.48):0,i=p0(t.z)-t.x+s.lane;let d=s.z-t.z,m=Math.abs(i);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let b=Math.sign(i)||1;t.s[0]=p0(t.z)+s.lane-b*2.18,t.lane=Cs(s.lane-b*3.84),e.contact||er(t,4.1)}else if(d<0)s.z=t.z-5.39,s.v=Math.min(s.v,Math.max(0,t.s[3]-.6)),s.x=p0(s.z)+s.lane;else{t.s[1]=s.z-5.39;let b=t.s[3];t.s[3]=Math.min(t.s[3],s.v-.5),e.contact||er(t,b-s.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function Ja(t,e){let o=t.echo;if(o.cruise=!1,!Ea(o))return e;let n=o.truck,s=n.z-t.z,a=Math.abs(p0(t.z)-t.x-W0);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(G0(t.a,Math.PI+Tt(t.z)))>.42)return e;let i=o.phase==="ready"||o.phase==="seek",p=s>0&&s<83,r=i&&p?n.v+(s-28)*.51:o.phase==="pass"&&a<2.12?n.v+Math.max(0,(s-11)*.66):o.phase==="return"?j0[o.index].speed+4:1/0;return t.s[3]>r&&t.s[3]>1?(t.s[3]=Math.max(1,r,t.s[3]-24*K),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function t1(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-K),e.age+=K,e.age<=K&&e.index===0&&!e.retries&&t.say(...j0[0].line,6),e.age<=K&&e.continued&&e.index>0&&!e.began&&t.say(...j0[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(p0(t.z)-t.x)>18||t.z<e.origin-138?e.off+=K:e.off=0,e.off>5.5)return Cn(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!Ea(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),Uc(t,e);return}let o=j0[e.index];Nc(t,e,o,K);let n=qn(t),s=p0(t.z)-t.x-W0;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return Cn(t,"신호 이탈  ·  이번 기록부터 다시");let a=Math.abs(s+W0-qt(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(G0(t.a,Math.PI+Tt(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,Ka(e));return}if(e.phase==="pass")return e.readTime+=K,s*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),s*o.side>2.1&&s*o.side<5.65&&Math.abs(n)<7&&(e.passed+=K),n<-6.3?e.passed>.21&&s*o.side>1.86?Ec(t):Ir(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?Ir(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return Ir(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-K),t.z<o.open){e.lean&&Math.abs(W0-qt(e))>3.2&&a&&(e.tracking+=K,e.tracking>=1.325&&!e.cached&&(e.cached=.86,ho(t,14),t.effect("pickup"),Ie(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),a?e.hold=Math.min(1,e.hold+K/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-K*.78),e.hold===1?(e.openTime+=K,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&jr(t)):e.hold<.63&&(e.phase="seek")}var Lr={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},Oc=Object.fromEntries(Object.entries(Lr).map(([t,e])=>[t,Ao(e[1][1],qr-Bn-.16)])),Dr=t=>t.both?"dual":t.primary;function e1(t){if(!t.arrival.replied)return null;let e=So(Oc[Dr(t)],t.arrival.elapsed-Bn);return e.drive?e:null}var Gr=t=>document.getElementById(t),o1=(t,e,o)=>{let n=q((t-e)/(o-e),0,1);return n*n*(3-2*n)},Fr=Math.max(.048,Bs(zt.x,zt.z));function Qc(t){let e=t.echo,o=t.stage===7&&ne(e);if(document.body.classList.toggle("last-call",o),Gr("callStrip").hidden=!o,!o)return;let n=e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:Lr[Dr(e)][e.arrival.replied?1:0];for(let[s,a]of["callWho","callWords"].entries())Gr(a).textContent!==n[s]&&(Gr(a).textContent=n[s])}function Zc(t,e,o){let n=e.echo,s=n.arrival.elapsed,{ease:a,end:i,active:p,pitch:r,yaw:c,lean:f}=Va(s),l=n.both?.98:n.primary==="shuttle"?.42:.6,h=.65-.98*a+.54*i;t.root.visible=!0,t.root.position.set(zt.x,Fr,zt.z),t.root.rotation.y=-Math.PI-.24,t.update(o,0,0,e.helmet!==!1,(-.45+(l+.45)*a)*(1-.36*i),h,0,0,{voice:e1(n)});let{body:u,head:d,sides:m}=t;u.rotation.set(.012*Math.sin(s*2.65),-.212+.251*a,-.016),d.rotation.set(r,c,f),t.listen(e.helmet!==!1,p),m[0].elbow.rotation.x=.255+.172*p}function Yc(t,e,o){let n=e.echo,s=n.arrival,a=t.aspect,i=a<.99;if(n.phase==="parking"){let u=o?o1(s.elapsed/s.duration,.01,.97):.5,d=i?1.36:1;t.position.set(e.x+(2.52+2.84*u)*d,2.41+u*1.84,e.z-(6.2+1.87*u)*d),t.lookAt(e.x,.91+u*1.82,e.z+1.16+u*4.09),t.fov=i?63:51;return}let p=s.elapsed,r=o?o1(p,0,6.42):.5,c=1.59-.416*r,f=.772-.413*r;t.position.set(zt.x-c*Math.sin(f),1.673+Fr+.052*(1-r),zt.z+c*Math.cos(f));let l=zt.x+(i?.018:.173)*(1-.57*r);t.lookAt(l,1.429+Fr+.12*r,zt.z-.044);let h=(.475-.179*r)*(i?1.52:1);t.fov=360/Math.PI*Math.atan(h/c)}var b0={x:137,z:2462,finish:269},Mt=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:b0.x+14+12*e,z:b0.z+Ze*t,lane:t,jump:t===null})),Vr=7.06;function Rr(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:b0.finish+7,z:b0.z+2.7,a:Math.PI/2},t.s.set([b0.x,b0.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function n1(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function r1(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function s1(t){let e=t.paper;if(e.phase==="ready")return r1(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return Rr(t);if(e.phase==="sent")return a1(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function a1(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===Mt.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function i1(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),s=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&r1(t),o.phase==="choice"&&s&&(o.choice=n),o.phase!=="run")return{};s&&(o.target=q(o.target+n,-1,1));let a=Mt[o.index],i=e.gas<0,p=a?.x-t.x,r=!!(e.boost||e.brake);r&&!o.held&&(o.queued=10),o.held=r;let c=i?3.86:6.35,f=Math.max(3.86,t.s[3])*.5;o.queued>0&&a?.jump&&p>f&&p<=Vr+.26&&(o.queued=60);let l=!1,h=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!a?.jump||p<=f||p>Vr+.26)&&(l=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let u=b0.z+o.target*Ze-t.z;Math.abs(u)>.9&&(h=Math.sign(u))}}return o.queued>0&&o.queued--,{gas:c/6.35,brake:!0,guided:!0,dodge:h,boost:l}}function c1(t){let e=t.paper;if(e.blink>0&&(e.blink-=K),e.phase==="sent"){let n=e.elapsed;e.elapsed+=K,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&a1(t);return}if(e.phase!=="run")return;t.time+=K;let o=Mt[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),s=t.jump?.height||0,a=o.jump?s>=.105:n<=.81,i=a&&(o.jump?s>.37:n<.18);a?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),i&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<b0.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function l1(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function f1(t,e){let o=t.paper,n=i=>({code:"KeyE",msg:e?i:"E　"+i});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let s=Mt[o.index];if(!s)return null;if(s.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let i=s.x-t.x<=Vr;return{code:i?e?"KeyE":"ShiftLeft":void 0,msg:i?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:i}}let a=s.lane-o.target;return a?{code:a<0?"KeyA":"KeyD",msg:(a<0?"← 왼쪽":"오른쪽 →")+(Math.abs(a)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function Xc(){let t=new n0,e=[],o=[];function n(s,a,i,p){e.push(...s,...a,...i);for(let r=0;r<3;r++)o.push(...p)}for(let s of[-1,1]){let a=[.72,.043,0],i=[-.46,-.164,0],p=[-.43,.033,s*.12],r=[-.571,.144,s*.609],c=[-.26,.147,s*.458],f=[-.59,.208,s*.59];n(a,i,p,[.08,.35,.69]),n(a,p,r,s<0?[.92,1,1]:[.53,.93,1]),n(c,r,f,[.115,.61,.84]),n(a,[-.45,.035,s*.154],[-.44,.051,s*.204],[.21,.61,.82]),n(a,[.1,.057,s*.109],[.145,.078,s*.239],[.25,.88,1])}return t.setAttribute("position",new H(e,3)),t.setAttribute("color",new H(o,3)),t}function Kc(){let t={state:{value:new K0},path:{value:new K0}},e=new F0({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:on,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${b0.x}.,${b0.z}.);
      float d=p.x-state.x;
      float y=abs(p.y);
      float t=state.y;
      vec3 blue=vec3(.116,.84,1.);
      vec3 yellow=vec3(1.,.697,.1);
      float boundary=stroke(y-2.66,.031);
      float grid=stroke(y-.89,.014)*step(.41,fract(p.x*.41));
      float dots=stroke(y-2.54,.055)*step(.74,fract(.245*p.x-.86*t));
      float end=stroke(p.x-132.,.164)+stroke(p.x-132.32,.031);
      float amount=boundary*.66+dots*.85+grid*.37+end;
      vec3 col=blue;
      if(state.z>0.){
        float lane=abs(p.y-path.x);
        float arrow=stroke(fract((d+lane*.91+.019*t)*.44)-.5,.05)*(1.-smoothstep(.34,.41,lane));
        float stripeArea=(1.-smoothstep(.783,.89,lane))*step(-9.44,d)*step(d,.78);
        float ring=stroke(length(vec2(d,lane))-.73,.038);
        float label=state.w<.5 ? (ring+stripeArea*(.085+.59*arrow)) :
          (stroke(d,.102)+stroke(d+.29,.023)+step(-6.15,d)*step(d,.0)*(.114+.53*stroke(fract((d+y*.29)*.51)-.5,.058)));
        if(state.w>.5&&label>0.)col=yellow;
        amount+=label;
      }
      amount*=1.-smoothstep(19.,59.,P.x-path.y);
      gl_FragColor=vec4(col,clamp(amount,.0,.98));
      #include <colorspace_fragment>
    }`}),o=new Q(new u0(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(b0.x+65,.047,b0.z),o}function $c(t){let e=new t0,o=new yt(Xc(),new r0({vertexColors:!0,side:X}),34),n=new yt(new me(.874,.028,5,34),new r0,12),s=new yt(new rt,new r0,26),a=Kc(),i=new Ve,p=new m0(7796479),r=new m0(16761420),c=new m0(12253695),f=new m0(7641276),l=[o,n,s];for(let u of l)u.frustumCulled=!1;e.add(...l,a),t.add(e);function h(u,d,m,b,x,v,y,g,w=0,k=0,M=0){let P=u.count++;i.position.set(m,b,x),i.scale.set(v,y,g),i.rotation.set(w,k,M,"YXZ"),i.updateMatrix(),u.setMatrixAt(P,i.matrix),u.setColorAt(P,d)}return(u,d,m)=>{if(e.visible=u.stage===8,!e.visible)return;let b=u.paper,x=Mt[b.index],v=a.material.uniforms;m||(d=0),v.state.value.set((x?.x||b0.x)-b0.x,d,+!!x,+!!x?.jump),v.path.value.set((x?.lane||0)*Ze,u.x,0,0),a.visible=b.phase!=="sent"&&b.phase!=="choice";for(let y of l)y.count=0;for(let y=b.index;y<Math.min(b.index+3,Mt.length);y++){let g=Mt[y],w=y===b.index,k=w?1:.67,M=1.15+.1*Math.sin(2.66*d+y);if(g.jump){for(let P of[-1,1])h(s,r,g.x,.47,b0.z+P*2.68,.085,.94,.085),h(s,c,g.x,.925,b0.z+P*2.68,.134,.08,.134);h(s,r,g.x,.185,b0.z,.039,.032,5.34);for(let P of[-1,0,1])h(o,w?r:f,g.x,1.45+.11*Math.sin(3*d+P),b0.z+P*Ze,.62,.62,.62,.123*P,2.44,.153)}else h(n,w?p:f,g.x,1.118,g.z,k,k,k,0,Math.PI/2),h(o,w?c:f,g.x,M,g.z,k*.91,k*.91,k*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(b.blink>0&&m&&b.mask&1<<b.index-1){let y=.74-b.blink,g=Mt[b.index-1];for(let w=0;w<14;w++){let k=w*2.39,M=(1-y/.74)*(.08+.035*(w%3)),P=g.x+y*(u.s[3]*.91+Math.cos(k)*2.6),S=.96+y*(2.74+Math.sin(k*1.57)*1.86)-4.905*y*y,z=(g.jump?u.z:g.z)+Math.sin(k)*(.49+y*2.72);h(o,w%3===1?r:c,P,Math.max(.06,S),z,M,M,M,y*6.15+k,y*4.5+k,k)}}if(b.phase==="run"||b.phase==="ready"){for(let y of[-1,1])h(s,p,b0.finish,1.7,b0.z+y*2.74,.092,3.4,.092);h(s,c,b0.finish,3.38,b0.z,.093,.084,5.56)}else if(b.phase!=="miss"){let y=b.phase==="sent"?b.elapsed:0;for(let g=0;g<b.hits;g++){let w=g*.876+d*.349,k=Math.max(0,y-g*.092),M=Math.sin(w)*(1.7+.15*g)-k*3.39,P=.52*Math.cos(w*1.84)+k*1.59,S=Math.cos(w)*(1.8+.104*g)+b.choice*k*.72,z=g===0?.664:.315;h(o,g%3===0?r:c,u.x+M,2.7+P,u.z+S,z,z,z,.21*Math.sin(w),k>0?Math.PI+.11*b.choice:w+Math.PI*.5,-.214)}}for(let y of l)y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}}function Jc(t,e,o,n){let s=e.paper;if(s.phase==="choice"||s.phase==="sent"||s.phase==="miss"){let p=n?q(s.elapsed*.184,0,1):0,r=o?4.35:3.515;t.position.set(e.x+r,1.47+p*.61,e.z+r*(.55-.32*p)),t.lookAt(e.x-1.5*p,1.462+1.92*p,e.z+.275*p*s.choice);return}let a=n?(e.jump?.height||0)*.34:0,i=e.z-b0.z;t.position.set(e.x-(o?6.16:4.94),3.19+a,b0.z+i*.485),t.lookAt(e.x+3.54,1.01+a,b0.z+i*.206)}var ce=7041416,co=11846367,N0=1119270,tl=1250596,p1=1586256,io=7355076,jn=12024319,u1=13945831,Hr=5765887;function _r(t,e){let o=[];function n(s,a,i,p,r,c,f,l=0,h=0,u=0,d){let m=d||new rt;m.scale(r,c,f),m.rotateX(l),m.rotateY(h),m.rotateZ(u),m.translate(a,i,p);let b=m,x=new m0(s),v=b.attributes.position.count,y=new Float32Array(v*3);for(let g=0;g<v;g++)x.toArray(y,g*3);b.setAttribute("color",new R0(y,3)),o.push(b)}return n.round=(s,a,i,p,r,c,f,l=.062)=>n(s,a,i,p,1,1,1,0,0,0,ws(r,c,f,l)),n.finish=()=>{let s=Ms(o),a=new Q(s,e);t.add(a);for(let i of o)i.dispose();return o.length=0,a},n}function Wr(t,e,o,n,s,a,i,p=0){let r=new Q(new u0(s,a),new r0({map:i}));r.position.set(e,o,n),r.rotation.y=p,t.add(r)}function h1(t=!1){return B0(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let s=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+s,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+s,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+s,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function el(t){let e=new t0,o=_r(e,t),n=(s,a,i,p)=>o(p,s,0,0,1,1,1,0,0,Math.PI/2,new X0(i,i,a,32));n(0,.312,.427,tl),n(.158,.012,.338,3224392),n(.166,.025,.293,co),n(.18,.01,.23,N0),n(.196,.025,.139,ce),n(.215,.015,.076,jn);for(let s=0;s<8;s++){let a=s*Math.PI/4;o(co,.188,.205*Math.cos(a),.205*Math.sin(a),.03,.164,.064,a),o(N0,.223,.104*Math.cos(a),.104*Math.sin(a),.014,.034,.031,a)}return o.finish(),e}function d1(t){let e=new t0;t.add(e);let o=new No({vertexColors:!0,metalness:.3,roughness:.49}),n=new r0({vertexColors:!0}),s=_r(e,o),a=_r(e,n);s(N0,0,.49,0,1.86,.29,5.25),s.round(io,0,.948,-1.74,2.095,.836,1.99,.145),s.round(ce,0,.546,-2.669,2.12,.268,.216),s(N0,0,.885,-2.74,1.48,.215,.038),s.round(p1,0,1.667,-1.547,1.991,.968,1.493),s(p1,0,1.67,-2.36,1.897,.956,.082,.391),s(N0,0,1.244,-2.582,1.928,.109,.108,.391),s.round(io,0,2.18,-1.473,2.088,.18,1.613,.077),s.round(u1,0,2.299,-1.11,1.26,.136,.675),a(Hr,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)s(ce,m*.16,.86,-2.766,.022,.123,.042);s.round(N0,0,.872,1,2.148,.26,3.464),s.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),s.round(io,0,2.332,.995,2.154,.19,3.414),s(N0,0,2.43,1,1.81,.05,2.83),a(jn,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let b=-.315+m*.219;s(ce,0,2.465,b,1.617,.052,.036)}for(let m of[-1,1]){s(io,m*1.004,1.683,-.879,.085,1,.188),s(io,m*.96,1.707,-2.345,.085,.961,.101,.391),s(io,m*1.011,1.242,-1.558,.089,.094,1.662),s(N0,m*1.049,1.149,-1.225,.04,.065,.22),s(N0,m*1.09,1.63,-2.012,.22,.062,.063),s.round(N0,m*1.201,1.65,-2.01,.094,.32,.155,.039),s(co,m*1.198,1.665,-1.936,.08,.235,.016),a(13236223,m*.795,1.039,-2.716,.36,.142,.062),a(Hr,m*.53,1.061,-2.748,.25,.053,.027),s(ce,m*1.058,.501,-.037,.086,.207,2.128);for(let b=0;b<4;b++){let x=-.277+b*.825;s.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),s(N0,m*1.111,1.62,x,.042,.842,.607);for(let v=0;v<4;v++)s(8744620,m*1.129,1.339+v*.18,x,.049,.118,.482),a(v===3?jn:Hr,m*1.154,1.335+v*.18,x-.018,.008,.044,.395);s(ce,m*1.124,1.624,x+.336,.099,1.206,.069)}s(u1,m*1.083,2.26,.993,.065,.083,3.416),s(N0,m*.886,1.636,2.667,.26,1.156,.072),a(16724303,m*.895,1.708,2.718,.096,.912,.045),s(ce,m*.694,1.577,2.7,.061,1.17,.07);for(let b=0;b<3;b++)s(co,m*.714,1.125+b*.464,2.744,.102,.075,.033);for(let b=0;b<6;b++)a(16731509,m*(.48+b*.087),.801,2.757,.062,.097,.044);for(let b of[-1.755,1.714])for(let x=0;x<9;x++){let v=-.445+1.135*(x/8);s(N0,m*1.008,.43+.497*Math.cos(v),b+.51*Math.sin(v),.221,.085,.092,v)}}s.round(N0,0,.577,2.718,2.16,.252,.181),s(co,0,.541,2.815,1.975,.074,.021),s(N0,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)s(ce,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)s(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])s(N0,m*.853,2.492,2.36,.138,.127,.141),s(co,m*.853,2.723,2.36,.034,.418,.034),a(jn,m*.853,2.926,2.36,.054,.066,.054);s.finish(),a.finish();let i=h1(!0);for(let m of[-1,1])Wr(e,m*1.166,1.623,.554,1.113,.371,i,m*Math.PI*.5);Wr(e,0,1.772,2.749,1.186,.396,h1());let p=B0(512,128,(m,b,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,b,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});Wr(e,0,.761,2.821,.628,.157,p);let r=[],c=el(o);for(let m of[-1,1])for(let b of[-1.755,1.714]){let x=new t0,v=c.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,b),x.add(v),r.push({w:v,sign:m,wrapper:x,front:b<0}),e.add(x)}let f=new Zo({map:Ke(),color:12545535,opacity:.7,blending:_o,depthWrite:!1}),l=new Qo(f);l.scale.set(4,2.05,1),l.position.set(0,2.37,2.79),e.add(l);let h=new Q(new u0(4.55,9.45),new r0({map:Ke(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,e.add(h);let u=new r0({color:7666943}),d=new Q(new rt(1.158,.097,.078),u);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,b,x,v){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:y,sign:g,wrapper:w,front:k}of r)y.rotation.x=-g*(m.travel??m.z)/.425,k&&(w.rotation.y=(g===1?0:Math.PI)-(m.steer||0));u.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),f.color.copy(u.color),f.opacity=v?.58+Math.sin(b*8)*.27:.62,d.scale.x=.87+(v?.13*Math.sin(b*4):0)}}}var Er=6352383,m1=15249919,ol=16761686,b1=13303634,Nr=new u0;function Ur(t,e,o,n,s,a,i){let p=new Q(Nr,new r0({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return p.rotation.x=-Math.PI/2,p.position.set(n,.088,s),p.scale.set(a,i,1),t.add(p),p}function Go(t,e,o,n,s,a,i,p){let r=new Q(new rt(a,i,p),e);return r.position.set(o,n,s),t.add(r),r}function nl(){return B0(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[s,a]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(s,"rgba(255,255,255,"+a+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let s=0;s<10;s++){let a=s*102+35;t.fillStyle="#ffffffec",t.fillRect(3,a-32,9,86),t.fillRect(244,a-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,a+35),t.lineTo(128,a-12),t.lineTo(197,a+35),t.stroke()}})}function x1(t,e,o,n){let s=Z0[o],a=o==="station"?Er:ol,i=new t0;i.position.set(p0(e)-s.lane,0,e),i.rotation.y=-Math.PI-Tt(e),t.add(i);let p=new No({color:2434115,metalness:.4,roughness:.36}),r=new r0({color:a}),c=Ur(i,n,a,0,7.6,3.43,16.7);for(let u of[-1,1])Go(i,p,1.82*u,2.25,0,.168,4.53,.181),Go(i,r,1.82*u,2.25,.099,.096,4.34,.033),Go(i,r,1.37*u,3.51,.123,.8,.077,.043);Go(i,p,0,4.26,0,3.81,1.34,.19),Go(i,r,0,.12,0,3.712,.032,.27);let f=B0(768,256,(u,d,m)=>{u.fillStyle="#131731",u.fillRect(0,0,d,m),u.fillStyle=o==="station"?"#5aecff":"#ffc951",u.fillRect(0,0,d,14),u.fillRect(0,m-14,d,14),u.font="800 48px Pretendard, sans-serif",u.textAlign="center",u.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),u.font="900 126px Pretendard, sans-serif",u.fillStyle="#fff",u.fillText(s.name,384,207)}),l=new Q(Nr,new r0({map:f}));l.scale.set(3.67,1.23,1),l.position.set(0,4.26,.119),i.add(l);let h=new Qo(new Zo({map:Ke(),color:a,transparent:!0,opacity:.69,depthWrite:!1,blending:_o}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),i.add(h),{group:i,show(u,d){i.visible=u,c.material.opacity=d?.89:.36,h.visible=d,r.color.set(a).multiplyScalar(d?1:.43)}}}function rl(t){let e=new t0;t.add(e);let o=B0(256,192,(s,a,i)=>{s.fillStyle="#18223b",s.beginPath(),s.roundRect(5,5,246,182,24),s.fill(),s.strokeStyle="#fff",s.lineWidth=7,s.stroke(),s.lineWidth=22,s.lineJoin="round";for(let p of[40,118])s.beginPath(),s.moveTo(p,36),s.lineTo(p+69,96),s.lineTo(p,156),s.stroke()}),n=new Q(Nr,new r0({color:b1,map:o,transparent:!0,depthWrite:!1,side:X}));return e.add(n),n.position.set(0,2.984,1.81),(s,a,i)=>{e.visible=a,a&&(n.scale.set(s*1.6,1.2,1),n.position.x=s*(.78+i*.112))}}function sl(t){let e=new t0;t.add(e);let o=d1(e),n=rl(o.root),s=nl(),a=Ur(e,s,Er,0,0,3.34,39.2);a.rotation.order="YXZ";let i=Ur(e,Ke(),m1,0,0,6.71,7.32),p={};for(let c of Object.keys(Z0))p[c]=[x1(e,ae,c,s),x1(e,qe,c,s)];let r;return(c,f,l,h)=>{let u=c.echo;if(e.visible=c.stage===7,!e.visible)return;let d=u.index<3,m=u.truck,b=u.phase==="return";if(o.root.visible=d,a.visible=d&&!b,i.visible=d,d){o.update(h||m,f,u.phase,l);let x=u.phase==="pass",v=j0[u.index].side,y=x?b1:u.phase==="ready"?15925106:u.cached?m1:Er,g=l?Math.sin(6*f):.43;n(v,x,g);let w=m.z-(x?9:31.6),k=x?W0+3.84*v:qt(u);a.position.set(p0(w)-k,.086,w),a.rotation.y=-Math.PI-Tt(w),a.scale.y=x?36:39.2,a.material.color.set(y),a.material.opacity=.69+.105*g,i.position.set(m.x,.091,m.z-2.2),i.material.color.set(y),i.material.opacity=.8+.17*g}r=u.primary??ie(c);for(let x of Object.keys(Z0))p[x][0].show(!d&&Math.abs(c.z-ae)<405&&c.z<ae+13,x===r),p[x][1].show(u.perfect>=2&&!!u.primary&&x===It(u.primary)&&c.z<qe+13,!0)}}var le=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),Dn=(t,e)=>{t.place(e.z,e.x-p0(e.z),e.a),t.s[0]=e.x},al=t=>t.leg?"219번 정류장":"달빛 사진관";var je=t=>t>0?"우회전":"좌회전";function Or(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...Qn,a:.04,v:0,pose:"sit"},next:E0[0].required[0]};let e=t.rescue;t.charge=60,Dn(t,E0[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function il(t,e){let o=t.rescue,n=E0[o.leg].sample(e);Dn(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=E0[o.leg].required[o.index]}function Gn(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,at(e)){let o=E0[e.leg].required[e.index-1];il(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],Dn(t,E0[0].end),o?(v1(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,Qn)}}function v1(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,s=t.z-Math.sin(o)*1.75;Qe(n,s,.42)&&(n=t.x+Math.cos(o)*1.75,s=t.z+Math.sin(o)*1.75),t.s.set([n,s,le({x:n,z:s},lt[0]),0,0]),t.resetCamera=!0,tr(t),t.effect("door")}function Ln(t,e,o,n){let s=Math.min(n,Math.hypot(e-t.x,o-t.z)/K),a=Math.atan2(e-t.x,t.z-o);t.a+=q(G0(t.a,a),-K*10,K*10);let i=t.x+Math.sin(a)*s*K,p=t.z-Math.cos(a)*s*K,r=t.x,c=t.z;Qe(i,p,.205)?Qe(i,t.z,.205)?Qe(t.x,p,.205)||(t.z=p):t.x=i:(t.x=i,t.z=p),t.v=Math.hypot(t.x-r,t.z-c)/K}function y1(t,e){let o=Math.ceil(x0(t,e)/.157);for(let n=1;n<o;n++){let s=n/o;if(Qe(t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s,.21))return!1}return!0}function cl(t,e){let o=t.at(-1);if(o&&x0(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let s=t.at(-2);if(x0(s,e)<4.6&&y1(s,n)){t[t.length-1]=n;return}}t.push(n)}function g1(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(at(e)){t.speed<6&&e.manual?(Gn(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){v1(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&x0(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=le(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(x0(t,t.car)<4.8&&x0(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,tr(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=E0[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=Fn(t);n&&(e.footAssist=!0,t.s[2]=le(t,n),t.resetCamera=!0)}function Fn(t){let e=t.rescue;if(e.phase==="reunion")return null;if(at(e)){let o=E0[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?lt[e.trail]:t.car:t:t.walk?e.trail<lt.length-1?lt[e.trail]:e.dog:lt[0]}function lo(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":at(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?x0(t,t.car)<4.8&&x0(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":x0(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function ll(t,e){let o=t.rescue,n=Fn(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=q(G0(t.a,le(t,n)),-K*4.5,K*4.5),n===t.car&&x0(t,t.car)<3.33||n===o.dog&&x0(t,o.dog)<1.88)?{...e,gas:0}:e)}function fl(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=x0(o,t);if(o.v=0,e.phase==="trail")e.trail<lt.length-1&&x0(t,lt[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-K),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",Ln(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=G0(o.a,le(o,t))*K*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=K,o.a+=G0(o.a,le(o,t))*K*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&Ln(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=le(t,lt[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&x0(t,lt[e.trail])<1.23&&e.trail--;let s=e.breadcrumbs;if(cl(s,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";s.length>1&&x0(o,s[0])<.58&&(x0(o,s[0])<.055||y1(o,s[1]));)s.shift();let a=s[0]||t;Ln(o,a.x,a.z,e.called?6.25:q(n*2.4,2,4.88))}else o.pose="sit",o.a+=G0(o.a,le(o,t))*K*4.3;e.waited&&e.called&&n>3&&x0(o,s[0]||o)>.7&&o.v<.1&&e.returns++}}function w1(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!at(o))return ll(t,e);let n=E0[o.leg],s=n.required[o.index],a=n.nearest(t,o.u),i=s?s.enter-o.u:1/0,p=e.gas||0,r=e.turn||0,c=x0(t,a),f=r!==0&&o.lastTap!==r;if(r?o.holding+=K:o.holding=0,o.lastTap=r,pl(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(c<1.65&&!r&&t.steeringAssist&&p>=0&&Math.abs(G0(t.a,a.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;f&&s&&!o.locked&&i<=55?r===s.direction?(o.locked=!0,o.precision=i>6&&i<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+je(s.direction)),t.effect("miss")):f&&i>55&&s&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let l=t.s[3];e.brake&&s&&i<40&&i>=-1&&(o.braked=!0);let h=n.length-o.u,u=o.leg&&o.index===n.required.length,d=u?43:23;if(s){let w=o.locked?Math.max(4.25,Math.min(7.65,(s.exit-s.enter)*.53)):0;i>0?d=Math.min(d,Math.sqrt(w**2+19*Math.max(i-(o.locked?0:1.5),0))):d=Math.min(d,w),!o.locked&&i<2.25&&l<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify(je(s.direction)+" 방향을 짧게 누르세요"))}h<94&&(d=Math.min(d,Math.sqrt(Math.max(0,h)*20)+.21)),(!u||h<95)&&(l>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),b=(a.x-t.x)*Math.cos(a.a)+(a.z-t.z)*Math.sin(a.a),x=q(b*.49,-.4,.4),v=G0(t.a,m.a+x),y=Math.min(2.68,Math.max(0,t.s[3])*.52),g=q(v*10.2,-y,y);return t.s[2]+=g*K,t.s[4]=0,t.lane=null,o.visualTurn=q(g/1.58,-1,1),o.leg&&e.boost&&u&&t.charge>=40&&h>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:p,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&u&&h>112}}function pl(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function M1(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=K;let i=e.dog;x0(i,st)>1.05?Ln(i,st.x,st.z,Math.min(4.6,e.reunion*4.55)):(i.v=0,i.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!at(e)){fl(t);return}let o=E0[e.leg],n=o.required[e.index],s=o.nearest(t,e.u);if(x0(t,s)>6.5){e.offTime+=K,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=s.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let i=e.braked&&e.entrySpeed<31,p=(e.precision&&e.locked||i||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,p&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,ho(t,p?12:6),t.signal(p?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}x0(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,Dn(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function k1(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(at(e)){let n=E0[e.leg].required[e.index],s=n?.from||E0[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+s,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let a=n.enter-e.u,i=e.locked?je(n.direction)+" 준비 완료":a<=55?je(n.direction)+"  ·  "+n.name:al(e)+"으로",p=e.manual?"직접 조향":e.locked?"가속을 유지하세요":a<=55?a>6&&a<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(a)+"m 앞 "+je(n.direction);return["마지막 승객  ·  "+s,i,p]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":x0(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":lo(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+x0(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function T1(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function z1(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>E0[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;Or(t);let o=t.rescue,n=s=>Number.isFinite(s)?q(Math.floor(s),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=q(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,Gn(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var fo=13462564,A1=10110236,Ot=16771014,S1=16774111,Vn=2298395;function P1(t){let e=B0(96,96,n=>{let s=n.createRadialGradient(48,48,7,48,48,48);s.addColorStop(0,"#000412cc"),s.addColorStop(1,"#00041200"),n.fillStyle=s,n.fillRect(0,0,96,96)}),o=new Q(new u0(t,t),new r0({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function L0(t,e=0,o=0,n=0){let s=new t0;return s.position.set(e,o,n),t.add(s),s}function ul(){let t=new t0,e=L0(t,0,.878),o=L0(e),n=L0(o,0,.703,-.035),s=3821676,a=3612970,i=16759586,p=15116163,r=1910850,c=[],f=[];for(let x of[-1,1]){let v=L0(e,x*.095),y=L0(v,0,-.413),g=L0(y,0,-.39);f0(v,[0,.04,0],[0,-.41,0],.104,r),V(y,0,0,0,.099,.104,.103,r),f0(y,[0,0,0],[0,-.361,0],.086,r),I(g,0,.022,-.052,.177,.135,.311,a,.046),I(g,0,-.048,-.052,.182,.044,.327,1445401,.015),I(g,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[v,y,g])e0(w);c.push({thigh:v,knee:y,foot:g,s:x})}s0(o,new X0(.198,.274,.669,18),I0(s),0,.173).scale.z=.705,V(o,0,.469,0,.245,.146,.163,s);for(let x=0;x<4;x++)V(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])f0(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,r);V(n,0,.001,-.007,.157,.19,.16,p),V(n,0,.056,.057,.169,.167,.165,a),V(n,0,.023,.179,.114,.124,.135,a),V(n,-.046,.109,-.085,.137,.059,.086,a).rotation.z=.32,V(n,.097,.093,-.066,.083,.053,.086,a).rotation.z=-.7,V(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let v=L0(n,x*.058,.011,-.157);f.push(v),V(v,0,0,0,.017,.023,.011,Vn),V(v,-.004,.008,-.009,.005,.005,.004,16777201),V(n,x*.059,.049,-.146,.032,.008,.009,a).rotation.z=-x*.146,V(n,x*.092,-.029,-.135,.03,.013,.008,15371383),V(n,x*.143,.038,-.017,.042,.103,.088,a),V(n,x*.153,-.028,.014,.032,.046,.027,p),V(n,x*.166,-.054,.013,.011,.014,.011,i),f0(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),e0(v)}V(o,0,.552,-.03,.213,.076,.184,i),f0(o,[0,.522,-.159],[.106,.198,-.201],.049,i);for(let x=-1;x<=1;x++)f0(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let l=L0(o,.203,.469),h=L0(l,0,-.29);V(l,0,0,0,.103,.112,.109,s),f0(l,[0,0,0],[0,-.29,0],.085,s),V(h,0,0,0,.083,.091,.088,s),f0(h,[0,.005,0],[0,-.237,0],.074,s),f0(h,[0,-.176,0],[0,-.224,0],.079,2108486),V(h,0,-.278,0,.052,.084,.076,p),V(h,-.038,-.266,-.031,.037,.043,.037,p);for(let x=-1;x<=2;x++)V(h,0,-.341,x*.026-.014,.031,.065,.014,p);f0(o,[-.204,.483,0],[-.269,.256,-.027],.081,s),f0(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,s),V(o,-.263,.331,-.253,.067,.085,.062,p);let u=L0(o,-.263,.331,-.253);f0(u,[0,-.17,0],[0,1.105,0],.013,a),V(u,0,-.162,0,.022,.053,.023,12683313);let d=L0(u,0,.739,0),m=[i,16766788].map(x=>new l0({color:x,side:X}));for(let x=0;x<10;x++){let v=[];for(let w=0;w<4;w++){let k=w*.242,M=.315-w*w*.035;for(let P=0;P<=4;P++){let S=(x+P/4)*Math.PI/5;v.push(Math.cos(S)*k,M+Math.sin(P*Math.PI*.25)*.015*w,Math.sin(S)*k)}}let y=new n0;y.setAttribute("position",new H(v,3));let g=[];for(let w=0;w<3;w++)for(let k=0;k<4;k++){let M=w*5+k;g.push(M,M+1,M+5,M+1,M+6,M+5)}y.setIndex(g),y.computeVertexNormals(),s0(d,y,m[x%2]),f0(d,[0,.303,0],v.slice(45,48),.006,4336934)}let b=P1(1.44);b.position.y=.015,t.add(b);for(let x of[d,u,o,l,h,n])e0(x);return t.userData.greet=(x,v,y)=>{let g=Math.hypot(x.x-st.x,x.z-st.z),w=q((4.4-g)/3.36,0,1),k=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-st.x,st.z-x.z),e.position.y=.875-.372*k,o.rotation.x=-.075-.48*k+.013*Math.sin(v*3),n.rotation.x=-.15-.15*k+.056*Math.sin(v*4.1),n.rotation.z=.106*k;for(let M of f)M.scale.y=Math.max(.09,Math.min(1,Math.abs(v%2.4-.67)*11.2));l.rotation.x=.21+1.163*k+.068*k*Math.sin(y*7.6),l.rotation.z=.166-.451*k,h.rotation.x=.791-.448*k+.09*k*Math.sin(y*7.6),u.rotation.x=-o.rotation.x+.086,u.rotation.z=.092+.126*k+.029*Math.sin(y*1.79);for(let{thigh:M,knee:P,foot:S,s:z}of c){let C=z*.344*k+.048*z,T=e.position.y-.075,A=Math.acos(q((T*T+C*C-.413**2-.39**2)/(2*.413*.39),-1,1));M.rotation.x=Math.atan2(-C,T)+Math.atan2(.39*Math.sin(A),.413+.39*Math.cos(A)),P.rotation.x=-A,S.rotation.x=A-M.rotation.x}},t.position.set(st.x,.175,st.z),t.rotation.y=-st.a,t}function C1(t){let e=L0(t),o=L0(e,0,.333,.02),n=L0(o,0,0,-.153);V(o,0,0,.034,.155,.176,.32,fo),V(o,0,-.068,.025,.146,.12,.276,Ot),V(n,0,-.017,-.019,.168,.193,.17,Ot),V(o,0,.089,.026,.152,.119,.266,A1);let s=L0(n,0,.236,-.116);V(s,0,0,0,.204,.194,.197,fo),V(s,0,.067,-.087,.039,.13,.111,Ot),V(s,0,-.054,-.087,.195,.126,.139,S1),V(s,0,-.073,-.208,.106,.061,.087,Ot),V(s,0,-.037,-.274,.056,.035,.036,Vn),V(s,-.012,-.018,-.304,.014,.005,.004,16774900),V(s,0,-.112,-.206,.071,.045,.044,Vn);let a=V(s,0,-.146,-.222,.035,.038,.015,14906759);a.userData.keep=!0;let i=[];for(let m of[-1,1]){V(s,m*.077,.006,-.183,.032,.037,.024,Vn),V(s,m*.077-.007,.019,-.206,.009,.009,.006,16777215),V(s,m*.085,.064,-.175,.041,.019,.012,Ot).rotation.z=m*.2;let b=L0(s,m*.121,.102,.023);b.rotation.z=-m*.29,s0(b,new Nn(.106,.225,12),I0(A1),0,.061).scale.z=.67,s0(b,new Nn(.065,.172,12),I0(15835800),0,.051,-.027).scale.z=.64,i.push(b),e0(b)}let p=s0(n,new me(.149,.025,9,28),I0(16755712),0,.108,-.057);p.rotation.x=1.71;let r=s0(n,new X0(.04,.04,.014,16),y0(16768571),0,.068,-.208);r.rotation.x=Math.PI/2,V(n,0,.062,-.218,.015,.013,.004,8999706);let c=L0(o,0,.04,.27);f0(c,[0,0,0],[0,.139,.126],.061,fo),V(c,0,.129,.122,.067,.103,.088,fo),V(c,0,.197,.082,.073,.084,.121,Ot),V(c,0,.211,-.016,.069,.061,.084,Ot);let f=[];for(let m of[-1,1])for(let b of[-1,1]){let x=b<0,v=L0(e,m*.105,.344,x?-.144:.208);V(v,0,-.07,0,.069,.12,.078,x?Ot:fo);let y=L0(v,0,-.143,0);f0(y,[0,0,0],[0,-.143,0],.046,x?Ot:fo),V(y,0,-.153,-.022,.059,.058,.082,S1),f.push({leg:v,ankle:y,sign:m*b,front:x}),e0(v),e0(y)}e0(s),e0(n),e0(o),e0(c);let l=P1(1.13);l.scale.x=.74,l.position.y=.008,e.add(l);let h=ul();t.add(h);let u=0,d=1;return(m,b,x)=>{let v=m.stage===6?m.rescue:null,y=v?.dog;if(h.visible=!!v&&m.z<150&&Math.abs(m.x-st.x)<100&&v.leg===1,h.visible&&h.userData.greet(v.carried?m:y,b,v.reunion||0),e.visible=!!y&&!v.carried&&(m.walk||v.phase==="reunion"||v.phase==="trail"),!e.visible)return;let g=Math.abs(y.x-p0(y.z)),w=v.phase==="reunion"?q((g-15.95)/.48,0,1):0;e.position.set(y.x,.038+.14*w,y.z),e.rotation.y=-y.a;let k=Math.min(1,y.v/3.5);d+=((y.pose==="sit"?1:0)-d)*(1-Math.exp(-x*6)),u+=x*y.v*3.24,o.rotation.x=-.36*d+.037*k*Math.cos(u),o.position.y=.351-.061*d+.015*Math.sin(b*4)+.042*k*Math.abs(Math.cos(u)),n.position.y=.128*d,s.rotation.x=.34*d+.096+.063*Math.sin(b*4.2),s.rotation.z=Math.sin(b*2.6)*.055+(v.phase==="comfort"?.31:0),s.rotation.y=.097*Math.sin(b*1.73),a.scale.y=.036+.007*Math.sin(b*9),c.rotation.y=Math.sin(b*(v.buddy?16:10))*(v.buddy?.84:.47),c.rotation.x=-.23*d+.17*Math.cos(b*8);for(let M=0;M<2;M++)i[M].rotation.x=.16*Math.sin(b*3+M)+(v.hide>0?.78:0);for(let{leg:M,ankle:P,sign:S,front:z}of f){let C=z?0:d;M.position.y=.348-C*.172+k*.025*Math.abs(Math.cos(u)),M.rotation.x=.66*S*Math.sin(u)*k+.93*C,P.rotation.x=-.41*Math.max(0,S*Math.cos(u))*k-.73*C}}}var Fo=16766810,B1=8059647;function hl(){let t=new t0,e=3941177,o=y0(16769712),n=2049627,s=16759875;function a(i,p,r,c,f,l,h,u,d="#ffc641",m="#24172c"){let b=new r0({map:zs(i,p,d,m),side:X});s0(t,new u0(l,h),b,r,c,f).rotation.y=u}I(t,267.36,2.33,305.33,11.89,4.64,.43,n),I(t,267.38,1.83,305.58,11.5,2.82,.069,e),I(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),I(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let i=0;i<6;i++){let p=261.78+i*2.25;if(I(t,p,1.876,305.727,.127,3.04,.16,n),i<5){let r=B0(256,326,(c,f,l)=>{c.fillStyle="#fff0cb",c.fillRect(0,0,f,l),c.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][i],c.fillRect(12,12,f-24,l-81),c.fillStyle="#ffe7b5",c.beginPath(),c.arc(76+i*14,86,45,0,7),c.fill();for(let h=0;h<3;h++){c.fillStyle=["#784464","#34556b","#162f4a"][h],c.beginPath(),c.moveTo(12,258);for(let u=12;u<f-11;u++)c.lineTo(u,154+h*40+Math.sin(u*.035+i+h)*19);c.lineTo(f-12,258),c.fill()}c.font="bold 17px Arial",c.fillStyle="#3f4251",c.fillText("SEOUL    —    CUT  0"+(i+1),18,298)});s0(t,new u0(1.223,1.61),new r0({map:r}),p+1.12,1.84,305.793)}}I(t,267.45,3.81,305.714,11.63,1.21,.416,e),a("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),I(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),a("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),I(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let i=0;i<44;i++){let p=261.663+i*.266;I(t,p,3.099,306.108,.267,.043,.91,i%2?15851971:s).rotation.x=.138,I(t,p,3.01,306.56,.267,.15,.054,i%2?15851971:s)}for(let i=0;i<4;i++)I(t,262.6+i*3.05,2.98,306.02,1.47,.07,.132,o),en(t,262.6+i*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[i,p]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let r=p%2<.6?.6:.42;s0(t,new X0(.31,.233,r,10),new l0({color:10245699}),i,r/2,p);for(let c=0;c<8;c++){let f=c*2.4;V(t,i+Math.cos(f)*.19,r+.16,p+Math.sin(f)*.19,.142,.341,.115,[2249305,4494689,9149793][c%3]).rotation.z=Math.sin(f)*.82}}for(let i=0;i<8;i++){let p=313+i*3.42,r=4.601+Math.sin(i*.64)*.56;f0(t,[256.11,r,p],[263.33,r-.369,p+.7],.013,2629937);for(let c=0;c<4;c++){let f=257.6+c*1.413;V(t,f,r-.17-c*.074,p+.134+c*.144,.092,.139,.092,o),c===2&&en(t,f,r-.17-c*.074,p+.134+c*.144,.8,.75,16761180,.87)}}return I(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),I(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),I(t,260.744,.651,339.015,.271,.711,.736,13809281),I(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),e0(t),t}function dl(){return B0(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,s,a]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,s,a,0,Math.PI*2),t.fill()})}function ml(t){let e=C1(t),o=hl();t.add(o);let n=new t0,s=new t0,a=y0(Fo),i=y0(16773819);for(let d of[-1,1])I(s,0,2.802+d*.49,0,.213,1.432,.183,a,.038).rotation.z=d*.805,I(s,-.838,2.802+d*.49,0,.127,1.432,.139,i,.037).rotation.z=d*.805;en(s,0,2.76,.11,3.4,3.35,Fo,.42),n.add(s);let p=new r0({color:Fo,transparent:!0,opacity:.85,depthWrite:!1,side:X}),r=new yt(new rt(1,1,1),p,64);r.frustumCulled=!1,n.add(r);let c=new r0({map:dl(),transparent:!0,depthWrite:!1}),f=new yt(new u0(.315,.34),c,40);f.frustumCulled=!1,n.add(f);let l=new Ve,h=[{x:265,z:310.453},...lt],u=0;for(let d=1;d<h.length;d++){let m=h[d-1],b=h[d],x=Math.ceil(Math.hypot(b.x-m.x,b.z-m.z)/1.059);for(let v=0;v<x;v++){let y=v/x;l.position.set(m.x+(b.x-m.x)*y+(v%2?.16:-.16),.082,m.z+(b.z-m.z)*y),l.rotation.set(-Math.PI/2,-Math.atan2(b.x-m.x,m.z-b.z)+.15*(d%3-1),0,"YXZ"),l.updateMatrix(),f.setMatrixAt(u++,l.matrix)}}return f.count=u,t.add(n),(d,m,b)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,b),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let v=at(x),y=x.next;if(f.visible=x.phase==="trail"||x.phase==="comfort",r.visible=v,s.visible=v&&!!y&&y.enter-x.u<101&&y.u>x.u,!v)return;let g=E0[x.leg];if(s.visible){let k=g.sample(y.enter);s.position.set(y.x,.142*Math.sin(m*3),y.z),s.rotation.y=-k.a+(y.direction<0?Math.PI:0),a.color.set(x.locked?B1:Fo)}p.color.set(x.locked?B1:Fo);let w=0;for(let k=Math.max(x.u+2,0)+m*2.46%3.6;k<Math.min(g.length,x.u+92);k+=3.6){let M=g.sample(k);l.position.set(M.x,.116,M.z),l.rotation.set(0,-M.a,0,"YXZ"),l.scale.set(.179,.026,1.852),l.updateMatrix(),r.setMatrixAt(w++,l.matrix)}r.count=w,r.instanceMatrix.needsUpdate=!0}}var xl=ft(0,0);function bl(t){t.save(),t.translate(...xl),t.rotate(-He),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,s]of us)t.fillRect(e-n/2,o-s/2,n,s);t.fillStyle="#b4becb";for(let e of Ko)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-Ft,0),t.lineTo(-Ht,0),t.lineTo(-Ht-ee*$0,ee),t.lineTo(Ht-ee*$0,ee),t.lineTo(Ht,0),t.lineTo(Ft,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-Ft,0),t.lineTo(Ft,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,s]of Ue)t.fillRect(e-o*$0-n/2,o-s/2,n,s);t.fillStyle="#75a785";for(let[e,o]of Ee)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*$0,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(Rt,Vt,_e,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function vl(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=We(t,e),s=Math.min(1,(34-Math.abs(o+Math.max(0,n)*$0))/20,(n+28)/16);return s<=0||n>ee?null:{zoom:1.45+5.45*s*s*(3-2*s),draw:bl}}function I1(t){let e=[],o=[],n=[],{sin:s,cos:a,PI:i}=Math;for(let[c,f]of Ee)for(let l of[-1,1]){let d=function(v,y,g,w,k){e.push(h+v,y,f+g),o.push(w[0]*k,w[1]*k,w[2]*k)},h=c*l,u=(h+32)*3.443+f*8.573,m=e.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let v=0;v<b.length;v++){let[y,g,w]=b[v];for(let k=0;k<22;k++){let M=i*k/11,P=m+v*22+k,S=m+v*22+(k+1)%22;d(g*a(M),y,g*s(M),[.54,.402,.248],w*(.567+.294*a(M+1.633)+.119*s(19*M))),v&&n.push(P-22,S-22,S,P-22,S,P)}}let x=.89+Z(u)*.34;for(let v=0;v<31;v++){let y=v*2.3994+u,g=Z(u+5*v),w=v%5/4,k=(.23+.485*w)*(.814+g*.39),M=x*(1.041-.426*w+.29*g),P=.516*w,S=[.026+g*.068,.089+.137*g,.045+g*.043],z=(.074+.079*Z(31.6*v))*(1-.27*w),C=Z(u+64.7*v)-.5;m=e.length/3;for(let T=0;T<=9;T++){let A=T/9,B=y+C*A*.64,j=Math.max(0,s((A-.22)*i/.78)),G=.58+M*(1-(1-A)**1.93)-P*A**3,D=.028+k*A**1.37,F=.006+z*j**.704;for(let W=-1;W<=1;W++){let R=F*W,$=G+(W===0?.21*F:R*C)+.104*F*a(3*A+y+W),N=e.length/3;d(D*a(B)+R*s(B),$,D*s(B)-R*a(B),S,(.46+A*.75)*(1.23+W*.32+.125*s(y))),T&&W>-1&&n.push(N-4,N-3,N,N,N-1,N-4)}}}}let p=new n0;p.setAttribute("position",new H(e,3)),p.setAttribute("color",new H(o,3)),p.setIndex(n);let r=new Q(p,new r0({vertexColors:!0,side:X}));r.name="Mezzanine • planters",t.add(r)}var yl=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,gl=`
 varying vec3 Local,W;
 varying float kind;
 uniform float night;
 uniform vec4 axis;
 uniform float clockTime;
 float bars(float x,float span){
   float w=clamp(fwidth(x)*.57,.00033,.48);
   return (1.-smoothstep(span-w,span+w,abs(fract(x+.5)-.5)))*min(1.,1.89*span/w);
 }
 void main(){
   vec3 eye=normalize(W-cameraPosition);
   vec3 v=vec3(dot(eye.xz,axis.zw),eye.y,dot(eye.xz,vec2(-axis.w,axis.z)));
   v.x+=v.z*${$0.toFixed(6)};
   vec3 col;
   if(kind>2.5){
     vec2 u=Local.xz*vec2(.567,.409);
     vec2 k=floor(u);
     vec2 p=fract(u);
     float line=max(bars(u.y,.018),bars(u.x,.024));
     float join=max(bars(u.x*3.,.014),bars(u.y*3.,.013));
     vec2 above=Local.xz+v.xz*8./max(.043,v.y);
     vec3 sky=mix(vec3(.964,.914,.809),vec3(.189,.36,.568),night);
     float sun=exp(-.072*length(above-vec2(-4.,6.)));
     col=sky*(.71+.28*H(k))+.19*sun;
     float shade=abs(above.x)-18.;
     col*=1.-.38*smoothstep(-.51,.34,shade);
     col+=.06*noise2(u*2.76);
     col=mix(col,vec3(.142,.207,.246),.49*join);
     col=mix(col,vec3(.13,.201,.254),line);
     col+=.107*max(bars(u.y-.025,.006),bars(u.x-.021,.005));
     col+=.013*dot(p,p);
   }else if(kind>1.5){
     // Brushed lift doors, central seam, kick plates and flowing highlights.
     vec2 q=vec2(abs(Local.x)-7.31,Local.y);
     float a=abs(q.x);
     float shine=sin(q.x*4.+.69-7.1*v.x-.37*v.y);
     float grain=noise2(vec2(q.x*1.9,q.y*297.));
     col=mix(vec3(.258,.321,.372),vec3(.732,.75,.713),.48+.379*shine);
     col+=vec3(.051,.179,.168)*exp(-2.2*abs(v.x-.441));
     col+=.062*grain;
     col*=.65+.35*smoothstep(.0,.59,q.y);
     col+=vec3(.413,.294,.163)*pow(a*.817,8.);
     col*=1.-.731*(1.-smoothstep(.004,.012,a));
     col*=1.-.361*step(q.y,.077);
     col+=.12*bars(q.y-.081,.0027);
   }else if(kind>.5){
     vec2 q=vec2(Local.z,Local.y);
     vec2 tile=q*vec2(.698,.487);
     vec2 cell=floor(tile);
     float grain=noise2(q*vec2(16.,2.7));
     float dark=max(bars(tile.x,.0064),bars(tile.y,.0041));
     col=mix(vec3(.42,.389,.344),vec3(.68,.652,.59),.5*H(cell)+.42*grain);
     float w=q.x-1.83;
     float d=abs(fract(w/6.+.5)-.5)*6.;
     col*=.67+.33*smoothstep(.0,.94,q.y);
     col*=.88+.12*step(.3,fract(q.x/5.782));
     col+=vec3(.67,.421,.176)*exp(-d*1.74)*smoothstep(.04,1.5,q.y);
     col*=1.-.483*dark;
     col*=1.-.42*smoothstep(3.43,4.14,q.y);
     col+=vec3(.063,.177,.167)*exp(-.31*abs(q.x-16.8))*(.4+.52*sin(q.y*.97+clockTime*.28));
   }else{
     bool back=kind<-.5;
     vec3 tang=back?v:vec3(v.z,v.y,abs(v.x));
     vec2 raw=vec2(back?Local.x:Local.z,Local.y-4.62);
     vec2 d=vec2(back?1.236:1.49,4.54);
     vec2 q=raw/d;
     vec2 k=floor(q),f=fract(q);
     float key=H(k+vec2(kind*5.,67.));
     vec2 through=(raw+tang.xy/max(.16,tang.z)*1.54)/d;
     vec2 t=fract(through);
     float line=max(bars(q.y,.024),bars(q.x,.029));
     float glow=step(.52,key)*(.57+.43*H(floor(through)));
     vec3 base=mix(vec3(.018,.085,.133),vec3(.203,.398,.409),key*.68);
     base+=vec3(.317,.24,.114)*glow*smoothstep(.06,.9,t.y);
     base+=vec3(.755,.65,.477)*bars(through.y-.66,.017)*step(.094,t.x)*step(t.x,.96)*glow;
     base*=1.-.48*bars(through.x*.5,.042);
     base*=1.-.42*step(.77,f.y);
     vec2 other=(raw+tang.xy/max(.13,tang.z)*17.1)/d;
     float crossed=max(bars(other.x,.014),bars(other.y,.043));
     float g=pow(1.-min(1.,abs(tang.z)),2.);
     col=base+vec3(.111,.171,.219)*(.41+.52*crossed+g);
     col+=vec3(.641,.447,.23)*bars(other.y-.96,.008)*(.38+g);
     col+=vec3(.267,.315,.328)*bars(q.x-.043,.008);
     col=mix(col,vec3(.229,.269,.317),line);
     col*=.51+.49*smoothstep(.0,.212,f.y);
     col+=vec3(.18,.13,.067)*exp(-8.*abs(.6-f.y))*(1.-g);
   }
`;function q1(t,e){let o=[],n=[],s=[];function a(l,h,u,d){let m=n.length;for(let[b,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let v=0;v<3;v++)o.push(l[v]+h[v]*b+u[v]*x);n.push(d)}s.push(m,m+1,m+2,m+2,m+3,m)}a([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),a([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let l of[-1,1])a([l*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),a([l*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),a([l*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let i=new n0;i.setAttribute("position",new H(o,3)),i.setAttribute("surface",new H(n,1)),i.setIndex(s);let[p,r]=ft(0,0),c=new F0({uniforms:{night:oe,clockTime:e,axis:{value:new K0(p,r,Math.sin(te),Math.cos(te))}},side:X,vertexShader:yl,fragmentShader:ht+gl+it}),f=new Q(i,c);f.name="Mezzanine • roof lights and galleries",t.add(f)}function*wl(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function s(r,c,f,l,h,u=2){t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(r,c),t.lineTo(f,l),t.stroke()}function a(r,c,f,l,h=n,u=700){t.font=u+" "+l+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=h,t.fillText(r,c,f)}function i(r,c,f,l){t.fillStyle=l,t.beginPath(),t.arc(r,c,f,0,Math.PI*2),t.fill()}a("440",138,41,52,o,850),a("테헤란로",286,40,38),s(405,19,405,60,e),yield"street number",a("유 리 홀",547,41,48),a("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let r=0;r<2;r++){let c=r*512;s(c+18,92,c+494,92,o,4),a(r?"EAST":"WEST",c+103,147,46),a(r?"동관":"서관",c+232,147,39,e),s(c+314,127,c+314,167,"#82a2ac"),a(r?"02":"01",c+399,147,55,o)}yield"lift panels";let p=t.createLinearGradient(0,210,621,503);p.addColorStop(0,"#0a2230"),p.addColorStop(.67,"#165469"),p.addColorStop(1,"#287f86"),t.fillStyle=p,t.fillRect(0,204,640,308);for(let r=0;r<32;r++)t.beginPath(),t.moveTo(213,213+r*4),t.bezierCurveTo(392,360+r*4,441,246+r*7,632,215+r*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=r%6===0?2:1,t.stroke();yield"waves",a("유리홀",131,288,62,n,800),a("MIDNIGHT     LINE",130,339,17,o),s(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((r,c)=>{let f=90+225*c;i(f,406,13,n),i(f,406,6,"#142a37"),a(r,f,451,29)}),i(414,406,15,o),i(414,406,8,"#142a37"),a("440",414,373,25,o);for(let r=0;r<2;r++){yield r?"east sign":"line diagram";let c=741+r*192;s(c-74,224,c+74,224,e,5),a(r?"1F":"440",c,280,r?79:73,o,800),a(r?"유리홀":"테헤란로",c,349,33,n),a(r?"GLASS HALL":"TEHERAN-RO",c,386,20,e),s(c-73,413,c+73,413,"#36535c");let f=r?-1:1;s(c-30,456,c+30,456,n,5);for(let l of[-1,1])s(c+10*f,456+l*20,c+30*f,456,n,5)}}function*j1(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*wl(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let s=new Eo(n);s.colorSpace=Xt,s.anisotropy=4,o.initTexture(s),yield"atlas";let a=new r0({map:s});function i(p,r){let c=[],f=[],l=[];function h(m,b,x,v,y,g,w,k,M,P=!1){let S=c.length/3;for(let[z,C]of[[0,0],[1,0],[1,1],[0,1]])c.push(m+(z-.5)*v*(P?1:-1),b+(C-.5)*y,x),f.push((g+2+z*(k-4))/1024,1-(w+2+(1-C)*(M-4))/512);l.push(S,S+1,S+2,S,S+2,S+3)}r(h);let u=new n0;u.setAttribute("position",new H(c,3)),u.setAttribute("uv",new H(f,2)),u.setIndex(l);let d=new Q(u,a);d.name="440 • hall lettering",p.add(d)}i(t,p=>{p(0,3.98,-.302,5.6,.364,0,0,1024,80),p(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let r of[-1,1])p(4.57*r,1.702,-.236,1.11,1.89,r>0?650:842,206,182,301),p(4.57*r,1.702,-.113,1.11,1.89,r>0?842:650,206,182,301,!0)}),i(e,p=>{p(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let r of[-1,1])p(r*7.31,3.029,27.031,2.03,.453,r<0?0:512,81,512,121)})}var Qr=t=>t.toFixed(3),Ml=`
 varying vec3 P;
 varying vec2 U;
 uniform float night,clockTime;
 uniform vec4 weather;
 uniform vec3 tank;
 uniform vec4 axis;
 float groove(float x,float w){
    float aa=clamp(fwidth(x)*.61,.001,.269);
    return (1.-smoothstep(w-aa,w+aa,abs(fract(x+.5)-.5)))*min(1.,1.86*w/aa);
 }
 float seatDist(vec2 p,vec4 rect){
    vec2 d=abs(p-rect.xy)-rect.zw;
    return length(max(vec2(.0),d))+min(0.,max(d.x,d.y));
 }
 void main(){
  vec2 rel=P.xz-axis.xy;
  vec2 xy=vec2(dot(rel,axis.zw),dot(rel,vec2(-axis.w,axis.z)));
  vec3 ray=normalize(P-cameraPosition);
  vec3 r=vec3(dot(ray.xz,axis.zw),abs(ray.y),dot(ray.xz,vec2(-axis.w,axis.z)));
  vec2 warped=xy;
  warped.x+=warped.y*${$0.toFixed(7)}*(1.-step(xy.y,0.));
  vec2 q=warped*vec2(.8,.77);
  vec2 tile=floor(q);
  float freckles=noise2(q*28.);
  float n=noise2(q*3.7+.35*freckles);
  float dark=max(groove(q.x,.0038),groove(q.y,.0038));
  float glancing=pow(1.-r.y,2.18);
  float rough=.008+.019*glancing;
  vec3 col;
  #ifdef COURT
    float inset=1.-smoothstep(2.24,2.27,abs(xy.x));
    vec2 slab=xy*vec2(.67,1.22);
    col=mix(vec3(.392,.375,.381),vec3(.55,.535,.527),inset);
    col*=.926+.108*H(floor(slab));
    col*=1.-.4*max(groove(slab.x,.008),groove(slab.y,.009));
    float stripe=abs(abs(xy.x)-2.68);
    float line=(1.-smoothstep(.058,.075,stripe));
    float beacon=exp(-4.3*stripe);
    col*=1.-.47*line-.182*groove(xy.y*.22,.021);
    col*=mix(vec3(1.),vec3(.348,.452,.581),night);
    col+=vec3(1.,.753,.465)*(line*.811+.36*beacon)*(.34+.66*night);
    float sky=step(.0,r.z);
    float meter=sin(xy.y*.67+n*.48)+.14;
    col+=vec3(.059,.147,.158)*glancing*sky*(.71+meter*.26);
    col+=n*.049+.036*freckles;
    col+=vec3(.367,.241,.115)*exp(-.3*abs(xy.y+4.2));
    col+=vec3(.017,.173,.182)*exp(-.217*abs(xy.x))*exp(.057*xy.y);
    col=mix(col,vec3(.42,.532,.713),weather.y*glancing*(.37+.061*meter));
  #else
    float nx=groove(q.x*.25+.5,.02);
    float nz=groove(q.y/3.,.019);
    float line=max(nx,nz);
    vec3 base=vec3(.811,.804,.771)*(.892+.054*n+.049*H(tile));
    base+=.024*freckles;
    base=mix(base,vec3(.126,.136,.146),line);
    base*=1.-.18*dark;
    vec2 turn=xy-tank.xy;
    float edge=length(turn)-tank.z;
    float pool=exp(-.534*max(0.,edge));
    base=mix(base,vec3(.075,.127,.142),1.-smoothstep(.282,.303,edge));
    base+=vec3(.073,.467,.491)*pool*(.92+.156*sin(16.*n+clockTime));
    base*=.771+.229*smoothstep(.0,2.4,11.56-abs(warped.x));
    // The daylight from the doors falls away towards the rear wall.
    base*=.744+.182*exp(-xy.y*.11)+.089*(1.-night);
    float bench=80.;
    ${Ue.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(Qr).join(",")+")));").join(`
`)}
    float pot=80.;
    ${Ee.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+Qr(t)+","+Qr(e)+")));").join(`
`)}
    float occlusion=min(smoothstep(-.41,.37,bench),smoothstep(.191,.661,pot));
    float wall=min(11.48-abs(warped.x),27.08-warped.y);
    base*=.624+.376*smoothstep(.0,.663,wall);
    base+=vec3(.254,.131,.067)*exp(-max(.0,wall)*1.061);
    base+=vec3(.151,.083,.043)*exp(-abs(bench-.16)*1.792);
    base+=vec3(.048,.134,.122)*( .44+.48*sin(4.83*n+1.2*clockTime))*pool;
    vec3 v=normalize(r+vec3(n-.5,freckles-.5,0.)*rough);
    float top=21.9/max(v.y,.002);
    float back=(v.z>0.?27.4-xy.y:xy.y)/max(.001,abs(v.z));
    float side=(11.27-warped.x*sign(v.x))/max(.001,abs(v.x));
    float stepD=min(top,min(back,side));
    vec3 hit=vec3(xy.x,0.,xy.y)+v*stepD;
    float grid=max(groove(hit.y/4.57,.051),groove(hit.z/2.94,.02));
    vec3 m=vec3(.196,.229,.273)*(.79+.46*grid);
    m+=vec3(.85,.724,.416)*groove(hit.y/4.57-.92,.011);
    if(back<=side&&v.z<0.){
      m=mix(vec3(.313,.443,.643),vec3(.961,.771,.614),.64-.31*night);
      m*=.98-.38*groove(hit.x/1.99,.058)-.2*groove(hit.y/2.8,.033);
    }
    float A=dot(v.xz,v.xz),B=dot(turn,v.xz);
    float det=B*B-A*(dot(turn,turn)-4.);
    float k=(-B-sqrt(max(0.,det)))/max(A,.001);
    float h=k*v.y;
    float water=smoothstep(-.06,.07,det)*step(.0,k)*(1.-smoothstep(4.44,4.62,h));
    vec3 c=vec3(.031,.414,.489)*(.79+.39*n+.196*sin(h*4.+clockTime*.77+n*2.));
    c+=vec3(.21,.65,.66)*smoothstep(4.31,4.54,h);
    c=mix(vec3(.172,.237,.238),c,smoothstep(.33,.44,h));
    m=mix(m,c,water);
    col=mix(base,m,.24+.273*glancing+.085*line);
    col+=pool*vec3(.045,.136,.159);
    col*=.47+.53*occlusion;
  #endif
`;function L1(t,e,o){let[n,s]=ft(0,0),a={night:oe,weather:$o,clockTime:o,axis:{value:new K0(n,s,Math.sin(te),Math.cos(te))},tank:{value:new _(Rt,Vt,_e)}};for(let[i,p,r,c,f]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let l=new F0({uniforms:a,vertexShader:on,fragmentShader:ht+Ml+it,defines:i===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new Q(new u0(p,r),l);h.rotation.x=-Math.PI/2,h.position.set(c,.019,f),h.name=i===e?"Court • light guides":"Atrium • inlaid floor",i.add(h)}}function D1(t,e,o){let n=[],s=[],a=[],i=[],p=[];function r(d,m,b,x,v,y){n.push(d,m,b),s.push(...x),p.push(v),i.push(y)}function c(d,m,b,x,v,y,g){let k=p.length,M=Z(g*73.935),P=M>.69?[.42,.38,.28]:M>.34?[.13,.304,.318]:[.263,.433,.441];for(let S=0;S<4;S++){let z=[.91,1,.61,.12][S];for(let C=0;C<8;C++){let T=C*2*Math.PI/8+.22*S+g,A=.77+.38*Z(g*188.1+C*3.1+S*.41);r(d+z*A*x*Math.cos(T),m+v*(S*.316+.18*(A-.8)),b+z*A*y*Math.sin(T),P,(.47+S*.249)*A,0);let B=k+8*S+C,j=k+8*S+(C+1)%8;S&&a.push(B-8,B,j,j,j-8,B-8),S===3&&C>1&&a.push(k+24,B,B-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,b=1.83*Math.sqrt(d/101),x=.066+.104*Z(177+d*85);c(b*Math.cos(m),.419,b*Math.sin(m),x,.026+.047*Z(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,b=.14*Z(d*71.44),x=(.142+.169*Z(d*313))*(1-d*.029);c(b*Math.cos(m),.441+d*.061,b*Math.sin(m),x,.165+.43*Z(d*57),x*.88,17.2+d)}function f(d,m,b,x,v,y,g){let w=Math.cos(x),k=Math.sin(x),M=p.length,P=g>.88?[.813,.404,.241]:g>.61?[.42,.69,.257]:[.052,.471,.314];for(let S=0;S<=6;S++){let z=S/6,C=z*z*y+.016*Math.sin(z*6.38),T=.008+.021*Math.sin(z*3.09)-.007*z;for(let B of[-1,1])r(d+C*w+T*B*k,m+z*v,b+C*k-T*B*w,P,.56+z*.58+B*.071,z*z);let A=M+S*2;S&&a.push(A-2,A-1,A+1,A+1,A,A-2)}}for(let d=0;d<44;d++){let m=6.28318*Z(88.72*d+9),b=d<26,x=b?.176+.111*Z(d*5.21):1.798;for(let v=0;v<8;v++){let y=19*v+124.53*d,g=(b?.266:.041)*(1.1+2.65*Z(19+y*37.37));f(x*Math.cos(m),.444+(b?.55*Z(y*922.56):0),x*Math.sin(m),m+v*2.48,g,.038+.066*Z(107.36*y),Z(211.32*d))}}let l=new n0;for(let[d,m,b]of[["position",n,3],["shade",p,1],["pigment",s,3],["bend",i,1]])l.setAttribute(d,new H(m,b));l.setIndex(a);let h=new Q(l,new F0({uniforms:e,side:X,vertexShader:`
     uniform float clockTime;
     attribute vec3 pigment;
     attribute float bend,shade;
     varying vec3 tint,Q;
     void main(){
       Q=position;
       Q.x+=bend*.044*sin(2.9*Q.z+clockTime*1.44+6.9*Q.y);
       Q.z+=bend*.031*cos(Q.x*4.62+clockTime*.94);
       tint=pigment*shade;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(Q,1.);
     }`,fragmentShader:o+`
     varying vec3 tint,Q;
     void main(){
       vec3 col=tint+vec3(.024,.107,.12);
       col+=vec3(.145,.277,.234)*laces(Q.xz*2.7+Q.y);
       col*=.67+.33*smoothstep(.41,.53,Q.y);
   `+it}));h.name="Tide • garden",t.add(h);let u=new Q(new ss(1.983,72),new F0({uniforms:e,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:ht+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+it}));u.rotation.x=-Math.PI/2,u.position.y=.437,t.add(u)}function kl(){let t=[],e=[],o=[],n=(r,c,f,l=0)=>(o.push(l),t.push(r,c,f),o.length-1),s=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],a=10;for(let r=0;r<s.length;r++){let[c,f,l,h]=s[r];for(let u=0;u<a;u++){let d=Math.PI*2*u/a;if(n(c,h+f*Math.cos(d),l*Math.sin(d)),r>0){let m=r*a+u,b=r*a+(u+1)%a;e.push(m-a,b-a,b,m-a,b,m)}}}function i(r,c=1){let f=r.map(l=>n(...l,c));for(let l=2;l<f.length;l++)e.push(f[0],f[l-1],f[l])}i([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),i([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),i([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),i([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let r of[-1,1])i([[.077,-.011,r*.062],[-.05,-.119,r*.117],[-.122,-.087,r*.142],[-.015,-.032,r*.058]],3);let p=new n0;return p.setAttribute("position",new H(t,3)),p.setAttribute("part",new H(o,1)),p.setIndex(e),p.computeVertexNormals(),p}var Zr=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,Tl=`
 attribute float part;
 uniform float clockTime;
 varying vec3 p,normalL;
 varying float code,hue;
 void main(){
    vec4 params=instanceMatrix[3];
    float number=params.x;
    float speed=params.y;
    float r=params.z;
    float a=number+clockTime*speed;
    float centre=instanceMatrix[0].y;
    float radius=r+.084*sin(number*12.8+clockTime*.71);
    vec3 start=vec3(cos(a)*radius,centre+.139*sin(a*2.63+number*17.),sin(a)*radius);
    vec3 q=position;
    float tick=6.7*clockTime+17.12*number;
    float body=1.-smoothstep(-.49,.18,q.x);
    q.z+=sin(tick+5.4*q.x)*body*body*.092;
    if(part>2.5)q.y+=.024*sin(tick*.56);
    // Orient the nose along the actual path, including the changing
    // radius and the vertical drift at the leading edge of each school.
    float dr=.084*.71*cos(number*12.8+clockTime*.71);
    float rise=.139*2.63*speed*cos(a*2.63+number*17.);
    vec3 fwd=normalize(vec3(cos(a)*dr-sin(a)*radius*speed,rise,sin(a)*dr+cos(a)*radius*speed));
    vec3 across=normalize(cross(fwd,vec3(0.,1.,0.)));
    vec3 up=cross(across,fwd);
    mat3 frame=mat3(fwd,up,across);
    vec3 x=start+frame*q*instanceMatrix[0].x;
    normalL=frame*normal;
    code=part;hue=instanceMatrix[0].z;
    p=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(x,1.);
 }`,zl=`
 varying vec3 p,normalL;
 varying float code,hue;
 void main(){
    vec3 tone=mix(vec3(.223,.762,.893),vec3(.966,.563,.157),step(.44,hue));
    if(hue>.77)tone=vec3(.817,.851,.776);
    float cheek=sin(p.x*66.+p.y*3.);
    float top=smoothstep(-.067,.095,p.y);
    vec3 col=mix(vec3(.837,.906,.867),tone,.29+.7*top);
    float flank=cos(164.*p.x+sin(74.*p.y)*1.94)*cos(p.y*157.);
    col*=.91+.092*cheek+.057*flank;
    float cover=abs(length((p.xy-vec2(.18,.024))*vec2(.947,.9))-.099);
    col*=1.-.26*(1.-smoothstep(.002,.005,cover))*smoothstep(-.16,.05,p.x);
    col+=vec3(.171,.148,.102)*(1.-smoothstep(.003,.007,abs(p.y-.012-.008*sin(16.*p.x))));
    if(hue<.44||hue>.77)col*=1.-.38*smoothstep(.47,.84,cos(p.x*47.+.56));
    float eye=length(p.xy-vec2(.177,.051));
    if(eye<.026)col=vec3(1.,.924,.467);
    if(eye<.018)col=vec3(.063,.085,.114);
    if(length(p.xy-vec2(.182,.058))<.006)col=vec3(.96,.983,.999);
    if(code>.5)col=mix(tone*.76,vec3(.941,.867,.32),.36+.14*sin(p.y*419.));
    col*=.763+.214*normalL.y+.144*abs(normalL.x);
    col+=vec3(.15,.19,.17)*pow(max(0.,dot(normalize(normalL),normalize(vec3(.36,.828,.32)))),14.);
    col+=vec3(.035,.095,.116);
`,G1=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,Al=`
 varying vec3 p,W,N;
 void main(){
   float h=p.y/4.12+.5;
   vec2 q=vec2(atan(p.z,p.x+.000001)*2.,p.y);
   float a=laces(q);
   vec3 col=mix(vec3(.034,.122,.174),vec3(.023,.691,.769),h);
   float beam=.1+.21*sin(5.*q.x+h*.7+sin(clockTime*.578+q.x));
   col+=vec3(.089,.448,.437)*beam*(.2+.8*h);
   col+=vec3(.045,.281,.304)*a*(.43+.57*h);
   col+=vec3(.121,.47,.468)*smoothstep(.924,1.,h);
   float blades=H(vec2(floor(q.x*9.),920.))*.24;
   col*=.534+.47*smoothstep(blades-.029,blades+.012,h);
   vec2 bubble=vec2(q.x*6.,q.y*3.51-clockTime*1.21);
   bubble.y+=sin(floor(bubble.x)*32.9)*14.;
   float ring=abs(length(fract(bubble)-.5)-.08);
   col+=vec3(.34,.655,.71)*step(.79,H(floor(bubble)))*(1.-smoothstep(.006,.028,ring));
`,Sl=`
 varying vec3 p,W,N;
 void main(){
   vec3 n=normalize(N),v=normalize(cameraPosition-W);
   vec3 r=reflect(-v,n);
   float edge=pow(1.-max(0.,dot(n,v)),2.);
   float light=pow(abs(dot(r.xz,vec2(.768,.64))),39.);
   float strip=1.-smoothstep(.016,.034,abs(fract(r.y*9.)-.5));
   float a=clamp(.091+.5*edge+light*.28+strip*.081,.08,.9);
   vec3 col=vec3(.062,.481,.529)+vec3(.913,.721,.518)*light+vec3(.261)*strip;
   col+=.144*laces(vec2(atan(p.z,p.x+.00001)*1.7,p.y+clockTime*.141));
   gl_FragColor=vec4(pow(col,vec3(2.2)),a);
   #include <colorspace_fragment>
 }`;function F1(t,e){let o=new t0;o.position.set(Rt,0,Vt),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function s(c,f){let l=new F0({uniforms:n,vertexShader:G1,...f?{side:rs}:{},transparent:!f,depthWrite:f,fragmentShader:ht+Zr+c+(f?it:"")}),h=f?1.978:2,u=new Q(new X0(h,h,4.12,76,1,!0),l);u.position.y=2.472,u.renderOrder=f?0:1,o.add(u)}s(Al,!0),s(Sl,!1),D1(o,n,Zr);let a=new F0({uniforms:n,vertexShader:G1,fragmentShader:ht+Zr+`
    varying vec3 p,W,N;
    void main(){
      float rim=step(2.,W.y);
      vec3 n=normalize(N),v=normalize(W-cameraPosition),r=reflect(v,n);
      float a=atan(n.z,n.x+.000001);
      float ribs=abs(fract(a*2.54648)-.5);
      float line=1.-smoothstep(.001,.006,ribs);
      float brushed=.064*noise2(vec2(a*7.,W.y*110.));
      float h=mix(W.y/.4,(W.y-4.51)/.194,rim);
      vec3 col=mix(vec3(.095,.184,.212),vec3(.467,.541,.534),.5+.5*sin(9.*a+.38));
      col*=.46+.44*smoothstep(.0,.18,h)+brushed;
      col*=1.-.71*line;
      col+=vec3(.51,.409,.264)*pow(max(0.,cos(r.x*6.68+r.z*3.15)),19.);
      col+=vec3(.066,.224,.209)*exp(-12.*abs(.934-h));
      col+=vec3(.699,.722,.621)*(1.-smoothstep(.002,.009,abs(h-.143)));
      if(abs(n.y)>.91){
        float k=length(p.xz);
        col=vec3(.074,.265,.27)*(.8+.27*laces(p.xz*2.));
        col+=vec3(.131,.422,.412)*smoothstep(1.69,2.12,k);
      }
    `+it}),i=new r0({color:11205119});for(let[c,f,l,h]of[[.195,.4,_e],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let u=new Q(new X0(l,l,f,72),h?i:a);u.position.y=c,o.add(u)}let p=new yt(kl(),new F0({side:X,uniforms:n,vertexShader:Tl,fragmentShader:zl+it}),56);p.name="Tide • shoals";let r=new P0;for(let c=0;c<p.count;c++){let f=c%7,l=Math.floor(c/7),h=.47+.459*Z(c*7+33),u=.77+.185*(l%5)+.057*Z(f*4.5+c),d=f*5.43+l*.631+Z(c*3.762)*.086,m=.86+f*.527+.121*Z(c*23.41)-.061;r.identity(),r.elements[0]=h,r.elements[1]=m,r.elements[2]=Z(f+33.57),r.setPosition(d,(f%2?-1:1)*(.31+.077*Z(53*f)),u),p.setMatrixAt(c,r)}return p.geometry.computeBoundingSphere(),p.boundingSphere=p.geometry.boundingSphere.clone().set(new _(0,2.46,0),2.96),o.add(p),o}var Pl=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],V1=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,Cl=`
 varying vec4 F;
 varying vec2 U,B;
 varying vec3 P;
 uniform vec4 weather;
 uniform float openHall;
 void main(){
    float kind=floor(F.x+.5);
    bool hall=kind==21.||kind==23.;
    bool podium=kind==24.;
    bool parapet=kind==22.;
    if(kind==23.&&openHall>.5)discard;
    vec3 view=normalize(P-cameraPosition);
    vec2 t=vec2(cos(F.y),sin(F.y));
    vec2 n=vec2(-t.y,t.x);
    float normalDot=abs(dot(n,view.xz));
    float grazing=pow(max(0.,1.-normalDot),2.3);
    float dist=distance(cameraPosition,P);
    // 12 m bays subdivided into eight lights. Normal variations live on
    // the surface. Walking along the front moves the reflected street.
    float panes=max(1.,floor(B.x/1.498+.5));
    vec2 q=vec2(U.x*panes/max(B.x,.01),U.y/F.z);
    vec2 f=fract(q),i=floor(q);
    float group=H(vec2(floor(i.x/6.),i.y+F.w*89.));
    float row=H(vec2(32.+F.w*8.,i.y));
    float seed=H(i+F.w*77.);
    float ripple=(seed-.5)*.0062+sin(f.x*6.28)*.0014;
    vec3 r=reflect(view,vec3(n.x,0.,n.y));
    vec3 mirror=reflectedStreet(normalize(r+vec3(t.x*ripple,.004*(row-.5),t.y*ripple)),P);
    vec3 pane=mix(vec3(.043,.287,.32),vec3(.112,.362,.419),.42+.35*seed+.19*row);
    vec3 chrome=mix(vec3(.376,.462,.513),vec3(.16,.199,.26),night);
    vec3 steel=mix(vec3(.171,.253,.266),vec3(.043,.08,.11),night);
    vec3 tint=mix(pane,vec3(.027,.087,.115),night);
    // Intersect the ceiling, side walls and partition in one common bay.
    // The fixtures behind the glass have their own parallax and blinds.
    vec2 d=vec2(dot(t,view.xz),view.y)/max(normalDot,.023);
    vec2 uv=vec2(fract(q.x/6.)*9.,f.y*F.z);
    vec2 ds=mix(uv,vec2(9.,F.z)-uv,step(vec2(0.),d))/max(abs(d),vec2(.001));
    float depth=min(7.2,min(ds.x,ds.y));
    vec2 wallPoint=uv+d*depth;
    vec2 ceiling=abs(fract(vec2(wallPoint.x/2.99,depth/2.37))-.5);
    float strip=band(.0,.276,ceiling.x)*band(.0,.091,ceiling.y);
    float led=step(depth+.001,ds.x)*step(ds.y,7.2)*step(.0,d.y);
    float roomLight=smoothstep(.54,.708,.62*group+.29*row+.161*seed);
    float blind=step(.71,seed)*smoothstep(.173,.222,f.y);
    float cover=step(.12+.72*group,f.y)*step(.71,row);
    float slats=joinAt(q.y*33.,.164)*blind;
    vec3 lamp=mix(vec3(.823,.859,.741),vec3(.993,.824,.608),step(.67,group));
    float shadow=mix(.824,1.,step(.32,f.y))*(.844+.156*seed);
    float spandrel=1.-smoothstep(.14,.157,f.y);
    float sash=max(joinAt(q.x,.011),joinAt(q.y,.008));
    float channel=joinAt(q.x/8.,.0039);
    float sill=joinAt(q.y-.145,.011);
    float edge=1.-smoothstep(.054,.135,min(U.x,B.x-U.x));
    vec3 col=mix(tint*.82+mirror*vec3(.347,.56,.571),mirror*vec3(.71,.824,.84),.12+.56*grazing);
    col*=shadow*(1.-.068*blind-.12*slats);
    col=mix(col,col*.55+steel*.31,spandrel);
    col+=lamp*(.118+.431*night)*roomLight*(1.-spandrel)*(.731+.215*led+.88*led*strip)*(1.-.52*cover);
    col=mix(col,steel*.68,max(sash,channel)*.83);
    col=mix(col,chrome*(.77+.23*row),max(sill,edge)*.76);
    if(parapet){
       col=steel*.61+mirror*.23;
       float light=exp(-1.431*U.y);
       col+=vec3(.8,.819,.74)*(.081+.441*night)*light;
       col*=1.-.178*joinAt(q.x*5.,.098);
       col=mix(col,chrome*.8,joinAt(q.x/4.,.009));
    }
    if(podium||hall){
       vec3 inside=mix(vec3(.182,.14,.163),vec3(.317,.214,.122),step(.36,group));
       float wall=max(joinAt(q.x/5.+.0037*d.x,.036),joinAt(q.y-.17,.061));
       vec3 c=inside+vec3(.936,.813,.597)*(.31+.13*group+.136*night+.72*led*strip);
       c*=.77+.23*step(.06,fract(wallPoint.x*.61));
       c*=1.-.71*wall;
       col=mix(col,c,.42+.22*night)+mirror*(.11+.18*grazing);
       col=mix(col,steel,max(sash,joinAt(q.y*2.,.008)));
       col*=.49+.51*smoothstep(.0,2.51,P.y);
    }
    if(kind<0.){
       vec2 pt=P.xz*.84;
       col=chrome*(.698+.09*H(floor(pt))-.14*max(joinAt(pt.x,.023),joinAt(pt.y,.023)));
       col+=.033*mirror;
    }
    float fog=1.-exp(-dist*dist*.0000043);
    vec3 air=mix(vec3(.922,.569,.548),vec3(.516,.365,.599),smoothstep(.03,.52,view.y));
    col=mix(col,mix(air,twilight(view),night),fog);
`;function R1(t,e){let o={night:oe,weather:$o,openHall:{value:0},...Ts(e,Pl)},n=new F0({uniforms:o,side:X,vertexShader:t.vertexShader,fragmentShader:Kn+ht+Jn+V1+Cl+it}),s=new F0({uniforms:o,side:X,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:Kn+ht+Jn+V1+`
   varying vec3 world,n;
   varying vec2 point;
   void main(){
    vec3 ray=normalize(world-cameraPosition);
    vec3 normal=normalize(n);
    if(dot(ray,normal)>0.)normal=-normal;
    float amount=pow(1.-abs(dot(normal,ray)),3.);
    vec3 reflection=reflectedStreet(reflect(ray,normal),world);
    float glass=joinAt(point.x*12.,.0043)+joinAt(point.y*9.,.0054);
    vec3 col=reflection*vec3(.67,.852,.868)+vec3(.032,.177,.196);
    col=mix(col,vec3(.24,.382,.446),min(1.,glass));
    gl_FragColor=vec4(pow(max(col,vec3(.0)),vec3(2.2)),clamp(.19+.44*amount+.32*glass,.19,.65));
    #include <colorspace_fragment>
   }`});return{mat:n,doors:s}}var W1=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=ft(t,e);for(let s of[-.2,Zn+.2])W1.push(new K0(o,s,n,1))}var H1=new P0,Le=new K0;function _1(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>Zn-.55||n<1809||n>1842||e>21||e<-11)return 0;let[s,a]=We(e,n);if(a<.58||a>ee-.1||Math.abs(s+a*$0)>Ht-.16)return 0;H1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let i=31;for(let p of W1){Le.copy(p).applyMatrix4(H1);let r=Le.w+.035;if(i&=(Le.x<-r?1:0)|(Le.x>r?2:0)|(Le.y<-r?4:0)|(Le.y>r?8:0)|(Le.z<-r?16:0),!i)return 1}return 2}function Bl(t,e){let o=[],n=[],s=new Ve;function a(r,c,f,l,h,u,d,m=0,b=0,x=0,v=!1){s.position.set(r,c,f),s.rotation.set(b,m,x,"YXZ"),s.scale.set(l,h,u),s.updateMatrix(),(v?n:o).push([s.matrix.clone(),d])}function i(r,c,f,l,h,u,d,m=0,b=0,x=0){a(r,c,f,l,h,u,d,m,b,x,!0)}function p(r,c,f){for(let l of[o,n]){if(!l.length)continue;let h=new yt(r,l===o?c:f,l.length);for(let u=0;u<l.length;u++)h.setMatrixAt(u,l[u][0]),h.setColorAt(u,new m0(l[u][1]));h.name=e+(l===o?" • steel":" • lights"),t.add(h)}}return{add:a,bright:i,finish:p}}function Il({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,s=o?1870:1794,a=o?136:91.25,i=o?41.4:51,p=o?33:32,r=o?-.0036:.029,c=(f,l,h,u,d,m,b)=>t(n+f,l+a,s+h,u,d,m,b,r);c(0,1.32,0,i,2.64,p,5005415),c(0,2.76,0,i+.7,.28,p+.6,12239546);for(let f of[-1,1]){for(let l=-2;l<=2;l++)c(8*f,3.24,l*5.66,7.6,.96,4.37,7832202),c(8*f,3.76,l*5.66,7.35,.12,4.16,3753294);for(let l=0;l<9;l++)c(f*i*.503,.22+l*.255,0,.16,.094,p,9545386);e(n+i*.485*f,a+3.14,s+p*.485*f,.32,.36,.32,16143411)}if(o)c(0,5.34,0,20,4.95,8.18,3820373),c(0,7.97,0,22,.42,10,11123128);else{c(9.2,5.38,0,51,.39,34,6649218);for(let f=-3;f<=3;f++){c(9.2,5.03,5.18*f,50,.38,.29,10135470);for(let l of[-11,26])c(l,3.54,5.18*f,.35,3.15,.35,6913153)}for(let f=-6;f<=6;f++)c(10.1,5.63,2.4*f,45,.19,2.244,8100770);for(let f of[-1,1])c(8,4.7,16.8*f,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function ql({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let i of Ko)t(i,2.23,-3.61,.29,4.46,.29,9150884),t(i,.21,-3.61,.4,.42,.4,3295065),t(i,4.17,-2.06,.154,.3,4.46,12307663);for(let i=-11;i<=11;i++)t(i,4.358,-2.13,.057,.19,4.1,9871515),i%2&&e(i,4.224,-2.13,.053,.063,3.71,16767666);let a=16634262;for(let i of[-1,1]){let p=6.6*i;t(p,.42,-6.68,.24,.84,.24,3295065),e(p,.771,-6.68,.27,.1,.27,a),t(i*Ft,1.93,0,.125,3.86,.32,9150884),t(i*2.59,1.74,.02,.064,3.33,.3,6453376),t(i*2.59,1.3,-.178,.057,.78,.07,16113084),t(i*7.1,.16,-.096,9.69,.32,.19,3295065);for(let r=0;r<=3;r++){let c=i*(3+r*3);t(c,11.46,.17,.148,22.91,.23,9150884),t(c,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let i of[-1,1])t(4.57*i,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*i,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,a);for(let i=0;i<=6;i++){let p=4.8+i*2.94;t(0,p,.21,24,.112,.17,12307663),t(0,p,.788,24,.105,.128,9150884);for(let r=-5;r<=5;r++)t(r*2.28,p,.463,.058,.064,.87,12307663,.39*(r%2?-1:1))}}function jl({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let a=-4;a<=4;a++)t(a*2.566,2,27.28,2.51,4,.114,5268331),e(a*2.566,3.34,27.183,2.35,.032,.047,16764553),t(a*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let a of[-1,1]){let i=a*7.31;t(i,1.72,27.176,3.36,3.44,.124,2372669);for(let p of[-1,1])t(i+.613*p,1.306,27.064,1.2,2.612,.067,10398629),t(i+1.314*p,1.347,27.095,.158,2.694,.185,4413029),t(i+1.44*p,1.338,27.052,.061,2.676,.063,11839384),e(i+1.415*p,1.322,27.011,.032,2.644,.042,16770481);t(i,2.67,27.077,2.782,.094,.087,5794415),t(i,3.01,27.111,2.76,.514,.128,1319980),t(i-a*1.755,1.32,27.127,.157,.47,.084,1252388);for(let p=0;p<2;p++)e(i-a*1.755,1.284+p*.095,27.073,.054,.041,.025,p?11530991:15252858);for(let p of[3.403,9.557])for(let r=0;r<10;r++){let c=a*(p+r*.158);t(c,1.862,27.134,.078,3.61,.133,r%3?8938821:12032107),(r===0||r===9)&&e(c,1.89,27.046,.014,3.11,.022,15910793)}}for(let a=0;a<4;a++){let i=4.314+a*4.54;t(0,i,26.254,23.12,.592,2.117,10332070),t(0,i-.116,25.154,23.12,.167,.088,2372669),e(0,i-.224,25.148,22.37,.043,.067,16765058),t(0,i+1.319,25.187,22.991,.052,.081,2242885);for(let p=-8;p<=8;p++)t(p*1.349,i+.814,25.211,.038,1.02,.047,11322055);for(let p=-4;p<=4;p++){let r=p*2.466;t(r,i+2.28,27.08,2.381,3.883,.087,1590357),t(r+1.21,i+2.28,27.021,.082,3.89,.154,8889517),e(r,i+3.647,26.973,2.189,.059,.042,(p+a)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let a=0;a<21;a++)t(-11.4+a*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let a of[-1,1]){let i=a*(Ht+.12);t(i,11.29,13.82,.18,22.58,27.64,3623252);for(let p=0;p<9;p++){let r=1.83+3*p;t(i-a*.133,2.02,r,.083,3.94,2.938,p%4?7169116:1519413),t(i-a*.207,1.928,r,.085,3.8,.043,10521442),t(i-a*.11,14,r,.063,16.6,.15,10335162),p%2===0&&(t(i-a*.24,11.27,r,.56,22.54,.74,2372669),e(i-a*.54,2.5,r,.054,3.21,.098,16766878))}for(let p=0;p<4;p++){let r=4.3+p*4.54;t(i-a*.724,r,13.87,1.64,.62,27.92,10198426),t(i-a*1.47,r+1.28,13.87,.088,.065,27.92,2372669),e(i-a*1.53,r-.08,13.87,.1,.054,27.92,16770743);for(let c=0;c<16;c++)t(i-a*1.47,r+.731,.9+c*1.73,.065,1.125,.072,7440277)}for(let p=0;p<6;p++){let r=4.7+p*4.1;e(i-a*.161,15.2,r,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let a=0;a<12;a++){let i=a*2.45;t(0,22.2,i,23.6,.17,.19,2372669),t(0,21.41,i,23.6,.15,.146,7440277);for(let p=-5;p<=5;p++)t(p*1.89,21.81,i,2.07,.106,.132,7440277,0,0,p%2?.41:-.41);a%2&&e(0,22.44,i+.88,22.6,.097,.521,14610427)}for(let a=-6;a<=6;a++)t(a*1.75,21.98,13.96,.144,.3,28,7440277);for(let[a,i,p,r]of Ue){let c=p>r,f=Math.max(p,r),l=Math.min(p,r),h=(d,m,b,x,v,y,g,w=!1)=>(w?e:t)(a+(c?b:d),m,i+(c?d:b),c?y:x,v,c?x:y,g);h(0,.407,0,l*.964,.113,f*.987,2372669);for(let d of[-1,1])h(0,.202,f*.346*d,l*.803,.404,.159,2505285),h(0,.046,f*.346*d,l*.85,.09,.245,2503489),h(d*l*.389,.359,0,.028,.018,f*.916,16172663,!0),h(d*l*.458,.433,0,.041,.039,f,12301993);let u=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=l*.09*d;h(m,.494,0,l*.079,.078,f,u[(d+5)%5]),h(m,.538,0,l*.067,.012,f-.022,u[(d+7)%5]);for(let b of[-1,1])h(m,.545,b*f*.45,.013,.005,.013,2169367)}}}function Ll(t,e,o,n,s){let a=t.children[0];if(!a)return Object.assign(()=>{},{view:()=>null});let{mat:i,doors:p}=R1(a.material,e),[r,c]=ft(0,0),f=new t0,l=new t0,h=new t0,u=new t0;f.position.set(r,0,c),f.rotation.y=He,f.add(l,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-$0,h.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},b=new Oo;b.fog=n.fog,b.children.push(...n.children.filter(T=>T.isLight));let x,v=!1,y,g=!1,w=new Set,k=new K0;function M(T,A){let B=o.getRenderTarget(),j=o.getScissorTest(),G=T.frustumCulled;o.getScissor(k);try{A?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),T.frustumCulled=!1,b.children.push(T),o.render(b,s)}finally{b.children.pop(),T.frustumCulled=G,A?o.setRenderTarget(B):(o.setScissor(k),o.setScissorTest(j))}}function*P(T,A){if(v)return;let B=[];T.traverse(j=>{j.isMesh&&!w.has(j.material)&&(w.add(j.material),B.push(j))});for(let j of B){if(v||(o.compile(j,s,b),yield"day",v))return;if(A){x??(x=new Xo(1,1));let G=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(j,s,b)}finally{o.setRenderTarget(G)}yield"wet"}}if(A)for(let j of B){if(v||(M(j,!1),yield"main pixel",v)||(yield"settle",v)||(M(j,!0),yield"mirror pixel",v))return;yield"settle"}}function*S(T){yield*P(new Q(a.geometry,i),T),a.material=i;let A=new rt,B=new ls({color:16777215,emissive:2106669}),j=new r0;for(let[D,F,W]of[[u,"Cornices",Il],[l,"Entrance",ql],[h,"Mezzanine",jl]]){let R=Bl(D,F);W(R),R.finish(A,B,j),yield F,D===u&&(yield*P(D,T),t.add(D))}let G=(D,F,W,R)=>{let $=new u0(W,R),N=$.attributes.position;for(let Y=0;Y<N.count;Y++)$.attributes.uv.setXY(Y,(D+N.getX(Y))/24+.5,(F+N.getY(Y))/22.8);let O=new Q($,p);O.position.set(D,F,-.122),l.add(O)};G(0,13.35,24,18.9);for(let D of[-1,1])G(D*(12+Ft)*.5,1.95,12-Ft,3.9);yield*j1(l,h,o),yield"type",I1(h),yield"leaves",q1(h,d),L1(h,l,d),yield"surfaces",y=F1(f,d),yield"shoals",yield*P(f,T),x?.dispose(),w.clear(),t.add(f),t.userData.open=!0}let z;function C(T,A,B,j,G){let D=Math.hypot(T-r,A-c);if(!g){v=D<(B?318:214),z??(z=S(B));do{let F=z.next();g=F.done,t.userData.phase=F.value}while(v&&!g);g&&(z=null)}u.visible=D<(B?473:337),l.visible=g&&D<(B?310:198),h.visible=g&&D<(B?167:113),i.uniforms.openHall.value=h.visible?1:0,y&&(y.visible=h.visible),G&&h.visible&&(d.value=j)}return C.view=(T,A)=>{let B=h.visible&&_1(T);return B?(m.actor=A,m.sealed=B===2,m.sealed&&(u.visible=!1),m):null},C}var Xr=4.36,Vo=7.84,E1=1.07,Rn=2.31,Kr=.212,U1=.124,Yr=.031,po=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],Ro=(t,e=Xr)=>ft(Rt-e*Math.sin(t),Vt-e*Math.cos(t));function N1(t,e){let[o,n]=We(t,e);return Math.atan2(Rt-o,Vt-n)}function O1(t,e){let[o,n]=Ro(t,E1*e);return{x:o,z:n,y:Rn,scale:1-e*E1/Vo}}function Dl(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return po[n.index]},get target(){let c=n.memory;return c.bearing+c.sway*Math.sin(c.rate*o)},get delta(){return G0(n.angle,n.target)},get near(){return Math.abs(n.delta)<=U1},get perfect(){return Math.abs(n.delta)<=Yr},get score(){return n.points.reduce((c,f)=>c+f,0)+(n.points.length===po.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(c=>c===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:p,action:r,recover:i};function s(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function a(){let c=n.angle-Kr,[f,l]=Ro(c),h=-Math.PI/2-te-c,u=q(n.turn*Xr/.52,-1,1)*Math.PI/2,d=h+u,m=t.resetCamera?d:t.a+q(G0(t.a,d),-.16,.16);t.s.set([f,l,m,Math.abs(n.turn)*Xr,0])}function i(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?po[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,s(),a())}function p(c){if(t.sim.run(0,0,!1,!0,t.x-p0(t.z),!1),n.time+=K,n.feedback=Math.max(0,n.feedback-K),n.phase==="focus"){let f=q(c.turn||0,-1,1),l=Math.abs(n.delta);n.fine=!!c.brake,f&&(t.moving=!0),t.moving&&(t.time+=K),o+=K*(n.fine?.32:1);let h=n.fine?.216:.358+.852*q((l-.12)/.255,0,1),u=(!f||n.turn*f<0?9.6:5.35)*K;n.turn+=q(f*h-n.turn,-u,u),n.angle=G0(0,n.angle+n.turn*K),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}a()}function r(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===po.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,s();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let f=(Math.abs(n.delta)-Yr)/(U1-Yr);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*f))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}s(),a()}function Q1(){let t=new t0;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,s=14701880;I(t,0,0,0,.18,.094,.049,e,.009),I(t,0,.036,0,.181,.019,.051,o,.005),I(t,-.026,.046,0,.049,.023,.044,e,.006),I(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let f of[-1,1]){I(t,f*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let l=0;l<5;l++)I(t,f*.092,.009-.009*l,-.012,.005,.003,.034,n,.001);I(t,f*.079,-.036,.018,.018,.009,.018,s,.002)}for(let[f,l,h,u]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])s0(t,new X0(f,f,l,32),new l0({color:u,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let f=0;f<3;f++)I(t,.06,.015-.015*f,.026,.007,.008,.004,n,.001);I(t,-.009,-.003,.026,.118,.071,.009,396313,.004),I(t,-.009,-.003,.031,.109,.063,.002,y0(423293)),I(t,-.009,-.017,.032,.086,.012,.002,y0(742760));for(let f of[-1,1])I(t,-.009+f*.029,-.003,.033,.002,.025,.001,y0(9894108)),I(t,-.009,.014*f-.003,.033,.059,.002,.001,y0(9894108));let a=new r0({color:13757303});I(t,-.009,0,.034,.015,.006,.001,a),I(t,.062,.026,.027,.008,.003,.003,a),e0(t);let i=I(t,.061,.049,0,.026,.01,.023,s,.003),p=new _,r=new _,c=1;return function(l,h,u,d){if(t.visible=h.stage===9,!t.visible)return;l.body!==t.parent&&l.body.add(t);let m=h.summer,b=1-q(Math.abs(m.turn)/.86,0,1);c+=(b-c)*(1-Math.exp(-u*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;a.color.set(m.near?10682334:16100707),i.position.y=.049-.004*x;let v=.295+.306*c+(d?.004*Math.sin(h.time*3):0),y=-.359-.059*c;t.position.set(0,v,y),t.rotation.x=.13*c-.06,l.head.rotation.x+=.132*c,l.head.rotation.y*=.42;for(let g of l.sides){let w=g.s;p.set(w*.089,v-.005,y+.001),r.set(w*.53,-1,.11),As(g,p,r),g.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var Gl="#ffb442",Fl="#5fffe4";function Z1(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let s=e?Gl:Fl;n.lineCap="round",n.lineJoin="round";function a(c,f=6,l=0){typeof c=="string"&&(c=new Path2D(c)),l&&(n.globalAlpha=l,n.fillStyle=s,n.fill(c)),n.shadowColor=s,n.strokeStyle=s,n.lineWidth=f*2.75,n.shadowBlur=f*3,n.globalAlpha=.24,n.stroke(c),n.shadowBlur=f,n.globalAlpha=.88,n.lineWidth=f*1.64,n.stroke(c),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=f*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(c)}function i(c,f,l,h,u){let d=new Path2D;d.arc(c,f,l,0,Math.PI*2),a(d,h,u)}function p(c,f,l){n.save(),n.translate(c,f),n.scale(l/10,l/10),a("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(a("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),a("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),a("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),a("M-235 183 Q-205 164 -176 183 T-118 183",3),p(175,-153,18),p(222,-114,8),p(-345,80,11)):(a("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),a("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),a("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),a("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),a("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),p(-240,-145,14),i(-191,-106,8,4),p(292,85,12));else if(t===1)if(e)a("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),a("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),a("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),a("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),p(-310,-122,19),p(194,170,10);else{a("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),a("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let c of[-155,153])i(c,115,36,8),i(c,115,10,5,.9);a("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),p(315,-84,19),p(289,-137,8)}else n.save(),e||n.rotate(Math.PI),a("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),a("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),a("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),a("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),i(-146,-84,8,5,1),i(-230,-129,7,4),i(-260,-166,14,4),p(206,-183,13),p(337,-68,10),n.restore();e?i(0,0,22,5):i(0,0,6,6,1);let r=new Eo(o);return r.colorSpace=Xt,r.anisotropy=4,r}var $r=696,Jr=278,ts=5.02,Y1=t=>360/Math.PI*Math.atan(.5*t/Vo);function Vl(t,e,o,n){let s=n.width,a=n.height,i=new Uint8Array(s*a*4),p=new Xo(s,a,{colorSpace:Xt,samples:2}),r=o.clone();r.aspect=s/a,r.fov=Y1(ts/r.aspect),r.updateProjectionMatrix();let c=t.getRenderTarget();try{t.setRenderTarget(p),t.render(e,r)}finally{t.setRenderTarget(c)}return t.readRenderTargetPixelsAsync(p,0,0,s,a,i).then(()=>{let f=n.getContext("2d"),l=f.createImageData(s,a);for(let h=0;h<a;h++)l.data.set(i.subarray(h*s*4,(h+1)*s*4),(a-1-h)*s*4);f.putImageData(l,0,0),n.dataset.kind="print"}).finally(()=>p.dispose())}function Rl(t,e,o){let n=Q1(),s=new t0;s.name="Summer • glass negatives",t.add(s);let a=[],[i,p]=Ro(0,0),r=new u0(3.18,1.908,20,2);function c(m){m.uniforms.tankAxis={value:new Yo(i,p)},m.vertexShader=`uniform vec2 tankAxis;
`+m.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec2 origin = cameraPosition.xz - tankAxis;
      vec2 ray = (modelMatrix * vec4(transformed,1.)).xz - cameraPosition.xz;
      float a = dot(ray,ray);
      float b = dot(origin,ray);
      float c = dot(origin,origin) - 4.;
      float d = b*b-a*c;
      if(a>.0001 && d>0. && c>0.) {
        float hit = (-b-sqrt(d))/a;
        if(hit>0. && hit<1.) {
          vec4 film = projectionMatrix * vec4(mvPosition.xyz*hit,1.);
          gl_Position.z = film.z * gl_Position.w / film.w;
        }
      }
    `)}for(let m of[-1,1]){let b=new Q(r,new r0({side:X,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=c,b.renderOrder=9+m,b.name=m>0?"Summer • amber":"Summer • sea",a.push(b),s.add(b)}let f=new Map,l=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function u(m,b,x,v,y,g){if(n(v,b,y,g),s.visible=b.stage===9,!s.visible)return;let w=b.summer,[k,M]=Ro(w.phase==="review"?w.angle:N1(x.x,x.z)+Kr,Vo);m.position.set(k,Rn,M),m.lookAt(i,Rn,p);let P=Math.max(5.23*m.aspect,l.matches?8.92:5.84);h!==P&&document.querySelector("#lens").style.setProperty("--printWidth",100*ts/P+"vw"),h=P,m.fov=Y1(P/m.aspect);let S=w.target;for(let z=0;z<2;z++){let C=a[z],T=w.index*2+z;f.has(T)||f.set(T,Z1(w.index,z===1)),C.material.map=f.get(T),C.material.opacity=.14+.85*q((Math.cos(w.delta)+.15)/.84,0,1);let A=O1(S,z===1?1:-1);C.position.set(A.x,A.y,A.z),C.rotation.y=He+Math.PI+S,C.scale.setScalar(A.scale)}}function d(m,b){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=$r,x.height=Jr,m.pictures.push(x);let v=o.domElement,y=2*Vo*Math.tan(b.fov*Math.PI/360),g=ts/y*v.height,w=g*Jr/$r;x.getContext("2d").drawImage(v,(v.width-g)/2,(v.height-w)/2,g,w,0,0,$r,Jr),x.dataset.kind="frame",Vl(o,e,b,x).catch(()=>{})}return{frame:u,expose:d}}var Hn={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var X1=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
body.summerWalk #hud #touch :is([data-key='KeyR'], [data-key='KeyS'], [data-key='KeyW']),
body.summerWalk #hud #help span:last-child,
body.summerWalk #hud #help span:first-child :is(kbd:nth-child(1), kbd:nth-child(3)) {
  display: none !important;
}
body.summerWalk #hud #mapblock .location {
  display: none;
}
body.summerWalk #hud #mapblock {
  width: auto;
  bottom: 14px;
}
body.summerWalk #mission {
  border-color: #ffd58d;
}
body.summerWalk #chapter {
  color: #ffd58d;
}
#focusHUD {
  --photo: #ffdda0;
  position: absolute;
  inset: 0;
  pointer-events: none;
  color: var(--photo);
}
#focusHUD.centred {
  --photo: #71ffe2;
}
#focusHUD.precise {
  --photo: #f9ffff;
}
#lens {
  position: absolute;
  width: var(--printWidth, min(85.96vw, 95.985vh));
  aspect-ratio: 2.504;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
#lens i {
  position: absolute;
  width: 18px;
  height: 18px;
  border: 0 solid currentColor;
  filter: drop-shadow(0 1px 1px #0d2636);
}
#lens i:first-child {
  top: 0;
  left: 0;
  border-width: 2px 0 0 2px;
}
#lens i:nth-child(2) {
  top: 0;
  right: 0;
  border-width: 2px 2px 0 0;
}
#lens i:nth-child(3) {
  left: 0;
  bottom: 0;
  border-width: 0 0 2px 2px;
}
#lens i:last-child {
  right: 0;
  bottom: 0;
  border-width: 0 2px 2px 0;
}
#lens.blink {
  box-shadow: inset 0 0 30px #e3fff861;
}
#focusStrip {
  position: absolute;
  top: 72%;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(110deg, #06192eea, #0a2534ee);
  box-shadow: 0 8px 35px #0003;
  border: 1px solid #b6f7f635;
  border-radius: 18px;
  min-width: 248px;
  text-align: center;
  padding: 13px 20px 14px;
  backdrop-filter: blur(8px);
}
#focusDots {
  display: flex;
  gap: 6px;
  justify-content: center;
  height: 4px;
  margin: 0 0 8px;
}
#focusDots i {
  width: 28px;
  background: #fff3;
  border-radius: 4px;
}
#focusDots .active {
  background: var(--photo);
}
#focusDots .lit {
  background: #75f8da;
}
#focusHint {
  display: block;
  font-size: 19px;
  letter-spacing: -0.55px;
  font-weight: 820;
}
#focusBar {
  margin: 10px 2px 10px;
  height: 5px;
  background: #ffffff30;
  position: relative;
  border-radius: 4px;
}
#focusBar::before,
#focusBar i {
  content: '';
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 41.65%;
  right: 41.65%;
  background: #3ca88f;
  border-radius: 5px;
}
#focusBar i {
  left: 47.88%;
  right: 47.88%;
  background: #d0fcf4;
}
#focusBar b {
  position: absolute;
  inset: -4px auto -4px var(--aim);
  width: 4px;
  background: var(--photo);
  transform: translateX(-50%);
  box-shadow: 0 0 6px #091524b3;
  border-radius: 9px;
}
#focusCue {
  font-size: 13px;
  color: #d2e2e8;
  font-weight: 620;
  white-space: nowrap;
}
#retake {
  display: block;
  pointer-events: auto;
  cursor: pointer;
  border: 1px solid #e7fff638;
  background: #31636d60;
  color: #d9fff2;
  padding: 10px 12px;
  border-radius: 10px;
  margin: 9px auto 0;
  font:
    700 14px ui,
    sans-serif;
}
#focusHUD.review #focusBar {
  display: none;
}
#focusHUD.review #focusHint {
  margin-bottom: 4px;
}
body.summerWalk #hud #touch #use.framed {
  color: #082b3b;
  background: #85ffe4;
  border-color: white;
  box-shadow: 0 3px 20px #65ebd255;
}
#summerCard {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 15px;
  border: 1px solid #ffc87a42;
  background: #102637;
  border-radius: 15px;
  margin: 12px 0 0;
}
#viewPrint {
  display: block;
  flex: 0 0 32%;
  padding: 0;
  color: #ffda91;
  background: none;
  border: 0;
  min-width: 0;
}
#viewPrint span {
  display: block;
  margin-top: 8px;
  font-size: 12px;
}
#summerCard img {
  display: block;
  width: 100%;
  box-shadow: 0 4px 12px #040f1f9c;
  transform: rotate(-3deg);
  height: auto;
  -webkit-touch-callout: default;
  user-select: auto;
}
#summerCard strong {
  color: #ffda91;
  font-size: 20px;
}
#summerCard p {
  font-size: 14px;
  color: #b7d4e5;
  margin: 6px 0 11px;
  word-break: keep-all;
  line-height: 1.4;
}
.summerLinks {
  display:flex;
  flex-wrap: wrap;
  gap: 6px;
}
#copyMission, #savePrint {
  display: flex;
  align-items:center;
  min-height: 44px;
  justify-content:center;
  line-height: 1.15;
  white-space: nowrap;
  font-size: 14px;
  text-decoration: none;
  color: #0b2c33;
  border-radius: 9px;
  font-weight: 800;
  background: #aaffdd;
  padding: 8px 12px;
}
#copyMission {
  color: #d9fff2;
  background: #234457;
  border: 1px solid #edfff63d;
}
#copyMission:hover {
  background: #315a68;
}
#savePrint:hover {
  background: #fff3bd;
}
@media (pointer: coarse), (max-width: 820px) {
  body.summerWalk #hud #touch .right,
  body.summerWalk #hud #touch .side {
    display: contents;
  }
  body.summerWalk #hud #touch #use,
  body.summerWalk #hud #touch #hand {
    position: fixed;
    right: max(env(safe-area-inset-right), var(--edge));
    left: auto;
    top: auto;
    transform: none;
    height: clamp(50px, 13.5vw, 65px);
    width: clamp(80px, 21vw, 105px);
    grid-area: auto;
    bottom: max(20px, env(safe-area-inset-bottom));
    border-radius: 18px;
    font-size: 17px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  body.summerWalk #hud #touch #hand {
    height: clamp(43px, 11vw, 50px);
    bottom: calc(max(20px, env(safe-area-inset-bottom)) + clamp(50px, 13.5vw, 65px) + 8px);
    font-size: 14px;
  }
  body.summerWalk #hud #mapblock {
    left: 50% !important;
    bottom: calc(3px + env(safe-area-inset-bottom)) !important;
    transform: translateX(-50%);
    width: 136px !important;
    text-align: center;
    font-size: 8px;
  }
  body.summerWalk #hud #mapblock a {
    white-space: nowrap;
  }
  #focusStrip {
    top: 65%;
    min-width: 218px;
    padding: 11px 14px;
  }
  #focusHint {
    font-size: 17px;
  }
  #focusCue {
    font-size: 12px;
  }
  #retake {
    padding: 8px 14px;
    margin: 5px auto 0;
  }
  #summerCard {
    gap: 14px;
    padding: 11px;
  }
  #summerCard strong {
    font-size: 17px;
  }
  #summerCard p {
    font-size: 12px;
  }
  #copyMission, #savePrint {
    font-size: 13px;
    padding: 7px 8px;
  }
}
@media (max-width: 468px) {
  #copyMission, #savePrint {
    flex: auto;
  }
}
@media (orientation: portrait) and (max-width: 649px) {
  body.summerWalk #hud #radio {
    left: var(--edge);
    right: var(--edge);
    top: calc(max(env(safe-area-inset-top), 10px) + 143px);
    max-width: none;
  }
  body.summerWalk #hud #mission {
    top: calc(max(env(safe-area-inset-top), 10px) + 60px);
    padding: 8px 10px;
  }
  body.summerWalk #hud #line {
    font-size: 14px;
    line-height: 1.4;
  }
  body.summerWalk #hud #speakerPic {
    width: 46px;
    height: 46px;
  }
  #focusStrip {
    top: 62%;
    left: auto;
    right: var(--edge);
    transform: none;
    width: min(240px, 63vw);
    min-width: 0;
  }
}
@media (orientation: portrait) and (max-height: 710px) {
  body.summerWalk #hud #radio {
    top: 119px;
    padding: 8px;
  }
  body.summerWalk #hud #line {
    font-size: 12px;
  }
  body.summerWalk #hud #mission {
    top: 58px;
  }
  body.summerWalk #hud #sub {
    display: none;
  }
  #focusStrip {
    padding: 7px 6px;
    border-radius: 11px;
    top: 61%;
  }
  #focusDots {
    margin-bottom: 4px;
  }
  #focusHint {
    font-size: 15px;
  }
  #focusBar {
    margin: 7px 0;
  }
  #focusCue {
    font-size: 11px;
  }
}
@media (orientation: landscape) and (max-height: 600px) {
  body.summerWalk #hud #radio {
    top: max(12px, env(safe-area-inset-top));
    bottom: auto !important;
    right: auto;
    transform: translateX(-50%) !important;
    max-width: min(45vw, 352px) !important;
    left: 50% !important;
    width: min(45vw, 352px) !important;
    padding: 6px 10px;
    gap: 7px;
  }
  body.summerWalk #hud #radio #speakerPic {
    height: 37px;
    width: 37px;
  }
  body.summerWalk #hud #radio #line {
    font-size: 12px;
    line-height: 1.32;
  }
  body.summerWalk #hud #radio #speakerRole {
    display: none;
  }
  body.summerWalk #mission {
    top: max(66px, calc(var(--edge) + 52px));
    min-width: 0;
    padding: 6px 12px;
  }
  body.summerWalk #sub {
    display: none;
  }
  body.summerWalk #goal {
    font-size: 15px;
  }
  #focusStrip {
    top: auto;
    bottom: calc(17px + env(safe-area-inset-bottom));
    padding: 8px 13px;
    min-width: 206px;
    border-radius: 12px;
  }
  #focusDots {
    margin-bottom: 5px;
  }
  #focusHint {
    font-size: 15px;
  }
  #focusCue {
    font-size: 11px;
  }
  #focusHUD.review #focusCue {
    display: none;
  }
  #retake {
    padding: 6px 13px;
    font-size: 13px;
  }
}

@media (max-height: 814px) {
  body.summerWalk #hud #help {
    display: none;
  }
}
@media (orientation: portrait) and (max-height: 715px) {
  #focusHUD.review #focusCue {
    display: none;
  }
  #focusHUD.review #focusStrip {
    padding: 6px;
  }
  #focusHUD.review #retake {
    padding: 8px 14px;
  }
}
@media (orientation: landscape) and (max-height: 600px) and (max-width: 940px) {
  body.summerWalk #hud header .identity div,
  body.summerWalk #hud header #medals {
    display: none;
  }
  body.summerWalk #hud header .identity {
    width: auto;
  }
}
@media (orientation: landscape) and (max-height: 600px) and (max-width: 630px) {
  body.summerWalk #hud header #fullscreen {
    display: none;
  }
  body.summerWalk #hud #radio {
    padding: 5px 7px;
  }
}
@media (min-aspect-ratio: 9/10) and (max-aspect-ratio: 3/2) and (min-height: 601px) and (pointer: coarse) {
  #focusStrip {
    top: 68%;
  }
}
`;var h0=t=>document.getElementById(t),es=(t,e)=>{let o=h0(t);o.textContent!==e&&(o.textContent=e)};function _l(t,e,o){let n=t.stage===9&&t.summer,s=h0("focusHUD");if(n&&!h0("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=X1,document.head.append(h)}if(De&&De!==t.summer&&K1(),!n&&s.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),s.hidden=!n,!n){h0("stick").dataset.cue="",h0("use").classList.remove("framed");return}let a=n.phase==="review",i=n.near||a,p=n.delta>0;s.classList.toggle("review",a),s.classList.toggle("centred",i),s.classList.toggle("precise",n.perfect),h0("retake").hidden=!a,h0("use").classList.toggle("framed",i),h0("stick").dataset.cue=i?"":p?"KeyD":"KeyA";for(let[h,u]of[...h0("focusDots").children].entries())u.classList.toggle("lit",n.points.length>h),u.classList.toggle("active",h===n.index);let r=n.feedback>0&&!i,c=a?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:i?n.perfect?"은빛 초점":"초점이 맞았어요":r?p?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":p?"오른쪽으로　→":"←　왼쪽으로";es("focusHint",c);let f=Math.tanh(n.delta*1.45);h0("focusBar").style.setProperty("--aim",(50+f*47).toFixed(2)+"%");let l=a?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":i?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";es("focusCue",l),h0("lens").classList.toggle("blink",o&&a&&n.time<.19)}function El(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",s="#233f4a",a="#006d68",i="#ed6438";function p(b,x,v,y,g){o.fillStyle=g,o.fillRect(b,x,v,y)}function r(b,x,v,y,g=s,w=650,k=975,M="ui"){o.fillStyle=g,o.font=w+" "+y+"px "+M+", Arial, sans-serif",o.fillText(b,x,v,k)}function c(b,x,v){p(b,x,v,2,"#96a49b")}p(0,0,1080,1350,"#faf4df"),p(0,0,1080,15,a),r("심야선    /    여름 우편국",50,67,25,a,850),r("TEHERAN–RO    •    SEOUL     05",675,66,22,a,850,355,"Arial"),c(50,87,980),r("유리 속의 여름",48,167,71,n,850),r("윤해솔    ×    윤별",747,157,29,s,700,283);let f=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let x=202+b*291,v=b===1,y=v?50:746,g=x+35;o.drawImage(t.pictures[b],v?334:50,x,696,278),p(y,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),r("0"+(b+1),y+26,g+12,31,v?a:s,850),r("+"+t.points[b],y+194,g+10,25,s,700),r(po[b].title,y+26,g+72,35,n,840,236),c(y+26,g+94,230),f[b].forEach((w,k)=>r(w,y+26,g+143+38*k,25,s,580,233))}c(50,1090,980),r("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),r("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,a,680,697),r("심야선    /    "+t.score+"점",50,1294,28,n,800),r("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,s,650,364);let l=Hn.rows.length,h=Math.floor(240/(l+8)),u=(l+8)*h,d=1030-u,m=1111;return p(d,m,u,u,"#fff"),Hn.rows.forEach((b,x)=>{for(let v=0;v<l;v++)b[v]==="1"&&p(d+h*(v+4),m+h*(x+4),h,h,n)}),p(0,1339,1080,11,i),e.toDataURL("image/jpeg",.955)}function Ul(){let t=h0("photoSheet"),e=h0("printShot"),o=h0("photoSave");if(t.open||!h0("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),s=o.textContent,a=e.alt;t.setAttribute("aria-label","엽서 미리보기"),h0("photoClose").onclick=()=>t.close(),e.alt=h0("keepsake").alt,e.src=o.href=h0("savePrint").href,o.download=h0("savePrint").download,o.textContent="엽서 저장 ↓",h0("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=a,o.textContent=s,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var De;function K1(){h0("keepsake").removeAttribute("src"),h0("savePrint").removeAttribute("href"),De=null}function Nl(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(h0("summerCard").hidden=!n,n&&De!==o){let a=El(o);h0("keepsake").src=a,h0("savePrint").href=a,h0("copyMission").dataset.link=Hn.address,h0("viewPrint").onclick=Ul,De=o}if(De&&De!==o&&K1(),e!=="end"||o?.phase!=="done")return;h0("panel").querySelector("h2").textContent="한 정거장 더",es("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let s=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(a=>hs[a]).join(" · ")+"</div>":"";h0("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([a,i])=>"<span><strong>"+i+"</strong>"+a+"</span>").join("")+"</div>"+s}var si={};ai(si,{actRescue:()=>g1,alleyEnding:()=>oi,alleyHUD:()=>ei,echoAction:()=>jr,echoCoach:()=>$1,echoControls:()=>Ja,echoDestination:()=>Qa,echoEnding:()=>ri,echoHUD:()=>ni,echoPrompt:()=>Za,echoText:()=>J1,endingShot:()=>ne,instructions:()=>ti,loadSide:()=>z1,openPaper:()=>Rr,paperAction:()=>s1,paperCoach:()=>f1,paperControls:()=>i1,paperPrompt:()=>n1,paperRoute:()=>Mt,paperText:()=>l1,rescueControls:()=>w1,rescuePrompt:()=>lo,rescueTarget:()=>Fn,rescueText:()=>k1,resetRescue:()=>Gn,restartEcho:()=>Cn,rollCredits:()=>Xa,saveSide:()=>T1,startEcho:()=>Oa,startRescue:()=>Or,updateEcho:()=>t1,updatePaper:()=>c1,updateRescue:()=>M1});function Ol(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return Do(e,e.truck.z+e.truck.v*.44);case"pass":return W0+j0[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return Z0[It(e.primary)].lane;default:return 0}}function $1(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=Ol(t),s=t.steeringAssist&&t.lane!==null?-t.lane:p0(t.z)-t.x;if(n&&Math.abs(n-s)>1.93){let a=n>s;return{code:a?"KeyD":"KeyA",msg:(a?"→ ":"← ")+(e?"한 번":"짧게 "+(a?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&qn(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function J1(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",s=n+"   ·   "+o+" / 3",a=p0(t.z)-t.x;if(e.phase==="seek"){let i=Math.round(qn(t)),p=t.z<j0[o].open&&i<=56;return[s,Math.abs(a-qt(e))>1.86?"발신차 뒤로 이동":i>51?"발신차 따라잡기":p?"속도 유지":"신호 수신 중",p?"수신 구간까지  "+Math.ceil(j0[o].open-t.z)+" m":"간격  "+i+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[s,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[s,(j0[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[s,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+Z0[ie(t)].name+"  ·  "+Math.max(0,Math.round(ae-t.z))+" m"]:e.phase==="bonus"?[n,Z0[It(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(qe-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(In-t.z))+" m"]}var jt=t=>document.getElementById(t),fe=(t,e)=>{jt(t).textContent!==e&&(jt(t).textContent=e)};function ti(t,e){let o=t.rescue;if(at(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let a=n.direction>0?"D":"A";return{code:"Key"+a,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+a)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||lo(t)==="같이 탑승")||o.phase==="trail"&&x0(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+lo(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function ei(t,e){let o=t.stage===6?t.rescue:null;jt("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let s=o.next,a=at(o);if(jt("turnPanel").classList.toggle("onFoot",!a),a){let i=s?s.enter-o.u:1/0,p=i<=55&&!o.locked&&!o.manual;fe("turnLead",o.leg?"귀환":"수색"),fe("turnStatus",o.safe+" / 7"),jt("turnRange").hidden=!p,jt("turnPanel").classList.toggle("confirmed",o.locked),p&&(jt("turnNeedle").style.left=q((55-i)*100/55,.5,99.5)+"%"),fe("turnName",o.locked?"방향 입력 완료":s?(s.direction===1?"↱  ":"↰  ")+je(s.direction)+"  "+Math.max(0,Math.round(i))+" m":o.leg?"219번 정류장":"달빛 사진관")}else fe("turnLead","보리"),fe("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),jt("turnRange").hidden=!0,fe("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function oi(t){let e=t.rescue;jt("panel").querySelector("h2").textContent="마지막 승객",fe("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),fe("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(s=>s>=8).map(s=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][s-8]);jt("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([s,a])=>"<span><strong>"+a+"</strong>"+s+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var nt=t=>document.getElementById(t),os=(t,e)=>{nt(t).textContent!==e&&(nt(t).textContent=e)};function ni(t){let e=t.echo,o=t.stage===7;if(nt("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,s=n==="ready",a=n==="pass",r=n==="route"?ie(t):n==="bonus"?It(e.primary):null,c=j0[e.index],f=n==="seek"&&Math.abs(qt(e)-W0)>2.15,l=s?"접속 가능":a?c.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?f?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";nt("echoHUD").dataset.tone=r||(s||a?"active":n),os("echoLabel",l),nt("echoLabel").hidden=!!r,nt("echoValue").hidden=!!r,nt("echoOptions").hidden=!r,r&&(nt("echoStation").classList.toggle("marked",r==="station"),nt("echoShuttle").classList.toggle("marked",r==="shuttle"));let h=a?1-e.readTime/7.5:f?Math.min(1,e.tracking/1.325):s?1:e.cached||e.hold;nt("echoProgress").hidden=!!r||n==="return"||n==="home",nt("echoFill").style.width=100*h+"%",os("echoValue",a?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let u=0;u<3;u++)nt("packets").children[u].classList.toggle("read",u<e.index)}function ri(t,e,o){let n=t.echo,s=n.primary==="station";nt("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":s?"한 층의 불빛":"막차는 간다",os("story","유령 주파수  ·  "+Z0[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let i=(s?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([f,l])=>'<div class="quote"><span class="portrait" data-face="'+Xn[f].tile+'"></span><div><b>'+Xn[f].name+"</b><p>"+l+"</p></div></div>").join(""),p=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",r='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+p+"</p></div></div>",c=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);nt("outcome").innerHTML=i+r+c+e}export{ml as alleyDecor,Yc as callCamera,Qc as callHUD,Wc as createGarage,zr as createHead,Hi as drivingSuit,sl as echoScene,vl as hallMap,dc as lineMotion,Dl as openSummer,Jc as paperCamera,$c as paperScene,Zc as poseLastCall,Dc as runner,Xi as seatedAscent,Ll as steelScene,si as stories,_l as summerHUD,Nl as summerPanel,Rl as summerScene};
