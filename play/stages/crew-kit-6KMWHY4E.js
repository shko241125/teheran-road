import{A as St,B as Es,C as Fr,D as nn,E as Ur,G as Xs,H as Js,a as As,b as To,c as Ps,e as Qt,f as z0,g as So,h as Wn,i as Ye,j as Cs,k as Is,l as Vt,n as Me,o as Ws,x as Fs,y as Us}from"./chunk-6TF275DP.js";import{a as ys}from"./chunk-OQY3ICPB.js";import{A as ko,B as _s,C as Wr,K as Ns,b as Gr,c as Ae,d as oe,m as Ve,o as _r,p as Ss}from"./chunk-UCDNKVXX.js";import{N as En,O as ke,P as Be,i as xo,j as go,x as Vr}from"./chunk-YVPOBL6S.js";import"./chunk-K4MRRE57.js";import{j as K,n as mt,o as we,u as Gt}from"./chunk-RDQVKA6J.js";import{a as Co,c as Qs,d as Os,e as Yc,f as Er,g as Qr,h as Ys,i as Ks,j as Zs}from"./chunk-OZ4OIDYW.js";import{B as Rs,C as Gs,D as Vs,E as it,F as Zt,G as It,H as j,I as et,J as yt,K as Hs,O as Un,P as lt,g as jt,h as Ao,i as Ce,j as Ie,k as Ls,l as Fn,m as tn,n as en,o as on,p as qs,q as js,t as Ds}from"./chunk-6EAANHR5.js";import{a as $o,b as Bs}from"./chunk-B34MQWPM.js";import{$ as ho,A as Dn,Aa as wo,B as se,Ba as _n,Ca as Mo,D as M0,Ga as Hr,H as Pt,Ia as zo,J as Rn,Ja as Nn,L as ks,N as tt,O as po,Q as zt,Qa as Nr,R as ht,Sa as Nt,T as Gn,Ta as Po,V as rt,X as qt,_ as uo,a as pe,aa as mo,b as vs,ba as E,c as J,ca as Vn,da as at,e as Ln,f as ws,fa as Q,g as co,ga as dt,ha as ve,ia as Ts,j as Jo,k as qn,ka as Rt,l as jn,la as Oe,m as Rr,ma as Hn,n as y0,na as k0,o as s0,pa as bo,q as v0,qa as Pe,ra as yo,s as Ge,sa as ue,t as lo,ta as i0,u as w0,ua as c0,v as Y,va as vo,wa as l0,xa as f0,y as fo,ya as T0,z as Ms,za as zs}from"./chunk-ANNOBGLH.js";import{a as Oc,d as a0,e as Dr,f as bs,h as nt,i as q}from"./chunk-ESC5ABED.js";function rn(t,e){let o=new Float32Array(t.length);for(let n=0;n<e.length;n+=3){let s=3*e[n],i=3*e[n+1],r=3*e[n+2],l=t[r]-t[i],a=t[r+1]-t[i+1],c=t[r+2]-t[i+2],f=t[s]-t[i],p=t[s+1]-t[i+1],h=t[s+2]-t[i+2],u=a*h-c*p,d=c*f-l*h,m=l*p-a*f;o[s]+=u,o[s+1]+=d,o[s+2]+=m,o[i]+=u,o[i+1]+=d,o[i+2]+=m,o[r]+=u,o[r+1]+=d,o[r+2]+=m}for(let n=0;n<o.length;n+=3){let s=o[n],i=o[n+1],r=o[n+2],l=1/(Math.sqrt(s*s+i*i+r*r)||1);o[n]=s*l,o[n+1]=i*l,o[n+2]=r*l}return o}function S0(t){t.setAttribute("normal",new qt(rn(t.attributes.position.array,t.index.array),3))}var{sin:Kc,cos:Zc,PI:Or}=Math,xt=(t,e)=>Math.sign(t)*Math.abs(t)**e,$s=t=>Math.max(0,Math.min(1,t)),Dt=t=>{let e=$s(t);return e*e*(3-2*e)};function Ot(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let s=t[n],i=t[n+1],r=t[Math.max(0,n-1)],l=t[Math.min(o,n+2)],a=i[0]-s[0],c=$s((e-s[0])/a),f=c*c*(3-2*c),p=[];for(let h=1;h<s.length;h++){let u=(i[h]-r[h])/(i[0]-r[0]),d=(l[h]-s[h])/(l[0]-s[0]);p.push(s[h]+(i[h]-s[h])*f+a*c*(1-c)*((1-c)*u-c*d))}return p}var Yr=new Map;function Xc(t){return Yr.has(t)||Yr.set(t,new zt(t)),Yr.get(t)}var an;function V0(){return an||(an=new dt({vertexColors:!0,shininess:22,specular:2368298,side:tt}),an.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},an)}function Wt(t=1){let e=[],o=[],n=[],s=[],i=[];function r(f,p){let[h,u,d,m=1]=f;e.push(h*t*.001,u*.001,d*.001);let g=Xc(p);o.push(g.r*m,g.g*m,g.b*m)}function l(f,p,h,u,{flip:d=!1,loop:m=!1}={}){let g=d!==t<0;i.push({vertex:e.length/3,offset:n.length,n:f,m:p,reverse:g});for(let x=0;x<=p;x++){let b=x/p,y=e.length/3;for(let v=0;v<=f;v++){let w=v/f,T=h(w,b,v,x),z=e.length/3;if(r(T,typeof u=="function"?u(w,b,T):u),v&&x){let k=z-f-2,I=k+1,P=z-1;g?n.push(k,P,z,z,I,k):n.push(k,I,z,z,P,k)}}m&&s.push([y,y+f])}}function a(f,p,h,u=16,d=5,m=1){let g=new M0(f.map(y=>new Y(...y))),x=g.computeFrenetFrames(u,!1),b=g.getSpacedPoints(u);l(d,u,(y,v,w,T)=>{let z=b[T],k=x.normals[T],I=x.binormals[T],P=typeof p=="function"?p(v):p,A=P*Zc(2*Or*y),M=P*Kc(2*Or*y)*m;return[z.x+A*k.x+M*I.x,z.y+A*k.y+M*I.y,z.z+A*k.z+M*I.z,.92+.08*Math.cos(2*Or*y)]},h,{loop:!0})}function c(){let f=new at;f.setAttribute("position",new E(e,3)),f.setAttribute("color",new E(o,3)),f.sheets=i,f.setIndex(n),S0(f);let p=f.attributes.normal,h=new Y,u=new Y;for(let[d,m]of s)h.fromBufferAttribute(p,d).add(u.fromBufferAttribute(p,m)).normalize(),p.setXYZ(d,h.x,h.y,h.z),p.setXYZ(m,h.x,h.y,h.z);return f}return{grid:l,cord:a,finish:c,get count(){return e.length/3}}}function p0(t,e,o){let n=new Q(e,V0());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:Ke,cos:Io,PI:A0,abs:sp,exp:ti}=Math,Jc=2237233,Bo=1382178,$c=11824193,tl=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function el(t,e){let{grid:o,cord:n,finish:s}=Wt(t),i=e&&t<0,r=i?.743:e?.889:1,l=i?99:e?123:142,a=i?163:e?171:141,c=i?13:e?5:-5;function f(u,d,m=0){let[g,x,b]=Ot(tl,d),y=xt(Io(u),.613),v=xt(Ke(u),.733),w=1.7*Io(v*10.91-d*4.44)+1.32*Ke(d*11.26+v*9.73),T=2.91*ti(-(((d-.29)/.08)**2)),z=a+d*l+v*(2.37+2.54*d),k=c+v*(g*r+1.19*Ke(d*17.16+v*8.17))-3.76*v*ti(-((y/.32)**2));return[b+16-.00283*k*k+y*(x+m+w-T)-d*3.19,-z,k,.765+.15*y+.066*w-.124*T]}o(40,22,(u,d)=>f(u*A0*2,d),(u,d)=>d<.109||d>.9?Bo:e?3749440:3224131,{loop:!0});for(let u of[0,1])o(40,5,(d,m)=>{let[g,x,b]=f(d*2*A0,u),y=m*.986;return[g+(59-g)*y,x-(u?2:-2)*Ke(m*A0),b+(c-b)*y]},Jc,{loop:!0,flip:!u});function p(u,d,m=0){let g=1.39*u*(1-.14*d**8),x=.016+d*(.345-.095*u*u)+.03*Io(1.7*g),b=f(g,x,3.2+4.9*x+m);return b[1]+=6.89*(1-d),b[3]=.858+.13*Ke(d*A0)+.079*Io(4.1*g),b}o(26,11,(u,d)=>p(2*u-1,d),(u,d)=>d>.92?Bo:3947339);let h=(u,d)=>Array.from({length:u+1},(m,g)=>d(g/u));for(let u of[.786,.966])n(h(19,d=>p(d*1.945-.972,u,.48)),u<.9?.66:1.26,u<.9?7758934:Bo,27,5);for(let u of[-1,1])n(h(13,d=>f((.93+.046*Ke(d*A0))*u,.313+.632*d,1.39)),1.32,Bo,19,5),n(h(13,d=>f(.853*u,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(u,d)=>{let m=p((u-.5)*.286,d*.747+.446,3.23+Ke(A0*d)*2.11);return m[0]+=d**4*5,m},(u,d)=>d>.63&&d<.8?e?$c:9733749:Bo);for(let u of[-1,1]){let[d,m,g]=p(u*.483,.557,1.025);o(12,7,(x,b)=>{let y=2*A0*x,v=A0*(b*.963+.018);return[d+1.896*Io(v),m+4.64*Io(y)*Ke(v),g+4.64*Ke(y)*Ke(v)]},(x,b)=>b>.288&&b<.46?6445147:Bo,{loop:!0,flip:!0})}return s()}var Kr=new Map;function Qn(t,e,o=!1){let n=e*(o?2:1);Kr.has(n)||Kr.set(n,el(e,o)),p0(t,Kr.get(n),"Canvas pouch")}function Ze(t,e,o,n){let s=new s0;return s.position.set(e,o,n),t.add(s),s}function sn(t,e,o,n,s,i=.061,r=1,l=null){let a=e.geometry,c=a.attributes.position,f=new Uint16Array(c.count*4),p=new Float32Array(c.count*4);for(let m=0;m<c.count;m++){let g=Math.max(.024,i-.367*c.getZ(m)*r),x=(n.position.y-c.getY(m))/g,b=Dt(.5+x*.5);if(l){let y=1-.68*Dt(.5+c.getZ(m)/.115),v=y*(1-Dt(Math.abs(x))),w=y*Dt(x)+(1-y)*b;p[4*m]=Math.max(0,1-w-v),p[4*m+1]=w,p[4*m+2]=v,f[4*m+2]=p[4*m+2]?2:0}else p[4*m]=1-b,p[4*m+1]=b;f[4*m+1]=p[4*m+1]?1:0}a.setAttribute("skinIndex",new uo(f,4)),a.setAttribute("skinWeight",new E(p,4)),a.translate(o.position.x,o.position.y,o.position.z);let h=[o.position,o.position.clone().add(n.position)].map(m=>new Pt().makeTranslation(-m.x,-m.y,-m.z)),u=[o,n];l&&(u.push(l),h.push(h[1].clone()));let d=new y0(a,e.material);return d.name=s,d.bind(new v0(u,h),new Pt),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:Zr,sin:H0,PI:_0}=Math,ol;function nl(){let{grid:t,cord:e,finish:o}=Wt();function n(i,r,l=0){let a=Math.max(0,1-i*i-r*r);return[i*(59+6*r),76*r+2,-52-26*a+30*i*i-6*r-l]}let s=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[i,r]of s.entries())t(48,r.length-1,(l,a,c,f)=>{let p=l*2*_0,[h,u]=r[f],d=h*xt(Zr(p),.87),m=h*xt(H0(p),.87),g=n(d,m,u);return g[3]=.8+.28*H0(_0*a)+.064*Zr(26*d)*H0(18*m),f||(g[2]-=i?0:14),g},(l,a)=>i===0?a<.47?2500398:1645089:a<.62?4211530:a<.89?2632499:1184799,{loop:!0});for(let[i,r,l]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let a=Array.from({length:41},(c,f)=>n(i*xt(Zr(_0*f/20),.87),i*xt(H0(_0*f/20),.87),r));e(a,.998,l,66,5)}for(let i=-2;i<=2;i++){let r=(a,c,f)=>{let p=(a-.5)*(1.23-.106*i*i),h=i*.215-.063+.218*p*p+c;return n(p,h,10.91+(1-p*p)*f)};t(26,10,(a,c)=>r(a,(c-.5)*.157,6.872*H0(_0*c)**1.06*Math.max(0,H0(_0*a))**.51),(a,c)=>c>.79?2697776:5066578,{flip:!0});let l=Array.from({length:13},(a,c)=>r(c/12,.099,1.48));e(l,a=>.411+.83*H0(_0*a),1710884,16,5)}for(let i of[-1,1])e([n(.036*i,.559,12.2),n(.18*i,.589,12.2)],1.59,15106882,5);return o()}function ei(t){p0(t,ol??(ol=nl()),"Ascent • impact pad")}function On(t,e,o,n,s){let i=new Ms(new ImageData(new Uint8ClampedArray([...o,255]),1,1));i.colorSpace=Oe,i.anisotropy=n,i.needsUpdate=!0;let r=0,l=!1,a=!1,c;async function f(h,u){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=h;try{await d.decode()}catch{u===2&&r<2&&!t.startsWith("data:")&&(window.addEventListener("online",p),a||(a=!0,c=setTimeout(p,3e3)));return}finally{u===2&&(l=!1)}r>=u||(r=u,i.dispose(),i.image=d,i.needsUpdate=!0,performance.mark(s+(u===1?"-small":"-full")),r===2&&(clearTimeout(c),window.removeEventListener("online",p)))}function p(){l||r===2||(clearTimeout(c),l=!0,f(t,2))}return f(e,1),p(),i}var oi="data:image/webp;base64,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";var{sin:he,cos:Yn,PI:u0,abs:Xr,exp:al}=Math,W0=1185054,N0=1843245,ni=3159881,Kn=4671569,Jr=13529404,sl=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],il;function cl(){let{grid:t,cord:e,finish:o}=Wt(),n=(l,a)=>Array.from({length:l+1},(c,f)=>a(f/l)),s=l=>al(-l*l),i=(l,a,c=0)=>{let[f,p,h]=Ot(sl,a),u=xt(he(l),.696),d=xt(Yn(l),.678),g=(s((a-151)/17)+s((a-244)/24)+.76*s((a-51)/33))*(1.82*he(13.1*l+.32*a)+1.13*he(19*l-.196*a))+.92*Yn(7.9*l+.162*a);return[u*(f+c+g),156-a+1.52*he(7*l+.041*a)*Xr(u),h+d*(p+c+g),.887+.093*g+.114*d]};t(64,58,(l,a)=>i(u0*2*l,a*306),(l,a)=>a<.04||a>.931?N0:Xr(he(2*u0*l))>.87?2632764:3290182,{loop:!0,flip:!0});for(let l of[0,306])t(56,5,(a,c)=>{let[f,p,h]=i(2*u0*a,l);return[f*(1-.998*c),p+(l?-1:1)*he(u0*c),h+(36-h)*c]},N0,{loop:!0,flip:!l});function r(l,a,c=0){let f=l*2-1,p=2*a-1,h=1-.211*Xr(p)**3.91;return[f*96*h,122-a*246-7.9*f*f+3.29*he(f*u0),111+8.7*(1-f*f)-2.9*p**4-12.92*f**4+c,.92+.061*Yn(11*f+a*7.31)]}t(38,42,(l,a)=>r(l,a),(l,a)=>l<.052||l>.948||a<.062||a>.934?N0:2632504,{flip:!0});for(let l of[0,1]){let a=.02+.036*l,c=[...n(36,f=>r(a+(1-2*a)*f,a,1)),...n(35,f=>r(1-a,a+(1-2*a)*(f+.02)/1.02,1)),...n(26,f=>r(1-a-(1-2*a)*(f+.02)/1.02,1-a,1)),...n(35,f=>r(a,1-a-(1-2*a)*(f+.02)/1.02,1))];e(c,l?1.03:3.04,l?Kn:W0,139,6)}for(let l of[-1,1]){let a=function(u,d,m=0){let g=l*(1.151+.772*(1-u)**10+.205*u**8+.087*he(u*5.3)+m);return i(g,10+282*u,d)};for(let u of[-.043,.043])e(n(31,d=>a(d,2.2,u)),2.87,W0,61,7);e(n(32,u=>a(u,2.91)),1.94,6906730,61);let c=l<0?.195:.289,[f,p,h]=a(c,4.38);e([[f,p+7,h],[f+4*l,p+1,h+4],[f,p-8,h+2]],3.25,Kn,8,6),e([[f,p+2,h+5],[f+8*l,p-15,h+6],[f+9*l,p-30,h],[f+5*l,p-27,h],[f+2*l,p-8,h+5]],1.57,Jr,17,5);for(let u of[138,249]){let d=(m,g)=>i(l*(.646+1.83*m),u+g*25.4-5.1*he(4.63*m),5.75);t(29,7,d,(m,g)=>g<.2||g>.8?W0:N0,{flip:l>0});for(let m of[.116,.86])e(n(19,g=>d(g,m)),.713,Kn,28,4);for(let m of[0,.99])e(n(7,g=>i(l*(.73+g*.289),u+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,g=>i(l*m,u+25.5*g-3,9)),2.37,6444891,7);e(n(6,m=>i(l*.911,u+25.53*m-3,9.26)),1.81,Jr,8)}t(18,21,(u,d)=>{let m=l*(1.506+.541*(u-.5));return i(m,171+d*91,5.31+6.13*he(d*u0))},(u,d)=>d<.08?W0:d<.16?11186357:d<.198?Jr:N0,{flip:l>0})}for(let[l,a,c]of[[65,71,43],[-54,78,38]])t(48,8,(f,p)=>{let h=2*u0*f,u=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(p*8)];return[a*u*xt(Yn(h),.415),l+c*u*xt(he(h),.403),122.63+(p>.55?3.23*he((p-.55)*11):0)-52*Math.max(0,p-.75)*2]},(f,p)=>p<.581?N0:p<.724?Kn:W0,{loop:!0,flip:!0});return o()}function ri(t){p0(t,il??(il=cl()),"219 • field receiver")}function ai(t,e){let{grid:o,cord:n,finish:s}=Wt();for(let r of[-1,1]){let l=[];for(let f=0;f<=8;f++){let p=f/4-1,h=(d,m,g)=>[d*r,m,g],u=(d,m,g,x)=>e(d,(m+p*g)*r,x).map(b=>b*1e3);l.push([h(93,158+p*13,138),h(135,141+p*12,83),h(157,128+p*12,49),h(168,127+p*13,5),h(161,134+p*13,-35),h(147+p*4,153+p*11,-60),u(441,88,7,.011),u(415,85,7,.012),u(391,84,8,.011),u(360,85,9,.013),u(328,89,11,.014),u(308,81,12,.014),u(284,78,12,.014),u(258,78,14,.013),u(243,76,12,.014),h(103+p*19,472-p*6,-27),h(102+p*19,481-p*5,4),h(102+p*18,471-p*5,41),h(101+p*17,453-p*4,66),h(89+p*18,415,92),h(76+p*16,395,119),h(68+p*15,371,142)])}let a=l.map(f=>f.map((p,h)=>[h,...p])),c=(f,p)=>Ot(a[f],p*(a[f].length-1));o(8,72,(f,p,h)=>[...c(h,p),.76+.218*he(f*u0)],f=>f<.14||f>.86?N0:ni,{flip:r>0});for(let f of[0,8,2,6])n(Array.from({length:49},(p,h)=>c(f,h/48)),f===0||f===8?1.78:.621,f===0||f===8?W0:6707019,62,4)}let i=(r,l)=>e(285+11*l+1.58*he(r*u0),-83+r*166,.024).map(a=>a*1e3);o(41,6,i,(r,l)=>l<.18||l>.82?W0:ni);for(let r of[.12,.88])n(Array.from({length:28},(l,a)=>i(a/27,r)),.872,5524296,36,4);p0(t,s(),"219 • padded straps")}var{sin:ie,cos:cn,PI:de,exp:ll,abs:gp}=Math,F0=t=>ll(-t*t),Zn=1381922,fl=2368563;var Xn=3618630,si=2697010,ii=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],pl=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],ul=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function hl(t){let e=Wt(t),{grid:o,cord:n}=e,s=[],i=[[0,0,0]],r=[-1],l=(x,b,y,v=0)=>{let w=i.length;return i.push([x*t,b,y]),r.push(v),w},a=(x,b,y=0)=>{let[v,w,T]=Ot(pl,b),z=cn(x),k=ie(x),I=2.77*F0((b-57)/23)*Math.max(0,-k);return[xt(z,.81)*(v+y)+.85*ie(b*.066),-b,T+xt(k,.87)*(w+I+y)]};o(32,34,(x,b)=>{let y=2*de*x,v=-33+136*b;return[...a(y,v,.37*ie(v*.65+1.83*y)),.817+.17*Math.max(0,cn(y))]},(x,b)=>b<.41?Zn:fl,{loop:!0}),o(36,10,(x,b)=>a(x*de*2,-20+31*b+5*ie(x*2*de),2.1+1.46*ie(b*de)),(x,b)=>b<.18||b>.82?Xn:Zn,{loop:!0}),o(14,7,(x,b)=>{let y=(x-.5)*1.57;return a(y,-14+19*b+5*ie(y),4.25+1.93*ie(b*de)*ie(x*de))},Xn);for(let x of[0,6.4])n(Array.from({length:8},(b,y)=>a(-.38+.12*y,x-11+.37*y,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(y,v)=>{let w=Math.abs(y-.5)*2,T=33+10*w**2+(ii[x][0]-28-15*w**2)*v,z=(x-1.5)*.479+(y-.5)*(.289+.193*v)*(.578+.42*ie(de*v)),k=5.13*F0((v-.72)/.273)+2.31*v;return[...a(z,T,.53+k*ie(de*y)**.77*ie(de*v)**.52),.767+.231*ie(de*y)]},x%2?3552322:3158334);let b=Array.from({length:9},(y,v)=>a((x-1.5)*.477-.169-.046*ie(v*de/8),32+v*6.1,1.07));n(b,.74,x%2?6443329:1316641,11,4)}let c=e.count;for(let[x,[b,y,v,w,T,z]]of ii.entries()){let k=l(0,-b,z);l(0,-b-y,z,k),l(0,-b-y-v,z,k+1);let I=y+v+w,P=e.count,A=(M,S,B=0)=>{let L=T*(1.036-.197*S+.065*F0((S-.44)/.082)+.071*F0((S-.76)/.086)),R=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,S)-.854)/.146)**2)),D=L*R+B;return[cn(M)*D,-b-I*S,z+ie(M)*D*.944+(x-1.5)*1.68*S]};o(14,22,(M,S)=>{let B=.048*cn(S*79)*F0((S-.45)/.109),L=A(de*2*M,S,B*6),R=.95-.17*F0((S-.45)/.041)-.16*F0((S-.762)/.041)+B;return[...L,R]},(M,S)=>S>.835?Zn:Math.cos(M*2*de)>-.07?si:1776677,{loop:!0});for(let M of[-1,1])n(Array.from({length:10},(S,B)=>A(M*1.234,.018+B*.101,.09)),.49,Xn,14,4);s.push([P,e.count,k])}let f=l(-10,-48,-23);l(-23,-72,-40,f),l(-28,-99,-48,f+1);let p=e.count,h=(x,b,y=0)=>{let v=34+b*85,[w,T,z]=Ot(ul,v);return[w+(z+y)*cn(x),-v,T+(z+y)*ie(x)]};o(19,26,(x,b)=>h(2*de*x,b),(x,b)=>b>.682?Zn:si,{loop:!0}),n(Array.from({length:11},(x,b)=>h(-1.33,b*.087,.1)),.65,Xn,16,5),s.push([p,e.count,f]);let u=e.finish(),d=u.attributes.position,m=new Uint16Array(d.count*4),g=new Float32Array(d.count*4);for(let x=0;x<c;x++)g[x*4]=1;for(let[x,b,y]of s)for(let v=x;v<b;v++){let w=d.getY(v)*1e3,T=0;for(;T<2&&w<(i[y+T][1]+i[y+T+1][1])*.5;)T++;let z=y+T,k=Dt(.5+(i[z][1]-w)/(T?13:21)),I=v*4;m[I]=k<1?r[z]:z,m[I+1]=k>0&&k<1?z:0,g[I]=k===1?1:1-k,g[I+1]=k===1?0:k}return u.setAttribute("skinIndex",new uo(m,4)),u.setAttribute("skinWeight",new E(g,4)),{geometry:u,parents:r,joint:i}}var $r=new Map;function Jn(t,e){$r.has(e)||$r.set(e,hl(e));let{geometry:o,parents:n,joint:s}=$r.get(e),i=s.map(()=>new s0),r=[];for(let a=0;a<i.length;a++){let c=i[a],f=n[a];c.name=(e<0?"Left":"Right")+" glove "+a,c.position.fromArray(s[a]).multiplyScalar(.001),r.push(new Pt().makeTranslation(-c.position.x,-c.position.y,-c.position.z)),a&&c.position.sub(new Y().fromArray(s[f]).multiplyScalar(.001)),(a?i[f]:t).add(c)}let l=new y0(o,V0());l.name=e<0?"Left glove":"Right glove",l.userData.keep=!0,l.frustumCulled=!1,l.bind(new v0(i,r),new Pt),t.add(l),t.userData.grip=(a,c=a,f=0)=>{for(let p=0;p<4;p++){let h=1+p*3,u=p?a+(p-1)*f:c;i[h].rotation.set((1.5-p)*.036*(1-u),0,-e*(.046+(.85+p*.064)*u)),i[h+1].rotation.z=-e*(.054+1.28*u),i[h+2].rotation.z=-e*(.026+.875*u)}i[13].rotation.set(-.23*a,.27*e*a,-e*.096),i[14].rotation.set(-.416*a,0,.122*e*a),i[15].rotation.x=-.194*a},t.userData.grip(.267)}var dl=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],ml=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function ta(t,e,o,n,s){let i=Ot(t?ml:dl,e),r=n?-s:s;return i[(n?0:2)+(r>0?1:0)]+r*o*i[4]}var{abs:Mp,sin:ce,cos:Te,PI:Bt,exp:na}=Math,ci=1316386,li=2301736,xl=3354683,fi=4736338,gl=4405568,pi=12348983,bl=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],yl=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function hi(t,e,o,n=0){let[s,i,r]=Ot(t,e),l=ce(o),a=Te(o),c=xt(l,.843),f=xt(a,.787),p=(r-i)*.5-f*((r+i)*.5+n),h=Dt((-e-12)/41),u=.103*na(-(((p+18)/39)**2))*(1-.7*l),d=s*(1+h*(.095*a-.06-u))+n,m=c*d-8*h*Dt((-p-104)/78)+2.1*h*a,g=h*(8.2*Dt((-p-149)/49)+2.3*Dt((p-41)/30));return[m,e+g,p]}var Xe=(t,e,o=0)=>hi(bl,t,e,o),ea=(t,e,o=0)=>hi(yl,t,e,o),ui=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*Bt/e));function vl(t=1){let{grid:e,cord:o,finish:n}=Wt(t);e(52,50,(a,c)=>{let f=-78+177*c,p=a*2*Bt,h=.77*Te(f*.321+.37*ce(p*7))*na(-(((f-16)/32)**2));return[...Xe(f,p,h),.92+.066*ce(4*p+f*.051)+h*.054]},(a,c)=>c<.42?li:xl,{loop:!0}),e(54,16,(a,c)=>ea(-92+25*c,2*Bt*a),ci,{loop:!0}),e(54,5,(a,c)=>ea(-84+8*c,2*Bt*a,1.21),fi,{loop:!0}),e(54,2,(a,c)=>{let[f,p,h]=ea(-92,2*Bt*a);return[f*(1-.997*c),p,-62+(h+62)*(1-.997*c),.73]},ci,{loop:!0}),e(56,12,(a,c)=>{let f=a*Bt*2,p=Dt((Te(f)-.31)/.61),h=Dt((-Te(f)-.19)/.69),d=-74+(-58+17.9*p+31.9*h+74)*c;return[...Xe(d,f,1.9+2.1*ce(c*Bt)),.83+.16*ce(Bt*c)]},2368817,{loop:!0}),o(ui(a=>Xe(-58+17.9*Dt((Te(a)-.31)/.61)+31.9*Dt((-Te(a)-.19)/.69),a,2.24)),1.08,fi,64),e(50,15,(a,c)=>{let f=a*2*Bt,p=52+c*43+6*Te(f),h=2.2+4.1*ce(Bt*c)-5.8*Dt((c-.84)/.16);return[...Xe(p,f,h),.83+.17*ce(c*Bt)]},(a,c)=>c>.88?li:3157817,{loop:!0}),e(52,5,(a,c)=>Xe(95+6*Te(2*Bt*a)-16*c,2*Bt*a,-3.5-12*c),1447456,{loop:!0}),o(ui(a=>Xe(54+6*Te(a),a,3)),1.26,1710115,49);let s=(a,c,f=0)=>Xe(a,c,2.7+3.94*na(-((c/.319)**2))+f);e(16,32,(a,c)=>s(-37+131*c,(a-.5)*.98),2434100);let i=[65,44,23,4,-12,-25,-34],r=[.635,.63,.625,.583,.543,.502,.459];for(let a of[-1,1]){let c=f=>a*(.412+.132*f);e(11,32,(f,p)=>{let h=-38+105*p,u=c(p)+a*(.51+.136*Math.sin(Bt*p))*f;return s(h,u,1.95+.59*ce(Bt*f))},gl);for(let f of[.048,.44]){let p=Array.from({length:17},(h,u)=>s(-37.4+104*u/16,c(u/16)+a*f,2.29));o(p,.73,f>.3?8218712:1513253,22,4)}for(let[f,p]of i.entries()){let h=a*r[f],u=(v,w,T)=>v.map((z,k)=>(z-w[k])/T),d=u(s(p+.2,h,3),s(p-.2,h,3),.4),m=u(s(p,h+.006,3),s(p,h-.006,3),.012),g=Math.hypot(...d),x=d.reduce((v,w,T)=>v+w*m[T],0)/g,b=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(v,w)=>{let T=Bt*2*v,z=2.3+2.17*w,k=z*Te(T)/b;return s(p+(z*ce(T)-x*k)/g,h+k,3+ce(w*Bt)*.981)},f<2?pi:8746339,{loop:!0}),f===i.length-1){a===1&&o(Array.from({length:12},(v,w)=>s(p,h*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let y=Array.from({length:11},(v,w)=>{let T=w/10,z=ce(T*Bt),k=p*(1-T)+i[f+1]*T,I=h*(1-T)-a*r[f+1]*T;return s(k,I,4.73+z*(a===1?4.95:1.63))});o(y,1.87,f===0?9327670:5589330,13,6)}}e(8,23,(a,c)=>Xe(-32+117*c,Bt+(a-.5)*.362,4.8+1.07*Te((a-.5)*Bt)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,pi,18,7,1.43);for(let a of[-1,1]){for(let c of[0,.091])o(Array.from({length:18},(f,p)=>{let h=p/17;return Xe(-48+h*103,a*(1.107+1.18*h+.14*ce(Bt*h)+c),2.66)}),.64,c?8614507:6509651,24,4);e(8,22,(c,f)=>{let p=1.14+1.2100000000000002*f,h=-41+c*9.75+f*72;return Xe(h,p*a,2.29+ce(Bt*c))},4866372)}function l(a,c,f,p,h,u=0){let d=Te(h),m=ce(h);e(16,5,(g,x,b,y)=>{let v=g*2*Bt,w=[.85,.98,1,.96,.85,.01][y],T=f*w*xt(ce(v),.48),z=p*w*xt(Te(v),.48),k=[-87.4,-89.8,-94.7,-97.9,-99,-99][y];return[a+T*d-z*m,k+x*u,c+z*d+T*m,.93-.17*x]},1644578,{loop:!0})}for(let a of[-1,1]){for(let[c,f]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let p=c===8;l((p?29:c===0?24:c===1?29:c===2||c===3?31:38)*a-(p?4:0),f,9.45,9.4,-a*.236,p?5:0),c!==3&&l(a*(c===0?8.5:13.2)-(p?4:0),f-2,c===0?6.54:10.4,7.7,.372*a,p?4:0)}l(a*11-6,-187,11,9,.191*a,8)}return n()}var oa=new Map;function $n(t,e){return oa.has(e)||oa.set(e,vl(e)),p0(t,oa.get(e),"field boot")}var ra=.46,aa=.31,wl=t=>{let e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)},Ml;function kl(){let{sin:t,cos:e,exp:o,abs:n,PI:s}=Math,i=b=>o(-b*b),r=[],l=[],a=[],c=new zt(15183252),f=new zt(8871244),p=new zt,h=76,u=44;for(let b=0;b<=u;b++){let y=b/u,v=465+y*146;for(let w=0;w<h;w++){let T=w*2*s/h,z=t(T),k=e(T),I=n(z),P=Math.max(0,k),A=Math.acos(k),M=i((A-.256-1.81*y)/.183)*i((y-.435)/.496),S=i((A-.544-1.856*y)/.273),B=i(I/.285)*i((y-.362)/.136)*P,L=3.14*M+1.58*B-1.34*S,R=i((y-.738)/.25),D=i(y/.267),O=38.5+18.3*D+8.93*R+2.84*y+L,V=39.64+10.11*D+6.83*R+10.21*i((y-.562)/.162)*P+2.45*y+L,H=z*O,G=-k*V+2.25-12.1*y+3.61*t(y*s);r.push(H*.001,v*.001,G*.001);let U=525+31*(1-P)+6*I-v,_=1/(1+o((U-8)/8.3)),ut=1/(1+o((v-493+9*P)/4.7)),Mt=.016*t(3.17*H+2.35*v)*e(G*1.07),Z=.05+.64*_+.39*ut+.137*S-.076*M+.031*B+Mt;if(p.copy(c).lerp(f,Math.min(1,Z)),l.push(p.r,p.g,p.b),b){let ot=b*h+w,X=b*h+(w+1)%h;a.push(ot-h,ot,X,X,X-h,ot-h)}}}let d=new at;d.setAttribute("position",new E(r,3)),d.setAttribute("color",new E(l,3)),d.setIndex(a),S0(d);let m=d.attributes.position.array,g=d.attributes.normal.array;d.morphTargetsRelative=!0,d.morphAttributes.position=[],d.morphAttributes.normal=[];for(let[b,y,v]of[["TurnLeft",ra,0],["TurnRight",-ra,0],["LookUp",0,aa],["LookDown",0,-aa]]){let w=m.slice();for(let k=0;k<m.length;k+=3){let I=m[k],P=m[k+1],A=m[k+2],M=wl((P-.491)/.101);if(M===0)continue;let S=y*M*.9,B=v*M*.61,L=A+.009,R=P-.57;w[k]=e(S)*I+t(S)*L;let D=e(S)*L-t(S)*I;w[k+1]=.57+e(B)*R-t(B)*D,w[k+2]=e(B)*D+t(B)*R-.009}let T=rn(w,d.index.array);for(let k=0;k<w.length;k++)w[k]-=m[k],T[k]-=g[k];let z=new qt(w,3);z.name=b,d.morphAttributes.position.push(z),d.morphAttributes.normal.push(new qt(T,3))}let x=new dt({vertexColors:!0,specular:2167826,shininess:24,side:tt});return x.onBeforeCompile=b=>{b.vertexShader=`varying vec3 throat;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
throat=position*1000.;`),b.fragmentShader=Co+`varying vec3 throat;
`+b.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 sheet=throat.xy+throat.zz*vec2(.248,.152);
      float fine=1.-smoothstep(.31,1.,max(length(dFdx(sheet)),length(dFdy(sheet))));
      float grain=pore(sheet*1.084+.47)-.5;
      float cell=pore(sheet*2.94)-.5;
      float fleck=smoothstep(.75,.95,pore(sheet*.671));
      float furrow=throat.y-503.+.0021*throat.x*throat.x+1.11*grain;
      float crease=exp(-furrow*furrow*.67);
      diffuseColor.rgb*=1.+(.093*cell+.064*grain-.15*fleck-.07*crease)*fine;
    `),b.fragmentShader=b.fragmentShader.replace("#include <opaque_fragment>",`
      outgoingLight=outgoingLight*.76+diffuseColor.rgb*.32;
      #include <opaque_fragment>`)},{geometry:d,material:x}}function Lo(t){let{geometry:e,material:o}=Ml??(Ml=kl()),n=new Q(e,o);n.userData.keep=!0,n.name="Haesol • throat",t.add(n);let s=n.morphTargetInfluences;return i=>{let r=Math.min(1,Math.max(-1,i.rotation.y/ra)),l=Math.min(1,Math.max(-1,i.rotation.x/aa));s[0]=Math.max(r,0),s[1]=Math.max(-r,0),s[2]=Math.max(l,0),s[3]=Math.max(-l,0)}}var di="./media/haesol-gear.jpg?v=27acb1399be4";var U0=2369078,me=1448229,nr=7172483,fn=13984043,tr=1250334,un=3158077,pn=2764869,sa=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),er=.001398,qo,Tl,ia=()=>Tl??(Tl=It(7667703));function $t(t,e=0,o=0,n=0){let s=new J;return t.add(s),s.position.set(e,o,n),s}function ca(){if(qo)return qo;let t=On(di,oi,[65,68,83],8,"gear");return qo=new dt({map:t,specular:1512481,shininess:16,side:tt}),qo.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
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
    `)},qo}function or(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],s=t[o+1],i=q((e-n[0])/(s[0]-n[0]),0,1),r=t[Math.max(0,o-1)],l=t[Math.min(o+2,t.length-1)],a=c=>{let f=n[c]??0,p=s[c]??0,h=p-f,u=.5*(p-(r[c]??0)),d=.5*((l[c]??0)-f);return f+h*i*i*(3-2*i)+i*(1-i)*(u*(1-i)-d*i)};return[a(1),a(2),a(3),a(4),a(5)]}function Le(t,e,o,{side:n=1,power:s=.9,color:i=U0,crease:r=0,panels:l,warp:a,lining:c=null,surface:f=null,nu:p=24,nv:h=28}={}){let u=[],d=[],m=[],g=[],x=new zt,b=A=>{let M=Math.cos(A),S=Math.sin(A);return{a:A,co:M,sn:S,across:sa(S,s),depth:sa(M,s)}};function y(A,{a:M,co:S,sn:B,across:L,depth:R},D=0,O=or(o,A)){let[V,H,G,U,_]=O,ut=r*(.43*Math.sin(A*.171+B*2.91+S*5.4)+.31*Math.cos(A*.307+B*4.64-S*2.14)+.226*Math.sin(A*.072+5*M)),Mt=a?.(A,S,B,L)||{},Z=D+ut*(Mt.wrinkle??1)+(Mt.swell||0),ot=U*er+L*(V*er+Z),X=_*.001-R*((S>0?H:G)*.001+Z);return[ot*n,(e-A-(Mt.hem||0))*er,X]}let v=o[0][0],w=o.at(-1)[0];for(let A=0;A<2;A++){let M=A===0,S=Array.from({length:p+1},(B,L)=>b((L/p-.5+A)*Math.PI));for(let B=0;B<=h;B++){let L=v+(w-v)*B/h,R=or(o,L);for(let D=0;D<=p;D++){let O=S[D],{co:V,across:H}=O,G=l?.(L,H,M,V)||{},[U,_,ut]=y(L,O,0,R);u.push(U,_,ut),d.push((G.x||354)/1246,1-(G.y??L)/1263),x.setHex(G.color??i),G.shade!==void 0&&x.multiplyScalar(G.shade);let Mt=(G.opacity??(l?.956:0))*q((Math.abs(V)-.065)/.31,0,1);m.push(x.r,x.g,x.b,Mt);let Z=u.length/3-1;if(D&&B){let ot=Z-p-2,X=Z-p-1,pt=Z-1;n>0?g.push(ot,X,Z,Z,pt,ot):g.push(ot,pt,Z,Z,X,ot)}}}}if(c!==null){let A=p*2,M=A+1,S=u.length/3,B=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,c],[11,-.0074,0,c],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let L=0;L<B.length;L++){let[R,D,O,V]=B[L];for(let H=0;H<=A;H++){let G=(H/p-.5)*Math.PI,U=y(v+R,b(G),D);if(u.push(U[0],U[1]+O,U[2]),d.push(H/A*.66,L*.121),x.setHex(V),m.push(x.r,x.g,x.b,0),H>0&&L>0){let _=S+L*M+H;g.push(_-M-1,_-1,_,_,_-M,_-M-1)}}}}for(let A of[!1,!0]){if(c!==null&&!A)continue;let M=[];for(let V=0;V<2;V++){let H=(V*(h+1)+(A?h:0))*(p+1);for(let G=0;G<p;G++)M.push(H+G)}let S=u.length/3,B=0,L=0,R=0;x.setHex(i);for(let V of M){let[H,G,U]=u.slice(V*3,V*3+3);u.push(H,G,U),B+=H,L+=G,R+=U,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let D=M.length,O=S+D;u.push(B/D,L/D,R/D),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let V=0;V<D;V++){let H=S+V,G=S+(V+1)%D;A===(n===1)?g.push(O,H,G):g.push(O,G,H)}}let T=new at;if(T.setAttribute("position",new E(u,3)),T.setAttribute("uv",new E(d,2)),f){let A=new Float32Array(m.length/4*3);for(let M=0,S=0;M<m.length;M+=4)A[S++]=m[M],A[S++]=m[M+1],A[S++]=m[M+2];T.setAttribute("color",new qt(A,3))}else T.setAttribute("panel",new E(m,4));T.sheets=[0,1].map(A=>({vertex:A*(p+1)*(h+1),offset:A*6*p*h,n:p,m:h,reverse:n<0})),T.setIndex(g),S0(T);let z=T.attributes.normal,k=new Y,I=new Y,P=(p+1)*(h+1);for(let A=0;A<=h;A++)for(let M of[0,p]){let S=A*(p+1)+M,B=A*(p+1)+P+p-M;for(let L of[z,T.attributes.color])L&&(k.fromBufferAttribute(L,S).add(I.fromBufferAttribute(L,B)),L===z?k.normalize():k.multiplyScalar(.5),L.setXYZ(S,k.x,k.y,k.z),L.setXYZ(B,k.x,k.y,k.z))}return it(t,T,f||ca()),(A,M,S=.0018,B=!1)=>{let[L,,,R]=or(o,A),D=Math.asin(sa(q((M-R)/L,-1,1),1/s));return y(A,b(B?Math.PI-D:D),S)}}function Ct(t,e,o,n,s=18){let i=new M0(e.map(r=>new Y(...r)));return it(t,new mo(i,s,o,5),Zt(n))}function zl(t,e,o,n,s,i,r,l=1){let[a,c,f,p]=r,h=new ht(s,i),u=h.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,(a+(f-a)*u.getX(d))/1246,1-(c+(p-c)*(1-u.getY(d)))/1263);h.setAttribute("panel",new E(Array(4).fill([1,1,1,1]).flat(),4)),it(t,h,ca(),e,o,n).rotation.y=l>0?0:Math.PI}function mi(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=p=>or([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],p)[0],n=Le(t,565,e,{color:U0,crease:.0047,nu:46,nv:66,power:.89,panels:(p,h,u,d)=>{let m=u?355-o(p)*h:888+.927*o(p)*h,g=Math.abs(h);return{x:m,color:p<324?fn:U0,opacity:g>.91?.58:.986}},warp:(p,h,u,d)=>({wrinkle:.6+.53*(p>370),swell:p>290&&p<425?.0033*Math.cos(d*8)*Math.abs(h):0})});Le(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:me,nu:82,nv:38,warp:(p,h,u)=>({hem:(5.41*Math.max(0,h)**3-2.77*u+1.46*Math.cos(4*u))*(281-p)/84,swell:86e-5*Math.cos(59*Math.acos(h))+.00162*Math.cos(.386*p+4*u)}),panels:(p,h,u,d)=>({x:355-21*h,y:q(p,212,228),opacity:.36,color:p<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let s=Le(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:fn,lining:3744561,crease:.00285,nu:48,nv:30,warp:(p,h,u,d)=>({hem:(Math.max(0,h)**7*66+4.2*u+1.82*Math.sin(7.1*d))*Math.max(0,1-(p-181)/90),swell:-.008*Math.max(0,h)**4+.001*Math.sin(p*.7)}),panels:(p,h,u)=>({x:u?355-h*58:896+h*56,y:u?Math.max(202,p+Math.max(0,1-Math.abs(h)*1.8)*21):Math.max(191,p),opacity:.86})});for(let p of[-1,1]){let h=Array.from({length:71},(d,m)=>s(185,p*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));Ct(t,h,84e-5,10897955,76);let u=Array.from({length:27},(d,m)=>s(182+3.58*m,p*4.4,.00332));Ct(t,u,.0031,me,31)}let i=Array.from({length:28},(p,h)=>280+h*9.4),r=(p,h)=>i.map(u=>n(u,p,h));Ct(t,r(0,.0036),.0043,me,34);for(let p of[-1,1]){Ct(t,r(p*5,.0021),.0011,11224604,28);let h=Array.from({length:10},(v,w)=>n(422+9.02*w,p*(63+w*1.96),.0048));Ct(t,h,.0041,U0,12);let[u,d,m]=h[0];j(t,u,d-.012,m-.002,.008,.03,.007,me,.002);let[g,x,b]=n(326,89*p,.017),y=j(t,g,x,b,.044,.032,.013,me,.004);y.rotation.y=-.473*p,y.rotation.z=.23*p,j(t,g,x,b-.007,.036,.007,.005,nr,.001).rotation.y=-.473*p}ai(t,n);let l=n(290,0,.026);j(t,0,l[1],l[2]-.005,.046,.023,.016,me,.004);for(let p of[-1,1])j(t,p*.017,l[1],l[2]-.013,.005,.021,.003,nr);let a=n(310,0,.008);j(t,...a,.009,.031,.006,5198690,.002);let c=$t(t,...n(262,-77,.035));c.rotation.y=.49,j(c,0,0,0,.054,.074,.032,me,.009),j(c,0,.003,-.016,.045,.057,.008,un,.004);for(let p=0;p<5;p++)j(c,0,-.011+p*.005,-.021,.036,.002,.003,tr);j(c,.011,.02,-.022,.014,.003,.003,ia()),yt(c,[-.019,.016,.003],[-.019,.064,.001],.004,me),lt(c);let f=[];for(let p=0;p<=84;p++){let h=p/84,u=h*2*Math.PI*13;f.push([c.position.x-.054*h+.005*Math.cos(u),c.position.y-.029-.132*Math.sin(h*2.41),c.position.z-.062*Math.sin(h*2.6)+.006*Math.sin(u)+.066*h])}Ct(t,f,.0029,me,126)}function Sl(t){let e=$t(t,0,.275,.104);ri(e),zl(e,0,.064,.1235,.117,.051,[860,308,942,344]),j(e,0,.099,.125,.052,.004,.004,ia(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])et(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)j(e,-.031,-.065+.009*o,.124,.082,.004,.003,tr,.001);j(e,.043,-.048,.126,.038,.033,.004,me,.002);for(let o=0;o<4;o++)j(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:ia());yt(e,[.08,.111,.074],[.1,.232,.084],.0044,tr),yt(e,[.08,.111,.074],[.087,.153,.078],.0094,un),yt(e,[.086,.149,.078],[.087,.156,.078],.0096,nr),et(e,.1,.232,.084,.0054,.0054,.0054,tr),Ct(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,me),lt(e)}function Al(t){Le(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:pn,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),Le(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:un,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:q(e,531,550),opacity:.88})}),j(t,0,.034,-.112,.062,.041,.016,me,.005);for(let e of[-1,1])j(t,.026*e,.034,-.122,.007,.038,.003,nr,.001),j(t,.075*e,.034,-.102,.013,.055,.012,pn,.002).rotation.y=-e*.426,j(t,.081*e,.033,.108,.015,.057,.012,pn,.002).rotation.y=e*.489,j(t,.152*e,.038,.023,.037,.058,.077,me,.007),j(t,.172*e,.04,.023,.008,.04,.063,un,.002)}function xi(t,e,o=!1){let n=Ze(t,.171*e,289*er,.005),s=Ze(n,0,-.263,0),i=$t(s,0,-.227,0),r=(a,c,f,p)=>{let h=a>330&&a<344||a>352&&a<366;return{x:ta(!1,a-4*c,c,f,e),y:a-4*c,color:h?14538187:!f&&a>433&&a<517?un:fn,opacity:a>244&&a<577?h?.36:.89:.27}},l=new J;Le(l,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:fn,crease:.0041,nu:24,nv:82,panels:r,warp:(a,c,f)=>({wrinkle:a>597?.18:a>406?.87+.46*Math.cos(f*2.74):a>329&&a<366?.32:.721,swell:-.00382*Math.exp(-(((a-463)/8)**2))*Math.max(0,c)+.00123*Math.sin(f*8.7)*Math.max(0,c)})}),sn(t,l.children[0],n,s,e<0?"Left sleeve":"Right sleeve",.071);for(let a of[333,352])Le(n,276,[[a,40,64,68],[a+1,41,65,69],[a+11,41,65,69],[a+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(c,f,p)=>({hem:-5*p}),panels:(c,f,p)=>({x:p?210-19*f:750+19*f,y:340-6*f,opacity:.215})});j(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),j(n,.056*e,-.025,.005,.004,.038,.051,fn,.002);for(let a=0;a<2;a++)j(n,.059*e,-.032+a*.01,.004,.002,.004,.029,a?U0:15656139);return Le(s,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:U0,nu:25,nv:12,panels:a=>({color:a<582?10307628:a>605?me:U0,opacity:0,shade:.84+.16*Math.sin(a*1.04)})}),o||Jn(i,e),{shoulder:n,elbow:s,hand:i}}function Pl(t,e){let o=new J,n=Ze(t,e*.081,-.031,0),s=Ze(n,0,-.416,0),i=Ze(n,0,-.416,0),r=$t(s,0,-.395,0),a=Le(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:pn,crease:.0043,nu:30,nv:112,panels:(c,f,p)=>{let h=p?Math.abs(((Math.abs(c-883)/60)**3+(Math.abs(f)/.821)**3)**.3333333333333333-1):9;return{x:ta(!0,c,f,p,e),y:c,opacity:.916-.312*Math.exp(-890*h*h),color:h<.078?7823185:pn}},warp:(c,f,p)=>({wrinkle:.8+.4*Math.exp(-(((c-844)/54)**2)),swell:.0038*Math.max(0,f)*Math.exp(-(((c-883)/49)**4+(p/.85)**4))})});return sn(t,o.children[0],n,s,"Patrol • articulated trousers",.102,-1,i),Qn(n,e),Ct(n,[a(667,61,.001),a(763,55,.002),a(804,49,.001)],.0016,6705474),$n(r,e),{thigh:n,shin:s,foot:r,kneeGuide:i}}function gi(t,e){mi(t),Sl(t),Al(e);let o=Lo(t),n=[];for(let s of[-1,1]){let i={...Pl(e,s),...xi(t,s)};for(let r of Object.values(i))lt(r);n.push({s,...i})}return n.throat=o,lt(t),lt(e),n}var ln;function Cl(){if(ln)return ln;let t=ca();return ln=t.clone(),ln.onBeforeCompile=e=>{t.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float suitDye=smoothstep(.065,.31,diffuseColor.r-diffuseColor.b);
       vec3 neutral=vec3(.68,.73,.8)*diffuseColor.r;
       diffuseColor.rgb=mix(diffuseColor.rgb,neutral,suitDye);
    `)},ln}function Il(t,e=!1){let o=$t(t,0,-.644,0);mi(o);let n=Lo(o),s=[-1,1].map(i=>{let{shoulder:r,elbow:l,hand:a}=xi(o,i,!0);return a.removeFromParent(),l.removeFromParent(),o.add(l),lt(r),lt(l),{side:i,shoulder:r,elbow:l}});return s.throat=n,lt(o),e&&o.traverse(i=>{i.material===qo&&(i.material=Cl())}),s}var la=1317156;var Bl=12078881,Ll=16092475,ql=11978442;function jo(t,e,o,n,s=[1,0,0],i=.005){let r=new M0(e.map(u=>new Y(...u))),l=new Y(...s).normalize(),a=[],c=[],f=Math.max(9,e.length*3);for(let u=0;u<=f;u++){let d=r.getPoint(u/f),m=r.getTangent(u/f),g=new Y().crossVectors(m,l).normalize().multiplyScalar(i*.5),x=new Y().crossVectors(g,m).normalize().multiplyScalar(o*.5);for(let[b,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=d.clone().addScaledVector(x,b).addScaledVector(g,y);a.push(v.x,v.y,v.z)}if(u)for(let b=0;b<4;b++){let y=u*4+b,v=u*4+(b+1)%4;c.push(y-4,v-4,v,y-4,v,y)}}let p=4*f;c.push(2,1,0,0,3,2,p,p+1,p+2,p+2,p+3,p);let h=new at;return h.setAttribute("position",new E(a,3)),h.setIndex(c),h.computeVertexNormals(),it(t,h,Zt(n))}function rr(t,e,o,n,s,i=Ll){let r=$t(t,e,o,n);r.rotation.z=s,Ct(r,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,i,30),yt(r,[.02,-.064,0],[.022,-.011,0],.0042,ql),yt(r,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let c=0;c<5;c++)yt(r,[.021,-.026-c*.0038,0],[.021,-.0272-c*.0038,0],.0077,la);return et(r,.02,-.064,0,.006,.007,.006,i),et(r,.02,-.064,-.0055,.0025,.0025,.0016,la),lt(r),r}function bi(t,e){let o=[];for(let a of[-1,1]){let c=rr(t,a*.137,-.003,-.082,-a*.23,a===1?15430950:10010571);c.rotation.y=-a*.61;let f=rr(t,a*.142,-.006,.084,a*.19,a===1?10986668:3055559);f.rotation.y=a*.53;let p=[[[a*.109,.044,-.095],[a*.123,.01,-.114],[a*.156,-.005,-.08],[a*.174,-.003,-.035],[a*.165,.035,-.027]],[[a*.168,.035,.038],[a*.169,-.007,.063],[a*.137,-.008,.101],[a*.088,.002,.127],[a*.077,.048,.106]]];for(let h of p){Ct(t,h,.005,la,18);for(let u of[h[0],h.at(-1)])j(t,...u,.019,.031,.014,Bl,.004)}o.push({front:c,rear:f,s:a,velocity:0,swing:0})}let n=[],s=Zt(3617082);for(let{thigh:a,s:c}of e){let f=[[-.103,.011,.015],[.105,.01,.075]];for(let p=0;p<2;p++){let[h,u,d]=f[p],m=new Y(d*c,u,h),g=new Y(c*(p===0?-.044:.025),-.137,p===0?-.082:.094),x=it(t,new ve(.024,1,.008),s);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:a,start:m,local:g,strap:x})}}let i=new Y(0,1,0),r=new Y,l=new Y;return(a,c,f,p,h,u)=>{for(let d of n)l.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),r.subVectors(l,d.start),d.strap.position.copy(d.start).lerp(l,.5),d.strap.scale.y=r.length(),d.strap.quaternion.setFromUnitVectors(i,r.normalize());for(let d of o){let m=p*.29*Math.cos(f-.22)*d.s+.09*h+.14*u+.017*Math.sin(2.43*c),g=Math.min(a,.09);for(;g>0;){let x=Math.min(.01,g);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,g-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var kt=1448486,yi=3160135,h0=2435637,E0=12999466,Ro=15499582,dn=11254204,sr=15722190,fa=2380138,ir=1518915,Do=1057073,jl=8548702,Dl=1448227,{sin:He,cos:P0,abs:cr,PI:vi}=Math,Ht=t=>Math.exp(-t*t),hn,ar;function Rl(){return hn||(hn=new dt({vertexColors:!0,side:tt,shininess:17,specular:2106411}),hn.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},hn)}function Je(t,e,o,n){return Le(t,e,o,{surface:Rl(),color:kt,...n})}function Gl(t,e){Ct(t,e,.0058,kt,27),Ct(t,e.map(([i,r,l])=>[i,r,l-.0048]),.0016,8943219,29);let[o,n,s]=e[1];j(t,o,n,s-.006,.011,.018,.008,dn,.002),j(t,o+.001,n-.017,s-.011,.009,.026,.003,kt,.001),j(t,o+.001,n-.025,s-.013,.009,.004,.002,Ro)}function wi(t,e){let o=Je(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:fa,crease:.00255,panels:(r,l,a)=>{let c=cr(l),f=r<250+55*c**3,p=c>.76-.14*Ht((r-425)/75),h=1-.22*Ht((r-393)/27)-.23*c**3-.26*Ht((r-529)/21)+.074*He(.23*r+7*l);return{color:f?ir:p?Do:a?fa:2505552,shade:h}},warp:(r,l,a,c)=>({wrinkle:.3+1.2*Ht((r-485)/54)+.61*Ht((r-402)/28),swell:.0017*P0(8*c)*Math.max(0,l)*Ht((r-348)/51)+.002*Ht((r-446-23*c)/6)})});Je(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:Do,nu:53,nv:41,power:.974,panels:(r,l,a,c)=>({color:r<197?Do:r<202?E0:r<204?7554349:Do,shade:.88+.106*He(62*Math.acos(c))+.058*P0(l*8)}),warp:(r,l,a)=>({hem:(Math.max(0,l)**4*.356+.04*a)*(254-r),swell:58e-5*He(62*Math.acos(l))+.00135*P0(.36*r+2.43*a)})}),Gl(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(r=>o(r,0,r<259?.0089:.0023)));for(let r of[-1,1]){let l=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let p of[0,1])Ct(t,l.map(([h,u])=>o(h,(u+p*2.5)*r,.0018)),p?75e-5:.0015,p?5731200:ir,26);let c=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([p,h])=>o(p,r*h,.012));c.unshift([r*.11,.471,-.051],[r*.103,.474,-.073]),jo(t,c,.042,h0,[1,0,0],.007),Ct(t,c.map(([p,h,u])=>[p-.015*r,h,u-.004]),.0017,6643031,22);let f=o(292,83*r,.022);j(t,...f,.049,.044,.014,kt,.004).rotation.y=-r*.41;for(let p=-1;p<=1;p++)j(t,f[0],f[1]+p*.011,f[2]-.009,.037,.003,.006,p?5857649:E0,.001).rotation.y=-r*.41;jo(t,[[r*.105,.468,-.068],[r*.106,.472,.008],[r*.1,.455,.074],[r*.09,.39,.098],[r*.084,.26,.103],[r*.113,.118,.088]],.042,yi,[1,0,0],.009),jo(t,[[r*.109,.356,-.105],[r*.062,.355,-.116],[r*.026,.354,-.12],[0,.354,-.121]],.017,kt,[0,1,0]),j(t,r*.022,.355,-.123,.009,.027,.011,r<0?dn:kt,.002)}j(t,0,.354,-.129,.036,.025,.011,h0,.003),j(t,0,.354,-.136,.019,.015,.005,Ro,.002);let n=$t(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),j(n,0,0,0,.048,.081,.031,h0,.006),j(n,0,.013,-.017,.04,.032,.004,kt,.001),j(n,0,.014,-.02,.03,.014,.002,It(6479057));for(let r=0;r<5;r++)j(n,0,-.009-r*.0047,-.017,.034,.0018,.004,1054756);if(yt(n,[-.015,.035,0],[-.017,.126,.008],.003,kt),yt(n,[-.015,.037,0],[-.017,.065,.002],.0062,kt),yt(n,[.013,.039,0],[.013,.047,0],.0063,Ro),lt(n),e)return;let s=$t(t,0,.288,.089),i=Je(s,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:h0,nu:32,nv:36,crease:.0025,power:.69,panels:(r,l,a)=>({color:cr(l)>.8?kt:r<71?E0:4739162,shade:.95+.065*Math.cos(r*.17+4*l)})});for(let r of[-1,1]){Ct(s,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([a,c])=>i(a,r*c,.004,!0)),.0033,kt,26),jo(s,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([a,c])=>i(a,c*r,.005,!0)),.023,kt,[1,0,0]);for(let a=0;a<5;a++){let c=i(84+a*22,r*(48-a),.012,!0);j(s,...c,.026,.009,.01,a===4?E0:yi,.001).rotation.y=.26*r}}Ct(s,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,kt);for(let r=0;r<4;r++){let l=109+r*26;Ct(s,[i(l,-46,.014,!0),i(l+17,0,.012,!0),i(l+26,46,.014,!0)],.0024,13935977),Ct(s,[i(l,46,.014,!0),i(l+17,0,.013,!0),i(l+26,-46,.014,!0)],.0024,13935977)}j(s,0,.061,.085,.096,.05,.02,kt,.008),j(s,0,.061,.097,.081,.034,.009,2642013,.004);for(let[r,l]of[2,1,9].entries()){let a=[93,36,111][r];for(let c=0;c<7;c++)if(a>>c&1){let f=[0,-1,1,0,-1,1,0][c],p=[2,1,1,0,-1,-1,-2][c];j(s,(r-1)*.019+f*.005,.061+p*.005,.102,f?.0023:.011,f?.009:.002,.002,sr)}}j(s,0,.095,.078,.042,.005,.005,It(9829083),.001);for(let r=0;r<9;r++){let l=(r-4)*.017,a=Array.from({length:20},(c,f)=>[l+.002*He(f*.9),-.114+.031*P0(f*vi*2/19),.083+.03*He(f*vi*2/19)]);Ct(s,a,.0085,r%3===0?10766372:14251055,22)}for(let r of[-1,1])jo(s,[[r*.054,-.062,.092],[r*.054,-.083,.116],[r*.054,-.126,.121],[r*.054,-.151,.09],[r*.054,-.142,.037]],.019,kt,[1,0,0]);rr(s,.097,-.009,.095,-.26,9419202),lt(s)}function Mi(t,e,o){let n=new s0,s=new s0;n.position.set(e*.17,.414,.003),s.position.set(0,-.268,0),t.add(n),n.add(s);let i=$t(s,0,-.237,0);ar||(ar=new dt({vertexColors:!0,shininess:17,specular:2694425,side:tt}));let r=new J;Le(r,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:ar,panels:(u,d,m)=>({color:13337447,shade:1-.22*Ht((u-345)/16)-.14*Ht((u-465)/11)-.08*Ht((u-560)/15)+d*.055}),warp:(u,d,m)=>({swell:.0026*d*Ht((u-396)/30)+.0025*m*Ht((u-448)/16)+.0021*He(m*6)*Ht((u-507)/22)-.0016*Ht((u-465)/3)*Math.max(0,d)})});let l=r.children[0].geometry,a=l.attributes.position,c=[],f=[];for(let u=0;u<a.count;u++){let d=.052-.38*a.getZ(u),m=q(.5-(a.getY(u)+.268)/(d*2),0,1),g=m*m*(3-2*m);c.push(0,g>0?1:0,0,0),f.push(1-g,g,0,0)}l.setAttribute("skinIndex",new uo(c,4)),l.setAttribute("skinWeight",new E(f,4)),l.translate(...n.position.toArray());let p=[.414,.146].map(u=>new Pt().makeTranslation(-e*.17,-u,-.003)),h=new y0(l,ar);h.name=e<0?"Left arm":"Right arm",h.userData.keep=!0,h.bind(new v0([n,s],p),new Pt),h.frustumCulled=!1,t.add(h),Je(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:ir,panels:(u,d)=>({color:u>341?E0:u>335?kt:u<280?ir:fa,shade:1+.09*He(d*8+.11*u)}),warp:(u,d,m)=>({hem:u>310?2.8*m:0})}),j(n,.055*e,-.027,.005,.006,.059,.052,Do,.003);for(let u=0;u<2;u++)for(let d of[-1,1]){let m=j(n,.058*e,-.022-u*.012,d*.009+.005,.002,.005,.022,u?Ro:sr,.001);m.rotation.x=.31*d}Je(s,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:kt,crease:.00135,power:.937,nu:21,nv:18,panels:(u,d)=>({color:u>613?7358262:u<557?10768683:h0,shade:.77+.16*He(u*.7)})});for(let u=0;u<4;u++){let d=552+u*12;Je(s,455,[[d,27-u,39-u*1.4,36-u*.9],[d+3,27-u,40-u*1.4,36-u*.9],[d+7,27-u,39-u*1.4,36-u*.9]],{side:e,nu:12,nv:2,color:u===1?6773070:Dl,warp:(m,g,x)=>({hem:x*4})})}if(e===-1){j(s,-.036,-.18,.001,.016,.046,.044,kt,.006),j(s,-.036-.008,-.18,0,.004,.042,.04,dn,.001),j(s,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)j(s,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:It(7596522));et(s,-.036,-.18+.006,-.024,.003,.005,.003,E0)}return o||Jn(i,e),{shoulder:n,elbow:s,hand:i}}function Vl(t){Je(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:cr(o)>.83?h0:5590601,shade:.87+.1*P0(12*o)-.16*Ht((e-541)/21)})}),Je(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:kt,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:kt})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),s=j(t,.171*He(n),.04,-.121*P0(n),.017,.072,.011,1120292,.004);s.rotation.y=-n}j(t,.063*e,.04,-.116,.055,.043,.014,kt,.004).rotation.y=-.36*e,j(t,.059*e,.04,-.125,.028,.028,.006,dn,.001).rotation.y=-.36*e,j(t,.059*e,.04,-.128,.018,.017,.006,kt,.001).rotation.y=-.36*e}j(t,0,.04,-.122,.062,.06,.025,Do,.009),j(t,0,.04,-.138,.05,.036,.007,Ro,.003),j(t,0,.04,-.143,.035,.022,.006,kt,.002),Ct(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),j(t,0,.01,.136,.146,.084,.054,h0,.014),j(t,0,.009,.162,.126,.071,.02,4801610,.007),j(t,.018,.012,.174,.009,.037,.003,sr),j(t,.018,.012,.174,.037,.009,.003,sr),j(t,-.041,.014,.174,.007,.049,.003,Ro)}function Hl(t,e){let o=new J,n=Ze(t,e*.081,-.031,0),s=Ze(n,0,-.416,0),i=Ze(n,0,-.416,0),r=$t(s,0,-.395,0),l=(f,p,h)=>({color:cr(p)>.82?3486778:h?6313804:5261891,shade:.92+.055*He(15*p+.13*f)-.2*Ht((f-654)/21)-.23*Ht((f-880)/21)+.09*P0(11*p)}),a=Je(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(f,p,h,u)=>{let d=Math.abs(f-885+3.8*u-2*p);return d>28&&d<45?{color:d<31||d>42?kt:2698294,shade:.78+.25*P0(d*1.4)}:f>1025?{color:h0}:l(f,p,h)},power:.946,nu:28,nv:126,crease:.00356,warp:(f,p,h)=>({wrinkle:.515+.97*Ht((f-841)/41)+1.11*Ht((f-1018)/42),swell:.0026*He(.121*f+9*h)*Ht((f-746)/105)+.0043*Ht((Math.abs(f-885+3.8*p-2*h)-37)/9)})});sn(t,o.children[0],n,s,"Ascent • articulated trousers",.099,-1,i),Je(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:f=>({color:f<657||f>686?E0:f<662||f>681?kt:3684418}),warp:(f,p,h)=>({hem:7*h-7*p})}),j(n,.087*e,-.134,-.041,.012,.053,.057,kt,.006).rotation.y=.335*e,j(n,.094*e,-.134,-.044,.01,.031,.042,dn,.004).rotation.y=.335*e,j(n,.099*e,-.134,-.045,.01,.022,.024,h0,.003).rotation.y=.335*e;for(let f of[-1,1])Ct(n,[[695,56],[721,54],[768,50],[802,46]].map(([p,h])=>a(p,h,.0018,f===-1)),.0014,8286298,23);ei(i);let c=(f,p,h)=>{let u=a(f,p,h);return u[1]-=s.position.y,u};for(let f of[1,2])Ct(s,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([p,h])=>c(p,h+f*1.7,.0022)),.0011,f===1?jl:kt);return Qn(n,e,!0),$n(r,e),{thigh:n,shin:s,foot:r,kneeGuide:i}}function ki(t,e){wi(t,!1);let o=Lo(t);Vl(e);let n=[-1,1].map(s=>{let i={...Hl(e,s),...Mi(t,s,!1)};for(let r of Object.values(i))lt(r);return{s,...i}});return n.tick=bi(e,n),n.throat=o,lt(t),lt(e),n}function _l(t){let e=$t(t,0,-.644,0);wi(e,!0);let o=Lo(e),n=[-1,1].map(s=>{let{shoulder:i,elbow:r,hand:l}=Mi(e,s,!0);return l.removeFromParent(),e.add(r),lt(i),lt(r),{side:s,shoulder:i,elbow:r}});return n.throat=o,lt(e),n}var O0=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],Q0=[0];for(let t=1;t<O0.length;t++)Q0.push(Q0.at(-1)+Math.hypot(...O0[t].map((e,o)=>e-O0[t-1][o])));function Ti(t){let e=0;for(;e<Q0.length-2&&Q0[e+1]<t;)e++;let o=q((t-Q0[e])/(Q0[e+1]-Q0[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function zi(){let t=O0.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,s){let i=q(o,0,.1);for(;i>1e-9;){let r=Math.min(i,.005555555555555556);for(let l=0;l<t.length;l++){let a=t[l],c=t[l-1],f=c?.yaw??q(n,-.67,.67),p=c?.pitch??q(s,-.63,.44),h=l?34-2.64*l:13.55,u=l?1.66:1.34,d=h*h;a.dy+=((f-a.yaw)*d-u*h*a.dy)*r,a.dp+=((p-a.pitch)*d-u*h*a.dp)*r,a.yaw+=a.dy*r,a.pitch+=a.dp*r}i-=r}for(let r=0;r<t.length;r++){let l=t[r],a=t[r-1];l.x=a?q(l.pitch-a.pitch,-.17,.16):l.pitch,l.y=a?q(l.yaw-a.yaw,-.156,.156):l.yaw,l.z=a?q((l.yaw-a.yaw)*r*.196,-.142,.142):0}return t}}function Si(t,e,o){let n=[],s=[];for(let[l,a]of O0.entries()){let c=new s0;c.name="Tie "+l,c.position.fromArray(a),l&&c.position.sub(new Y().fromArray(O0[l-1])),s.push(new Pt().makeTranslation(-a[0],-a[1],-a[2])),(n[l-1]??t).add(c),n.push(c)}let i=new y0(e,o);i.name="Haesol • bound hair",i.bind(new v0(n,s),new Pt),i.userData.keep=!0,i.frustumCulled=!1,t.add(i);let r=zi();return(l,a,c)=>{let f=r(l,a,c),p=f[0];t.rotation.set(p.x,p.y,0,"YXZ");for(let h=1;h<n.length;h++){let{x:u,y:d,z:m}=f[h];n[h].rotation.set(u,d,m,"YXZ")}}}function Ai(t=!1){let e=new dt({vertexColors:!0,shininess:22,specular:2103585,...t?{transparent:!0,depthWrite:!1}:{side:tt}});return t&&(e.userData.pixels={value:1}),e.customProgramCacheKey=()=>t?"root-aa":"tail",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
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
        #include <opaque_fragment>`))},e}var Nl;function Wl(){let{sin:t,cos:e,exp:o}=Math,n=[],s=[],i=[],r=new zt(13075052),l=new zt(14786172),a=new zt(6823449),c=new zt,f=(g,x=0)=>o(-g*g-x*x),p=43,h=84;for(let g of[-1,1])for(let x=0;x<=p;x++)for(let b=0;b<=h;b++){let y=b/h*2*Math.PI,v=x/p,w=q((v-.804)/.196,0,1),T=v-.201*w*w,z=T*t(y),k=T*e(y),I=-18.25+k*(31.78+1.17*k+z*1.76)+1.21*w*w-5.4*k*w*w-1.16*f((z+.19)/.38,(k+.66)/.31),P=1.71+z*(18.26+4.3*k)-.92*k*k+k*5.6-1.63*w+.68*f((z+.79)/.2,k/.35)-1.31*f((z-.63)/.28,(k+.3)/.24),A=f((v-.778-.037*z-.021*t(3*y))/.089)*(1-q(-1.37*k,0,.87)),M=f((z+.1)/.41,(k+.021)/.37),S=f((z+.554)/.139,(k+.093)/.17),B=f((z+.127)/.389,(k+.742)/.25),L=f((z-.16+.48*k)/.172,(k-.296)/.173),R=f((z-.396+.69*(k-.09)**2)/.103,(k-.06)/.484),D=f((k-.136-.21*z-.17*z*z)/.081,(z+.254)/.351),O=f((z+.387)/.09,(k+.24)/.133),V=f((z+.059)/.21,(k+.373)/.16),H=f((z+.116+.62*k)/.184,(k-.463)/.144),G=f((z+.21-.15*k)/.196,(k+.027)/.221),U=f((z-.316+.36*k)/.1,(k-.432)/.24),_=2.79*D-1.51*O+3.13*U-1.47*H+A*3.87+R*3.43+S*4.29+B*2.31+V*1.74+1.93*L,ut=4.93+4.35*z+2.62*k+_-2.19*M-2.21*G,Mt=w,Z=4.19*f((k-.867)/.158),ot=3.09*f((k+.878)/.134),X=72.44+ut-Z-ot-(14.3+Math.max(0,-k)*1.6)*Mt*Mt,pt=n.length/3;n.push(X*g*.001,I*.001,P*.001);let Jt=q(.13+.62*M+.52*G+.47*H+.44*f((v-.612-.025*z)/.08)+.27*O+.43*Mt-.24*A-.03*_,0,1);if(c.copy(r).lerp(l,q(_*.178,0,1)).lerp(a,Jt),i.push(c.r,c.g,c.b),b&&x){let Ft=pt-h-1;g>0?s.push(Ft-1,pt-1,pt,pt,Ft,Ft-1):s.push(Ft-1,Ft,pt,pt,pt-1,Ft-1)}}let u=new at;u.setAttribute("position",new E(n,3)),u.setAttribute("color",new E(i,3)),u.setIndex(s),u.computeVertexNormals();let d=u.attributes.normal;for(let g of[0,(p+1)*(h+1)])for(let x=0;x<=p;x++){let b=g+x*(h+1),y=new Y,v=x?h:1;for(let w=0;w<=h;w+=v)y.add(new Y().fromBufferAttribute(d,b+w));y.normalize();for(let w=0;w<=h;w+=v)d.setXYZ(b+w,y.x,y.y,y.z)}let m=new dt({vertexColors:!0,side:tt,specular:3219740,emissive:3281938,shininess:23});return m.onBeforeCompile=g=>{g.vertexShader=`varying vec3 auricle;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
auricle=position*1000.;`),g.fragmentShader=Co+`varying vec3 auricle;
`+g.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 uvSkin=auricle.zy+auricle.xx*vec2(.243,.116);
     float fine=1.-smoothstep(.28,1.16,max(length(dFdx(uvSkin)),length(dFdy(uvSkin))));
     float grain=pore(uvSkin*2.89)-.5;
     float pink=pore(uvSkin*.371)-.5;
     diffuseColor.rgb*=1.+fine*(.082*grain+vec3(.015,-.074,-.081)*pink);
     float rim=smoothstep(79.,85.,abs(auricle.x));
     diffuseColor.rgb+=rim*vec3(.039,.005,.003);
    `)},{g:u,m}}function Pi(t){let{g:e,m:o}=Nl??(Nl=Wl());t.add(new Q(e,o))}var{sin:Fl,cos:Ul,abs:El}=Math,lr=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function Y0(t){let e=El(t),o=1;for(;o<lr.length-1&&e>lr[o][0];)o++;let[n,s]=lr[o-1],[i,r]=lr[o];return s+(e-n)/(i-n)*(r-s)+3.6*Fl(t*23)+2.7*Ul(t*31.6)}var{sin:$e,cos:mn,PI:K0}=Math;function Ci(t,e){let o=tn(t,e,-1.2),n=o[0]/.079,s=(o[1]-.004)/.128,i=(o[2]-.006)/.112,r=Math.hypot(n,s,i),l=Math.atan2(n,s),a=Math.acos(-i/r),c=.013*$e(t*21.7)+.008*$e(t*47.2)+.005*mn(t*84);return(f,p=0)=>{let h=Math.min(1,f*5.72),u=h*h*(3-2*h),d=a+(K0-.146-a)*f,m=l+(t-l)*f+.04*$e(K0*f)+.011*$e(6*f+t*5),g=(1.026+c*(1-f))*u+r*(1-u)+p,x=g*$e(d),b=.009*$e(K0*f)*Math.max(0,mn(t)),y=.079*x*$e(m),v=.006-.112*g*mn(d),w=.004+.126*x*mn(m)+b*.47-.037*f**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*f);if(w>.022&&w<.129){let z=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/Ie,[k,I,P]=Ao(z),A=.0031+.056*c+.092*p,M=Math.abs(y)/(.001*k*Ie+A),S=v/(.001*(v>0?P:I)+A),B=M**(v>0?2:2.31)+S*S,L=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,B)))-1,R=.5*(L+Math.sqrt(L*L+.0016)),D=jt(Math.min(1,f*9.3))*jt(Math.min(1,(w-.022)/.034))*jt(Math.min(1,(.129-w)/.018));y*=1+D*R,v*=1+D*R}let T=jt(q((.021-w)/.013,0,1))*jt(q((.031-Math.abs(v-.002))/.015,0,1));return y-=Math.sign(y)*T*Math.max(0,Math.abs(y)-.0712),[y,w,v]}}var Ql;function Ol(){let t=[],e=[],o=[];for(let l=0;l<=287;l++){let a=(2*l/287-1)*K0,c=Ci(a,Y0(a));for(let f=0;f<=44;f++){let p=f/44;t.push(...c(p)),e.push(l/287,p);let h=t.length/3-1;l&&f&&o.push(h-44-2,h-1,h,h-44-2,h,h-44-1)}}let i=new at;i.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],i.setIndex(o),i.setAttribute("position",new E(t,3)),i.setAttribute("uv",new E(e,2)),i.computeVertexNormals(),i.computeTangents();let r=new dt({color:2167836,specular:3221296,shininess:29,side:tt});return r.onBeforeCompile=l=>{l.vertexShader=`#ifndef USE_TANGENT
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
   `)},{g:i,m:r}}function Ii(t,e){let{g:o,m:n}=Ql??(Ql=Ol());t.add(new Q(o,n));for(let s=0;s<367;s++){let i=((s+K(s+191)*.97)/367*2-1)*K0,r=K(121+s*17.3),l=K(34+s*91),a=K(915+s),c=s%3===0,f=Ci(i,Y0(i)+(c?1:0)*(3+26*r)+8*l),p=c?7:11,h=c?.27+.39*r:.96,u=[];for(let d=0;d<=p;d++){let m=h*d/p,g=$e(K0*d/p),x=(.002+.012*l)*g+.002*l+.002*mn(m*13+r),b=f(m,x);c&&(b[0]+=.0019*$e(m*16+.4*s)*g,b[1]+=.0022*$e(m*22+s)*g),u.push(b)}e.line(u,c?11e-5+11e-5*l:184e-6+323e-6*a,.18,.028,null,c?1:1.55,p+3,4)}for(let s of[-1,1]){for(let i=0;i<113;i++){let r=K(74.16*i+18*s+1),l=K(672.86*i+69),a=K(937.15*i+s*21),c=1.109+.266*r,f=c+.024*l,p=Y0(c*s)-64-47*l,h=85+121*a+29*Math.sin(7.2*r),u=[];for(let d=0;d<=9;d++){let m=d/9,g=(f-(.092-.06*l)*m+.014*Math.sin(6*m+r*13)+.066*m*m)*s,x=tn(g,p+m*h,.59+.61*Math.sin(K0*m)+.61*a);u.push(x)}e.line(u,86e-6+137e-6*l,.52,.006,null,1.13,10,4)}for(let i=0;i<36;i++){let r=K(561+i*9.1+s*17),l=K(654+i*11.1+s*16),a=K(i+316+s*131),c=i<13,f=s*(c?.95+.095*r:1.096+.05*r),p=Y0(f)-26+a*14,h=tn(f,p,.6),u=h[1],d=c?.062+.012*r:.034+.013*r;e.line([h,[s*(c?.064+.004*l:.072+.002*r),u-.016,-d+.001*a],[s*(c?.065+.003*r:.073+.002*r),.004+.005*l,-d+.009*a],[s*(c?.063+.005*l:.072+.004*l),-.018-.008*r,-d+.016*l],[s*(.056+.008*l+.004*r),-.038-(c?.039:.024)*l,-d+.009*a]],87e-6+218e-6*a,.24,.008,null,1.19,13,4)}}}function Bi(){let t=[],e=[],o=[],n=[],i=[1176];for(let[a,c]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let f=i.at(-1);for(let p=1;p<=c;p++)i.push(f+(a-f)*p/c)}let r=Array.from({length:185},(a,c)=>{let f=(c/184-.5)*Math.PI*2,p=f-.54*Math.sin(f);return{sa:Math.sin(p),ca:Math.cos(p),hairline:Y0(p)}});for(let[a,c]of i.entries()){let[f,p,h]=Ao(c);for(let u=0;u<=184;u++){let{sa:d,ca:m,hairline:g}=r[u],x=f*Ie*d,b=Ls(c),y=jt(q((22.6-Math.abs(x))/6.8,0,1))*jt(q(m*1.4,0,1)),v=jt(q(1-Math.abs(c-940.5)/2.5,0,1))*y,w=m>0?Fn(x,c,f,p)+1.48*v:b+(h-b)*-m,T=on(c)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*y*Ce(0,(c-940)/24)*Ie,z=634-f*d*.993;t.push(en(x,c)*.001,T*.001,w*.001);let k=jt(q((c-1005)/151,0,1))*jt(q((Math.abs(x)-15)/21,0,1)),I=c-54*jt(q((c-1070)/132,0,1))-26*k;if(e.push(z/1254,1-q(I/1254,.002,.998)),n.push(m,c,v,g),a&&u){let P=a*185+u;o.push(P-184-2,P-1,P,P,P-184-1,P-184-2)}}}let l=new at;return l.setAttribute("position",new E(t,3)),l.setAttribute("uv",new E(e,2)),l.setAttribute("land",new E(n,4)),l.sheets=[{vertex:0,offset:0,n:184,m:i.length-1,reverse:!0,chin:i}],l.setIndex(o),S0(l),pa(l),l}function pa(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];let n=Array.from({length:5},()=>e.slice()),[s,i,r,l,a]=n;for(let c=0;c<e.length;c+=3){let f=e[c]*1e3,p=e[c+1]*1e3,h=e[c+2]*1e3,u=Math.abs(f),d=Math.sign(f),m=jt(q((-h-23)/43,0,1)),g=t.attributes.land.getY(c/3),x=t.attributes.land.getZ(c/3);if(g>=826&&g<=1060&&u<=45&&m>=.001){let P=jt(q((45-u)/19,0,1)),A=jt(q(1-Math.abs(g-941)/111,0,1)),M=P*A*m,S=jt(q(u/22,0,1)),B=Ce(u/22,(g-941)/48);l[c]-=d*4.68*S*M*.001,l[c+1]+=(.041*(941-g)*B-.8*S)*M*.001,l[c+2]-=(2.62+1.84*B-2.65*x)*M*.001,a[c]+=d*3.25*S*M*.001,a[c+1]+=(1.33*S-.026*(941-g)*B)*M*.001,a[c+2]+=(.16+.83*S)*M*.001}{let P=jt(q((23.8-u)/11.1,0,1)),A=jt(q((g-939)/3,0,1)),M=jt(q((g-944)/89,0,1))*(.39+.61*m),S=P*Ce(0,(g-941)/48)*m;r[c]-=d*S*63e-5,r[c+1]+=(S*(.84-6.54*A)-3.87*M)*.001,r[c+2]+=(M*1.83-S*.68+8.29*x*P)*.001}if(!m)continue;let b=Ce((u-21)/12,(p+71)/11.5),y=Ce(u/18,(p+71.5)/7),v=Ce(u/34,(p+92)/19),w=Ce((u-36)/18,(p+32)/16),T=Ce((u-18)/18,(p-17.5)/8.2),z=Ce((u-38)/16,(p-24)/8.3),k=Ce((u-11.2)/7.7,(p+43)/9),I=Ce((u-47)/12,(p+3)/13);s[c]+=(-2.22*T-.62*b-.83*z)*d*m*.001,s[c+1]+=(-3.43*T+.67*z-1.65*b+.4*v-.43*I)*m*.001,s[c+2]+=(-1.11*T-.71*y-.87*z)*m*.001,i[c]+=(3.45*b+.82*w+.49*k)*d*m*.001,i[c+1]+=((3.61+.016*f)*b+1.2*y+2.92*w+.84*z+1.43*I+.77*k)*m*.001,i[c+2]+=(2.69*b-.84*y-1.83*w+.72*v)*m*.001}for(let c of n){let f=rn(c,t.index.array);for(let p=0;p<c.length;p++)c[p]-=e[p],f[p]-=o.array[p];t.morphAttributes.position.push(new qt(c,3)),t.morphAttributes.normal.push(new qt(f,3))}}var Yl=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],fr=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),Kl;function Zl(){let t=[],e=[],o=[];for(let r of[-1,1]){let l=-.045,a=87.59;for(let[c,[f,p,h,u,d]]of Yl.entries()){let m=Math.cos(u),g=Math.sin(u),x=l+.5*f*m,b=a-.5*f*g-.5*h,y=-72.78+d+r*(c===1?.18:.055);for(let v=0;v<=12;v++){let w=(v/12-.5)*Math.PI,T=fr(Math.cos(w),.285),z=(fr(Math.sin(w),.459)+1)*.5;for(let k=0;k<=24;k++){let I=2*Math.PI*k/24,P=fr(Math.sin(I),.659),A=fr(Math.cos(I),.792),M=.5*f*T*P*(1-.061*z),S=.5*h*T*A+z*.61,B=y+(.231+.078*c)*P*P+.158*P+(c===2?.69*Math.abs(P):0),L=t.length/3;t.push((x+m*M+g*S)*r*.001,(B+p*z)*.001,-(b-g*M+m*S)*.001);let R=(.43+.57*Math.max(A,0))*(1.13-.9*z)*(1-.186*c);if(e.push(R*.377,R*.311,R*.258),k&&v){let D=L-24-1;r>0?o.push(D-1,L-1,L,L,D,D-1):o.push(D-1,D,L,L,L-1,D-1)}}}l+=f*m-.083,a-=f*g}}let i=new at;return i.setAttribute("position",new E(t,3)),i.setAttribute("color",new E(e,3)),i.setIndex(o),i.computeVertexNormals(),i}function Li(){let t=new Q(Kl??(Kl=Zl()),new dt({vertexColors:!0,side:tt,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var qi="data:image/webp;base64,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";var ji="./media/haesol-face.jpg?v=6057b6d96159";var ua,Jl=`
 uniform float cover;
 uniform float field;
 uniform vec3 expression;
 varying vec4 outline;
 varying vec3 mm;
 ${Co}
 float patchAt(vec2 v){
    return exp(-dot(v,v));
 }
`,$l=`
 #include <map_fragment>
 float h=outline.y;
 float ax=abs(mm.x);
 float cheek=smoothstep(786.,1040.,h);
 float jawEdge=smoothstep(975.,1109.,h);
 float side=1.-smoothstep(.21+.075*cheek+.093*jawEdge,.51+.27*cheek+.044*jawEdge,outline.x);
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
 sideSkin*=1.-.22*smoothstep(888.,1151.,h);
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
 // Small variations of melanin follow the cheeks and nose. The tone and
 // relief occupy the same rest coordinates while she speaks or squints.
 float pigment=pore(uvDetail*.84+vec2(2.51,1.27)*.08*grain);
 float spots=smoothstep(.755,.993,pigment)*fine*socket*skinOnly;
 float flushing=cheekHigh+.42*nose+.4*warmth;
 diffuseColor.rgb*=1.-vec3(.152,.212,.224)*spots*flushing;
 float blush=patchAt(vec2((ax-46.)/22.,(h-698.)/112.));
 diffuseColor.rgb*=1.+vec3(.086,-.038,-.021)*blush*socket;
 float corner=patchAt(vec2((ax-44.)/9.,(h-534.)/32.));
 diffuseColor.rgb*=1.-vec3(.18,.234,.22)*corner*socket;
 float mark=patchAt(vec2((mm.x+45.4)/.59,(mm.y+20.4)/.53));
 diffuseColor.rgb*=1.-vec3(.67,.73,.78)*mark*socket;
 float smile=max(expression.x,0.);
 float focus=max(-expression.x,0.);
 diffuseColor.rgb*=1.-socket*(browOcclusion*(.075+.185*focus)+nostrils*.67+dimple*(.18+.38*smile));
 diffuseColor.rgb*=1.+vec3(.155,-.148,-.083)*mouth;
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
 float jaw=smoothstep(940.,1146.,h)*(1.-smoothstep(-.52,-.23,outline.x)*.48);
 float chinShade = smoothstep(1001.,1174.,h)*(1.-smoothstep(-.33,.54,outline.x));
 float chinDrop=smoothstep(1110.,1185.,h);
 diffuseColor.rgb*=1.-.23*jaw-vec3(.086,.137,.147)*chinShade-vec3(.082,.135,.159)*chinDrop;
 float gap=smoothstep(.12,.74,inner);
 vec3 oral=mix(vec3(.059,.011,.014),vec3(.018,.003,.006),smoothstep(.16,.87,inner));
 float tongue=patchAt(vec2((h-941.18)*2.06,ax/9.96))*smoothstep(.33,.94,expression.y);
 oral+=vec3(.063,.009,.012)*tongue;
 diffuseColor.rgb=mix(diffuseColor.rgb,oral,gap);
`,t2=`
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
`,e2=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,o2=`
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
      +vec3(.139,.073,.046)*rim*(1.-.81*chinDrop-.12*chinShade)
      +spark*vec3(.043,.041,.04)*(.31+.74*oil+1.34*lower)*(1.+cells*1.03*fine));
 #include <opaque_fragment>
`;function Di(t=!1){ua||(ua=On(ji,qi,[187,133,106],4,"face"));let e=new dt({map:ua}),o={value:0},n={value:new Y};return e.userData={helmet:o,expression:n},e.onBeforeCompile=s=>{s.uniforms.cover=o,s.uniforms.field={value:t?1:0},s.uniforms.expression=n,s.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),s.fragmentShader=Jl+s.fragmentShader.replace("#include <map_fragment>",$l).replace("#include <normal_fragment_maps>",t2).replace("#include <lights_phong_fragment>",e2).replace("#include <opaque_fragment>",o2)},e}var Ri;function da(t,e){let[o,n]=Ao(e);return Fn(t*Ie,e,o,n)*.001}function Gi(t,e,o){let r=new Float32Array(3066),l=new Float32Array(1022*2),a=new Float32Array(1022*2),c=[],f=Array.from({length:73},(I,P)=>Ks(e,P/72));for(let I of[0,7])for(let P=0;P<6;P++)for(let A=0;A<72;A++){let M=A+(P+I)*73;c.push(M,M+1,M+73,M+1,M+73+1,M+73)}let p=new at;p.setAttribute("position",new qt(r,3).setUsage(Rr)),p.setAttribute("uv",new qt(l,2)),p.setAttribute("lidFold",new qt(a,2)),p.setIndex(c);let h=new Q(p,o);h.frustumCulled=!1,t.add(h);let u=[],d=[],m=[],g=[],x=I=>{let P=Math.sin(I*5.12837+e*2.43)*149.459;return P-Math.floor(P)};for(let I of[!1,!0])for(let P=I?13:7;P<71;P++){if(I&&x(P*11.32)<.69)continue;let A=P/72,M=x(P*31),S=x(Math.floor(P/3)+43),B=x(P*13.43)-.5,L=u.length*5;u.push({i:P,lower:I,spread:e*(A*A*.46+.045+.192*(S-.5)+B*.172+.065*(1-P%3)),width:(I?45e-6:132e-6)+(I?38e-6:79e-6)*M,length:((I?55e-5:.00245)+(I?.00129:.00371)*Math.sin((A-.12)*2.82))*(.63+.41*M+.205*S),rnd:M,sway:B}),m.push(L,L+1,L+2,L+1,L+2,L+3,L+2,L+3,L+4),d.push(...Array(15).fill(0));for(let R=0;R<5;R++){let D=(I?.053:.014)+.009*M+(R===4?.029:0);g.push(D*1.36,D*.68,D*.59)}}let b=u.length*5;for(let I=0;I<73;I++){d.push(0,0,0,0,0,0),g.push(.017,.006,.007,.026,.012,.011);let P=b+I*2;I>0&&m.push(P-2,P-1,P,P-1,P,P+1)}let y=new at;y.setIndex(m);let v=new E(d,3).setUsage(Rr);y.setAttribute("position",v),y.setAttribute("color",new E(g,3));let w=new Q(y,new rt({vertexColors:!0,side:tt}));w.frustumCulled=!1,t.add(w);let T=-1,z=-1,k=-1;return(I,[P,A])=>{if(!(T===I&&Math.abs(P-z)<.0028&&Math.abs(A-k)<.0028)){T=I,z=P,k=A;for(let M=0;M<=72;M++){let{x:S,top:B,bottom:L,edge:R}=f[M],D=L-B,O=B+D*P,V=L-D*A;for(let H=0;H<14;H++){let G=H<7,_=(G?H:13-H)/6,ut=G?B-12-7*R*I:L+7+4*R*I,Mt=G?O+.85:V-.84,Z=ut+(Mt-ut)*_,ot=11e-6+.00124*R*jt(Math.min(1,_*(1.17+.26*I)))+35e-5*R*(G?1:.28)*Math.sin(_*Math.PI)**2+455e-6*R*I*Math.sin(_*Math.PI)**2,X=M+H*73;r[3*X]=en(S*Ie,Z)*.001,r[3*X+1]=on(Z)*.001,r[3*X+2]=da(S,Z)-ot,l[2*X]=(634-.993*S)/1254;let pt=G?ut+16*_:ut-8*_;l[2*X+1]=1-pt/1254,a[2*X]=M/72,a[2*X+1]=(G?1:-1)*(1+_)}}for(let M=0;M<u.length;M++){let{i:S,lower:B,length:L,spread:R,width:D,rnd:O,sway:V}=u[M],H=3*(S+(B?7:6)*73),G=r[H]+V*255e-6,U=r[H+1],_=r[H+2]-6e-5,ut=L*(B?-.46-.14*O:.324+.293*O-.823*I),Mt=L*R,Z=B?-44e-6:-32e-5,ot=M*5;v.setXYZ(ot,G-D,U,_),v.setXYZ(ot+1,G+D,U,_),v.setXYZ(ot+2,G+Mt*.4-D*.76,U+ut*.3+Z,_-L*.57),v.setXYZ(ot+3,G+Mt*.4+D*.76,U+ut*.3+Z,_-L*.57),v.setXYZ(ot+4,G+Mt,U+ut,_-L)}for(let M=0;M<73;M++){let S=3*(M+438),L=87e-5*f[M].edge*(.57+.78*M/72),R=b+M*2,D=r[S+2]-165e-6;v.setXYZ(R,r[S],r[S+1]-22e-6,D),v.setXYZ(R+1,r[S],r[S+1]+L,D-9e-5)}v.needsUpdate=!0,p.attributes.position.needsUpdate=p.attributes.uv.needsUpdate=!0,p.computeVertexNormals()}}}var ha;function n2(t,e){if(!ha){let n=new at,s=[],i=[],r=[],l=a=>{let c=Math.sin(a*123.456)*83.718;return c-Math.floor(c)};for(let a of[-1,1])for(let c=0;c<122;c++){let f=(c+l(c*8+a))/122,p=12.4+44*f,h=499-22*f-18*Math.sin(f*Math.PI)+9.5*Math.cos(f*2.85)-22*l(c+a*634),u=3.2+3.6*l(c*117)+2.44*Math.sin(Math.PI*f),d=.18+Math.min(1,f*3.45)*.83,m=25.6*Math.exp(-f*3.42)+3.3-16.2*f,g=.033+.053*l(c*52+.43);for(let x=0;x<=3;x++){let b=x/3,y=(p+u*b*d)*a,v=h-(m+5.8*(l(c*131.4+a)-.5))*b-(3.5+3.7*l(c+78))*Math.sin(Math.PI*b);for(let w of[-1,1]){let T=v+w*g*(1-b*.97)/Ie,z=s.length/3;s.push(en(y,T)*.001,on(T)*.001,da(y/Ie,T)-(24e-5+51e-5*Math.sin(Math.PI*b))),i.push(.526,T,0),x&&w===1&&r.push(z-3,z-2,z,z,z-1,z-3)}}}n.setAttribute("position",new E(s,3)),n.setAttribute("land",new E(i,3)),n.setIndex(r),n.computeVertexNormals(),pa(n),ha=n}let o=new Q(ha,new rt({color:3086870,side:tt}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function Vi(t,e=!1){Ri??(Ri=Bi());let o=Di(e),n=new Q(Ri,o);n.name="Haesol • face",t.add(n),n2(t,n),t.add(Li());let s=new dt({map:o.map,side:tt,emissive:3414294,specular:1971217,shininess:23});s.userData.shut={value:0},s.onBeforeCompile=l=>{l.uniforms.shut=s.userData.shut,l.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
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
    `)};let i=Zs(t,da,Ie),r=[Gi(t,1,s),Gi(t,-1,s)];return(l,a,c=0,f=0,p=0,h=0,u)=>{n.morphTargetInfluences[2]=q(p,0,1),n.morphTargetInfluences[3]=u?.round||0,n.morphTargetInfluences[4]=u?.spread||0,o.userData.expression.value.set(c,p,u?.heat||0),n.morphTargetInfluences[0]=q(-c,0,1),n.morphTargetInfluences[1]=q(c,0,1),o.userData.helmet.value=a?1:0;let d=Ys(l,h,u?.attention);s.userData.shut.value=d;let m=i(l,f,a,d,c,u);for(let g of r)g(d,m)}}var Z0=t=>{let e=new J;return t.add(e),e},pr=t=>new M0(t.map(e=>new Y(...e))),Hi=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function _i(t,e,o){let n=[],s=[];for(let r=0;r<=o;r++)for(let l=0;l<=e;l++){n.push(...t(l/e,r/o));let a=n.length/3-1;l&&r&&s.push(a-e-2,a-1,a,a,a-e-1,a-e-2)}let i=new at;return i.setAttribute("position",new E(n,3)),i.setIndex(s),i.computeVertexNormals(),i}function xa(t=!1){let e=[],o=0,n=0;function s(r,l,a=.92,c=.015,f=null,p=1.17,h=12,u=6){e.push({points:r,base:l,root:a,tip:c,color:f,w:p,res:h,rad:u}),o+=(h+1)*u,n+=h*u*6}function i(r){let l=new at,a=(L,R,D=Float32Array,O=!1)=>{let V=new D(o*R);return l.setAttribute(L,new qt(V,R,O)),V},c=a("position",3),f=a("normal",3),p=a("color",3),h=a("fibre",4),u=a("wisp",3),d=t&&a("skinIndex",4,Uint16Array),m=t&&a("skinWeight",4),g=!t&&a("brush",4,Int16Array,!0),x=o>65535?new Uint32Array(n):new Uint16Array(n);l.setIndex(new qt(x,1));let b=l.sheets=[],y=32767/.002,v=new zt,w=0,T=0,z=0,k=[],I=[],P=[],A=[];for(let{points:L,base:R,root:D,tip:O,color:V,w:H,res:G,rad:U}of e){let _=pr(L),ut=_.computeFrenetFrames(G,!1),Mt=_.getLength();b.push({vertex:w,offset:T,n:U,m:G,wrap:!0,radius:R}),z++,v.set(V||Hi[Math.floor(K(z*18)*Hi.length)]);let Z=K(z*74.31),ot=Math.sqrt(H);for(let X=0;X<U;X++){let pt=X*2*Math.PI/U;k[X]=Math.cos(pt),I[X]=Math.sin(pt);let Jt=k[X]/H;P[X]=1/Math.sqrt(Jt*Jt+I[X]*I[X]),A[X]=.19*K(z*34+X)}for(let X=0;X<=G;X++){let pt=X/G,Jt=R*(D+(.99-D)*Math.sin(Math.PI*pt))*(1-(1-O)*pt**2.62),Ft=_.getPointAt(pt),Yt=ut.normals[X],ee=ut.binormals[X],ft=ut.tangents[X],ae=t?Ti(pt*Mt):null;for(let _t=0;_t<U;_t++,w++){let Ut=3*w,gt=4*w,Et=k[_t],qe=I[_t],r0=Et/H,je=Et*Jt*H,ye=qe*Jt;c[Ut]=Ft.x+Yt.x*je+ee.x*ye,c[Ut+1]=Ft.y+Yt.y*je+ee.y*ye,c[Ut+2]=Ft.z+Yt.z*je+ee.z*ye,f[Ut]=(Yt.x*r0+ee.x*qe)*P[_t],f[Ut+1]=(Yt.y*r0+ee.y*qe)*P[_t],f[Ut+2]=(Yt.z*r0+ee.z*qe)*P[_t],h[gt]=ft.x,h[gt+1]=ft.y,h[gt+2]=ft.z,h[gt+3]=Z,u[Ut]=Et,u[Ut+1]=qe,u[Ut+2]=pt,t?(d[gt]=ae[0],d[gt+1]=ae[1],m[gt]=1-ae[2],m[gt+1]=ae[2]):(g[gt]=Math.round((Yt.x*je+ee.x*ye)*y),g[gt+1]=Math.round((Yt.y*je+ee.y*ye)*y),g[gt+2]=Math.round((Yt.z*je+ee.z*ye)*y),g[gt+3]=Math.round(Jt*ot*y));let bt=.61+.34*pt+A[_t];if(p[Ut]=v.r*bt,p[Ut+1]=v.g*bt,p[Ut+2]=v.b*bt,X){let ze=_t+1===U?w+1-U:w+1;x[T++]=w-U,x[T++]=ze-U,x[T++]=ze,x[T++]=ze,x[T++]=w,x[T++]=w-U}}}}let M=Ai(!t);if(t)return Si(r,l,M);let S=it(r,l,M),B=new pe;return S.onBeforeRender=L=>{M.userData.pixels.value=L.getCurrentViewport(B).w},S.userData.keep=!0,S}return{line:s,make:i}}function r2(t){let e=xa(),o=[[1,128,[[2,101,36],[11,101,62],[22,92,79],[36,77,84],[52,61,79],[67,44,62],[74,24,43],[75,2,31],[71,-21,28]]],[1,64,[[0,103,42],[11,95,69],[19,86,81],[28,66,89],[39,49,87],[56,33,72],[65,15,62],[69,-5,59],[67,-30,63]]],[1,23,[[4,99,59],[15,88,79],[19,71,87],[23,56,91],[34,42,89],[49,30,81],[57,16,77]]],[-1,114,[[1,103,32],[12,104,57],[30,96,72],[50,83,71],[63,66,67],[69,39,63],[71,19,60],[69,1,62],[64,-23,67],[68,-39,62]]],[-1,62,[[4,100,58],[17,96,72],[33,84,81],[46,67,82],[53,49,80],[61,28,75],[60,10,78],[56,-6,80],[58,-21,79]]],[-1,17,[[4,95,60],[14,79,83],[20,65,89],[33,50,88],[43,39,85],[50,28,81]]]];for(let[l,a,c]of o)for(let f=0;f<a;f++){let p=Math.floor(f/8),h=K(p*13+a+l)-.5,u=K(f*31.6+a)-.5,d=h+.13*u,m=f%9===0,g=K(f*4.12-l*7.1),x=a>80?1:a>40?.65:.37,b=c.map(([v,w,T],z)=>{let k=z/(c.length-1),I=Math.sin(Math.PI*k),P=.33+.67*I,A=(x*21+3)*d*P,M=u*(m?12:3)*I;return[l*(v+A+M+Math.sin(k*7+p)*k*.9)/1e3,(w+d*12*I+g*7*I-(15*h+u*13)*k**4)/1e3,-(T-5*d+(m?4:1.1)*I+K(f+3)*3+M*.32)/1e3]}),y=(m?91e-6:32e-5*x+64e-6)*(.81+g*.39);e.line(b,y,.55,.009,f%13===0?4337453:null,1.26,22,4)}for(let l of[-1,1])for(let a=0;a<65;a++){let c=K(a*21+l*14),f=K(2+l*81+a)*.014,p=c*.012;e.line([[l*.006,.102,-.036],[l*(.018+f),.103-p*.5,-.064],[l*(.035+f),.096-p,-.065],[l*(.055+f),.078-p,-.061],[l*(.068+f*.6),.062-p,-.047],[l*.079,.023+p,-.017]],17e-5+c*29e-5,.22,.016,null,1.2,16,4)}let n=e.make(t);n.name="Haesol • side fringe";let s=n.material,i=s.onBeforeCompile,r={value:new lo};return s.customProgramCacheKey=()=>"fringe-aa",s.onBeforeCompile=l=>{i(l),l.uniforms.fringe=r,l.vertexShader=`uniform vec2 fringe;
`+l.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float flex=wisp.z*wisp.z;
    transformed.x+=flex*fringe.x;
    transformed.z+=flex*fringe.y;
    `)},(l,a,c,f)=>{n.visible=!f;let p=1-Math.exp(-l*12);r.value.x+=(.014*a-r.value.x)*p,r.value.y+=(.011*c-r.value.y)*p}}function a2(t,e=!1){let o=e?null:r2(t),n=Z0(t),s=xa(),i=xa(!0);if(Ii(n,s),e)for(let c of[-1,1])for(let f=0;f<68;f++){let p=K(f*319+c),h=K(138+f*.442+c),u=f>48,d=c<0?.081:.039,m=u?.009+.018*p:.009*p,g=[[c*(.019+.016*h),.094+h*.003,-.022-.009*p],[c*(.038+.012*h),.086+p*.008,-.061],[c*(.051+.009*h),.066+p*.007,-.078-.003*h],[c*(.06+.006*h+m*.34),.043+p*.005,-.079+.008*h],[c*(.061+.009*h+m*.64),.012-.005*h,-.073+.009*h],[c*(.062+.006*h+m*.67),-.011-d*.28,-.066+.008*h],[c*(.056+.008*h+m),-.008-d*(.79+.27*h),-.064+.016*p]];s.line(g,u?155e-6:44e-5+46e-5*p,.23,.007,f%8===0?4796460:null,1.39,19,4)}s.make(n);let r=Z0(t);r.position.set(0,e?-.012:-.033,.111);let l=48;for(let c=0;c<l+112;c++){let f=c>=l,p=c*2.39995,h=K(c+614),u=K(c*9-12),d=K(c+231),m=f?1.05+.226*h:Math.sqrt((c+1)/l),g=.32*(d-.37),x=.002+.007*h,b=(Math.sin(p)*.5+.5)*.58+.42*u,y=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+u*.03,-.238-d*.079,.213+.031*h,.039,.044]].map(([v,w,T,z,k],I)=>{let P=I/7,A=p+g*I+.23*Math.sin(P*6.4+u),M=Math.cos(A)*m,S=Math.sin(A)*m,B=x*P*Math.sin(11*P+p);return[v+z*M+B,w+k*S*(1-P*P*.9)-b*.013*P*P,T+k*S*P+B*.44]});i.line(y,f?169e-6+u*465e-6:.00624+.0054*u,f?.31:.535,.009,c%19===11?4859940:null,f?1.1:1.358,f?22:32,f?4:7)}if(e){for(let c=0;c<68;c++){let f=K(721+c),p=f-.5,h=K(c*7+231);i.line([[0,0,.011],[.017+p*.063,.042-h*.024,.061],[.068+p*.088,-.023,.136+h*.032],[.089+p*.121,-.111,.225+h*.013],[.034+p*.086,-.232,.204+.071*h],[p*.081,-.316-h*.067,.156+.052*h]],64e-5+h*.00166,.16,.009,c%8?null:5583655,1.32,22,5)}for(let c=0;c<5;c++){let f=it(r,new ho(.022+.001*c,.003,7,27),Zt(c%2?4467497:12871986),.004+c*.001,.002+c*.001,.013+.004*c);f.rotation.y=.16}}let a=i.make(r);et(r,.003,.004,.013,.0248,.0242,.018,4595488);for(let c=0;c<6;c++){let f=it(r,new ho(.0208+4e-4*c,.00269,9,46),Zt(c===1||c===5?12409640:c%2?5384997:7420201),.0011*c,.0015+.00131*c,.002+.0046*c);f.rotation.set(-.193,.164+.091*Math.sin(c*3.23),0),f.scale.y=.963}return lt(r),function(c,f,p,h,u,d,m){let g=-u*.503+Math.sin(p-.96)*.211*h+.031*Math.sin(c*2.31)+.27*d,x=Math.sin(p*2-1)*.185*h-.028*Math.cos(c*2)-.207*h-.289*d;a(f,g,x),o?.(f,g,x,m)}}function s2(t){let e=Z0(t),o=Hs(1253170),n=725536,s=15491102,i=8291476,r=It(6094841);function l(d,m,g=1){let x=Math.cos(d),b=Math.sin(d),y=(1.647-.422*x+.218*(1-x*x))*m+.002;return[g*.101*Math.sin(y)*b,.015+.135*g*Math.cos(y),.007-.123*g*Math.sin(y)*x]}let a=(d,m,g,x)=>it(e,_i((b,y)=>l((.5-b)*Math.PI*2,d+y*(m-d),g),72,21),x);a(.01,1,1,o),a(.953,1.025,1.009,Zt(n));let c=(d,m,g)=>it(e,new mo(pr(d),Math.max(8,d.length),m,6),Zt(g)),f=(d,m,g,x,b)=>c(Array.from({length:49},(y,v)=>l(d+(m-d)*v/48,g,1.012)),x,b);f(-Math.PI,Math.PI,.966,.0022,i),f(2,4.28,.872,.0047,s);for(let d of[-1,1]){let m=[];for(let y=-12;y<=12;y++){let v=y/12;m.push(l((v<0?Math.PI:0)+d*(.271+Math.abs(v)*.06),Math.abs(v)*.678+.057,1.01))}c(m,.002,15628334);let g=d*.091;et(e,g,4e-4,-.003,.017,.058,.048,n);for(let[y,v,w,T]of[[.008,.042,.024,i],[.021,.036,.012,n],[.029,.026,.006,s],[.033,.015,.003,2764868]])it(e,new se(v,v,w,32),Zt(T),d*(.09+y),.003,-.005).rotation.z=1.571;for(let y=0;y<6;y++){let v=y*Math.PI/3;et(e,d*.118,.003+Math.sin(v)*.032,-.005+Math.cos(v)*.032,.002,.002,.002,i)}let x=pr([[g,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),b=new mo(x,15,.0066,6);it(e,b,Zt(n)),j(e,d*.061,-.102,-.029,.014,.024,.024,d>0?s:n,.004),j(e,d*.064,.065,-.082,.021,.008,.009,r,.002).rotation.y=-d*.72}let p=new dt({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:tt});function h(d,m){let g=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(g)*.119*x,.006+Math.cos(g)*.059+.083*m,.002-Math.cos(g)*.149*x]}let u=it(e,_i(h,42,11),p);u.renderOrder=4,u.userData.keep=!0;for(let d of[0,1])c(Array.from({length:32},(m,g)=>h(g/31,d)),.00166,i);return j(e,0,.054,.124,.077,.031,.017,n,.007),j(e,0,.053,.134,.06,.008,.007,r,.002),lt(e),e}function i2(t,e){let o=Z0(t),n=Vi(o,e),s=a2(t,e),i=Z0(t),r=Z0(t);for(let c of[-1,1])et(i,c*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),et(i,c*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);Pi(t);let l=1381667;et(r,.084,-.018,-.002,.011,.024,.017,l),et(r,.092,-.018,-.002,.004,.016,.011,3622241),it(r,new mo(pr([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),Zt(l)),et(r,.041,-.081,-.102,.011,.0065,.007,l),et(r,.036,-.081,-.108,.003,.002,.002,It(7077868));for(let c=0;c<12;c++){let f=c/12*Math.PI*2;et(r,.096,-.018+.012*Math.cos(f),-.002+.008*Math.sin(f),7e-4,.00109,82e-5,527125)}et(r,.096,-.018,-.002,.002,.0078,.0057,1318961),et(r,.0976,-.0145,-.002,.001,.001,.0027,It(7077868)),lt(i);let a=it(r,new ho(.0114,.00125,7,32),Zt(11564116),.093,-.018,-.002);a.rotation.y=Math.PI/2,a.scale.y=1.42;for(let c=-2;c<=2;c++){let f=-.101+c*.00175;et(r,.0515-2e-4*c*c,-.081,f,65e-5,.00275-25e-5*c*c,45e-5,461075)}return lt(r),(c,f,p,h,u,d,m,g,x,b,y,v)=>{n(c,m,g,x,b,y,v),s(c,f,p,h,u,d,m)}}var ma;function ga(t,e=!1){let o=s2(t),n;function s(i){n=i(t),ma=i,o.scale.setScalar(.971),o.position.y=.003}if(ma)s(ma);else{let i=Z0(t);n=i2(i,e),import("./field-unit-WK7LGJI2.js").then(r=>r.portraitFactory()).then(r=>{s(r),i.removeFromParent()}).catch(r=>console.warn("Haesol • portrait",r))}return{cap:o,update(i,r,l,a,c,f,p=!0,h=0,u=0,d=0,m=0,g){o.visible=p,n(i,r,l,a,c,f,p,h,u,d,m,g)}}}var ba=(t,e)=>1-Math.exp(-t*e),c2={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Ni(){let t=0,e,o=0,n=0,s=0,i=0,r=0;return(l,a,c,f=0)=>{let p=c?.jump||c2,h=c?.dodge,u=h?.side||0,d=h?.load||0,m=h?.reach||0,g=h?.plant||0,x=h?.trail||0,b=c?.heading,v=e===void 0?0:Gt(e,b??0);e=b;let w=c?.reset||Math.abs(v)>.81,T=q(Math.abs(a)/2.16,0,1),z=q((Math.abs(a)-1.71)/4.64,0,1),k=w?0:q(v/Math.max(1e-5,l*2.65),-1,1),I=q((a-t)/Math.max(l*18,.001),-1,1),P=Math.abs(a)<Math.abs(t)?Math.abs(I):0;w&&(n=0,s=0,o=0,r=0),t=a,o+=((w?0:I)-o)*ba(l,17.82),n+=(k-n)*ba(l,9.32),s+=(k-s)*ba(l,19.46),r=Math.max(r*Math.exp(-l*7.72),P);let A=Math.abs(n)*(1-T);i+=l*(Math.min(Math.abs(k)+.29,1.17)*1.378),i-=Math.floor(i);let M=(1-f)*(1-p.tuck),S=(.038*r+.025*Math.abs(o)+.019*Math.abs(n)*z+.034*A)*M;return{dodge:h,shift:u*(.052*m-.058*d+.026*x),sink:S+.141*d+.147*m+.166*g+.061*x+.124*p.launch+.194*p.land,pitch:(-.169*o+.024*r)*M-.183*p.launch-.254*p.land-.18*p.tuck-.193*d-.249*m-.189*g,headTurn:-.276*s*M-u*(.371*d+.243*m-.099*g),twist:-.163*n*M+.241*p.tuck*p.lead+u*(.283*d-.412*m+.213*g),roll:-n*(.058+.064*T+.182*z)*M+u*(.092*d-.367*m+.174*g),look:s*M+u*(d+.46*m-.17*g),pivot:A,transfer:i,bank:n*M,spring:.197*p.launch+.71*p.tuck+.292*p.land+.67*m+.42*g,jump:p}}}function Wi(t,e,o){let{jump:n,pivot:s,transfer:i,bank:r}=t,l=(i+(e===1?.5:0))%1,a=s*Math.pow(Math.max(0,Math.sin(2*Math.PI*l)),1.64),c=e===n.lead,f=n.tuck**1.14,p=n.launch,h=n.land,u=q(p+h+f*1.45,0,1),d=o*(1-u)+(c?-.244:.186)*f+e*(.061*p-.056*h)+e*r*s*Math.sin(l*2*Math.PI)*.066,m=(c?.362:.226)*f+a*.089,g=-(c?.23:.809)*f-a*.103;return{z:d,y:m,toe:g,settle:u,contact:!n.air&&a<.001,turn:r*s*(l-.5)*.37}}var xn=t=>t*t*(3-2*t),xe=.416,ne=.395;function Fi(t){return .4-.04*q(t-2.5,0,1)-.03*q(t-3.5,0,1)-.087*q((t-4.5)/1.85,0,1)}function Ui(t){let e=q((t-2.36)/3.99,0,1),o=xn(q((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*q(.48+t*.321,.48,1),s=(1-o)*.515+o*Fi(t);return{sprint:e,stride:n,contact:s,run:o,speed:t}}function Ei(t,e,o){let n=t*2-Math.floor(t*2),s=.85+.077*Math.sin(n*Math.PI)**2,i=2.36+3.99*e,r=xn(q((i-2.36)/.14,0,1)),l=Fi(i),a=.847-.057*e,f=(.868-.036*q((i-2.5)/2,0,1)+.005*q((i-4.5)/1.85,0,1)-a)/(1-Math.cos(l*Math.PI*2)),p=a+f*(1-Math.cos((n-l)*Math.PI*2));return .935+o*((1-r)*s+r*p-.935-.017*r*(1-r))}function Qi(t,e,o,n,s,i=0,r=0,l=null){let{stride:a,contact:c,sprint:f}=t,p=(e+(o===1?0:.5))%1,h=a*c*.5,u,d=0,m=0;if(p<c)u=(p/c-.5)*c*a;else{let M=(p-c)/(1-c),S=Math.sin(M*Math.PI),B=Math.min(1.87,(1-c)*a);u=h*(1-2*xn(M))+B*(2*M-1)*M*(M-1);let L=Math.sin(Math.pow(M,.731)*Math.PI);if(d=.102*S+.282*f*L**1.343,t.run>0){let R=q((t.speed-2.5)*.5,0,1),D=.692-.022*R-.019*q((t.speed-4.5)/1.85,0,1),V=p<D?(p-c)/(D-c):(1-p)/(1-D),H=Math.sin(Math.PI*.5*V)**2,U=.17+((92+27*R+12*q((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*H,_=xe*xe+ne*ne+2*xe*ne*Math.cos(U),ut=.173-.025*R,Mt=Math.sin(Math.PI*M);u+=t.run*(ut-u)*H*(.87-.75*xn(q((p-D)/.236,0,1)));let Z=s-.13-Math.sqrt(Math.max(.018,_-u*u)),ot=xn(q(Math.min(p-c,1-p)/.125,0,1));d+=(Math.max(.086*Mt,Z)-d)*t.run*ot}m=Math.max(-.438*S-.605*f*L+.201*Math.sin((M-.561)*Math.PI*2)*S,-d*4.24)}u=((u-r*.086)*n+.296*r*o+.081*o*Math.sin(i))/Math.cos(i),m*=n;let g=n*d,x=0,b=0,y=!0;if(l){let M=Wi(l,o,u);u=M.z,g=g*(1-M.settle)+M.y,x=M.toe,b=M.turn,y=M.contact,m=m*(1-M.settle)+x}let v=l?.dodge,w=0;if(l?.ready&&(w+=o*.051*l.ready-.027*l.rest,u+=o*.104*l.ready),v){let M=o===v.side,S=q(v.load+v.reach+v.trail+v.plant,0,1);w=o*(M?.031*v.load+.295*v.reach+.16*v.plant:.127*v.load+.213*v.reach+.11*v.trail),u=u*(1-.88*S)+(M?-.106:.151)*S,g=g*(1-S)+(M?.142*v.reach:.179*v.trail),m=m*(1-S)-(M?.062*v.reach:.351*v.trail),y=g<.007,b=v.side*(M?.226:.487)*S}let T=Math.sqrt(Math.max(.001,(xe+ne-.002)**2-u*u)),z=s-.031-.099-g,k=Math.min(T,w?Math.hypot(z,w):z),I=w?Math.atan2(w,z):0,P=Math.acos(q((k*k+u*u-xe*xe-ne*ne)/(2*xe*ne),-1,1)),A=Math.atan2(-u,k)+Math.atan2(ne*Math.sin(P),xe+ne*Math.cos(P));return{phase:p,support:p<c&&y,turning:b,spread:I,lateral:w,plantar:g,z:u,y:k,pitch:m,thigh:A,knee:-P,ankle:m+P-A,lift:d}}var l2=new Pt,Oi=new w0,gn=new Y;function f2(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let s=0;s<n.count;s++)gn.fromBufferAttribute(n,s).applyMatrix4(o.matrix),gn.y<.046&&e.push(gn.x,gn.y,gn.z)}return new Float32Array(e)}function p2(t,e,o){let{thigh:n,shin:s,foot:i}=o;n.updateMatrix(),s.updateMatrix(),i.updateMatrix();let r=l2.copy(e.matrix).multiply(n.matrix).multiply(s.matrix).multiply(i.matrix).elements,l=o.sole??(o.sole=f2(i)),a=t.u+t.across*r[12]+t.back*r[14],c=t.across*r[0]+t.back*r[2],f=t.across*r[4]+t.back*r[6],p=t.across*r[8]+t.back*r[10],h=t.base+.009+r[13],u=2;for(let d=0;d<l.length;d+=3){let m=l[d],g=l[d+1],x=l[d+2],b=a+c*m+f*g+p*x;u=Math.min(u,h+r[1]*m+r[5]*g+r[9]*x-Vr(b))}return u}function Yi(t,e,o,n,s){let i=Math.sign(-o.back),r=Math.abs(o.back);if(r<.74)return e;let l=s>3.22?2:1,a=2*go*l/r,c=xo[1]-xo[0]-13*go,f=o.u-xo[0]-.5*go+i*.067;for(let u=1;u<3;u++)f-=c*q((o.u-xo[u]+1.86)/1.86,0,1);l===2&&(t.contact=Math.min(t.contact,.224));let p=.5*t.contact+i*f/(2*go*l),h=p-e-Math.round(p-e);return t.stride=a,(e+q(h,-n*2.94,n*2.94)+2)%1}function Ki(t,e){let o=Math.min(...xo.map(n=>Math.max(n-t.u,0,t.u-n-10*go)));return q(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function Zi(t,e,o,n,s){t.updateMatrix();let i=0;for(let r of e){let{pose:l,thigh:a}=r,f=.004-p2(n,t,r),p=l.support?0:Math.min(1,l.plantar*12),h=Math.max(f,f*(1-p)+p*.084),u=Math.cos(a.rotation.z),d=Math.sqrt(Math.max(.001,(xe+ne-.002)**2-l.z**2)),m=l.y-(s.air?Math.max(0,h):h)/u;l.support&&(i=Math.min(i,(d-m)*u)),r.rise=h,r.drop=Math.min(m,l.support?1/0:d)}t.position.y+=i;for(let r of e){let{thigh:l,shin:a,foot:c,pose:f,contact:p}=r,h=q(r.drop+i/Math.cos(l.rotation.z),.01,xe+ne-.002),u=Math.acos(q((h*h+f.z**2-xe**2-ne**2)/(2*xe*ne),-1,1));Oi.copy(l.quaternion).multiply(a.quaternion).multiply(c.quaternion),l.rotation.x=Math.atan2(-f.z,h)+Math.atan2(ne*Math.sin(u),xe+ne*Math.cos(u)),a.rotation.x=-u,c.quaternion.copy(l.quaternion).multiply(a.quaternion).invert().multiply(Oi),f.y=h,f.thigh=l.rotation.x,f.knee=-u,p.position.y+=r.rise}o.position.y=.032+Vr(n.u)-n.base}function Xi(t){let e=Dt((t-2.87)/1.68),o=Dt((t-3.16)/.65),n=Dt((t-5.2)/1.56),s=Dt((t-.04)/1.24)*(1-n);return{ease:e,end:n,active:s,pitch:-.104+.167*e-.055*Math.sin(3.32*t)*o-.132*n,yaw:.205-.283*e+.222*n,lean:-.045-.072*s+.041*o}}var u2=new Y(0,-1,0),X0=new Y,J0=new Y,ur=new Y,ya=new Y,bn=new Y,yn=new Y,hr=new Y,h2=new Pt,va=new w0,wa=new w0,d2=new w0().setFromEuler(new Rn(-2.49,.37,.02));function Ji({shoulder:t,elbow:e,hand:o},n,s,i=1){let r=4*i*(1-i);X0.set((s?.1245:.098)+.05625,(s?.003:-.018)-.10235,(s?-.005:-.002)-.09312),X0.applyQuaternion(n.quaternion).add(n.position),X0.lerp(J0.set(.183,-.094,-.094),1-i),X0.x+=(.022+.096*i*i)*r,X0.z-=.131*r,wa.copy(n.quaternion).multiply(d2);let l=e.position.length(),a=o.position.length();J0.subVectors(X0,t.position);let c=Math.min(l+a-.001,Math.max(Math.abs(l-a)+.001,J0.length()));J0.normalize();let f=(l*l-a*a+c*c)/(2*c);ur.set(.196,-1,.396-1.111*i),ur.addScaledVector(J0,-ur.dot(J0)).normalize(),ya.copy(t.position).addScaledVector(J0,f).addScaledVector(ur,Math.sqrt(Math.max(0,l*l-f*f))),t.quaternion.setFromUnitVectors(u2,yn.subVectors(ya,t.position).normalize()),bn.set(1,0,0).applyQuaternion(wa),bn.lerp(hr.set(1,0,0),1-i),yn.subVectors(ya,X0).normalize(),hr.crossVectors(bn,yn).normalize(),bn.crossVectors(yn,hr),va.setFromRotationMatrix(h2.makeBasis(bn,yn,hr)),e.quaternion.copy(t.quaternion).invert().multiply(va),o.quaternion.identity().slerp(va.invert().multiply(wa),i**6),o.userData.grip(.236+.222*i,.21+.203*i,.097*i)}var Ma=new WeakMap;function m2(t){if(!t.sheets?.length||!t.index)return t;if(Ma.has(t))return Ma.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,s=0;function i(a){a>n&&(o.set(e.subarray(n,a),s),s+=a-n),n=a}for(let{vertex:a,offset:c,n:f,m:p,reverse:h,wrap:u,chin:d,radius:m}of t.sheets){if(i(c),u&&m<34e-5&&a%5!==0){n=c+f*p*6;continue}let g=f+(u?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),b=u?Math.min(f,Math.max(4,Math.ceil(f*.55))):x(f),y=u&&m<.001?Math.max(4,Math.ceil(p/3)):x(p),v=0;for(let w=1;w<=p;w++){let T=d?.[w];if(w<p&&!(T>=930&&T<=951)&&Math.floor((w+.5)*y/p)===Math.floor((w-.5)*y/p))continue;let z=0;for(let k=1;k<=b;k++){let I=u&&k===b?0:Math.round(k*f/b),P=a+v*g+z,A=a+v*g+I,M=a+w*g+z,S=a+w*g+I;o[s++]=P,o[s++]=h?M:A,o[s++]=S,o[s++]=S,o[s++]=h?A:M,o[s++]=P,z=I}v=w}n=c+f*p*6}if(i(e.length),s>=e.length)return t;let r=new at,l=o.slice(0,s);if(r.name=t.name,t.morphAttributes.position){let f=function(p){let{array:h,itemSize:u,normalized:d}=p,m=new h.constructor(c.length*u);for(let g=0;g<c.length;g++)for(let x=0;x<u;x++)m[g*u+x]=h[c[g]*u+x];return new qt(m,u,d)},a=new Uint32Array(t.attributes.position.count),c=[];for(let p=0;p<s;p++){let h=l[p];a[h]||(a[h]=c.push(h)),l[p]=a[h]-1}for(let[p,h]of Object.entries(t.attributes))r.setAttribute(p,f(h));r.morphTargetsRelative=t.morphTargetsRelative;for(let[p,h]of Object.entries(t.morphAttributes))r.morphAttributes[p]=h.map(f)}else for(let[a,c]of Object.entries(t.attributes))r.setAttribute(a,c);return r.setIndex(new qt(l,1)),Ma.set(t,r),r}function $i(t){let e=!1,o;return(n,s,i)=>{if(!t.visible)return;let r=n.matrixWorldInverse.elements,l=t.position,a=-(l.x*r[2]+(l.y+1.59)*r[6]+l.z*r[10]+r[14]),c=.12*s*n.projectionMatrix.elements[5]/Math.max(.001,a),f=i??c<(e?97:78);if(f!==e){o||(o=[],t.traverse(p=>{if(!p.isMesh||!p.geometry.sheets)return;let h=p.geometry,u=m2(h);h!==u&&o.push({obj:p,full:h,far:u})}));for(let{obj:p,full:h,far:u}of o)p.geometry=f?u:h;e=f}}}var Go=t=>Math.max(0,Math.min(1,t)),x2=t=>{let e=Go(t);return e*e*(3-2*e)},vn=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function t1(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,s)=>{if(!e)return t;let i=Go((Math.abs(o)-2.35)*.25),r=s?.load||0,l=s?.reach||0,a=s?.plant||0,c=Go(n.launch+(n.air?1:0)+.8*n.land+r+l+.79*a),f=Go(.78*n.launch+.44*n.tuck+.78*n.land+.74*r+.36*l+.42*a),p=x2((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*p:0)+3.56*n.land-.91*r+.86*l+3.94*a,u=Math.max(.42*i,c),d=Go(.28*i+f),m=Go(.13*n.launch+.59*n.land+.18*l+.41*a),g=Math.max(i,.76*c);return t.attention=vn(t.attention,u,u>t.attention?39:9,e),t.vertical=vn(t.vertical,h,c>.2?29:12,e),t.brow=vn(t.brow,d,d>t.brow?24:8.5,e),t.exhale=vn(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=vn(t.heat,g,g>t.heat?1.64:.48,e),t}}function g2(t=!1,e=!1){let o=new J,n=$t(o,0,.935),s=$t(n),i=$t(s,0,.644,-.014),r=ga(i,t),l=t?ki(s,n):gi(s,n),a=Nt(96,96,M=>{let S=M.createRadialGradient(48,48,6,48,48,48);S.addColorStop(0,"#030511c0"),S.addColorStop(1,"#03041100"),M.fillStyle=S,M.fillRect(0,0,96,96)}),c=new rt({map:a,depthWrite:!1,transparent:!0}),f=new w0,p=new Rn(0,0,0,"YXZ"),h=it(o,new ht(1.04,1.05),c,0,.035,0);h.rotation.x=-Math.PI/2;for(let M of l)M.contact=it(o,new ht(.285,.456),c,0,.034,0),M.contact.rotation.x=-Math.PI/2;let u=Ni(),d=t1(),m,g,x,b,y=$i(o),v=t||e?"original":"loading";if(v==="loading"){let M=[];n.traverse(S=>{if(!(!S.isMesh||S.name==="Haesol • throat")){for(let B=S;B;B=B.parent)if(B===i)return;M.push(S)}}),import("./field-unit-WK7LGJI2.js").then(S=>S.fieldUnit(o,n,s,l,M)).then(S=>{g=S,g.dress(b),v="ready"}).catch(S=>{v="fallback",console.warn("Haesol • field uniform",S)})}let w=0,T=0,z=0,k=0,I=0,P=0,A=0;return{root:o,classic:e,outfit(M){M!==b&&(b=M,g?.dress(b))},get uniform(){return v},street(M,S,B){x?.listen&&g.pose(x),y(M,S,B)},gesture(){x&&(x.listen=1)},listen:(M,S)=>Ji(l[1],i,M,S),climb:t,head:i,body:s,hips:n,sides:l,get stride(){return{cycle:w,speed:I,motion:z,air:!!m?.jump.air,bank:m?.bank,dodge:m?.dodge,pivot:m?.pivot,land:m?.jump.land}},update(M,S,B=0,L=!0,R=0,D=0,O=0,V=0,H=null){s.position.set(0,0,0),P+=(q(R,-1,1)-P)*(1-Math.exp(-M*7.84));let G=H?.lab,U=G?.scan!=null&&g?g.scan(G.scan):null;G&&(G.mood!=null&&(P=G.mood),A=U?q(U.y*.67,-.94,.94):G.gaze);let _=H?.fixation;_?A=_.look:G||(A+=(q(D,-1,1)-A)*(1-Math.exp(-M*14))),T+=M;let ut=q(Math.abs(S)/1.52,0,1);z+=(ut-z)*(1-Math.exp(-M*19)),Math.abs(S)>.1&&(I+=(Math.abs(S)-I)*(1-Math.exp(-M*15)));let Mt=q(B/.83,0,1);k=B?Mt*Mt*(3-2*Mt):k*Math.exp(-M*9);let Z=m=u(M,S,H,k),ot=Z.jump,X=Ui(I),pt=X.sprint;w=(w+1+M*S/X.stride*(1-ot.tuck))%1;let Jt=H?.stair;Jt&&Math.abs(S)>.21&&!ot.air&&!Z.dodge&&(w=Yi(X,w,Jt,M,I));let Ft=w*2*Math.PI,Yt=z*Math.sin(Ft),ee=z*Math.cos(Ft),ft=z*(1-k)*(1-.5*ot.tuck),ae=t&&!Z.dodge&&!ot.air?(1-z)**3*(1-k)**3*(1-ot.land)*(1-ot.launch):0,_t=ae*(.86+.14*Math.sin(T*1.36));Z.ready=ae,Z.rest=_t;let Ut=Ei(w,pt,ft)-.346*k-Z.sink-.016*ae-(Jt?Ki(Jt,ft):0);n.position.set(.016*Yt+.024*Z.bank+Z.shift+.027*_t,Ut+ot.height,.076*k+.048*ot.land+.034*ot.launch),h.scale.setScalar(1+.41*ot.height),n.rotation.y=(.104+.083*pt)*ee,s.rotation.set(-.094*ft-.145*pt*ft-.566*k+.009*Math.sin(T*2.96)+Z.pitch,-(.221+pt*.164)*ee-.117*k+Z.twist-.124*ae,.04*Yt-.027*k+Z.roll+.036*_t),i.rotation.set(.079*ft+.097*pt*ft+.149*k+.014*Math.cos(T*3.03)-Z.pitch*.61,.111*ee+.058*Math.sin(T*1.334)+Z.headTurn+.108*ae,-.019*Yt-Z.roll*.55-.083*_t);let gt=H?.voice;gt&&(i.rotation.x+=gt.pitch||0,i.rotation.y+=gt.turn||0,i.rotation.z+=gt.lean||0),_&&(i.rotation.x+=_.pitch,i.rotation.y+=_.yaw-.047*Math.sin(T*1.334),i.rotation.z+=_.roll),G&&(i.rotation.x+=q(G.nod+(U?(U.x+.12)*.68:0),-.31,.32),i.rotation.y+=q(G.turn+(U?U.y*.635:0),-.85,.85),U&&(i.rotation.z+=U.z*.49)),l.throat(i);let Et=d(M,S,ot,Z.dodge),qe=_?{...Et,beacon:_,vertical:Et.vertical+_.down,attention:Math.max(Et.attention,_.interest)}:Et,r0=(.11+.38*Et.heat)*Math.max(0,.34+.66*Math.sin(2.96*T+.16)),je=P-(1-Math.abs(P))*Et.brow;r.update(T,M,Ft,ft,i.rotation.y,k,L,je,q(A+.84*Z.look,-1,1),gt?gt.drive*gt.jaw+(1-gt.drive)*Math.max(r0*(1-.54*Et.brow),Et.exhale):Math.max(r0*(1-.54*Et.brow),O,Et.exhale),V,gt?{...Et,vertical:Et.vertical+(gt.down||0),round:gt.round,spread:gt.spread}:qe);for(let ye of l){let{s:bt,thigh:ze,shin:Yo,foot:Br,shoulder:Lr,elbow:C,hand:F,contact:$}=ye,ct=Qi(X,w,bt,ft,Ut,n.rotation.y,k,Z);ye.pose=ct,Z.dodge||ae>.001||H?.stair?ze.rotation.set(ct.thigh,0,ct.spread,"ZXY"):ze.rotation.set(ct.thigh,0,bt*(.094*ft*ct.lift+.161*k),"XYZ"),Yo.rotation.x=ct.knee,p.set(ct.pitch,.053*bt+ct.turning-bt*.126*ae,-.038*bt*k,"YXZ"),f.setFromEuler(p),Br.quaternion.copy(n.quaternion).multiply(ze.quaternion).multiply(Yo.quaternion).invert().multiply(f);let Lt=bt===-1?k:0,N=Z.dodge,De=N?bt*N.side*(.431*N.load-.839*N.reach+.61*N.plant):0,Ko=Math.cos(ct.phase*2*Math.PI-Math.PI*X.contact+.531)*ft,Se=Math.sin(ct.phase*2*Math.PI-Math.PI*X.contact)*ft;Lr.rotation.set((.463+.427*pt)*Se-.086-.226*ft-.131*pt*ft+k*.362+Lt*.67-bt*ot.lead*ot.tuck*.673-.481*ot.launch+.119*ot.land+De+(bt===1?-.19:.089)*_t,-.076*bt*ft,bt*(.137+.05*ft+.095*pt*ft-.319*Lt+Z.spring*.62+.125*Math.abs(Z.bank))),C.rotation.set(.198+(bt===1?.436:.103)*_t+ft*(.356+.799*pt+.107*Ko)+Lt*.653+.295*ot.launch+(N?.reach||0)*.739-.22*ot.tuck*ft,bt*.122*ft,0),F.rotation.set(-.071+.182*Lt,-bt*(.044+.787*Lt),.027*bt);let Zo=.24+.296*ft*pt+.044*ft*(1+bt*Math.sin(Ft))+.113*ot.tuck+.024*Math.sin(T*1.79);F.userData.grip(Zo*(1-.968*Lt)),$.visible=!ot.air&&ct.plantar<.18,$.position.set(bt*.091+n.position.x+ct.lateral,.032,ct.z-.052),$.scale.setScalar(1-.61*ct.plantar)}H?.stair?Zi(n,l,h,H.stair,ot):h.position.y=.035;for(let{kneeGuide:ye,shin:bt}of l)ye.rotation.x=bt.rotation.x*.5;l.tick?.(M,T,Ft,ft,Z.bank,ot.land),g&&(x={t:T,v:S,cycle:w,motion:z,crouch:k,weight:Z,scan:G?.scan},g.pose(x))}}}var C0=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),mr=(t,e)=>{t.place(e.z,e.x-mt(e.z),e.a),t.s[0]=e.x},b2=t=>t.leg?"219번 정류장":"달빛 사진관";var $0=t=>t>0?"우회전":"좌회전";function ka(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...Gr,a:.04,v:0,pose:"sit"},next:oe[0].required[0]};let e=t.rescue;t.charge=60,mr(t,oe[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function y2(t,e){let o=t.rescue,n=oe[o.leg].sample(e);mr(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=oe[o.leg].required[o.index]}function xr(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,Me(e)){let o=oe[e.leg].required[e.index-1];y2(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],mr(t,oe[0].end),o?(e1(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,Gr)}}function e1(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,s=t.z-Math.sin(o)*1.75;ko(n,s,.42)&&(n=t.x+Math.cos(o)*1.75,s=t.z+Math.sin(o)*1.75),t.s.set([n,s,C0({x:n,z:s},Ae[0]),0,0]),t.resetCamera=!0,Fr(t),t.effect("door")}function dr(t,e,o,n){let s=Math.min(n,Math.hypot(e-t.x,o-t.z)/nt),i=Math.atan2(e-t.x,t.z-o);t.a+=q(Gt(t.a,i),-nt*10,nt*10);let r=t.x+Math.sin(i)*s*nt,l=t.z-Math.cos(i)*s*nt,a=t.x,c=t.z;ko(r,l,.205)?ko(r,t.z,.205)?ko(t.x,l,.205)||(t.z=l):t.x=r:(t.x=r,t.z=l),t.v=Math.hypot(t.x-a,t.z-c)/nt}function o1(t,e){let o=Math.ceil(St(t,e)/.157);for(let n=1;n<o;n++){let s=n/o;if(ko(t.x+(e.x-t.x)*s,t.z+(e.z-t.z)*s,.21))return!1}return!0}function v2(t,e){let o=t.at(-1);if(o&&St(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let s=t.at(-2);if(St(s,e)<4.6&&o1(s,n)){t[t.length-1]=n;return}}t.push(n)}function n1(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(Me(e)){t.speed<6&&e.manual?(xr(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){e1(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&St(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=C0(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(St(t,t.car)<4.8&&St(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,Fr(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=oe[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=gr(t);n&&(e.footAssist=!0,t.s[2]=C0(t,n),t.resetCamera=!0)}function gr(t){let e=t.rescue;if(e.phase==="reunion")return null;if(Me(e)){let o=oe[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?Ae[e.trail]:t.car:t:t.walk?e.trail<Ae.length-1?Ae[e.trail]:e.dog:Ae[0]}function Vo(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":Me(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?St(t,t.car)<4.8&&St(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":St(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function w2(t,e){let o=t.rescue,n=gr(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=q(Gt(t.a,C0(t,n)),-nt*4.5,nt*4.5),n===t.car&&St(t,t.car)<3.33||n===o.dog&&St(t,o.dog)<1.88)?{...e,gas:0}:e)}function M2(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=St(o,t);if(o.v=0,e.phase==="trail")e.trail<Ae.length-1&&St(t,Ae[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-nt),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",dr(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=Gt(o.a,C0(o,t))*nt*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=nt,o.a+=Gt(o.a,C0(o,t))*nt*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&dr(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=C0(t,Ae[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&St(t,Ae[e.trail])<1.23&&e.trail--;let s=e.breadcrumbs;if(v2(s,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";s.length>1&&St(o,s[0])<.58&&(St(o,s[0])<.055||o1(o,s[1]));)s.shift();let i=s[0]||t;dr(o,i.x,i.z,e.called?6.25:q(n*2.4,2,4.88))}else o.pose="sit",o.a+=Gt(o.a,C0(o,t))*nt*4.3;e.waited&&e.called&&n>3&&St(o,s[0]||o)>.7&&o.v<.1&&e.returns++}}function r1(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!Me(o))return w2(t,e);let n=oe[o.leg],s=n.required[o.index],i=n.nearest(t,o.u),r=s?s.enter-o.u:1/0,l=e.gas||0,a=e.turn||0,c=St(t,i),f=a!==0&&o.lastTap!==a;if(a?o.holding+=nt:o.holding=0,o.lastTap=a,k2(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(c<1.65&&!a&&t.steeringAssist&&l>=0&&Math.abs(Gt(t.a,i.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;f&&s&&!o.locked&&r<=55?a===s.direction?(o.locked=!0,o.precision=r>6&&r<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+$0(s.direction)),t.effect("miss")):f&&r>55&&s&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let p=t.s[3];e.brake&&s&&r<40&&r>=-1&&(o.braked=!0);let h=n.length-o.u,u=o.leg&&o.index===n.required.length,d=u?43:23;if(s){let w=o.locked?Math.max(4.25,Math.min(7.65,(s.exit-s.enter)*.53)):0;r>0?d=Math.min(d,Math.sqrt(w**2+19*Math.max(r-(o.locked?0:1.5),0))):d=Math.min(d,w),!o.locked&&r<2.25&&p<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify($0(s.direction)+" 방향을 짧게 누르세요"))}h<94&&(d=Math.min(d,Math.sqrt(Math.max(0,h)*20)+.21)),(!u||h<95)&&(p>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),g=(i.x-t.x)*Math.cos(i.a)+(i.z-t.z)*Math.sin(i.a),x=q(g*.49,-.4,.4),b=Gt(t.a,m.a+x),y=Math.min(2.68,Math.max(0,t.s[3])*.52),v=q(b*10.2,-y,y);return t.s[2]+=v*nt,t.s[4]=0,t.lane=null,o.visualTurn=q(v/1.58,-1,1),o.leg&&e.boost&&u&&t.charge>=40&&h>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:l,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&u&&h>112}}function k2(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function a1(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=nt;let r=e.dog;St(r,Vt)>1.05?dr(r,Vt.x,Vt.z,Math.min(4.6,e.reunion*4.55)):(r.v=0,r.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!Me(e)){M2(t);return}let o=oe[e.leg],n=o.required[e.index],s=o.nearest(t,e.u);if(St(t,s)>6.5){e.offTime+=nt,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=s.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let r=e.braked&&e.entrySpeed<31,l=(e.precision&&e.locked||r||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,l&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,nn(t,l?12:6),t.signal(l?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}St(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,mr(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function s1(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(Me(e)){let n=oe[e.leg].required[e.index],s=n?.from||oe[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+s,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let i=n.enter-e.u,r=e.locked?$0(n.direction)+" 준비 완료":i<=55?$0(n.direction)+"  ·  "+n.name:b2(e)+"으로",l=e.manual?"직접 조향":e.locked?"가속을 유지하세요":i<=55?i>6&&i<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(i)+"m 앞 "+$0(n.direction);return["마지막 승객  ·  "+s,r,l]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":St(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":Vo(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+St(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function i1(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function c1(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>oe[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;ka(t);let o=t.rescue,n=s=>Number.isFinite(s)?q(Math.floor(s),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=q(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,xr(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var T2=2298395;function p1(t){let e=Nt(96,96,n=>{let s=n.createRadialGradient(48,48,7,48,48,48);s.addColorStop(0,"#000412cc"),s.addColorStop(1,"#00041200"),n.fillStyle=s,n.fillRect(0,0,96,96)}),o=new Q(new ht(t,t),new rt({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function _e(t,e=0,o=0,n=0){let s=new J;return s.position.set(e,o,n),t.add(s),s}function z2(){let t=new J,e=_e(t,0,.878),o=_e(e),n=_e(o,0,.703,-.035),s=3821676,i=3612970,r=16759586,l=15116163,a=1910850,c=[],f=[];for(let x of[-1,1]){let b=_e(e,x*.095),y=_e(b,0,-.413),v=_e(y,0,-.39);yt(b,[0,.04,0],[0,-.41,0],.104,a),et(y,0,0,0,.099,.104,.103,a),yt(y,[0,0,0],[0,-.361,0],.086,a),j(v,0,.022,-.052,.177,.135,.311,i,.046),j(v,0,-.048,-.052,.182,.044,.327,1445401,.015),j(v,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[b,y,v])lt(w);c.push({thigh:b,knee:y,foot:v,s:x})}it(o,new se(.198,.274,.669,18),Zt(s),0,.173).scale.z=.705,et(o,0,.469,0,.245,.146,.163,s);for(let x=0;x<4;x++)et(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])yt(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,a);et(n,0,.001,-.007,.157,.19,.16,l),et(n,0,.056,.057,.169,.167,.165,i),et(n,0,.023,.179,.114,.124,.135,i),et(n,-.046,.109,-.085,.137,.059,.086,i).rotation.z=.32,et(n,.097,.093,-.066,.083,.053,.086,i).rotation.z=-.7,et(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let b=_e(n,x*.058,.011,-.157);f.push(b),et(b,0,0,0,.017,.023,.011,T2),et(b,-.004,.008,-.009,.005,.005,.004,16777201),et(n,x*.059,.049,-.146,.032,.008,.009,i).rotation.z=-x*.146,et(n,x*.092,-.029,-.135,.03,.013,.008,15371383),et(n,x*.143,.038,-.017,.042,.103,.088,i),et(n,x*.153,-.028,.014,.032,.046,.027,l),et(n,x*.166,-.054,.013,.011,.014,.011,r),yt(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),lt(b)}et(o,0,.552,-.03,.213,.076,.184,r),yt(o,[0,.522,-.159],[.106,.198,-.201],.049,r);for(let x=-1;x<=1;x++)yt(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let p=_e(o,.203,.469),h=_e(p,0,-.29);et(p,0,0,0,.103,.112,.109,s),yt(p,[0,0,0],[0,-.29,0],.085,s),et(h,0,0,0,.083,.091,.088,s),yt(h,[0,.005,0],[0,-.237,0],.074,s),yt(h,[0,-.176,0],[0,-.224,0],.079,2108486),et(h,0,-.278,0,.052,.084,.076,l),et(h,-.038,-.266,-.031,.037,.043,.037,l);for(let x=-1;x<=2;x++)et(h,0,-.341,x*.026-.014,.031,.065,.014,l);yt(o,[-.204,.483,0],[-.269,.256,-.027],.081,s),yt(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,s),et(o,-.263,.331,-.253,.067,.085,.062,l);let u=_e(o,-.263,.331,-.253);yt(u,[0,-.17,0],[0,1.105,0],.013,i),et(u,0,-.162,0,.022,.053,.023,12683313);let d=_e(u,0,.739,0),m=[r,16766788].map(x=>new dt({color:x,side:tt}));for(let x=0;x<10;x++){let b=[];for(let w=0;w<4;w++){let T=w*.242,z=.315-w*w*.035;for(let k=0;k<=4;k++){let I=(x+k/4)*Math.PI/5;b.push(Math.cos(I)*T,z+Math.sin(k*Math.PI*.25)*.015*w,Math.sin(I)*T)}}let y=new at;y.setAttribute("position",new E(b,3));let v=[];for(let w=0;w<3;w++)for(let T=0;T<4;T++){let z=w*5+T;v.push(z,z+1,z+5,z+1,z+6,z+5)}y.setIndex(v),y.computeVertexNormals(),it(d,y,m[x%2]),yt(d,[0,.303,0],b.slice(45,48),.006,4336934)}let g=p1(1.44);g.position.y=.015,t.add(g);for(let x of[d,u,o,p,h,n])lt(x);return t.userData.greet=(x,b,y)=>{let v=Math.hypot(x.x-Vt.x,x.z-Vt.z),w=q((4.4-v)/3.36,0,1),T=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-Vt.x,Vt.z-x.z),e.position.y=.875-.372*T,o.rotation.x=-.075-.48*T+.013*Math.sin(b*3),n.rotation.x=-.15-.15*T+.056*Math.sin(b*4.1),n.rotation.z=.106*T;for(let z of f)z.scale.y=Math.max(.09,Math.min(1,Math.abs(b%2.4-.67)*11.2));p.rotation.x=.21+1.163*T+.068*T*Math.sin(y*7.6),p.rotation.z=.166-.451*T,h.rotation.x=.791-.448*T+.09*T*Math.sin(y*7.6),u.rotation.x=-o.rotation.x+.086,u.rotation.z=.092+.126*T+.029*Math.sin(y*1.79);for(let{thigh:z,knee:k,foot:I,s:P}of c){let A=P*.344*T+.048*P,M=e.position.y-.075,S=Math.acos(q((M*M+A*A-.413**2-.39**2)/(2*.413*.39),-1,1));z.rotation.x=Math.atan2(-A,M)+Math.atan2(.39*Math.sin(S),.413+.39*Math.cos(S)),k.rotation.x=-S,I.rotation.x=S-z.rotation.x}},t.position.set(Vt.x,.175,Vt.z),t.rotation.y=-Vt.a,t}var d0,I0,l1,f1,u1=()=>l1??(l1=import("./puppy-BZZUBLRT.js").then(t=>d0=t.puppy()).catch(t=>{throw l1=null,t})),h1=()=>f1??(f1=import("./yellow-coat-MPSZVCOM.js").then(t=>t.guardian()).then(t=>I0=t).catch(t=>{throw f1=null,t}));function wn(t,e){e.parent!==t&&t.add(e),e.visible=!0}async function d1(t){let e=t==="reunion",[o,n]=await Promise.all([u1(),e?h1():null]),s=new J,i=0,r=0;return{root:s,get drop(){return r*.45},attach(){wn(s,o.root),o.root.position.set(e?-.46:0,0,e?.32:0),o.root.rotation.y=e?-1.12:Math.PI,e&&(wn(s,n.root),n.root.position.set(.41,0,-.15),n.root.rotation.y=-.87)},pose(l,a,c,f){i+=a;let p=l==="walk";n&&(r+=(Number(p)-r)*(f?1:1-Math.exp(-a*4)),n.pose(i,r),o.root.rotation.y=-1.07),o.pose(e?"sit":l,a,!e&&p?1.41:0,f,0,!0,!0,e?.34:0)}}}function m1(t){let e,o,n=p1(1.1);t.add(n),n.visible=!1;function s(){u1().catch(()=>{}),h1().catch(()=>{})}s();function i(r,l,a){let c=r.stage===6?r.rescue:null,f=c?.dog,p=!!c&&r.z<150&&Math.abs(r.x-Vt.x)<100&&c.leg===1,h=!!f&&!c.carried&&(r.walk||c.phase==="reunion"||c.phase==="trail");if(d0&&(d0.root.visible=!1),I0&&(I0.root.visible=!1),e&&(e.visible=!1),n.visible=!1,p){let g=c.carried?r:f;if(I0){wn(t,I0.root),I0.root.position.set(Vt.x,.175,Vt.z),I0.root.rotation.y=Math.atan2(g.x-Vt.x,g.z-Vt.z);let x=q((4.1-Math.hypot(g.x-Vt.x,g.z-Vt.z))/3,0,1);I0.pose(l,x*x*(3-2*x)),n.position.set(Vt.x,.188,Vt.z),n.visible=!0}else e??(e=z2()),wn(t,e),e.userData.greet(g,l,c.reunion||0)}if(!h||!d0){o=null;return}let u=o!==c||d0.root.parent!==t;o=c,wn(t,d0.root);let d=Math.abs(f.x-mt(f.z)),m=c.phase==="reunion"?q((d-15.95)/.48,0,1):0;d0.root.position.set(f.x,.038+.14*m,f.z),d0.root.rotation.y=-f.a,d0.pose(c.phase==="comfort"&&f.v<.05&&f.pose!=="sit"?"greet":f.pose,a,f.v,u,q(c.hide*3,0,1),c.buddy,Math.hypot(r.x-f.x,r.z-f.z)<10,c.greeted?.32:c.phase==="trail"&&r.walk?.1:0)}return i}var m0=[...Xs,{id:"bori",rescue:!0,name:"보리",place:"달빛 사진관",line:"빗속에서 작은 발자국이 끊겼다. 손을 내밀자 노란 목줄에 달린 이름표가 살짝 흔들렸다."},{id:"reunion",rescue:!0,name:"노란 우산",place:"역삼역 정류장",line:"“보리야, 집에 가자.” 낯익은 목소리가 들리자 보리의 꼬리가 더 빠르게 흔들렸다."}],vt=t=>document.getElementById(t);function S2(){let t=new co,e=new Hn(27,1,.03,40),o={value:new lo},n=new Q(new ht(2,2),new Rt({depthTest:!1,depthWrite:!1,uniforms:{center:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      uniform vec2 center;
      void main(){
        vec2 p=(gl_FragCoord.xy-center.xy)/max(100.,center.y);
        vec3 c=mix(vec3(.028,.054,.097),vec3(.17,.34,.4),exp(-dot(p,p)*1.45));
        c+=vec3(.14,.076,.08)*exp(-dot(p-vec2(.48,.2),p-vec2(.48,.2))*3.);
        c+=vec3(.09,.14,.15)*(1.-smoothstep(.0,.013,abs(length(p)-.70)))*.34;
        c+=.016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(c,1.);
      }`}));n.frustumCulled=!1,n.renderOrder=-1;let s=new Jo(16772832,2.18);s.position.set(-3,4,4);let i=new Jo(11004671,3.2);i.position.set(2,3,-3);let r=new Q(new ht(1.4,.8),new Rt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.02,.04,.07,.68*exp(-20.*dot(p,p)));}"}));return r.rotation.x=-Math.PI/2,t.add(n,r,s,i,new Ln(15857663,12959176,1.68)),{scene:t,camera:e,center:o}}function A2(t,e,o){let n=vt("castSheet"),s=vt("castFrame"),{scene:i,camera:r,center:l}=S2(),a=0,c=!1,f=!1,p=0,h,u,d=0;function m(){n.classList.toggle("closeup",c),vt("castZoom").setAttribute("aria-pressed",String(c)),vt("castFull").setAttribute("aria-pressed",String(!c)),vt("castWalk").setAttribute("aria-pressed",String(f)),vt("castWalk").textContent=m0[a].id==="reunion"?f?"기다리기":"반기기":f?"멈추기":"걷기"}function g(b){let y=++d;a=(b+m0.length)%m0.length;let v=m0[a];u?.root.removeFromParent(),u=null,p=v.id==="bori"?.13:v.id==="reunion"?.25:-.18,h=null,vt("castTotal").textContent="/ "+m0.length,vt("castHelp").textContent=v.rescue?"보리 찾기를 누르면 두 번째 임무가 시작됩니다.":"거리에서 만나면 자유 주행으로 전환됩니다.",vt("castMeet").textContent=v.rescue?"보리 찾기":"거리에서 만나기",vt("castName").textContent=v.name,vt("castPlace").textContent=v.place,vt("castLine").textContent=v.line,vt("castNumber").textContent=String(a+1).padStart(2,"0"),vt("castMeet").disabled=!0,vt("castRetry").hidden=!0,vt("castStatus").hidden=!1,vt("castStatus").textContent="인물을 불러오는 중",m(),v.rescue&&e.cancel(),(v.rescue?d1(v.id):e.get(v.id)).then(T=>{if(y!==d)return;u=T,u.attach?.();let z=u.root;z.visible=!0,z.position.set(0,0,0),i.add(z),u.pose(f?"walk":"idle",0,1,!0),vt("castMeet").disabled=!1,vt("castStatus").hidden=!0}).catch(T=>{location.search.includes("qa")&&console.warn(T),y===d&&(vt("castStatus").textContent="인물을 불러오지 못했습니다",vt("castRetry").hidden=!1)})}function x(b=!1){d++,e.cancel(),u?.root.removeFromParent(),u=null,document.body.classList.remove("inCast"),n.close(),o(b?m0[a]:null)}return n.oncancel=b=>{b.preventDefault(),x()},vt("castBack").onclick=()=>x(),vt("castMeet").onclick=()=>x(!0),vt("castNext").onclick=()=>g(a+1),vt("castPrev").onclick=()=>g(a-1),vt("castRetry").onclick=()=>g(a),vt("castZoom").onclick=()=>{c=!0,m()},vt("castFull").onclick=()=>{c=!1,m()},vt("castWalk").onclick=()=>{f=!f,m()},n.onkeydown=b=>{(b.code==="ArrowRight"||b.code==="ArrowLeft")&&(b.preventDefault(),b.repeat||g(a+(b.code==="ArrowRight"?1:-1)))},s.onpointerdown=b=>{b.button!==0||h||(s.setPointerCapture(b.pointerId),h={id:b.pointerId,x:b.clientX,start:p})},s.onpointermove=b=>{h?.id===b.pointerId&&(p=h.start+(b.clientX-h.x)*.012)},s.onlostpointercapture=()=>{h=null},{get open(){return n.open},enter(b){f=b==="reunion",c=!1,document.body.classList.add("inCast"),n.showModal(),g(Math.max(0,m0.findIndex(y=>y.id===b)))},draw(b){u&&(u.root.rotation.y=p,u.pose(f?"walk":"idle",b));let y=s.getBoundingClientRect();if(!y.width||!y.height)return;let v=y.left+y.width*.5,w=y.top+y.height*.5,T=t.getPixelRatio();l.value.set(v*T,(innerHeight-w)*T);let z=m0[a].id==="bori",k=m0[a].id==="reunion",I=z?c?.564:.418:k?c?1.49-(u?.drop||0):1.14-(u?.drop||0)*.42:c?1.505:.89,P=z?Math.max((c?.64:1.08)/y.height,(c?.6:1.18)/y.width):k?Math.max((c?1.08:2.79)/y.height,(c?1.03:2.06)/y.width):Math.max((c?.61:2.04)/y.height,(c?.48:1.16)/y.width),A=innerHeight*P/(2*Math.tan(r.fov*Math.PI/360));r.position.set(0,I+(c?.05:.28),A+(z?.28:0)),r.lookAt(0,I,0),r.setViewOffset(innerWidth,innerHeight,innerWidth/2-v,innerHeight/2-w,innerWidth,innerHeight),t.setViewport(0,0,innerWidth,innerHeight),t.info.reset(),t.render(i,r)}}}var P2=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],Ta=[],{cos:x0,sin:ge,exp:C2,PI:za}=Math,x1=za*2,Ho=t=>C2(-t*t);function I2(t,e,o){let n=P2[+e],s=Wt(t),i=(a,c,f=0)=>{let[p,h]=Ot(n,c),u=e&&c>124,d=u?-.92*Ho((c-167+9*x0(a))/19):(.32+.68*Math.min(1,c/110))*(1.44*ge(.195*c+3.82*x0(a)+2.55*ge(a))+1.045*x0(.126*c-3.69*ge(a)+1.94*x0(a))+.75*ge(.062*c+5*a)),m=u?0:-(3.39*Ho((c-98-10*ge(a))/4.77)+4.88*Ho((c-137-16*x0(a+.45))/7.2)+2.54*Ho((c-213+29*ge(a))/11.1)+3.04*Ho((c-255+20*ge(a+.84))/9.41)),g=d+m+f,x=a+.223*ge(c*.008),b=u?1.29*x0(3*x)*Ho((c-211)/77):0;return[(p+g+b)*x0(x)+2.62*ge(c*.021),c,(h+g)*ge(x)+2.75*ge(c*.018),(.91+.022*d+.077*m)*(1+.062*x0(x))]},r=(a,c,[f,p])=>p<9?1251619:p<39?2043198:p<79?1647923:p<92?1186084:o?p<132?3158849:p<230?3751240:2501432:e?p<125?1844018:p<202?12876375:p<300?13996652:13666654:p<137?16218678:p<167?13979170:p<255?14902568:15037746;s.grid(28,98,(a,c)=>i(a*x1,340*c),r,{loop:!0,flip:!0});let l=(a,c,f,p,h=0)=>s.grid(28,7,(u,d)=>{let m=u*x1,g=ge(d*za);return i(m,a+(d-.5)*c+h*x0(m-1.5),f*(.25+.75*g**.27))},p,{loop:!0,flip:!0});if(l(22,8,2.64,3686996),l(54,25,2.6,3424851,3),l(55,2.46,3.15,7967638,3),l(75,15.2,3.18,1448747),l(75,4.3,3.88,8572891),l(92,9.5,3.81,2437189),l(99,6.55,3.61,e?14842954:16749634),e)l(116,13.21,2.21,3422281),l(122,1.87,2.8,8285790);else{for(let a of[.32,3.364]){let c=(f,p,h)=>i(a+.28*(f-.5)+.11*ge(3.8*p),103+193*p,h);s.grid(6,50,(f,p)=>c(f,p,.64+.94*ge(f*za)),o?1184803:9319457,{flip:!0});for(let f=0;f<23;f++)s.grid(2,3,(p,h)=>c(.434+.108*p,(f+.15+.54*h)/23,1.87),16757085,{flip:!0})}for(let a of[.93,2.55,4.11,5.72])for(let c of[0,1])s.grid(18,4,(f,p)=>{let h=a+.84*(f-.5);return i(h,111+13*c+7*p+12*Math.abs(2*f-1),1.04)},c?13125411:16758653,{flip:!0})}return s.finish()}function Sa(t,e,o=!1){let n=2*(o?2:Number(e))+ +(t>0),s=new Q(Ta[n]??(Ta[n]=I2(t,e,o)),V0());return s.name="sleeve",s}var{sin:Xt,cos:Ne,PI:yr}=Math,to=2*yr,B2=1119517,Mn=t=>Math.exp(-t*t),Tn=[16419639,5955007,8507369];function kn(t,e=0){let o=Ne(t),n=Xt(t),s=Mn((n-.48)/.176),i=Math.max(0,-n-.63)/.37,r=Mn(n/.54),l=[161,167,163][e];return[(l-1.85*s)*o,(l-(e===1?4:12)*i*i)*n,18+r+3.28*s,17.5+1.6*r+2.53*s]}var g1=2369847,Aa=4805995,br=1513762;function b1(t,e){let o=Wt(t),n=Tn[e],s=kn(0,e)[0],i=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function r(h,u,d=0){let[m,g,x,b,y]=Ot(i,7*h),v=xt(Ne(u),.8),w=xt(Xt(u),.82),T=d+.48*Xt(1.23*x+4*u)+.29*Xt(x+2*u);return[s+m-161+v*(y+T),g+w*(b+T),x+4*v-5.8*w,.83+.17*v]}o.grid(28,29,(h,u)=>r(u,to*h),(h,u)=>u<.172?B2:u<.354?br:g1,{loop:!0,flip:!0});for(let h=0;h<4;h++){o.grid(9,10,(d,m)=>{let g=Xt(yr*m)*Xt(yr*d);return r(.286+.474*m,(1.5-h)*.51+(d-.5)*(.27+.18*m),.86+3.9*g**.53)},(d,m)=>m<.123||m>.946?br:3686481);let u=Array.from({length:8},(d,m)=>r(.32+.4*m/7,(1.5-h)*.51-.19,1.05));o.cord(u,.63,Aa,10,4)}o.grid(30,9,(h,u)=>{let d=to*h;return r(.075+.137*u+.018*Xt(d),d,1.3+2.1*Xt(yr*u)**.31)},(h,u)=>u>.28&&u<.44?n:2896192,{loop:!0,flip:!0});let l=o.count;for(let[h,u]of[19.4,20.3,18.4,16.7].entries()){let d=[30,9,-11,-30][h],m=Math.asin(d/(s-1)),g=[3.41,3.59,3.36,3.18][h],x=(b,y,v=0)=>{let w=1.272-y*g,T=(1.5-h)*.011*y,z=m+T,[k,I,P,A]=kn(z,e),M=Math.sqrt(Math.max(6e-4,1-(Math.max(0,y-.854)/.146)**2)),S=u*.5*(1.04-.167*y+.063*Mn((y-.36)/.08)+.069*Mn((y-.696)/.085))*M,B=S+v,L=Ne(b)*B,R=Xt(b)*B,D=S+L+.19+(.91+Xt(b*2)*.36)*Mn((y-.5)/.19),O=(P+D)*Ne(w),V=(A+D)*Xt(w);return[k+O*Ne(z)-R*Xt(z),I+O*Xt(z)+R*Ne(z),V,.776+.22*Ne(b)]};o.grid(16,24,(b,y)=>x(to*b,y),(b,y)=>y>.71||Ne(b*to)<-.1?br:g1,{loop:!0});for(let b of[.314,.625]){let y=Array.from({length:10},(v,w)=>x(-1.27+w*.28,b+.012*Xt(w*.8),.66));o.cord(y,.55,Aa,10,4)}o.cord(Array.from({length:10},(b,y)=>x(-1.22,.11+y*.085,.364)),.52,6711411,12,4)}let a=o.count,c=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],f=(h,u,d=0)=>{let[m,g,x,b]=Ot(c,7*u),y=to*h,v=(s-161)*.068*u;return[s+m-161+v+(b+d)*Ne(y),g+(b+d)*.83*Xt(y),x+(b+d)*.6*Xt(y)]};o.grid(19,23,(h,u)=>f(h,u),(h,u)=>u>.83?br:3028291,{loop:!0}),o.cord(Array.from({length:10},(h,u)=>f(.412,u*.096,.62)),.66,Aa,12,5);let p=new Q(o.finish(),V0());return p.name=t<0?"Grip left":"Grip right",p.userData.pads=[l,a],p}function Pa(t,e,o,n=0){let[s,i,r,l]=kn(e,t),a=(r+n)*Ne(o);return[s+a*Ne(e),i+a*Xt(e),(l+n)*Xt(o)]}var L2=160;function y1(t,e){let o=Wt(),n=L2,s=20;o.grid(n,s,(c,f)=>Pa(t,to*c,to*f),e,{loop:!0});let i=o.finish(),r=i.attributes.normal,l=new Y,a=new Y;for(let c=0;c<=n;c++){let f=c+s*(n+1);l.fromBufferAttribute(r,c).add(a.fromBufferAttribute(r,f)).normalize(),r.setXYZ(c,l.x,l.y,l.z),r.setXYZ(f,l.x,l.y,l.z)}return i}var{sin:_o,cos:No,PI:B0}=Math,eo=2*B0,q2=[2105386,2309693,2697010],Ia=8950948,Wo=1119517,Ca=[],v1=new WeakMap,Ba=new dt({vertexColors:!0,side:tt,specular:3158075,shininess:47}),w1=new dt({vertexColors:!0,side:tt,specular:3158329,shininess:32});w1.onBeforeCompile=t=>{t.vertexShader=`varying vec3 grain;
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
 #include <opaque_fragment>`)};function j2(t,e){let o=Tn[e],n=(l,a,c)=>Pa(e,l,a,c),s=it(t,y1(e,q2[e]),w1);s.name="Wrap";let i=Wt(),r=(l,a,c,f)=>i.grid(5,22,(p,h)=>n(l+(p-.5)*a,eo*h,c),f);r(B0/2,.104,.64,Wo),r(B0/2,.074,1.02,o);for(let l of[-1,1]){r(B0/2+l*.071,.012,.777,Ia);for(let a of[-.45,.47])r(a+(l<0?B0-2*a:0),.016,.43,Wo)}for(let l of[.51,B0+.5]){let a=B0-1.02;for(let c of[2.155,2.345]){let f=Array.from({length:61},(p,h)=>n(l+a*h/60,c,.33));i.cord(f,.78,Wo,75,5)}for(let c=0;c<57;c++){let f=l+a*(c+.11)/57,p=n(f,2.15,.73),h=n(f+.019,2.36,.73);i.cord([p,n(f+.009,2.255,1.08),h],.475,e===0?12938040:o,2,4)}}it(t,i.finish(),Ba).name="Top index and thread"}function D2(t,e){let o=Wt(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(i,r)=>{let l=eo*i,a=xt(No(l),.78),c=xt(_o(l),.8),[f,p,h]=Ot(n,r*14);return[f*a*(1+.19*c),p*c-5,h]},(i,r)=>r<.34?Wo:r<.46?Ia:r<.59?658966:r<.64?5856872:2632244,{loop:!0});let s=Tn[e];for(let i of[-1,1]){for(let r of[0,1])o.grid(18,16,(l,a)=>{let c=eo*l,f=(r?14:18)+6*a**3+7*(1-a)**2;return[i*((r?72:54)+(r?68:101)*a),4-9*a+(f-3*r)*xt(No(c),.44),(r?15:3)+(r?5:10)*xt(_o(c),.5)-6*a]},r?2106416:7831948,{loop:!0,flip:i<0});for(let r of[-1,1])j(t,i*(.096+.017*r),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(r,l)=>{let a=eo*r,c=15+7*(1-l)**3;return[i*(43-15*l+No(a)*c),-43-91*l,5-8*l+7.3*_o(a)]},(r,l)=>No(eo*r)>.6?7833239:2303795,{loop:!0,flip:i===-1}),o.cord([[i*51,-45,9],[i*44,-77,9],[i*37,-104,5],[i*29,-134,3]],1.6,s,15,6),o.grid(18,24,(r,l)=>{let a=eo*r,c=_o(l*B0);return[i*(108-11*l*l+(10.5+2*c)*xt(No(a),.49)),-36+119*l,-36+11*l*l+3.2*xt(_o(a),.55)]},(r,l)=>l>.945?4475221:10398648,{loop:!0,flip:i>0}),o.cord([[i*95,67,-25],[i*105,67,-25]],1.04,Wo,3,6),i>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,Wo,3,6);for(let r=0;r<11;r++){let l=i*(92+r*1.08);o.cord([[l,-5,21],[l,2,23.8],[l,9,21]],.73,r===5?s:7502982,5,5)}}it(t,o.finish(),Ba).name="Hub"}function R2(t,e){let o=Wt(),n=Tn[e],s=(i,r,l,a)=>{o.grid(60,7,(c,f)=>{let p=c*eo;return[i*No(p)*(1-.995*f**4),i*_o(p)*(1-.995*f**4)-4,l+r*(1-(f-1)**4)]},a,{loop:!0})};s(24,2.7,48,5530225),s(22,1.35,50.4,1316898);for(let i of[-1,1])o.cord([[i*13,5,52],[i*11,-2,52.5],[i*2,-12,53]],2,Ia,8,7),o.cord([[i*8,5,52],[i*6,1,53],[i*1,-5,53]],1.62,n,8,7);for(let i of[-1,1]){let r=i*113;o.cord([[r-3,2,21.8],[r+3,2,21.8]],.81,13888255,2,5),i>0&&o.cord([[r,-1,21.8],[r,5,21.8]],.81,13888255,2,5),o.cord([[i*79,-2,22],[i*82,2,22],[i*79,6,22]],.91,14740991,5,5)}it(t,o.finish(),Ba).name="Relay crest"}function G2(t){if(Ca[t])return Ca[t];let e=new J,o=new J;e.name="Fitted wheel",o.name="Grip pads",j2(e,t),D2(e,t),R2(e,t);for(let n of e.children)n.name&&(n.userData.keep=!0);lt(e);for(let n of[-1,1])o.add(b1(n,t));return Ca[t]={hardware:e,leather:o}}function vr(t,e,o=!0){let n=v1.get(t);if(!n){let s=t.getObjectByName("steering"),i=s.getObjectByName("grip"),r=s.getObjectByName("Fitted wheel"),l=i.getObjectByName("Grip pads");if(!r){let a=G2(e);r=a.hardware.clone(!0),l=a.leather.clone(!0),s.add(r),i.add(l)}n={wheel:s,grip:i,hardware:r,leather:l,enabled:null},v1.set(t,n)}if(n.enabled!==o){let{wheel:s,grip:i,hardware:r,leather:l}=n;for(let a of s.children)a.isMesh&&(a.visible=!o);for(let a of i.children)a.isMesh&&(a.visible=!o);r.visible=l.visible=o,n.enabled=o,s.makeCuff=o?Sa:null,s.userData.wrist=o?[kn(0,e)[0]*.001+.011,-.025,.084]:null}return n}function M1(t,e,o){let{wheel:n,grip:s}=vr(t,e),i=n.parent,r=i.position;if(!o[e]){let f=new J,p=new J;f.name="Wheel preview",p.userData.wrist=n.userData.wrist,p.makeCuff=Sa;let h=qs(f,{position:r.clone(),quaternion:i.quaternion.clone()},p,r.x,r.y+.089);f.children[0].name="Preview sleeves",o[e]={anchor:f,bind:p,sleeves:h}}let{anchor:l,bind:a,sleeves:c}=o[e];return i.parent.add(l),(f,p,h,u)=>(l.visible=f,s.visible=f,n.rotation.z=f?p:0,f&&(a.quaternion.copy(n.quaternion),c(!0,h,u)),r)}var La=t=>Math.max(-1,Math.min(1,t));function k1(t,e,o,n,s,i){let r=Math.exp(-s*n),l=Math.exp(-i*n);return e+(t-e)*l+(o-e)*i*(r-l)/(i-s)}function V2(){let t=0,e=0,o=0,n=0,s=0,i=0,r={yaw:0,pitch:0,roll:0,look:0,down:0,interest:0};function l(f,p){t=La(f),e=La(p)}function a(f){if(f==="ArrowLeft"||f==="KeyA")l(t-.44,e);else if(f==="ArrowRight"||f==="KeyD")l(t+.44,e);else if(f==="ArrowUp"||f==="KeyW")l(t,e-.44);else if(f==="ArrowDown"||f==="KeyS")l(t,e+.44);else if(f==="Space"||f==="Home")l(0,0);else return!1;return!0}function c(f){return f>0&&(s=k1(s,t,o,f,25,6.1),i=k1(i,e,n,f,21,5.4),o+=(t-o)*(1-Math.exp(-25*f)),n+=(e-n)*(1-Math.exp(-21*f))),r.yaw=.449*s,r.pitch=-.222*i,r.roll=.041*s-.022*i,r.look=-La(.57*o+.58*(o-s)),r.down=3.28*n+1.53*(n-i),r.interest=Math.min(1,Math.hypot(o-s,n-i)),r}return{aim:l,control:a,tick:c,get x(){return t},get y(){return e},reset(){t=e=o=n=s=i=0,c(0)}}}function T1(t){let e=document.getElementById("sightCue"),o=document.getElementById("starCue"),n=V2(),s=!1;function i(){o.style.left=50+44*n.x+"%",o.style.top=50+39*n.y+"%",o.hidden=n.x===0&&n.y===0}return{get active(){return s},show(r){s=r,t.classList.toggle("sighting",s),e.hidden=!s,s?i():(n.reset(),o.hidden=!0)},aim(r){let l=t.getBoundingClientRect(),a=r.clientX-l.left-l.width*.5,c=r.clientY-l.top-l.height*.5;Math.hypot(a,c)<=Math.min(28,Math.max(18,.05*Math.min(l.width,l.height)))?n.aim(0,0):n.aim(a/(.44*l.width),c/(.39*l.height)),i()},key(r){let l=n.control(r);return l&&i(),l},tick:n.tick}}function H2(t,e,o,n){let s=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*s)),Math.max(1,Math.floor(e*s))]}function _2(t,e,o){let{scene:n,camera:s}=e,i=t.domElement,r=i.width,l=i.height,[a,c]=H2(o.width,o.height,r,l),f=document.createElement("canvas");f.width=a,f.height=c;let p=f.getContext("2d",{alpha:!1}),h=s.aspect;try{let u=t.getPixelRatio();for(let d=0;d<c;d+=l)for(let m=0;m<a;m+=r){let g=Math.min(a-m,r),x=Math.min(c-d,l);t.setViewport(0,(l-x)/u,g/u,x/u),s.setViewOffset(a,c,m,d,g,x),t.render(n,s),p.drawImage(i,0,0,g,x,m,d,g,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return f}finally{s.aspect=h,s.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,s)}}function z1(){let t=z=>document.getElementById(z),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),s=t("photoTake"),i=t("photoSheet"),r=t("printShot"),l=t("photoSave"),a=t("photoStatus"),c=[1,.5,.25],f=!1,p=0,h=0,u=!1,d=0,m="";function g(){let z=f?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(f)),e.setAttribute("aria-label",z),e.title=z+" (P)",o.textContent=c[p]+"×",o.setAttribute("aria-label","재생 속도 "+c[p]+"배"),o.dataset.slow=String(p!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",l.removeAttribute("href"),r.removeAttribute("src"),l.hidden=r.hidden=!0}i.onclose=()=>{i.open||x()},t("photoClose").onclick=()=>i.close();function b(){f=!f,h=0,g()}function y(){p=(p+1)%c.length,g()}function v(){f=!0,h++,g()}function w(){u=!0}e.onclick=b,n.onclick=v,o.onclick=y,s.onclick=w;let T={KeyP:b,KeyL:y,Period:v,KeyF:w};return{get reviewing(){return i.open},reset(){f=u=!1,p=h=0,i.open&&i.close(),g()},control(z){return i.open?(z==="Escape"&&i.close(),!0):Object.hasOwn(T,z)?(T[z](),!0):!1},tick(z){return i.open?0:h?(h--,1/30):u||f?0:z*c[p]},capture(z,k,I,P){if(!u||h||i.open)return;u=!1,x();let A=d;a.textContent="사진 준비 중",i.showModal();let M=()=>{A===d&&(a.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let S=_2(z,k,I),B=S.width+" × "+S.height;S.toBlob(L=>{if(!(!i.open||A!==d)){if(!L)return M();m=URL.createObjectURL(L),r.onerror=M,r.onload=()=>{!i.open||A!==d||(l.href=m,l.download="Nightline-"+P+".jpg",a.textContent=B,l.hidden=r.hidden=!1)},r.src=m}},"image/jpeg",.957)}catch{M()}}}}var W=t=>document.getElementById(t),N2=t=>"#"+t.toString(16).padStart(6,"0");function W2(t){let e=$o[t],o=a0[t];return Nt(384,512,(n,s,i)=>{n.translate(s/2,i/2),n.scale(s/(o.width*1.7),i/(o.length*1.37));function r(l,a,c,f,p,h){n.save(),n.translate(l,a),n.scale(c,f);let u=n.createRadialGradient(0,0,h,0,0,1);u.addColorStop(0,"rgba(1,3,11,"+p+")"),u.addColorStop(.54,"rgba(1,3,12,"+p*.48+")"),u.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}r(0,0,o.width*.82,o.length*.675,.87,.26);for(let l of[-1,1]){r(l*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[a,c]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let f=l*c;r(f,a,.386,.484,.76,.13),r(f,a,.222,.263,1,.29),r(f,a,.154,.138,.91,.32)}}})}function F2(){let t=new co,e=new Hn(35,1,.05,48),o=It(9957113),n=It(14740735),s=It(16363088),i=new J;t.userData.depot=!0,t.add(i),t.background=new zt(1054500),t.fog=new ws(1318197,9,27),t.add(new Ln(14937855,10323104,1.46));let r=[];for(let[x,b,y,v,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let T=new Jo(x,b);T.position.set(y,v,w),t.add(T),r.push(T)}let l=Nt(1024,1024,(x,b,y)=>{x.fillStyle="#444e61",x.fillRect(0,0,b,y),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=b;w+=128)x.strokeRect(w,0,128,y),x.strokeRect(0,w,b,128);x.translate(512,512);for(let[w,T,z]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=T,x.lineWidth=z,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let v=x.createRadialGradient(0,0,80,0,0,545);v.addColorStop(0,"#a4bfd137"),v.addColorStop(1,"#040c20b0"),x.fillStyle=v,x.fillRect(-512,-512,1024,1024)});j(i,0,-.15,0,60,.2,60,1514539),it(i,new ht(10,10),new dt({map:l,shininess:5}),0,.001).rotation.x=-Math.PI/2;let a=Nt(256,256,x=>{let b=x.createRadialGradient(128,128,34,128,128,128);b.addColorStop(0,"#00000aff"),b.addColorStop(.53,"#00000ae6"),b.addColorStop(1,"#00000a00"),x.fillStyle=b,x.fillRect(0,0,256,256)}),c=it(t,new ht(1,1),new rt({map:a,transparent:!0,depthWrite:!1}),0,.012,0);c.rotation.x=-Math.PI/2;let f=Nt(2048,512,(x,b,y)=>{x.fillStyle="#283549",x.fillRect(0,0,b,y),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let v=0;v<512;v+=24)x.fillRect(0,v,b,4)}),p=new rt({map:f});for(let x=0;x<4;x++){let b=new J;b.rotation.y=x*Math.PI/2,t.add(b),j(b,0,4,-8.4,16.8,9,.25,2108994),it(b,new ht(10.6,2.65),p,0,2.86,-8.21);for(let y=-8;y<=8;y++)Math.abs(y)>=6&&(j(b,y,3,-8,.27,6,.42,1253684),j(b,y,2,-7.77,.046,3.63,.027,y%2?o:n)),j(b,y,.4,-8,.981,.8,.48,1054501),j(b,y,.397,-7.74,.55,.041,.023,s);for(let y=-7;y<0;y+=2.1)j(b,0,5.5,y,14,.142,.366,1515314),j(b,0,5.414,y,12,.037,.189,n);j(b,0,1.146,-8.11,16,.045,.11,o),j(b,0,4.441,-8.025,16,.102,.14,n),lt(b)}lt(i);let h=new J;t.add(h);let u=Nt(1024,1024,(x,b,y)=>{let v=x.createRadialGradient(b*.62,y*.46,15,b*.55,y*.5,b*.56);v.addColorStop(0,"#516375"),v.addColorStop(.45,"#2a3c50"),v.addColorStop(1,"#0c1224"),x.fillStyle=v,x.fillRect(0,0,b,y);let w=x.createLinearGradient(0,0,b,y);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,b,y)}),d=it(t,new ht(2,2),new rt({map:u,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function g(x){c.material.map=x==null?a:m[x]??(m[x]=W2(x))}return{scene:t,camera:e,turntable:h,shadow:c,shell:i,lamps:r,sweep:d,setGround:g}}function U2(t,e,o,n,s){let i=null,r=0,l,a=0,c=0,f=null,p=0,h=z1(),u=W("turntable"),d=T1(u),m,g,x=0,b=[],y=[],v=!1,w=0,T=[...W("carView").children],z=new Y,k=new Y,I=new Y(0,1,0);function P(C){w=C,C===6&&(x=0),a=[.82,Math.PI-.288,1.934,-.054,.329,2.115,0][C],c=[.245,.157,.134,.286,.213,.089,.175][C];for(let[F,$]of T.entries())$.setAttribute("aria-pressed",F===C?"true":"false");W("dragText").textContent=C===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":C===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",p=performance.now()}for(let[C,F]of T.entries())F.onclick=()=>P(C);let A=!1,M,S=!0,B=!1,L=!1,R=0,D=0,O=0,V=1,H,G,U,_=W("broadcast"),ut=W("airSay"),Mt=W("airNo"),Z=-1,ot=-1,X=-1;function pt(C){if(_.hidden!==!C&&(_.hidden=!C),!C)return;ot!==C.idx&&(ot=C.idx,X=-1,_.setAttribute("aria-label",C.text+"　다음 대사"),ut.replaceChildren(...Array.from(C.text,ct=>{let Lt=document.createElement("span");return Lt.textContent=ct,Lt})));let F=C.listening?"수신 대기":"송신 0"+(C.idx+1);Mt.textContent!==F&&(Mt.textContent=F,_.classList.toggle("listening",C.listening)),C.index!==X&&(ut.children[X]?.classList.remove("saying"),X=C.index,ut.children[X]?.classList.add("saying"));let $=Math.round(C.progress*400);Z!==$&&(Z=$,_.style.setProperty("--read",$*.25+"%"))}_.onclick=()=>{!A||D!==3||(O=Er[(Qr(O).idx+1)%Er.length].start+.06)};let Jt=new Map;function Ft(){let C=B?"심야선 복구반　·　고층 구조 장비":L?"심야선 통신 복구반　·　작업복":M.uniform==="loading"?"219 기동복을 불러오는 중":M.uniform==="fallback"?"기동복 연결 실패　·　작업복 착용 중":H?(H.top==="tee"?"반팔 티":"스포츠 브라")+"　/　"+{base:"기본 쇼츠",leggings:"레깅스",denim:"청바지",skirt:"치마"}[H.bottom]:"통신 복구반　·　219 기동복";W("profession").textContent!==C&&(W("profession").textContent=C)}function Yt(C,F=!1){B=C,L=F;let $=B?"ascent":L?"work":"unit";Jt.has($)||Jt.set($,n().runner(B,L)),M=Jt.get($),M.outfit(H),i.turntable.clear(),i.turntable.add(M.root),Ft()}let ee=["frameRack","paceRack","gearRack","moodRack"];function ft(){if(G){W("scanLook").setAttribute("aria-pressed",G.scanning);for(let C of["top","bottom","section"])for(let F of W("gearPage").querySelectorAll("[data-"+C+"]"))F.setAttribute("aria-pressed",F.dataset[C]===(C==="section"?U:H?.[C]));W("baseSet").setAttribute("aria-pressed",H?.top==="sport"&&H.bottom==="base"),W("uniformSet").setAttribute("aria-pressed",!H)}d.show(A&&D===4),_.hidden=!A||D!==3,W("dragText").hidden=!_.hidden,u.classList.toggle("airing",!_.hidden);for(let[C,F]of ee.entries())for(let[$,ct]of[...W(F).children].entries())ct.setAttribute("aria-pressed",$===[V,G?.scanning?-1:R,H?-1:B?2:L?3:S?0:1,D][C]?"true":"false")}for(let[C,F]of ee.entries())for(let[$,ct]of[...W(F).children].entries())ct.onclick=()=>{C===0&&(V=$),C===1&&G&&(G.scanning=!1),C===1&&(R=$,O=0,$&&(V=0)),C===2&&(H=null,M.outfit(null),S=$===0,(B!==($===2)||L!==($===3))&&(Yt($===2,$===3),V=0,R=0,O=0)),C===3&&(D=$,O=0,V=Math.max(2,V),R=0),D===4&&(C===1&&$>0?D=0:(a=Math.PI,c=0,(C===3||C===2)&&(V=3))),p=performance.now()+3400,ft()};function ae(){G={scanning:!1};for(let C of W("adjust").querySelectorAll("input"))C.value=C.defaultValue,C.oninput();a=Math.PI,c=0,D=R=O=0,ft()}function _t(C){U=C,W("gearPage").scrollTop=0,W("gearPage").dataset.panel=U,U==="face"?(R=0,G.scanning=!1,V=3):(V=0,D>=3&&(D=0)),ft()}function Ut(C){let F=C?"캐릭터 관찰실":"테헤란 차고";if(W("roomName").textContent=F,W("inspectMode").hidden=C,W("showroom").ariaLabel=F,W("gearPage").classList.toggle("lab",C),W("gearPage").scrollTop=0,W("gearApply").textContent=C?"의상 적용 후 돌아가기":"장비 적용",!C){G=null;return}S=!1,Yt(!1),ae(),_t("face")}W("visitLab").onclick=()=>Ut(!0);for(let C of W("labTabs").children)C.onclick=()=>_t(C.dataset.section);for(let[C,F]of[...W("orbitRack").children].entries())F.onclick=()=>{a=[Math.PI,Math.PI*1.5,0,5.56][C],c=C===3?-.32:0,C===3&&(V=3),D===4&&(D=0),ft()};for(let C of W("adjust").querySelectorAll("input"))C.oninput=()=>{let F=C.id.slice(3).toLowerCase(),$=F==="turn"||F==="nod";G[F]=Number(C.value)*($?Math.PI/180:.01),C.nextElementSibling.value=C.value+($?"°":"%"),(F==="jaw"||F==="gaze")&&D>=3&&(D=0,ft())};W("labReset").onclick=ae,W("scanLook").onclick=()=>{G.scanning=!G.scanning,O=R=D=0,G.scanning&&(V=2),ft()};function gt(C){H=C,M.outfit(C),V=0,c=0,ft()}let Et={top:"sport",bottom:"base"};for(let C of W("wardrobe").querySelectorAll("[data-top],[data-bottom]"))C.onclick=()=>gt({...H||Et,...C.dataset});W("baseSet").onclick=()=>gt(Et),W("uniformSet").onclick=()=>gt(null);function qe(C){Ut(!1),A=C,A||d.show(!1),_.hidden=!A||D!==3,W("dragText").hidden=!_.hidden,u.classList.toggle("airing",!_.hidden),W("gearPage").hidden=!A,W("carPage").hidden=A,W("inspectMode").textContent=A?"차량 보기　↗":"윤해솔 보기　↗",W("inspectMode").ariaLabel=A?"차량 보기":"윤해솔 인물 보기",W("dragText").textContent=A?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",p=performance.now(),A?(Yt(B,L),a=Math.PI+(D===4?0:.281),c=D===4?0:.016,i.turntable.clear(),i.turntable.add(M.root),i.setGround(null),i.shadow.scale.set(.88,1.11,1),ft()):(P(0),r0())}W("inspectMode").onclick=()=>qe(!A),W("gearApply").onclick=()=>bt(!0);function r0(){let C=r,F=a0[C],$=o(C);i.turntable.clear(),m=null;let ct=$.root.clone(!0);vr(ct,C),g=null,ct.visible=!0,ct.traverse(N=>{(N.name==="driver street"||N.name==="grip"||N.name==="driver arms"||N.name==="exhaust")&&(N.visible=!1),["steering","knuckle","rolling","coach"].includes(N.name)&&N.rotation.set(0,0,0),N.name==="wiper"&&(N.rotation.z=.051),N.name==="deck brake"&&(N.children[0].rotation.x=0,N.position.y=0),N.name==="active spoiler"&&(N.rotation.x=0,N.position.y=N.userData.rest??.945),N.name==="side view"&&(N.material=Zt(6124937))}),ct.position.set(0,.012,0),ct.rotation.set(0,0,0),i.turntable.add(ct),i.setGround(C),i.shadow.scale.set(F.width*1.7,F.length*1.37,1),W("carName").textContent=F.name,v=L!==!!e.classic||B!==!!e.climb||S!==(e.helmet!==!1),W("carChoose").textContent=v?"장비와 차량 함께 적용":"이 차량 선택",W("carCode").textContent=F.code,W("carInfo").textContent=F.summary,W("carIndex").textContent="0"+(C+1)+"   /   0"+a0.length,W("vehicleSpecs").innerHTML=[["길이",F.length.toFixed(2)+" m"],["주행 상한",Math.round(F.top*3.6)+" km/h"],["부스트 상한",Math.round(F.boost*3.6)+" km/h"]].map(([N,De])=>"<div><span>"+N+"</span><b>"+De+"</b></div>").join("");let Lt=W("swatches");Lt.replaceChildren();for(let[N,[De,Ko]]of F.colors.entries()){let Se=document.createElement("button");Se.style.setProperty("--paint",N2(Ko)),Se.title=De,Se.setAttribute("aria-label",De),Se.onclick=()=>{l[r]=N,je()},Lt.appendChild(Se)}je()}function je(){let C=r,F=l[C];o(C).paint.color.setHex(Dr(C,F)),W("colorName").textContent=a0[C].colors[F][0];for(let[$,ct]of[...W("swatches").children].entries())ct.setAttribute("aria-pressed",$===F?"true":"false")}function ye(C=!1,F,$=!1){h.reset(),O=0,i||(i=F2()),r=F??e.vehicleId,l=[...e.paint],a=.82,c=.245,p=performance.now(),W("showroom").hidden=!1,document.body.classList.add("inGarage"),W("hud").inert=!0,H=$?null:e.outfit,S=!$&&e.helmet!==!1,B=$||!!e.climb,L=!B&&!!e.classic,v=!1,R=0,D=0,V=1,qe(C),$&&P(5)}function bt(C){if(W("showroom").hidden)return;C&&((A||v)&&(e.helmet=S,e.climb=B,e.classic=L,e.outfit=B||L?null:H),A||(bs(e,r),e.paint=l),e.save(e,A?"crew":"vehicle"));for(let $=0;$<a0.length;$++)o($,!1)?.paint.color.setHex(Dr($,e.paint[$]));W("showroom").hidden=!0,document.body.classList.remove("inGarage"),W("hud").inert=!1,i.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),f=null;let F=v&&!A?B?"등강복":L?"기존 작업복":S?"현장 헬멧":"무전 이어셋":"";for(let $ of y)$?.torso.removeFromParent();m=null,s(C,A,F)}function ze(C){if(A){V=(V+C+5)%5,ft();return}r=(r+C+a0.length)%a0.length,r0()}W("carPrev").onclick=()=>ze(-1),W("carNext").onclick=()=>ze(1),W("carChoose").onclick=()=>bt(!0),W("carBack").onclick=()=>bt(!1);function Yo(C){W("poseHold").getAttribute("aria-pressed")!=="true"&&h.control("KeyP");let F=C===0?0:q(Math.sin(x*1.28)+C,-1,1);x=Math.asin(F)/1.28}u.onpointerdown=C=>{C.target.closest("button")||f||C.button!==0||(u.setPointerCapture(C.pointerId),d.active&&d.aim(C),f={id:C.pointerId,x:C.clientX,y:C.clientY})},u.onpointermove=C=>{if(!f||C.pointerId!==f.id)return;if(d.active)return d.aim(C);if(!A&&w===6){C.clientX!==f.x&&Yo((C.clientX-f.x)*3.4/u.clientWidth),c=q(c+(C.clientY-f.y)*.002,-.02,.38),f.x=C.clientX,f.y=C.clientY;return}a+=(C.clientX-f.x)*.009;let F=!A&&w===3;c=q(c+(C.clientY-f.y)*.0045,A||F?-.375:.045,A?.565:1.07),F&&(a=q(a,-1.33,1.33)),f.x=C.clientX,f.y=C.clientY,p=performance.now()+3100},u.onlostpointercapture=u.onpointercancel=u.onpointerup=C=>{C.pointerId===f?.id&&(f=null)};function Br(C){if(!h.control(C)&&!(d.active&&d.key(C))){if(!A&&w===6&&["KeyA","KeyD","KeyS"].includes(C))return Yo(C==="KeyS"?0:C==="KeyA"?-.18:.18);(C==="ArrowLeft"||C==="KeyA")&&ze(-1),(C==="ArrowRight"||C==="KeyD")&&ze(1),(C==="Escape"||C==="KeyG")&&bt(!1),C==="KeyH"&&qe(!A),C==="Enter"&&bt(!0)}}function Lr(C,F,$){if(!i||W("showroom").hidden||h.reviewing)return;F=h.tick(F),!f&&$&&C-p>2e3&&!A&&!w&&(a+=F*.118);let ct=u.getBoundingClientRect(),Lt=ct.width/ct.height,{camera:N,turntable:De,shadow:Ko}=i;N.aspect=Lt;let Se=!A&&w===5;i.scene.userData.occupant=Se;let Zo=!A&&w===6;if(!Zo&&!A&&g&&g(!1,0,B),Se&&!m&&(m=Ds(De.children[0],r,n(),B,y,L)),!A&&m&&m(Se,F,S,$),A){Ft();let Kt=[3.67,1.589,.884,1.143,1.204][V],fe=[R===4?.975:.5,.405,.184,.152,.074][V],Ue=[R===3?1.35:1.19,.48,.208,.147,.061][V],R0=R===3?1.052:.877;if(!V&&ct.height<480){let b0=Math.min(.29,65/ct.height),Re=.072,G0=R===3?2.24:1.86;Ue=Math.max(Ue,G0/(2*(1-b0-Re))),R0=G0*.5+Math.max(Ue,fe/Lt)*(Re-b0)}N.fov=2*Math.atan(Math.max(Ue,fe/Lt)/Kt)*180/Math.PI,O+=F;let Ee=null;if(R===3){let b0=O,Re=(b0%2.12-.618)*60,G0=Math.floor(b0/2.12)%2?1:-1;Ee={jump:Re<0||Re>Fs?null:{...Us(Re),lead:G0}}}if(A&&(M.root.position.x=0),R===4){let b0=O,Re=(b0%1.337-.318)*60,G0=Math.floor(b0/1.337)%2?1:-1;Ee={dodge:Re>0&&Re<As?Ps(Re,G0):null};let jr=q((Re-4)/22,0,1);M.root.position.x=(jr*jr*(3-2*jr)-.5)*.56*G0}let Qe=D===3?Qr(O):null,Xo=d.active?d.tick(F):null;Xo&&(Ee={fixation:Xo}),Qe&&(pt(Qe),Ee={...Ee,voice:Qe}),G&&(Ee={...Ee,lab:{...G,mood:D<3?[0,-1,1][D]:null,scan:G.scanning?O:null}}),M.update(F,[0,2.35,6.35,5.33,0][R],0,S,Qe?.expression??(Xo?-Xo.interest*.24:[0,-1,1][D]),Qe?.gaze??Xo?.look??[0,.45,-.36][D],Qe?.jaw??G?.jaw??0,0,Ee),De.rotation.y=a,V>=2?(k.set(0,V===4?.002:.003,V===4?-.081:V===3?-.023:-.016),M.head.localToWorld(k)):V===1?(k.set(0,.397,-.024),M.body.localToWorld(k)):k.set(0,R0,0),N.position.copy(k),N.position.z+=Kt*Math.cos(c),N.position.y+=Kt*Math.sin(c),N.lookAt(k)}else if(Se)z.set(js(r),r===1?1.235:r===2?1.012:1.044,.017).applyAxisAngle(I,a),N.position.copy(z),N.position.z+=2.43*Math.cos(c),N.position.y+=2.43*Math.sin(c),N.fov=Math.atan(Math.max(.31,.398/Lt)/2.43)*360/Math.PI,N.lookAt(z);else if(Zo){g??(g=M1(De.children[0],r,b)),x+=F;let Kt=$||f||W("poseHold").getAttribute("aria-pressed")==="true"?-1.204*Math.sin(x*1.28):0,fe=g(!0,Kt,B,!B&&!L),Ue=.494;z.copy(fe);let R0=q((480-ct.height)/234,0,1);z.y+=.029-.021*R0,N.position.copy(z),N.position.y+=Ue*Math.sin(c),N.position.z+=Ue*Math.cos(c),N.lookAt(z),N.fov=Math.atan(Math.max(.234+.051*R0,.274/Lt)/Ue)*360/Math.PI}else if(w===3)N.fov=q(Math.atan(1.228/Lt)*360/Math.PI,62,94),N.position.set(-.071,r===1?1.368:r===2?1.121:1.17,.303),N.rotation.set(-c,-a,0,"YXZ");else if(w){let Kt=$o[r],fe=w===2,Ue=w===1,R0=fe?.636:1.19,Ee=fe?.798:1.768,Qe=fe?1.86:5.491;z.set(fe?-Kt.frontTrack:0,fe?Kt.radius+.056:r===1?.834:.646,fe?Kt.front:Ue?-1.131:1.212).applyAxisAngle(I,a),N.position.copy(z),N.position.z+=Qe*Math.cos(c),N.position.y+=Qe*Math.sin(c),N.fov=Math.atan(Math.max(R0,Ee/Lt)/Qe)*360/Math.PI,N.lookAt(z)}else{let Kt=Math.min(7.15,4.42/Math.max(.001,Math.sin(c)));N.fov=Math.max(31,2*Math.atan((a0[r].length*.5+.84)/(Lt*Kt))*180/Math.PI,2*Math.atan((1.57+Math.sin(c)*1.36)/Kt)*180/Math.PI),N.position.set(0,.78+Math.sin(c)*Kt,Math.cos(c)*Kt),N.lookAt(0,r===1?.88:.74,0)}let Bn=A&&(!!G||V>=1||B);if(i.shell.visible=!Bn,i.sweep.visible=Bn,i.shadow.visible=!Bn||A&&V===0,Bn){let Kt=V===0?5.6:4,fe=Math.tan(Math.PI*N.fov/360)*Kt;i.sweep.quaternion.copy(N.quaternion),i.sweep.position.copy(N.position).addScaledVector(N.getWorldDirection(new Y),Kt),i.sweep.scale.set(fe*Math.max(1,Lt)*1.001,fe*1.001,1)}let[xs,gs,qr]=i.lamps;xs.position.set(...A?[4.6,6.7,6.92]:[6,12,3]),xs.intensity=A?2.32:2.43,gs.position.set(...A?[-5,3,-3]:[-8,6,-4]),gs.intensity=A?2.55:2.03,qr.position.set(...A?[-4,1.8,6.7]:[2,3,-7]),qr.color.setHex(A?16772837:16758446),qr.intensity=A?1.4*(G?.light??1):1.24,N.updateProjectionMatrix(),De.rotation.y=!A&&(w===3||Zo)?0:a,Ko.rotation.set(-Math.PI/2,0,a,"YXZ"),t.setViewport(0,innerHeight-ct.bottom,ct.width,ct.height),t.info.reset(),t.render(i.scene,N),h.capture(t,i,ct,A?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][r])}return{enter:ye,command:Br,draw:Lr,previewWheel(){P(6)},previewCharacter(C){if(A){if(S=!1,C==="lab"||C==="closet"){Ut(!0),C==="closet"&&_t("closet");return}Yt(C==="ascent"),C==="gear"&&(R=1),C==="motion"&&(R=3,O=.914,h.control("KeyL"),h.control("KeyL")),C==="unit"&&(R=0,D=0),C==="radio"&&(D=3),C==="gaze"&&(D=4),V=C==="eyes"?4:C==="gaze"||C==="haesol"||C==="motion"||C==="radio"?3:0,B||(a=Math.PI+(C==="gear"?.667:.193),c=.013),D===4&&(a=Math.PI,c=0),ft()}},get display(){return i?.turntable.children[0]},get inspecting(){return A?M:null},get open(){return!W("showroom").hidden}}}var Mr=3.39,ja=6.98,te=9.6,L0=2226,ro=2441,kr=2486,le={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},t0=t=>t==="station"?"shuttle":"station",oo=(t,e)=>({x:mt(t)-e,z:t,lane:-e}),q0=t=>mt(t.z)-t.x<te?"station":"shuttle",S1=t=>t&&t.index<3,Tr=t=>t.echo.truck.z-t.z,e0=t=>-t.truck.lane;function A1(t){let{index:e,perfect:o,retries:n,faults:s}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:s,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function P1(t,e=!1){let o=t.echo,n=Qt[o.index],s=o.z??n?.start??1942;t.place(s,n?-5.76:-9.6,Math.PI+we(s));let i=s+83;Object.assign(o,{phase:n?"seek":"route",truck:{...oo(i,te),v:12,a:Math.PI+we(i)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:s,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,j1(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function C1(t,e=null){let o=Is(e);t.newRun(),t.stage=7,t.echo={...o||Cs(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,P1(t)}function no(t,e,o=1.85){t.message=e,t.flash=o}function wr(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,P1(t,!0),no(o,e,2.5),A1(t)}function I1(t){let e=t.echo;return z0(e)||e.phase==="done"?null:e.phase==="home"?oo(kr,le[e.both?t0(e.primary):e.primary].lane):e.phase==="bonus"?oo(ro,le[t0(e.primary)].lane):e.phase==="route"?oo(L0,le[q0(t)].lane):e.phase==="return"?oo(t.z+47,e.returnLane):e.phase==="pass"?oo(e.truck.z+11,te+3.84*Qt[e.index].side):oo(e.truck.z-21,e0(e))}function B1(t){let e=t.echo;return z0(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function Da(t){let e=t.echo;if(z0(e))return L1(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&no(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function E2(t){let e=t.echo,o=q(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function L1(t){let e=t.echo;e.phase="done",t.place(So,Wn,Math.PI+we(So)),e.rating=E2(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function Q2(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=te+3.84*Qt[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),nn(t,e.index===3?65:21),no(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...Qt[e.index].line,6),A1(t)}function qa(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=mt(t.z)-t.x<te?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,no(o,e,2.3),t.effect("miss")}function O2(t,e){let o=mt(t.z)-t.x;if(e.phase==="route")t.z>=L0&&(e.primary=q0(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),no(e,le[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=ro)e.both=Math.abs(o-le[t0(e.primary)].lane)<=2.33,e.phase="home",e.both&&(no(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=kr){let n=q(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-mt(t.z),elapsed:0,duration:2*(So-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function q1(t){let e=t.echo,o=e.arrival;if(o.elapsed+=nt,t.sim.run(0,0,!0,!1,t.x-mt(t.z)),e.phase==="parking"){let n=q(o.elapsed/o.duration,0,1),s=1-(1-n)*(1-n),i=o.z0+(So-o.z0)*s,r=D1(s),l=o.lane+(Wn-o.lane)*r,a=(Wn-o.lane)*6*s*(1-s)/(So-o.z0);t.s.set([mt(i)+l,i,Math.PI+we(i)-Math.atan(a),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>ja?L1(t):o.elapsed>Mr&&!o.replied&&(o.replied=!0,t.effect("radio"))}function j1(t){let e=Qt[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function D1(t){return t=q(t,0,1),t*t*(3-2*t)}function zn(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return te;let n=Math.min((o.b-o.a)*.355,62);return te+o.sign*3.84*D1(Math.min(e-o.a,o.b-e)/n)}function Y2(t,e,o,n){let s=e.truck,i=s.z-t.z,r=mt(t.z)-t.x-e0(e),l=e.phase==="return",a=l?Math.max(o.speed+8,t.s[3]+15):o.speed;!l&&i>91&&(a=Math.max(4,o.speed-(i-91)*.34)),l&&i>20&&(a=Math.max(o.speed,t.s[3]+(37-i)*.56)),l&&i<0&&Math.abs(r)<2.36&&(a=Math.min(a,Math.max(0,t.s[3]-(i+10)*1.6))),s.v+=q(a-s.v,-17*n,(l?13:6)*n);let c=s.x,f=s.z,p=s.a;s.z+=s.v*n,s.lane=-zn(e),s.x=mt(s.z)+s.lane;let h=(mt(s.z+.2)-zn(e,s.z+.2)-mt(s.z-.2)+zn(e,s.z-.2))/.4;s.a=Math.PI-Math.atan(h);let u=Math.hypot(s.z-f,s.x-c);s.travel=(s.travel||0)+u,s.steer=u>.012?q(Math.atan(3.469*Gt(p,s.a)/u),-.48,.48):0,r=mt(t.z)-t.x+s.lane;let d=s.z-t.z,m=Math.abs(r);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let g=Math.sign(r)||1;t.s[0]=mt(t.z)+s.lane-g*2.18,t.lane=Es(s.lane-g*3.84),e.contact||Ur(t,4.1)}else if(d<0)s.z=t.z-5.39,s.v=Math.min(s.v,Math.max(0,t.s[3]-.6)),s.x=mt(s.z)+s.lane;else{t.s[1]=s.z-5.39;let g=t.s[3];t.s[3]=Math.min(t.s[3],s.v-.5),e.contact||Ur(t,g-s.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function R1(t,e){let o=t.echo;if(o.cruise=!1,!S1(o))return e;let n=o.truck,s=n.z-t.z,i=Math.abs(mt(t.z)-t.x-te);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(Gt(t.a,Math.PI+we(t.z)))>.42)return e;let r=o.phase==="ready"||o.phase==="seek",l=s>0&&s<83,a=r&&l?n.v+(s-28)*.51:o.phase==="pass"&&i<2.12?n.v+Math.max(0,(s-11)*.66):o.phase==="return"?Qt[o.index].speed+4:1/0;return t.s[3]>a&&t.s[3]>1?(t.s[3]=Math.max(1,a,t.s[3]-24*nt),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function G1(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-nt),e.age+=nt,e.age<=nt&&e.index===0&&!e.retries&&t.say(...Qt[0].line,6),e.age<=nt&&e.continued&&e.index>0&&!e.began&&t.say(...Qt[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(mt(t.z)-t.x)>18||t.z<e.origin-138?e.off+=nt:e.off=0,e.off>5.5)return wr(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!S1(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),O2(t,e);return}let o=Qt[e.index];Y2(t,e,o,nt);let n=Tr(t),s=mt(t.z)-t.x-te;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return wr(t,"신호 이탈  ·  이번 기록부터 다시");let i=Math.abs(s+te-e0(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(Gt(t.a,Math.PI+we(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,j1(e));return}if(e.phase==="pass")return e.readTime+=nt,s*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),s*o.side>2.1&&s*o.side<5.65&&Math.abs(n)<7&&(e.passed+=nt),n<-6.3?e.passed>.21&&s*o.side>1.86?Q2(t):qa(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?qa(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return qa(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-nt),t.z<o.open){e.lean&&Math.abs(te-e0(e))>3.2&&i&&(e.tracking+=nt,e.tracking>=1.325&&!e.cached&&(e.cached=.86,nn(t,14),t.effect("pickup"),no(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),i?e.hold=Math.min(1,e.hold+nt/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-nt*.78),e.hold===1?(e.openTime+=nt,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&Da(t)):e.hold<.63&&(e.phase="seek")}var Ra={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},K2=Object.fromEntries(Object.entries(Ra).map(([t,e])=>[t,Qs(e[1][1],ja-Mr-.16)])),Ga=t=>t.both?"dual":t.primary;function V1(t){if(!t.arrival.replied)return null;let e=Os(K2[Ga(t)],t.arrival.elapsed-Mr);return e.drive?e:null}var Va=t=>document.getElementById(t),H1=(t,e,o)=>{let n=q((t-e)/(o-e),0,1);return n*n*(3-2*n)},Ha=Math.max(.048,Js(Ye.x,Ye.z));function Z2(t){let e=t.echo,o=!!t.grove?.film,n=o||t.stage===7&&z0(e);if(document.body.classList.toggle("last-call",n),Va("callStrip").hidden=!n,!n)return;let s=o?[t.radio?.who==="byeol"?"윤별  ·  02:19":"윤해솔  ·  02:19",t.radio?.line||""]:e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:Ra[Ga(e)][e.arrival.replied?1:0];for(let[i,r]of["callWho","callWords"].entries())Va(r).textContent!==s[i]&&(Va(r).textContent=s[i])}function X2(t,e,o){let n=e.echo,s=n.arrival.elapsed,{ease:i,end:r,active:l,pitch:a,yaw:c,lean:f}=Xi(s),p=n.both?.98:n.primary==="shuttle"?.42:.6,h=.65-.98*i+.54*r;t.root.visible=!0,t.root.position.set(Ye.x,Ha,Ye.z),t.root.rotation.y=-Math.PI-.24,t.update(o,0,0,e.helmet!==!1,(-.45+(p+.45)*i)*(1-.36*r),h,0,0,{voice:V1(n)});let{body:u,head:d,sides:m}=t;u.rotation.set(.012*Math.sin(s*2.65),-.212+.251*i,-.016),d.rotation.set(a,c,f),t.listen(e.helmet!==!1,l),m[0].elbow.rotation.x=.255+.172*l}function J2(t,e,o){let n=e.echo,s=n.arrival,i=t.aspect,r=i<.99;if(n.phase==="parking"){let u=o?H1(s.elapsed/s.duration,.01,.97):.5,d=r?1.36:1;t.position.set(e.x+(2.52+2.84*u)*d,2.41+u*1.84,e.z-(6.2+1.87*u)*d),t.lookAt(e.x,.91+u*1.82,e.z+1.16+u*4.09),t.fov=r?63:51;return}let l=s.elapsed,a=o?H1(l,0,6.42):.5,c=1.59-.416*a,f=.772-.413*a;t.position.set(Ye.x-c*Math.sin(f),1.673+Ha+.052*(1-a),Ye.z+c*Math.cos(f));let p=Ye.x+(r?.018:.173)*(1-.57*a);t.lookAt(p,1.429+Ha+.12*a,Ye.z-.044);let h=(.475-.179*a)*(r?1.52:1);t.fov=360/Math.PI*Math.atan(h/c)}var At={x:137,z:2462,finish:269},We=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:At.x+14+12*e,z:At.z+To*t,lane:t,jump:t===null})),_a=7.06;function Na(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:At.finish+7,z:At.z+2.7,a:Math.PI/2},t.s.set([At.x,At.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function _1(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function N1(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function W1(t){let e=t.paper;if(e.phase==="ready")return N1(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return Na(t);if(e.phase==="sent")return F1(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function F1(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===We.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function U1(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),s=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&N1(t),o.phase==="choice"&&s&&(o.choice=n),o.phase!=="run")return{};s&&(o.target=q(o.target+n,-1,1));let i=We[o.index],r=e.gas<0,l=i?.x-t.x,a=!!(e.boost||e.brake);a&&!o.held&&(o.queued=10),o.held=a;let c=r?3.86:6.35,f=Math.max(3.86,t.s[3])*.5;o.queued>0&&i?.jump&&l>f&&l<=_a+.26&&(o.queued=60);let p=!1,h=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!i?.jump||l<=f||l>_a+.26)&&(p=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let u=At.z+o.target*To-t.z;Math.abs(u)>.9&&(h=Math.sign(u))}}return o.queued>0&&o.queued--,{gas:c/6.35,brake:!0,guided:!0,dodge:h,boost:p}}function E1(t){let e=t.paper;if(e.blink>0&&(e.blink-=nt),e.phase==="sent"){let n=e.elapsed;e.elapsed+=nt,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&F1(t);return}if(e.phase!=="run")return;t.time+=nt;let o=We[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),s=t.jump?.height||0,i=o.jump?s>=.105:n<=.81,r=i&&(o.jump?s>.37:n<.18);i?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),r&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<At.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function Q1(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function O1(t,e){let o=t.paper,n=r=>({code:"KeyE",msg:e?r:"E　"+r});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let s=We[o.index];if(!s)return null;if(s.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let r=s.x-t.x<=_a;return{code:r?e?"KeyE":"ShiftLeft":void 0,msg:r?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:r}}let i=s.lane-o.target;return i?{code:i<0?"KeyA":"KeyD",msg:(i<0?"← 왼쪽":"오른쪽 →")+(Math.abs(i)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function $2(){let t=new at,e=[],o=[];function n(s,i,r,l){e.push(...s,...i,...r);for(let a=0;a<3;a++)o.push(...l)}for(let s of[-1,1]){let i=[.72,.043,0],r=[-.46,-.164,0],l=[-.43,.033,s*.12],a=[-.571,.144,s*.609],c=[-.26,.147,s*.458],f=[-.59,.208,s*.59];n(i,r,l,[.08,.35,.69]),n(i,l,a,s<0?[.92,1,1]:[.53,.93,1]),n(c,a,f,[.115,.61,.84]),n(i,[-.45,.035,s*.154],[-.44,.051,s*.204],[.21,.61,.82]),n(i,[.1,.057,s*.109],[.145,.078,s*.239],[.25,.88,1])}return t.setAttribute("position",new E(e,3)),t.setAttribute("color",new E(o,3)),t}function tf(){let t={state:{value:new pe},path:{value:new pe}},e=new Rt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:En,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${At.x}.,${At.z}.);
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
    }`}),o=new Q(new ht(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(At.x+65,.047,At.z),o}function ef(t){let e=new J,o=new Ge($2(),new rt({vertexColors:!0,side:tt}),34),n=new Ge(new ho(.874,.028,5,34),new rt,12),s=new Ge(new ve,new rt,26),i=tf(),r=new po,l=new zt(7796479),a=new zt(16761420),c=new zt(12253695),f=new zt(7641276),p=[o,n,s];for(let u of p)u.frustumCulled=!1;e.add(...p,i),t.add(e);function h(u,d,m,g,x,b,y,v,w=0,T=0,z=0){let k=u.count++;r.position.set(m,g,x),r.scale.set(b,y,v),r.rotation.set(w,T,z,"YXZ"),r.updateMatrix(),u.setMatrixAt(k,r.matrix),u.setColorAt(k,d)}return(u,d,m)=>{if(e.visible=u.stage===8,!e.visible)return;let g=u.paper,x=We[g.index],b=i.material.uniforms;m||(d=0),b.state.value.set((x?.x||At.x)-At.x,d,+!!x,+!!x?.jump),b.path.value.set((x?.lane||0)*To,u.x,0,0),i.visible=g.phase!=="sent"&&g.phase!=="choice";for(let y of p)y.count=0;for(let y=g.index;y<Math.min(g.index+3,We.length);y++){let v=We[y],w=y===g.index,T=w?1:.67,z=1.15+.1*Math.sin(2.66*d+y);if(v.jump){for(let k of[-1,1])h(s,a,v.x,.47,At.z+k*2.68,.085,.94,.085),h(s,c,v.x,.925,At.z+k*2.68,.134,.08,.134);h(s,a,v.x,.185,At.z,.039,.032,5.34);for(let k of[-1,0,1])h(o,w?a:f,v.x,1.45+.11*Math.sin(3*d+k),At.z+k*To,.62,.62,.62,.123*k,2.44,.153)}else h(n,w?l:f,v.x,1.118,v.z,T,T,T,0,Math.PI/2),h(o,w?c:f,v.x,z,v.z,T*.91,T*.91,T*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(g.blink>0&&m&&g.mask&1<<g.index-1){let y=.74-g.blink,v=We[g.index-1];for(let w=0;w<14;w++){let T=w*2.39,z=(1-y/.74)*(.08+.035*(w%3)),k=v.x+y*(u.s[3]*.91+Math.cos(T)*2.6),I=.96+y*(2.74+Math.sin(T*1.57)*1.86)-4.905*y*y,P=(v.jump?u.z:v.z)+Math.sin(T)*(.49+y*2.72);h(o,w%3===1?a:c,k,Math.max(.06,I),P,z,z,z,y*6.15+T,y*4.5+T,T)}}if(g.phase==="run"||g.phase==="ready"){for(let y of[-1,1])h(s,l,At.finish,1.7,At.z+y*2.74,.092,3.4,.092);h(s,c,At.finish,3.38,At.z,.093,.084,5.56)}else if(g.phase!=="miss"){let y=g.phase==="sent"?g.elapsed:0;for(let v=0;v<g.hits;v++){let w=v*.876+d*.349,T=Math.max(0,y-v*.092),z=Math.sin(w)*(1.7+.15*v)-T*3.39,k=.52*Math.cos(w*1.84)+T*1.59,I=Math.cos(w)*(1.8+.104*v)+g.choice*T*.72,P=v===0?.664:.315;h(o,v%3===0?a:c,u.x+z,2.7+k,u.z+I,P,P,P,.21*Math.sin(w),T>0?Math.PI+.11*g.choice:w+Math.PI*.5,-.214)}}for(let y of p)y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}}function of(t,e,o,n){let s=e.paper;if(s.phase==="choice"||s.phase==="sent"||s.phase==="miss"){let l=n?q(s.elapsed*.184,0,1):0,a=o?4.35:3.515;t.position.set(e.x+a,1.47+l*.61,e.z+a*(.55-.32*l)),t.lookAt(e.x-1.5*l,1.462+1.92*l,e.z+.275*l*s.choice);return}let i=n?(e.jump?.height||0)*.34:0,r=e.z-At.z;t.position.set(e.x-(o?6.16:4.94),3.19+i,At.z+r*.485),t.lookAt(e.x+3.54,1.01+i,At.z+r*.206)}var j0=7041416,Uo=11846367,re=1119270,nf=1250596,Y1=1586256,Fo=7355076,zr=12024319,K1=13945831,Wa=5765887;function Ua(t,e){let o=[];function n(s,i,r,l,a,c,f,p=0,h=0,u=0,d){let m=d||new ve;m.scale(a,c,f),m.rotateX(p),m.rotateY(h),m.rotateZ(u),m.translate(i,r,l);let g=m,x=new zt(s),b=g.attributes.position.count,y=new Float32Array(b*3);for(let v=0;v<b;v++)x.toArray(y,v*3);g.setAttribute("color",new qt(y,3)),o.push(g)}return n.round=(s,i,r,l,a,c,f,p=.062)=>n(s,i,r,l,1,1,1,0,0,0,Rs(a,c,f,p)),n.finish=()=>{let s=Gs(o),i=new Q(s,e);t.add(i);for(let r of o)r.dispose();return o.length=0,i},n}function Fa(t,e,o,n,s,i,r,l=0){let a=new Q(new ht(s,i),new rt({map:r}));a.position.set(e,o,n),a.rotation.y=l,t.add(a)}function Z1(t=!1){return Nt(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let s=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+s,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+s,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+s,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function rf(t){let e=new J,o=Ua(e,t),n=(s,i,r,l)=>o(l,s,0,0,1,1,1,0,0,Math.PI/2,new se(r,r,i,32));n(0,.312,.427,nf),n(.158,.012,.338,3224392),n(.166,.025,.293,Uo),n(.18,.01,.23,re),n(.196,.025,.139,j0),n(.215,.015,.076,zr);for(let s=0;s<8;s++){let i=s*Math.PI/4;o(Uo,.188,.205*Math.cos(i),.205*Math.sin(i),.03,.164,.064,i),o(re,.223,.104*Math.cos(i),.104*Math.sin(i),.014,.034,.031,i)}return o.finish(),e}function X1(t){let e=new J;t.add(e);let o=new Vn({vertexColors:!0,metalness:.3,roughness:.49}),n=new rt({vertexColors:!0}),s=Ua(e,o),i=Ua(e,n);s(re,0,.49,0,1.86,.29,5.25),s.round(Fo,0,.948,-1.74,2.095,.836,1.99,.145),s.round(j0,0,.546,-2.669,2.12,.268,.216),s(re,0,.885,-2.74,1.48,.215,.038),s.round(Y1,0,1.667,-1.547,1.991,.968,1.493),s(Y1,0,1.67,-2.36,1.897,.956,.082,.391),s(re,0,1.244,-2.582,1.928,.109,.108,.391),s.round(Fo,0,2.18,-1.473,2.088,.18,1.613,.077),s.round(K1,0,2.299,-1.11,1.26,.136,.675),i(Wa,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)s(j0,m*.16,.86,-2.766,.022,.123,.042);s.round(re,0,.872,1,2.148,.26,3.464),s.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),s.round(Fo,0,2.332,.995,2.154,.19,3.414),s(re,0,2.43,1,1.81,.05,2.83),i(zr,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let g=-.315+m*.219;s(j0,0,2.465,g,1.617,.052,.036)}for(let m of[-1,1]){s(Fo,m*1.004,1.683,-.879,.085,1,.188),s(Fo,m*.96,1.707,-2.345,.085,.961,.101,.391),s(Fo,m*1.011,1.242,-1.558,.089,.094,1.662),s(re,m*1.049,1.149,-1.225,.04,.065,.22),s(re,m*1.09,1.63,-2.012,.22,.062,.063),s.round(re,m*1.201,1.65,-2.01,.094,.32,.155,.039),s(Uo,m*1.198,1.665,-1.936,.08,.235,.016),i(13236223,m*.795,1.039,-2.716,.36,.142,.062),i(Wa,m*.53,1.061,-2.748,.25,.053,.027),s(j0,m*1.058,.501,-.037,.086,.207,2.128);for(let g=0;g<4;g++){let x=-.277+g*.825;s.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),s(re,m*1.111,1.62,x,.042,.842,.607);for(let b=0;b<4;b++)s(8744620,m*1.129,1.339+b*.18,x,.049,.118,.482),i(b===3?zr:Wa,m*1.154,1.335+b*.18,x-.018,.008,.044,.395);s(j0,m*1.124,1.624,x+.336,.099,1.206,.069)}s(K1,m*1.083,2.26,.993,.065,.083,3.416),s(re,m*.886,1.636,2.667,.26,1.156,.072),i(16724303,m*.895,1.708,2.718,.096,.912,.045),s(j0,m*.694,1.577,2.7,.061,1.17,.07);for(let g=0;g<3;g++)s(Uo,m*.714,1.125+g*.464,2.744,.102,.075,.033);for(let g=0;g<6;g++)i(16731509,m*(.48+g*.087),.801,2.757,.062,.097,.044);for(let g of[-1.755,1.714])for(let x=0;x<9;x++){let b=-.445+1.135*(x/8);s(re,m*1.008,.43+.497*Math.cos(b),g+.51*Math.sin(b),.221,.085,.092,b)}}s.round(re,0,.577,2.718,2.16,.252,.181),s(Uo,0,.541,2.815,1.975,.074,.021),s(re,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)s(j0,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)s(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])s(re,m*.853,2.492,2.36,.138,.127,.141),s(Uo,m*.853,2.723,2.36,.034,.418,.034),i(zr,m*.853,2.926,2.36,.054,.066,.054);s.finish(),i.finish();let r=Z1(!0);for(let m of[-1,1])Fa(e,m*1.166,1.623,.554,1.113,.371,r,m*Math.PI*.5);Fa(e,0,1.772,2.749,1.186,.396,Z1());let l=Nt(512,128,(m,g,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,g,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});Fa(e,0,.761,2.821,.628,.157,l);let a=[],c=rf(o);for(let m of[-1,1])for(let g of[-1.755,1.714]){let x=new J,b=c.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,g),x.add(b),a.push({w:b,sign:m,wrapper:x,front:g<0}),e.add(x)}let f=new qn({map:Po(),color:12545535,opacity:.7,blending:Gn,depthWrite:!1}),p=new jn(f);p.scale.set(4,2.05,1),p.position.set(0,2.37,2.79),e.add(p);let h=new Q(new ht(4.55,9.45),new rt({map:Po(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,e.add(h);let u=new rt({color:7666943}),d=new Q(new ve(1.158,.097,.078),u);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,g,x,b){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:y,sign:v,wrapper:w,front:T}of a)y.rotation.x=-v*(m.travel??m.z)/.425,T&&(w.rotation.y=(v===1?0:Math.PI)-(m.steer||0));u.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),f.color.copy(u.color),f.opacity=b?.58+Math.sin(g*8)*.27:.62,d.scale.x=.87+(b?.13*Math.sin(g*4):0)}}}var Ea=6352383,J1=15249919,af=16761686,tc=13303634,Oa=new ht;function Qa(t,e,o,n,s,i,r){let l=new Q(Oa,new rt({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return l.rotation.x=-Math.PI/2,l.position.set(n,.088,s),l.scale.set(i,r,1),t.add(l),l}function Sn(t,e,o,n,s,i,r,l){let a=new Q(new ve(i,r,l),e);return a.position.set(o,n,s),t.add(a),a}function sf(){return Nt(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[s,i]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(s,"rgba(255,255,255,"+i+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let s=0;s<10;s++){let i=s*102+35;t.fillStyle="#ffffffec",t.fillRect(3,i-32,9,86),t.fillRect(244,i-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,i+35),t.lineTo(128,i-12),t.lineTo(197,i+35),t.stroke()}})}function $1(t,e,o,n){let s=le[o],i=o==="station"?Ea:af,r=new J;r.position.set(mt(e)-s.lane,0,e),r.rotation.y=-Math.PI-we(e),t.add(r);let l=new Vn({color:2434115,metalness:.4,roughness:.36}),a=new rt({color:i}),c=Qa(r,n,i,0,7.6,3.43,16.7);for(let u of[-1,1])Sn(r,l,1.82*u,2.25,0,.168,4.53,.181),Sn(r,a,1.82*u,2.25,.099,.096,4.34,.033),Sn(r,a,1.37*u,3.51,.123,.8,.077,.043);Sn(r,l,0,4.26,0,3.81,1.34,.19),Sn(r,a,0,.12,0,3.712,.032,.27);let f=Nt(768,256,(u,d,m)=>{u.fillStyle="#131731",u.fillRect(0,0,d,m),u.fillStyle=o==="station"?"#5aecff":"#ffc951",u.fillRect(0,0,d,14),u.fillRect(0,m-14,d,14),u.font="800 48px Pretendard, sans-serif",u.textAlign="center",u.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),u.font="900 126px Pretendard, sans-serif",u.fillStyle="#fff",u.fillText(s.name,384,207)}),p=new Q(Oa,new rt({map:f}));p.scale.set(3.67,1.23,1),p.position.set(0,4.26,.119),r.add(p);let h=new jn(new qn({map:Po(),color:i,transparent:!0,opacity:.69,depthWrite:!1,blending:Gn}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),r.add(h),{group:r,show(u,d){r.visible=u,c.material.opacity=d?.89:.36,h.visible=d,a.color.set(i).multiplyScalar(d?1:.43)}}}function cf(t){let e=new J;t.add(e);let o=Nt(256,192,(s,i,r)=>{s.fillStyle="#18223b",s.beginPath(),s.roundRect(5,5,246,182,24),s.fill(),s.strokeStyle="#fff",s.lineWidth=7,s.stroke(),s.lineWidth=22,s.lineJoin="round";for(let l of[40,118])s.beginPath(),s.moveTo(l,36),s.lineTo(l+69,96),s.lineTo(l,156),s.stroke()}),n=new Q(Oa,new rt({color:tc,map:o,transparent:!0,depthWrite:!1,side:tt}));return e.add(n),n.position.set(0,2.984,1.81),(s,i,r)=>{e.visible=i,i&&(n.scale.set(s*1.6,1.2,1),n.position.x=s*(.78+r*.112))}}function lf(t){let e=new J;t.add(e);let o=X1(e),n=cf(o.root),s=sf(),i=Qa(e,s,Ea,0,0,3.34,39.2);i.rotation.order="YXZ";let r=Qa(e,Po(),J1,0,0,6.71,7.32),l={};for(let c of Object.keys(le))l[c]=[$1(e,L0,c,s),$1(e,ro,c,s)];let a;return(c,f,p,h)=>{let u=c.echo;if(e.visible=c.stage===7,!e.visible)return;let d=u.index<3,m=u.truck,g=u.phase==="return";if(o.root.visible=d,i.visible=d&&!g,r.visible=d,d){o.update(h||m,f,u.phase,p);let x=u.phase==="pass",b=Qt[u.index].side,y=x?tc:u.phase==="ready"?15925106:u.cached?J1:Ea,v=p?Math.sin(6*f):.43;n(b,x,v);let w=m.z-(x?9:31.6),T=x?te+3.84*b:e0(u);i.position.set(mt(w)-T,.086,w),i.rotation.y=-Math.PI-we(w),i.scale.y=x?36:39.2,i.material.color.set(y),i.material.opacity=.69+.105*v,r.position.set(m.x,.091,m.z-2.2),r.material.color.set(y),r.material.opacity=.8+.17*v}a=u.primary??q0(c);for(let x of Object.keys(le))l[x][0].show(!d&&Math.abs(c.z-L0)<405&&c.z<L0+13,x===a),l[x][1].show(u.perfect>=2&&!!u.primary&&x===t0(u.primary)&&c.z<ro+13,!0)}}var An=16766810,ec=8059647;function ff(){let t=new J,e=3941177,o=It(16769712),n=2049627,s=16759875;function i(r,l,a,c,f,p,h,u,d="#ffc641",m="#24172c"){let g=new rt({map:Ns(r,l,d,m),side:tt});it(t,new ht(p,h),g,a,c,f).rotation.y=u}j(t,267.36,2.33,305.33,11.89,4.64,.43,n),j(t,267.38,1.83,305.58,11.5,2.82,.069,e),j(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),j(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let r=0;r<6;r++){let l=261.78+r*2.25;if(j(t,l,1.876,305.727,.127,3.04,.16,n),r<5){let a=Nt(256,326,(c,f,p)=>{c.fillStyle="#fff0cb",c.fillRect(0,0,f,p),c.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][r],c.fillRect(12,12,f-24,p-81),c.fillStyle="#ffe7b5",c.beginPath(),c.arc(76+r*14,86,45,0,7),c.fill();for(let h=0;h<3;h++){c.fillStyle=["#784464","#34556b","#162f4a"][h],c.beginPath(),c.moveTo(12,258);for(let u=12;u<f-11;u++)c.lineTo(u,154+h*40+Math.sin(u*.035+r+h)*19);c.lineTo(f-12,258),c.fill()}c.font="bold 17px Arial",c.fillStyle="#3f4251",c.fillText("SEOUL    —    CUT  0"+(r+1),18,298)});it(t,new ht(1.223,1.61),new rt({map:a}),l+1.12,1.84,305.793)}}j(t,267.45,3.81,305.714,11.63,1.21,.416,e),i("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),j(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),i("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),j(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let r=0;r<44;r++){let l=261.663+r*.266;j(t,l,3.099,306.108,.267,.043,.91,r%2?15851971:s).rotation.x=.138,j(t,l,3.01,306.56,.267,.15,.054,r%2?15851971:s)}for(let r=0;r<4;r++)j(t,262.6+r*3.05,2.98,306.02,1.47,.07,.132,o),Un(t,262.6+r*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[r,l]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let a=l%2<.6?.6:.42;it(t,new se(.31,.233,a,10),new dt({color:10245699}),r,a/2,l);for(let c=0;c<8;c++){let f=c*2.4;et(t,r+Math.cos(f)*.19,a+.16,l+Math.sin(f)*.19,.142,.341,.115,[2249305,4494689,9149793][c%3]).rotation.z=Math.sin(f)*.82}}for(let r=0;r<8;r++){let l=313+r*3.42,a=4.601+Math.sin(r*.64)*.56;yt(t,[256.11,a,l],[263.33,a-.369,l+.7],.013,2629937);for(let c=0;c<4;c++){let f=257.6+c*1.413;et(t,f,a-.17-c*.074,l+.134+c*.144,.092,.139,.092,o),c===2&&Un(t,f,a-.17-c*.074,l+.134+c*.144,.8,.75,16761180,.87)}}return j(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),j(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),j(t,260.744,.651,339.015,.271,.711,.736,13809281),j(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),lt(t),t}function pf(){return Nt(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,s,i]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,s,i,0,Math.PI*2),t.fill()})}function uf(t){let e=m1(t),o=ff();t.add(o);let n=new J,s=new J,i=It(An),r=It(16773819);for(let d of[-1,1])j(s,0,2.802+d*.49,0,.213,1.432,.183,i,.038).rotation.z=d*.805,j(s,-.838,2.802+d*.49,0,.127,1.432,.139,r,.037).rotation.z=d*.805;Un(s,0,2.76,.11,3.4,3.35,An,.42),n.add(s);let l=new rt({color:An,transparent:!0,opacity:.85,depthWrite:!1,side:tt}),a=new Ge(new ve(1,1,1),l,64);a.frustumCulled=!1,n.add(a);let c=new rt({map:pf(),transparent:!0,depthWrite:!1}),f=new Ge(new ht(.315,.34),c,40);f.frustumCulled=!1,n.add(f);let p=new po,h=[{x:265,z:310.453},...Ae],u=0;for(let d=1;d<h.length;d++){let m=h[d-1],g=h[d],x=Math.ceil(Math.hypot(g.x-m.x,g.z-m.z)/1.059);for(let b=0;b<x;b++){let y=b/x;p.position.set(m.x+(g.x-m.x)*y+(b%2?.16:-.16),.082,m.z+(g.z-m.z)*y),p.rotation.set(-Math.PI/2,-Math.atan2(g.x-m.x,m.z-g.z)+.15*(d%3-1),0,"YXZ"),p.updateMatrix(),f.setMatrixAt(u++,p.matrix)}}return f.count=u,t.add(n),(d,m,g)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,g),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let b=Me(x),y=x.next;if(f.visible=x.phase==="trail"||x.phase==="comfort",a.visible=b,s.visible=b&&!!y&&y.enter-x.u<101&&y.u>x.u,!b)return;let v=oe[x.leg];if(s.visible){let T=v.sample(y.enter);s.position.set(y.x,.142*Math.sin(m*3),y.z),s.rotation.y=-T.a+(y.direction<0?Math.PI:0),i.color.set(x.locked?ec:An)}l.color.set(x.locked?ec:An);let w=0;for(let T=Math.max(x.u+2,0)+m*2.46%3.6;T<Math.min(v.length,x.u+92);T+=3.6){let z=v.sample(T);p.position.set(z.x,.116,z.z),p.rotation.set(0,-z.a,0,"YXZ"),p.scale.set(.179,.026,1.852),p.updateMatrix(),a.setMatrixAt(w++,p.matrix)}a.count=w,a.instanceMatrix.needsUpdate=!0}}var hf=Pe(0,0);function df(t){t.save(),t.translate(...hf),t.rotate(-bo),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,s]of zs)t.fillRect(e-n/2,o-s/2,n,s);t.fillStyle="#b4becb";for(let e of _n)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-i0,0),t.lineTo(-f0,0),t.lineTo(-f0-T0*ue,T0),t.lineTo(f0-T0*ue,T0),t.lineTo(f0,0),t.lineTo(i0,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-i0,0),t.lineTo(i0,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,s]of Mo)t.fillRect(e-o*ue-n/2,o-s/2,n,s);t.fillStyle="#75a785";for(let[e,o]of wo)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*ue,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(l0,c0,vo,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function mf(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=yo(t,e),s=Math.min(1,(34-Math.abs(o+Math.max(0,n)*ue))/20,(n+28)/16);return s<=0||n>T0?null:{zoom:1.45+5.45*s*s*(3-2*s),draw:df}}function oc(t){let e=[],o=[],n=[],{sin:s,cos:i,PI:r}=Math;for(let[c,f]of wo)for(let p of[-1,1]){let d=function(b,y,v,w,T){e.push(h+b,y,f+v),o.push(w[0]*T,w[1]*T,w[2]*T)},h=c*p,u=(h+32)*3.443+f*8.573,m=e.length/3,g=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let b=0;b<g.length;b++){let[y,v,w]=g[b];for(let T=0;T<22;T++){let z=r*T/11,k=m+b*22+T,I=m+b*22+(T+1)%22;d(v*i(z),y,v*s(z),[.54,.402,.248],w*(.567+.294*i(z+1.633)+.119*s(19*z))),b&&n.push(k-22,I-22,I,k-22,I,k)}}let x=.89+K(u)*.34;for(let b=0;b<31;b++){let y=b*2.3994+u,v=K(u+5*b),w=b%5/4,T=(.23+.485*w)*(.814+v*.39),z=x*(1.041-.426*w+.29*v),k=.516*w,I=[.026+v*.068,.089+.137*v,.045+v*.043],P=(.074+.079*K(31.6*b))*(1-.27*w),A=K(u+64.7*b)-.5;m=e.length/3;for(let M=0;M<=9;M++){let S=M/9,B=y+A*S*.64,L=Math.max(0,s((S-.22)*r/.78)),R=.58+z*(1-(1-S)**1.93)-k*S**3,D=.028+T*S**1.37,O=.006+P*L**.704;for(let V=-1;V<=1;V++){let H=O*V,G=R+(V===0?.21*O:H*A)+.104*O*i(3*S+y+V),U=e.length/3;d(D*i(B)+H*s(B),G,D*s(B)-H*i(B),I,(.46+S*.75)*(1.23+V*.32+.125*s(y))),M&&V>-1&&n.push(U-4,U-3,U,U,U-1,U-4)}}}}let l=new at;l.setAttribute("position",new E(e,3)),l.setAttribute("color",new E(o,3)),l.setIndex(n);let a=new Q(l,new rt({vertexColors:!0,side:tt}));a.name="Mezzanine • planters",t.add(a)}var xf=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,gf=`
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
   v.x+=v.z*${ue.toFixed(6)};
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
`;function nc(t,e){let o=[],n=[],s=[];function i(p,h,u,d){let m=n.length;for(let[g,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let b=0;b<3;b++)o.push(p[b]+h[b]*g+u[b]*x);n.push(d)}s.push(m,m+1,m+2,m+2,m+3,m)}i([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),i([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let p of[-1,1])i([p*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),i([p*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),i([p*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let r=new at;r.setAttribute("position",new E(o,3)),r.setAttribute("surface",new E(n,1)),r.setIndex(s);let[l,a]=Pe(0,0),c=new Rt({uniforms:{night:zo,clockTime:e,axis:{value:new pe(l,a,Math.sin(k0),Math.cos(k0))}},side:tt,vertexShader:xf,fragmentShader:Be+gf+ke}),f=new Q(r,c);f.name="Mezzanine • roof lights and galleries",t.add(f)}function*bf(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function s(a,c,f,p,h,u=2){t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(a,c),t.lineTo(f,p),t.stroke()}function i(a,c,f,p,h=n,u=700){t.font=u+" "+p+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=h,t.fillText(a,c,f)}function r(a,c,f,p){t.fillStyle=p,t.beginPath(),t.arc(a,c,f,0,Math.PI*2),t.fill()}i("440",138,41,52,o,850),i("테헤란로",286,40,38),s(405,19,405,60,e),yield"street number",i("유 리 홀",547,41,48),i("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let a=0;a<2;a++){let c=a*512;s(c+18,92,c+494,92,o,4),i(a?"EAST":"WEST",c+103,147,46),i(a?"동관":"서관",c+232,147,39,e),s(c+314,127,c+314,167,"#82a2ac"),i(a?"02":"01",c+399,147,55,o)}yield"lift panels";let l=t.createLinearGradient(0,210,621,503);l.addColorStop(0,"#0a2230"),l.addColorStop(.67,"#165469"),l.addColorStop(1,"#287f86"),t.fillStyle=l,t.fillRect(0,204,640,308);for(let a=0;a<32;a++)t.beginPath(),t.moveTo(213,213+a*4),t.bezierCurveTo(392,360+a*4,441,246+a*7,632,215+a*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=a%6===0?2:1,t.stroke();yield"waves",i("유리홀",131,288,62,n,800),i("MIDNIGHT     LINE",130,339,17,o),s(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((a,c)=>{let f=90+225*c;r(f,406,13,n),r(f,406,6,"#142a37"),i(a,f,451,29)}),r(414,406,15,o),r(414,406,8,"#142a37"),i("440",414,373,25,o);for(let a=0;a<2;a++){yield a?"east sign":"line diagram";let c=741+a*192;s(c-74,224,c+74,224,e,5),i(a?"1F":"440",c,280,a?79:73,o,800),i(a?"유리홀":"테헤란로",c,349,33,n),i(a?"GLASS HALL":"TEHERAN-RO",c,386,20,e),s(c-73,413,c+73,413,"#36535c");let f=a?-1:1;s(c-30,456,c+30,456,n,5);for(let p of[-1,1])s(c+10*f,456+p*20,c+30*f,456,n,5)}}function*rc(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*bf(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let s=new fo(n);s.colorSpace=Oe,s.anisotropy=4,o.initTexture(s),yield"atlas";let i=new rt({map:s});function r(l,a){let c=[],f=[],p=[];function h(m,g,x,b,y,v,w,T,z,k=!1){let I=c.length/3;for(let[P,A]of[[0,0],[1,0],[1,1],[0,1]])c.push(m+(P-.5)*b*(k?1:-1),g+(A-.5)*y,x),f.push((v+2+P*(T-4))/1024,1-(w+2+(1-A)*(z-4))/512);p.push(I,I+1,I+2,I,I+2,I+3)}a(h);let u=new at;u.setAttribute("position",new E(c,3)),u.setAttribute("uv",new E(f,2)),u.setIndex(p);let d=new Q(u,i);d.name="440 • hall lettering",l.add(d)}r(t,l=>{l(0,3.98,-.302,5.6,.364,0,0,1024,80),l(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let a of[-1,1])l(4.57*a,1.702,-.236,1.11,1.89,a>0?650:842,206,182,301),l(4.57*a,1.702,-.113,1.11,1.89,a>0?842:650,206,182,301,!0)}),r(e,l=>{l(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let a of[-1,1])l(a*7.31,3.029,27.031,2.03,.453,a<0?0:512,81,512,121)})}var Ya=t=>t.toFixed(3),yf=`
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
  warped.x+=warped.y*${ue.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${Mo.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(Ya).join(",")+")));").join(`
`)}
    float pot=80.;
    ${wo.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+Ya(t)+","+Ya(e)+")));").join(`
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
`;function ac(t,e,o){let[n,s]=Pe(0,0),i={night:zo,weather:Nn,clockTime:o,axis:{value:new pe(n,s,Math.sin(k0),Math.cos(k0))},tank:{value:new Y(l0,c0,vo)}};for(let[r,l,a,c,f]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let p=new Rt({uniforms:i,vertexShader:En,fragmentShader:Be+yf+ke,defines:r===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new Q(new ht(l,a),p);h.rotation.x=-Math.PI/2,h.position.set(c,.019,f),h.name=r===e?"Court • light guides":"Atrium • inlaid floor",r.add(h)}}function sc(t,e,o){let n=[],s=[],i=[],r=[],l=[];function a(d,m,g,x,b,y){n.push(d,m,g),s.push(...x),l.push(b),r.push(y)}function c(d,m,g,x,b,y,v){let T=l.length,z=K(v*73.935),k=z>.69?[.42,.38,.28]:z>.34?[.13,.304,.318]:[.263,.433,.441];for(let I=0;I<4;I++){let P=[.91,1,.61,.12][I];for(let A=0;A<8;A++){let M=A*2*Math.PI/8+.22*I+v,S=.77+.38*K(v*188.1+A*3.1+I*.41);a(d+P*S*x*Math.cos(M),m+b*(I*.316+.18*(S-.8)),g+P*S*y*Math.sin(M),k,(.47+I*.249)*S,0);let B=T+8*I+A,L=T+8*I+(A+1)%8;I&&i.push(B-8,B,L,L,L-8,B-8),I===3&&A>1&&i.push(T+24,B,B-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,g=1.83*Math.sqrt(d/101),x=.066+.104*K(177+d*85);c(g*Math.cos(m),.419,g*Math.sin(m),x,.026+.047*K(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,g=.14*K(d*71.44),x=(.142+.169*K(d*313))*(1-d*.029);c(g*Math.cos(m),.441+d*.061,g*Math.sin(m),x,.165+.43*K(d*57),x*.88,17.2+d)}function f(d,m,g,x,b,y,v){let w=Math.cos(x),T=Math.sin(x),z=l.length,k=v>.88?[.813,.404,.241]:v>.61?[.42,.69,.257]:[.052,.471,.314];for(let I=0;I<=6;I++){let P=I/6,A=P*P*y+.016*Math.sin(P*6.38),M=.008+.021*Math.sin(P*3.09)-.007*P;for(let B of[-1,1])a(d+A*w+M*B*T,m+P*b,g+A*T-M*B*w,k,.56+P*.58+B*.071,P*P);let S=z+I*2;I&&i.push(S-2,S-1,S+1,S+1,S,S-2)}}for(let d=0;d<44;d++){let m=6.28318*K(88.72*d+9),g=d<26,x=g?.176+.111*K(d*5.21):1.798;for(let b=0;b<8;b++){let y=19*b+124.53*d,v=(g?.266:.041)*(1.1+2.65*K(19+y*37.37));f(x*Math.cos(m),.444+(g?.55*K(y*922.56):0),x*Math.sin(m),m+b*2.48,v,.038+.066*K(107.36*y),K(211.32*d))}}let p=new at;for(let[d,m,g]of[["position",n,3],["shade",l,1],["pigment",s,3],["bend",r,1]])p.setAttribute(d,new E(m,g));p.setIndex(i);let h=new Q(p,new Rt({uniforms:e,side:tt,vertexShader:`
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
   `+ke}));h.name="Tide • garden",t.add(h);let u=new Q(new vs(1.983,72),new Rt({uniforms:e,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Be+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+ke}));u.rotation.x=-Math.PI/2,u.position.y=.437,t.add(u)}function vf(){let t=[],e=[],o=[],n=(a,c,f,p=0)=>(o.push(p),t.push(a,c,f),o.length-1),s=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],i=10;for(let a=0;a<s.length;a++){let[c,f,p,h]=s[a];for(let u=0;u<i;u++){let d=Math.PI*2*u/i;if(n(c,h+f*Math.cos(d),p*Math.sin(d)),a>0){let m=a*i+u,g=a*i+(u+1)%i;e.push(m-i,g-i,g,m-i,g,m)}}}function r(a,c=1){let f=a.map(p=>n(...p,c));for(let p=2;p<f.length;p++)e.push(f[0],f[p-1],f[p])}r([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),r([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),r([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),r([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let a of[-1,1])r([[.077,-.011,a*.062],[-.05,-.119,a*.117],[-.122,-.087,a*.142],[-.015,-.032,a*.058]],3);let l=new at;return l.setAttribute("position",new E(t,3)),l.setAttribute("part",new E(o,1)),l.setIndex(e),l.computeVertexNormals(),l}var Ka=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,wf=`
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
 }`,Mf=`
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
`,ic=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,kf=`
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
`,Tf=`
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
 }`;function cc(t,e){let o=new J;o.position.set(l0,0,c0),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function s(c,f){let p=new Rt({uniforms:n,vertexShader:ic,...f?{side:ks}:{},transparent:!f,depthWrite:f,fragmentShader:Be+Ka+c+(f?ke:"")}),h=f?1.978:2,u=new Q(new se(h,h,4.12,76,1,!0),p);u.position.y=2.472,u.renderOrder=f?0:1,o.add(u)}s(kf,!0),s(Tf,!1),sc(o,n,Ka);let i=new Rt({uniforms:n,vertexShader:ic,fragmentShader:Be+Ka+`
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
    `+ke}),r=new rt({color:11205119});for(let[c,f,p,h]of[[.195,.4,vo],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let u=new Q(new se(p,p,f,72),h?r:i);u.position.y=c,o.add(u)}let l=new Ge(vf(),new Rt({side:tt,uniforms:n,vertexShader:wf,fragmentShader:Mf+ke}),56);l.name="Tide • shoals";let a=new Pt;for(let c=0;c<l.count;c++){let f=c%7,p=Math.floor(c/7),h=.47+.459*K(c*7+33),u=.77+.185*(p%5)+.057*K(f*4.5+c),d=f*5.43+p*.631+K(c*3.762)*.086,m=.86+f*.527+.121*K(c*23.41)-.061;a.identity(),a.elements[0]=h,a.elements[1]=m,a.elements[2]=K(f+33.57),a.setPosition(d,(f%2?-1:1)*(.31+.077*K(53*f)),u),l.setMatrixAt(c,a)}return l.geometry.computeBoundingSphere(),l.boundingSphere=l.geometry.boundingSphere.clone().set(new Y(0,2.46,0),2.96),o.add(l),o}var zf=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],lc=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,Sf=`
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
`;function fc(t,e){let o={night:zo,weather:Nn,openHall:{value:0},..._s(e,zf)},n=new Rt({uniforms:o,side:tt,vertexShader:t.vertexShader,fragmentShader:Nr+Be+Wr+lc+Sf+ke}),s=new Rt({uniforms:o,side:tt,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:Nr+Be+Wr+lc+`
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
   }`});return{mat:n,doors:s}}var uc=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=Pe(t,e);for(let s of[-.2,Hr+.2])uc.push(new pe(o,s,n,1))}var pc=new Pt,ao=new pe;function hc(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>Hr-.55||n<1809||n>1842||e>21||e<-11)return 0;let[s,i]=yo(e,n);if(i<.58||i>T0-.1||Math.abs(s+i*ue)>f0-.16)return 0;pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let r=31;for(let l of uc){ao.copy(l).applyMatrix4(pc);let a=ao.w+.035;if(r&=(ao.x<-a?1:0)|(ao.x>a?2:0)|(ao.y<-a?4:0)|(ao.y>a?8:0)|(ao.z<-a?16:0),!r)return 1}return 2}function Af(t,e){let o=[],n=[],s=new po;function i(a,c,f,p,h,u,d,m=0,g=0,x=0,b=!1){s.position.set(a,c,f),s.rotation.set(g,m,x,"YXZ"),s.scale.set(p,h,u),s.updateMatrix(),(b?n:o).push([s.matrix.clone(),d])}function r(a,c,f,p,h,u,d,m=0,g=0,x=0){i(a,c,f,p,h,u,d,m,g,x,!0)}function l(a,c,f){for(let p of[o,n]){if(!p.length)continue;let h=new Ge(a,p===o?c:f,p.length);for(let u=0;u<p.length;u++)h.setMatrixAt(u,p[u][0]),h.setColorAt(u,new zt(p[u][1]));h.name=e+(p===o?" • steel":" • lights"),t.add(h)}}return{add:i,bright:r,finish:l}}function Pf({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,s=o?1870:1794,i=o?136:91.25,r=o?41.4:51,l=o?33:32,a=o?-.0036:.029,c=(f,p,h,u,d,m,g)=>t(n+f,p+i,s+h,u,d,m,g,a);c(0,1.32,0,r,2.64,l,5005415),c(0,2.76,0,r+.7,.28,l+.6,12239546);for(let f of[-1,1]){for(let p=-2;p<=2;p++)c(8*f,3.24,p*5.66,7.6,.96,4.37,7832202),c(8*f,3.76,p*5.66,7.35,.12,4.16,3753294);for(let p=0;p<9;p++)c(f*r*.503,.22+p*.255,0,.16,.094,l,9545386);e(n+r*.485*f,i+3.14,s+l*.485*f,.32,.36,.32,16143411)}if(o)c(0,5.34,0,20,4.95,8.18,3820373),c(0,7.97,0,22,.42,10,11123128);else{c(9.2,5.38,0,51,.39,34,6649218);for(let f=-3;f<=3;f++){c(9.2,5.03,5.18*f,50,.38,.29,10135470);for(let p of[-11,26])c(p,3.54,5.18*f,.35,3.15,.35,6913153)}for(let f=-6;f<=6;f++)c(10.1,5.63,2.4*f,45,.19,2.244,8100770);for(let f of[-1,1])c(8,4.7,16.8*f,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function Cf({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let r of _n)t(r,2.23,-3.61,.29,4.46,.29,9150884),t(r,.21,-3.61,.4,.42,.4,3295065),t(r,4.17,-2.06,.154,.3,4.46,12307663);for(let r=-11;r<=11;r++)t(r,4.358,-2.13,.057,.19,4.1,9871515),r%2&&e(r,4.224,-2.13,.053,.063,3.71,16767666);let i=16634262;for(let r of[-1,1]){let l=6.6*r;t(l,.42,-6.68,.24,.84,.24,3295065),e(l,.771,-6.68,.27,.1,.27,i),t(r*i0,1.93,0,.125,3.86,.32,9150884),t(r*2.59,1.74,.02,.064,3.33,.3,6453376),t(r*2.59,1.3,-.178,.057,.78,.07,16113084),t(r*7.1,.16,-.096,9.69,.32,.19,3295065);for(let a=0;a<=3;a++){let c=r*(3+a*3);t(c,11.46,.17,.148,22.91,.23,9150884),t(c,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let r of[-1,1])t(4.57*r,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*r,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,i);for(let r=0;r<=6;r++){let l=4.8+r*2.94;t(0,l,.21,24,.112,.17,12307663),t(0,l,.788,24,.105,.128,9150884);for(let a=-5;a<=5;a++)t(a*2.28,l,.463,.058,.064,.87,12307663,.39*(a%2?-1:1))}}function If({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let i=-4;i<=4;i++)t(i*2.566,2,27.28,2.51,4,.114,5268331),e(i*2.566,3.34,27.183,2.35,.032,.047,16764553),t(i*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let i of[-1,1]){let r=i*7.31;t(r,1.72,27.176,3.36,3.44,.124,2372669);for(let l of[-1,1])t(r+.613*l,1.306,27.064,1.2,2.612,.067,10398629),t(r+1.314*l,1.347,27.095,.158,2.694,.185,4413029),t(r+1.44*l,1.338,27.052,.061,2.676,.063,11839384),e(r+1.415*l,1.322,27.011,.032,2.644,.042,16770481);t(r,2.67,27.077,2.782,.094,.087,5794415),t(r,3.01,27.111,2.76,.514,.128,1319980),t(r-i*1.755,1.32,27.127,.157,.47,.084,1252388);for(let l=0;l<2;l++)e(r-i*1.755,1.284+l*.095,27.073,.054,.041,.025,l?11530991:15252858);for(let l of[3.403,9.557])for(let a=0;a<10;a++){let c=i*(l+a*.158);t(c,1.862,27.134,.078,3.61,.133,a%3?8938821:12032107),(a===0||a===9)&&e(c,1.89,27.046,.014,3.11,.022,15910793)}}for(let i=0;i<4;i++){let r=4.314+i*4.54;t(0,r,26.254,23.12,.592,2.117,10332070),t(0,r-.116,25.154,23.12,.167,.088,2372669),e(0,r-.224,25.148,22.37,.043,.067,16765058),t(0,r+1.319,25.187,22.991,.052,.081,2242885);for(let l=-8;l<=8;l++)t(l*1.349,r+.814,25.211,.038,1.02,.047,11322055);for(let l=-4;l<=4;l++){let a=l*2.466;t(a,r+2.28,27.08,2.381,3.883,.087,1590357),t(a+1.21,r+2.28,27.021,.082,3.89,.154,8889517),e(a,r+3.647,26.973,2.189,.059,.042,(l+i)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let i=0;i<21;i++)t(-11.4+i*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let i of[-1,1]){let r=i*(f0+.12);t(r,11.29,13.82,.18,22.58,27.64,3623252);for(let l=0;l<9;l++){let a=1.83+3*l;t(r-i*.133,2.02,a,.083,3.94,2.938,l%4?7169116:1519413),t(r-i*.207,1.928,a,.085,3.8,.043,10521442),t(r-i*.11,14,a,.063,16.6,.15,10335162),l%2===0&&(t(r-i*.24,11.27,a,.56,22.54,.74,2372669),e(r-i*.54,2.5,a,.054,3.21,.098,16766878))}for(let l=0;l<4;l++){let a=4.3+l*4.54;t(r-i*.724,a,13.87,1.64,.62,27.92,10198426),t(r-i*1.47,a+1.28,13.87,.088,.065,27.92,2372669),e(r-i*1.53,a-.08,13.87,.1,.054,27.92,16770743);for(let c=0;c<16;c++)t(r-i*1.47,a+.731,.9+c*1.73,.065,1.125,.072,7440277)}for(let l=0;l<6;l++){let a=4.7+l*4.1;e(r-i*.161,15.2,a,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let i=0;i<12;i++){let r=i*2.45;t(0,22.2,r,23.6,.17,.19,2372669),t(0,21.41,r,23.6,.15,.146,7440277);for(let l=-5;l<=5;l++)t(l*1.89,21.81,r,2.07,.106,.132,7440277,0,0,l%2?.41:-.41);i%2&&e(0,22.44,r+.88,22.6,.097,.521,14610427)}for(let i=-6;i<=6;i++)t(i*1.75,21.98,13.96,.144,.3,28,7440277);for(let[i,r,l,a]of Mo){let c=l>a,f=Math.max(l,a),p=Math.min(l,a),h=(d,m,g,x,b,y,v,w=!1)=>(w?e:t)(i+(c?g:d),m,r+(c?d:g),c?y:x,b,c?x:y,v);h(0,.407,0,p*.964,.113,f*.987,2372669);for(let d of[-1,1])h(0,.202,f*.346*d,p*.803,.404,.159,2505285),h(0,.046,f*.346*d,p*.85,.09,.245,2503489),h(d*p*.389,.359,0,.028,.018,f*.916,16172663,!0),h(d*p*.458,.433,0,.041,.039,f,12301993);let u=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=p*.09*d;h(m,.494,0,p*.079,.078,f,u[(d+5)%5]),h(m,.538,0,p*.067,.012,f-.022,u[(d+7)%5]);for(let g of[-1,1])h(m,.545,g*f*.45,.013,.005,.013,2169367)}}}function Bf(t,e,o,n,s){let i=t.children[0];if(!i)return Object.assign(()=>{},{view:()=>null});let{mat:r,doors:l}=fc(i.material,e),[a,c]=Pe(0,0),f=new J,p=new J,h=new J,u=new J;f.position.set(a,0,c),f.rotation.y=bo,f.add(p,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-ue,h.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},g=new co;g.fog=n.fog,g.children.push(...n.children.filter(M=>M.isLight));let x,b=!1,y,v=!1,w=new Set,T=new pe;function z(M,S){let B=o.getRenderTarget(),L=o.getScissorTest(),R=M.frustumCulled;o.getScissor(T);try{S?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),M.frustumCulled=!1,g.children.push(M),o.render(g,s)}finally{g.children.pop(),M.frustumCulled=R,S?o.setRenderTarget(B):(o.setScissor(T),o.setScissorTest(L))}}function*k(M,S){if(b)return;let B=[];M.traverse(L=>{L.isMesh&&!w.has(L.material)&&(w.add(L.material),B.push(L))});for(let L of B){if(b||(o.compile(L,s,g),yield"day",b))return;if(S){x??(x=new Dn(1,1));let R=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(L,s,g)}finally{o.setRenderTarget(R)}yield"wet"}}if(S)for(let L of B){if(b||(z(L,!1),yield"main pixel",b)||(yield"settle",b)||(z(L,!0),yield"mirror pixel",b))return;yield"settle"}}function*I(M){yield*k(new Q(i.geometry,r),M),i.material=r;let S=new ve,B=new Ts({color:16777215,emissive:2106669}),L=new rt;for(let[D,O,V]of[[u,"Cornices",Pf],[p,"Entrance",Cf],[h,"Mezzanine",If]]){let H=Af(D,O);V(H),H.finish(S,B,L),yield O,D===u&&(yield*k(D,M),t.add(D))}let R=(D,O,V,H)=>{let G=new ht(V,H),U=G.attributes.position;for(let ut=0;ut<U.count;ut++)G.attributes.uv.setXY(ut,(D+U.getX(ut))/24+.5,(O+U.getY(ut))/22.8);let _=new Q(G,l);_.position.set(D,O,-.122),p.add(_)};R(0,13.35,24,18.9);for(let D of[-1,1])R(D*(12+i0)*.5,1.95,12-i0,3.9);yield*rc(p,h,o),yield"type",oc(h),yield"leaves",nc(h,d),ac(h,p,d),yield"surfaces",y=cc(f,d),yield"shoals",yield*k(f,M),x?.dispose(),w.clear(),t.add(f),t.userData.open=!0}let P;function A(M,S,B,L,R){let D=Math.hypot(M-a,S-c);if(!v){b=D<(B?318:214),P??(P=I(B));do{let O=P.next();v=O.done,t.userData.phase=O.value}while(b&&!v);v&&(P=null)}u.visible=D<(B?473:337),p.visible=v&&D<(B?310:198),h.visible=v&&D<(B?167:113),r.uniforms.openHall.value=h.visible?1:0,y&&(y.visible=h.visible),R&&h.visible&&(d.value=L)}return A.view=(M,S)=>{let B=h.visible&&hc(M);return B?(m.actor=S,m.sealed=B===2,m.sealed&&(u.visible=!1),m):null},A}var Xa=4.36,Pn=7.84,dc=1.07,Sr=2.31,Ja=.212,mc=.124,Za=.031,Eo=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],Cn=(t,e=Xa)=>Pe(l0-e*Math.sin(t),c0-e*Math.cos(t));function xc(t,e){let[o,n]=yo(t,e);return Math.atan2(l0-o,c0-n)}function gc(t,e){let[o,n]=Cn(t,dc*e);return{x:o,z:n,y:Sr,scale:1-e*dc/Pn}}function Lf(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Eo[n.index]},get target(){let c=n.memory;return c.bearing+c.sway*Math.sin(c.rate*o)},get delta(){return Gt(n.angle,n.target)},get near(){return Math.abs(n.delta)<=mc},get perfect(){return Math.abs(n.delta)<=Za},get score(){return n.points.reduce((c,f)=>c+f,0)+(n.points.length===Eo.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(c=>c===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:l,action:a,recover:r};function s(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function i(){let c=n.angle-Ja,[f,p]=Cn(c),h=-Math.PI/2-k0-c,u=q(n.turn*Xa/.52,-1,1)*Math.PI/2,d=h+u,m=t.resetCamera?d:t.a+q(Gt(t.a,d),-.16,.16);t.s.set([f,p,m,Math.abs(n.turn)*Xa,0])}function r(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?Eo[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,s(),i())}function l(c){if(t.sim.run(0,0,!1,!0,t.x-mt(t.z),!1),n.time+=nt,n.feedback=Math.max(0,n.feedback-nt),n.phase==="focus"){let f=q(c.turn||0,-1,1),p=Math.abs(n.delta);n.fine=!!c.brake,f&&(t.moving=!0),t.moving&&(t.time+=nt),o+=nt*(n.fine?.32:1);let h=n.fine?.216:.358+.852*q((p-.12)/.255,0,1),u=(!f||n.turn*f<0?9.6:5.35)*nt;n.turn+=q(f*h-n.turn,-u,u),n.angle=Gt(0,n.angle+n.turn*nt),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}i()}function a(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Eo.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,s();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let f=(Math.abs(n.delta)-Za)/(mc-Za);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*f))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}s(),i()}function bc(){let t=new J;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,s=14701880;j(t,0,0,0,.18,.094,.049,e,.009),j(t,0,.036,0,.181,.019,.051,o,.005),j(t,-.026,.046,0,.049,.023,.044,e,.006),j(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let f of[-1,1]){j(t,f*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let p=0;p<5;p++)j(t,f*.092,.009-.009*p,-.012,.005,.003,.034,n,.001);j(t,f*.079,-.036,.018,.018,.009,.018,s,.002)}for(let[f,p,h,u]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])it(t,new se(f,f,p,32),new dt({color:u,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let f=0;f<3;f++)j(t,.06,.015-.015*f,.026,.007,.008,.004,n,.001);j(t,-.009,-.003,.026,.118,.071,.009,396313,.004),j(t,-.009,-.003,.031,.109,.063,.002,It(423293)),j(t,-.009,-.017,.032,.086,.012,.002,It(742760));for(let f of[-1,1])j(t,-.009+f*.029,-.003,.033,.002,.025,.001,It(9894108)),j(t,-.009,.014*f-.003,.033,.059,.002,.001,It(9894108));let i=new rt({color:13757303});j(t,-.009,0,.034,.015,.006,.001,i),j(t,.062,.026,.027,.008,.003,.003,i),lt(t);let r=j(t,.061,.049,0,.026,.01,.023,s,.003),l=new Y,a=new Y,c=1;return function(p,h,u,d){if(t.visible=h.stage===9,!t.visible)return;p.body!==t.parent&&p.body.add(t);let m=h.summer,g=1-q(Math.abs(m.turn)/.86,0,1);c+=(g-c)*(1-Math.exp(-u*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;i.color.set(m.near?10682334:16100707),r.position.y=.049-.004*x;let b=.295+.306*c+(d?.004*Math.sin(h.time*3):0),y=-.359-.059*c;t.position.set(0,b,y),t.rotation.x=.13*c-.06,p.head.rotation.x+=.132*c,p.head.rotation.y*=.42;for(let v of p.sides){let w=v.s;l.set(w*.089,b-.005,y+.001),a.set(w*.53,-1,.11),Ws(v,l,a),v.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var qf="#ffb442",jf="#5fffe4";function yc(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let s=e?qf:jf;n.lineCap="round",n.lineJoin="round";function i(c,f=6,p=0){typeof c=="string"&&(c=new Path2D(c)),p&&(n.globalAlpha=p,n.fillStyle=s,n.fill(c)),n.shadowColor=s,n.strokeStyle=s,n.lineWidth=f*2.75,n.shadowBlur=f*3,n.globalAlpha=.24,n.stroke(c),n.shadowBlur=f,n.globalAlpha=.88,n.lineWidth=f*1.64,n.stroke(c),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=f*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(c)}function r(c,f,p,h,u){let d=new Path2D;d.arc(c,f,p,0,Math.PI*2),i(d,h,u)}function l(c,f,p){n.save(),n.translate(c,f),n.scale(p/10,p/10),i("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(i("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),i("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),i("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),i("M-235 183 Q-205 164 -176 183 T-118 183",3),l(175,-153,18),l(222,-114,8),l(-345,80,11)):(i("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),i("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),i("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),i("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),i("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),l(-240,-145,14),r(-191,-106,8,4),l(292,85,12));else if(t===1)if(e)i("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),i("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),i("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),i("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),l(-310,-122,19),l(194,170,10);else{i("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),i("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let c of[-155,153])r(c,115,36,8),r(c,115,10,5,.9);i("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),l(315,-84,19),l(289,-137,8)}else n.save(),e||n.rotate(Math.PI),i("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),i("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),i("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),i("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),r(-146,-84,8,5,1),r(-230,-129,7,4),r(-260,-166,14,4),l(206,-183,13),l(337,-68,10),n.restore();e?r(0,0,22,5):r(0,0,6,6,1);let a=new fo(o);return a.colorSpace=Oe,a.anisotropy=4,a}var $a=696,ts=278,es=5.02,vc=t=>360/Math.PI*Math.atan(.5*t/Pn);function Df(t,e,o,n){let s=n.width,i=n.height,r=new Uint8Array(s*i*4),l=new Dn(s,i,{colorSpace:Oe,samples:2}),a=o.clone();a.aspect=s/i,a.fov=vc(es/a.aspect),a.updateProjectionMatrix();let c=t.getRenderTarget();try{t.setRenderTarget(l),t.render(e,a)}finally{t.setRenderTarget(c)}return t.readRenderTargetPixelsAsync(l,0,0,s,i,r).then(()=>{let f=n.getContext("2d"),p=f.createImageData(s,i);for(let h=0;h<i;h++)p.data.set(r.subarray(h*s*4,(h+1)*s*4),(i-1-h)*s*4);f.putImageData(p,0,0),n.dataset.kind="print"}).finally(()=>l.dispose())}function Rf(t,e,o){let n=bc(),s=new J;s.name="Summer • glass negatives",t.add(s);let i=[],[r,l]=Cn(0,0),a=new ht(3.18,1.908,20,2);function c(m){m.uniforms.tankAxis={value:new lo(r,l)},m.vertexShader=`uniform vec2 tankAxis;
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
    `)}for(let m of[-1,1]){let g=new Q(a,new rt({side:tt,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));g.material.onBeforeCompile=c,g.renderOrder=9+m,g.name=m>0?"Summer • amber":"Summer • sea",i.push(g),s.add(g)}let f=new Map,p=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function u(m,g,x,b,y,v){if(n(b,g,y,v),s.visible=g.stage===9,!s.visible)return;let w=g.summer,[T,z]=Cn(w.phase==="review"?w.angle:xc(x.x,x.z)+Ja,Pn);m.position.set(T,Sr,z),m.lookAt(r,Sr,l);let k=Math.max(5.23*m.aspect,p.matches?8.92:5.84);h!==k&&document.querySelector("#lens").style.setProperty("--printWidth",100*es/k+"vw"),h=k,m.fov=vc(k/m.aspect);let I=w.target;for(let P=0;P<2;P++){let A=i[P],M=w.index*2+P;f.has(M)||f.set(M,yc(w.index,P===1)),A.material.map=f.get(M),A.material.opacity=.14+.85*q((Math.cos(w.delta)+.15)/.84,0,1);let S=gc(I,P===1?1:-1);A.position.set(S.x,S.y,S.z),A.rotation.y=bo+Math.PI+I,A.scale.setScalar(S.scale)}}function d(m,g){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=$a,x.height=ts,m.pictures.push(x);let b=o.domElement,y=2*Pn*Math.tan(g.fov*Math.PI/360),v=es/y*b.height,w=v*ts/$a;x.getContext("2d").drawImage(b,(b.width-v)/2,(b.height-w)/2,v,w,0,0,$a,ts),x.dataset.kind="frame",Df(o,e,g,x).catch(()=>{})}return{frame:u,expose:d}}var Ar={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var wc=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var wt=t=>document.getElementById(t),os=(t,e)=>{let o=wt(t);o.textContent!==e&&(o.textContent=e)};function Hf(t,e,o){let n=t.stage===9&&t.summer,s=wt("focusHUD");if(n&&!wt("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=wc,document.head.append(h)}if(so&&so!==t.summer&&Mc(),!n&&s.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),s.hidden=!n,!n){wt("stick").dataset.cue="",wt("use").classList.remove("framed");return}let i=n.phase==="review",r=n.near||i,l=n.delta>0;s.classList.toggle("review",i),s.classList.toggle("centred",r),s.classList.toggle("precise",n.perfect),wt("retake").hidden=!i,wt("use").classList.toggle("framed",r),wt("stick").dataset.cue=r?"":l?"KeyD":"KeyA";for(let[h,u]of[...wt("focusDots").children].entries())u.classList.toggle("lit",n.points.length>h),u.classList.toggle("active",h===n.index);let a=n.feedback>0&&!r,c=i?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:r?n.perfect?"은빛 초점":"초점이 맞았어요":a?l?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":l?"오른쪽으로　→":"←　왼쪽으로";os("focusHint",c);let f=Math.tanh(n.delta*1.45);wt("focusBar").style.setProperty("--aim",(50+f*47).toFixed(2)+"%");let p=i?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":r?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";os("focusCue",p),wt("lens").classList.toggle("blink",o&&i&&n.time<.19)}function _f(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",s="#233f4a",i="#006d68",r="#ed6438";function l(g,x,b,y,v){o.fillStyle=v,o.fillRect(g,x,b,y)}function a(g,x,b,y,v=s,w=650,T=975,z="ui"){o.fillStyle=v,o.font=w+" "+y+"px "+z+", Arial, sans-serif",o.fillText(g,x,b,T)}function c(g,x,b){l(g,x,b,2,"#96a49b")}l(0,0,1080,1350,"#faf4df"),l(0,0,1080,15,i),a("심야선    /    여름 우편국",50,67,25,i,850),a("TEHERAN–RO    •    SEOUL     05",675,66,22,i,850,355,"Arial"),c(50,87,980),a("유리 속의 여름",48,167,71,n,850),a("윤해솔    ×    윤별",747,157,29,s,700,283);let f=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let g=0;g<3;g++){let x=202+g*291,b=g===1,y=b?50:746,v=x+35;o.drawImage(t.pictures[g],b?334:50,x,696,278),l(y,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][g]),a("0"+(g+1),y+26,v+12,31,b?i:s,850),a("+"+t.points[g],y+194,v+10,25,s,700),a(Eo[g].title,y+26,v+72,35,n,840,236),c(y+26,v+94,230),f[g].forEach((w,T)=>a(w,y+26,v+143+38*T,25,s,580,233))}c(50,1090,980),a("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),a("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,i,680,697),a("심야선    /    "+t.score+"점",50,1294,28,n,800),a("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,s,650,364);let p=Ar.rows.length,h=Math.floor(240/(p+8)),u=(p+8)*h,d=1030-u,m=1111;return l(d,m,u,u,"#fff"),Ar.rows.forEach((g,x)=>{for(let b=0;b<p;b++)g[b]==="1"&&l(d+h*(b+4),m+h*(x+4),h,h,n)}),l(0,1339,1080,11,r),e.toDataURL("image/jpeg",.955)}function Nf(){let t=wt("photoSheet"),e=wt("printShot"),o=wt("photoSave");if(t.open||!wt("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),s=o.textContent,i=e.alt;t.setAttribute("aria-label","엽서 미리보기"),wt("photoClose").onclick=()=>t.close(),e.alt=wt("keepsake").alt,e.src=o.href=wt("savePrint").href,o.download=wt("savePrint").download,o.textContent="엽서 저장 ↓",wt("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=i,o.textContent=s,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var so;function Mc(){wt("keepsake").removeAttribute("src"),wt("savePrint").removeAttribute("href"),so=null}function Wf(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(wt("summerCard").hidden=!n,n&&so!==o){let i=_f(o);wt("keepsake").src=i,wt("savePrint").href=i,wt("copyMission").dataset.link=Ar.address,wt("viewPrint").onclick=Nf,so=o}if(so&&so!==o&&Mc(),e!=="end"||o?.phase!=="done")return;wt("panel").querySelector("h2").textContent="한 정거장 더",os("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let s=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(i=>Ss[i]).join(" · ")+"</div>":"";wt("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([i,r])=>"<span><strong>"+r+"</strong>"+i+"</span>").join("")+"</div>"+s}var Ic={};Oc(Ic,{actRescue:()=>n1,alleyEnding:()=>Ac,alleyHUD:()=>Sc,echoAction:()=>Da,echoCoach:()=>kc,echoControls:()=>R1,echoDestination:()=>I1,echoEnding:()=>Cc,echoHUD:()=>Pc,echoPrompt:()=>B1,echoText:()=>Tc,endingShot:()=>z0,instructions:()=>zc,loadSide:()=>c1,openPaper:()=>Na,paperAction:()=>W1,paperCoach:()=>O1,paperControls:()=>U1,paperPrompt:()=>_1,paperRoute:()=>We,paperText:()=>Q1,rescueControls:()=>r1,rescuePrompt:()=>Vo,rescueTarget:()=>gr,rescueText:()=>s1,resetRescue:()=>xr,restartEcho:()=>wr,rollCredits:()=>q1,saveSide:()=>i1,startEcho:()=>C1,startRescue:()=>ka,updateEcho:()=>G1,updatePaper:()=>E1,updateRescue:()=>a1});function Ff(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return zn(e,e.truck.z+e.truck.v*.44);case"pass":return te+Qt[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return le[t0(e.primary)].lane;default:return 0}}function kc(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=Ff(t),s=t.steeringAssist&&t.lane!==null?-t.lane:mt(t.z)-t.x;if(n&&Math.abs(n-s)>1.93){let i=n>s;return{code:i?"KeyD":"KeyA",msg:(i?"→ ":"← ")+(e?"한 번":"짧게 "+(i?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&Tr(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function Tc(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",s=n+"   ·   "+o+" / 3",i=mt(t.z)-t.x;if(e.phase==="seek"){let r=Math.round(Tr(t)),l=t.z<Qt[o].open&&r<=56;return[s,Math.abs(i-e0(e))>1.86?"발신차 뒤로 이동":r>51?"발신차 따라잡기":l?"속도 유지":"신호 수신 중",l?"수신 구간까지  "+Math.ceil(Qt[o].open-t.z)+" m":"간격  "+r+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[s,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[s,(Qt[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[s,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+le[q0(t)].name+"  ·  "+Math.max(0,Math.round(L0-t.z))+" m"]:e.phase==="bonus"?[n,le[t0(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(ro-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(kr-t.z))+" m"]}var o0=t=>document.getElementById(t),D0=(t,e)=>{o0(t).textContent!==e&&(o0(t).textContent=e)};function zc(t,e){let o=t.rescue;if(Me(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let i=n.direction>0?"D":"A";return{code:"Key"+i,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+i)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||Vo(t)==="같이 탑승")||o.phase==="trail"&&St(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+Vo(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function Sc(t,e){let o=t.stage===6?t.rescue:null;o0("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let s=o.next,i=Me(o);if(o0("turnPanel").classList.toggle("onFoot",!i),i){let r=s?s.enter-o.u:1/0,l=r<=55&&!o.locked&&!o.manual;D0("turnLead",o.leg?"귀환":"수색"),D0("turnStatus",o.safe+" / 7"),o0("turnRange").hidden=!l,o0("turnPanel").classList.toggle("confirmed",o.locked),l&&(o0("turnNeedle").style.left=q((55-r)*100/55,.5,99.5)+"%"),D0("turnName",o.locked?"방향 입력 완료":s?(s.direction===1?"↱  ":"↰  ")+$0(s.direction)+"  "+Math.max(0,Math.round(r))+" m":o.leg?"219번 정류장":"달빛 사진관")}else D0("turnLead","보리"),D0("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),o0("turnRange").hidden=!0,D0("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Ac(t){let e=t.rescue;o0("panel").querySelector("h2").textContent="마지막 승객",D0("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),D0("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(s=>s>=8).map(s=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][s-8]);o0("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([s,i])=>"<span><strong>"+i+"</strong>"+s+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var be=t=>document.getElementById(t),ns=(t,e)=>{be(t).textContent!==e&&(be(t).textContent=e)};function Pc(t){let e=t.echo,o=t.stage===7;if(be("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,s=n==="ready",i=n==="pass",a=n==="route"?q0(t):n==="bonus"?t0(e.primary):null,c=Qt[e.index],f=n==="seek"&&Math.abs(e0(e)-te)>2.15,p=s?"접속 가능":i?c.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?f?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";be("echoHUD").dataset.tone=a||(s||i?"active":n),ns("echoLabel",p),be("echoLabel").hidden=!!a,be("echoValue").hidden=!!a,be("echoOptions").hidden=!a,a&&(be("echoStation").classList.toggle("marked",a==="station"),be("echoShuttle").classList.toggle("marked",a==="shuttle"));let h=i?1-e.readTime/7.5:f?Math.min(1,e.tracking/1.325):s?1:e.cached||e.hold;be("echoProgress").hidden=!!a||n==="return"||n==="home",be("echoFill").style.width=100*h+"%",ns("echoValue",i?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let u=0;u<3;u++)be("packets").children[u].classList.toggle("read",u<e.index)}function Cc(t,e,o){let n=t.echo,s=n.primary==="station";be("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":s?"한 층의 불빛":"막차는 간다",ns("story","유령 주파수  ·  "+le[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let r=(s?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([f,p])=>'<div class="quote"><span class="portrait" data-face="'+_r[f].tile+'"></span><div><b>'+_r[f].name+"</b><p>"+p+"</p></div></div>").join(""),l=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",a='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+l+"</p></div></div>",c=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);be("outcome").innerHTML=r+a+c+e}var Bc=["ok.1dy.24a.2tg.3w8.4nm.590.5zi.6ku.78a~ABcikgPBc6kgQBeSkgQBgikgQBjykgfBsakgfB4CkgfCGqkggCYakgbCpSkgjDA6kg_Dr6kg-EWSkg-FAikg_FrikgtGKSkeIGPqoaJGVyxWQGgjGXNGpTSaPGzjadTHAbff-HqzhhLHyTcmMH6bOrUIIC3nUIVqrjXIlamhnJACkgMJIKfnMJQSRrTJdR6nUJq5ujXJ6hohnKVJng-K_hmgbLR5ngJLYBpcOLhh2VNLqSHXMLyaTaOL76bcPMGKgeVMUajf_M_akgUNMakgKNS6nbNNbi0VTNoTMYMNwbVbNN5TbdmOTLhg-O9jhg_PojhgsQGjhiJQMrcmJQSzSrIQYLFvLQfiuyKQmSYwIQrqKtMQzx6oNQ8pxkYRNBphnRnpng-SR5mg_S85mglTWBmgZTl5mgaT0xmgJT55pbNUBZ1UPUKCIVMUQyUZOUYaccQUgigeVUqSjfbU1SkgjVBKkgTVHKkgLVKyhqHVNabvJVQyQyRVXh8tNVdByoNVjBskSVsBohSV2BngdWHpmgZWYZmgIWdxodIWjRtYJWpR4VVW3aRZMW_qZcNXIaeeXXYKifnXyykg_Ydykg-ZICkg_ZzCkg-adakgxa-6kgObIapaNbRK4VUberPZNbnbYcQbybde-ccbhgZcsDhgMczbdmNc7zOuNdES0yPdOSTvNdXB_qPdhRylTduRqi_eZRmg-fDpmg_fuhmgMf2xraNf_h5VTgMSQZTgZKcdYgpiifmhDikg_huikgLh2CkgLh9ioaOiG64VOiQbJYMiYjUbYiozdemjCzhg_jtzhgOj3TelNkALQrSkMa6oRkX6ukeksamhKkzSilMk7aWrLlC6HqNlLx5nOlVRwkPlfhqiUltJniKlz5hoLl7ZTrUmJA8nWmYAvjYmoYrhmnCYpg_ntYpg-oXopgUolQpeLosowYNo1JBSSo_xkNNpHB8QNpN6NVJpSyYSKpYapPSpi7GVMpqDSZNpyTacQp87efVqLThg_q2LhghrMzigdrgjjgLroDihLrvjemOr5DNrOsCi8oNsLSxlYsbqoins2SkgbtIykgKtPqikKtWaboPtgiIqOtp55nNtyxxkQt9priUuLRoh-u1pmg-vf5mg_wK5mgmwk5mhYw1Rkg","nq.1d4.23i.2ss.3ve.4my.58e.5yw.6k6.77m~ABcikgPBdCkgQBeqkgQBhakgQBlKkgPBpqkgPBvCkgQB1ikgQB9CkgeCNCkggCgqkg-DKqkg_D1qkg-Ef6kg-FKKkg_F1KkgLF8qleIGCCpaOGLa5VPGVjLYOGfDWbYGvbefnHJ7hguHpThhIHuzelIH0LWqSIAa_pMIIi0mOISKsjSIeanhaIwKkgKI3CilNI_yVrNJIqEqNJRh3mNJaZvkQJlRqiUJy5oh-KdJmg-LHhmgNLQZngMLYhraNLhR6VNLqCKXMLyKVaYMCagemMcSjg_NGqkgKNM6leINSCpZNNai4VQNlTMYPNvbXcYN_zefmOZrhg-PEDhg_Pu7hgaQArhgLQILelMQQTRsNQZC5xQQjyWwNQsiBqPQ2pzlSRC5riXRSpohoRt5mg-SYRmg_TDJmgiTZ5mgcTqpmgNTx5mgLT4BqZOUAJ6TNUHiLWLUNqVZMUUCbbNUaqgdTUjiifTUrijgcU1ykgiVAykgIVDSkhIVF6hpHVIicvJVMCRyPVR5_uPVYRyoYVkJpiTVupngTV6BmguWYpnfIWeJqbIWjhxWRWu6HXNW3yUaPXB6cdSXOKhf-X4akg_Yjakg-ZNykg-Z4Ckg-aiSkgma8SkgGbASleJbGaqZKbNK1VPbXTIXNbgDUbPbqTbdTb3LffmcQ7hgYcgThgOcojhgFcrjhjMcyzZpMc6bHwMdCKtzIdHibxNdQSFrNdZB2nQdkBtjUdxpph_ecpmg-fG5mgzfppmgLfxJpbPf7R5VVgJaSZNgSSacOgbyfeXgrajfnhGCkg-hwSkgNh5KoaNiB63VSiODMYSiaTZcYiqjffmjEjhg4jqrhgHjvjgjJj1raoLj9DNrUkKq2nWkZqqjWkoqmhKkviimNk4SUrSlEh9oVlSxukbllRohOluxhnMl25TrUmEg8nOmOAykQmZAti-nDQpg_nuQpg-oYgpgPoioqdMoqw0WIov4_SJo1ZQOSo_p0OJpEiCSKpJ6OVJpOyZSLpU6sPNpcrCULpjTPYLpqTXbNpy7demqMzhg_q3zhghrOTigdriDjgNrq7fmNrzrQrSr_66oSsMKtkYscimhns3KkgVtFakgLtM6hlOtWaTqQthKAoNtqB1lNtyxujkuLZng-u1pmg-vf5mg_wK5mgmwkxmhYw1Jkg","o4.1di.23y.2t6.3w0.4ni.58w.5ze.6ke.77s~ABcikgPBdCkgQBeakgQBg6kgQBkSkgPBoakgQBtqkgfB6KkgeCJSkggCcKkg-DF6kg_Dw6kg-EbKkg-FFikg_FwikgYGA6kgJGHCmcOGQi0VPGajHXMGirSaOGsLadlHFbgg-HvzhgMH37cmMIADOrTINC4nTIZ6sjSImSnhaI4CkgJI-KikJJESbpKJLCOrLJSiApKJZZ3mOJi5vjSJvJph-KZhmg-LD5mgMLMBmgMLUJraOLdp7VNLmaLXMLuiWbYL-6gemMYyjg_NDakgWNRKkgKNXSnbNNfi0VRNq7KYMNzDUbNN77adlOVLgg-O_bhg_PqbhgZP7jhgLQDDelNQL7PsNQUi3yQQfSUvNQoCAqPQyRylSQ-hriXRORohoRphmg-ST5mg_S-5mgkTXJmgaTnZmgcT25mgJT7xobNUDB0UMUJyEUNURCRYOUYabbQUgageUUpqjfcU0ykgiVASkgXVHakgKVKqhpHVNKcvIVQSSyPVWKAvNVbp0pNVhptlSVqxohSV05ngbWFpmgjWdRnfLWkxsZLWsJ5VUW5qRZVXH6ddXXXqifnXySkg_YdSkg-ZHqkg-Zx6kg-acSkg2bBKkgJbHSmcIbMqsYIbSC1VVbgLOZMboTXcNbxLceYcBjgfmcbLhgdctLhgKczLflMc6rUsMdCa_xJdISqzJdOSXwMdWaDrOdf51mSdsJsiXd75ohoeXRng-fBhmgxfjBmgNfr5raNf0p5VVgCySZNgLqacQgWige-hAykg_hrykfLhzSpaMh7a3VTiILNZUiVzadYimLffmjADhg_jrDhgNjz7hiJj6LcmOkDrMrNkMa8oNkVSxlQkgSqiUkt6mhIkzakkJk5icpKlASPrMlIaApLlP52mXlfpriIllBnmIlqhfqHlvRVsLl2xGqMl-46nOmIgykSmUwsh-m_Apg_nqApg-oUYpgXokApgLorYtbNo0A7UPo9JWOkpRieNMpY63RHpdbDUIpibMXLppzWbNpyjcdmqMjhg_q3bhghrODigdrhzjhMrqDdnMryDPrTr-64nTsL6sjYscSmhns26kgStDKkgMtLagmOtU6RqSthB8nNtpxzlNtyptjkuLRng-u1hmg-vf5mg_wK5mgmwk5mhYw1Rkg"];var jc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Lc=Ve[Ve.length-1].z,Dc=250,Pr=10800,Ef=3600*60;function Rc(t){return t.map(e=>(e.tick*2+ +e.miss).toString(36)).join(".")}function ss(t){if(typeof t!="string"||t.length>52||!/^[a-z0-9.]+$/.test(t))return null;let e=t.split(".");if(e.length!==Ve.length)return null;let o=0,n=0,s=[];for(let i=0;i<e.length;i++){let r=parseInt(e[i],36),l=Math.floor(r/2),a=!!(r%2),c=Ve[i].z-(i?Ve[i-1].z:74);if(!Number.isSafeInteger(r)||r.toString(36)!==e[i]||l-o<Math.floor(c*.88)||l>Ef)return null;n+=a?300:0,s.push({tick:l,miss:a,total:l+n}),o=l}return s}function is(t){return[t.x,t.z,Gt(Math.PI,t.a)]}function Qo(t){return jc[t&63]}function rs(t,e){let o="",n=0;function s(l){let[a,c,f]=t[l],p=Math.round(c*10),h=Math.round((a-mt(c))*16)+256,u=Math.round(Gt(we(c),f)*70)+32;return!Number.isFinite(p+h+u)||p<0||p>=32768||h<0||h>=512||u<0||u>=64||l-n>63?!1:(o+=Qo(l-n)+Qo(p>>9)+Qo(p>>3)+Qo(p<<3|h>>6)+Qo(h)+Qo(u),n=l,o.length<=6*Dc)}let i=t.length-1;if(!s(0))return"";let r=[i];for(;r.length;){let l=r.pop(),a=l-n,c=e,f=-1,[p,h,u]=t[n],[d,m,g]=t[l];if(a>63){let x=Math.ceil(a/63);f=n+Math.round(a*Math.floor(x/2)/x)}else for(let x=n+1;x<l;x++){let b=(x-n)/a,[y,v,w]=t[x],T=Math.max(Math.abs(y-p-b*(d-p))/.1,Math.abs(v-h-b*(m-h))/.34,Math.abs(w-u-b*(g-u))/.024);T>c&&(c=T,f=x)}if(f>=0)r.push(l,f);else if(!s(l))return""}return o}function Gc(t){return!t||t.length<2||t.length>Pr+1?"":rs(t,1)||rs(t,1.6)||rs(t,2.2)}function as(t,e){return(e.z-t.z)/(e.t-t.t)}function cs(t,e){if(!e||typeof t!="string"||t.length>Dc*6||t.length<12||t.length%6||!/^[\w-]+$/.test(t))return null;let o=[],n=0,s,i=r=>jc.indexOf(t[r]);for(let r=0;r<t.length;r+=6){let l=i(r),a=((i(r+1)<<9)+(i(r+2)<<3)+(i(r+3)>>3))/10,c=(((i(r+3)&7)<<6)+i(r+4)-256)/16,f=mt(a)+c,p=we(a)+(i(r+5)-32)/70;if(n+=l,s){if(!l||n>Pr||a<50||a>Lc+1.5||a<s.z||c>-.3||Math.hypot(f-s.x,a-s.z)>l*1.14+.16)return null}else if(l||a!==74||Math.abs(c+5.75)>.1)return null;s={x:f,z:a,a:p,t:n,v:0},o.push(s)}if(n!==e.at(-1).tick||Math.abs(s.z-Lc)>1.2)return null;for(let r=1;r<o.length-1;r++){let l=as(o[r-1],o[r]),a=as(o[r],o[r+1]);l>0&&a>0&&(o[r].v=2*l*a/(l+a))}s.v=as(o.at(-2),s);for(let[r,l]of e.entries()){let a=ls(o,l.tick);if(!a||Math.abs(a.z-Ve[r].z)>3.5)return null}return o}function qc(t,e,o,n,s,i){let r=e-t,l=((1-s)*(o-r)+s*(r-n))*s*(1-s);return t+r*s+Math.max(-i,Math.min(i,l))}function ls(t,e){if(!t||!Number.isFinite(e)||e<0||e>t.at(-1).t)return null;let o=0,n=t.length-1;for(;n-o>1;){let f=o+n>>1;t[f].t>e?n=f:o=f}let s=t[o],i=t[n],r=i.t-s.t,l=(e-s.t)/r,a=qc(s.z,i.z,s.v*r,i.v*r,l,.19);return{x:qc(s.x,i.x,-Math.tan(s.a)*s.v*r,-Math.tan(i.a)*i.v*r,l,.064),z:a,a:Math.PI+s.a+(i.a-s.a)*l}}var Vc=t=>"nightline-pace-1-"+t,n0=t=>(t/60).toFixed(2);function fs(t,e,o,n){if(!o)return"";let s=new URL(t),i=e.vehicleId,r=new URLSearchParams({mission:"pace",ride:ys[i],paint:e.paint[i]});return e.lighting===2&&e.precip===3&&r.set("weather","shower"),e.lighting===1&&e.precip===1&&r.set("weather","sunset"),n&&r.set("lite","1"),s.search=r.toString(),s.hash="lap="+o,s.href}function Cr(t,e="friend"){if(typeof t!="string"||t.length>1560)return null;let[o,n,s]=t.split("~"),i=ss(o);if(!i||s!==void 0)return null;let r=n?cs(n,i):null;return{key:r?t:o,kind:e,splits:i,frames:r,total:i.at(-1).total}}function ps(t,e){try{return Cr(e.getItem(Vc(t)),"best")}catch{return null}}function us(t){return/^#lap=[\w.~-]+$/.test(t)&&t.length<=1565?Cr(t.slice(5)):null}function Hc(t,e,o,n){if(!e)throw Error("Missing pace line");t.startTrial(!1);let s=t.vehicleId,i=[],r=[is(t)],l=o||e,a=ps(s,n);return t.pace={car:s,rival:l,prior:a,splits:i,line:e,delta:null,lastTick:0,hide:!1,label:l.kind==="friend"?"친구":l.kind==="best"?"나":"별",toggle(f){this.rival.frames?(this.hide=!this.hide,f.notify(this.hide?"기록차 꺼짐":"기록차 켜짐 · 충돌 없음")):f.notify("목표 "+n0(this.rival.total)+"초")},words(f){let p=this.delta,h=l.kind==="best"?"내 기록":this.label+"의 기록",u=(f.time+f.penalties).toFixed(1)+"초";return[f.gate+1+" / 10　·　삼성역",p===null?h+" "+n0(l.total)+"초":p===0?"같은 기록":n0(Math.abs(p))+"초 "+(p<0?"앞섬":"뒤짐"),f.moving?"합계 "+u+"　벌점 +"+f.penalties:"출발하면 측정  ·  누락 +5초"]},sample(f){!r||!f.moving||(r.length>Pr||f.mission.recoveryCount||f.vehicleId!==s?r=null:r.push(is(f)))},stamp(f,p){let h=Math.round(f.time*60),u=h+f.penalties*60,d=i.length;i.push({tick:h,miss:p,total:u}),this.delta=u-l.splits[d].total,this.lastTick=h},finish(f){let p=Rc(i),h=ss(p),u=i.at(-1).total,d=f.vehicleId===s&&!f.mission.recoveryCount;if(this.won=u<l.total,this.record=d&&(!a||u<a.total),this.booked=!1,this.saved=!1,this.key="",h&&f.vehicleId===s){let m=Gc(r),g=cs(m,h);if(this.key=p+(g?"~"+m:""),this.hasTrail=!!g,this.record)try{n.setItem(Vc(s),this.key),this.saved=!0}catch{}}r=null,d&&u<e.total&&f.hits===Ve.length&&!f.mission.collisions&&(this.booked=!0,f.reward(24,!0))}}}var _c={getItem(t){return localStorage.getItem(t)},setItem(t,e){localStorage.setItem(t,e)}};function Qf(t,e="line",o=""){let n=Cr(Bc[t.vehicleId],"line"),s=e==="again"&&t.pace?.car===t.vehicleId?t.pace.rival:e==="best"?ps(t.vehicleId,_c):e==="link"?us(o):null;return Hc(t,n,s,_c)}function Of(t,e,o){let n=t.cabin,s=[];n.updateWorldMatrix(!0,!0);let i=new Pt().copy(n.matrixWorld).invert(),r=(f,p)=>{let h=new at;for(let u of["position","normal"])h.setAttribute(u,f.attributes[u]);f.index&&h.setIndex(f.index),s.push({geometry:h,matrix:p})};n.traverse(f=>{if(!f.isMesh||!f.geometry.attributes.normal||f.isSkinnedMesh||f.isInstancedMesh)return;let p=f.material;p!==t.paint&&!(p.transparent&&p.opacity>.12&&!p.map&&!p.isMeshBasicMaterial)||r(f.geometry,new Pt().multiplyMatrices(i,f.matrixWorld))});let l=$o[e];for(let f of[l.front,l.back]){let{radius:p,width:h}=Bs(l,f),u=f>0?l.rearTrack:l.frontTrack,d=new se(p,p,h,28).rotateZ(Math.PI/2);for(let m of[-1,1])r(d,new Pt().makeTranslation(m*u,p,f))}let a=Vs(s),c=new Q(a,o);return c.name="Eastbound recording",c.renderOrder=7,c}function Yf(){return new Rt({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`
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
    }`})}function hs(t,e){let o=document.createElement("canvas");o.width=t,o.height=e;let n=new fo(o);return n.colorSpace=Oe,{ctx:o.getContext("2d"),texture:n}}function ds(t,e,o,n,s,i,r,l=!1){let a=new Q(new ht(o,n),new rt({map:e,depthWrite:!1,transparent:!0,side:tt}));return a.position.set(s,i,r),a.rotation.y=Math.PI,l&&(a.rotation.x=-Math.PI/2),t.add(a),a}function Kf(){let t=new J;t.name="219 · timed gate";let{ctx:e,texture:o}=hs(768,144),n=ds(t,o,7.96,1.49,0,5.1,0),s=hs(512,256),i=s.ctx,r=i.createLinearGradient(0,0,0,256);r.addColorStop(0,"#c7ff58a8"),r.addColorStop(.56,"#bfff671e"),r.addColorStop(1,"#bfff6700"),i.fillStyle=r,i.fillRect(0,0,512,256),i.fillStyle="#edffae",i.fillRect(0,2,512,8),i.fillRect(0,16,512,3);for(let h=0;h<3;h++)i.strokeStyle="rgba(222,255,157,"+(1-h*.28)+")",i.lineWidth=8,i.beginPath(),i.moveTo(160,80+h*70),i.lineTo(256,38+h*70),i.lineTo(352,80+h*70),i.stroke();ds(t,s.texture,7.18,5.2,0,.039,-2.58,!0);let l=hs(128,512),a=l.ctx,c=a.createLinearGradient(0,0,128,0);for(let[h,u]of[[0,0],[.25,.17],[.4,.54],[.5,.98],[.6,.54],[.75,.17],[1,0]])c.addColorStop(h,"rgba(192,255,75,"+u+")");a.fillStyle=c,a.fillRect(0,0,128,512);for(let h of[-1,1])ds(t,l.texture,1.16,5,h*3.6,2.5,-.012);let f=-1;function p(h){if(h===f)return;f=h;let u=h===Ve.length-1;e.clearRect(0,0,768,144),e.fillStyle=u?"#ffdb55":"#d5ff57",e.beginPath(),e.roundRect(4,9,760,128,38),e.fill(),e.fillStyle="#12182a",e.beginPath(),e.roundRect(12,17,744,112,32),e.fill(),e.textAlign="center",e.textBaseline="middle",e.fillStyle=u?"#ffdb55":"#d5ff57",e.font="900 italic 91px Arial",e.fillText(u?"FINISH":"0"+(h+1),384,79);for(let d of[-1,1]){if(e.save(),e.translate(384,0),e.scale(d,1),u)for(let m=0;m<5;m++)for(let g=0;g<4;g++)(m+g)%2===0&&e.fillRect(205+m*25,23+g*25,25,25);else{e.beginPath(),e.roundRect(128,68,107,9,4),e.fill();for(let m of[258,303])e.beginPath(),e.moveTo(m,28),e.lineTo(m+26,28),e.lineTo(m+1,73),e.lineTo(m+26,118),e.lineTo(m,118),e.lineTo(m-25,73),e.fill()}e.restore()}n.material.map.needsUpdate=!0}return{gate:t,reset:p}}function Zf(t,e){let o=Yf(),n=[],{gate:s,reset:i}=Kf();e.add(s);let r;return function(a,c,f,p){r&&(r.visible=!1);let h=a.stage===5&&a.pace;if(s.visible=!!h,!h||(i(a.gate),h.hide))return;let u=h.rival.frames,d=ls(u,f);if(!d)return;let m=Math.hypot(d.x-a.x,d.z-a.z);m<2.6||m>132||d.z<a.z-22||(r=n[a.vehicleId],r||(r=n[a.vehicleId]=Of(c,a.vehicleId,o),t.add(r)),r.visible=!0,o.uniforms.fade.value=q((m-2.6)/4,0,1)*q((132-m)/33,0,1)*(p?.78:1),r.position.set(d.x,.028,d.z),r.rotation.y=-d.a)}}var Nc=`#paceStrip {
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
`;var io=t=>document.getElementById(t),Oo=(t,e)=>{t.textContent!==e&&(t.textContent=e)},In,Fe,Fc,g0,Uc,Ec,Ir=0;function Qc(){if(Fe)return;let t=document.createElement("style");t.textContent=Nc,document.head.append(t),Fe=document.createElement("div"),Fe.id="paceStrip",Fe.setAttribute("aria-hidden","true"),Fc=Array.from({length:10},()=>Fe.appendChild(document.createElement("i"))),io("mission").append(Fe),g0=Tt(io("hud"),"aside"),g0.id="paceIntro",g0.setAttribute("role","status");let e=Tt(g0,"span","portrait");e.dataset.face="1";let o=Tt(g0,"div");Uc=Tt(o,"b"),Ec=Tt(o,"p")}function Jf(t){if(!t.pace&&!Fe)return;let e=t.stage===5&&t.pace;if(e&&!Fe&&Qc(),!!Fe){if(!e){In&&(In=null,Fe.hidden=g0.hidden=!0,document.body.classList.remove("pacing"));return}if(g0.hidden!==t.moving&&(g0.hidden=t.moving),!(e===In&&Ir===t.gate)){if(Fe.hidden=!1,document.body.classList.add("pacing"),e!==In){let o=e.rival.kind==="line",n=e.rival.kind==="friend";g0.querySelector("span").hidden=!o,Oo(Uc,o?"윤별　·　야간 연습":n?"친구의 도전":"내 최고 기록에 도전"),Oo(Ec,o?"언니, 파란 차가 내 기록이야. 삼성역에서 만나!":e.rival.frames?"파란 차와 함께 연두색 문 열 개를 지나세요.":"게이트마다 두 기록의 차이를 알려 드려요.")}In=e,Ir=t.gate,Fc.forEach((o,n)=>o.className=n>Ir?"":n===Ir?"pending":e.splits[n].miss?"miss":"ok")}}}function Tt(t,e,o,n){let s=document.createElement(e);return n!==void 0&&(s.textContent=n),o&&(s.className=o),t.append(s),s}function ms(t,e,o,n){let s=Tt(t,"button",null,o);return s.id=e,s.type="button",s.onclick=n,s}var Wc=t=>t===0?"동점":n0(Math.abs(t))+"초 "+(t<0?"앞섬":"뒤짐");function $f(t,e,{begin:o,copy:n,cancelCopy:s,address:i,lite:r}){let l=t.pace,a=io("panel"),c=!!(l&&t.trialResult&&e==="end");if(a.classList.toggle("paceEnd",c),!l||(e==="pause"&&t.stage===5&&Oo(io("story"),"역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. "+(l.rival.frames?"파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. ":"친구가 보낸 구간 시간을 기준으로 비교합니다. ")+"차를 교체하면 새 기록을 시작합니다."),!c))return;io("shareGame").hidden=!0,Qc();let f=l.rival,p=l.splits.at(-1).total,h=f.kind==="best"?"내 최고 기록":l.label+"의 기록",u=l.record&&l.saved;Oo(a.querySelector("h2"),u&&l.prior?"최고 기록 경신":"삼성역 도착");let d=p===f.total?"같은 시간에 도착했어요":p<f.total?"조금 빠른 걸? 다음엔 운전도 부탁할게.":t.hits<10?"문을 놓치지 마. 하나에 오 초야!":t.mission.collisions?"부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.":t.mission.boosts?"한 번 더 달릴까? 가로등 켜지는 길을 따라와.":"길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!";Oo(io("story"),f.kind==="line"?"윤별　“"+d+"”":h+"과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.");let m=io("outcome"),g=m.querySelector(".reward");m.replaceChildren();let x=Tt(m,"section","paceCard"),b=Tt(x,"div","raceHead"),y=Tt(b,"div");Tt(y,"span","",t.vehicle.name+"　·　"+t.hits+" / 10 성공"),Tt(y,"b","",n0(p)+"초");let v=Tt(b,"div");Tt(v,"span","",h+"  "+n0(f.total)+"초"),Tt(v,"b",p<=f.total?"ahead":"behind",Wc(p-f.total));let w=Tt(x,"div","paceGates");w.setAttribute("role","group"),w.setAttribute("aria-label","구간별 기록");let T=Tt(x,"div","paceDetail"),z=P=>{let A=l.splits[P],M=A.total-f.splits[P].total;Oo(T,P+1+"번 "+(A.miss?"누락 +5초":"통과")+"　"+n0(A.total)+"초　·　"+Wc(M));for(let[S,B]of[...w.children].entries())B.setAttribute("aria-pressed",String(S===P))};for(let[P,A]of l.splits.entries()){let M=Tt(w,"button",A.miss?"failed":A.total<=f.splits[P].total?"early":"late",P+1);M.setAttribute("aria-label",P+1+"번 "+(A.miss?"게이트 누락":"게이트 통과")),M.onclick=()=>z(P)}if(z(9),Tt(x,"p","paceTotal","주행 "+n0(p-t.penalties*60)+"초 + 벌점 "+t.penalties+"초　·　충돌 "+t.mission.collisions+"회"),g)m.append(g);else if(!l.booked){let P=t.mission.collisions?"충돌 없이 완주하기":t.mission.recoveryCount?"도로 복귀 없이 완주하기":t.hits<10?"빠진 게이트 채우기":n0(l.line.total)+"초 안에 들어오기";Tt(m,"p","paceTip","빛보다 한 발　·　"+P)}let k=Tt(m,"div","paceActions"),I=Tt(k,"div","paceAgain");if(ms(I,"paceRetry","다시 달리기",()=>o("again")),(u||l.prior)&&ms(I,"paceBest","내 기록과 대결",()=>o("best")),l.key){let P=fs(i,t,l.key,r),A=fs(i,t,l.key.split("~",1)[0],r),M=P,S=ms(k,"paceShare","도전 링크 복사",()=>n(M,S));if(S.setAttribute("aria-live","polite"),l.hasTrail){let B=Tt(k,"label","shareTrace"),L=Tt(B,"input");L.type="checkbox",L.id="shareTrace",L.checked=!0,Tt(B,"span",null,"게임 속 주행 경로 포함");let R=Tt(k,"p","paceNote","차와 구간 시간도 함께 보내요.");L.onchange=()=>{s(),M=L.checked?P:A,S.textContent=L.checked?"도전 링크 복사":"짧은 링크 복사",R.textContent=L.checked?"차와 구간 시간도 함께 보내요.":"차와 구간 시간만 보내요."}}else Tt(k,"p","paceNote","차와 구간 시간만 공유해요.")}l.record&&!l.saved&&Tt(m,"p","paceNote","기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.")}export{uf as alleyDecor,J2 as callCamera,Z2 as callHUD,A2 as castView,U2 as createGarage,ga as createHead,Il as drivingSuit,lf as echoScene,vr as equipWheel,mf as hallMap,Yc as lineMotion,Qf as openPace,Lf as openSummer,Jf as paceHud,$f as pacePanel,Zf as paceScene,of as paperCamera,ef as paperScene,X2 as poseLastCall,us as readChallenge,g2 as runner,_l as seatedAscent,Bf as steelScene,Ic as stories,Hf as summerHUD,Wf as summerPanel,Rf as summerScene};
