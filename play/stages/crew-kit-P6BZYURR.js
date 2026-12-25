import{A as Tt,B as js,C as Lr,D as Fo,E as jr,G as Ds,a as xs,b as mo,c as bs,e as Wt,f as g0,g as xo,h as In,i as Re,j as gs,k as vs,l as xe,n as be,o as Bs,x as qs,y as Ls}from"./chunk-O5B2TOWG.js";import{E as zs,F as Ss,G as As,H as at,I as Rt,J as St,K as L,L as H,M as xt,N as Ps,R as qn,S as tt,a as as,j as Gt,k as bo,l as ke,m as Te,n as ws,o as Bn,p as Wo,q as o0,r as n0,s as Ms,t as ks,w as Ts}from"./chunk-PNL74LOJ.js";import{A as ho,B as Cs,C as qr,K as Is,b as Ar,c as we,d as Xt,m as Ie,o as Ir,p as ms}from"./chunk-OD4TGGTG.js";import"./chunk-54Y3D2OD.js";import{a as _o,b as ys}from"./chunk-23PWMNO2.js";import{j as Z,n as ut,o as me,u as Bt}from"./chunk-RDQVKA6J.js";import{N as Ln,O as ge,P as ze,i as so,j as io,x as Pr}from"./chunk-YVPOBL6S.js";import{A as ae,Aa as po,Ba as Pn,C as kn,Ca as uo,F as At,Ga as Cr,H as Tn,Ia as b0,Ja as Cn,K as no,L as I0,M as kt,N as ro,P as nt,Q as zn,Qa as Br,R as _t,Sa as Vt,T as cs,Ta as go,U as ao,V as pt,W as O,X as ls,Y as _,Z as rt,_ as Sn,a as mt,aa as E,ba as fs,ca as de,d as yn,e as wn,ea as ps,f as p0,fa as Dt,g as Xe,ga as us,i as u0,ia as Y,j as zr,ja as Ve,l as Ce,la as hs,m as Mn,ma as An,na as m0,o as h0,p as oo,pa as co,q as U,qa as Me,ra as lo,s as ss,sa as se,t as Zt,ta as Je,u as Sr,ua as $e,v as d0,va as fo,wa as t0,xa as e0,y as is,ya as x0,za as ds}from"./chunk-FQHHF6NC.js";import{a as Dc,d as Ze,e as Tr,f as rs,h as $,i as q}from"./chunk-ESC5ABED.js";function Dr(t,e){let o=new Float32Array(t.length);for(let n=0;n<e.length;n+=3){let a=3*e[n],i=3*e[n+1],s=3*e[n+2],c=t[s]-t[i],r=t[s+1]-t[i+1],f=t[s+2]-t[i+2],l=t[a]-t[i],p=t[a+1]-t[i+1],h=t[a+2]-t[i+2],u=r*h-f*p,d=f*l-c*h,m=c*p-r*l;o[a]+=u,o[a+1]+=d,o[a+2]+=m,o[i]+=u,o[i+1]+=d,o[i+2]+=m,o[s]+=u,o[s+1]+=d,o[s+2]+=m}for(let n=0;n<o.length;n+=3){let a=o[n],i=o[n+1],s=o[n+2],c=1/(Math.sqrt(a*a+i*i+s*s)||1);o[n]=a*c,o[n+1]=i*c,o[n+2]=s*c}return o}function vo(t){t.setAttribute("normal",new _t(Dr(t.attributes.position.array,t.index.array),3))}var{sin:Gc,cos:Vc,PI:Gr}=Math,bt=(t,e)=>Math.sign(t)*Math.abs(t)**e,Gs=t=>Math.max(0,Math.min(1,t)),It=t=>{let e=Gs(t);return e*e*(3-2*e)};function Ft(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let a=t[n],i=t[n+1],s=t[Math.max(0,n-1)],c=t[Math.min(o,n+2)],r=i[0]-a[0],f=Gs((e-a[0])/r),l=f*f*(3-2*f),p=[];for(let h=1;h<a.length;h++){let u=(i[h]-s[h])/(i[0]-s[0]),d=(c[h]-a[h])/(c[0]-a[0]);p.push(a[h]+(i[h]-a[h])*l+r*f*(1-f)*((1-f)*u-f*d))}return p}var Vr=new Map;function Rc(t){return Vr.has(t)||Vr.set(t,new kt(t)),Vr.get(t)}var Uo;function B0(){return Uo||(Uo=new pt({vertexColors:!0,shininess:22,specular:2368298,side:O}),Uo.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},Uo)}function Ht(t=1){let e=[],o=[],n=[],a=[],i=[];function s(l,p){let[h,u,d,m=1]=l;e.push(h*t*.001,u*.001,d*.001);let b=Rc(p);o.push(b.r*m,b.g*m,b.b*m)}function c(l,p,h,u,{flip:d=!1,loop:m=!1}={}){let b=d!==t<0;i.push({vertex:e.length/3,offset:n.length,n:l,m:p,reverse:b});for(let x=0;x<=p;x++){let g=x/p,v=e.length/3;for(let y=0;y<=l;y++){let w=y/l,M=h(w,g,y,x),k=e.length/3;if(s(M,typeof u=="function"?u(w,g,M):u),y&&x){let A=k-l-2,P=A+1,z=k-1;b?n.push(A,z,k,k,P,A):n.push(A,P,k,k,z,A)}}m&&a.push([v,v+l])}}function r(l,p,h,u=16,d=5,m=1){let b=new d0(l.map(v=>new U(...v))),x=b.computeFrenetFrames(u,!1),g=b.getSpacedPoints(u);c(d,u,(v,y,w,M)=>{let k=g[M],A=x.normals[M],P=x.binormals[M],z=typeof p=="function"?p(y):p,C=z*Vc(2*Gr*v),T=z*Gc(2*Gr*v)*m;return[k.x+C*A.x+T*P.x,k.y+C*A.y+T*P.y,k.z+C*A.z+T*P.z,.92+.08*Math.cos(2*Gr*v)]},h,{loop:!0})}function f(){let l=new rt;l.setAttribute("position",new _(e,3)),l.setAttribute("color",new _(o,3)),l.sheets=i,l.setIndex(n),vo(l);let p=l.attributes.normal,h=new U,u=new U;for(let[d,m]of a)h.fromBufferAttribute(p,d).add(u.fromBufferAttribute(p,m)).normalize(),p.setXYZ(d,h.x,h.y,h.z),p.setXYZ(m,h.x,h.y,h.z);return l}return{grid:c,cord:r,finish:f,get count(){return e.length/3}}}function r0(t,e,o){let n=new E(e,B0());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:He,cos:yo,PI:v0,abs:Kf,exp:Vs}=Math,Hc=2237233,wo=1382178,Nc=11824193,_c=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function Wc(t,e){let{grid:o,cord:n,finish:a}=Ht(t),i=e&&t<0,s=i?.743:e?.889:1,c=i?99:e?123:142,r=i?163:e?171:141,f=i?13:e?5:-5;function l(u,d,m=0){let[b,x,g]=Ft(_c,d),v=bt(yo(u),.613),y=bt(He(u),.733),w=1.7*yo(y*10.91-d*4.44)+1.32*He(d*11.26+y*9.73),M=2.91*Vs(-(((d-.29)/.08)**2)),k=r+d*c+y*(2.37+2.54*d),A=f+y*(b*s+1.19*He(d*17.16+y*8.17))-3.76*y*Vs(-((v/.32)**2));return[g+16-.00283*A*A+v*(x+m+w-M)-d*3.19,-k,A,.765+.15*v+.066*w-.124*M]}o(40,22,(u,d)=>l(u*v0*2,d),(u,d)=>d<.109||d>.9?wo:e?3749440:3224131,{loop:!0});for(let u of[0,1])o(40,5,(d,m)=>{let[b,x,g]=l(d*2*v0,u),v=m*.986;return[b+(59-b)*v,x-(u?2:-2)*He(m*v0),g+(f-g)*v]},Hc,{loop:!0,flip:!u});function p(u,d,m=0){let b=1.39*u*(1-.14*d**8),x=.016+d*(.345-.095*u*u)+.03*yo(1.7*b),g=l(b,x,3.2+4.9*x+m);return g[1]+=6.89*(1-d),g[3]=.858+.13*He(d*v0)+.079*yo(4.1*b),g}o(26,11,(u,d)=>p(2*u-1,d),(u,d)=>d>.92?wo:3947339);let h=(u,d)=>Array.from({length:u+1},(m,b)=>d(b/u));for(let u of[.786,.966])n(h(19,d=>p(d*1.945-.972,u,.48)),u<.9?.66:1.26,u<.9?7758934:wo,27,5);for(let u of[-1,1])n(h(13,d=>l((.93+.046*He(d*v0))*u,.313+.632*d,1.39)),1.32,wo,19,5),n(h(13,d=>l(.853*u,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(u,d)=>{let m=p((u-.5)*.286,d*.747+.446,3.23+He(v0*d)*2.11);return m[0]+=d**4*5,m},(u,d)=>d>.63&&d<.8?e?Nc:9733749:wo);for(let u of[-1,1]){let[d,m,b]=p(u*.483,.557,1.025);o(12,7,(x,g)=>{let v=2*v0*x,y=v0*(g*.963+.018);return[d+1.896*yo(y),m+4.64*yo(v)*He(y),b+4.64*He(v)*He(y)]},(x,g)=>g>.288&&g<.46?6445147:wo,{loop:!0,flip:!0})}return a()}var Rr=new Map;function jn(t,e,o=!1){let n=e*(o?2:1);Rr.has(n)||Rr.set(n,Wc(e,o)),r0(t,Rr.get(n),"Canvas pouch")}function Ne(t,e,o,n){let a=new Xe;return a.position.set(e,o,n),t.add(a),a}function Eo(t,e,o,n,a,i=.061,s=1,c=null){let r=e.geometry,f=r.attributes.position,l=new Uint16Array(f.count*4),p=new Float32Array(f.count*4);for(let m=0;m<f.count;m++){let b=Math.max(.024,i-.367*f.getZ(m)*s),x=(n.position.y-f.getY(m))/b,g=It(.5+x*.5);if(c){let v=1-.68*It(.5+f.getZ(m)/.115),y=v*(1-It(Math.abs(x))),w=v*It(x)+(1-v)*g;p[4*m]=Math.max(0,1-w-y),p[4*m+1]=w,p[4*m+2]=y,l[4*m+2]=p[4*m+2]?2:0}else p[4*m]=1-g,p[4*m+1]=g;l[4*m+1]=p[4*m+1]?1:0}r.setAttribute("skinIndex",new ao(l,4)),r.setAttribute("skinWeight",new _(p,4)),r.translate(o.position.x,o.position.y,o.position.z);let h=[o.position,o.position.clone().add(n.position)].map(m=>new At().makeTranslation(-m.x,-m.y,-m.z)),u=[o,n];c&&(u.push(c),h.push(h[1].clone()));let d=new p0(r,e.material);return d.name=a,d.bind(new u0(u,h),new At),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:Hr,sin:q0,PI:L0}=Math,Fc;function Uc(){let{grid:t,cord:e,finish:o}=Ht();function n(i,s,c=0){let r=Math.max(0,1-i*i-s*s);return[i*(59+6*s),76*s+2,-52-26*r+30*i*i-6*s-c]}let a=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[i,s]of a.entries())t(48,s.length-1,(c,r,f,l)=>{let p=c*2*L0,[h,u]=s[l],d=h*bt(Hr(p),.87),m=h*bt(q0(p),.87),b=n(d,m,u);return b[3]=.8+.28*q0(L0*r)+.064*Hr(26*d)*q0(18*m),l||(b[2]-=i?0:14),b},(c,r)=>i===0?r<.47?2500398:1645089:r<.62?4211530:r<.89?2632499:1184799,{loop:!0});for(let[i,s,c]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let r=Array.from({length:41},(f,l)=>n(i*bt(Hr(L0*l/20),.87),i*bt(q0(L0*l/20),.87),s));e(r,.998,c,66,5)}for(let i=-2;i<=2;i++){let s=(r,f,l)=>{let p=(r-.5)*(1.23-.106*i*i),h=i*.215-.063+.218*p*p+f;return n(p,h,10.91+(1-p*p)*l)};t(26,10,(r,f)=>s(r,(f-.5)*.157,6.872*q0(L0*f)**1.06*Math.max(0,q0(L0*r))**.51),(r,f)=>f>.79?2697776:5066578,{flip:!0});let c=Array.from({length:13},(r,f)=>s(f/12,.099,1.48));e(c,r=>.411+.83*q0(L0*r),1710884,16,5)}for(let i of[-1,1])e([n(.036*i,.559,12.2),n(.18*i,.589,12.2)],1.59,15106882,5);return o()}function Rs(t){r0(t,Fc??(Fc=Uc()),"Ascent • impact pad")}function Dn(t,e,o,n,a){let i=new is(new ImageData(new Uint8ClampedArray([...o,255]),1,1));i.colorSpace=Ve,i.anisotropy=n,i.needsUpdate=!0;let s=0,c=!1,r=!1,f;async function l(h,u){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=h;try{await d.decode()}catch{u===2&&s<2&&!t.startsWith("data:")&&(window.addEventListener("online",p),r||(r=!0,f=setTimeout(p,3e3)));return}finally{u===2&&(c=!1)}s>=u||(s=u,i.dispose(),i.image=d,i.needsUpdate=!0,performance.mark(a+(u===1?"-small":"-full")),s===2&&(clearTimeout(f),window.removeEventListener("online",p)))}function p(){c||s===2||(clearTimeout(f),c=!0,l(t,2))}return l(e,1),p(),i}var Hs="data:image/webp;base64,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";var{sin:ie,cos:Gn,PI:a0,abs:Nr,exp:Qc}=Math,D0=1185054,j0=1843245,Ns=3159881,Vn=4671569,_r=13529404,Oc=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],Yc;function Kc(){let{grid:t,cord:e,finish:o}=Ht(),n=(c,r)=>Array.from({length:c+1},(f,l)=>r(l/c)),a=c=>Qc(-c*c),i=(c,r,f=0)=>{let[l,p,h]=Ft(Oc,r),u=bt(ie(c),.696),d=bt(Gn(c),.678),b=(a((r-151)/17)+a((r-244)/24)+.76*a((r-51)/33))*(1.82*ie(13.1*c+.32*r)+1.13*ie(19*c-.196*r))+.92*Gn(7.9*c+.162*r);return[u*(l+f+b),156-r+1.52*ie(7*c+.041*r)*Nr(u),h+d*(p+f+b),.887+.093*b+.114*d]};t(64,58,(c,r)=>i(a0*2*c,r*306),(c,r)=>r<.04||r>.931?j0:Nr(ie(2*a0*c))>.87?2632764:3290182,{loop:!0,flip:!0});for(let c of[0,306])t(56,5,(r,f)=>{let[l,p,h]=i(2*a0*r,c);return[l*(1-.998*f),p+(c?-1:1)*ie(a0*f),h+(36-h)*f]},j0,{loop:!0,flip:!c});function s(c,r,f=0){let l=c*2-1,p=2*r-1,h=1-.211*Nr(p)**3.91;return[l*96*h,122-r*246-7.9*l*l+3.29*ie(l*a0),111+8.7*(1-l*l)-2.9*p**4-12.92*l**4+f,.92+.061*Gn(11*l+r*7.31)]}t(38,42,(c,r)=>s(c,r),(c,r)=>c<.052||c>.948||r<.062||r>.934?j0:2632504,{flip:!0});for(let c of[0,1]){let r=.02+.036*c,f=[...n(36,l=>s(r+(1-2*r)*l,r,1)),...n(35,l=>s(1-r,r+(1-2*r)*(l+.02)/1.02,1)),...n(26,l=>s(1-r-(1-2*r)*(l+.02)/1.02,1-r,1)),...n(35,l=>s(r,1-r-(1-2*r)*(l+.02)/1.02,1))];e(f,c?1.03:3.04,c?Vn:D0,139,6)}for(let c of[-1,1]){let r=function(u,d,m=0){let b=c*(1.151+.772*(1-u)**10+.205*u**8+.087*ie(u*5.3)+m);return i(b,10+282*u,d)};for(let u of[-.043,.043])e(n(31,d=>r(d,2.2,u)),2.87,D0,61,7);e(n(32,u=>r(u,2.91)),1.94,6906730,61);let f=c<0?.195:.289,[l,p,h]=r(f,4.38);e([[l,p+7,h],[l+4*c,p+1,h+4],[l,p-8,h+2]],3.25,Vn,8,6),e([[l,p+2,h+5],[l+8*c,p-15,h+6],[l+9*c,p-30,h],[l+5*c,p-27,h],[l+2*c,p-8,h+5]],1.57,_r,17,5);for(let u of[138,249]){let d=(m,b)=>i(c*(.646+1.83*m),u+b*25.4-5.1*ie(4.63*m),5.75);t(29,7,d,(m,b)=>b<.2||b>.8?D0:j0,{flip:c>0});for(let m of[.116,.86])e(n(19,b=>d(b,m)),.713,Vn,28,4);for(let m of[0,.99])e(n(7,b=>i(c*(.73+b*.289),u+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,b=>i(c*m,u+25.5*b-3,9)),2.37,6444891,7);e(n(6,m=>i(c*.911,u+25.53*m-3,9.26)),1.81,_r,8)}t(18,21,(u,d)=>{let m=c*(1.506+.541*(u-.5));return i(m,171+d*91,5.31+6.13*ie(d*a0))},(u,d)=>d<.08?D0:d<.16?11186357:d<.198?_r:j0,{flip:c>0})}for(let[c,r,f]of[[65,71,43],[-54,78,38]])t(48,8,(l,p)=>{let h=2*a0*l,u=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(p*8)];return[r*u*bt(Gn(h),.415),c+f*u*bt(ie(h),.403),122.63+(p>.55?3.23*ie((p-.55)*11):0)-52*Math.max(0,p-.75)*2]},(l,p)=>p<.581?j0:p<.724?Vn:D0,{loop:!0,flip:!0});return o()}function _s(t){r0(t,Yc??(Yc=Kc()),"219 • field receiver")}function Ws(t,e){let{grid:o,cord:n,finish:a}=Ht();for(let s of[-1,1]){let c=[];for(let l=0;l<=8;l++){let p=l/4-1,h=(d,m,b)=>[d*s,m,b],u=(d,m,b,x)=>e(d,(m+p*b)*s,x).map(g=>g*1e3);c.push([h(93,158+p*13,138),h(135,141+p*12,83),h(157,128+p*12,49),h(168,127+p*13,5),h(161,134+p*13,-35),h(147+p*4,153+p*11,-60),u(441,88,7,.011),u(415,85,7,.012),u(391,84,8,.011),u(360,85,9,.013),u(328,89,11,.014),u(308,81,12,.014),u(284,78,12,.014),u(258,78,14,.013),u(243,76,12,.014),h(103+p*19,472-p*6,-27),h(102+p*19,481-p*5,4),h(102+p*18,471-p*5,41),h(101+p*17,453-p*4,66),h(89+p*18,415,92),h(76+p*16,395,119),h(68+p*15,371,142)])}let r=c.map(l=>l.map((p,h)=>[h,...p])),f=(l,p)=>Ft(r[l],p*(r[l].length-1));o(8,72,(l,p,h)=>[...f(h,p),.76+.218*ie(l*a0)],l=>l<.14||l>.86?j0:Ns,{flip:s>0});for(let l of[0,8,2,6])n(Array.from({length:49},(p,h)=>f(l,h/48)),l===0||l===8?1.78:.621,l===0||l===8?D0:6707019,62,4)}let i=(s,c)=>e(285+11*c+1.58*ie(s*a0),-83+s*166,.024).map(r=>r*1e3);o(41,6,i,(s,c)=>c<.18||c>.82?D0:Ns);for(let s of[.12,.88])n(Array.from({length:28},(c,r)=>i(r/27,s)),.872,5524296,36,4);r0(t,a(),"219 • padded straps")}var{sin:te,cos:Qo,PI:ce,exp:Zc,abs:sp}=Math,G0=t=>Zc(-t*t),Rn=1381922,Xc=2368563;var Hn=3618630,Fs=2697010,Us=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],Jc=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],$c=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function tl(t){let e=Ht(t),{grid:o,cord:n}=e,a=[],i=[[0,0,0]],s=[-1],c=(x,g,v,y=0)=>{let w=i.length;return i.push([x*t,g,v]),s.push(y),w},r=(x,g,v=0)=>{let[y,w,M]=Ft(Jc,g),k=Qo(x),A=te(x),P=2.77*G0((g-57)/23)*Math.max(0,-A);return[bt(k,.81)*(y+v)+.85*te(g*.066),-g,M+bt(A,.87)*(w+P+v)]};o(32,34,(x,g)=>{let v=2*ce*x,y=-33+136*g;return[...r(v,y,.37*te(y*.65+1.83*v)),.817+.17*Math.max(0,Qo(v))]},(x,g)=>g<.41?Rn:Xc,{loop:!0}),o(36,10,(x,g)=>r(x*ce*2,-20+31*g+5*te(x*2*ce),2.1+1.46*te(g*ce)),(x,g)=>g<.18||g>.82?Hn:Rn,{loop:!0}),o(14,7,(x,g)=>{let v=(x-.5)*1.57;return r(v,-14+19*g+5*te(v),4.25+1.93*te(g*ce)*te(x*ce))},Hn);for(let x of[0,6.4])n(Array.from({length:8},(g,v)=>r(-.38+.12*v,x-11+.37*v,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(v,y)=>{let w=Math.abs(v-.5)*2,M=33+10*w**2+(Us[x][0]-28-15*w**2)*y,k=(x-1.5)*.479+(v-.5)*(.289+.193*y)*(.578+.42*te(ce*y)),A=5.13*G0((y-.72)/.273)+2.31*y;return[...r(k,M,.53+A*te(ce*v)**.77*te(ce*y)**.52),.767+.231*te(ce*v)]},x%2?3552322:3158334);let g=Array.from({length:9},(v,y)=>r((x-1.5)*.477-.169-.046*te(y*ce/8),32+y*6.1,1.07));n(g,.74,x%2?6443329:1316641,11,4)}let f=e.count;for(let[x,[g,v,y,w,M,k]]of Us.entries()){let A=c(0,-g,k);c(0,-g-v,k,A),c(0,-g-v-y,k,A+1);let P=v+y+w,z=e.count,C=(T,S,j=0)=>{let I=M*(1.036-.197*S+.065*G0((S-.44)/.082)+.071*G0((S-.76)/.086)),G=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,S)-.854)/.146)**2)),B=I*G+j;return[Qo(T)*B,-g-P*S,k+te(T)*B*.944+(x-1.5)*1.68*S]};o(14,22,(T,S)=>{let j=.048*Qo(S*79)*G0((S-.45)/.109),I=C(ce*2*T,S,j*6),G=.95-.17*G0((S-.45)/.041)-.16*G0((S-.762)/.041)+j;return[...I,G]},(T,S)=>S>.835?Rn:Math.cos(T*2*ce)>-.07?Fs:1776677,{loop:!0});for(let T of[-1,1])n(Array.from({length:10},(S,j)=>C(T*1.234,.018+j*.101,.09)),.49,Hn,14,4);a.push([z,e.count,A])}let l=c(-10,-48,-23);c(-23,-72,-40,l),c(-28,-99,-48,l+1);let p=e.count,h=(x,g,v=0)=>{let y=34+g*85,[w,M,k]=Ft($c,y);return[w+(k+v)*Qo(x),-y,M+(k+v)*te(x)]};o(19,26,(x,g)=>h(2*ce*x,g),(x,g)=>g>.682?Rn:Fs,{loop:!0}),n(Array.from({length:11},(x,g)=>h(-1.33,g*.087,.1)),.65,Hn,16,5),a.push([p,e.count,l]);let u=e.finish(),d=u.attributes.position,m=new Uint16Array(d.count*4),b=new Float32Array(d.count*4);for(let x=0;x<f;x++)b[x*4]=1;for(let[x,g,v]of a)for(let y=x;y<g;y++){let w=d.getY(y)*1e3,M=0;for(;M<2&&w<(i[v+M][1]+i[v+M+1][1])*.5;)M++;let k=v+M,A=It(.5+(i[k][1]-w)/(M?13:21)),P=y*4;m[P]=A<1?s[k]:k,m[P+1]=A>0&&A<1?k:0,b[P]=A===1?1:1-A,b[P+1]=A===1?0:A}return u.setAttribute("skinIndex",new ao(m,4)),u.setAttribute("skinWeight",new _(b,4)),{geometry:u,parents:s,joint:i}}var Wr=new Map;function Nn(t,e){Wr.has(e)||Wr.set(e,tl(e));let{geometry:o,parents:n,joint:a}=Wr.get(e),i=a.map(()=>new Xe),s=[];for(let r=0;r<i.length;r++){let f=i[r],l=n[r];f.name=(e<0?"Left":"Right")+" glove "+r,f.position.fromArray(a[r]).multiplyScalar(.001),s.push(new At().makeTranslation(-f.position.x,-f.position.y,-f.position.z)),r&&f.position.sub(new U().fromArray(a[l]).multiplyScalar(.001)),(r?i[l]:t).add(f)}let c=new p0(o,B0());c.name=e<0?"Left glove":"Right glove",c.userData.keep=!0,c.frustumCulled=!1,c.bind(new u0(i,s),new At),t.add(c),t.userData.grip=(r,f=r,l=0)=>{for(let p=0;p<4;p++){let h=1+p*3,u=p?r+(p-1)*l:f;i[h].rotation.set((1.5-p)*.036*(1-u),0,-e*(.046+(.85+p*.064)*u)),i[h+1].rotation.z=-e*(.054+1.28*u),i[h+2].rotation.z=-e*(.026+.875*u)}i[13].rotation.set(-.23*r,.27*e*r,-e*.096),i[14].rotation.set(-.416*r,0,.122*e*r),i[15].rotation.x=-.194*r},t.userData.grip(.267)}var el=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],ol=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function Fr(t,e,o,n,a){let i=Ft(t?ol:el,e),s=n?-a:a;return i[(n?0:2)+(s>0?1:0)]+s*o*i[4]}var{abs:pp,sin:ee,cos:ve,PI:Ct,exp:Qr}=Math,Es=1316386,Qs=2301736,nl=3354683,Os=4736338,rl=4405568,Ys=12348983,al=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],sl=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function Zs(t,e,o,n=0){let[a,i,s]=Ft(t,e),c=ee(o),r=ve(o),f=bt(c,.843),l=bt(r,.787),p=(s-i)*.5-l*((s+i)*.5+n),h=It((-e-12)/41),u=.103*Qr(-(((p+18)/39)**2))*(1-.7*c),d=a*(1+h*(.095*r-.06-u))+n,m=f*d-8*h*It((-p-104)/78)+2.1*h*r,b=h*(8.2*It((-p-149)/49)+2.3*It((p-41)/30));return[m,e+b,p]}var _e=(t,e,o=0)=>Zs(al,t,e,o),Ur=(t,e,o=0)=>Zs(sl,t,e,o),Ks=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*Ct/e));function il(t=1){let{grid:e,cord:o,finish:n}=Ht(t);e(52,50,(r,f)=>{let l=-78+177*f,p=r*2*Ct,h=.77*ve(l*.321+.37*ee(p*7))*Qr(-(((l-16)/32)**2));return[..._e(l,p,h),.92+.066*ee(4*p+l*.051)+h*.054]},(r,f)=>f<.42?Qs:nl,{loop:!0}),e(54,16,(r,f)=>Ur(-92+25*f,2*Ct*r),Es,{loop:!0}),e(54,5,(r,f)=>Ur(-84+8*f,2*Ct*r,1.21),Os,{loop:!0}),e(54,2,(r,f)=>{let[l,p,h]=Ur(-92,2*Ct*r);return[l*(1-.997*f),p,-62+(h+62)*(1-.997*f),.73]},Es,{loop:!0}),e(56,12,(r,f)=>{let l=r*Ct*2,p=It((ve(l)-.31)/.61),h=It((-ve(l)-.19)/.69),d=-74+(-58+17.9*p+31.9*h+74)*f;return[..._e(d,l,1.9+2.1*ee(f*Ct)),.83+.16*ee(Ct*f)]},2368817,{loop:!0}),o(Ks(r=>_e(-58+17.9*It((ve(r)-.31)/.61)+31.9*It((-ve(r)-.19)/.69),r,2.24)),1.08,Os,64),e(50,15,(r,f)=>{let l=r*2*Ct,p=52+f*43+6*ve(l),h=2.2+4.1*ee(Ct*f)-5.8*It((f-.84)/.16);return[..._e(p,l,h),.83+.17*ee(f*Ct)]},(r,f)=>f>.88?Qs:3157817,{loop:!0}),e(52,5,(r,f)=>_e(95+6*ve(2*Ct*r)-16*f,2*Ct*r,-3.5-12*f),1447456,{loop:!0}),o(Ks(r=>_e(54+6*ve(r),r,3)),1.26,1710115,49);let a=(r,f,l=0)=>_e(r,f,2.7+3.94*Qr(-((f/.319)**2))+l);e(16,32,(r,f)=>a(-37+131*f,(r-.5)*.98),2434100);let i=[65,44,23,4,-12,-25,-34],s=[.635,.63,.625,.583,.543,.502,.459];for(let r of[-1,1]){let f=l=>r*(.412+.132*l);e(11,32,(l,p)=>{let h=-38+105*p,u=f(p)+r*(.51+.136*Math.sin(Ct*p))*l;return a(h,u,1.95+.59*ee(Ct*l))},rl);for(let l of[.048,.44]){let p=Array.from({length:17},(h,u)=>a(-37.4+104*u/16,f(u/16)+r*l,2.29));o(p,.73,l>.3?8218712:1513253,22,4)}for(let[l,p]of i.entries()){let h=r*s[l],u=(y,w,M)=>y.map((k,A)=>(k-w[A])/M),d=u(a(p+.2,h,3),a(p-.2,h,3),.4),m=u(a(p,h+.006,3),a(p,h-.006,3),.012),b=Math.hypot(...d),x=d.reduce((y,w,M)=>y+w*m[M],0)/b,g=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(y,w)=>{let M=Ct*2*y,k=2.3+2.17*w,A=k*ve(M)/g;return a(p+(k*ee(M)-x*A)/b,h+A,3+ee(w*Ct)*.981)},l<2?Ys:8746339,{loop:!0}),l===i.length-1){r===1&&o(Array.from({length:12},(y,w)=>a(p,h*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let v=Array.from({length:11},(y,w)=>{let M=w/10,k=ee(M*Ct),A=p*(1-M)+i[l+1]*M,P=h*(1-M)-r*s[l+1]*M;return a(A,P,4.73+k*(r===1?4.95:1.63))});o(v,1.87,l===0?9327670:5589330,13,6)}}e(8,23,(r,f)=>_e(-32+117*f,Ct+(r-.5)*.362,4.8+1.07*ve((r-.5)*Ct)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,Ys,18,7,1.43);for(let r of[-1,1]){for(let f of[0,.091])o(Array.from({length:18},(l,p)=>{let h=p/17;return _e(-48+h*103,r*(1.107+1.18*h+.14*ee(Ct*h)+f),2.66)}),.64,f?8614507:6509651,24,4);e(8,22,(f,l)=>{let p=1.14+1.2100000000000002*l,h=-41+f*9.75+l*72;return _e(h,p*r,2.29+ee(Ct*f))},4866372)}function c(r,f,l,p,h,u=0){let d=ve(h),m=ee(h);e(16,5,(b,x,g,v)=>{let y=b*2*Ct,w=[.85,.98,1,.96,.85,.01][v],M=l*w*bt(ee(y),.48),k=p*w*bt(ve(y),.48),A=[-87.4,-89.8,-94.7,-97.9,-99,-99][v];return[r+M*d-k*m,A+x*u,f+k*d+M*m,.93-.17*x]},1644578,{loop:!0})}for(let r of[-1,1]){for(let[f,l]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let p=f===8;c((p?29:f===0?24:f===1?29:f===2||f===3?31:38)*r-(p?4:0),l,9.45,9.4,-r*.236,p?5:0),f!==3&&c(r*(f===0?8.5:13.2)-(p?4:0),l-2,f===0?6.54:10.4,7.7,.372*r,p?4:0)}c(r*11-6,-187,11,9,.191*r,8)}return n()}var Er=new Map;function _n(t,e){return Er.has(e)||Er.set(e,il(e)),r0(t,Er.get(e),"field boot")}var cl;function ll(){let{sin:t,cos:e,exp:o,abs:n,PI:a}=Math,i=b=>o(-b*b),s=[],c=[],r=[],f=new kt(14459266),l=new kt(7025705),p=new kt,h=76,u=44;for(let b=0;b<=u;b++){let x=b/u,g=465+x*146;for(let v=0;v<h;v++){let y=v*2*a/h,w=t(y),M=e(y),k=n(w),A=Math.max(0,M),P=Math.acos(M),z=i((P-.256-1.81*x)/.183)*i((x-.435)/.496),C=i((P-.544-1.856*x)/.273),T=i(k/.285)*i((x-.362)/.136)*A,S=3.51*z+1.738*T-1.513*C,j=i((x-.699)/.191),I=i(x/.211),G=40.25+15.3*I+7.29*j+2.74*x+S,B=41.35+9.21*I+6.28*j+6.18*i((x-.545)/.133)*A+2.45*x+S,V=w*G,W=-M*B+2.25-12.1*x+3.61*t(x*a);s.push(V*.001,g*.001,W*.001);let N=528+33*(1-A)+7*k-g,F=1/(1+o((N-6)/6.8)),Q=1/(1+o((g-489+10*A)/6)),X=.016*t(3.17*V+2.35*g)*e(W*1.07),it=.102+.714*F+.37*Q+.113*C-.059*z+.033*T+X;if(p.copy(f).lerp(l,Math.min(1,it)),c.push(p.r,p.g,p.b),b){let K=b*h+v,et=b*h+(v+1)%h;r.push(K-h,K,et,et,et-h,K-h)}}}let d=new rt;d.setAttribute("position",new _(s,3)),d.setAttribute("color",new _(c,3)),d.setIndex(r),d.computeVertexNormals();let m=new pt({vertexColors:!0,specular:2167826,shininess:24,side:O});return{geometry:d,material:m}}function Mo(t){let{geometry:e,material:o}=cl??(cl=ll()),n=new E(e,o);n.userData.keep=!0,t.add(n)}var Xs="./media/haesol-gear.jpg?v=27acb1399be4";var V0=2369078,le=1448229,En=7172483,Yo=13984043,Wn=1250334,Zo=3158077,Ko=2764869,Or=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),Fn=.001398,Oo,fl,Yr=()=>fl??(fl=St(7667703));function Ot(t,e=0,o=0,n=0){let a=new Y;return t.add(a),a.position.set(e,o,n),a}function Js(){if(Oo)return Oo;let t=Dn(Xs,Hs,[65,68,83],8,"gear");return Oo=new pt({map:t,specular:1512481,shininess:16,side:O}),Oo.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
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
    `)},Oo}function Un(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],a=t[o+1],i=q((e-n[0])/(a[0]-n[0]),0,1),s=t[Math.max(0,o-1)],c=t[Math.min(o+2,t.length-1)],r=f=>{let l=n[f]??0,p=a[f]??0,h=p-l,u=.5*(p-(s[f]??0)),d=.5*((c[f]??0)-l);return l+h*i*i*(3-2*i)+i*(1-i)*(u*(1-i)-d*i)};return[r(1),r(2),r(3),r(4),r(5)]}function Se(t,e,o,{side:n=1,power:a=.9,color:i=V0,crease:s=0,panels:c,warp:r,lining:f=null,surface:l=null,nu:p=24,nv:h=28}={}){let u=[],d=[],m=[],b=[],x=new kt,g=C=>{let T=Math.cos(C),S=Math.sin(C);return{a:C,co:T,sn:S,across:Or(S,a),depth:Or(T,a)}};function v(C,{a:T,co:S,sn:j,across:I,depth:G},B=0,V=Un(o,C)){let[W,N,F,Q,X]=V,it=s*(.43*Math.sin(C*.171+j*2.91+S*5.4)+.31*Math.cos(C*.307+j*4.64-S*2.14)+.226*Math.sin(C*.072+5*T)),K=r?.(C,S,j,I)||{},et=B+it*(K.wrinkle??1)+(K.swell||0),vt=Q*Fn+I*(W*Fn+et),ct=X*.001-G*((S>0?N:F)*.001+et);return[vt*n,(e-C-(K.hem||0))*Fn,ct]}let y=o[0][0],w=o.at(-1)[0];for(let C=0;C<2;C++){let T=C===0,S=Array.from({length:p+1},(j,I)=>g((I/p-.5+C)*Math.PI));for(let j=0;j<=h;j++){let I=y+(w-y)*j/h,G=Un(o,I);for(let B=0;B<=p;B++){let V=S[B],{co:W,across:N}=V,F=c?.(I,N,T,W)||{},[Q,X,it]=v(I,V,0,G);u.push(Q,X,it),d.push((F.x||354)/1246,1-(F.y??I)/1263),x.setHex(F.color??i),F.shade!==void 0&&x.multiplyScalar(F.shade);let K=(F.opacity??(c?.956:0))*q((Math.abs(W)-.065)/.31,0,1);m.push(x.r,x.g,x.b,K);let et=u.length/3-1;if(B&&j){let vt=et-p-2,ct=et-p-1,dt=et-1;n>0?b.push(vt,ct,et,et,dt,vt):b.push(vt,dt,et,et,ct,vt)}}}}if(f!==null){let C=p*2,T=C+1,S=u.length/3,j=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,f],[11,-.0074,0,f],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let I=0;I<j.length;I++){let[G,B,V,W]=j[I];for(let N=0;N<=C;N++){let F=(N/p-.5)*Math.PI,Q=v(y+G,g(F),B);if(u.push(Q[0],Q[1]+V,Q[2]),d.push(N/C*.66,I*.121),x.setHex(W),m.push(x.r,x.g,x.b,0),N>0&&I>0){let X=S+I*T+N;b.push(X-T-1,X-1,X,X,X-T,X-T-1)}}}}for(let C of[!1,!0]){if(f!==null&&!C)continue;let T=[];for(let W=0;W<2;W++){let N=(W*(h+1)+(C?h:0))*(p+1);for(let F=0;F<p;F++)T.push(N+F)}let S=u.length/3,j=0,I=0,G=0;x.setHex(i);for(let W of T){let[N,F,Q]=u.slice(W*3,W*3+3);u.push(N,F,Q),j+=N,I+=F,G+=Q,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let B=T.length,V=S+B;u.push(j/B,I/B,G/B),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let W=0;W<B;W++){let N=S+W,F=S+(W+1)%B;C===(n===1)?b.push(V,N,F):b.push(V,F,N)}}let M=new rt;if(M.setAttribute("position",new _(u,3)),M.setAttribute("uv",new _(d,2)),l){let C=new Float32Array(m.length/4*3);for(let T=0,S=0;T<m.length;T+=4)C[S++]=m[T],C[S++]=m[T+1],C[S++]=m[T+2];M.setAttribute("color",new _t(C,3))}else M.setAttribute("panel",new _(m,4));M.sheets=[0,1].map(C=>({vertex:C*(p+1)*(h+1),offset:C*6*p*h,n:p,m:h,reverse:n<0})),M.setIndex(b),vo(M);let k=M.attributes.normal,A=new U,P=new U,z=(p+1)*(h+1);for(let C=0;C<=h;C++)for(let T of[0,p]){let S=C*(p+1)+T,j=C*(p+1)+z+p-T;for(let I of[k,M.attributes.color])I&&(A.fromBufferAttribute(I,S).add(P.fromBufferAttribute(I,j)),I===k?A.normalize():A.multiplyScalar(.5),I.setXYZ(S,A.x,A.y,A.z),I.setXYZ(j,A.x,A.y,A.z))}return at(t,M,l||Js()),(C,T,S=.0018,j=!1)=>{let[I,,,G]=Un(o,C),B=Math.asin(Or(q((T-G)/I,-1,1),1/a));return v(C,g(j?Math.PI-B:B),S)}}function Pt(t,e,o,n,a=18){let i=new d0(e.map(s=>new U(...s)));return at(t,new ro(i,a,o,5),Rt(n))}function pl(t,e,o,n,a,i,s,c=1){let[r,f,l,p]=s,h=new mt(a,i),u=h.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,(r+(l-r)*u.getX(d))/1246,1-(f+(p-f)*(1-u.getY(d)))/1263);h.setAttribute("panel",new _(Array(4).fill([1,1,1,1]).flat(),4)),at(t,h,Js(),e,o,n).rotation.y=c>0?0:Math.PI}function $s(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=p=>Un([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],p)[0],n=Se(t,565,e,{color:V0,crease:.0047,nu:46,nv:66,power:.89,panels:(p,h,u,d)=>{let m=u?355-o(p)*h:888+.927*o(p)*h,b=Math.abs(h);return{x:m,color:p<324?Yo:V0,opacity:b>.91?.58:.986}},warp:(p,h,u,d)=>({wrinkle:.6+.53*(p>370),swell:p>290&&p<425?.0033*Math.cos(d*8)*Math.abs(h):0})});Se(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:le,nu:82,nv:38,warp:(p,h,u)=>({hem:(5.41*Math.max(0,h)**3-2.77*u+1.46*Math.cos(4*u))*(281-p)/84,swell:86e-5*Math.cos(59*Math.acos(h))+.00162*Math.cos(.386*p+4*u)}),panels:(p,h,u,d)=>({x:355-21*h,y:q(p,212,228),opacity:.36,color:p<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let a=Se(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:Yo,lining:3744561,crease:.00285,nu:48,nv:30,warp:(p,h,u,d)=>({hem:(Math.max(0,h)**7*66+4.2*u+1.82*Math.sin(7.1*d))*Math.max(0,1-(p-181)/90),swell:-.008*Math.max(0,h)**4+.001*Math.sin(p*.7)}),panels:(p,h,u)=>({x:u?355-h*58:896+h*56,y:u?Math.max(202,p+Math.max(0,1-Math.abs(h)*1.8)*21):Math.max(191,p),opacity:.86})});for(let p of[-1,1]){let h=Array.from({length:71},(d,m)=>a(185,p*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));Pt(t,h,84e-5,10897955,76);let u=Array.from({length:27},(d,m)=>a(182+3.58*m,p*4.4,.00332));Pt(t,u,.0031,le,31)}let i=Array.from({length:28},(p,h)=>280+h*9.4),s=(p,h)=>i.map(u=>n(u,p,h));Pt(t,s(0,.0036),.0043,le,34);for(let p of[-1,1]){Pt(t,s(p*5,.0021),.0011,11224604,28);let h=Array.from({length:10},(y,w)=>n(422+9.02*w,p*(63+w*1.96),.0048));Pt(t,h,.0041,V0,12);let[u,d,m]=h[0];L(t,u,d-.012,m-.002,.008,.03,.007,le,.002);let[b,x,g]=n(326,89*p,.017),v=L(t,b,x,g,.044,.032,.013,le,.004);v.rotation.y=-.473*p,v.rotation.z=.23*p,L(t,b,x,g-.007,.036,.007,.005,En,.001).rotation.y=-.473*p}Ws(t,n);let c=n(290,0,.026);L(t,0,c[1],c[2]-.005,.046,.023,.016,le,.004);for(let p of[-1,1])L(t,p*.017,c[1],c[2]-.013,.005,.021,.003,En);let r=n(310,0,.008);L(t,...r,.009,.031,.006,5198690,.002);let f=Ot(t,...n(262,-77,.035));f.rotation.y=.49,L(f,0,0,0,.054,.074,.032,le,.009),L(f,0,.003,-.016,.045,.057,.008,Zo,.004);for(let p=0;p<5;p++)L(f,0,-.011+p*.005,-.021,.036,.002,.003,Wn);L(f,.011,.02,-.022,.014,.003,.003,Yr()),xt(f,[-.019,.016,.003],[-.019,.064,.001],.004,le),tt(f);let l=[];for(let p=0;p<=84;p++){let h=p/84,u=h*2*Math.PI*13;l.push([f.position.x-.054*h+.005*Math.cos(u),f.position.y-.029-.132*Math.sin(h*2.41),f.position.z-.062*Math.sin(h*2.6)+.006*Math.sin(u)+.066*h])}Pt(t,l,.0029,le,126)}function ul(t){let e=Ot(t,0,.275,.104);_s(e),pl(e,0,.064,.1235,.117,.051,[860,308,942,344]),L(e,0,.099,.125,.052,.004,.004,Yr(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])H(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)L(e,-.031,-.065+.009*o,.124,.082,.004,.003,Wn,.001);L(e,.043,-.048,.126,.038,.033,.004,le,.002);for(let o=0;o<4;o++)L(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:Yr());xt(e,[.08,.111,.074],[.1,.232,.084],.0044,Wn),xt(e,[.08,.111,.074],[.087,.153,.078],.0094,Zo),xt(e,[.086,.149,.078],[.087,.156,.078],.0096,En),H(e,.1,.232,.084,.0054,.0054,.0054,Wn),Pt(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,le),tt(e)}function hl(t){Se(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:Ko,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),Se(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:Zo,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:q(e,531,550),opacity:.88})}),L(t,0,.034,-.112,.062,.041,.016,le,.005);for(let e of[-1,1])L(t,.026*e,.034,-.122,.007,.038,.003,En,.001),L(t,.075*e,.034,-.102,.013,.055,.012,Ko,.002).rotation.y=-e*.426,L(t,.081*e,.033,.108,.015,.057,.012,Ko,.002).rotation.y=e*.489,L(t,.152*e,.038,.023,.037,.058,.077,le,.007),L(t,.172*e,.04,.023,.008,.04,.063,Zo,.002)}function t1(t,e,o=!1){let n=Ne(t,.171*e,289*Fn,.005),a=Ne(n,0,-.263,0),i=Ot(a,0,-.227,0),s=(r,f,l,p)=>{let h=r>330&&r<344||r>352&&r<366;return{x:Fr(!1,r-4*f,f,l,e),y:r-4*f,color:h?14538187:!l&&r>433&&r<517?Zo:Yo,opacity:r>244&&r<577?h?.36:.89:.27}},c=new Y;Se(c,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:Yo,crease:.0041,nu:24,nv:82,panels:s,warp:(r,f,l)=>({wrinkle:r>597?.18:r>406?.87+.46*Math.cos(l*2.74):r>329&&r<366?.32:.721,swell:-.00382*Math.exp(-(((r-463)/8)**2))*Math.max(0,f)+.00123*Math.sin(l*8.7)*Math.max(0,f)})}),Eo(t,c.children[0],n,a,e<0?"Left sleeve":"Right sleeve",.071);for(let r of[333,352])Se(n,276,[[r,40,64,68],[r+1,41,65,69],[r+11,41,65,69],[r+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(f,l,p)=>({hem:-5*p}),panels:(f,l,p)=>({x:p?210-19*l:750+19*l,y:340-6*l,opacity:.215})});L(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),L(n,.056*e,-.025,.005,.004,.038,.051,Yo,.002);for(let r=0;r<2;r++)L(n,.059*e,-.032+r*.01,.004,.002,.004,.029,r?V0:15656139);return Se(a,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:V0,nu:25,nv:12,panels:r=>({color:r<582?10307628:r>605?le:V0,opacity:0,shade:.84+.16*Math.sin(r*1.04)})}),o||Nn(i,e),{shoulder:n,elbow:a,hand:i}}function dl(t,e){let o=new Y,n=Ne(t,e*.081,-.031,0),a=Ne(n,0,-.416,0),i=Ne(n,0,-.416,0),s=Ot(a,0,-.395,0),r=Se(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:Ko,crease:.0043,nu:30,nv:112,panels:(f,l,p)=>{let h=p?Math.abs(((Math.abs(f-883)/60)**3+(Math.abs(l)/.821)**3)**.3333333333333333-1):9;return{x:Fr(!0,f,l,p,e),y:f,opacity:.916-.312*Math.exp(-890*h*h),color:h<.078?7823185:Ko}},warp:(f,l,p)=>({wrinkle:.8+.4*Math.exp(-(((f-844)/54)**2)),swell:.0038*Math.max(0,l)*Math.exp(-(((f-883)/49)**4+(p/.85)**4))})});return Eo(t,o.children[0],n,a,"Patrol • articulated trousers",.102,-1,i),jn(n,e),Pt(n,[r(667,61,.001),r(763,55,.002),r(804,49,.001)],.0016,6705474),_n(s,e),{thigh:n,shin:a,foot:s,kneeGuide:i}}function e1(t,e){$s(t),ul(t),hl(e),Mo(t);let o=[];for(let n of[-1,1]){let a={...dl(e,n),...t1(t,n)};for(let i of Object.values(a))tt(i);o.push({s:n,...a})}return tt(t),tt(e),o}function ml(t){let e=Ot(t,0,-.644,0);$s(e),Mo(e);let o=[-1,1].map(n=>{let{shoulder:a,elbow:i,hand:s}=t1(e,n,!0);return s.removeFromParent(),i.removeFromParent(),e.add(i),tt(a),tt(i),{side:n,shoulder:a,elbow:i}});return tt(e),o}var Kr=1317156;var xl=12078881,bl=16092475,gl=11978442;function ko(t,e,o,n,a=[1,0,0],i=.005){let s=new d0(e.map(u=>new U(...u))),c=new U(...a).normalize(),r=[],f=[],l=Math.max(9,e.length*3);for(let u=0;u<=l;u++){let d=s.getPoint(u/l),m=s.getTangent(u/l),b=new U().crossVectors(m,c).normalize().multiplyScalar(i*.5),x=new U().crossVectors(b,m).normalize().multiplyScalar(o*.5);for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let y=d.clone().addScaledVector(x,g).addScaledVector(b,v);r.push(y.x,y.y,y.z)}if(u)for(let g=0;g<4;g++){let v=u*4+g,y=u*4+(g+1)%4;f.push(v-4,y-4,y,v-4,y,v)}}let p=4*l;f.push(2,1,0,0,3,2,p,p+1,p+2,p+2,p+3,p);let h=new rt;return h.setAttribute("position",new _(r,3)),h.setIndex(f),h.computeVertexNormals(),at(t,h,Rt(n))}function Qn(t,e,o,n,a,i=bl){let s=Ot(t,e,o,n);s.rotation.z=a,Pt(s,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,i,30),xt(s,[.02,-.064,0],[.022,-.011,0],.0042,gl),xt(s,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let f=0;f<5;f++)xt(s,[.021,-.026-f*.0038,0],[.021,-.0272-f*.0038,0],.0077,Kr);return H(s,.02,-.064,0,.006,.007,.006,i),H(s,.02,-.064,-.0055,.0025,.0025,.0016,Kr),tt(s),s}function o1(t,e){let o=[];for(let r of[-1,1]){let f=Qn(t,r*.137,-.003,-.082,-r*.23,r===1?15430950:10010571);f.rotation.y=-r*.61;let l=Qn(t,r*.142,-.006,.084,r*.19,r===1?10986668:3055559);l.rotation.y=r*.53;let p=[[[r*.109,.044,-.095],[r*.123,.01,-.114],[r*.156,-.005,-.08],[r*.174,-.003,-.035],[r*.165,.035,-.027]],[[r*.168,.035,.038],[r*.169,-.007,.063],[r*.137,-.008,.101],[r*.088,.002,.127],[r*.077,.048,.106]]];for(let h of p){Pt(t,h,.005,Kr,18);for(let u of[h[0],h.at(-1)])L(t,...u,.019,.031,.014,xl,.004)}o.push({front:f,rear:l,s:r,velocity:0,swing:0})}let n=[],a=Rt(3617082);for(let{thigh:r,s:f}of e){let l=[[-.103,.011,.015],[.105,.01,.075]];for(let p=0;p<2;p++){let[h,u,d]=l[p],m=new U(d*f,u,h),b=new U(f*(p===0?-.044:.025),-.137,p===0?-.082:.094),x=at(t,new de(.024,1,.008),a);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:r,start:m,local:b,strap:x})}}let i=new U(0,1,0),s=new U,c=new U;return(r,f,l,p,h,u)=>{for(let d of n)c.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),s.subVectors(c,d.start),d.strap.position.copy(d.start).lerp(c,.5),d.strap.scale.y=s.length(),d.strap.quaternion.setFromUnitVectors(i,s.normalize());for(let d of o){let m=p*.29*Math.cos(l-.22)*d.s+.09*h+.14*u+.017*Math.sin(2.43*f),b=Math.min(r,.09);for(;b>0;){let x=Math.min(.01,b);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,b-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var wt=1448486,n1=3160135,s0=2435637,R0=12999466,zo=15499582,Jo=11254204,Yn=15722190,Zr=2380138,Kn=1518915,To=1057073,vl=8548702,yl=1448227,{sin:Be,cos:y0,abs:Zn,PI:r1}=Math,qt=t=>Math.exp(-t*t),Xo,On;function wl(){return Xo||(Xo=new pt({vertexColors:!0,side:O,shininess:17,specular:2106411}),Xo.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},Xo)}function We(t,e,o,n){return Se(t,e,o,{surface:wl(),color:wt,...n})}function Ml(t,e){Pt(t,e,.0058,wt,27),Pt(t,e.map(([i,s,c])=>[i,s,c-.0048]),.0016,8943219,29);let[o,n,a]=e[1];L(t,o,n,a-.006,.011,.018,.008,Jo,.002),L(t,o+.001,n-.017,a-.011,.009,.026,.003,wt,.001),L(t,o+.001,n-.025,a-.013,.009,.004,.002,zo)}function a1(t,e){let o=We(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:Zr,crease:.00255,panels:(s,c,r)=>{let f=Zn(c),l=s<250+55*f**3,p=f>.76-.14*qt((s-425)/75),h=1-.22*qt((s-393)/27)-.23*f**3-.26*qt((s-529)/21)+.074*Be(.23*s+7*c);return{color:l?Kn:p?To:r?Zr:2505552,shade:h}},warp:(s,c,r,f)=>({wrinkle:.3+1.2*qt((s-485)/54)+.61*qt((s-402)/28),swell:.0017*y0(8*f)*Math.max(0,c)*qt((s-348)/51)+.002*qt((s-446-23*f)/6)})});We(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:To,nu:53,nv:41,power:.974,panels:(s,c,r,f)=>({color:s<197?To:s<202?R0:s<204?7554349:To,shade:.88+.106*Be(62*Math.acos(f))+.058*y0(c*8)}),warp:(s,c,r)=>({hem:(Math.max(0,c)**4*.356+.04*r)*(254-s),swell:58e-5*Be(62*Math.acos(c))+.00135*y0(.36*s+2.43*r)})}),Ml(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(s=>o(s,0,s<259?.0089:.0023)));for(let s of[-1,1]){let c=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let p of[0,1])Pt(t,c.map(([h,u])=>o(h,(u+p*2.5)*s,.0018)),p?75e-5:.0015,p?5731200:Kn,26);let f=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([p,h])=>o(p,s*h,.012));f.unshift([s*.11,.471,-.051],[s*.103,.474,-.073]),ko(t,f,.042,s0,[1,0,0],.007),Pt(t,f.map(([p,h,u])=>[p-.015*s,h,u-.004]),.0017,6643031,22);let l=o(292,83*s,.022);L(t,...l,.049,.044,.014,wt,.004).rotation.y=-s*.41;for(let p=-1;p<=1;p++)L(t,l[0],l[1]+p*.011,l[2]-.009,.037,.003,.006,p?5857649:R0,.001).rotation.y=-s*.41;ko(t,[[s*.105,.468,-.068],[s*.106,.472,.008],[s*.1,.455,.074],[s*.09,.39,.098],[s*.084,.26,.103],[s*.113,.118,.088]],.042,n1,[1,0,0],.009),ko(t,[[s*.109,.356,-.105],[s*.062,.355,-.116],[s*.026,.354,-.12],[0,.354,-.121]],.017,wt,[0,1,0]),L(t,s*.022,.355,-.123,.009,.027,.011,s<0?Jo:wt,.002)}L(t,0,.354,-.129,.036,.025,.011,s0,.003),L(t,0,.354,-.136,.019,.015,.005,zo,.002);let n=Ot(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),L(n,0,0,0,.048,.081,.031,s0,.006),L(n,0,.013,-.017,.04,.032,.004,wt,.001),L(n,0,.014,-.02,.03,.014,.002,St(6479057));for(let s=0;s<5;s++)L(n,0,-.009-s*.0047,-.017,.034,.0018,.004,1054756);if(xt(n,[-.015,.035,0],[-.017,.126,.008],.003,wt),xt(n,[-.015,.037,0],[-.017,.065,.002],.0062,wt),xt(n,[.013,.039,0],[.013,.047,0],.0063,zo),tt(n),e)return;let a=Ot(t,0,.288,.089),i=We(a,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:s0,nu:32,nv:36,crease:.0025,power:.69,panels:(s,c,r)=>({color:Zn(c)>.8?wt:s<71?R0:4739162,shade:.95+.065*Math.cos(s*.17+4*c)})});for(let s of[-1,1]){Pt(a,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([r,f])=>i(r,s*f,.004,!0)),.0033,wt,26),ko(a,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([r,f])=>i(r,f*s,.005,!0)),.023,wt,[1,0,0]);for(let r=0;r<5;r++){let f=i(84+r*22,s*(48-r),.012,!0);L(a,...f,.026,.009,.01,r===4?R0:n1,.001).rotation.y=.26*s}}Pt(a,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,wt);for(let s=0;s<4;s++){let c=109+s*26;Pt(a,[i(c,-46,.014,!0),i(c+17,0,.012,!0),i(c+26,46,.014,!0)],.0024,13935977),Pt(a,[i(c,46,.014,!0),i(c+17,0,.013,!0),i(c+26,-46,.014,!0)],.0024,13935977)}L(a,0,.061,.085,.096,.05,.02,wt,.008),L(a,0,.061,.097,.081,.034,.009,2642013,.004);for(let[s,c]of[2,1,9].entries()){let r=[93,36,111][s];for(let f=0;f<7;f++)if(r>>f&1){let l=[0,-1,1,0,-1,1,0][f],p=[2,1,1,0,-1,-1,-2][f];L(a,(s-1)*.019+l*.005,.061+p*.005,.102,l?.0023:.011,l?.009:.002,.002,Yn)}}L(a,0,.095,.078,.042,.005,.005,St(9829083),.001);for(let s=0;s<9;s++){let c=(s-4)*.017,r=Array.from({length:20},(f,l)=>[c+.002*Be(l*.9),-.114+.031*y0(l*r1*2/19),.083+.03*Be(l*r1*2/19)]);Pt(a,r,.0085,s%3===0?10766372:14251055,22)}for(let s of[-1,1])ko(a,[[s*.054,-.062,.092],[s*.054,-.083,.116],[s*.054,-.126,.121],[s*.054,-.151,.09],[s*.054,-.142,.037]],.019,wt,[1,0,0]);Qn(a,.097,-.009,.095,-.26,9419202),tt(a)}function s1(t,e,o){let n=new Xe,a=new Xe;n.position.set(e*.17,.414,.003),a.position.set(0,-.268,0),t.add(n),n.add(a);let i=Ot(a,0,-.237,0);On||(On=new pt({vertexColors:!0,shininess:17,specular:2694425,side:O}));let s=new Y;Se(s,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:On,panels:(u,d,m)=>({color:13337447,shade:1-.22*qt((u-345)/16)-.14*qt((u-465)/11)-.08*qt((u-560)/15)+d*.055}),warp:(u,d,m)=>({swell:.0026*d*qt((u-396)/30)+.0025*m*qt((u-448)/16)+.0021*Be(m*6)*qt((u-507)/22)-.0016*qt((u-465)/3)*Math.max(0,d)})});let c=s.children[0].geometry,r=c.attributes.position,f=[],l=[];for(let u=0;u<r.count;u++){let d=.052-.38*r.getZ(u),m=q(.5-(r.getY(u)+.268)/(d*2),0,1),b=m*m*(3-2*m);f.push(0,b>0?1:0,0,0),l.push(1-b,b,0,0)}c.setAttribute("skinIndex",new ao(f,4)),c.setAttribute("skinWeight",new _(l,4)),c.translate(...n.position.toArray());let p=[.414,.146].map(u=>new At().makeTranslation(-e*.17,-u,-.003)),h=new p0(c,On);h.name=e<0?"Left arm":"Right arm",h.userData.keep=!0,h.bind(new u0([n,a],p),new At),h.frustumCulled=!1,t.add(h),We(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:Kn,panels:(u,d)=>({color:u>341?R0:u>335?wt:u<280?Kn:Zr,shade:1+.09*Be(d*8+.11*u)}),warp:(u,d,m)=>({hem:u>310?2.8*m:0})}),L(n,.055*e,-.027,.005,.006,.059,.052,To,.003);for(let u=0;u<2;u++)for(let d of[-1,1]){let m=L(n,.058*e,-.022-u*.012,d*.009+.005,.002,.005,.022,u?zo:Yn,.001);m.rotation.x=.31*d}We(a,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:wt,crease:.00135,power:.937,nu:21,nv:18,panels:(u,d)=>({color:u>613?7358262:u<557?10768683:s0,shade:.77+.16*Be(u*.7)})});for(let u=0;u<4;u++){let d=552+u*12;We(a,455,[[d,27-u,39-u*1.4,36-u*.9],[d+3,27-u,40-u*1.4,36-u*.9],[d+7,27-u,39-u*1.4,36-u*.9]],{side:e,nu:12,nv:2,color:u===1?6773070:yl,warp:(m,b,x)=>({hem:x*4})})}if(e===-1){L(a,-.036,-.18,.001,.016,.046,.044,wt,.006),L(a,-.036-.008,-.18,0,.004,.042,.04,Jo,.001),L(a,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)L(a,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:St(7596522));H(a,-.036,-.18+.006,-.024,.003,.005,.003,R0)}return o||Nn(i,e),{shoulder:n,elbow:a,hand:i}}function kl(t){We(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:Zn(o)>.83?s0:5590601,shade:.87+.1*y0(12*o)-.16*qt((e-541)/21)})}),We(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:wt,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:wt})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),a=L(t,.171*Be(n),.04,-.121*y0(n),.017,.072,.011,1120292,.004);a.rotation.y=-n}L(t,.063*e,.04,-.116,.055,.043,.014,wt,.004).rotation.y=-.36*e,L(t,.059*e,.04,-.125,.028,.028,.006,Jo,.001).rotation.y=-.36*e,L(t,.059*e,.04,-.128,.018,.017,.006,wt,.001).rotation.y=-.36*e}L(t,0,.04,-.122,.062,.06,.025,To,.009),L(t,0,.04,-.138,.05,.036,.007,zo,.003),L(t,0,.04,-.143,.035,.022,.006,wt,.002),Pt(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),L(t,0,.01,.136,.146,.084,.054,s0,.014),L(t,0,.009,.162,.126,.071,.02,4801610,.007),L(t,.018,.012,.174,.009,.037,.003,Yn),L(t,.018,.012,.174,.037,.009,.003,Yn),L(t,-.041,.014,.174,.007,.049,.003,zo)}function Tl(t,e){let o=new Y,n=Ne(t,e*.081,-.031,0),a=Ne(n,0,-.416,0),i=Ne(n,0,-.416,0),s=Ot(a,0,-.395,0),c=(l,p,h)=>({color:Zn(p)>.82?3486778:h?6313804:5261891,shade:.92+.055*Be(15*p+.13*l)-.2*qt((l-654)/21)-.23*qt((l-880)/21)+.09*y0(11*p)}),r=We(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(l,p,h,u)=>{let d=Math.abs(l-885+3.8*u-2*p);return d>28&&d<45?{color:d<31||d>42?wt:2698294,shade:.78+.25*y0(d*1.4)}:l>1025?{color:s0}:c(l,p,h)},power:.946,nu:28,nv:126,crease:.00356,warp:(l,p,h)=>({wrinkle:.515+.97*qt((l-841)/41)+1.11*qt((l-1018)/42),swell:.0026*Be(.121*l+9*h)*qt((l-746)/105)+.0043*qt((Math.abs(l-885+3.8*p-2*h)-37)/9)})});Eo(t,o.children[0],n,a,"Ascent • articulated trousers",.099,-1,i),We(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:l=>({color:l<657||l>686?R0:l<662||l>681?wt:3684418}),warp:(l,p,h)=>({hem:7*h-7*p})}),L(n,.087*e,-.134,-.041,.012,.053,.057,wt,.006).rotation.y=.335*e,L(n,.094*e,-.134,-.044,.01,.031,.042,Jo,.004).rotation.y=.335*e,L(n,.099*e,-.134,-.045,.01,.022,.024,s0,.003).rotation.y=.335*e;for(let l of[-1,1])Pt(n,[[695,56],[721,54],[768,50],[802,46]].map(([p,h])=>r(p,h,.0018,l===-1)),.0014,8286298,23);Rs(i);let f=(l,p,h)=>{let u=r(l,p,h);return u[1]-=a.position.y,u};for(let l of[1,2])Pt(a,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([p,h])=>f(p,h+l*1.7,.0022)),.0011,l===1?vl:wt);return jn(n,e,!0),_n(s,e),{thigh:n,shin:a,foot:s,kneeGuide:i}}function i1(t,e){a1(t,!1),Mo(t),kl(e);let o=[-1,1].map(n=>{let a={...Tl(e,n),...s1(t,n,!1)};for(let i of Object.values(a))tt(i);return{s:n,...a}});return o.tick=o1(e,o),tt(t),tt(e),o}function zl(t){let e=Ot(t,0,-.644,0);a1(e,!0),Mo(e);let o=[-1,1].map(n=>{let{shoulder:a,elbow:i,hand:s}=s1(e,n,!0);return s.removeFromParent(),e.add(i),tt(a),tt(i),{side:n,shoulder:a,elbow:i}});return tt(e),o}var N0=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],H0=[0];for(let t=1;t<N0.length;t++)H0.push(H0.at(-1)+Math.hypot(...N0[t].map((e,o)=>e-N0[t-1][o])));function c1(t){let e=0;for(;e<H0.length-2&&H0[e+1]<t;)e++;let o=q((t-H0[e])/(H0[e+1]-H0[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function l1(){let t=N0.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,a){let i=q(o,0,.1);for(;i>1e-9;){let s=Math.min(i,.005555555555555556);for(let c=0;c<t.length;c++){let r=t[c],f=t[c-1],l=f?.yaw??q(n,-.67,.67),p=f?.pitch??q(a,-.63,.44),h=c?34-2.64*c:13.55,u=c?1.66:1.34,d=h*h;r.dy+=((l-r.yaw)*d-u*h*r.dy)*s,r.dp+=((p-r.pitch)*d-u*h*r.dp)*s,r.yaw+=r.dy*s,r.pitch+=r.dp*s}i-=s}for(let s=0;s<t.length;s++){let c=t[s],r=t[s-1];c.x=r?q(c.pitch-r.pitch,-.17,.16):c.pitch,c.y=r?q(c.yaw-r.yaw,-.156,.156):c.yaw,c.z=r?q((c.yaw-r.yaw)*s*.196,-.142,.142):0}return t}}function f1(t,e,o){let n=[],a=[];for(let[c,r]of N0.entries()){let f=new Xe;f.name="Tie "+c,f.position.fromArray(r),c&&f.position.sub(new U().fromArray(N0[c-1])),a.push(new At().makeTranslation(-r[0],-r[1],-r[2])),(n[c-1]??t).add(f),n.push(f)}let i=new p0(e,o);i.name="Haesol • bound hair",i.bind(new u0(n,a),new At),i.userData.keep=!0,i.frustumCulled=!1,t.add(i);let s=l1();return(c,r,f)=>{let l=s(c,r,f),p=l[0];t.rotation.set(p.x,p.y,0,"YXZ");for(let h=1;h<n.length;h++){let{x:u,y:d,z:m}=l[h];n[h].rotation.set(u,d,m,"YXZ")}}}function p1(t=!1){let e=new pt({vertexColors:!0,shininess:22,specular:2103585,...t?{transparent:!0,depthWrite:!1}:{side:O}});return t&&(e.userData.pixels={value:1}),e.customProgramCacheKey=()=>t?"root-aa":"tail",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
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
        #include <opaque_fragment>`))},e}var Sl;function Al(){let{sin:t,cos:e,exp:o}=Math,n=[],a=[],i=[],s=new kt(13075052),c=new kt(14786172),r=new kt(6823449),f=new kt,l=(m,b=0)=>o(-m*m-b*b),p=43,h=84;for(let m of[-1,1])for(let b=0;b<=p;b++)for(let x=0;x<=h;x++){let g=x/h*2*Math.PI,v=b/p,y=q((v-.804)/.196,0,1),w=v-.201*y*y,M=w*t(g),k=w*e(g),A=-18.25+k*(30.81+.63*k+M*1.21)+1.4*y*y,P=1.71+M*(18.26+4.3*k)-.92*k*k+k*5.6-1.63*y,z=l((v-.786)/.103)*(1-q(-1.55*k,0,.87)),C=l((M+.1)/.41,(k+.021)/.37),T=l((M+.554)/.139,(k+.093)/.17),S=l((M+.127)/.389,(k+.742)/.25),j=l((M-.16+.48*k)/.172,(k-.296)/.173),I=l((M-.38+.6*(k-.09)**2)/.119,(k-.06)/.504),G=l((M+.059)/.21,(k+.373)/.16),B=l((M+.116+.62*k)/.184,(k-.463)/.144),V=l((M+.21-.15*k)/.196,(k+.027)/.221),N=2.91*l((M-.316+.36*k)/.1,(k-.432)/.24)-1.47*B+z*3.87+I*3.02+T*4.29+S*2.31+G*1.74+1.93*j,F=4.93+4.35*M+2.62*k+N-2.19*C-2.21*V,Q=y,X=72.44+F-(14.3+Math.max(0,-k)*1.6)*Q*Q,it=n.length/3;n.push(X*m*.001,A*.001,P*.001);let K=q(.13+.62*C+.52*V+.47*B+.39*l((v-.614)/.091)+.43*Q-.24*z-.03*N,0,1);if(f.copy(s).lerp(c,q(N*.178,0,1)).lerp(r,K),i.push(f.r,f.g,f.b),x&&b){let et=it-h-1;m>0?a.push(et-1,it-1,it,it,et,et-1):a.push(et-1,et,it,it,it-1,et-1)}}let u=new rt;u.setAttribute("position",new _(n,3)),u.setAttribute("color",new _(i,3)),u.setIndex(a),u.computeVertexNormals();let d=u.attributes.normal;for(let m of[0,(p+1)*(h+1)])for(let b=0;b<=p;b++){let x=m+b*(h+1),g=new U,v=b?h:1;for(let y=0;y<=h;y+=v)g.add(new U().fromBufferAttribute(d,x+y));g.normalize();for(let y=0;y<=h;y+=v)d.setXYZ(x+y,g.x,g.y,g.z)}return{g:u,m:new pt({vertexColors:!0,side:O,specular:3219740,emissive:3676438,shininess:17})}}function u1(t){let{g:e,m:o}=Sl??(Sl=Al());t.add(new E(e,o))}var{sin:Pl,cos:Cl,abs:Il}=Math,Xn=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function _0(t){let e=Il(t),o=1;for(;o<Xn.length-1&&e>Xn[o][0];)o++;let[n,a]=Xn[o-1],[i,s]=Xn[o];return a+(e-n)/(i-n)*(s-a)+3.6*Pl(t*23)+2.7*Cl(t*31.6)}var{sin:Fe,cos:$o,PI:W0}=Math;function h1(t,e){let o=Wo(t,e,-1.2),n=o[0]/.079,a=(o[1]-.004)/.128,i=(o[2]-.006)/.112,s=Math.hypot(n,a,i),c=Math.atan2(n,a),r=Math.acos(-i/s),f=.013*Fe(t*21.7)+.008*Fe(t*47.2)+.005*$o(t*84);return(l,p=0)=>{let h=Math.min(1,l*5.72),u=h*h*(3-2*h),d=r+(W0-.146-r)*l,m=c+(t-c)*l+.04*Fe(W0*l)+.011*Fe(6*l+t*5),b=(1.026+f*(1-l))*u+s*(1-u)+p,x=b*Fe(d),g=.009*Fe(W0*l)*Math.max(0,$o(t)),v=.079*x*Fe(m),y=.006-.112*b*$o(d),w=.004+.126*x*$o(m)+g*.47-.037*l**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*l);if(w>.022&&w<.129){let k=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/Te,[A,P,z]=bo(k),C=.0031+.056*f+.092*p,T=Math.abs(v)/(.001*A*Te+C),S=y/(.001*(y>0?z:P)+C),j=T**(y>0?2:2.31)+S*S,I=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,j)))-1,G=.5*(I+Math.sqrt(I*I+.0016)),B=Gt(Math.min(1,l*9.3))*Gt(Math.min(1,(w-.022)/.034))*Gt(Math.min(1,(.129-w)/.018));v*=1+B*G,y*=1+B*G}let M=Gt(q((.021-w)/.013,0,1))*Gt(q((.031-Math.abs(y-.002))/.015,0,1));return v-=Math.sign(v)*M*Math.max(0,Math.abs(v)-.0712),[v,w,y]}}var Bl;function ql(){let t=[],e=[],o=[];for(let c=0;c<=287;c++){let r=(2*c/287-1)*W0,f=h1(r,_0(r));for(let l=0;l<=44;l++){let p=l/44;t.push(...f(p)),e.push(c/287,p);let h=t.length/3-1;c&&l&&o.push(h-44-2,h-1,h,h-44-2,h,h-44-1)}}let i=new rt;i.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],i.setIndex(o),i.setAttribute("position",new _(t,3)),i.setAttribute("uv",new _(e,2)),i.computeVertexNormals(),i.computeTangents();let s=new pt({color:2167836,specular:3221296,shininess:29,side:O});return s.onBeforeCompile=c=>{c.vertexShader=`#ifndef USE_TANGENT
attribute vec4 tangent;
#endif
varying vec2 strand;varying vec3 flow;
`+c.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     strand=uv;flow=normalMatrix * cross(normal,tangent.xyz)*tangent.w;
   `),c.fragmentShader=`varying vec2 strand;varying vec3 flow;
`+c.fragmentShader.replace("#include <color_fragment>",`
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
   `)},{g:i,m:s}}function d1(t,e){let{g:o,m:n}=Bl??(Bl=ql());t.add(new E(o,n));for(let a=0;a<367;a++){let i=((a+Z(a+191)*.97)/367*2-1)*W0,s=Z(121+a*17.3),c=Z(34+a*91),r=Z(915+a),f=a%3===0,l=h1(i,_0(i)+(f?1:0)*(3+26*s)+8*c),p=f?7:11,h=f?.27+.39*s:.96,u=[];for(let d=0;d<=p;d++){let m=h*d/p,b=Fe(W0*d/p),x=(.002+.012*c)*b+.002*c+.002*$o(m*13+s),g=l(m,x);f&&(g[0]+=.0019*Fe(m*16+.4*a)*b,g[1]+=.0022*Fe(m*22+a)*b),u.push(g)}e.line(u,f?11e-5+11e-5*c:184e-6+323e-6*r,.18,.028,null,f?1:1.55,p+3,4)}for(let a of[-1,1]){for(let i=0;i<113;i++){let s=Z(74.16*i+18*a+1),c=Z(672.86*i+69),r=Z(937.15*i+a*21),f=1.109+.266*s,l=f+.024*c,p=_0(f*a)-64-47*c,h=85+121*r+29*Math.sin(7.2*s),u=[];for(let d=0;d<=9;d++){let m=d/9,b=(l-(.092-.06*c)*m+.014*Math.sin(6*m+s*13)+.066*m*m)*a,x=Wo(b,p+m*h,.59+.61*Math.sin(W0*m)+.61*r);u.push(x)}e.line(u,86e-6+137e-6*c,.52,.006,null,1.13,10,4)}for(let i=0;i<36;i++){let s=Z(561+i*9.1+a*17),c=Z(654+i*11.1+a*16),r=Z(i+316+a*131),f=i<13,l=a*(f?.95+.095*s:1.096+.05*s),p=_0(l)-26+r*14,h=Wo(l,p,.6),u=h[1],d=f?.062+.012*s:.034+.013*s;e.line([h,[a*(f?.064+.004*c:.072+.002*s),u-.016,-d+.001*r],[a*(f?.065+.003*s:.073+.002*s),.004+.005*c,-d+.009*r],[a*(f?.063+.005*c:.072+.004*c),-.018-.008*s,-d+.016*c],[a*(.056+.008*c+.004*s),-.038-(f?.039:.024)*c,-d+.009*r]],87e-6+218e-6*r,.24,.008,null,1.19,13,4)}}}function m1(){let t=[],e=[],o=[],n=[],i=[1176];for(let[r,f]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let l=i.at(-1);for(let p=1;p<=f;p++)i.push(l+(r-l)*p/f)}let s=Array.from({length:185},(r,f)=>{let l=(f/184-.5)*Math.PI*2,p=l-.54*Math.sin(l);return{sa:Math.sin(p),ca:Math.cos(p),hairline:_0(p)}});for(let[r,f]of i.entries()){let[l,p,h]=bo(f);for(let u=0;u<=184;u++){let{sa:d,ca:m,hairline:b}=s[u],x=l*Te*d,g=ws(f),v=Gt(q((22.6-Math.abs(x))/6.8,0,1))*Gt(q(m*1.4,0,1)),y=Gt(q(1-Math.abs(f-940.5)/2.5,0,1))*v,w=m>0?Bn(x,f,l,p)+1.48*y:g+(h-g)*-m,M=n0(f)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*v*ke(0,(f-940)/24)*Te,k=634-l*d*.993;t.push(o0(x,f)*.001,M*.001,w*.001);let A=f-54*Gt(q((f-1070)/132,0,1));if(e.push(k/1254,1-q(A/1254,.002,.998)),n.push(m,f,y,b),r&&u){let P=r*185+u;o.push(P-184-2,P-1,P,P,P-184-1,P-184-2)}}}let c=new rt;return c.setAttribute("position",new _(t,3)),c.setAttribute("uv",new _(e,2)),c.setAttribute("land",new _(n,4)),c.sheets=[{vertex:0,offset:0,n:184,m:i.length-1,reverse:!0,chin:i}],c.setIndex(o),vo(c),Xr(c),c}function Xr(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];let n=Array.from({length:5},()=>e.slice()),[a,i,s,c,r]=n;for(let f=0;f<e.length;f+=3){let l=e[f]*1e3,p=e[f+1]*1e3,h=e[f+2]*1e3,u=Math.abs(l),d=Math.sign(l),m=Gt(q((-h-23)/43,0,1)),b=t.attributes.land.getY(f/3),x=t.attributes.land.getZ(f/3);if(b>=826&&b<=1060&&u<=45&&m>=.001){let z=Gt(q((45-u)/19,0,1)),C=Gt(q(1-Math.abs(b-941)/111,0,1)),T=z*C*m,S=Gt(q(u/22,0,1)),j=ke(u/22,(b-941)/48);c[f]-=d*4.68*S*T*.001,c[f+1]+=(.041*(941-b)*j-.8*S)*T*.001,c[f+2]-=(2.62+1.84*j-2.65*x)*T*.001,r[f]+=d*3.25*S*T*.001,r[f+1]+=(1.33*S-.026*(941-b)*j)*T*.001,r[f+2]+=(.16+.83*S)*T*.001}{let z=Gt(q((23.8-u)/11.1,0,1)),C=Gt(q((b-939)/3,0,1)),T=Gt(q((b-944)/89,0,1))*(.39+.61*m),S=z*ke(0,(b-941)/48)*m;s[f]-=d*S*63e-5,s[f+1]+=(S*(.84-6.54*C)-3.87*T)*.001,s[f+2]+=(T*1.83-S*.68+8.29*x*z)*.001}if(!m)continue;let g=ke((u-21)/12,(p+71)/11.5),v=ke(u/18,(p+71.5)/7),y=ke(u/34,(p+92)/19),w=ke((u-36)/18,(p+32)/16),M=ke((u-18)/18,(p-17.5)/8.2),k=ke((u-38)/16,(p-24)/8.3),A=ke((u-11.2)/7.7,(p+43)/9),P=ke((u-47)/12,(p+3)/13);a[f]+=(-2.22*M-.62*g-.83*k)*d*m*.001,a[f+1]+=(-3.43*M+.67*k-1.65*g+.4*y-.43*P)*m*.001,a[f+2]+=(-1.11*M-.71*v-.87*k)*m*.001,i[f]+=(3.45*g+.82*w+.49*A)*d*m*.001,i[f+1]+=((3.61+.016*l)*g+1.2*v+2.92*w+.84*k+1.43*P+.77*A)*m*.001,i[f+2]+=(2.69*g-.84*v-1.83*w+.72*y)*m*.001}for(let f of n){let l=Dr(f,t.index.array);for(let p=0;p<f.length;p++)f[p]-=e[p],l[p]-=o.array[p];t.morphAttributes.position.push(new _t(f,3)),t.morphAttributes.normal.push(new _t(l,3))}}var Ll=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],Jn=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),jl;function Dl(){let t=[],e=[],o=[];for(let s of[-1,1]){let c=-.045,r=87.59;for(let[f,[l,p,h,u,d]]of Ll.entries()){let m=Math.cos(u),b=Math.sin(u),x=c+.5*l*m,g=r-.5*l*b-.5*h,v=-72.78+d+s*(f===1?.18:.055);for(let y=0;y<=12;y++){let w=(y/12-.5)*Math.PI,M=Jn(Math.cos(w),.285),k=(Jn(Math.sin(w),.459)+1)*.5;for(let A=0;A<=24;A++){let P=2*Math.PI*A/24,z=Jn(Math.sin(P),.659),C=Jn(Math.cos(P),.792),T=.5*l*M*z*(1-.061*k),S=.5*h*M*C+k*.61,j=v+(.231+.078*f)*z*z+.158*z+(f===2?.69*Math.abs(z):0),I=t.length/3;t.push((x+m*T+b*S)*s*.001,(j+p*k)*.001,-(g-b*T+m*S)*.001);let G=(.43+.57*Math.max(C,0))*(1.13-.9*k)*(1-.186*f);if(e.push(G*.377,G*.311,G*.258),A&&y){let B=I-24-1;s>0?o.push(B-1,I-1,I,I,B,B-1):o.push(B-1,B,I,I,I-1,B-1)}}}c+=l*m-.083,r-=l*b}}let i=new rt;return i.setAttribute("position",new _(t,3)),i.setAttribute("color",new _(e,3)),i.setIndex(o),i.computeVertexNormals(),i}function x1(){let t=new E(jl??(jl=Dl()),new pt({vertexColors:!0,side:O,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var Jr={a:[.94,.03,.11],ae:[.69,0,.61],eo:[.79,.09,.07],e:[.59,.015,.67],o:[.52,.85,0],u:[.36,1,0],eu:[.31,.02,.33],i:[.33,0,.93]},$n=[0,0,0],Gl=["a","ae","ia","iae","eo","e","ieo","ie","o","oa","oae","oe","io","u","ueo","ue","ui","iu","eu","eui","i"],Vl=new Set([6,7,8,17]),Rl=new Set([10,14,16,17,18,26]),Hl={jaw:0,round:0,spread:0,drive:0,seal:0,index:-1},Nl=t=>t*t*(3-2*t),tn=(t,e,o)=>t+(e-t)*o,_l=t=>Math.min(1,Math.max(0,t));function Wl(t){let e=t.codePointAt(0)-44032;if(!(e>=0&&e<11172))return null;let o=Math.floor(e/588),n=Math.floor(e%588/28),a=e%28,i=Gl[n],s=Jr[i]?null:i==="eui"?"eu":i[0];return{onset:o,nucleus:n,coda:a,attack:Vl.has(o),release:Rl.has(a),glide:s?Jr[s]:null,vowel:Jr[s?i.slice(s.length):i]}}function en(t,e=1/0){let o=[],n=[],a=0,i=0;for(let f of t.normalize("NFC").replaceAll("219번","이백십구번").replace(/[0-9]/g,l=>"영일이삼사오육칠팔구"[+l])){let l=Wl(f);if(l){let p=1+(l.coda?.094:0)+(l.glide?.091:0);o.push({...l,letter:f,index:i,units:a,step:p}),a+=p}else/[.,…!?，]/.test(f)?a+=f===","?.52:.88:/\s/.test(f)&&(a+=.135);i++}let s=Math.min(.266,Math.max(0,e)/(a+.98)),c=(f,l,p=1,h=0)=>{let[u,d,m]=l;n.push({at:f*s,jaw:u,round:d,spread:m,drive:p,seal:h})};c(0,$n,0);for(let[f,l]of o.entries()){let p=.42+l.units,h=p+l.step,u=o[f+1];l.start=p*s,l.stop=h*s;let[d,m,b]=l.vowel;l.attack||o[f-1]?.release&&p-o[f-1]?.stop/s<.33?c(p,[0,.1*m,.04*b],1,1):l.glide?c(p,[.23,l.glide[1]*.83,l.glide[2]*.73]):c(p,[Math.min(.24,d*.46),m*.53,b*.51]),l.glide&&l.attack&&c(p+.22,[.22,l.glide[1]*.86,l.glide[2]*.67]),l.peak=(p+.53*l.step)*s,c(p+.53*l.step,l.vowel),l.release?c(h-.112,$n,1,1):!u||u.units-l.units-l.step>.34?c(h-.017,[.065,m*.16,b*.16]):u.attack?c(h-.07,$n,1,1):c(h-.195,[d*.72,m*.69+.21*u.vowel[1],b*.66+.24*u.vowel[2]])}let r=(o.at(-1)?.stop??0)+.38*s;return c(r,$n,0),{text:t,beats:o,frames:n,end:r}}function on(t,e){if(!t||!(e>=0&&e<t.end))return Hl;let o=0,n=t.frames.length-1;for(;n-o>1;){let r=o+n>>1;t.frames[r].at<=e?o=r:n=r}let a=t.frames[o],i=t.frames[n],s=Nl(_l((e-a.at)/(i.at-a.at))),c=t.beats.find(r=>r.start<=e&&e<r.stop);return{jaw:tn(a.jaw,i.jaw,s),round:tn(a.round,i.round,s),spread:tn(a.spread,i.spread,s),drive:tn(a.drive,i.drive,s),seal:tn(a.seal,i.seal,s),index:c?.index??-1}}var b1=new WeakMap;function Fl(t){if(t?.who!=="haesol"||!t.line)return null;let e=b1.get(t);if(!e){let n=t.duration??t.left;e={timing:en(t.line,n),total:n},b1.set(t,e)}let o=on(e.timing,e.total-t.left);return o.drive?o:null}var F0=[{text:"별아, 내 말 들리니?",time:4.4,feeling:-.81,gaze:.48,nod:-.049},{text:"나 지금 삼성역이야.",time:3.32,feeling:-.32,gaze:-.51,nod:.073},{text:"보라색 우산 기억나?",time:3.85,feeling:.34,gaze:.35,nod:-.024},{text:"오늘은 내가 마중 갈게.",time:4.21,feeling:.74,gaze:-.16,nod:.072}],nn=0;for(let t of F0)t.start=nn,t.score=en(t.text,Math.min(2.85,t.time-1.09)),nn+=t.time;var g1=t=>Math.min(1,Math.max(0,t)),ta=t=>(t=g1(t),t*t*(3-2*t)),$r=(t,e)=>ta(1-Math.abs(t)/e);function tr(t){let e=(t%nn+nn)%nn,o=F0.findIndex(m=>e<m.start+m.time),n=o<0?0:o,a=F0[n],i=F0[(n+3)%4],s=e-a.start,c=.165,r=on(a.score,s-c),f=g1(s/a.time),l=$r(f-.796,.235),p=$r(s-.56,.433)+.55*$r(s-1.98,.471),h=ta((s+.02)/.51),u=i.feeling+(a.feeling-i.feeling)*h,d=i.gaze+(a.gaze-i.gaze)*ta(s/.26);return{...r,idx:n,text:a.text,progress:f,elapsed:s,expression:u*(.86+.13*p),gaze:d*(.7+.3*p)-.36*l*(n%2?-1:1),pitch:a.nod*p-.037*l,turn:.061*(d-a.gaze*l)+.047*l,lean:(.034*p-.056*l)*(n%2?-1:1),down:3.64*l-1.23*p,listening:s>=a.score.end+c}}var So=t=>Math.min(1,Math.max(0,t)),rn=t=>t*t*(3-2*t);function v1(t,e,o=1.78){let n=Math.max(0,-t),a=Math.max(0,t),i=Math.max(-.028,Math.min(.058,(o-1.78)*.0106)),s=.178+.056*n+.026*a+i,c=.065+.033*n+.084*a-.49*i,r=So(e);return[s+(.782-s)*r,c+(.247-c)*r]}function y1(t,e=0,o=0){let n=(a,i,s,c)=>{let r=((t-a)%15.94+15.94)%15.94;return r>=i+s+c?0:r<i?rn(r/i):1-rn(So((r-i-s)/c))};return Math.max(rn(So(e)),(1-.91*So(o))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function w1(t,e,o,n){let a=(t%11.18+11.18)%11.18,i=(f,l)=>rn(So((a-f)/.064))-rn(So((a-l)/.09)),s=i(1.317,2.224)-.73*i(5.39,6.43)+.66*i(8.55,9.98),c=i(3.8,4.27)+.68*i(8.65,9.07),r=(1-.38*Math.abs(o))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*e+r*(3.86*s+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+r*(3.96*c+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*o))]}function er(t,e){let o=(t>0?89+164*e:98+159*e)*t,n=Math.pow(Math.max(0,Math.sin(e*Math.PI)),.723),a=(t>0?589.75:590.2)-20.34*e+1.39*Math.sin(2*Math.PI*e),i=a-(45.27-2.63*e)*n,s=a+(16.81+1.88*e)*n;return{x:o,top:i,bottom:s,edge:n}}var M1=t=>t>0?169.65:-175.05;var Ul=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,El=`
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
`;function k1(t,e,o){let n=[],a=[],i=[],s=[];for(let g of[-1,1])for(let v=0;v<=20;v++)for(let y=0;y<=56;y++){let w=y/56,M=v/20,{x:k,top:A,bottom:P,edge:z}=er(g,w),C=A+(P-A)*M,T=n.length/3,S=z*Math.sin(Math.PI*M);n.push(o0(k*o,C)*.001,n0(C)*.001,e(k,C)-315e-6-764e-6*S),a.push(w,M),i.push((o0(k*o,C)-o0(M1(g)*o,565))/o,(n0(g>0?568.1:568.9)-n0(C))/o),y&&v&&s.push(T-56-2,T-1,T,T,T-56-1,T-56-2)}let f=new rt;for(let[g,v,y]of[["position",n,3],["uv",a,2],["region",i,2]])f.setAttribute(g,new _(v,y));f.setIndex(s);let l={value:new Mn},p={value:0},h={value:new U},u={value:0},d=new Dt({uniforms:{gaze:l,shield:p,irisMotion:h,evening:u},side:O,transparent:!0,depthWrite:!1,vertexShader:Ul,fragmentShader:El}),m=new E(f,d);m.name="Haesol • corneas",m.onBeforeRender=(g,v)=>{u.value=v.userData.depot?0:b0.value},t.add(m);let b=.025,x=-1;return(g,v,y,w,M,k)=>{let A=Math.min(.12,Math.max(0,g-x));x=g,l.value.set(...w1(g,v,M,k));let P=(y?.046:0)+u.value*.076+.018*Math.sin(.914*g);b+=(P-b)*(1-Math.exp(-A*4.67));let z=v1(M,w,l.value.y);return h.value.set(...z,b),p.value=y?1:0,m.visible=w<.934,z}}var T1="data:image/webp;base64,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";var z1="./media/haesol-face.jpg?v=6057b6d96159";var ea,Ol=`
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
`,Yl=`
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
`,Kl=`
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
`,Zl=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,Xl=`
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
`;function S1(t=!1){ea||(ea=Dn(z1,T1,[187,133,106],4,"face"));let e=new pt({map:ea}),o={value:0},n={value:new U};return e.userData={helmet:o,expression:n},e.onBeforeCompile=a=>{a.uniforms.cover=o,a.uniforms.field={value:t?1:0},a.uniforms.expression=n,a.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),a.fragmentShader=Ol+a.fragmentShader.replace("#include <map_fragment>",Yl).replace("#include <normal_fragment_maps>",Kl).replace("#include <lights_phong_fragment>",Zl).replace("#include <opaque_fragment>",Xl)},e}var A1;function na(t,e){let[o,n]=bo(e);return Bn(t*Te,e,o,n)*.001}function P1(t,e,o){let s=new Float32Array(3066),c=new Float32Array(1022*2),r=new Float32Array(1022*2),f=[],l=Array.from({length:73},(P,z)=>er(e,z/72));for(let P of[0,7])for(let z=0;z<6;z++)for(let C=0;C<72;C++){let T=C+(z+P)*73;f.push(T,T+1,T+73,T+1,T+73+1,T+73)}let p=new rt;p.setAttribute("position",new _t(s,3).setUsage(zr)),p.setAttribute("uv",new _t(c,2)),p.setAttribute("lidFold",new _t(r,2)),p.setIndex(f);let h=new E(p,o);h.frustumCulled=!1,t.add(h);let u=[],d=[],m=[],b=[],x=P=>{let z=Math.sin(P*5.12837+e*2.43)*149.459;return z-Math.floor(z)};for(let P of[!1,!0])for(let z=P?13:7;z<71;z++){if(P&&x(z*11.32)<.69)continue;let C=z/72,T=x(z*31),S=x(Math.floor(z/3)+43),j=x(z*13.43)-.5,I=u.length*5;u.push({i:z,lower:P,spread:e*(C*C*.46+.045+.192*(S-.5)+j*.172+.065*(1-z%3)),width:(P?45e-6:101e-6)+(P?38e-6:61e-6)*T,length:((P?55e-5:.00181)+(P?.00129:.00279)*Math.sin((C-.12)*2.82))*(.63+.41*T+.205*S),rnd:T,sway:j}),m.push(I,I+1,I+2,I+1,I+2,I+3,I+2,I+3,I+4),d.push(...Array(15).fill(0));for(let G=0;G<5;G++){let B=(P?.053:.014)+.009*T+(G===4?.029:0);b.push(B*1.36,B*.68,B*.59)}}let g=u.length*5;for(let P=0;P<73;P++){d.push(0,0,0,0,0,0),b.push(.017,.006,.007,.026,.012,.011);let z=g+P*2;P>0&&m.push(z-2,z-1,z,z-1,z,z+1)}let v=new rt;v.setIndex(m);let y=new _(d,3).setUsage(zr);v.setAttribute("position",y),v.setAttribute("color",new _(b,3));let w=new E(v,new nt({vertexColors:!0,side:O}));w.frustumCulled=!1,t.add(w);let M=-1,k=-1,A=-1;return(P,[z,C])=>{if(!(M===P&&Math.abs(z-k)<.0028&&Math.abs(C-A)<.0028)){M=P,k=z,A=C;for(let T=0;T<=72;T++){let{x:S,top:j,bottom:I,edge:G}=l[T],B=I-j,V=j+B*z,W=I-B*C;for(let N=0;N<14;N++){let F=N<7,X=(F?N:13-N)/6,it=F?j-12-7*G*P:I+7+4*G*P,K=F?V+.85:W-.84,et=it+(K-it)*X,vt=11e-6+.00124*G*Gt(Math.min(1,X*(1.17+.26*P)))+35e-5*G*(F?1:.28)*Math.sin(X*Math.PI)**2+455e-6*G*P*Math.sin(X*Math.PI)**2,ct=T+N*73;s[3*ct]=o0(S*Te,et)*.001,s[3*ct+1]=n0(et)*.001,s[3*ct+2]=na(S,et)-vt,c[2*ct]=(634-.993*S)/1254;let dt=F?it+16*X:it-8*X;c[2*ct+1]=1-dt/1254,r[2*ct]=T/72,r[2*ct+1]=(F?1:-1)*(1+X)}}for(let T=0;T<u.length;T++){let{i:S,lower:j,length:I,spread:G,width:B,rnd:V,sway:W}=u[T],N=3*(S+(j?7:6)*73),F=s[N]+W*255e-6,Q=s[N+1],X=s[N+2]-6e-5,it=I*(j?-.46-.14*V:.324+.293*V-.823*P),K=I*G,et=j?-44e-6:-32e-5,vt=T*5;y.setXYZ(vt,F-B,Q,X),y.setXYZ(vt+1,F+B,Q,X),y.setXYZ(vt+2,F+K*.4-B*.76,Q+it*.3+et,X-I*.57),y.setXYZ(vt+3,F+K*.4+B*.76,Q+it*.3+et,X-I*.57),y.setXYZ(vt+4,F+K,Q+it,X-I)}for(let T=0;T<73;T++){let S=3*(T+438),I=59e-5*l[T].edge*(.57+.78*T/72),G=g+T*2,B=s[S+2]-165e-6;y.setXYZ(G,s[S],s[S+1]-22e-6,B),y.setXYZ(G+1,s[S],s[S+1]+I,B-9e-5)}y.needsUpdate=!0,p.attributes.position.needsUpdate=p.attributes.uv.needsUpdate=!0,p.computeVertexNormals()}}}var oa;function Jl(t,e){if(!oa){let n=new rt,a=[],i=[],s=[],c=r=>{let f=Math.sin(r*123.456)*83.718;return f-Math.floor(f)};for(let r of[-1,1])for(let f=0;f<122;f++){let l=(f+c(f*8+r))/122,p=12.4+44*l,h=499-22*l-18*Math.sin(l*Math.PI)+9.5*Math.cos(l*2.85)-22*c(f+r*634),u=3.2+3.6*c(f*117)+2.44*Math.sin(Math.PI*l),d=.18+Math.min(1,l*3.45)*.83,m=25.6*Math.exp(-l*3.42)+3.3-16.2*l,b=.033+.053*c(f*52+.43);for(let x=0;x<=3;x++){let g=x/3,v=(p+u*g*d)*r,y=h-(m+5.8*(c(f*131.4+r)-.5))*g-(3.5+3.7*c(f+78))*Math.sin(Math.PI*g);for(let w of[-1,1]){let M=y+w*b*(1-g*.97)/Te,k=a.length/3;a.push(o0(v,M)*.001,n0(M)*.001,na(v/Te,M)-(24e-5+51e-5*Math.sin(Math.PI*g))),i.push(.526,M,0),x&&w===1&&s.push(k-3,k-2,k,k,k-1,k-3)}}}n.setAttribute("position",new _(a,3)),n.setAttribute("land",new _(i,3)),n.setIndex(s),n.computeVertexNormals(),Xr(n),oa=n}let o=new E(oa,new nt({color:3086870,side:O}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function C1(t,e=!1){A1??(A1=m1());let o=S1(e),n=new E(A1,o);n.name="Haesol • face",t.add(n),Jl(t,n),t.add(x1());let a=new pt({map:o.map,side:O,emissive:3414294,specular:1971217,shininess:23});a.userData.shut={value:0},a.onBeforeCompile=c=>{c.uniforms.shut=a.userData.shut,c.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
margin=lidFold;lidPoint=position;`),c.fragmentShader=`varying vec2 margin;varying vec3 lidPoint;uniform float shut;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
    `)};let i=k1(t,na,Te),s=[P1(t,1,a),P1(t,-1,a)];return(c,r,f=0,l=0,p=0,h=0,u)=>{n.morphTargetInfluences[2]=q(p,0,1),n.morphTargetInfluences[3]=u?.round||0,n.morphTargetInfluences[4]=u?.spread||0,o.userData.expression.value.set(f,p,u?.heat||0),n.morphTargetInfluences[0]=q(-f,0,1),n.morphTargetInfluences[1]=q(f,0,1),o.userData.helmet.value=r?1:0;let d=y1(c,h,u?.attention);a.userData.shut.value=d;let m=i(c,l,r,d,f,u);for(let b of s)b(d,m)}}var Ao=t=>{let e=new Y;return t.add(e),e},or=t=>new d0(t.map(e=>new U(...e))),I1=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function B1(t,e,o){let n=[],a=[];for(let s=0;s<=o;s++)for(let c=0;c<=e;c++){n.push(...t(c/e,s/o));let r=n.length/3-1;c&&s&&a.push(r-e-2,r-1,r,r,r-e-1,r-e-2)}let i=new rt;return i.setAttribute("position",new _(n,3)),i.setIndex(a),i.computeVertexNormals(),i}function q1(t=!1){let e=[],o=0,n=0;function a(s,c,r=.92,f=.015,l=null,p=1.17,h=12,u=6){e.push({points:s,base:c,root:r,tip:f,color:l,w:p,res:h,rad:u}),o+=(h+1)*u,n+=h*u*6}function i(s){let c=new rt,r=(I,G,B=Float32Array,V=!1)=>{let W=new B(o*G);return c.setAttribute(I,new _t(W,G,V)),W},f=r("position",3),l=r("normal",3),p=r("color",3),h=r("fibre",4),u=r("wisp",3),d=t&&r("skinIndex",4,Uint16Array),m=t&&r("skinWeight",4),b=!t&&r("brush",4,Int16Array,!0),x=o>65535?new Uint32Array(n):new Uint16Array(n);c.setIndex(new _t(x,1));let g=c.sheets=[],v=32767/.002,y=new kt,w=0,M=0,k=0,A=[],P=[],z=[],C=[];for(let{points:I,base:G,root:B,tip:V,color:W,w:N,res:F,rad:Q}of e){let X=or(I),it=X.computeFrenetFrames(F,!1),K=X.getLength();g.push({vertex:w,offset:M,n:Q,m:F,wrap:!0,radius:G}),k++,y.set(W||I1[Math.floor(Z(k*18)*I1.length)]);let et=Z(k*74.31),vt=Math.sqrt(N);for(let ct=0;ct<Q;ct++){let dt=ct*2*Math.PI/Q;A[ct]=Math.cos(dt),P[ct]=Math.sin(dt);let Nt=A[ct]/N;z[ct]=1/Math.sqrt(Nt*Nt+P[ct]*P[ct]),C[ct]=.19*Z(k*34+ct)}for(let ct=0;ct<=F;ct++){let dt=ct/F,Nt=G*(B+(.99-B)*Math.sin(Math.PI*dt))*(1-(1-V)*dt**2.62),Ye=X.getPointAt(dt),he=it.normals[ct],Lt=it.binormals[ct],yt=it.tangents[ct],Ae=t?c1(dt*K):null;for(let ne=0;ne<Q;ne++,w++){let Kt=3*w,D=4*w,J=A[ne],ot=P[ne],ht=J/N,ft=J*Nt*N,R=ot*Nt;f[Kt]=Ye.x+he.x*ft+Lt.x*R,f[Kt+1]=Ye.y+he.y*ft+Lt.y*R,f[Kt+2]=Ye.z+he.z*ft+Lt.z*R,l[Kt]=(he.x*ht+Lt.x*ot)*z[ne],l[Kt+1]=(he.y*ht+Lt.y*ot)*z[ne],l[Kt+2]=(he.z*ht+Lt.z*ot)*z[ne],h[D]=yt.x,h[D+1]=yt.y,h[D+2]=yt.z,h[D+3]=et,u[Kt]=J,u[Kt+1]=ot,u[Kt+2]=dt,t?(d[D]=Ae[0],d[D+1]=Ae[1],m[D]=1-Ae[2],m[D+1]=Ae[2]):(b[D]=Math.round((he.x*ft+Lt.x*R)*v),b[D+1]=Math.round((he.y*ft+Lt.y*R)*v),b[D+2]=Math.round((he.z*ft+Lt.z*R)*v),b[D+3]=Math.round(Nt*vt*v));let jt=.61+.34*dt+C[ne];if(p[Kt]=y.r*jt,p[Kt+1]=y.g*jt,p[Kt+2]=y.b*jt,ct){let Ke=ne+1===Q?w+1-Q:w+1;x[M++]=w-Q,x[M++]=Ke-Q,x[M++]=Ke,x[M++]=Ke,x[M++]=w,x[M++]=w-Q}}}}let T=p1(!t);if(t)return f1(s,c,T);let S=at(s,c,T),j=new ae;return S.onBeforeRender=I=>{T.userData.pixels.value=I.getCurrentViewport(j).w},S.userData.keep=!0,S}return{line:a,make:i}}function $l(t,e=!1){let o=Ao(t),n=q1(),a=q1(!0);if(d1(o,n),e)for(let r of[-1,1])for(let f=0;f<68;f++){let l=Z(f*319+r),p=Z(138+f*.442+r),h=f>48,u=r<0?.081:.039,d=h?.009+.018*l:.009*l,m=[[r*(.019+.016*p),.094+p*.003,-.022-.009*l],[r*(.038+.012*p),.086+l*.008,-.061],[r*(.051+.009*p),.066+l*.007,-.078-.003*p],[r*(.06+.006*p+d*.34),.043+l*.005,-.079+.008*p],[r*(.061+.009*p+d*.64),.012-.005*p,-.073+.009*p],[r*(.062+.006*p+d*.67),-.011-u*.28,-.066+.008*p],[r*(.056+.008*p+d),-.008-u*(.79+.27*p),-.064+.016*l]];n.line(m,h?155e-6:44e-5+46e-5*l,.23,.007,f%8===0?4796460:null,1.39,19,4)}n.make(o);let i=Ao(t);i.position.set(0,e?-.012:-.033,.111);let s=48;for(let r=0;r<s+112;r++){let f=r>=s,l=r*2.39995,p=Z(r+614),h=Z(r*9-12),u=Z(r+231),d=f?1.05+.226*p:Math.sqrt((r+1)/s),m=.32*(u-.37),b=.002+.007*p,x=(Math.sin(l)*.5+.5)*.58+.42*h,g=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+h*.03,-.238-u*.079,.213+.031*p,.039,.044]].map(([v,y,w,M,k],A)=>{let P=A/7,z=l+m*A+.23*Math.sin(P*6.4+h),C=Math.cos(z)*d,T=Math.sin(z)*d,S=b*P*Math.sin(11*P+l);return[v+M*C+S,y+k*T*(1-P*P*.9)-x*.013*P*P,w+k*T*P+S*.44]});a.line(g,f?169e-6+h*465e-6:.00624+.0054*h,f?.31:.535,.009,r%19===11?4859940:null,f?1.1:1.358,f?22:32,f?4:7)}if(e){for(let r=0;r<68;r++){let f=Z(721+r),l=f-.5,p=Z(r*7+231);a.line([[0,0,.011],[.017+l*.063,.042-p*.024,.061],[.068+l*.088,-.023,.136+p*.032],[.089+l*.121,-.111,.225+p*.013],[.034+l*.086,-.232,.204+.071*p],[l*.081,-.316-p*.067,.156+.052*p]],64e-5+p*.00166,.16,.009,r%8?null:5583655,1.32,22,5)}for(let r=0;r<5;r++){let f=at(i,new I0(.022+.001*r,.003,7,27),Rt(r%2?4467497:12871986),.004+r*.001,.002+r*.001,.013+.004*r);f.rotation.y=.16}}let c=a.make(i);H(i,.003,.004,.013,.0248,.0242,.018,4595488);for(let r=0;r<6;r++){let f=at(i,new I0(.0208+4e-4*r,.00269,9,46),Rt(r===1||r===5?12409640:r%2?5384997:7420201),.0011*r,.0015+.00131*r,.002+.0046*r);f.rotation.set(-.193,.164+.091*Math.sin(r*3.23),0),f.scale.y=.963}return tt(i),function(r,f,l,p,h,u){let d=-h*.503+Math.sin(l-.96)*.211*p+.031*Math.sin(r*2.31)+.27*u,m=Math.sin(l*2-1)*.185*p-.028*Math.cos(r*2)-.207*p-.289*u;c(f,d,m)}}function t2(t){let e=Ao(t),o=Ps(1253170),n=725536,a=15491102,i=8291476,s=St(6094841);function c(d,m,b=1){let x=Math.cos(d),g=Math.sin(d),v=(1.647-.422*x+.218*(1-x*x))*m+.002;return[b*.101*Math.sin(v)*g,.015+.135*b*Math.cos(v),.007-.123*b*Math.sin(v)*x]}let r=(d,m,b,x)=>at(e,B1((g,v)=>c((.5-g)*Math.PI*2,d+v*(m-d),b),72,21),x);r(.01,1,1,o),r(.953,1.025,1.009,Rt(n));let f=(d,m,b)=>at(e,new ro(or(d),Math.max(8,d.length),m,6),Rt(b)),l=(d,m,b,x,g)=>f(Array.from({length:49},(v,y)=>c(d+(m-d)*y/48,b,1.012)),x,g);l(-Math.PI,Math.PI,.966,.0022,i),l(2,4.28,.872,.0047,a);for(let d of[-1,1]){let m=[];for(let v=-12;v<=12;v++){let y=v/12;m.push(c((y<0?Math.PI:0)+d*(.271+Math.abs(y)*.06),Math.abs(y)*.678+.057,1.01))}f(m,.002,15628334);let b=d*.091;H(e,b,4e-4,-.003,.017,.058,.048,n);for(let[v,y,w,M]of[[.008,.042,.024,i],[.021,.036,.012,n],[.029,.026,.006,a],[.033,.015,.003,2764868]])at(e,new Zt(y,y,w,32),Rt(M),d*(.09+v),.003,-.005).rotation.z=1.571;for(let v=0;v<6;v++){let y=v*Math.PI/3;H(e,d*.118,.003+Math.sin(y)*.032,-.005+Math.cos(y)*.032,.002,.002,.002,i)}let x=or([[b,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),g=new ro(x,15,.0066,6);at(e,g,Rt(n)),L(e,d*.061,-.102,-.029,.014,.024,.024,d>0?a:n,.004),L(e,d*.064,.065,-.082,.021,.008,.009,s,.002).rotation.y=-d*.72}let p=new pt({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:O});function h(d,m){let b=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(b)*.119*x,.006+Math.cos(b)*.059+.083*m,.002-Math.cos(b)*.149*x]}let u=at(e,B1(h,42,11),p);u.renderOrder=4,u.userData.keep=!0;for(let d of[0,1])f(Array.from({length:32},(m,b)=>h(b/31,d)),.00166,i);return L(e,0,.054,.124,.077,.031,.017,n,.007),L(e,0,.053,.134,.06,.008,.007,s,.002),tt(e),e}function ra(t,e=!1){let o=Ao(t),n=C1(o,e),a=$l(t,e),i=t2(t),s=Ao(t),c=Ao(t);for(let f of[-1,1])H(s,f*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),H(s,f*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);u1(t);let r=1381667;H(c,.084,-.018,-.002,.011,.024,.017,r),H(c,.092,-.018,-.002,.004,.016,.011,3622241),at(c,new ro(or([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),Rt(r)),H(c,.041,-.081,-.102,.011,.0065,.007,r),H(c,.036,-.081,-.108,.003,.002,.002,St(7077868));for(let f=0;f<12;f++){let l=f/12*Math.PI*2;H(c,.096,-.018+.012*Math.cos(l),-.002+.008*Math.sin(l),7e-4,.00109,82e-5,527125)}return H(c,.096,-.018,-.002,.002,.0078,.0057,1318961),H(c,.0976,-.0145,-.002,.001,.001,.0027,St(7077868)),tt(s),tt(c),{cap:i,update(f,l,p,h,u,d,m=!0,b=0,x=0,g=0,v=0,y){i.visible=m,n(f,m,b,x,g,v,y),a(f,l,p,h,u,d)}}}var aa=(t,e)=>1-Math.exp(-t*e),e2={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function L1(){let t=0,e,o=0,n=0,a=0,i=0,s=0;return(c,r,f,l=0)=>{let p=f?.jump||e2,h=f?.dodge,u=h?.side||0,d=h?.load||0,m=h?.reach||0,b=h?.plant||0,x=h?.trail||0,g=f?.heading,y=e===void 0?0:Bt(e,g??0);e=g;let w=f?.reset||Math.abs(y)>.81,M=q(Math.abs(r)/2.16,0,1),k=q((Math.abs(r)-1.71)/4.64,0,1),A=w?0:q(y/Math.max(1e-5,c*2.65),-1,1),P=q((r-t)/Math.max(c*18,.001),-1,1),z=Math.abs(r)<Math.abs(t)?Math.abs(P):0;w&&(n=0,a=0,o=0,s=0),t=r,o+=((w?0:P)-o)*aa(c,17.82),n+=(A-n)*aa(c,9.32),a+=(A-a)*aa(c,19.46),s=Math.max(s*Math.exp(-c*7.72),z);let C=Math.abs(n)*(1-M);i+=c*(Math.min(Math.abs(A)+.29,1.17)*1.378),i-=Math.floor(i);let T=(1-l)*(1-p.tuck),S=(.038*s+.025*Math.abs(o)+.019*Math.abs(n)*k+.034*C)*T;return{dodge:h,shift:u*(.052*m-.058*d+.026*x),sink:S+.141*d+.147*m+.166*b+.061*x+.124*p.launch+.194*p.land,pitch:(-.169*o+.024*s)*T-.183*p.launch-.254*p.land-.18*p.tuck-.193*d-.249*m-.189*b,headTurn:-.276*a*T-u*(.371*d+.243*m-.099*b),twist:-.163*n*T+.241*p.tuck*p.lead+u*(.283*d-.412*m+.213*b),roll:-n*(.058+.064*M+.182*k)*T+u*(.092*d-.367*m+.174*b),look:a*T+u*(d+.46*m-.17*b),pivot:C,transfer:i,bank:n*T,spring:.197*p.launch+.71*p.tuck+.292*p.land+.67*m+.42*b,jump:p}}}function j1(t,e,o){let{jump:n,pivot:a,transfer:i,bank:s}=t,c=(i+(e===1?.5:0))%1,r=a*Math.pow(Math.max(0,Math.sin(2*Math.PI*c)),1.64),f=e===n.lead,l=n.tuck**1.14,p=n.launch,h=n.land,u=q(p+h+l*1.45,0,1),d=o*(1-u)+(f?-.244:.186)*l+e*(.061*p-.056*h)+e*s*a*Math.sin(c*2*Math.PI)*.066,m=(f?.362:.226)*l+r*.089,b=-(f?.23:.809)*l-r*.103;return{z:d,y:m,toe:b,settle:u,contact:!n.air&&r<.001,turn:s*a*(c-.5)*.37}}var an=t=>t*t*(3-2*t),fe=.416,Jt=.395;function D1(t){return .4-.04*q(t-2.5,0,1)-.03*q(t-3.5,0,1)-.087*q((t-4.5)/1.85,0,1)}function G1(t){let e=q((t-2.36)/3.99,0,1),o=an(q((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*q(.48+t*.321,.48,1),a=(1-o)*.515+o*D1(t);return{sprint:e,stride:n,contact:a,run:o,speed:t}}function V1(t,e,o){let n=t*2-Math.floor(t*2),a=.85+.077*Math.sin(n*Math.PI)**2,i=2.36+3.99*e,s=an(q((i-2.36)/.14,0,1)),c=D1(i),r=.847-.057*e,l=(.868-.036*q((i-2.5)/2,0,1)+.005*q((i-4.5)/1.85,0,1)-r)/(1-Math.cos(c*Math.PI*2)),p=r+l*(1-Math.cos((n-c)*Math.PI*2));return .935+o*((1-s)*a+s*p-.935-.017*s*(1-s))}function R1(t,e,o,n,a,i=0,s=0,c=null){let{stride:r,contact:f,sprint:l}=t,p=(e+(o===1?0:.5))%1,h=r*f*.5,u,d=0,m=0;if(p<f)u=(p/f-.5)*f*r;else{let T=(p-f)/(1-f),S=Math.sin(T*Math.PI),j=Math.min(1.87,(1-f)*r);u=h*(1-2*an(T))+j*(2*T-1)*T*(T-1);let I=Math.sin(Math.pow(T,.731)*Math.PI);if(d=.102*S+.282*l*I**1.343,t.run>0){let G=q((t.speed-2.5)*.5,0,1),B=.692-.022*G-.019*q((t.speed-4.5)/1.85,0,1),W=p<B?(p-f)/(B-f):(1-p)/(1-B),N=Math.sin(Math.PI*.5*W)**2,Q=.17+((92+27*G+12*q((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*N,X=fe*fe+Jt*Jt+2*fe*Jt*Math.cos(Q),it=.173-.025*G,K=Math.sin(Math.PI*T);u+=t.run*(it-u)*N*(.87-.75*an(q((p-B)/.236,0,1)));let et=a-.13-Math.sqrt(Math.max(.018,X-u*u)),vt=an(q(Math.min(p-f,1-p)/.125,0,1));d+=(Math.max(.086*K,et)-d)*t.run*vt}m=Math.max(-.438*S-.605*l*I+.201*Math.sin((T-.561)*Math.PI*2)*S,-d*4.24)}u=((u-s*.086)*n+.296*s*o+.081*o*Math.sin(i))/Math.cos(i),m*=n;let b=n*d,x=0,g=0,v=!0;if(c){let T=j1(c,o,u);u=T.z,b=b*(1-T.settle)+T.y,x=T.toe,g=T.turn,v=T.contact,m=m*(1-T.settle)+x}let y=c?.dodge,w=0;if(c?.ready&&(w+=o*.051*c.ready-.027*c.rest,u+=o*.104*c.ready),y){let T=o===y.side,S=q(y.load+y.reach+y.trail+y.plant,0,1);w=o*(T?.031*y.load+.295*y.reach+.16*y.plant:.127*y.load+.213*y.reach+.11*y.trail),u=u*(1-.88*S)+(T?-.106:.151)*S,b=b*(1-S)+(T?.142*y.reach:.179*y.trail),m=m*(1-S)-(T?.062*y.reach:.351*y.trail),v=b<.007,g=y.side*(T?.226:.487)*S}let M=Math.sqrt(Math.max(.001,(fe+Jt-.002)**2-u*u)),k=a-.031-.099-b,A=Math.min(M,w?Math.hypot(k,w):k),P=w?Math.atan2(w,k):0,z=Math.acos(q((A*A+u*u-fe*fe-Jt*Jt)/(2*fe*Jt),-1,1)),C=Math.atan2(-u,A)+Math.atan2(Jt*Math.sin(z),fe+Jt*Math.cos(z));return{phase:p,support:p<f&&v,turning:g,spread:P,lateral:w,plantar:b,z:u,y:A,pitch:m,thigh:C,knee:-z,ankle:m+z-C,lift:d}}var o2=new At,H1=new h0,sn=new U;function n2(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let a=0;a<n.count;a++)sn.fromBufferAttribute(n,a).applyMatrix4(o.matrix),sn.y<.046&&e.push(sn.x,sn.y,sn.z)}return new Float32Array(e)}function r2(t,e,o){let{thigh:n,shin:a,foot:i}=o;n.updateMatrix(),a.updateMatrix(),i.updateMatrix();let s=o2.copy(e.matrix).multiply(n.matrix).multiply(a.matrix).multiply(i.matrix).elements,c=o.sole??(o.sole=n2(i)),r=t.u+t.across*s[12]+t.back*s[14],f=t.across*s[0]+t.back*s[2],l=t.across*s[4]+t.back*s[6],p=t.across*s[8]+t.back*s[10],h=t.base+.009+s[13],u=2;for(let d=0;d<c.length;d+=3){let m=c[d],b=c[d+1],x=c[d+2],g=r+f*m+l*b+p*x;u=Math.min(u,h+s[1]*m+s[5]*b+s[9]*x-Pr(g))}return u}function N1(t,e,o,n,a){let i=Math.sign(-o.back),s=Math.abs(o.back);if(s<.74)return e;let c=a>3.22?2:1,r=2*io*c/s,f=so[1]-so[0]-13*io,l=o.u-so[0]-.5*io+i*.067;for(let u=1;u<3;u++)l-=f*q((o.u-so[u]+1.86)/1.86,0,1);c===2&&(t.contact=Math.min(t.contact,.224));let p=.5*t.contact+i*l/(2*io*c),h=p-e-Math.round(p-e);return t.stride=r,(e+q(h,-n*2.94,n*2.94)+2)%1}function _1(t,e){let o=Math.min(...so.map(n=>Math.max(n-t.u,0,t.u-n-10*io)));return q(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function W1(t,e,o,n,a){t.updateMatrix();let i=0;for(let s of e){let{pose:c,thigh:r}=s,l=.004-r2(n,t,s),p=c.support?0:Math.min(1,c.plantar*12),h=Math.max(l,l*(1-p)+p*.084),u=Math.cos(r.rotation.z),d=Math.sqrt(Math.max(.001,(fe+Jt-.002)**2-c.z**2)),m=c.y-(a.air?Math.max(0,h):h)/u;c.support&&(i=Math.min(i,(d-m)*u)),s.rise=h,s.drop=Math.min(m,c.support?1/0:d)}t.position.y+=i;for(let s of e){let{thigh:c,shin:r,foot:f,pose:l,contact:p}=s,h=q(s.drop+i/Math.cos(c.rotation.z),.01,fe+Jt-.002),u=Math.acos(q((h*h+l.z**2-fe**2-Jt**2)/(2*fe*Jt),-1,1));H1.copy(c.quaternion).multiply(r.quaternion).multiply(f.quaternion),c.rotation.x=Math.atan2(-l.z,h)+Math.atan2(Jt*Math.sin(u),fe+Jt*Math.cos(u)),r.rotation.x=-u,f.quaternion.copy(c.quaternion).multiply(r.quaternion).invert().multiply(H1),l.y=h,l.thigh=c.rotation.x,l.knee=-u,p.position.y+=s.rise}o.position.y=.032+Pr(n.u)-n.base}function F1(t){let e=It((t-2.87)/1.68),o=It((t-3.16)/.65),n=It((t-5.2)/1.56),a=It((t-.04)/1.24)*(1-n);return{ease:e,end:n,active:a,pitch:-.104+.167*e-.055*Math.sin(3.32*t)*o-.132*n,yaw:.205-.283*e+.222*n,lean:-.045-.072*a+.041*o}}var a2=new U(0,-1,0),U0=new U,E0=new U,nr=new U,sa=new U,cn=new U,ln=new U,rr=new U,s2=new At,ia=new h0,ca=new h0,i2=new h0().setFromEuler(new Tn(-2.49,.37,.02));function U1({shoulder:t,elbow:e,hand:o},n,a,i=1){let s=4*i*(1-i);U0.set((a?.1245:.098)+.05625,(a?.003:-.018)-.10235,(a?-.005:-.002)-.09312),U0.applyQuaternion(n.quaternion).add(n.position),U0.lerp(E0.set(.183,-.094,-.094),1-i),U0.x+=(.022+.096*i*i)*s,U0.z-=.131*s,ca.copy(n.quaternion).multiply(i2);let c=e.position.length(),r=o.position.length();E0.subVectors(U0,t.position);let f=Math.min(c+r-.001,Math.max(Math.abs(c-r)+.001,E0.length()));E0.normalize();let l=(c*c-r*r+f*f)/(2*f);nr.set(.196,-1,.396-1.111*i),nr.addScaledVector(E0,-nr.dot(E0)).normalize(),sa.copy(t.position).addScaledVector(E0,l).addScaledVector(nr,Math.sqrt(Math.max(0,c*c-l*l))),t.quaternion.setFromUnitVectors(a2,ln.subVectors(sa,t.position).normalize()),cn.set(1,0,0).applyQuaternion(ca),cn.lerp(rr.set(1,0,0),1-i),ln.subVectors(sa,U0).normalize(),rr.crossVectors(cn,ln).normalize(),cn.crossVectors(ln,rr),ia.setFromRotationMatrix(s2.makeBasis(cn,ln,rr)),e.quaternion.copy(t.quaternion).invert().multiply(ia),o.quaternion.identity().slerp(ia.invert().multiply(ca),i**6),o.userData.grip(.236+.222*i,.21+.203*i,.097*i)}var la=new WeakMap;function c2(t){if(!t.sheets?.length||!t.index)return t;if(la.has(t))return la.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,a=0;function i(r){r>n&&(o.set(e.subarray(n,r),a),a+=r-n),n=r}for(let{vertex:r,offset:f,n:l,m:p,reverse:h,wrap:u,chin:d,radius:m}of t.sheets){if(i(f),u&&m<34e-5&&r%5!==0){n=f+l*p*6;continue}let b=l+(u?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),g=u?Math.min(l,Math.max(4,Math.ceil(l*.55))):x(l),v=u&&m<.001?Math.max(4,Math.ceil(p/3)):x(p),y=0;for(let w=1;w<=p;w++){let M=d?.[w];if(w<p&&!(M>=930&&M<=951)&&Math.floor((w+.5)*v/p)===Math.floor((w-.5)*v/p))continue;let k=0;for(let A=1;A<=g;A++){let P=u&&A===g?0:Math.round(A*l/g),z=r+y*b+k,C=r+y*b+P,T=r+w*b+k,S=r+w*b+P;o[a++]=z,o[a++]=h?T:C,o[a++]=S,o[a++]=S,o[a++]=h?C:T,o[a++]=z,k=P}y=w}n=f+l*p*6}if(i(e.length),a>=e.length)return t;let s=new rt,c=o.slice(0,a);if(s.name=t.name,t.morphAttributes.position){let l=function(p){let{array:h,itemSize:u,normalized:d}=p,m=new h.constructor(f.length*u);for(let b=0;b<f.length;b++)for(let x=0;x<u;x++)m[b*u+x]=h[f[b]*u+x];return new _t(m,u,d)},r=new Uint32Array(t.attributes.position.count),f=[];for(let p=0;p<a;p++){let h=c[p];r[h]||(r[h]=f.push(h)),c[p]=r[h]-1}for(let[p,h]of Object.entries(t.attributes))s.setAttribute(p,l(h));s.morphTargetsRelative=t.morphTargetsRelative;for(let[p,h]of Object.entries(t.morphAttributes))s.morphAttributes[p]=h.map(l)}else for(let[r,f]of Object.entries(t.attributes))s.setAttribute(r,f);return s.setIndex(new _t(c,1)),la.set(t,s),s}function E1(t){let e=!1,o;return(n,a,i)=>{if(!t.visible)return;let s=n.matrixWorldInverse.elements,c=t.position,r=-(c.x*s[2]+(c.y+1.59)*s[6]+c.z*s[10]+s[14]),f=.12*a*n.projectionMatrix.elements[5]/Math.max(.001,r),l=i??f<(e?97:78);if(l!==e){o||(o=[],t.traverse(p=>{if(!p.isMesh||!p.geometry.sheets)return;let h=p.geometry,u=c2(h);h!==u&&o.push({obj:p,full:h,far:u})}));for(let{obj:p,full:h,far:u}of o)p.geometry=l?u:h;e=l}}}var Po=t=>Math.max(0,Math.min(1,t)),l2=t=>{let e=Po(t);return e*e*(3-2*e)},fn=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function Q1(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,a)=>{if(!e)return t;let i=Po((Math.abs(o)-2.35)*.25),s=a?.load||0,c=a?.reach||0,r=a?.plant||0,f=Po(n.launch+(n.air?1:0)+.8*n.land+s+c+.79*r),l=Po(.78*n.launch+.44*n.tuck+.78*n.land+.74*s+.36*c+.42*r),p=l2((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*p:0)+3.56*n.land-.91*s+.86*c+3.94*r,u=Math.max(.42*i,f),d=Po(.28*i+l),m=Po(.13*n.launch+.59*n.land+.18*c+.41*r),b=Math.max(i,.76*f);return t.attention=fn(t.attention,u,u>t.attention?39:9,e),t.vertical=fn(t.vertical,h,f>.2?29:12,e),t.brow=fn(t.brow,d,d>t.brow?24:8.5,e),t.exhale=fn(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=fn(t.heat,b,b>t.heat?1.64:.48,e),t}}function f2(t=!1){let e=new Y,o=Ot(e,0,.935),n=Ot(o),a=Ot(n,0,.644,-.014),i=ra(a,t),s=t?i1(n,o):e1(n,o),c=Vt(96,96,M=>{let k=M.createRadialGradient(48,48,6,48,48,48);k.addColorStop(0,"#030511c0"),k.addColorStop(1,"#03041100"),M.fillStyle=k,M.fillRect(0,0,96,96)}),r=new nt({map:c,depthWrite:!1,transparent:!0}),f=new h0,l=new Tn(0,0,0,"YXZ"),p=at(e,new mt(1.04,1.05),r,0,.035,0);p.rotation.x=-Math.PI/2;for(let M of s)M.contact=at(e,new mt(.285,.456),r,0,.034,0),M.contact.rotation.x=-Math.PI/2;let h=L1(),u=Q1(),d,m=0,b=0,x=0,g=0,v=0,y=0,w=0;return{root:e,street:E1(e),listen:(M,k)=>U1(s[1],a,M,k),climb:t,head:a,body:n,hips:o,sides:s,get stride(){return{cycle:m,speed:v,motion:x,air:!!d?.jump.air,bank:d?.bank,dodge:d?.dodge,pivot:d?.pivot,land:d?.jump.land}},update(M,k,A=0,P=!0,z=0,C=0,T=0,S=0,j=null){y+=(q(z,-1,1)-y)*(1-Math.exp(-M*7.84)),w+=(q(C,-1,1)-w)*(1-Math.exp(-M*14)),b+=M;let I=q(Math.abs(k)/1.52,0,1);x+=(I-x)*(1-Math.exp(-M*19)),Math.abs(k)>.1&&(v+=(Math.abs(k)-v)*(1-Math.exp(-M*15)));let G=q(A/.83,0,1);g=A?G*G*(3-2*G):g*Math.exp(-M*9);let B=d=h(M,k,j,g),V=B.jump,W=G1(v),N=W.sprint;m=(m+1+M*k/W.stride*(1-V.tuck))%1;let F=j?.stair;F&&Math.abs(k)>.21&&!V.air&&!B.dodge&&(m=N1(W,m,F,M,v));let Q=m*2*Math.PI,X=x*Math.sin(Q),it=x*Math.cos(Q),K=x*(1-g)*(1-.5*V.tuck),et=t&&!B.dodge&&!V.air?(1-x)**3*(1-g)**3*(1-V.land)*(1-V.launch):0,vt=et*(.86+.14*Math.sin(b*1.36));B.ready=et,B.rest=vt;let ct=V1(m,N,K)-.346*g-B.sink-.016*et-(F?_1(F,K):0);o.position.set(.016*X+.024*B.bank+B.shift+.027*vt,ct+V.height,.076*g+.048*V.land+.034*V.launch),p.scale.setScalar(1+.41*V.height),o.rotation.y=(.104+.083*N)*it,n.rotation.set(-.094*K-.145*N*K-.566*g+.009*Math.sin(b*2.96)+B.pitch,-(.221+N*.164)*it-.117*g+B.twist-.124*et,.04*X-.027*g+B.roll+.036*vt),a.rotation.set(.079*K+.097*N*K+.149*g+.014*Math.cos(b*3.03)-B.pitch*.61,.111*it+.058*Math.sin(b*1.334)+B.headTurn+.108*et,-.019*X-B.roll*.55-.083*vt);let dt=j?.voice;dt&&(a.rotation.x+=dt.pitch||0,a.rotation.y+=dt.turn||0,a.rotation.z+=dt.lean||0);let Nt=u(M,k,V,B.dodge),Ye=(.11+.38*Nt.heat)*Math.max(0,.34+.66*Math.sin(2.96*b+.16)),he=y-(1-Math.abs(y))*Nt.brow;i.update(b,M,Q,K,a.rotation.y,g,P,he,q(w+.84*B.look,-1,1),dt?dt.drive*dt.jaw+(1-dt.drive)*Math.max(Ye*(1-.54*Nt.brow),Nt.exhale):Math.max(Ye*(1-.54*Nt.brow),T,Nt.exhale),S,dt?{...Nt,vertical:Nt.vertical+(dt.down||0),round:dt.round,spread:dt.spread}:Nt);for(let Lt of s){let{s:yt,thigh:Ae,shin:ne,foot:Kt,shoulder:D,elbow:J,hand:ot,contact:ht}=Lt,ft=R1(W,m,yt,K,ct,o.rotation.y,g,B);Lt.pose=ft,B.dodge||et>.001||j?.stair?Ae.rotation.set(ft.thigh,0,ft.spread,"ZXY"):Ae.rotation.set(ft.thigh,0,yt*(.094*K*ft.lift+.161*g),"XYZ"),ne.rotation.x=ft.knee,l.set(ft.pitch,.053*yt+ft.turning-yt*.126*et,-.038*yt*g,"YXZ"),f.setFromEuler(l),Kt.quaternion.copy(o.quaternion).multiply(Ae.quaternion).multiply(ne.quaternion).invert().multiply(f);let R=yt===-1?g:0,jt=B.dodge,Ke=jt?yt*jt.side*(.431*jt.load-.839*jt.reach+.61*jt.plant):0,ye=Math.cos(ft.phase*2*Math.PI-Math.PI*W.contact+.531)*K,No=Math.sin(ft.phase*2*Math.PI-Math.PI*W.contact)*K;D.rotation.set((.463+.427*N)*No-.086-.226*K-.131*N*K+g*.362+R*.67-yt*V.lead*V.tuck*.673-.481*V.launch+.119*V.land+Ke+(yt===1?-.19:.089)*vt,-.076*yt*K,yt*(.137+.05*K+.095*N*K-.319*R+B.spring*.62+.125*Math.abs(B.bank))),J.rotation.set(.198+(yt===1?.436:.103)*vt+K*(.356+.799*N+.107*ye)+R*.653+.295*V.launch+(jt?.reach||0)*.739-.22*V.tuck*K,yt*.122*K,0),ot.rotation.set(-.071+.182*R,-yt*(.044+.787*R),.027*yt);let eo=.24+.296*K*N+.044*K*(1+yt*Math.sin(Q))+.113*V.tuck+.024*Math.sin(b*1.79);ot.userData.grip(eo*(1-.968*R)),ht.visible=!V.air&&ft.plantar<.18,ht.position.set(yt*.091+o.position.x+ft.lateral,.032,ft.z-.052),ht.scale.setScalar(1-.61*ft.plantar)}j?.stair?W1(o,s,p,j.stair,V):p.position.y=.035;for(let{kneeGuide:Lt,shin:yt}of s)Lt.rotation.x=yt.rotation.x*.5;s.tick?.(M,b,Q,K,B.bank,V.land)}}}var p2=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],fa=[],{cos:i0,sin:pe,exp:u2,PI:pa}=Math,O1=pa*2,Co=t=>u2(-t*t);function h2(t,e){let o=p2[+e],n=Ht(t),a=(c,r,f=0)=>{let[l,p]=Ft(o,r),h=e&&r>124,u=h?-.92*Co((r-167+9*i0(c))/19):(.32+.68*Math.min(1,r/110))*(1.44*pe(.195*r+3.82*i0(c)+2.55*pe(c))+1.045*i0(.126*r-3.69*pe(c)+1.94*i0(c))+.75*pe(.062*r+5*c)),d=h?0:-(3.39*Co((r-98-10*pe(c))/4.77)+4.88*Co((r-137-16*i0(c+.45))/7.2)+2.54*Co((r-213+29*pe(c))/11.1)+3.04*Co((r-255+20*pe(c+.84))/9.41)),m=u+d+f,b=c+.223*pe(r*.008),x=h?1.29*i0(3*b)*Co((r-211)/77):0;return[(l+m+x)*i0(b)+2.62*pe(r*.021),r,(p+m)*pe(b)+2.75*pe(r*.018),(.91+.022*u+.077*d)*(1+.062*i0(b))]},i=(c,r,[f,l])=>l<9?1251619:l<39?2043198:l<79?1647923:l<92?1186084:e?l<125?1844018:l<202?12876375:l<300?13996652:13666654:l<137?16218678:l<167?13979170:l<255?14902568:15037746;n.grid(28,98,(c,r)=>a(c*O1,340*r),i,{loop:!0,flip:!0});let s=(c,r,f,l,p=0)=>n.grid(28,7,(h,u)=>{let d=h*O1,m=pe(u*pa);return a(d,c+(u-.5)*r+p*i0(d-1.5),f*(.25+.75*m**.27))},l,{loop:!0,flip:!0});if(s(22,8,2.64,3686996),s(54,25,2.6,3424851,3),s(55,2.46,3.15,7967638,3),s(75,15.2,3.18,1448747),s(75,4.3,3.88,8572891),s(92,9.5,3.81,2437189),s(99,6.55,3.61,e?14842954:16749634),e)s(116,13.21,2.21,3422281),s(122,1.87,2.8,8285790);else{for(let c of[.32,3.364]){let r=(f,l,p)=>a(c+.28*(f-.5)+.11*pe(3.8*l),103+193*l,p);n.grid(6,50,(f,l)=>r(f,l,.64+.94*pe(f*pa)),9319457,{flip:!0});for(let f=0;f<23;f++)n.grid(2,3,(l,p)=>r(.434+.108*l,(f+.15+.54*p)/23,1.87),16757085,{flip:!0})}for(let c of[.93,2.55,4.11,5.72])for(let r of[0,1])n.grid(18,4,(f,l)=>{let p=c+.84*(f-.5);return a(p,111+13*r+7*l+12*Math.abs(2*f-1),1.04)},r?13125411:16758653,{flip:!0})}return n.finish()}function ua(t,e){let o=2*Number(e)+ +(t>0),n=new E(fa[o]??(fa[o]=h2(t,e)),B0());return n.name="sleeve",n}var{sin:Qt,cos:qe,PI:sr}=Math,Q0=2*sr,d2=1119517,pn=t=>Math.exp(-t*t),hn=[16419639,5955007,8507369];function un(t,e=0){let o=qe(t),n=Qt(t),a=pn((n-.48)/.176),i=Math.max(0,-n-.63)/.37,s=pn(n/.54),c=[161,167,163][e];return[(c-1.85*a)*o,(c-(e===1?4:12)*i*i)*n,18+s+3.28*a,17.5+1.6*s+2.53*a]}var Y1=2369847,ha=4805995,ar=1513762;function K1(t,e){let o=Ht(t),n=hn[e],a=un(0,e)[0],i=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function s(h,u,d=0){let[m,b,x,g,v]=Ft(i,7*h),y=bt(qe(u),.8),w=bt(Qt(u),.82),M=d+.48*Qt(1.23*x+4*u)+.29*Qt(x+2*u);return[a+m-161+y*(v+M),b+w*(g+M),x+4*y-5.8*w,.83+.17*y]}o.grid(28,29,(h,u)=>s(u,Q0*h),(h,u)=>u<.172?d2:u<.354?ar:Y1,{loop:!0,flip:!0});for(let h=0;h<4;h++){o.grid(9,10,(d,m)=>{let b=Qt(sr*m)*Qt(sr*d);return s(.286+.474*m,(1.5-h)*.51+(d-.5)*(.27+.18*m),.86+3.9*b**.53)},(d,m)=>m<.123||m>.946?ar:3686481);let u=Array.from({length:8},(d,m)=>s(.32+.4*m/7,(1.5-h)*.51-.19,1.05));o.cord(u,.63,ha,10,4)}o.grid(30,9,(h,u)=>{let d=Q0*h;return s(.075+.137*u+.018*Qt(d),d,1.3+2.1*Qt(sr*u)**.31)},(h,u)=>u>.28&&u<.44?n:2896192,{loop:!0,flip:!0});let c=o.count;for(let[h,u]of[19.4,20.3,18.4,16.7].entries()){let d=[30,9,-11,-30][h],m=Math.asin(d/(a-1)),b=[3.41,3.59,3.36,3.18][h],x=(g,v,y=0)=>{let w=1.272-v*b,M=(1.5-h)*.011*v,k=m+M,[A,P,z,C]=un(k,e),T=Math.sqrt(Math.max(6e-4,1-(Math.max(0,v-.854)/.146)**2)),S=u*.5*(1.04-.167*v+.063*pn((v-.36)/.08)+.069*pn((v-.696)/.085))*T,j=S+y,I=qe(g)*j,G=Qt(g)*j,B=S+I+.19+(.91+Qt(g*2)*.36)*pn((v-.5)/.19),V=(z+B)*qe(w),W=(C+B)*Qt(w);return[A+V*qe(k)-G*Qt(k),P+V*Qt(k)+G*qe(k),W,.776+.22*qe(g)]};o.grid(16,24,(g,v)=>x(Q0*g,v),(g,v)=>v>.71||qe(g*Q0)<-.1?ar:Y1,{loop:!0});for(let g of[.314,.625]){let v=Array.from({length:10},(y,w)=>x(-1.27+w*.28,g+.012*Qt(w*.8),.66));o.cord(v,.55,ha,10,4)}o.cord(Array.from({length:10},(g,v)=>x(-1.22,.11+v*.085,.364)),.52,6711411,12,4)}let r=o.count,f=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],l=(h,u,d=0)=>{let[m,b,x,g]=Ft(f,7*u),v=Q0*h,y=(a-161)*.068*u;return[a+m-161+y+(g+d)*qe(v),b+(g+d)*.83*Qt(v),x+(g+d)*.6*Qt(v)]};o.grid(19,23,(h,u)=>l(h,u),(h,u)=>u>.83?ar:3028291,{loop:!0}),o.cord(Array.from({length:10},(h,u)=>l(.412,u*.096,.62)),.66,ha,12,5);let p=new E(o.finish(),B0());return p.name=t<0?"Grip left":"Grip right",p.userData.pads=[c,r],p}function da(t,e,o,n=0){let[a,i,s,c]=un(e,t),r=(s+n)*qe(o);return[a+r*qe(e),i+r*Qt(e),(c+n)*Qt(o)]}var m2=160;function Z1(t,e){let o=Ht(),n=m2,a=20;o.grid(n,a,(f,l)=>da(t,Q0*f,Q0*l),e,{loop:!0});let i=o.finish(),s=i.attributes.normal,c=new U,r=new U;for(let f=0;f<=n;f++){let l=f+a*(n+1);c.fromBufferAttribute(s,f).add(r.fromBufferAttribute(s,l)).normalize(),s.setXYZ(f,c.x,c.y,c.z),s.setXYZ(l,c.x,c.y,c.z)}return i}var{sin:Io,cos:Bo,PI:w0}=Math,O0=2*w0,x2=[2105386,2309693,2697010],xa=8950948,qo=1119517,ma=[],X1=new WeakMap,ba=new pt({vertexColors:!0,side:O,specular:3158075,shininess:47}),J1=new pt({vertexColors:!0,side:O,specular:3158329,shininess:32});J1.onBeforeCompile=t=>{t.vertexShader=`varying vec3 grain;
`+t.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 grain=position*1000.;`),t.fragmentShader=`varying vec3 grain;
`+t.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float u=atan(grain.y,grain.x),x=length(grain.xy);
 float across=atan(grain.z,x-161.)*18.;
 vec2 uv=vec2(162.*u,across);
 float px=max(length(dFdx(uv)),length(dFdy(uv)));
 float pores=sin(uv.x*8.841+sin(uv.y*3.41))*cos(uv.y*9.53+sin(uv.x*1.37));
 float patina=sin(uv.x*1.74+sin(uv.y*2.33))*sin(uv.y*1.98+cos(uv.x*1.012));
 vec2 pt=uv/3.82;
 pt.x+=.5*mod(floor(pt.y),2.);
 vec2 part=fract(pt)-.5;
 float dotR=length(part);
 float wrap=1.-smoothstep(.41,.52,abs(sin(u)));
 float holes=(1.-smoothstep(.128,.236,dotR))*(1.-smoothstep(.8,2.1,px));
 float rimShine=exp(-230.*(dotR-.236)*(dotR-.236))*max(0.,-part.y)*(1.-smoothstep(.6,1.8,px));
 diffuseColor.rgb*=1.+.21*pores*(1.-smoothstep(.14,.4,px))+.081*patina*(1.-smoothstep(.59,1.89,px));
 diffuseColor.rgb*=1.+wrap*(-.89*holes+rimShine*3.5);
 `).replace("#include <opaque_fragment>",`
 float lint=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
 outgoingLight+=vec3(.019,.018,.023)*lint+diffuseColor.rgb*.13;
 #include <opaque_fragment>`)};function b2(t,e){let o=hn[e],n=(c,r,f)=>da(e,c,r,f),a=at(t,Z1(e,x2[e]),J1);a.name="Wrap";let i=Ht(),s=(c,r,f,l)=>i.grid(5,22,(p,h)=>n(c+(p-.5)*r,O0*h,f),l);s(w0/2,.104,.64,qo),s(w0/2,.074,1.02,o);for(let c of[-1,1]){s(w0/2+c*.071,.012,.777,xa);for(let r of[-.45,.47])s(r+(c<0?w0-2*r:0),.016,.43,qo)}for(let c of[.51,w0+.5]){let r=w0-1.02;for(let f of[2.155,2.345]){let l=Array.from({length:61},(p,h)=>n(c+r*h/60,f,.33));i.cord(l,.78,qo,75,5)}for(let f=0;f<57;f++){let l=c+r*(f+.11)/57,p=n(l,2.15,.73),h=n(l+.019,2.36,.73);i.cord([p,n(l+.009,2.255,1.08),h],.475,e===0?12938040:o,2,4)}}at(t,i.finish(),ba).name="Top index and thread"}function g2(t,e){let o=Ht(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(i,s)=>{let c=O0*i,r=bt(Bo(c),.78),f=bt(Io(c),.8),[l,p,h]=Ft(n,s*14);return[l*r*(1+.19*f),p*f-5,h]},(i,s)=>s<.34?qo:s<.46?xa:s<.59?658966:s<.64?5856872:2632244,{loop:!0});let a=hn[e];for(let i of[-1,1]){for(let s of[0,1])o.grid(18,16,(c,r)=>{let f=O0*c,l=(s?14:18)+6*r**3+7*(1-r)**2;return[i*((s?72:54)+(s?68:101)*r),4-9*r+(l-3*s)*bt(Bo(f),.44),(s?15:3)+(s?5:10)*bt(Io(f),.5)-6*r]},s?2106416:7831948,{loop:!0,flip:i<0});for(let s of[-1,1])L(t,i*(.096+.017*s),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(s,c)=>{let r=O0*s,f=15+7*(1-c)**3;return[i*(43-15*c+Bo(r)*f),-43-91*c,5-8*c+7.3*Io(r)]},(s,c)=>Bo(O0*s)>.6?7833239:2303795,{loop:!0,flip:i===-1}),o.cord([[i*51,-45,9],[i*44,-77,9],[i*37,-104,5],[i*29,-134,3]],1.6,a,15,6),o.grid(18,24,(s,c)=>{let r=O0*s,f=Io(c*w0);return[i*(108-11*c*c+(10.5+2*f)*bt(Bo(r),.49)),-36+119*c,-36+11*c*c+3.2*bt(Io(r),.55)]},(s,c)=>c>.945?4475221:10398648,{loop:!0,flip:i>0}),o.cord([[i*95,67,-25],[i*105,67,-25]],1.04,qo,3,6),i>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,qo,3,6);for(let s=0;s<11;s++){let c=i*(92+s*1.08);o.cord([[c,-5,21],[c,2,23.8],[c,9,21]],.73,s===5?a:7502982,5,5)}}at(t,o.finish(),ba).name="Hub"}function v2(t,e){let o=Ht(),n=hn[e],a=(i,s,c,r)=>{o.grid(60,7,(f,l)=>{let p=f*O0;return[i*Bo(p)*(1-.995*l**4),i*Io(p)*(1-.995*l**4)-4,c+s*(1-(l-1)**4)]},r,{loop:!0})};a(24,2.7,48,5530225),a(22,1.35,50.4,1316898);for(let i of[-1,1])o.cord([[i*13,5,52],[i*11,-2,52.5],[i*2,-12,53]],2,xa,8,7),o.cord([[i*8,5,52],[i*6,1,53],[i*1,-5,53]],1.62,n,8,7);for(let i of[-1,1]){let s=i*113;o.cord([[s-3,2,21.8],[s+3,2,21.8]],.81,13888255,2,5),i>0&&o.cord([[s,-1,21.8],[s,5,21.8]],.81,13888255,2,5),o.cord([[i*79,-2,22],[i*82,2,22],[i*79,6,22]],.91,14740991,5,5)}at(t,o.finish(),ba).name="Relay crest"}function y2(t){if(ma[t])return ma[t];let e=new Y,o=new Y;e.name="Fitted wheel",o.name="Grip pads",b2(e,t),g2(e,t),v2(e,t);for(let n of e.children)n.name&&(n.userData.keep=!0);tt(e);for(let n of[-1,1])o.add(K1(n,t));return ma[t]={hardware:e,leather:o}}function ir(t,e,o=!0){let n=X1.get(t);if(!n){let a=t.getObjectByName("steering"),i=a.getObjectByName("grip"),s=a.getObjectByName("Fitted wheel"),c=i.getObjectByName("Grip pads");if(!s){let r=y2(e);s=r.hardware.clone(!0),c=r.leather.clone(!0),a.add(s),i.add(c)}n={wheel:a,grip:i,hardware:s,leather:c,enabled:null},X1.set(t,n)}if(n.enabled!==o){let{wheel:a,grip:i,hardware:s,leather:c}=n;for(let r of a.children)r.isMesh&&(r.visible=!o);for(let r of i.children)r.isMesh&&(r.visible=!o);s.visible=c.visible=o,n.enabled=o,a.makeCuff=o?ua:null,a.userData.wrist=o?[un(0,e)[0]*.001+.011,-.025,.084]:null}return n}function $1(t,e,o){let{wheel:n,grip:a}=ir(t,e),i=n.parent,s=i.position;if(!o[e]){let l=new Y,p=new Y;l.name="Wheel preview",p.userData.wrist=n.userData.wrist,p.makeCuff=ua;let h=Ms(l,{position:s.clone(),quaternion:i.quaternion.clone()},p,s.x,s.y+.089);l.children[0].name="Preview sleeves",o[e]={anchor:l,bind:p,sleeves:h}}let{anchor:c,bind:r,sleeves:f}=o[e];return i.parent.add(c),(l,p,h)=>(c.visible=l,a.visible=l,n.rotation.z=l?p:0,l&&(r.quaternion.copy(n.quaternion),f(!0,h)),s)}function w2(t,e,o,n){let a=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*a)),Math.max(1,Math.floor(e*a))]}function M2(t,e,o){let{scene:n,camera:a}=e,i=t.domElement,s=i.width,c=i.height,[r,f]=w2(o.width,o.height,s,c),l=document.createElement("canvas");l.width=r,l.height=f;let p=l.getContext("2d",{alpha:!1}),h=a.aspect;try{let u=t.getPixelRatio();for(let d=0;d<f;d+=c)for(let m=0;m<r;m+=s){let b=Math.min(r-m,s),x=Math.min(f-d,c);t.setViewport(0,(c-x)/u,b/u,x/u),a.setViewOffset(r,f,m,d,b,x),t.render(n,a),p.drawImage(i,0,0,b,x,m,d,b,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return l}finally{a.aspect=h,a.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,a)}}function ti(){let t=k=>document.getElementById(k),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),a=t("photoTake"),i=t("photoSheet"),s=t("printShot"),c=t("photoSave"),r=t("photoStatus"),f=[1,.5,.25],l=!1,p=0,h=0,u=!1,d=0,m="";function b(){let k=l?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(l)),e.setAttribute("aria-label",k),e.title=k+" (P)",o.textContent=f[p]+"×",o.setAttribute("aria-label","재생 속도 "+f[p]+"배"),o.dataset.slow=String(p!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",c.removeAttribute("href"),s.removeAttribute("src"),c.hidden=s.hidden=!0}i.onclose=()=>{i.open||x()},t("photoClose").onclick=()=>i.close();function g(){l=!l,h=0,b()}function v(){p=(p+1)%f.length,b()}function y(){l=!0,h++,b()}function w(){u=!0}e.onclick=g,n.onclick=y,o.onclick=v,a.onclick=w;let M={KeyP:g,KeyL:v,Period:y,KeyF:w};return{get reviewing(){return i.open},reset(){l=u=!1,p=h=0,i.open&&i.close(),b()},control(k){return i.open?(k==="Escape"&&i.close(),!0):Object.hasOwn(M,k)?(M[k](),!0):!1},tick(k){return i.open?0:h?(h--,1/30):u||l?0:k*f[p]},capture(k,A,P,z){if(!u||h||i.open)return;u=!1,x();let C=d;r.textContent="사진 준비 중",i.showModal();let T=()=>{C===d&&(r.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let S=M2(k,A,P),j=S.width+" × "+S.height;S.toBlob(I=>{if(!(!i.open||C!==d)){if(!I)return T();m=URL.createObjectURL(I),s.onerror=T,s.onload=()=>{!i.open||C!==d||(c.href=m,c.download="Nightline-"+z+".jpg",r.textContent=j,c.hidden=s.hidden=!1)},s.src=m}},"image/jpeg",.957)}catch{T()}}}}var lt=t=>document.getElementById(t),k2=t=>"#"+t.toString(16).padStart(6,"0");function T2(t){let e=_o[t],o=Ze[t];return Vt(384,512,(n,a,i)=>{n.translate(a/2,i/2),n.scale(a/(o.width*1.7),i/(o.length*1.37));function s(c,r,f,l,p,h){n.save(),n.translate(c,r),n.scale(f,l);let u=n.createRadialGradient(0,0,h,0,0,1);u.addColorStop(0,"rgba(1,3,11,"+p+")"),u.addColorStop(.54,"rgba(1,3,12,"+p*.48+")"),u.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}s(0,0,o.width*.82,o.length*.675,.87,.26);for(let c of[-1,1]){s(c*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[r,f]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let l=c*f;s(l,r,.386,.484,.76,.13),s(l,r,.222,.263,1,.29),s(l,r,.154,.138,.91,.32)}}})}function z2(){let t=new An,e=new us(35,1,.05,48),o=St(9957113),n=St(14740735),a=St(16363088),i=new Y;t.userData.depot=!0,t.add(i),t.background=new kt(1054500),t.fog=new hs(1318197,9,27),t.add(new fs(14937855,10323104,1.46));let s=[];for(let[x,g,v,y,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let M=new ps(x,g);M.position.set(v,y,w),t.add(M),s.push(M)}let c=Vt(1024,1024,(x,g,v)=>{x.fillStyle="#444e61",x.fillRect(0,0,g,v),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=g;w+=128)x.strokeRect(w,0,128,v),x.strokeRect(0,w,g,128);x.translate(512,512);for(let[w,M,k]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=M,x.lineWidth=k,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let y=x.createRadialGradient(0,0,80,0,0,545);y.addColorStop(0,"#a4bfd137"),y.addColorStop(1,"#040c20b0"),x.fillStyle=y,x.fillRect(-512,-512,1024,1024)});L(i,0,-.15,0,60,.2,60,1514539),at(i,new mt(10,10),new pt({map:c,shininess:5}),0,.001).rotation.x=-Math.PI/2;let r=Vt(256,256,x=>{let g=x.createRadialGradient(128,128,34,128,128,128);g.addColorStop(0,"#00000aff"),g.addColorStop(.53,"#00000ae6"),g.addColorStop(1,"#00000a00"),x.fillStyle=g,x.fillRect(0,0,256,256)}),f=at(t,new mt(1,1),new nt({map:r,transparent:!0,depthWrite:!1}),0,.012,0);f.rotation.x=-Math.PI/2;let l=Vt(2048,512,(x,g,v)=>{x.fillStyle="#283549",x.fillRect(0,0,g,v),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let y=0;y<512;y+=24)x.fillRect(0,y,g,4)}),p=new nt({map:l});for(let x=0;x<4;x++){let g=new Y;g.rotation.y=x*Math.PI/2,t.add(g),L(g,0,4,-8.4,16.8,9,.25,2108994),at(g,new mt(10.6,2.65),p,0,2.86,-8.21);for(let v=-8;v<=8;v++)Math.abs(v)>=6&&(L(g,v,3,-8,.27,6,.42,1253684),L(g,v,2,-7.77,.046,3.63,.027,v%2?o:n)),L(g,v,.4,-8,.981,.8,.48,1054501),L(g,v,.397,-7.74,.55,.041,.023,a);for(let v=-7;v<0;v+=2.1)L(g,0,5.5,v,14,.142,.366,1515314),L(g,0,5.414,v,12,.037,.189,n);L(g,0,1.146,-8.11,16,.045,.11,o),L(g,0,4.441,-8.025,16,.102,.14,n),tt(g)}tt(i);let h=new Y;t.add(h);let u=Vt(1024,1024,(x,g,v)=>{let y=x.createRadialGradient(g*.62,v*.46,15,g*.55,v*.5,g*.56);y.addColorStop(0,"#516375"),y.addColorStop(.45,"#2a3c50"),y.addColorStop(1,"#0c1224"),x.fillStyle=y,x.fillRect(0,0,g,v);let w=x.createLinearGradient(0,0,g,v);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,g,v)}),d=at(t,new mt(2,2),new nt({map:u,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function b(x){f.material.map=x==null?r:m[x]??(m[x]=T2(x))}return{scene:t,camera:e,turntable:h,shadow:f,shell:i,lamps:s,sweep:d,setGround:b}}function S2(t,e,o,n,a){let i=null,s=0,c,r=0,f=0,l=null,p=0,h=ti(),u=lt("turntable"),d,m,b=0,x=[],g=[],v=!1,y=0,w=[...lt("carView").children],M=new U,k=new U,A=new U(0,1,0);function P(D){y=D,D===6&&(b=0),r=[.82,Math.PI-.288,1.934,-.054,.329,2.115,0][D],f=[.245,.157,.134,.286,.213,.089,.175][D];for(let[J,ot]of w.entries())ot.setAttribute("aria-pressed",J===D?"true":"false");lt("dragText").textContent=D===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":D===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",p=performance.now()}for(let[D,J]of w.entries())J.onclick=()=>P(D);let z=!1,C,T=!0,S=!1,j=0,I=0,G=0,B=1,V=lt("broadcast"),W=lt("airSay"),N=lt("airNo"),F=-1,Q=-1,X=-1;function it(D){if(V.hidden!==!D&&(V.hidden=!D),!D)return;Q!==D.idx&&(Q=D.idx,X=-1,V.setAttribute("aria-label",D.text+"　다음 대사"),W.replaceChildren(...Array.from(D.text,ht=>{let ft=document.createElement("span");return ft.textContent=ht,ft})));let J=D.listening?"수신 대기":"송신 0"+(D.idx+1);N.textContent!==J&&(N.textContent=J,V.classList.toggle("listening",D.listening)),D.index!==X&&(W.children[X]?.classList.remove("saying"),X=D.index,W.children[X]?.classList.add("saying"));let ot=Math.round(D.progress*400);F!==ot&&(F=ot,V.style.setProperty("--read",ot*.25+"%"))}V.onclick=()=>{!z||I!==3||(G=F0[(tr(G).idx+1)%F0.length].start+.06)};let K=new Map;function et(D){S=D,K.has(S)||K.set(S,n().runner(S)),C=K.get(S),i.turntable.clear(),i.turntable.add(C.root),lt("profession").textContent=S?"심야선 복구반　·　고층 구조 장비":"심야선 통신 복구반　·　현장 기사"}let vt=["frameRack","paceRack","gearRack","moodRack"];function ct(){V.hidden=!z||I!==3,lt("dragText").hidden=!V.hidden,u.classList.toggle("airing",!V.hidden);for(let[D,J]of vt.entries())for(let[ot,ht]of[...lt(J).children].entries())ht.setAttribute("aria-pressed",ot===[B,j,S?2:T?0:1,I][D]?"true":"false")}for(let[D,J]of vt.entries())for(let[ot,ht]of[...lt(J).children].entries())ht.onclick=()=>{D===0&&(B=ot),D===1&&(j=ot,G=0,ot&&(B=0)),D===2&&(T=ot===0,S!==(ot===2)&&(et(ot===2),B=0,j=0,G=0)),D===3&&(I=ot,G=0,B=Math.max(2,B),j=0),p=performance.now()+3400,ct()};function dt(D){z=D,V.hidden=!z||I!==3,lt("dragText").hidden=!V.hidden,u.classList.toggle("airing",!V.hidden),lt("gearPage").hidden=!z,lt("carPage").hidden=z,lt("inspectMode").textContent=z?"차량 보기　↗":"윤해솔 보기　↗",lt("inspectMode").ariaLabel=z?"차량 보기":"윤해솔 인물 보기",lt("dragText").textContent=z?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",p=performance.now(),z?(et(S),r=Math.PI+.281,f=.016,i.turntable.clear(),i.turntable.add(C.root),i.setGround(null),i.shadow.scale.set(.88,1.11,1),ct()):(P(0),Nt())}lt("inspectMode").onclick=()=>dt(!z),lt("gearApply").onclick=()=>Lt(!0);function Nt(){let D=s,J=Ze[D],ot=o(D);i.turntable.clear(),d=null;let ht=ot.root.clone(!0);ir(ht,D),m=null,ht.visible=!0,ht.traverse(R=>{(R.name==="driver street"||R.name==="grip"||R.name==="driver arms"||R.name==="exhaust")&&(R.visible=!1),["steering","knuckle","rolling","coach"].includes(R.name)&&R.rotation.set(0,0,0),R.name==="wiper"&&(R.rotation.z=.051),R.name==="deck brake"&&(R.children[0].rotation.x=0,R.position.y=0),R.name==="active spoiler"&&(R.rotation.x=0,R.position.y=R.userData.rest??.945),R.name==="side view"&&(R.material=Rt(6124937))}),ht.position.set(0,.012,0),ht.rotation.set(0,0,0),i.turntable.add(ht),i.setGround(D),i.shadow.scale.set(J.width*1.7,J.length*1.37,1),lt("carName").textContent=J.name,v=S!==!!e.climb||T!==(e.helmet!==!1),lt("carChoose").textContent=v?"장비와 차량 함께 적용":"이 차량 선택",lt("carCode").textContent=J.code,lt("carInfo").textContent=J.summary,lt("carIndex").textContent="0"+(D+1)+"   /   0"+Ze.length,lt("vehicleSpecs").innerHTML=[["길이",J.length.toFixed(2)+" m"],["주행 상한",Math.round(J.top*3.6)+" km/h"],["부스트 상한",Math.round(J.boost*3.6)+" km/h"]].map(([R,jt])=>"<div><span>"+R+"</span><b>"+jt+"</b></div>").join("");let ft=lt("swatches");ft.replaceChildren();for(let[R,[jt,Ke]]of J.colors.entries()){let ye=document.createElement("button");ye.style.setProperty("--paint",k2(Ke)),ye.title=jt,ye.setAttribute("aria-label",jt),ye.onclick=()=>{c[s]=R,Ye()},ft.appendChild(ye)}Ye()}function Ye(){let D=s,J=c[D];o(D).paint.color.setHex(Tr(D,J)),lt("colorName").textContent=Ze[D].colors[J][0];for(let[ot,ht]of[...lt("swatches").children].entries())ht.setAttribute("aria-pressed",ot===J?"true":"false")}function he(D=!1,J,ot=!1){h.reset(),G=0,i||(i=z2()),s=J??e.vehicleId,c=[...e.paint],r=.82,f=.245,p=performance.now(),lt("showroom").hidden=!1,document.body.classList.add("inGarage"),lt("hud").inert=!0,T=!ot&&e.helmet!==!1,S=ot||!!e.climb,v=!1,j=0,I=0,B=1,dt(D),ot&&P(5)}function Lt(D){if(lt("showroom").hidden)return;D&&((z||v)&&(e.helmet=T,e.climb=S),z||(rs(e,s),e.paint=c),e.save(e,z?"crew":"vehicle"));for(let ot=0;ot<Ze.length;ot++)o(ot,!1)?.paint.color.setHex(Tr(ot,e.paint[ot]));lt("showroom").hidden=!0,document.body.classList.remove("inGarage"),lt("hud").inert=!1,i.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),l=null;let J=v&&!z?S?"등강복":T?"현장 헬멧":"무전 이어셋":"";for(let ot of g)ot?.torso.removeFromParent();d=null,a(D,z,J)}function yt(D){if(z){B=(B+D+5)%5,ct();return}s=(s+D+Ze.length)%Ze.length,Nt()}lt("carPrev").onclick=()=>yt(-1),lt("carNext").onclick=()=>yt(1),lt("carChoose").onclick=()=>Lt(!0),lt("carBack").onclick=()=>Lt(!1);function Ae(D){lt("poseHold").getAttribute("aria-pressed")!=="true"&&h.control("KeyP");let J=D===0?0:q(Math.sin(b*1.28)+D,-1,1);b=Math.asin(J)/1.28}u.onpointerdown=D=>{D.target.closest("button")||(u.setPointerCapture(D.pointerId),l={id:D.pointerId,x:D.clientX,y:D.clientY})},u.onpointermove=D=>{if(!l||D.pointerId!==l.id)return;if(!z&&y===6){D.clientX!==l.x&&Ae((D.clientX-l.x)*3.4/u.clientWidth),f=q(f+(D.clientY-l.y)*.002,-.02,.38),l.x=D.clientX,l.y=D.clientY;return}r+=(D.clientX-l.x)*.009;let J=!z&&y===3;f=q(f+(D.clientY-l.y)*.0045,z||J?-.375:.045,z?.565:1.07),J&&(r=q(r,-1.33,1.33)),l.x=D.clientX,l.y=D.clientY,p=performance.now()+3100},u.onlostpointercapture=u.onpointercancel=u.onpointerup=()=>{l=null};function ne(D){if(!h.control(D)){if(!z&&y===6&&["KeyA","KeyD","KeyS"].includes(D))return Ae(D==="KeyS"?0:D==="KeyA"?-.18:.18);(D==="ArrowLeft"||D==="KeyA")&&yt(-1),(D==="ArrowRight"||D==="KeyD")&&yt(1),(D==="Escape"||D==="KeyG")&&Lt(!1),D==="KeyH"&&dt(!z),D==="Enter"&&Lt(!0)}}function Kt(D,J,ot){if(!i||lt("showroom").hidden||h.reviewing)return;J=h.tick(J),!l&&ot&&D-p>2e3&&!z&&!y&&(r+=J*.118);let ht=u.getBoundingClientRect(),ft=ht.width/ht.height,{camera:R,turntable:jt,shadow:Ke}=i;R.aspect=ft;let ye=!z&&y===5;i.scene.userData.occupant=ye;let No=!z&&y===6;if(!No&&!z&&m&&m(!1,0,S),ye&&!d&&(d=Ts(jt.children[0],s,n(),S,g)),!z&&d&&d(ye,J,T,ot),z){let Et=[3.67,1.589,.884,1.143,1.204][B],re=[j===4?.975:.5,.405,.184,.152,.074][B],De=[j===3?1.35:1.19,.48,.208,.147,.061][B],A0=j===3?1.052:.877;if(!B&&ht.height<480){let f0=Math.min(.29,65/ht.height),Pe=.072,C0=j===3?2.24:1.86;De=Math.max(De,C0/(2*(1-f0-Pe))),A0=C0*.5+Math.max(De,re/ft)*(Pe-f0)}R.fov=2*Math.atan(Math.max(De,re/ft)/Et)*180/Math.PI,G+=J;let P0=null;if(j===3){let f0=G,Pe=(f0%2.12-.618)*60,C0=Math.floor(f0/2.12)%2?1:-1;P0={jump:Pe<0||Pe>qs?null:{...Ls(Pe),lead:C0}}}if(z&&(C.root.position.x=0),j===4){let f0=G,Pe=(f0%1.337-.318)*60,C0=Math.floor(f0/1.337)%2?1:-1;P0={dodge:Pe>0&&Pe<xs?bs(Pe,C0):null};let kr=q((Pe-4)/22,0,1);C.root.position.x=(kr*kr*(3-2*kr)-.5)*.56*C0}let Ge=I===3?tr(G):null;Ge&&(it(Ge),P0={...P0,voice:Ge}),C.update(J,[0,2.35,6.35,5.33,0][j],0,T,Ge?.expression??[0,-1,1][I],Ge?.gaze??[0,.45,-.36][I],Ge?.jaw??0,0,P0),jt.rotation.y=r,B>=2?(k.set(0,B===4?-.003:-.012,B===4?-.081:B===3?-.023:-.016),C.head.localToWorld(k)):B===1?(k.set(0,.397,-.024),C.body.localToWorld(k)):k.set(0,A0,0),R.position.copy(k),R.position.z+=Et*Math.cos(f),R.position.y+=Et*Math.sin(f),R.lookAt(k)}else if(ye)M.set(ks(s),s===1?1.235:s===2?1.012:1.044,.017).applyAxisAngle(A,r),R.position.copy(M),R.position.z+=2.43*Math.cos(f),R.position.y+=2.43*Math.sin(f),R.fov=Math.atan(Math.max(.31,.398/ft)/2.43)*360/Math.PI,R.lookAt(M);else if(No){m??(m=$1(jt.children[0],s,x)),b+=J;let Et=ot||l||lt("poseHold").getAttribute("aria-pressed")==="true"?-1.204*Math.sin(b*1.28):0,re=m(!0,Et,S),De=.494;M.copy(re);let A0=q((480-ht.height)/234,0,1);M.y+=.029-.021*A0,R.position.copy(M),R.position.y+=De*Math.sin(f),R.position.z+=De*Math.cos(f),R.lookAt(M),R.fov=Math.atan(Math.max(.234+.051*A0,.274/ft)/De)*360/Math.PI}else if(y===3)R.fov=q(Math.atan(1.228/ft)*360/Math.PI,62,94),R.position.set(-.071,s===1?1.368:s===2?1.121:1.17,.303),R.rotation.set(-f,-r,0,"YXZ");else if(y){let Et=_o[s],re=y===2,De=y===1,A0=re?.636:1.19,P0=re?.798:1.768,Ge=re?1.86:5.491;M.set(re?-Et.frontTrack:0,re?Et.radius+.056:s===1?.834:.646,re?Et.front:De?-1.131:1.212).applyAxisAngle(A,r),R.position.copy(M),R.position.z+=Ge*Math.cos(f),R.position.y+=Ge*Math.sin(f),R.fov=Math.atan(Math.max(A0,P0/ft)/Ge)*360/Math.PI,R.lookAt(M)}else{let Et=Math.min(7.15,4.42/Math.max(.001,Math.sin(f)));R.fov=Math.max(31,2*Math.atan((Ze[s].length*.5+.84)/(ft*Et))*180/Math.PI,2*Math.atan((1.57+Math.sin(f)*1.36)/Et)*180/Math.PI),R.position.set(0,.78+Math.sin(f)*Et,Math.cos(f)*Et),R.lookAt(0,s===1?.88:.74,0)}let eo=z&&(B>=1||S);if(i.shell.visible=!eo,i.sweep.visible=eo,i.shadow.visible=!eo||z&&B===0,eo){let Et=B===0?5.6:4,re=Math.tan(Math.PI*R.fov/360)*Et;i.sweep.quaternion.copy(R.quaternion),i.sweep.position.copy(R.position).addScaledVector(R.getWorldDirection(new U),Et),i.sweep.scale.set(re*Math.max(1,ft)*1.001,re*1.001,1)}let[os,ns,jc]=i.lamps;os.position.set(...z?[4.6,6.7,6.92]:[6,12,3]),os.intensity=z?2.06:2.43,ns.position.set(...z?[-5,3,-3]:[-8,6,-4]),ns.intensity=z?2.55:2.03,jc.intensity=z?2.07:1.24,R.updateProjectionMatrix(),jt.rotation.y=!z&&(y===3||No)?0:r,Ke.rotation.set(-Math.PI/2,0,r,"YXZ"),t.setViewport(0,innerHeight-ht.bottom,ht.width,ht.height),t.info.reset(),t.render(i.scene,R),h.capture(t,i,ht,z?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][s])}return{enter:he,command:ne,draw:Kt,previewWheel(){P(6)},previewCharacter(D){z&&(T=!1,et(D==="ascent"),D==="gear"&&(j=1),D==="motion"&&(j=3,G=.914,h.control("KeyL"),h.control("KeyL")),D==="radio"&&(I=3),B=D==="eyes"?4:D==="haesol"||D==="motion"||D==="radio"?3:0,S||(r=Math.PI+(D==="gear"?.667:.193),f=.013),ct())},get display(){return i?.turntable.children[0]},get inspecting(){return z?C:null},get open(){return!lt("showroom").hidden}}}var lr=3.39,va=6.98,Yt=9.6,M0=2226,Z0=2441,fr=2486,oe={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},Ue=t=>t==="station"?"shuttle":"station",Y0=(t,e)=>({x:ut(t)-e,z:t,lane:-e}),k0=t=>ut(t.z)-t.x<Yt?"station":"shuttle",ei=t=>t&&t.index<3,pr=t=>t.echo.truck.z-t.z,Ee=t=>-t.truck.lane;function oi(t){let{index:e,perfect:o,retries:n,faults:a}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:a,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function ni(t,e=!1){let o=t.echo,n=Wt[o.index],a=o.z??n?.start??1942;t.place(a,n?-5.76:-9.6,Math.PI+me(a));let i=a+83;Object.assign(o,{phase:n?"seek":"route",truck:{...Y0(i,Yt),v:12,a:Math.PI+me(i)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:a,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,li(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function ri(t,e=null){let o=vs(e);t.newRun(),t.stage=7,t.echo={...o||gs(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,ni(t)}function K0(t,e,o=1.85){t.message=e,t.flash=o}function cr(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,ni(t,!0),K0(o,e,2.5),oi(t)}function ai(t){let e=t.echo;return g0(e)||e.phase==="done"?null:e.phase==="home"?Y0(fr,oe[e.both?Ue(e.primary):e.primary].lane):e.phase==="bonus"?Y0(Z0,oe[Ue(e.primary)].lane):e.phase==="route"?Y0(M0,oe[k0(t)].lane):e.phase==="return"?Y0(t.z+47,e.returnLane):e.phase==="pass"?Y0(e.truck.z+11,Yt+3.84*Wt[e.index].side):Y0(e.truck.z-21,Ee(e))}function si(t){let e=t.echo;return g0(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function ya(t){let e=t.echo;if(g0(e))return ii(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&K0(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function A2(t){let e=t.echo,o=q(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function ii(t){let e=t.echo;e.phase="done",t.place(xo,In,Math.PI+me(xo)),e.rating=A2(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function P2(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=Yt+3.84*Wt[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),Fo(t,e.index===3?65:21),K0(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...Wt[e.index].line,6),oi(t)}function ga(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=ut(t.z)-t.x<Yt?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,K0(o,e,2.3),t.effect("miss")}function C2(t,e){let o=ut(t.z)-t.x;if(e.phase==="route")t.z>=M0&&(e.primary=k0(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),K0(e,oe[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=Z0)e.both=Math.abs(o-oe[Ue(e.primary)].lane)<=2.33,e.phase="home",e.both&&(K0(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=fr){let n=q(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-ut(t.z),elapsed:0,duration:2*(xo-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function ci(t){let e=t.echo,o=e.arrival;if(o.elapsed+=$,t.sim.run(0,0,!0,!1,t.x-ut(t.z)),e.phase==="parking"){let n=q(o.elapsed/o.duration,0,1),a=1-(1-n)*(1-n),i=o.z0+(xo-o.z0)*a,s=fi(a),c=o.lane+(In-o.lane)*s,r=(In-o.lane)*6*a*(1-a)/(xo-o.z0);t.s.set([ut(i)+c,i,Math.PI+me(i)-Math.atan(r),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>va?ii(t):o.elapsed>lr&&!o.replied&&(o.replied=!0,t.effect("radio"))}function li(t){let e=Wt[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function fi(t){return t=q(t,0,1),t*t*(3-2*t)}function dn(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return Yt;let n=Math.min((o.b-o.a)*.355,62);return Yt+o.sign*3.84*fi(Math.min(e-o.a,o.b-e)/n)}function I2(t,e,o,n){let a=e.truck,i=a.z-t.z,s=ut(t.z)-t.x-Ee(e),c=e.phase==="return",r=c?Math.max(o.speed+8,t.s[3]+15):o.speed;!c&&i>91&&(r=Math.max(4,o.speed-(i-91)*.34)),c&&i>20&&(r=Math.max(o.speed,t.s[3]+(37-i)*.56)),c&&i<0&&Math.abs(s)<2.36&&(r=Math.min(r,Math.max(0,t.s[3]-(i+10)*1.6))),a.v+=q(r-a.v,-17*n,(c?13:6)*n);let f=a.x,l=a.z,p=a.a;a.z+=a.v*n,a.lane=-dn(e),a.x=ut(a.z)+a.lane;let h=(ut(a.z+.2)-dn(e,a.z+.2)-ut(a.z-.2)+dn(e,a.z-.2))/.4;a.a=Math.PI-Math.atan(h);let u=Math.hypot(a.z-l,a.x-f);a.travel=(a.travel||0)+u,a.steer=u>.012?q(Math.atan(3.469*Bt(p,a.a)/u),-.48,.48):0,s=ut(t.z)-t.x+a.lane;let d=a.z-t.z,m=Math.abs(s);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let b=Math.sign(s)||1;t.s[0]=ut(t.z)+a.lane-b*2.18,t.lane=js(a.lane-b*3.84),e.contact||jr(t,4.1)}else if(d<0)a.z=t.z-5.39,a.v=Math.min(a.v,Math.max(0,t.s[3]-.6)),a.x=ut(a.z)+a.lane;else{t.s[1]=a.z-5.39;let b=t.s[3];t.s[3]=Math.min(t.s[3],a.v-.5),e.contact||jr(t,b-a.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function pi(t,e){let o=t.echo;if(o.cruise=!1,!ei(o))return e;let n=o.truck,a=n.z-t.z,i=Math.abs(ut(t.z)-t.x-Yt);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(Bt(t.a,Math.PI+me(t.z)))>.42)return e;let s=o.phase==="ready"||o.phase==="seek",c=a>0&&a<83,r=s&&c?n.v+(a-28)*.51:o.phase==="pass"&&i<2.12?n.v+Math.max(0,(a-11)*.66):o.phase==="return"?Wt[o.index].speed+4:1/0;return t.s[3]>r&&t.s[3]>1?(t.s[3]=Math.max(1,r,t.s[3]-24*$),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function ui(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-$),e.age+=$,e.age<=$&&e.index===0&&!e.retries&&t.say(...Wt[0].line,6),e.age<=$&&e.continued&&e.index>0&&!e.began&&t.say(...Wt[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(ut(t.z)-t.x)>18||t.z<e.origin-138?e.off+=$:e.off=0,e.off>5.5)return cr(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!ei(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),C2(t,e);return}let o=Wt[e.index];I2(t,e,o,$);let n=pr(t),a=ut(t.z)-t.x-Yt;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return cr(t,"신호 이탈  ·  이번 기록부터 다시");let i=Math.abs(a+Yt-Ee(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(Bt(t.a,Math.PI+me(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,li(e));return}if(e.phase==="pass")return e.readTime+=$,a*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),a*o.side>2.1&&a*o.side<5.65&&Math.abs(n)<7&&(e.passed+=$),n<-6.3?e.passed>.21&&a*o.side>1.86?P2(t):ga(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?ga(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return ga(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-$),t.z<o.open){e.lean&&Math.abs(Yt-Ee(e))>3.2&&i&&(e.tracking+=$,e.tracking>=1.325&&!e.cached&&(e.cached=.86,Fo(t,14),t.effect("pickup"),K0(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),i?e.hold=Math.min(1,e.hold+$/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-$*.78),e.hold===1?(e.openTime+=$,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&ya(t)):e.hold<.63&&(e.phase="seek")}var wa={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},B2=Object.fromEntries(Object.entries(wa).map(([t,e])=>[t,en(e[1][1],va-lr-.16)])),Ma=t=>t.both?"dual":t.primary;function hi(t){if(!t.arrival.replied)return null;let e=on(B2[Ma(t)],t.arrival.elapsed-lr);return e.drive?e:null}var ka=t=>document.getElementById(t),di=(t,e,o)=>{let n=q((t-e)/(o-e),0,1);return n*n*(3-2*n)},Ta=Math.max(.048,Ds(Re.x,Re.z));function q2(t){let e=t.echo,o=!!t.grove?.film,n=o||t.stage===7&&g0(e);if(document.body.classList.toggle("last-call",n),ka("callStrip").hidden=!n,!n)return;let a=o?[t.radio?.who==="byeol"?"윤별  ·  02:19":"윤해솔  ·  02:19",t.radio?.line||""]:e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:wa[Ma(e)][e.arrival.replied?1:0];for(let[i,s]of["callWho","callWords"].entries())ka(s).textContent!==a[i]&&(ka(s).textContent=a[i])}function L2(t,e,o){let n=e.echo,a=n.arrival.elapsed,{ease:i,end:s,active:c,pitch:r,yaw:f,lean:l}=F1(a),p=n.both?.98:n.primary==="shuttle"?.42:.6,h=.65-.98*i+.54*s;t.root.visible=!0,t.root.position.set(Re.x,Ta,Re.z),t.root.rotation.y=-Math.PI-.24,t.update(o,0,0,e.helmet!==!1,(-.45+(p+.45)*i)*(1-.36*s),h,0,0,{voice:hi(n)});let{body:u,head:d,sides:m}=t;u.rotation.set(.012*Math.sin(a*2.65),-.212+.251*i,-.016),d.rotation.set(r,f,l),t.listen(e.helmet!==!1,c),m[0].elbow.rotation.x=.255+.172*c}function j2(t,e,o){let n=e.echo,a=n.arrival,i=t.aspect,s=i<.99;if(n.phase==="parking"){let u=o?di(a.elapsed/a.duration,.01,.97):.5,d=s?1.36:1;t.position.set(e.x+(2.52+2.84*u)*d,2.41+u*1.84,e.z-(6.2+1.87*u)*d),t.lookAt(e.x,.91+u*1.82,e.z+1.16+u*4.09),t.fov=s?63:51;return}let c=a.elapsed,r=o?di(c,0,6.42):.5,f=1.59-.416*r,l=.772-.413*r;t.position.set(Re.x-f*Math.sin(l),1.673+Ta+.052*(1-r),Re.z+f*Math.cos(l));let p=Re.x+(s?.018:.173)*(1-.57*r);t.lookAt(p,1.429+Ta+.12*r,Re.z-.044);let h=(.475-.179*r)*(s?1.52:1);t.fov=360/Math.PI*Math.atan(h/f)}var zt={x:137,z:2462,finish:269},Le=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:zt.x+14+12*e,z:zt.z+mo*t,lane:t,jump:t===null})),za=7.06;function Sa(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:zt.finish+7,z:zt.z+2.7,a:Math.PI/2},t.s.set([zt.x,zt.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function mi(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function xi(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function bi(t){let e=t.paper;if(e.phase==="ready")return xi(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return Sa(t);if(e.phase==="sent")return gi(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function gi(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===Le.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function vi(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),a=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&xi(t),o.phase==="choice"&&a&&(o.choice=n),o.phase!=="run")return{};a&&(o.target=q(o.target+n,-1,1));let i=Le[o.index],s=e.gas<0,c=i?.x-t.x,r=!!(e.boost||e.brake);r&&!o.held&&(o.queued=10),o.held=r;let f=s?3.86:6.35,l=Math.max(3.86,t.s[3])*.5;o.queued>0&&i?.jump&&c>l&&c<=za+.26&&(o.queued=60);let p=!1,h=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!i?.jump||c<=l||c>za+.26)&&(p=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let u=zt.z+o.target*mo-t.z;Math.abs(u)>.9&&(h=Math.sign(u))}}return o.queued>0&&o.queued--,{gas:f/6.35,brake:!0,guided:!0,dodge:h,boost:p}}function yi(t){let e=t.paper;if(e.blink>0&&(e.blink-=$),e.phase==="sent"){let n=e.elapsed;e.elapsed+=$,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&gi(t);return}if(e.phase!=="run")return;t.time+=$;let o=Le[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),a=t.jump?.height||0,i=o.jump?a>=.105:n<=.81,s=i&&(o.jump?a>.37:n<.18);i?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),s&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<zt.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function wi(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function Mi(t,e){let o=t.paper,n=s=>({code:"KeyE",msg:e?s:"E　"+s});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let a=Le[o.index];if(!a)return null;if(a.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let s=a.x-t.x<=za;return{code:s?e?"KeyE":"ShiftLeft":void 0,msg:s?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:s}}let i=a.lane-o.target;return i?{code:i<0?"KeyA":"KeyD",msg:(i<0?"← 왼쪽":"오른쪽 →")+(Math.abs(i)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function D2(){let t=new rt,e=[],o=[];function n(a,i,s,c){e.push(...a,...i,...s);for(let r=0;r<3;r++)o.push(...c)}for(let a of[-1,1]){let i=[.72,.043,0],s=[-.46,-.164,0],c=[-.43,.033,a*.12],r=[-.571,.144,a*.609],f=[-.26,.147,a*.458],l=[-.59,.208,a*.59];n(i,s,c,[.08,.35,.69]),n(i,c,r,a<0?[.92,1,1]:[.53,.93,1]),n(f,r,l,[.115,.61,.84]),n(i,[-.45,.035,a*.154],[-.44,.051,a*.204],[.21,.61,.82]),n(i,[.1,.057,a*.109],[.145,.078,a*.239],[.25,.88,1])}return t.setAttribute("position",new _(e,3)),t.setAttribute("color",new _(o,3)),t}function G2(){let t={state:{value:new ae},path:{value:new ae}},e=new Dt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:Ln,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${zt.x}.,${zt.z}.);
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
    }`}),o=new E(new mt(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(zt.x+65,.047,zt.z),o}function V2(t){let e=new Y,o=new Ce(D2(),new nt({vertexColors:!0,side:O}),34),n=new Ce(new I0(.874,.028,5,34),new nt,12),a=new Ce(new de,new nt,26),i=G2(),s=new no,c=new kt(7796479),r=new kt(16761420),f=new kt(12253695),l=new kt(7641276),p=[o,n,a];for(let u of p)u.frustumCulled=!1;e.add(...p,i),t.add(e);function h(u,d,m,b,x,g,v,y,w=0,M=0,k=0){let A=u.count++;s.position.set(m,b,x),s.scale.set(g,v,y),s.rotation.set(w,M,k,"YXZ"),s.updateMatrix(),u.setMatrixAt(A,s.matrix),u.setColorAt(A,d)}return(u,d,m)=>{if(e.visible=u.stage===8,!e.visible)return;let b=u.paper,x=Le[b.index],g=i.material.uniforms;m||(d=0),g.state.value.set((x?.x||zt.x)-zt.x,d,+!!x,+!!x?.jump),g.path.value.set((x?.lane||0)*mo,u.x,0,0),i.visible=b.phase!=="sent"&&b.phase!=="choice";for(let v of p)v.count=0;for(let v=b.index;v<Math.min(b.index+3,Le.length);v++){let y=Le[v],w=v===b.index,M=w?1:.67,k=1.15+.1*Math.sin(2.66*d+v);if(y.jump){for(let A of[-1,1])h(a,r,y.x,.47,zt.z+A*2.68,.085,.94,.085),h(a,f,y.x,.925,zt.z+A*2.68,.134,.08,.134);h(a,r,y.x,.185,zt.z,.039,.032,5.34);for(let A of[-1,0,1])h(o,w?r:l,y.x,1.45+.11*Math.sin(3*d+A),zt.z+A*mo,.62,.62,.62,.123*A,2.44,.153)}else h(n,w?c:l,y.x,1.118,y.z,M,M,M,0,Math.PI/2),h(o,w?f:l,y.x,k,y.z,M*.91,M*.91,M*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(b.blink>0&&m&&b.mask&1<<b.index-1){let v=.74-b.blink,y=Le[b.index-1];for(let w=0;w<14;w++){let M=w*2.39,k=(1-v/.74)*(.08+.035*(w%3)),A=y.x+v*(u.s[3]*.91+Math.cos(M)*2.6),P=.96+v*(2.74+Math.sin(M*1.57)*1.86)-4.905*v*v,z=(y.jump?u.z:y.z)+Math.sin(M)*(.49+v*2.72);h(o,w%3===1?r:f,A,Math.max(.06,P),z,k,k,k,v*6.15+M,v*4.5+M,M)}}if(b.phase==="run"||b.phase==="ready"){for(let v of[-1,1])h(a,c,zt.finish,1.7,zt.z+v*2.74,.092,3.4,.092);h(a,f,zt.finish,3.38,zt.z,.093,.084,5.56)}else if(b.phase!=="miss"){let v=b.phase==="sent"?b.elapsed:0;for(let y=0;y<b.hits;y++){let w=y*.876+d*.349,M=Math.max(0,v-y*.092),k=Math.sin(w)*(1.7+.15*y)-M*3.39,A=.52*Math.cos(w*1.84)+M*1.59,P=Math.cos(w)*(1.8+.104*y)+b.choice*M*.72,z=y===0?.664:.315;h(o,y%3===0?r:f,u.x+k,2.7+A,u.z+P,z,z,z,.21*Math.sin(w),M>0?Math.PI+.11*b.choice:w+Math.PI*.5,-.214)}}for(let v of p)v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0)}}function R2(t,e,o,n){let a=e.paper;if(a.phase==="choice"||a.phase==="sent"||a.phase==="miss"){let c=n?q(a.elapsed*.184,0,1):0,r=o?4.35:3.515;t.position.set(e.x+r,1.47+c*.61,e.z+r*(.55-.32*c)),t.lookAt(e.x-1.5*c,1.462+1.92*c,e.z+.275*c*a.choice);return}let i=n?(e.jump?.height||0)*.34:0,s=e.z-zt.z;t.position.set(e.x-(o?6.16:4.94),3.19+i,zt.z+s*.485),t.lookAt(e.x+3.54,1.01+i,zt.z+s*.206)}var T0=7041416,jo=11846367,$t=1119270,H2=1250596,ki=1586256,Lo=7355076,ur=12024319,Ti=13945831,Aa=5765887;function Ca(t,e){let o=[];function n(a,i,s,c,r,f,l,p=0,h=0,u=0,d){let m=d||new de;m.scale(r,f,l),m.rotateX(p),m.rotateY(h),m.rotateZ(u),m.translate(i,s,c);let b=m,x=new kt(a),g=b.attributes.position.count,v=new Float32Array(g*3);for(let y=0;y<g;y++)x.toArray(v,y*3);b.setAttribute("color",new _t(v,3)),o.push(b)}return n.round=(a,i,s,c,r,f,l,p=.062)=>n(a,i,s,c,1,1,1,0,0,0,zs(r,f,l,p)),n.finish=()=>{let a=Ss(o),i=new E(a,e);t.add(i);for(let s of o)s.dispose();return o.length=0,i},n}function Pa(t,e,o,n,a,i,s,c=0){let r=new E(new mt(a,i),new nt({map:s}));r.position.set(e,o,n),r.rotation.y=c,t.add(r)}function zi(t=!1){return Vt(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let a=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+a,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+a,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+a,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function N2(t){let e=new Y,o=Ca(e,t),n=(a,i,s,c)=>o(c,a,0,0,1,1,1,0,0,Math.PI/2,new Zt(s,s,i,32));n(0,.312,.427,H2),n(.158,.012,.338,3224392),n(.166,.025,.293,jo),n(.18,.01,.23,$t),n(.196,.025,.139,T0),n(.215,.015,.076,ur);for(let a=0;a<8;a++){let i=a*Math.PI/4;o(jo,.188,.205*Math.cos(i),.205*Math.sin(i),.03,.164,.064,i),o($t,.223,.104*Math.cos(i),.104*Math.sin(i),.014,.034,.031,i)}return o.finish(),e}function Si(t){let e=new Y;t.add(e);let o=new zn({vertexColors:!0,metalness:.3,roughness:.49}),n=new nt({vertexColors:!0}),a=Ca(e,o),i=Ca(e,n);a($t,0,.49,0,1.86,.29,5.25),a.round(Lo,0,.948,-1.74,2.095,.836,1.99,.145),a.round(T0,0,.546,-2.669,2.12,.268,.216),a($t,0,.885,-2.74,1.48,.215,.038),a.round(ki,0,1.667,-1.547,1.991,.968,1.493),a(ki,0,1.67,-2.36,1.897,.956,.082,.391),a($t,0,1.244,-2.582,1.928,.109,.108,.391),a.round(Lo,0,2.18,-1.473,2.088,.18,1.613,.077),a.round(Ti,0,2.299,-1.11,1.26,.136,.675),i(Aa,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)a(T0,m*.16,.86,-2.766,.022,.123,.042);a.round($t,0,.872,1,2.148,.26,3.464),a.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),a.round(Lo,0,2.332,.995,2.154,.19,3.414),a($t,0,2.43,1,1.81,.05,2.83),i(ur,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let b=-.315+m*.219;a(T0,0,2.465,b,1.617,.052,.036)}for(let m of[-1,1]){a(Lo,m*1.004,1.683,-.879,.085,1,.188),a(Lo,m*.96,1.707,-2.345,.085,.961,.101,.391),a(Lo,m*1.011,1.242,-1.558,.089,.094,1.662),a($t,m*1.049,1.149,-1.225,.04,.065,.22),a($t,m*1.09,1.63,-2.012,.22,.062,.063),a.round($t,m*1.201,1.65,-2.01,.094,.32,.155,.039),a(jo,m*1.198,1.665,-1.936,.08,.235,.016),i(13236223,m*.795,1.039,-2.716,.36,.142,.062),i(Aa,m*.53,1.061,-2.748,.25,.053,.027),a(T0,m*1.058,.501,-.037,.086,.207,2.128);for(let b=0;b<4;b++){let x=-.277+b*.825;a.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),a($t,m*1.111,1.62,x,.042,.842,.607);for(let g=0;g<4;g++)a(8744620,m*1.129,1.339+g*.18,x,.049,.118,.482),i(g===3?ur:Aa,m*1.154,1.335+g*.18,x-.018,.008,.044,.395);a(T0,m*1.124,1.624,x+.336,.099,1.206,.069)}a(Ti,m*1.083,2.26,.993,.065,.083,3.416),a($t,m*.886,1.636,2.667,.26,1.156,.072),i(16724303,m*.895,1.708,2.718,.096,.912,.045),a(T0,m*.694,1.577,2.7,.061,1.17,.07);for(let b=0;b<3;b++)a(jo,m*.714,1.125+b*.464,2.744,.102,.075,.033);for(let b=0;b<6;b++)i(16731509,m*(.48+b*.087),.801,2.757,.062,.097,.044);for(let b of[-1.755,1.714])for(let x=0;x<9;x++){let g=-.445+1.135*(x/8);a($t,m*1.008,.43+.497*Math.cos(g),b+.51*Math.sin(g),.221,.085,.092,g)}}a.round($t,0,.577,2.718,2.16,.252,.181),a(jo,0,.541,2.815,1.975,.074,.021),a($t,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)a(T0,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)a(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])a($t,m*.853,2.492,2.36,.138,.127,.141),a(jo,m*.853,2.723,2.36,.034,.418,.034),i(ur,m*.853,2.926,2.36,.054,.066,.054);a.finish(),i.finish();let s=zi(!0);for(let m of[-1,1])Pa(e,m*1.166,1.623,.554,1.113,.371,s,m*Math.PI*.5);Pa(e,0,1.772,2.749,1.186,.396,zi());let c=Vt(512,128,(m,b,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,b,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});Pa(e,0,.761,2.821,.628,.157,c);let r=[],f=N2(o);for(let m of[-1,1])for(let b of[-1.755,1.714]){let x=new Y,g=f.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,b),x.add(g),r.push({w:g,sign:m,wrapper:x,front:b<0}),e.add(x)}let l=new yn({map:go(),color:12545535,opacity:.7,blending:Sn,depthWrite:!1}),p=new wn(l);p.scale.set(4,2.05,1),p.position.set(0,2.37,2.79),e.add(p);let h=new E(new mt(4.55,9.45),new nt({map:go(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,e.add(h);let u=new nt({color:7666943}),d=new E(new de(1.158,.097,.078),u);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,b,x,g){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:v,sign:y,wrapper:w,front:M}of r)v.rotation.x=-y*(m.travel??m.z)/.425,M&&(w.rotation.y=(y===1?0:Math.PI)-(m.steer||0));u.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),l.color.copy(u.color),l.opacity=g?.58+Math.sin(b*8)*.27:.62,d.scale.x=.87+(g?.13*Math.sin(b*4):0)}}}var Ia=6352383,Ai=15249919,_2=16761686,Ci=13303634,qa=new mt;function Ba(t,e,o,n,a,i,s){let c=new E(qa,new nt({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return c.rotation.x=-Math.PI/2,c.position.set(n,.088,a),c.scale.set(i,s,1),t.add(c),c}function mn(t,e,o,n,a,i,s,c){let r=new E(new de(i,s,c),e);return r.position.set(o,n,a),t.add(r),r}function W2(){return Vt(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[a,i]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(a,"rgba(255,255,255,"+i+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let a=0;a<10;a++){let i=a*102+35;t.fillStyle="#ffffffec",t.fillRect(3,i-32,9,86),t.fillRect(244,i-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,i+35),t.lineTo(128,i-12),t.lineTo(197,i+35),t.stroke()}})}function Pi(t,e,o,n){let a=oe[o],i=o==="station"?Ia:_2,s=new Y;s.position.set(ut(e)-a.lane,0,e),s.rotation.y=-Math.PI-me(e),t.add(s);let c=new zn({color:2434115,metalness:.4,roughness:.36}),r=new nt({color:i}),f=Ba(s,n,i,0,7.6,3.43,16.7);for(let u of[-1,1])mn(s,c,1.82*u,2.25,0,.168,4.53,.181),mn(s,r,1.82*u,2.25,.099,.096,4.34,.033),mn(s,r,1.37*u,3.51,.123,.8,.077,.043);mn(s,c,0,4.26,0,3.81,1.34,.19),mn(s,r,0,.12,0,3.712,.032,.27);let l=Vt(768,256,(u,d,m)=>{u.fillStyle="#131731",u.fillRect(0,0,d,m),u.fillStyle=o==="station"?"#5aecff":"#ffc951",u.fillRect(0,0,d,14),u.fillRect(0,m-14,d,14),u.font="800 48px Pretendard, sans-serif",u.textAlign="center",u.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),u.font="900 126px Pretendard, sans-serif",u.fillStyle="#fff",u.fillText(a.name,384,207)}),p=new E(qa,new nt({map:l}));p.scale.set(3.67,1.23,1),p.position.set(0,4.26,.119),s.add(p);let h=new wn(new yn({map:go(),color:i,transparent:!0,opacity:.69,depthWrite:!1,blending:Sn}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),s.add(h),{group:s,show(u,d){s.visible=u,f.material.opacity=d?.89:.36,h.visible=d,r.color.set(i).multiplyScalar(d?1:.43)}}}function F2(t){let e=new Y;t.add(e);let o=Vt(256,192,(a,i,s)=>{a.fillStyle="#18223b",a.beginPath(),a.roundRect(5,5,246,182,24),a.fill(),a.strokeStyle="#fff",a.lineWidth=7,a.stroke(),a.lineWidth=22,a.lineJoin="round";for(let c of[40,118])a.beginPath(),a.moveTo(c,36),a.lineTo(c+69,96),a.lineTo(c,156),a.stroke()}),n=new E(qa,new nt({color:Ci,map:o,transparent:!0,depthWrite:!1,side:O}));return e.add(n),n.position.set(0,2.984,1.81),(a,i,s)=>{e.visible=i,i&&(n.scale.set(a*1.6,1.2,1),n.position.x=a*(.78+s*.112))}}function U2(t){let e=new Y;t.add(e);let o=Si(e),n=F2(o.root),a=W2(),i=Ba(e,a,Ia,0,0,3.34,39.2);i.rotation.order="YXZ";let s=Ba(e,go(),Ai,0,0,6.71,7.32),c={};for(let f of Object.keys(oe))c[f]=[Pi(e,M0,f,a),Pi(e,Z0,f,a)];let r;return(f,l,p,h)=>{let u=f.echo;if(e.visible=f.stage===7,!e.visible)return;let d=u.index<3,m=u.truck,b=u.phase==="return";if(o.root.visible=d,i.visible=d&&!b,s.visible=d,d){o.update(h||m,l,u.phase,p);let x=u.phase==="pass",g=Wt[u.index].side,v=x?Ci:u.phase==="ready"?15925106:u.cached?Ai:Ia,y=p?Math.sin(6*l):.43;n(g,x,y);let w=m.z-(x?9:31.6),M=x?Yt+3.84*g:Ee(u);i.position.set(ut(w)-M,.086,w),i.rotation.y=-Math.PI-me(w),i.scale.y=x?36:39.2,i.material.color.set(v),i.material.opacity=.69+.105*y,s.position.set(m.x,.091,m.z-2.2),s.material.color.set(v),s.material.opacity=.8+.17*y}r=u.primary??k0(f);for(let x of Object.keys(oe))c[x][0].show(!d&&Math.abs(f.z-M0)<405&&f.z<M0+13,x===r),c[x][1].show(u.perfect>=2&&!!u.primary&&x===Ue(u.primary)&&f.z<Z0+13,!0)}}var z0=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),dr=(t,e)=>{t.place(e.z,e.x-ut(e.z),e.a),t.s[0]=e.x},E2=t=>t.leg?"219번 정류장":"달빛 사진관";var X0=t=>t>0?"우회전":"좌회전";function La(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...Ar,a:.04,v:0,pose:"sit"},next:Xt[0].required[0]};let e=t.rescue;t.charge=60,dr(t,Xt[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function Q2(t,e){let o=t.rescue,n=Xt[o.leg].sample(e);dr(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=Xt[o.leg].required[o.index]}function mr(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,be(e)){let o=Xt[e.leg].required[e.index-1];Q2(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],dr(t,Xt[0].end),o?(Ii(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,Ar)}}function Ii(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,a=t.z-Math.sin(o)*1.75;ho(n,a,.42)&&(n=t.x+Math.cos(o)*1.75,a=t.z+Math.sin(o)*1.75),t.s.set([n,a,z0({x:n,z:a},we[0]),0,0]),t.resetCamera=!0,Lr(t),t.effect("door")}function hr(t,e,o,n){let a=Math.min(n,Math.hypot(e-t.x,o-t.z)/$),i=Math.atan2(e-t.x,t.z-o);t.a+=q(Bt(t.a,i),-$*10,$*10);let s=t.x+Math.sin(i)*a*$,c=t.z-Math.cos(i)*a*$,r=t.x,f=t.z;ho(s,c,.205)?ho(s,t.z,.205)?ho(t.x,c,.205)||(t.z=c):t.x=s:(t.x=s,t.z=c),t.v=Math.hypot(t.x-r,t.z-f)/$}function Bi(t,e){let o=Math.ceil(Tt(t,e)/.157);for(let n=1;n<o;n++){let a=n/o;if(ho(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a,.21))return!1}return!0}function O2(t,e){let o=t.at(-1);if(o&&Tt(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let a=t.at(-2);if(Tt(a,e)<4.6&&Bi(a,n)){t[t.length-1]=n;return}}t.push(n)}function qi(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(be(e)){t.speed<6&&e.manual?(mr(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){Ii(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&Tt(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=z0(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(Tt(t,t.car)<4.8&&Tt(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,Lr(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=Xt[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=xr(t);n&&(e.footAssist=!0,t.s[2]=z0(t,n),t.resetCamera=!0)}function xr(t){let e=t.rescue;if(e.phase==="reunion")return null;if(be(e)){let o=Xt[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?we[e.trail]:t.car:t:t.walk?e.trail<we.length-1?we[e.trail]:e.dog:we[0]}function Do(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":be(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?Tt(t,t.car)<4.8&&Tt(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":Tt(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function Y2(t,e){let o=t.rescue,n=xr(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=q(Bt(t.a,z0(t,n)),-$*4.5,$*4.5),n===t.car&&Tt(t,t.car)<3.33||n===o.dog&&Tt(t,o.dog)<1.88)?{...e,gas:0}:e)}function K2(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=Tt(o,t);if(o.v=0,e.phase==="trail")e.trail<we.length-1&&Tt(t,we[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-$),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",hr(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=Bt(o.a,z0(o,t))*$*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=$,o.a+=Bt(o.a,z0(o,t))*$*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&hr(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=z0(t,we[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&Tt(t,we[e.trail])<1.23&&e.trail--;let a=e.breadcrumbs;if(O2(a,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";a.length>1&&Tt(o,a[0])<.58&&(Tt(o,a[0])<.055||Bi(o,a[1]));)a.shift();let i=a[0]||t;hr(o,i.x,i.z,e.called?6.25:q(n*2.4,2,4.88))}else o.pose="sit",o.a+=Bt(o.a,z0(o,t))*$*4.3;e.waited&&e.called&&n>3&&Tt(o,a[0]||o)>.7&&o.v<.1&&e.returns++}}function Li(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!be(o))return Y2(t,e);let n=Xt[o.leg],a=n.required[o.index],i=n.nearest(t,o.u),s=a?a.enter-o.u:1/0,c=e.gas||0,r=e.turn||0,f=Tt(t,i),l=r!==0&&o.lastTap!==r;if(r?o.holding+=$:o.holding=0,o.lastTap=r,Z2(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(f<1.65&&!r&&t.steeringAssist&&c>=0&&Math.abs(Bt(t.a,i.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;l&&a&&!o.locked&&s<=55?r===a.direction?(o.locked=!0,o.precision=s>6&&s<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+X0(a.direction)),t.effect("miss")):l&&s>55&&a&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let p=t.s[3];e.brake&&a&&s<40&&s>=-1&&(o.braked=!0);let h=n.length-o.u,u=o.leg&&o.index===n.required.length,d=u?43:23;if(a){let w=o.locked?Math.max(4.25,Math.min(7.65,(a.exit-a.enter)*.53)):0;s>0?d=Math.min(d,Math.sqrt(w**2+19*Math.max(s-(o.locked?0:1.5),0))):d=Math.min(d,w),!o.locked&&s<2.25&&p<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify(X0(a.direction)+" 방향을 짧게 누르세요"))}h<94&&(d=Math.min(d,Math.sqrt(Math.max(0,h)*20)+.21)),(!u||h<95)&&(p>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),b=(i.x-t.x)*Math.cos(i.a)+(i.z-t.z)*Math.sin(i.a),x=q(b*.49,-.4,.4),g=Bt(t.a,m.a+x),v=Math.min(2.68,Math.max(0,t.s[3])*.52),y=q(g*10.2,-v,v);return t.s[2]+=y*$,t.s[4]=0,t.lane=null,o.visualTurn=q(y/1.58,-1,1),o.leg&&e.boost&&u&&t.charge>=40&&h>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:c,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&u&&h>112}}function Z2(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function ji(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=$;let s=e.dog;Tt(s,xe)>1.05?hr(s,xe.x,xe.z,Math.min(4.6,e.reunion*4.55)):(s.v=0,s.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!be(e)){K2(t);return}let o=Xt[e.leg],n=o.required[e.index],a=o.nearest(t,e.u);if(Tt(t,a)>6.5){e.offTime+=$,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=a.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let s=e.braked&&e.entrySpeed<31,c=(e.precision&&e.locked||s||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,c&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,Fo(t,c?12:6),t.signal(c?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}Tt(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,dr(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function Di(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(be(e)){let n=Xt[e.leg].required[e.index],a=n?.from||Xt[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+a,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let i=n.enter-e.u,s=e.locked?X0(n.direction)+" 준비 완료":i<=55?X0(n.direction)+"  ·  "+n.name:E2(e)+"으로",c=e.manual?"직접 조향":e.locked?"가속을 유지하세요":i<=55?i>6&&i<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(i)+"m 앞 "+X0(n.direction);return["마지막 승객  ·  "+a,s,c]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":Tt(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":Do(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+Tt(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function Gi(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function Vi(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>Xt[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;La(t);let o=t.rescue,n=a=>Number.isFinite(a)?q(Math.floor(a),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=q(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,mr(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var Go=13462564,Ri=10110236,c0=16771014,Hi=16774111,br=2298395;function Ni(t){let e=Vt(96,96,n=>{let a=n.createRadialGradient(48,48,7,48,48,48);a.addColorStop(0,"#000412cc"),a.addColorStop(1,"#00041200"),n.fillStyle=a,n.fillRect(0,0,96,96)}),o=new E(new mt(t,t),new nt({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function Ut(t,e=0,o=0,n=0){let a=new Y;return a.position.set(e,o,n),t.add(a),a}function X2(){let t=new Y,e=Ut(t,0,.878),o=Ut(e),n=Ut(o,0,.703,-.035),a=3821676,i=3612970,s=16759586,c=15116163,r=1910850,f=[],l=[];for(let x of[-1,1]){let g=Ut(e,x*.095),v=Ut(g,0,-.413),y=Ut(v,0,-.39);xt(g,[0,.04,0],[0,-.41,0],.104,r),H(v,0,0,0,.099,.104,.103,r),xt(v,[0,0,0],[0,-.361,0],.086,r),L(y,0,.022,-.052,.177,.135,.311,i,.046),L(y,0,-.048,-.052,.182,.044,.327,1445401,.015),L(y,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[g,v,y])tt(w);f.push({thigh:g,knee:v,foot:y,s:x})}at(o,new Zt(.198,.274,.669,18),Rt(a),0,.173).scale.z=.705,H(o,0,.469,0,.245,.146,.163,a);for(let x=0;x<4;x++)H(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])xt(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,r);H(n,0,.001,-.007,.157,.19,.16,c),H(n,0,.056,.057,.169,.167,.165,i),H(n,0,.023,.179,.114,.124,.135,i),H(n,-.046,.109,-.085,.137,.059,.086,i).rotation.z=.32,H(n,.097,.093,-.066,.083,.053,.086,i).rotation.z=-.7,H(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let g=Ut(n,x*.058,.011,-.157);l.push(g),H(g,0,0,0,.017,.023,.011,br),H(g,-.004,.008,-.009,.005,.005,.004,16777201),H(n,x*.059,.049,-.146,.032,.008,.009,i).rotation.z=-x*.146,H(n,x*.092,-.029,-.135,.03,.013,.008,15371383),H(n,x*.143,.038,-.017,.042,.103,.088,i),H(n,x*.153,-.028,.014,.032,.046,.027,c),H(n,x*.166,-.054,.013,.011,.014,.011,s),xt(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),tt(g)}H(o,0,.552,-.03,.213,.076,.184,s),xt(o,[0,.522,-.159],[.106,.198,-.201],.049,s);for(let x=-1;x<=1;x++)xt(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let p=Ut(o,.203,.469),h=Ut(p,0,-.29);H(p,0,0,0,.103,.112,.109,a),xt(p,[0,0,0],[0,-.29,0],.085,a),H(h,0,0,0,.083,.091,.088,a),xt(h,[0,.005,0],[0,-.237,0],.074,a),xt(h,[0,-.176,0],[0,-.224,0],.079,2108486),H(h,0,-.278,0,.052,.084,.076,c),H(h,-.038,-.266,-.031,.037,.043,.037,c);for(let x=-1;x<=2;x++)H(h,0,-.341,x*.026-.014,.031,.065,.014,c);xt(o,[-.204,.483,0],[-.269,.256,-.027],.081,a),xt(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,a),H(o,-.263,.331,-.253,.067,.085,.062,c);let u=Ut(o,-.263,.331,-.253);xt(u,[0,-.17,0],[0,1.105,0],.013,i),H(u,0,-.162,0,.022,.053,.023,12683313);let d=Ut(u,0,.739,0),m=[s,16766788].map(x=>new pt({color:x,side:O}));for(let x=0;x<10;x++){let g=[];for(let w=0;w<4;w++){let M=w*.242,k=.315-w*w*.035;for(let A=0;A<=4;A++){let P=(x+A/4)*Math.PI/5;g.push(Math.cos(P)*M,k+Math.sin(A*Math.PI*.25)*.015*w,Math.sin(P)*M)}}let v=new rt;v.setAttribute("position",new _(g,3));let y=[];for(let w=0;w<3;w++)for(let M=0;M<4;M++){let k=w*5+M;y.push(k,k+1,k+5,k+1,k+6,k+5)}v.setIndex(y),v.computeVertexNormals(),at(d,v,m[x%2]),xt(d,[0,.303,0],g.slice(45,48),.006,4336934)}let b=Ni(1.44);b.position.y=.015,t.add(b);for(let x of[d,u,o,p,h,n])tt(x);return t.userData.greet=(x,g,v)=>{let y=Math.hypot(x.x-xe.x,x.z-xe.z),w=q((4.4-y)/3.36,0,1),M=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-xe.x,xe.z-x.z),e.position.y=.875-.372*M,o.rotation.x=-.075-.48*M+.013*Math.sin(g*3),n.rotation.x=-.15-.15*M+.056*Math.sin(g*4.1),n.rotation.z=.106*M;for(let k of l)k.scale.y=Math.max(.09,Math.min(1,Math.abs(g%2.4-.67)*11.2));p.rotation.x=.21+1.163*M+.068*M*Math.sin(v*7.6),p.rotation.z=.166-.451*M,h.rotation.x=.791-.448*M+.09*M*Math.sin(v*7.6),u.rotation.x=-o.rotation.x+.086,u.rotation.z=.092+.126*M+.029*Math.sin(v*1.79);for(let{thigh:k,knee:A,foot:P,s:z}of f){let C=z*.344*M+.048*z,T=e.position.y-.075,S=Math.acos(q((T*T+C*C-.413**2-.39**2)/(2*.413*.39),-1,1));k.rotation.x=Math.atan2(-C,T)+Math.atan2(.39*Math.sin(S),.413+.39*Math.cos(S)),A.rotation.x=-S,P.rotation.x=S-k.rotation.x}},t.position.set(xe.x,.175,xe.z),t.rotation.y=-xe.a,t}function _i(t){let e=Ut(t),o=Ut(e,0,.333,.02),n=Ut(o,0,0,-.153);H(o,0,0,.034,.155,.176,.32,Go),H(o,0,-.068,.025,.146,.12,.276,c0),H(n,0,-.017,-.019,.168,.193,.17,c0),H(o,0,.089,.026,.152,.119,.266,Ri);let a=Ut(n,0,.236,-.116);H(a,0,0,0,.204,.194,.197,Go),H(a,0,.067,-.087,.039,.13,.111,c0),H(a,0,-.054,-.087,.195,.126,.139,Hi),H(a,0,-.073,-.208,.106,.061,.087,c0),H(a,0,-.037,-.274,.056,.035,.036,br),H(a,-.012,-.018,-.304,.014,.005,.004,16774900),H(a,0,-.112,-.206,.071,.045,.044,br);let i=H(a,0,-.146,-.222,.035,.038,.015,14906759);i.userData.keep=!0;let s=[];for(let m of[-1,1]){H(a,m*.077,.006,-.183,.032,.037,.024,br),H(a,m*.077-.007,.019,-.206,.009,.009,.006,16777215),H(a,m*.085,.064,-.175,.041,.019,.012,c0).rotation.z=m*.2;let b=Ut(a,m*.121,.102,.023);b.rotation.z=-m*.29,at(b,new Sr(.106,.225,12),Rt(Ri),0,.061).scale.z=.67,at(b,new Sr(.065,.172,12),Rt(15835800),0,.051,-.027).scale.z=.64,s.push(b),tt(b)}let c=at(n,new I0(.149,.025,9,28),Rt(16755712),0,.108,-.057);c.rotation.x=1.71;let r=at(n,new Zt(.04,.04,.014,16),St(16768571),0,.068,-.208);r.rotation.x=Math.PI/2,H(n,0,.062,-.218,.015,.013,.004,8999706);let f=Ut(o,0,.04,.27);xt(f,[0,0,0],[0,.139,.126],.061,Go),H(f,0,.129,.122,.067,.103,.088,Go),H(f,0,.197,.082,.073,.084,.121,c0),H(f,0,.211,-.016,.069,.061,.084,c0);let l=[];for(let m of[-1,1])for(let b of[-1,1]){let x=b<0,g=Ut(e,m*.105,.344,x?-.144:.208);H(g,0,-.07,0,.069,.12,.078,x?c0:Go);let v=Ut(g,0,-.143,0);xt(v,[0,0,0],[0,-.143,0],.046,x?c0:Go),H(v,0,-.153,-.022,.059,.058,.082,Hi),l.push({leg:g,ankle:v,sign:m*b,front:x}),tt(g),tt(v)}tt(a),tt(n),tt(o),tt(f);let p=Ni(1.13);p.scale.x=.74,p.position.y=.008,e.add(p);let h=X2();t.add(h);let u=0,d=1;return(m,b,x)=>{let g=m.stage===6?m.rescue:null,v=g?.dog;if(h.visible=!!g&&m.z<150&&Math.abs(m.x-xe.x)<100&&g.leg===1,h.visible&&h.userData.greet(g.carried?m:v,b,g.reunion||0),e.visible=!!v&&!g.carried&&(m.walk||g.phase==="reunion"||g.phase==="trail"),!e.visible)return;let y=Math.abs(v.x-ut(v.z)),w=g.phase==="reunion"?q((y-15.95)/.48,0,1):0;e.position.set(v.x,.038+.14*w,v.z),e.rotation.y=-v.a;let M=Math.min(1,v.v/3.5);d+=((v.pose==="sit"?1:0)-d)*(1-Math.exp(-x*6)),u+=x*v.v*3.24,o.rotation.x=-.36*d+.037*M*Math.cos(u),o.position.y=.351-.061*d+.015*Math.sin(b*4)+.042*M*Math.abs(Math.cos(u)),n.position.y=.128*d,a.rotation.x=.34*d+.096+.063*Math.sin(b*4.2),a.rotation.z=Math.sin(b*2.6)*.055+(g.phase==="comfort"?.31:0),a.rotation.y=.097*Math.sin(b*1.73),i.scale.y=.036+.007*Math.sin(b*9),f.rotation.y=Math.sin(b*(g.buddy?16:10))*(g.buddy?.84:.47),f.rotation.x=-.23*d+.17*Math.cos(b*8);for(let k=0;k<2;k++)s[k].rotation.x=.16*Math.sin(b*3+k)+(g.hide>0?.78:0);for(let{leg:k,ankle:A,sign:P,front:z}of l){let C=z?0:d;k.position.y=.348-C*.172+M*.025*Math.abs(Math.cos(u)),k.rotation.x=.66*P*Math.sin(u)*M+.93*C,A.rotation.x=-.41*Math.max(0,P*Math.cos(u))*M-.73*C}}}var xn=16766810,Wi=8059647;function J2(){let t=new Y,e=3941177,o=St(16769712),n=2049627,a=16759875;function i(s,c,r,f,l,p,h,u,d="#ffc641",m="#24172c"){let b=new nt({map:Is(s,c,d,m),side:O});at(t,new mt(p,h),b,r,f,l).rotation.y=u}L(t,267.36,2.33,305.33,11.89,4.64,.43,n),L(t,267.38,1.83,305.58,11.5,2.82,.069,e),L(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),L(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let s=0;s<6;s++){let c=261.78+s*2.25;if(L(t,c,1.876,305.727,.127,3.04,.16,n),s<5){let r=Vt(256,326,(f,l,p)=>{f.fillStyle="#fff0cb",f.fillRect(0,0,l,p),f.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][s],f.fillRect(12,12,l-24,p-81),f.fillStyle="#ffe7b5",f.beginPath(),f.arc(76+s*14,86,45,0,7),f.fill();for(let h=0;h<3;h++){f.fillStyle=["#784464","#34556b","#162f4a"][h],f.beginPath(),f.moveTo(12,258);for(let u=12;u<l-11;u++)f.lineTo(u,154+h*40+Math.sin(u*.035+s+h)*19);f.lineTo(l-12,258),f.fill()}f.font="bold 17px Arial",f.fillStyle="#3f4251",f.fillText("SEOUL    —    CUT  0"+(s+1),18,298)});at(t,new mt(1.223,1.61),new nt({map:r}),c+1.12,1.84,305.793)}}L(t,267.45,3.81,305.714,11.63,1.21,.416,e),i("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),L(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),i("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),L(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let s=0;s<44;s++){let c=261.663+s*.266;L(t,c,3.099,306.108,.267,.043,.91,s%2?15851971:a).rotation.x=.138,L(t,c,3.01,306.56,.267,.15,.054,s%2?15851971:a)}for(let s=0;s<4;s++)L(t,262.6+s*3.05,2.98,306.02,1.47,.07,.132,o),qn(t,262.6+s*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[s,c]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let r=c%2<.6?.6:.42;at(t,new Zt(.31,.233,r,10),new pt({color:10245699}),s,r/2,c);for(let f=0;f<8;f++){let l=f*2.4;H(t,s+Math.cos(l)*.19,r+.16,c+Math.sin(l)*.19,.142,.341,.115,[2249305,4494689,9149793][f%3]).rotation.z=Math.sin(l)*.82}}for(let s=0;s<8;s++){let c=313+s*3.42,r=4.601+Math.sin(s*.64)*.56;xt(t,[256.11,r,c],[263.33,r-.369,c+.7],.013,2629937);for(let f=0;f<4;f++){let l=257.6+f*1.413;H(t,l,r-.17-f*.074,c+.134+f*.144,.092,.139,.092,o),f===2&&qn(t,l,r-.17-f*.074,c+.134+f*.144,.8,.75,16761180,.87)}}return L(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),L(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),L(t,260.744,.651,339.015,.271,.711,.736,13809281),L(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),tt(t),t}function $2(){return Vt(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,a,i]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,a,i,0,Math.PI*2),t.fill()})}function tf(t){let e=_i(t),o=J2();t.add(o);let n=new Y,a=new Y,i=St(xn),s=St(16773819);for(let d of[-1,1])L(a,0,2.802+d*.49,0,.213,1.432,.183,i,.038).rotation.z=d*.805,L(a,-.838,2.802+d*.49,0,.127,1.432,.139,s,.037).rotation.z=d*.805;qn(a,0,2.76,.11,3.4,3.35,xn,.42),n.add(a);let c=new nt({color:xn,transparent:!0,opacity:.85,depthWrite:!1,side:O}),r=new Ce(new de(1,1,1),c,64);r.frustumCulled=!1,n.add(r);let f=new nt({map:$2(),transparent:!0,depthWrite:!1}),l=new Ce(new mt(.315,.34),f,40);l.frustumCulled=!1,n.add(l);let p=new no,h=[{x:265,z:310.453},...we],u=0;for(let d=1;d<h.length;d++){let m=h[d-1],b=h[d],x=Math.ceil(Math.hypot(b.x-m.x,b.z-m.z)/1.059);for(let g=0;g<x;g++){let v=g/x;p.position.set(m.x+(b.x-m.x)*v+(g%2?.16:-.16),.082,m.z+(b.z-m.z)*v),p.rotation.set(-Math.PI/2,-Math.atan2(b.x-m.x,m.z-b.z)+.15*(d%3-1),0,"YXZ"),p.updateMatrix(),l.setMatrixAt(u++,p.matrix)}}return l.count=u,t.add(n),(d,m,b)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,b),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let g=be(x),v=x.next;if(l.visible=x.phase==="trail"||x.phase==="comfort",r.visible=g,a.visible=g&&!!v&&v.enter-x.u<101&&v.u>x.u,!g)return;let y=Xt[x.leg];if(a.visible){let M=y.sample(v.enter);a.position.set(v.x,.142*Math.sin(m*3),v.z),a.rotation.y=-M.a+(v.direction<0?Math.PI:0),i.color.set(x.locked?Wi:xn)}c.color.set(x.locked?Wi:xn);let w=0;for(let M=Math.max(x.u+2,0)+m*2.46%3.6;M<Math.min(y.length,x.u+92);M+=3.6){let k=y.sample(M);p.position.set(k.x,.116,k.z),p.rotation.set(0,-k.a,0,"YXZ"),p.scale.set(.179,.026,1.852),p.updateMatrix(),r.setMatrixAt(w++,p.matrix)}r.count=w,r.instanceMatrix.needsUpdate=!0}}var ef=Me(0,0);function of(t){t.save(),t.translate(...ef),t.rotate(-co),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,a]of ds)t.fillRect(e-n/2,o-a/2,n,a);t.fillStyle="#b4becb";for(let e of Pn)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-Je,0),t.lineTo(-e0,0),t.lineTo(-e0-x0*se,x0),t.lineTo(e0-x0*se,x0),t.lineTo(e0,0),t.lineTo(Je,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-Je,0),t.lineTo(Je,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,a]of uo)t.fillRect(e-o*se-n/2,o-a/2,n,a);t.fillStyle="#75a785";for(let[e,o]of po)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*se,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(t0,$e,fo,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function nf(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=lo(t,e),a=Math.min(1,(34-Math.abs(o+Math.max(0,n)*se))/20,(n+28)/16);return a<=0||n>x0?null:{zoom:1.45+5.45*a*a*(3-2*a),draw:of}}function Fi(t){let e=[],o=[],n=[],{sin:a,cos:i,PI:s}=Math;for(let[f,l]of po)for(let p of[-1,1]){let d=function(g,v,y,w,M){e.push(h+g,v,l+y),o.push(w[0]*M,w[1]*M,w[2]*M)},h=f*p,u=(h+32)*3.443+l*8.573,m=e.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let g=0;g<b.length;g++){let[v,y,w]=b[g];for(let M=0;M<22;M++){let k=s*M/11,A=m+g*22+M,P=m+g*22+(M+1)%22;d(y*i(k),v,y*a(k),[.54,.402,.248],w*(.567+.294*i(k+1.633)+.119*a(19*k))),g&&n.push(A-22,P-22,P,A-22,P,A)}}let x=.89+Z(u)*.34;for(let g=0;g<31;g++){let v=g*2.3994+u,y=Z(u+5*g),w=g%5/4,M=(.23+.485*w)*(.814+y*.39),k=x*(1.041-.426*w+.29*y),A=.516*w,P=[.026+y*.068,.089+.137*y,.045+y*.043],z=(.074+.079*Z(31.6*g))*(1-.27*w),C=Z(u+64.7*g)-.5;m=e.length/3;for(let T=0;T<=9;T++){let S=T/9,j=v+C*S*.64,I=Math.max(0,a((S-.22)*s/.78)),G=.58+k*(1-(1-S)**1.93)-A*S**3,B=.028+M*S**1.37,V=.006+z*I**.704;for(let W=-1;W<=1;W++){let N=V*W,F=G+(W===0?.21*V:N*C)+.104*V*i(3*S+v+W),Q=e.length/3;d(B*i(j)+N*a(j),F,B*a(j)-N*i(j),P,(.46+S*.75)*(1.23+W*.32+.125*a(v))),T&&W>-1&&n.push(Q-4,Q-3,Q,Q,Q-1,Q-4)}}}}let c=new rt;c.setAttribute("position",new _(e,3)),c.setAttribute("color",new _(o,3)),c.setIndex(n);let r=new E(c,new nt({vertexColors:!0,side:O}));r.name="Mezzanine • planters",t.add(r)}var rf=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,af=`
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
   v.x+=v.z*${se.toFixed(6)};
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
`;function Ui(t,e){let o=[],n=[],a=[];function i(p,h,u,d){let m=n.length;for(let[b,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let g=0;g<3;g++)o.push(p[g]+h[g]*b+u[g]*x);n.push(d)}a.push(m,m+1,m+2,m+2,m+3,m)}i([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),i([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let p of[-1,1])i([p*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),i([p*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),i([p*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let s=new rt;s.setAttribute("position",new _(o,3)),s.setAttribute("surface",new _(n,1)),s.setIndex(a);let[c,r]=Me(0,0),f=new Dt({uniforms:{night:b0,clockTime:e,axis:{value:new ae(c,r,Math.sin(m0),Math.cos(m0))}},side:O,vertexShader:rf,fragmentShader:ze+af+ge}),l=new E(s,f);l.name="Mezzanine • roof lights and galleries",t.add(l)}function*sf(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function a(r,f,l,p,h,u=2){t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(r,f),t.lineTo(l,p),t.stroke()}function i(r,f,l,p,h=n,u=700){t.font=u+" "+p+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=h,t.fillText(r,f,l)}function s(r,f,l,p){t.fillStyle=p,t.beginPath(),t.arc(r,f,l,0,Math.PI*2),t.fill()}i("440",138,41,52,o,850),i("테헤란로",286,40,38),a(405,19,405,60,e),yield"street number",i("유 리 홀",547,41,48),i("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let r=0;r<2;r++){let f=r*512;a(f+18,92,f+494,92,o,4),i(r?"EAST":"WEST",f+103,147,46),i(r?"동관":"서관",f+232,147,39,e),a(f+314,127,f+314,167,"#82a2ac"),i(r?"02":"01",f+399,147,55,o)}yield"lift panels";let c=t.createLinearGradient(0,210,621,503);c.addColorStop(0,"#0a2230"),c.addColorStop(.67,"#165469"),c.addColorStop(1,"#287f86"),t.fillStyle=c,t.fillRect(0,204,640,308);for(let r=0;r<32;r++)t.beginPath(),t.moveTo(213,213+r*4),t.bezierCurveTo(392,360+r*4,441,246+r*7,632,215+r*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=r%6===0?2:1,t.stroke();yield"waves",i("유리홀",131,288,62,n,800),i("MIDNIGHT     LINE",130,339,17,o),a(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((r,f)=>{let l=90+225*f;s(l,406,13,n),s(l,406,6,"#142a37"),i(r,l,451,29)}),s(414,406,15,o),s(414,406,8,"#142a37"),i("440",414,373,25,o);for(let r=0;r<2;r++){yield r?"east sign":"line diagram";let f=741+r*192;a(f-74,224,f+74,224,e,5),i(r?"1F":"440",f,280,r?79:73,o,800),i(r?"유리홀":"테헤란로",f,349,33,n),i(r?"GLASS HALL":"TEHERAN-RO",f,386,20,e),a(f-73,413,f+73,413,"#36535c");let l=r?-1:1;a(f-30,456,f+30,456,n,5);for(let p of[-1,1])a(f+10*l,456+p*20,f+30*l,456,n,5)}}function*Ei(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*sf(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let a=new oo(n);a.colorSpace=Ve,a.anisotropy=4,o.initTexture(a),yield"atlas";let i=new nt({map:a});function s(c,r){let f=[],l=[],p=[];function h(m,b,x,g,v,y,w,M,k,A=!1){let P=f.length/3;for(let[z,C]of[[0,0],[1,0],[1,1],[0,1]])f.push(m+(z-.5)*g*(A?1:-1),b+(C-.5)*v,x),l.push((y+2+z*(M-4))/1024,1-(w+2+(1-C)*(k-4))/512);p.push(P,P+1,P+2,P,P+2,P+3)}r(h);let u=new rt;u.setAttribute("position",new _(f,3)),u.setAttribute("uv",new _(l,2)),u.setIndex(p);let d=new E(u,i);d.name="440 • hall lettering",c.add(d)}s(t,c=>{c(0,3.98,-.302,5.6,.364,0,0,1024,80),c(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let r of[-1,1])c(4.57*r,1.702,-.236,1.11,1.89,r>0?650:842,206,182,301),c(4.57*r,1.702,-.113,1.11,1.89,r>0?842:650,206,182,301,!0)}),s(e,c=>{c(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let r of[-1,1])c(r*7.31,3.029,27.031,2.03,.453,r<0?0:512,81,512,121)})}var ja=t=>t.toFixed(3),cf=`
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
  warped.x+=warped.y*${se.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${uo.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(ja).join(",")+")));").join(`
`)}
    float pot=80.;
    ${po.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+ja(t)+","+ja(e)+")));").join(`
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
`;function Qi(t,e,o){let[n,a]=Me(0,0),i={night:b0,weather:Cn,clockTime:o,axis:{value:new ae(n,a,Math.sin(m0),Math.cos(m0))},tank:{value:new U(t0,$e,fo)}};for(let[s,c,r,f,l]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let p=new Dt({uniforms:i,vertexShader:Ln,fragmentShader:ze+cf+ge,defines:s===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new E(new mt(c,r),p);h.rotation.x=-Math.PI/2,h.position.set(f,.019,l),h.name=s===e?"Court • light guides":"Atrium • inlaid floor",s.add(h)}}function Oi(t,e,o){let n=[],a=[],i=[],s=[],c=[];function r(d,m,b,x,g,v){n.push(d,m,b),a.push(...x),c.push(g),s.push(v)}function f(d,m,b,x,g,v,y){let M=c.length,k=Z(y*73.935),A=k>.69?[.42,.38,.28]:k>.34?[.13,.304,.318]:[.263,.433,.441];for(let P=0;P<4;P++){let z=[.91,1,.61,.12][P];for(let C=0;C<8;C++){let T=C*2*Math.PI/8+.22*P+y,S=.77+.38*Z(y*188.1+C*3.1+P*.41);r(d+z*S*x*Math.cos(T),m+g*(P*.316+.18*(S-.8)),b+z*S*v*Math.sin(T),A,(.47+P*.249)*S,0);let j=M+8*P+C,I=M+8*P+(C+1)%8;P&&i.push(j-8,j,I,I,I-8,j-8),P===3&&C>1&&i.push(M+24,j,j-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,b=1.83*Math.sqrt(d/101),x=.066+.104*Z(177+d*85);f(b*Math.cos(m),.419,b*Math.sin(m),x,.026+.047*Z(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,b=.14*Z(d*71.44),x=(.142+.169*Z(d*313))*(1-d*.029);f(b*Math.cos(m),.441+d*.061,b*Math.sin(m),x,.165+.43*Z(d*57),x*.88,17.2+d)}function l(d,m,b,x,g,v,y){let w=Math.cos(x),M=Math.sin(x),k=c.length,A=y>.88?[.813,.404,.241]:y>.61?[.42,.69,.257]:[.052,.471,.314];for(let P=0;P<=6;P++){let z=P/6,C=z*z*v+.016*Math.sin(z*6.38),T=.008+.021*Math.sin(z*3.09)-.007*z;for(let j of[-1,1])r(d+C*w+T*j*M,m+z*g,b+C*M-T*j*w,A,.56+z*.58+j*.071,z*z);let S=k+P*2;P&&i.push(S-2,S-1,S+1,S+1,S,S-2)}}for(let d=0;d<44;d++){let m=6.28318*Z(88.72*d+9),b=d<26,x=b?.176+.111*Z(d*5.21):1.798;for(let g=0;g<8;g++){let v=19*g+124.53*d,y=(b?.266:.041)*(1.1+2.65*Z(19+v*37.37));l(x*Math.cos(m),.444+(b?.55*Z(v*922.56):0),x*Math.sin(m),m+g*2.48,y,.038+.066*Z(107.36*v),Z(211.32*d))}}let p=new rt;for(let[d,m,b]of[["position",n,3],["shade",c,1],["pigment",a,3],["bend",s,1]])p.setAttribute(d,new _(m,b));p.setIndex(i);let h=new E(p,new Dt({uniforms:e,side:O,vertexShader:`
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
   `+ge}));h.name="Tide • garden",t.add(h);let u=new E(new ss(1.983,72),new Dt({uniforms:e,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:ze+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+ge}));u.rotation.x=-Math.PI/2,u.position.y=.437,t.add(u)}function lf(){let t=[],e=[],o=[],n=(r,f,l,p=0)=>(o.push(p),t.push(r,f,l),o.length-1),a=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],i=10;for(let r=0;r<a.length;r++){let[f,l,p,h]=a[r];for(let u=0;u<i;u++){let d=Math.PI*2*u/i;if(n(f,h+l*Math.cos(d),p*Math.sin(d)),r>0){let m=r*i+u,b=r*i+(u+1)%i;e.push(m-i,b-i,b,m-i,b,m)}}}function s(r,f=1){let l=r.map(p=>n(...p,f));for(let p=2;p<l.length;p++)e.push(l[0],l[p-1],l[p])}s([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),s([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),s([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),s([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let r of[-1,1])s([[.077,-.011,r*.062],[-.05,-.119,r*.117],[-.122,-.087,r*.142],[-.015,-.032,r*.058]],3);let c=new rt;return c.setAttribute("position",new _(t,3)),c.setAttribute("part",new _(o,1)),c.setIndex(e),c.computeVertexNormals(),c}var Da=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,ff=`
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
 }`,pf=`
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
`,Yi=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,uf=`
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
`,hf=`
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
 }`;function Ki(t,e){let o=new Y;o.position.set(t0,0,$e),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function a(f,l){let p=new Dt({uniforms:n,vertexShader:Yi,...l?{side:cs}:{},transparent:!l,depthWrite:l,fragmentShader:ze+Da+f+(l?ge:"")}),h=l?1.978:2,u=new E(new Zt(h,h,4.12,76,1,!0),p);u.position.y=2.472,u.renderOrder=l?0:1,o.add(u)}a(uf,!0),a(hf,!1),Oi(o,n,Da);let i=new Dt({uniforms:n,vertexShader:Yi,fragmentShader:ze+Da+`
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
    `+ge}),s=new nt({color:11205119});for(let[f,l,p,h]of[[.195,.4,fo],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let u=new E(new Zt(p,p,l,72),h?s:i);u.position.y=f,o.add(u)}let c=new Ce(lf(),new Dt({side:O,uniforms:n,vertexShader:ff,fragmentShader:pf+ge}),56);c.name="Tide • shoals";let r=new At;for(let f=0;f<c.count;f++){let l=f%7,p=Math.floor(f/7),h=.47+.459*Z(f*7+33),u=.77+.185*(p%5)+.057*Z(l*4.5+f),d=l*5.43+p*.631+Z(f*3.762)*.086,m=.86+l*.527+.121*Z(f*23.41)-.061;r.identity(),r.elements[0]=h,r.elements[1]=m,r.elements[2]=Z(l+33.57),r.setPosition(d,(l%2?-1:1)*(.31+.077*Z(53*l)),u),c.setMatrixAt(f,r)}return c.geometry.computeBoundingSphere(),c.boundingSphere=c.geometry.boundingSphere.clone().set(new U(0,2.46,0),2.96),o.add(c),o}var df=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],Zi=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,mf=`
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
`;function Xi(t,e){let o={night:b0,weather:Cn,openHall:{value:0},...Cs(e,df)},n=new Dt({uniforms:o,side:O,vertexShader:t.vertexShader,fragmentShader:Br+ze+qr+Zi+mf+ge}),a=new Dt({uniforms:o,side:O,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:Br+ze+qr+Zi+`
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
   }`});return{mat:n,doors:a}}var $i=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=Me(t,e);for(let a of[-.2,Cr+.2])$i.push(new ae(o,a,n,1))}var Ji=new At,J0=new ae;function tc(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>Cr-.55||n<1809||n>1842||e>21||e<-11)return 0;let[a,i]=lo(e,n);if(i<.58||i>x0-.1||Math.abs(a+i*se)>e0-.16)return 0;Ji.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let s=31;for(let c of $i){J0.copy(c).applyMatrix4(Ji);let r=J0.w+.035;if(s&=(J0.x<-r?1:0)|(J0.x>r?2:0)|(J0.y<-r?4:0)|(J0.y>r?8:0)|(J0.z<-r?16:0),!s)return 1}return 2}function xf(t,e){let o=[],n=[],a=new no;function i(r,f,l,p,h,u,d,m=0,b=0,x=0,g=!1){a.position.set(r,f,l),a.rotation.set(b,m,x,"YXZ"),a.scale.set(p,h,u),a.updateMatrix(),(g?n:o).push([a.matrix.clone(),d])}function s(r,f,l,p,h,u,d,m=0,b=0,x=0){i(r,f,l,p,h,u,d,m,b,x,!0)}function c(r,f,l){for(let p of[o,n]){if(!p.length)continue;let h=new Ce(r,p===o?f:l,p.length);for(let u=0;u<p.length;u++)h.setMatrixAt(u,p[u][0]),h.setColorAt(u,new kt(p[u][1]));h.name=e+(p===o?" • steel":" • lights"),t.add(h)}}return{add:i,bright:s,finish:c}}function bf({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,a=o?1870:1794,i=o?136:91.25,s=o?41.4:51,c=o?33:32,r=o?-.0036:.029,f=(l,p,h,u,d,m,b)=>t(n+l,p+i,a+h,u,d,m,b,r);f(0,1.32,0,s,2.64,c,5005415),f(0,2.76,0,s+.7,.28,c+.6,12239546);for(let l of[-1,1]){for(let p=-2;p<=2;p++)f(8*l,3.24,p*5.66,7.6,.96,4.37,7832202),f(8*l,3.76,p*5.66,7.35,.12,4.16,3753294);for(let p=0;p<9;p++)f(l*s*.503,.22+p*.255,0,.16,.094,c,9545386);e(n+s*.485*l,i+3.14,a+c*.485*l,.32,.36,.32,16143411)}if(o)f(0,5.34,0,20,4.95,8.18,3820373),f(0,7.97,0,22,.42,10,11123128);else{f(9.2,5.38,0,51,.39,34,6649218);for(let l=-3;l<=3;l++){f(9.2,5.03,5.18*l,50,.38,.29,10135470);for(let p of[-11,26])f(p,3.54,5.18*l,.35,3.15,.35,6913153)}for(let l=-6;l<=6;l++)f(10.1,5.63,2.4*l,45,.19,2.244,8100770);for(let l of[-1,1])f(8,4.7,16.8*l,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function gf({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let s of Pn)t(s,2.23,-3.61,.29,4.46,.29,9150884),t(s,.21,-3.61,.4,.42,.4,3295065),t(s,4.17,-2.06,.154,.3,4.46,12307663);for(let s=-11;s<=11;s++)t(s,4.358,-2.13,.057,.19,4.1,9871515),s%2&&e(s,4.224,-2.13,.053,.063,3.71,16767666);let i=16634262;for(let s of[-1,1]){let c=6.6*s;t(c,.42,-6.68,.24,.84,.24,3295065),e(c,.771,-6.68,.27,.1,.27,i),t(s*Je,1.93,0,.125,3.86,.32,9150884),t(s*2.59,1.74,.02,.064,3.33,.3,6453376),t(s*2.59,1.3,-.178,.057,.78,.07,16113084),t(s*7.1,.16,-.096,9.69,.32,.19,3295065);for(let r=0;r<=3;r++){let f=s*(3+r*3);t(f,11.46,.17,.148,22.91,.23,9150884),t(f,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let s of[-1,1])t(4.57*s,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*s,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,i);for(let s=0;s<=6;s++){let c=4.8+s*2.94;t(0,c,.21,24,.112,.17,12307663),t(0,c,.788,24,.105,.128,9150884);for(let r=-5;r<=5;r++)t(r*2.28,c,.463,.058,.064,.87,12307663,.39*(r%2?-1:1))}}function vf({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let i=-4;i<=4;i++)t(i*2.566,2,27.28,2.51,4,.114,5268331),e(i*2.566,3.34,27.183,2.35,.032,.047,16764553),t(i*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let i of[-1,1]){let s=i*7.31;t(s,1.72,27.176,3.36,3.44,.124,2372669);for(let c of[-1,1])t(s+.613*c,1.306,27.064,1.2,2.612,.067,10398629),t(s+1.314*c,1.347,27.095,.158,2.694,.185,4413029),t(s+1.44*c,1.338,27.052,.061,2.676,.063,11839384),e(s+1.415*c,1.322,27.011,.032,2.644,.042,16770481);t(s,2.67,27.077,2.782,.094,.087,5794415),t(s,3.01,27.111,2.76,.514,.128,1319980),t(s-i*1.755,1.32,27.127,.157,.47,.084,1252388);for(let c=0;c<2;c++)e(s-i*1.755,1.284+c*.095,27.073,.054,.041,.025,c?11530991:15252858);for(let c of[3.403,9.557])for(let r=0;r<10;r++){let f=i*(c+r*.158);t(f,1.862,27.134,.078,3.61,.133,r%3?8938821:12032107),(r===0||r===9)&&e(f,1.89,27.046,.014,3.11,.022,15910793)}}for(let i=0;i<4;i++){let s=4.314+i*4.54;t(0,s,26.254,23.12,.592,2.117,10332070),t(0,s-.116,25.154,23.12,.167,.088,2372669),e(0,s-.224,25.148,22.37,.043,.067,16765058),t(0,s+1.319,25.187,22.991,.052,.081,2242885);for(let c=-8;c<=8;c++)t(c*1.349,s+.814,25.211,.038,1.02,.047,11322055);for(let c=-4;c<=4;c++){let r=c*2.466;t(r,s+2.28,27.08,2.381,3.883,.087,1590357),t(r+1.21,s+2.28,27.021,.082,3.89,.154,8889517),e(r,s+3.647,26.973,2.189,.059,.042,(c+i)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let i=0;i<21;i++)t(-11.4+i*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let i of[-1,1]){let s=i*(e0+.12);t(s,11.29,13.82,.18,22.58,27.64,3623252);for(let c=0;c<9;c++){let r=1.83+3*c;t(s-i*.133,2.02,r,.083,3.94,2.938,c%4?7169116:1519413),t(s-i*.207,1.928,r,.085,3.8,.043,10521442),t(s-i*.11,14,r,.063,16.6,.15,10335162),c%2===0&&(t(s-i*.24,11.27,r,.56,22.54,.74,2372669),e(s-i*.54,2.5,r,.054,3.21,.098,16766878))}for(let c=0;c<4;c++){let r=4.3+c*4.54;t(s-i*.724,r,13.87,1.64,.62,27.92,10198426),t(s-i*1.47,r+1.28,13.87,.088,.065,27.92,2372669),e(s-i*1.53,r-.08,13.87,.1,.054,27.92,16770743);for(let f=0;f<16;f++)t(s-i*1.47,r+.731,.9+f*1.73,.065,1.125,.072,7440277)}for(let c=0;c<6;c++){let r=4.7+c*4.1;e(s-i*.161,15.2,r,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let i=0;i<12;i++){let s=i*2.45;t(0,22.2,s,23.6,.17,.19,2372669),t(0,21.41,s,23.6,.15,.146,7440277);for(let c=-5;c<=5;c++)t(c*1.89,21.81,s,2.07,.106,.132,7440277,0,0,c%2?.41:-.41);i%2&&e(0,22.44,s+.88,22.6,.097,.521,14610427)}for(let i=-6;i<=6;i++)t(i*1.75,21.98,13.96,.144,.3,28,7440277);for(let[i,s,c,r]of uo){let f=c>r,l=Math.max(c,r),p=Math.min(c,r),h=(d,m,b,x,g,v,y,w=!1)=>(w?e:t)(i+(f?b:d),m,s+(f?d:b),f?v:x,g,f?x:v,y);h(0,.407,0,p*.964,.113,l*.987,2372669);for(let d of[-1,1])h(0,.202,l*.346*d,p*.803,.404,.159,2505285),h(0,.046,l*.346*d,p*.85,.09,.245,2503489),h(d*p*.389,.359,0,.028,.018,l*.916,16172663,!0),h(d*p*.458,.433,0,.041,.039,l,12301993);let u=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=p*.09*d;h(m,.494,0,p*.079,.078,l,u[(d+5)%5]),h(m,.538,0,p*.067,.012,l-.022,u[(d+7)%5]);for(let b of[-1,1])h(m,.545,b*l*.45,.013,.005,.013,2169367)}}}function yf(t,e,o,n,a){let i=t.children[0];if(!i)return Object.assign(()=>{},{view:()=>null});let{mat:s,doors:c}=Xi(i.material,e),[r,f]=Me(0,0),l=new Y,p=new Y,h=new Y,u=new Y;l.position.set(r,0,f),l.rotation.y=co,l.add(p,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-se,h.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},b=new An;b.fog=n.fog,b.children.push(...n.children.filter(T=>T.isLight));let x,g=!1,v,y=!1,w=new Set,M=new ae;function k(T,S){let j=o.getRenderTarget(),I=o.getScissorTest(),G=T.frustumCulled;o.getScissor(M);try{S?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),T.frustumCulled=!1,b.children.push(T),o.render(b,a)}finally{b.children.pop(),T.frustumCulled=G,S?o.setRenderTarget(j):(o.setScissor(M),o.setScissorTest(I))}}function*A(T,S){if(g)return;let j=[];T.traverse(I=>{I.isMesh&&!w.has(I.material)&&(w.add(I.material),j.push(I))});for(let I of j){if(g||(o.compile(I,a,b),yield"day",g))return;if(S){x??(x=new kn(1,1));let G=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(I,a,b)}finally{o.setRenderTarget(G)}yield"wet"}}if(S)for(let I of j){if(g||(k(I,!1),yield"main pixel",g)||(yield"settle",g)||(k(I,!0),yield"mirror pixel",g))return;yield"settle"}}function*P(T){yield*A(new E(i.geometry,s),T),i.material=s;let S=new de,j=new ls({color:16777215,emissive:2106669}),I=new nt;for(let[B,V,W]of[[u,"Cornices",bf],[p,"Entrance",gf],[h,"Mezzanine",vf]]){let N=xf(B,V);W(N),N.finish(S,j,I),yield V,B===u&&(yield*A(B,T),t.add(B))}let G=(B,V,W,N)=>{let F=new mt(W,N),Q=F.attributes.position;for(let it=0;it<Q.count;it++)F.attributes.uv.setXY(it,(B+Q.getX(it))/24+.5,(V+Q.getY(it))/22.8);let X=new E(F,c);X.position.set(B,V,-.122),p.add(X)};G(0,13.35,24,18.9);for(let B of[-1,1])G(B*(12+Je)*.5,1.95,12-Je,3.9);yield*Ei(p,h,o),yield"type",Fi(h),yield"leaves",Ui(h,d),Qi(h,p,d),yield"surfaces",v=Ki(l,d),yield"shoals",yield*A(l,T),x?.dispose(),w.clear(),t.add(l),t.userData.open=!0}let z;function C(T,S,j,I,G){let B=Math.hypot(T-r,S-f);if(!y){g=B<(j?318:214),z??(z=P(j));do{let V=z.next();y=V.done,t.userData.phase=V.value}while(g&&!y);y&&(z=null)}u.visible=B<(j?473:337),p.visible=y&&B<(j?310:198),h.visible=y&&B<(j?167:113),s.uniforms.openHall.value=h.visible?1:0,v&&(v.visible=h.visible),G&&h.visible&&(d.value=I)}return C.view=(T,S)=>{let j=h.visible&&tc(T);return j?(m.actor=S,m.sealed=j===2,m.sealed&&(u.visible=!1),m):null},C}var Va=4.36,bn=7.84,ec=1.07,gr=2.31,Ra=.212,oc=.124,Ga=.031,Vo=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],gn=(t,e=Va)=>Me(t0-e*Math.sin(t),$e-e*Math.cos(t));function nc(t,e){let[o,n]=lo(t,e);return Math.atan2(t0-o,$e-n)}function rc(t,e){let[o,n]=gn(t,ec*e);return{x:o,z:n,y:gr,scale:1-e*ec/bn}}function wf(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Vo[n.index]},get target(){let f=n.memory;return f.bearing+f.sway*Math.sin(f.rate*o)},get delta(){return Bt(n.angle,n.target)},get near(){return Math.abs(n.delta)<=oc},get perfect(){return Math.abs(n.delta)<=Ga},get score(){return n.points.reduce((f,l)=>f+l,0)+(n.points.length===Vo.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(f=>f===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:c,action:r,recover:s};function a(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function i(){let f=n.angle-Ra,[l,p]=gn(f),h=-Math.PI/2-m0-f,u=q(n.turn*Va/.52,-1,1)*Math.PI/2,d=h+u,m=t.resetCamera?d:t.a+q(Bt(t.a,d),-.16,.16);t.s.set([l,p,m,Math.abs(n.turn)*Va,0])}function s(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?Vo[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,a(),i())}function c(f){if(t.sim.run(0,0,!1,!0,t.x-ut(t.z),!1),n.time+=$,n.feedback=Math.max(0,n.feedback-$),n.phase==="focus"){let l=q(f.turn||0,-1,1),p=Math.abs(n.delta);n.fine=!!f.brake,l&&(t.moving=!0),t.moving&&(t.time+=$),o+=$*(n.fine?.32:1);let h=n.fine?.216:.358+.852*q((p-.12)/.255,0,1),u=(!l||n.turn*l<0?9.6:5.35)*$;n.turn+=q(l*h-n.turn,-u,u),n.angle=Bt(0,n.angle+n.turn*$),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}i()}function r(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Vo.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,a();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let l=(Math.abs(n.delta)-Ga)/(oc-Ga);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*l))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}a(),i()}function ac(){let t=new Y;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,a=14701880;L(t,0,0,0,.18,.094,.049,e,.009),L(t,0,.036,0,.181,.019,.051,o,.005),L(t,-.026,.046,0,.049,.023,.044,e,.006),L(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let l of[-1,1]){L(t,l*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let p=0;p<5;p++)L(t,l*.092,.009-.009*p,-.012,.005,.003,.034,n,.001);L(t,l*.079,-.036,.018,.018,.009,.018,a,.002)}for(let[l,p,h,u]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])at(t,new Zt(l,l,p,32),new pt({color:u,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let l=0;l<3;l++)L(t,.06,.015-.015*l,.026,.007,.008,.004,n,.001);L(t,-.009,-.003,.026,.118,.071,.009,396313,.004),L(t,-.009,-.003,.031,.109,.063,.002,St(423293)),L(t,-.009,-.017,.032,.086,.012,.002,St(742760));for(let l of[-1,1])L(t,-.009+l*.029,-.003,.033,.002,.025,.001,St(9894108)),L(t,-.009,.014*l-.003,.033,.059,.002,.001,St(9894108));let i=new nt({color:13757303});L(t,-.009,0,.034,.015,.006,.001,i),L(t,.062,.026,.027,.008,.003,.003,i),tt(t);let s=L(t,.061,.049,0,.026,.01,.023,a,.003),c=new U,r=new U,f=1;return function(p,h,u,d){if(t.visible=h.stage===9,!t.visible)return;p.body!==t.parent&&p.body.add(t);let m=h.summer,b=1-q(Math.abs(m.turn)/.86,0,1);f+=(b-f)*(1-Math.exp(-u*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;i.color.set(m.near?10682334:16100707),s.position.y=.049-.004*x;let g=.295+.306*f+(d?.004*Math.sin(h.time*3):0),v=-.359-.059*f;t.position.set(0,g,v),t.rotation.x=.13*f-.06,p.head.rotation.x+=.132*f,p.head.rotation.y*=.42;for(let y of p.sides){let w=y.s;c.set(w*.089,g-.005,v+.001),r.set(w*.53,-1,.11),Bs(y,c,r),y.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var Mf="#ffb442",kf="#5fffe4";function sc(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let a=e?Mf:kf;n.lineCap="round",n.lineJoin="round";function i(f,l=6,p=0){typeof f=="string"&&(f=new Path2D(f)),p&&(n.globalAlpha=p,n.fillStyle=a,n.fill(f)),n.shadowColor=a,n.strokeStyle=a,n.lineWidth=l*2.75,n.shadowBlur=l*3,n.globalAlpha=.24,n.stroke(f),n.shadowBlur=l,n.globalAlpha=.88,n.lineWidth=l*1.64,n.stroke(f),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=l*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(f)}function s(f,l,p,h,u){let d=new Path2D;d.arc(f,l,p,0,Math.PI*2),i(d,h,u)}function c(f,l,p){n.save(),n.translate(f,l),n.scale(p/10,p/10),i("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(i("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),i("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),i("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),i("M-235 183 Q-205 164 -176 183 T-118 183",3),c(175,-153,18),c(222,-114,8),c(-345,80,11)):(i("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),i("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),i("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),i("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),i("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),c(-240,-145,14),s(-191,-106,8,4),c(292,85,12));else if(t===1)if(e)i("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),i("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),i("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),i("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),c(-310,-122,19),c(194,170,10);else{i("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),i("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let f of[-155,153])s(f,115,36,8),s(f,115,10,5,.9);i("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),c(315,-84,19),c(289,-137,8)}else n.save(),e||n.rotate(Math.PI),i("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),i("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),i("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),i("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),s(-146,-84,8,5,1),s(-230,-129,7,4),s(-260,-166,14,4),c(206,-183,13),c(337,-68,10),n.restore();e?s(0,0,22,5):s(0,0,6,6,1);let r=new oo(o);return r.colorSpace=Ve,r.anisotropy=4,r}var Ha=696,Na=278,_a=5.02,ic=t=>360/Math.PI*Math.atan(.5*t/bn);function Tf(t,e,o,n){let a=n.width,i=n.height,s=new Uint8Array(a*i*4),c=new kn(a,i,{colorSpace:Ve,samples:2}),r=o.clone();r.aspect=a/i,r.fov=ic(_a/r.aspect),r.updateProjectionMatrix();let f=t.getRenderTarget();try{t.setRenderTarget(c),t.render(e,r)}finally{t.setRenderTarget(f)}return t.readRenderTargetPixelsAsync(c,0,0,a,i,s).then(()=>{let l=n.getContext("2d"),p=l.createImageData(a,i);for(let h=0;h<i;h++)p.data.set(s.subarray(h*a*4,(h+1)*a*4),(i-1-h)*a*4);l.putImageData(p,0,0),n.dataset.kind="print"}).finally(()=>c.dispose())}function zf(t,e,o){let n=ac(),a=new Y;a.name="Summer • glass negatives",t.add(a);let i=[],[s,c]=gn(0,0),r=new mt(3.18,1.908,20,2);function f(m){m.uniforms.tankAxis={value:new Mn(s,c)},m.vertexShader=`uniform vec2 tankAxis;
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
    `)}for(let m of[-1,1]){let b=new E(r,new nt({side:O,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=f,b.renderOrder=9+m,b.name=m>0?"Summer • amber":"Summer • sea",i.push(b),a.add(b)}let l=new Map,p=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function u(m,b,x,g,v,y){if(n(g,b,v,y),a.visible=b.stage===9,!a.visible)return;let w=b.summer,[M,k]=gn(w.phase==="review"?w.angle:nc(x.x,x.z)+Ra,bn);m.position.set(M,gr,k),m.lookAt(s,gr,c);let A=Math.max(5.23*m.aspect,p.matches?8.92:5.84);h!==A&&document.querySelector("#lens").style.setProperty("--printWidth",100*_a/A+"vw"),h=A,m.fov=ic(A/m.aspect);let P=w.target;for(let z=0;z<2;z++){let C=i[z],T=w.index*2+z;l.has(T)||l.set(T,sc(w.index,z===1)),C.material.map=l.get(T),C.material.opacity=.14+.85*q((Math.cos(w.delta)+.15)/.84,0,1);let S=rc(P,z===1?1:-1);C.position.set(S.x,S.y,S.z),C.rotation.y=co+Math.PI+P,C.scale.setScalar(S.scale)}}function d(m,b){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=Ha,x.height=Na,m.pictures.push(x);let g=o.domElement,v=2*bn*Math.tan(b.fov*Math.PI/360),y=_a/v*g.height,w=y*Na/Ha;x.getContext("2d").drawImage(g,(g.width-y)/2,(g.height-w)/2,y,w,0,0,Ha,Na),x.dataset.kind="frame",Tf(o,e,b,x).catch(()=>{})}return{frame:u,expose:d}}var vr={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var cc=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var gt=t=>document.getElementById(t),Wa=(t,e)=>{let o=gt(t);o.textContent!==e&&(o.textContent=e)};function Pf(t,e,o){let n=t.stage===9&&t.summer,a=gt("focusHUD");if(n&&!gt("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=cc,document.head.append(h)}if($0&&$0!==t.summer&&lc(),!n&&a.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),a.hidden=!n,!n){gt("stick").dataset.cue="",gt("use").classList.remove("framed");return}let i=n.phase==="review",s=n.near||i,c=n.delta>0;a.classList.toggle("review",i),a.classList.toggle("centred",s),a.classList.toggle("precise",n.perfect),gt("retake").hidden=!i,gt("use").classList.toggle("framed",s),gt("stick").dataset.cue=s?"":c?"KeyD":"KeyA";for(let[h,u]of[...gt("focusDots").children].entries())u.classList.toggle("lit",n.points.length>h),u.classList.toggle("active",h===n.index);let r=n.feedback>0&&!s,f=i?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:s?n.perfect?"은빛 초점":"초점이 맞았어요":r?c?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":c?"오른쪽으로　→":"←　왼쪽으로";Wa("focusHint",f);let l=Math.tanh(n.delta*1.45);gt("focusBar").style.setProperty("--aim",(50+l*47).toFixed(2)+"%");let p=i?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":s?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";Wa("focusCue",p),gt("lens").classList.toggle("blink",o&&i&&n.time<.19)}function Cf(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",a="#233f4a",i="#006d68",s="#ed6438";function c(b,x,g,v,y){o.fillStyle=y,o.fillRect(b,x,g,v)}function r(b,x,g,v,y=a,w=650,M=975,k="ui"){o.fillStyle=y,o.font=w+" "+v+"px "+k+", Arial, sans-serif",o.fillText(b,x,g,M)}function f(b,x,g){c(b,x,g,2,"#96a49b")}c(0,0,1080,1350,"#faf4df"),c(0,0,1080,15,i),r("심야선    /    여름 우편국",50,67,25,i,850),r("TEHERAN–RO    •    SEOUL     05",675,66,22,i,850,355,"Arial"),f(50,87,980),r("유리 속의 여름",48,167,71,n,850),r("윤해솔    ×    윤별",747,157,29,a,700,283);let l=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let x=202+b*291,g=b===1,v=g?50:746,y=x+35;o.drawImage(t.pictures[b],g?334:50,x,696,278),c(v,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),r("0"+(b+1),v+26,y+12,31,g?i:a,850),r("+"+t.points[b],v+194,y+10,25,a,700),r(Vo[b].title,v+26,y+72,35,n,840,236),f(v+26,y+94,230),l[b].forEach((w,M)=>r(w,v+26,y+143+38*M,25,a,580,233))}f(50,1090,980),r("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),r("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,i,680,697),r("심야선    /    "+t.score+"점",50,1294,28,n,800),r("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,a,650,364);let p=vr.rows.length,h=Math.floor(240/(p+8)),u=(p+8)*h,d=1030-u,m=1111;return c(d,m,u,u,"#fff"),vr.rows.forEach((b,x)=>{for(let g=0;g<p;g++)b[g]==="1"&&c(d+h*(g+4),m+h*(x+4),h,h,n)}),c(0,1339,1080,11,s),e.toDataURL("image/jpeg",.955)}function If(){let t=gt("photoSheet"),e=gt("printShot"),o=gt("photoSave");if(t.open||!gt("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),a=o.textContent,i=e.alt;t.setAttribute("aria-label","엽서 미리보기"),gt("photoClose").onclick=()=>t.close(),e.alt=gt("keepsake").alt,e.src=o.href=gt("savePrint").href,o.download=gt("savePrint").download,o.textContent="엽서 저장 ↓",gt("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=i,o.textContent=a,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var $0;function lc(){gt("keepsake").removeAttribute("src"),gt("savePrint").removeAttribute("href"),$0=null}function Bf(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(gt("summerCard").hidden=!n,n&&$0!==o){let i=Cf(o);gt("keepsake").src=i,gt("savePrint").href=i,gt("copyMission").dataset.link=vr.address,gt("viewPrint").onclick=If,$0=o}if($0&&$0!==o&&lc(),e!=="end"||o?.phase!=="done")return;gt("panel").querySelector("h2").textContent="한 정거장 더",Wa("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let a=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(i=>ms[i]).join(" · ")+"</div>":"";gt("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([i,s])=>"<span><strong>"+s+"</strong>"+i+"</span>").join("")+"</div>"+a}var bc={};Dc(bc,{actRescue:()=>qi,alleyEnding:()=>dc,alleyHUD:()=>hc,echoAction:()=>ya,echoCoach:()=>fc,echoControls:()=>pi,echoDestination:()=>ai,echoEnding:()=>xc,echoHUD:()=>mc,echoPrompt:()=>si,echoText:()=>pc,endingShot:()=>g0,instructions:()=>uc,loadSide:()=>Vi,openPaper:()=>Sa,paperAction:()=>bi,paperCoach:()=>Mi,paperControls:()=>vi,paperPrompt:()=>mi,paperRoute:()=>Le,paperText:()=>wi,rescueControls:()=>Li,rescuePrompt:()=>Do,rescueTarget:()=>xr,rescueText:()=>Di,resetRescue:()=>mr,restartEcho:()=>cr,rollCredits:()=>ci,saveSide:()=>Gi,startEcho:()=>ri,startRescue:()=>La,updateEcho:()=>ui,updatePaper:()=>yi,updateRescue:()=>ji});function qf(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return dn(e,e.truck.z+e.truck.v*.44);case"pass":return Yt+Wt[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return oe[Ue(e.primary)].lane;default:return 0}}function fc(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=qf(t),a=t.steeringAssist&&t.lane!==null?-t.lane:ut(t.z)-t.x;if(n&&Math.abs(n-a)>1.93){let i=n>a;return{code:i?"KeyD":"KeyA",msg:(i?"→ ":"← ")+(e?"한 번":"짧게 "+(i?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&pr(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function pc(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",a=n+"   ·   "+o+" / 3",i=ut(t.z)-t.x;if(e.phase==="seek"){let s=Math.round(pr(t)),c=t.z<Wt[o].open&&s<=56;return[a,Math.abs(i-Ee(e))>1.86?"발신차 뒤로 이동":s>51?"발신차 따라잡기":c?"속도 유지":"신호 수신 중",c?"수신 구간까지  "+Math.ceil(Wt[o].open-t.z)+" m":"간격  "+s+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[a,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[a,(Wt[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[a,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+oe[k0(t)].name+"  ·  "+Math.max(0,Math.round(M0-t.z))+" m"]:e.phase==="bonus"?[n,oe[Ue(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(Z0-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(fr-t.z))+" m"]}var Qe=t=>document.getElementById(t),S0=(t,e)=>{Qe(t).textContent!==e&&(Qe(t).textContent=e)};function uc(t,e){let o=t.rescue;if(be(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let i=n.direction>0?"D":"A";return{code:"Key"+i,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+i)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||Do(t)==="같이 탑승")||o.phase==="trail"&&Tt(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+Do(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function hc(t,e){let o=t.stage===6?t.rescue:null;Qe("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let a=o.next,i=be(o);if(Qe("turnPanel").classList.toggle("onFoot",!i),i){let s=a?a.enter-o.u:1/0,c=s<=55&&!o.locked&&!o.manual;S0("turnLead",o.leg?"귀환":"수색"),S0("turnStatus",o.safe+" / 7"),Qe("turnRange").hidden=!c,Qe("turnPanel").classList.toggle("confirmed",o.locked),c&&(Qe("turnNeedle").style.left=q((55-s)*100/55,.5,99.5)+"%"),S0("turnName",o.locked?"방향 입력 완료":a?(a.direction===1?"↱  ":"↰  ")+X0(a.direction)+"  "+Math.max(0,Math.round(s))+" m":o.leg?"219번 정류장":"달빛 사진관")}else S0("turnLead","보리"),S0("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),Qe("turnRange").hidden=!0,S0("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function dc(t){let e=t.rescue;Qe("panel").querySelector("h2").textContent="마지막 승객",S0("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),S0("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(a=>a>=8).map(a=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][a-8]);Qe("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([a,i])=>"<span><strong>"+i+"</strong>"+a+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var ue=t=>document.getElementById(t),Fa=(t,e)=>{ue(t).textContent!==e&&(ue(t).textContent=e)};function mc(t){let e=t.echo,o=t.stage===7;if(ue("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,a=n==="ready",i=n==="pass",r=n==="route"?k0(t):n==="bonus"?Ue(e.primary):null,f=Wt[e.index],l=n==="seek"&&Math.abs(Ee(e)-Yt)>2.15,p=a?"접속 가능":i?f.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?l?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";ue("echoHUD").dataset.tone=r||(a||i?"active":n),Fa("echoLabel",p),ue("echoLabel").hidden=!!r,ue("echoValue").hidden=!!r,ue("echoOptions").hidden=!r,r&&(ue("echoStation").classList.toggle("marked",r==="station"),ue("echoShuttle").classList.toggle("marked",r==="shuttle"));let h=i?1-e.readTime/7.5:l?Math.min(1,e.tracking/1.325):a?1:e.cached||e.hold;ue("echoProgress").hidden=!!r||n==="return"||n==="home",ue("echoFill").style.width=100*h+"%",Fa("echoValue",i?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let u=0;u<3;u++)ue("packets").children[u].classList.toggle("read",u<e.index)}function xc(t,e,o){let n=t.echo,a=n.primary==="station";ue("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":a?"한 층의 불빛":"막차는 간다",Fa("story","유령 주파수  ·  "+oe[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let s=(a?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([l,p])=>'<div class="quote"><span class="portrait" data-face="'+Ir[l].tile+'"></span><div><b>'+Ir[l].name+"</b><p>"+p+"</p></div></div>").join(""),c=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",r='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+c+"</p></div></div>",f=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);ue("outcome").innerHTML=s+r+f+e}var gc=["ok.1dy.24a.2tg.3w8.4nm.590.5zi.6ku.78a~ABcikgPBc6kgQBeSkgQBgikgQBjykgfBsakgfB4CkgfCGqkggCYakgbCpSkgjDA6kg_Dr6kg-EWSkg-FAikg_FrikgtGKSkeIGPqoaJGVyxWQGgjGXNGpTSaPGzjadTHAbff-HqzhhLHyTcmMH6bOrUIIC3nUIVqrjXIlamhnJACkgMJIKfnMJQSRrTJdR6nUJq5ujXJ6hohnKVJng-K_hmgbLR5ngJLYBpcOLhh2VNLqSHXMLyaTaOL76bcPMGKgeVMUajf_M_akgUNMakgKNS6nbNNbi0VTNoTMYMNwbVbNN5TbdmOTLhg-O9jhg_PojhgsQGjhiJQMrcmJQSzSrIQYLFvLQfiuyKQmSYwIQrqKtMQzx6oNQ8pxkYRNBphnRnpng-SR5mg_S85mglTWBmgZTl5mgaT0xmgJT55pbNUBZ1UPUKCIVMUQyUZOUYaccQUgigeVUqSjfbU1SkgjVBKkgTVHKkgLVKyhqHVNabvJVQyQyRVXh8tNVdByoNVjBskSVsBohSV2BngdWHpmgZWYZmgIWdxodIWjRtYJWpR4VVW3aRZMW_qZcNXIaeeXXYKifnXyykg_Ydykg-ZICkg_ZzCkg-adakgxa-6kgObIapaNbRK4VUberPZNbnbYcQbybde-ccbhgZcsDhgMczbdmNc7zOuNdES0yPdOSTvNdXB_qPdhRylTduRqi_eZRmg-fDpmg_fuhmgMf2xraNf_h5VTgMSQZTgZKcdYgpiifmhDikg_huikgLh2CkgLh9ioaOiG64VOiQbJYMiYjUbYiozdemjCzhg_jtzhgOj3TelNkALQrSkMa6oRkX6ukeksamhKkzSilMk7aWrLlC6HqNlLx5nOlVRwkPlfhqiUltJniKlz5hoLl7ZTrUmJA8nWmYAvjYmoYrhmnCYpg_ntYpg-oXopgUolQpeLosowYNo1JBSSo_xkNNpHB8QNpN6NVJpSyYSKpYapPSpi7GVMpqDSZNpyTacQp87efVqLThg_q2LhghrMzigdrgjjgLroDihLrvjemOr5DNrOsCi8oNsLSxlYsbqoins2SkgbtIykgKtPqikKtWaboPtgiIqOtp55nNtyxxkQt9priUuLRoh-u1pmg-vf5mg_wK5mgmwk5mhYw1Rkg","nq.1d4.23i.2ss.3ve.4my.58e.5yw.6k6.77m~ABcikgPBdCkgQBeqkgQBhakgQBlKkgPBpqkgPBvCkgQB1ikgQB9CkgeCNCkggCgqkg-DKqkg_D1qkg-Ef6kg-FKKkg_F1KkgLF8qleIGCCpaOGLa5VPGVjLYOGfDWbYGvbefnHJ7hguHpThhIHuzelIH0LWqSIAa_pMIIi0mOISKsjSIeanhaIwKkgKI3CilNI_yVrNJIqEqNJRh3mNJaZvkQJlRqiUJy5oh-KdJmg-LHhmgNLQZngMLYhraNLhR6VNLqCKXMLyKVaYMCagemMcSjg_NGqkgKNM6leINSCpZNNai4VQNlTMYPNvbXcYN_zefmOZrhg-PEDhg_Pu7hgaQArhgLQILelMQQTRsNQZC5xQQjyWwNQsiBqPQ2pzlSRC5riXRSpohoRt5mg-SYRmg_TDJmgiTZ5mgcTqpmgNTx5mgLT4BqZOUAJ6TNUHiLWLUNqVZMUUCbbNUaqgdTUjiifTUrijgcU1ykgiVAykgIVDSkhIVF6hpHVIicvJVMCRyPVR5_uPVYRyoYVkJpiTVupngTV6BmguWYpnfIWeJqbIWjhxWRWu6HXNW3yUaPXB6cdSXOKhf-X4akg_Yjakg-ZNykg-Z4Ckg-aiSkgma8SkgGbASleJbGaqZKbNK1VPbXTIXNbgDUbPbqTbdTb3LffmcQ7hgYcgThgOcojhgFcrjhjMcyzZpMc6bHwMdCKtzIdHibxNdQSFrNdZB2nQdkBtjUdxpph_ecpmg-fG5mgzfppmgLfxJpbPf7R5VVgJaSZNgSSacOgbyfeXgrajfnhGCkg-hwSkgNh5KoaNiB63VSiODMYSiaTZcYiqjffmjEjhg4jqrhgHjvjgjJj1raoLj9DNrUkKq2nWkZqqjWkoqmhKkviimNk4SUrSlEh9oVlSxukbllRohOluxhnMl25TrUmEg8nOmOAykQmZAti-nDQpg_nuQpg-oYgpgPoioqdMoqw0WIov4_SJo1ZQOSo_p0OJpEiCSKpJ6OVJpOyZSLpU6sPNpcrCULpjTPYLpqTXbNpy7demqMzhg_q3zhghrOTigdriDjgNrq7fmNrzrQrSr_66oSsMKtkYscimhns3KkgVtFakgLtM6hlOtWaTqQthKAoNtqB1lNtyxujkuLZng-u1pmg-vf5mg_wK5mgmwkxmhYw1Jkg","o4.1di.23y.2t6.3w0.4ni.58w.5ze.6ke.77s~ABcikgPBdCkgQBeakgQBg6kgQBkSkgPBoakgQBtqkgfB6KkgeCJSkggCcKkg-DF6kg_Dw6kg-EbKkg-FFikg_FwikgYGA6kgJGHCmcOGQi0VPGajHXMGirSaOGsLadlHFbgg-HvzhgMH37cmMIADOrTINC4nTIZ6sjSImSnhaI4CkgJI-KikJJESbpKJLCOrLJSiApKJZZ3mOJi5vjSJvJph-KZhmg-LD5mgMLMBmgMLUJraOLdp7VNLmaLXMLuiWbYL-6gemMYyjg_NDakgWNRKkgKNXSnbNNfi0VRNq7KYMNzDUbNN77adlOVLgg-O_bhg_PqbhgZP7jhgLQDDelNQL7PsNQUi3yQQfSUvNQoCAqPQyRylSQ-hriXRORohoRphmg-ST5mg_S-5mgkTXJmgaTnZmgcT25mgJT7xobNUDB0UMUJyEUNURCRYOUYabbQUgageUUpqjfcU0ykgiVASkgXVHakgKVKqhpHVNKcvIVQSSyPVWKAvNVbp0pNVhptlSVqxohSV05ngbWFpmgjWdRnfLWkxsZLWsJ5VUW5qRZVXH6ddXXXqifnXySkg_YdSkg-ZHqkg-Zx6kg-acSkg2bBKkgJbHSmcIbMqsYIbSC1VVbgLOZMboTXcNbxLceYcBjgfmcbLhgdctLhgKczLflMc6rUsMdCa_xJdISqzJdOSXwMdWaDrOdf51mSdsJsiXd75ohoeXRng-fBhmgxfjBmgNfr5raNf0p5VVgCySZNgLqacQgWige-hAykg_hrykfLhzSpaMh7a3VTiILNZUiVzadYimLffmjADhg_jrDhgNjz7hiJj6LcmOkDrMrNkMa8oNkVSxlQkgSqiUkt6mhIkzakkJk5icpKlASPrMlIaApLlP52mXlfpriIllBnmIlqhfqHlvRVsLl2xGqMl-46nOmIgykSmUwsh-m_Apg_nqApg-oUYpgXokApgLorYtbNo0A7UPo9JWOkpRieNMpY63RHpdbDUIpibMXLppzWbNpyjcdmqMjhg_q3bhghrODigdrhzjhMrqDdnMryDPrTr-64nTsL6sjYscSmhns26kgStDKkgMtLagmOtU6RqSthB8nNtpxzlNtyptjkuLRng-u1hmg-vf5mg_wK5mgmwk5mhYw1Rkg"];var wc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",vc=Ie[Ie.length-1].z,Mc=250,yr=10800,jf=3600*60;function kc(t){return t.map(e=>(e.tick*2+ +e.miss).toString(36)).join(".")}function Qa(t){if(typeof t!="string"||t.length>52||!/^[a-z0-9.]+$/.test(t))return null;let e=t.split(".");if(e.length!==Ie.length)return null;let o=0,n=0,a=[];for(let i=0;i<e.length;i++){let s=parseInt(e[i],36),c=Math.floor(s/2),r=!!(s%2),f=Ie[i].z-(i?Ie[i-1].z:74);if(!Number.isSafeInteger(s)||s.toString(36)!==e[i]||c-o<Math.floor(f*.88)||c>jf)return null;n+=r?300:0,a.push({tick:c,miss:r,total:c+n}),o=c}return a}function Oa(t){return[t.x,t.z,Bt(Math.PI,t.a)]}function Ro(t){return wc[t&63]}function Ua(t,e){let o="",n=0;function a(c){let[r,f,l]=t[c],p=Math.round(f*10),h=Math.round((r-ut(f))*16)+256,u=Math.round(Bt(me(f),l)*70)+32;return!Number.isFinite(p+h+u)||p<0||p>=32768||h<0||h>=512||u<0||u>=64||c-n>63?!1:(o+=Ro(c-n)+Ro(p>>9)+Ro(p>>3)+Ro(p<<3|h>>6)+Ro(h)+Ro(u),n=c,o.length<=6*Mc)}let i=t.length-1;if(!a(0))return"";let s=[i];for(;s.length;){let c=s.pop(),r=c-n,f=e,l=-1,[p,h,u]=t[n],[d,m,b]=t[c];if(r>63){let x=Math.ceil(r/63);l=n+Math.round(r*Math.floor(x/2)/x)}else for(let x=n+1;x<c;x++){let g=(x-n)/r,[v,y,w]=t[x],M=Math.max(Math.abs(v-p-g*(d-p))/.1,Math.abs(y-h-g*(m-h))/.34,Math.abs(w-u-g*(b-u))/.024);M>f&&(f=M,l=x)}if(l>=0)s.push(c,l);else if(!a(c))return""}return o}function Tc(t){return!t||t.length<2||t.length>yr+1?"":Ua(t,1)||Ua(t,1.6)||Ua(t,2.2)}function Ea(t,e){return(e.z-t.z)/(e.t-t.t)}function Ya(t,e){if(!e||typeof t!="string"||t.length>Mc*6||t.length<12||t.length%6||!/^[\w-]+$/.test(t))return null;let o=[],n=0,a,i=s=>wc.indexOf(t[s]);for(let s=0;s<t.length;s+=6){let c=i(s),r=((i(s+1)<<9)+(i(s+2)<<3)+(i(s+3)>>3))/10,f=(((i(s+3)&7)<<6)+i(s+4)-256)/16,l=ut(r)+f,p=me(r)+(i(s+5)-32)/70;if(n+=c,a){if(!c||n>yr||r<50||r>vc+1.5||r<a.z||f>-.3||Math.hypot(l-a.x,r-a.z)>c*1.14+.16)return null}else if(c||r!==74||Math.abs(f+5.75)>.1)return null;a={x:l,z:r,a:p,t:n,v:0},o.push(a)}if(n!==e.at(-1).tick||Math.abs(a.z-vc)>1.2)return null;for(let s=1;s<o.length-1;s++){let c=Ea(o[s-1],o[s]),r=Ea(o[s],o[s+1]);c>0&&r>0&&(o[s].v=2*c*r/(c+r))}a.v=Ea(o.at(-2),a);for(let[s,c]of e.entries()){let r=Ka(o,c.tick);if(!r||Math.abs(r.z-Ie[s].z)>3.5)return null}return o}function yc(t,e,o,n,a,i){let s=e-t,c=((1-a)*(o-s)+a*(s-n))*a*(1-a);return t+s*a+Math.max(-i,Math.min(i,c))}function Ka(t,e){if(!t||!Number.isFinite(e)||e<0||e>t.at(-1).t)return null;let o=0,n=t.length-1;for(;n-o>1;){let l=o+n>>1;t[l].t>e?n=l:o=l}let a=t[o],i=t[n],s=i.t-a.t,c=(e-a.t)/s,r=yc(a.z,i.z,a.v*s,i.v*s,c,.19);return{x:yc(a.x,i.x,-Math.tan(a.a)*a.v*s,-Math.tan(i.a)*i.v*s,c,.064),z:r,a:Math.PI+a.a+(i.a-a.a)*c}}var zc=t=>"nightline-pace-1-"+t,Oe=t=>(t/60).toFixed(2);function Za(t,e,o,n){if(!o)return"";let a=new URL(t),i=e.vehicleId,s=new URLSearchParams({mission:"pace",ride:as[i],paint:e.paint[i]});return e.lighting===2&&e.precip===3&&s.set("weather","shower"),e.lighting===1&&e.precip===1&&s.set("weather","sunset"),n&&s.set("lite","1"),a.search=s.toString(),a.hash="lap="+o,a.href}function wr(t,e="friend"){if(typeof t!="string"||t.length>1560)return null;let[o,n,a]=t.split("~"),i=Qa(o);if(!i||a!==void 0)return null;let s=n?Ya(n,i):null;return{key:s?t:o,kind:e,splits:i,frames:s,total:i.at(-1).total}}function Xa(t,e){try{return wr(e.getItem(zc(t)),"best")}catch{return null}}function Ja(t){return/^#lap=[\w.~-]+$/.test(t)&&t.length<=1565?wr(t.slice(5)):null}function Sc(t,e,o,n){if(!e)throw Error("Missing pace line");t.startTrial(!1);let a=t.vehicleId,i=[],s=[Oa(t)],c=o||e,r=Xa(a,n);return t.pace={car:a,rival:c,prior:r,splits:i,line:e,delta:null,lastTick:0,hide:!1,label:c.kind==="friend"?"친구":c.kind==="best"?"나":"별",toggle(l){this.rival.frames?(this.hide=!this.hide,l.notify(this.hide?"기록차 꺼짐":"기록차 켜짐 · 충돌 없음")):l.notify("목표 "+Oe(this.rival.total)+"초")},words(l){let p=this.delta,h=c.kind==="best"?"내 기록":this.label+"의 기록",u=(l.time+l.penalties).toFixed(1)+"초";return[l.gate+1+" / 10　·　삼성역",p===null?h+" "+Oe(c.total)+"초":p===0?"같은 기록":Oe(Math.abs(p))+"초 "+(p<0?"앞섬":"뒤짐"),l.moving?"합계 "+u+"　벌점 +"+l.penalties:"출발하면 측정  ·  누락 +5초"]},sample(l){!s||!l.moving||(s.length>yr||l.mission.recoveryCount||l.vehicleId!==a?s=null:s.push(Oa(l)))},stamp(l,p){let h=Math.round(l.time*60),u=h+l.penalties*60,d=i.length;i.push({tick:h,miss:p,total:u}),this.delta=u-c.splits[d].total,this.lastTick=h},finish(l){let p=kc(i),h=Qa(p),u=i.at(-1).total,d=l.vehicleId===a&&!l.mission.recoveryCount;if(this.won=u<c.total,this.record=d&&(!r||u<r.total),this.booked=!1,this.saved=!1,this.key="",h&&l.vehicleId===a){let m=Tc(s),b=Ya(m,h);if(this.key=p+(b?"~"+m:""),this.hasTrail=!!b,this.record)try{n.setItem(zc(a),this.key),this.saved=!0}catch{}}s=null,d&&u<e.total&&l.hits===Ie.length&&!l.mission.collisions&&(this.booked=!0,l.reward(24,!0))}}}var Ac={getItem(t){return localStorage.getItem(t)},setItem(t,e){localStorage.setItem(t,e)}};function Df(t,e="line",o=""){let n=wr(gc[t.vehicleId],"line"),a=e==="again"&&t.pace?.car===t.vehicleId?t.pace.rival:e==="best"?Xa(t.vehicleId,Ac):e==="link"?Ja(o):null;return Sc(t,n,a,Ac)}function Gf(t,e,o){let n=t.cabin,a=[];n.updateWorldMatrix(!0,!0);let i=new At().copy(n.matrixWorld).invert(),s=(l,p)=>{let h=new rt;for(let u of["position","normal"])h.setAttribute(u,l.attributes[u]);l.index&&h.setIndex(l.index),a.push({geometry:h,matrix:p})};n.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.normal||l.isSkinnedMesh||l.isInstancedMesh)return;let p=l.material;p!==t.paint&&!(p.transparent&&p.opacity>.12&&!p.map&&!p.isMeshBasicMaterial)||s(l.geometry,new At().multiplyMatrices(i,l.matrixWorld))});let c=_o[e];for(let l of[c.front,c.back]){let{radius:p,width:h}=ys(c,l),u=l>0?c.rearTrack:c.frontTrack,d=new Zt(p,p,h,28).rotateZ(Math.PI/2);for(let m of[-1,1])s(d,new At().makeTranslation(m*u,p,l))}let r=As(a),f=new E(r,o);return f.name="Eastbound recording",f.renderOrder=7,f}function Vf(){return new Dt({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`
    varying vec3 v,p,n;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      v=-mv.xyz; n=normalMatrix*normal; p=position;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 v,p,n;
    uniform float fade;
    void main(){
      float rim=pow(1.-abs(dot(normalize(v),normalize(n))),2.);
      float q=p.y*10.0;
      float stripes=(1.-smoothstep(.026,.072,abs(fract(q)-.5)))*(1.-smoothstep(.09,.4,fwidth(q)));
      float lamp=smoothstep(1.72,2.15,p.z)*(1.-smoothstep(.021,.05,abs(p.y-.67)));
      vec3 ice=mix(vec3(.035,.54,.91),vec3(.72,1.,1.),min(1.,rim*1.25+stripes*.52+lamp*.8));
      gl_FragColor=vec4(ice,fade*(.25+.59*rim+.17*stripes+.32*lamp));
    }`})}function $a(t,e){let o=document.createElement("canvas");o.width=t,o.height=e;let n=new oo(o);return n.colorSpace=Ve,{ctx:o.getContext("2d"),texture:n}}function ts(t,e,o,n,a,i,s,c=!1){let r=new E(new mt(o,n),new nt({map:e,depthWrite:!1,transparent:!0,side:O}));return r.position.set(a,i,s),r.rotation.y=Math.PI,c&&(r.rotation.x=-Math.PI/2),t.add(r),r}function Rf(){let t=new Y;t.name="219 · timed gate";let{ctx:e,texture:o}=$a(768,144),n=ts(t,o,7.96,1.49,0,5.1,0),a=$a(512,256),i=a.ctx,s=i.createLinearGradient(0,0,0,256);s.addColorStop(0,"#c7ff58a8"),s.addColorStop(.56,"#bfff671e"),s.addColorStop(1,"#bfff6700"),i.fillStyle=s,i.fillRect(0,0,512,256),i.fillStyle="#edffae",i.fillRect(0,2,512,8),i.fillRect(0,16,512,3);for(let h=0;h<3;h++)i.strokeStyle="rgba(222,255,157,"+(1-h*.28)+")",i.lineWidth=8,i.beginPath(),i.moveTo(160,80+h*70),i.lineTo(256,38+h*70),i.lineTo(352,80+h*70),i.stroke();ts(t,a.texture,7.18,5.2,0,.039,-2.58,!0);let c=$a(128,512),r=c.ctx,f=r.createLinearGradient(0,0,128,0);for(let[h,u]of[[0,0],[.25,.17],[.4,.54],[.5,.98],[.6,.54],[.75,.17],[1,0]])f.addColorStop(h,"rgba(192,255,75,"+u+")");r.fillStyle=f,r.fillRect(0,0,128,512);for(let h of[-1,1])ts(t,c.texture,1.16,5,h*3.6,2.5,-.012);let l=-1;function p(h){if(h===l)return;l=h;let u=h===Ie.length-1;e.clearRect(0,0,768,144),e.fillStyle=u?"#ffdb55":"#d5ff57",e.beginPath(),e.roundRect(4,9,760,128,38),e.fill(),e.fillStyle="#12182a",e.beginPath(),e.roundRect(12,17,744,112,32),e.fill(),e.textAlign="center",e.textBaseline="middle",e.fillStyle=u?"#ffdb55":"#d5ff57",e.font="900 italic 91px Arial",e.fillText(u?"FINISH":"0"+(h+1),384,79);for(let d of[-1,1]){if(e.save(),e.translate(384,0),e.scale(d,1),u)for(let m=0;m<5;m++)for(let b=0;b<4;b++)(m+b)%2===0&&e.fillRect(205+m*25,23+b*25,25,25);else{e.beginPath(),e.roundRect(128,68,107,9,4),e.fill();for(let m of[258,303])e.beginPath(),e.moveTo(m,28),e.lineTo(m+26,28),e.lineTo(m+1,73),e.lineTo(m+26,118),e.lineTo(m,118),e.lineTo(m-25,73),e.fill()}e.restore()}n.material.map.needsUpdate=!0}return{gate:t,reset:p}}function Hf(t,e){let o=Vf(),n=[],{gate:a,reset:i}=Rf();e.add(a);let s;return function(r,f,l,p){s&&(s.visible=!1);let h=r.stage===5&&r.pace;if(a.visible=!!h,!h||(i(r.gate),h.hide))return;let u=h.rival.frames,d=Ka(u,l);if(!d)return;let m=Math.hypot(d.x-r.x,d.z-r.z);m<2.6||m>132||d.z<r.z-22||(s=n[r.vehicleId],s||(s=n[r.vehicleId]=Gf(f,r.vehicleId,o),t.add(s)),s.visible=!0,o.uniforms.fade.value=q((m-2.6)/4,0,1)*q((132-m)/33,0,1)*(p?.78:1),s.position.set(d.x,.028,d.z),s.rotation.y=-d.a)}}var Pc=`#paceStrip {
  display: flex;
  gap: 3px;
  margin-top: 9px;
  width: 100%;
  max-width: 212px;
}
#paceStrip i {
  height: 4px;
  background: #9ab6c951;
  flex: 1;
  border-radius: 2px;
}
#paceStrip i.pending {
  background: white;
}
#paceStrip i.ok {
  background: var(--accent);
}
#paceStrip i.miss {
  background: #ff9b63;
}
.pacing #mission {
  background: linear-gradient(90deg, #0c1228e8, #0b183acc 70%, #0b183a6e);
  padding-right: 17px;
}
.pacing #goal,
.pacing #sub {
  font-variant-numeric: tabular-nums;
}
.pacing #sub {
  color: #f4fbff;
}
#panel.paceEnd {
  max-height: 94dvh;
}
#panel.paceEnd #story {
  font-weight: 600;
}
#panel .paceCard {
  background: linear-gradient(128deg, #203649 0%, #1d2a3c 57%, #172137 100%);
  border: 1px solid #455063;
  border-radius: 18px;
  padding: 17px 15px 11px;
  margin: 12px 0 10px;
  font-variant-numeric: tabular-nums;
}
.raceHead {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 6px;
}
.raceHead div:last-child {
  text-align: right;
}
.raceHead span {
  font-size: 13px;
  font-weight: 650;
  color: #c8d9e7;
}
.raceHead b {
  display: block;
  letter-spacing: -0.04em;
  font-weight: 820;
  font-size: 32px;
  margin-top: 3px;
}
.raceHead div:last-child b {
  font-size: 23px;
}
.raceHead .ahead {
  color: var(--accent);
}
.raceHead .behind {
  color: #ffb582;
}
.paceGates {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 5px;
  margin: 16px 0 13px;
}
#panel .paceGates button {
  border-radius: 8px;
  padding: 0;
  height: 43px;
  width: 100%;
  min-width: 0;
  font-size: 15px;
  color: #fff;
  background: #354966;
  border: 0;
  border-bottom: 4px solid #b3c7e8;
}
#panel .paceGates .early {
  background: #305255;
  border-color: #b9fa78;
}
#panel .paceGates .failed {
  background: #604342;
  border-color: #ffb782;
}
#panel .paceGates button[aria-pressed='true'] {
  outline: 2px solid white;
  outline-offset: 2px;
}
.paceDetail {
  font-weight: 760;
  font-size: 15px;
  color: #f4faff;
  text-align: center;
}
#panel #outcome .paceTotal,
#panel #outcome .paceNote {
  word-break: keep-all;
  font-size: 12px;
  font-weight: 540;
  color: #bbccdb;
  line-height: 1.45;
  margin: 6px 0 0;
  text-align: center;
}
#panel #outcome .paceTip {
  font-size: 14px;
  margin: 8px 0 10px;
  color: var(--ice);
}
.paceAgain {
  display: flex;
  gap: 8px;
}
#panel .paceAgain button,
#panel #paceShare {
  font-size: 15px;
  min-height: 46px;
  font-weight: 730;
  padding: 9px 5px;
}
.paceAgain button {
  flex: 1;
}
#panel #paceShare {
  background: var(--accent);
  color: #091526;
  width: 100%;
  margin-top: 8px;
}
#panel.paceEnd #outcome {
  margin-bottom: 17px;
}
@media (max-width: 580px), (max-height: 520px) {
  .pacing #mission {
    min-width: 154px;
    padding: 8px 11px;
  }
  .pacing #chapter {
    letter-spacing: 0.6px;
  }
  .pacing #goal {
    font-size: 16px;
  }
  .pacing #sub {
    display: block;
    font-size: 11px;
    margin-top: 2px;
  }
  #paceStrip {
    margin-top: 6px;
    width: 128px;
    gap: 2px;
  }
  #paceStrip i {
    height: 3px;
  }
  #panel .paceCard {
    padding: 12px 10px 9px;
  }
  .raceHead span {
    font-size: 11px;
  }
  .raceHead b {
    font-size: 23px;
  }
  .raceHead div:last-child b {
    font-size: 17px;
  }
  .paceGates {
    gap: 4px;
    margin: 13px 0;
  }
  #panel .paceGates button {
    height: 40px;
    font-size: 13px;
    border-radius: 6px;
  }
  .paceDetail {
    font-size: 13px;
  }
  #panel #outcome .paceTotal {
    font-size: 11px;
  }
  #panel .paceAgain button,
  #panel #paceShare {
    font-size: 14px;
  }
}
@media (max-width: 380px) {
  .pacing #goal {
    font-size: 14px;
  }
  .pacing #mission {
    min-width: 138px;
    padding: 7px 9px;
  }
  #paceStrip {
    width: 115px;
  }
  .raceHead span {
    font-size: 10px;
  }
  .raceHead div:last-child b {
    font-size: 16px;
  }
  .paceGates {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 7px;
  }
  .paceDetail {
    font-size: 12px;
  }
}
@media (max-height: 530px) and (min-width: 600px) {
  .pacing #sub {
    display: none;
  }
  #paceStrip {
    width: 115px;
    margin-top: 4px;
  }
  #panel.paceEnd #outcome {
    grid-row: 2/11;
  }
  #panel.paceEnd .paceCard {
    padding: 7px 10px;
  }
  #panel.paceEnd #outcome .paceNote {
    font-size: 11px;
  }
  #panel.paceEnd .paceGates {
    margin: 9px 0;
  }
  #panel .paceGates button {
    height: 33px;
  }
  #panel .paceAgain button,
  #panel #paceShare {
    min-height: 36px;
  }
}

