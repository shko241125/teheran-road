import{A as k0,B as i1,C as wr,D as jo,E as Mr,G as c1,a as Ns,b as io,c as Os,e as H0,f as he,g as co,h as gn,i as Dt,j as Xs,k as Qs,l as dt,n as mt,o as r1,x as s1,y as a1}from"./chunk-5G7CFPQZ.js";import{B as Js,C as t1,D as n0,E as L0,F as z0,G as q,H,I as d0,J as e1,N as Mn,O as t0,g as j0,h as lo,i as wt,j as Mt,k as Ys,l as wn,m as qo,n as Kt,o as $t,p as Zs,q as Ks,t as $s}from"./chunk-4X4M6NZJ.js";import{A as ao,B as o1,C as gr,K as n1,b as dr,c as yt,d as Y0,o as br,p as Us}from"./chunk-F6H5VIEV.js";import"./chunk-54Y3D2OD.js";import{a as yr}from"./chunk-23PWMNO2.js";import{j as Z,n as x0,o as jt,u as U0}from"./chunk-RDQVKA6J.js";import{N as kn,O as xt,P as kt,i as Je,j as to,x as mr}from"./chunk-YVPOBL6S.js";import{A as rt,Aa as ro,Ba as vn,C as hn,Ca as so,F as q0,Ga as xr,H as dn,Ia as ue,Ja as yn,K as Ze,L as ze,M as M0,N as Ke,P as r0,Q as mn,Qa as vr,R as R0,Sa as D0,T as Fs,Ta as fo,U as $e,V as p0,W as X,X as Rs,Y as W,Z as s0,_ as xn,a as b0,aa as O,ba as Hs,ca as ht,d as ln,e as fn,ea as Vs,f as se,fa as E0,g as Ot,ga as Ws,i as ae,ia as Y,j as ur,ja as le,l as At,la as _s,m as pn,ma as bn,na as fe,o as ie,p as un,pa as eo,q as U,qa as gt,ra as oo,s as Ls,sa as st,t as nt,ta as Xt,u as hr,ua as Qt,v as ce,va as no,wa as Yt,xa as Zt,y as Gs,ya as pe,za as Es}from"./chunk-FQHHF6NC.js";import{a as Oi,d as Nt,e as pr,f as Ds,h as J,i as I}from"./chunk-ESC5ABED.js";function kr(t,e){let o=new Float32Array(t.length);for(let n=0;n<e.length;n+=3){let s=3*e[n],i=3*e[n+1],a=3*e[n+2],l=t[a]-t[i],r=t[a+1]-t[i+1],c=t[a+2]-t[i+2],f=t[s]-t[i],p=t[s+1]-t[i+1],h=t[s+2]-t[i+2],u=r*h-c*p,d=c*f-l*h,m=l*p-r*f;o[s]+=u,o[s+1]+=d,o[s+2]+=m,o[i]+=u,o[i+1]+=d,o[i+2]+=m,o[a]+=u,o[a+1]+=d,o[a+2]+=m}for(let n=0;n<o.length;n+=3){let s=o[n],i=o[n+1],a=o[n+2],l=1/(Math.sqrt(s*s+i*i+a*a)||1);o[n]=s*l,o[n+1]=i*l,o[n+2]=a*l}return o}function po(t){t.setAttribute("normal",new R0(kr(t.attributes.position.array,t.index.array),3))}var{sin:Xi,cos:Qi,PI:Tr}=Math,m0=(t,e)=>Math.sign(t)*Math.abs(t)**e,l1=t=>Math.max(0,Math.min(1,t)),P0=t=>{let e=l1(t);return e*e*(3-2*e)};function V0(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let s=t[n],i=t[n+1],a=t[Math.max(0,n-1)],l=t[Math.min(o,n+2)],r=i[0]-s[0],c=l1((e-s[0])/r),f=c*c*(3-2*c),p=[];for(let h=1;h<s.length;h++){let u=(i[h]-a[h])/(i[0]-a[0]),d=(l[h]-s[h])/(l[0]-s[0]);p.push(s[h]+(i[h]-s[h])*f+r*c*(1-c)*((1-c)*u-c*d))}return p}var zr=new Map;function Yi(t){return zr.has(t)||zr.set(t,new M0(t)),zr.get(t)}var Do;function Se(){return Do||(Do=new p0({vertexColors:!0,shininess:22,specular:2368298,side:X}),Do.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},Do)}function G0(t=1){let e=[],o=[],n=[],s=[],i=[];function a(f,p){let[h,u,d,m=1]=f;e.push(h*t*.001,u*.001,d*.001);let b=Yi(p);o.push(b.r*m,b.g*m,b.b*m)}function l(f,p,h,u,{flip:d=!1,loop:m=!1}={}){let b=d!==t<0;i.push({vertex:e.length/3,offset:n.length,n:f,m:p,reverse:b});for(let x=0;x<=p;x++){let v=x/p,y=e.length/3;for(let g=0;g<=f;g++){let w=g/f,M=h(w,v,g,x),k=e.length/3;if(a(M,typeof u=="function"?u(w,v,M):u),g&&x){let P=k-f-2,A=P+1,S=k-1;b?n.push(P,S,k,k,A,P):n.push(P,A,k,k,S,P)}}m&&s.push([y,y+f])}}function r(f,p,h,u=16,d=5,m=1){let b=new ce(f.map(y=>new U(...y))),x=b.computeFrenetFrames(u,!1),v=b.getSpacedPoints(u);l(d,u,(y,g,w,M)=>{let k=v[M],P=x.normals[M],A=x.binormals[M],S=typeof p=="function"?p(g):p,C=S*Qi(2*Tr*y),T=S*Xi(2*Tr*y)*m;return[k.x+C*P.x+T*A.x,k.y+C*P.y+T*A.y,k.z+C*P.z+T*A.z,.92+.08*Math.cos(2*Tr*y)]},h,{loop:!0})}function c(){let f=new s0;f.setAttribute("position",new W(e,3)),f.setAttribute("color",new W(o,3)),f.sheets=i,f.setIndex(n),po(f);let p=f.attributes.normal,h=new U,u=new U;for(let[d,m]of s)h.fromBufferAttribute(p,d).add(u.fromBufferAttribute(p,m)).normalize(),p.setXYZ(d,h.x,h.y,h.z),p.setXYZ(m,h.x,h.y,h.z);return f}return{grid:l,cord:r,finish:c,get count(){return e.length/3}}}function Jt(t,e,o){let n=new O(e,Se());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:Lt,cos:uo,PI:de,abs:Y2,exp:f1}=Math,Zi=2237233,ho=1382178,Ki=11824193,$i=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function Ji(t,e){let{grid:o,cord:n,finish:s}=G0(t),i=e&&t<0,a=i?.743:e?.889:1,l=i?99:e?123:142,r=i?163:e?171:141,c=i?13:e?5:-5;function f(u,d,m=0){let[b,x,v]=V0($i,d),y=m0(uo(u),.613),g=m0(Lt(u),.733),w=1.7*uo(g*10.91-d*4.44)+1.32*Lt(d*11.26+g*9.73),M=2.91*f1(-(((d-.29)/.08)**2)),k=r+d*l+g*(2.37+2.54*d),P=c+g*(b*a+1.19*Lt(d*17.16+g*8.17))-3.76*g*f1(-((y/.32)**2));return[v+16-.00283*P*P+y*(x+m+w-M)-d*3.19,-k,P,.765+.15*y+.066*w-.124*M]}o(40,22,(u,d)=>f(u*de*2,d),(u,d)=>d<.109||d>.9?ho:e?3749440:3224131,{loop:!0});for(let u of[0,1])o(40,5,(d,m)=>{let[b,x,v]=f(d*2*de,u),y=m*.986;return[b+(59-b)*y,x-(u?2:-2)*Lt(m*de),v+(c-v)*y]},Zi,{loop:!0,flip:!u});function p(u,d,m=0){let b=1.39*u*(1-.14*d**8),x=.016+d*(.345-.095*u*u)+.03*uo(1.7*b),v=f(b,x,3.2+4.9*x+m);return v[1]+=6.89*(1-d),v[3]=.858+.13*Lt(d*de)+.079*uo(4.1*b),v}o(26,11,(u,d)=>p(2*u-1,d),(u,d)=>d>.92?ho:3947339);let h=(u,d)=>Array.from({length:u+1},(m,b)=>d(b/u));for(let u of[.786,.966])n(h(19,d=>p(d*1.945-.972,u,.48)),u<.9?.66:1.26,u<.9?7758934:ho,27,5);for(let u of[-1,1])n(h(13,d=>f((.93+.046*Lt(d*de))*u,.313+.632*d,1.39)),1.32,ho,19,5),n(h(13,d=>f(.853*u,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(u,d)=>{let m=p((u-.5)*.286,d*.747+.446,3.23+Lt(de*d)*2.11);return m[0]+=d**4*5,m},(u,d)=>d>.63&&d<.8?e?Ki:9733749:ho);for(let u of[-1,1]){let[d,m,b]=p(u*.483,.557,1.025);o(12,7,(x,v)=>{let y=2*de*x,g=de*(v*.963+.018);return[d+1.896*uo(g),m+4.64*uo(y)*Lt(g),b+4.64*Lt(y)*Lt(g)]},(x,v)=>v>.288&&v<.46?6445147:ho,{loop:!0,flip:!0})}return s()}var Sr=new Map;function Tn(t,e,o=!1){let n=e*(o?2:1);Sr.has(n)||Sr.set(n,Ji(e,o)),Jt(t,Sr.get(n),"Canvas pouch")}function Gt(t,e,o,n){let s=new Ot;return s.position.set(e,o,n),t.add(s),s}function Lo(t,e,o,n,s,i=.061,a=1,l=null){let r=e.geometry,c=r.attributes.position,f=new Uint16Array(c.count*4),p=new Float32Array(c.count*4);for(let m=0;m<c.count;m++){let b=Math.max(.024,i-.367*c.getZ(m)*a),x=(n.position.y-c.getY(m))/b,v=P0(.5+x*.5);if(l){let y=1-.68*P0(.5+c.getZ(m)/.115),g=y*(1-P0(Math.abs(x))),w=y*P0(x)+(1-y)*v;p[4*m]=Math.max(0,1-w-g),p[4*m+1]=w,p[4*m+2]=g,f[4*m+2]=p[4*m+2]?2:0}else p[4*m]=1-v,p[4*m+1]=v;f[4*m+1]=p[4*m+1]?1:0}r.setAttribute("skinIndex",new $e(f,4)),r.setAttribute("skinWeight",new W(p,4)),r.translate(o.position.x,o.position.y,o.position.z);let h=[o.position,o.position.clone().add(n.position)].map(m=>new q0().makeTranslation(-m.x,-m.y,-m.z)),u=[o,n];l&&(u.push(l),h.push(h[1].clone()));let d=new se(r,e.material);return d.name=s,d.bind(new ae(u,h),new q0),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:Ar,sin:Ae,PI:Pe}=Math,tc;function ec(){let{grid:t,cord:e,finish:o}=G0();function n(i,a,l=0){let r=Math.max(0,1-i*i-a*a);return[i*(59+6*a),76*a+2,-52-26*r+30*i*i-6*a-l]}let s=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[i,a]of s.entries())t(48,a.length-1,(l,r,c,f)=>{let p=l*2*Pe,[h,u]=a[f],d=h*m0(Ar(p),.87),m=h*m0(Ae(p),.87),b=n(d,m,u);return b[3]=.8+.28*Ae(Pe*r)+.064*Ar(26*d)*Ae(18*m),f||(b[2]-=i?0:14),b},(l,r)=>i===0?r<.47?2500398:1645089:r<.62?4211530:r<.89?2632499:1184799,{loop:!0});for(let[i,a,l]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let r=Array.from({length:41},(c,f)=>n(i*m0(Ar(Pe*f/20),.87),i*m0(Ae(Pe*f/20),.87),a));e(r,.998,l,66,5)}for(let i=-2;i<=2;i++){let a=(r,c,f)=>{let p=(r-.5)*(1.23-.106*i*i),h=i*.215-.063+.218*p*p+c;return n(p,h,10.91+(1-p*p)*f)};t(26,10,(r,c)=>a(r,(c-.5)*.157,6.872*Ae(Pe*c)**1.06*Math.max(0,Ae(Pe*r))**.51),(r,c)=>c>.79?2697776:5066578,{flip:!0});let l=Array.from({length:13},(r,c)=>a(c/12,.099,1.48));e(l,r=>.411+.83*Ae(Pe*r),1710884,16,5)}for(let i of[-1,1])e([n(.036*i,.559,12.2),n(.18*i,.589,12.2)],1.59,15106882,5);return o()}function p1(t){Jt(t,tc??(tc=ec()),"Ascent • impact pad")}function zn(t,e,o,n,s){let i=new Gs(new ImageData(new Uint8ClampedArray([...o,255]),1,1));i.colorSpace=le,i.anisotropy=n,i.needsUpdate=!0;let a=0,l=!1,r=!1,c;async function f(h,u){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=h;try{await d.decode()}catch{u===2&&a<2&&!t.startsWith("data:")&&(window.addEventListener("online",p),r||(r=!0,c=setTimeout(p,3e3)));return}finally{u===2&&(l=!1)}a>=u||(a=u,i.dispose(),i.image=d,i.needsUpdate=!0,performance.mark(s+(u===1?"-small":"-full")),a===2&&(clearTimeout(c),window.removeEventListener("online",p)))}function p(){l||a===2||(clearTimeout(c),l=!0,f(t,2))}return f(e,1),p(),i}var u1="data:image/webp;base64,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";var{sin:at,cos:Sn,PI:te,abs:Pr,exp:nc}=Math,Be=1185054,Ce=1843245,h1=3159881,An=4671569,Cr=13529404,rc=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],sc;function ac(){let{grid:t,cord:e,finish:o}=G0(),n=(l,r)=>Array.from({length:l+1},(c,f)=>r(f/l)),s=l=>nc(-l*l),i=(l,r,c=0)=>{let[f,p,h]=V0(rc,r),u=m0(at(l),.696),d=m0(Sn(l),.678),b=(s((r-151)/17)+s((r-244)/24)+.76*s((r-51)/33))*(1.82*at(13.1*l+.32*r)+1.13*at(19*l-.196*r))+.92*Sn(7.9*l+.162*r);return[u*(f+c+b),156-r+1.52*at(7*l+.041*r)*Pr(u),h+d*(p+c+b),.887+.093*b+.114*d]};t(64,58,(l,r)=>i(te*2*l,r*306),(l,r)=>r<.04||r>.931?Ce:Pr(at(2*te*l))>.87?2632764:3290182,{loop:!0,flip:!0});for(let l of[0,306])t(56,5,(r,c)=>{let[f,p,h]=i(2*te*r,l);return[f*(1-.998*c),p+(l?-1:1)*at(te*c),h+(36-h)*c]},Ce,{loop:!0,flip:!l});function a(l,r,c=0){let f=l*2-1,p=2*r-1,h=1-.211*Pr(p)**3.91;return[f*96*h,122-r*246-7.9*f*f+3.29*at(f*te),111+8.7*(1-f*f)-2.9*p**4-12.92*f**4+c,.92+.061*Sn(11*f+r*7.31)]}t(38,42,(l,r)=>a(l,r),(l,r)=>l<.052||l>.948||r<.062||r>.934?Ce:2632504,{flip:!0});for(let l of[0,1]){let r=.02+.036*l,c=[...n(36,f=>a(r+(1-2*r)*f,r,1)),...n(35,f=>a(1-r,r+(1-2*r)*(f+.02)/1.02,1)),...n(26,f=>a(1-r-(1-2*r)*(f+.02)/1.02,1-r,1)),...n(35,f=>a(r,1-r-(1-2*r)*(f+.02)/1.02,1))];e(c,l?1.03:3.04,l?An:Be,139,6)}for(let l of[-1,1]){let r=function(u,d,m=0){let b=l*(1.151+.772*(1-u)**10+.205*u**8+.087*at(u*5.3)+m);return i(b,10+282*u,d)};for(let u of[-.043,.043])e(n(31,d=>r(d,2.2,u)),2.87,Be,61,7);e(n(32,u=>r(u,2.91)),1.94,6906730,61);let c=l<0?.195:.289,[f,p,h]=r(c,4.38);e([[f,p+7,h],[f+4*l,p+1,h+4],[f,p-8,h+2]],3.25,An,8,6),e([[f,p+2,h+5],[f+8*l,p-15,h+6],[f+9*l,p-30,h],[f+5*l,p-27,h],[f+2*l,p-8,h+5]],1.57,Cr,17,5);for(let u of[138,249]){let d=(m,b)=>i(l*(.646+1.83*m),u+b*25.4-5.1*at(4.63*m),5.75);t(29,7,d,(m,b)=>b<.2||b>.8?Be:Ce,{flip:l>0});for(let m of[.116,.86])e(n(19,b=>d(b,m)),.713,An,28,4);for(let m of[0,.99])e(n(7,b=>i(l*(.73+b*.289),u+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,b=>i(l*m,u+25.5*b-3,9)),2.37,6444891,7);e(n(6,m=>i(l*.911,u+25.53*m-3,9.26)),1.81,Cr,8)}t(18,21,(u,d)=>{let m=l*(1.506+.541*(u-.5));return i(m,171+d*91,5.31+6.13*at(d*te))},(u,d)=>d<.08?Be:d<.16?11186357:d<.198?Cr:Ce,{flip:l>0})}for(let[l,r,c]of[[65,71,43],[-54,78,38]])t(48,8,(f,p)=>{let h=2*te*f,u=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(p*8)];return[r*u*m0(Sn(h),.415),l+c*u*m0(at(h),.403),122.63+(p>.55?3.23*at((p-.55)*11):0)-52*Math.max(0,p-.75)*2]},(f,p)=>p<.581?Ce:p<.724?An:Be,{loop:!0,flip:!0});return o()}function d1(t){Jt(t,sc??(sc=ac()),"219 • field receiver")}function m1(t,e){let{grid:o,cord:n,finish:s}=G0();for(let a of[-1,1]){let l=[];for(let f=0;f<=8;f++){let p=f/4-1,h=(d,m,b)=>[d*a,m,b],u=(d,m,b,x)=>e(d,(m+p*b)*a,x).map(v=>v*1e3);l.push([h(93,158+p*13,138),h(135,141+p*12,83),h(157,128+p*12,49),h(168,127+p*13,5),h(161,134+p*13,-35),h(147+p*4,153+p*11,-60),u(441,88,7,.011),u(415,85,7,.012),u(391,84,8,.011),u(360,85,9,.013),u(328,89,11,.014),u(308,81,12,.014),u(284,78,12,.014),u(258,78,14,.013),u(243,76,12,.014),h(103+p*19,472-p*6,-27),h(102+p*19,481-p*5,4),h(102+p*18,471-p*5,41),h(101+p*17,453-p*4,66),h(89+p*18,415,92),h(76+p*16,395,119),h(68+p*15,371,142)])}let r=l.map(f=>f.map((p,h)=>[h,...p])),c=(f,p)=>V0(r[f],p*(r[f].length-1));o(8,72,(f,p,h)=>[...c(h,p),.76+.218*at(f*te)],f=>f<.14||f>.86?Ce:h1,{flip:a>0});for(let f of[0,8,2,6])n(Array.from({length:49},(p,h)=>c(f,h/48)),f===0||f===8?1.78:.621,f===0||f===8?Be:6707019,62,4)}let i=(a,l)=>e(285+11*l+1.58*at(a*te),-83+a*166,.024).map(r=>r*1e3);o(41,6,i,(a,l)=>l<.18||l>.82?Be:h1);for(let a of[.12,.88])n(Array.from({length:28},(l,r)=>i(r/27,a)),.872,5524296,36,4);Jt(t,s(),"219 • padded straps")}var{sin:$0,cos:Go,PI:it,exp:ic,abs:af}=Math,Ie=t=>ic(-t*t),Pn=1381922,cc=2368563;var Cn=3618630,x1=2697010,b1=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],lc=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],fc=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function pc(t){let e=G0(t),{grid:o,cord:n}=e,s=[],i=[[0,0,0]],a=[-1],l=(x,v,y,g=0)=>{let w=i.length;return i.push([x*t,v,y]),a.push(g),w},r=(x,v,y=0)=>{let[g,w,M]=V0(lc,v),k=Go(x),P=$0(x),A=2.77*Ie((v-57)/23)*Math.max(0,-P);return[m0(k,.81)*(g+y)+.85*$0(v*.066),-v,M+m0(P,.87)*(w+A+y)]};o(32,34,(x,v)=>{let y=2*it*x,g=-33+136*v;return[...r(y,g,.37*$0(g*.65+1.83*y)),.817+.17*Math.max(0,Go(y))]},(x,v)=>v<.41?Pn:cc,{loop:!0}),o(36,10,(x,v)=>r(x*it*2,-20+31*v+5*$0(x*2*it),2.1+1.46*$0(v*it)),(x,v)=>v<.18||v>.82?Cn:Pn,{loop:!0}),o(14,7,(x,v)=>{let y=(x-.5)*1.57;return r(y,-14+19*v+5*$0(y),4.25+1.93*$0(v*it)*$0(x*it))},Cn);for(let x of[0,6.4])n(Array.from({length:8},(v,y)=>r(-.38+.12*y,x-11+.37*y,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(y,g)=>{let w=Math.abs(y-.5)*2,M=33+10*w**2+(b1[x][0]-28-15*w**2)*g,k=(x-1.5)*.479+(y-.5)*(.289+.193*g)*(.578+.42*$0(it*g)),P=5.13*Ie((g-.72)/.273)+2.31*g;return[...r(k,M,.53+P*$0(it*y)**.77*$0(it*g)**.52),.767+.231*$0(it*y)]},x%2?3552322:3158334);let v=Array.from({length:9},(y,g)=>r((x-1.5)*.477-.169-.046*$0(g*it/8),32+g*6.1,1.07));n(v,.74,x%2?6443329:1316641,11,4)}let c=e.count;for(let[x,[v,y,g,w,M,k]]of b1.entries()){let P=l(0,-v,k);l(0,-v-y,k,P),l(0,-v-y-g,k,P+1);let A=y+g+w,S=e.count,C=(T,z,D=0)=>{let j=M*(1.036-.197*z+.065*Ie((z-.44)/.082)+.071*Ie((z-.76)/.086)),G=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,z)-.854)/.146)**2)),B=j*G+D;return[Go(T)*B,-v-A*z,k+$0(T)*B*.944+(x-1.5)*1.68*z]};o(14,22,(T,z)=>{let D=.048*Go(z*79)*Ie((z-.45)/.109),j=C(it*2*T,z,D*6),G=.95-.17*Ie((z-.45)/.041)-.16*Ie((z-.762)/.041)+D;return[...j,G]},(T,z)=>z>.835?Pn:Math.cos(T*2*it)>-.07?x1:1776677,{loop:!0});for(let T of[-1,1])n(Array.from({length:10},(z,D)=>C(T*1.234,.018+D*.101,.09)),.49,Cn,14,4);s.push([S,e.count,P])}let f=l(-10,-48,-23);l(-23,-72,-40,f),l(-28,-99,-48,f+1);let p=e.count,h=(x,v,y=0)=>{let g=34+v*85,[w,M,k]=V0(fc,g);return[w+(k+y)*Go(x),-g,M+(k+y)*$0(x)]};o(19,26,(x,v)=>h(2*it*x,v),(x,v)=>v>.682?Pn:x1,{loop:!0}),n(Array.from({length:11},(x,v)=>h(-1.33,v*.087,.1)),.65,Cn,16,5),s.push([p,e.count,f]);let u=e.finish(),d=u.attributes.position,m=new Uint16Array(d.count*4),b=new Float32Array(d.count*4);for(let x=0;x<c;x++)b[x*4]=1;for(let[x,v,y]of s)for(let g=x;g<v;g++){let w=d.getY(g)*1e3,M=0;for(;M<2&&w<(i[y+M][1]+i[y+M+1][1])*.5;)M++;let k=y+M,P=P0(.5+(i[k][1]-w)/(M?13:21)),A=g*4;m[A]=P<1?a[k]:k,m[A+1]=P>0&&P<1?k:0,b[A]=P===1?1:1-P,b[A+1]=P===1?0:P}return u.setAttribute("skinIndex",new $e(m,4)),u.setAttribute("skinWeight",new W(b,4)),{geometry:u,parents:a,joint:i}}var Br=new Map;function Bn(t,e){Br.has(e)||Br.set(e,pc(e));let{geometry:o,parents:n,joint:s}=Br.get(e),i=s.map(()=>new Ot),a=[];for(let r=0;r<i.length;r++){let c=i[r],f=n[r];c.name=(e<0?"Left":"Right")+" glove "+r,c.position.fromArray(s[r]).multiplyScalar(.001),a.push(new q0().makeTranslation(-c.position.x,-c.position.y,-c.position.z)),r&&c.position.sub(new U().fromArray(s[f]).multiplyScalar(.001)),(r?i[f]:t).add(c)}let l=new se(o,Se());l.name=e<0?"Left glove":"Right glove",l.userData.keep=!0,l.frustumCulled=!1,l.bind(new ae(i,a),new q0),t.add(l),t.userData.grip=(r,c=r,f=0)=>{for(let p=0;p<4;p++){let h=1+p*3,u=p?r+(p-1)*f:c;i[h].rotation.set((1.5-p)*.036*(1-u),0,-e*(.046+(.85+p*.064)*u)),i[h+1].rotation.z=-e*(.054+1.28*u),i[h+2].rotation.z=-e*(.026+.875*u)}i[13].rotation.set(-.23*r,.27*e*r,-e*.096),i[14].rotation.set(-.416*r,0,.122*e*r),i[15].rotation.x=-.194*r},t.userData.grip(.267)}var uc=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],hc=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function Ir(t,e,o,n,s){let i=V0(t?hc:uc,e),a=n?-s:s;return i[(n?0:2)+(a>0?1:0)]+a*o*i[4]}var{abs:uf,sin:J0,cos:bt,PI:A0,exp:Dr}=Math,v1=1316386,y1=2301736,dc=3354683,g1=4736338,mc=4405568,w1=12348983,xc=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],bc=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function k1(t,e,o,n=0){let[s,i,a]=V0(t,e),l=J0(o),r=bt(o),c=m0(l,.843),f=m0(r,.787),p=(a-i)*.5-f*((a+i)*.5+n),h=P0((-e-12)/41),u=.103*Dr(-(((p+18)/39)**2))*(1-.7*l),d=s*(1+h*(.095*r-.06-u))+n,m=c*d-8*h*P0((-p-104)/78)+2.1*h*r,b=h*(8.2*P0((-p-149)/49)+2.3*P0((p-41)/30));return[m,e+b,p]}var Ft=(t,e,o=0)=>k1(xc,t,e,o),qr=(t,e,o=0)=>k1(bc,t,e,o),M1=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*A0/e));function vc(t=1){let{grid:e,cord:o,finish:n}=G0(t);e(52,50,(r,c)=>{let f=-78+177*c,p=r*2*A0,h=.77*bt(f*.321+.37*J0(p*7))*Dr(-(((f-16)/32)**2));return[...Ft(f,p,h),.92+.066*J0(4*p+f*.051)+h*.054]},(r,c)=>c<.42?y1:dc,{loop:!0}),e(54,16,(r,c)=>qr(-92+25*c,2*A0*r),v1,{loop:!0}),e(54,5,(r,c)=>qr(-84+8*c,2*A0*r,1.21),g1,{loop:!0}),e(54,2,(r,c)=>{let[f,p,h]=qr(-92,2*A0*r);return[f*(1-.997*c),p,-62+(h+62)*(1-.997*c),.73]},v1,{loop:!0}),e(56,12,(r,c)=>{let f=r*A0*2,p=P0((bt(f)-.31)/.61),h=P0((-bt(f)-.19)/.69),d=-74+(-58+17.9*p+31.9*h+74)*c;return[...Ft(d,f,1.9+2.1*J0(c*A0)),.83+.16*J0(A0*c)]},2368817,{loop:!0}),o(M1(r=>Ft(-58+17.9*P0((bt(r)-.31)/.61)+31.9*P0((-bt(r)-.19)/.69),r,2.24)),1.08,g1,64),e(50,15,(r,c)=>{let f=r*2*A0,p=52+c*43+6*bt(f),h=2.2+4.1*J0(A0*c)-5.8*P0((c-.84)/.16);return[...Ft(p,f,h),.83+.17*J0(c*A0)]},(r,c)=>c>.88?y1:3157817,{loop:!0}),e(52,5,(r,c)=>Ft(95+6*bt(2*A0*r)-16*c,2*A0*r,-3.5-12*c),1447456,{loop:!0}),o(M1(r=>Ft(54+6*bt(r),r,3)),1.26,1710115,49);let s=(r,c,f=0)=>Ft(r,c,2.7+3.94*Dr(-((c/.319)**2))+f);e(16,32,(r,c)=>s(-37+131*c,(r-.5)*.98),2434100);let i=[65,44,23,4,-12,-25,-34],a=[.635,.63,.625,.583,.543,.502,.459];for(let r of[-1,1]){let c=f=>r*(.412+.132*f);e(11,32,(f,p)=>{let h=-38+105*p,u=c(p)+r*(.51+.136*Math.sin(A0*p))*f;return s(h,u,1.95+.59*J0(A0*f))},mc);for(let f of[.048,.44]){let p=Array.from({length:17},(h,u)=>s(-37.4+104*u/16,c(u/16)+r*f,2.29));o(p,.73,f>.3?8218712:1513253,22,4)}for(let[f,p]of i.entries()){let h=r*a[f],u=(g,w,M)=>g.map((k,P)=>(k-w[P])/M),d=u(s(p+.2,h,3),s(p-.2,h,3),.4),m=u(s(p,h+.006,3),s(p,h-.006,3),.012),b=Math.hypot(...d),x=d.reduce((g,w,M)=>g+w*m[M],0)/b,v=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(g,w)=>{let M=A0*2*g,k=2.3+2.17*w,P=k*bt(M)/v;return s(p+(k*J0(M)-x*P)/b,h+P,3+J0(w*A0)*.981)},f<2?w1:8746339,{loop:!0}),f===i.length-1){r===1&&o(Array.from({length:12},(g,w)=>s(p,h*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let y=Array.from({length:11},(g,w)=>{let M=w/10,k=J0(M*A0),P=p*(1-M)+i[f+1]*M,A=h*(1-M)-r*a[f+1]*M;return s(P,A,4.73+k*(r===1?4.95:1.63))});o(y,1.87,f===0?9327670:5589330,13,6)}}e(8,23,(r,c)=>Ft(-32+117*c,A0+(r-.5)*.362,4.8+1.07*bt((r-.5)*A0)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,w1,18,7,1.43);for(let r of[-1,1]){for(let c of[0,.091])o(Array.from({length:18},(f,p)=>{let h=p/17;return Ft(-48+h*103,r*(1.107+1.18*h+.14*J0(A0*h)+c),2.66)}),.64,c?8614507:6509651,24,4);e(8,22,(c,f)=>{let p=1.14+1.2100000000000002*f,h=-41+c*9.75+f*72;return Ft(h,p*r,2.29+J0(A0*c))},4866372)}function l(r,c,f,p,h,u=0){let d=bt(h),m=J0(h);e(16,5,(b,x,v,y)=>{let g=b*2*A0,w=[.85,.98,1,.96,.85,.01][y],M=f*w*m0(J0(g),.48),k=p*w*m0(bt(g),.48),P=[-87.4,-89.8,-94.7,-97.9,-99,-99][y];return[r+M*d-k*m,P+x*u,c+k*d+M*m,.93-.17*x]},1644578,{loop:!0})}for(let r of[-1,1]){for(let[c,f]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let p=c===8;l((p?29:c===0?24:c===1?29:c===2||c===3?31:38)*r-(p?4:0),f,9.45,9.4,-r*.236,p?5:0),c!==3&&l(r*(c===0?8.5:13.2)-(p?4:0),f-2,c===0?6.54:10.4,7.7,.372*r,p?4:0)}l(r*11-6,-187,11,9,.191*r,8)}return n()}var jr=new Map;function In(t,e){return jr.has(e)||jr.set(e,vc(e)),Jt(t,jr.get(e),"field boot")}var yc;function gc(){let{sin:t,cos:e,exp:o,abs:n,PI:s}=Math,i=b=>o(-b*b),a=[],l=[],r=[],c=new M0(14459266),f=new M0(7025705),p=new M0,h=76,u=44;for(let b=0;b<=u;b++){let x=b/u,v=465+x*146;for(let y=0;y<h;y++){let g=y*2*s/h,w=t(g),M=e(g),k=n(w),P=Math.max(0,M),A=Math.acos(M),S=i((A-.256-1.81*x)/.183)*i((x-.435)/.496),C=i((A-.544-1.856*x)/.273),T=i(k/.285)*i((x-.362)/.136)*P,z=3.51*S+1.738*T-1.513*C,D=i((x-.699)/.191),j=i(x/.211),G=40.25+15.3*j+7.29*D+2.74*x+z,B=41.35+9.21*j+6.28*D+6.18*i((x-.545)/.133)*P+2.45*x+z,F=w*G,_=-M*B+2.25-12.1*x+3.61*t(x*s);a.push(F*.001,v*.001,_*.001);let V=528+33*(1-P)+7*k-v,E=1/(1+o((V-6)/6.8)),N=1/(1+o((v-489+10*P)/6)),K=.016*t(3.17*F+2.35*v)*e(_*1.07),a0=.102+.714*E+.37*N+.113*C-.059*S+.033*T+K;if(p.copy(c).lerp(f,Math.min(1,a0)),l.push(p.r,p.g,p.b),b){let Q=b*h+y,e0=b*h+(y+1)%h;r.push(Q-h,Q,e0,e0,e0-h,Q-h)}}}let d=new s0;d.setAttribute("position",new W(a,3)),d.setAttribute("color",new W(l,3)),d.setIndex(r),d.computeVertexNormals();let m=new p0({vertexColors:!0,specular:2167826,shininess:24,side:X});return{geometry:d,material:m}}function mo(t){let{geometry:e,material:o}=yc??(yc=gc()),n=new O(e,o);n.userData.keep=!0,t.add(n)}var T1="./media/haesol-gear.jpg?v=27acb1399be4";var qe=2369078,ct=1448229,Ln=7172483,Ro=13984043,qn=1250334,Vo=3158077,Ho=2764869,Lr=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),jn=.001398,Fo,wc,Gr=()=>wc??(wc=z0(7667703));function O0(t,e=0,o=0,n=0){let s=new Y;return t.add(s),s.position.set(e,o,n),s}function z1(){if(Fo)return Fo;let t=zn(T1,u1,[65,68,83],8,"gear");return Fo=new p0({map:t,specular:1512481,shininess:16,side:X}),Fo.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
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
    `)},Fo}function Dn(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],s=t[o+1],i=I((e-n[0])/(s[0]-n[0]),0,1),a=t[Math.max(0,o-1)],l=t[Math.min(o+2,t.length-1)],r=c=>{let f=n[c]??0,p=s[c]??0,h=p-f,u=.5*(p-(a[c]??0)),d=.5*((l[c]??0)-f);return f+h*i*i*(3-2*i)+i*(1-i)*(u*(1-i)-d*i)};return[r(1),r(2),r(3),r(4),r(5)]}function Tt(t,e,o,{side:n=1,power:s=.9,color:i=qe,crease:a=0,panels:l,warp:r,lining:c=null,surface:f=null,nu:p=24,nv:h=28}={}){let u=[],d=[],m=[],b=[],x=new M0,v=C=>{let T=Math.cos(C),z=Math.sin(C);return{a:C,co:T,sn:z,across:Lr(z,s),depth:Lr(T,s)}};function y(C,{a:T,co:z,sn:D,across:j,depth:G},B=0,F=Dn(o,C)){let[_,V,E,N,K]=F,a0=a*(.43*Math.sin(C*.171+D*2.91+z*5.4)+.31*Math.cos(C*.307+D*4.64-z*2.14)+.226*Math.sin(C*.072+5*T)),Q=r?.(C,z,D,j)||{},e0=B+a0*(Q.wrinkle??1)+(Q.swell||0),y0=N*jn+j*(_*jn+e0),i0=K*.001-G*((z>0?V:E)*.001+e0);return[y0*n,(e-C-(Q.hem||0))*jn,i0]}let g=o[0][0],w=o.at(-1)[0];for(let C=0;C<2;C++){let T=C===0,z=Array.from({length:p+1},(D,j)=>v((j/p-.5+C)*Math.PI));for(let D=0;D<=h;D++){let j=g+(w-g)*D/h,G=Dn(o,j);for(let B=0;B<=p;B++){let F=z[B],{co:_,across:V}=F,E=l?.(j,V,T,_)||{},[N,K,a0]=y(j,F,0,G);u.push(N,K,a0),d.push((E.x||354)/1246,1-(E.y??j)/1263),x.setHex(E.color??i),E.shade!==void 0&&x.multiplyScalar(E.shade);let Q=(E.opacity??(l?.956:0))*I((Math.abs(_)-.065)/.31,0,1);m.push(x.r,x.g,x.b,Q);let e0=u.length/3-1;if(B&&D){let y0=e0-p-2,i0=e0-p-1,h0=e0-1;n>0?b.push(y0,i0,e0,e0,h0,y0):b.push(y0,h0,e0,e0,i0,y0)}}}}if(c!==null){let C=p*2,T=C+1,z=u.length/3,D=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,c],[11,-.0074,0,c],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let j=0;j<D.length;j++){let[G,B,F,_]=D[j];for(let V=0;V<=C;V++){let E=(V/p-.5)*Math.PI,N=y(g+G,v(E),B);if(u.push(N[0],N[1]+F,N[2]),d.push(V/C*.66,j*.121),x.setHex(_),m.push(x.r,x.g,x.b,0),V>0&&j>0){let K=z+j*T+V;b.push(K-T-1,K-1,K,K,K-T,K-T-1)}}}}for(let C of[!1,!0]){if(c!==null&&!C)continue;let T=[];for(let _=0;_<2;_++){let V=(_*(h+1)+(C?h:0))*(p+1);for(let E=0;E<p;E++)T.push(V+E)}let z=u.length/3,D=0,j=0,G=0;x.setHex(i);for(let _ of T){let[V,E,N]=u.slice(_*3,_*3+3);u.push(V,E,N),D+=V,j+=E,G+=N,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let B=T.length,F=z+B;u.push(D/B,j/B,G/B),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let _=0;_<B;_++){let V=z+_,E=z+(_+1)%B;C===(n===1)?b.push(F,V,E):b.push(F,E,V)}}let M=new s0;if(M.setAttribute("position",new W(u,3)),M.setAttribute("uv",new W(d,2)),f){let C=new Float32Array(m.length/4*3);for(let T=0,z=0;T<m.length;T+=4)C[z++]=m[T],C[z++]=m[T+1],C[z++]=m[T+2];M.setAttribute("color",new R0(C,3))}else M.setAttribute("panel",new W(m,4));M.sheets=[0,1].map(C=>({vertex:C*(p+1)*(h+1),offset:C*6*p*h,n:p,m:h,reverse:n<0})),M.setIndex(b),po(M);let k=M.attributes.normal,P=new U,A=new U,S=(p+1)*(h+1);for(let C=0;C<=h;C++)for(let T of[0,p]){let z=C*(p+1)+T,D=C*(p+1)+S+p-T;for(let j of[k,M.attributes.color])j&&(P.fromBufferAttribute(j,z).add(A.fromBufferAttribute(j,D)),j===k?P.normalize():P.multiplyScalar(.5),j.setXYZ(z,P.x,P.y,P.z),j.setXYZ(D,P.x,P.y,P.z))}return n0(t,M,f||z1()),(C,T,z=.0018,D=!1)=>{let[j,,,G]=Dn(o,C),B=Math.asin(Lr(I((T-G)/j,-1,1),1/s));return y(C,v(D?Math.PI-B:B),z)}}function S0(t,e,o,n,s=18){let i=new ce(e.map(a=>new U(...a)));return n0(t,new Ke(i,s,o,5),L0(n))}function Mc(t,e,o,n,s,i,a,l=1){let[r,c,f,p]=a,h=new b0(s,i),u=h.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,(r+(f-r)*u.getX(d))/1246,1-(c+(p-c)*(1-u.getY(d)))/1263);h.setAttribute("panel",new W(Array(4).fill([1,1,1,1]).flat(),4)),n0(t,h,z1(),e,o,n).rotation.y=l>0?0:Math.PI}function S1(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=p=>Dn([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],p)[0],n=Tt(t,565,e,{color:qe,crease:.0047,nu:46,nv:66,power:.89,panels:(p,h,u,d)=>{let m=u?355-o(p)*h:888+.927*o(p)*h,b=Math.abs(h);return{x:m,color:p<324?Ro:qe,opacity:b>.91?.58:.986}},warp:(p,h,u,d)=>({wrinkle:.6+.53*(p>370),swell:p>290&&p<425?.0033*Math.cos(d*8)*Math.abs(h):0})});Tt(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:ct,nu:82,nv:38,warp:(p,h,u)=>({hem:(5.41*Math.max(0,h)**3-2.77*u+1.46*Math.cos(4*u))*(281-p)/84,swell:86e-5*Math.cos(59*Math.acos(h))+.00162*Math.cos(.386*p+4*u)}),panels:(p,h,u,d)=>({x:355-21*h,y:I(p,212,228),opacity:.36,color:p<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let s=Tt(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:Ro,lining:3744561,crease:.00285,nu:48,nv:30,warp:(p,h,u,d)=>({hem:(Math.max(0,h)**7*66+4.2*u+1.82*Math.sin(7.1*d))*Math.max(0,1-(p-181)/90),swell:-.008*Math.max(0,h)**4+.001*Math.sin(p*.7)}),panels:(p,h,u)=>({x:u?355-h*58:896+h*56,y:u?Math.max(202,p+Math.max(0,1-Math.abs(h)*1.8)*21):Math.max(191,p),opacity:.86})});for(let p of[-1,1]){let h=Array.from({length:71},(d,m)=>s(185,p*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));S0(t,h,84e-5,10897955,76);let u=Array.from({length:27},(d,m)=>s(182+3.58*m,p*4.4,.00332));S0(t,u,.0031,ct,31)}let i=Array.from({length:28},(p,h)=>280+h*9.4),a=(p,h)=>i.map(u=>n(u,p,h));S0(t,a(0,.0036),.0043,ct,34);for(let p of[-1,1]){S0(t,a(p*5,.0021),.0011,11224604,28);let h=Array.from({length:10},(g,w)=>n(422+9.02*w,p*(63+w*1.96),.0048));S0(t,h,.0041,qe,12);let[u,d,m]=h[0];q(t,u,d-.012,m-.002,.008,.03,.007,ct,.002);let[b,x,v]=n(326,89*p,.017),y=q(t,b,x,v,.044,.032,.013,ct,.004);y.rotation.y=-.473*p,y.rotation.z=.23*p,q(t,b,x,v-.007,.036,.007,.005,Ln,.001).rotation.y=-.473*p}m1(t,n);let l=n(290,0,.026);q(t,0,l[1],l[2]-.005,.046,.023,.016,ct,.004);for(let p of[-1,1])q(t,p*.017,l[1],l[2]-.013,.005,.021,.003,Ln);let r=n(310,0,.008);q(t,...r,.009,.031,.006,5198690,.002);let c=O0(t,...n(262,-77,.035));c.rotation.y=.49,q(c,0,0,0,.054,.074,.032,ct,.009),q(c,0,.003,-.016,.045,.057,.008,Vo,.004);for(let p=0;p<5;p++)q(c,0,-.011+p*.005,-.021,.036,.002,.003,qn);q(c,.011,.02,-.022,.014,.003,.003,Gr()),d0(c,[-.019,.016,.003],[-.019,.064,.001],.004,ct),t0(c);let f=[];for(let p=0;p<=84;p++){let h=p/84,u=h*2*Math.PI*13;f.push([c.position.x-.054*h+.005*Math.cos(u),c.position.y-.029-.132*Math.sin(h*2.41),c.position.z-.062*Math.sin(h*2.6)+.006*Math.sin(u)+.066*h])}S0(t,f,.0029,ct,126)}function kc(t){let e=O0(t,0,.275,.104);d1(e),Mc(e,0,.064,.1235,.117,.051,[860,308,942,344]),q(e,0,.099,.125,.052,.004,.004,Gr(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])H(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)q(e,-.031,-.065+.009*o,.124,.082,.004,.003,qn,.001);q(e,.043,-.048,.126,.038,.033,.004,ct,.002);for(let o=0;o<4;o++)q(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:Gr());d0(e,[.08,.111,.074],[.1,.232,.084],.0044,qn),d0(e,[.08,.111,.074],[.087,.153,.078],.0094,Vo),d0(e,[.086,.149,.078],[.087,.156,.078],.0096,Ln),H(e,.1,.232,.084,.0054,.0054,.0054,qn),S0(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,ct),t0(e)}function Tc(t){Tt(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:Ho,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),Tt(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:Vo,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:I(e,531,550),opacity:.88})}),q(t,0,.034,-.112,.062,.041,.016,ct,.005);for(let e of[-1,1])q(t,.026*e,.034,-.122,.007,.038,.003,Ln,.001),q(t,.075*e,.034,-.102,.013,.055,.012,Ho,.002).rotation.y=-e*.426,q(t,.081*e,.033,.108,.015,.057,.012,Ho,.002).rotation.y=e*.489,q(t,.152*e,.038,.023,.037,.058,.077,ct,.007),q(t,.172*e,.04,.023,.008,.04,.063,Vo,.002)}function A1(t,e,o=!1){let n=Gt(t,.171*e,289*jn,.005),s=Gt(n,0,-.263,0),i=O0(s,0,-.227,0),a=(r,c,f,p)=>{let h=r>330&&r<344||r>352&&r<366;return{x:Ir(!1,r-4*c,c,f,e),y:r-4*c,color:h?14538187:!f&&r>433&&r<517?Vo:Ro,opacity:r>244&&r<577?h?.36:.89:.27}},l=new Y;Tt(l,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:Ro,crease:.0041,nu:24,nv:82,panels:a,warp:(r,c,f)=>({wrinkle:r>597?.18:r>406?.87+.46*Math.cos(f*2.74):r>329&&r<366?.32:.721,swell:-.00382*Math.exp(-(((r-463)/8)**2))*Math.max(0,c)+.00123*Math.sin(f*8.7)*Math.max(0,c)})}),Lo(t,l.children[0],n,s,e<0?"Left sleeve":"Right sleeve",.071);for(let r of[333,352])Tt(n,276,[[r,40,64,68],[r+1,41,65,69],[r+11,41,65,69],[r+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(c,f,p)=>({hem:-5*p}),panels:(c,f,p)=>({x:p?210-19*f:750+19*f,y:340-6*f,opacity:.215})});q(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),q(n,.056*e,-.025,.005,.004,.038,.051,Ro,.002);for(let r=0;r<2;r++)q(n,.059*e,-.032+r*.01,.004,.002,.004,.029,r?qe:15656139);return Tt(s,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:qe,nu:25,nv:12,panels:r=>({color:r<582?10307628:r>605?ct:qe,opacity:0,shade:.84+.16*Math.sin(r*1.04)})}),o||Bn(i,e),{shoulder:n,elbow:s,hand:i}}function zc(t,e){let o=new Y,n=Gt(t,e*.081,-.031,0),s=Gt(n,0,-.416,0),i=Gt(n,0,-.416,0),a=O0(s,0,-.395,0),r=Tt(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:Ho,crease:.0043,nu:30,nv:112,panels:(c,f,p)=>{let h=p?Math.abs(((Math.abs(c-883)/60)**3+(Math.abs(f)/.821)**3)**.3333333333333333-1):9;return{x:Ir(!0,c,f,p,e),y:c,opacity:.916-.312*Math.exp(-890*h*h),color:h<.078?7823185:Ho}},warp:(c,f,p)=>({wrinkle:.8+.4*Math.exp(-(((c-844)/54)**2)),swell:.0038*Math.max(0,f)*Math.exp(-(((c-883)/49)**4+(p/.85)**4))})});return Lo(t,o.children[0],n,s,"Patrol • articulated trousers",.102,-1,i),Tn(n,e),S0(n,[r(667,61,.001),r(763,55,.002),r(804,49,.001)],.0016,6705474),In(a,e),{thigh:n,shin:s,foot:a,kneeGuide:i}}function P1(t,e){S1(t),kc(t),Tc(e),mo(t);let o=[];for(let n of[-1,1]){let s={...zc(e,n),...A1(t,n)};for(let i of Object.values(s))t0(i);o.push({s:n,...s})}return t0(t),t0(e),o}function Sc(t){let e=O0(t,0,-.644,0);S1(e),mo(e);let o=[-1,1].map(n=>{let{shoulder:s,elbow:i,hand:a}=A1(e,n,!0);return a.removeFromParent(),i.removeFromParent(),e.add(i),t0(s),t0(i),{side:n,shoulder:s,elbow:i}});return t0(e),o}var Fr=1317156;var Ac=12078881,Pc=16092475,Cc=11978442;function xo(t,e,o,n,s=[1,0,0],i=.005){let a=new ce(e.map(u=>new U(...u))),l=new U(...s).normalize(),r=[],c=[],f=Math.max(9,e.length*3);for(let u=0;u<=f;u++){let d=a.getPoint(u/f),m=a.getTangent(u/f),b=new U().crossVectors(m,l).normalize().multiplyScalar(i*.5),x=new U().crossVectors(b,m).normalize().multiplyScalar(o*.5);for(let[v,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let g=d.clone().addScaledVector(x,v).addScaledVector(b,y);r.push(g.x,g.y,g.z)}if(u)for(let v=0;v<4;v++){let y=u*4+v,g=u*4+(v+1)%4;c.push(y-4,g-4,g,y-4,g,y)}}let p=4*f;c.push(2,1,0,0,3,2,p,p+1,p+2,p+2,p+3,p);let h=new s0;return h.setAttribute("position",new W(r,3)),h.setIndex(c),h.computeVertexNormals(),n0(t,h,L0(n))}function Gn(t,e,o,n,s,i=Pc){let a=O0(t,e,o,n);a.rotation.z=s,S0(a,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,i,30),d0(a,[.02,-.064,0],[.022,-.011,0],.0042,Cc),d0(a,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let c=0;c<5;c++)d0(a,[.021,-.026-c*.0038,0],[.021,-.0272-c*.0038,0],.0077,Fr);return H(a,.02,-.064,0,.006,.007,.006,i),H(a,.02,-.064,-.0055,.0025,.0025,.0016,Fr),t0(a),a}function C1(t,e){let o=[];for(let r of[-1,1]){let c=Gn(t,r*.137,-.003,-.082,-r*.23,r===1?15430950:10010571);c.rotation.y=-r*.61;let f=Gn(t,r*.142,-.006,.084,r*.19,r===1?10986668:3055559);f.rotation.y=r*.53;let p=[[[r*.109,.044,-.095],[r*.123,.01,-.114],[r*.156,-.005,-.08],[r*.174,-.003,-.035],[r*.165,.035,-.027]],[[r*.168,.035,.038],[r*.169,-.007,.063],[r*.137,-.008,.101],[r*.088,.002,.127],[r*.077,.048,.106]]];for(let h of p){S0(t,h,.005,Fr,18);for(let u of[h[0],h.at(-1)])q(t,...u,.019,.031,.014,Ac,.004)}o.push({front:c,rear:f,s:r,velocity:0,swing:0})}let n=[],s=L0(3617082);for(let{thigh:r,s:c}of e){let f=[[-.103,.011,.015],[.105,.01,.075]];for(let p=0;p<2;p++){let[h,u,d]=f[p],m=new U(d*c,u,h),b=new U(c*(p===0?-.044:.025),-.137,p===0?-.082:.094),x=n0(t,new ht(.024,1,.008),s);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:r,start:m,local:b,strap:x})}}let i=new U(0,1,0),a=new U,l=new U;return(r,c,f,p,h,u)=>{for(let d of n)l.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),a.subVectors(l,d.start),d.strap.position.copy(d.start).lerp(l,.5),d.strap.scale.y=a.length(),d.strap.quaternion.setFromUnitVectors(i,a.normalize());for(let d of o){let m=p*.29*Math.cos(f-.22)*d.s+.09*h+.14*u+.017*Math.sin(2.43*c),b=Math.min(r,.09);for(;b>0;){let x=Math.min(.01,b);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,b-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var w0=1448486,B1=3160135,ee=2435637,je=12999466,vo=15499582,_o=11254204,Rn=15722190,Rr=2380138,Hn=1518915,bo=1057073,Bc=8548702,Ic=1448227,{sin:Pt,cos:me,abs:Vn,PI:I1}=Math,C0=t=>Math.exp(-t*t),Wo,Fn;function qc(){return Wo||(Wo=new p0({vertexColors:!0,side:X,shininess:17,specular:2106411}),Wo.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},Wo)}function Rt(t,e,o,n){return Tt(t,e,o,{surface:qc(),color:w0,...n})}function jc(t,e){S0(t,e,.0058,w0,27),S0(t,e.map(([i,a,l])=>[i,a,l-.0048]),.0016,8943219,29);let[o,n,s]=e[1];q(t,o,n,s-.006,.011,.018,.008,_o,.002),q(t,o+.001,n-.017,s-.011,.009,.026,.003,w0,.001),q(t,o+.001,n-.025,s-.013,.009,.004,.002,vo)}function q1(t,e){let o=Rt(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:Rr,crease:.00255,panels:(a,l,r)=>{let c=Vn(l),f=a<250+55*c**3,p=c>.76-.14*C0((a-425)/75),h=1-.22*C0((a-393)/27)-.23*c**3-.26*C0((a-529)/21)+.074*Pt(.23*a+7*l);return{color:f?Hn:p?bo:r?Rr:2505552,shade:h}},warp:(a,l,r,c)=>({wrinkle:.3+1.2*C0((a-485)/54)+.61*C0((a-402)/28),swell:.0017*me(8*c)*Math.max(0,l)*C0((a-348)/51)+.002*C0((a-446-23*c)/6)})});Rt(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:bo,nu:53,nv:41,power:.974,panels:(a,l,r,c)=>({color:a<197?bo:a<202?je:a<204?7554349:bo,shade:.88+.106*Pt(62*Math.acos(c))+.058*me(l*8)}),warp:(a,l,r)=>({hem:(Math.max(0,l)**4*.356+.04*r)*(254-a),swell:58e-5*Pt(62*Math.acos(l))+.00135*me(.36*a+2.43*r)})}),jc(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(a=>o(a,0,a<259?.0089:.0023)));for(let a of[-1,1]){let l=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let p of[0,1])S0(t,l.map(([h,u])=>o(h,(u+p*2.5)*a,.0018)),p?75e-5:.0015,p?5731200:Hn,26);let c=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([p,h])=>o(p,a*h,.012));c.unshift([a*.11,.471,-.051],[a*.103,.474,-.073]),xo(t,c,.042,ee,[1,0,0],.007),S0(t,c.map(([p,h,u])=>[p-.015*a,h,u-.004]),.0017,6643031,22);let f=o(292,83*a,.022);q(t,...f,.049,.044,.014,w0,.004).rotation.y=-a*.41;for(let p=-1;p<=1;p++)q(t,f[0],f[1]+p*.011,f[2]-.009,.037,.003,.006,p?5857649:je,.001).rotation.y=-a*.41;xo(t,[[a*.105,.468,-.068],[a*.106,.472,.008],[a*.1,.455,.074],[a*.09,.39,.098],[a*.084,.26,.103],[a*.113,.118,.088]],.042,B1,[1,0,0],.009),xo(t,[[a*.109,.356,-.105],[a*.062,.355,-.116],[a*.026,.354,-.12],[0,.354,-.121]],.017,w0,[0,1,0]),q(t,a*.022,.355,-.123,.009,.027,.011,a<0?_o:w0,.002)}q(t,0,.354,-.129,.036,.025,.011,ee,.003),q(t,0,.354,-.136,.019,.015,.005,vo,.002);let n=O0(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),q(n,0,0,0,.048,.081,.031,ee,.006),q(n,0,.013,-.017,.04,.032,.004,w0,.001),q(n,0,.014,-.02,.03,.014,.002,z0(6479057));for(let a=0;a<5;a++)q(n,0,-.009-a*.0047,-.017,.034,.0018,.004,1054756);if(d0(n,[-.015,.035,0],[-.017,.126,.008],.003,w0),d0(n,[-.015,.037,0],[-.017,.065,.002],.0062,w0),d0(n,[.013,.039,0],[.013,.047,0],.0063,vo),t0(n),e)return;let s=O0(t,0,.288,.089),i=Rt(s,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:ee,nu:32,nv:36,crease:.0025,power:.69,panels:(a,l,r)=>({color:Vn(l)>.8?w0:a<71?je:4739162,shade:.95+.065*Math.cos(a*.17+4*l)})});for(let a of[-1,1]){S0(s,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([r,c])=>i(r,a*c,.004,!0)),.0033,w0,26),xo(s,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([r,c])=>i(r,c*a,.005,!0)),.023,w0,[1,0,0]);for(let r=0;r<5;r++){let c=i(84+r*22,a*(48-r),.012,!0);q(s,...c,.026,.009,.01,r===4?je:B1,.001).rotation.y=.26*a}}S0(s,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,w0);for(let a=0;a<4;a++){let l=109+a*26;S0(s,[i(l,-46,.014,!0),i(l+17,0,.012,!0),i(l+26,46,.014,!0)],.0024,13935977),S0(s,[i(l,46,.014,!0),i(l+17,0,.013,!0),i(l+26,-46,.014,!0)],.0024,13935977)}q(s,0,.061,.085,.096,.05,.02,w0,.008),q(s,0,.061,.097,.081,.034,.009,2642013,.004);for(let[a,l]of[2,1,9].entries()){let r=[93,36,111][a];for(let c=0;c<7;c++)if(r>>c&1){let f=[0,-1,1,0,-1,1,0][c],p=[2,1,1,0,-1,-1,-2][c];q(s,(a-1)*.019+f*.005,.061+p*.005,.102,f?.0023:.011,f?.009:.002,.002,Rn)}}q(s,0,.095,.078,.042,.005,.005,z0(9829083),.001);for(let a=0;a<9;a++){let l=(a-4)*.017,r=Array.from({length:20},(c,f)=>[l+.002*Pt(f*.9),-.114+.031*me(f*I1*2/19),.083+.03*Pt(f*I1*2/19)]);S0(s,r,.0085,a%3===0?10766372:14251055,22)}for(let a of[-1,1])xo(s,[[a*.054,-.062,.092],[a*.054,-.083,.116],[a*.054,-.126,.121],[a*.054,-.151,.09],[a*.054,-.142,.037]],.019,w0,[1,0,0]);Gn(s,.097,-.009,.095,-.26,9419202),t0(s)}function j1(t,e,o){let n=new Ot,s=new Ot;n.position.set(e*.17,.414,.003),s.position.set(0,-.268,0),t.add(n),n.add(s);let i=O0(s,0,-.237,0);Fn||(Fn=new p0({vertexColors:!0,shininess:17,specular:2694425,side:X}));let a=new Y;Tt(a,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:Fn,panels:(u,d,m)=>({color:13337447,shade:1-.22*C0((u-345)/16)-.14*C0((u-465)/11)-.08*C0((u-560)/15)+d*.055}),warp:(u,d,m)=>({swell:.0026*d*C0((u-396)/30)+.0025*m*C0((u-448)/16)+.0021*Pt(m*6)*C0((u-507)/22)-.0016*C0((u-465)/3)*Math.max(0,d)})});let l=a.children[0].geometry,r=l.attributes.position,c=[],f=[];for(let u=0;u<r.count;u++){let d=.052-.38*r.getZ(u),m=I(.5-(r.getY(u)+.268)/(d*2),0,1),b=m*m*(3-2*m);c.push(0,b>0?1:0,0,0),f.push(1-b,b,0,0)}l.setAttribute("skinIndex",new $e(c,4)),l.setAttribute("skinWeight",new W(f,4)),l.translate(...n.position.toArray());let p=[.414,.146].map(u=>new q0().makeTranslation(-e*.17,-u,-.003)),h=new se(l,Fn);h.name=e<0?"Left arm":"Right arm",h.userData.keep=!0,h.bind(new ae([n,s],p),new q0),h.frustumCulled=!1,t.add(h),Rt(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:Hn,panels:(u,d)=>({color:u>341?je:u>335?w0:u<280?Hn:Rr,shade:1+.09*Pt(d*8+.11*u)}),warp:(u,d,m)=>({hem:u>310?2.8*m:0})}),q(n,.055*e,-.027,.005,.006,.059,.052,bo,.003);for(let u=0;u<2;u++)for(let d of[-1,1]){let m=q(n,.058*e,-.022-u*.012,d*.009+.005,.002,.005,.022,u?vo:Rn,.001);m.rotation.x=.31*d}Rt(s,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:w0,crease:.00135,power:.937,nu:21,nv:18,panels:(u,d)=>({color:u>613?7358262:u<557?10768683:ee,shade:.77+.16*Pt(u*.7)})});for(let u=0;u<4;u++){let d=552+u*12;Rt(s,455,[[d,27-u,39-u*1.4,36-u*.9],[d+3,27-u,40-u*1.4,36-u*.9],[d+7,27-u,39-u*1.4,36-u*.9]],{side:e,nu:12,nv:2,color:u===1?6773070:Ic,warp:(m,b,x)=>({hem:x*4})})}if(e===-1){q(s,-.036,-.18,.001,.016,.046,.044,w0,.006),q(s,-.036-.008,-.18,0,.004,.042,.04,_o,.001),q(s,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)q(s,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:z0(7596522));H(s,-.036,-.18+.006,-.024,.003,.005,.003,je)}return o||Bn(i,e),{shoulder:n,elbow:s,hand:i}}function Dc(t){Rt(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:Vn(o)>.83?ee:5590601,shade:.87+.1*me(12*o)-.16*C0((e-541)/21)})}),Rt(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:w0,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:w0})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),s=q(t,.171*Pt(n),.04,-.121*me(n),.017,.072,.011,1120292,.004);s.rotation.y=-n}q(t,.063*e,.04,-.116,.055,.043,.014,w0,.004).rotation.y=-.36*e,q(t,.059*e,.04,-.125,.028,.028,.006,_o,.001).rotation.y=-.36*e,q(t,.059*e,.04,-.128,.018,.017,.006,w0,.001).rotation.y=-.36*e}q(t,0,.04,-.122,.062,.06,.025,bo,.009),q(t,0,.04,-.138,.05,.036,.007,vo,.003),q(t,0,.04,-.143,.035,.022,.006,w0,.002),S0(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),q(t,0,.01,.136,.146,.084,.054,ee,.014),q(t,0,.009,.162,.126,.071,.02,4801610,.007),q(t,.018,.012,.174,.009,.037,.003,Rn),q(t,.018,.012,.174,.037,.009,.003,Rn),q(t,-.041,.014,.174,.007,.049,.003,vo)}function Lc(t,e){let o=new Y,n=Gt(t,e*.081,-.031,0),s=Gt(n,0,-.416,0),i=Gt(n,0,-.416,0),a=O0(s,0,-.395,0),l=(f,p,h)=>({color:Vn(p)>.82?3486778:h?6313804:5261891,shade:.92+.055*Pt(15*p+.13*f)-.2*C0((f-654)/21)-.23*C0((f-880)/21)+.09*me(11*p)}),r=Rt(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(f,p,h,u)=>{let d=Math.abs(f-885+3.8*u-2*p);return d>28&&d<45?{color:d<31||d>42?w0:2698294,shade:.78+.25*me(d*1.4)}:f>1025?{color:ee}:l(f,p,h)},power:.946,nu:28,nv:126,crease:.00356,warp:(f,p,h)=>({wrinkle:.515+.97*C0((f-841)/41)+1.11*C0((f-1018)/42),swell:.0026*Pt(.121*f+9*h)*C0((f-746)/105)+.0043*C0((Math.abs(f-885+3.8*p-2*h)-37)/9)})});Lo(t,o.children[0],n,s,"Ascent • articulated trousers",.099,-1,i),Rt(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:f=>({color:f<657||f>686?je:f<662||f>681?w0:3684418}),warp:(f,p,h)=>({hem:7*h-7*p})}),q(n,.087*e,-.134,-.041,.012,.053,.057,w0,.006).rotation.y=.335*e,q(n,.094*e,-.134,-.044,.01,.031,.042,_o,.004).rotation.y=.335*e,q(n,.099*e,-.134,-.045,.01,.022,.024,ee,.003).rotation.y=.335*e;for(let f of[-1,1])S0(n,[[695,56],[721,54],[768,50],[802,46]].map(([p,h])=>r(p,h,.0018,f===-1)),.0014,8286298,23);p1(i);let c=(f,p,h)=>{let u=r(f,p,h);return u[1]-=s.position.y,u};for(let f of[1,2])S0(s,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([p,h])=>c(p,h+f*1.7,.0022)),.0011,f===1?Bc:w0);return Tn(n,e,!0),In(a,e),{thigh:n,shin:s,foot:a,kneeGuide:i}}function D1(t,e){q1(t,!1),mo(t),Dc(e);let o=[-1,1].map(n=>{let s={...Lc(e,n),...j1(t,n,!1)};for(let i of Object.values(s))t0(i);return{s:n,...s}});return o.tick=C1(e,o),t0(t),t0(e),o}function Gc(t){let e=O0(t,0,-.644,0);q1(e,!0),mo(e);let o=[-1,1].map(n=>{let{shoulder:s,elbow:i,hand:a}=j1(e,n,!0);return a.removeFromParent(),e.add(i),t0(s),t0(i),{side:n,shoulder:s,elbow:i}});return t0(e),o}var Le=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],De=[0];for(let t=1;t<Le.length;t++)De.push(De.at(-1)+Math.hypot(...Le[t].map((e,o)=>e-Le[t-1][o])));function L1(t){let e=0;for(;e<De.length-2&&De[e+1]<t;)e++;let o=I((t-De[e])/(De[e+1]-De[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function G1(){let t=Le.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,s){let i=I(o,0,.1);for(;i>1e-9;){let a=Math.min(i,.005555555555555556);for(let l=0;l<t.length;l++){let r=t[l],c=t[l-1],f=c?.yaw??I(n,-.67,.67),p=c?.pitch??I(s,-.63,.44),h=l?34-2.64*l:13.55,u=l?1.66:1.34,d=h*h;r.dy+=((f-r.yaw)*d-u*h*r.dy)*a,r.dp+=((p-r.pitch)*d-u*h*r.dp)*a,r.yaw+=r.dy*a,r.pitch+=r.dp*a}i-=a}for(let a=0;a<t.length;a++){let l=t[a],r=t[a-1];l.x=r?I(l.pitch-r.pitch,-.17,.16):l.pitch,l.y=r?I(l.yaw-r.yaw,-.156,.156):l.yaw,l.z=r?I((l.yaw-r.yaw)*a*.196,-.142,.142):0}return t}}function F1(t,e,o){let n=[],s=[];for(let[l,r]of Le.entries()){let c=new Ot;c.name="Tie "+l,c.position.fromArray(r),l&&c.position.sub(new U().fromArray(Le[l-1])),s.push(new q0().makeTranslation(-r[0],-r[1],-r[2])),(n[l-1]??t).add(c),n.push(c)}let i=new se(e,o);i.name="Haesol • bound hair",i.bind(new ae(n,s),new q0),i.userData.keep=!0,i.frustumCulled=!1,t.add(i);let a=G1();return(l,r,c)=>{let f=a(l,r,c),p=f[0];t.rotation.set(p.x,p.y,0,"YXZ");for(let h=1;h<n.length;h++){let{x:u,y:d,z:m}=f[h];n[h].rotation.set(u,d,m,"YXZ")}}}function R1(t=!1){let e=new p0({vertexColors:!0,shininess:22,specular:2103585,...t?{transparent:!0,depthWrite:!1}:{side:X}});return t&&(e.userData.pixels={value:1}),e.customProgramCacheKey=()=>t?"root-aa":"tail",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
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
        #include <opaque_fragment>`))},e}var Fc;function Rc(){let{sin:t,cos:e,exp:o}=Math,n=[],s=[],i=[],a=new M0(13075052),l=new M0(14786172),r=new M0(6823449),c=new M0,f=(m,b=0)=>o(-m*m-b*b),p=43,h=84;for(let m of[-1,1])for(let b=0;b<=p;b++)for(let x=0;x<=h;x++){let v=x/h*2*Math.PI,y=b/p,g=I((y-.804)/.196,0,1),w=y-.201*g*g,M=w*t(v),k=w*e(v),P=-18.25+k*(30.81+.63*k+M*1.21)+1.4*g*g,A=1.71+M*(18.26+4.3*k)-.92*k*k+k*5.6-1.63*g,S=f((y-.786)/.103)*(1-I(-1.55*k,0,.87)),C=f((M+.1)/.41,(k+.021)/.37),T=f((M+.554)/.139,(k+.093)/.17),z=f((M+.127)/.389,(k+.742)/.25),D=f((M-.16+.48*k)/.172,(k-.296)/.173),j=f((M-.38+.6*(k-.09)**2)/.119,(k-.06)/.504),G=f((M+.059)/.21,(k+.373)/.16),B=f((M+.116+.62*k)/.184,(k-.463)/.144),F=f((M+.21-.15*k)/.196,(k+.027)/.221),V=2.91*f((M-.316+.36*k)/.1,(k-.432)/.24)-1.47*B+S*3.87+j*3.02+T*4.29+z*2.31+G*1.74+1.93*D,E=4.93+4.35*M+2.62*k+V-2.19*C-2.21*F,N=g,K=72.44+E-(14.3+Math.max(0,-k)*1.6)*N*N,a0=n.length/3;n.push(K*m*.001,P*.001,A*.001);let Q=I(.13+.62*C+.52*F+.47*B+.39*f((y-.614)/.091)+.43*N-.24*S-.03*V,0,1);if(c.copy(a).lerp(l,I(V*.178,0,1)).lerp(r,Q),i.push(c.r,c.g,c.b),x&&b){let e0=a0-h-1;m>0?s.push(e0-1,a0-1,a0,a0,e0,e0-1):s.push(e0-1,e0,a0,a0,a0-1,e0-1)}}let u=new s0;u.setAttribute("position",new W(n,3)),u.setAttribute("color",new W(i,3)),u.setIndex(s),u.computeVertexNormals();let d=u.attributes.normal;for(let m of[0,(p+1)*(h+1)])for(let b=0;b<=p;b++){let x=m+b*(h+1),v=new U,y=b?h:1;for(let g=0;g<=h;g+=y)v.add(new U().fromBufferAttribute(d,x+g));v.normalize();for(let g=0;g<=h;g+=y)d.setXYZ(x+g,v.x,v.y,v.z)}return{g:u,m:new p0({vertexColors:!0,side:X,specular:3219740,emissive:3676438,shininess:17})}}function H1(t){let{g:e,m:o}=Fc??(Fc=Rc());t.add(new O(e,o))}var{sin:Hc,cos:Vc,abs:Wc}=Math,Wn=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function Ge(t){let e=Wc(t),o=1;for(;o<Wn.length-1&&e>Wn[o][0];)o++;let[n,s]=Wn[o-1],[i,a]=Wn[o];return s+(e-n)/(i-n)*(a-s)+3.6*Hc(t*23)+2.7*Vc(t*31.6)}var{sin:Ht,cos:Eo,PI:Fe}=Math;function V1(t,e){let o=qo(t,e,-1.2),n=o[0]/.079,s=(o[1]-.004)/.128,i=(o[2]-.006)/.112,a=Math.hypot(n,s,i),l=Math.atan2(n,s),r=Math.acos(-i/a),c=.013*Ht(t*21.7)+.008*Ht(t*47.2)+.005*Eo(t*84);return(f,p=0)=>{let h=Math.min(1,f*5.72),u=h*h*(3-2*h),d=r+(Fe-.146-r)*f,m=l+(t-l)*f+.04*Ht(Fe*f)+.011*Ht(6*f+t*5),b=(1.026+c*(1-f))*u+a*(1-u)+p,x=b*Ht(d),v=.009*Ht(Fe*f)*Math.max(0,Eo(t)),y=.079*x*Ht(m),g=.006-.112*b*Eo(d),w=.004+.126*x*Eo(m)+v*.47-.037*f**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*f);if(w>.022&&w<.129){let k=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/Mt,[P,A,S]=lo(k),C=.0031+.056*c+.092*p,T=Math.abs(y)/(.001*P*Mt+C),z=g/(.001*(g>0?S:A)+C),D=T**(g>0?2:2.31)+z*z,j=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,D)))-1,G=.5*(j+Math.sqrt(j*j+.0016)),B=j0(Math.min(1,f*9.3))*j0(Math.min(1,(w-.022)/.034))*j0(Math.min(1,(.129-w)/.018));y*=1+B*G,g*=1+B*G}let M=j0(I((.021-w)/.013,0,1))*j0(I((.031-Math.abs(g-.002))/.015,0,1));return y-=Math.sign(y)*M*Math.max(0,Math.abs(y)-.0712),[y,w,g]}}var _c;function Ec(){let t=[],e=[],o=[];for(let l=0;l<=287;l++){let r=(2*l/287-1)*Fe,c=V1(r,Ge(r));for(let f=0;f<=44;f++){let p=f/44;t.push(...c(p)),e.push(l/287,p);let h=t.length/3-1;l&&f&&o.push(h-44-2,h-1,h,h-44-2,h,h-44-1)}}let i=new s0;i.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],i.setIndex(o),i.setAttribute("position",new W(t,3)),i.setAttribute("uv",new W(e,2)),i.computeVertexNormals(),i.computeTangents();let a=new p0({color:2167836,specular:3221296,shininess:29,side:X});return a.onBeforeCompile=l=>{l.vertexShader=`#ifndef USE_TANGENT
attribute vec4 tangent;
#endif
varying vec2 strand;varying vec3 flow;
`+l.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     strand=uv;flow=normalMatrix * cross(normal,tangent.xyz)*tangent.w;
   `),l.fragmentShader=`varying vec2 strand;varying vec3 flow;
`+l.fragmentShader.replace("#include <color_fragment>",`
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
   `)},{g:i,m:a}}function W1(t,e){let{g:o,m:n}=_c??(_c=Ec());t.add(new O(o,n));for(let s=0;s<367;s++){let i=((s+Z(s+191)*.97)/367*2-1)*Fe,a=Z(121+s*17.3),l=Z(34+s*91),r=Z(915+s),c=s%3===0,f=V1(i,Ge(i)+(c?1:0)*(3+26*a)+8*l),p=c?7:11,h=c?.27+.39*a:.96,u=[];for(let d=0;d<=p;d++){let m=h*d/p,b=Ht(Fe*d/p),x=(.002+.012*l)*b+.002*l+.002*Eo(m*13+a),v=f(m,x);c&&(v[0]+=.0019*Ht(m*16+.4*s)*b,v[1]+=.0022*Ht(m*22+s)*b),u.push(v)}e.line(u,c?11e-5+11e-5*l:184e-6+323e-6*r,.18,.028,null,c?1:1.55,p+3,4)}for(let s of[-1,1]){for(let i=0;i<113;i++){let a=Z(74.16*i+18*s+1),l=Z(672.86*i+69),r=Z(937.15*i+s*21),c=1.109+.266*a,f=c+.024*l,p=Ge(c*s)-64-47*l,h=85+121*r+29*Math.sin(7.2*a),u=[];for(let d=0;d<=9;d++){let m=d/9,b=(f-(.092-.06*l)*m+.014*Math.sin(6*m+a*13)+.066*m*m)*s,x=qo(b,p+m*h,.59+.61*Math.sin(Fe*m)+.61*r);u.push(x)}e.line(u,86e-6+137e-6*l,.52,.006,null,1.13,10,4)}for(let i=0;i<36;i++){let a=Z(561+i*9.1+s*17),l=Z(654+i*11.1+s*16),r=Z(i+316+s*131),c=i<13,f=s*(c?.95+.095*a:1.096+.05*a),p=Ge(f)-26+r*14,h=qo(f,p,.6),u=h[1],d=c?.062+.012*a:.034+.013*a;e.line([h,[s*(c?.064+.004*l:.072+.002*a),u-.016,-d+.001*r],[s*(c?.065+.003*a:.073+.002*a),.004+.005*l,-d+.009*r],[s*(c?.063+.005*l:.072+.004*l),-.018-.008*a,-d+.016*l],[s*(.056+.008*l+.004*a),-.038-(c?.039:.024)*l,-d+.009*r]],87e-6+218e-6*r,.24,.008,null,1.19,13,4)}}}function _1(){let t=[],e=[],o=[],n=[],i=[1176];for(let[r,c]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let f=i.at(-1);for(let p=1;p<=c;p++)i.push(f+(r-f)*p/c)}let a=Array.from({length:185},(r,c)=>{let f=(c/184-.5)*Math.PI*2,p=f-.54*Math.sin(f);return{sa:Math.sin(p),ca:Math.cos(p),hairline:Ge(p)}});for(let[r,c]of i.entries()){let[f,p,h]=lo(c);for(let u=0;u<=184;u++){let{sa:d,ca:m,hairline:b}=a[u],x=f*Mt*d,v=Ys(c),y=j0(I((22.6-Math.abs(x))/6.8,0,1))*j0(I(m*1.4,0,1)),g=j0(I(1-Math.abs(c-940.5)/2.5,0,1))*y,w=m>0?wn(x,c,f,p)+1.48*g:v+(h-v)*-m,M=$t(c)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*y*wt(0,(c-940)/24)*Mt,k=634-f*d*.993;t.push(Kt(x,c)*.001,M*.001,w*.001);let P=c-54*j0(I((c-1070)/132,0,1));if(e.push(k/1254,1-I(P/1254,.002,.998)),n.push(m,c,g,b),r&&u){let A=r*185+u;o.push(A-184-2,A-1,A,A,A-184-1,A-184-2)}}}let l=new s0;return l.setAttribute("position",new W(t,3)),l.setAttribute("uv",new W(e,2)),l.setAttribute("land",new W(n,4)),l.sheets=[{vertex:0,offset:0,n:184,m:i.length-1,reverse:!0,chin:i}],l.setIndex(o),po(l),Hr(l),l}function Hr(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];let n=Array.from({length:5},()=>e.slice()),[s,i,a,l,r]=n;for(let c=0;c<e.length;c+=3){let f=e[c]*1e3,p=e[c+1]*1e3,h=e[c+2]*1e3,u=Math.abs(f),d=Math.sign(f),m=j0(I((-h-23)/43,0,1)),b=t.attributes.land.getY(c/3),x=t.attributes.land.getZ(c/3);if(b>=826&&b<=1060&&u<=45&&m>=.001){let S=j0(I((45-u)/19,0,1)),C=j0(I(1-Math.abs(b-941)/111,0,1)),T=S*C*m,z=j0(I(u/22,0,1)),D=wt(u/22,(b-941)/48);l[c]-=d*4.68*z*T*.001,l[c+1]+=(.041*(941-b)*D-.8*z)*T*.001,l[c+2]-=(2.62+1.84*D-2.65*x)*T*.001,r[c]+=d*3.25*z*T*.001,r[c+1]+=(1.33*z-.026*(941-b)*D)*T*.001,r[c+2]+=(.16+.83*z)*T*.001}{let S=j0(I((23.8-u)/11.1,0,1)),C=j0(I((b-939)/3,0,1)),T=j0(I((b-944)/89,0,1))*(.39+.61*m),z=S*wt(0,(b-941)/48)*m;a[c]-=d*z*63e-5,a[c+1]+=(z*(.84-6.54*C)-3.87*T)*.001,a[c+2]+=(T*1.83-z*.68+8.29*x*S)*.001}if(!m)continue;let v=wt((u-21)/12,(p+71)/11.5),y=wt(u/18,(p+71.5)/7),g=wt(u/34,(p+92)/19),w=wt((u-36)/18,(p+32)/16),M=wt((u-18)/18,(p-17.5)/8.2),k=wt((u-38)/16,(p-24)/8.3),P=wt((u-11.2)/7.7,(p+43)/9),A=wt((u-47)/12,(p+3)/13);s[c]+=(-2.22*M-.62*v-.83*k)*d*m*.001,s[c+1]+=(-3.43*M+.67*k-1.65*v+.4*g-.43*A)*m*.001,s[c+2]+=(-1.11*M-.71*y-.87*k)*m*.001,i[c]+=(3.45*v+.82*w+.49*P)*d*m*.001,i[c+1]+=((3.61+.016*f)*v+1.2*y+2.92*w+.84*k+1.43*A+.77*P)*m*.001,i[c+2]+=(2.69*v-.84*y-1.83*w+.72*g)*m*.001}for(let c of n){let f=kr(c,t.index.array);for(let p=0;p<c.length;p++)c[p]-=e[p],f[p]-=o.array[p];t.morphAttributes.position.push(new R0(c,3)),t.morphAttributes.normal.push(new R0(f,3))}}var Uc=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],_n=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),Nc;function Oc(){let t=[],e=[],o=[];for(let a of[-1,1]){let l=-.045,r=87.59;for(let[c,[f,p,h,u,d]]of Uc.entries()){let m=Math.cos(u),b=Math.sin(u),x=l+.5*f*m,v=r-.5*f*b-.5*h,y=-72.78+d+a*(c===1?.18:.055);for(let g=0;g<=12;g++){let w=(g/12-.5)*Math.PI,M=_n(Math.cos(w),.285),k=(_n(Math.sin(w),.459)+1)*.5;for(let P=0;P<=24;P++){let A=2*Math.PI*P/24,S=_n(Math.sin(A),.659),C=_n(Math.cos(A),.792),T=.5*f*M*S*(1-.061*k),z=.5*h*M*C+k*.61,D=y+(.231+.078*c)*S*S+.158*S+(c===2?.69*Math.abs(S):0),j=t.length/3;t.push((x+m*T+b*z)*a*.001,(D+p*k)*.001,-(v-b*T+m*z)*.001);let G=(.43+.57*Math.max(C,0))*(1.13-.9*k)*(1-.186*c);if(e.push(G*.377,G*.311,G*.258),P&&g){let B=j-24-1;a>0?o.push(B-1,j-1,j,j,B,B-1):o.push(B-1,B,j,j,j-1,B-1)}}}l+=f*m-.083,r-=f*b}}let i=new s0;return i.setAttribute("position",new W(t,3)),i.setAttribute("color",new W(e,3)),i.setIndex(o),i.computeVertexNormals(),i}function E1(){let t=new O(Nc??(Nc=Oc()),new p0({vertexColors:!0,side:X,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var Vr={a:[.94,.03,.11],ae:[.69,0,.61],eo:[.79,.09,.07],e:[.59,.015,.67],o:[.52,.85,0],u:[.36,1,0],eu:[.31,.02,.33],i:[.33,0,.93]},En=[0,0,0],Xc=["a","ae","ia","iae","eo","e","ieo","ie","o","oa","oae","oe","io","u","ueo","ue","ui","iu","eu","eui","i"],Qc=new Set([6,7,8,17]),Yc=new Set([10,14,16,17,18,26]),Zc={jaw:0,round:0,spread:0,drive:0,seal:0,index:-1},Kc=t=>t*t*(3-2*t),Uo=(t,e,o)=>t+(e-t)*o,$c=t=>Math.min(1,Math.max(0,t));function Jc(t){let e=t.codePointAt(0)-44032;if(!(e>=0&&e<11172))return null;let o=Math.floor(e/588),n=Math.floor(e%588/28),s=e%28,i=Xc[n],a=Vr[i]?null:i==="eui"?"eu":i[0];return{onset:o,nucleus:n,coda:s,attack:Qc.has(o),release:Yc.has(s),glide:a?Vr[a]:null,vowel:Vr[a?i.slice(a.length):i]}}function No(t,e=1/0){let o=[],n=[],s=0,i=0;for(let c of t.normalize("NFC").replaceAll("219번","이백십구번").replace(/[0-9]/g,f=>"영일이삼사오육칠팔구"[+f])){let f=Jc(c);if(f){let p=1+(f.coda?.094:0)+(f.glide?.091:0);o.push({...f,letter:c,index:i,units:s,step:p}),s+=p}else/[.,…!?，]/.test(c)?s+=c===","?.52:.88:/\s/.test(c)&&(s+=.135);i++}let a=Math.min(.266,Math.max(0,e)/(s+.98)),l=(c,f,p=1,h=0)=>{let[u,d,m]=f;n.push({at:c*a,jaw:u,round:d,spread:m,drive:p,seal:h})};l(0,En,0);for(let[c,f]of o.entries()){let p=.42+f.units,h=p+f.step,u=o[c+1];f.start=p*a,f.stop=h*a;let[d,m,b]=f.vowel;f.attack||o[c-1]?.release&&p-o[c-1]?.stop/a<.33?l(p,[0,.1*m,.04*b],1,1):f.glide?l(p,[.23,f.glide[1]*.83,f.glide[2]*.73]):l(p,[Math.min(.24,d*.46),m*.53,b*.51]),f.glide&&f.attack&&l(p+.22,[.22,f.glide[1]*.86,f.glide[2]*.67]),f.peak=(p+.53*f.step)*a,l(p+.53*f.step,f.vowel),f.release?l(h-.112,En,1,1):!u||u.units-f.units-f.step>.34?l(h-.017,[.065,m*.16,b*.16]):u.attack?l(h-.07,En,1,1):l(h-.195,[d*.72,m*.69+.21*u.vowel[1],b*.66+.24*u.vowel[2]])}let r=(o.at(-1)?.stop??0)+.38*a;return l(r,En,0),{text:t,beats:o,frames:n,end:r}}function Oo(t,e){if(!t||!(e>=0&&e<t.end))return Zc;let o=0,n=t.frames.length-1;for(;n-o>1;){let r=o+n>>1;t.frames[r].at<=e?o=r:n=r}let s=t.frames[o],i=t.frames[n],a=Kc($c((e-s.at)/(i.at-s.at))),l=t.beats.find(r=>r.start<=e&&e<r.stop);return{jaw:Uo(s.jaw,i.jaw,a),round:Uo(s.round,i.round,a),spread:Uo(s.spread,i.spread,a),drive:Uo(s.drive,i.drive,a),seal:Uo(s.seal,i.seal,a),index:l?.index??-1}}var U1=new WeakMap;function tl(t){if(t?.who!=="haesol"||!t.line)return null;let e=U1.get(t);if(!e){let n=t.duration??t.left;e={timing:No(t.line,n),total:n},U1.set(t,e)}let o=Oo(e.timing,e.total-t.left);return o.drive?o:null}var Re=[{text:"별아, 내 말 들리니?",time:4.4,feeling:-.81,gaze:.48,nod:-.049},{text:"나 지금 삼성역이야.",time:3.32,feeling:-.32,gaze:-.51,nod:.073},{text:"보라색 우산 기억나?",time:3.85,feeling:.34,gaze:.35,nod:-.024},{text:"오늘은 내가 마중 갈게.",time:4.21,feeling:.74,gaze:-.16,nod:.072}],Xo=0;for(let t of Re)t.start=Xo,t.score=No(t.text,Math.min(2.85,t.time-1.09)),Xo+=t.time;var N1=t=>Math.min(1,Math.max(0,t)),_r=t=>(t=N1(t),t*t*(3-2*t)),Wr=(t,e)=>_r(1-Math.abs(t)/e);function Un(t){let e=(t%Xo+Xo)%Xo,o=Re.findIndex(m=>e<m.start+m.time),n=o<0?0:o,s=Re[n],i=Re[(n+3)%4],a=e-s.start,l=.165,r=Oo(s.score,a-l),c=N1(a/s.time),f=Wr(c-.796,.235),p=Wr(a-.56,.433)+.55*Wr(a-1.98,.471),h=_r((a+.02)/.51),u=i.feeling+(s.feeling-i.feeling)*h,d=i.gaze+(s.gaze-i.gaze)*_r(a/.26);return{...r,idx:n,text:s.text,progress:c,elapsed:a,expression:u*(.86+.13*p),gaze:d*(.7+.3*p)-.36*f*(n%2?-1:1),pitch:s.nod*p-.037*f,turn:.061*(d-s.gaze*f)+.047*f,lean:(.034*p-.056*f)*(n%2?-1:1),down:3.64*f-1.23*p,listening:a>=s.score.end+l}}var yo=t=>Math.min(1,Math.max(0,t)),Qo=t=>t*t*(3-2*t);function O1(t,e,o=1.78){let n=Math.max(0,-t),s=Math.max(0,t),i=Math.max(-.028,Math.min(.058,(o-1.78)*.0106)),a=.178+.056*n+.026*s+i,l=.065+.033*n+.084*s-.49*i,r=yo(e);return[a+(.782-a)*r,l+(.247-l)*r]}function X1(t,e=0,o=0){let n=(s,i,a,l)=>{let r=((t-s)%15.94+15.94)%15.94;return r>=i+a+l?0:r<i?Qo(r/i):1-Qo(yo((r-i-a)/l))};return Math.max(Qo(yo(e)),(1-.91*yo(o))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function Q1(t,e,o,n){let s=(t%11.18+11.18)%11.18,i=(c,f)=>Qo(yo((s-c)/.064))-Qo(yo((s-f)/.09)),a=i(1.317,2.224)-.73*i(5.39,6.43)+.66*i(8.55,9.98),l=i(3.8,4.27)+.68*i(8.65,9.07),r=(1-.38*Math.abs(o))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*e+r*(3.86*a+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+r*(3.96*l+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*o))]}function Nn(t,e){let o=(t>0?89+164*e:98+159*e)*t,n=Math.pow(Math.max(0,Math.sin(e*Math.PI)),.723),s=(t>0?589.75:590.2)-20.34*e+1.39*Math.sin(2*Math.PI*e),i=s-(45.27-2.63*e)*n,a=s+(16.81+1.88*e)*n;return{x:o,top:i,bottom:a,edge:n}}var Y1=t=>t>0?169.65:-175.05;var el=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,ol=`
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
`;function Z1(t,e,o){let n=[],s=[],i=[],a=[];for(let v of[-1,1])for(let y=0;y<=20;y++)for(let g=0;g<=56;g++){let w=g/56,M=y/20,{x:k,top:P,bottom:A,edge:S}=Nn(v,w),C=P+(A-P)*M,T=n.length/3,z=S*Math.sin(Math.PI*M);n.push(Kt(k*o,C)*.001,$t(C)*.001,e(k,C)-315e-6-764e-6*z),s.push(w,M),i.push((Kt(k*o,C)-Kt(Y1(v)*o,565))/o,($t(v>0?568.1:568.9)-$t(C))/o),g&&y&&a.push(T-56-2,T-1,T,T,T-56-1,T-56-2)}let c=new s0;for(let[v,y,g]of[["position",n,3],["uv",s,2],["region",i,2]])c.setAttribute(v,new W(y,g));c.setIndex(a);let f={value:new pn},p={value:0},h={value:new U},u={value:0},d=new E0({uniforms:{gaze:f,shield:p,irisMotion:h,evening:u},side:X,transparent:!0,depthWrite:!1,vertexShader:el,fragmentShader:ol}),m=new O(c,d);m.name="Haesol • corneas",m.onBeforeRender=(v,y)=>{u.value=y.userData.depot?0:ue.value},t.add(m);let b=.025,x=-1;return(v,y,g,w,M,k)=>{let P=Math.min(.12,Math.max(0,v-x));x=v,f.value.set(...Q1(v,y,M,k));let A=(g?.046:0)+u.value*.076+.018*Math.sin(.914*v);b+=(A-b)*(1-Math.exp(-P*4.67));let S=O1(M,w,f.value.y);return h.value.set(...S,b),p.value=g?1:0,m.visible=w<.934,S}}var K1="data:image/webp;base64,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";var $1="./media/haesol-face.jpg?v=6057b6d96159";var Er,rl=`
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
`,sl=`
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
`,al=`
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
`,il=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,cl=`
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
`;function J1(t=!1){Er||(Er=zn($1,K1,[187,133,106],4,"face"));let e=new p0({map:Er}),o={value:0},n={value:new U};return e.userData={helmet:o,expression:n},e.onBeforeCompile=s=>{s.uniforms.cover=o,s.uniforms.field={value:t?1:0},s.uniforms.expression=n,s.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),s.fragmentShader=rl+s.fragmentShader.replace("#include <map_fragment>",sl).replace("#include <normal_fragment_maps>",al).replace("#include <lights_phong_fragment>",il).replace("#include <opaque_fragment>",cl)},e}var ta;function Nr(t,e){let[o,n]=lo(e);return wn(t*Mt,e,o,n)*.001}function ea(t,e,o){let a=new Float32Array(3066),l=new Float32Array(1022*2),r=new Float32Array(1022*2),c=[],f=Array.from({length:73},(A,S)=>Nn(e,S/72));for(let A of[0,7])for(let S=0;S<6;S++)for(let C=0;C<72;C++){let T=C+(S+A)*73;c.push(T,T+1,T+73,T+1,T+73+1,T+73)}let p=new s0;p.setAttribute("position",new R0(a,3).setUsage(ur)),p.setAttribute("uv",new R0(l,2)),p.setAttribute("lidFold",new R0(r,2)),p.setIndex(c);let h=new O(p,o);h.frustumCulled=!1,t.add(h);let u=[],d=[],m=[],b=[],x=A=>{let S=Math.sin(A*5.12837+e*2.43)*149.459;return S-Math.floor(S)};for(let A of[!1,!0])for(let S=A?13:7;S<71;S++){if(A&&x(S*11.32)<.69)continue;let C=S/72,T=x(S*31),z=x(Math.floor(S/3)+43),D=x(S*13.43)-.5,j=u.length*5;u.push({i:S,lower:A,spread:e*(C*C*.46+.045+.192*(z-.5)+D*.172+.065*(1-S%3)),width:(A?45e-6:101e-6)+(A?38e-6:61e-6)*T,length:((A?55e-5:.00181)+(A?.00129:.00279)*Math.sin((C-.12)*2.82))*(.63+.41*T+.205*z),rnd:T,sway:D}),m.push(j,j+1,j+2,j+1,j+2,j+3,j+2,j+3,j+4),d.push(...Array(15).fill(0));for(let G=0;G<5;G++){let B=(A?.053:.014)+.009*T+(G===4?.029:0);b.push(B*1.36,B*.68,B*.59)}}let v=u.length*5;for(let A=0;A<73;A++){d.push(0,0,0,0,0,0),b.push(.017,.006,.007,.026,.012,.011);let S=v+A*2;A>0&&m.push(S-2,S-1,S,S-1,S,S+1)}let y=new s0;y.setIndex(m);let g=new W(d,3).setUsage(ur);y.setAttribute("position",g),y.setAttribute("color",new W(b,3));let w=new O(y,new r0({vertexColors:!0,side:X}));w.frustumCulled=!1,t.add(w);let M=-1,k=-1,P=-1;return(A,[S,C])=>{if(!(M===A&&Math.abs(S-k)<.0028&&Math.abs(C-P)<.0028)){M=A,k=S,P=C;for(let T=0;T<=72;T++){let{x:z,top:D,bottom:j,edge:G}=f[T],B=j-D,F=D+B*S,_=j-B*C;for(let V=0;V<14;V++){let E=V<7,K=(E?V:13-V)/6,a0=E?D-12-7*G*A:j+7+4*G*A,Q=E?F+.85:_-.84,e0=a0+(Q-a0)*K,y0=11e-6+.00124*G*j0(Math.min(1,K*(1.17+.26*A)))+35e-5*G*(E?1:.28)*Math.sin(K*Math.PI)**2+455e-6*G*A*Math.sin(K*Math.PI)**2,i0=T+V*73;a[3*i0]=Kt(z*Mt,e0)*.001,a[3*i0+1]=$t(e0)*.001,a[3*i0+2]=Nr(z,e0)-y0,l[2*i0]=(634-.993*z)/1254;let h0=E?a0+16*K:a0-8*K;l[2*i0+1]=1-h0/1254,r[2*i0]=T/72,r[2*i0+1]=(E?1:-1)*(1+K)}}for(let T=0;T<u.length;T++){let{i:z,lower:D,length:j,spread:G,width:B,rnd:F,sway:_}=u[T],V=3*(z+(D?7:6)*73),E=a[V]+_*255e-6,N=a[V+1],K=a[V+2]-6e-5,a0=j*(D?-.46-.14*F:.324+.293*F-.823*A),Q=j*G,e0=D?-44e-6:-32e-5,y0=T*5;g.setXYZ(y0,E-B,N,K),g.setXYZ(y0+1,E+B,N,K),g.setXYZ(y0+2,E+Q*.4-B*.76,N+a0*.3+e0,K-j*.57),g.setXYZ(y0+3,E+Q*.4+B*.76,N+a0*.3+e0,K-j*.57),g.setXYZ(y0+4,E+Q,N+a0,K-j)}for(let T=0;T<73;T++){let z=3*(T+438),j=59e-5*f[T].edge*(.57+.78*T/72),G=v+T*2,B=a[z+2]-165e-6;g.setXYZ(G,a[z],a[z+1]-22e-6,B),g.setXYZ(G+1,a[z],a[z+1]+j,B-9e-5)}g.needsUpdate=!0,p.attributes.position.needsUpdate=p.attributes.uv.needsUpdate=!0,p.computeVertexNormals()}}}var Ur;function ll(t,e){if(!Ur){let n=new s0,s=[],i=[],a=[],l=r=>{let c=Math.sin(r*123.456)*83.718;return c-Math.floor(c)};for(let r of[-1,1])for(let c=0;c<122;c++){let f=(c+l(c*8+r))/122,p=12.4+44*f,h=499-22*f-18*Math.sin(f*Math.PI)+9.5*Math.cos(f*2.85)-22*l(c+r*634),u=3.2+3.6*l(c*117)+2.44*Math.sin(Math.PI*f),d=.18+Math.min(1,f*3.45)*.83,m=25.6*Math.exp(-f*3.42)+3.3-16.2*f,b=.033+.053*l(c*52+.43);for(let x=0;x<=3;x++){let v=x/3,y=(p+u*v*d)*r,g=h-(m+5.8*(l(c*131.4+r)-.5))*v-(3.5+3.7*l(c+78))*Math.sin(Math.PI*v);for(let w of[-1,1]){let M=g+w*b*(1-v*.97)/Mt,k=s.length/3;s.push(Kt(y,M)*.001,$t(M)*.001,Nr(y/Mt,M)-(24e-5+51e-5*Math.sin(Math.PI*v))),i.push(.526,M,0),x&&w===1&&a.push(k-3,k-2,k,k,k-1,k-3)}}}n.setAttribute("position",new W(s,3)),n.setAttribute("land",new W(i,3)),n.setIndex(a),n.computeVertexNormals(),Hr(n),Ur=n}let o=new O(Ur,new r0({color:3086870,side:X}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function oa(t,e=!1){ta??(ta=_1());let o=J1(e),n=new O(ta,o);n.name="Haesol • face",t.add(n),ll(t,n),t.add(E1());let s=new p0({map:o.map,side:X,emissive:3414294,specular:1971217,shininess:23});s.userData.shut={value:0},s.onBeforeCompile=l=>{l.uniforms.shut=s.userData.shut,l.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
margin=lidFold;lidPoint=position;`),l.fragmentShader=`varying vec2 margin;varying vec3 lidPoint;uniform float shut;
`+l.fragmentShader.replace("#include <map_fragment>",`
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
    `)};let i=Z1(t,Nr,Mt),a=[ea(t,1,s),ea(t,-1,s)];return(l,r,c=0,f=0,p=0,h=0,u)=>{n.morphTargetInfluences[2]=I(p,0,1),n.morphTargetInfluences[3]=u?.round||0,n.morphTargetInfluences[4]=u?.spread||0,o.userData.expression.value.set(c,p,u?.heat||0),n.morphTargetInfluences[0]=I(-c,0,1),n.morphTargetInfluences[1]=I(c,0,1),o.userData.helmet.value=r?1:0;let d=X1(l,h,u?.attention);s.userData.shut.value=d;let m=i(l,f,r,d,c,u);for(let b of a)b(d,m)}}var go=t=>{let e=new Y;return t.add(e),e},On=t=>new ce(t.map(e=>new U(...e))),na=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function ra(t,e,o){let n=[],s=[];for(let a=0;a<=o;a++)for(let l=0;l<=e;l++){n.push(...t(l/e,a/o));let r=n.length/3-1;l&&a&&s.push(r-e-2,r-1,r,r,r-e-1,r-e-2)}let i=new s0;return i.setAttribute("position",new W(n,3)),i.setIndex(s),i.computeVertexNormals(),i}function sa(t=!1){let e=[],o=0,n=0;function s(a,l,r=.92,c=.015,f=null,p=1.17,h=12,u=6){e.push({points:a,base:l,root:r,tip:c,color:f,w:p,res:h,rad:u}),o+=(h+1)*u,n+=h*u*6}function i(a){let l=new s0,r=(j,G,B=Float32Array,F=!1)=>{let _=new B(o*G);return l.setAttribute(j,new R0(_,G,F)),_},c=r("position",3),f=r("normal",3),p=r("color",3),h=r("fibre",4),u=r("wisp",3),d=t&&r("skinIndex",4,Uint16Array),m=t&&r("skinWeight",4),b=!t&&r("brush",4,Int16Array,!0),x=o>65535?new Uint32Array(n):new Uint16Array(n);l.setIndex(new R0(x,1));let v=l.sheets=[],y=32767/.002,g=new M0,w=0,M=0,k=0,P=[],A=[],S=[],C=[];for(let{points:j,base:G,root:B,tip:F,color:_,w:V,res:E,rad:N}of e){let K=On(j),a0=K.computeFrenetFrames(E,!1),Q=K.getLength();v.push({vertex:w,offset:M,n:N,m:E,wrap:!0,radius:G}),k++,g.set(_||na[Math.floor(Z(k*18)*na.length)]);let e0=Z(k*74.31),y0=Math.sqrt(V);for(let i0=0;i0<N;i0++){let h0=i0*2*Math.PI/N;P[i0]=Math.cos(h0),A[i0]=Math.sin(h0);let F0=P[i0]/V;S[i0]=1/Math.sqrt(F0*F0+A[i0]*A[i0]),C[i0]=.19*Z(k*34+i0)}for(let i0=0;i0<=E;i0++){let h0=i0/E,F0=G*(B+(.99-B)*Math.sin(Math.PI*h0))*(1-(1-F)*h0**2.62),Et=K.getPointAt(h0),ut=a0.normals[i0],B0=a0.binormals[i0],g0=a0.tangents[i0],zt=t?L1(h0*Q):null;for(let et=0;et<N;et++,w++){let Q0=3*w,L=4*w,$=P[et],o0=A[et],u0=$/V,f0=$*F0*V,R=o0*F0;c[Q0]=Et.x+ut.x*f0+B0.x*R,c[Q0+1]=Et.y+ut.y*f0+B0.y*R,c[Q0+2]=Et.z+ut.z*f0+B0.z*R,f[Q0]=(ut.x*u0+B0.x*o0)*S[et],f[Q0+1]=(ut.y*u0+B0.y*o0)*S[et],f[Q0+2]=(ut.z*u0+B0.z*o0)*S[et],h[L]=g0.x,h[L+1]=g0.y,h[L+2]=g0.z,h[L+3]=e0,u[Q0]=$,u[Q0+1]=o0,u[Q0+2]=h0,t?(d[L]=zt[0],d[L+1]=zt[1],m[L]=1-zt[2],m[L+1]=zt[2]):(b[L]=Math.round((ut.x*f0+B0.x*R)*y),b[L+1]=Math.round((ut.y*f0+B0.y*R)*y),b[L+2]=Math.round((ut.z*f0+B0.z*R)*y),b[L+3]=Math.round(F0*y0*y));let I0=.61+.34*h0+C[et];if(p[Q0]=g.r*I0,p[Q0+1]=g.g*I0,p[Q0+2]=g.b*I0,i0){let Ut=et+1===N?w+1-N:w+1;x[M++]=w-N,x[M++]=Ut-N,x[M++]=Ut,x[M++]=Ut,x[M++]=w,x[M++]=w-N}}}}let T=R1(!t);if(t)return F1(a,l,T);let z=n0(a,l,T),D=new rt;return z.onBeforeRender=j=>{T.userData.pixels.value=j.getCurrentViewport(D).w},z.userData.keep=!0,z}return{line:s,make:i}}function fl(t,e=!1){let o=go(t),n=sa(),s=sa(!0);if(W1(o,n),e)for(let r of[-1,1])for(let c=0;c<68;c++){let f=Z(c*319+r),p=Z(138+c*.442+r),h=c>48,u=r<0?.081:.039,d=h?.009+.018*f:.009*f,m=[[r*(.019+.016*p),.094+p*.003,-.022-.009*f],[r*(.038+.012*p),.086+f*.008,-.061],[r*(.051+.009*p),.066+f*.007,-.078-.003*p],[r*(.06+.006*p+d*.34),.043+f*.005,-.079+.008*p],[r*(.061+.009*p+d*.64),.012-.005*p,-.073+.009*p],[r*(.062+.006*p+d*.67),-.011-u*.28,-.066+.008*p],[r*(.056+.008*p+d),-.008-u*(.79+.27*p),-.064+.016*f]];n.line(m,h?155e-6:44e-5+46e-5*f,.23,.007,c%8===0?4796460:null,1.39,19,4)}n.make(o);let i=go(t);i.position.set(0,e?-.012:-.033,.111);let a=48;for(let r=0;r<a+112;r++){let c=r>=a,f=r*2.39995,p=Z(r+614),h=Z(r*9-12),u=Z(r+231),d=c?1.05+.226*p:Math.sqrt((r+1)/a),m=.32*(u-.37),b=.002+.007*p,x=(Math.sin(f)*.5+.5)*.58+.42*h,v=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+h*.03,-.238-u*.079,.213+.031*p,.039,.044]].map(([y,g,w,M,k],P)=>{let A=P/7,S=f+m*P+.23*Math.sin(A*6.4+h),C=Math.cos(S)*d,T=Math.sin(S)*d,z=b*A*Math.sin(11*A+f);return[y+M*C+z,g+k*T*(1-A*A*.9)-x*.013*A*A,w+k*T*A+z*.44]});s.line(v,c?169e-6+h*465e-6:.00624+.0054*h,c?.31:.535,.009,r%19===11?4859940:null,c?1.1:1.358,c?22:32,c?4:7)}if(e){for(let r=0;r<68;r++){let c=Z(721+r),f=c-.5,p=Z(r*7+231);s.line([[0,0,.011],[.017+f*.063,.042-p*.024,.061],[.068+f*.088,-.023,.136+p*.032],[.089+f*.121,-.111,.225+p*.013],[.034+f*.086,-.232,.204+.071*p],[f*.081,-.316-p*.067,.156+.052*p]],64e-5+p*.00166,.16,.009,r%8?null:5583655,1.32,22,5)}for(let r=0;r<5;r++){let c=n0(i,new ze(.022+.001*r,.003,7,27),L0(r%2?4467497:12871986),.004+r*.001,.002+r*.001,.013+.004*r);c.rotation.y=.16}}let l=s.make(i);H(i,.003,.004,.013,.0248,.0242,.018,4595488);for(let r=0;r<6;r++){let c=n0(i,new ze(.0208+4e-4*r,.00269,9,46),L0(r===1||r===5?12409640:r%2?5384997:7420201),.0011*r,.0015+.00131*r,.002+.0046*r);c.rotation.set(-.193,.164+.091*Math.sin(r*3.23),0),c.scale.y=.963}return t0(i),function(r,c,f,p,h,u){let d=-h*.503+Math.sin(f-.96)*.211*p+.031*Math.sin(r*2.31)+.27*u,m=Math.sin(f*2-1)*.185*p-.028*Math.cos(r*2)-.207*p-.289*u;l(c,d,m)}}function pl(t){let e=go(t),o=e1(1253170),n=725536,s=15491102,i=8291476,a=z0(6094841);function l(d,m,b=1){let x=Math.cos(d),v=Math.sin(d),y=(1.647-.422*x+.218*(1-x*x))*m+.002;return[b*.101*Math.sin(y)*v,.015+.135*b*Math.cos(y),.007-.123*b*Math.sin(y)*x]}let r=(d,m,b,x)=>n0(e,ra((v,y)=>l((.5-v)*Math.PI*2,d+y*(m-d),b),72,21),x);r(.01,1,1,o),r(.953,1.025,1.009,L0(n));let c=(d,m,b)=>n0(e,new Ke(On(d),Math.max(8,d.length),m,6),L0(b)),f=(d,m,b,x,v)=>c(Array.from({length:49},(y,g)=>l(d+(m-d)*g/48,b,1.012)),x,v);f(-Math.PI,Math.PI,.966,.0022,i),f(2,4.28,.872,.0047,s);for(let d of[-1,1]){let m=[];for(let y=-12;y<=12;y++){let g=y/12;m.push(l((g<0?Math.PI:0)+d*(.271+Math.abs(g)*.06),Math.abs(g)*.678+.057,1.01))}c(m,.002,15628334);let b=d*.091;H(e,b,4e-4,-.003,.017,.058,.048,n);for(let[y,g,w,M]of[[.008,.042,.024,i],[.021,.036,.012,n],[.029,.026,.006,s],[.033,.015,.003,2764868]])n0(e,new nt(g,g,w,32),L0(M),d*(.09+y),.003,-.005).rotation.z=1.571;for(let y=0;y<6;y++){let g=y*Math.PI/3;H(e,d*.118,.003+Math.sin(g)*.032,-.005+Math.cos(g)*.032,.002,.002,.002,i)}let x=On([[b,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),v=new Ke(x,15,.0066,6);n0(e,v,L0(n)),q(e,d*.061,-.102,-.029,.014,.024,.024,d>0?s:n,.004),q(e,d*.064,.065,-.082,.021,.008,.009,a,.002).rotation.y=-d*.72}let p=new p0({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:X});function h(d,m){let b=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(b)*.119*x,.006+Math.cos(b)*.059+.083*m,.002-Math.cos(b)*.149*x]}let u=n0(e,ra(h,42,11),p);u.renderOrder=4,u.userData.keep=!0;for(let d of[0,1])c(Array.from({length:32},(m,b)=>h(b/31,d)),.00166,i);return q(e,0,.054,.124,.077,.031,.017,n,.007),q(e,0,.053,.134,.06,.008,.007,a,.002),t0(e),e}function Or(t,e=!1){let o=go(t),n=oa(o,e),s=fl(t,e),i=pl(t),a=go(t),l=go(t);for(let c of[-1,1])H(a,c*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),H(a,c*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);H1(t);let r=1381667;H(l,.084,-.018,-.002,.011,.024,.017,r),H(l,.092,-.018,-.002,.004,.016,.011,3622241),n0(l,new Ke(On([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),L0(r)),H(l,.041,-.081,-.102,.011,.0065,.007,r),H(l,.036,-.081,-.108,.003,.002,.002,z0(7077868));for(let c=0;c<12;c++){let f=c/12*Math.PI*2;H(l,.096,-.018+.012*Math.cos(f),-.002+.008*Math.sin(f),7e-4,.00109,82e-5,527125)}return H(l,.096,-.018,-.002,.002,.0078,.0057,1318961),H(l,.0976,-.0145,-.002,.001,.001,.0027,z0(7077868)),t0(a),t0(l),{cap:i,update(c,f,p,h,u,d,m=!0,b=0,x=0,v=0,y=0,g){i.visible=m,n(c,m,b,x,v,y,g),s(c,f,p,h,u,d)}}}var Xr=(t,e)=>1-Math.exp(-t*e),ul={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function aa(){let t=0,e,o=0,n=0,s=0,i=0,a=0;return(l,r,c,f=0)=>{let p=c?.jump||ul,h=c?.dodge,u=h?.side||0,d=h?.load||0,m=h?.reach||0,b=h?.plant||0,x=h?.trail||0,v=c?.heading,g=e===void 0?0:U0(e,v??0);e=v;let w=c?.reset||Math.abs(g)>.81,M=I(Math.abs(r)/2.16,0,1),k=I((Math.abs(r)-1.71)/4.64,0,1),P=w?0:I(g/Math.max(1e-5,l*2.65),-1,1),A=I((r-t)/Math.max(l*18,.001),-1,1),S=Math.abs(r)<Math.abs(t)?Math.abs(A):0;w&&(n=0,s=0,o=0,a=0),t=r,o+=((w?0:A)-o)*Xr(l,17.82),n+=(P-n)*Xr(l,9.32),s+=(P-s)*Xr(l,19.46),a=Math.max(a*Math.exp(-l*7.72),S);let C=Math.abs(n)*(1-M);i+=l*(Math.min(Math.abs(P)+.29,1.17)*1.378),i-=Math.floor(i);let T=(1-f)*(1-p.tuck),z=(.038*a+.025*Math.abs(o)+.019*Math.abs(n)*k+.034*C)*T;return{dodge:h,shift:u*(.052*m-.058*d+.026*x),sink:z+.141*d+.147*m+.166*b+.061*x+.124*p.launch+.194*p.land,pitch:(-.169*o+.024*a)*T-.183*p.launch-.254*p.land-.18*p.tuck-.193*d-.249*m-.189*b,headTurn:-.276*s*T-u*(.371*d+.243*m-.099*b),twist:-.163*n*T+.241*p.tuck*p.lead+u*(.283*d-.412*m+.213*b),roll:-n*(.058+.064*M+.182*k)*T+u*(.092*d-.367*m+.174*b),look:s*T+u*(d+.46*m-.17*b),pivot:C,transfer:i,bank:n*T,spring:.197*p.launch+.71*p.tuck+.292*p.land+.67*m+.42*b,jump:p}}}function ia(t,e,o){let{jump:n,pivot:s,transfer:i,bank:a}=t,l=(i+(e===1?.5:0))%1,r=s*Math.pow(Math.max(0,Math.sin(2*Math.PI*l)),1.64),c=e===n.lead,f=n.tuck**1.14,p=n.launch,h=n.land,u=I(p+h+f*1.45,0,1),d=o*(1-u)+(c?-.244:.186)*f+e*(.061*p-.056*h)+e*a*s*Math.sin(l*2*Math.PI)*.066,m=(c?.362:.226)*f+r*.089,b=-(c?.23:.809)*f-r*.103;return{z:d,y:m,toe:b,settle:u,contact:!n.air&&r<.001,turn:a*s*(l-.5)*.37}}var Yo=t=>t*t*(3-2*t),lt=.416,Z0=.395;function ca(t){return .4-.04*I(t-2.5,0,1)-.03*I(t-3.5,0,1)-.087*I((t-4.5)/1.85,0,1)}function la(t){let e=I((t-2.36)/3.99,0,1),o=Yo(I((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*I(.48+t*.321,.48,1),s=(1-o)*.515+o*ca(t);return{sprint:e,stride:n,contact:s,run:o,speed:t}}function fa(t,e,o){let n=t*2-Math.floor(t*2),s=.85+.077*Math.sin(n*Math.PI)**2,i=2.36+3.99*e,a=Yo(I((i-2.36)/.14,0,1)),l=ca(i),r=.847-.057*e,f=(.868-.036*I((i-2.5)/2,0,1)+.005*I((i-4.5)/1.85,0,1)-r)/(1-Math.cos(l*Math.PI*2)),p=r+f*(1-Math.cos((n-l)*Math.PI*2));return .935+o*((1-a)*s+a*p-.935-.017*a*(1-a))}function pa(t,e,o,n,s,i=0,a=0,l=null){let{stride:r,contact:c,sprint:f}=t,p=(e+(o===1?0:.5))%1,h=r*c*.5,u,d=0,m=0;if(p<c)u=(p/c-.5)*c*r;else{let T=(p-c)/(1-c),z=Math.sin(T*Math.PI),D=Math.min(1.87,(1-c)*r);u=h*(1-2*Yo(T))+D*(2*T-1)*T*(T-1);let j=Math.sin(Math.pow(T,.731)*Math.PI);if(d=.102*z+.282*f*j**1.343,t.run>0){let G=I((t.speed-2.5)*.5,0,1),B=.692-.022*G-.019*I((t.speed-4.5)/1.85,0,1),_=p<B?(p-c)/(B-c):(1-p)/(1-B),V=Math.sin(Math.PI*.5*_)**2,N=.17+((92+27*G+12*I((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*V,K=lt*lt+Z0*Z0+2*lt*Z0*Math.cos(N),a0=.173-.025*G,Q=Math.sin(Math.PI*T);u+=t.run*(a0-u)*V*(.87-.75*Yo(I((p-B)/.236,0,1)));let e0=s-.13-Math.sqrt(Math.max(.018,K-u*u)),y0=Yo(I(Math.min(p-c,1-p)/.125,0,1));d+=(Math.max(.086*Q,e0)-d)*t.run*y0}m=Math.max(-.438*z-.605*f*j+.201*Math.sin((T-.561)*Math.PI*2)*z,-d*4.24)}u=((u-a*.086)*n+.296*a*o+.081*o*Math.sin(i))/Math.cos(i),m*=n;let b=n*d,x=0,v=0,y=!0;if(l){let T=ia(l,o,u);u=T.z,b=b*(1-T.settle)+T.y,x=T.toe,v=T.turn,y=T.contact,m=m*(1-T.settle)+x}let g=l?.dodge,w=0;if(l?.ready&&(w+=o*.051*l.ready-.027*l.rest,u+=o*.104*l.ready),g){let T=o===g.side,z=I(g.load+g.reach+g.trail+g.plant,0,1);w=o*(T?.031*g.load+.295*g.reach+.16*g.plant:.127*g.load+.213*g.reach+.11*g.trail),u=u*(1-.88*z)+(T?-.106:.151)*z,b=b*(1-z)+(T?.142*g.reach:.179*g.trail),m=m*(1-z)-(T?.062*g.reach:.351*g.trail),y=b<.007,v=g.side*(T?.226:.487)*z}let M=Math.sqrt(Math.max(.001,(lt+Z0-.002)**2-u*u)),k=s-.031-.099-b,P=Math.min(M,w?Math.hypot(k,w):k),A=w?Math.atan2(w,k):0,S=Math.acos(I((P*P+u*u-lt*lt-Z0*Z0)/(2*lt*Z0),-1,1)),C=Math.atan2(-u,P)+Math.atan2(Z0*Math.sin(S),lt+Z0*Math.cos(S));return{phase:p,support:p<c&&y,turning:v,spread:A,lateral:w,plantar:b,z:u,y:P,pitch:m,thigh:C,knee:-S,ankle:m+S-C,lift:d}}var hl=new q0,ua=new ie,Zo=new U;function dl(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let s=0;s<n.count;s++)Zo.fromBufferAttribute(n,s).applyMatrix4(o.matrix),Zo.y<.046&&e.push(Zo.x,Zo.y,Zo.z)}return new Float32Array(e)}function ml(t,e,o){let{thigh:n,shin:s,foot:i}=o;n.updateMatrix(),s.updateMatrix(),i.updateMatrix();let a=hl.copy(e.matrix).multiply(n.matrix).multiply(s.matrix).multiply(i.matrix).elements,l=o.sole??(o.sole=dl(i)),r=t.u+t.across*a[12]+t.back*a[14],c=t.across*a[0]+t.back*a[2],f=t.across*a[4]+t.back*a[6],p=t.across*a[8]+t.back*a[10],h=t.base+.009+a[13],u=2;for(let d=0;d<l.length;d+=3){let m=l[d],b=l[d+1],x=l[d+2],v=r+c*m+f*b+p*x;u=Math.min(u,h+a[1]*m+a[5]*b+a[9]*x-mr(v))}return u}function ha(t,e,o,n,s){let i=Math.sign(-o.back),a=Math.abs(o.back);if(a<.74)return e;let l=s>3.22?2:1,r=2*to*l/a,c=Je[1]-Je[0]-13*to,f=o.u-Je[0]-.5*to+i*.067;for(let u=1;u<3;u++)f-=c*I((o.u-Je[u]+1.86)/1.86,0,1);l===2&&(t.contact=Math.min(t.contact,.224));let p=.5*t.contact+i*f/(2*to*l),h=p-e-Math.round(p-e);return t.stride=r,(e+I(h,-n*2.94,n*2.94)+2)%1}function da(t,e){let o=Math.min(...Je.map(n=>Math.max(n-t.u,0,t.u-n-10*to)));return I(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function ma(t,e,o,n,s){t.updateMatrix();let i=0;for(let a of e){let{pose:l,thigh:r}=a,f=.004-ml(n,t,a),p=l.support?0:Math.min(1,l.plantar*12),h=Math.max(f,f*(1-p)+p*.084),u=Math.cos(r.rotation.z),d=Math.sqrt(Math.max(.001,(lt+Z0-.002)**2-l.z**2)),m=l.y-(s.air?Math.max(0,h):h)/u;l.support&&(i=Math.min(i,(d-m)*u)),a.rise=h,a.drop=Math.min(m,l.support?1/0:d)}t.position.y+=i;for(let a of e){let{thigh:l,shin:r,foot:c,pose:f,contact:p}=a,h=I(a.drop+i/Math.cos(l.rotation.z),.01,lt+Z0-.002),u=Math.acos(I((h*h+f.z**2-lt**2-Z0**2)/(2*lt*Z0),-1,1));ua.copy(l.quaternion).multiply(r.quaternion).multiply(c.quaternion),l.rotation.x=Math.atan2(-f.z,h)+Math.atan2(Z0*Math.sin(u),lt+Z0*Math.cos(u)),r.rotation.x=-u,c.quaternion.copy(l.quaternion).multiply(r.quaternion).invert().multiply(ua),f.y=h,f.thigh=l.rotation.x,f.knee=-u,p.position.y+=a.rise}o.position.y=.032+mr(n.u)-n.base}function xa(t){let e=P0((t-2.87)/1.68),o=P0((t-3.16)/.65),n=P0((t-5.2)/1.56),s=P0((t-.04)/1.24)*(1-n);return{ease:e,end:n,active:s,pitch:-.104+.167*e-.055*Math.sin(3.32*t)*o-.132*n,yaw:.205-.283*e+.222*n,lean:-.045-.072*s+.041*o}}var xl=new U(0,-1,0),He=new U,Ve=new U,Xn=new U,Qr=new U,Ko=new U,$o=new U,Qn=new U,bl=new q0,Yr=new ie,Zr=new ie,vl=new ie().setFromEuler(new dn(-2.49,.37,.02));function ba({shoulder:t,elbow:e,hand:o},n,s,i=1){let a=4*i*(1-i);He.set((s?.1245:.098)+.05625,(s?.003:-.018)-.10235,(s?-.005:-.002)-.09312),He.applyQuaternion(n.quaternion).add(n.position),He.lerp(Ve.set(.183,-.094,-.094),1-i),He.x+=(.022+.096*i*i)*a,He.z-=.131*a,Zr.copy(n.quaternion).multiply(vl);let l=e.position.length(),r=o.position.length();Ve.subVectors(He,t.position);let c=Math.min(l+r-.001,Math.max(Math.abs(l-r)+.001,Ve.length()));Ve.normalize();let f=(l*l-r*r+c*c)/(2*c);Xn.set(.196,-1,.396-1.111*i),Xn.addScaledVector(Ve,-Xn.dot(Ve)).normalize(),Qr.copy(t.position).addScaledVector(Ve,f).addScaledVector(Xn,Math.sqrt(Math.max(0,l*l-f*f))),t.quaternion.setFromUnitVectors(xl,$o.subVectors(Qr,t.position).normalize()),Ko.set(1,0,0).applyQuaternion(Zr),Ko.lerp(Qn.set(1,0,0),1-i),$o.subVectors(Qr,He).normalize(),Qn.crossVectors(Ko,$o).normalize(),Ko.crossVectors($o,Qn),Yr.setFromRotationMatrix(bl.makeBasis(Ko,$o,Qn)),e.quaternion.copy(t.quaternion).invert().multiply(Yr),o.quaternion.identity().slerp(Yr.invert().multiply(Zr),i**6),o.userData.grip(.236+.222*i,.21+.203*i,.097*i)}var Kr=new WeakMap;function yl(t){if(!t.sheets?.length||!t.index)return t;if(Kr.has(t))return Kr.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,s=0;function i(r){r>n&&(o.set(e.subarray(n,r),s),s+=r-n),n=r}for(let{vertex:r,offset:c,n:f,m:p,reverse:h,wrap:u,chin:d,radius:m}of t.sheets){if(i(c),u&&m<34e-5&&r%5!==0){n=c+f*p*6;continue}let b=f+(u?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),v=u?Math.min(f,Math.max(4,Math.ceil(f*.55))):x(f),y=u&&m<.001?Math.max(4,Math.ceil(p/3)):x(p),g=0;for(let w=1;w<=p;w++){let M=d?.[w];if(w<p&&!(M>=930&&M<=951)&&Math.floor((w+.5)*y/p)===Math.floor((w-.5)*y/p))continue;let k=0;for(let P=1;P<=v;P++){let A=u&&P===v?0:Math.round(P*f/v),S=r+g*b+k,C=r+g*b+A,T=r+w*b+k,z=r+w*b+A;o[s++]=S,o[s++]=h?T:C,o[s++]=z,o[s++]=z,o[s++]=h?C:T,o[s++]=S,k=A}g=w}n=c+f*p*6}if(i(e.length),s>=e.length)return t;let a=new s0,l=o.slice(0,s);if(a.name=t.name,t.morphAttributes.position){let f=function(p){let{array:h,itemSize:u,normalized:d}=p,m=new h.constructor(c.length*u);for(let b=0;b<c.length;b++)for(let x=0;x<u;x++)m[b*u+x]=h[c[b]*u+x];return new R0(m,u,d)},r=new Uint32Array(t.attributes.position.count),c=[];for(let p=0;p<s;p++){let h=l[p];r[h]||(r[h]=c.push(h)),l[p]=r[h]-1}for(let[p,h]of Object.entries(t.attributes))a.setAttribute(p,f(h));a.morphTargetsRelative=t.morphTargetsRelative;for(let[p,h]of Object.entries(t.morphAttributes))a.morphAttributes[p]=h.map(f)}else for(let[r,c]of Object.entries(t.attributes))a.setAttribute(r,c);return a.setIndex(new R0(l,1)),Kr.set(t,a),a}function va(t){let e=!1,o;return(n,s,i)=>{if(!t.visible)return;let a=n.matrixWorldInverse.elements,l=t.position,r=-(l.x*a[2]+(l.y+1.59)*a[6]+l.z*a[10]+a[14]),c=.12*s*n.projectionMatrix.elements[5]/Math.max(.001,r),f=i??c<(e?97:78);if(f!==e){o||(o=[],t.traverse(p=>{if(!p.isMesh||!p.geometry.sheets)return;let h=p.geometry,u=yl(h);h!==u&&o.push({obj:p,full:h,far:u})}));for(let{obj:p,full:h,far:u}of o)p.geometry=f?u:h;e=f}}}var wo=t=>Math.max(0,Math.min(1,t)),gl=t=>{let e=wo(t);return e*e*(3-2*e)},Jo=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function ya(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,s)=>{if(!e)return t;let i=wo((Math.abs(o)-2.35)*.25),a=s?.load||0,l=s?.reach||0,r=s?.plant||0,c=wo(n.launch+(n.air?1:0)+.8*n.land+a+l+.79*r),f=wo(.78*n.launch+.44*n.tuck+.78*n.land+.74*a+.36*l+.42*r),p=gl((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*p:0)+3.56*n.land-.91*a+.86*l+3.94*r,u=Math.max(.42*i,c),d=wo(.28*i+f),m=wo(.13*n.launch+.59*n.land+.18*l+.41*r),b=Math.max(i,.76*c);return t.attention=Jo(t.attention,u,u>t.attention?39:9,e),t.vertical=Jo(t.vertical,h,c>.2?29:12,e),t.brow=Jo(t.brow,d,d>t.brow?24:8.5,e),t.exhale=Jo(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=Jo(t.heat,b,b>t.heat?1.64:.48,e),t}}function wl(t=!1){let e=new Y,o=O0(e,0,.935),n=O0(o),s=O0(n,0,.644,-.014),i=Or(s,t),a=t?D1(n,o):P1(n,o),l=D0(96,96,M=>{let k=M.createRadialGradient(48,48,6,48,48,48);k.addColorStop(0,"#030511c0"),k.addColorStop(1,"#03041100"),M.fillStyle=k,M.fillRect(0,0,96,96)}),r=new r0({map:l,depthWrite:!1,transparent:!0}),c=new ie,f=new dn(0,0,0,"YXZ"),p=n0(e,new b0(1.04,1.05),r,0,.035,0);p.rotation.x=-Math.PI/2;for(let M of a)M.contact=n0(e,new b0(.285,.456),r,0,.034,0),M.contact.rotation.x=-Math.PI/2;let h=aa(),u=ya(),d,m=0,b=0,x=0,v=0,y=0,g=0,w=0;return{root:e,street:va(e),listen:(M,k)=>ba(a[1],s,M,k),climb:t,head:s,body:n,hips:o,sides:a,get stride(){return{cycle:m,speed:y,motion:x,air:!!d?.jump.air,bank:d?.bank,dodge:d?.dodge,pivot:d?.pivot,land:d?.jump.land}},update(M,k,P=0,A=!0,S=0,C=0,T=0,z=0,D=null){g+=(I(S,-1,1)-g)*(1-Math.exp(-M*7.84)),w+=(I(C,-1,1)-w)*(1-Math.exp(-M*14)),b+=M;let j=I(Math.abs(k)/1.52,0,1);x+=(j-x)*(1-Math.exp(-M*19)),Math.abs(k)>.1&&(y+=(Math.abs(k)-y)*(1-Math.exp(-M*15)));let G=I(P/.83,0,1);v=P?G*G*(3-2*G):v*Math.exp(-M*9);let B=d=h(M,k,D,v),F=B.jump,_=la(y),V=_.sprint;m=(m+1+M*k/_.stride*(1-F.tuck))%1;let E=D?.stair;E&&Math.abs(k)>.21&&!F.air&&!B.dodge&&(m=ha(_,m,E,M,y));let N=m*2*Math.PI,K=x*Math.sin(N),a0=x*Math.cos(N),Q=x*(1-v)*(1-.5*F.tuck),e0=t&&!B.dodge&&!F.air?(1-x)**3*(1-v)**3*(1-F.land)*(1-F.launch):0,y0=e0*(.86+.14*Math.sin(b*1.36));B.ready=e0,B.rest=y0;let i0=fa(m,V,Q)-.346*v-B.sink-.016*e0-(E?da(E,Q):0);o.position.set(.016*K+.024*B.bank+B.shift+.027*y0,i0+F.height,.076*v+.048*F.land+.034*F.launch),p.scale.setScalar(1+.41*F.height),o.rotation.y=(.104+.083*V)*a0,n.rotation.set(-.094*Q-.145*V*Q-.566*v+.009*Math.sin(b*2.96)+B.pitch,-(.221+V*.164)*a0-.117*v+B.twist-.124*e0,.04*K-.027*v+B.roll+.036*y0),s.rotation.set(.079*Q+.097*V*Q+.149*v+.014*Math.cos(b*3.03)-B.pitch*.61,.111*a0+.058*Math.sin(b*1.334)+B.headTurn+.108*e0,-.019*K-B.roll*.55-.083*y0);let h0=D?.voice;h0&&(s.rotation.x+=h0.pitch||0,s.rotation.y+=h0.turn||0,s.rotation.z+=h0.lean||0);let F0=u(M,k,F,B.dodge),Et=(.11+.38*F0.heat)*Math.max(0,.34+.66*Math.sin(2.96*b+.16)),ut=g-(1-Math.abs(g))*F0.brow;i.update(b,M,N,Q,s.rotation.y,v,A,ut,I(w+.84*B.look,-1,1),h0?h0.drive*h0.jaw+(1-h0.drive)*Math.max(Et*(1-.54*F0.brow),F0.exhale):Math.max(Et*(1-.54*F0.brow),T,F0.exhale),z,h0?{...F0,vertical:F0.vertical+(h0.down||0),round:h0.round,spread:h0.spread}:F0);for(let B0 of a){let{s:g0,thigh:zt,shin:et,foot:Q0,shoulder:L,elbow:$,hand:o0,contact:u0}=B0,f0=pa(_,m,g0,Q,i0,o.rotation.y,v,B);B0.pose=f0,B.dodge||e0>.001||D?.stair?zt.rotation.set(f0.thigh,0,f0.spread,"ZXY"):zt.rotation.set(f0.thigh,0,g0*(.094*Q*f0.lift+.161*v),"XYZ"),et.rotation.x=f0.knee,f.set(f0.pitch,.053*g0+f0.turning-g0*.126*e0,-.038*g0*v,"YXZ"),c.setFromEuler(f),Q0.quaternion.copy(o.quaternion).multiply(zt.quaternion).multiply(et.quaternion).invert().multiply(c);let R=g0===-1?v:0,I0=B.dodge,Ut=I0?g0*I0.side*(.431*I0.load-.839*I0.reach+.61*I0.plant):0,vt=Math.cos(f0.phase*2*Math.PI-Math.PI*_.contact+.531)*Q,Io=Math.sin(f0.phase*2*Math.PI-Math.PI*_.contact)*Q;L.rotation.set((.463+.427*V)*Io-.086-.226*Q-.131*V*Q+v*.362+R*.67-g0*F.lead*F.tuck*.673-.481*F.launch+.119*F.land+Ut+(g0===1?-.19:.089)*y0,-.076*g0*Q,g0*(.137+.05*Q+.095*V*Q-.319*R+B.spring*.62+.125*Math.abs(B.bank))),$.rotation.set(.198+(g0===1?.436:.103)*y0+Q*(.356+.799*V+.107*vt)+R*.653+.295*F.launch+(I0?.reach||0)*.739-.22*F.tuck*Q,g0*.122*Q,0),o0.rotation.set(-.071+.182*R,-g0*(.044+.787*R),.027*g0);let Ye=.24+.296*Q*V+.044*Q*(1+g0*Math.sin(N))+.113*F.tuck+.024*Math.sin(b*1.79);o0.userData.grip(Ye*(1-.968*R)),u0.visible=!F.air&&f0.plantar<.18,u0.position.set(g0*.091+o.position.x+f0.lateral,.032,f0.z-.052),u0.scale.setScalar(1-.61*f0.plantar)}D?.stair?ma(o,a,p,D.stair,F):p.position.y=.035;for(let{kneeGuide:B0,shin:g0}of a)B0.rotation.x=g0.rotation.x*.5;a.tick?.(M,b,N,Q,B.bank,F.land)}}}var Ml=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],$r=[],{cos:oe,sin:ft,exp:kl,PI:Jr}=Math,ga=Jr*2,Mo=t=>kl(-t*t);function Tl(t,e){let o=Ml[+e],n=G0(t),s=(l,r,c=0)=>{let[f,p]=V0(o,r),h=e&&r>124,u=h?-.92*Mo((r-167+9*oe(l))/19):(.32+.68*Math.min(1,r/110))*(1.44*ft(.195*r+3.82*oe(l)+2.55*ft(l))+1.045*oe(.126*r-3.69*ft(l)+1.94*oe(l))+.75*ft(.062*r+5*l)),d=h?0:-(3.39*Mo((r-98-10*ft(l))/4.77)+4.88*Mo((r-137-16*oe(l+.45))/7.2)+2.54*Mo((r-213+29*ft(l))/11.1)+3.04*Mo((r-255+20*ft(l+.84))/9.41)),m=u+d+c,b=l+.223*ft(r*.008),x=h?1.29*oe(3*b)*Mo((r-211)/77):0;return[(f+m+x)*oe(b)+2.62*ft(r*.021),r,(p+m)*ft(b)+2.75*ft(r*.018),(.91+.022*u+.077*d)*(1+.062*oe(b))]},i=(l,r,[c,f])=>f<9?1251619:f<39?2043198:f<79?1647923:f<92?1186084:e?f<125?1844018:f<202?12876375:f<300?13996652:13666654:f<137?16218678:f<167?13979170:f<255?14902568:15037746;n.grid(28,98,(l,r)=>s(l*ga,340*r),i,{loop:!0,flip:!0});let a=(l,r,c,f,p=0)=>n.grid(28,7,(h,u)=>{let d=h*ga,m=ft(u*Jr);return s(d,l+(u-.5)*r+p*oe(d-1.5),c*(.25+.75*m**.27))},f,{loop:!0,flip:!0});if(a(22,8,2.64,3686996),a(54,25,2.6,3424851,3),a(55,2.46,3.15,7967638,3),a(75,15.2,3.18,1448747),a(75,4.3,3.88,8572891),a(92,9.5,3.81,2437189),a(99,6.55,3.61,e?14842954:16749634),e)a(116,13.21,2.21,3422281),a(122,1.87,2.8,8285790);else{for(let l of[.32,3.364]){let r=(c,f,p)=>s(l+.28*(c-.5)+.11*ft(3.8*f),103+193*f,p);n.grid(6,50,(c,f)=>r(c,f,.64+.94*ft(c*Jr)),9319457,{flip:!0});for(let c=0;c<23;c++)n.grid(2,3,(f,p)=>r(.434+.108*f,(c+.15+.54*p)/23,1.87),16757085,{flip:!0})}for(let l of[.93,2.55,4.11,5.72])for(let r of[0,1])n.grid(18,4,(c,f)=>{let p=l+.84*(c-.5);return s(p,111+13*r+7*f+12*Math.abs(2*c-1),1.04)},r?13125411:16758653,{flip:!0})}return n.finish()}function ts(t,e){let o=2*Number(e)+ +(t>0),n=new O($r[o]??($r[o]=Tl(t,e)),Se());return n.name="sleeve",n}var{sin:N0,cos:Ct,PI:Zn}=Math,We=2*Zn,zl=1119517,tn=t=>Math.exp(-t*t),on=[16419639,5955007,8507369];function en(t,e=0){let o=Ct(t),n=N0(t),s=tn((n-.48)/.176),i=Math.max(0,-n-.63)/.37,a=tn(n/.54),l=[161,167,163][e];return[(l-1.85*s)*o,(l-(e===1?4:12)*i*i)*n,18+a+3.28*s,17.5+1.6*a+2.53*s]}var wa=2369847,es=4805995,Yn=1513762;function Ma(t,e){let o=G0(t),n=on[e],s=en(0,e)[0],i=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function a(h,u,d=0){let[m,b,x,v,y]=V0(i,7*h),g=m0(Ct(u),.8),w=m0(N0(u),.82),M=d+.48*N0(1.23*x+4*u)+.29*N0(x+2*u);return[s+m-161+g*(y+M),b+w*(v+M),x+4*g-5.8*w,.83+.17*g]}o.grid(28,29,(h,u)=>a(u,We*h),(h,u)=>u<.172?zl:u<.354?Yn:wa,{loop:!0,flip:!0});for(let h=0;h<4;h++){o.grid(9,10,(d,m)=>{let b=N0(Zn*m)*N0(Zn*d);return a(.286+.474*m,(1.5-h)*.51+(d-.5)*(.27+.18*m),.86+3.9*b**.53)},(d,m)=>m<.123||m>.946?Yn:3686481);let u=Array.from({length:8},(d,m)=>a(.32+.4*m/7,(1.5-h)*.51-.19,1.05));o.cord(u,.63,es,10,4)}o.grid(30,9,(h,u)=>{let d=We*h;return a(.075+.137*u+.018*N0(d),d,1.3+2.1*N0(Zn*u)**.31)},(h,u)=>u>.28&&u<.44?n:2896192,{loop:!0,flip:!0});let l=o.count;for(let[h,u]of[19.4,20.3,18.4,16.7].entries()){let d=[30,9,-11,-30][h],m=Math.asin(d/(s-1)),b=[3.41,3.59,3.36,3.18][h],x=(v,y,g=0)=>{let w=1.272-y*b,M=(1.5-h)*.011*y,k=m+M,[P,A,S,C]=en(k,e),T=Math.sqrt(Math.max(6e-4,1-(Math.max(0,y-.854)/.146)**2)),z=u*.5*(1.04-.167*y+.063*tn((y-.36)/.08)+.069*tn((y-.696)/.085))*T,D=z+g,j=Ct(v)*D,G=N0(v)*D,B=z+j+.19+(.91+N0(v*2)*.36)*tn((y-.5)/.19),F=(S+B)*Ct(w),_=(C+B)*N0(w);return[P+F*Ct(k)-G*N0(k),A+F*N0(k)+G*Ct(k),_,.776+.22*Ct(v)]};o.grid(16,24,(v,y)=>x(We*v,y),(v,y)=>y>.71||Ct(v*We)<-.1?Yn:wa,{loop:!0});for(let v of[.314,.625]){let y=Array.from({length:10},(g,w)=>x(-1.27+w*.28,v+.012*N0(w*.8),.66));o.cord(y,.55,es,10,4)}o.cord(Array.from({length:10},(v,y)=>x(-1.22,.11+y*.085,.364)),.52,6711411,12,4)}let r=o.count,c=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],f=(h,u,d=0)=>{let[m,b,x,v]=V0(c,7*u),y=We*h,g=(s-161)*.068*u;return[s+m-161+g+(v+d)*Ct(y),b+(v+d)*.83*N0(y),x+(v+d)*.6*N0(y)]};o.grid(19,23,(h,u)=>f(h,u),(h,u)=>u>.83?Yn:3028291,{loop:!0}),o.cord(Array.from({length:10},(h,u)=>f(.412,u*.096,.62)),.66,es,12,5);let p=new O(o.finish(),Se());return p.name=t<0?"Grip left":"Grip right",p.userData.pads=[l,r],p}function os(t,e,o,n=0){let[s,i,a,l]=en(e,t),r=(a+n)*Ct(o);return[s+r*Ct(e),i+r*N0(e),(l+n)*N0(o)]}var Sl=160;function ka(t,e){let o=G0(),n=Sl,s=20;o.grid(n,s,(c,f)=>os(t,We*c,We*f),e,{loop:!0});let i=o.finish(),a=i.attributes.normal,l=new U,r=new U;for(let c=0;c<=n;c++){let f=c+s*(n+1);l.fromBufferAttribute(a,c).add(r.fromBufferAttribute(a,f)).normalize(),a.setXYZ(c,l.x,l.y,l.z),a.setXYZ(f,l.x,l.y,l.z)}return i}var{sin:ko,cos:To,PI:xe}=Math,_e=2*xe,Al=[2105386,2309693,2697010],rs=8950948,zo=1119517,ns=[],Ta=new WeakMap,ss=new p0({vertexColors:!0,side:X,specular:3158075,shininess:47}),za=new p0({vertexColors:!0,side:X,specular:3158329,shininess:32});za.onBeforeCompile=t=>{t.vertexShader=`varying vec3 grain;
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
 #include <opaque_fragment>`)};function Pl(t,e){let o=on[e],n=(l,r,c)=>os(e,l,r,c),s=n0(t,ka(e,Al[e]),za);s.name="Wrap";let i=G0(),a=(l,r,c,f)=>i.grid(5,22,(p,h)=>n(l+(p-.5)*r,_e*h,c),f);a(xe/2,.104,.64,zo),a(xe/2,.074,1.02,o);for(let l of[-1,1]){a(xe/2+l*.071,.012,.777,rs);for(let r of[-.45,.47])a(r+(l<0?xe-2*r:0),.016,.43,zo)}for(let l of[.51,xe+.5]){let r=xe-1.02;for(let c of[2.155,2.345]){let f=Array.from({length:61},(p,h)=>n(l+r*h/60,c,.33));i.cord(f,.78,zo,75,5)}for(let c=0;c<57;c++){let f=l+r*(c+.11)/57,p=n(f,2.15,.73),h=n(f+.019,2.36,.73);i.cord([p,n(f+.009,2.255,1.08),h],.475,e===0?12938040:o,2,4)}}n0(t,i.finish(),ss).name="Top index and thread"}function Cl(t,e){let o=G0(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(i,a)=>{let l=_e*i,r=m0(To(l),.78),c=m0(ko(l),.8),[f,p,h]=V0(n,a*14);return[f*r*(1+.19*c),p*c-5,h]},(i,a)=>a<.34?zo:a<.46?rs:a<.59?658966:a<.64?5856872:2632244,{loop:!0});let s=on[e];for(let i of[-1,1]){for(let a of[0,1])o.grid(18,16,(l,r)=>{let c=_e*l,f=(a?14:18)+6*r**3+7*(1-r)**2;return[i*((a?72:54)+(a?68:101)*r),4-9*r+(f-3*a)*m0(To(c),.44),(a?15:3)+(a?5:10)*m0(ko(c),.5)-6*r]},a?2106416:7831948,{loop:!0,flip:i<0});for(let a of[-1,1])q(t,i*(.096+.017*a),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(a,l)=>{let r=_e*a,c=15+7*(1-l)**3;return[i*(43-15*l+To(r)*c),-43-91*l,5-8*l+7.3*ko(r)]},(a,l)=>To(_e*a)>.6?7833239:2303795,{loop:!0,flip:i===-1}),o.cord([[i*51,-45,9],[i*44,-77,9],[i*37,-104,5],[i*29,-134,3]],1.6,s,15,6),o.grid(18,24,(a,l)=>{let r=_e*a,c=ko(l*xe);return[i*(108-11*l*l+(10.5+2*c)*m0(To(r),.49)),-36+119*l,-36+11*l*l+3.2*m0(ko(r),.55)]},(a,l)=>l>.945?4475221:10398648,{loop:!0,flip:i>0}),o.cord([[i*95,67,-25],[i*105,67,-25]],1.04,zo,3,6),i>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,zo,3,6);for(let a=0;a<11;a++){let l=i*(92+a*1.08);o.cord([[l,-5,21],[l,2,23.8],[l,9,21]],.73,a===5?s:7502982,5,5)}}n0(t,o.finish(),ss).name="Hub"}function Bl(t,e){let o=G0(),n=on[e],s=(i,a,l,r)=>{o.grid(60,7,(c,f)=>{let p=c*_e;return[i*To(p)*(1-.995*f**4),i*ko(p)*(1-.995*f**4)-4,l+a*(1-(f-1)**4)]},r,{loop:!0})};s(24,2.7,48,5530225),s(22,1.35,50.4,1316898);for(let i of[-1,1])o.cord([[i*13,5,52],[i*11,-2,52.5],[i*2,-12,53]],2,rs,8,7),o.cord([[i*8,5,52],[i*6,1,53],[i*1,-5,53]],1.62,n,8,7);for(let i of[-1,1]){let a=i*113;o.cord([[a-3,2,21.8],[a+3,2,21.8]],.81,13888255,2,5),i>0&&o.cord([[a,-1,21.8],[a,5,21.8]],.81,13888255,2,5),o.cord([[i*79,-2,22],[i*82,2,22],[i*79,6,22]],.91,14740991,5,5)}n0(t,o.finish(),ss).name="Relay crest"}function Il(t){if(ns[t])return ns[t];let e=new Y,o=new Y;e.name="Fitted wheel",o.name="Grip pads",Pl(e,t),Cl(e,t),Bl(e,t);for(let n of e.children)n.name&&(n.userData.keep=!0);t0(e);for(let n of[-1,1])o.add(Ma(n,t));return ns[t]={hardware:e,leather:o}}function Kn(t,e,o=!0){let n=Ta.get(t);if(!n){let s=t.getObjectByName("steering"),i=s.getObjectByName("grip"),a=s.getObjectByName("Fitted wheel"),l=i.getObjectByName("Grip pads");if(!a){let r=Il(e);a=r.hardware.clone(!0),l=r.leather.clone(!0),s.add(a),i.add(l)}n={wheel:s,grip:i,hardware:a,leather:l,enabled:null},Ta.set(t,n)}if(n.enabled!==o){let{wheel:s,grip:i,hardware:a,leather:l}=n;for(let r of s.children)r.isMesh&&(r.visible=!o);for(let r of i.children)r.isMesh&&(r.visible=!o);a.visible=l.visible=o,n.enabled=o,s.makeCuff=o?ts:null,s.userData.wrist=o?[en(0,e)[0]*.001+.011,-.025,.084]:null}return n}function Sa(t,e,o){let{wheel:n,grip:s}=Kn(t,e),i=n.parent,a=i.position;if(!o[e]){let f=new Y,p=new Y;f.name="Wheel preview",p.userData.wrist=n.userData.wrist,p.makeCuff=ts;let h=Zs(f,{position:a.clone(),quaternion:i.quaternion.clone()},p,a.x,a.y+.089);f.children[0].name="Preview sleeves",o[e]={anchor:f,bind:p,sleeves:h}}let{anchor:l,bind:r,sleeves:c}=o[e];return i.parent.add(l),(f,p,h)=>(l.visible=f,s.visible=f,n.rotation.z=f?p:0,f&&(r.quaternion.copy(n.quaternion),c(!0,h)),a)}function ql(t,e,o,n){let s=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*s)),Math.max(1,Math.floor(e*s))]}function jl(t,e,o){let{scene:n,camera:s}=e,i=t.domElement,a=i.width,l=i.height,[r,c]=ql(o.width,o.height,a,l),f=document.createElement("canvas");f.width=r,f.height=c;let p=f.getContext("2d",{alpha:!1}),h=s.aspect;try{let u=t.getPixelRatio();for(let d=0;d<c;d+=l)for(let m=0;m<r;m+=a){let b=Math.min(r-m,a),x=Math.min(c-d,l);t.setViewport(0,(l-x)/u,b/u,x/u),s.setViewOffset(r,c,m,d,b,x),t.render(n,s),p.drawImage(i,0,0,b,x,m,d,b,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return f}finally{s.aspect=h,s.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,s)}}function Aa(){let t=k=>document.getElementById(k),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),s=t("photoTake"),i=t("photoSheet"),a=t("printShot"),l=t("photoSave"),r=t("photoStatus"),c=[1,.5,.25],f=!1,p=0,h=0,u=!1,d=0,m="";function b(){let k=f?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(f)),e.setAttribute("aria-label",k),e.title=k+" (P)",o.textContent=c[p]+"×",o.setAttribute("aria-label","재생 속도 "+c[p]+"배"),o.dataset.slow=String(p!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",l.removeAttribute("href"),a.removeAttribute("src"),l.hidden=a.hidden=!0}i.onclose=()=>{i.open||x()},t("photoClose").onclick=()=>i.close();function v(){f=!f,h=0,b()}function y(){p=(p+1)%c.length,b()}function g(){f=!0,h++,b()}function w(){u=!0}e.onclick=v,n.onclick=g,o.onclick=y,s.onclick=w;let M={KeyP:v,KeyL:y,Period:g,KeyF:w};return{get reviewing(){return i.open},reset(){f=u=!1,p=h=0,i.open&&i.close(),b()},control(k){return i.open?(k==="Escape"&&i.close(),!0):Object.hasOwn(M,k)?(M[k](),!0):!1},tick(k){return i.open?0:h?(h--,1/30):u||f?0:k*c[p]},capture(k,P,A,S){if(!u||h||i.open)return;u=!1,x();let C=d;r.textContent="사진 준비 중",i.showModal();let T=()=>{C===d&&(r.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let z=jl(k,P,A),D=z.width+" × "+z.height;z.toBlob(j=>{if(!(!i.open||C!==d)){if(!j)return T();m=URL.createObjectURL(j),a.onerror=T,a.onload=()=>{!i.open||C!==d||(l.href=m,l.download="Nightline-"+S+".jpg",r.textContent=D,l.hidden=a.hidden=!1)},a.src=m}},"image/jpeg",.957)}catch{T()}}}}var l0=t=>document.getElementById(t),Dl=t=>"#"+t.toString(16).padStart(6,"0");function Ll(t){let e=yr[t],o=Nt[t];return D0(384,512,(n,s,i)=>{n.translate(s/2,i/2),n.scale(s/(o.width*1.7),i/(o.length*1.37));function a(l,r,c,f,p,h){n.save(),n.translate(l,r),n.scale(c,f);let u=n.createRadialGradient(0,0,h,0,0,1);u.addColorStop(0,"rgba(1,3,11,"+p+")"),u.addColorStop(.54,"rgba(1,3,12,"+p*.48+")"),u.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}a(0,0,o.width*.82,o.length*.675,.87,.26);for(let l of[-1,1]){a(l*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[r,c]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let f=l*c;a(f,r,.386,.484,.76,.13),a(f,r,.222,.263,1,.29),a(f,r,.154,.138,.91,.32)}}})}function Gl(){let t=new bn,e=new Ws(35,1,.05,48),o=z0(9957113),n=z0(14740735),s=z0(16363088),i=new Y;t.userData.depot=!0,t.add(i),t.background=new M0(1054500),t.fog=new _s(1318197,9,27),t.add(new Hs(14937855,10323104,1.46));let a=[];for(let[x,v,y,g,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let M=new Vs(x,v);M.position.set(y,g,w),t.add(M),a.push(M)}let l=D0(1024,1024,(x,v,y)=>{x.fillStyle="#444e61",x.fillRect(0,0,v,y),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=v;w+=128)x.strokeRect(w,0,128,y),x.strokeRect(0,w,v,128);x.translate(512,512);for(let[w,M,k]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=M,x.lineWidth=k,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let g=x.createRadialGradient(0,0,80,0,0,545);g.addColorStop(0,"#a4bfd137"),g.addColorStop(1,"#040c20b0"),x.fillStyle=g,x.fillRect(-512,-512,1024,1024)});q(i,0,-.15,0,60,.2,60,1514539),n0(i,new b0(10,10),new p0({map:l,shininess:5}),0,.001).rotation.x=-Math.PI/2;let r=D0(256,256,x=>{let v=x.createRadialGradient(128,128,34,128,128,128);v.addColorStop(0,"#00000aff"),v.addColorStop(.53,"#00000ae6"),v.addColorStop(1,"#00000a00"),x.fillStyle=v,x.fillRect(0,0,256,256)}),c=n0(t,new b0(1,1),new r0({map:r,transparent:!0,depthWrite:!1}),0,.012,0);c.rotation.x=-Math.PI/2;let f=D0(2048,512,(x,v,y)=>{x.fillStyle="#283549",x.fillRect(0,0,v,y),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let g=0;g<512;g+=24)x.fillRect(0,g,v,4)}),p=new r0({map:f});for(let x=0;x<4;x++){let v=new Y;v.rotation.y=x*Math.PI/2,t.add(v),q(v,0,4,-8.4,16.8,9,.25,2108994),n0(v,new b0(10.6,2.65),p,0,2.86,-8.21);for(let y=-8;y<=8;y++)Math.abs(y)>=6&&(q(v,y,3,-8,.27,6,.42,1253684),q(v,y,2,-7.77,.046,3.63,.027,y%2?o:n)),q(v,y,.4,-8,.981,.8,.48,1054501),q(v,y,.397,-7.74,.55,.041,.023,s);for(let y=-7;y<0;y+=2.1)q(v,0,5.5,y,14,.142,.366,1515314),q(v,0,5.414,y,12,.037,.189,n);q(v,0,1.146,-8.11,16,.045,.11,o),q(v,0,4.441,-8.025,16,.102,.14,n),t0(v)}t0(i);let h=new Y;t.add(h);let u=D0(1024,1024,(x,v,y)=>{let g=x.createRadialGradient(v*.62,y*.46,15,v*.55,y*.5,v*.56);g.addColorStop(0,"#516375"),g.addColorStop(.45,"#2a3c50"),g.addColorStop(1,"#0c1224"),x.fillStyle=g,x.fillRect(0,0,v,y);let w=x.createLinearGradient(0,0,v,y);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,v,y)}),d=n0(t,new b0(2,2),new r0({map:u,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function b(x){c.material.map=x==null?r:m[x]??(m[x]=Ll(x))}return{scene:t,camera:e,turntable:h,shadow:c,shell:i,lamps:a,sweep:d,setGround:b}}function Fl(t,e,o,n,s){let i=null,a=0,l,r=0,c=0,f=null,p=0,h=Aa(),u=l0("turntable"),d,m,b=0,x=[],v=[],y=!1,g=0,w=[...l0("carView").children],M=new U,k=new U,P=new U(0,1,0);function A(L){g=L,L===6&&(b=0),r=[.82,Math.PI-.288,1.934,-.054,.329,2.115,0][L],c=[.245,.157,.134,.286,.213,.089,.175][L];for(let[$,o0]of w.entries())o0.setAttribute("aria-pressed",$===L?"true":"false");l0("dragText").textContent=L===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":L===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",p=performance.now()}for(let[L,$]of w.entries())$.onclick=()=>A(L);let S=!1,C,T=!0,z=!1,D=0,j=0,G=0,B=1,F=l0("broadcast"),_=l0("airSay"),V=l0("airNo"),E=-1,N=-1,K=-1;function a0(L){if(F.hidden!==!L&&(F.hidden=!L),!L)return;N!==L.idx&&(N=L.idx,K=-1,F.setAttribute("aria-label",L.text+"　다음 대사"),_.replaceChildren(...Array.from(L.text,u0=>{let f0=document.createElement("span");return f0.textContent=u0,f0})));let $=L.listening?"수신 대기":"송신 0"+(L.idx+1);V.textContent!==$&&(V.textContent=$,F.classList.toggle("listening",L.listening)),L.index!==K&&(_.children[K]?.classList.remove("saying"),K=L.index,_.children[K]?.classList.add("saying"));let o0=Math.round(L.progress*400);E!==o0&&(E=o0,F.style.setProperty("--read",o0*.25+"%"))}F.onclick=()=>{!S||j!==3||(G=Re[(Un(G).idx+1)%Re.length].start+.06)};let Q=new Map;function e0(L){z=L,Q.has(z)||Q.set(z,n().runner(z)),C=Q.get(z),i.turntable.clear(),i.turntable.add(C.root),l0("profession").textContent=z?"심야선 복구반　·　고층 구조 장비":"심야선 통신 복구반　·　현장 기사"}let y0=["frameRack","paceRack","gearRack","moodRack"];function i0(){F.hidden=!S||j!==3,l0("dragText").hidden=!F.hidden,u.classList.toggle("airing",!F.hidden);for(let[L,$]of y0.entries())for(let[o0,u0]of[...l0($).children].entries())u0.setAttribute("aria-pressed",o0===[B,D,z?2:T?0:1,j][L]?"true":"false")}for(let[L,$]of y0.entries())for(let[o0,u0]of[...l0($).children].entries())u0.onclick=()=>{L===0&&(B=o0),L===1&&(D=o0,G=0,o0&&(B=0)),L===2&&(T=o0===0,z!==(o0===2)&&(e0(o0===2),B=0,D=0,G=0)),L===3&&(j=o0,G=0,B=Math.max(2,B),D=0),p=performance.now()+3400,i0()};function h0(L){S=L,F.hidden=!S||j!==3,l0("dragText").hidden=!F.hidden,u.classList.toggle("airing",!F.hidden),l0("gearPage").hidden=!S,l0("carPage").hidden=S,l0("inspectMode").textContent=S?"차량 보기　↗":"윤해솔 보기　↗",l0("inspectMode").ariaLabel=S?"차량 보기":"윤해솔 인물 보기",l0("dragText").textContent=S?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",p=performance.now(),S?(e0(z),r=Math.PI+.281,c=.016,i.turntable.clear(),i.turntable.add(C.root),i.setGround(null),i.shadow.scale.set(.88,1.11,1),i0()):(A(0),F0())}l0("inspectMode").onclick=()=>h0(!S),l0("gearApply").onclick=()=>B0(!0);function F0(){let L=a,$=Nt[L],o0=o(L);i.turntable.clear(),d=null;let u0=o0.root.clone(!0);Kn(u0,L),m=null,u0.visible=!0,u0.traverse(R=>{(R.name==="driver street"||R.name==="grip"||R.name==="driver arms"||R.name==="exhaust")&&(R.visible=!1),["steering","knuckle","rolling","coach"].includes(R.name)&&R.rotation.set(0,0,0),R.name==="wiper"&&(R.rotation.z=.051),R.name==="deck brake"&&(R.children[0].rotation.x=0,R.position.y=0),R.name==="active spoiler"&&(R.rotation.x=0,R.position.y=R.userData.rest??.945),R.name==="side view"&&(R.material=L0(6124937))}),u0.position.set(0,.012,0),u0.rotation.set(0,0,0),i.turntable.add(u0),i.setGround(L),i.shadow.scale.set($.width*1.7,$.length*1.37,1),l0("carName").textContent=$.name,y=z!==!!e.climb||T!==(e.helmet!==!1),l0("carChoose").textContent=y?"장비와 차량 함께 적용":"이 차량 선택",l0("carCode").textContent=$.code,l0("carInfo").textContent=$.summary,l0("carIndex").textContent="0"+(L+1)+"   /   0"+Nt.length,l0("vehicleSpecs").innerHTML=[["길이",$.length.toFixed(2)+" m"],["주행 상한",Math.round($.top*3.6)+" km/h"],["부스트 상한",Math.round($.boost*3.6)+" km/h"]].map(([R,I0])=>"<div><span>"+R+"</span><b>"+I0+"</b></div>").join("");let f0=l0("swatches");f0.replaceChildren();for(let[R,[I0,Ut]]of $.colors.entries()){let vt=document.createElement("button");vt.style.setProperty("--paint",Dl(Ut)),vt.title=I0,vt.setAttribute("aria-label",I0),vt.onclick=()=>{l[a]=R,Et()},f0.appendChild(vt)}Et()}function Et(){let L=a,$=l[L];o(L).paint.color.setHex(pr(L,$)),l0("colorName").textContent=Nt[L].colors[$][0];for(let[o0,u0]of[...l0("swatches").children].entries())u0.setAttribute("aria-pressed",o0===$?"true":"false")}function ut(L=!1,$,o0=!1){h.reset(),G=0,i||(i=Gl()),a=$??e.vehicleId,l=[...e.paint],r=.82,c=.245,p=performance.now(),l0("showroom").hidden=!1,document.body.classList.add("inGarage"),l0("hud").inert=!0,T=!o0&&e.helmet!==!1,z=o0||!!e.climb,y=!1,D=0,j=0,B=1,h0(L),o0&&A(5)}function B0(L){if(l0("showroom").hidden)return;L&&((S||y)&&(e.helmet=T,e.climb=z),S||(Ds(e,a),e.paint=l),e.save(e,S?"crew":"vehicle"));for(let o0=0;o0<Nt.length;o0++)o(o0,!1)?.paint.color.setHex(pr(o0,e.paint[o0]));l0("showroom").hidden=!0,document.body.classList.remove("inGarage"),l0("hud").inert=!1,i.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),f=null;let $=y&&!S?z?"등강복":T?"현장 헬멧":"무전 이어셋":"";for(let o0 of v)o0?.torso.removeFromParent();d=null,s(L,S,$)}function g0(L){if(S){B=(B+L+5)%5,i0();return}a=(a+L+Nt.length)%Nt.length,F0()}l0("carPrev").onclick=()=>g0(-1),l0("carNext").onclick=()=>g0(1),l0("carChoose").onclick=()=>B0(!0),l0("carBack").onclick=()=>B0(!1);function zt(L){l0("poseHold").getAttribute("aria-pressed")!=="true"&&h.control("KeyP");let $=L===0?0:I(Math.sin(b*1.28)+L,-1,1);b=Math.asin($)/1.28}u.onpointerdown=L=>{L.target.closest("button")||(u.setPointerCapture(L.pointerId),f={id:L.pointerId,x:L.clientX,y:L.clientY})},u.onpointermove=L=>{if(!f||L.pointerId!==f.id)return;if(!S&&g===6){L.clientX!==f.x&&zt((L.clientX-f.x)*3.4/u.clientWidth),c=I(c+(L.clientY-f.y)*.002,-.02,.38),f.x=L.clientX,f.y=L.clientY;return}r+=(L.clientX-f.x)*.009;let $=!S&&g===3;c=I(c+(L.clientY-f.y)*.0045,S||$?-.375:.045,S?.565:1.07),$&&(r=I(r,-1.33,1.33)),f.x=L.clientX,f.y=L.clientY,p=performance.now()+3100},u.onlostpointercapture=u.onpointercancel=u.onpointerup=()=>{f=null};function et(L){if(!h.control(L)){if(!S&&g===6&&["KeyA","KeyD","KeyS"].includes(L))return zt(L==="KeyS"?0:L==="KeyA"?-.18:.18);(L==="ArrowLeft"||L==="KeyA")&&g0(-1),(L==="ArrowRight"||L==="KeyD")&&g0(1),(L==="Escape"||L==="KeyG")&&B0(!1),L==="KeyH"&&h0(!S),L==="Enter"&&B0(!0)}}function Q0(L,$,o0){if(!i||l0("showroom").hidden||h.reviewing)return;$=h.tick($),!f&&o0&&L-p>2e3&&!S&&!g&&(r+=$*.118);let u0=u.getBoundingClientRect(),f0=u0.width/u0.height,{camera:R,turntable:I0,shadow:Ut}=i;R.aspect=f0;let vt=!S&&g===5;i.scene.userData.occupant=vt;let Io=!S&&g===6;if(!Io&&!S&&m&&m(!1,0,z),vt&&!d&&(d=$s(I0.children[0],a,n(),z,v)),!S&&d&&d(vt,$,T,o0),S){let _0=[3.67,1.589,.884,1.143,1.204][B],ot=[D===4?.975:.5,.405,.184,.152,.074][B],It=[D===3?1.35:1.19,.48,.208,.147,.061][B],Me=D===3?1.052:.877;if(!B&&u0.height<480){let re=Math.min(.29,65/u0.height),St=.072,Te=D===3?2.24:1.86;It=Math.max(It,Te/(2*(1-re-St))),Me=Te*.5+Math.max(It,ot/f0)*(St-re)}R.fov=2*Math.atan(Math.max(It,ot/f0)/_0)*180/Math.PI,G+=$;let ke=null;if(D===3){let re=G,St=(re%2.12-.618)*60,Te=Math.floor(re/2.12)%2?1:-1;ke={jump:St<0||St>s1?null:{...a1(St),lead:Te}}}if(S&&(C.root.position.x=0),D===4){let re=G,St=(re%1.337-.318)*60,Te=Math.floor(re/1.337)%2?1:-1;ke={dodge:St>0&&St<Ns?Os(St,Te):null};let fr=I((St-4)/22,0,1);C.root.position.x=(fr*fr*(3-2*fr)-.5)*.56*Te}let qt=j===3?Un(G):null;qt&&(a0(qt),ke={...ke,voice:qt}),C.update($,[0,2.35,6.35,5.33,0][D],0,T,qt?.expression??[0,-1,1][j],qt?.gaze??[0,.45,-.36][j],qt?.jaw??0,0,ke),I0.rotation.y=r,B>=2?(k.set(0,B===4?-.003:-.012,B===4?-.081:B===3?-.023:-.016),C.head.localToWorld(k)):B===1?(k.set(0,.397,-.024),C.body.localToWorld(k)):k.set(0,Me,0),R.position.copy(k),R.position.z+=_0*Math.cos(c),R.position.y+=_0*Math.sin(c),R.lookAt(k)}else if(vt)M.set(Ks(a),a===1?1.235:a===2?1.012:1.044,.017).applyAxisAngle(P,r),R.position.copy(M),R.position.z+=2.43*Math.cos(c),R.position.y+=2.43*Math.sin(c),R.fov=Math.atan(Math.max(.31,.398/f0)/2.43)*360/Math.PI,R.lookAt(M);else if(Io){m??(m=Sa(I0.children[0],a,x)),b+=$;let _0=o0||f||l0("poseHold").getAttribute("aria-pressed")==="true"?-1.204*Math.sin(b*1.28):0,ot=m(!0,_0,z),It=.494;M.copy(ot);let Me=I((480-u0.height)/234,0,1);M.y+=.029-.021*Me,R.position.copy(M),R.position.y+=It*Math.sin(c),R.position.z+=It*Math.cos(c),R.lookAt(M),R.fov=Math.atan(Math.max(.234+.051*Me,.274/f0)/It)*360/Math.PI}else if(g===3)R.fov=I(Math.atan(1.228/f0)*360/Math.PI,62,94),R.position.set(-.071,a===1?1.368:a===2?1.121:1.17,.303),R.rotation.set(-c,-r,0,"YXZ");else if(g){let _0=yr[a],ot=g===2,It=g===1,Me=ot?.636:1.19,ke=ot?.798:1.768,qt=ot?1.86:5.491;M.set(ot?-_0.frontTrack:0,ot?_0.radius+.056:a===1?.834:.646,ot?_0.front:It?-1.131:1.212).applyAxisAngle(P,r),R.position.copy(M),R.position.z+=qt*Math.cos(c),R.position.y+=qt*Math.sin(c),R.fov=Math.atan(Math.max(Me,ke/f0)/qt)*360/Math.PI,R.lookAt(M)}else{let _0=Math.min(7.15,4.42/Math.max(.001,Math.sin(c)));R.fov=Math.max(31,2*Math.atan((Nt[a].length*.5+.84)/(f0*_0))*180/Math.PI,2*Math.atan((1.57+Math.sin(c)*1.36)/_0)*180/Math.PI),R.position.set(0,.78+Math.sin(c)*_0,Math.cos(c)*_0),R.lookAt(0,a===1?.88:.74,0)}let Ye=S&&(B>=1||z);if(i.shell.visible=!Ye,i.sweep.visible=Ye,i.shadow.visible=!Ye||S&&B===0,Ye){let _0=B===0?5.6:4,ot=Math.tan(Math.PI*R.fov/360)*_0;i.sweep.quaternion.copy(R.quaternion),i.sweep.position.copy(R.position).addScaledVector(R.getWorldDirection(new U),_0),i.sweep.scale.set(ot*Math.max(1,f0)*1.001,ot*1.001,1)}let[qs,js,Ni]=i.lamps;qs.position.set(...S?[4.6,6.7,6.92]:[6,12,3]),qs.intensity=S?2.06:2.43,js.position.set(...S?[-5,3,-3]:[-8,6,-4]),js.intensity=S?2.55:2.03,Ni.intensity=S?2.07:1.24,R.updateProjectionMatrix(),I0.rotation.y=!S&&(g===3||Io)?0:r,Ut.rotation.set(-Math.PI/2,0,r,"YXZ"),t.setViewport(0,innerHeight-u0.bottom,u0.width,u0.height),t.info.reset(),t.render(i.scene,R),h.capture(t,i,u0,S?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][a])}return{enter:ut,command:et,draw:Q0,previewWheel(){A(6)},previewCharacter(L){S&&(T=!1,e0(L==="ascent"),L==="gear"&&(D=1),L==="motion"&&(D=3,G=.914,h.control("KeyL"),h.control("KeyL")),L==="radio"&&(j=3),B=L==="eyes"?4:L==="haesol"||L==="motion"||L==="radio"?3:0,z||(r=Math.PI+(L==="gear"?.667:.193),c=.013),i0())},get display(){return i?.turntable.children[0]},get inspecting(){return S?C:null},get open(){return!l0("showroom").hidden}}}var Jn=3.39,is=6.98,X0=9.6,be=2226,Ne=2441,tr=2486,tt={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},Vt=t=>t==="station"?"shuttle":"station",Ee=(t,e)=>({x:x0(t)-e,z:t,lane:-e}),ve=t=>x0(t.z)-t.x<X0?"station":"shuttle",Pa=t=>t&&t.index<3,er=t=>t.echo.truck.z-t.z,Wt=t=>-t.truck.lane;function Ca(t){let{index:e,perfect:o,retries:n,faults:s}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:s,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function Ba(t,e=!1){let o=t.echo,n=H0[o.index],s=o.z??n?.start??1942;t.place(s,n?-5.76:-9.6,Math.PI+jt(s));let i=s+83;Object.assign(o,{phase:n?"seek":"route",truck:{...Ee(i,X0),v:12,a:Math.PI+jt(i)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:s,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,Ga(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function Ia(t,e=null){let o=Qs(e);t.newRun(),t.stage=7,t.echo={...o||Xs(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,Ba(t)}function Ue(t,e,o=1.85){t.message=e,t.flash=o}function $n(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,Ba(t,!0),Ue(o,e,2.5),Ca(t)}function qa(t){let e=t.echo;return he(e)||e.phase==="done"?null:e.phase==="home"?Ee(tr,tt[e.both?Vt(e.primary):e.primary].lane):e.phase==="bonus"?Ee(Ne,tt[Vt(e.primary)].lane):e.phase==="route"?Ee(be,tt[ve(t)].lane):e.phase==="return"?Ee(t.z+47,e.returnLane):e.phase==="pass"?Ee(e.truck.z+11,X0+3.84*H0[e.index].side):Ee(e.truck.z-21,Wt(e))}function ja(t){let e=t.echo;return he(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function cs(t){let e=t.echo;if(he(e))return Da(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&Ue(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function Rl(t){let e=t.echo,o=I(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function Da(t){let e=t.echo;e.phase="done",t.place(co,gn,Math.PI+jt(co)),e.rating=Rl(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function Hl(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=X0+3.84*H0[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),jo(t,e.index===3?65:21),Ue(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...H0[e.index].line,6),Ca(t)}function as(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=x0(t.z)-t.x<X0?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,Ue(o,e,2.3),t.effect("miss")}function Vl(t,e){let o=x0(t.z)-t.x;if(e.phase==="route")t.z>=be&&(e.primary=ve(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),Ue(e,tt[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=Ne)e.both=Math.abs(o-tt[Vt(e.primary)].lane)<=2.33,e.phase="home",e.both&&(Ue(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=tr){let n=I(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-x0(t.z),elapsed:0,duration:2*(co-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function La(t){let e=t.echo,o=e.arrival;if(o.elapsed+=J,t.sim.run(0,0,!0,!1,t.x-x0(t.z)),e.phase==="parking"){let n=I(o.elapsed/o.duration,0,1),s=1-(1-n)*(1-n),i=o.z0+(co-o.z0)*s,a=Fa(s),l=o.lane+(gn-o.lane)*a,r=(gn-o.lane)*6*s*(1-s)/(co-o.z0);t.s.set([x0(i)+l,i,Math.PI+jt(i)-Math.atan(r),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>is?Da(t):o.elapsed>Jn&&!o.replied&&(o.replied=!0,t.effect("radio"))}function Ga(t){let e=H0[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function Fa(t){return t=I(t,0,1),t*t*(3-2*t)}function nn(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return X0;let n=Math.min((o.b-o.a)*.355,62);return X0+o.sign*3.84*Fa(Math.min(e-o.a,o.b-e)/n)}function Wl(t,e,o,n){let s=e.truck,i=s.z-t.z,a=x0(t.z)-t.x-Wt(e),l=e.phase==="return",r=l?Math.max(o.speed+8,t.s[3]+15):o.speed;!l&&i>91&&(r=Math.max(4,o.speed-(i-91)*.34)),l&&i>20&&(r=Math.max(o.speed,t.s[3]+(37-i)*.56)),l&&i<0&&Math.abs(a)<2.36&&(r=Math.min(r,Math.max(0,t.s[3]-(i+10)*1.6))),s.v+=I(r-s.v,-17*n,(l?13:6)*n);let c=s.x,f=s.z,p=s.a;s.z+=s.v*n,s.lane=-nn(e),s.x=x0(s.z)+s.lane;let h=(x0(s.z+.2)-nn(e,s.z+.2)-x0(s.z-.2)+nn(e,s.z-.2))/.4;s.a=Math.PI-Math.atan(h);let u=Math.hypot(s.z-f,s.x-c);s.travel=(s.travel||0)+u,s.steer=u>.012?I(Math.atan(3.469*U0(p,s.a)/u),-.48,.48):0,a=x0(t.z)-t.x+s.lane;let d=s.z-t.z,m=Math.abs(a);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let b=Math.sign(a)||1;t.s[0]=x0(t.z)+s.lane-b*2.18,t.lane=i1(s.lane-b*3.84),e.contact||Mr(t,4.1)}else if(d<0)s.z=t.z-5.39,s.v=Math.min(s.v,Math.max(0,t.s[3]-.6)),s.x=x0(s.z)+s.lane;else{t.s[1]=s.z-5.39;let b=t.s[3];t.s[3]=Math.min(t.s[3],s.v-.5),e.contact||Mr(t,b-s.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function Ra(t,e){let o=t.echo;if(o.cruise=!1,!Pa(o))return e;let n=o.truck,s=n.z-t.z,i=Math.abs(x0(t.z)-t.x-X0);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(U0(t.a,Math.PI+jt(t.z)))>.42)return e;let a=o.phase==="ready"||o.phase==="seek",l=s>0&&s<83,r=a&&l?n.v+(s-28)*.51:o.phase==="pass"&&i<2.12?n.v+Math.max(0,(s-11)*.66):o.phase==="return"?H0[o.index].speed+4:1/0;return t.s[3]>r&&t.s[3]>1?(t.s[3]=Math.max(1,r,t.s[3]-24*J),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function Ha(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-J),e.age+=J,e.age<=J&&e.index===0&&!e.retries&&t.say(...H0[0].line,6),e.age<=J&&e.continued&&e.index>0&&!e.began&&t.say(...H0[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(x0(t.z)-t.x)>18||t.z<e.origin-138?e.off+=J:e.off=0,e.off>5.5)return $n(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!Pa(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),Vl(t,e);return}let o=H0[e.index];Wl(t,e,o,J);let n=er(t),s=x0(t.z)-t.x-X0;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return $n(t,"신호 이탈  ·  이번 기록부터 다시");let i=Math.abs(s+X0-Wt(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(U0(t.a,Math.PI+jt(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,Ga(e));return}if(e.phase==="pass")return e.readTime+=J,s*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),s*o.side>2.1&&s*o.side<5.65&&Math.abs(n)<7&&(e.passed+=J),n<-6.3?e.passed>.21&&s*o.side>1.86?Hl(t):as(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?as(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return as(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-J),t.z<o.open){e.lean&&Math.abs(X0-Wt(e))>3.2&&i&&(e.tracking+=J,e.tracking>=1.325&&!e.cached&&(e.cached=.86,jo(t,14),t.effect("pickup"),Ue(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),i?e.hold=Math.min(1,e.hold+J/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-J*.78),e.hold===1?(e.openTime+=J,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&cs(t)):e.hold<.63&&(e.phase="seek")}var ls={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},_l=Object.fromEntries(Object.entries(ls).map(([t,e])=>[t,No(e[1][1],is-Jn-.16)])),fs=t=>t.both?"dual":t.primary;function Va(t){if(!t.arrival.replied)return null;let e=Oo(_l[fs(t)],t.arrival.elapsed-Jn);return e.drive?e:null}var ps=t=>document.getElementById(t),Wa=(t,e,o)=>{let n=I((t-e)/(o-e),0,1);return n*n*(3-2*n)},us=Math.max(.048,c1(Dt.x,Dt.z));function El(t){let e=t.echo,o=!!t.grove?.film,n=o||t.stage===7&&he(e);if(document.body.classList.toggle("last-call",n),ps("callStrip").hidden=!n,!n)return;let s=o?[t.radio?.who==="byeol"?"윤별  ·  02:19":"윤해솔  ·  02:19",t.radio?.line||""]:e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:ls[fs(e)][e.arrival.replied?1:0];for(let[i,a]of["callWho","callWords"].entries())ps(a).textContent!==s[i]&&(ps(a).textContent=s[i])}function Ul(t,e,o){let n=e.echo,s=n.arrival.elapsed,{ease:i,end:a,active:l,pitch:r,yaw:c,lean:f}=xa(s),p=n.both?.98:n.primary==="shuttle"?.42:.6,h=.65-.98*i+.54*a;t.root.visible=!0,t.root.position.set(Dt.x,us,Dt.z),t.root.rotation.y=-Math.PI-.24,t.update(o,0,0,e.helmet!==!1,(-.45+(p+.45)*i)*(1-.36*a),h,0,0,{voice:Va(n)});let{body:u,head:d,sides:m}=t;u.rotation.set(.012*Math.sin(s*2.65),-.212+.251*i,-.016),d.rotation.set(r,c,f),t.listen(e.helmet!==!1,l),m[0].elbow.rotation.x=.255+.172*l}function Nl(t,e,o){let n=e.echo,s=n.arrival,i=t.aspect,a=i<.99;if(n.phase==="parking"){let u=o?Wa(s.elapsed/s.duration,.01,.97):.5,d=a?1.36:1;t.position.set(e.x+(2.52+2.84*u)*d,2.41+u*1.84,e.z-(6.2+1.87*u)*d),t.lookAt(e.x,.91+u*1.82,e.z+1.16+u*4.09),t.fov=a?63:51;return}let l=s.elapsed,r=o?Wa(l,0,6.42):.5,c=1.59-.416*r,f=.772-.413*r;t.position.set(Dt.x-c*Math.sin(f),1.673+us+.052*(1-r),Dt.z+c*Math.cos(f));let p=Dt.x+(a?.018:.173)*(1-.57*r);t.lookAt(p,1.429+us+.12*r,Dt.z-.044);let h=(.475-.179*r)*(a?1.52:1);t.fov=360/Math.PI*Math.atan(h/c)}var T0={x:137,z:2462,finish:269},Bt=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:T0.x+14+12*e,z:T0.z+io*t,lane:t,jump:t===null})),hs=7.06;function ds(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:T0.finish+7,z:T0.z+2.7,a:Math.PI/2},t.s.set([T0.x,T0.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function _a(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function Ea(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function Ua(t){let e=t.paper;if(e.phase==="ready")return Ea(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return ds(t);if(e.phase==="sent")return Na(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function Na(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===Bt.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function Oa(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),s=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&Ea(t),o.phase==="choice"&&s&&(o.choice=n),o.phase!=="run")return{};s&&(o.target=I(o.target+n,-1,1));let i=Bt[o.index],a=e.gas<0,l=i?.x-t.x,r=!!(e.boost||e.brake);r&&!o.held&&(o.queued=10),o.held=r;let c=a?3.86:6.35,f=Math.max(3.86,t.s[3])*.5;o.queued>0&&i?.jump&&l>f&&l<=hs+.26&&(o.queued=60);let p=!1,h=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!i?.jump||l<=f||l>hs+.26)&&(p=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let u=T0.z+o.target*io-t.z;Math.abs(u)>.9&&(h=Math.sign(u))}}return o.queued>0&&o.queued--,{gas:c/6.35,brake:!0,guided:!0,dodge:h,boost:p}}function Xa(t){let e=t.paper;if(e.blink>0&&(e.blink-=J),e.phase==="sent"){let n=e.elapsed;e.elapsed+=J,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&Na(t);return}if(e.phase!=="run")return;t.time+=J;let o=Bt[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),s=t.jump?.height||0,i=o.jump?s>=.105:n<=.81,a=i&&(o.jump?s>.37:n<.18);i?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),a&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<T0.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function Qa(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function Ya(t,e){let o=t.paper,n=a=>({code:"KeyE",msg:e?a:"E　"+a});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let s=Bt[o.index];if(!s)return null;if(s.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let a=s.x-t.x<=hs;return{code:a?e?"KeyE":"ShiftLeft":void 0,msg:a?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:a}}let i=s.lane-o.target;return i?{code:i<0?"KeyA":"KeyD",msg:(i<0?"← 왼쪽":"오른쪽 →")+(Math.abs(i)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function Ol(){let t=new s0,e=[],o=[];function n(s,i,a,l){e.push(...s,...i,...a);for(let r=0;r<3;r++)o.push(...l)}for(let s of[-1,1]){let i=[.72,.043,0],a=[-.46,-.164,0],l=[-.43,.033,s*.12],r=[-.571,.144,s*.609],c=[-.26,.147,s*.458],f=[-.59,.208,s*.59];n(i,a,l,[.08,.35,.69]),n(i,l,r,s<0?[.92,1,1]:[.53,.93,1]),n(c,r,f,[.115,.61,.84]),n(i,[-.45,.035,s*.154],[-.44,.051,s*.204],[.21,.61,.82]),n(i,[.1,.057,s*.109],[.145,.078,s*.239],[.25,.88,1])}return t.setAttribute("position",new W(e,3)),t.setAttribute("color",new W(o,3)),t}function Xl(){let t={state:{value:new rt},path:{value:new rt}},e=new E0({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:kn,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${T0.x}.,${T0.z}.);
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
    }`}),o=new O(new b0(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(T0.x+65,.047,T0.z),o}function Ql(t){let e=new Y,o=new At(Ol(),new r0({vertexColors:!0,side:X}),34),n=new At(new ze(.874,.028,5,34),new r0,12),s=new At(new ht,new r0,26),i=Xl(),a=new Ze,l=new M0(7796479),r=new M0(16761420),c=new M0(12253695),f=new M0(7641276),p=[o,n,s];for(let u of p)u.frustumCulled=!1;e.add(...p,i),t.add(e);function h(u,d,m,b,x,v,y,g,w=0,M=0,k=0){let P=u.count++;a.position.set(m,b,x),a.scale.set(v,y,g),a.rotation.set(w,M,k,"YXZ"),a.updateMatrix(),u.setMatrixAt(P,a.matrix),u.setColorAt(P,d)}return(u,d,m)=>{if(e.visible=u.stage===8,!e.visible)return;let b=u.paper,x=Bt[b.index],v=i.material.uniforms;m||(d=0),v.state.value.set((x?.x||T0.x)-T0.x,d,+!!x,+!!x?.jump),v.path.value.set((x?.lane||0)*io,u.x,0,0),i.visible=b.phase!=="sent"&&b.phase!=="choice";for(let y of p)y.count=0;for(let y=b.index;y<Math.min(b.index+3,Bt.length);y++){let g=Bt[y],w=y===b.index,M=w?1:.67,k=1.15+.1*Math.sin(2.66*d+y);if(g.jump){for(let P of[-1,1])h(s,r,g.x,.47,T0.z+P*2.68,.085,.94,.085),h(s,c,g.x,.925,T0.z+P*2.68,.134,.08,.134);h(s,r,g.x,.185,T0.z,.039,.032,5.34);for(let P of[-1,0,1])h(o,w?r:f,g.x,1.45+.11*Math.sin(3*d+P),T0.z+P*io,.62,.62,.62,.123*P,2.44,.153)}else h(n,w?l:f,g.x,1.118,g.z,M,M,M,0,Math.PI/2),h(o,w?c:f,g.x,k,g.z,M*.91,M*.91,M*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(b.blink>0&&m&&b.mask&1<<b.index-1){let y=.74-b.blink,g=Bt[b.index-1];for(let w=0;w<14;w++){let M=w*2.39,k=(1-y/.74)*(.08+.035*(w%3)),P=g.x+y*(u.s[3]*.91+Math.cos(M)*2.6),A=.96+y*(2.74+Math.sin(M*1.57)*1.86)-4.905*y*y,S=(g.jump?u.z:g.z)+Math.sin(M)*(.49+y*2.72);h(o,w%3===1?r:c,P,Math.max(.06,A),S,k,k,k,y*6.15+M,y*4.5+M,M)}}if(b.phase==="run"||b.phase==="ready"){for(let y of[-1,1])h(s,l,T0.finish,1.7,T0.z+y*2.74,.092,3.4,.092);h(s,c,T0.finish,3.38,T0.z,.093,.084,5.56)}else if(b.phase!=="miss"){let y=b.phase==="sent"?b.elapsed:0;for(let g=0;g<b.hits;g++){let w=g*.876+d*.349,M=Math.max(0,y-g*.092),k=Math.sin(w)*(1.7+.15*g)-M*3.39,P=.52*Math.cos(w*1.84)+M*1.59,A=Math.cos(w)*(1.8+.104*g)+b.choice*M*.72,S=g===0?.664:.315;h(o,g%3===0?r:c,u.x+k,2.7+P,u.z+A,S,S,S,.21*Math.sin(w),M>0?Math.PI+.11*b.choice:w+Math.PI*.5,-.214)}}for(let y of p)y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}}function Yl(t,e,o,n){let s=e.paper;if(s.phase==="choice"||s.phase==="sent"||s.phase==="miss"){let l=n?I(s.elapsed*.184,0,1):0,r=o?4.35:3.515;t.position.set(e.x+r,1.47+l*.61,e.z+r*(.55-.32*l)),t.lookAt(e.x-1.5*l,1.462+1.92*l,e.z+.275*l*s.choice);return}let i=n?(e.jump?.height||0)*.34:0,a=e.z-T0.z;t.position.set(e.x-(o?6.16:4.94),3.19+i,T0.z+a*.485),t.lookAt(e.x+3.54,1.01+i,T0.z+a*.206)}var ye=7041416,Ao=11846367,K0=1119270,Zl=1250596,Za=1586256,So=7355076,or=12024319,Ka=13945831,ms=5765887;function bs(t,e){let o=[];function n(s,i,a,l,r,c,f,p=0,h=0,u=0,d){let m=d||new ht;m.scale(r,c,f),m.rotateX(p),m.rotateY(h),m.rotateZ(u),m.translate(i,a,l);let b=m,x=new M0(s),v=b.attributes.position.count,y=new Float32Array(v*3);for(let g=0;g<v;g++)x.toArray(y,g*3);b.setAttribute("color",new R0(y,3)),o.push(b)}return n.round=(s,i,a,l,r,c,f,p=.062)=>n(s,i,a,l,1,1,1,0,0,0,Js(r,c,f,p)),n.finish=()=>{let s=t1(o),i=new O(s,e);t.add(i);for(let a of o)a.dispose();return o.length=0,i},n}function xs(t,e,o,n,s,i,a,l=0){let r=new O(new b0(s,i),new r0({map:a}));r.position.set(e,o,n),r.rotation.y=l,t.add(r)}function $a(t=!1){return D0(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let s=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+s,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+s,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+s,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function Kl(t){let e=new Y,o=bs(e,t),n=(s,i,a,l)=>o(l,s,0,0,1,1,1,0,0,Math.PI/2,new nt(a,a,i,32));n(0,.312,.427,Zl),n(.158,.012,.338,3224392),n(.166,.025,.293,Ao),n(.18,.01,.23,K0),n(.196,.025,.139,ye),n(.215,.015,.076,or);for(let s=0;s<8;s++){let i=s*Math.PI/4;o(Ao,.188,.205*Math.cos(i),.205*Math.sin(i),.03,.164,.064,i),o(K0,.223,.104*Math.cos(i),.104*Math.sin(i),.014,.034,.031,i)}return o.finish(),e}function Ja(t){let e=new Y;t.add(e);let o=new mn({vertexColors:!0,metalness:.3,roughness:.49}),n=new r0({vertexColors:!0}),s=bs(e,o),i=bs(e,n);s(K0,0,.49,0,1.86,.29,5.25),s.round(So,0,.948,-1.74,2.095,.836,1.99,.145),s.round(ye,0,.546,-2.669,2.12,.268,.216),s(K0,0,.885,-2.74,1.48,.215,.038),s.round(Za,0,1.667,-1.547,1.991,.968,1.493),s(Za,0,1.67,-2.36,1.897,.956,.082,.391),s(K0,0,1.244,-2.582,1.928,.109,.108,.391),s.round(So,0,2.18,-1.473,2.088,.18,1.613,.077),s.round(Ka,0,2.299,-1.11,1.26,.136,.675),i(ms,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)s(ye,m*.16,.86,-2.766,.022,.123,.042);s.round(K0,0,.872,1,2.148,.26,3.464),s.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),s.round(So,0,2.332,.995,2.154,.19,3.414),s(K0,0,2.43,1,1.81,.05,2.83),i(or,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let b=-.315+m*.219;s(ye,0,2.465,b,1.617,.052,.036)}for(let m of[-1,1]){s(So,m*1.004,1.683,-.879,.085,1,.188),s(So,m*.96,1.707,-2.345,.085,.961,.101,.391),s(So,m*1.011,1.242,-1.558,.089,.094,1.662),s(K0,m*1.049,1.149,-1.225,.04,.065,.22),s(K0,m*1.09,1.63,-2.012,.22,.062,.063),s.round(K0,m*1.201,1.65,-2.01,.094,.32,.155,.039),s(Ao,m*1.198,1.665,-1.936,.08,.235,.016),i(13236223,m*.795,1.039,-2.716,.36,.142,.062),i(ms,m*.53,1.061,-2.748,.25,.053,.027),s(ye,m*1.058,.501,-.037,.086,.207,2.128);for(let b=0;b<4;b++){let x=-.277+b*.825;s.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),s(K0,m*1.111,1.62,x,.042,.842,.607);for(let v=0;v<4;v++)s(8744620,m*1.129,1.339+v*.18,x,.049,.118,.482),i(v===3?or:ms,m*1.154,1.335+v*.18,x-.018,.008,.044,.395);s(ye,m*1.124,1.624,x+.336,.099,1.206,.069)}s(Ka,m*1.083,2.26,.993,.065,.083,3.416),s(K0,m*.886,1.636,2.667,.26,1.156,.072),i(16724303,m*.895,1.708,2.718,.096,.912,.045),s(ye,m*.694,1.577,2.7,.061,1.17,.07);for(let b=0;b<3;b++)s(Ao,m*.714,1.125+b*.464,2.744,.102,.075,.033);for(let b=0;b<6;b++)i(16731509,m*(.48+b*.087),.801,2.757,.062,.097,.044);for(let b of[-1.755,1.714])for(let x=0;x<9;x++){let v=-.445+1.135*(x/8);s(K0,m*1.008,.43+.497*Math.cos(v),b+.51*Math.sin(v),.221,.085,.092,v)}}s.round(K0,0,.577,2.718,2.16,.252,.181),s(Ao,0,.541,2.815,1.975,.074,.021),s(K0,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)s(ye,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)s(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])s(K0,m*.853,2.492,2.36,.138,.127,.141),s(Ao,m*.853,2.723,2.36,.034,.418,.034),i(or,m*.853,2.926,2.36,.054,.066,.054);s.finish(),i.finish();let a=$a(!0);for(let m of[-1,1])xs(e,m*1.166,1.623,.554,1.113,.371,a,m*Math.PI*.5);xs(e,0,1.772,2.749,1.186,.396,$a());let l=D0(512,128,(m,b,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,b,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});xs(e,0,.761,2.821,.628,.157,l);let r=[],c=Kl(o);for(let m of[-1,1])for(let b of[-1.755,1.714]){let x=new Y,v=c.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,b),x.add(v),r.push({w:v,sign:m,wrapper:x,front:b<0}),e.add(x)}let f=new ln({map:fo(),color:12545535,opacity:.7,blending:xn,depthWrite:!1}),p=new fn(f);p.scale.set(4,2.05,1),p.position.set(0,2.37,2.79),e.add(p);let h=new O(new b0(4.55,9.45),new r0({map:fo(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,e.add(h);let u=new r0({color:7666943}),d=new O(new ht(1.158,.097,.078),u);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,b,x,v){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:y,sign:g,wrapper:w,front:M}of r)y.rotation.x=-g*(m.travel??m.z)/.425,M&&(w.rotation.y=(g===1?0:Math.PI)-(m.steer||0));u.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),f.color.copy(u.color),f.opacity=v?.58+Math.sin(b*8)*.27:.62,d.scale.x=.87+(v?.13*Math.sin(b*4):0)}}}var vs=6352383,ti=15249919,$l=16761686,oi=13303634,gs=new b0;function ys(t,e,o,n,s,i,a){let l=new O(gs,new r0({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return l.rotation.x=-Math.PI/2,l.position.set(n,.088,s),l.scale.set(i,a,1),t.add(l),l}function rn(t,e,o,n,s,i,a,l){let r=new O(new ht(i,a,l),e);return r.position.set(o,n,s),t.add(r),r}function Jl(){return D0(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[s,i]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(s,"rgba(255,255,255,"+i+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let s=0;s<10;s++){let i=s*102+35;t.fillStyle="#ffffffec",t.fillRect(3,i-32,9,86),t.fillRect(244,i-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,i+35),t.lineTo(128,i-12),t.lineTo(197,i+35),t.stroke()}})}function ei(t,e,o,n){let s=tt[o],i=o==="station"?vs:$l,a=new Y;a.position.set(x0(e)-s.lane,0,e),a.rotation.y=-Math.PI-jt(e),t.add(a);let l=new mn({color:2434115,metalness:.4,roughness:.36}),r=new r0({color:i}),c=ys(a,n,i,0,7.6,3.43,16.7);for(let u of[-1,1])rn(a,l,1.82*u,2.25,0,.168,4.53,.181),rn(a,r,1.82*u,2.25,.099,.096,4.34,.033),rn(a,r,1.37*u,3.51,.123,.8,.077,.043);rn(a,l,0,4.26,0,3.81,1.34,.19),rn(a,r,0,.12,0,3.712,.032,.27);let f=D0(768,256,(u,d,m)=>{u.fillStyle="#131731",u.fillRect(0,0,d,m),u.fillStyle=o==="station"?"#5aecff":"#ffc951",u.fillRect(0,0,d,14),u.fillRect(0,m-14,d,14),u.font="800 48px Pretendard, sans-serif",u.textAlign="center",u.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),u.font="900 126px Pretendard, sans-serif",u.fillStyle="#fff",u.fillText(s.name,384,207)}),p=new O(gs,new r0({map:f}));p.scale.set(3.67,1.23,1),p.position.set(0,4.26,.119),a.add(p);let h=new fn(new ln({map:fo(),color:i,transparent:!0,opacity:.69,depthWrite:!1,blending:xn}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),a.add(h),{group:a,show(u,d){a.visible=u,c.material.opacity=d?.89:.36,h.visible=d,r.color.set(i).multiplyScalar(d?1:.43)}}}function t2(t){let e=new Y;t.add(e);let o=D0(256,192,(s,i,a)=>{s.fillStyle="#18223b",s.beginPath(),s.roundRect(5,5,246,182,24),s.fill(),s.strokeStyle="#fff",s.lineWidth=7,s.stroke(),s.lineWidth=22,s.lineJoin="round";for(let l of[40,118])s.beginPath(),s.moveTo(l,36),s.lineTo(l+69,96),s.lineTo(l,156),s.stroke()}),n=new O(gs,new r0({color:oi,map:o,transparent:!0,depthWrite:!1,side:X}));return e.add(n),n.position.set(0,2.984,1.81),(s,i,a)=>{e.visible=i,i&&(n.scale.set(s*1.6,1.2,1),n.position.x=s*(.78+a*.112))}}function e2(t){let e=new Y;t.add(e);let o=Ja(e),n=t2(o.root),s=Jl(),i=ys(e,s,vs,0,0,3.34,39.2);i.rotation.order="YXZ";let a=ys(e,fo(),ti,0,0,6.71,7.32),l={};for(let c of Object.keys(tt))l[c]=[ei(e,be,c,s),ei(e,Ne,c,s)];let r;return(c,f,p,h)=>{let u=c.echo;if(e.visible=c.stage===7,!e.visible)return;let d=u.index<3,m=u.truck,b=u.phase==="return";if(o.root.visible=d,i.visible=d&&!b,a.visible=d,d){o.update(h||m,f,u.phase,p);let x=u.phase==="pass",v=H0[u.index].side,y=x?oi:u.phase==="ready"?15925106:u.cached?ti:vs,g=p?Math.sin(6*f):.43;n(v,x,g);let w=m.z-(x?9:31.6),M=x?X0+3.84*v:Wt(u);i.position.set(x0(w)-M,.086,w),i.rotation.y=-Math.PI-jt(w),i.scale.y=x?36:39.2,i.material.color.set(y),i.material.opacity=.69+.105*g,a.position.set(m.x,.091,m.z-2.2),a.material.color.set(y),a.material.opacity=.8+.17*g}r=u.primary??ve(c);for(let x of Object.keys(tt))l[x][0].show(!d&&Math.abs(c.z-be)<405&&c.z<be+13,x===r),l[x][1].show(u.perfect>=2&&!!u.primary&&x===Vt(u.primary)&&c.z<Ne+13,!0)}}var ge=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),rr=(t,e)=>{t.place(e.z,e.x-x0(e.z),e.a),t.s[0]=e.x},o2=t=>t.leg?"219번 정류장":"달빛 사진관";var Oe=t=>t>0?"우회전":"좌회전";function ws(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...dr,a:.04,v:0,pose:"sit"},next:Y0[0].required[0]};let e=t.rescue;t.charge=60,rr(t,Y0[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function n2(t,e){let o=t.rescue,n=Y0[o.leg].sample(e);rr(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=Y0[o.leg].required[o.index]}function sr(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,mt(e)){let o=Y0[e.leg].required[e.index-1];n2(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],rr(t,Y0[0].end),o?(ni(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,dr)}}function ni(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,s=t.z-Math.sin(o)*1.75;ao(n,s,.42)&&(n=t.x+Math.cos(o)*1.75,s=t.z+Math.sin(o)*1.75),t.s.set([n,s,ge({x:n,z:s},yt[0]),0,0]),t.resetCamera=!0,wr(t),t.effect("door")}function nr(t,e,o,n){let s=Math.min(n,Math.hypot(e-t.x,o-t.z)/J),i=Math.atan2(e-t.x,t.z-o);t.a+=I(U0(t.a,i),-J*10,J*10);let a=t.x+Math.sin(i)*s*J,l=t.z-Math.cos(i)*s*J,r=t.x,c=t.z;ao(a,l,.205)?ao(a,t.z,.205)?ao(t.x,l,.205)||(t.z=l):t.x=a:(t.x=a,t.z=l),t.v=Math.hypot(t.x-r,t.z-c)/J}function ri(t,e){let o=Math.ceil(k0(t,e)/.157);for(let n=1;n<o;n++){let s=n/o;if(ao(t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s,.21))return!1}return!0}function r2(t,e){let o=t.at(-1);if(o&&k0(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let s=t.at(-2);if(k0(s,e)<4.6&&ri(s,n)){t[t.length-1]=n;return}}t.push(n)}function si(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(mt(e)){t.speed<6&&e.manual?(sr(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){ni(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&k0(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=ge(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(k0(t,t.car)<4.8&&k0(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,wr(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=Y0[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=ar(t);n&&(e.footAssist=!0,t.s[2]=ge(t,n),t.resetCamera=!0)}function ar(t){let e=t.rescue;if(e.phase==="reunion")return null;if(mt(e)){let o=Y0[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?yt[e.trail]:t.car:t:t.walk?e.trail<yt.length-1?yt[e.trail]:e.dog:yt[0]}function Po(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":mt(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?k0(t,t.car)<4.8&&k0(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":k0(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function s2(t,e){let o=t.rescue,n=ar(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=I(U0(t.a,ge(t,n)),-J*4.5,J*4.5),n===t.car&&k0(t,t.car)<3.33||n===o.dog&&k0(t,o.dog)<1.88)?{...e,gas:0}:e)}function a2(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=k0(o,t);if(o.v=0,e.phase==="trail")e.trail<yt.length-1&&k0(t,yt[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-J),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",nr(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=U0(o.a,ge(o,t))*J*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=J,o.a+=U0(o.a,ge(o,t))*J*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&nr(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=ge(t,yt[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&k0(t,yt[e.trail])<1.23&&e.trail--;let s=e.breadcrumbs;if(r2(s,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";s.length>1&&k0(o,s[0])<.58&&(k0(o,s[0])<.055||ri(o,s[1]));)s.shift();let i=s[0]||t;nr(o,i.x,i.z,e.called?6.25:I(n*2.4,2,4.88))}else o.pose="sit",o.a+=U0(o.a,ge(o,t))*J*4.3;e.waited&&e.called&&n>3&&k0(o,s[0]||o)>.7&&o.v<.1&&e.returns++}}function ai(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!mt(o))return s2(t,e);let n=Y0[o.leg],s=n.required[o.index],i=n.nearest(t,o.u),a=s?s.enter-o.u:1/0,l=e.gas||0,r=e.turn||0,c=k0(t,i),f=r!==0&&o.lastTap!==r;if(r?o.holding+=J:o.holding=0,o.lastTap=r,i2(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(c<1.65&&!r&&t.steeringAssist&&l>=0&&Math.abs(U0(t.a,i.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;f&&s&&!o.locked&&a<=55?r===s.direction?(o.locked=!0,o.precision=a>6&&a<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+Oe(s.direction)),t.effect("miss")):f&&a>55&&s&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let p=t.s[3];e.brake&&s&&a<40&&a>=-1&&(o.braked=!0);let h=n.length-o.u,u=o.leg&&o.index===n.required.length,d=u?43:23;if(s){let w=o.locked?Math.max(4.25,Math.min(7.65,(s.exit-s.enter)*.53)):0;a>0?d=Math.min(d,Math.sqrt(w**2+19*Math.max(a-(o.locked?0:1.5),0))):d=Math.min(d,w),!o.locked&&a<2.25&&p<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify(Oe(s.direction)+" 방향을 짧게 누르세요"))}h<94&&(d=Math.min(d,Math.sqrt(Math.max(0,h)*20)+.21)),(!u||h<95)&&(p>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),b=(i.x-t.x)*Math.cos(i.a)+(i.z-t.z)*Math.sin(i.a),x=I(b*.49,-.4,.4),v=U0(t.a,m.a+x),y=Math.min(2.68,Math.max(0,t.s[3])*.52),g=I(v*10.2,-y,y);return t.s[2]+=g*J,t.s[4]=0,t.lane=null,o.visualTurn=I(g/1.58,-1,1),o.leg&&e.boost&&u&&t.charge>=40&&h>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:l,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&u&&h>112}}function i2(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function ii(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=J;let a=e.dog;k0(a,dt)>1.05?nr(a,dt.x,dt.z,Math.min(4.6,e.reunion*4.55)):(a.v=0,a.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!mt(e)){a2(t);return}let o=Y0[e.leg],n=o.required[e.index],s=o.nearest(t,e.u);if(k0(t,s)>6.5){e.offTime+=J,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=s.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let a=e.braked&&e.entrySpeed<31,l=(e.precision&&e.locked||a||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,l&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,jo(t,l?12:6),t.signal(l?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}k0(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,rr(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function ci(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(mt(e)){let n=Y0[e.leg].required[e.index],s=n?.from||Y0[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+s,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let i=n.enter-e.u,a=e.locked?Oe(n.direction)+" 준비 완료":i<=55?Oe(n.direction)+"  ·  "+n.name:o2(e)+"으로",l=e.manual?"직접 조향":e.locked?"가속을 유지하세요":i<=55?i>6&&i<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(i)+"m 앞 "+Oe(n.direction);return["마지막 승객  ·  "+s,a,l]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":k0(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":Po(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+k0(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function li(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function fi(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>Y0[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;ws(t);let o=t.rescue,n=s=>Number.isFinite(s)?I(Math.floor(s),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=I(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,sr(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var Co=13462564,pi=10110236,ne=16771014,ui=16774111,ir=2298395;function hi(t){let e=D0(96,96,n=>{let s=n.createRadialGradient(48,48,7,48,48,48);s.addColorStop(0,"#000412cc"),s.addColorStop(1,"#00041200"),n.fillStyle=s,n.fillRect(0,0,96,96)}),o=new O(new b0(t,t),new r0({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function W0(t,e=0,o=0,n=0){let s=new Y;return s.position.set(e,o,n),t.add(s),s}function c2(){let t=new Y,e=W0(t,0,.878),o=W0(e),n=W0(o,0,.703,-.035),s=3821676,i=3612970,a=16759586,l=15116163,r=1910850,c=[],f=[];for(let x of[-1,1]){let v=W0(e,x*.095),y=W0(v,0,-.413),g=W0(y,0,-.39);d0(v,[0,.04,0],[0,-.41,0],.104,r),H(y,0,0,0,.099,.104,.103,r),d0(y,[0,0,0],[0,-.361,0],.086,r),q(g,0,.022,-.052,.177,.135,.311,i,.046),q(g,0,-.048,-.052,.182,.044,.327,1445401,.015),q(g,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[v,y,g])t0(w);c.push({thigh:v,knee:y,foot:g,s:x})}n0(o,new nt(.198,.274,.669,18),L0(s),0,.173).scale.z=.705,H(o,0,.469,0,.245,.146,.163,s);for(let x=0;x<4;x++)H(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])d0(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,r);H(n,0,.001,-.007,.157,.19,.16,l),H(n,0,.056,.057,.169,.167,.165,i),H(n,0,.023,.179,.114,.124,.135,i),H(n,-.046,.109,-.085,.137,.059,.086,i).rotation.z=.32,H(n,.097,.093,-.066,.083,.053,.086,i).rotation.z=-.7,H(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let v=W0(n,x*.058,.011,-.157);f.push(v),H(v,0,0,0,.017,.023,.011,ir),H(v,-.004,.008,-.009,.005,.005,.004,16777201),H(n,x*.059,.049,-.146,.032,.008,.009,i).rotation.z=-x*.146,H(n,x*.092,-.029,-.135,.03,.013,.008,15371383),H(n,x*.143,.038,-.017,.042,.103,.088,i),H(n,x*.153,-.028,.014,.032,.046,.027,l),H(n,x*.166,-.054,.013,.011,.014,.011,a),d0(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),t0(v)}H(o,0,.552,-.03,.213,.076,.184,a),d0(o,[0,.522,-.159],[.106,.198,-.201],.049,a);for(let x=-1;x<=1;x++)d0(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let p=W0(o,.203,.469),h=W0(p,0,-.29);H(p,0,0,0,.103,.112,.109,s),d0(p,[0,0,0],[0,-.29,0],.085,s),H(h,0,0,0,.083,.091,.088,s),d0(h,[0,.005,0],[0,-.237,0],.074,s),d0(h,[0,-.176,0],[0,-.224,0],.079,2108486),H(h,0,-.278,0,.052,.084,.076,l),H(h,-.038,-.266,-.031,.037,.043,.037,l);for(let x=-1;x<=2;x++)H(h,0,-.341,x*.026-.014,.031,.065,.014,l);d0(o,[-.204,.483,0],[-.269,.256,-.027],.081,s),d0(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,s),H(o,-.263,.331,-.253,.067,.085,.062,l);let u=W0(o,-.263,.331,-.253);d0(u,[0,-.17,0],[0,1.105,0],.013,i),H(u,0,-.162,0,.022,.053,.023,12683313);let d=W0(u,0,.739,0),m=[a,16766788].map(x=>new p0({color:x,side:X}));for(let x=0;x<10;x++){let v=[];for(let w=0;w<4;w++){let M=w*.242,k=.315-w*w*.035;for(let P=0;P<=4;P++){let A=(x+P/4)*Math.PI/5;v.push(Math.cos(A)*M,k+Math.sin(P*Math.PI*.25)*.015*w,Math.sin(A)*M)}}let y=new s0;y.setAttribute("position",new W(v,3));let g=[];for(let w=0;w<3;w++)for(let M=0;M<4;M++){let k=w*5+M;g.push(k,k+1,k+5,k+1,k+6,k+5)}y.setIndex(g),y.computeVertexNormals(),n0(d,y,m[x%2]),d0(d,[0,.303,0],v.slice(45,48),.006,4336934)}let b=hi(1.44);b.position.y=.015,t.add(b);for(let x of[d,u,o,p,h,n])t0(x);return t.userData.greet=(x,v,y)=>{let g=Math.hypot(x.x-dt.x,x.z-dt.z),w=I((4.4-g)/3.36,0,1),M=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-dt.x,dt.z-x.z),e.position.y=.875-.372*M,o.rotation.x=-.075-.48*M+.013*Math.sin(v*3),n.rotation.x=-.15-.15*M+.056*Math.sin(v*4.1),n.rotation.z=.106*M;for(let k of f)k.scale.y=Math.max(.09,Math.min(1,Math.abs(v%2.4-.67)*11.2));p.rotation.x=.21+1.163*M+.068*M*Math.sin(y*7.6),p.rotation.z=.166-.451*M,h.rotation.x=.791-.448*M+.09*M*Math.sin(y*7.6),u.rotation.x=-o.rotation.x+.086,u.rotation.z=.092+.126*M+.029*Math.sin(y*1.79);for(let{thigh:k,knee:P,foot:A,s:S}of c){let C=S*.344*M+.048*S,T=e.position.y-.075,z=Math.acos(I((T*T+C*C-.413**2-.39**2)/(2*.413*.39),-1,1));k.rotation.x=Math.atan2(-C,T)+Math.atan2(.39*Math.sin(z),.413+.39*Math.cos(z)),P.rotation.x=-z,A.rotation.x=z-k.rotation.x}},t.position.set(dt.x,.175,dt.z),t.rotation.y=-dt.a,t}function di(t){let e=W0(t),o=W0(e,0,.333,.02),n=W0(o,0,0,-.153);H(o,0,0,.034,.155,.176,.32,Co),H(o,0,-.068,.025,.146,.12,.276,ne),H(n,0,-.017,-.019,.168,.193,.17,ne),H(o,0,.089,.026,.152,.119,.266,pi);let s=W0(n,0,.236,-.116);H(s,0,0,0,.204,.194,.197,Co),H(s,0,.067,-.087,.039,.13,.111,ne),H(s,0,-.054,-.087,.195,.126,.139,ui),H(s,0,-.073,-.208,.106,.061,.087,ne),H(s,0,-.037,-.274,.056,.035,.036,ir),H(s,-.012,-.018,-.304,.014,.005,.004,16774900),H(s,0,-.112,-.206,.071,.045,.044,ir);let i=H(s,0,-.146,-.222,.035,.038,.015,14906759);i.userData.keep=!0;let a=[];for(let m of[-1,1]){H(s,m*.077,.006,-.183,.032,.037,.024,ir),H(s,m*.077-.007,.019,-.206,.009,.009,.006,16777215),H(s,m*.085,.064,-.175,.041,.019,.012,ne).rotation.z=m*.2;let b=W0(s,m*.121,.102,.023);b.rotation.z=-m*.29,n0(b,new hr(.106,.225,12),L0(pi),0,.061).scale.z=.67,n0(b,new hr(.065,.172,12),L0(15835800),0,.051,-.027).scale.z=.64,a.push(b),t0(b)}let l=n0(n,new ze(.149,.025,9,28),L0(16755712),0,.108,-.057);l.rotation.x=1.71;let r=n0(n,new nt(.04,.04,.014,16),z0(16768571),0,.068,-.208);r.rotation.x=Math.PI/2,H(n,0,.062,-.218,.015,.013,.004,8999706);let c=W0(o,0,.04,.27);d0(c,[0,0,0],[0,.139,.126],.061,Co),H(c,0,.129,.122,.067,.103,.088,Co),H(c,0,.197,.082,.073,.084,.121,ne),H(c,0,.211,-.016,.069,.061,.084,ne);let f=[];for(let m of[-1,1])for(let b of[-1,1]){let x=b<0,v=W0(e,m*.105,.344,x?-.144:.208);H(v,0,-.07,0,.069,.12,.078,x?ne:Co);let y=W0(v,0,-.143,0);d0(y,[0,0,0],[0,-.143,0],.046,x?ne:Co),H(y,0,-.153,-.022,.059,.058,.082,ui),f.push({leg:v,ankle:y,sign:m*b,front:x}),t0(v),t0(y)}t0(s),t0(n),t0(o),t0(c);let p=hi(1.13);p.scale.x=.74,p.position.y=.008,e.add(p);let h=c2();t.add(h);let u=0,d=1;return(m,b,x)=>{let v=m.stage===6?m.rescue:null,y=v?.dog;if(h.visible=!!v&&m.z<150&&Math.abs(m.x-dt.x)<100&&v.leg===1,h.visible&&h.userData.greet(v.carried?m:y,b,v.reunion||0),e.visible=!!y&&!v.carried&&(m.walk||v.phase==="reunion"||v.phase==="trail"),!e.visible)return;let g=Math.abs(y.x-x0(y.z)),w=v.phase==="reunion"?I((g-15.95)/.48,0,1):0;e.position.set(y.x,.038+.14*w,y.z),e.rotation.y=-y.a;let M=Math.min(1,y.v/3.5);d+=((y.pose==="sit"?1:0)-d)*(1-Math.exp(-x*6)),u+=x*y.v*3.24,o.rotation.x=-.36*d+.037*M*Math.cos(u),o.position.y=.351-.061*d+.015*Math.sin(b*4)+.042*M*Math.abs(Math.cos(u)),n.position.y=.128*d,s.rotation.x=.34*d+.096+.063*Math.sin(b*4.2),s.rotation.z=Math.sin(b*2.6)*.055+(v.phase==="comfort"?.31:0),s.rotation.y=.097*Math.sin(b*1.73),i.scale.y=.036+.007*Math.sin(b*9),c.rotation.y=Math.sin(b*(v.buddy?16:10))*(v.buddy?.84:.47),c.rotation.x=-.23*d+.17*Math.cos(b*8);for(let k=0;k<2;k++)a[k].rotation.x=.16*Math.sin(b*3+k)+(v.hide>0?.78:0);for(let{leg:k,ankle:P,sign:A,front:S}of f){let C=S?0:d;k.position.y=.348-C*.172+M*.025*Math.abs(Math.cos(u)),k.rotation.x=.66*A*Math.sin(u)*M+.93*C,P.rotation.x=-.41*Math.max(0,A*Math.cos(u))*M-.73*C}}}var sn=16766810,mi=8059647;function l2(){let t=new Y,e=3941177,o=z0(16769712),n=2049627,s=16759875;function i(a,l,r,c,f,p,h,u,d="#ffc641",m="#24172c"){let b=new r0({map:n1(a,l,d,m),side:X});n0(t,new b0(p,h),b,r,c,f).rotation.y=u}q(t,267.36,2.33,305.33,11.89,4.64,.43,n),q(t,267.38,1.83,305.58,11.5,2.82,.069,e),q(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),q(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let a=0;a<6;a++){let l=261.78+a*2.25;if(q(t,l,1.876,305.727,.127,3.04,.16,n),a<5){let r=D0(256,326,(c,f,p)=>{c.fillStyle="#fff0cb",c.fillRect(0,0,f,p),c.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][a],c.fillRect(12,12,f-24,p-81),c.fillStyle="#ffe7b5",c.beginPath(),c.arc(76+a*14,86,45,0,7),c.fill();for(let h=0;h<3;h++){c.fillStyle=["#784464","#34556b","#162f4a"][h],c.beginPath(),c.moveTo(12,258);for(let u=12;u<f-11;u++)c.lineTo(u,154+h*40+Math.sin(u*.035+a+h)*19);c.lineTo(f-12,258),c.fill()}c.font="bold 17px Arial",c.fillStyle="#3f4251",c.fillText("SEOUL    —    CUT  0"+(a+1),18,298)});n0(t,new b0(1.223,1.61),new r0({map:r}),l+1.12,1.84,305.793)}}q(t,267.45,3.81,305.714,11.63,1.21,.416,e),i("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),q(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),i("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),q(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let a=0;a<44;a++){let l=261.663+a*.266;q(t,l,3.099,306.108,.267,.043,.91,a%2?15851971:s).rotation.x=.138,q(t,l,3.01,306.56,.267,.15,.054,a%2?15851971:s)}for(let a=0;a<4;a++)q(t,262.6+a*3.05,2.98,306.02,1.47,.07,.132,o),Mn(t,262.6+a*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[a,l]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let r=l%2<.6?.6:.42;n0(t,new nt(.31,.233,r,10),new p0({color:10245699}),a,r/2,l);for(let c=0;c<8;c++){let f=c*2.4;H(t,a+Math.cos(f)*.19,r+.16,l+Math.sin(f)*.19,.142,.341,.115,[2249305,4494689,9149793][c%3]).rotation.z=Math.sin(f)*.82}}for(let a=0;a<8;a++){let l=313+a*3.42,r=4.601+Math.sin(a*.64)*.56;d0(t,[256.11,r,l],[263.33,r-.369,l+.7],.013,2629937);for(let c=0;c<4;c++){let f=257.6+c*1.413;H(t,f,r-.17-c*.074,l+.134+c*.144,.092,.139,.092,o),c===2&&Mn(t,f,r-.17-c*.074,l+.134+c*.144,.8,.75,16761180,.87)}}return q(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),q(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),q(t,260.744,.651,339.015,.271,.711,.736,13809281),q(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),t0(t),t}function f2(){return D0(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,s,i]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,s,i,0,Math.PI*2),t.fill()})}function p2(t){let e=di(t),o=l2();t.add(o);let n=new Y,s=new Y,i=z0(sn),a=z0(16773819);for(let d of[-1,1])q(s,0,2.802+d*.49,0,.213,1.432,.183,i,.038).rotation.z=d*.805,q(s,-.838,2.802+d*.49,0,.127,1.432,.139,a,.037).rotation.z=d*.805;Mn(s,0,2.76,.11,3.4,3.35,sn,.42),n.add(s);let l=new r0({color:sn,transparent:!0,opacity:.85,depthWrite:!1,side:X}),r=new At(new ht(1,1,1),l,64);r.frustumCulled=!1,n.add(r);let c=new r0({map:f2(),transparent:!0,depthWrite:!1}),f=new At(new b0(.315,.34),c,40);f.frustumCulled=!1,n.add(f);let p=new Ze,h=[{x:265,z:310.453},...yt],u=0;for(let d=1;d<h.length;d++){let m=h[d-1],b=h[d],x=Math.ceil(Math.hypot(b.x-m.x,b.z-m.z)/1.059);for(let v=0;v<x;v++){let y=v/x;p.position.set(m.x+(b.x-m.x)*y+(v%2?.16:-.16),.082,m.z+(b.z-m.z)*y),p.rotation.set(-Math.PI/2,-Math.atan2(b.x-m.x,m.z-b.z)+.15*(d%3-1),0,"YXZ"),p.updateMatrix(),f.setMatrixAt(u++,p.matrix)}}return f.count=u,t.add(n),(d,m,b)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,b),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let v=mt(x),y=x.next;if(f.visible=x.phase==="trail"||x.phase==="comfort",r.visible=v,s.visible=v&&!!y&&y.enter-x.u<101&&y.u>x.u,!v)return;let g=Y0[x.leg];if(s.visible){let M=g.sample(y.enter);s.position.set(y.x,.142*Math.sin(m*3),y.z),s.rotation.y=-M.a+(y.direction<0?Math.PI:0),i.color.set(x.locked?mi:sn)}l.color.set(x.locked?mi:sn);let w=0;for(let M=Math.max(x.u+2,0)+m*2.46%3.6;M<Math.min(g.length,x.u+92);M+=3.6){let k=g.sample(M);p.position.set(k.x,.116,k.z),p.rotation.set(0,-k.a,0,"YXZ"),p.scale.set(.179,.026,1.852),p.updateMatrix(),r.setMatrixAt(w++,p.matrix)}r.count=w,r.instanceMatrix.needsUpdate=!0}}var u2=gt(0,0);function h2(t){t.save(),t.translate(...u2),t.rotate(-eo),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,s]of Es)t.fillRect(e-n/2,o-s/2,n,s);t.fillStyle="#b4becb";for(let e of vn)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-Xt,0),t.lineTo(-Zt,0),t.lineTo(-Zt-pe*st,pe),t.lineTo(Zt-pe*st,pe),t.lineTo(Zt,0),t.lineTo(Xt,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-Xt,0),t.lineTo(Xt,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,s]of so)t.fillRect(e-o*st-n/2,o-s/2,n,s);t.fillStyle="#75a785";for(let[e,o]of ro)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*st,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(Yt,Qt,no,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function d2(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=oo(t,e),s=Math.min(1,(34-Math.abs(o+Math.max(0,n)*st))/20,(n+28)/16);return s<=0||n>pe?null:{zoom:1.45+5.45*s*s*(3-2*s),draw:h2}}function xi(t){let e=[],o=[],n=[],{sin:s,cos:i,PI:a}=Math;for(let[c,f]of ro)for(let p of[-1,1]){let d=function(v,y,g,w,M){e.push(h+v,y,f+g),o.push(w[0]*M,w[1]*M,w[2]*M)},h=c*p,u=(h+32)*3.443+f*8.573,m=e.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let v=0;v<b.length;v++){let[y,g,w]=b[v];for(let M=0;M<22;M++){let k=a*M/11,P=m+v*22+M,A=m+v*22+(M+1)%22;d(g*i(k),y,g*s(k),[.54,.402,.248],w*(.567+.294*i(k+1.633)+.119*s(19*k))),v&&n.push(P-22,A-22,A,P-22,A,P)}}let x=.89+Z(u)*.34;for(let v=0;v<31;v++){let y=v*2.3994+u,g=Z(u+5*v),w=v%5/4,M=(.23+.485*w)*(.814+g*.39),k=x*(1.041-.426*w+.29*g),P=.516*w,A=[.026+g*.068,.089+.137*g,.045+g*.043],S=(.074+.079*Z(31.6*v))*(1-.27*w),C=Z(u+64.7*v)-.5;m=e.length/3;for(let T=0;T<=9;T++){let z=T/9,D=y+C*z*.64,j=Math.max(0,s((z-.22)*a/.78)),G=.58+k*(1-(1-z)**1.93)-P*z**3,B=.028+M*z**1.37,F=.006+S*j**.704;for(let _=-1;_<=1;_++){let V=F*_,E=G+(_===0?.21*F:V*C)+.104*F*i(3*z+y+_),N=e.length/3;d(B*i(D)+V*s(D),E,B*s(D)-V*i(D),A,(.46+z*.75)*(1.23+_*.32+.125*s(y))),T&&_>-1&&n.push(N-4,N-3,N,N,N-1,N-4)}}}}let l=new s0;l.setAttribute("position",new W(e,3)),l.setAttribute("color",new W(o,3)),l.setIndex(n);let r=new O(l,new r0({vertexColors:!0,side:X}));r.name="Mezzanine • planters",t.add(r)}var m2=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,x2=`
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
   v.x+=v.z*${st.toFixed(6)};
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
`;function bi(t,e){let o=[],n=[],s=[];function i(p,h,u,d){let m=n.length;for(let[b,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let v=0;v<3;v++)o.push(p[v]+h[v]*b+u[v]*x);n.push(d)}s.push(m,m+1,m+2,m+2,m+3,m)}i([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),i([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let p of[-1,1])i([p*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),i([p*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),i([p*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let a=new s0;a.setAttribute("position",new W(o,3)),a.setAttribute("surface",new W(n,1)),a.setIndex(s);let[l,r]=gt(0,0),c=new E0({uniforms:{night:ue,clockTime:e,axis:{value:new rt(l,r,Math.sin(fe),Math.cos(fe))}},side:X,vertexShader:m2,fragmentShader:kt+x2+xt}),f=new O(a,c);f.name="Mezzanine • roof lights and galleries",t.add(f)}function*b2(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function s(r,c,f,p,h,u=2){t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(r,c),t.lineTo(f,p),t.stroke()}function i(r,c,f,p,h=n,u=700){t.font=u+" "+p+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=h,t.fillText(r,c,f)}function a(r,c,f,p){t.fillStyle=p,t.beginPath(),t.arc(r,c,f,0,Math.PI*2),t.fill()}i("440",138,41,52,o,850),i("테헤란로",286,40,38),s(405,19,405,60,e),yield"street number",i("유 리 홀",547,41,48),i("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let r=0;r<2;r++){let c=r*512;s(c+18,92,c+494,92,o,4),i(r?"EAST":"WEST",c+103,147,46),i(r?"동관":"서관",c+232,147,39,e),s(c+314,127,c+314,167,"#82a2ac"),i(r?"02":"01",c+399,147,55,o)}yield"lift panels";let l=t.createLinearGradient(0,210,621,503);l.addColorStop(0,"#0a2230"),l.addColorStop(.67,"#165469"),l.addColorStop(1,"#287f86"),t.fillStyle=l,t.fillRect(0,204,640,308);for(let r=0;r<32;r++)t.beginPath(),t.moveTo(213,213+r*4),t.bezierCurveTo(392,360+r*4,441,246+r*7,632,215+r*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=r%6===0?2:1,t.stroke();yield"waves",i("유리홀",131,288,62,n,800),i("MIDNIGHT     LINE",130,339,17,o),s(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((r,c)=>{let f=90+225*c;a(f,406,13,n),a(f,406,6,"#142a37"),i(r,f,451,29)}),a(414,406,15,o),a(414,406,8,"#142a37"),i("440",414,373,25,o);for(let r=0;r<2;r++){yield r?"east sign":"line diagram";let c=741+r*192;s(c-74,224,c+74,224,e,5),i(r?"1F":"440",c,280,r?79:73,o,800),i(r?"유리홀":"테헤란로",c,349,33,n),i(r?"GLASS HALL":"TEHERAN-RO",c,386,20,e),s(c-73,413,c+73,413,"#36535c");let f=r?-1:1;s(c-30,456,c+30,456,n,5);for(let p of[-1,1])s(c+10*f,456+p*20,c+30*f,456,n,5)}}function*vi(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*b2(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let s=new un(n);s.colorSpace=le,s.anisotropy=4,o.initTexture(s),yield"atlas";let i=new r0({map:s});function a(l,r){let c=[],f=[],p=[];function h(m,b,x,v,y,g,w,M,k,P=!1){let A=c.length/3;for(let[S,C]of[[0,0],[1,0],[1,1],[0,1]])c.push(m+(S-.5)*v*(P?1:-1),b+(C-.5)*y,x),f.push((g+2+S*(M-4))/1024,1-(w+2+(1-C)*(k-4))/512);p.push(A,A+1,A+2,A,A+2,A+3)}r(h);let u=new s0;u.setAttribute("position",new W(c,3)),u.setAttribute("uv",new W(f,2)),u.setIndex(p);let d=new O(u,i);d.name="440 • hall lettering",l.add(d)}a(t,l=>{l(0,3.98,-.302,5.6,.364,0,0,1024,80),l(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let r of[-1,1])l(4.57*r,1.702,-.236,1.11,1.89,r>0?650:842,206,182,301),l(4.57*r,1.702,-.113,1.11,1.89,r>0?842:650,206,182,301,!0)}),a(e,l=>{l(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let r of[-1,1])l(r*7.31,3.029,27.031,2.03,.453,r<0?0:512,81,512,121)})}var Ms=t=>t.toFixed(3),v2=`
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
  warped.x+=warped.y*${st.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${so.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(Ms).join(",")+")));").join(`
`)}
    float pot=80.;
    ${ro.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+Ms(t)+","+Ms(e)+")));").join(`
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
`;function yi(t,e,o){let[n,s]=gt(0,0),i={night:ue,weather:yn,clockTime:o,axis:{value:new rt(n,s,Math.sin(fe),Math.cos(fe))},tank:{value:new U(Yt,Qt,no)}};for(let[a,l,r,c,f]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let p=new E0({uniforms:i,vertexShader:kn,fragmentShader:kt+v2+xt,defines:a===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new O(new b0(l,r),p);h.rotation.x=-Math.PI/2,h.position.set(c,.019,f),h.name=a===e?"Court • light guides":"Atrium • inlaid floor",a.add(h)}}function gi(t,e,o){let n=[],s=[],i=[],a=[],l=[];function r(d,m,b,x,v,y){n.push(d,m,b),s.push(...x),l.push(v),a.push(y)}function c(d,m,b,x,v,y,g){let M=l.length,k=Z(g*73.935),P=k>.69?[.42,.38,.28]:k>.34?[.13,.304,.318]:[.263,.433,.441];for(let A=0;A<4;A++){let S=[.91,1,.61,.12][A];for(let C=0;C<8;C++){let T=C*2*Math.PI/8+.22*A+g,z=.77+.38*Z(g*188.1+C*3.1+A*.41);r(d+S*z*x*Math.cos(T),m+v*(A*.316+.18*(z-.8)),b+S*z*y*Math.sin(T),P,(.47+A*.249)*z,0);let D=M+8*A+C,j=M+8*A+(C+1)%8;A&&i.push(D-8,D,j,j,j-8,D-8),A===3&&C>1&&i.push(M+24,D,D-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,b=1.83*Math.sqrt(d/101),x=.066+.104*Z(177+d*85);c(b*Math.cos(m),.419,b*Math.sin(m),x,.026+.047*Z(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,b=.14*Z(d*71.44),x=(.142+.169*Z(d*313))*(1-d*.029);c(b*Math.cos(m),.441+d*.061,b*Math.sin(m),x,.165+.43*Z(d*57),x*.88,17.2+d)}function f(d,m,b,x,v,y,g){let w=Math.cos(x),M=Math.sin(x),k=l.length,P=g>.88?[.813,.404,.241]:g>.61?[.42,.69,.257]:[.052,.471,.314];for(let A=0;A<=6;A++){let S=A/6,C=S*S*y+.016*Math.sin(S*6.38),T=.008+.021*Math.sin(S*3.09)-.007*S;for(let D of[-1,1])r(d+C*w+T*D*M,m+S*v,b+C*M-T*D*w,P,.56+S*.58+D*.071,S*S);let z=k+A*2;A&&i.push(z-2,z-1,z+1,z+1,z,z-2)}}for(let d=0;d<44;d++){let m=6.28318*Z(88.72*d+9),b=d<26,x=b?.176+.111*Z(d*5.21):1.798;for(let v=0;v<8;v++){let y=19*v+124.53*d,g=(b?.266:.041)*(1.1+2.65*Z(19+y*37.37));f(x*Math.cos(m),.444+(b?.55*Z(y*922.56):0),x*Math.sin(m),m+v*2.48,g,.038+.066*Z(107.36*y),Z(211.32*d))}}let p=new s0;for(let[d,m,b]of[["position",n,3],["shade",l,1],["pigment",s,3],["bend",a,1]])p.setAttribute(d,new W(m,b));p.setIndex(i);let h=new O(p,new E0({uniforms:e,side:X,vertexShader:`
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
   `+xt}));h.name="Tide • garden",t.add(h);let u=new O(new Ls(1.983,72),new E0({uniforms:e,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:kt+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+xt}));u.rotation.x=-Math.PI/2,u.position.y=.437,t.add(u)}function y2(){let t=[],e=[],o=[],n=(r,c,f,p=0)=>(o.push(p),t.push(r,c,f),o.length-1),s=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],i=10;for(let r=0;r<s.length;r++){let[c,f,p,h]=s[r];for(let u=0;u<i;u++){let d=Math.PI*2*u/i;if(n(c,h+f*Math.cos(d),p*Math.sin(d)),r>0){let m=r*i+u,b=r*i+(u+1)%i;e.push(m-i,b-i,b,m-i,b,m)}}}function a(r,c=1){let f=r.map(p=>n(...p,c));for(let p=2;p<f.length;p++)e.push(f[0],f[p-1],f[p])}a([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),a([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),a([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),a([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let r of[-1,1])a([[.077,-.011,r*.062],[-.05,-.119,r*.117],[-.122,-.087,r*.142],[-.015,-.032,r*.058]],3);let l=new s0;return l.setAttribute("position",new W(t,3)),l.setAttribute("part",new W(o,1)),l.setIndex(e),l.computeVertexNormals(),l}var ks=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,g2=`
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
 }`,w2=`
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
`,wi=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,M2=`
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
`,k2=`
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
 }`;function Mi(t,e){let o=new Y;o.position.set(Yt,0,Qt),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function s(c,f){let p=new E0({uniforms:n,vertexShader:wi,...f?{side:Fs}:{},transparent:!f,depthWrite:f,fragmentShader:kt+ks+c+(f?xt:"")}),h=f?1.978:2,u=new O(new nt(h,h,4.12,76,1,!0),p);u.position.y=2.472,u.renderOrder=f?0:1,o.add(u)}s(M2,!0),s(k2,!1),gi(o,n,ks);let i=new E0({uniforms:n,vertexShader:wi,fragmentShader:kt+ks+`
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
    `+xt}),a=new r0({color:11205119});for(let[c,f,p,h]of[[.195,.4,no],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let u=new O(new nt(p,p,f,72),h?a:i);u.position.y=c,o.add(u)}let l=new At(y2(),new E0({side:X,uniforms:n,vertexShader:g2,fragmentShader:w2+xt}),56);l.name="Tide • shoals";let r=new q0;for(let c=0;c<l.count;c++){let f=c%7,p=Math.floor(c/7),h=.47+.459*Z(c*7+33),u=.77+.185*(p%5)+.057*Z(f*4.5+c),d=f*5.43+p*.631+Z(c*3.762)*.086,m=.86+f*.527+.121*Z(c*23.41)-.061;r.identity(),r.elements[0]=h,r.elements[1]=m,r.elements[2]=Z(f+33.57),r.setPosition(d,(f%2?-1:1)*(.31+.077*Z(53*f)),u),l.setMatrixAt(c,r)}return l.geometry.computeBoundingSphere(),l.boundingSphere=l.geometry.boundingSphere.clone().set(new U(0,2.46,0),2.96),o.add(l),o}var T2=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],ki=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,z2=`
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
`;function Ti(t,e){let o={night:ue,weather:yn,openHall:{value:0},...o1(e,T2)},n=new E0({uniforms:o,side:X,vertexShader:t.vertexShader,fragmentShader:vr+kt+gr+ki+z2+xt}),s=new E0({uniforms:o,side:X,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:vr+kt+gr+ki+`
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
   }`});return{mat:n,doors:s}}var Si=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=gt(t,e);for(let s of[-.2,xr+.2])Si.push(new rt(o,s,n,1))}var zi=new q0,Xe=new rt;function Ai(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>xr-.55||n<1809||n>1842||e>21||e<-11)return 0;let[s,i]=oo(e,n);if(i<.58||i>pe-.1||Math.abs(s+i*st)>Zt-.16)return 0;zi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let a=31;for(let l of Si){Xe.copy(l).applyMatrix4(zi);let r=Xe.w+.035;if(a&=(Xe.x<-r?1:0)|(Xe.x>r?2:0)|(Xe.y<-r?4:0)|(Xe.y>r?8:0)|(Xe.z<-r?16:0),!a)return 1}return 2}function S2(t,e){let o=[],n=[],s=new Ze;function i(r,c,f,p,h,u,d,m=0,b=0,x=0,v=!1){s.position.set(r,c,f),s.rotation.set(b,m,x,"YXZ"),s.scale.set(p,h,u),s.updateMatrix(),(v?n:o).push([s.matrix.clone(),d])}function a(r,c,f,p,h,u,d,m=0,b=0,x=0){i(r,c,f,p,h,u,d,m,b,x,!0)}function l(r,c,f){for(let p of[o,n]){if(!p.length)continue;let h=new At(r,p===o?c:f,p.length);for(let u=0;u<p.length;u++)h.setMatrixAt(u,p[u][0]),h.setColorAt(u,new M0(p[u][1]));h.name=e+(p===o?" • steel":" • lights"),t.add(h)}}return{add:i,bright:a,finish:l}}function A2({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,s=o?1870:1794,i=o?136:91.25,a=o?41.4:51,l=o?33:32,r=o?-.0036:.029,c=(f,p,h,u,d,m,b)=>t(n+f,p+i,s+h,u,d,m,b,r);c(0,1.32,0,a,2.64,l,5005415),c(0,2.76,0,a+.7,.28,l+.6,12239546);for(let f of[-1,1]){for(let p=-2;p<=2;p++)c(8*f,3.24,p*5.66,7.6,.96,4.37,7832202),c(8*f,3.76,p*5.66,7.35,.12,4.16,3753294);for(let p=0;p<9;p++)c(f*a*.503,.22+p*.255,0,.16,.094,l,9545386);e(n+a*.485*f,i+3.14,s+l*.485*f,.32,.36,.32,16143411)}if(o)c(0,5.34,0,20,4.95,8.18,3820373),c(0,7.97,0,22,.42,10,11123128);else{c(9.2,5.38,0,51,.39,34,6649218);for(let f=-3;f<=3;f++){c(9.2,5.03,5.18*f,50,.38,.29,10135470);for(let p of[-11,26])c(p,3.54,5.18*f,.35,3.15,.35,6913153)}for(let f=-6;f<=6;f++)c(10.1,5.63,2.4*f,45,.19,2.244,8100770);for(let f of[-1,1])c(8,4.7,16.8*f,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function P2({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let a of vn)t(a,2.23,-3.61,.29,4.46,.29,9150884),t(a,.21,-3.61,.4,.42,.4,3295065),t(a,4.17,-2.06,.154,.3,4.46,12307663);for(let a=-11;a<=11;a++)t(a,4.358,-2.13,.057,.19,4.1,9871515),a%2&&e(a,4.224,-2.13,.053,.063,3.71,16767666);let i=16634262;for(let a of[-1,1]){let l=6.6*a;t(l,.42,-6.68,.24,.84,.24,3295065),e(l,.771,-6.68,.27,.1,.27,i),t(a*Xt,1.93,0,.125,3.86,.32,9150884),t(a*2.59,1.74,.02,.064,3.33,.3,6453376),t(a*2.59,1.3,-.178,.057,.78,.07,16113084),t(a*7.1,.16,-.096,9.69,.32,.19,3295065);for(let r=0;r<=3;r++){let c=a*(3+r*3);t(c,11.46,.17,.148,22.91,.23,9150884),t(c,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let a of[-1,1])t(4.57*a,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*a,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,i);for(let a=0;a<=6;a++){let l=4.8+a*2.94;t(0,l,.21,24,.112,.17,12307663),t(0,l,.788,24,.105,.128,9150884);for(let r=-5;r<=5;r++)t(r*2.28,l,.463,.058,.064,.87,12307663,.39*(r%2?-1:1))}}function C2({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let i=-4;i<=4;i++)t(i*2.566,2,27.28,2.51,4,.114,5268331),e(i*2.566,3.34,27.183,2.35,.032,.047,16764553),t(i*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let i of[-1,1]){let a=i*7.31;t(a,1.72,27.176,3.36,3.44,.124,2372669);for(let l of[-1,1])t(a+.613*l,1.306,27.064,1.2,2.612,.067,10398629),t(a+1.314*l,1.347,27.095,.158,2.694,.185,4413029),t(a+1.44*l,1.338,27.052,.061,2.676,.063,11839384),e(a+1.415*l,1.322,27.011,.032,2.644,.042,16770481);t(a,2.67,27.077,2.782,.094,.087,5794415),t(a,3.01,27.111,2.76,.514,.128,1319980),t(a-i*1.755,1.32,27.127,.157,.47,.084,1252388);for(let l=0;l<2;l++)e(a-i*1.755,1.284+l*.095,27.073,.054,.041,.025,l?11530991:15252858);for(let l of[3.403,9.557])for(let r=0;r<10;r++){let c=i*(l+r*.158);t(c,1.862,27.134,.078,3.61,.133,r%3?8938821:12032107),(r===0||r===9)&&e(c,1.89,27.046,.014,3.11,.022,15910793)}}for(let i=0;i<4;i++){let a=4.314+i*4.54;t(0,a,26.254,23.12,.592,2.117,10332070),t(0,a-.116,25.154,23.12,.167,.088,2372669),e(0,a-.224,25.148,22.37,.043,.067,16765058),t(0,a+1.319,25.187,22.991,.052,.081,2242885);for(let l=-8;l<=8;l++)t(l*1.349,a+.814,25.211,.038,1.02,.047,11322055);for(let l=-4;l<=4;l++){let r=l*2.466;t(r,a+2.28,27.08,2.381,3.883,.087,1590357),t(r+1.21,a+2.28,27.021,.082,3.89,.154,8889517),e(r,a+3.647,26.973,2.189,.059,.042,(l+i)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let i=0;i<21;i++)t(-11.4+i*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let i of[-1,1]){let a=i*(Zt+.12);t(a,11.29,13.82,.18,22.58,27.64,3623252);for(let l=0;l<9;l++){let r=1.83+3*l;t(a-i*.133,2.02,r,.083,3.94,2.938,l%4?7169116:1519413),t(a-i*.207,1.928,r,.085,3.8,.043,10521442),t(a-i*.11,14,r,.063,16.6,.15,10335162),l%2===0&&(t(a-i*.24,11.27,r,.56,22.54,.74,2372669),e(a-i*.54,2.5,r,.054,3.21,.098,16766878))}for(let l=0;l<4;l++){let r=4.3+l*4.54;t(a-i*.724,r,13.87,1.64,.62,27.92,10198426),t(a-i*1.47,r+1.28,13.87,.088,.065,27.92,2372669),e(a-i*1.53,r-.08,13.87,.1,.054,27.92,16770743);for(let c=0;c<16;c++)t(a-i*1.47,r+.731,.9+c*1.73,.065,1.125,.072,7440277)}for(let l=0;l<6;l++){let r=4.7+l*4.1;e(a-i*.161,15.2,r,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let i=0;i<12;i++){let a=i*2.45;t(0,22.2,a,23.6,.17,.19,2372669),t(0,21.41,a,23.6,.15,.146,7440277);for(let l=-5;l<=5;l++)t(l*1.89,21.81,a,2.07,.106,.132,7440277,0,0,l%2?.41:-.41);i%2&&e(0,22.44,a+.88,22.6,.097,.521,14610427)}for(let i=-6;i<=6;i++)t(i*1.75,21.98,13.96,.144,.3,28,7440277);for(let[i,a,l,r]of so){let c=l>r,f=Math.max(l,r),p=Math.min(l,r),h=(d,m,b,x,v,y,g,w=!1)=>(w?e:t)(i+(c?b:d),m,a+(c?d:b),c?y:x,v,c?x:y,g);h(0,.407,0,p*.964,.113,f*.987,2372669);for(let d of[-1,1])h(0,.202,f*.346*d,p*.803,.404,.159,2505285),h(0,.046,f*.346*d,p*.85,.09,.245,2503489),h(d*p*.389,.359,0,.028,.018,f*.916,16172663,!0),h(d*p*.458,.433,0,.041,.039,f,12301993);let u=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=p*.09*d;h(m,.494,0,p*.079,.078,f,u[(d+5)%5]),h(m,.538,0,p*.067,.012,f-.022,u[(d+7)%5]);for(let b of[-1,1])h(m,.545,b*f*.45,.013,.005,.013,2169367)}}}function B2(t,e,o,n,s){let i=t.children[0];if(!i)return Object.assign(()=>{},{view:()=>null});let{mat:a,doors:l}=Ti(i.material,e),[r,c]=gt(0,0),f=new Y,p=new Y,h=new Y,u=new Y;f.position.set(r,0,c),f.rotation.y=eo,f.add(p,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-st,h.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},b=new bn;b.fog=n.fog,b.children.push(...n.children.filter(T=>T.isLight));let x,v=!1,y,g=!1,w=new Set,M=new rt;function k(T,z){let D=o.getRenderTarget(),j=o.getScissorTest(),G=T.frustumCulled;o.getScissor(M);try{z?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),T.frustumCulled=!1,b.children.push(T),o.render(b,s)}finally{b.children.pop(),T.frustumCulled=G,z?o.setRenderTarget(D):(o.setScissor(M),o.setScissorTest(j))}}function*P(T,z){if(v)return;let D=[];T.traverse(j=>{j.isMesh&&!w.has(j.material)&&(w.add(j.material),D.push(j))});for(let j of D){if(v||(o.compile(j,s,b),yield"day",v))return;if(z){x??(x=new hn(1,1));let G=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(j,s,b)}finally{o.setRenderTarget(G)}yield"wet"}}if(z)for(let j of D){if(v||(k(j,!1),yield"main pixel",v)||(yield"settle",v)||(k(j,!0),yield"mirror pixel",v))return;yield"settle"}}function*A(T){yield*P(new O(i.geometry,a),T),i.material=a;let z=new ht,D=new Rs({color:16777215,emissive:2106669}),j=new r0;for(let[B,F,_]of[[u,"Cornices",A2],[p,"Entrance",P2],[h,"Mezzanine",C2]]){let V=S2(B,F);_(V),V.finish(z,D,j),yield F,B===u&&(yield*P(B,T),t.add(B))}let G=(B,F,_,V)=>{let E=new b0(_,V),N=E.attributes.position;for(let a0=0;a0<N.count;a0++)E.attributes.uv.setXY(a0,(B+N.getX(a0))/24+.5,(F+N.getY(a0))/22.8);let K=new O(E,l);K.position.set(B,F,-.122),p.add(K)};G(0,13.35,24,18.9);for(let B of[-1,1])G(B*(12+Xt)*.5,1.95,12-Xt,3.9);yield*vi(p,h,o),yield"type",xi(h),yield"leaves",bi(h,d),yi(h,p,d),yield"surfaces",y=Mi(f,d),yield"shoals",yield*P(f,T),x?.dispose(),w.clear(),t.add(f),t.userData.open=!0}let S;function C(T,z,D,j,G){let B=Math.hypot(T-r,z-c);if(!g){v=B<(D?318:214),S??(S=A(D));do{let F=S.next();g=F.done,t.userData.phase=F.value}while(v&&!g);g&&(S=null)}u.visible=B<(D?473:337),p.visible=g&&B<(D?310:198),h.visible=g&&B<(D?167:113),a.uniforms.openHall.value=h.visible?1:0,y&&(y.visible=h.visible),G&&h.visible&&(d.value=j)}return C.view=(T,z)=>{let D=h.visible&&Ai(T);return D?(m.actor=z,m.sealed=D===2,m.sealed&&(u.visible=!1),m):null},C}var zs=4.36,an=7.84,Pi=1.07,cr=2.31,Ss=.212,Ci=.124,Ts=.031,Bo=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],cn=(t,e=zs)=>gt(Yt-e*Math.sin(t),Qt-e*Math.cos(t));function Bi(t,e){let[o,n]=oo(t,e);return Math.atan2(Yt-o,Qt-n)}function Ii(t,e){let[o,n]=cn(t,Pi*e);return{x:o,z:n,y:cr,scale:1-e*Pi/an}}function I2(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Bo[n.index]},get target(){let c=n.memory;return c.bearing+c.sway*Math.sin(c.rate*o)},get delta(){return U0(n.angle,n.target)},get near(){return Math.abs(n.delta)<=Ci},get perfect(){return Math.abs(n.delta)<=Ts},get score(){return n.points.reduce((c,f)=>c+f,0)+(n.points.length===Bo.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(c=>c===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:l,action:r,recover:a};function s(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function i(){let c=n.angle-Ss,[f,p]=cn(c),h=-Math.PI/2-fe-c,u=I(n.turn*zs/.52,-1,1)*Math.PI/2,d=h+u,m=t.resetCamera?d:t.a+I(U0(t.a,d),-.16,.16);t.s.set([f,p,m,Math.abs(n.turn)*zs,0])}function a(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?Bo[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,s(),i())}function l(c){if(t.sim.run(0,0,!1,!0,t.x-x0(t.z),!1),n.time+=J,n.feedback=Math.max(0,n.feedback-J),n.phase==="focus"){let f=I(c.turn||0,-1,1),p=Math.abs(n.delta);n.fine=!!c.brake,f&&(t.moving=!0),t.moving&&(t.time+=J),o+=J*(n.fine?.32:1);let h=n.fine?.216:.358+.852*I((p-.12)/.255,0,1),u=(!f||n.turn*f<0?9.6:5.35)*J;n.turn+=I(f*h-n.turn,-u,u),n.angle=U0(0,n.angle+n.turn*J),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}i()}function r(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Bo.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,s();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let f=(Math.abs(n.delta)-Ts)/(Ci-Ts);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*f))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}s(),i()}function qi(){let t=new Y;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,s=14701880;q(t,0,0,0,.18,.094,.049,e,.009),q(t,0,.036,0,.181,.019,.051,o,.005),q(t,-.026,.046,0,.049,.023,.044,e,.006),q(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let f of[-1,1]){q(t,f*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let p=0;p<5;p++)q(t,f*.092,.009-.009*p,-.012,.005,.003,.034,n,.001);q(t,f*.079,-.036,.018,.018,.009,.018,s,.002)}for(let[f,p,h,u]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])n0(t,new nt(f,f,p,32),new p0({color:u,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let f=0;f<3;f++)q(t,.06,.015-.015*f,.026,.007,.008,.004,n,.001);q(t,-.009,-.003,.026,.118,.071,.009,396313,.004),q(t,-.009,-.003,.031,.109,.063,.002,z0(423293)),q(t,-.009,-.017,.032,.086,.012,.002,z0(742760));for(let f of[-1,1])q(t,-.009+f*.029,-.003,.033,.002,.025,.001,z0(9894108)),q(t,-.009,.014*f-.003,.033,.059,.002,.001,z0(9894108));let i=new r0({color:13757303});q(t,-.009,0,.034,.015,.006,.001,i),q(t,.062,.026,.027,.008,.003,.003,i),t0(t);let a=q(t,.061,.049,0,.026,.01,.023,s,.003),l=new U,r=new U,c=1;return function(p,h,u,d){if(t.visible=h.stage===9,!t.visible)return;p.body!==t.parent&&p.body.add(t);let m=h.summer,b=1-I(Math.abs(m.turn)/.86,0,1);c+=(b-c)*(1-Math.exp(-u*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;i.color.set(m.near?10682334:16100707),a.position.y=.049-.004*x;let v=.295+.306*c+(d?.004*Math.sin(h.time*3):0),y=-.359-.059*c;t.position.set(0,v,y),t.rotation.x=.13*c-.06,p.head.rotation.x+=.132*c,p.head.rotation.y*=.42;for(let g of p.sides){let w=g.s;l.set(w*.089,v-.005,y+.001),r.set(w*.53,-1,.11),r1(g,l,r),g.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var q2="#ffb442",j2="#5fffe4";function ji(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let s=e?q2:j2;n.lineCap="round",n.lineJoin="round";function i(c,f=6,p=0){typeof c=="string"&&(c=new Path2D(c)),p&&(n.globalAlpha=p,n.fillStyle=s,n.fill(c)),n.shadowColor=s,n.strokeStyle=s,n.lineWidth=f*2.75,n.shadowBlur=f*3,n.globalAlpha=.24,n.stroke(c),n.shadowBlur=f,n.globalAlpha=.88,n.lineWidth=f*1.64,n.stroke(c),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=f*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(c)}function a(c,f,p,h,u){let d=new Path2D;d.arc(c,f,p,0,Math.PI*2),i(d,h,u)}function l(c,f,p){n.save(),n.translate(c,f),n.scale(p/10,p/10),i("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(i("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),i("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),i("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),i("M-235 183 Q-205 164 -176 183 T-118 183",3),l(175,-153,18),l(222,-114,8),l(-345,80,11)):(i("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),i("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),i("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),i("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),i("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),l(-240,-145,14),a(-191,-106,8,4),l(292,85,12));else if(t===1)if(e)i("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),i("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),i("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),i("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),l(-310,-122,19),l(194,170,10);else{i("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),i("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let c of[-155,153])a(c,115,36,8),a(c,115,10,5,.9);i("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),l(315,-84,19),l(289,-137,8)}else n.save(),e||n.rotate(Math.PI),i("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),i("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),i("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),i("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),a(-146,-84,8,5,1),a(-230,-129,7,4),a(-260,-166,14,4),l(206,-183,13),l(337,-68,10),n.restore();e?a(0,0,22,5):a(0,0,6,6,1);let r=new un(o);return r.colorSpace=le,r.anisotropy=4,r}var As=696,Ps=278,Cs=5.02,Di=t=>360/Math.PI*Math.atan(.5*t/an);function D2(t,e,o,n){let s=n.width,i=n.height,a=new Uint8Array(s*i*4),l=new hn(s,i,{colorSpace:le,samples:2}),r=o.clone();r.aspect=s/i,r.fov=Di(Cs/r.aspect),r.updateProjectionMatrix();let c=t.getRenderTarget();try{t.setRenderTarget(l),t.render(e,r)}finally{t.setRenderTarget(c)}return t.readRenderTargetPixelsAsync(l,0,0,s,i,a).then(()=>{let f=n.getContext("2d"),p=f.createImageData(s,i);for(let h=0;h<i;h++)p.data.set(a.subarray(h*s*4,(h+1)*s*4),(i-1-h)*s*4);f.putImageData(p,0,0),n.dataset.kind="print"}).finally(()=>l.dispose())}function L2(t,e,o){let n=qi(),s=new Y;s.name="Summer • glass negatives",t.add(s);let i=[],[a,l]=cn(0,0),r=new b0(3.18,1.908,20,2);function c(m){m.uniforms.tankAxis={value:new pn(a,l)},m.vertexShader=`uniform vec2 tankAxis;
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
    `)}for(let m of[-1,1]){let b=new O(r,new r0({side:X,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=c,b.renderOrder=9+m,b.name=m>0?"Summer • amber":"Summer • sea",i.push(b),s.add(b)}let f=new Map,p=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function u(m,b,x,v,y,g){if(n(v,b,y,g),s.visible=b.stage===9,!s.visible)return;let w=b.summer,[M,k]=cn(w.phase==="review"?w.angle:Bi(x.x,x.z)+Ss,an);m.position.set(M,cr,k),m.lookAt(a,cr,l);let P=Math.max(5.23*m.aspect,p.matches?8.92:5.84);h!==P&&document.querySelector("#lens").style.setProperty("--printWidth",100*Cs/P+"vw"),h=P,m.fov=Di(P/m.aspect);let A=w.target;for(let S=0;S<2;S++){let C=i[S],T=w.index*2+S;f.has(T)||f.set(T,ji(w.index,S===1)),C.material.map=f.get(T),C.material.opacity=.14+.85*I((Math.cos(w.delta)+.15)/.84,0,1);let z=Ii(A,S===1?1:-1);C.position.set(z.x,z.y,z.z),C.rotation.y=eo+Math.PI+A,C.scale.setScalar(z.scale)}}function d(m,b){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=As,x.height=Ps,m.pictures.push(x);let v=o.domElement,y=2*an*Math.tan(b.fov*Math.PI/360),g=Cs/y*v.height,w=g*Ps/As;x.getContext("2d").drawImage(v,(v.width-g)/2,(v.height-w)/2,g,w,0,0,As,Ps),x.dataset.kind="frame",D2(o,e,b,x).catch(()=>{})}return{frame:u,expose:d}}var lr={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var Li=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var v0=t=>document.getElementById(t),Bs=(t,e)=>{let o=v0(t);o.textContent!==e&&(o.textContent=e)};function R2(t,e,o){let n=t.stage===9&&t.summer,s=v0("focusHUD");if(n&&!v0("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=Li,document.head.append(h)}if(Qe&&Qe!==t.summer&&Gi(),!n&&s.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),s.hidden=!n,!n){v0("stick").dataset.cue="",v0("use").classList.remove("framed");return}let i=n.phase==="review",a=n.near||i,l=n.delta>0;s.classList.toggle("review",i),s.classList.toggle("centred",a),s.classList.toggle("precise",n.perfect),v0("retake").hidden=!i,v0("use").classList.toggle("framed",a),v0("stick").dataset.cue=a?"":l?"KeyD":"KeyA";for(let[h,u]of[...v0("focusDots").children].entries())u.classList.toggle("lit",n.points.length>h),u.classList.toggle("active",h===n.index);let r=n.feedback>0&&!a,c=i?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:a?n.perfect?"은빛 초점":"초점이 맞았어요":r?l?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":l?"오른쪽으로　→":"←　왼쪽으로";Bs("focusHint",c);let f=Math.tanh(n.delta*1.45);v0("focusBar").style.setProperty("--aim",(50+f*47).toFixed(2)+"%");let p=i?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":a?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";Bs("focusCue",p),v0("lens").classList.toggle("blink",o&&i&&n.time<.19)}function H2(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",s="#233f4a",i="#006d68",a="#ed6438";function l(b,x,v,y,g){o.fillStyle=g,o.fillRect(b,x,v,y)}function r(b,x,v,y,g=s,w=650,M=975,k="ui"){o.fillStyle=g,o.font=w+" "+y+"px "+k+", Arial, sans-serif",o.fillText(b,x,v,M)}function c(b,x,v){l(b,x,v,2,"#96a49b")}l(0,0,1080,1350,"#faf4df"),l(0,0,1080,15,i),r("심야선    /    여름 우편국",50,67,25,i,850),r("TEHERAN–RO    •    SEOUL     05",675,66,22,i,850,355,"Arial"),c(50,87,980),r("유리 속의 여름",48,167,71,n,850),r("윤해솔    ×    윤별",747,157,29,s,700,283);let f=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let x=202+b*291,v=b===1,y=v?50:746,g=x+35;o.drawImage(t.pictures[b],v?334:50,x,696,278),l(y,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),r("0"+(b+1),y+26,g+12,31,v?i:s,850),r("+"+t.points[b],y+194,g+10,25,s,700),r(Bo[b].title,y+26,g+72,35,n,840,236),c(y+26,g+94,230),f[b].forEach((w,M)=>r(w,y+26,g+143+38*M,25,s,580,233))}c(50,1090,980),r("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),r("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,i,680,697),r("심야선    /    "+t.score+"점",50,1294,28,n,800),r("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,s,650,364);let p=lr.rows.length,h=Math.floor(240/(p+8)),u=(p+8)*h,d=1030-u,m=1111;return l(d,m,u,u,"#fff"),lr.rows.forEach((b,x)=>{for(let v=0;v<p;v++)b[v]==="1"&&l(d+h*(v+4),m+h*(x+4),h,h,n)}),l(0,1339,1080,11,a),e.toDataURL("image/jpeg",.955)}function V2(){let t=v0("photoSheet"),e=v0("printShot"),o=v0("photoSave");if(t.open||!v0("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),s=o.textContent,i=e.alt;t.setAttribute("aria-label","엽서 미리보기"),v0("photoClose").onclick=()=>t.close(),e.alt=v0("keepsake").alt,e.src=o.href=v0("savePrint").href,o.download=v0("savePrint").download,o.textContent="엽서 저장 ↓",v0("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=i,o.textContent=s,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var Qe;function Gi(){v0("keepsake").removeAttribute("src"),v0("savePrint").removeAttribute("href"),Qe=null}function W2(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(v0("summerCard").hidden=!n,n&&Qe!==o){let i=H2(o);v0("keepsake").src=i,v0("savePrint").href=i,v0("copyMission").dataset.link=lr.address,v0("viewPrint").onclick=V2,Qe=o}if(Qe&&Qe!==o&&Gi(),e!=="end"||o?.phase!=="done")return;v0("panel").querySelector("h2").textContent="한 정거장 더",Bs("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let s=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(i=>Us[i]).join(" · ")+"</div>":"";v0("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([i,a])=>"<span><strong>"+a+"</strong>"+i+"</span>").join("")+"</div>"+s}var Ui={};Oi(Ui,{actRescue:()=>si,alleyEnding:()=>Wi,alleyHUD:()=>Vi,echoAction:()=>cs,echoCoach:()=>Fi,echoControls:()=>Ra,echoDestination:()=>qa,echoEnding:()=>Ei,echoHUD:()=>_i,echoPrompt:()=>ja,echoText:()=>Ri,endingShot:()=>he,instructions:()=>Hi,loadSide:()=>fi,openPaper:()=>ds,paperAction:()=>Ua,paperCoach:()=>Ya,paperControls:()=>Oa,paperPrompt:()=>_a,paperRoute:()=>Bt,paperText:()=>Qa,rescueControls:()=>ai,rescuePrompt:()=>Po,rescueTarget:()=>ar,rescueText:()=>ci,resetRescue:()=>sr,restartEcho:()=>$n,rollCredits:()=>La,saveSide:()=>li,startEcho:()=>Ia,startRescue:()=>ws,updateEcho:()=>Ha,updatePaper:()=>Xa,updateRescue:()=>ii});function _2(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return nn(e,e.truck.z+e.truck.v*.44);case"pass":return X0+H0[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return tt[Vt(e.primary)].lane;default:return 0}}function Fi(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=_2(t),s=t.steeringAssist&&t.lane!==null?-t.lane:x0(t.z)-t.x;if(n&&Math.abs(n-s)>1.93){let i=n>s;return{code:i?"KeyD":"KeyA",msg:(i?"→ ":"← ")+(e?"한 번":"짧게 "+(i?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&er(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function Ri(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",s=n+"   ·   "+o+" / 3",i=x0(t.z)-t.x;if(e.phase==="seek"){let a=Math.round(er(t)),l=t.z<H0[o].open&&a<=56;return[s,Math.abs(i-Wt(e))>1.86?"발신차 뒤로 이동":a>51?"발신차 따라잡기":l?"속도 유지":"신호 수신 중",l?"수신 구간까지  "+Math.ceil(H0[o].open-t.z)+" m":"간격  "+a+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[s,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[s,(H0[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[s,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+tt[ve(t)].name+"  ·  "+Math.max(0,Math.round(be-t.z))+" m"]:e.phase==="bonus"?[n,tt[Vt(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(Ne-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(tr-t.z))+" m"]}var _t=t=>document.getElementById(t),we=(t,e)=>{_t(t).textContent!==e&&(_t(t).textContent=e)};function Hi(t,e){let o=t.rescue;if(mt(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let i=n.direction>0?"D":"A";return{code:"Key"+i,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+i)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||Po(t)==="같이 탑승")||o.phase==="trail"&&k0(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+Po(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function Vi(t,e){let o=t.stage===6?t.rescue:null;_t("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let s=o.next,i=mt(o);if(_t("turnPanel").classList.toggle("onFoot",!i),i){let a=s?s.enter-o.u:1/0,l=a<=55&&!o.locked&&!o.manual;we("turnLead",o.leg?"귀환":"수색"),we("turnStatus",o.safe+" / 7"),_t("turnRange").hidden=!l,_t("turnPanel").classList.toggle("confirmed",o.locked),l&&(_t("turnNeedle").style.left=I((55-a)*100/55,.5,99.5)+"%"),we("turnName",o.locked?"방향 입력 완료":s?(s.direction===1?"↱  ":"↰  ")+Oe(s.direction)+"  "+Math.max(0,Math.round(a))+" m":o.leg?"219번 정류장":"달빛 사진관")}else we("turnLead","보리"),we("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),_t("turnRange").hidden=!0,we("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Wi(t){let e=t.rescue;_t("panel").querySelector("h2").textContent="마지막 승객",we("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),we("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(s=>s>=8).map(s=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][s-8]);_t("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([s,i])=>"<span><strong>"+i+"</strong>"+s+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var pt=t=>document.getElementById(t),Is=(t,e)=>{pt(t).textContent!==e&&(pt(t).textContent=e)};function _i(t){let e=t.echo,o=t.stage===7;if(pt("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,s=n==="ready",i=n==="pass",r=n==="route"?ve(t):n==="bonus"?Vt(e.primary):null,c=H0[e.index],f=n==="seek"&&Math.abs(Wt(e)-X0)>2.15,p=s?"접속 가능":i?c.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?f?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";pt("echoHUD").dataset.tone=r||(s||i?"active":n),Is("echoLabel",p),pt("echoLabel").hidden=!!r,pt("echoValue").hidden=!!r,pt("echoOptions").hidden=!r,r&&(pt("echoStation").classList.toggle("marked",r==="station"),pt("echoShuttle").classList.toggle("marked",r==="shuttle"));let h=i?1-e.readTime/7.5:f?Math.min(1,e.tracking/1.325):s?1:e.cached||e.hold;pt("echoProgress").hidden=!!r||n==="return"||n==="home",pt("echoFill").style.width=100*h+"%",Is("echoValue",i?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let u=0;u<3;u++)pt("packets").children[u].classList.toggle("read",u<e.index)}function Ei(t,e,o){let n=t.echo,s=n.primary==="station";pt("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":s?"한 층의 불빛":"막차는 간다",Is("story","유령 주파수  ·  "+tt[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let a=(s?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([f,p])=>'<div class="quote"><span class="portrait" data-face="'+br[f].tile+'"></span><div><b>'+br[f].name+"</b><p>"+p+"</p></div></div>").join(""),l=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",r='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+l+"</p></div></div>",c=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);pt("outcome").innerHTML=a+r+c+e}export{p2 as alleyDecor,Nl as callCamera,El as callHUD,Fl as createGarage,Or as createHead,Sc as drivingSuit,e2 as echoScene,Kn as equipWheel,d2 as hallMap,tl as lineMotion,I2 as openSummer,Yl as paperCamera,Ql as paperScene,Ul as poseLastCall,wl as runner,Gc as seatedAscent,B2 as steelScene,Ui as stories,R2 as summerHUD,W2 as summerPanel,L2 as summerScene};
