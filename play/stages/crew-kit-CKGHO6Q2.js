import{Da as $1,Fa as Eo,H as Ge,I as Fe,N as Cn,Oa as J1,Pa as ts,Ra as v0,Sa as es,Ta as Dn,U as Bn,Ua as ro,V as W1,Va as jn,Xa as os,ea as Re,fa as V1,ga as He,ha as _1,i as Z,ja as C0,ka as $t,l as p0,la as We,m as gt,ma as Ho,na as Mt,oa as E1,pa as U1,qa as nt,r as I0,sa as st,ta as _o,u as An,ua as rt,v as ct,va as pt,w as R0,wa as K1,xa as Ln}from"./chunk-Q6CL7CQT.js";import{$ as Io,A as L1,Aa as qe,B as H,Ba as O0,C as D1,Ca as Dt,Da as jt,E as t0,Ea as Le,Eb as Q1,F as j1,Fa as Gt,Fb as X1,Ga as Ft,Gb as a0,Ha as Yt,Hb as P0,I as mt,Ia as H1,Ib as w0,Ja as De,Jb as I,Ka as Fo,Kb as R,La as je,Lb as f0,Mb as Y1,O as q0,P as O,Pa as Pn,Q as s0,Qb as Vo,R as G1,Ra as Kt,Rb as e0,S as l0,Sa as Ro,T as Bo,V as Ce,Y as F1,Z as u0,Za as In,a as Pa,ab as qn,ca as Nt,d as qt,da as qo,e as Tn,ea as L0,f as C1,h as J,i as q,ia as Ot,ib as D0,ja as Zt,jb as Ve,k as Po,kb as xt,l as B1,la as Lo,lb as ft,m as Lt,ma as Do,mb as N1,n as ot,na as R1,nb as Wo,o as V0,oa as le,ob as so,p as n0,pa as Be,pb as Rt,q as Co,qa as Qt,qb as Ht,r as Ut,ra as jo,rb as A0,s as I1,sa as Q,sb as _e,t as b0,ta as it,tb as O1,u as zn,ua as Go,v as N0,wa as Xt,wb as Z1,x as q1,y as K,ya as Ie,z as Sn,za as lt}from"./chunk-U2547Y4B.js";var{sin:Ca,cos:Ba,PI:Gn}=Math,T0=(t,e)=>Math.sign(t)*Math.abs(t)**e,ns=t=>Math.max(0,Math.min(1,t)),j0=t=>{let e=ns(t);return e*e*(3-2*e)};function ut(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let r=t[n],a=t[n+1],i=t[Math.max(0,n-1)],p=t[Math.min(o,n+2)],s=a[0]-r[0],c=ns((e-r[0])/s),f=c*c*(3-2*c),l=[];for(let h=1;h<r.length;h++){let u=(a[h]-i[h])/(a[0]-i[0]),d=(p[h]-r[h])/(p[0]-r[0]);l.push(r[h]+(a[h]-r[h])*f+s*c*(1-c)*((1-c)*u-c*d))}return l}var Fn=new Map;function Ia(t){return Fn.has(t)||Fn.set(t,new b0(t)),Fn.get(t)}var ao;function Rn(){return ao||(ao=new l0({vertexColors:!0,shininess:22,specular:2368298,side:K}),ao.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},ao)}function bt(t=1){let e=[],o=[],n=[],r=[],a=[];function i(f,l){let[h,u,d,m=1]=f;e.push(h*t*.001,u*.001,d*.001);let b=Ia(l);o.push(b.r*m,b.g*m,b.b*m)}function p(f,l,h,u,{flip:d=!1,loop:m=!1}={}){let b=d!==t<0;a.push({vertex:e.length/3,offset:n.length,n:f,m:l,reverse:b});for(let x=0;x<=l;x++){let v=x/l,y=e.length/3;for(let w=0;w<=f;w++){let g=w/f,k=h(g,v,w,x),M=e.length/3;if(i(k,typeof u=="function"?u(g,v,k):u),w&&x){let A=M-f-2,S=A+1,z=M-1;b?n.push(A,z,M,M,S,A):n.push(A,S,M,M,z,A)}}m&&r.push([y,y+f])}}function s(f,l,h,u=16,d=5,m=1){let b=new Ut(f.map(y=>new Q(...y))),x=b.computeFrenetFrames(u,!1),v=b.getSpacedPoints(u);p(d,u,(y,w,g,k)=>{let M=v[k],A=x.normals[k],S=x.binormals[k],z=typeof l=="function"?l(w):l,C=z*Ba(2*Gn*y),T=z*Ca(2*Gn*y)*m;return[M.x+C*A.x+T*S.x,M.y+C*A.y+T*S.y,M.z+C*A.z+T*S.z,.92+.08*Math.cos(2*Gn*y)]},h,{loop:!0})}function c(){let f=new n0;f.setAttribute("position",new H(e,3)),f.setAttribute("color",new H(o,3)),f.sheets=a,f.setIndex(n),f.computeVertexNormals();let l=f.attributes.normal,h=new Q,u=new Q;for(let[d,m]of r)h.fromBufferAttribute(l,d).add(u.fromBufferAttribute(l,m)).normalize(),l.setXYZ(d,h.x,h.y,h.z),l.setXYZ(m,h.x,h.y,h.z);return f}return{grid:p,cord:s,finish:c,get count(){return e.length/3}}}function Wt(t,e,o){let n=new O(e,Rn());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:kt,cos:Ee,PI:Jt,abs:il,exp:ss}=Math,qa=2237233,Ue=1382178,La=11824193,Da=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function ja(t,e){let{grid:o,cord:n,finish:r}=bt(t),a=e&&t<0,i=a?.743:e?.889:1,p=a?99:e?123:142,s=a?163:e?171:141,c=a?13:e?5:-5;function f(u,d,m=0){let[b,x,v]=ut(Da,d),y=T0(Ee(u),.613),w=T0(kt(u),.733),g=1.7*Ee(w*10.91-d*4.44)+1.32*kt(d*11.26+w*9.73),k=2.91*ss(-(((d-.29)/.08)**2)),M=s+d*p+w*(2.37+2.54*d),A=c+w*(b*i+1.19*kt(d*17.16+w*8.17))-3.76*w*ss(-((y/.32)**2));return[v+16-.00283*A*A+y*(x+m+g-k)-d*3.19,-M,A,.765+.15*y+.066*g-.124*k]}o(40,22,(u,d)=>f(u*Jt*2,d),(u,d)=>d<.109||d>.9?Ue:e?3749440:3224131,{loop:!0});for(let u of[0,1])o(40,5,(d,m)=>{let[b,x,v]=f(d*2*Jt,u),y=m*.986;return[b+(59-b)*y,x-(u?2:-2)*kt(m*Jt),v+(c-v)*y]},qa,{loop:!0,flip:!u});function l(u,d,m=0){let b=1.39*u*(1-.14*d**8),x=.016+d*(.345-.095*u*u)+.03*Ee(1.7*b),v=f(b,x,3.2+4.9*x+m);return v[1]+=6.89*(1-d),v[3]=.858+.13*kt(d*Jt)+.079*Ee(4.1*b),v}o(26,11,(u,d)=>l(2*u-1,d),(u,d)=>d>.92?Ue:3947339);let h=(u,d)=>Array.from({length:u+1},(m,b)=>d(b/u));for(let u of[.786,.966])n(h(19,d=>l(d*1.945-.972,u,.48)),u<.9?.66:1.26,u<.9?7758934:Ue,27,5);for(let u of[-1,1])n(h(13,d=>f((.93+.046*kt(d*Jt))*u,.313+.632*d,1.39)),1.32,Ue,19,5),n(h(13,d=>f(.853*u,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(u,d)=>{let m=l((u-.5)*.286,d*.747+.446,3.23+kt(Jt*d)*2.11);return m[0]+=d**4*5,m},(u,d)=>d>.63&&d<.8?e?La:9733749:Ue);for(let u of[-1,1]){let[d,m,b]=l(u*.483,.557,1.025);o(12,7,(x,v)=>{let y=2*Jt*x,w=Jt*(v*.963+.018);return[d+1.896*Ee(w),m+4.64*Ee(y)*kt(w),b+4.64*kt(y)*kt(w)]},(x,v)=>v>.288&&v<.46?6445147:Ue,{loop:!0,flip:!0})}return r()}var Hn=new Map;function Uo(t,e,o=!1){let n=e*(o?2:1);Hn.has(n)||Hn.set(n,ja(e,o)),Wt(t,Hn.get(n),"Canvas pouch")}function Tt(t,e,o,n){let r=new Lt;return r.position.set(e,o,n),t.add(r),r}function io(t,e,o,n,r,a=.061,i=1,p=null){let s=e.geometry,c=s.attributes.position,f=new Uint16Array(c.count*4),l=new Float32Array(c.count*4);for(let m=0;m<c.count;m++){let b=Math.max(.024,a-.367*c.getZ(m)*i),x=(n.position.y-c.getY(m))/b,v=j0(.5+x*.5);if(p){let y=1-.68*j0(.5+c.getZ(m)/.115),w=y*(1-j0(Math.abs(x))),g=y*j0(x)+(1-y)*v;l[4*m]=Math.max(0,1-g-w),l[4*m+1]=g,l[4*m+2]=w,f[4*m+2]=l[4*m+2]?2:0}else l[4*m]=1-v,l[4*m+1]=v;f[4*m+1]=l[4*m+1]?1:0}s.setAttribute("skinIndex",new Qt(f,4)),s.setAttribute("skinWeight",new H(l,4)),s.translate(o.position.x,o.position.y,o.position.z);let h=[o.position,o.position.clone().add(n.position)].map(m=>new q0().makeTranslation(-m.x,-m.y,-m.z)),u=[o,n];p&&(u.push(p),h.push(h[1].clone()));let d=new Zt(s,e.material);return d.name=r,d.bind(new Ot(u,h),new q0),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:Wn,sin:fe,PI:pe}=Math,Ga;function Fa(){let{grid:t,cord:e,finish:o}=bt();function n(a,i,p=0){let s=Math.max(0,1-a*a-i*i);return[a*(59+6*i),76*i+2,-52-26*s+30*a*a-6*i-p]}let r=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[a,i]of r.entries())t(48,i.length-1,(p,s,c,f)=>{let l=p*2*pe,[h,u]=i[f],d=h*T0(Wn(l),.87),m=h*T0(fe(l),.87),b=n(d,m,u);return b[3]=.8+.28*fe(pe*s)+.064*Wn(26*d)*fe(18*m),f||(b[2]-=a?0:14),b},(p,s)=>a===0?s<.47?2500398:1645089:s<.62?4211530:s<.89?2632499:1184799,{loop:!0});for(let[a,i,p]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let s=Array.from({length:41},(c,f)=>n(a*T0(Wn(pe*f/20),.87),a*T0(fe(pe*f/20),.87),i));e(s,.998,p,66,5)}for(let a=-2;a<=2;a++){let i=(s,c,f)=>{let l=(s-.5)*(1.23-.106*a*a),h=a*.215-.063+.218*l*l+c;return n(l,h,10.91+(1-l*l)*f)};t(26,10,(s,c)=>i(s,(c-.5)*.157,6.872*fe(pe*c)**1.06*Math.max(0,fe(pe*s))**.51),(s,c)=>c>.79?2697776:5066578,{flip:!0});let p=Array.from({length:13},(s,c)=>i(c/12,.099,1.48));e(p,s=>.411+.83*fe(pe*s),1710884,16,5)}for(let a of[-1,1])e([n(.036*a,.559,12.2),n(.18*a,.589,12.2)],1.59,15106882,5);return o()}function rs(t){Wt(t,Ga??(Ga=Fa()),"Ascent • impact pad")}function No(t,e,o,n,r){let a=new R1(new ImageData(new Uint8ClampedArray([...o,255]),1,1));a.colorSpace=Nt,a.anisotropy=n,a.needsUpdate=!0;let i=0,p=!1,s=!1,c;async function f(h,u){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=h;try{await d.decode()}catch{u===2&&i<2&&!t.startsWith("data:")&&(window.addEventListener("online",l),s||(s=!0,c=setTimeout(l,3e3)));return}finally{u===2&&(p=!1)}i>=u||(i=u,a.dispose(),a.image=d,a.needsUpdate=!0,performance.mark(r+(u===1?"-small":"-full")),i===2&&(clearTimeout(c),window.removeEventListener("online",l)))}function l(){p||i===2||(clearTimeout(c),p=!0,f(t,2))}return f(e,1),l(),a}var as="data:image/webp;base64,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";var{sin:Z0,cos:Oo,PI:Vt,abs:Vn,exp:Ha}=Math,he=1185054,ue=1843245,is=3159881,Zo=4671569,_n=13529404,Wa=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],Va;function _a(){let{grid:t,cord:e,finish:o}=bt(),n=(p,s)=>Array.from({length:p+1},(c,f)=>s(f/p)),r=p=>Ha(-p*p),a=(p,s,c=0)=>{let[f,l,h]=ut(Wa,s),u=T0(Z0(p),.696),d=T0(Oo(p),.678),b=(r((s-151)/17)+r((s-244)/24)+.76*r((s-51)/33))*(1.82*Z0(13.1*p+.32*s)+1.13*Z0(19*p-.196*s))+.92*Oo(7.9*p+.162*s);return[u*(f+c+b),156-s+1.52*Z0(7*p+.041*s)*Vn(u),h+d*(l+c+b),.887+.093*b+.114*d]};t(64,58,(p,s)=>a(Vt*2*p,s*306),(p,s)=>s<.04||s>.931?ue:Vn(Z0(2*Vt*p))>.87?2632764:3290182,{loop:!0,flip:!0});for(let p of[0,306])t(56,5,(s,c)=>{let[f,l,h]=a(2*Vt*s,p);return[f*(1-.998*c),l+(p?-1:1)*Z0(Vt*c),h+(36-h)*c]},ue,{loop:!0,flip:!p});function i(p,s,c=0){let f=p*2-1,l=2*s-1,h=1-.211*Vn(l)**3.91;return[f*96*h,122-s*246-7.9*f*f+3.29*Z0(f*Vt),111+8.7*(1-f*f)-2.9*l**4-12.92*f**4+c,.92+.061*Oo(11*f+s*7.31)]}t(38,42,(p,s)=>i(p,s),(p,s)=>p<.052||p>.948||s<.062||s>.934?ue:2632504,{flip:!0});for(let p of[0,1]){let s=.02+.036*p,c=[...n(36,f=>i(s+(1-2*s)*f,s,1)),...n(35,f=>i(1-s,s+(1-2*s)*(f+.02)/1.02,1)),...n(26,f=>i(1-s-(1-2*s)*(f+.02)/1.02,1-s,1)),...n(35,f=>i(s,1-s-(1-2*s)*(f+.02)/1.02,1))];e(c,p?1.03:3.04,p?Zo:he,139,6)}for(let p of[-1,1]){let s=function(u,d,m=0){let b=p*(1.151+.772*(1-u)**10+.205*u**8+.087*Z0(u*5.3)+m);return a(b,10+282*u,d)};for(let u of[-.043,.043])e(n(31,d=>s(d,2.2,u)),2.87,he,61,7);e(n(32,u=>s(u,2.91)),1.94,6906730,61);let c=p<0?.195:.289,[f,l,h]=s(c,4.38);e([[f,l+7,h],[f+4*p,l+1,h+4],[f,l-8,h+2]],3.25,Zo,8,6),e([[f,l+2,h+5],[f+8*p,l-15,h+6],[f+9*p,l-30,h],[f+5*p,l-27,h],[f+2*p,l-8,h+5]],1.57,_n,17,5);for(let u of[138,249]){let d=(m,b)=>a(p*(.646+1.83*m),u+b*25.4-5.1*Z0(4.63*m),5.75);t(29,7,d,(m,b)=>b<.2||b>.8?he:ue,{flip:p>0});for(let m of[.116,.86])e(n(19,b=>d(b,m)),.713,Zo,28,4);for(let m of[0,.99])e(n(7,b=>a(p*(.73+b*.289),u+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,b=>a(p*m,u+25.5*b-3,9)),2.37,6444891,7);e(n(6,m=>a(p*.911,u+25.53*m-3,9.26)),1.81,_n,8)}t(18,21,(u,d)=>{let m=p*(1.506+.541*(u-.5));return a(m,171+d*91,5.31+6.13*Z0(d*Vt))},(u,d)=>d<.08?he:d<.16?11186357:d<.198?_n:ue,{flip:p>0})}for(let[p,s,c]of[[65,71,43],[-54,78,38]])t(48,8,(f,l)=>{let h=2*Vt*f,u=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(l*8)];return[s*u*T0(Oo(h),.415),p+c*u*T0(Z0(h),.403),122.63+(l>.55?3.23*Z0((l-.55)*11):0)-52*Math.max(0,l-.75)*2]},(f,l)=>l<.581?ue:l<.724?Zo:he,{loop:!0,flip:!0});return o()}function cs(t){Wt(t,Va??(Va=_a()),"219 • field receiver")}function ls(t,e){let{grid:o,cord:n,finish:r}=bt();for(let i of[-1,1]){let p=[];for(let f=0;f<=8;f++){let l=f/4-1,h=(d,m,b)=>[d*i,m,b],u=(d,m,b,x)=>e(d,(m+l*b)*i,x).map(v=>v*1e3);p.push([h(93,158+l*13,138),h(135,141+l*12,83),h(157,128+l*12,49),h(168,127+l*13,5),h(161,134+l*13,-35),h(147+l*4,153+l*11,-60),u(441,88,7,.011),u(415,85,7,.012),u(391,84,8,.011),u(360,85,9,.013),u(328,89,11,.014),u(308,81,12,.014),u(284,78,12,.014),u(258,78,14,.013),u(243,76,12,.014),h(103+l*19,472-l*6,-27),h(102+l*19,481-l*5,4),h(102+l*18,471-l*5,41),h(101+l*17,453-l*4,66),h(89+l*18,415,92),h(76+l*16,395,119),h(68+l*15,371,142)])}let s=p.map(f=>f.map((l,h)=>[h,...l])),c=(f,l)=>ut(s[f],l*(s[f].length-1));o(8,72,(f,l,h)=>[...c(h,l),.76+.218*Z0(f*Vt)],f=>f<.14||f>.86?ue:is,{flip:i>0});for(let f of[0,8,2,6])n(Array.from({length:49},(l,h)=>c(f,h/48)),f===0||f===8?1.78:.621,f===0||f===8?he:6707019,62,4)}let a=(i,p)=>e(285+11*p+1.58*Z0(i*Vt),-83+i*166,.024).map(s=>s*1e3);o(41,6,a,(i,p)=>p<.18||p>.82?he:is);for(let i of[.12,.88])n(Array.from({length:28},(p,s)=>a(s/27,i)),.872,5524296,36,4);Wt(t,r(),"219 • padded straps")}var{sin:_0,cos:co,PI:Q0,exp:Ea,abs:vl}=Math,de=t=>Ea(-t*t),Qo=1381922,Ua=2368563;var Xo=3618630,fs=2697010,ps=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],Na=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],Oa=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function Za(t){let e=bt(t),{grid:o,cord:n}=e,r=[],a=[[0,0,0]],i=[-1],p=(x,v,y,w=0)=>{let g=a.length;return a.push([x*t,v,y]),i.push(w),g},s=(x,v,y=0)=>{let[w,g,k]=ut(Na,v),M=co(x),A=_0(x),S=2.77*de((v-57)/23)*Math.max(0,-A);return[T0(M,.81)*(w+y)+.85*_0(v*.066),-v,k+T0(A,.87)*(g+S+y)]};o(32,34,(x,v)=>{let y=2*Q0*x,w=-33+136*v;return[...s(y,w,.37*_0(w*.65+1.83*y)),.817+.17*Math.max(0,co(y))]},(x,v)=>v<.41?Qo:Ua,{loop:!0}),o(36,10,(x,v)=>s(x*Q0*2,-20+31*v+5*_0(x*2*Q0),2.1+1.46*_0(v*Q0)),(x,v)=>v<.18||v>.82?Xo:Qo,{loop:!0}),o(14,7,(x,v)=>{let y=(x-.5)*1.57;return s(y,-14+19*v+5*_0(y),4.25+1.93*_0(v*Q0)*_0(x*Q0))},Xo);for(let x of[0,6.4])n(Array.from({length:8},(v,y)=>s(-.38+.12*y,x-11+.37*y,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(y,w)=>{let g=Math.abs(y-.5)*2,k=33+10*g**2+(ps[x][0]-28-15*g**2)*w,M=(x-1.5)*.479+(y-.5)*(.289+.193*w)*(.578+.42*_0(Q0*w)),A=5.13*de((w-.72)/.273)+2.31*w;return[...s(M,k,.53+A*_0(Q0*y)**.77*_0(Q0*w)**.52),.767+.231*_0(Q0*y)]},x%2?3552322:3158334);let v=Array.from({length:9},(y,w)=>s((x-1.5)*.477-.169-.046*_0(w*Q0/8),32+w*6.1,1.07));n(v,.74,x%2?6443329:1316641,11,4)}let c=e.count;for(let[x,[v,y,w,g,k,M]]of ps.entries()){let A=p(0,-v,M);p(0,-v-y,M,A),p(0,-v-y-w,M,A+1);let S=y+w+g,z=e.count,C=(T,P,B=0)=>{let L=k*(1.036-.197*P+.065*de((P-.44)/.082)+.071*de((P-.76)/.086)),F=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,P)-.854)/.146)**2)),D=L*F+B;return[co(T)*D,-v-S*P,M+_0(T)*D*.944+(x-1.5)*1.68*P]};o(14,22,(T,P)=>{let B=.048*co(P*79)*de((P-.45)/.109),L=C(Q0*2*T,P,B*6),F=.95-.17*de((P-.45)/.041)-.16*de((P-.762)/.041)+B;return[...L,F]},(T,P)=>P>.835?Qo:Math.cos(T*2*Q0)>-.07?fs:1776677,{loop:!0});for(let T of[-1,1])n(Array.from({length:10},(P,B)=>C(T*1.234,.018+B*.101,.09)),.49,Xo,14,4);r.push([z,e.count,A])}let f=p(-10,-48,-23);p(-23,-72,-40,f),p(-28,-99,-48,f+1);let l=e.count,h=(x,v,y=0)=>{let w=34+v*85,[g,k,M]=ut(Oa,w);return[g+(M+y)*co(x),-w,k+(M+y)*_0(x)]};o(19,26,(x,v)=>h(2*Q0*x,v),(x,v)=>v>.682?Qo:fs,{loop:!0}),n(Array.from({length:11},(x,v)=>h(-1.33,v*.087,.1)),.65,Xo,16,5),r.push([l,e.count,f]);let u=e.finish(),d=u.attributes.position,m=new Uint16Array(d.count*4),b=new Float32Array(d.count*4);for(let x=0;x<c;x++)b[x*4]=1;for(let[x,v,y]of r)for(let w=x;w<v;w++){let g=d.getY(w)*1e3,k=0;for(;k<2&&g<(a[y+k][1]+a[y+k+1][1])*.5;)k++;let M=y+k,A=j0(.5+(a[M][1]-g)/(k?13:21)),S=w*4;m[S]=A<1?i[M]:M,m[S+1]=A>0&&A<1?M:0,b[S]=A===1?1:1-A,b[S+1]=A===1?0:A}return u.setAttribute("skinIndex",new Qt(m,4)),u.setAttribute("skinWeight",new H(b,4)),{geometry:u,parents:i,joint:a}}var En=new Map;function Yo(t,e){En.has(e)||En.set(e,Za(e));let{geometry:o,parents:n,joint:r}=En.get(e),a=r.map(()=>new Lt),i=[];for(let s=0;s<a.length;s++){let c=a[s],f=n[s];c.name=(e<0?"Left":"Right")+" glove "+s,c.position.fromArray(r[s]).multiplyScalar(.001),i.push(new q0().makeTranslation(-c.position.x,-c.position.y,-c.position.z)),s&&c.position.sub(new Q().fromArray(r[f]).multiplyScalar(.001)),(s?a[f]:t).add(c)}let p=new Zt(o,Rn());p.name=e<0?"Left glove":"Right glove",p.userData.keep=!0,p.frustumCulled=!1,p.bind(new Ot(a,i),new q0),t.add(p),t.userData.grip=(s,c=s)=>{for(let f=0;f<4;f++){let l=1+f*3,h=f?s:c;a[l].rotation.set((1.5-f)*.036*(1-h),0,-e*(.046+(.85+f*.064)*h)),a[l+1].rotation.z=-e*(.054+1.28*h),a[l+2].rotation.z=-e*(.026+.875*h)}a[13].rotation.set(-.23*s,.27*e*s,-e*.096),a[14].rotation.set(-.416*s,0,.122*e*s),a[15].rotation.x=-.194*s},t.userData.grip(.267)}var Qa=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],Xa=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function Un(t,e,o,n,r){let a=ut(t?Xa:Qa,e),i=n?-r:r;return a[(n?0:2)+(i>0?1:0)]+i*o*a[4]}var{abs:kl,sin:E0,cos:at,PI:M0,exp:Zn}=Math,us=1316386,hs=2301736,Ya=3354683,ds=4736338,Ka=4405568,ms=12348983,$a=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],Ja=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function bs(t,e,o,n=0){let[r,a,i]=ut(t,e),p=E0(o),s=at(o),c=T0(p,.843),f=T0(s,.787),l=(i-a)*.5-f*((i+a)*.5+n),h=j0((-e-12)/41),u=.103*Zn(-(((l+18)/39)**2))*(1-.7*p),d=r*(1+h*(.095*s-.06-u))+n,m=c*d-8*h*j0((-l-104)/78)+2.1*h*s,b=h*(8.2*j0((-l-149)/49)+2.3*j0((l-41)/30));return[m,e+b,l]}var zt=(t,e,o=0)=>bs($a,t,e,o),Nn=(t,e,o=0)=>bs(Ja,t,e,o),xs=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*M0/e));function ti(t=1){let{grid:e,cord:o,finish:n}=bt(t);e(52,50,(s,c)=>{let f=-78+177*c,l=s*2*M0,h=.77*at(f*.321+.37*E0(l*7))*Zn(-(((f-16)/32)**2));return[...zt(f,l,h),.92+.066*E0(4*l+f*.051)+h*.054]},(s,c)=>c<.42?hs:Ya,{loop:!0}),e(54,16,(s,c)=>Nn(-92+25*c,2*M0*s),us,{loop:!0}),e(54,5,(s,c)=>Nn(-84+8*c,2*M0*s,1.21),ds,{loop:!0}),e(54,2,(s,c)=>{let[f,l,h]=Nn(-92,2*M0*s);return[f*(1-.997*c),l,-62+(h+62)*(1-.997*c),.73]},us,{loop:!0}),e(56,12,(s,c)=>{let f=s*M0*2,l=j0((at(f)-.31)/.61),h=j0((-at(f)-.19)/.69),d=-74+(-58+17.9*l+31.9*h+74)*c;return[...zt(d,f,1.9+2.1*E0(c*M0)),.83+.16*E0(M0*c)]},2368817,{loop:!0}),o(xs(s=>zt(-58+17.9*j0((at(s)-.31)/.61)+31.9*j0((-at(s)-.19)/.69),s,2.24)),1.08,ds,64),e(50,15,(s,c)=>{let f=s*2*M0,l=52+c*43+6*at(f),h=2.2+4.1*E0(M0*c)-5.8*j0((c-.84)/.16);return[...zt(l,f,h),.83+.17*E0(c*M0)]},(s,c)=>c>.88?hs:3157817,{loop:!0}),e(52,5,(s,c)=>zt(95+6*at(2*M0*s)-16*c,2*M0*s,-3.5-12*c),1447456,{loop:!0}),o(xs(s=>zt(54+6*at(s),s,3)),1.26,1710115,49);let r=(s,c,f=0)=>zt(s,c,2.7+3.94*Zn(-((c/.319)**2))+f);e(16,32,(s,c)=>r(-37+131*c,(s-.5)*.98),2434100);let a=[65,44,23,4,-12,-25,-34],i=[.635,.63,.625,.583,.543,.502,.459];for(let s of[-1,1]){let c=f=>s*(.412+.132*f);e(11,32,(f,l)=>{let h=-38+105*l,u=c(l)+s*(.51+.136*Math.sin(M0*l))*f;return r(h,u,1.95+.59*E0(M0*f))},Ka);for(let f of[.048,.44]){let l=Array.from({length:17},(h,u)=>r(-37.4+104*u/16,c(u/16)+s*f,2.29));o(l,.73,f>.3?8218712:1513253,22,4)}for(let[f,l]of a.entries()){let h=s*i[f],u=(w,g,k)=>w.map((M,A)=>(M-g[A])/k),d=u(r(l+.2,h,3),r(l-.2,h,3),.4),m=u(r(l,h+.006,3),r(l,h-.006,3),.012),b=Math.hypot(...d),x=d.reduce((w,g,k)=>w+g*m[k],0)/b,v=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(w,g)=>{let k=M0*2*w,M=2.3+2.17*g,A=M*at(k)/v;return r(l+(M*E0(k)-x*A)/b,h+A,3+E0(g*M0)*.981)},f<2?ms:8746339,{loop:!0}),f===a.length-1){s===1&&o(Array.from({length:12},(w,g)=>r(l,h*(1-g*2/11),4.23)),1.81,6050382,16,6);continue}let y=Array.from({length:11},(w,g)=>{let k=g/10,M=E0(k*M0),A=l*(1-k)+a[f+1]*k,S=h*(1-k)-s*i[f+1]*k;return r(A,S,4.73+M*(s===1?4.95:1.63))});o(y,1.87,f===0?9327670:5589330,13,6)}}e(8,23,(s,c)=>zt(-32+117*c,M0+(s-.5)*.362,4.8+1.07*at((s-.5)*M0)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,ms,18,7,1.43);for(let s of[-1,1]){for(let c of[0,.091])o(Array.from({length:18},(f,l)=>{let h=l/17;return zt(-48+h*103,s*(1.107+1.18*h+.14*E0(M0*h)+c),2.66)}),.64,c?8614507:6509651,24,4);e(8,22,(c,f)=>{let l=1.14+1.2100000000000002*f,h=-41+c*9.75+f*72;return zt(h,l*s,2.29+E0(M0*c))},4866372)}function p(s,c,f,l,h,u=0){let d=at(h),m=E0(h);e(16,5,(b,x,v,y)=>{let w=b*2*M0,g=[.85,.98,1,.96,.85,.01][y],k=f*g*T0(E0(w),.48),M=l*g*T0(at(w),.48),A=[-87.4,-89.8,-94.7,-97.9,-99,-99][y];return[s+k*d-M*m,A+x*u,c+M*d+k*m,.93-.17*x]},1644578,{loop:!0})}for(let s of[-1,1]){for(let[c,f]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let l=c===8;p((l?29:c===0?24:c===1?29:c===2||c===3?31:38)*s-(l?4:0),f,9.45,9.4,-s*.236,l?5:0),c!==3&&p(s*(c===0?8.5:13.2)-(l?4:0),f-2,c===0?6.54:10.4,7.7,.372*s,l?4:0)}p(s*11-6,-187,11,9,.191*s,8)}return n()}var On=new Map;function Ko(t,e){return On.has(e)||On.set(e,ti(e)),Wt(t,On.get(e),"field boot")}var ei;function oi(){let{sin:t,cos:e,exp:o,abs:n,PI:r}=Math,a=b=>o(-b*b),i=[],p=[],s=[],c=new b0(14459266),f=new b0(7025705),l=new b0,h=76,u=44;for(let b=0;b<=u;b++){let x=b/u,v=465+x*146;for(let y=0;y<h;y++){let w=y*2*r/h,g=t(w),k=e(w),M=n(g),A=Math.max(0,k),S=Math.acos(k),z=a((S-.256-1.81*x)/.183)*a((x-.435)/.496),C=a((S-.544-1.856*x)/.273),T=a(M/.285)*a((x-.362)/.136)*A,P=3.51*z+1.738*T-1.513*C,B=a((x-.699)/.191),L=a(x/.211),F=40.25+15.3*L+7.29*B+2.74*x+P,D=41.35+9.21*L+6.28*B+6.18*a((x-.545)/.133)*A+2.45*x+P,G=g*F,V=-k*D+2.25-12.1*x+3.61*t(x*r);i.push(G*.001,v*.001,V*.001);let W=528+33*(1-A)+7*M-v,$=1/(1+o((W-6)/6.8)),E=1/(1+o((v-489+10*A)/6)),U=.016*t(3.17*G+2.35*v)*e(V*1.07),X=.102+.714*$+.37*E+.113*C-.059*z+.033*T+U;if(l.copy(c).lerp(f,Math.min(1,X)),p.push(l.r,l.g,l.b),b){let Y=b*h+y,r0=b*h+(y+1)%h;s.push(Y-h,Y,r0,r0,r0-h,Y-h)}}}let d=new n0;d.setAttribute("position",new H(i,3)),d.setAttribute("color",new H(p,3)),d.setIndex(s),d.computeVertexNormals();let m=new l0({vertexColors:!0,specular:2167826,shininess:24,side:K});return{geometry:d,material:m}}function Ne(t){let{geometry:e,material:o}=ei??(ei=oi()),n=new O(e,o);n.userData.keep=!0,t.add(n)}var vs="./media/haesol-gear.jpg?v=27acb1399be4";var me=2369078,X0=1448229,en=7172483,fo=13984043,Jo=1250334,uo=3158077,po=2764869,$o=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),tn=.001398,lo,ni,Qn=()=>ni??(ni=w0(7667703));function G0(t,e=0,o=0,n=0){let r=new t0;return t.add(r),r.position.set(e,o,n),r}function ys(){if(lo)return lo;let t=No(vs,as,[65,68,83],8,"gear");return lo=new l0({map:t,specular:1512481,shininess:16,side:K}),lo.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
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
    `)},lo}function Xn(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],r=t[o+1],a=q((e-n[0])/(r[0]-n[0]),0,1),i=t[Math.max(0,o-1)],p=t[Math.min(o+2,t.length-1)],s=c=>{let f=n[c]??0,l=r[c]??0,h=l-f,u=.5*(l-(i[c]??0)),d=.5*((p[c]??0)-f);return f+h*a*a*(3-2*a)+a*(1-a)*(u*(1-a)-d*a)};return[s(1),s(2),s(3),s(4),s(5)]}function ht(t,e,o,{side:n=1,power:r=.9,color:a=me,crease:i=0,panels:p,warp:s,lining:c=null,surface:f=null,nu:l=24,nv:h=28}={}){let u=[],d=[],m=[],b=[],x=new b0;function v(z,C,T=0){let[P,B,L,F,D]=Xn(o,z),G=Math.cos(C),V=Math.sin(C),W=$o(V,r),$=$o(G,r),E=i*(.43*Math.sin(z*.171+V*2.91+G*5.4)+.31*Math.cos(z*.307+V*4.64-G*2.14)+.226*Math.sin(z*.072+5*C)),U=s?.(z,G,V,W)||{},X=T+E*(U.wrinkle??1)+(U.swell||0),Y=F*tn+W*(P*tn+X),r0=D*.001-$*((G>0?B:L)*.001+X);return[Y*n,(e-z-(U.hem||0))*tn,r0]}let y=o[0][0],w=o.at(-1)[0];for(let z=0;z<2;z++){let C=z===0;for(let T=0;T<=h;T++){let P=y+(w-y)*T/h;for(let B=0;B<=l;B++){let L=(B/l-.5+z)*Math.PI,F=Math.cos(L),D=$o(Math.sin(L),r),G=p?.(P,D,C,F)||{},[V,W,$]=v(P,L);u.push(V,W,$),d.push((G.x||354)/1246,1-(G.y??P)/1263),x.setHex(G.color??a),G.shade!==void 0&&x.multiplyScalar(G.shade);let E=(G.opacity??(p?.956:0))*q((Math.abs(F)-.065)/.31,0,1);m.push(x.r,x.g,x.b,E);let U=u.length/3-1;if(B&&T){let X=U-l-2,Y=U-l-1,r0=U-1;n>0?b.push(X,Y,U,U,r0,X):b.push(X,r0,U,U,Y,X)}}}}if(c!==null){let z=l*2,C=z+1,T=u.length/3,P=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,c],[11,-.0074,0,c],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let B=0;B<P.length;B++){let[L,F,D,G]=P[B];for(let V=0;V<=z;V++){let W=(V/l-.5)*Math.PI,$=v(y+L,W,F);if(u.push($[0],$[1]+D,$[2]),d.push(V/z*.66,B*.121),x.setHex(G),m.push(x.r,x.g,x.b,0),V>0&&B>0){let E=T+B*C+V;b.push(E-C-1,E-1,E,E,E-C,E-C-1)}}}}for(let z of[!1,!0]){if(c!==null&&!z)continue;let C=[];for(let G=0;G<2;G++){let V=(G*(h+1)+(z?h:0))*(l+1);for(let W=0;W<l;W++)C.push(V+W)}let T=u.length/3,P=0,B=0,L=0;x.setHex(a);for(let G of C){let[V,W,$]=u.slice(G*3,G*3+3);u.push(V,W,$),P+=V,B+=W,L+=$,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let F=C.length,D=T+F;u.push(P/F,B/F,L/F),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let G=0;G<F;G++){let V=T+G,W=T+(G+1)%F;z===(n===1)?b.push(D,V,W):b.push(D,W,V)}}let g=new n0;if(g.setAttribute("position",new H(u,3)),g.setAttribute("uv",new H(d,2)),f){let z=new Float32Array(m.length/4*3);for(let C=0,T=0;C<m.length;C+=4)z[T++]=m[C],z[T++]=m[C+1],z[T++]=m[C+2];g.setAttribute("color",new V0(z,3))}else g.setAttribute("panel",new H(m,4));g.sheets=[0,1].map(z=>({vertex:z*(l+1)*(h+1),offset:z*6*l*h,n:l,m:h,reverse:n<0})),g.setIndex(b),g.computeVertexNormals();let k=g.attributes.normal,M=new Q,A=new Q,S=(l+1)*(h+1);for(let z=0;z<=h;z++)for(let C of[0,l]){let T=z*(l+1)+C,P=z*(l+1)+S+l-C;for(let B of[k,g.attributes.color])B&&(M.fromBufferAttribute(B,T).add(A.fromBufferAttribute(B,P)),B===k?M.normalize():M.multiplyScalar(.5),B.setXYZ(T,M.x,M.y,M.z),B.setXYZ(P,M.x,M.y,M.z))}return a0(t,g,f||ys()),(z,C,T=.0018,P=!1)=>{let[B,,,L]=Xn(o,z),F=Math.asin($o(q((C-L)/B,-1,1),1/r));return v(z,P?Math.PI-F:F,T)}}function g0(t,e,o,n,r=18){let a=new Ut(e.map(i=>new Q(...i)));return a0(t,new Be(a,r,o,5),P0(n))}function si(t,e,o,n,r,a,i,p=1){let[s,c,f,l]=i,h=new u0(r,a),u=h.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,(s+(f-s)*u.getX(d))/1246,1-(c+(l-c)*(1-u.getY(d)))/1263);h.setAttribute("panel",new H(Array(4).fill([1,1,1,1]).flat(),4)),a0(t,h,ys(),e,o,n).rotation.y=p>0?0:Math.PI}function ws(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=l=>Xn([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],l)[0],n=ht(t,565,e,{color:me,crease:.0047,nu:46,nv:66,power:.89,panels:(l,h,u,d)=>{let m=u?355-o(l)*h:888+.927*o(l)*h,b=Math.abs(h);return{x:m,color:l<324?fo:me,opacity:b>.91?.58:.986}},warp:(l,h,u,d)=>({wrinkle:.6+.53*(l>370),swell:l>290&&l<425?.0033*Math.cos(d*8)*Math.abs(h):0})});ht(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:X0,nu:82,nv:38,warp:(l,h,u)=>({hem:(5.41*Math.max(0,h)**3-2.77*u+1.46*Math.cos(4*u))*(281-l)/84,swell:86e-5*Math.cos(59*Math.acos(h))+.00162*Math.cos(.386*l+4*u)}),panels:(l,h,u,d)=>({x:355-21*h,y:q(l,212,228),opacity:.36,color:l<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let r=ht(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:fo,lining:3744561,crease:.00285,nu:48,nv:30,warp:(l,h,u,d)=>({hem:(Math.max(0,h)**7*66+4.2*u+1.82*Math.sin(7.1*d))*Math.max(0,1-(l-181)/90),swell:-.008*Math.max(0,h)**4+.001*Math.sin(l*.7)}),panels:(l,h,u)=>({x:u?355-h*58:896+h*56,y:u?Math.max(202,l+Math.max(0,1-Math.abs(h)*1.8)*21):Math.max(191,l),opacity:.86})});for(let l of[-1,1]){let h=Array.from({length:71},(d,m)=>r(185,l*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));g0(t,h,84e-5,10897955,76);let u=Array.from({length:27},(d,m)=>r(182+3.58*m,l*4.4,.00332));g0(t,u,.0031,X0,31)}let a=Array.from({length:28},(l,h)=>280+h*9.4),i=(l,h)=>a.map(u=>n(u,l,h));g0(t,i(0,.0036),.0043,X0,34);for(let l of[-1,1]){g0(t,i(l*5,.0021),.0011,11224604,28);let h=Array.from({length:10},(w,g)=>n(422+9.02*g,l*(63+g*1.96),.0048));g0(t,h,.0041,me,12);let[u,d,m]=h[0];I(t,u,d-.012,m-.002,.008,.03,.007,X0,.002);let[b,x,v]=n(326,89*l,.017),y=I(t,b,x,v,.044,.032,.013,X0,.004);y.rotation.y=-.473*l,y.rotation.z=.23*l,I(t,b,x,v-.007,.036,.007,.005,en,.001).rotation.y=-.473*l}ls(t,n);let p=n(290,0,.026);I(t,0,p[1],p[2]-.005,.046,.023,.016,X0,.004);for(let l of[-1,1])I(t,l*.017,p[1],p[2]-.013,.005,.021,.003,en);let s=n(310,0,.008);I(t,...s,.009,.031,.006,5198690,.002);let c=G0(t,...n(262,-77,.035));c.rotation.y=.49,I(c,0,0,0,.054,.074,.032,X0,.009),I(c,0,.003,-.016,.045,.057,.008,uo,.004);for(let l=0;l<5;l++)I(c,0,-.011+l*.005,-.021,.036,.002,.003,Jo);I(c,.011,.02,-.022,.014,.003,.003,Qn()),f0(c,[-.019,.016,.003],[-.019,.064,.001],.004,X0),e0(c);let f=[];for(let l=0;l<=84;l++){let h=l/84,u=h*2*Math.PI*13;f.push([c.position.x-.054*h+.005*Math.cos(u),c.position.y-.029-.132*Math.sin(h*2.41),c.position.z-.062*Math.sin(h*2.6)+.006*Math.sin(u)+.066*h])}g0(t,f,.0029,X0,126)}function ri(t){let e=G0(t,0,.275,.104);cs(e),si(e,0,.064,.1235,.117,.051,[860,308,942,344]),I(e,0,.099,.125,.052,.004,.004,Qn(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])R(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)I(e,-.031,-.065+.009*o,.124,.082,.004,.003,Jo,.001);I(e,.043,-.048,.126,.038,.033,.004,X0,.002);for(let o=0;o<4;o++)I(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:Qn());f0(e,[.08,.111,.074],[.1,.232,.084],.0044,Jo),f0(e,[.08,.111,.074],[.087,.153,.078],.0094,uo),f0(e,[.086,.149,.078],[.087,.156,.078],.0096,en),R(e,.1,.232,.084,.0054,.0054,.0054,Jo),g0(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,X0),e0(e)}function ai(t){ht(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:po,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),ht(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:uo,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:q(e,531,550),opacity:.88})}),I(t,0,.034,-.112,.062,.041,.016,X0,.005);for(let e of[-1,1])I(t,.026*e,.034,-.122,.007,.038,.003,en,.001),I(t,.075*e,.034,-.102,.013,.055,.012,po,.002).rotation.y=-e*.426,I(t,.081*e,.033,.108,.015,.057,.012,po,.002).rotation.y=e*.489,I(t,.152*e,.038,.023,.037,.058,.077,X0,.007),I(t,.172*e,.04,.023,.008,.04,.063,uo,.002)}function gs(t,e,o=!1){let n=Tt(t,.171*e,289*tn,.005),r=Tt(n,0,-.263,0),a=G0(r,0,-.227,0),i=(s,c,f,l)=>{let h=s>330&&s<344||s>352&&s<366;return{x:Un(!1,s-4*c,c,f,e),y:s-4*c,color:h?14538187:!f&&s>433&&s<517?uo:fo,opacity:s>244&&s<577?h?.36:.89:.27}},p=new t0;ht(p,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:fo,crease:.0041,nu:24,nv:82,panels:i,warp:(s,c,f)=>({wrinkle:s>597?.18:s>406?.87+.46*Math.cos(f*2.74):s>329&&s<366?.32:.721,swell:-.00382*Math.exp(-(((s-463)/8)**2))*Math.max(0,c)+.00123*Math.sin(f*8.7)*Math.max(0,c)})}),io(t,p.children[0],n,r,e<0?"Left sleeve":"Right sleeve",.071);for(let s of[333,352])ht(n,276,[[s,40,64,68],[s+1,41,65,69],[s+11,41,65,69],[s+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(c,f,l)=>({hem:-5*l}),panels:(c,f,l)=>({x:l?210-19*f:750+19*f,y:340-6*f,opacity:.215})});I(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),I(n,.056*e,-.025,.005,.004,.038,.051,fo,.002);for(let s=0;s<2;s++)I(n,.059*e,-.032+s*.01,.004,.002,.004,.029,s?me:15656139);return ht(r,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:me,nu:25,nv:12,panels:s=>({color:s<582?10307628:s>605?X0:me,opacity:0,shade:.84+.16*Math.sin(s*1.04)})}),o||Yo(a,e),{shoulder:n,elbow:r,hand:a}}function ii(t,e){let o=new t0,n=Tt(t,e*.081,-.031,0),r=Tt(n,0,-.416,0),a=Tt(n,0,-.416,0),i=G0(r,0,-.395,0),s=ht(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:po,crease:.0043,nu:30,nv:112,panels:(c,f,l)=>{let h=l?Math.abs(((Math.abs(c-883)/60)**3+(Math.abs(f)/.821)**3)**.3333333333333333-1):9;return{x:Un(!0,c,f,l,e),y:c,opacity:.916-.312*Math.exp(-890*h*h),color:h<.078?7823185:po}},warp:(c,f,l)=>({wrinkle:.8+.4*Math.exp(-(((c-844)/54)**2)),swell:.0038*Math.max(0,f)*Math.exp(-(((c-883)/49)**4+(l/.85)**4))})});return io(t,o.children[0],n,r,"Patrol • articulated trousers",.102,-1,a),Uo(n,e),g0(n,[s(667,61,.001),s(763,55,.002),s(804,49,.001)],.0016,6705474),Ko(i,e),{thigh:n,shin:r,foot:i,kneeGuide:a}}function Ms(t,e){ws(t),ri(t),ai(e),Ne(t);let o=[];for(let n of[-1,1]){let r={...ii(e,n),...gs(t,n)};for(let a of Object.values(r))e0(a);o.push({s:n,...r})}return e0(t),e0(e),o}function ci(t){let e=G0(t,0,-.644,0);ws(e),Ne(e);let o=[-1,1].map(n=>{let{shoulder:r,elbow:a,hand:i}=gs(e,n,!0);return i.removeFromParent(),a.removeFromParent(),e.add(a),e0(r),e0(a),{side:n,shoulder:r,elbow:a}});return e0(e),o}var Yn=1317156;var li=12078881,fi=16092475,pi=11978442;function Oe(t,e,o,n,r=[1,0,0],a=.005){let i=new Ut(e.map(u=>new Q(...u))),p=new Q(...r).normalize(),s=[],c=[],f=Math.max(9,e.length*3);for(let u=0;u<=f;u++){let d=i.getPoint(u/f),m=i.getTangent(u/f),b=new Q().crossVectors(m,p).normalize().multiplyScalar(a*.5),x=new Q().crossVectors(b,m).normalize().multiplyScalar(o*.5);for(let[v,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=d.clone().addScaledVector(x,v).addScaledVector(b,y);s.push(w.x,w.y,w.z)}if(u)for(let v=0;v<4;v++){let y=u*4+v,w=u*4+(v+1)%4;c.push(y-4,w-4,w,y-4,w,y)}}let l=4*f;c.push(2,1,0,0,3,2,l,l+1,l+2,l+2,l+3,l);let h=new n0;return h.setAttribute("position",new H(s,3)),h.setIndex(c),h.computeVertexNormals(),a0(t,h,P0(n))}function on(t,e,o,n,r,a=fi){let i=G0(t,e,o,n);i.rotation.z=r,g0(i,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,a,30),f0(i,[.02,-.064,0],[.022,-.011,0],.0042,pi),f0(i,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let c=0;c<5;c++)f0(i,[.021,-.026-c*.0038,0],[.021,-.0272-c*.0038,0],.0077,Yn);return R(i,.02,-.064,0,.006,.007,.006,a),R(i,.02,-.064,-.0055,.0025,.0025,.0016,Yn),e0(i),i}function ks(t,e){let o=[];for(let s of[-1,1]){let c=on(t,s*.137,-.003,-.082,-s*.23,s===1?15430950:10010571);c.rotation.y=-s*.61;let f=on(t,s*.142,-.006,.084,s*.19,s===1?10986668:3055559);f.rotation.y=s*.53;let l=[[[s*.109,.044,-.095],[s*.123,.01,-.114],[s*.156,-.005,-.08],[s*.174,-.003,-.035],[s*.165,.035,-.027]],[[s*.168,.035,.038],[s*.169,-.007,.063],[s*.137,-.008,.101],[s*.088,.002,.127],[s*.077,.048,.106]]];for(let h of l){g0(t,h,.005,Yn,18);for(let u of[h[0],h.at(-1)])I(t,...u,.019,.031,.014,li,.004)}o.push({front:c,rear:f,s,velocity:0,swing:0})}let n=[],r=P0(3617082);for(let{thigh:s,s:c}of e){let f=[[-.103,.011,.015],[.105,.01,.075]];for(let l=0;l<2;l++){let[h,u,d]=f[l],m=new Q(d*c,u,h),b=new Q(c*(l===0?-.044:.025),-.137,l===0?-.082:.094),x=a0(t,new ot(.024,1,.008),r);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:s,start:m,local:b,strap:x})}}let a=new Q(0,1,0),i=new Q,p=new Q;return(s,c,f,l,h,u)=>{for(let d of n)p.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),i.subVectors(p,d.start),d.strap.position.copy(d.start).lerp(p,.5),d.strap.scale.y=i.length(),d.strap.quaternion.setFromUnitVectors(a,i.normalize());for(let d of o){let m=l*.29*Math.cos(f-.22)*d.s+.09*h+.14*u+.017*Math.sin(2.43*c),b=Math.min(s,.09);for(;b>0;){let x=Math.min(.01,b);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,b-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var x0=1448486,Ts=3160135,_t=2435637,xe=12999466,Qe=15499582,mo=11254204,sn=15722190,Kn=2380138,rn=1518915,Ze=1057073,ui=8548702,hi=1448227,{sin:vt,cos:te,abs:an,PI:zs}=Math,z0=t=>Math.exp(-t*t),ho,nn;function di(){return ho||(ho=new l0({vertexColors:!0,side:K,shininess:17,specular:2106411}),ho.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},ho)}function St(t,e,o,n){return ht(t,e,o,{surface:di(),color:x0,...n})}function mi(t,e){g0(t,e,.0058,x0,27),g0(t,e.map(([a,i,p])=>[a,i,p-.0048]),.0016,8943219,29);let[o,n,r]=e[1];I(t,o,n,r-.006,.011,.018,.008,mo,.002),I(t,o+.001,n-.017,r-.011,.009,.026,.003,x0,.001),I(t,o+.001,n-.025,r-.013,.009,.004,.002,Qe)}function Ss(t,e){let o=St(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:Kn,crease:.00255,panels:(i,p,s)=>{let c=an(p),f=i<250+55*c**3,l=c>.76-.14*z0((i-425)/75),h=1-.22*z0((i-393)/27)-.23*c**3-.26*z0((i-529)/21)+.074*vt(.23*i+7*p);return{color:f?rn:l?Ze:s?Kn:2505552,shade:h}},warp:(i,p,s,c)=>({wrinkle:.3+1.2*z0((i-485)/54)+.61*z0((i-402)/28),swell:.0017*te(8*c)*Math.max(0,p)*z0((i-348)/51)+.002*z0((i-446-23*c)/6)})});St(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:Ze,nu:53,nv:41,power:.974,panels:(i,p,s,c)=>({color:i<197?Ze:i<202?xe:i<204?7554349:Ze,shade:.88+.106*vt(62*Math.acos(c))+.058*te(p*8)}),warp:(i,p,s)=>({hem:(Math.max(0,p)**4*.356+.04*s)*(254-i),swell:58e-5*vt(62*Math.acos(p))+.00135*te(.36*i+2.43*s)})}),mi(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(i=>o(i,0,i<259?.0089:.0023)));for(let i of[-1,1]){let p=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let l of[0,1])g0(t,p.map(([h,u])=>o(h,(u+l*2.5)*i,.0018)),l?75e-5:.0015,l?5731200:rn,26);let c=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([l,h])=>o(l,i*h,.012));c.unshift([i*.11,.471,-.051],[i*.103,.474,-.073]),Oe(t,c,.042,_t,[1,0,0],.007),g0(t,c.map(([l,h,u])=>[l-.015*i,h,u-.004]),.0017,6643031,22);let f=o(292,83*i,.022);I(t,...f,.049,.044,.014,x0,.004).rotation.y=-i*.41;for(let l=-1;l<=1;l++)I(t,f[0],f[1]+l*.011,f[2]-.009,.037,.003,.006,l?5857649:xe,.001).rotation.y=-i*.41;Oe(t,[[i*.105,.468,-.068],[i*.106,.472,.008],[i*.1,.455,.074],[i*.09,.39,.098],[i*.084,.26,.103],[i*.113,.118,.088]],.042,Ts,[1,0,0],.009),Oe(t,[[i*.109,.356,-.105],[i*.062,.355,-.116],[i*.026,.354,-.12],[0,.354,-.121]],.017,x0,[0,1,0]),I(t,i*.022,.355,-.123,.009,.027,.011,i<0?mo:x0,.002)}I(t,0,.354,-.129,.036,.025,.011,_t,.003),I(t,0,.354,-.136,.019,.015,.005,Qe,.002);let n=G0(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),I(n,0,0,0,.048,.081,.031,_t,.006),I(n,0,.013,-.017,.04,.032,.004,x0,.001),I(n,0,.014,-.02,.03,.014,.002,w0(6479057));for(let i=0;i<5;i++)I(n,0,-.009-i*.0047,-.017,.034,.0018,.004,1054756);if(f0(n,[-.015,.035,0],[-.017,.126,.008],.003,x0),f0(n,[-.015,.037,0],[-.017,.065,.002],.0062,x0),f0(n,[.013,.039,0],[.013,.047,0],.0063,Qe),e0(n),e)return;let r=G0(t,0,.288,.089),a=St(r,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:_t,nu:32,nv:36,crease:.0025,power:.69,panels:(i,p,s)=>({color:an(p)>.8?x0:i<71?xe:4739162,shade:.95+.065*Math.cos(i*.17+4*p)})});for(let i of[-1,1]){g0(r,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([s,c])=>a(s,i*c,.004,!0)),.0033,x0,26),Oe(r,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([s,c])=>a(s,c*i,.005,!0)),.023,x0,[1,0,0]);for(let s=0;s<5;s++){let c=a(84+s*22,i*(48-s),.012,!0);I(r,...c,.026,.009,.01,s===4?xe:Ts,.001).rotation.y=.26*i}}g0(r,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,x0);for(let i=0;i<4;i++){let p=109+i*26;g0(r,[a(p,-46,.014,!0),a(p+17,0,.012,!0),a(p+26,46,.014,!0)],.0024,13935977),g0(r,[a(p,46,.014,!0),a(p+17,0,.013,!0),a(p+26,-46,.014,!0)],.0024,13935977)}I(r,0,.061,.085,.096,.05,.02,x0,.008),I(r,0,.061,.097,.081,.034,.009,2642013,.004);for(let[i,p]of[2,1,9].entries()){let s=[93,36,111][i];for(let c=0;c<7;c++)if(s>>c&1){let f=[0,-1,1,0,-1,1,0][c],l=[2,1,1,0,-1,-1,-2][c];I(r,(i-1)*.019+f*.005,.061+l*.005,.102,f?.0023:.011,f?.009:.002,.002,sn)}}I(r,0,.095,.078,.042,.005,.005,w0(9829083),.001);for(let i=0;i<9;i++){let p=(i-4)*.017,s=Array.from({length:20},(c,f)=>[p+.002*vt(f*.9),-.114+.031*te(f*zs*2/19),.083+.03*vt(f*zs*2/19)]);g0(r,s,.0085,i%3===0?10766372:14251055,22)}for(let i of[-1,1])Oe(r,[[i*.054,-.062,.092],[i*.054,-.083,.116],[i*.054,-.126,.121],[i*.054,-.151,.09],[i*.054,-.142,.037]],.019,x0,[1,0,0]);on(r,.097,-.009,.095,-.26,9419202),e0(r)}function As(t,e,o){let n=new Lt,r=new Lt;n.position.set(e*.17,.414,.003),r.position.set(0,-.268,0),t.add(n),n.add(r);let a=G0(r,0,-.237,0);nn||(nn=new l0({vertexColors:!0,shininess:17,specular:2694425,side:K}));let i=new t0;ht(i,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:nn,panels:(u,d,m)=>({color:13337447,shade:1-.22*z0((u-345)/16)-.14*z0((u-465)/11)-.08*z0((u-560)/15)+d*.055}),warp:(u,d,m)=>({swell:.0026*d*z0((u-396)/30)+.0025*m*z0((u-448)/16)+.0021*vt(m*6)*z0((u-507)/22)-.0016*z0((u-465)/3)*Math.max(0,d)})});let p=i.children[0].geometry,s=p.attributes.position,c=[],f=[];for(let u=0;u<s.count;u++){let d=.052-.38*s.getZ(u),m=q(.5-(s.getY(u)+.268)/(d*2),0,1),b=m*m*(3-2*m);c.push(0,b>0?1:0,0,0),f.push(1-b,b,0,0)}p.setAttribute("skinIndex",new Qt(c,4)),p.setAttribute("skinWeight",new H(f,4)),p.translate(...n.position.toArray());let l=[.414,.146].map(u=>new q0().makeTranslation(-e*.17,-u,-.003)),h=new Zt(p,nn);h.name=e<0?"Left arm":"Right arm",h.userData.keep=!0,h.bind(new Ot([n,r],l),new q0),h.frustumCulled=!1,t.add(h),St(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:rn,panels:(u,d)=>({color:u>341?xe:u>335?x0:u<280?rn:Kn,shade:1+.09*vt(d*8+.11*u)}),warp:(u,d,m)=>({hem:u>310?2.8*m:0})}),I(n,.055*e,-.027,.005,.006,.059,.052,Ze,.003);for(let u=0;u<2;u++)for(let d of[-1,1]){let m=I(n,.058*e,-.022-u*.012,d*.009+.005,.002,.005,.022,u?Qe:sn,.001);m.rotation.x=.31*d}St(r,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:x0,crease:.00135,power:.937,nu:21,nv:18,panels:(u,d)=>({color:u>613?7358262:u<557?10768683:_t,shade:.77+.16*vt(u*.7)})});for(let u=0;u<4;u++){let d=552+u*12;St(r,455,[[d,27-u,39-u*1.4,36-u*.9],[d+3,27-u,40-u*1.4,36-u*.9],[d+7,27-u,39-u*1.4,36-u*.9]],{side:e,nu:12,nv:2,color:u===1?6773070:hi,warp:(m,b,x)=>({hem:x*4})})}if(e===-1){I(r,-.036,-.18,.001,.016,.046,.044,x0,.006),I(r,-.036-.008,-.18,0,.004,.042,.04,mo,.001),I(r,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)I(r,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:w0(7596522));R(r,-.036,-.18+.006,-.024,.003,.005,.003,xe)}return o||Yo(a,e),{shoulder:n,elbow:r,hand:a}}function xi(t){St(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:an(o)>.83?_t:5590601,shade:.87+.1*te(12*o)-.16*z0((e-541)/21)})}),St(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:x0,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:x0})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),r=I(t,.171*vt(n),.04,-.121*te(n),.017,.072,.011,1120292,.004);r.rotation.y=-n}I(t,.063*e,.04,-.116,.055,.043,.014,x0,.004).rotation.y=-.36*e,I(t,.059*e,.04,-.125,.028,.028,.006,mo,.001).rotation.y=-.36*e,I(t,.059*e,.04,-.128,.018,.017,.006,x0,.001).rotation.y=-.36*e}I(t,0,.04,-.122,.062,.06,.025,Ze,.009),I(t,0,.04,-.138,.05,.036,.007,Qe,.003),I(t,0,.04,-.143,.035,.022,.006,x0,.002),g0(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),I(t,0,.01,.136,.146,.084,.054,_t,.014),I(t,0,.009,.162,.126,.071,.02,4801610,.007),I(t,.018,.012,.174,.009,.037,.003,sn),I(t,.018,.012,.174,.037,.009,.003,sn),I(t,-.041,.014,.174,.007,.049,.003,Qe)}function bi(t,e){let o=new t0,n=Tt(t,e*.081,-.031,0),r=Tt(n,0,-.416,0),a=Tt(n,0,-.416,0),i=G0(r,0,-.395,0),p=(f,l,h)=>({color:an(l)>.82?3486778:h?6313804:5261891,shade:.92+.055*vt(15*l+.13*f)-.2*z0((f-654)/21)-.23*z0((f-880)/21)+.09*te(11*l)}),s=St(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(f,l,h,u)=>{let d=Math.abs(f-885+3.8*u-2*l);return d>28&&d<45?{color:d<31||d>42?x0:2698294,shade:.78+.25*te(d*1.4)}:f>1025?{color:_t}:p(f,l,h)},power:.946,nu:28,nv:126,crease:.00356,warp:(f,l,h)=>({wrinkle:.515+.97*z0((f-841)/41)+1.11*z0((f-1018)/42),swell:.0026*vt(.121*f+9*h)*z0((f-746)/105)+.0043*z0((Math.abs(f-885+3.8*l-2*h)-37)/9)})});io(t,o.children[0],n,r,"Ascent • articulated trousers",.099,-1,a),St(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:f=>({color:f<657||f>686?xe:f<662||f>681?x0:3684418}),warp:(f,l,h)=>({hem:7*h-7*l})}),I(n,.087*e,-.134,-.041,.012,.053,.057,x0,.006).rotation.y=.335*e,I(n,.094*e,-.134,-.044,.01,.031,.042,mo,.004).rotation.y=.335*e,I(n,.099*e,-.134,-.045,.01,.022,.024,_t,.003).rotation.y=.335*e;for(let f of[-1,1])g0(n,[[695,56],[721,54],[768,50],[802,46]].map(([l,h])=>s(l,h,.0018,f===-1)),.0014,8286298,23);rs(a);let c=(f,l,h)=>{let u=s(f,l,h);return u[1]-=r.position.y,u};for(let f of[1,2])g0(r,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([l,h])=>c(l,h+f*1.7,.0022)),.0011,f===1?ui:x0);return Uo(n,e,!0),Ko(i,e),{thigh:n,shin:r,foot:i,kneeGuide:a}}function Ps(t,e){Ss(t,!1),Ne(t),xi(e);let o=[-1,1].map(n=>{let r={...bi(e,n),...As(t,n,!1)};for(let a of Object.values(r))e0(a);return{s:n,...r}});return o.tick=ks(e,o),e0(t),e0(e),o}function vi(t){let e=G0(t,0,-.644,0);Ss(e,!0),Ne(e);let o=[-1,1].map(n=>{let{shoulder:r,elbow:a,hand:i}=As(e,n,!0);return i.removeFromParent(),e.add(a),e0(r),e0(a),{side:n,shoulder:r,elbow:a}});return e0(e),o}var ve=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],be=[0];for(let t=1;t<ve.length;t++)be.push(be.at(-1)+Math.hypot(...ve[t].map((e,o)=>e-ve[t-1][o])));function Cs(t){let e=0;for(;e<be.length-2&&be[e+1]<t;)e++;let o=q((t-be[e])/(be[e+1]-be[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function Bs(){let t=ve.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,r){let a=q(o,0,.1);for(;a>1e-9;){let i=Math.min(a,.005555555555555556);for(let p=0;p<t.length;p++){let s=t[p],c=t[p-1],f=c?.yaw??q(n,-.67,.67),l=c?.pitch??q(r,-.63,.44),h=p?34-2.64*p:13.55,u=p?1.66:1.34,d=h*h;s.dy+=((f-s.yaw)*d-u*h*s.dy)*i,s.dp+=((l-s.pitch)*d-u*h*s.dp)*i,s.yaw+=s.dy*i,s.pitch+=s.dp*i}a-=i}for(let i=0;i<t.length;i++){let p=t[i],s=t[i-1];p.x=s?q(p.pitch-s.pitch,-.17,.16):p.pitch,p.y=s?q(p.yaw-s.yaw,-.156,.156):p.yaw,p.z=s?q((p.yaw-s.yaw)*i*.196,-.142,.142):0}return t}}function Is(t,e,o){let n=[],r=[];for(let[p,s]of ve.entries()){let c=new Lt;c.name="Tie "+p,c.position.fromArray(s),p&&c.position.sub(new Q().fromArray(ve[p-1])),r.push(new q0().makeTranslation(-s[0],-s[1],-s[2])),(n[p-1]??t).add(c),n.push(c)}let a=new Zt(e,o);a.name="Haesol • bound hair",a.bind(new Ot(n,r),new q0),a.userData.keep=!0,a.frustumCulled=!1,t.add(a);let i=Bs();return(p,s,c)=>{let f=i(p,s,c),l=f[0];t.rotation.set(l.x,l.y,0,"YXZ");for(let h=1;h<n.length;h++){let{x:u,y:d,z:m}=f[h];n[h].rotation.set(u,d,m,"YXZ")}}}function qs(){let t=new l0({vertexColors:!0,shininess:22,specular:2103585,side:K});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
`+e.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
       vec3 direction=fibre.xyz;
       #ifdef USE_SKINNING
         direction=(skinMatrix*vec4(direction,0.)).xyz;
       #endif
       axis=normalMatrix*direction;
       curl=vec4(wisp,fibre.w);
      `),e.fragmentShader=`varying vec3 axis; varying vec4 curl;
`+e.fragmentShader.replace("#include <color_fragment>",`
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
      `)},t}var yi;function wi(){let{sin:t,cos:e,exp:o}=Math,n=[],r=[],a=[],i=new b0(13075052),p=new b0(14786172),s=new b0(6823449),c=new b0,f=(m,b=0)=>o(-m*m-b*b),l=43,h=84;for(let m of[-1,1])for(let b=0;b<=l;b++)for(let x=0;x<=h;x++){let v=x/h*2*Math.PI,y=b/l,w=q((y-.804)/.196,0,1),g=y-.201*w*w,k=g*t(v),M=g*e(v),A=-18.25+M*(30.81+.63*M+k*1.21)+1.4*w*w,S=1.71+k*(18.26+4.3*M)-.92*M*M+M*5.6-1.63*w,z=f((y-.786)/.103)*(1-q(-1.55*M,0,.87)),C=f((k+.1)/.41,(M+.021)/.37),T=f((k+.554)/.139,(M+.093)/.17),P=f((k+.127)/.389,(M+.742)/.25),B=f((k-.16+.48*M)/.172,(M-.296)/.173),L=f((k-.38+.6*(M-.09)**2)/.119,(M-.06)/.504),F=f((k+.059)/.21,(M+.373)/.16),D=f((k+.116+.62*M)/.184,(M-.463)/.144),G=f((k+.21-.15*M)/.196,(M+.027)/.221),W=2.91*f((k-.316+.36*M)/.1,(M-.432)/.24)-1.47*D+z*3.87+L*3.02+T*4.29+P*2.31+F*1.74+1.93*B,$=4.93+4.35*k+2.62*M+W-2.19*C-2.21*G,E=w,U=72.44+$-(14.3+Math.max(0,-M)*1.6)*E*E,X=n.length/3;n.push(U*m*.001,A*.001,S*.001);let Y=q(.13+.62*C+.52*G+.47*D+.39*f((y-.614)/.091)+.43*E-.24*z-.03*W,0,1);if(c.copy(i).lerp(p,q(W*.178,0,1)).lerp(s,Y),a.push(c.r,c.g,c.b),x&&b){let r0=X-h-1;m>0?r.push(r0-1,X-1,X,X,r0,r0-1):r.push(r0-1,r0,X,X,X-1,r0-1)}}let u=new n0;u.setAttribute("position",new H(n,3)),u.setAttribute("color",new H(a,3)),u.setIndex(r),u.computeVertexNormals();let d=u.attributes.normal;for(let m of[0,(l+1)*(h+1)])for(let b=0;b<=l;b++){let x=m+b*(h+1),v=new Q,y=b?h:1;for(let w=0;w<=h;w+=y)v.add(new Q().fromBufferAttribute(d,x+w));v.normalize();for(let w=0;w<=h;w+=y)d.setXYZ(x+w,v.x,v.y,v.z)}return{g:u,m:new l0({vertexColors:!0,side:K,specular:3219740,emissive:3676438,shininess:17})}}function Ls(t){let{g:e,m:o}=yi??(yi=wi());t.add(new O(e,o))}var{sin:gi,cos:Mi,abs:ki}=Math,cn=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function ye(t){let e=ki(t),o=1;for(;o<cn.length-1&&e>cn[o][0];)o++;let[n,r]=cn[o-1],[a,i]=cn[o];return r+(e-n)/(a-n)*(i-r)+3.6*gi(t*23)+2.7*Mi(t*31.6)}var{sin:At,cos:xo,PI:we}=Math;function Ds(t,e){let o=so(t,e,-1.2),n=o[0]/.079,r=(o[1]-.004)/.128,a=(o[2]-.006)/.112,i=Math.hypot(n,r,a),p=Math.atan2(n,r),s=Math.acos(-a/i),c=.013*At(t*21.7)+.008*At(t*47.2)+.005*xo(t*84);return(f,l=0)=>{let h=Math.min(1,f*5.72),u=h*h*(3-2*h),d=s+(we-.146-s)*f,m=p+(t-p)*f+.04*At(we*f)+.011*At(6*f+t*5),b=(1.026+c*(1-f))*u+i*(1-u)+l,x=b*At(d),v=.009*At(we*f)*Math.max(0,xo(t)),y=.079*x*At(m),w=.006-.112*b*xo(d),g=.004+.126*x*xo(m)+v*.47-.037*f**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*f);if(g>.022&&g<.129){let M=565-(g*1e3+1.27*Math.exp(-(((g-.071)/.022)**2)))/ft,[A,S,z]=Ve(M),C=.0031+.056*c+.092*l,T=Math.abs(y)/(.001*A*ft+C),P=w/(.001*(w>0?z:S)+C),B=T**(w>0?2:2.31)+P*P,L=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,B)))-1,F=.5*(L+Math.sqrt(L*L+.0016)),D=D0(Math.min(1,f*9.3))*D0(Math.min(1,(g-.022)/.034))*D0(Math.min(1,(.129-g)/.018));y*=1+D*F,w*=1+D*F}let k=D0(q((.021-g)/.013,0,1))*D0(q((.031-Math.abs(w-.002))/.015,0,1));return y-=Math.sign(y)*k*Math.max(0,Math.abs(y)-.0712),[y,g,w]}}var Ti;function zi(){let t=[],e=[],o=[];for(let p=0;p<=287;p++){let s=(2*p/287-1)*we,c=Ds(s,ye(s));for(let f=0;f<=44;f++){let l=f/44;t.push(...c(l)),e.push(p/287,l);let h=t.length/3-1;p&&f&&o.push(h-44-2,h-1,h,h-44-2,h,h-44-1)}}let a=new n0;a.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],a.setIndex(o),a.setAttribute("position",new H(t,3)),a.setAttribute("uv",new H(e,2)),a.computeVertexNormals(),a.computeTangents();let i=new l0({color:2167836,specular:3221296,shininess:29,side:K});return i.onBeforeCompile=p=>{p.vertexShader=`#ifndef USE_TANGENT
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
   `)},{g:a,m:i}}function js(t,e){let{g:o,m:n}=Ti??(Ti=zi());t.add(new O(o,n));for(let r=0;r<367;r++){let a=((r+Z(r+191)*.97)/367*2-1)*we,i=Z(121+r*17.3),p=Z(34+r*91),s=Z(915+r),c=r%3===0,f=Ds(a,ye(a)+(c?1:0)*(3+26*i)+8*p),l=c?7:11,h=c?.27+.39*i:.96,u=[];for(let d=0;d<=l;d++){let m=h*d/l,b=At(we*d/l),x=(.002+.012*p)*b+.002*p+.002*xo(m*13+i),v=f(m,x);c&&(v[0]+=.0019*At(m*16+.4*r)*b,v[1]+=.0022*At(m*22+r)*b),u.push(v)}e.line(u,c?11e-5+11e-5*p:184e-6+323e-6*s,.18,.028,null,c?1:1.55,l+3,4)}for(let r of[-1,1]){for(let a=0;a<113;a++){let i=Z(74.16*a+18*r+1),p=Z(672.86*a+69),s=Z(937.15*a+r*21),c=1.109+.266*i,f=c+.024*p,l=ye(c*r)-64-47*p,h=85+121*s+29*Math.sin(7.2*i),u=[];for(let d=0;d<=9;d++){let m=d/9,b=(f-(.092-.06*p)*m+.014*Math.sin(6*m+i*13)+.066*m*m)*r,x=so(b,l+m*h,.59+.61*Math.sin(we*m)+.61*s);u.push(x)}e.line(u,86e-6+137e-6*p,.52,.006,null,1.13,10,4)}for(let a=0;a<36;a++){let i=Z(561+a*9.1+r*17),p=Z(654+a*11.1+r*16),s=Z(a+316+r*131),c=a<13,f=r*(c?.95+.095*i:1.096+.05*i),l=ye(f)-26+s*14,h=so(f,l,.6),u=h[1],d=c?.062+.012*i:.034+.013*i;e.line([h,[r*(c?.064+.004*p:.072+.002*i),u-.016,-d+.001*s],[r*(c?.065+.003*i:.073+.002*i),.004+.005*p,-d+.009*s],[r*(c?.063+.005*p:.072+.004*p),-.018-.008*i,-d+.016*p],[r*(.056+.008*p+.004*i),-.038-(c?.039:.024)*p,-d+.009*s]],87e-6+218e-6*s,.24,.008,null,1.19,13,4)}}}function Gs(){let t=[],e=[],o=[],n=[],a=[1176];for(let[s,c]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let f=a.at(-1);for(let l=1;l<=c;l++)a.push(f+(s-f)*l/c)}let i=Array.from({length:185},(s,c)=>{let f=(c/184-.5)*Math.PI*2,l=f-.54*Math.sin(f);return{sa:Math.sin(l),ca:Math.cos(l),hairline:ye(l)}});for(let[s,c]of a.entries()){let[f,l,h]=Ve(c);for(let u=0;u<=184;u++){let{sa:d,ca:m,hairline:b}=i[u],x=f*ft*d,v=N1(c),y=D0(q((22.6-Math.abs(x))/6.8,0,1))*D0(q(m*1.4,0,1)),w=D0(q(1-Math.abs(c-940.5)/2.5,0,1))*y,g=m>0?Wo(x,c,f,l)+1.48*w:v+(h-v)*-m,k=Ht(c)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*y*xt(0,(c-940)/24)*ft,M=634-f*d*.993;t.push(Rt(x,c)*.001,k*.001,g*.001);let A=c-54*D0(q((c-1070)/132,0,1));if(e.push(M/1254,1-q(A/1254,.002,.998)),n.push(m,c,w,b),s&&u){let S=s*185+u;o.push(S-184-2,S-1,S,S,S-184-1,S-184-2)}}}let p=new n0;return p.setAttribute("position",new H(t,3)),p.setAttribute("uv",new H(e,2)),p.setAttribute("land",new H(n,4)),p.sheets=[{vertex:0,offset:0,n:184,m:a.length-1,reverse:!0,chin:a}],p.setIndex(o),p.computeVertexNormals(),$n(p),p}function $n(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];for(let n of["focus","relief","breath"]){let r=n==="relief",a=e.slice();for(let s=0;s<a.length;s+=3){let c=e[s]*1e3,f=e[s+1]*1e3,l=e[s+2]*1e3,h=Math.abs(c),u=Math.sign(c),d=D0(q((-l-23)/43,0,1));if(n==="breath"){let z=t.attributes.land.getY(s/3),C=D0(q((23.8-h)/11.1,0,1)),T=D0(q((z-939)/3,0,1)),P=D0(q((z-944)/89,0,1))*(.39+.61*d),B=C*xt(0,(z-941)/48)*d;a[s]-=u*B*63e-5,a[s+1]+=(B*(.84-6.54*T)-3.87*P)*.001;let L=t.attributes.land.getZ(s/3);a[s+2]+=(P*1.83-B*.68+8.29*L*C)*.001;continue}let m=xt((h-21)/12,(f+71)/11.5),b=xt(h/18,(f+71.5)/7),x=xt(h/34,(f+92)/19),v=xt((h-36)/18,(f+32)/16),y=xt((h-18)/18,(f-17.5)/8.2),w=xt((h-38)/16,(f-24)/8.3),g=xt((h-11.2)/7.7,(f+43)/9),k=xt((h-47)/12,(f+3)/13),M=r?3.45*m+.82*v+.49*g:-2.22*y-.62*m-.83*w,A=r?(3.61+.016*c)*m+1.2*b+2.92*v+.84*w+1.43*k+.77*g:-3.43*y+.67*w-1.65*m+.4*x-.43*k,S=r?2.69*m-.84*b-1.83*v+.72*x:-1.11*y-.71*b-.87*w;a[s]+=M*u*d*.001,a[s+1]+=A*d*.001,a[s+2]+=S*d*.001}let i=new n0;i.setAttribute("position",new V0(a,3)),i.setIndex(t.index),i.computeVertexNormals();let p=i.attributes.normal.array;for(let s=0;s<a.length;s++)a[s]-=e[s],p[s]-=o.array[s];t.morphAttributes.position.push(new V0(a,3)),t.morphAttributes.normal.push(new V0(p,3))}}var Si=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],ln=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),Ai;function Pi(){let t=[],e=[],o=[];for(let i of[-1,1]){let p=-.045,s=87.59;for(let[c,[f,l,h,u,d]]of Si.entries()){let m=Math.cos(u),b=Math.sin(u),x=p+.5*f*m,v=s-.5*f*b-.5*h,y=-72.78+d+i*(c===1?.18:.055);for(let w=0;w<=12;w++){let g=(w/12-.5)*Math.PI,k=ln(Math.cos(g),.285),M=(ln(Math.sin(g),.459)+1)*.5;for(let A=0;A<=24;A++){let S=2*Math.PI*A/24,z=ln(Math.sin(S),.659),C=ln(Math.cos(S),.792),T=.5*f*k*z*(1-.061*M),P=.5*h*k*C+M*.61,B=y+(.231+.078*c)*z*z+.158*z+(c===2?.69*Math.abs(z):0),L=t.length/3;t.push((x+m*T+b*P)*i*.001,(B+l*M)*.001,-(v-b*T+m*P)*.001);let F=(.43+.57*Math.max(C,0))*(1.13-.9*M)*(1-.186*c);if(e.push(F*.377,F*.311,F*.258),A&&w){let D=L-24-1;i>0?o.push(D-1,L-1,L,L,D,D-1):o.push(D-1,D,L,L,L-1,D-1)}}}p+=f*m-.083,s-=f*b}}let a=new n0;return a.setAttribute("position",new H(t,3)),a.setAttribute("color",new H(e,3)),a.setIndex(o),a.computeVertexNormals(),a}function Fs(){let t=new O(Ai??(Ai=Pi()),new l0({vertexColors:!0,side:K,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var ge=t=>Math.min(1,Math.max(0,t)),Xe=t=>t*t*(3-2*t);function Rs(t,e,o=1.78){let n=Math.max(0,-t),r=Math.max(0,t),a=Math.max(-.028,Math.min(.058,(o-1.78)*.0106)),i=.178+.056*n+.026*r+a,p=.065+.033*n+.084*r-.49*a,s=ge(e);return[i+(.782-i)*s,p+(.247-p)*s]}function Hs(t,e=0,o=0){let n=(r,a,i,p)=>{let s=((t-r)%15.94+15.94)%15.94;return s>=a+i+p?0:s<a?Xe(s/a):1-Xe(ge((s-a-i)/p))};return Math.max(Xe(ge(e)),(1-.91*ge(o))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function Ws(t,e,o,n){let r=(t%11.18+11.18)%11.18,a=(c,f)=>Xe(ge((r-c)/.064))-Xe(ge((r-f)/.09)),i=a(1.317,2.224)-.73*a(5.39,6.43)+.66*a(8.55,9.98),p=a(3.8,4.27)+.68*a(8.65,9.07),s=(1-.38*Math.abs(o))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*e+s*(3.86*i+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+s*(3.96*p+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*o))]}function fn(t,e){let o=(t>0?89+164*e:98+159*e)*t,n=Math.pow(Math.max(0,Math.sin(e*Math.PI)),.723),r=(t>0?589.75:590.2)-20.34*e+1.39*Math.sin(2*Math.PI*e),a=r-(45.27-2.63*e)*n,i=r+(16.81+1.88*e)*n;return{x:o,top:a,bottom:i,edge:n}}var Vs=t=>t>0?169.65:-175.05;function _s(t){let e=(t%4.4+4.4)%4.4,o=(r,a)=>Xe(ge(1-Math.abs(e-r)/a));return{jaw:.705*o(.31,.198)+.45*o(.535,.182)+.77*o(.79,.24)+.72*o(1.47,.226)+.39*o(1.693,.17)+.88*o(1.933,.2)+.48*o(2.14,.14)+.574*o(2.4,.241),gaze:.24+.49*o(3.378,.787)-.93*o(1.26,.45)-.21*o(.47,.37),expression:-.193-.53*o(.99,1.038)+.63*o(2.74,.973)}}var Ci=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,Bi=`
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
`;function Es(t,e,o){let n=[],r=[],a=[],i=[];for(let v of[-1,1])for(let y=0;y<=20;y++)for(let w=0;w<=56;w++){let g=w/56,k=y/20,{x:M,top:A,bottom:S,edge:z}=fn(v,g),C=A+(S-A)*k,T=n.length/3,P=z*Math.sin(Math.PI*k);n.push(Rt(M*o,C)*.001,Ht(C)*.001,e(M,C)-315e-6-764e-6*P),r.push(g,k),a.push((Rt(M*o,C)-Rt(Vs(v)*o,565))/o,(Ht(v>0?568.1:568.9)-Ht(C))/o),w&&y&&i.push(T-56-2,T-1,T,T,T-56-1,T-56-2)}let c=new n0;for(let[v,y,w]of[["position",n,3],["uv",r,2],["region",a,2]])c.setAttribute(v,new H(y,w));c.setIndex(i);let f={value:new jo},l={value:0},h={value:new Q},u={value:0},d=new L0({uniforms:{gaze:f,shield:l,irisMotion:h,evening:u},side:K,transparent:!0,depthWrite:!1,vertexShader:Ci,fragmentShader:Bi}),m=new O(c,d);m.name="Haesol • corneas",m.onBeforeRender=(v,y)=>{u.value=y.userData.depot?0:Kt.value},t.add(m);let b=.025,x=-1;return(v,y,w,g,k,M)=>{let A=Math.min(.12,Math.max(0,v-x));x=v,f.value.set(...Ws(v,y,k,M));let S=(w?.046:0)+u.value*.076+.018*Math.sin(.914*v);b+=(S-b)*(1-Math.exp(-A*4.67));let z=Rs(k,g,f.value.y);return h.value.set(...z,b),l.value=w?1:0,m.visible=g<.934,z}}var Us="data:image/webp;base64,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";var Ns="./media/haesol-face.jpg?v=6057b6d96159";var Jn,qi=`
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
`,Li=`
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
`,Di=`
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
`,ji=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,Gi=`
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
`;function Os(t=!1){Jn||(Jn=No(Ns,Us,[187,133,106],4,"face"));let e=new l0({map:Jn}),o={value:0},n={value:new Q};return e.userData={helmet:o,expression:n},e.onBeforeCompile=r=>{r.uniforms.cover=o,r.uniforms.field={value:t?1:0},r.uniforms.expression=n,r.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),r.fragmentShader=qi+r.fragmentShader.replace("#include <map_fragment>",Li).replace("#include <normal_fragment_maps>",Di).replace("#include <lights_phong_fragment>",ji).replace("#include <opaque_fragment>",Gi)},e}var Zs;function e1(t,e){let[o,n]=Ve(e);return Wo(t*ft,e,o,n)*.001}function Qs(t,e,o){let i=new Float32Array(3066),p=new Float32Array(1022*2),s=new Float32Array(1022*2),c=[],f=Array.from({length:73},(S,z)=>fn(e,z/72));for(let S of[0,7])for(let z=0;z<6;z++)for(let C=0;C<72;C++){let T=C+(z+S)*73;c.push(T,T+1,T+73,T+1,T+73+1,T+73)}let l=new n0;l.setAttribute("position",new V0(i,3).setUsage(Sn)),l.setAttribute("uv",new V0(p,2)),l.setAttribute("lidFold",new V0(s,2)),l.setIndex(c);let h=new O(l,o);h.frustumCulled=!1,t.add(h);let u=[],d=[],m=[],b=[],x=S=>{let z=Math.sin(S*5.12837+e*2.43)*149.459;return z-Math.floor(z)};for(let S of[!1,!0])for(let z=S?13:7;z<71;z++){if(S&&x(z*11.32)<.69)continue;let C=z/72,T=x(z*31),P=x(Math.floor(z/3)+43),B=x(z*13.43)-.5,L=u.length*5;u.push({i:z,lower:S,spread:e*(C*C*.46+.045+.192*(P-.5)+B*.172+.065*(1-z%3)),width:(S?45e-6:101e-6)+(S?38e-6:61e-6)*T,length:((S?55e-5:.00181)+(S?.00129:.00279)*Math.sin((C-.12)*2.82))*(.63+.41*T+.205*P),rnd:T,sway:B}),m.push(L,L+1,L+2,L+1,L+2,L+3,L+2,L+3,L+4),d.push(...Array(15).fill(0));for(let F=0;F<5;F++){let D=(S?.053:.014)+.009*T+(F===4?.029:0);b.push(D*1.36,D*.68,D*.59)}}let v=u.length*5;for(let S=0;S<73;S++){d.push(0,0,0,0,0,0),b.push(.017,.006,.007,.026,.012,.011);let z=v+S*2;S>0&&m.push(z-2,z-1,z,z-1,z,z+1)}let y=new n0;y.setIndex(m);let w=new H(d,3).setUsage(Sn);y.setAttribute("position",w),y.setAttribute("color",new H(b,3));let g=new O(y,new s0({vertexColors:!0,side:K}));g.frustumCulled=!1,t.add(g);let k=-1,M=-1,A=-1;return(S,[z,C])=>{if(!(k===S&&Math.abs(z-M)<.0028&&Math.abs(C-A)<.0028)){k=S,M=z,A=C;for(let T=0;T<=72;T++){let{x:P,top:B,bottom:L,edge:F}=f[T],D=L-B,G=B+D*z,V=L-D*C;for(let W=0;W<14;W++){let $=W<7,U=($?W:13-W)/6,X=$?B-12-7*F*S:L+7+4*F*S,Y=$?G+.85:V-.84,r0=X+(Y-X)*U,j=11e-6+.00124*F*D0(Math.min(1,U*(1.17+.26*S)))+35e-5*F*($?1:.28)*Math.sin(U*Math.PI)**2+455e-6*F*S*Math.sin(U*Math.PI)**2,N=T+W*73;i[3*N]=Rt(P*ft,r0)*.001,i[3*N+1]=Ht(r0)*.001,i[3*N+2]=e1(P,r0)-j,p[2*N]=(634-.993*P)/1254;let o0=$?X+16*U:X-8*U;p[2*N+1]=1-o0/1254,s[2*N]=T/72,s[2*N+1]=($?1:-1)*(1+U)}}for(let T=0;T<u.length;T++){let{i:P,lower:B,length:L,spread:F,width:D,rnd:G,sway:V}=u[T],W=3*(P+(B?7:6)*73),$=i[W]+V*255e-6,E=i[W+1],U=i[W+2]-6e-5,X=L*(B?-.46-.14*G:.324+.293*G-.823*S),Y=L*F,r0=B?-44e-6:-32e-5,j=T*5;w.setXYZ(j,$-D,E,U),w.setXYZ(j+1,$+D,E,U),w.setXYZ(j+2,$+Y*.4-D*.76,E+X*.3+r0,U-L*.57),w.setXYZ(j+3,$+Y*.4+D*.76,E+X*.3+r0,U-L*.57),w.setXYZ(j+4,$+Y,E+X,U-L)}for(let T=0;T<73;T++){let P=3*(T+438),L=59e-5*f[T].edge*(.57+.78*T/72),F=v+T*2,D=i[P+2]-165e-6;w.setXYZ(F,i[P],i[P+1]-22e-6,D),w.setXYZ(F+1,i[P],i[P+1]+L,D-9e-5)}w.needsUpdate=!0,l.attributes.position.needsUpdate=l.attributes.uv.needsUpdate=!0,l.computeVertexNormals()}}}var t1;function Fi(t,e){if(!t1){let n=new n0,r=[],a=[],i=[],p=s=>{let c=Math.sin(s*123.456)*83.718;return c-Math.floor(c)};for(let s of[-1,1])for(let c=0;c<122;c++){let f=(c+p(c*8+s))/122,l=12.4+44*f,h=499-22*f-18*Math.sin(f*Math.PI)+9.5*Math.cos(f*2.85)-22*p(c+s*634),u=3.2+3.6*p(c*117)+2.44*Math.sin(Math.PI*f),d=.18+Math.min(1,f*3.45)*.83,m=25.6*Math.exp(-f*3.42)+3.3-16.2*f,b=.033+.053*p(c*52+.43);for(let x=0;x<=3;x++){let v=x/3,y=(l+u*v*d)*s,w=h-(m+5.8*(p(c*131.4+s)-.5))*v-(3.5+3.7*p(c+78))*Math.sin(Math.PI*v);for(let g of[-1,1]){let k=w+g*b*(1-v*.97)/ft,M=r.length/3;r.push(Rt(y,k)*.001,Ht(k)*.001,e1(y/ft,k)-(24e-5+51e-5*Math.sin(Math.PI*v))),a.push(.526,k,0),x&&g===1&&i.push(M-3,M-2,M,M,M-1,M-3)}}}n.setAttribute("position",new H(r,3)),n.setAttribute("land",new H(a,3)),n.setIndex(i),n.computeVertexNormals(),$n(n),t1=n}let o=new O(t1,new s0({color:3086870,side:K}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function Xs(t,e=!1){Zs??(Zs=Gs());let o=Os(e),n=new O(Zs,o);n.name="Haesol • face",t.add(n),Fi(t,n),t.add(Fs());let r=new l0({map:o.map,side:K,emissive:3414294,specular:1971217,shininess:23});r.userData.shut={value:0},r.onBeforeCompile=p=>{p.uniforms.shut=r.userData.shut,p.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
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
    `)};let a=Es(t,e1,ft),i=[Qs(t,1,r),Qs(t,-1,r)];return(p,s,c=0,f=0,l=0,h=0,u)=>{n.morphTargetInfluences[2]=q(l,0,1),o.userData.expression.value.set(c,l,u?.heat||0),n.morphTargetInfluences[0]=q(-c,0,1),n.morphTargetInfluences[1]=q(c,0,1),o.userData.helmet.value=s?1:0;let d=Hs(p,h,u?.attention);r.userData.shut.value=d;let m=a(p,f,s,d,c,u);for(let b of i)b(d,m)}}var Ye=t=>{let e=new t0;return t.add(e),e},pn=t=>new Ut(t.map(e=>new Q(...e))),Ys=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function Ks(t,e,o){let n=[],r=[];for(let i=0;i<=o;i++)for(let p=0;p<=e;p++){n.push(...t(p/e,i/o));let s=n.length/3-1;p&&i&&r.push(s-e-2,s-1,s,s,s-e-1,s-e-2)}let a=new n0;return a.setAttribute("position",new H(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function $s(t=!1){let e=[],o=[],n=[],r=[],a=[],i=[],p=[],s=[],c=[],f=0;function l(u,d,m=.92,b=.015,x=null,v=1.17,y=12,w=6){let g=pn(u),k=g.computeFrenetFrames(y,!1),M=g.getLength(),A=a.length/3;c.push({vertex:A,offset:s.length,n:w,m:y,wrap:!0,radius:d}),f++;let S=new b0(x||Ys[Math.floor(Z(f*18)*Ys.length)]),z=Z(f*74.31);for(let C=0;C<=y;C++){let T=C/y,P=d*(m+(.99-m)*Math.sin(Math.PI*T))*(1-(1-b)*T**2.62),B=g.getPointAt(T),L=k.normals[C],F=k.binormals[C],D=k.tangents[C],G=t?Cs(T*M):null;for(let V=0;V<w;V++){let W=V*2*Math.PI/w,$=Math.cos(W),E=Math.sin(W),U=$/v,X=$*P*v,Y=E*P,r0=1/Math.sqrt(U*U+E*E);a.push(B.x+L.x*X+F.x*Y,B.y+L.y*X+F.y*Y,B.z+L.z*X+F.z*Y),i.push((L.x*U+F.x*E)*r0,(L.y*U+F.y*E)*r0,(L.z*U+F.z*E)*r0),n.push(D.x,D.y,D.z,z),r.push($,E,T),t&&(e.push(G[0],G[1],0,0),o.push(1-G[2],G[2],0,0));let j=.61+.34*T+.19*Z(f*34+V);if(p.push(S.r*j,S.g*j,S.b*j),C){let N=A+C*w+V,o0=A+C*w+(V+1)%w;s.push(N-w,o0-w,o0,o0,N,N-w)}}}}function h(u){let d=new n0;for(let[x,v]of[["position",a],["normal",i],["color",p]])d.setAttribute(x,new H(v,3));d.sheets=c,d.setIndex(s),d.setAttribute("fibre",new H(n,4)),d.setAttribute("wisp",new H(r,3));let m=qs();if(t)return d.setAttribute("skinIndex",new Qt(e,4)),d.setAttribute("skinWeight",new H(o,4)),Is(u,d,m);let b=a0(u,d,m);return b.userData.keep=!0,b}return{line:l,make:h}}function Ri(t,e=!1){let o=Ye(t),n=$s(),r=$s(!0);if(js(o,n),e)for(let s of[-1,1])for(let c=0;c<68;c++){let f=Z(c*319+s),l=Z(138+c*.442+s),h=c>48,u=s<0?.081:.039,d=h?.009+.018*f:.009*f,m=[[s*(.019+.016*l),.094+l*.003,-.022-.009*f],[s*(.038+.012*l),.086+f*.008,-.061],[s*(.051+.009*l),.066+f*.007,-.078-.003*l],[s*(.06+.006*l+d*.34),.043+f*.005,-.079+.008*l],[s*(.061+.009*l+d*.64),.012-.005*l,-.073+.009*l],[s*(.062+.006*l+d*.67),-.011-u*.28,-.066+.008*l],[s*(.056+.008*l+d),-.008-u*(.79+.27*l),-.064+.016*f]];n.line(m,h?155e-6:44e-5+46e-5*f,.23,.007,c%8===0?4796460:null,1.39,19,4)}n.make(o);let a=Ye(t);a.position.set(0,e?-.012:-.033,.111);let i=48;for(let s=0;s<i+112;s++){let c=s>=i,f=s*2.39995,l=Z(s+614),h=Z(s*9-12),u=Z(s+231),d=c?1.05+.226*l:Math.sqrt((s+1)/i),m=.32*(u-.37),b=.002+.007*l,x=(Math.sin(f)*.5+.5)*.58+.42*h,v=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+h*.03,-.238-u*.079,.213+.031*l,.039,.044]].map(([y,w,g,k,M],A)=>{let S=A/7,z=f+m*A+.23*Math.sin(S*6.4+h),C=Math.cos(z)*d,T=Math.sin(z)*d,P=b*S*Math.sin(11*S+f);return[y+k*C+P,w+M*T*(1-S*S*.9)-x*.013*S*S,g+M*T*S+P*.44]});r.line(v,c?169e-6+h*465e-6:.00624+.0054*h,c?.31:.535,.009,s%19===11?4859940:null,c?1.1:1.358,c?22:32,c?4:7)}if(e){for(let s=0;s<68;s++){let c=Z(721+s),f=c-.5,l=Z(s*7+231);r.line([[0,0,.011],[.017+f*.063,.042-l*.024,.061],[.068+f*.088,-.023,.136+l*.032],[.089+f*.121,-.111,.225+l*.013],[.034+f*.086,-.232,.204+.071*l],[f*.081,-.316-l*.067,.156+.052*l]],64e-5+l*.00166,.16,.009,s%8?null:5583655,1.32,22,5)}for(let s=0;s<5;s++){let c=a0(a,new le(.022+.001*s,.003,7,27),P0(s%2?4467497:12871986),.004+s*.001,.002+s*.001,.013+.004*s);c.rotation.y=.16}}let p=r.make(a);R(a,.003,.004,.013,.0248,.0242,.018,4595488);for(let s=0;s<6;s++){let c=a0(a,new le(.0208+4e-4*s,.00269,9,46),P0(s===1||s===5?12409640:s%2?5384997:7420201),.0011*s,.0015+.00131*s,.002+.0046*s);c.rotation.set(-.193,.164+.091*Math.sin(s*3.23),0),c.scale.y=.963}return e0(a),function(s,c,f,l,h,u){let d=-h*.503+Math.sin(f-.96)*.211*l+.031*Math.sin(s*2.31)+.27*u,m=Math.sin(f*2-1)*.185*l-.028*Math.cos(s*2)-.207*l-.289*u;p(c,d,m)}}function Hi(t){let e=Ye(t),o=Y1(1253170),n=725536,r=15491102,a=8291476,i=w0(6094841);function p(d,m,b=1){let x=Math.cos(d),v=Math.sin(d),y=(1.647-.422*x+.218*(1-x*x))*m+.002;return[b*.101*Math.sin(y)*v,.015+.135*b*Math.cos(y),.007-.123*b*Math.sin(y)*x]}let s=(d,m,b,x)=>a0(e,Ks((v,y)=>p((.5-v)*Math.PI*2,d+y*(m-d),b),72,21),x);s(.01,1,1,o),s(.953,1.025,1.009,P0(n));let c=(d,m,b)=>a0(e,new Be(pn(d),Math.max(8,d.length),m,6),P0(b)),f=(d,m,b,x,v)=>c(Array.from({length:49},(y,w)=>p(d+(m-d)*w/48,b,1.012)),x,v);f(-Math.PI,Math.PI,.966,.0022,a),f(2,4.28,.872,.0047,r);for(let d of[-1,1]){let m=[];for(let y=-12;y<=12;y++){let w=y/12;m.push(p((w<0?Math.PI:0)+d*(.271+Math.abs(w)*.06),Math.abs(w)*.678+.057,1.01))}c(m,.002,15628334);let b=d*.091;R(e,b,4e-4,-.003,.017,.058,.048,n);for(let[y,w,g,k]of[[.008,.042,.024,a],[.021,.036,.012,n],[.029,.026,.006,r],[.033,.015,.003,2764868]])a0(e,new N0(w,w,g,32),P0(k),d*(.09+y),.003,-.005).rotation.z=1.571;for(let y=0;y<6;y++){let w=y*Math.PI/3;R(e,d*.118,.003+Math.sin(w)*.032,-.005+Math.cos(w)*.032,.002,.002,.002,a)}let x=pn([[b,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),v=new Be(x,15,.0066,6);a0(e,v,P0(n)),I(e,d*.061,-.102,-.029,.014,.024,.024,d>0?r:n,.004),I(e,d*.064,.065,-.082,.021,.008,.009,i,.002).rotation.y=-d*.72}let l=new l0({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:K});function h(d,m){let b=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(b)*.119*x,.006+Math.cos(b)*.059+.083*m,.002-Math.cos(b)*.149*x]}let u=a0(e,Ks(h,42,11),l);u.renderOrder=4,u.userData.keep=!0;for(let d of[0,1])c(Array.from({length:32},(m,b)=>h(b/31,d)),.00166,a);return I(e,0,.054,.124,.077,.031,.017,n,.007),I(e,0,.053,.134,.06,.008,.007,i,.002),e0(e),e}function o1(t,e=!1){let o=Ye(t),n=Xs(o,e),r=Ri(t,e),a=Hi(t),i=Ye(t),p=Ye(t);for(let c of[-1,1])R(i,c*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),R(i,c*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);Ls(t);let s=1381667;R(p,.084,-.018,-.002,.011,.024,.017,s),R(p,.092,-.018,-.002,.004,.016,.011,3622241),a0(p,new Be(pn([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),P0(s)),R(p,.041,-.081,-.102,.011,.0065,.007,s),R(p,.036,-.081,-.108,.003,.002,.002,w0(7077868));for(let c=0;c<12;c++){let f=c/12*Math.PI*2;R(p,.096,-.018+.012*Math.cos(f),-.002+.008*Math.sin(f),7e-4,.00109,82e-5,527125)}return R(p,.096,-.018,-.002,.002,.0078,.0057,1318961),R(p,.0976,-.0145,-.002,.001,.001,.0027,w0(7077868)),e0(i),e0(p),{cap:a,update(c,f,l,h,u,d,m=!0,b=0,x=0,v=0,y=0,w){a.visible=m,n(c,m,b,x,v,y,w),r(c,f,l,h,u,d)}}}var n1=(t,e)=>1-Math.exp(-t*e),Wi={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Js(){let t=0,e,o=0,n=0,r=0,a=0,i=0;return(p,s,c,f=0)=>{let l=c?.jump||Wi,h=c?.dodge,u=h?.side||0,d=h?.load||0,m=h?.reach||0,b=h?.plant||0,x=h?.trail||0,v=c?.heading,w=e===void 0?0:I0(e,v??0);e=v;let g=c?.reset||Math.abs(w)>.81,k=q(Math.abs(s)/2.16,0,1),M=q((Math.abs(s)-1.71)/4.64,0,1),A=g?0:q(w/Math.max(1e-5,p*2.65),-1,1),S=q((s-t)/Math.max(p*18,.001),-1,1),z=Math.abs(s)<Math.abs(t)?Math.abs(S):0;g&&(n=0,r=0,o=0,i=0),t=s,o+=((g?0:S)-o)*n1(p,17.82),n+=(A-n)*n1(p,9.32),r+=(A-r)*n1(p,19.46),i=Math.max(i*Math.exp(-p*7.72),z);let C=Math.abs(n)*(1-k);a+=p*(Math.min(Math.abs(A)+.29,1.17)*1.378),a-=Math.floor(a);let T=(1-f)*(1-l.tuck),P=(.038*i+.025*Math.abs(o)+.019*Math.abs(n)*M+.034*C)*T;return{dodge:h,shift:u*(.052*m-.058*d+.026*x),sink:P+.141*d+.147*m+.166*b+.061*x+.124*l.launch+.194*l.land,pitch:(-.169*o+.024*i)*T-.183*l.launch-.254*l.land-.18*l.tuck-.193*d-.249*m-.189*b,headTurn:-.276*r*T-u*(.371*d+.243*m-.099*b),twist:-.163*n*T+.241*l.tuck*l.lead+u*(.283*d-.412*m+.213*b),roll:-n*(.058+.064*k+.182*M)*T+u*(.092*d-.367*m+.174*b),look:r*T+u*(d+.46*m-.17*b),pivot:C,transfer:a,bank:n*T,spring:.197*l.launch+.71*l.tuck+.292*l.land+.67*m+.42*b,jump:l}}}function tr(t,e,o){let{jump:n,pivot:r,transfer:a,bank:i}=t,p=(a+(e===1?.5:0))%1,s=r*Math.pow(Math.max(0,Math.sin(2*Math.PI*p)),1.64),c=e===n.lead,f=n.tuck**1.14,l=n.launch,h=n.land,u=q(l+h+f*1.45,0,1),d=o*(1-u)+(c?-.244:.186)*f+e*(.061*l-.056*h)+e*i*r*Math.sin(p*2*Math.PI)*.066,m=(c?.362:.226)*f+s*.089,b=-(c?.23:.809)*f-s*.103;return{z:d,y:m,toe:b,settle:u,contact:!n.air&&s<.001,turn:i*r*(p-.5)*.37}}var bo=t=>t*t*(3-2*t),Y0=.416,H0=.395;function er(t){return .4-.04*q(t-2.5,0,1)-.03*q(t-3.5,0,1)-.087*q((t-4.5)/1.85,0,1)}function or(t){let e=q((t-2.36)/3.99,0,1),o=bo(q((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*q(.48+t*.321,.48,1),r=(1-o)*.515+o*er(t);return{sprint:e,stride:n,contact:r,run:o,speed:t}}function nr(t,e,o){let n=t*2-Math.floor(t*2),r=.85+.077*Math.sin(n*Math.PI)**2,a=2.36+3.99*e,i=bo(q((a-2.36)/.14,0,1)),p=er(a),s=.847-.057*e,f=(.868-.036*q((a-2.5)/2,0,1)+.005*q((a-4.5)/1.85,0,1)-s)/(1-Math.cos(p*Math.PI*2)),l=s+f*(1-Math.cos((n-p)*Math.PI*2));return .935+o*((1-i)*r+i*l-.935-.017*i*(1-i))}function sr(t,e,o,n,r,a=0,i=0,p=null){let{stride:s,contact:c,sprint:f}=t,l=(e+(o===1?0:.5))%1,h=s*c*.5,u,d=0,m=0;if(l<c)u=(l/c-.5)*c*s;else{let T=(l-c)/(1-c),P=Math.sin(T*Math.PI),B=Math.min(1.87,(1-c)*s);u=h*(1-2*bo(T))+B*(2*T-1)*T*(T-1);let L=Math.sin(Math.pow(T,.731)*Math.PI);if(d=.102*P+.282*f*L**1.343,t.run>0){let F=q((t.speed-2.5)*.5,0,1),D=.692-.022*F-.019*q((t.speed-4.5)/1.85,0,1),V=l<D?(l-c)/(D-c):(1-l)/(1-D),W=Math.sin(Math.PI*.5*V)**2,E=.17+((92+27*F+12*q((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*W,U=Y0*Y0+H0*H0+2*Y0*H0*Math.cos(E),X=.173-.025*F,Y=Math.sin(Math.PI*T);u+=t.run*(X-u)*W*(.87-.75*bo(q((l-D)/.236,0,1)));let r0=r-.13-Math.sqrt(Math.max(.018,U-u*u)),j=bo(q(Math.min(l-c,1-l)/.125,0,1));d+=(Math.max(.086*Y,r0)-d)*t.run*j}m=Math.max(-.438*P-.605*f*L+.201*Math.sin((T-.561)*Math.PI*2)*P,-d*4.24)}u=((u-i*.086)*n+.296*i*o+.081*o*Math.sin(a))/Math.cos(a),m*=n;let b=n*d,x=0,v=0,y=!0;if(p){let T=tr(p,o,u);u=T.z,b=b*(1-T.settle)+T.y,x=T.toe,v=T.turn,y=T.contact,m=m*(1-T.settle)+x}let w=p?.dodge,g=0;if(p?.ready&&(g+=o*.051*p.ready-.027*p.rest,u+=o*.104*p.ready),w){let T=o===w.side,P=q(w.load+w.reach+w.trail+w.plant,0,1);g=o*(T?.031*w.load+.295*w.reach+.16*w.plant:.127*w.load+.213*w.reach+.11*w.trail),u=u*(1-.88*P)+(T?-.106:.151)*P,b=b*(1-P)+(T?.142*w.reach:.179*w.trail),m=m*(1-P)-(T?.062*w.reach:.351*w.trail),y=b<.007,v=w.side*(T?.226:.487)*P}let k=Math.sqrt(Math.max(.001,(Y0+H0-.002)**2-u*u)),M=r-.031-.099-b,A=Math.min(k,g?Math.hypot(M,g):M),S=g?Math.atan2(g,M):0,z=Math.acos(q((A*A+u*u-Y0*Y0-H0*H0)/(2*Y0*H0),-1,1)),C=Math.atan2(-u,A)+Math.atan2(H0*Math.sin(z),Y0+H0*Math.cos(z));return{phase:l,support:l<c&&y,turning:v,spread:S,lateral:g,plantar:b,z:u,y:A,pitch:m,thigh:C,knee:-z,ankle:m+z-C,lift:d}}var Vi=new q0,rr=new Io,vo=new Q;function _i(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let r=0;r<n.count;r++)vo.fromBufferAttribute(n,r).applyMatrix4(o.matrix),vo.y<.046&&e.push(vo.x,vo.y,vo.z)}return new Float32Array(e)}function Ei(t,e,o){let{thigh:n,shin:r,foot:a}=o;n.updateMatrix(),r.updateMatrix(),a.updateMatrix();let i=Vi.copy(e.matrix).multiply(n.matrix).multiply(r.matrix).multiply(a.matrix).elements,p=o.sole??(o.sole=_i(a)),s=t.u+t.across*i[12]+t.back*i[14],c=t.across*i[0]+t.back*i[2],f=t.across*i[4]+t.back*i[6],l=t.across*i[8]+t.back*i[10],h=t.base+.009+i[13],u=2;for(let d=0;d<p.length;d+=3){let m=p[d],b=p[d+1],x=p[d+2],v=s+c*m+f*b+l*x;u=Math.min(u,h+i[1]*m+i[5]*b+i[9]*x-Cn(v))}return u}function ar(t,e,o,n,r){let a=Math.sign(-o.back),i=Math.abs(o.back);if(i<.74)return e;let p=r>3.22?2:1,s=2*Fe*p/i,c=Ge[1]-Ge[0]-13*Fe,f=o.u-Ge[0]-.5*Fe+a*.067;for(let u=1;u<3;u++)f-=c*q((o.u-Ge[u]+1.86)/1.86,0,1);p===2&&(t.contact=Math.min(t.contact,.224));let l=.5*t.contact+a*f/(2*Fe*p),h=l-e-Math.round(l-e);return t.stride=s,(e+q(h,-n*2.94,n*2.94)+2)%1}function ir(t,e){let o=Math.min(...Ge.map(n=>Math.max(n-t.u,0,t.u-n-10*Fe)));return q(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function cr(t,e,o,n,r){t.updateMatrix();let a=0;for(let i of e){let{pose:p,thigh:s}=i,f=.004-Ei(n,t,i),l=p.support?0:Math.min(1,p.plantar*12),h=Math.max(f,f*(1-l)+l*.084),u=Math.cos(s.rotation.z),d=Math.sqrt(Math.max(.001,(Y0+H0-.002)**2-p.z**2)),m=p.y-(r.air?Math.max(0,h):h)/u;p.support&&(a=Math.min(a,(d-m)*u)),i.rise=h,i.drop=Math.min(m,p.support?1/0:d)}t.position.y+=a;for(let i of e){let{thigh:p,shin:s,foot:c,pose:f,contact:l}=i,h=q(i.drop+a/Math.cos(p.rotation.z),.01,Y0+H0-.002),u=Math.acos(q((h*h+f.z**2-Y0**2-H0**2)/(2*Y0*H0),-1,1));rr.copy(p.quaternion).multiply(s.quaternion).multiply(c.quaternion),p.rotation.x=Math.atan2(-f.z,h)+Math.atan2(H0*Math.sin(u),Y0+H0*Math.cos(u)),s.rotation.x=-u,c.quaternion.copy(p.quaternion).multiply(s.quaternion).invert().multiply(rr),f.y=h,f.thigh=p.rotation.x,f.knee=-u,l.position.y+=i.rise}o.position.y=.032+Cn(n.u)-n.base}var s1=new WeakMap;function Ui(t){if(!t.sheets?.length||!t.index)return t;if(s1.has(t))return s1.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,r=0;function a(s){s>n&&(o.set(e.subarray(n,s),r),r+=s-n),n=s}for(let{vertex:s,offset:c,n:f,m:l,reverse:h,wrap:u,chin:d,radius:m}of t.sheets){if(a(c),u&&m<34e-5&&s%5!==0){n=c+f*l*6;continue}let b=f+(u?0:1),x=g=>g<=5?g:Math.max(4,Math.ceil(g/(g>=38?3:2))),v=u?Math.min(f,Math.max(4,Math.ceil(f*.55))):x(f),y=u&&m<.001?Math.max(4,Math.ceil(l/3)):x(l),w=0;for(let g=1;g<=l;g++){let k=d?.[g];if(g<l&&!(k>=930&&k<=951)&&Math.floor((g+.5)*y/l)===Math.floor((g-.5)*y/l))continue;let M=0;for(let A=1;A<=v;A++){let S=u&&A===v?0:Math.round(A*f/v),z=s+w*b+M,C=s+w*b+S,T=s+g*b+M,P=s+g*b+S;o[r++]=z,o[r++]=h?T:C,o[r++]=P,o[r++]=P,o[r++]=h?C:T,o[r++]=z,M=S}w=g}n=c+f*l*6}if(a(e.length),r>=e.length)return t;let i=new n0,p=o.slice(0,r);if(i.name=t.name,t.morphAttributes.position){let f=function(l){let{array:h,itemSize:u,normalized:d}=l,m=new h.constructor(c.length*u);for(let b=0;b<c.length;b++)for(let x=0;x<u;x++)m[b*u+x]=h[c[b]*u+x];return new V0(m,u,d)},s=new Uint32Array(t.attributes.position.count),c=[];for(let l=0;l<r;l++){let h=p[l];s[h]||(s[h]=c.push(h)),p[l]=s[h]-1}for(let[l,h]of Object.entries(t.attributes))i.setAttribute(l,f(h));i.morphTargetsRelative=t.morphTargetsRelative;for(let[l,h]of Object.entries(t.morphAttributes))i.morphAttributes[l]=h.map(f)}else for(let[s,c]of Object.entries(t.attributes))i.setAttribute(s,c);return i.setIndex(new V0(p,1)),s1.set(t,i),i}function lr(t){let e=!1,o;return(n,r,a)=>{if(!t.visible)return;let i=n.matrixWorldInverse.elements,p=t.position,s=-(p.x*i[2]+(p.y+1.59)*i[6]+p.z*i[10]+i[14]),c=.12*r*n.projectionMatrix.elements[5]/Math.max(.001,s),f=a??c<(e?97:78);if(f!==e){o||(o=[],t.traverse(l=>{if(!l.isMesh||!l.geometry.sheets)return;let h=l.geometry,u=Ui(h);h!==u&&o.push({obj:l,full:h,far:u})}));for(let{obj:l,full:h,far:u}of o)l.geometry=f?u:h;e=f}}}var Ke=t=>Math.max(0,Math.min(1,t)),Ni=t=>{let e=Ke(t);return e*e*(3-2*e)},yo=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function fr(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,r)=>{if(!e)return t;let a=Ke((Math.abs(o)-2.35)*.25),i=r?.load||0,p=r?.reach||0,s=r?.plant||0,c=Ke(n.launch+(n.air?1:0)+.8*n.land+i+p+.79*s),f=Ke(.78*n.launch+.44*n.tuck+.78*n.land+.74*i+.36*p+.42*s),l=Ni((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*l:0)+3.56*n.land-.91*i+.86*p+3.94*s,u=Math.max(.42*a,c),d=Ke(.28*a+f),m=Ke(.13*n.launch+.59*n.land+.18*p+.41*s),b=Math.max(a,.76*c);return t.attention=yo(t.attention,u,u>t.attention?39:9,e),t.vertical=yo(t.vertical,h,c>.2?29:12,e),t.brow=yo(t.brow,d,d>t.brow?24:8.5,e),t.exhale=yo(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=yo(t.heat,b,b>t.heat?1.64:.48,e),t}}function Oi(t=!1){let e=new t0,o=G0(e,0,.935),n=G0(o),r=G0(n,0,.644,-.014),a=o1(r,t),i=t?Ps(n,o):Ms(n,o),p=A0(96,96,k=>{let M=k.createRadialGradient(48,48,6,48,48,48);M.addColorStop(0,"#030511c0"),M.addColorStop(1,"#03041100"),k.fillStyle=M,k.fillRect(0,0,96,96)}),s=new s0({map:p,depthWrite:!1,transparent:!0}),c=new Io,f=new L1(0,0,0,"YXZ"),l=a0(e,new u0(1.04,1.05),s,0,.035,0);l.rotation.x=-Math.PI/2;for(let k of i)k.contact=a0(e,new u0(.285,.456),s,0,.034,0),k.contact.rotation.x=-Math.PI/2;let h=Js(),u=fr(),d,m=0,b=0,x=0,v=0,y=0,w=0,g=0;return{root:e,street:lr(e),climb:t,head:r,body:n,hips:o,sides:i,get stride(){return{cycle:m,speed:y,motion:x,air:!!d?.jump.air,bank:d?.bank,dodge:d?.dodge,pivot:d?.pivot,land:d?.jump.land}},update(k,M,A=0,S=!0,z=0,C=0,T=0,P=0,B=null){w+=(q(z,-1,1)-w)*(1-Math.exp(-k*7.84)),g+=(q(C,-1,1)-g)*(1-Math.exp(-k*14)),b+=k;let L=q(Math.abs(M)/1.52,0,1);x+=(L-x)*(1-Math.exp(-k*19)),Math.abs(M)>.1&&(y+=(Math.abs(M)-y)*(1-Math.exp(-k*15)));let F=q(A/.83,0,1);v=A?F*F*(3-2*F):v*Math.exp(-k*9);let D=d=h(k,M,B,v),G=D.jump,V=or(y),W=V.sprint;m=(m+1+k*M/V.stride*(1-G.tuck))%1;let $=B?.stair;$&&Math.abs(M)>.21&&!G.air&&!D.dodge&&(m=ar(V,m,$,k,y));let E=m*2*Math.PI,U=x*Math.sin(E),X=x*Math.cos(E),Y=x*(1-v)*(1-.5*G.tuck),r0=t&&!D.dodge&&!G.air?(1-x)**3*(1-v)**3*(1-G.land)*(1-G.launch):0,j=r0*(.86+.14*Math.sin(b*1.36));D.ready=r0,D.rest=j;let N=nr(m,W,Y)-.346*v-D.sink-.016*r0-($?ir($,Y):0);o.position.set(.016*U+.024*D.bank+D.shift+.027*j,N+G.height,.076*v+.048*G.land+.034*G.launch),l.scale.setScalar(1+.41*G.height),o.rotation.y=(.104+.083*W)*X,n.rotation.set(-.094*Y-.145*W*Y-.566*v+.009*Math.sin(b*2.96)+D.pitch,-(.221+W*.164)*X-.117*v+D.twist-.124*r0,.04*U-.027*v+D.roll+.036*j),r.rotation.set(.079*Y+.097*W*Y+.149*v+.014*Math.cos(b*3.03)-D.pitch*.61,.111*X+.058*Math.sin(b*1.334)+D.headTurn+.108*r0,-.019*U-D.roll*.55-.083*j);let o0=u(k,M,G,D.dodge),k0=(.11+.38*o0.heat)*Math.max(0,.34+.66*Math.sin(2.96*b+.16)),$0=w-(1-Math.abs(w))*o0.brow;a.update(b,k,E,Y,r.rotation.y,v,S,$0,q(g+.84*D.look,-1,1),Math.max(k0*(1-.54*o0.brow),T,o0.exhale),P,o0);for(let _ of i){let{s:d0,thigh:ae,shin:J0,foot:Pe,shoulder:zo,elbow:So,hand:Ao,contact:S0}=_,m0=sr(V,m,d0,Y,N,o.rotation.y,v,D);_.pose=m0,D.dodge||r0>.001||B?.stair?ae.rotation.set(m0.thigh,0,m0.spread,"ZXY"):ae.rotation.set(m0.thigh,0,d0*(.094*Y*m0.lift+.161*v),"XYZ"),J0.rotation.x=m0.knee,f.set(m0.pitch,.053*d0+m0.turning-d0*.126*r0,-.038*d0*v,"YXZ"),c.setFromEuler(f),Pe.quaternion.copy(o.quaternion).multiply(ae.quaternion).multiply(J0.quaternion).invert().multiply(c);let tt=d0===-1?v:0,dt=D.dodge,ie=dt?d0*dt.side*(.431*dt.load-.839*dt.reach+.61*dt.plant):0,It=Math.cos(m0.phase*2*Math.PI-Math.PI*V.contact+.531)*Y,wt=Math.sin(m0.phase*2*Math.PI-Math.PI*V.contact)*Y;zo.rotation.set((.463+.427*W)*wt-.086-.226*Y-.131*W*Y+v*.362+tt*.67-d0*G.lead*G.tuck*.673-.481*G.launch+.119*G.land+ie+(d0===1?-.19:.089)*j,-.076*d0*Y,d0*(.137+.05*Y+.095*W*Y-.319*tt+D.spring*.62+.125*Math.abs(D.bank))),So.rotation.set(.198+(d0===1?.436:.103)*j+Y*(.356+.799*W+.107*It)+tt*.653+.295*G.launch+(dt?.reach||0)*.739-.22*G.tuck*Y,d0*.122*Y,0),Ao.rotation.set(-.071+.182*tt,-d0*(.044+.787*tt),.027*d0);let et=.24+.296*Y*W+.044*Y*(1+d0*Math.sin(E))+.113*G.tuck+.024*Math.sin(b*1.79);Ao.userData.grip(et*(1-.968*tt)),S0.visible=!G.air&&m0.plantar<.18,S0.position.set(d0*.091+o.position.x+m0.lateral,.032,m0.z-.052),S0.scale.setScalar(1-.61*m0.plantar)}B?.stair?cr(o,i,l,B.stair,G):l.position.y=.035;for(let{kneeGuide:_,shin:d0}of i)_.rotation.x=d0.rotation.x*.5;i.tick?.(k,b,E,Y,D.bank,G.land)}}}function Zi(t,e,o,n){let r=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*r)),Math.max(1,Math.floor(e*r))]}function Qi(t,e,o){let{scene:n,camera:r}=e,a=t.domElement,i=a.width,p=a.height,[s,c]=Zi(o.width,o.height,i,p),f=document.createElement("canvas");f.width=s,f.height=c;let l=f.getContext("2d",{alpha:!1}),h=r.aspect;try{let u=t.getPixelRatio();for(let d=0;d<c;d+=p)for(let m=0;m<s;m+=i){let b=Math.min(s-m,i),x=Math.min(c-d,p);t.setViewport(0,(p-x)/u,b/u,x/u),r.setViewOffset(s,c,m,d,b,x),t.render(n,r),l.drawImage(a,0,0,b,x,m,d,b,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return f}finally{r.aspect=h,r.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,r)}}function pr(){let t=M=>document.getElementById(M),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),r=t("photoTake"),a=t("photoSheet"),i=t("printShot"),p=t("photoSave"),s=t("photoStatus"),c=[1,.5,.25],f=!1,l=0,h=0,u=!1,d=0,m="";function b(){let M=f?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(f)),e.setAttribute("aria-label",M),e.title=M+" (P)",o.textContent=c[l]+"×",o.setAttribute("aria-label","재생 속도 "+c[l]+"배"),o.dataset.slow=String(l!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",p.removeAttribute("href"),i.removeAttribute("src"),p.hidden=i.hidden=!0}a.onclose=()=>{a.open||x()},t("photoClose").onclick=()=>a.close();function v(){f=!f,h=0,b()}function y(){l=(l+1)%c.length,b()}function w(){f=!0,h++,b()}function g(){u=!0}e.onclick=v,n.onclick=w,o.onclick=y,r.onclick=g;let k={KeyP:v,KeyL:y,Period:w,KeyF:g};return{get reviewing(){return a.open},reset(){f=u=!1,l=h=0,a.open&&a.close(),b()},control(M){return a.open?(M==="Escape"&&a.close(),!0):Object.hasOwn(k,M)?(k[M](),!0):!1},tick(M){return a.open?0:h?(h--,1/30):u||f?0:M*c[l]},capture(M,A,S,z){if(!u||h||a.open)return;u=!1,x();let C=d;s.textContent="사진 준비 중",a.showModal();let T=()=>{C===d&&(s.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let P=Qi(M,A,S),B=P.width+" × "+P.height;P.toBlob(L=>{if(!(!a.open||C!==d)){if(!L)return T();m=URL.createObjectURL(L),i.onerror=T,i.onload=()=>{!a.open||C!==d||(p.href=m,p.download="Nightline-"+z+".jpg",s.textContent=B,p.hidden=i.hidden=!1)},i.src=m}},"image/jpeg",.957)}catch{T()}}}}var c0=t=>document.getElementById(t),Xi=t=>"#"+t.toString(16).padStart(6,"0");function Yi(t){let e=qn[t],o=qt[t];return A0(384,512,(n,r,a)=>{n.translate(r/2,a/2),n.scale(r/(o.width*1.7),a/(o.length*1.37));function i(p,s,c,f,l,h){n.save(),n.translate(p,s),n.scale(c,f);let u=n.createRadialGradient(0,0,h,0,0,1);u.addColorStop(0,"rgba(1,3,11,"+l+")"),u.addColorStop(.54,"rgba(1,3,12,"+l*.48+")"),u.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}i(0,0,o.width*.82,o.length*.675,.87,.26);for(let p of[-1,1]){i(p*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[s,c]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let f=p*c;i(f,s,.386,.484,.76,.13),i(f,s,.222,.263,1,.29),i(f,s,.154,.138,.91,.32)}}})}function Ki(){let t=new qo,e=new F1(35,1,.05,48),o=w0(9957113),n=w0(14740735),r=w0(16363088),a=new t0;t.userData.depot=!0,t.add(a),t.background=new b0(1054500),t.fog=new D1(1318197,9,27),t.add(new j1(14937855,10323104,1.46));let i=[];for(let[x,v,y,w,g]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let k=new q1(x,v);k.position.set(y,w,g),t.add(k),i.push(k)}let p=A0(1024,1024,(x,v,y)=>{x.fillStyle="#444e61",x.fillRect(0,0,v,y),x.strokeStyle="#222c41",x.lineWidth=2;for(let g=0;g<=v;g+=128)x.strokeRect(g,0,128,y),x.strokeRect(0,g,v,128);x.translate(512,512);for(let[g,k,M]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=k,x.lineWidth=M,x.beginPath(),x.arc(0,0,g,0,Math.PI*2),x.stroke();for(let g=0;g<96;g++)x.fillStyle=g%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,g%4?6:14),x.rotate(Math.PI/48);for(let g of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,g*180,528,3),x.fillRect(-264,g*187,528,1),x.fillStyle="#182238",x.fillRect(-259,g*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,g*225+10);let w=x.createRadialGradient(0,0,80,0,0,545);w.addColorStop(0,"#a4bfd137"),w.addColorStop(1,"#040c20b0"),x.fillStyle=w,x.fillRect(-512,-512,1024,1024)});I(a,0,-.15,0,60,.2,60,1514539),a0(a,new u0(10,10),new l0({map:p,shininess:5}),0,.001).rotation.x=-Math.PI/2;let s=A0(256,256,x=>{let v=x.createRadialGradient(128,128,34,128,128,128);v.addColorStop(0,"#00000aff"),v.addColorStop(.53,"#00000ae6"),v.addColorStop(1,"#00000a00"),x.fillStyle=v,x.fillRect(0,0,256,256)}),c=a0(t,new u0(1,1),new s0({map:s,transparent:!0,depthWrite:!1}),0,.012,0);c.rotation.x=-Math.PI/2;let f=A0(2048,512,(x,v,y)=>{x.fillStyle="#283549",x.fillRect(0,0,v,y),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let w=0;w<512;w+=24)x.fillRect(0,w,v,4)}),l=new s0({map:f});for(let x=0;x<4;x++){let v=new t0;v.rotation.y=x*Math.PI/2,t.add(v),I(v,0,4,-8.4,16.8,9,.25,2108994),a0(v,new u0(10.6,2.65),l,0,2.86,-8.21);for(let y=-8;y<=8;y++)Math.abs(y)>=6&&(I(v,y,3,-8,.27,6,.42,1253684),I(v,y,2,-7.77,.046,3.63,.027,y%2?o:n)),I(v,y,.4,-8,.981,.8,.48,1054501),I(v,y,.397,-7.74,.55,.041,.023,r);for(let y=-7;y<0;y+=2.1)I(v,0,5.5,y,14,.142,.366,1515314),I(v,0,5.414,y,12,.037,.189,n);I(v,0,1.146,-8.11,16,.045,.11,o),I(v,0,4.441,-8.025,16,.102,.14,n),e0(v)}e0(a);let h=new t0;t.add(h);let u=A0(1024,1024,(x,v,y)=>{let w=x.createRadialGradient(v*.62,y*.46,15,v*.55,y*.5,v*.56);w.addColorStop(0,"#516375"),w.addColorStop(.45,"#2a3c50"),w.addColorStop(1,"#0c1224"),x.fillStyle=w,x.fillRect(0,0,v,y);let g=x.createLinearGradient(0,0,v,y);g.addColorStop(0,"rgba(89,170,183,.32)"),g.addColorStop(.54,"rgba(120,190,219,0)"),g.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=g,x.fillRect(0,0,v,y)}),d=a0(t,new u0(2,2),new s0({map:u,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function b(x){c.material.map=x==null?s:m[x]??(m[x]=Yi(x))}return{scene:t,camera:e,turntable:h,shadow:c,shell:a,lamps:i,sweep:d,setGround:b}}function $i(t,e,o,n,r){let a=null,i=0,p,s=0,c=0,f=null,l=0,h=pr(),u=c0("turntable"),d,m=[],b=!1,x=0,v=[...c0("carView").children],y=new Q,w=new Q,g=new Q(0,1,0);function k(j){x=j,s=[.82,Math.PI-.288,1.934,-.054,.329,2.115][j],c=[.245,.157,.134,.286,.213,.089][j];for(let[N,o0]of v.entries())o0.setAttribute("aria-pressed",N===j?"true":"false");c0("dragText").textContent=j===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",l=performance.now()}for(let[j,N]of v.entries())N.onclick=()=>k(j);let M=!1,A,S=!0,z=!1,C=0,T=0,P=0,B=1,L=new Map;function F(j){z=j,L.has(z)||L.set(z,n().runner(z)),A=L.get(z),a.turntable.clear(),a.turntable.add(A.root),c0("profession").textContent=z?"심야선 복구반　·　고층 구조 장비":"심야선 통신 복구반　·　현장 기사"}let D=["frameRack","paceRack","gearRack","moodRack"];function G(){for(let[j,N]of D.entries())for(let[o0,k0]of[...c0(N).children].entries())k0.setAttribute("aria-pressed",o0===[B,C,z?2:S?0:1,T][j]?"true":"false")}for(let[j,N]of D.entries())for(let[o0,k0]of[...c0(N).children].entries())k0.onclick=()=>{j===0&&(B=o0),j===1&&(C=o0,P=0,o0&&(B=0)),j===2&&(S=o0===0,z!==(o0===2)&&(F(o0===2),B=0,C=0,P=0)),j===3&&(T=o0,P=0,B=Math.max(2,B),C=0),l=performance.now()+3400,G()};function V(j){M=j,c0("gearPage").hidden=!M,c0("carPage").hidden=M,c0("inspectMode").textContent=M?"차량 보기　↗":"윤해솔 보기　↗",c0("inspectMode").ariaLabel=M?"차량 보기":"윤해솔 인물 보기",c0("dragText").textContent=M?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",l=performance.now(),M?(F(z),s=Math.PI+.281,c=.016,a.turntable.clear(),a.turntable.add(A.root),a.setGround(null),a.shadow.scale.set(.88,1.11,1),G()):(k(0),W())}c0("inspectMode").onclick=()=>V(!M),c0("gearApply").onclick=()=>U(!0);function W(){let j=i,N=qt[j],o0=o(j);a.turntable.clear(),d=null;let k0=o0.root.clone(!0);k0.visible=!0,k0.traverse(_=>{(_.name==="driver street"||_.name==="grip"||_.name==="driver arms"||_.name==="exhaust")&&(_.visible=!1),["steering","knuckle","rolling","coach"].includes(_.name)&&_.rotation.set(0,0,0),_.name==="wiper"&&(_.rotation.z=.051),_.name==="deck brake"&&(_.children[0].rotation.x=0,_.position.y=0),_.name==="active spoiler"&&(_.rotation.x=0,_.position.y=_.userData.rest??.945),_.name==="side view"&&(_.material=P0(6124937))}),k0.position.set(0,.012,0),k0.rotation.set(0,0,0),a.turntable.add(k0),a.setGround(j),a.shadow.scale.set(N.width*1.7,N.length*1.37,1),c0("carName").textContent=N.name,b=z!==!!e.climb||S!==(e.helmet!==!1),c0("carChoose").textContent=b?"장비와 차량 함께 적용":"이 차량 선택",c0("carCode").textContent=N.code,c0("carInfo").textContent=N.summary,c0("carIndex").textContent="0"+(j+1)+"   /   0"+qt.length,c0("vehicleSpecs").innerHTML=[["길이",N.length.toFixed(2)+" m"],["주행 상한",Math.round(N.top*3.6)+" km/h"],["부스트 상한",Math.round(N.boost*3.6)+" km/h"]].map(([_,d0])=>"<div><span>"+_+"</span><b>"+d0+"</b></div>").join("");let $0=c0("swatches");$0.replaceChildren();for(let[_,[d0,ae]]of N.colors.entries()){let J0=document.createElement("button");J0.style.setProperty("--paint",Xi(ae)),J0.title=d0,J0.setAttribute("aria-label",d0),J0.onclick=()=>{p[i]=_,$()},$0.appendChild(J0)}$()}function $(){let j=i,N=p[j];o(j).paint.color.setHex(Tn(j,N)),c0("colorName").textContent=qt[j].colors[N][0];for(let[o0,k0]of[...c0("swatches").children].entries())k0.setAttribute("aria-pressed",o0===N?"true":"false")}function E(j=!1,N,o0=!1){h.reset(),P=0,a||(a=Ki()),i=N??e.vehicleId,p=[...e.paint],s=.82,c=.245,l=performance.now(),c0("showroom").hidden=!1,document.body.classList.add("inGarage"),c0("hud").inert=!0,S=!o0&&e.helmet!==!1,z=o0||!!e.climb,b=!1,C=0,T=0,B=1,V(j),o0&&k(5)}function U(j){if(c0("showroom").hidden)return;j&&((M||b)&&(e.helmet=S,e.climb=z),M||(C1(e,i),e.paint=p),e.save(e));for(let o0=0;o0<qt.length;o0++)o(o0,!1)?.paint.color.setHex(Tn(o0,e.paint[o0]));c0("showroom").hidden=!0,document.body.classList.remove("inGarage"),c0("hud").inert=!1,a.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),f=null;let N=b&&!M?z?"등강복":S?"현장 헬멧":"무전 이어셋":"";for(let o0 of m)o0?.torso.removeFromParent();d=null,r(j,M,N)}function X(j){if(M){B=(B+j+5)%5,G();return}i=(i+j+qt.length)%qt.length,W()}c0("carPrev").onclick=()=>X(-1),c0("carNext").onclick=()=>X(1),c0("carChoose").onclick=()=>U(!0),c0("carBack").onclick=()=>U(!1),u.onpointerdown=j=>{j.target.closest("button")||(u.setPointerCapture(j.pointerId),f={id:j.pointerId,x:j.clientX,y:j.clientY})},u.onpointermove=j=>{if(!f||j.pointerId!==f.id)return;s+=(j.clientX-f.x)*.009;let N=!M&&x===3;c=q(c+(j.clientY-f.y)*.0045,M||N?-.375:.045,M?.565:1.07),N&&(s=q(s,-1.33,1.33)),f.x=j.clientX,f.y=j.clientY,l=performance.now()+3100},u.onlostpointercapture=u.onpointercancel=u.onpointerup=()=>{f=null};function Y(j){h.control(j)||((j==="ArrowLeft"||j==="KeyA")&&X(-1),(j==="ArrowRight"||j==="KeyD")&&X(1),(j==="Escape"||j==="KeyG")&&U(!1),j==="KeyH"&&V(!M),j==="Enter"&&U(!0))}function r0(j,N,o0){if(!a||c0("showroom").hidden||h.reviewing)return;N=h.tick(N),!f&&o0&&j-l>2e3&&!M&&!x&&(s+=N*.118);let k0=u.getBoundingClientRect(),$0=k0.width/k0.height,{camera:_,turntable:d0,shadow:ae}=a;_.aspect=$0;let J0=!M&&x===5;if(a.scene.userData.occupant=J0,J0&&!d&&(d=Z1(d0.children[0],i,n(),z,m)),!M&&d&&d(J0,N,S,o0),M){let S0=[3.67,1.589,.884,1.143,1.204][B],m0=[C===4?.975:.5,.405,.184,.152,.074][B],tt=[C===3?1.35:1.19,.48,.208,.147,.061][B],dt=C===3?1.052:.877;if(!B&&k0.height<480){let wt=Math.min(.29,65/k0.height),et=.072,ce=C===3?2.24:1.86;tt=Math.max(tt,ce/(2*(1-wt-et))),dt=ce*.5+Math.max(tt,m0/$0)*(et-wt)}_.fov=2*Math.atan(Math.max(tt,m0/$0)/S0)*180/Math.PI,P+=N;let ie=null;if(C===3){let wt=P,et=(wt%2.12-.618)*60,ce=Math.floor(wt/2.12)%2?1:-1;ie={jump:et<0||et>J1?null:{...ts(et),lead:ce}}}if(M&&(A.root.position.x=0),C===4){let wt=P,et=(wt%1.337-.318)*60,ce=Math.floor(wt/1.337)%2?1:-1;ie={dodge:et>0&&et<V1?_1(et,ce):null};let kn=q((et-4)/22,0,1);A.root.position.x=(kn*kn*(3-2*kn)-.5)*.56*ce}let It=T===3?_s(P):null;A.update(N,[0,2.35,6.35,5.33,0][C],0,S,It?.expression??[0,-1,1][T],It?.gaze??[0,.45,-.36][T],It?.jaw??0,0,ie),d0.rotation.y=s,B>=2?(w.set(0,B===4?-.003:-.012,B===4?-.081:B===3?-.023:-.016),A.head.localToWorld(w)):B===1?(w.set(0,.397,-.024),A.body.localToWorld(w)):w.set(0,dt,0),_.position.copy(w),_.position.z+=S0*Math.cos(c),_.position.y+=S0*Math.sin(c),_.lookAt(w)}else if(J0)y.set(O1(i),i===1?1.235:i===2?1.012:1.044,.017).applyAxisAngle(g,s),_.position.copy(y),_.position.z+=2.43*Math.cos(c),_.position.y+=2.43*Math.sin(c),_.fov=Math.atan(Math.max(.31,.398/$0)/2.43)*360/Math.PI,_.lookAt(y);else if(x===3)_.fov=q(Math.atan(1.228/$0)*360/Math.PI,62,94),_.position.set(-.071,i===1?1.368:i===2?1.121:1.17,.303),_.rotation.set(-c,-s,0,"YXZ");else if(x){let S0=qn[i],m0=x===2,tt=x===1,dt=m0?.636:1.19,ie=m0?.798:1.768,It=m0?1.86:5.491;y.set(m0?-S0.frontTrack:0,m0?S0.radius+.056:i===1?.834:.646,m0?S0.front:tt?-1.131:1.212).applyAxisAngle(g,s),_.position.copy(y),_.position.z+=It*Math.cos(c),_.position.y+=It*Math.sin(c),_.fov=Math.atan(Math.max(dt,ie/$0)/It)*360/Math.PI,_.lookAt(y)}else{let S0=Math.min(7.15,4.42/Math.max(.001,Math.sin(c)));_.fov=Math.max(31,2*Math.atan((qt[i].length*.5+.84)/($0*S0))*180/Math.PI,2*Math.atan((1.57+Math.sin(c)*1.36)/S0)*180/Math.PI),_.position.set(0,.78+Math.sin(c)*S0,Math.cos(c)*S0),_.lookAt(0,i===1?.88:.74,0)}let Pe=M&&(B>=1||z);if(a.shell.visible=!Pe,a.sweep.visible=Pe,a.shadow.visible=!Pe||M&&B===0,Pe){let S0=B===0?5.6:4,m0=Math.tan(Math.PI*_.fov/360)*S0;a.sweep.quaternion.copy(_.quaternion),a.sweep.position.copy(_.position).addScaledVector(_.getWorldDirection(new Q),S0),a.sweep.scale.set(m0*Math.max(1,$0)*1.001,m0*1.001,1)}let[zo,So,Ao]=a.lamps;zo.position.set(...M?[4.6,6.7,6.92]:[6,12,3]),zo.intensity=M?2.06:2.43,So.position.set(...M?[-5,3,-3]:[-8,6,-4]),So.intensity=M?2.55:2.03,Ao.intensity=M?2.07:1.24,_.updateProjectionMatrix(),d0.rotation.y=!M&&x===3?0:s,ae.rotation.set(-Math.PI/2,0,s,"YXZ"),t.setViewport(0,innerHeight-k0.bottom,k0.width,k0.height),t.info.reset(),t.render(a.scene,_),h.capture(t,a,k0,M?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][i])}return{enter:E,command:Y,draw:r0,previewCharacter(j){M&&(S=!1,F(j==="ascent"),j==="gear"&&(C=1),j==="motion"&&(C=3,P=.914,h.control("KeyL"),h.control("KeyL")),B=j==="eyes"?4:j==="haesol"||j==="motion"?3:0,z||(s=Math.PI+(j==="gear"?.667:.193),c=.013),G())},get display(){return a?.turntable.children[0]},get inspecting(){return M?A:null},get open(){return!c0("showroom").hidden}}}var F0=9.6,ee=2226,Te=2441,hn=2486,U0={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},Pt=t=>t==="station"?"shuttle":"station",Me=(t,e)=>({x:p0(t)-e,z:t,lane:-e}),oe=t=>p0(t.z)-t.x<F0?"station":"shuttle",ur=t=>t&&t.index<3,dn=t=>t.echo.truck.z-t.z,Ct=t=>-t.truck.lane;function hr(t){let{index:e,perfect:o,retries:n,faults:r}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:r,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function dr(t,e=!1){let o=t.echo,n=C0[o.index],r=o.z??n?.start??1942;t.place(r,n?-5.76:-9.6,Math.PI+gt(r));let a=r+83;Object.assign(o,{phase:n?"seek":"route",truck:{...Me(a,F0),v:12,a:Math.PI+gt(a)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:r,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,wr(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function mr(t,e=null){let o=U1(e);t.newRun(),t.stage=7,t.echo={...o||E1(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,dr(t)}function ke(t,e,o=1.85){t.message=e,t.flash=o}function un(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,dr(t,!0),ke(o,e,2.5),hr(t)}function xr(t){let e=t.echo;return $t(e)||e.phase==="done"?null:e.phase==="home"?Me(hn,U0[e.both?Pt(e.primary):e.primary].lane):e.phase==="bonus"?Me(Te,U0[Pt(e.primary)].lane):e.phase==="route"?Me(ee,U0[oe(t)].lane):e.phase==="return"?Me(t.z+47,e.returnLane):e.phase==="pass"?Me(e.truck.z+11,F0+3.84*C0[e.index].side):Me(e.truck.z-21,Ct(e))}function br(t){let e=t.echo;return $t(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function a1(t){let e=t.echo;if($t(e))return vr(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&ke(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function Ji(t){let e=t.echo,o=q(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function vr(t){let e=t.echo;e.phase="done",t.place(We,Ho,Math.PI+gt(We)),e.rating=Ji(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function tc(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=F0+3.84*C0[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),ro(t,e.index===3?65:21),ke(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...C0[e.index].line,6),hr(t)}function r1(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=p0(t.z)-t.x<F0?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,ke(o,e,2.3),t.effect("miss")}function ec(t,e){let o=p0(t.z)-t.x;if(e.phase==="route")t.z>=ee&&(e.primary=oe(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),ke(e,U0[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=Te)e.both=Math.abs(o-U0[Pt(e.primary)].lane)<=2.33,e.phase="home",e.both&&(ke(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=hn){let n=q(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-p0(t.z),elapsed:0,duration:2*(We-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function yr(t){let e=t.echo,o=e.arrival;if(o.elapsed+=J,t.sim.run(0,0,!0,!1,t.x-p0(t.z)),e.phase==="parking"){let n=q(o.elapsed/o.duration,0,1),r=1-(1-n)*(1-n),a=o.z0+(We-o.z0)*r,i=gr(r),p=o.lane+(Ho-o.lane)*i,s=(Ho-o.lane)*6*r*(1-r)/(We-o.z0);t.s.set([p0(a)+p,a,Math.PI+gt(a)-Math.atan(s),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>6.98?vr(t):o.elapsed>3.39&&!o.replied&&(o.replied=!0,t.effect("radio"))}function wr(t){let e=C0[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function gr(t){return t=q(t,0,1),t*t*(3-2*t)}function wo(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return F0;let n=Math.min((o.b-o.a)*.355,62);return F0+o.sign*3.84*gr(Math.min(e-o.a,o.b-e)/n)}function oc(t,e,o,n){let r=e.truck,a=r.z-t.z,i=p0(t.z)-t.x-Ct(e),p=e.phase==="return",s=p?Math.max(o.speed+8,t.s[3]+15):o.speed;!p&&a>91&&(s=Math.max(4,o.speed-(a-91)*.34)),p&&a>20&&(s=Math.max(o.speed,t.s[3]+(37-a)*.56)),p&&a<0&&Math.abs(i)<2.36&&(s=Math.min(s,Math.max(0,t.s[3]-(a+10)*1.6))),r.v+=q(s-r.v,-17*n,(p?13:6)*n);let c=r.x,f=r.z,l=r.a;r.z+=r.v*n,r.lane=-wo(e),r.x=p0(r.z)+r.lane;let h=(p0(r.z+.2)-wo(e,r.z+.2)-p0(r.z-.2)+wo(e,r.z-.2))/.4;r.a=Math.PI-Math.atan(h);let u=Math.hypot(r.z-f,r.x-c);r.travel=(r.travel||0)+u,r.steer=u>.012?q(Math.atan(3.469*I0(l,r.a)/u),-.48,.48):0,i=p0(t.z)-t.x+r.lane;let d=r.z-t.z,m=Math.abs(i);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let b=Math.sign(i)||1;t.s[0]=p0(t.z)+r.lane-b*2.18,t.lane=es(r.lane-b*3.84),e.contact||jn(t,4.1)}else if(d<0)r.z=t.z-5.39,r.v=Math.min(r.v,Math.max(0,t.s[3]-.6)),r.x=p0(r.z)+r.lane;else{t.s[1]=r.z-5.39;let b=t.s[3];t.s[3]=Math.min(t.s[3],r.v-.5),e.contact||jn(t,b-r.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function Mr(t,e){let o=t.echo;if(o.cruise=!1,!ur(o))return e;let n=o.truck,r=n.z-t.z,a=Math.abs(p0(t.z)-t.x-F0);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(I0(t.a,Math.PI+gt(t.z)))>.42)return e;let i=o.phase==="ready"||o.phase==="seek",p=r>0&&r<83,s=i&&p?n.v+(r-28)*.51:o.phase==="pass"&&a<2.12?n.v+Math.max(0,(r-11)*.66):o.phase==="return"?C0[o.index].speed+4:1/0;return t.s[3]>s&&t.s[3]>1?(t.s[3]=Math.max(1,s,t.s[3]-24*J),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function kr(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-J),e.age+=J,e.age<=J&&e.index===0&&!e.retries&&t.say(...C0[0].line,6),e.age<=J&&e.continued&&e.index>0&&!e.began&&t.say(...C0[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(p0(t.z)-t.x)>18||t.z<e.origin-138?e.off+=J:e.off=0,e.off>5.5)return un(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!ur(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),ec(t,e);return}let o=C0[e.index];oc(t,e,o,J);let n=dn(t),r=p0(t.z)-t.x-F0;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return un(t,"신호 이탈  ·  이번 기록부터 다시");let a=Math.abs(r+F0-Ct(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(I0(t.a,Math.PI+gt(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,wr(e));return}if(e.phase==="pass")return e.readTime+=J,r*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),r*o.side>2.1&&r*o.side<5.65&&Math.abs(n)<7&&(e.passed+=J),n<-6.3?e.passed>.21&&r*o.side>1.86?tc(t):r1(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?r1(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return r1(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-J),t.z<o.open){e.lean&&Math.abs(F0-Ct(e))>3.2&&a&&(e.tracking+=J,e.tracking>=1.325&&!e.cached&&(e.cached=.86,ro(t,14),t.effect("pickup"),ke(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),a?e.hold=Math.min(1,e.hold+J/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-J*.78),e.hold===1?(e.openTime+=J,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&a1(t)):e.hold<.63&&(e.phase="seek")}var i1=t=>document.getElementById(t),$e=(t,e,o)=>{let n=q((t-e)/(o-e),0,1);return n*n*(3-2*n)},Tr=new Q,c1=new Q,l1=Math.max(.048,os(Mt.x,Mt.z)),nc={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]};function sc(t){let e=t.echo,o=t.stage===7&&$t(e);if(document.body.classList.toggle("last-call",o),i1("callStrip").hidden=!o,!o)return;let n=e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:nc[e.both?"dual":e.primary][e.arrival.replied?1:0];for(let[r,a]of["callWho","callWords"].entries())i1(a).textContent!==n[r]&&(i1(a).textContent=n[r])}function rc(t,e,o){let n=e.echo,r=n.arrival.elapsed,a=$e(r,2.87,4.55),i=$e(r,3.16,3.81),p=$e(r,5.2,6.76),s=n.both?.98:n.primary==="shuttle"?.42:.6,c=$e(r,.1,.85)*(1-p),f=.65-.98*a+.54*p;t.root.visible=!0,t.root.position.set(Mt.x,l1,Mt.z),t.root.rotation.y=-Math.PI-.24;let l=3.23,h=n.both?[0,.36,.55,.75,.96,1.33,1.52,1.65,1.82,2.02,2.27,2.44,2.63,2.8]:[0,.21,.36,.57,.73,1.11,1.28,1.47,1.61,1.82,2.01,2.28,2.43,2.59,2.77],u=0;for(let[y,w]of h.entries()){let g=(r-l-w)/(.072+.021*(y*3%4));u=Math.max(u,(.48+y*7%5*.119)*Math.exp(-g*g))}t.update(o,0,0,e.helmet!==!1,(-.45+(s+.45)*a)*(1-.36*p),f,u);let{body:d,head:m,sides:b}=t;d.rotation.set(.012*Math.sin(r*2.65),-.212+.251*a,-.016),m.rotation.set(-.104+.167*a-.055*Math.sin(3.32*r)*i-.132*p,.205-.283*a+.222*p,-.045-.072*c+.041*i);let x=b[1],v=Tr.set(e.helmet===!1?.106:.132,-.024,-.018);v.applyQuaternion(m.quaternion).add(m.position),v.lerp(c1.set(.208,-.138,-.088),1-c),c1.set(.824,-.722,-.985),Eo(x,Tr,c1),x.hand.userData.grip(.236-.083*c,.22-.115*c),b[0].elbow.rotation.x=.255+.172*c}function ac(t,e,o){let n=e.echo,r=n.arrival,a=t.aspect,i=a<.99;if(n.phase==="parking"){let u=o?$e(r.elapsed/r.duration,.01,.97):.5,d=i?1.36:1;t.position.set(e.x+(2.52+2.84*u)*d,2.41+u*1.84,e.z-(6.2+1.87*u)*d),t.lookAt(e.x,.91+u*1.82,e.z+1.16+u*4.09),t.fov=i?63:51;return}let p=r.elapsed,s=o?$e(p,0,6.42):.5,c=1.59-.416*s,f=.772-.413*s;t.position.set(Mt.x-c*Math.sin(f),1.673+l1+.052*(1-s),Mt.z+c*Math.cos(f));let l=Mt.x+(i?.018:.173)*(1-.57*s);t.lookAt(l,1.429+l1+.12*s,Mt.z-.044);let h=(.475-.179*s)*(i?1.52:1);t.fov=360/Math.PI*Math.atan(h/c)}var y0={x:137,z:2462,finish:269},yt=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:y0.x+14+12*e,z:y0.z+He*t,lane:t,jump:t===null})),f1=7.06;function p1(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:y0.finish+7,z:y0.z+2.7,a:Math.PI/2},t.s.set([y0.x,y0.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function zr(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function Sr(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function Ar(t){let e=t.paper;if(e.phase==="ready")return Sr(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return p1(t);if(e.phase==="sent")return Pr(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function Pr(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===yt.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function Cr(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),r=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&Sr(t),o.phase==="choice"&&r&&(o.choice=n),o.phase!=="run")return{};r&&(o.target=q(o.target+n,-1,1));let a=yt[o.index],i=e.gas<0,p=a?.x-t.x,s=!!(e.boost||e.brake);s&&!o.held&&(o.queued=10),o.held=s;let c=i?3.86:6.35,f=Math.max(3.86,t.s[3])*.5;o.queued>0&&a?.jump&&p>f&&p<=f1+.26&&(o.queued=60);let l=!1,h=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!a?.jump||p<=f||p>f1+.26)&&(l=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let u=y0.z+o.target*He-t.z;Math.abs(u)>.9&&(h=Math.sign(u))}}return o.queued>0&&o.queued--,{gas:c/6.35,brake:!0,guided:!0,dodge:h,boost:l}}function Br(t){let e=t.paper;if(e.blink>0&&(e.blink-=J),e.phase==="sent"){let n=e.elapsed;e.elapsed+=J,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&Pr(t);return}if(e.phase!=="run")return;t.time+=J;let o=yt[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),r=t.jump?.height||0,a=o.jump?r>=.105:n<=.81,i=a&&(o.jump?r>.37:n<.18);a?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),i&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<y0.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function Ir(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function qr(t,e){let o=t.paper,n=i=>({code:"KeyE",msg:e?i:"E　"+i});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let r=yt[o.index];if(!r)return null;if(r.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let i=r.x-t.x<=f1;return{code:i?e?"KeyE":"ShiftLeft":void 0,msg:i?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:i}}let a=r.lane-o.target;return a?{code:a<0?"KeyA":"KeyD",msg:(a<0?"← 왼쪽":"오른쪽 →")+(Math.abs(a)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function ic(){let t=new n0,e=[],o=[];function n(r,a,i,p){e.push(...r,...a,...i);for(let s=0;s<3;s++)o.push(...p)}for(let r of[-1,1]){let a=[.72,.043,0],i=[-.46,-.164,0],p=[-.43,.033,r*.12],s=[-.571,.144,r*.609],c=[-.26,.147,r*.458],f=[-.59,.208,r*.59];n(a,i,p,[.08,.35,.69]),n(a,p,s,r<0?[.92,1,1]:[.53,.93,1]),n(c,s,f,[.115,.61,.84]),n(a,[-.45,.035,r*.154],[-.44,.051,r*.204],[.21,.61,.82]),n(a,[.1,.057,r*.109],[.145,.078,r*.239],[.25,.88,1])}return t.setAttribute("position",new H(e,3)),t.setAttribute("color",new H(o,3)),t}function cc(){let t={state:{value:new it},path:{value:new it}},e=new L0({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:_o,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${y0.x}.,${y0.z}.);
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
    }`}),o=new O(new u0(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(y0.x+65,.047,y0.z),o}function lc(t){let e=new t0,o=new mt(ic(),new s0({vertexColors:!0,side:K}),34),n=new mt(new le(.874,.028,5,34),new s0,12),r=new mt(new ot,new s0,26),a=cc(),i=new Ce,p=new b0(7796479),s=new b0(16761420),c=new b0(12253695),f=new b0(7641276),l=[o,n,r];for(let u of l)u.frustumCulled=!1;e.add(...l,a),t.add(e);function h(u,d,m,b,x,v,y,w,g=0,k=0,M=0){let A=u.count++;i.position.set(m,b,x),i.scale.set(v,y,w),i.rotation.set(g,k,M,"YXZ"),i.updateMatrix(),u.setMatrixAt(A,i.matrix),u.setColorAt(A,d)}return(u,d,m)=>{if(e.visible=u.stage===8,!e.visible)return;let b=u.paper,x=yt[b.index],v=a.material.uniforms;m||(d=0),v.state.value.set((x?.x||y0.x)-y0.x,d,+!!x,+!!x?.jump),v.path.value.set((x?.lane||0)*He,u.x,0,0),a.visible=b.phase!=="sent"&&b.phase!=="choice";for(let y of l)y.count=0;for(let y=b.index;y<Math.min(b.index+3,yt.length);y++){let w=yt[y],g=y===b.index,k=g?1:.67,M=1.15+.1*Math.sin(2.66*d+y);if(w.jump){for(let A of[-1,1])h(r,s,w.x,.47,y0.z+A*2.68,.085,.94,.085),h(r,c,w.x,.925,y0.z+A*2.68,.134,.08,.134);h(r,s,w.x,.185,y0.z,.039,.032,5.34);for(let A of[-1,0,1])h(o,g?s:f,w.x,1.45+.11*Math.sin(3*d+A),y0.z+A*He,.62,.62,.62,.123*A,2.44,.153)}else h(n,g?p:f,w.x,1.118,w.z,k,k,k,0,Math.PI/2),h(o,g?c:f,w.x,M,w.z,k*.91,k*.91,k*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(b.blink>0&&m&&b.mask&1<<b.index-1){let y=.74-b.blink,w=yt[b.index-1];for(let g=0;g<14;g++){let k=g*2.39,M=(1-y/.74)*(.08+.035*(g%3)),A=w.x+y*(u.s[3]*.91+Math.cos(k)*2.6),S=.96+y*(2.74+Math.sin(k*1.57)*1.86)-4.905*y*y,z=(w.jump?u.z:w.z)+Math.sin(k)*(.49+y*2.72);h(o,g%3===1?s:c,A,Math.max(.06,S),z,M,M,M,y*6.15+k,y*4.5+k,k)}}if(b.phase==="run"||b.phase==="ready"){for(let y of[-1,1])h(r,p,y0.finish,1.7,y0.z+y*2.74,.092,3.4,.092);h(r,c,y0.finish,3.38,y0.z,.093,.084,5.56)}else if(b.phase!=="miss"){let y=b.phase==="sent"?b.elapsed:0;for(let w=0;w<b.hits;w++){let g=w*.876+d*.349,k=Math.max(0,y-w*.092),M=Math.sin(g)*(1.7+.15*w)-k*3.39,A=.52*Math.cos(g*1.84)+k*1.59,S=Math.cos(g)*(1.8+.104*w)+b.choice*k*.72,z=w===0?.664:.315;h(o,w%3===0?s:c,u.x+M,2.7+A,u.z+S,z,z,z,.21*Math.sin(g),k>0?Math.PI+.11*b.choice:g+Math.PI*.5,-.214)}}for(let y of l)y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}}function fc(t,e,o,n){let r=e.paper;if(r.phase==="choice"||r.phase==="sent"||r.phase==="miss"){let p=n?q(r.elapsed*.184,0,1):0,s=o?4.35:3.515;t.position.set(e.x+s,1.47+p*.61,e.z+s*(.55-.32*p)),t.lookAt(e.x-1.5*p,1.462+1.92*p,e.z+.275*p*r.choice);return}let a=n?(e.jump?.height||0)*.34:0,i=e.z-y0.z;t.position.set(e.x-(o?6.16:4.94),3.19+a,y0.z+i*.485),t.lookAt(e.x+3.54,1.01+a,y0.z+i*.206)}var ne=7041416,to=11846367,W0=1119270,pc=1250596,Lr=1586256,Je=7355076,mn=12024319,Dr=13945831,u1=5765887;function d1(t,e){let o=[];function n(r,a,i,p,s,c,f,l=0,h=0,u=0,d){let m=d||new ot;m.scale(s,c,f),m.rotateX(l),m.rotateY(h),m.rotateZ(u),m.translate(a,i,p);let b=m,x=new b0(r),v=b.attributes.position.count,y=new Float32Array(v*3);for(let w=0;w<v;w++)x.toArray(y,w*3);b.setAttribute("color",new V0(y,3)),o.push(b)}return n.round=(r,a,i,p,s,c,f,l=.062)=>n(r,a,i,p,1,1,1,0,0,0,Q1(s,c,f,l)),n.finish=()=>{let r=X1(o),a=new O(r,e);t.add(a);for(let i of o)i.dispose();return o.length=0,a},n}function h1(t,e,o,n,r,a,i,p=0){let s=new O(new u0(r,a),new s0({map:i}));s.position.set(e,o,n),s.rotation.y=p,t.add(s)}function jr(t=!1){return A0(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let r=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+r,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+r,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+r,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function uc(t){let e=new t0,o=d1(e,t),n=(r,a,i,p)=>o(p,r,0,0,1,1,1,0,0,Math.PI/2,new N0(i,i,a,32));n(0,.312,.427,pc),n(.158,.012,.338,3224392),n(.166,.025,.293,to),n(.18,.01,.23,W0),n(.196,.025,.139,ne),n(.215,.015,.076,mn);for(let r=0;r<8;r++){let a=r*Math.PI/4;o(to,.188,.205*Math.cos(a),.205*Math.sin(a),.03,.164,.064,a),o(W0,.223,.104*Math.cos(a),.104*Math.sin(a),.014,.034,.031,a)}return o.finish(),e}function Gr(t){let e=new t0;t.add(e);let o=new Bo({vertexColors:!0,metalness:.3,roughness:.49}),n=new s0({vertexColors:!0}),r=d1(e,o),a=d1(e,n);r(W0,0,.49,0,1.86,.29,5.25),r.round(Je,0,.948,-1.74,2.095,.836,1.99,.145),r.round(ne,0,.546,-2.669,2.12,.268,.216),r(W0,0,.885,-2.74,1.48,.215,.038),r.round(Lr,0,1.667,-1.547,1.991,.968,1.493),r(Lr,0,1.67,-2.36,1.897,.956,.082,.391),r(W0,0,1.244,-2.582,1.928,.109,.108,.391),r.round(Je,0,2.18,-1.473,2.088,.18,1.613,.077),r.round(Dr,0,2.299,-1.11,1.26,.136,.675),a(u1,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)r(ne,m*.16,.86,-2.766,.022,.123,.042);r.round(W0,0,.872,1,2.148,.26,3.464),r.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),r.round(Je,0,2.332,.995,2.154,.19,3.414),r(W0,0,2.43,1,1.81,.05,2.83),a(mn,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let b=-.315+m*.219;r(ne,0,2.465,b,1.617,.052,.036)}for(let m of[-1,1]){r(Je,m*1.004,1.683,-.879,.085,1,.188),r(Je,m*.96,1.707,-2.345,.085,.961,.101,.391),r(Je,m*1.011,1.242,-1.558,.089,.094,1.662),r(W0,m*1.049,1.149,-1.225,.04,.065,.22),r(W0,m*1.09,1.63,-2.012,.22,.062,.063),r.round(W0,m*1.201,1.65,-2.01,.094,.32,.155,.039),r(to,m*1.198,1.665,-1.936,.08,.235,.016),a(13236223,m*.795,1.039,-2.716,.36,.142,.062),a(u1,m*.53,1.061,-2.748,.25,.053,.027),r(ne,m*1.058,.501,-.037,.086,.207,2.128);for(let b=0;b<4;b++){let x=-.277+b*.825;r.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),r(W0,m*1.111,1.62,x,.042,.842,.607);for(let v=0;v<4;v++)r(8744620,m*1.129,1.339+v*.18,x,.049,.118,.482),a(v===3?mn:u1,m*1.154,1.335+v*.18,x-.018,.008,.044,.395);r(ne,m*1.124,1.624,x+.336,.099,1.206,.069)}r(Dr,m*1.083,2.26,.993,.065,.083,3.416),r(W0,m*.886,1.636,2.667,.26,1.156,.072),a(16724303,m*.895,1.708,2.718,.096,.912,.045),r(ne,m*.694,1.577,2.7,.061,1.17,.07);for(let b=0;b<3;b++)r(to,m*.714,1.125+b*.464,2.744,.102,.075,.033);for(let b=0;b<6;b++)a(16731509,m*(.48+b*.087),.801,2.757,.062,.097,.044);for(let b of[-1.755,1.714])for(let x=0;x<9;x++){let v=-.445+1.135*(x/8);r(W0,m*1.008,.43+.497*Math.cos(v),b+.51*Math.sin(v),.221,.085,.092,v)}}r.round(W0,0,.577,2.718,2.16,.252,.181),r(to,0,.541,2.815,1.975,.074,.021),r(W0,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)r(ne,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)r(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])r(W0,m*.853,2.492,2.36,.138,.127,.141),r(to,m*.853,2.723,2.36,.034,.418,.034),a(mn,m*.853,2.926,2.36,.054,.066,.054);r.finish(),a.finish();let i=jr(!0);for(let m of[-1,1])h1(e,m*1.166,1.623,.554,1.113,.371,i,m*Math.PI*.5);h1(e,0,1.772,2.749,1.186,.396,jr());let p=A0(512,128,(m,b,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,b,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});h1(e,0,.761,2.821,.628,.157,p);let s=[],c=uc(o);for(let m of[-1,1])for(let b of[-1.755,1.714]){let x=new t0,v=c.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,b),x.add(v),s.push({w:v,sign:m,wrapper:x,front:b<0}),e.add(x)}let f=new Do({map:_e(),color:12545535,opacity:.7,blending:Po,depthWrite:!1}),l=new Lo(f);l.scale.set(4,2.05,1),l.position.set(0,2.37,2.79),e.add(l);let h=new O(new u0(4.55,9.45),new s0({map:_e(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,e.add(h);let u=new s0({color:7666943}),d=new O(new ot(1.158,.097,.078),u);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,b,x,v){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:y,sign:w,wrapper:g,front:k}of s)y.rotation.x=-w*(m.travel??m.z)/.425,k&&(g.rotation.y=(w===1?0:Math.PI)-(m.steer||0));u.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),f.color.copy(u.color),f.opacity=v?.58+Math.sin(b*8)*.27:.62,d.scale.x=.87+(v?.13*Math.sin(b*4):0)}}}var m1=6352383,Fr=15249919,hc=16761686,Hr=13303634,b1=new u0;function x1(t,e,o,n,r,a,i){let p=new O(b1,new s0({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return p.rotation.x=-Math.PI/2,p.position.set(n,.088,r),p.scale.set(a,i,1),t.add(p),p}function go(t,e,o,n,r,a,i,p){let s=new O(new ot(a,i,p),e);return s.position.set(o,n,r),t.add(s),s}function dc(){return A0(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[r,a]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(r,"rgba(255,255,255,"+a+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let r=0;r<10;r++){let a=r*102+35;t.fillStyle="#ffffffec",t.fillRect(3,a-32,9,86),t.fillRect(244,a-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,a+35),t.lineTo(128,a-12),t.lineTo(197,a+35),t.stroke()}})}function Rr(t,e,o,n){let r=U0[o],a=o==="station"?m1:hc,i=new t0;i.position.set(p0(e)-r.lane,0,e),i.rotation.y=-Math.PI-gt(e),t.add(i);let p=new Bo({color:2434115,metalness:.4,roughness:.36}),s=new s0({color:a}),c=x1(i,n,a,0,7.6,3.43,16.7);for(let u of[-1,1])go(i,p,1.82*u,2.25,0,.168,4.53,.181),go(i,s,1.82*u,2.25,.099,.096,4.34,.033),go(i,s,1.37*u,3.51,.123,.8,.077,.043);go(i,p,0,4.26,0,3.81,1.34,.19),go(i,s,0,.12,0,3.712,.032,.27);let f=A0(768,256,(u,d,m)=>{u.fillStyle="#131731",u.fillRect(0,0,d,m),u.fillStyle=o==="station"?"#5aecff":"#ffc951",u.fillRect(0,0,d,14),u.fillRect(0,m-14,d,14),u.font="800 48px Pretendard, sans-serif",u.textAlign="center",u.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),u.font="900 126px Pretendard, sans-serif",u.fillStyle="#fff",u.fillText(r.name,384,207)}),l=new O(b1,new s0({map:f}));l.scale.set(3.67,1.23,1),l.position.set(0,4.26,.119),i.add(l);let h=new Lo(new Do({map:_e(),color:a,transparent:!0,opacity:.69,depthWrite:!1,blending:Po}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),i.add(h),{group:i,show(u,d){i.visible=u,c.material.opacity=d?.89:.36,h.visible=d,s.color.set(a).multiplyScalar(d?1:.43)}}}function mc(t){let e=new t0;t.add(e);let o=A0(256,192,(r,a,i)=>{r.fillStyle="#18223b",r.beginPath(),r.roundRect(5,5,246,182,24),r.fill(),r.strokeStyle="#fff",r.lineWidth=7,r.stroke(),r.lineWidth=22,r.lineJoin="round";for(let p of[40,118])r.beginPath(),r.moveTo(p,36),r.lineTo(p+69,96),r.lineTo(p,156),r.stroke()}),n=new O(b1,new s0({color:Hr,map:o,transparent:!0,depthWrite:!1,side:K}));return e.add(n),n.position.set(0,2.984,1.81),(r,a,i)=>{e.visible=a,a&&(n.scale.set(r*1.6,1.2,1),n.position.x=r*(.78+i*.112))}}function xc(t){let e=new t0;t.add(e);let o=Gr(e),n=mc(o.root),r=dc(),a=x1(e,r,m1,0,0,3.34,39.2);a.rotation.order="YXZ";let i=x1(e,_e(),Fr,0,0,6.71,7.32),p={};for(let c of Object.keys(U0))p[c]=[Rr(e,ee,c,r),Rr(e,Te,c,r)];let s;return(c,f,l,h)=>{let u=c.echo;if(e.visible=c.stage===7,!e.visible)return;let d=u.index<3,m=u.truck,b=u.phase==="return";if(o.root.visible=d,a.visible=d&&!b,i.visible=d,d){o.update(h||m,f,u.phase,l);let x=u.phase==="pass",v=C0[u.index].side,y=x?Hr:u.phase==="ready"?15925106:u.cached?Fr:m1,w=l?Math.sin(6*f):.43;n(v,x,w);let g=m.z-(x?9:31.6),k=x?F0+3.84*v:Ct(u);a.position.set(p0(g)-k,.086,g),a.rotation.y=-Math.PI-gt(g),a.scale.y=x?36:39.2,a.material.color.set(y),a.material.opacity=.69+.105*w,i.position.set(m.x,.091,m.z-2.2),i.material.color.set(y),i.material.opacity=.8+.17*w}s=u.primary??oe(c);for(let x of Object.keys(U0))p[x][0].show(!d&&Math.abs(c.z-ee)<405&&c.z<ee+13,x===s),p[x][1].show(u.perfect>=2&&!!u.primary&&x===Pt(u.primary)&&c.z<Te+13,!0)}}var se=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),bn=(t,e)=>{t.place(e.z,e.x-p0(e.z),e.a),t.s[0]=e.x},bc=t=>t.leg?"219번 정류장":"달빛 사진관";var ze=t=>t>0?"우회전":"좌회전";function v1(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...An,a:.04,v:0,pose:"sit"},next:R0[0].required[0]};let e=t.rescue;t.charge=60,bn(t,R0[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function vc(t,e){let o=t.rescue,n=R0[o.leg].sample(e);bn(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=R0[o.leg].required[o.index]}function vn(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,st(e)){let o=R0[e.leg].required[e.index-1];vc(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],bn(t,R0[0].end),o?(Wr(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,An)}}function Wr(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,r=t.z-Math.sin(o)*1.75;Re(n,r,.42)&&(n=t.x+Math.cos(o)*1.75,r=t.z+Math.sin(o)*1.75),t.s.set([n,r,se({x:n,z:r},ct[0]),0,0]),t.resetCamera=!0,Dn(t),t.effect("door")}function xn(t,e,o,n){let r=Math.min(n,Math.hypot(e-t.x,o-t.z)/J),a=Math.atan2(e-t.x,t.z-o);t.a+=q(I0(t.a,a),-J*10,J*10);let i=t.x+Math.sin(a)*r*J,p=t.z-Math.cos(a)*r*J,s=t.x,c=t.z;Re(i,p,.205)?Re(i,t.z,.205)?Re(t.x,p,.205)||(t.z=p):t.x=i:(t.x=i,t.z=p),t.v=Math.hypot(t.x-s,t.z-c)/J}function Vr(t,e){let o=Math.ceil(v0(t,e)/.157);for(let n=1;n<o;n++){let r=n/o;if(Re(t.x+(e.x-t.x)*r,t.z+(e.z-t.z)*r,.21))return!1}return!0}function yc(t,e){let o=t.at(-1);if(o&&v0(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let r=t.at(-2);if(v0(r,e)<4.6&&Vr(r,n)){t[t.length-1]=n;return}}t.push(n)}function _r(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(st(e)){t.speed<6&&e.manual?(vn(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){Wr(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&v0(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=se(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(v0(t,t.car)<4.8&&v0(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,Dn(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=R0[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=yn(t);n&&(e.footAssist=!0,t.s[2]=se(t,n),t.resetCamera=!0)}function yn(t){let e=t.rescue;if(e.phase==="reunion")return null;if(st(e)){let o=R0[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?ct[e.trail]:t.car:t:t.walk?e.trail<ct.length-1?ct[e.trail]:e.dog:ct[0]}function eo(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":st(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?v0(t,t.car)<4.8&&v0(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":v0(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function wc(t,e){let o=t.rescue,n=yn(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=q(I0(t.a,se(t,n)),-J*4.5,J*4.5),n===t.car&&v0(t,t.car)<3.33||n===o.dog&&v0(t,o.dog)<1.88)?{...e,gas:0}:e)}function gc(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=v0(o,t);if(o.v=0,e.phase==="trail")e.trail<ct.length-1&&v0(t,ct[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-J),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",xn(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=I0(o.a,se(o,t))*J*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=J,o.a+=I0(o.a,se(o,t))*J*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&xn(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=se(t,ct[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&v0(t,ct[e.trail])<1.23&&e.trail--;let r=e.breadcrumbs;if(yc(r,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";r.length>1&&v0(o,r[0])<.58&&(v0(o,r[0])<.055||Vr(o,r[1]));)r.shift();let a=r[0]||t;xn(o,a.x,a.z,e.called?6.25:q(n*2.4,2,4.88))}else o.pose="sit",o.a+=I0(o.a,se(o,t))*J*4.3;e.waited&&e.called&&n>3&&v0(o,r[0]||o)>.7&&o.v<.1&&e.returns++}}function Er(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!st(o))return wc(t,e);let n=R0[o.leg],r=n.required[o.index],a=n.nearest(t,o.u),i=r?r.enter-o.u:1/0,p=e.gas||0,s=e.turn||0,c=v0(t,a),f=s!==0&&o.lastTap!==s;if(s?o.holding+=J:o.holding=0,o.lastTap=s,Mc(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(c<1.65&&!s&&t.steeringAssist&&p>=0&&Math.abs(I0(t.a,a.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;f&&r&&!o.locked&&i<=55?s===r.direction?(o.locked=!0,o.precision=i>6&&i<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+ze(r.direction)),t.effect("miss")):f&&i>55&&r&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let l=t.s[3];e.brake&&r&&i<40&&i>=-1&&(o.braked=!0);let h=n.length-o.u,u=o.leg&&o.index===n.required.length,d=u?43:23;if(r){let g=o.locked?Math.max(4.25,Math.min(7.65,(r.exit-r.enter)*.53)):0;i>0?d=Math.min(d,Math.sqrt(g**2+19*Math.max(i-(o.locked?0:1.5),0))):d=Math.min(d,g),!o.locked&&i<2.25&&l<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify(ze(r.direction)+" 방향을 짧게 누르세요"))}h<94&&(d=Math.min(d,Math.sqrt(Math.max(0,h)*20)+.21)),(!u||h<95)&&(l>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),b=(a.x-t.x)*Math.cos(a.a)+(a.z-t.z)*Math.sin(a.a),x=q(b*.49,-.4,.4),v=I0(t.a,m.a+x),y=Math.min(2.68,Math.max(0,t.s[3])*.52),w=q(v*10.2,-y,y);return t.s[2]+=w*J,t.s[4]=0,t.lane=null,o.visualTurn=q(w/1.58,-1,1),o.leg&&e.boost&&u&&t.charge>=40&&h>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:p,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&u&&h>112}}function Mc(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function Ur(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=J;let i=e.dog;v0(i,nt)>1.05?xn(i,nt.x,nt.z,Math.min(4.6,e.reunion*4.55)):(i.v=0,i.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!st(e)){gc(t);return}let o=R0[e.leg],n=o.required[e.index],r=o.nearest(t,e.u);if(v0(t,r)>6.5){e.offTime+=J,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=r.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let i=e.braked&&e.entrySpeed<31,p=(e.precision&&e.locked||i||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,p&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,ro(t,p?12:6),t.signal(p?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}v0(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,bn(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function Nr(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(st(e)){let n=R0[e.leg].required[e.index],r=n?.from||R0[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+r,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let a=n.enter-e.u,i=e.locked?ze(n.direction)+" 준비 완료":a<=55?ze(n.direction)+"  ·  "+n.name:bc(e)+"으로",p=e.manual?"직접 조향":e.locked?"가속을 유지하세요":a<=55?a>6&&a<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(a)+"m 앞 "+ze(n.direction);return["마지막 승객  ·  "+r,i,p]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":v0(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":eo(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+v0(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function Or(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function Zr(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>R0[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;v1(t);let o=t.rescue,n=r=>Number.isFinite(r)?q(Math.floor(r),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=q(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,vn(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var oo=13462564,Qr=10110236,Et=16771014,Xr=16774111,wn=2298395;function Yr(t){let e=A0(96,96,n=>{let r=n.createRadialGradient(48,48,7,48,48,48);r.addColorStop(0,"#000412cc"),r.addColorStop(1,"#00041200"),n.fillStyle=r,n.fillRect(0,0,96,96)}),o=new O(new u0(t,t),new s0({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function B0(t,e=0,o=0,n=0){let r=new t0;return r.position.set(e,o,n),t.add(r),r}function kc(){let t=new t0,e=B0(t,0,.878),o=B0(e),n=B0(o,0,.703,-.035),r=3821676,a=3612970,i=16759586,p=15116163,s=1910850,c=[],f=[];for(let x of[-1,1]){let v=B0(e,x*.095),y=B0(v,0,-.413),w=B0(y,0,-.39);f0(v,[0,.04,0],[0,-.41,0],.104,s),R(y,0,0,0,.099,.104,.103,s),f0(y,[0,0,0],[0,-.361,0],.086,s),I(w,0,.022,-.052,.177,.135,.311,a,.046),I(w,0,-.048,-.052,.182,.044,.327,1445401,.015),I(w,0,.075,-.069,.156,.039,.085,7558472,.013);for(let g of[v,y,w])e0(g);c.push({thigh:v,knee:y,foot:w,s:x})}a0(o,new N0(.198,.274,.669,18),P0(r),0,.173).scale.z=.705,R(o,0,.469,0,.245,.146,.163,r);for(let x=0;x<4;x++)R(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])f0(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,s);R(n,0,.001,-.007,.157,.19,.16,p),R(n,0,.056,.057,.169,.167,.165,a),R(n,0,.023,.179,.114,.124,.135,a),R(n,-.046,.109,-.085,.137,.059,.086,a).rotation.z=.32,R(n,.097,.093,-.066,.083,.053,.086,a).rotation.z=-.7,R(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let v=B0(n,x*.058,.011,-.157);f.push(v),R(v,0,0,0,.017,.023,.011,wn),R(v,-.004,.008,-.009,.005,.005,.004,16777201),R(n,x*.059,.049,-.146,.032,.008,.009,a).rotation.z=-x*.146,R(n,x*.092,-.029,-.135,.03,.013,.008,15371383),R(n,x*.143,.038,-.017,.042,.103,.088,a),R(n,x*.153,-.028,.014,.032,.046,.027,p),R(n,x*.166,-.054,.013,.011,.014,.011,i),f0(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),e0(v)}R(o,0,.552,-.03,.213,.076,.184,i),f0(o,[0,.522,-.159],[.106,.198,-.201],.049,i);for(let x=-1;x<=1;x++)f0(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let l=B0(o,.203,.469),h=B0(l,0,-.29);R(l,0,0,0,.103,.112,.109,r),f0(l,[0,0,0],[0,-.29,0],.085,r),R(h,0,0,0,.083,.091,.088,r),f0(h,[0,.005,0],[0,-.237,0],.074,r),f0(h,[0,-.176,0],[0,-.224,0],.079,2108486),R(h,0,-.278,0,.052,.084,.076,p),R(h,-.038,-.266,-.031,.037,.043,.037,p);for(let x=-1;x<=2;x++)R(h,0,-.341,x*.026-.014,.031,.065,.014,p);f0(o,[-.204,.483,0],[-.269,.256,-.027],.081,r),f0(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,r),R(o,-.263,.331,-.253,.067,.085,.062,p);let u=B0(o,-.263,.331,-.253);f0(u,[0,-.17,0],[0,1.105,0],.013,a),R(u,0,-.162,0,.022,.053,.023,12683313);let d=B0(u,0,.739,0),m=[i,16766788].map(x=>new l0({color:x,side:K}));for(let x=0;x<10;x++){let v=[];for(let g=0;g<4;g++){let k=g*.242,M=.315-g*g*.035;for(let A=0;A<=4;A++){let S=(x+A/4)*Math.PI/5;v.push(Math.cos(S)*k,M+Math.sin(A*Math.PI*.25)*.015*g,Math.sin(S)*k)}}let y=new n0;y.setAttribute("position",new H(v,3));let w=[];for(let g=0;g<3;g++)for(let k=0;k<4;k++){let M=g*5+k;w.push(M,M+1,M+5,M+1,M+6,M+5)}y.setIndex(w),y.computeVertexNormals(),a0(d,y,m[x%2]),f0(d,[0,.303,0],v.slice(45,48),.006,4336934)}let b=Yr(1.44);b.position.y=.015,t.add(b);for(let x of[d,u,o,l,h,n])e0(x);return t.userData.greet=(x,v,y)=>{let w=Math.hypot(x.x-nt.x,x.z-nt.z),g=q((4.4-w)/3.36,0,1),k=g*g*(3-2*g);t.rotation.y=-Math.atan2(x.x-nt.x,nt.z-x.z),e.position.y=.875-.372*k,o.rotation.x=-.075-.48*k+.013*Math.sin(v*3),n.rotation.x=-.15-.15*k+.056*Math.sin(v*4.1),n.rotation.z=.106*k;for(let M of f)M.scale.y=Math.max(.09,Math.min(1,Math.abs(v%2.4-.67)*11.2));l.rotation.x=.21+1.163*k+.068*k*Math.sin(y*7.6),l.rotation.z=.166-.451*k,h.rotation.x=.791-.448*k+.09*k*Math.sin(y*7.6),u.rotation.x=-o.rotation.x+.086,u.rotation.z=.092+.126*k+.029*Math.sin(y*1.79);for(let{thigh:M,knee:A,foot:S,s:z}of c){let C=z*.344*k+.048*z,T=e.position.y-.075,P=Math.acos(q((T*T+C*C-.413**2-.39**2)/(2*.413*.39),-1,1));M.rotation.x=Math.atan2(-C,T)+Math.atan2(.39*Math.sin(P),.413+.39*Math.cos(P)),A.rotation.x=-P,S.rotation.x=P-M.rotation.x}},t.position.set(nt.x,.175,nt.z),t.rotation.y=-nt.a,t}function Kr(t){let e=B0(t),o=B0(e,0,.333,.02),n=B0(o,0,0,-.153);R(o,0,0,.034,.155,.176,.32,oo),R(o,0,-.068,.025,.146,.12,.276,Et),R(n,0,-.017,-.019,.168,.193,.17,Et),R(o,0,.089,.026,.152,.119,.266,Qr);let r=B0(n,0,.236,-.116);R(r,0,0,0,.204,.194,.197,oo),R(r,0,.067,-.087,.039,.13,.111,Et),R(r,0,-.054,-.087,.195,.126,.139,Xr),R(r,0,-.073,-.208,.106,.061,.087,Et),R(r,0,-.037,-.274,.056,.035,.036,wn),R(r,-.012,-.018,-.304,.014,.005,.004,16774900),R(r,0,-.112,-.206,.071,.045,.044,wn);let a=R(r,0,-.146,-.222,.035,.038,.015,14906759);a.userData.keep=!0;let i=[];for(let m of[-1,1]){R(r,m*.077,.006,-.183,.032,.037,.024,wn),R(r,m*.077-.007,.019,-.206,.009,.009,.006,16777215),R(r,m*.085,.064,-.175,.041,.019,.012,Et).rotation.z=m*.2;let b=B0(r,m*.121,.102,.023);b.rotation.z=-m*.29,a0(b,new zn(.106,.225,12),P0(Qr),0,.061).scale.z=.67,a0(b,new zn(.065,.172,12),P0(15835800),0,.051,-.027).scale.z=.64,i.push(b),e0(b)}let p=a0(n,new le(.149,.025,9,28),P0(16755712),0,.108,-.057);p.rotation.x=1.71;let s=a0(n,new N0(.04,.04,.014,16),w0(16768571),0,.068,-.208);s.rotation.x=Math.PI/2,R(n,0,.062,-.218,.015,.013,.004,8999706);let c=B0(o,0,.04,.27);f0(c,[0,0,0],[0,.139,.126],.061,oo),R(c,0,.129,.122,.067,.103,.088,oo),R(c,0,.197,.082,.073,.084,.121,Et),R(c,0,.211,-.016,.069,.061,.084,Et);let f=[];for(let m of[-1,1])for(let b of[-1,1]){let x=b<0,v=B0(e,m*.105,.344,x?-.144:.208);R(v,0,-.07,0,.069,.12,.078,x?Et:oo);let y=B0(v,0,-.143,0);f0(y,[0,0,0],[0,-.143,0],.046,x?Et:oo),R(y,0,-.153,-.022,.059,.058,.082,Xr),f.push({leg:v,ankle:y,sign:m*b,front:x}),e0(v),e0(y)}e0(r),e0(n),e0(o),e0(c);let l=Yr(1.13);l.scale.x=.74,l.position.y=.008,e.add(l);let h=kc();t.add(h);let u=0,d=1;return(m,b,x)=>{let v=m.stage===6?m.rescue:null,y=v?.dog;if(h.visible=!!v&&m.z<150&&Math.abs(m.x-nt.x)<100&&v.leg===1,h.visible&&h.userData.greet(v.carried?m:y,b,v.reunion||0),e.visible=!!y&&!v.carried&&(m.walk||v.phase==="reunion"||v.phase==="trail"),!e.visible)return;let w=Math.abs(y.x-p0(y.z)),g=v.phase==="reunion"?q((w-15.95)/.48,0,1):0;e.position.set(y.x,.038+.14*g,y.z),e.rotation.y=-y.a;let k=Math.min(1,y.v/3.5);d+=((y.pose==="sit"?1:0)-d)*(1-Math.exp(-x*6)),u+=x*y.v*3.24,o.rotation.x=-.36*d+.037*k*Math.cos(u),o.position.y=.351-.061*d+.015*Math.sin(b*4)+.042*k*Math.abs(Math.cos(u)),n.position.y=.128*d,r.rotation.x=.34*d+.096+.063*Math.sin(b*4.2),r.rotation.z=Math.sin(b*2.6)*.055+(v.phase==="comfort"?.31:0),r.rotation.y=.097*Math.sin(b*1.73),a.scale.y=.036+.007*Math.sin(b*9),c.rotation.y=Math.sin(b*(v.buddy?16:10))*(v.buddy?.84:.47),c.rotation.x=-.23*d+.17*Math.cos(b*8);for(let M=0;M<2;M++)i[M].rotation.x=.16*Math.sin(b*3+M)+(v.hide>0?.78:0);for(let{leg:M,ankle:A,sign:S,front:z}of f){let C=z?0:d;M.position.y=.348-C*.172+k*.025*Math.abs(Math.cos(u)),M.rotation.x=.66*S*Math.sin(u)*k+.93*C,A.rotation.x=-.41*Math.max(0,S*Math.cos(u))*k-.73*C}}}var Mo=16766810,$r=8059647;function Tc(){let t=new t0,e=3941177,o=w0(16769712),n=2049627,r=16759875;function a(i,p,s,c,f,l,h,u,d="#ffc641",m="#24172c"){let b=new s0({map:$1(i,p,d,m),side:K});a0(t,new u0(l,h),b,s,c,f).rotation.y=u}I(t,267.36,2.33,305.33,11.89,4.64,.43,n),I(t,267.38,1.83,305.58,11.5,2.82,.069,e),I(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),I(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let i=0;i<6;i++){let p=261.78+i*2.25;if(I(t,p,1.876,305.727,.127,3.04,.16,n),i<5){let s=A0(256,326,(c,f,l)=>{c.fillStyle="#fff0cb",c.fillRect(0,0,f,l),c.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][i],c.fillRect(12,12,f-24,l-81),c.fillStyle="#ffe7b5",c.beginPath(),c.arc(76+i*14,86,45,0,7),c.fill();for(let h=0;h<3;h++){c.fillStyle=["#784464","#34556b","#162f4a"][h],c.beginPath(),c.moveTo(12,258);for(let u=12;u<f-11;u++)c.lineTo(u,154+h*40+Math.sin(u*.035+i+h)*19);c.lineTo(f-12,258),c.fill()}c.font="bold 17px Arial",c.fillStyle="#3f4251",c.fillText("SEOUL    —    CUT  0"+(i+1),18,298)});a0(t,new u0(1.223,1.61),new s0({map:s}),p+1.12,1.84,305.793)}}I(t,267.45,3.81,305.714,11.63,1.21,.416,e),a("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),I(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),a("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),I(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let i=0;i<44;i++){let p=261.663+i*.266;I(t,p,3.099,306.108,.267,.043,.91,i%2?15851971:r).rotation.x=.138,I(t,p,3.01,306.56,.267,.15,.054,i%2?15851971:r)}for(let i=0;i<4;i++)I(t,262.6+i*3.05,2.98,306.02,1.47,.07,.132,o),Vo(t,262.6+i*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[i,p]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let s=p%2<.6?.6:.42;a0(t,new N0(.31,.233,s,10),new l0({color:10245699}),i,s/2,p);for(let c=0;c<8;c++){let f=c*2.4;R(t,i+Math.cos(f)*.19,s+.16,p+Math.sin(f)*.19,.142,.341,.115,[2249305,4494689,9149793][c%3]).rotation.z=Math.sin(f)*.82}}for(let i=0;i<8;i++){let p=313+i*3.42,s=4.601+Math.sin(i*.64)*.56;f0(t,[256.11,s,p],[263.33,s-.369,p+.7],.013,2629937);for(let c=0;c<4;c++){let f=257.6+c*1.413;R(t,f,s-.17-c*.074,p+.134+c*.144,.092,.139,.092,o),c===2&&Vo(t,f,s-.17-c*.074,p+.134+c*.144,.8,.75,16761180,.87)}}return I(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),I(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),I(t,260.744,.651,339.015,.271,.711,.736,13809281),I(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),e0(t),t}function zc(){return A0(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,r,a]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,r,a,0,Math.PI*2),t.fill()})}function Sc(t){let e=Kr(t),o=Tc();t.add(o);let n=new t0,r=new t0,a=w0(Mo),i=w0(16773819);for(let d of[-1,1])I(r,0,2.802+d*.49,0,.213,1.432,.183,a,.038).rotation.z=d*.805,I(r,-.838,2.802+d*.49,0,.127,1.432,.139,i,.037).rotation.z=d*.805;Vo(r,0,2.76,.11,3.4,3.35,Mo,.42),n.add(r);let p=new s0({color:Mo,transparent:!0,opacity:.85,depthWrite:!1,side:K}),s=new mt(new ot(1,1,1),p,64);s.frustumCulled=!1,n.add(s);let c=new s0({map:zc(),transparent:!0,depthWrite:!1}),f=new mt(new u0(.315,.34),c,40);f.frustumCulled=!1,n.add(f);let l=new Ce,h=[{x:265,z:310.453},...ct],u=0;for(let d=1;d<h.length;d++){let m=h[d-1],b=h[d],x=Math.ceil(Math.hypot(b.x-m.x,b.z-m.z)/1.059);for(let v=0;v<x;v++){let y=v/x;l.position.set(m.x+(b.x-m.x)*y+(v%2?.16:-.16),.082,m.z+(b.z-m.z)*y),l.rotation.set(-Math.PI/2,-Math.atan2(b.x-m.x,m.z-b.z)+.15*(d%3-1),0,"YXZ"),l.updateMatrix(),f.setMatrixAt(u++,l.matrix)}}return f.count=u,t.add(n),(d,m,b)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,b),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let v=st(x),y=x.next;if(f.visible=x.phase==="trail"||x.phase==="comfort",s.visible=v,r.visible=v&&!!y&&y.enter-x.u<101&&y.u>x.u,!v)return;let w=R0[x.leg];if(r.visible){let k=w.sample(y.enter);r.position.set(y.x,.142*Math.sin(m*3),y.z),r.rotation.y=-k.a+(y.direction<0?Math.PI:0),a.color.set(x.locked?$r:Mo)}p.color.set(x.locked?$r:Mo);let g=0;for(let k=Math.max(x.u+2,0)+m*2.46%3.6;k<Math.min(w.length,x.u+92);k+=3.6){let M=w.sample(k);l.position.set(M.x,.116,M.z),l.rotation.set(0,-M.a,0,"YXZ"),l.scale.set(.179,.026,1.852),l.updateMatrix(),s.setMatrixAt(g++,l.matrix)}s.count=g,s.instanceMatrix.needsUpdate=!0}}var Ac=lt(0,0);function Pc(t){t.save(),t.translate(...Ac),t.rotate(-Ie),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,r]of H1)t.fillRect(e-n/2,o-r/2,n,r);t.fillStyle="#b4becb";for(let e of Fo)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-Dt,0),t.lineTo(-Ft,0),t.lineTo(-Ft-Yt*O0,Yt),t.lineTo(Ft-Yt*O0,Yt),t.lineTo(Ft,0),t.lineTo(Dt,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-Dt,0),t.lineTo(Dt,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,r]of je)t.fillRect(e-o*O0-n/2,o-r/2,n,r);t.fillStyle="#75a785";for(let[e,o]of De)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*O0,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(Gt,jt,Le,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function Cc(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=qe(t,e),r=Math.min(1,(34-Math.abs(o+Math.max(0,n)*O0))/20,(n+28)/16);return r<=0||n>Yt?null:{zoom:1.45+5.45*r*r*(3-2*r),draw:Pc}}function Jr(t){let e=[],o=[],n=[],{sin:r,cos:a,PI:i}=Math;for(let[c,f]of De)for(let l of[-1,1]){let d=function(v,y,w,g,k){e.push(h+v,y,f+w),o.push(g[0]*k,g[1]*k,g[2]*k)},h=c*l,u=(h+32)*3.443+f*8.573,m=e.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let v=0;v<b.length;v++){let[y,w,g]=b[v];for(let k=0;k<22;k++){let M=i*k/11,A=m+v*22+k,S=m+v*22+(k+1)%22;d(w*a(M),y,w*r(M),[.54,.402,.248],g*(.567+.294*a(M+1.633)+.119*r(19*M))),v&&n.push(A-22,S-22,S,A-22,S,A)}}let x=.89+Z(u)*.34;for(let v=0;v<31;v++){let y=v*2.3994+u,w=Z(u+5*v),g=v%5/4,k=(.23+.485*g)*(.814+w*.39),M=x*(1.041-.426*g+.29*w),A=.516*g,S=[.026+w*.068,.089+.137*w,.045+w*.043],z=(.074+.079*Z(31.6*v))*(1-.27*g),C=Z(u+64.7*v)-.5;m=e.length/3;for(let T=0;T<=9;T++){let P=T/9,B=y+C*P*.64,L=Math.max(0,r((P-.22)*i/.78)),F=.58+M*(1-(1-P)**1.93)-A*P**3,D=.028+k*P**1.37,G=.006+z*L**.704;for(let V=-1;V<=1;V++){let W=G*V,$=F+(V===0?.21*G:W*C)+.104*G*a(3*P+y+V),E=e.length/3;d(D*a(B)+W*r(B),$,D*r(B)-W*a(B),S,(.46+P*.75)*(1.23+V*.32+.125*r(y))),T&&V>-1&&n.push(E-4,E-3,E,E,E-1,E-4)}}}}let p=new n0;p.setAttribute("position",new H(e,3)),p.setAttribute("color",new H(o,3)),p.setIndex(n);let s=new O(p,new s0({vertexColors:!0,side:K}));s.name="Mezzanine • planters",t.add(s)}var Bc=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,Ic=`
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
   v.x+=v.z*${O0.toFixed(6)};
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
`;function ta(t,e){let o=[],n=[],r=[];function a(l,h,u,d){let m=n.length;for(let[b,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let v=0;v<3;v++)o.push(l[v]+h[v]*b+u[v]*x);n.push(d)}r.push(m,m+1,m+2,m+2,m+3,m)}a([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),a([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let l of[-1,1])a([l*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),a([l*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),a([l*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let i=new n0;i.setAttribute("position",new H(o,3)),i.setAttribute("surface",new H(n,1)),i.setIndex(r);let[p,s]=lt(0,0),c=new L0({uniforms:{night:Kt,clockTime:e,axis:{value:new it(p,s,Math.sin(Xt),Math.cos(Xt))}},side:K,vertexShader:Bc,fragmentShader:pt+Ic+rt}),f=new O(i,c);f.name="Mezzanine • roof lights and galleries",t.add(f)}function*qc(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function r(s,c,f,l,h,u=2){t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(s,c),t.lineTo(f,l),t.stroke()}function a(s,c,f,l,h=n,u=700){t.font=u+" "+l+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=h,t.fillText(s,c,f)}function i(s,c,f,l){t.fillStyle=l,t.beginPath(),t.arc(s,c,f,0,Math.PI*2),t.fill()}a("440",138,41,52,o,850),a("테헤란로",286,40,38),r(405,19,405,60,e),yield"street number",a("유 리 홀",547,41,48),a("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let s=0;s<2;s++){let c=s*512;r(c+18,92,c+494,92,o,4),a(s?"EAST":"WEST",c+103,147,46),a(s?"동관":"서관",c+232,147,39,e),r(c+314,127,c+314,167,"#82a2ac"),a(s?"02":"01",c+399,147,55,o)}yield"lift panels";let p=t.createLinearGradient(0,210,621,503);p.addColorStop(0,"#0a2230"),p.addColorStop(.67,"#165469"),p.addColorStop(1,"#287f86"),t.fillStyle=p,t.fillRect(0,204,640,308);for(let s=0;s<32;s++)t.beginPath(),t.moveTo(213,213+s*4),t.bezierCurveTo(392,360+s*4,441,246+s*7,632,215+s*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=s%6===0?2:1,t.stroke();yield"waves",a("유리홀",131,288,62,n,800),a("MIDNIGHT     LINE",130,339,17,o),r(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((s,c)=>{let f=90+225*c;i(f,406,13,n),i(f,406,6,"#142a37"),a(s,f,451,29)}),i(414,406,15,o),i(414,406,8,"#142a37"),a("440",414,373,25,o);for(let s=0;s<2;s++){yield s?"east sign":"line diagram";let c=741+s*192;r(c-74,224,c+74,224,e,5),a(s?"1F":"440",c,280,s?79:73,o,800),a(s?"유리홀":"테헤란로",c,349,33,n),a(s?"GLASS HALL":"TEHERAN-RO",c,386,20,e),r(c-73,413,c+73,413,"#36535c");let f=s?-1:1;r(c-30,456,c+30,456,n,5);for(let l of[-1,1])r(c+10*f,456+l*20,c+30*f,456,n,5)}}function*ea(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*qc(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let r=new Co(n);r.colorSpace=Nt,r.anisotropy=4,o.initTexture(r),yield"atlas";let a=new s0({map:r});function i(p,s){let c=[],f=[],l=[];function h(m,b,x,v,y,w,g,k,M,A=!1){let S=c.length/3;for(let[z,C]of[[0,0],[1,0],[1,1],[0,1]])c.push(m+(z-.5)*v*(A?1:-1),b+(C-.5)*y,x),f.push((w+2+z*(k-4))/1024,1-(g+2+(1-C)*(M-4))/512);l.push(S,S+1,S+2,S,S+2,S+3)}s(h);let u=new n0;u.setAttribute("position",new H(c,3)),u.setAttribute("uv",new H(f,2)),u.setIndex(l);let d=new O(u,a);d.name="440 • hall lettering",p.add(d)}i(t,p=>{p(0,3.98,-.302,5.6,.364,0,0,1024,80),p(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let s of[-1,1])p(4.57*s,1.702,-.236,1.11,1.89,s>0?650:842,206,182,301),p(4.57*s,1.702,-.113,1.11,1.89,s>0?842:650,206,182,301,!0)}),i(e,p=>{p(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let s of[-1,1])p(s*7.31,3.029,27.031,2.03,.453,s<0?0:512,81,512,121)})}var y1=t=>t.toFixed(3),Lc=`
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
  warped.x+=warped.y*${O0.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${je.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(y1).join(",")+")));").join(`
`)}
    float pot=80.;
    ${De.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+y1(t)+","+y1(e)+")));").join(`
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
`;function oa(t,e,o){let[n,r]=lt(0,0),a={night:Kt,weather:Ro,clockTime:o,axis:{value:new it(n,r,Math.sin(Xt),Math.cos(Xt))},tank:{value:new Q(Gt,jt,Le)}};for(let[i,p,s,c,f]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let l=new L0({uniforms:a,vertexShader:_o,fragmentShader:pt+Lc+rt,defines:i===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new O(new u0(p,s),l);h.rotation.x=-Math.PI/2,h.position.set(c,.019,f),h.name=i===e?"Court • light guides":"Atrium • inlaid floor",i.add(h)}}function na(t,e,o){let n=[],r=[],a=[],i=[],p=[];function s(d,m,b,x,v,y){n.push(d,m,b),r.push(...x),p.push(v),i.push(y)}function c(d,m,b,x,v,y,w){let k=p.length,M=Z(w*73.935),A=M>.69?[.42,.38,.28]:M>.34?[.13,.304,.318]:[.263,.433,.441];for(let S=0;S<4;S++){let z=[.91,1,.61,.12][S];for(let C=0;C<8;C++){let T=C*2*Math.PI/8+.22*S+w,P=.77+.38*Z(w*188.1+C*3.1+S*.41);s(d+z*P*x*Math.cos(T),m+v*(S*.316+.18*(P-.8)),b+z*P*y*Math.sin(T),A,(.47+S*.249)*P,0);let B=k+8*S+C,L=k+8*S+(C+1)%8;S&&a.push(B-8,B,L,L,L-8,B-8),S===3&&C>1&&a.push(k+24,B,B-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,b=1.83*Math.sqrt(d/101),x=.066+.104*Z(177+d*85);c(b*Math.cos(m),.419,b*Math.sin(m),x,.026+.047*Z(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,b=.14*Z(d*71.44),x=(.142+.169*Z(d*313))*(1-d*.029);c(b*Math.cos(m),.441+d*.061,b*Math.sin(m),x,.165+.43*Z(d*57),x*.88,17.2+d)}function f(d,m,b,x,v,y,w){let g=Math.cos(x),k=Math.sin(x),M=p.length,A=w>.88?[.813,.404,.241]:w>.61?[.42,.69,.257]:[.052,.471,.314];for(let S=0;S<=6;S++){let z=S/6,C=z*z*y+.016*Math.sin(z*6.38),T=.008+.021*Math.sin(z*3.09)-.007*z;for(let B of[-1,1])s(d+C*g+T*B*k,m+z*v,b+C*k-T*B*g,A,.56+z*.58+B*.071,z*z);let P=M+S*2;S&&a.push(P-2,P-1,P+1,P+1,P,P-2)}}for(let d=0;d<44;d++){let m=6.28318*Z(88.72*d+9),b=d<26,x=b?.176+.111*Z(d*5.21):1.798;for(let v=0;v<8;v++){let y=19*v+124.53*d,w=(b?.266:.041)*(1.1+2.65*Z(19+y*37.37));f(x*Math.cos(m),.444+(b?.55*Z(y*922.56):0),x*Math.sin(m),m+v*2.48,w,.038+.066*Z(107.36*y),Z(211.32*d))}}let l=new n0;for(let[d,m,b]of[["position",n,3],["shade",p,1],["pigment",r,3],["bend",i,1]])l.setAttribute(d,new H(m,b));l.setIndex(a);let h=new O(l,new L0({uniforms:e,side:K,vertexShader:`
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
   `+rt}));h.name="Tide • garden",t.add(h);let u=new O(new I1(1.983,72),new L0({uniforms:e,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:pt+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+rt}));u.rotation.x=-Math.PI/2,u.position.y=.437,t.add(u)}function Dc(){let t=[],e=[],o=[],n=(s,c,f,l=0)=>(o.push(l),t.push(s,c,f),o.length-1),r=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],a=10;for(let s=0;s<r.length;s++){let[c,f,l,h]=r[s];for(let u=0;u<a;u++){let d=Math.PI*2*u/a;if(n(c,h+f*Math.cos(d),l*Math.sin(d)),s>0){let m=s*a+u,b=s*a+(u+1)%a;e.push(m-a,b-a,b,m-a,b,m)}}}function i(s,c=1){let f=s.map(l=>n(...l,c));for(let l=2;l<f.length;l++)e.push(f[0],f[l-1],f[l])}i([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),i([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),i([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),i([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let s of[-1,1])i([[.077,-.011,s*.062],[-.05,-.119,s*.117],[-.122,-.087,s*.142],[-.015,-.032,s*.058]],3);let p=new n0;return p.setAttribute("position",new H(t,3)),p.setAttribute("part",new H(o,1)),p.setIndex(e),p.computeVertexNormals(),p}var w1=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,jc=`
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
 }`,Gc=`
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
`,sa=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,Fc=`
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
`,Rc=`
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
 }`;function ra(t,e){let o=new t0;o.position.set(Gt,0,jt),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function r(c,f){let l=new L0({uniforms:n,vertexShader:sa,...f?{side:B1}:{},transparent:!f,depthWrite:f,fragmentShader:pt+w1+c+(f?rt:"")}),h=f?1.978:2,u=new O(new N0(h,h,4.12,76,1,!0),l);u.position.y=2.472,u.renderOrder=f?0:1,o.add(u)}r(Fc,!0),r(Rc,!1),na(o,n,w1);let a=new L0({uniforms:n,vertexShader:sa,fragmentShader:pt+w1+`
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
    `+rt}),i=new s0({color:11205119});for(let[c,f,l,h]of[[.195,.4,Le],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let u=new O(new N0(l,l,f,72),h?i:a);u.position.y=c,o.add(u)}let p=new mt(Dc(),new L0({side:K,uniforms:n,vertexShader:jc,fragmentShader:Gc+rt}),56);p.name="Tide • shoals";let s=new q0;for(let c=0;c<p.count;c++){let f=c%7,l=Math.floor(c/7),h=.47+.459*Z(c*7+33),u=.77+.185*(l%5)+.057*Z(f*4.5+c),d=f*5.43+l*.631+Z(c*3.762)*.086,m=.86+f*.527+.121*Z(c*23.41)-.061;s.identity(),s.elements[0]=h,s.elements[1]=m,s.elements[2]=Z(f+33.57),s.setPosition(d,(f%2?-1:1)*(.31+.077*Z(53*f)),u),p.setMatrixAt(c,s)}return p.geometry.computeBoundingSphere(),p.boundingSphere=p.geometry.boundingSphere.clone().set(new Q(0,2.46,0),2.96),o.add(p),o}var Hc=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],aa=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,Wc=`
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
`;function ia(t,e){let o={night:Kt,weather:Ro,openHall:{value:0},...K1(e,Hc)},n=new L0({uniforms:o,side:K,vertexShader:t.vertexShader,fragmentShader:In+pt+Ln+aa+Wc+rt}),r=new L0({uniforms:o,side:K,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:In+pt+Ln+aa+`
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
   }`});return{mat:n,doors:r}}var la=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=lt(t,e);for(let r of[-.2,Pn+.2])la.push(new it(o,r,n,1))}var ca=new q0,Se=new it;function fa(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>Pn-.55||n<1809||n>1842||e>21||e<-11)return 0;let[r,a]=qe(e,n);if(a<.58||a>Yt-.1||Math.abs(r+a*O0)>Ft-.16)return 0;ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let i=31;for(let p of la){Se.copy(p).applyMatrix4(ca);let s=Se.w+.035;if(i&=(Se.x<-s?1:0)|(Se.x>s?2:0)|(Se.y<-s?4:0)|(Se.y>s?8:0)|(Se.z<-s?16:0),!i)return 1}return 2}function Vc(t,e){let o=[],n=[],r=new Ce;function a(s,c,f,l,h,u,d,m=0,b=0,x=0,v=!1){r.position.set(s,c,f),r.rotation.set(b,m,x,"YXZ"),r.scale.set(l,h,u),r.updateMatrix(),(v?n:o).push([r.matrix.clone(),d])}function i(s,c,f,l,h,u,d,m=0,b=0,x=0){a(s,c,f,l,h,u,d,m,b,x,!0)}function p(s,c,f){for(let l of[o,n]){if(!l.length)continue;let h=new mt(s,l===o?c:f,l.length);for(let u=0;u<l.length;u++)h.setMatrixAt(u,l[u][0]),h.setColorAt(u,new b0(l[u][1]));h.name=e+(l===o?" • steel":" • lights"),t.add(h)}}return{add:a,bright:i,finish:p}}function _c({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,r=o?1870:1794,a=o?136:91.25,i=o?41.4:51,p=o?33:32,s=o?-.0036:.029,c=(f,l,h,u,d,m,b)=>t(n+f,l+a,r+h,u,d,m,b,s);c(0,1.32,0,i,2.64,p,5005415),c(0,2.76,0,i+.7,.28,p+.6,12239546);for(let f of[-1,1]){for(let l=-2;l<=2;l++)c(8*f,3.24,l*5.66,7.6,.96,4.37,7832202),c(8*f,3.76,l*5.66,7.35,.12,4.16,3753294);for(let l=0;l<9;l++)c(f*i*.503,.22+l*.255,0,.16,.094,p,9545386);e(n+i*.485*f,a+3.14,r+p*.485*f,.32,.36,.32,16143411)}if(o)c(0,5.34,0,20,4.95,8.18,3820373),c(0,7.97,0,22,.42,10,11123128);else{c(9.2,5.38,0,51,.39,34,6649218);for(let f=-3;f<=3;f++){c(9.2,5.03,5.18*f,50,.38,.29,10135470);for(let l of[-11,26])c(l,3.54,5.18*f,.35,3.15,.35,6913153)}for(let f=-6;f<=6;f++)c(10.1,5.63,2.4*f,45,.19,2.244,8100770);for(let f of[-1,1])c(8,4.7,16.8*f,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function Ec({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let i of Fo)t(i,2.23,-3.61,.29,4.46,.29,9150884),t(i,.21,-3.61,.4,.42,.4,3295065),t(i,4.17,-2.06,.154,.3,4.46,12307663);for(let i=-11;i<=11;i++)t(i,4.358,-2.13,.057,.19,4.1,9871515),i%2&&e(i,4.224,-2.13,.053,.063,3.71,16767666);let a=16634262;for(let i of[-1,1]){let p=6.6*i;t(p,.42,-6.68,.24,.84,.24,3295065),e(p,.771,-6.68,.27,.1,.27,a),t(i*Dt,1.93,0,.125,3.86,.32,9150884),t(i*2.59,1.74,.02,.064,3.33,.3,6453376),t(i*2.59,1.3,-.178,.057,.78,.07,16113084),t(i*7.1,.16,-.096,9.69,.32,.19,3295065);for(let s=0;s<=3;s++){let c=i*(3+s*3);t(c,11.46,.17,.148,22.91,.23,9150884),t(c,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let i of[-1,1])t(4.57*i,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*i,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,a);for(let i=0;i<=6;i++){let p=4.8+i*2.94;t(0,p,.21,24,.112,.17,12307663),t(0,p,.788,24,.105,.128,9150884);for(let s=-5;s<=5;s++)t(s*2.28,p,.463,.058,.064,.87,12307663,.39*(s%2?-1:1))}}function Uc({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let a=-4;a<=4;a++)t(a*2.566,2,27.28,2.51,4,.114,5268331),e(a*2.566,3.34,27.183,2.35,.032,.047,16764553),t(a*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let a of[-1,1]){let i=a*7.31;t(i,1.72,27.176,3.36,3.44,.124,2372669);for(let p of[-1,1])t(i+.613*p,1.306,27.064,1.2,2.612,.067,10398629),t(i+1.314*p,1.347,27.095,.158,2.694,.185,4413029),t(i+1.44*p,1.338,27.052,.061,2.676,.063,11839384),e(i+1.415*p,1.322,27.011,.032,2.644,.042,16770481);t(i,2.67,27.077,2.782,.094,.087,5794415),t(i,3.01,27.111,2.76,.514,.128,1319980),t(i-a*1.755,1.32,27.127,.157,.47,.084,1252388);for(let p=0;p<2;p++)e(i-a*1.755,1.284+p*.095,27.073,.054,.041,.025,p?11530991:15252858);for(let p of[3.403,9.557])for(let s=0;s<10;s++){let c=a*(p+s*.158);t(c,1.862,27.134,.078,3.61,.133,s%3?8938821:12032107),(s===0||s===9)&&e(c,1.89,27.046,.014,3.11,.022,15910793)}}for(let a=0;a<4;a++){let i=4.314+a*4.54;t(0,i,26.254,23.12,.592,2.117,10332070),t(0,i-.116,25.154,23.12,.167,.088,2372669),e(0,i-.224,25.148,22.37,.043,.067,16765058),t(0,i+1.319,25.187,22.991,.052,.081,2242885);for(let p=-8;p<=8;p++)t(p*1.349,i+.814,25.211,.038,1.02,.047,11322055);for(let p=-4;p<=4;p++){let s=p*2.466;t(s,i+2.28,27.08,2.381,3.883,.087,1590357),t(s+1.21,i+2.28,27.021,.082,3.89,.154,8889517),e(s,i+3.647,26.973,2.189,.059,.042,(p+a)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let a=0;a<21;a++)t(-11.4+a*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let a of[-1,1]){let i=a*(Ft+.12);t(i,11.29,13.82,.18,22.58,27.64,3623252);for(let p=0;p<9;p++){let s=1.83+3*p;t(i-a*.133,2.02,s,.083,3.94,2.938,p%4?7169116:1519413),t(i-a*.207,1.928,s,.085,3.8,.043,10521442),t(i-a*.11,14,s,.063,16.6,.15,10335162),p%2===0&&(t(i-a*.24,11.27,s,.56,22.54,.74,2372669),e(i-a*.54,2.5,s,.054,3.21,.098,16766878))}for(let p=0;p<4;p++){let s=4.3+p*4.54;t(i-a*.724,s,13.87,1.64,.62,27.92,10198426),t(i-a*1.47,s+1.28,13.87,.088,.065,27.92,2372669),e(i-a*1.53,s-.08,13.87,.1,.054,27.92,16770743);for(let c=0;c<16;c++)t(i-a*1.47,s+.731,.9+c*1.73,.065,1.125,.072,7440277)}for(let p=0;p<6;p++){let s=4.7+p*4.1;e(i-a*.161,15.2,s,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let a=0;a<12;a++){let i=a*2.45;t(0,22.2,i,23.6,.17,.19,2372669),t(0,21.41,i,23.6,.15,.146,7440277);for(let p=-5;p<=5;p++)t(p*1.89,21.81,i,2.07,.106,.132,7440277,0,0,p%2?.41:-.41);a%2&&e(0,22.44,i+.88,22.6,.097,.521,14610427)}for(let a=-6;a<=6;a++)t(a*1.75,21.98,13.96,.144,.3,28,7440277);for(let[a,i,p,s]of je){let c=p>s,f=Math.max(p,s),l=Math.min(p,s),h=(d,m,b,x,v,y,w,g=!1)=>(g?e:t)(a+(c?b:d),m,i+(c?d:b),c?y:x,v,c?x:y,w);h(0,.407,0,l*.964,.113,f*.987,2372669);for(let d of[-1,1])h(0,.202,f*.346*d,l*.803,.404,.159,2505285),h(0,.046,f*.346*d,l*.85,.09,.245,2503489),h(d*l*.389,.359,0,.028,.018,f*.916,16172663,!0),h(d*l*.458,.433,0,.041,.039,f,12301993);let u=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=l*.09*d;h(m,.494,0,l*.079,.078,f,u[(d+5)%5]),h(m,.538,0,l*.067,.012,f-.022,u[(d+7)%5]);for(let b of[-1,1])h(m,.545,b*f*.45,.013,.005,.013,2169367)}}}function Nc(t,e,o,n,r){let a=t.children[0];if(!a)return Object.assign(()=>{},{view:()=>null});let{mat:i,doors:p}=ia(a.material,e),[s,c]=lt(0,0),f=new t0,l=new t0,h=new t0,u=new t0;f.position.set(s,0,c),f.rotation.y=Ie,f.add(l,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-O0,h.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},b=new qo;b.fog=n.fog,b.children.push(...n.children.filter(T=>T.isLight));let x,v=!1,y,w=!1,g=new Set,k=new it;function M(T,P){let B=o.getRenderTarget(),L=o.getScissorTest(),F=T.frustumCulled;o.getScissor(k);try{P?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),T.frustumCulled=!1,b.children.push(T),o.render(b,r)}finally{b.children.pop(),T.frustumCulled=F,P?o.setRenderTarget(B):(o.setScissor(k),o.setScissorTest(L))}}function*A(T,P){if(v)return;let B=[];T.traverse(L=>{L.isMesh&&!g.has(L.material)&&(g.add(L.material),B.push(L))});for(let L of B){if(v||(o.compile(L,r,b),yield"day",v))return;if(P){x??(x=new Go(1,1));let F=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(L,r,b)}finally{o.setRenderTarget(F)}yield"wet"}}if(P)for(let L of B){if(v||(M(L,!1),yield"main pixel",v)||(yield"settle",v)||(M(L,!0),yield"mirror pixel",v))return;yield"settle"}}function*S(T){yield*A(new O(a.geometry,i),T),a.material=i;let P=new ot,B=new G1({color:16777215,emissive:2106669}),L=new s0;for(let[D,G,V]of[[u,"Cornices",_c],[l,"Entrance",Ec],[h,"Mezzanine",Uc]]){let W=Vc(D,G);V(W),W.finish(P,B,L),yield G,D===u&&(yield*A(D,T),t.add(D))}let F=(D,G,V,W)=>{let $=new u0(V,W),E=$.attributes.position;for(let X=0;X<E.count;X++)$.attributes.uv.setXY(X,(D+E.getX(X))/24+.5,(G+E.getY(X))/22.8);let U=new O($,p);U.position.set(D,G,-.122),l.add(U)};F(0,13.35,24,18.9);for(let D of[-1,1])F(D*(12+Dt)*.5,1.95,12-Dt,3.9);yield*ea(l,h,o),yield"type",Jr(h),yield"leaves",ta(h,d),oa(h,l,d),yield"surfaces",y=ra(f,d),yield"shoals",yield*A(f,T),x?.dispose(),g.clear(),t.add(f),t.userData.open=!0}let z;function C(T,P,B,L,F){let D=Math.hypot(T-s,P-c);if(!w){v=D<(B?318:214),z??(z=S(B));do{let G=z.next();w=G.done,t.userData.phase=G.value}while(v&&!w);w&&(z=null)}u.visible=D<(B?473:337),l.visible=w&&D<(B?310:198),h.visible=w&&D<(B?167:113),i.uniforms.openHall.value=h.visible?1:0,y&&(y.visible=h.visible),F&&h.visible&&(d.value=L)}return C.view=(T,P)=>{let B=h.visible&&fa(T);return B?(m.actor=P,m.sealed=B===2,m.sealed&&(u.visible=!1),m):null},C}var M1=4.36,ko=7.84,pa=1.07,gn=2.31,k1=.212,ua=.124,g1=.031,no=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],To=(t,e=M1)=>lt(Gt-e*Math.sin(t),jt-e*Math.cos(t));function ha(t,e){let[o,n]=qe(t,e);return Math.atan2(Gt-o,jt-n)}function da(t,e){let[o,n]=To(t,pa*e);return{x:o,z:n,y:gn,scale:1-e*pa/ko}}function Oc(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return no[n.index]},get target(){let c=n.memory;return c.bearing+c.sway*Math.sin(c.rate*o)},get delta(){return I0(n.angle,n.target)},get near(){return Math.abs(n.delta)<=ua},get perfect(){return Math.abs(n.delta)<=g1},get score(){return n.points.reduce((c,f)=>c+f,0)+(n.points.length===no.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(c=>c===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:p,action:s,recover:i};function r(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function a(){let c=n.angle-k1,[f,l]=To(c),h=-Math.PI/2-Xt-c,u=q(n.turn*M1/.52,-1,1)*Math.PI/2,d=h+u,m=t.resetCamera?d:t.a+q(I0(t.a,d),-.16,.16);t.s.set([f,l,m,Math.abs(n.turn)*M1,0])}function i(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?no[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,r(),a())}function p(c){if(t.sim.run(0,0,!1,!0,t.x-p0(t.z),!1),n.time+=J,n.feedback=Math.max(0,n.feedback-J),n.phase==="focus"){let f=q(c.turn||0,-1,1),l=Math.abs(n.delta);n.fine=!!c.brake,f&&(t.moving=!0),t.moving&&(t.time+=J),o+=J*(n.fine?.32:1);let h=n.fine?.216:.358+.852*q((l-.12)/.255,0,1),u=(!f||n.turn*f<0?9.6:5.35)*J;n.turn+=q(f*h-n.turn,-u,u),n.angle=I0(0,n.angle+n.turn*J),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}a()}function s(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===no.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,r();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let f=(Math.abs(n.delta)-g1)/(ua-g1);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*f))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}r(),a()}function ma(){let t=new t0;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,r=14701880;I(t,0,0,0,.18,.094,.049,e,.009),I(t,0,.036,0,.181,.019,.051,o,.005),I(t,-.026,.046,0,.049,.023,.044,e,.006),I(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let f of[-1,1]){I(t,f*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let l=0;l<5;l++)I(t,f*.092,.009-.009*l,-.012,.005,.003,.034,n,.001);I(t,f*.079,-.036,.018,.018,.009,.018,r,.002)}for(let[f,l,h,u]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])a0(t,new N0(f,f,l,32),new l0({color:u,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let f=0;f<3;f++)I(t,.06,.015-.015*f,.026,.007,.008,.004,n,.001);I(t,-.009,-.003,.026,.118,.071,.009,396313,.004),I(t,-.009,-.003,.031,.109,.063,.002,w0(423293)),I(t,-.009,-.017,.032,.086,.012,.002,w0(742760));for(let f of[-1,1])I(t,-.009+f*.029,-.003,.033,.002,.025,.001,w0(9894108)),I(t,-.009,.014*f-.003,.033,.059,.002,.001,w0(9894108));let a=new s0({color:13757303});I(t,-.009,0,.034,.015,.006,.001,a),I(t,.062,.026,.027,.008,.003,.003,a),e0(t);let i=I(t,.061,.049,0,.026,.01,.023,r,.003),p=new Q,s=new Q,c=1;return function(l,h,u,d){if(t.visible=h.stage===9,!t.visible)return;l.body!==t.parent&&l.body.add(t);let m=h.summer,b=1-q(Math.abs(m.turn)/.86,0,1);c+=(b-c)*(1-Math.exp(-u*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;a.color.set(m.near?10682334:16100707),i.position.y=.049-.004*x;let v=.295+.306*c+(d?.004*Math.sin(h.time*3):0),y=-.359-.059*c;t.position.set(0,v,y),t.rotation.x=.13*c-.06,l.head.rotation.x+=.132*c,l.head.rotation.y*=.42;for(let w of l.sides){let g=w.s;p.set(g*.089,v-.005,y+.001),s.set(g*.53,-1,.11),Eo(w,p,s),w.hand.userData.grip(.44,g===1?.19+.4*x:.34)}}}var Zc="#ffb442",Qc="#5fffe4";function xa(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let r=e?Zc:Qc;n.lineCap="round",n.lineJoin="round";function a(c,f=6,l=0){typeof c=="string"&&(c=new Path2D(c)),l&&(n.globalAlpha=l,n.fillStyle=r,n.fill(c)),n.shadowColor=r,n.strokeStyle=r,n.lineWidth=f*2.75,n.shadowBlur=f*3,n.globalAlpha=.24,n.stroke(c),n.shadowBlur=f,n.globalAlpha=.88,n.lineWidth=f*1.64,n.stroke(c),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=f*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(c)}function i(c,f,l,h,u){let d=new Path2D;d.arc(c,f,l,0,Math.PI*2),a(d,h,u)}function p(c,f,l){n.save(),n.translate(c,f),n.scale(l/10,l/10),a("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(a("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),a("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),a("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),a("M-235 183 Q-205 164 -176 183 T-118 183",3),p(175,-153,18),p(222,-114,8),p(-345,80,11)):(a("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),a("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),a("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),a("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),a("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),p(-240,-145,14),i(-191,-106,8,4),p(292,85,12));else if(t===1)if(e)a("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),a("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),a("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),a("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),p(-310,-122,19),p(194,170,10);else{a("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),a("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let c of[-155,153])i(c,115,36,8),i(c,115,10,5,.9);a("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),p(315,-84,19),p(289,-137,8)}else n.save(),e||n.rotate(Math.PI),a("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),a("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),a("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),a("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),i(-146,-84,8,5,1),i(-230,-129,7,4),i(-260,-166,14,4),p(206,-183,13),p(337,-68,10),n.restore();e?i(0,0,22,5):i(0,0,6,6,1);let s=new Co(o);return s.colorSpace=Nt,s.anisotropy=4,s}var T1=696,z1=278,S1=5.02,ba=t=>360/Math.PI*Math.atan(.5*t/ko);function Xc(t,e,o,n){let r=n.width,a=n.height,i=new Uint8Array(r*a*4),p=new Go(r,a,{colorSpace:Nt,samples:2}),s=o.clone();s.aspect=r/a,s.fov=ba(S1/s.aspect),s.updateProjectionMatrix();let c=t.getRenderTarget();try{t.setRenderTarget(p),t.render(e,s)}finally{t.setRenderTarget(c)}return t.readRenderTargetPixelsAsync(p,0,0,r,a,i).then(()=>{let f=n.getContext("2d"),l=f.createImageData(r,a);for(let h=0;h<a;h++)l.data.set(i.subarray(h*r*4,(h+1)*r*4),(a-1-h)*r*4);f.putImageData(l,0,0),n.dataset.kind="print"}).finally(()=>p.dispose())}function Yc(t,e,o){let n=ma(),r=new t0;r.name="Summer • glass negatives",t.add(r);let a=[],[i,p]=To(0,0),s=new u0(3.18,1.908,20,2);function c(m){m.uniforms.tankAxis={value:new jo(i,p)},m.vertexShader=`uniform vec2 tankAxis;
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
    `)}for(let m of[-1,1]){let b=new O(s,new s0({side:K,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=c,b.renderOrder=9+m,b.name=m>0?"Summer • amber":"Summer • sea",a.push(b),r.add(b)}let f=new Map,l=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function u(m,b,x,v,y,w){if(n(v,b,y,w),r.visible=b.stage===9,!r.visible)return;let g=b.summer,[k,M]=To(g.phase==="review"?g.angle:ha(x.x,x.z)+k1,ko);m.position.set(k,gn,M),m.lookAt(i,gn,p);let A=Math.max(5.23*m.aspect,l.matches?8.92:5.84);h!==A&&document.querySelector("#lens").style.setProperty("--printWidth",100*S1/A+"vw"),h=A,m.fov=ba(A/m.aspect);let S=g.target;for(let z=0;z<2;z++){let C=a[z],T=g.index*2+z;f.has(T)||f.set(T,xa(g.index,z===1)),C.material.map=f.get(T),C.material.opacity=.14+.85*q((Math.cos(g.delta)+.15)/.84,0,1);let P=da(S,z===1?1:-1);C.position.set(P.x,P.y,P.z),C.rotation.y=Ie+Math.PI+S,C.scale.setScalar(P.scale)}}function d(m,b){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=T1,x.height=z1,m.pictures.push(x);let v=o.domElement,y=2*ko*Math.tan(b.fov*Math.PI/360),w=S1/y*v.height,g=w*z1/T1;x.getContext("2d").drawImage(v,(v.width-w)/2,(v.height-g)/2,w,g,0,0,T1,z1),x.dataset.kind="frame",Xc(o,e,b,x).catch(()=>{})}return{frame:u,expose:d}}var Mn={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var va=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var h0=t=>document.getElementById(t),A1=(t,e)=>{let o=h0(t);o.textContent!==e&&(o.textContent=e)};function Jc(t,e,o){let n=t.stage===9&&t.summer,r=h0("focusHUD");if(n&&!h0("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=va,document.head.append(h)}if(Ae&&Ae!==t.summer&&ya(),!n&&r.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),r.hidden=!n,!n){h0("stick").dataset.cue="",h0("use").classList.remove("framed");return}let a=n.phase==="review",i=n.near||a,p=n.delta>0;r.classList.toggle("review",a),r.classList.toggle("centred",i),r.classList.toggle("precise",n.perfect),h0("retake").hidden=!a,h0("use").classList.toggle("framed",i),h0("stick").dataset.cue=i?"":p?"KeyD":"KeyA";for(let[h,u]of[...h0("focusDots").children].entries())u.classList.toggle("lit",n.points.length>h),u.classList.toggle("active",h===n.index);let s=n.feedback>0&&!i,c=a?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:i?n.perfect?"은빛 초점":"초점이 맞았어요":s?p?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":p?"오른쪽으로　→":"←　왼쪽으로";A1("focusHint",c);let f=Math.tanh(n.delta*1.45);h0("focusBar").style.setProperty("--aim",(50+f*47).toFixed(2)+"%");let l=a?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":i?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";A1("focusCue",l),h0("lens").classList.toggle("blink",o&&a&&n.time<.19)}function tl(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",r="#233f4a",a="#006d68",i="#ed6438";function p(b,x,v,y,w){o.fillStyle=w,o.fillRect(b,x,v,y)}function s(b,x,v,y,w=r,g=650,k=975,M="ui"){o.fillStyle=w,o.font=g+" "+y+"px "+M+", Arial, sans-serif",o.fillText(b,x,v,k)}function c(b,x,v){p(b,x,v,2,"#96a49b")}p(0,0,1080,1350,"#faf4df"),p(0,0,1080,15,a),s("심야선    /    여름 우편국",50,67,25,a,850),s("TEHERAN–RO    •    SEOUL     05",675,66,22,a,850,355,"Arial"),c(50,87,980),s("유리 속의 여름",48,167,71,n,850),s("윤해솔    ×    윤별",747,157,29,r,700,283);let f=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let x=202+b*291,v=b===1,y=v?50:746,w=x+35;o.drawImage(t.pictures[b],v?334:50,x,696,278),p(y,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),s("0"+(b+1),y+26,w+12,31,v?a:r,850),s("+"+t.points[b],y+194,w+10,25,r,700),s(no[b].title,y+26,w+72,35,n,840,236),c(y+26,w+94,230),f[b].forEach((g,k)=>s(g,y+26,w+143+38*k,25,r,580,233))}c(50,1090,980),s("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),s("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,a,680,697),s("심야선    /    "+t.score+"점",50,1294,28,n,800),s("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,r,650,364);let l=Mn.rows.length,h=Math.floor(240/(l+8)),u=(l+8)*h,d=1030-u,m=1111;return p(d,m,u,u,"#fff"),Mn.rows.forEach((b,x)=>{for(let v=0;v<l;v++)b[v]==="1"&&p(d+h*(v+4),m+h*(x+4),h,h,n)}),p(0,1339,1080,11,i),e.toDataURL("image/jpeg",.955)}function el(){let t=h0("photoSheet"),e=h0("printShot"),o=h0("photoSave");if(t.open||!h0("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),r=o.textContent,a=e.alt;t.setAttribute("aria-label","엽서 미리보기"),h0("photoClose").onclick=()=>t.close(),e.alt=h0("keepsake").alt,e.src=o.href=h0("savePrint").href,o.download=h0("savePrint").download,o.textContent="엽서 저장 ↓",h0("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=a,o.textContent=r,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var Ae;function ya(){h0("keepsake").removeAttribute("src"),h0("savePrint").removeAttribute("href"),Ae=null}function ol(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(h0("summerCard").hidden=!n,n&&Ae!==o){let a=tl(o);h0("keepsake").src=a,h0("savePrint").href=a,h0("copyMission").dataset.link=Mn.address,h0("viewPrint").onclick=el,Ae=o}if(Ae&&Ae!==o&&ya(),e!=="end"||o?.phase!=="done")return;h0("panel").querySelector("h2").textContent="한 정거장 더",A1("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let r=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(a=>W1[a]).join(" · ")+"</div>":"";h0("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([a,i])=>"<span><strong>"+i+"</strong>"+a+"</span>").join("")+"</div>"+r}var Aa={};Pa(Aa,{actRescue:()=>_r,alleyEnding:()=>Ta,alleyHUD:()=>ka,echoAction:()=>a1,echoCoach:()=>wa,echoControls:()=>Mr,echoDestination:()=>xr,echoEnding:()=>Sa,echoHUD:()=>za,echoPrompt:()=>br,echoText:()=>ga,endingShot:()=>$t,instructions:()=>Ma,loadSide:()=>Zr,openPaper:()=>p1,paperAction:()=>Ar,paperCoach:()=>qr,paperControls:()=>Cr,paperPrompt:()=>zr,paperRoute:()=>yt,paperText:()=>Ir,rescueControls:()=>Er,rescuePrompt:()=>eo,rescueTarget:()=>yn,rescueText:()=>Nr,resetRescue:()=>vn,restartEcho:()=>un,rollCredits:()=>yr,saveSide:()=>Or,startEcho:()=>mr,startRescue:()=>v1,updateEcho:()=>kr,updatePaper:()=>Br,updateRescue:()=>Ur});function nl(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return wo(e,e.truck.z+e.truck.v*.44);case"pass":return F0+C0[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return U0[Pt(e.primary)].lane;default:return 0}}function wa(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=nl(t),r=t.steeringAssist&&t.lane!==null?-t.lane:p0(t.z)-t.x;if(n&&Math.abs(n-r)>1.93){let a=n>r;return{code:a?"KeyD":"KeyA",msg:(a?"→ ":"← ")+(e?"한 번":"짧게 "+(a?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&dn(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function ga(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",r=n+"   ·   "+o+" / 3",a=p0(t.z)-t.x;if(e.phase==="seek"){let i=Math.round(dn(t)),p=t.z<C0[o].open&&i<=56;return[r,Math.abs(a-Ct(e))>1.86?"발신차 뒤로 이동":i>51?"발신차 따라잡기":p?"속도 유지":"신호 수신 중",p?"수신 구간까지  "+Math.ceil(C0[o].open-t.z)+" m":"간격  "+i+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[r,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[r,(C0[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[r,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+U0[oe(t)].name+"  ·  "+Math.max(0,Math.round(ee-t.z))+" m"]:e.phase==="bonus"?[n,U0[Pt(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(Te-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(hn-t.z))+" m"]}var Bt=t=>document.getElementById(t),re=(t,e)=>{Bt(t).textContent!==e&&(Bt(t).textContent=e)};function Ma(t,e){let o=t.rescue;if(st(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let a=n.direction>0?"D":"A";return{code:"Key"+a,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+a)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||eo(t)==="같이 탑승")||o.phase==="trail"&&v0(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+eo(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function ka(t,e){let o=t.stage===6?t.rescue:null;Bt("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let r=o.next,a=st(o);if(Bt("turnPanel").classList.toggle("onFoot",!a),a){let i=r?r.enter-o.u:1/0,p=i<=55&&!o.locked&&!o.manual;re("turnLead",o.leg?"귀환":"수색"),re("turnStatus",o.safe+" / 7"),Bt("turnRange").hidden=!p,Bt("turnPanel").classList.toggle("confirmed",o.locked),p&&(Bt("turnNeedle").style.left=q((55-i)*100/55,.5,99.5)+"%"),re("turnName",o.locked?"방향 입력 완료":r?(r.direction===1?"↱  ":"↰  ")+ze(r.direction)+"  "+Math.max(0,Math.round(i))+" m":o.leg?"219번 정류장":"달빛 사진관")}else re("turnLead","보리"),re("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),Bt("turnRange").hidden=!0,re("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Ta(t){let e=t.rescue;Bt("panel").querySelector("h2").textContent="마지막 승객",re("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),re("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(r=>r>=8).map(r=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][r-8]);Bt("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([r,a])=>"<span><strong>"+a+"</strong>"+r+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var K0=t=>document.getElementById(t),P1=(t,e)=>{K0(t).textContent!==e&&(K0(t).textContent=e)};function za(t){let e=t.echo,o=t.stage===7;if(K0("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,r=n==="ready",a=n==="pass",s=n==="route"?oe(t):n==="bonus"?Pt(e.primary):null,c=C0[e.index],f=n==="seek"&&Math.abs(Ct(e)-F0)>2.15,l=r?"접속 가능":a?c.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?f?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";K0("echoHUD").dataset.tone=s||(r||a?"active":n),P1("echoLabel",l),K0("echoLabel").hidden=!!s,K0("echoValue").hidden=!!s,K0("echoOptions").hidden=!s,s&&(K0("echoStation").classList.toggle("marked",s==="station"),K0("echoShuttle").classList.toggle("marked",s==="shuttle"));let h=a?1-e.readTime/7.5:f?Math.min(1,e.tracking/1.325):r?1:e.cached||e.hold;K0("echoProgress").hidden=!!s||n==="return"||n==="home",K0("echoFill").style.width=100*h+"%",P1("echoValue",a?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let u=0;u<3;u++)K0("packets").children[u].classList.toggle("read",u<e.index)}function Sa(t,e,o){let n=t.echo,r=n.primary==="station";K0("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":r?"한 층의 불빛":"막차는 간다",P1("story","유령 주파수  ·  "+U0[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let i=(r?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([f,l])=>'<div class="quote"><span class="portrait" data-face="'+Bn[f].tile+'"></span><div><b>'+Bn[f].name+"</b><p>"+l+"</p></div></div>").join(""),p=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",s='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+p+"</p></div></div>",c=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);K0("outcome").innerHTML=i+s+c+e}export{Sc as alleyDecor,ac as callCamera,sc as callHUD,$i as createGarage,o1 as createHead,ci as drivingSuit,xc as echoScene,Cc as hallMap,Oc as openSummer,fc as paperCamera,lc as paperScene,rc as poseLastCall,Oi as runner,vi as seatedAscent,Nc as steelScene,Aa as stories,Jc as summerHUD,ol as summerPanel,Yc as summerScene};