#paceIntro {
  display: flex;
  align-items: center;
  gap: 12px;
  position: absolute;
  top: calc(var(--edge) + 195px + env(safe-area-inset-top));
  left: var(--edge);
  background: #10192eed;
  border: 1px solid #8cacdc52;
  padding: 12px 16px;
  border-radius: 16px;
  max-width: min(322px, 90vw);
  word-break: keep-all;
}
#paceIntro b {
  font-size: 13px;
  font-weight: 800;
  color: var(--ice);
}
#paceIntro p {
  margin: 4px 0 0;
  font-weight: 650;
  font-size: 15px;
  line-height: 1.52;
}
#paceIntro .portrait {
  height: 45px;
  width: 45px;
  flex: 0 0 45px;
}
@media (max-width: 720px) and (orientation: portrait) {
  #paceIntro {
    top: calc(var(--edge) + 148px + env(safe-area-inset-top));
    font-size: 12px;
    max-width: min(88vw, 340px);
    padding: 8px 11px;
    gap: 7px;
    border-radius: 11px;
  }
  #paceIntro .portrait {
    width: 35px;
    height: 35px;
    flex-basis: 35px;
  }
  #paceIntro p {
    margin-top: 1px;
    font-size: 13px;
  }
  #paceIntro b {
    font-size: 11px;
  }
}
@media (max-width: 520px) and (orientation: portrait) {
  .paceGates {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 7px;
  }
}
@media (max-height: 590px) and (orientation: landscape) {
  #paceIntro {
    top: auto;
    bottom: calc(10px + env(safe-area-inset-bottom));
    left: 50%;
    transform: translateX(-50%);
    padding: 6px 11px;
    border-radius: 10px;
    max-width: 290px;
  }
  #paceIntro p {
    font-size: 12px;
    margin-top: 2px;
  }
  #paceIntro b {
    font-size: 11px;
  }
  #paceIntro .portrait {
    width: 32px;
    height: 32px;
    flex-basis: 32px;
  }
  #panel.ending.paceEnd {
    padding: 9px 15px;
    max-height: 96dvh;
  }
  #panel.ending.paceEnd #settings {
    display: block;
  }
  #panel.ending.paceEnd #outcome {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    align-items: start;
    gap: 4px 14px;
    margin: 8px 0 12px;
  }
  #panel.ending.paceEnd #story {
    margin: 0;
    line-height: 1.4;
    font-size: 13px;
  }
  #panel.ending.paceEnd .paceCard {
    grid-column: 1;
    grid-row: 1;
    margin: 0;
  }
  #panel.ending.paceEnd .paceActions {
    grid-column: 2;
    grid-row: 1/4;
    align-self: center;
  }
  #panel.ending.paceEnd .paceAgain {
    display: grid;
    gap: 5px;
  }
  #panel.ending.paceEnd .paceAgain button,
  #panel.ending.paceEnd #paceShare {
    min-height: 38px;
    margin: 0;
    font-size: 13px;
  }
  #panel.ending.paceEnd #paceShare {
    margin-top: 6px;
  }
  #panel.ending.paceEnd #outcome .paceTip,
  #panel.ending.paceEnd #outcome .reward {
    grid-column: 1;
    margin: 1px 0;
    font-size: 12px;
  }
}
@media (max-height: 410px) and (orientation: landscape) {
  #paceIntro {
    display: none;
  }
  #panel.ending.paceEnd .raceHead b {
    font-size: 21px;
  }
  #panel.ending.paceEnd .raceHead div:last-child b {
    font-size: 16px;
  }
  #panel.ending.paceEnd .raceHead span {
    font-size: 10px;
  }
  #panel.ending.paceEnd .paceGates {
    gap: 3px;
  }
  #panel.ending.paceEnd .paceGates button {
    height: 35px;
    font-size: 12px;
  }
  #panel.ending.paceEnd .paceGates button[aria-pressed='true'] {
    outline-offset: 1px;
  }
  #panel.ending.paceEnd .paceDetail {
    font-size: 12px;
  }
  #panel.ending.paceEnd #outcome .paceNote {
    font-size: 11px;
  }
}

@media (max-height: 410px) and (orientation: landscape) and (min-width: 700px) {
  #paceIntro {
    display: flex;
    width: 230px;
    max-width: calc(100vw - 470px);
    gap: 6px;
    padding: 5px 7px;
  }
  #paceIntro p {
    font-size: 11px;
    line-height: 1.3;
  }
  #paceIntro .portrait {
    height: 28px;
    width: 28px;
    flex-basis: 28px;
  }
}

.shareTrace {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-size: 14px;
  min-height: 38px;
  cursor: pointer;
  user-select: none;
  color: #f3f8ff;
  line-height: 1.25;
}
.shareTrace input {
  margin: 0;
  width: 18px;
  height: 18px;
  accent-color: var(--accent);
}
#panel #outcome .shareTrace + .paceNote {
  margin-top: -3px;
}
@media (max-height: 410px) and (orientation: landscape) {
  .shareTrace {
    font-size: 12px;
    min-height: 32px;
  }
  .shareTrace input {
    width: 16px;
    height: 16px;
  }
}
`;var to=t=>document.getElementById(t),Ho=(t,e)=>{t.textContent!==e&&(t.textContent=e)},vn,je,Ic,l0,Bc,qc,Mr=0;function Lc(){if(je)return;let t=document.createElement("style");t.textContent=Pc,document.head.append(t),je=document.createElement("div"),je.id="paceStrip",je.setAttribute("aria-hidden","true"),Ic=Array.from({length:10},()=>je.appendChild(document.createElement("i"))),to("mission").append(je),l0=Mt(to("hud"),"aside"),l0.id="paceIntro",l0.setAttribute("role","status");let e=Mt(l0,"span","portrait");e.dataset.face="1";let o=Mt(l0,"div");Bc=Mt(o,"b"),qc=Mt(o,"p")}function _f(t){if(!t.pace&&!je)return;let e=t.stage===5&&t.pace;if(e&&!je&&Lc(),!!je){if(!e){vn&&(vn=null,je.hidden=l0.hidden=!0,document.body.classList.remove("pacing"));return}if(l0.hidden!==t.moving&&(l0.hidden=t.moving),!(e===vn&&Mr===t.gate)){if(je.hidden=!1,document.body.classList.add("pacing"),e!==vn){let o=e.rival.kind==="line",n=e.rival.kind==="friend";l0.querySelector("span").hidden=!o,Ho(Bc,o?"윤별　·　야간 연습":n?"친구의 도전":"내 최고 기록에 도전"),Ho(qc,o?"언니, 파란 차가 내 기록이야. 삼성역에서 만나!":e.rival.frames?"파란 차와 함께 연두색 문 열 개를 지나세요.":"게이트마다 두 기록의 차이를 알려 드려요.")}vn=e,Mr=t.gate,Ic.forEach((o,n)=>o.className=n>Mr?"":n===Mr?"pending":e.splits[n].miss?"miss":"ok")}}}function Mt(t,e,o,n){let a=document.createElement(e);return n!==void 0&&(a.textContent=n),o&&(a.className=o),t.append(a),a}function es(t,e,o,n){let a=Mt(t,"button",null,o);return a.id=e,a.type="button",a.onclick=n,a}var Cc=t=>t===0?"동점":Oe(Math.abs(t))+"초 "+(t<0?"앞섬":"뒤짐");function Wf(t,e,{begin:o,copy:n,cancelCopy:a,address:i,lite:s}){let c=t.pace,r=to("panel"),f=!!(c&&t.trialResult&&e==="end");if(r.classList.toggle("paceEnd",f),!c||(e==="pause"&&t.stage===5&&Ho(to("story"),"역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. "+(c.rival.frames?"파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. ":"친구가 보낸 구간 시간을 기준으로 비교합니다. ")+"차를 교체하면 새 기록을 시작합니다."),!f))return;to("shareGame").hidden=!0,Lc();let l=c.rival,p=c.splits.at(-1).total,h=l.kind==="best"?"내 최고 기록":c.label+"의 기록",u=c.record&&c.saved;Ho(r.querySelector("h2"),u&&c.prior?"최고 기록 경신":"삼성역 도착");let d=p===l.total?"같은 시간에 도착했어요":p<l.total?"조금 빠른 걸? 다음엔 운전도 부탁할게.":t.hits<10?"문을 놓치지 마. 하나에 오 초야!":t.mission.collisions?"부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.":t.mission.boosts?"한 번 더 달릴까? 가로등 켜지는 길을 따라와.":"길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!";Ho(to("story"),l.kind==="line"?"윤별　“"+d+"”":h+"과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.");let m=to("outcome"),b=m.querySelector(".reward");m.replaceChildren();let x=Mt(m,"section","paceCard"),g=Mt(x,"div","raceHead"),v=Mt(g,"div");Mt(v,"span","",t.vehicle.name+"　·　"+t.hits+" / 10 성공"),Mt(v,"b","",Oe(p)+"초");let y=Mt(g,"div");Mt(y,"span","",h+"  "+Oe(l.total)+"초"),Mt(y,"b",p<=l.total?"ahead":"behind",Cc(p-l.total));let w=Mt(x,"div","paceGates");w.setAttribute("role","group"),w.setAttribute("aria-label","구간별 기록");let M=Mt(x,"div","paceDetail"),k=z=>{let C=c.splits[z],T=C.total-l.splits[z].total;Ho(M,z+1+"번 "+(C.miss?"누락 +5초":"통과")+"　"+Oe(C.total)+"초　·　"+Cc(T));for(let[S,j]of[...w.children].entries())j.setAttribute("aria-pressed",String(S===z))};for(let[z,C]of c.splits.entries()){let T=Mt(w,"button",C.miss?"failed":C.total<=l.splits[z].total?"early":"late",z+1);T.setAttribute("aria-label",z+1+"번 "+(C.miss?"게이트 누락":"게이트 통과")),T.onclick=()=>k(z)}if(k(9),Mt(x,"p","paceTotal","주행 "+Oe(p-t.penalties*60)+"초 + 벌점 "+t.penalties+"초　·　충돌 "+t.mission.collisions+"회"),b)m.append(b);else if(!c.booked){let z=t.mission.collisions?"충돌 없이 완주하기":t.mission.recoveryCount?"도로 복귀 없이 완주하기":t.hits<10?"빠진 게이트 채우기":Oe(c.line.total)+"초 안에 들어오기";Mt(m,"p","paceTip","빛보다 한 발　·　"+z)}let A=Mt(m,"div","paceActions"),P=Mt(A,"div","paceAgain");if(es(P,"paceRetry","다시 달리기",()=>o("again")),(u||c.prior)&&es(P,"paceBest","내 기록과 대결",()=>o("best")),c.key){let z=Za(i,t,c.key,s),C=Za(i,t,c.key.split("~",1)[0],s),T=z,S=es(A,"paceShare","도전 링크 복사",()=>n(T,S));if(S.setAttribute("aria-live","polite"),c.hasTrail){let j=Mt(A,"label","shareTrace"),I=Mt(j,"input");I.type="checkbox",I.id="shareTrace",I.checked=!0,Mt(j,"span",null,"게임 속 주행 경로 포함");let G=Mt(A,"p","paceNote","차와 구간 시간도 함께 보내요.");I.onchange=()=>{a(),T=I.checked?z:C,S.textContent=I.checked?"도전 링크 복사":"짧은 링크 복사",G.textContent=I.checked?"차와 구간 시간도 함께 보내요.":"차와 구간 시간만 보내요."}}else Mt(A,"p","paceNote","차와 구간 시간만 공유해요.")}c.record&&!c.saved&&Mt(m,"p","paceNote","기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.")}export{tf as alleyDecor,j2 as callCamera,q2 as callHUD,S2 as createGarage,ra as createHead,ml as drivingSuit,U2 as echoScene,ir as equipWheel,nf as hallMap,Fl as lineMotion,Df as openPace,wf as openSummer,_f as paceHud,Wf as pacePanel,Hf as paceScene,R2 as paperCamera,V2 as paperScene,L2 as poseLastCall,Ja as readChallenge,f2 as runner,zl as seatedAscent,yf as steelScene,bc as stories,Pf as summerHUD,Bf as summerPanel,zf as summerScene};
