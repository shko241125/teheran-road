import{$ as oo,$b as ho,A as U1,Ab as qt,Ac as xe,Ad as x0,B as dt,Bb as fo,Bc as at,Bd as I,C as Q0,Ca as Dt,Cc as K0,Cd as H,D as j0,Dc as un,Dd as l0,E as o0,Ea as le,Ec as uo,Ed as wn,F as eo,Fa as $0,Fc as Ge,G as Pt,Ga as fe,Gb as $o,Gc as wt,H as N1,Ha as H0,Hc as Mt,I as d0,Ia as xt,Ic as mo,Id as xo,J as Oo,Ja as bt,Jc as Y0,Jd as t0,K as F0,Ka as pe,Kc as J0,L as E1,La as gt,Lc as mn,M as $,Ma as vt,Mc as t1,Md as bo,N as Qo,Na as jt,O as O1,Oa as tn,Ob as an,Oc as T0,P as V,Pa as he,Pb as sn,Pc as dn,Q as Q1,Qa as lo,Qc as be,R as J,Ra as ue,Rd as P0,S as Y1,Sd as De,Ta as Yo,U as nt,W as S0,Wb as rn,Wc as Tt,X as O,Xb as cn,Y as n0,Ya as me,Yb as po,Z as X1,Za as de,Zb as Ko,Zc as xn,_ as c0,_d as Mn,aa as ie,ac as ln,bc as fn,ca as Z1,cb as Xo,cc as pn,da as f0,dc as yt,ea as no,fc as hn,ga as Ct,ha as ao,i as mt,ia as A0,j as No,ja as Bt,k as W1,ka as It,kb as en,ld as bn,m as Wt,ma as so,n as D,na as ro,oa as $1,od as gn,pa as Nt,q as Q,qa as ce,ra as Gt,rc as Jo,s as Ut,sa as io,t as Eo,ta as Y,ua as Z0,va as co,wb as on,wd as vn,xb as Zo,xd as yn,y as re,ya as K1,yb as nn,yd as s0,z as to,za as J1,zc as C0,zd as k0}from"./chunk-IP4FOONR.js";var{sin:hs,cos:us,PI:e1}=Math,y0=(t,o)=>Math.sign(t)*Math.abs(t)**o,Tn=t=>Math.max(0,Math.min(1,t)),B0=t=>{let o=Tn(t);return o*o*(3-2*o)};function tt(t,o){let f=t.length-1,n=0;for(;n<f-1&&o>t[n+1][0];)n++;let l=t[n],r=t[n+1],i=t[Math.max(0,n-1)],p=t[Math.min(f,n+2)],e=r[0]-l[0],a=Tn((o-l[0])/e),c=a*a*(3-2*a),s=[];for(let u=1;u<l.length;u++){let h=(r[u]-i[u])/(r[0]-i[0]),m=(p[u]-l[u])/(p[0]-l[0]);s.push(l[u]+(r[u]-l[u])*c+e*a*(1-a)*((1-a)*h-a*m))}return s}var o1=new Map;function ms(t){return o1.has(t)||o1.set(t,new d0(t)),o1.get(t)}var je;function n1(){return je||(je=new c0({vertexColors:!0,shininess:22,specular:2368298,side:$}),je.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},je)}function st(t=1){let o=[],f=[],n=[],l=[],r=[];function i(c,s){let[u,h,m,d=1]=c;o.push(u*t*.001,h*.001,m*.001);let b=ms(s);f.push(b.r*d,b.g*d,b.b*d)}function p(c,s,u,h,{flip:m=!1,loop:d=!1}={}){let b=m!==t<0;r.push({vertex:o.length/3,offset:n.length,n:c,m:s,reverse:b});for(let x=0;x<=s;x++){let g=x/s,v=o.length/3;for(let y=0;y<=c;y++){let w=y/c,T=u(w,g,y,x),M=o.length/3;if(i(T,typeof h=="function"?h(w,g,T):h),y&&x){let A=M-c-2,S=A+1,z=M-1;b?n.push(A,z,M,M,S,A):n.push(A,S,M,M,z,A)}}d&&l.push([v,v+c])}}function e(c,s,u,h=16,m=5,d=1){let b=new Pt(c.map(v=>new Y(...v))),x=b.computeFrenetFrames(h,!1),g=b.getSpacedPoints(h);p(m,h,(v,y,w,T)=>{let M=g[T],A=x.normals[T],S=x.binormals[T],z=typeof s=="function"?s(y):s,C=z*us(2*e1*v),k=z*hs(2*e1*v)*d;return[M.x+C*A.x+k*S.x,M.y+C*A.y+k*S.y,M.z+C*A.z+k*S.z,.92+.08*Math.cos(2*e1*v)]},u,{loop:!0})}function a(){let c=new o0;c.setAttribute("position",new V(o,3)),c.setAttribute("color",new V(f,3)),c.sheets=r,c.setIndex(n),c.computeVertexNormals();let s=c.attributes.normal,u=new Y,h=new Y;for(let[m,d]of l)u.fromBufferAttribute(s,m).add(h.fromBufferAttribute(s,d)).normalize(),s.setXYZ(m,u.x,u.y,u.z),s.setXYZ(d,u.x,u.y,u.z);return c}return{grid:p,cord:e,finish:a,get count(){return o.length/3}}}function kt(t,o,f){let n=new O(o,n1());return n.name=f,n.userData.keep=!0,t.add(n),n}var{sin:ct,cos:ge,PI:Lt,abs:Di,exp:kn}=Math,ds=2237233,ve=1382178,xs=11824193,bs=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function gs(t,o){let{grid:f,cord:n,finish:l}=st(t),r=o&&t<0,i=r?.743:o?.889:1,p=r?99:o?123:142,e=r?163:o?171:141,a=r?13:o?5:-5;function c(h,m,d=0){let[b,x,g]=tt(bs,m),v=y0(ge(h),.613),y=y0(ct(h),.733),w=1.7*ge(y*10.91-m*4.44)+1.32*ct(m*11.26+y*9.73),T=2.91*kn(-(((m-.29)/.08)**2)),M=e+m*p+y*(2.37+2.54*m),A=a+y*(b*i+1.19*ct(m*17.16+y*8.17))-3.76*y*kn(-((v/.32)**2));return[g+16-.00283*A*A+v*(x+d+w-T)-m*3.19,-M,A,.765+.15*v+.066*w-.124*T]}f(40,22,(h,m)=>c(h*Lt*2,m),(h,m)=>m<.109||m>.9?ve:o?3749440:3224131,{loop:!0});for(let h of[0,1])f(40,5,(m,d)=>{let[b,x,g]=c(m*2*Lt,h),v=d*.986;return[b+(59-b)*v,x-(h?2:-2)*ct(d*Lt),g+(a-g)*v]},ds,{loop:!0,flip:!h});function s(h,m,d=0){let b=1.39*h*(1-.14*m**8),x=.016+m*(.345-.095*h*h)+.03*ge(1.7*b),g=c(b,x,3.2+4.9*x+d);return g[1]+=6.89*(1-m),g[3]=.858+.13*ct(m*Lt)+.079*ge(4.1*b),g}f(26,11,(h,m)=>s(2*h-1,m),(h,m)=>m>.92?ve:3947339);let u=(h,m)=>Array.from({length:h+1},(d,b)=>m(b/h));for(let h of[.786,.966])n(u(19,m=>s(m*1.945-.972,h,.48)),h<.9?.66:1.26,h<.9?7758934:ve,27,5);for(let h of[-1,1])n(u(13,m=>c((.93+.046*ct(m*Lt))*h,.313+.632*m,1.39)),1.32,ve,19,5),n(u(13,m=>c(.853*h,.34+.603*m,.953)),.596,7298642,17,4);f(10,12,(h,m)=>{let d=s((h-.5)*.286,m*.747+.446,3.23+ct(Lt*m)*2.11);return d[0]+=m**4*5,d},(h,m)=>m>.63&&m<.8?o?xs:9733749:ve);for(let h of[-1,1]){let[m,d,b]=s(h*.483,.557,1.025);f(12,7,(x,g)=>{let v=2*Lt*x,y=Lt*(g*.963+.018);return[m+1.896*ge(y),d+4.64*ge(v)*ct(y),b+4.64*ct(v)*ct(y)]},(x,g)=>g>.288&&g<.46?6445147:ve,{loop:!0,flip:!0})}return l()}var a1=new Map;function go(t,o,f=!1){let n=o*(f?2:1);a1.has(n)||a1.set(n,gs(o,f)),kt(t,a1.get(n),"Canvas pouch")}function lt(t,o,f,n){let l=new dt;return l.position.set(o,f,n),t.add(l),l}function qe(t,o,f,n,l,r=.061,i=1,p=null){let e=o.geometry,a=e.attributes.position,c=new Uint16Array(a.count*4),s=new Float32Array(a.count*4);for(let d=0;d<a.count;d++){let b=Math.max(.024,r-.367*a.getZ(d)*i),x=(n.position.y-a.getY(d))/b,g=B0(.5+x*.5);if(p){let v=1-.68*B0(.5+a.getZ(d)/.115),y=v*(1-B0(Math.abs(x))),w=v*B0(x)+(1-v)*g;s[4*d]=Math.max(0,1-w-y),s[4*d+1]=w,s[4*d+2]=y,c[4*d+2]=s[4*d+2]?2:0}else s[4*d]=1-g,s[4*d+1]=g;c[4*d+1]=s[4*d+1]?1:0}e.setAttribute("skinIndex",new Gt(c,4)),e.setAttribute("skinWeight",new V(s,4)),e.translate(f.position.x,f.position.y,f.position.z);let u=[f.position,f.position.clone().add(n.position)].map(d=>new S0().makeTranslation(-d.x,-d.y,-d.z)),h=[f,n];p&&(h.push(p),u.push(u[1].clone()));let m=new It(e,o.material);return m.name=l,m.bind(new Bt(h,u),new S0),m.frustumCulled=!1,m.userData.keep=!0,t.add(m),m}var{cos:s1,sin:Et,PI:Ot}=Math,vs;function ys(){let{grid:t,cord:o,finish:f}=st();function n(r,i,p=0){let e=Math.max(0,1-r*r-i*i);return[r*(59+6*i),76*i+2,-52-26*e+30*r*r-6*i-p]}let l=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[r,i]of l.entries())t(48,i.length-1,(p,e,a,c)=>{let s=p*2*Ot,[u,h]=i[c],m=u*y0(s1(s),.87),d=u*y0(Et(s),.87),b=n(m,d,h);return b[3]=.8+.28*Et(Ot*e)+.064*s1(26*m)*Et(18*d),c||(b[2]-=r?0:14),b},(p,e)=>r===0?e<.47?2500398:1645089:e<.62?4211530:e<.89?2632499:1184799,{loop:!0});for(let[r,i,p]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let e=Array.from({length:41},(a,c)=>n(r*y0(s1(Ot*c/20),.87),r*y0(Et(Ot*c/20),.87),i));o(e,.998,p,66,5)}for(let r=-2;r<=2;r++){let i=(e,a,c)=>{let s=(e-.5)*(1.23-.106*r*r),u=r*.215-.063+.218*s*s+a;return n(s,u,10.91+(1-s*s)*c)};t(26,10,(e,a)=>i(e,(a-.5)*.157,6.872*Et(Ot*a)**1.06*Math.max(0,Et(Ot*e))**.51),(e,a)=>a>.79?2697776:5066578,{flip:!0});let p=Array.from({length:13},(e,a)=>i(a/12,.099,1.48));o(p,e=>.411+.83*Et(Ot*e),1710884,16,5)}for(let r of[-1,1])o([n(.036*r,.559,12.2),n(.18*r,.589,12.2)],1.59,15106882,5);return f()}function zn(t){kt(t,vs??(vs=ys()),"Ascent • impact pad")}function vo(t,o,f,n,l){let r=new $1(new ImageData(new Uint8ClampedArray([...f,255]),1,1));r.colorSpace=Ct,r.anisotropy=n,r.needsUpdate=!0;let i=0,p=!1,e=!1,a;async function c(u,h){let m=new Image;m.decoding="async",m.fetchPriority="high",m.src=u;try{await m.decode()}catch{h===2&&i<2&&!t.startsWith("data:")&&(window.addEventListener("online",s),e||(e=!0,a=setTimeout(s,3e3)));return}finally{h===2&&(p=!1)}i>=h||(i=h,r.dispose(),r.image=m,r.needsUpdate=!0,performance.mark(l+(h===1?"-small":"-full")),i===2&&(clearTimeout(a),window.removeEventListener("online",s)))}function s(){p||i===2||(clearTimeout(a),p=!0,c(t,2))}return c(o,1),s(),r}var Sn="data:image/webp;base64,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";var{sin:V0,cos:yo,PI:zt,abs:r1,exp:Ms}=Math,Yt=1185054,Qt=1843245,An=3159881,wo=4671569,i1=13529404,Ts=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],ks;function zs(){let{grid:t,cord:o,finish:f}=st(),n=(p,e)=>Array.from({length:p+1},(a,c)=>e(c/p)),l=p=>Ms(-p*p),r=(p,e,a=0)=>{let[c,s,u]=tt(Ts,e),h=y0(V0(p),.696),m=y0(yo(p),.678),b=(l((e-151)/17)+l((e-244)/24)+.76*l((e-51)/33))*(1.82*V0(13.1*p+.32*e)+1.13*V0(19*p-.196*e))+.92*yo(7.9*p+.162*e);return[h*(c+a+b),156-e+1.52*V0(7*p+.041*e)*r1(h),u+m*(s+a+b),.887+.093*b+.114*m]};t(64,58,(p,e)=>r(zt*2*p,e*306),(p,e)=>e<.04||e>.931?Qt:r1(V0(2*zt*p))>.87?2632764:3290182,{loop:!0,flip:!0});for(let p of[0,306])t(56,5,(e,a)=>{let[c,s,u]=r(2*zt*e,p);return[c*(1-.998*a),s+(p?-1:1)*V0(zt*a),u+(36-u)*a]},Qt,{loop:!0,flip:!p});function i(p,e,a=0){let c=p*2-1,s=2*e-1,u=1-.211*r1(s)**3.91;return[c*96*u,122-e*246-7.9*c*c+3.29*V0(c*zt),111+8.7*(1-c*c)-2.9*s**4-12.92*c**4+a,.92+.061*yo(11*c+e*7.31)]}t(38,42,(p,e)=>i(p,e),(p,e)=>p<.052||p>.948||e<.062||e>.934?Qt:2632504,{flip:!0});for(let p of[0,1]){let e=.02+.036*p,a=[...n(36,c=>i(e+(1-2*e)*c,e,1)),...n(35,c=>i(1-e,e+(1-2*e)*(c+.02)/1.02,1)),...n(26,c=>i(1-e-(1-2*e)*(c+.02)/1.02,1-e,1)),...n(35,c=>i(e,1-e-(1-2*e)*(c+.02)/1.02,1))];o(a,p?1.03:3.04,p?wo:Yt,139,6)}for(let p of[-1,1]){let e=function(h,m,d=0){let b=p*(1.151+.772*(1-h)**10+.205*h**8+.087*V0(h*5.3)+d);return r(b,10+282*h,m)};for(let h of[-.043,.043])o(n(31,m=>e(m,2.2,h)),2.87,Yt,61,7);o(n(32,h=>e(h,2.91)),1.94,6906730,61);let a=p<0?.195:.289,[c,s,u]=e(a,4.38);o([[c,s+7,u],[c+4*p,s+1,u+4],[c,s-8,u+2]],3.25,wo,8,6),o([[c,s+2,u+5],[c+8*p,s-15,u+6],[c+9*p,s-30,u],[c+5*p,s-27,u],[c+2*p,s-8,u+5]],1.57,i1,17,5);for(let h of[138,249]){let m=(d,b)=>r(p*(.646+1.83*d),h+b*25.4-5.1*V0(4.63*d),5.75);t(29,7,m,(d,b)=>b<.2||b>.8?Yt:Qt,{flip:p>0});for(let d of[.116,.86])o(n(19,b=>m(b,d)),.713,wo,28,4);for(let d of[0,.99])o(n(7,b=>r(p*(.73+b*.289),h+25.5*d-3,9)),2.72,6444891,9);for(let d of[.732,1.036])o(n(6,b=>r(p*d,h+25.5*b-3,9)),2.37,6444891,7);o(n(6,d=>r(p*.911,h+25.53*d-3,9.26)),1.81,i1,8)}t(18,21,(h,m)=>{let d=p*(1.506+.541*(h-.5));return r(d,171+m*91,5.31+6.13*V0(m*zt))},(h,m)=>m<.08?Yt:m<.16?11186357:m<.198?i1:Qt,{flip:p>0})}for(let[p,e,a]of[[65,71,43],[-54,78,38]])t(48,8,(c,s)=>{let u=2*zt*c,h=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(s*8)];return[e*h*y0(yo(u),.415),p+a*h*y0(V0(u),.403),122.63+(s>.55?3.23*V0((s-.55)*11):0)-52*Math.max(0,s-.75)*2]},(c,s)=>s<.581?Qt:s<.724?wo:Yt,{loop:!0,flip:!0});return f()}function Pn(t){kt(t,ks??(ks=zs()),"219 • field receiver")}function Cn(t,o){let{grid:f,cord:n,finish:l}=st();for(let i of[-1,1]){let p=[];for(let c=0;c<=8;c++){let s=c/4-1,u=(m,d,b)=>[m*i,d,b],h=(m,d,b,x)=>o(m,(d+s*b)*i,x).map(g=>g*1e3);p.push([u(93,158+s*13,138),u(135,141+s*12,83),u(157,128+s*12,49),u(168,127+s*13,5),u(161,134+s*13,-35),u(147+s*4,153+s*11,-60),h(441,88,7,.011),h(415,85,7,.012),h(391,84,8,.011),h(360,85,9,.013),h(328,89,11,.014),h(308,81,12,.014),h(284,78,12,.014),h(258,78,14,.013),h(243,76,12,.014),u(103+s*19,472-s*6,-27),u(102+s*19,481-s*5,4),u(102+s*18,471-s*5,41),u(101+s*17,453-s*4,66),u(89+s*18,415,92),u(76+s*16,395,119),u(68+s*15,371,142)])}let e=p.map(c=>c.map((s,u)=>[u,...s])),a=(c,s)=>tt(e[c],s*(e[c].length-1));f(8,72,(c,s,u)=>[...a(u,s),.76+.218*V0(c*zt)],c=>c<.14||c>.86?Qt:An,{flip:i>0});for(let c of[0,8,2,6])n(Array.from({length:49},(s,u)=>a(c,u/48)),c===0||c===8?1.78:.621,c===0||c===8?Yt:6707019,62,4)}let r=(i,p)=>o(285+11*p+1.58*V0(i*zt),-83+i*166,.024).map(e=>e*1e3);f(41,6,r,(i,p)=>p<.18||p>.82?Yt:An);for(let i of[.12,.88])n(Array.from({length:28},(p,e)=>r(e/27,i)),.872,5524296,36,4);kt(t,l(),"219 • padded straps")}var{sin:q0,cos:Le,PI:_0,exp:Ss,abs:Ni}=Math,Xt=t=>Ss(-t*t),Mo=1381922,As=2368563;var To=3618630,Bn=2697010,In=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],Ps=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],Cs=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function Bs(t){let o=st(t),{grid:f,cord:n}=o,l=[],r=[[0,0,0]],i=[-1],p=(x,g,v,y=0)=>{let w=r.length;return r.push([x*t,g,v]),i.push(y),w},e=(x,g,v=0)=>{let[y,w,T]=tt(Ps,g),M=Le(x),A=q0(x),S=2.77*Xt((g-57)/23)*Math.max(0,-A);return[y0(M,.81)*(y+v)+.85*q0(g*.066),-g,T+y0(A,.87)*(w+S+v)]};f(32,34,(x,g)=>{let v=2*_0*x,y=-33+136*g;return[...e(v,y,.37*q0(y*.65+1.83*v)),.817+.17*Math.max(0,Le(v))]},(x,g)=>g<.41?Mo:As,{loop:!0}),f(36,10,(x,g)=>e(x*_0*2,-20+31*g+5*q0(x*2*_0),2.1+1.46*q0(g*_0)),(x,g)=>g<.18||g>.82?To:Mo,{loop:!0}),f(14,7,(x,g)=>{let v=(x-.5)*1.57;return e(v,-14+19*g+5*q0(v),4.25+1.93*q0(g*_0)*q0(x*_0))},To);for(let x of[0,6.4])n(Array.from({length:8},(g,v)=>e(-.38+.12*v,x-11+.37*v,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){f(15,12,(v,y)=>{let w=Math.abs(v-.5)*2,T=33+10*w**2+(In[x][0]-28-15*w**2)*y,M=(x-1.5)*.479+(v-.5)*(.289+.193*y)*(.578+.42*q0(_0*y)),A=5.13*Xt((y-.72)/.273)+2.31*y;return[...e(M,T,.53+A*q0(_0*v)**.77*q0(_0*y)**.52),.767+.231*q0(_0*v)]},x%2?3552322:3158334);let g=Array.from({length:9},(v,y)=>e((x-1.5)*.477-.169-.046*q0(y*_0/8),32+y*6.1,1.07));n(g,.74,x%2?6443329:1316641,11,4)}let a=o.count;for(let[x,[g,v,y,w,T,M]]of In.entries()){let A=p(0,-g,M);p(0,-g-v,M,A),p(0,-g-v-y,M,A+1);let S=v+y+w,z=o.count,C=(k,P,B=0)=>{let G=T*(1.036-.197*P+.065*Xt((P-.44)/.082)+.071*Xt((P-.76)/.086)),F=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,P)-.854)/.146)**2)),j=G*F+B;return[Le(k)*j,-g-S*P,M+q0(k)*j*.944+(x-1.5)*1.68*P]};f(14,22,(k,P)=>{let B=.048*Le(P*79)*Xt((P-.45)/.109),G=C(_0*2*k,P,B*6),F=.95-.17*Xt((P-.45)/.041)-.16*Xt((P-.762)/.041)+B;return[...G,F]},(k,P)=>P>.835?Mo:Math.cos(k*2*_0)>-.07?Bn:1776677,{loop:!0});for(let k of[-1,1])n(Array.from({length:10},(P,B)=>C(k*1.234,.018+B*.101,.09)),.49,To,14,4);l.push([z,o.count,A])}let c=p(-10,-48,-23);p(-23,-72,-40,c),p(-28,-99,-48,c+1);let s=o.count,u=(x,g,v=0)=>{let y=34+g*85,[w,T,M]=tt(Cs,y);return[w+(M+v)*Le(x),-y,T+(M+v)*q0(x)]};f(19,26,(x,g)=>u(2*_0*x,g),(x,g)=>g>.682?Mo:Bn,{loop:!0}),n(Array.from({length:11},(x,g)=>u(-1.33,g*.087,.1)),.65,To,16,5),l.push([s,o.count,c]);let h=o.finish(),m=h.attributes.position,d=new Uint16Array(m.count*4),b=new Float32Array(m.count*4);for(let x=0;x<a;x++)b[x*4]=1;for(let[x,g,v]of l)for(let y=x;y<g;y++){let w=m.getY(y)*1e3,T=0;for(;T<2&&w<(r[v+T][1]+r[v+T+1][1])*.5;)T++;let M=v+T,A=B0(.5+(r[M][1]-w)/(T?13:21)),S=y*4;d[S]=A<1?i[M]:M,d[S+1]=A>0&&A<1?M:0,b[S]=A===1?1:1-A,b[S+1]=A===1?0:A}return h.setAttribute("skinIndex",new Gt(d,4)),h.setAttribute("skinWeight",new V(b,4)),{geometry:h,parents:i,joint:r}}var c1=new Map;function ko(t,o){c1.has(o)||c1.set(o,Bs(o));let{geometry:f,parents:n,joint:l}=c1.get(o),r=l.map(()=>new dt),i=[];for(let e=0;e<r.length;e++){let a=r[e],c=n[e];a.name=(o<0?"Left":"Right")+" glove "+e,a.position.fromArray(l[e]).multiplyScalar(.001),i.push(new S0().makeTranslation(-a.position.x,-a.position.y,-a.position.z)),e&&a.position.sub(new Y().fromArray(l[c]).multiplyScalar(.001)),(e?r[c]:t).add(a)}let p=new It(f,n1());p.name=o<0?"Left glove":"Right glove",p.userData.keep=!0,p.frustumCulled=!1,p.bind(new Bt(r,i),new S0),t.add(p),t.userData.grip=(e,a=e)=>{for(let c=0;c<4;c++){let s=1+c*3,u=c?e:a;r[s].rotation.set((1.5-c)*.036*(1-u),0,-o*(.046+(.85+c*.064)*u)),r[s+1].rotation.z=-o*(.054+1.28*u),r[s+2].rotation.z=-o*(.026+.875*u)}r[13].rotation.set(-.23*e,.27*o*e,-o*.096),r[14].rotation.set(-.416*e,0,.122*o*e),r[15].rotation.x=-.194*e},t.userData.grip(.267)}var Is=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],Gs=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function l1(t,o,f,n,l){let r=tt(t?Gs:Is,o),i=n?-l:l;return r[(n?0:2)+(i>0?1:0)]+i*f*r[4]}var{abs:Xi,sin:L0,cos:X0,PI:g0,exp:h1}=Math,Gn=1316386,Dn=2301736,Ds=3354683,jn=4736338,js=4405568,qn=12348983,qs=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],Ls=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function Fn(t,o,f,n=0){let[l,r,i]=tt(t,o),p=L0(f),e=X0(f),a=y0(p,.843),c=y0(e,.787),s=(i-r)*.5-c*((i+r)*.5+n),u=B0((-o-12)/41),h=.103*h1(-(((s+18)/39)**2))*(1-.7*p),m=l*(1+u*(.095*e-.06-h))+n,d=a*m-8*u*B0((-s-104)/78)+2.1*u*e,b=u*(8.2*B0((-s-149)/49)+2.3*B0((s-41)/30));return[d,o+b,s]}var ft=(t,o,f=0)=>Fn(qs,t,o,f),f1=(t,o,f=0)=>Fn(Ls,t,o,f),Ln=(t,o=42)=>Array.from({length:o+1},(f,n)=>t(n*2*g0/o));function Fs(t=1){let{grid:o,cord:f,finish:n}=st(t);o(52,50,(e,a)=>{let c=-78+177*a,s=e*2*g0,u=.77*X0(c*.321+.37*L0(s*7))*h1(-(((c-16)/32)**2));return[...ft(c,s,u),.92+.066*L0(4*s+c*.051)+u*.054]},(e,a)=>a<.42?Dn:Ds,{loop:!0}),o(54,16,(e,a)=>f1(-92+25*a,2*g0*e),Gn,{loop:!0}),o(54,5,(e,a)=>f1(-84+8*a,2*g0*e,1.21),jn,{loop:!0}),o(54,2,(e,a)=>{let[c,s,u]=f1(-92,2*g0*e);return[c*(1-.997*a),s,-62+(u+62)*(1-.997*a),.73]},Gn,{loop:!0}),o(56,12,(e,a)=>{let c=e*g0*2,s=B0((X0(c)-.31)/.61),u=B0((-X0(c)-.19)/.69),m=-74+(-58+17.9*s+31.9*u+74)*a;return[...ft(m,c,1.9+2.1*L0(a*g0)),.83+.16*L0(g0*a)]},2368817,{loop:!0}),f(Ln(e=>ft(-58+17.9*B0((X0(e)-.31)/.61)+31.9*B0((-X0(e)-.19)/.69),e,2.24)),1.08,jn,64),o(50,15,(e,a)=>{let c=e*2*g0,s=52+a*43+6*X0(c),u=2.2+4.1*L0(g0*a)-5.8*B0((a-.84)/.16);return[...ft(s,c,u),.83+.17*L0(a*g0)]},(e,a)=>a>.88?Dn:3157817,{loop:!0}),o(52,5,(e,a)=>ft(95+6*X0(2*g0*e)-16*a,2*g0*e,-3.5-12*a),1447456,{loop:!0}),f(Ln(e=>ft(54+6*X0(e),e,3)),1.26,1710115,49);let l=(e,a,c=0)=>ft(e,a,2.7+3.94*h1(-((a/.319)**2))+c);o(16,32,(e,a)=>l(-37+131*a,(e-.5)*.98),2434100);let r=[65,44,23,4,-12,-25,-34],i=[.635,.63,.625,.583,.543,.502,.459];for(let e of[-1,1]){let a=c=>e*(.412+.132*c);o(11,32,(c,s)=>{let u=-38+105*s,h=a(s)+e*(.51+.136*Math.sin(g0*s))*c;return l(u,h,1.95+.59*L0(g0*c))},js);for(let c of[.048,.44]){let s=Array.from({length:17},(u,h)=>l(-37.4+104*h/16,a(h/16)+e*c,2.29));f(s,.73,c>.3?8218712:1513253,22,4)}for(let[c,s]of r.entries()){let u=e*i[c],h=(y,w,T)=>y.map((M,A)=>(M-w[A])/T),m=h(l(s+.2,u,3),l(s-.2,u,3),.4),d=h(l(s,u+.006,3),l(s,u-.006,3),.012),b=Math.hypot(...m),x=m.reduce((y,w,T)=>y+w*d[T],0)/b,g=Math.sqrt(Math.max(1,Math.hypot(...d)**2-x**2));if(o(14,5,(y,w)=>{let T=g0*2*y,M=2.3+2.17*w,A=M*X0(T)/g;return l(s+(M*L0(T)-x*A)/b,u+A,3+L0(w*g0)*.981)},c<2?qn:8746339,{loop:!0}),c===r.length-1){e===1&&f(Array.from({length:12},(y,w)=>l(s,u*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let v=Array.from({length:11},(y,w)=>{let T=w/10,M=L0(T*g0),A=s*(1-T)+r[c+1]*T,S=u*(1-T)-e*i[c+1]*T;return l(A,S,4.73+M*(e===1?4.95:1.63))});f(v,1.87,c===0?9327670:5589330,13,6)}}o(8,23,(e,a)=>ft(-32+117*a,g0+(e-.5)*.362,4.8+1.07*X0((e-.5)*g0)),2697520),f([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,qn,18,7,1.43);for(let e of[-1,1]){for(let a of[0,.091])f(Array.from({length:18},(c,s)=>{let u=s/17;return ft(-48+u*103,e*(1.107+1.18*u+.14*L0(g0*u)+a),2.66)}),.64,a?8614507:6509651,24,4);o(8,22,(a,c)=>{let s=1.14+1.2100000000000002*c,u=-41+a*9.75+c*72;return ft(u,s*e,2.29+L0(g0*a))},4866372)}function p(e,a,c,s,u,h=0){let m=X0(u),d=L0(u);o(16,5,(b,x,g,v)=>{let y=b*2*g0,w=[.85,.98,1,.96,.85,.01][v],T=c*w*y0(L0(y),.48),M=s*w*y0(X0(y),.48),A=[-87.4,-89.8,-94.7,-97.9,-99,-99][v];return[e+T*m-M*d,A+x*h,a+M*m+T*d,.93-.17*x]},1644578,{loop:!0})}for(let e of[-1,1]){for(let[a,c]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let s=a===8;p((s?29:a===0?24:a===1?29:a===2||a===3?31:38)*e-(s?4:0),c,9.45,9.4,-e*.236,s?5:0),a!==3&&p(e*(a===0?8.5:13.2)-(s?4:0),c-2,a===0?6.54:10.4,7.7,.372*e,s?4:0)}p(e*11-6,-187,11,9,.191*e,8)}return n()}var p1=new Map;function zo(t,o){return p1.has(o)||p1.set(o,Fs(o)),kt(t,p1.get(o),"field boot")}var Hs;function Vs(){let{sin:t,cos:o,exp:f,abs:n,PI:l}=Math,r=b=>f(-b*b),i=[],p=[],e=[],a=new d0(14459266),c=new d0(7025705),s=new d0,u=76,h=44;for(let b=0;b<=h;b++){let x=b/h,g=465+x*146;for(let v=0;v<u;v++){let y=v*2*l/u,w=t(y),T=o(y),M=n(w),A=Math.max(0,T),S=Math.acos(T),z=r((S-.256-1.81*x)/.183)*r((x-.435)/.496),C=r((S-.544-1.856*x)/.273),k=r(M/.285)*r((x-.362)/.136)*A,P=3.51*z+1.738*k-1.513*C,B=r((x-.699)/.191),G=r(x/.211),F=40.25+15.3*G+7.29*B+2.74*x+P,j=41.35+9.21*G+6.28*B+6.18*r((x-.545)/.133)*A+2.45*x+P,L=w*F,R=-T*j+2.25-12.1*x+3.61*t(x*l);i.push(L*.001,g*.001,R*.001);let _=528+33*(1-A)+7*M-g,K=1/(1+f((_-6)/6.8)),U=1/(1+f((g-489+10*A)/6)),N=.016*t(3.17*L+2.35*g)*o(R*1.07),X=.102+.714*K+.37*U+.113*C-.059*z+.033*k+N;if(s.copy(a).lerp(c,Math.min(1,X)),p.push(s.r,s.g,s.b),b){let Z=b*u+v,a0=b*u+(v+1)%u;e.push(Z-u,Z,a0,a0,a0-u,Z-u)}}}let m=new o0;m.setAttribute("position",new V(i,3)),m.setAttribute("color",new V(p,3)),m.setIndex(e),m.computeVertexNormals();let d=new c0({vertexColors:!0,specular:2167826,shininess:24,side:$});return{geometry:m,material:d}}function ye(t){let{geometry:o,material:f}=Hs??(Hs=Vs()),n=new O(o,f);n.userData.keep=!0,t.add(n)}var Hn="./media/haesol-gear.jpg?v=27acb1399be4";var Zt=2369078,R0=1448229,Co=7172483,He=13984043,Ao=1250334,_e=3158077,Ve=2764869,So=(t,o)=>Math.sign(t)*Math.pow(Math.abs(t),o),Po=.001398,Fe,_s,u1=()=>_s??(_s=x0(7667703));function I0(t,o=0,f=0,n=0){let l=new J;return t.add(l),l.position.set(o,f,n),l}function Vn(){if(Fe)return Fe;let t=vo(Hn,Sn,[65,68,83],8,"gear");return Fe=new c0({map:t,specular:1512481,shininess:16,side:$}),Fe.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 patchTint=panel;`),o.fragmentShader=`varying vec4 patchTint;
`+o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},Fe}function m1(t,o){let f=0;for(;f<t.length-2&&t[f+1][0]<o;)f++;let n=t[f],l=t[f+1],r=D((o-n[0])/(l[0]-n[0]),0,1),i=t[Math.max(0,f-1)],p=t[Math.min(f+2,t.length-1)],e=a=>{let c=n[a]??0,s=l[a]??0,u=s-c,h=.5*(s-(i[a]??0)),m=.5*((p[a]??0)-c);return c+u*r*r*(3-2*r)+r*(1-r)*(h*(1-r)-m*r)};return[e(1),e(2),e(3),e(4),e(5)]}function et(t,o,f,{side:n=1,power:l=.9,color:r=Zt,crease:i=0,panels:p,warp:e,lining:a=null,surface:c=null,nu:s=24,nv:u=28}={}){let h=[],m=[],d=[],b=[],x=new d0;function g(z,C,k=0){let[P,B,G,F,j]=m1(f,z),L=Math.cos(C),R=Math.sin(C),_=So(R,l),K=So(L,l),U=i*(.43*Math.sin(z*.171+R*2.91+L*5.4)+.31*Math.cos(z*.307+R*4.64-L*2.14)+.226*Math.sin(z*.072+5*C)),N=e?.(z,L,R,_)||{},X=k+U*(N.wrinkle??1)+(N.swell||0),Z=F*Po+_*(P*Po+X),a0=j*.001-K*((L>0?B:G)*.001+X);return[Z*n,(o-z-(N.hem||0))*Po,a0]}let v=f[0][0],y=f.at(-1)[0];for(let z=0;z<2;z++){let C=z===0;for(let k=0;k<=u;k++){let P=v+(y-v)*k/u;for(let B=0;B<=s;B++){let G=(B/s-.5+z)*Math.PI,F=Math.cos(G),j=So(Math.sin(G),l),L=p?.(P,j,C,F)||{},[R,_,K]=g(P,G);h.push(R,_,K),m.push((L.x||354)/1246,1-(L.y??P)/1263),x.setHex(L.color??r),L.shade!==void 0&&x.multiplyScalar(L.shade);let U=(L.opacity??(p?.956:0))*D((Math.abs(F)-.065)/.31,0,1);d.push(x.r,x.g,x.b,U);let N=h.length/3-1;if(B&&k){let X=N-s-2,Z=N-s-1,a0=N-1;n>0?b.push(X,Z,N,N,a0,X):b.push(X,a0,N,N,Z,X)}}}}if(a!==null){let z=s*2,C=z+1,k=h.length/3,P=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,a],[11,-.0074,0,a],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let B=0;B<P.length;B++){let[G,F,j,L]=P[B];for(let R=0;R<=z;R++){let _=(R/s-.5)*Math.PI,K=g(v+G,_,F);if(h.push(K[0],K[1]+j,K[2]),m.push(R/z*.66,B*.121),x.setHex(L),d.push(x.r,x.g,x.b,0),R>0&&B>0){let U=k+B*C+R;b.push(U-C-1,U-1,U,U,U-C,U-C-1)}}}}for(let z of[!1,!0]){if(a!==null&&!z)continue;let C=[];for(let L=0;L<2;L++){let R=(L*(u+1)+(z?u:0))*(s+1);for(let _=0;_<s;_++)C.push(R+_)}let k=h.length/3,P=0,B=0,G=0;x.setHex(r);for(let L of C){let[R,_,K]=h.slice(L*3,L*3+3);h.push(R,_,K),P+=R,B+=_,G+=K,m.push(.29,.6),d.push(x.r,x.g,x.b,0)}let F=C.length,j=k+F;h.push(P/F,B/F,G/F),m.push(.29,.6),d.push(x.r,x.g,x.b,0);for(let L=0;L<F;L++){let R=k+L,_=k+(L+1)%F;z===(n===1)?b.push(j,R,_):b.push(j,_,R)}}let w=new o0;if(w.setAttribute("position",new V(h,3)),w.setAttribute("uv",new V(m,2)),c){let z=new Float32Array(d.length/4*3);for(let C=0,k=0;C<d.length;C+=4)z[k++]=d[C],z[k++]=d[C+1],z[k++]=d[C+2];w.setAttribute("color",new j0(z,3))}else w.setAttribute("panel",new V(d,4));w.sheets=[0,1].map(z=>({vertex:z*(s+1)*(u+1),offset:z*6*s*u,n:s,m:u,reverse:n<0})),w.setIndex(b),w.computeVertexNormals();let T=w.attributes.normal,M=new Y,A=new Y,S=(s+1)*(u+1);for(let z=0;z<=u;z++)for(let C of[0,s]){let k=z*(s+1)+C,P=z*(s+1)+S+s-C;for(let B of[T,w.attributes.color])B&&(M.fromBufferAttribute(B,k).add(A.fromBufferAttribute(B,P)),B===T?M.normalize():M.multiplyScalar(.5),B.setXYZ(k,M.x,M.y,M.z),B.setXYZ(P,M.x,M.y,M.z))}return s0(t,w,c||Vn()),(z,C,k=.0018,P=!1)=>{let[B,,,G]=m1(f,z),F=Math.asin(So(D((C-G)/B,-1,1),1/l));return g(z,P?Math.PI-F:F,k)}}function b0(t,o,f,n,l=18){let r=new Pt(o.map(i=>new Y(...i)));return s0(t,new ce(r,l,f,5),k0(n))}function Rs(t,o,f,n,l,r,i,p=1){let[e,a,c,s]=i,u=new f0(l,r),h=u.attributes.uv;for(let m=0;m<4;m++)h.setXY(m,(e+(c-e)*h.getX(m))/1246,1-(a+(s-a)*(1-h.getY(m)))/1263);u.setAttribute("panel",new V(Array(4).fill([1,1,1,1]).flat(),4)),s0(t,u,Vn(),o,f,n).rotation.y=p>0?0:Math.PI}function _n(t){let o=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],f=s=>m1([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],s)[0],n=et(t,565,o,{color:Zt,crease:.0047,nu:46,nv:66,power:.89,panels:(s,u,h,m)=>{let d=h?355-f(s)*u:888+.927*f(s)*u,b=Math.abs(u);return{x:d,color:s<324?He:Zt,opacity:b>.91?.58:.986}},warp:(s,u,h,m)=>({wrinkle:.6+.53*(s>370),swell:s>290&&s<425?.0033*Math.cos(m*8)*Math.abs(u):0})});et(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:R0,nu:82,nv:38,warp:(s,u,h)=>({hem:(5.41*Math.max(0,u)**3-2.77*h+1.46*Math.cos(4*h))*(281-s)/84,swell:86e-5*Math.cos(59*Math.acos(u))+.00162*Math.cos(.386*s+4*h)}),panels:(s,u,h,m)=>({x:355-21*u,y:D(s,212,228),opacity:.36,color:s<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(m))})});let l=et(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:He,lining:3744561,crease:.00285,nu:48,nv:30,warp:(s,u,h,m)=>({hem:(Math.max(0,u)**7*66+4.2*h+1.82*Math.sin(7.1*m))*Math.max(0,1-(s-181)/90),swell:-.008*Math.max(0,u)**4+.001*Math.sin(s*.7)}),panels:(s,u,h)=>({x:h?355-u*58:896+u*56,y:h?Math.max(202,s+Math.max(0,1-Math.abs(u)*1.8)*21):Math.max(191,s),opacity:.86})});for(let s of[-1,1]){let u=Array.from({length:71},(m,d)=>l(185,s*62.02*Math.sin(Math.PI*d/70),87e-5,d>35));b0(t,u,84e-5,10897955,76);let h=Array.from({length:27},(m,d)=>l(182+3.58*d,s*4.4,.00332));b0(t,h,.0031,R0,31)}let r=Array.from({length:28},(s,u)=>280+u*9.4),i=(s,u)=>r.map(h=>n(h,s,u));b0(t,i(0,.0036),.0043,R0,34);for(let s of[-1,1]){b0(t,i(s*5,.0021),.0011,11224604,28);let u=Array.from({length:10},(y,w)=>n(422+9.02*w,s*(63+w*1.96),.0048));b0(t,u,.0041,Zt,12);let[h,m,d]=u[0];I(t,h,m-.012,d-.002,.008,.03,.007,R0,.002);let[b,x,g]=n(326,89*s,.017),v=I(t,b,x,g,.044,.032,.013,R0,.004);v.rotation.y=-.473*s,v.rotation.z=.23*s,I(t,b,x,g-.007,.036,.007,.005,Co,.001).rotation.y=-.473*s}Cn(t,n);let p=n(290,0,.026);I(t,0,p[1],p[2]-.005,.046,.023,.016,R0,.004);for(let s of[-1,1])I(t,s*.017,p[1],p[2]-.013,.005,.021,.003,Co);let e=n(310,0,.008);I(t,...e,.009,.031,.006,5198690,.002);let a=I0(t,...n(262,-77,.035));a.rotation.y=.49,I(a,0,0,0,.054,.074,.032,R0,.009),I(a,0,.003,-.016,.045,.057,.008,_e,.004);for(let s=0;s<5;s++)I(a,0,-.011+s*.005,-.021,.036,.002,.003,Ao);I(a,.011,.02,-.022,.014,.003,.003,u1()),l0(a,[-.019,.016,.003],[-.019,.064,.001],.004,R0),t0(a);let c=[];for(let s=0;s<=84;s++){let u=s/84,h=u*2*Math.PI*13;c.push([a.position.x-.054*u+.005*Math.cos(h),a.position.y-.029-.132*Math.sin(u*2.41),a.position.z-.062*Math.sin(u*2.6)+.006*Math.sin(h)+.066*u])}b0(t,c,.0029,R0,126)}function Ws(t){let o=I0(t,0,.275,.104);Pn(o),Rs(o,0,.064,.1235,.117,.051,[860,308,942,344]),I(o,0,.099,.125,.052,.004,.004,u1(),.001);for(let f of[-1,1])for(let n of[.093,.041,-.028,-.08])H(o,f*.059,n,.123,.00276,.00276,.0017,5591908);for(let f=0;f<6;f++)I(o,-.031,-.065+.009*f,.124,.082,.004,.003,Ao,.001);I(o,.043,-.048,.126,.038,.033,.004,R0,.002);for(let f=0;f<4;f++)I(o,.032+f*.0074,-.048,.13,.003,.017,.001,f>2?12153154:u1());l0(o,[.08,.111,.074],[.1,.232,.084],.0044,Ao),l0(o,[.08,.111,.074],[.087,.153,.078],.0094,_e),l0(o,[.086,.149,.078],[.087,.156,.078],.0096,Co),H(o,.1,.232,.084,.0054,.0054,.0054,Ao),b0(o,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,R0),t0(o)}function Us(t){et(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:Ve,nu:36,nv:23,panels:(o,f,n)=>({x:n?354-103*f:888+103*f,y:o,opacity:.95})}),et(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:_e,nu:36,nv:8,panels:(o,f,n)=>({x:n?358-106*f:895+106*f,y:D(o,531,550),opacity:.88})}),I(t,0,.034,-.112,.062,.041,.016,R0,.005);for(let o of[-1,1])I(t,.026*o,.034,-.122,.007,.038,.003,Co,.001),I(t,.075*o,.034,-.102,.013,.055,.012,Ve,.002).rotation.y=-o*.426,I(t,.081*o,.033,.108,.015,.057,.012,Ve,.002).rotation.y=o*.489,I(t,.152*o,.038,.023,.037,.058,.077,R0,.007),I(t,.172*o,.04,.023,.008,.04,.063,_e,.002)}function Rn(t,o,f=!1){let n=lt(t,.171*o,289*Po,.005),l=lt(n,0,-.263,0),r=I0(l,0,-.227,0),i=(e,a,c,s)=>{let u=e>330&&e<344||e>352&&e<366;return{x:l1(!1,e-4*a,a,c,o),y:e-4*a,color:u?14538187:!c&&e>433&&e<517?_e:He,opacity:e>244&&e<577?u?.36:.89:.27}},p=new J;et(p,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:o,power:.952,color:He,crease:.0041,nu:24,nv:82,panels:i,warp:(e,a,c)=>({wrinkle:e>597?.18:e>406?.87+.46*Math.cos(c*2.74):e>329&&e<366?.32:.721,swell:-.00382*Math.exp(-(((e-463)/8)**2))*Math.max(0,a)+.00123*Math.sin(c*8.7)*Math.max(0,a)})}),qe(t,p.children[0],n,l,o<0?"Left sleeve":"Right sleeve",.071);for(let e of[333,352])et(n,276,[[e,40,64,68],[e+1,41,65,69],[e+11,41,65,69],[e+12,39,64,67]],{side:o,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(a,c,s)=>({hem:-5*s}),panels:(a,c,s)=>({x:s?210-19*c:750+19*c,y:340-6*c,opacity:.215})});I(n,.051*o,-.026,.004,.011,.045,.057,9912105,.003),I(n,.056*o,-.025,.005,.004,.038,.051,He,.002);for(let e=0;e<2;e++)I(n,.059*o,-.032+e*.01,.004,.002,.004,.029,e?Zt:15656139);return et(l,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:o,color:Zt,nu:25,nv:12,panels:e=>({color:e<582?10307628:e>605?R0:Zt,opacity:0,shade:.84+.16*Math.sin(e*1.04)})}),f||ko(r,o),{shoulder:n,elbow:l,hand:r}}function Ns(t,o){let f=new J,n=lt(t,o*.081,-.031,0),l=lt(n,0,-.416,0),r=lt(n,0,-.416,0),i=I0(l,0,-.395,0),e=et(f,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:o,power:.924,color:Ve,crease:.0043,nu:30,nv:112,panels:(a,c,s)=>{let u=s?Math.abs(((Math.abs(a-883)/60)**3+(Math.abs(c)/.821)**3)**.3333333333333333-1):9;return{x:l1(!0,a,c,s,o),y:a,opacity:.916-.312*Math.exp(-890*u*u),color:u<.078?7823185:Ve}},warp:(a,c,s)=>({wrinkle:.8+.4*Math.exp(-(((a-844)/54)**2)),swell:.0038*Math.max(0,c)*Math.exp(-(((a-883)/49)**4+(s/.85)**4))})});return qe(t,f.children[0],n,l,"Patrol • articulated trousers",.102,-1,r),go(n,o),b0(n,[e(667,61,.001),e(763,55,.002),e(804,49,.001)],.0016,6705474),zo(i,o),{thigh:n,shin:l,foot:i,kneeGuide:r}}function Wn(t,o){_n(t),Ws(t),Us(o),ye(t);let f=[];for(let n of[-1,1]){let l={...Ns(o,n),...Rn(t,n)};for(let r of Object.values(l))t0(r);f.push({s:n,...l})}return t0(t),t0(o),f}function Es(t){let o=I0(t,0,-.644,0);_n(o),ye(o);let f=[-1,1].map(n=>{let{shoulder:l,elbow:r,hand:i}=Rn(o,n,!0);return i.removeFromParent(),r.removeFromParent(),o.add(r),t0(l),t0(r),{side:n,shoulder:l,elbow:r}});return t0(o),f}var d1=1317156;var Os=12078881,Qs=16092475,Ys=11978442;function we(t,o,f,n,l=[1,0,0],r=.005){let i=new Pt(o.map(h=>new Y(...h))),p=new Y(...l).normalize(),e=[],a=[],c=Math.max(9,o.length*3);for(let h=0;h<=c;h++){let m=i.getPoint(h/c),d=i.getTangent(h/c),b=new Y().crossVectors(d,p).normalize().multiplyScalar(r*.5),x=new Y().crossVectors(b,d).normalize().multiplyScalar(f*.5);for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let y=m.clone().addScaledVector(x,g).addScaledVector(b,v);e.push(y.x,y.y,y.z)}if(h)for(let g=0;g<4;g++){let v=h*4+g,y=h*4+(g+1)%4;a.push(v-4,y-4,y,v-4,y,v)}}let s=4*c;a.push(2,1,0,0,3,2,s,s+1,s+2,s+2,s+3,s);let u=new o0;return u.setAttribute("position",new V(e,3)),u.setIndex(a),u.computeVertexNormals(),s0(t,u,k0(n))}function Bo(t,o,f,n,l,r=Qs){let i=I0(t,o,f,n);i.rotation.z=l,b0(i,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,r,30),l0(i,[.02,-.064,0],[.022,-.011,0],.0042,Ys),l0(i,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let a=0;a<5;a++)l0(i,[.021,-.026-a*.0038,0],[.021,-.0272-a*.0038,0],.0077,d1);return H(i,.02,-.064,0,.006,.007,.006,r),H(i,.02,-.064,-.0055,.0025,.0025,.0016,d1),t0(i),i}function Un(t,o){let f=[];for(let e of[-1,1]){let a=Bo(t,e*.137,-.003,-.082,-e*.23,e===1?15430950:10010571);a.rotation.y=-e*.61;let c=Bo(t,e*.142,-.006,.084,e*.19,e===1?10986668:3055559);c.rotation.y=e*.53;let s=[[[e*.109,.044,-.095],[e*.123,.01,-.114],[e*.156,-.005,-.08],[e*.174,-.003,-.035],[e*.165,.035,-.027]],[[e*.168,.035,.038],[e*.169,-.007,.063],[e*.137,-.008,.101],[e*.088,.002,.127],[e*.077,.048,.106]]];for(let u of s){b0(t,u,.005,d1,18);for(let h of[u[0],u.at(-1)])I(t,...h,.019,.031,.014,Os,.004)}f.push({front:a,rear:c,s:e,velocity:0,swing:0})}let n=[],l=k0(3617082);for(let{thigh:e,s:a}of o){let c=[[-.103,.011,.015],[.105,.01,.075]];for(let s=0;s<2;s++){let[u,h,m]=c[s],d=new Y(m*a,h,u),b=new Y(a*(s===0?-.044:.025),-.137,s===0?-.082:.094),x=s0(t,new Q0(.024,1,.008),l);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:e,start:d,local:b,strap:x})}}let r=new Y(0,1,0),i=new Y,p=new Y;return(e,a,c,s,u,h)=>{for(let m of n)p.copy(m.local).applyQuaternion(m.thigh.quaternion).add(m.thigh.position),i.subVectors(p,m.start),m.strap.position.copy(m.start).lerp(p,.5),m.strap.scale.y=i.length(),m.strap.quaternion.setFromUnitVectors(r,i.normalize());for(let m of f){let d=s*.29*Math.cos(c-.22)*m.s+.09*u+.14*h+.017*Math.sin(2.43*a),b=Math.min(e,.09);for(;b>0;){let x=Math.min(.01,b);m.velocity+=((d-m.swing)*135-m.velocity*14)*x,m.swing+=m.velocity*x,b-=x}m.front.rotation.x=.24+m.swing*.7,m.rear.rotation.x=-.24+m.swing*.8}}}var m0=1448486,Nn=3160135,St=2435637,$t=12999466,Te=15499582,We=11254204,Go=15722190,x1=2380138,Do=1518915,Me=1057073,Xs=8548702,Zs=1448227,{sin:rt,cos:Ft,abs:jo,PI:En}=Math,w0=t=>Math.exp(-t*t),Re,Io;function $s(){return Re||(Re=new c0({vertexColors:!0,side:$,shininess:17,specular:2106411}),Re.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},Re)}function pt(t,o,f,n){return et(t,o,f,{surface:$s(),color:m0,...n})}function Ks(t,o){b0(t,o,.0058,m0,27),b0(t,o.map(([r,i,p])=>[r,i,p-.0048]),.0016,8943219,29);let[f,n,l]=o[1];I(t,f,n,l-.006,.011,.018,.008,We,.002),I(t,f+.001,n-.017,l-.011,.009,.026,.003,m0,.001),I(t,f+.001,n-.025,l-.013,.009,.004,.002,Te)}function On(t,o){let f=pt(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:x1,crease:.00255,panels:(i,p,e)=>{let a=jo(p),c=i<250+55*a**3,s=a>.76-.14*w0((i-425)/75),u=1-.22*w0((i-393)/27)-.23*a**3-.26*w0((i-529)/21)+.074*rt(.23*i+7*p);return{color:c?Do:s?Me:e?x1:2505552,shade:u}},warp:(i,p,e,a)=>({wrinkle:.3+1.2*w0((i-485)/54)+.61*w0((i-402)/28),swell:.0017*Ft(8*a)*Math.max(0,p)*w0((i-348)/51)+.002*w0((i-446-23*a)/6)})});pt(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:Me,nu:53,nv:41,power:.974,panels:(i,p,e,a)=>({color:i<197?Me:i<202?$t:i<204?7554349:Me,shade:.88+.106*rt(62*Math.acos(a))+.058*Ft(p*8)}),warp:(i,p,e)=>({hem:(Math.max(0,p)**4*.356+.04*e)*(254-i),swell:58e-5*rt(62*Math.acos(p))+.00135*Ft(.36*i+2.43*e)})}),Ks(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(i=>f(i,0,i<259?.0089:.0023)));for(let i of[-1,1]){let p=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let s of[0,1])b0(t,p.map(([u,h])=>f(u,(h+s*2.5)*i,.0018)),s?75e-5:.0015,s?5731200:Do,26);let a=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([s,u])=>f(s,i*u,.012));a.unshift([i*.11,.471,-.051],[i*.103,.474,-.073]),we(t,a,.042,St,[1,0,0],.007),b0(t,a.map(([s,u,h])=>[s-.015*i,u,h-.004]),.0017,6643031,22);let c=f(292,83*i,.022);I(t,...c,.049,.044,.014,m0,.004).rotation.y=-i*.41;for(let s=-1;s<=1;s++)I(t,c[0],c[1]+s*.011,c[2]-.009,.037,.003,.006,s?5857649:$t,.001).rotation.y=-i*.41;we(t,[[i*.105,.468,-.068],[i*.106,.472,.008],[i*.1,.455,.074],[i*.09,.39,.098],[i*.084,.26,.103],[i*.113,.118,.088]],.042,Nn,[1,0,0],.009),we(t,[[i*.109,.356,-.105],[i*.062,.355,-.116],[i*.026,.354,-.12],[0,.354,-.121]],.017,m0,[0,1,0]),I(t,i*.022,.355,-.123,.009,.027,.011,i<0?We:m0,.002)}I(t,0,.354,-.129,.036,.025,.011,St,.003),I(t,0,.354,-.136,.019,.015,.005,Te,.002);let n=I0(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),I(n,0,0,0,.048,.081,.031,St,.006),I(n,0,.013,-.017,.04,.032,.004,m0,.001),I(n,0,.014,-.02,.03,.014,.002,x0(6479057));for(let i=0;i<5;i++)I(n,0,-.009-i*.0047,-.017,.034,.0018,.004,1054756);if(l0(n,[-.015,.035,0],[-.017,.126,.008],.003,m0),l0(n,[-.015,.037,0],[-.017,.065,.002],.0062,m0),l0(n,[.013,.039,0],[.013,.047,0],.0063,Te),t0(n),o)return;let l=I0(t,0,.288,.089),r=pt(l,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:St,nu:32,nv:36,crease:.0025,power:.69,panels:(i,p,e)=>({color:jo(p)>.8?m0:i<71?$t:4739162,shade:.95+.065*Math.cos(i*.17+4*p)})});for(let i of[-1,1]){b0(l,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([e,a])=>r(e,i*a,.004,!0)),.0033,m0,26),we(l,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([e,a])=>r(e,a*i,.005,!0)),.023,m0,[1,0,0]);for(let e=0;e<5;e++){let a=r(84+e*22,i*(48-e),.012,!0);I(l,...a,.026,.009,.01,e===4?$t:Nn,.001).rotation.y=.26*i}}b0(l,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,m0);for(let i=0;i<4;i++){let p=109+i*26;b0(l,[r(p,-46,.014,!0),r(p+17,0,.012,!0),r(p+26,46,.014,!0)],.0024,13935977),b0(l,[r(p,46,.014,!0),r(p+17,0,.013,!0),r(p+26,-46,.014,!0)],.0024,13935977)}I(l,0,.061,.085,.096,.05,.02,m0,.008),I(l,0,.061,.097,.081,.034,.009,2642013,.004);for(let[i,p]of[2,1,9].entries()){let e=[93,36,111][i];for(let a=0;a<7;a++)if(e>>a&1){let c=[0,-1,1,0,-1,1,0][a],s=[2,1,1,0,-1,-1,-2][a];I(l,(i-1)*.019+c*.005,.061+s*.005,.102,c?.0023:.011,c?.009:.002,.002,Go)}}I(l,0,.095,.078,.042,.005,.005,x0(9829083),.001);for(let i=0;i<9;i++){let p=(i-4)*.017,e=Array.from({length:20},(a,c)=>[p+.002*rt(c*.9),-.114+.031*Ft(c*En*2/19),.083+.03*rt(c*En*2/19)]);b0(l,e,.0085,i%3===0?10766372:14251055,22)}for(let i of[-1,1])we(l,[[i*.054,-.062,.092],[i*.054,-.083,.116],[i*.054,-.126,.121],[i*.054,-.151,.09],[i*.054,-.142,.037]],.019,m0,[1,0,0]);Bo(l,.097,-.009,.095,-.26,9419202),t0(l)}function Qn(t,o,f){let n=new dt,l=new dt;n.position.set(o*.17,.414,.003),l.position.set(0,-.268,0),t.add(n),n.add(l);let r=I0(l,0,-.237,0);Io||(Io=new c0({vertexColors:!0,shininess:17,specular:2694425,side:$}));let i=new J;et(i,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:o,power:.987,color:13140832,nu:32,nv:76,surface:Io,panels:(h,m,d)=>({color:13337447,shade:1-.22*w0((h-345)/16)-.14*w0((h-465)/11)-.08*w0((h-560)/15)+m*.055}),warp:(h,m,d)=>({swell:.0026*m*w0((h-396)/30)+.0025*d*w0((h-448)/16)+.0021*rt(d*6)*w0((h-507)/22)-.0016*w0((h-465)/3)*Math.max(0,m)})});let p=i.children[0].geometry,e=p.attributes.position,a=[],c=[];for(let h=0;h<e.count;h++){let m=.052-.38*e.getZ(h),d=D(.5-(e.getY(h)+.268)/(m*2),0,1),b=d*d*(3-2*d);a.push(0,b>0?1:0,0,0),c.push(1-b,b,0,0)}p.setAttribute("skinIndex",new Gt(a,4)),p.setAttribute("skinWeight",new V(c,4)),p.translate(...n.position.toArray());let s=[.414,.146].map(h=>new S0().makeTranslation(-o*.17,-h,-.003)),u=new It(p,Io);u.name=o<0?"Left arm":"Right arm",u.userData.keep=!0,u.bind(new Bt([n,l],s),new S0),u.frustumCulled=!1,t.add(u),pt(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:o,power:.951,crease:.0021,nu:26,nv:31,color:Do,panels:(h,m)=>({color:h>341?$t:h>335?m0:h<280?Do:x1,shade:1+.09*rt(m*8+.11*h)}),warp:(h,m,d)=>({hem:h>310?2.8*d:0})}),I(n,.055*o,-.027,.005,.006,.059,.052,Me,.003);for(let h=0;h<2;h++)for(let m of[-1,1]){let d=I(n,.058*o,-.022-h*.012,m*.009+.005,.002,.005,.022,h?Te:Go,.001);d.rotation.x=.31*m}pt(l,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:o,color:m0,crease:.00135,power:.937,nu:21,nv:18,panels:(h,m)=>({color:h>613?7358262:h<557?10768683:St,shade:.77+.16*rt(h*.7)})});for(let h=0;h<4;h++){let m=552+h*12;pt(l,455,[[m,27-h,39-h*1.4,36-h*.9],[m+3,27-h,40-h*1.4,36-h*.9],[m+7,27-h,39-h*1.4,36-h*.9]],{side:o,nu:12,nv:2,color:h===1?6773070:Zs,warp:(d,b,x)=>({hem:x*4})})}if(o===-1){I(l,-.036,-.18,.001,.016,.046,.044,m0,.006),I(l,-.036-.008,-.18,0,.004,.042,.04,We,.001),I(l,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let d=0;d<4;d++)I(l,-.036-.014,-.18-.005+d*.003,.004,.001,.001,.009+d*.004,d%2?2199458:x0(7596522));H(l,-.036,-.18+.006,-.024,.003,.005,.003,$t)}return f||ko(r,o),{shoulder:n,elbow:l,hand:r}}function Js(t){pt(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(o,f)=>({color:jo(f)>.83?St:5590601,shade:.87+.1*Ft(12*f)-.16*w0((o-541)/21)})}),pt(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:m0,power:.909,nu:40,nv:16,panels:o=>({color:o<514||o>556?11098666:o>524&&o<548?3618365:m0})});for(let o of[-1,1]){for(let f of[0,1,2]){let n=o*(.36+f*.56),l=I(t,.171*rt(n),.04,-.121*Ft(n),.017,.072,.011,1120292,.004);l.rotation.y=-n}I(t,.063*o,.04,-.116,.055,.043,.014,m0,.004).rotation.y=-.36*o,I(t,.059*o,.04,-.125,.028,.028,.006,We,.001).rotation.y=-.36*o,I(t,.059*o,.04,-.128,.018,.017,.006,m0,.001).rotation.y=-.36*o}I(t,0,.04,-.122,.062,.06,.025,Me,.009),I(t,0,.04,-.138,.05,.036,.007,Te,.003),I(t,0,.04,-.143,.035,.022,.006,m0,.002),b0(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),I(t,0,.01,.136,.146,.084,.054,St,.014),I(t,0,.009,.162,.126,.071,.02,4801610,.007),I(t,.018,.012,.174,.009,.037,.003,Go),I(t,.018,.012,.174,.037,.009,.003,Go),I(t,-.041,.014,.174,.007,.049,.003,Te)}function tr(t,o){let f=new J,n=lt(t,o*.081,-.031,0),l=lt(n,0,-.416,0),r=lt(n,0,-.416,0),i=I0(l,0,-.395,0),p=(c,s,u)=>({color:jo(s)>.82?3486778:u?6313804:5261891,shade:.92+.055*rt(15*s+.13*c)-.2*w0((c-654)/21)-.23*w0((c-880)/21)+.09*Ft(11*s)}),e=pt(f,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:o,panels:(c,s,u,h)=>{let m=Math.abs(c-885+3.8*h-2*s);return m>28&&m<45?{color:m<31||m>42?m0:2698294,shade:.78+.25*Ft(m*1.4)}:c>1025?{color:St}:p(c,s,u)},power:.946,nu:28,nv:126,crease:.00356,warp:(c,s,u)=>({wrinkle:.515+.97*w0((c-841)/41)+1.11*w0((c-1018)/42),swell:.0026*rt(.121*c+9*u)*w0((c-746)/105)+.0043*w0((Math.abs(c-885+3.8*s-2*u)-37)/9)})});qe(t,f.children[0],n,l,"Ascent • articulated trousers",.099,-1,r),pt(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:o,nu:31,nv:12,power:.934,panels:c=>({color:c<657||c>686?$t:c<662||c>681?m0:3684418}),warp:(c,s,u)=>({hem:7*u-7*s})}),I(n,.087*o,-.134,-.041,.012,.053,.057,m0,.006).rotation.y=.335*o,I(n,.094*o,-.134,-.044,.01,.031,.042,We,.004).rotation.y=.335*o,I(n,.099*o,-.134,-.045,.01,.022,.024,St,.003).rotation.y=.335*o;for(let c of[-1,1])b0(n,[[695,56],[721,54],[768,50],[802,46]].map(([s,u])=>e(s,u,.0018,c===-1)),.0014,8286298,23);zn(r);let a=(c,s,u)=>{let h=e(c,s,u);return h[1]-=l.position.y,h};for(let c of[1,2])b0(l,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([s,u])=>a(s,u+c*1.7,.0022)),.0011,c===1?Xs:m0);return go(n,o,!0),zo(i,o),{thigh:n,shin:l,foot:i,kneeGuide:r}}function Yn(t,o){On(t,!1),ye(t),Js(o);let f=[-1,1].map(n=>{let l={...tr(o,n),...Qn(t,n,!1)};for(let r of Object.values(l))t0(r);return{s:n,...l}});return f.tick=Un(o,f),t0(t),t0(o),f}function er(t){let o=I0(t,0,-.644,0);On(o,!0),ye(o);let f=[-1,1].map(n=>{let{shoulder:l,elbow:r,hand:i}=Qn(o,n,!0);return i.removeFromParent(),o.add(r),t0(l),t0(r),{side:n,shoulder:l,elbow:r}});return t0(o),f}var Jt=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],Kt=[0];for(let t=1;t<Jt.length;t++)Kt.push(Kt.at(-1)+Math.hypot(...Jt[t].map((o,f)=>o-Jt[t-1][f])));function Xn(t){let o=0;for(;o<Kt.length-2&&Kt[o+1]<t;)o++;let f=D((t-Kt[o])/(Kt[o+1]-Kt[o]),0,1);return f>=1?[o+1,0,0]:[o,f>0?o+1:0,f]}function Zn(){let t=Jt.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(f,n,l){let r=D(f,0,.1);for(;r>1e-9;){let i=Math.min(r,.005555555555555556);for(let p=0;p<t.length;p++){let e=t[p],a=t[p-1],c=a?.yaw??D(n,-.67,.67),s=a?.pitch??D(l,-.63,.44),u=p?34-2.64*p:13.55,h=p?1.66:1.34,m=u*u;e.dy+=((c-e.yaw)*m-h*u*e.dy)*i,e.dp+=((s-e.pitch)*m-h*u*e.dp)*i,e.yaw+=e.dy*i,e.pitch+=e.dp*i}r-=i}for(let i=0;i<t.length;i++){let p=t[i],e=t[i-1];p.x=e?D(p.pitch-e.pitch,-.17,.16):p.pitch,p.y=e?D(p.yaw-e.yaw,-.156,.156):p.yaw,p.z=e?D((p.yaw-e.yaw)*i*.196,-.142,.142):0}return t}}function $n(t,o,f){let n=[],l=[];for(let[p,e]of Jt.entries()){let a=new dt;a.name="Tie "+p,a.position.fromArray(e),p&&a.position.sub(new Y().fromArray(Jt[p-1])),l.push(new S0().makeTranslation(-e[0],-e[1],-e[2])),(n[p-1]??t).add(a),n.push(a)}let r=new It(o,f);r.name="Haesol • bound hair",r.bind(new Bt(n,l),new S0),r.userData.keep=!0,r.frustumCulled=!1,t.add(r);let i=Zn();return(p,e,a)=>{let c=i(p,e,a),s=c[0];t.rotation.set(s.x,s.y,0,"YXZ");for(let u=1;u<n.length;u++){let{x:h,y:m,z:d}=c[u];n[u].rotation.set(h,m,d,"YXZ")}}}function Kn(){let t=new c0({vertexColors:!0,shininess:22,specular:2103585,side:$});return t.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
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
      `)},t}var or;function nr(){let{sin:t,cos:o,exp:f}=Math,n=[],l=[],r=[],i=new d0(13075052),p=new d0(14786172),e=new d0(6823449),a=new d0,c=(d,b=0)=>f(-d*d-b*b),s=43,u=84;for(let d of[-1,1])for(let b=0;b<=s;b++)for(let x=0;x<=u;x++){let g=x/u*2*Math.PI,v=b/s,y=D((v-.804)/.196,0,1),w=v-.201*y*y,T=w*t(g),M=w*o(g),A=-18.25+M*(30.81+.63*M+T*1.21)+1.4*y*y,S=1.71+T*(18.26+4.3*M)-.92*M*M+M*5.6-1.63*y,z=c((v-.786)/.103)*(1-D(-1.55*M,0,.87)),C=c((T+.1)/.41,(M+.021)/.37),k=c((T+.554)/.139,(M+.093)/.17),P=c((T+.127)/.389,(M+.742)/.25),B=c((T-.16+.48*M)/.172,(M-.296)/.173),G=c((T-.38+.6*(M-.09)**2)/.119,(M-.06)/.504),F=c((T+.059)/.21,(M+.373)/.16),j=c((T+.116+.62*M)/.184,(M-.463)/.144),L=c((T+.21-.15*M)/.196,(M+.027)/.221),_=2.91*c((T-.316+.36*M)/.1,(M-.432)/.24)-1.47*j+z*3.87+G*3.02+k*4.29+P*2.31+F*1.74+1.93*B,K=4.93+4.35*T+2.62*M+_-2.19*C-2.21*L,U=y,N=72.44+K-(14.3+Math.max(0,-M)*1.6)*U*U,X=n.length/3;n.push(N*d*.001,A*.001,S*.001);let Z=D(.13+.62*C+.52*L+.47*j+.39*c((v-.614)/.091)+.43*U-.24*z-.03*_,0,1);if(a.copy(i).lerp(p,D(_*.178,0,1)).lerp(e,Z),r.push(a.r,a.g,a.b),x&&b){let a0=X-u-1;d>0?l.push(a0-1,X-1,X,X,a0,a0-1):l.push(a0-1,a0,X,X,X-1,a0-1)}}let h=new o0;h.setAttribute("position",new V(n,3)),h.setAttribute("color",new V(r,3)),h.setIndex(l),h.computeVertexNormals();let m=h.attributes.normal;for(let d of[0,(s+1)*(u+1)])for(let b=0;b<=s;b++){let x=d+b*(u+1),g=new Y,v=b?u:1;for(let y=0;y<=u;y+=v)g.add(new Y().fromBufferAttribute(m,x+y));g.normalize();for(let y=0;y<=u;y+=v)m.setXYZ(x+y,g.x,g.y,g.z)}return{g:h,m:new c0({vertexColors:!0,side:$,specular:3219740,emissive:3676438,shininess:17})}}function Jn(t){let{g:o,m:f}=or??(or=nr());t.add(new O(o,f))}var{sin:ar,cos:sr,abs:rr}=Math,qo=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function te(t){let o=rr(t),f=1;for(;f<qo.length-1&&o>qo[f][0];)f++;let[n,l]=qo[f-1],[r,i]=qo[f];return l+(o-n)/(r-n)*(i-l)+3.6*ar(t*23)+2.7*sr(t*31.6)}var{sin:ht,cos:Ue,PI:ee}=Math;function ta(t,o){let f=Ge(t,o,-1.2),n=f[0]/.079,l=(f[1]-.004)/.128,r=(f[2]-.006)/.112,i=Math.hypot(n,l,r),p=Math.atan2(n,l),e=Math.acos(-r/i),a=.013*ht(t*21.7)+.008*ht(t*47.2)+.005*Ue(t*84);return(c,s=0)=>{let u=Math.min(1,c*5.72),h=u*u*(3-2*u),m=e+(ee-.146-e)*c,d=p+(t-p)*c+.04*ht(ee*c)+.011*ht(6*c+t*5),b=(1.026+a*(1-c))*h+i*(1-h)+s,x=b*ht(m),g=.009*ht(ee*c)*Math.max(0,Ue(t)),v=.079*x*ht(d),y=.006-.112*b*Ue(m),w=.004+.126*x*Ue(d)+g*.47-.037*c**3+.017*Math.max(0,-Math.cos(d))*Math.sin(Math.PI*c);if(w>.022&&w<.129){let M=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/K0,[A,S,z]=xe(M),C=.0031+.056*a+.092*s,k=Math.abs(v)/(.001*A*K0+C),P=y/(.001*(y>0?z:S)+C),B=k**(y>0?2:2.31)+P*P,G=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,B)))-1,F=.5*(G+Math.sqrt(G*G+.0016)),j=C0(Math.min(1,c*9.3))*C0(Math.min(1,(w-.022)/.034))*C0(Math.min(1,(.129-w)/.018));v*=1+j*F,y*=1+j*F}let T=C0(D((.021-w)/.013,0,1))*C0(D((.031-Math.abs(y-.002))/.015,0,1));return v-=Math.sign(v)*T*Math.max(0,Math.abs(v)-.0712),[v,w,y]}}var ir;function cr(){let t=[],o=[],f=[];for(let p=0;p<=287;p++){let e=(2*p/287-1)*ee,a=ta(e,te(e));for(let c=0;c<=44;c++){let s=c/44;t.push(...a(s)),o.push(p/287,s);let u=t.length/3-1;p&&c&&f.push(u-44-2,u-1,u,u-44-2,u,u-44-1)}}let r=new o0;r.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],r.setIndex(f),r.setAttribute("position",new V(t,3)),r.setAttribute("uv",new V(o,2)),r.computeVertexNormals(),r.computeTangents();let i=new c0({color:2167836,specular:3221296,shininess:29,side:$});return i.onBeforeCompile=p=>{p.vertexShader=`#ifndef USE_TANGENT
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
   `)},{g:r,m:i}}function ea(t,o){let{g:f,m:n}=ir??(ir=cr());t.add(new O(f,n));for(let l=0;l<367;l++){let r=((l+Q(l+191)*.97)/367*2-1)*ee,i=Q(121+l*17.3),p=Q(34+l*91),e=Q(915+l),a=l%3===0,c=ta(r,te(r)+(a?1:0)*(3+26*i)+8*p),s=a?7:11,u=a?.27+.39*i:.96,h=[];for(let m=0;m<=s;m++){let d=u*m/s,b=ht(ee*m/s),x=(.002+.012*p)*b+.002*p+.002*Ue(d*13+i),g=c(d,x);a&&(g[0]+=.0019*ht(d*16+.4*l)*b,g[1]+=.0022*ht(d*22+l)*b),h.push(g)}o.line(h,a?11e-5+11e-5*p:184e-6+323e-6*e,.18,.028,null,a?1:1.55,s+3,4)}for(let l of[-1,1]){for(let r=0;r<113;r++){let i=Q(74.16*r+18*l+1),p=Q(672.86*r+69),e=Q(937.15*r+l*21),a=1.109+.266*i,c=a+.024*p,s=te(a*l)-64-47*p,u=85+121*e+29*Math.sin(7.2*i),h=[];for(let m=0;m<=9;m++){let d=m/9,b=(c-(.092-.06*p)*d+.014*Math.sin(6*d+i*13)+.066*d*d)*l,x=Ge(b,s+d*u,.59+.61*Math.sin(ee*d)+.61*e);h.push(x)}o.line(h,86e-6+137e-6*p,.52,.006,null,1.13,10,4)}for(let r=0;r<36;r++){let i=Q(561+r*9.1+l*17),p=Q(654+r*11.1+l*16),e=Q(r+316+l*131),a=r<13,c=l*(a?.95+.095*i:1.096+.05*i),s=te(c)-26+e*14,u=Ge(c,s,.6),h=u[1],m=a?.062+.012*i:.034+.013*i;o.line([u,[l*(a?.064+.004*p:.072+.002*i),h-.016,-m+.001*e],[l*(a?.065+.003*i:.073+.002*i),.004+.005*p,-m+.009*e],[l*(a?.063+.005*p:.072+.004*p),-.018-.008*i,-m+.016*p],[l*(.056+.008*p+.004*i),-.038-(a?.039:.024)*p,-m+.009*e]],87e-6+218e-6*e,.24,.008,null,1.19,13,4)}}}function oa(){let t=[],o=[],f=[],n=[],r=[1176];for(let[e,a]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let c=r.at(-1);for(let s=1;s<=a;s++)r.push(c+(e-c)*s/a)}let i=Array.from({length:185},(e,a)=>{let c=(a/184-.5)*Math.PI*2,s=c-.54*Math.sin(c);return{sa:Math.sin(s),ca:Math.cos(s),hairline:te(s)}});for(let[e,a]of r.entries()){let[c,s,u]=xe(a);for(let h=0;h<=184;h++){let{sa:m,ca:d,hairline:b}=i[h],x=c*K0*m,g=un(a),v=C0(D((22.6-Math.abs(x))/6.8,0,1))*C0(D(d*1.4,0,1)),y=C0(D(1-Math.abs(a-940.5)/2.5,0,1))*v,w=d>0?uo(x,a,c,s)+1.48*y:g+(u-g)*-d,T=Mt(a)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*v*at(0,(a-940)/24)*K0,M=634-c*m*.993;t.push(wt(x,a)*.001,T*.001,w*.001);let A=a-54*C0(D((a-1070)/132,0,1));if(o.push(M/1254,1-D(A/1254,.002,.998)),n.push(d,a,y,b),e&&h){let S=e*185+h;f.push(S-184-2,S-1,S,S,S-184-1,S-184-2)}}}let p=new o0;return p.setAttribute("position",new V(t,3)),p.setAttribute("uv",new V(o,2)),p.setAttribute("land",new V(n,4)),p.sheets=[{vertex:0,offset:0,n:184,m:r.length-1,reverse:!0,chin:r}],p.setIndex(f),p.computeVertexNormals(),b1(p),p}function b1(t){let o=t.attributes.position.array,f=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];for(let n of["focus","relief","breath"]){let l=n==="relief",r=o.slice();for(let e=0;e<r.length;e+=3){let a=o[e]*1e3,c=o[e+1]*1e3,s=o[e+2]*1e3,u=Math.abs(a),h=Math.sign(a),m=C0(D((-s-23)/43,0,1));if(n==="breath"){let z=t.attributes.land.getY(e/3),C=C0(D((23.8-u)/11.1,0,1)),k=C0(D((z-939)/3,0,1)),P=C0(D((z-944)/89,0,1))*(.39+.61*m),B=C*at(0,(z-941)/48)*m;r[e]-=h*B*63e-5,r[e+1]+=(B*(.84-6.54*k)-3.87*P)*.001;let G=t.attributes.land.getZ(e/3);r[e+2]+=(P*1.83-B*.68+8.29*G*C)*.001;continue}let d=at((u-21)/12,(c+71)/11.5),b=at(u/18,(c+71.5)/7),x=at(u/34,(c+92)/19),g=at((u-36)/18,(c+32)/16),v=at((u-18)/18,(c-17.5)/8.2),y=at((u-38)/16,(c-24)/8.3),w=at((u-11.2)/7.7,(c+43)/9),T=at((u-47)/12,(c+3)/13),M=l?3.45*d+.82*g+.49*w:-2.22*v-.62*d-.83*y,A=l?(3.61+.016*a)*d+1.2*b+2.92*g+.84*y+1.43*T+.77*w:-3.43*v+.67*y-1.65*d+.4*x-.43*T,S=l?2.69*d-.84*b-1.83*g+.72*x:-1.11*v-.71*b-.87*y;r[e]+=M*h*m*.001,r[e+1]+=A*m*.001,r[e+2]+=S*m*.001}let i=new o0;i.setAttribute("position",new j0(r,3)),i.setIndex(t.index),i.computeVertexNormals();let p=i.attributes.normal.array;for(let e=0;e<r.length;e++)r[e]-=o[e],p[e]-=f.array[e];t.morphAttributes.position.push(new j0(r,3)),t.morphAttributes.normal.push(new j0(p,3))}}var lr=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],Lo=(t,o)=>Math.sign(t)*Math.pow(Math.abs(t),o),fr;function pr(){let t=[],o=[],f=[];for(let i of[-1,1]){let p=-.045,e=87.59;for(let[a,[c,s,u,h,m]]of lr.entries()){let d=Math.cos(h),b=Math.sin(h),x=p+.5*c*d,g=e-.5*c*b-.5*u,v=-72.78+m+i*(a===1?.18:.055);for(let y=0;y<=12;y++){let w=(y/12-.5)*Math.PI,T=Lo(Math.cos(w),.285),M=(Lo(Math.sin(w),.459)+1)*.5;for(let A=0;A<=24;A++){let S=2*Math.PI*A/24,z=Lo(Math.sin(S),.659),C=Lo(Math.cos(S),.792),k=.5*c*T*z*(1-.061*M),P=.5*u*T*C+M*.61,B=v+(.231+.078*a)*z*z+.158*z+(a===2?.69*Math.abs(z):0),G=t.length/3;t.push((x+d*k+b*P)*i*.001,(B+s*M)*.001,-(g-b*k+d*P)*.001);let F=(.43+.57*Math.max(C,0))*(1.13-.9*M)*(1-.186*a);if(o.push(F*.377,F*.311,F*.258),A&&y){let j=G-24-1;i>0?f.push(j-1,G-1,G,G,j,j-1):f.push(j-1,j,G,G,G-1,j-1)}}}p+=c*d-.083,e-=c*b}}let r=new o0;return r.setAttribute("position",new V(t,3)),r.setAttribute("color",new V(o,3)),r.setIndex(f),r.computeVertexNormals(),r}function na(){let t=new O(fr??(fr=pr()),new c0({vertexColors:!0,side:$,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var oe=t=>Math.min(1,Math.max(0,t)),ke=t=>t*t*(3-2*t);function aa(t,o,f=1.78){let n=Math.max(0,-t),l=Math.max(0,t),r=Math.max(-.028,Math.min(.058,(f-1.78)*.0106)),i=.178+.056*n+.026*l+r,p=.065+.033*n+.084*l-.49*r,e=oe(o);return[i+(.782-i)*e,p+(.247-p)*e]}function sa(t,o=0,f=0){let n=(l,r,i,p)=>{let e=((t-l)%15.94+15.94)%15.94;return e>=r+i+p?0:e<r?ke(e/r):1-ke(oe((e-r-i)/p))};return Math.max(ke(oe(o)),(1-.91*oe(f))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function ra(t,o,f,n){let l=(t%11.18+11.18)%11.18,r=(a,c)=>ke(oe((l-a)/.064))-ke(oe((l-c)/.09)),i=r(1.317,2.224)-.73*r(5.39,6.43)+.66*r(8.55,9.98),p=r(3.8,4.27)+.68*r(8.65,9.07),e=(1-.38*Math.abs(f))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*o+e*(3.86*i+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+e*(3.96*p+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*f))]}function Fo(t,o){let f=(t>0?89+164*o:98+159*o)*t,n=Math.pow(Math.max(0,Math.sin(o*Math.PI)),.723),l=(t>0?589.75:590.2)-20.34*o+1.39*Math.sin(2*Math.PI*o),r=l-(45.27-2.63*o)*n,i=l+(16.81+1.88*o)*n;return{x:f,top:r,bottom:i,edge:n}}var ia=t=>t>0?169.65:-175.05;function ca(t){let o=(t%4.4+4.4)%4.4,f=(l,r)=>ke(oe(1-Math.abs(o-l)/r));return{jaw:.705*f(.31,.198)+.45*f(.535,.182)+.77*f(.79,.24)+.72*f(1.47,.226)+.39*f(1.693,.17)+.88*f(1.933,.2)+.48*f(2.14,.14)+.574*f(2.4,.241),gaze:.24+.49*f(3.378,.787)-.93*f(1.26,.45)-.21*f(.47,.37),expression:-.193-.53*f(.99,1.038)+.63*f(2.74,.973)}}var hr=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,ur=`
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
`;function la(t,o,f){let n=[],l=[],r=[],i=[];for(let g of[-1,1])for(let v=0;v<=20;v++)for(let y=0;y<=56;y++){let w=y/56,T=v/20,{x:M,top:A,bottom:S,edge:z}=Fo(g,w),C=A+(S-A)*T,k=n.length/3,P=z*Math.sin(Math.PI*T);n.push(wt(M*f,C)*.001,Mt(C)*.001,o(M,C)-315e-6-764e-6*P),l.push(w,T),r.push((wt(M*f,C)-wt(ia(g)*f,565))/f,(Mt(g>0?568.1:568.9)-Mt(C))/f),y&&v&&i.push(k-56-2,k-1,k,k,k-56-1,k-56-2)}let a=new o0;for(let[g,v,y]of[["position",n,3],["uv",l,2],["region",r,2]])a.setAttribute(g,new V(v,y));a.setIndex(i);let c={value:new io},s={value:0},u={value:new Y},h={value:0},m=new A0({uniforms:{gaze:c,shield:s,irisMotion:u,evening:h},side:$,transparent:!0,depthWrite:!1,vertexShader:hr,fragmentShader:ur}),d=new O(a,m);d.name="Haesol • corneas",d.onBeforeRender=(g,v)=>{h.value=v.userData.depot?0:qt.value},t.add(d);let b=.025,x=-1;return(g,v,y,w,T,M)=>{let A=Math.min(.12,Math.max(0,g-x));x=g,c.value.set(...ra(g,v,T,M));let S=(y?.046:0)+h.value*.076+.018*Math.sin(.914*g);b+=(S-b)*(1-Math.exp(-A*4.67));let z=aa(T,w,c.value.y);return u.value.set(...z,b),s.value=y?1:0,d.visible=w<.934,z}}var fa="data:image/webp;base64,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";var pa="./media/haesol-face.jpg?v=6057b6d96159";var g1,dr=`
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
`,xr=`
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
`,br=`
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
`,gr=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,vr=`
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
`;function ha(t=!1){g1||(g1=vo(pa,fa,[187,133,106],4,"face"));let o=new c0({map:g1}),f={value:0},n={value:new Y};return o.userData={helmet:f,expression:n},o.onBeforeCompile=l=>{l.uniforms.cover=f,l.uniforms.field={value:t?1:0},l.uniforms.expression=n,l.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),l.fragmentShader=dr+l.fragmentShader.replace("#include <map_fragment>",xr).replace("#include <normal_fragment_maps>",br).replace("#include <lights_phong_fragment>",gr).replace("#include <opaque_fragment>",vr)},o}var ua;function y1(t,o){let[f,n]=xe(o);return uo(t*K0,o,f,n)*.001}function ma(t,o,f){let i=new Float32Array(3066),p=new Float32Array(1022*2),e=new Float32Array(1022*2),a=[],c=Array.from({length:73},(S,z)=>Fo(o,z/72));for(let S of[0,7])for(let z=0;z<6;z++)for(let C=0;C<72;C++){let k=C+(z+S)*73;a.push(k,k+1,k+73,k+1,k+73+1,k+73)}let s=new o0;s.setAttribute("position",new j0(i,3).setUsage(Qo)),s.setAttribute("uv",new j0(p,2)),s.setAttribute("lidFold",new j0(e,2)),s.setIndex(a);let u=new O(s,f);u.frustumCulled=!1,t.add(u);let h=[],m=[],d=[],b=[],x=S=>{let z=Math.sin(S*5.12837+o*2.43)*149.459;return z-Math.floor(z)};for(let S of[!1,!0])for(let z=S?13:7;z<71;z++){if(S&&x(z*11.32)<.69)continue;let C=z/72,k=x(z*31),P=x(Math.floor(z/3)+43),B=x(z*13.43)-.5,G=h.length*5;h.push({i:z,lower:S,spread:o*(C*C*.46+.045+.192*(P-.5)+B*.172+.065*(1-z%3)),width:(S?45e-6:101e-6)+(S?38e-6:61e-6)*k,length:((S?55e-5:.00181)+(S?.00129:.00279)*Math.sin((C-.12)*2.82))*(.63+.41*k+.205*P),rnd:k,sway:B}),d.push(G,G+1,G+2,G+1,G+2,G+3,G+2,G+3,G+4),m.push(...Array(15).fill(0));for(let F=0;F<5;F++){let j=(S?.053:.014)+.009*k+(F===4?.029:0);b.push(j*1.36,j*.68,j*.59)}}let g=h.length*5;for(let S=0;S<73;S++){m.push(0,0,0,0,0,0),b.push(.017,.006,.007,.026,.012,.011);let z=g+S*2;S>0&&d.push(z-2,z-1,z,z-1,z,z+1)}let v=new o0;v.setIndex(d);let y=new V(m,3).setUsage(Qo);v.setAttribute("position",y),v.setAttribute("color",new V(b,3));let w=new O(v,new n0({vertexColors:!0,side:$}));w.frustumCulled=!1,t.add(w);let T=-1,M=-1,A=-1;return(S,[z,C])=>{if(!(T===S&&Math.abs(z-M)<.0028&&Math.abs(C-A)<.0028)){T=S,M=z,A=C;for(let k=0;k<=72;k++){let{x:P,top:B,bottom:G,edge:F}=c[k],j=G-B,L=B+j*z,R=G-j*C;for(let _=0;_<14;_++){let K=_<7,N=(K?_:13-_)/6,X=K?B-12-7*F*S:G+7+4*F*S,Z=K?L+.85:R-.84,a0=X+(Z-X)*N,q=11e-6+.00124*F*C0(Math.min(1,N*(1.17+.26*S)))+35e-5*F*(K?1:.28)*Math.sin(N*Math.PI)**2+455e-6*F*S*Math.sin(N*Math.PI)**2,E=k+_*73;i[3*E]=wt(P*K0,a0)*.001,i[3*E+1]=Mt(a0)*.001,i[3*E+2]=y1(P,a0)-q,p[2*E]=(634-.993*P)/1254;let e0=K?X+16*N:X-8*N;p[2*E+1]=1-e0/1254,e[2*E]=k/72,e[2*E+1]=(K?1:-1)*(1+N)}}for(let k=0;k<h.length;k++){let{i:P,lower:B,length:G,spread:F,width:j,rnd:L,sway:R}=h[k],_=3*(P+(B?7:6)*73),K=i[_]+R*255e-6,U=i[_+1],N=i[_+2]-6e-5,X=G*(B?-.46-.14*L:.324+.293*L-.823*S),Z=G*F,a0=B?-44e-6:-32e-5,q=k*5;y.setXYZ(q,K-j,U,N),y.setXYZ(q+1,K+j,U,N),y.setXYZ(q+2,K+Z*.4-j*.76,U+X*.3+a0,N-G*.57),y.setXYZ(q+3,K+Z*.4+j*.76,U+X*.3+a0,N-G*.57),y.setXYZ(q+4,K+Z,U+X,N-G)}for(let k=0;k<73;k++){let P=3*(k+438),G=59e-5*c[k].edge*(.57+.78*k/72),F=g+k*2,j=i[P+2]-165e-6;y.setXYZ(F,i[P],i[P+1]-22e-6,j),y.setXYZ(F+1,i[P],i[P+1]+G,j-9e-5)}y.needsUpdate=!0,s.attributes.position.needsUpdate=s.attributes.uv.needsUpdate=!0,s.computeVertexNormals()}}}var v1;function yr(t,o){if(!v1){let n=new o0,l=[],r=[],i=[],p=e=>{let a=Math.sin(e*123.456)*83.718;return a-Math.floor(a)};for(let e of[-1,1])for(let a=0;a<122;a++){let c=(a+p(a*8+e))/122,s=12.4+44*c,u=499-22*c-18*Math.sin(c*Math.PI)+9.5*Math.cos(c*2.85)-22*p(a+e*634),h=3.2+3.6*p(a*117)+2.44*Math.sin(Math.PI*c),m=.18+Math.min(1,c*3.45)*.83,d=25.6*Math.exp(-c*3.42)+3.3-16.2*c,b=.033+.053*p(a*52+.43);for(let x=0;x<=3;x++){let g=x/3,v=(s+h*g*m)*e,y=u-(d+5.8*(p(a*131.4+e)-.5))*g-(3.5+3.7*p(a+78))*Math.sin(Math.PI*g);for(let w of[-1,1]){let T=y+w*b*(1-g*.97)/K0,M=l.length/3;l.push(wt(v,T)*.001,Mt(T)*.001,y1(v/K0,T)-(24e-5+51e-5*Math.sin(Math.PI*g))),r.push(.526,T,0),x&&w===1&&i.push(M-3,M-2,M,M,M-1,M-3)}}}n.setAttribute("position",new V(l,3)),n.setAttribute("land",new V(r,3)),n.setIndex(i),n.computeVertexNormals(),b1(n),v1=n}let f=new O(v1,new n0({color:3086870,side:$}));f.morphTargetInfluences=o.morphTargetInfluences,t.add(f)}function da(t,o=!1){ua??(ua=oa());let f=ha(o),n=new O(ua,f);n.name="Haesol • face",t.add(n),yr(t,n),t.add(na());let l=new c0({map:f.map,side:$,emissive:3414294,specular:1971217,shininess:23});l.userData.shut={value:0},l.onBeforeCompile=p=>{p.uniforms.shut=l.userData.shut,p.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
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
    `)};let r=la(t,y1,K0),i=[ma(t,1,l),ma(t,-1,l)];return(p,e,a=0,c=0,s=0,u=0,h)=>{n.morphTargetInfluences[2]=D(s,0,1),f.userData.expression.value.set(a,s,h?.heat||0),n.morphTargetInfluences[0]=D(-a,0,1),n.morphTargetInfluences[1]=D(a,0,1),f.userData.helmet.value=e?1:0;let m=sa(p,u,h?.attention);l.userData.shut.value=m;let d=r(p,c,e,m,a,h);for(let b of i)b(m,d)}}var ze=t=>{let o=new J;return t.add(o),o},Ho=t=>new Pt(t.map(o=>new Y(...o))),xa=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function ba(t,o,f){let n=[],l=[];for(let i=0;i<=f;i++)for(let p=0;p<=o;p++){n.push(...t(p/o,i/f));let e=n.length/3-1;p&&i&&l.push(e-o-2,e-1,e,e,e-o-1,e-o-2)}let r=new o0;return r.setAttribute("position",new V(n,3)),r.setIndex(l),r.computeVertexNormals(),r}function ga(t=!1){let o=[],f=[],n=[],l=[],r=[],i=[],p=[],e=[],a=[],c=0;function s(h,m,d=.92,b=.015,x=null,g=1.17,v=12,y=6){let w=Ho(h),T=w.computeFrenetFrames(v,!1),M=w.getLength(),A=r.length/3;a.push({vertex:A,offset:e.length,n:y,m:v,wrap:!0,radius:m}),c++;let S=new d0(x||xa[Math.floor(Q(c*18)*xa.length)]),z=Q(c*74.31);for(let C=0;C<=v;C++){let k=C/v,P=m*(d+(.99-d)*Math.sin(Math.PI*k))*(1-(1-b)*k**2.62),B=w.getPointAt(k),G=T.normals[C],F=T.binormals[C],j=T.tangents[C],L=t?Xn(k*M):null;for(let R=0;R<y;R++){let _=R*2*Math.PI/y,K=Math.cos(_),U=Math.sin(_),N=K/g,X=K*P*g,Z=U*P,a0=1/Math.sqrt(N*N+U*U);r.push(B.x+G.x*X+F.x*Z,B.y+G.y*X+F.y*Z,B.z+G.z*X+F.z*Z),i.push((G.x*N+F.x*U)*a0,(G.y*N+F.y*U)*a0,(G.z*N+F.z*U)*a0),n.push(j.x,j.y,j.z,z),l.push(K,U,k),t&&(o.push(L[0],L[1],0,0),f.push(1-L[2],L[2],0,0));let q=.61+.34*k+.19*Q(c*34+R);if(p.push(S.r*q,S.g*q,S.b*q),C){let E=A+C*y+R,e0=A+C*y+(R+1)%y;e.push(E-y,e0-y,e0,e0,E,E-y)}}}}function u(h){let m=new o0;for(let[x,g]of[["position",r],["normal",i],["color",p]])m.setAttribute(x,new V(g,3));m.sheets=a,m.setIndex(e),m.setAttribute("fibre",new V(n,4)),m.setAttribute("wisp",new V(l,3));let d=Kn();if(t)return m.setAttribute("skinIndex",new Gt(o,4)),m.setAttribute("skinWeight",new V(f,4)),$n(h,m,d);let b=s0(h,m,d);return b.userData.keep=!0,b}return{line:s,make:u}}function wr(t,o=!1){let f=ze(t),n=ga(),l=ga(!0);if(ea(f,n),o)for(let e of[-1,1])for(let a=0;a<68;a++){let c=Q(a*319+e),s=Q(138+a*.442+e),u=a>48,h=e<0?.081:.039,m=u?.009+.018*c:.009*c,d=[[e*(.019+.016*s),.094+s*.003,-.022-.009*c],[e*(.038+.012*s),.086+c*.008,-.061],[e*(.051+.009*s),.066+c*.007,-.078-.003*s],[e*(.06+.006*s+m*.34),.043+c*.005,-.079+.008*s],[e*(.061+.009*s+m*.64),.012-.005*s,-.073+.009*s],[e*(.062+.006*s+m*.67),-.011-h*.28,-.066+.008*s],[e*(.056+.008*s+m),-.008-h*(.79+.27*s),-.064+.016*c]];n.line(d,u?155e-6:44e-5+46e-5*c,.23,.007,a%8===0?4796460:null,1.39,19,4)}n.make(f);let r=ze(t);r.position.set(0,o?-.012:-.033,.111);let i=48;for(let e=0;e<i+112;e++){let a=e>=i,c=e*2.39995,s=Q(e+614),u=Q(e*9-12),h=Q(e+231),m=a?1.05+.226*s:Math.sqrt((e+1)/i),d=.32*(h-.37),b=.002+.007*s,x=(Math.sin(c)*.5+.5)*.58+.42*u,g=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+u*.03,-.238-h*.079,.213+.031*s,.039,.044]].map(([v,y,w,T,M],A)=>{let S=A/7,z=c+d*A+.23*Math.sin(S*6.4+u),C=Math.cos(z)*m,k=Math.sin(z)*m,P=b*S*Math.sin(11*S+c);return[v+T*C+P,y+M*k*(1-S*S*.9)-x*.013*S*S,w+M*k*S+P*.44]});l.line(g,a?169e-6+u*465e-6:.00624+.0054*u,a?.31:.535,.009,e%19===11?4859940:null,a?1.1:1.358,a?22:32,a?4:7)}if(o){for(let e=0;e<68;e++){let a=Q(721+e),c=a-.5,s=Q(e*7+231);l.line([[0,0,.011],[.017+c*.063,.042-s*.024,.061],[.068+c*.088,-.023,.136+s*.032],[.089+c*.121,-.111,.225+s*.013],[.034+c*.086,-.232,.204+.071*s],[c*.081,-.316-s*.067,.156+.052*s]],64e-5+s*.00166,.16,.009,e%8?null:5583655,1.32,22,5)}for(let e=0;e<5;e++){let a=s0(r,new Nt(.022+.001*e,.003,7,27),k0(e%2?4467497:12871986),.004+e*.001,.002+e*.001,.013+.004*e);a.rotation.y=.16}}let p=l.make(r);H(r,.003,.004,.013,.0248,.0242,.018,4595488);for(let e=0;e<6;e++){let a=s0(r,new Nt(.0208+4e-4*e,.00269,9,46),k0(e===1||e===5?12409640:e%2?5384997:7420201),.0011*e,.0015+.00131*e,.002+.0046*e);a.rotation.set(-.193,.164+.091*Math.sin(e*3.23),0),a.scale.y=.963}return t0(r),function(e,a,c,s,u,h){let m=-u*.503+Math.sin(c-.96)*.211*s+.031*Math.sin(e*2.31)+.27*h,d=Math.sin(c*2-1)*.185*s-.028*Math.cos(e*2)-.207*s-.289*h;p(a,m,d)}}function Mr(t){let o=ze(t),f=wn(1253170),n=725536,l=15491102,r=8291476,i=x0(6094841);function p(m,d,b=1){let x=Math.cos(m),g=Math.sin(m),v=(1.647-.422*x+.218*(1-x*x))*d+.002;return[b*.101*Math.sin(v)*g,.015+.135*b*Math.cos(v),.007-.123*b*Math.sin(v)*x]}let e=(m,d,b,x)=>s0(o,ba((g,v)=>p((.5-g)*Math.PI*2,m+v*(d-m),b),72,21),x);e(.01,1,1,f),e(.953,1.025,1.009,k0(n));let a=(m,d,b)=>s0(o,new ce(Ho(m),Math.max(8,m.length),d,6),k0(b)),c=(m,d,b,x,g)=>a(Array.from({length:49},(v,y)=>p(m+(d-m)*y/48,b,1.012)),x,g);c(-Math.PI,Math.PI,.966,.0022,r),c(2,4.28,.872,.0047,l);for(let m of[-1,1]){let d=[];for(let v=-12;v<=12;v++){let y=v/12;d.push(p((y<0?Math.PI:0)+m*(.271+Math.abs(y)*.06),Math.abs(y)*.678+.057,1.01))}a(d,.002,15628334);let b=m*.091;H(o,b,4e-4,-.003,.017,.058,.048,n);for(let[v,y,w,T]of[[.008,.042,.024,r],[.021,.036,.012,n],[.029,.026,.006,l],[.033,.015,.003,2764868]])s0(o,new F0(y,y,w,32),k0(T),m*(.09+v),.003,-.005).rotation.z=1.571;for(let v=0;v<6;v++){let y=v*Math.PI/3;H(o,m*.118,.003+Math.sin(y)*.032,-.005+Math.cos(y)*.032,.002,.002,.002,r)}let x=Ho([[b,-.019,.009],[m*.077,-.068,-.001],[m*.06,-.106,-.032],[m*.03,-.121,-.051],[0,-.122,-.055]]),g=new ce(x,15,.0066,6);s0(o,g,k0(n)),I(o,m*.061,-.102,-.029,.014,.024,.024,m>0?l:n,.004),I(o,m*.064,.065,-.082,.021,.008,.009,i,.002).rotation.y=-m*.72}let s=new c0({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:$});function u(m,d){let b=(m-.5)*2.78,x=1-Math.sin(d*1.12)**2*.39;return[Math.sin(b)*.119*x,.006+Math.cos(b)*.059+.083*d,.002-Math.cos(b)*.149*x]}let h=s0(o,ba(u,42,11),s);h.renderOrder=4,h.userData.keep=!0;for(let m of[0,1])a(Array.from({length:32},(d,b)=>u(b/31,m)),.00166,r);return I(o,0,.054,.124,.077,.031,.017,n,.007),I(o,0,.053,.134,.06,.008,.007,i,.002),t0(o),o}function w1(t,o=!1){let f=ze(t),n=da(f,o),l=wr(t,o),r=Mr(t),i=ze(t),p=ze(t);for(let a of[-1,1])H(i,a*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),H(i,a*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);Jn(t);let e=1381667;H(p,.084,-.018,-.002,.011,.024,.017,e),H(p,.092,-.018,-.002,.004,.016,.011,3622241),s0(p,new ce(Ho([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),k0(e)),H(p,.041,-.081,-.102,.011,.0065,.007,e),H(p,.036,-.081,-.108,.003,.002,.002,x0(7077868));for(let a=0;a<12;a++){let c=a/12*Math.PI*2;H(p,.096,-.018+.012*Math.cos(c),-.002+.008*Math.sin(c),7e-4,.00109,82e-5,527125)}return H(p,.096,-.018,-.002,.002,.0078,.0057,1318961),H(p,.0976,-.0145,-.002,.001,.001,.0027,x0(7077868)),t0(i),t0(p),{cap:r,update(a,c,s,u,h,m,d=!0,b=0,x=0,g=0,v=0,y){r.visible=d,n(a,d,b,x,g,v,y),l(a,c,s,u,h,m)}}}var M1=(t,o)=>1-Math.exp(-t*o),Tr={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function va(){let t=0,o,f=0,n=0,l=0,r=0,i=0;return(p,e,a,c=0)=>{let s=a?.jump||Tr,u=a?.dodge,h=u?.side||0,m=u?.load||0,d=u?.reach||0,b=u?.plant||0,x=u?.trail||0,g=a?.heading,y=o===void 0?0:re(o,g??0);o=g;let w=a?.reset||Math.abs(y)>.81,T=D(Math.abs(e)/2.16,0,1),M=D((Math.abs(e)-1.71)/4.64,0,1),A=w?0:D(y/Math.max(1e-5,p*2.65),-1,1),S=D((e-t)/Math.max(p*18,.001),-1,1),z=Math.abs(e)<Math.abs(t)?Math.abs(S):0;w&&(n=0,l=0,f=0,i=0),t=e,f+=((w?0:S)-f)*M1(p,17.82),n+=(A-n)*M1(p,9.32),l+=(A-l)*M1(p,19.46),i=Math.max(i*Math.exp(-p*7.72),z);let C=Math.abs(n)*(1-T);r+=p*(Math.min(Math.abs(A)+.29,1.17)*1.378),r-=Math.floor(r);let k=(1-c)*(1-s.tuck),P=(.038*i+.025*Math.abs(f)+.019*Math.abs(n)*M+.034*C)*k;return{dodge:u,shift:h*(.052*d-.058*m+.026*x),sink:P+.141*m+.147*d+.166*b+.061*x+.124*s.launch+.194*s.land,pitch:(-.169*f+.024*i)*k-.183*s.launch-.254*s.land-.18*s.tuck-.193*m-.249*d-.189*b,headTurn:-.276*l*k-h*(.371*m+.243*d-.099*b),twist:-.163*n*k+.241*s.tuck*s.lead+h*(.283*m-.412*d+.213*b),roll:-n*(.058+.064*T+.182*M)*k+h*(.092*m-.367*d+.174*b),look:l*k+h*(m+.46*d-.17*b),pivot:C,transfer:r,bank:n*k,spring:.197*s.launch+.71*s.tuck+.292*s.land+.67*d+.42*b,jump:s}}}function ya(t,o,f){let{jump:n,pivot:l,transfer:r,bank:i}=t,p=(r+(o===1?.5:0))%1,e=l*Math.pow(Math.max(0,Math.sin(2*Math.PI*p)),1.64),a=o===n.lead,c=n.tuck**1.14,s=n.launch,u=n.land,h=D(s+u+c*1.45,0,1),m=f*(1-h)+(a?-.244:.186)*c+o*(.061*s-.056*u)+o*i*l*Math.sin(p*2*Math.PI)*.066,d=(a?.362:.226)*c+e*.089,b=-(a?.23:.809)*c-e*.103;return{z:m,y:d,toe:b,settle:h,contact:!n.air&&e<.001,turn:i*l*(p-.5)*.37}}var Ne=t=>t*t*(3-2*t),W0=.416,G0=.395;function wa(t){return .4-.04*D(t-2.5,0,1)-.03*D(t-3.5,0,1)-.087*D((t-4.5)/1.85,0,1)}function Ma(t){let o=D((t-2.36)/3.99,0,1),f=Ne(D((t-2.35)/.15,0,1)),n=(1.427+o*1.693+.173*f*(1-o))*D(.48+t*.321,.48,1),l=(1-f)*.515+f*wa(t);return{sprint:o,stride:n,contact:l,run:f,speed:t}}function Ta(t,o,f){let n=t*2-Math.floor(t*2),l=.85+.077*Math.sin(n*Math.PI)**2,r=2.36+3.99*o,i=Ne(D((r-2.36)/.14,0,1)),p=wa(r),e=.847-.057*o,c=(.868-.036*D((r-2.5)/2,0,1)+.005*D((r-4.5)/1.85,0,1)-e)/(1-Math.cos(p*Math.PI*2)),s=e+c*(1-Math.cos((n-p)*Math.PI*2));return .935+f*((1-i)*l+i*s-.935-.017*i*(1-i))}function ka(t,o,f,n,l,r=0,i=0,p=null){let{stride:e,contact:a,sprint:c}=t,s=(o+(f===1?0:.5))%1,u=e*a*.5,h,m=0,d=0;if(s<a)h=(s/a-.5)*a*e;else{let k=(s-a)/(1-a),P=Math.sin(k*Math.PI),B=Math.min(1.87,(1-a)*e);h=u*(1-2*Ne(k))+B*(2*k-1)*k*(k-1);let G=Math.sin(Math.pow(k,.731)*Math.PI);if(m=.102*P+.282*c*G**1.343,t.run>0){let F=D((t.speed-2.5)*.5,0,1),j=.692-.022*F-.019*D((t.speed-4.5)/1.85,0,1),R=s<j?(s-a)/(j-a):(1-s)/(1-j),_=Math.sin(Math.PI*.5*R)**2,U=.17+((92+27*F+12*D((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*_,N=W0*W0+G0*G0+2*W0*G0*Math.cos(U),X=.173-.025*F,Z=Math.sin(Math.PI*k);h+=t.run*(X-h)*_*(.87-.75*Ne(D((s-j)/.236,0,1)));let a0=l-.13-Math.sqrt(Math.max(.018,N-h*h)),q=Ne(D(Math.min(s-a,1-s)/.125,0,1));m+=(Math.max(.086*Z,a0)-m)*t.run*q}d=Math.max(-.438*P-.605*c*G+.201*Math.sin((k-.561)*Math.PI*2)*P,-m*4.24)}h=((h-i*.086)*n+.296*i*f+.081*f*Math.sin(r))/Math.cos(r),d*=n;let b=n*m,x=0,g=0,v=!0;if(p){let k=ya(p,f,h);h=k.z,b=b*(1-k.settle)+k.y,x=k.toe,g=k.turn,v=k.contact,d=d*(1-k.settle)+x}let y=p?.dodge,w=0;if(p?.ready&&(w+=f*.051*p.ready-.027*p.rest,h+=f*.104*p.ready),y){let k=f===y.side,P=D(y.load+y.reach+y.trail+y.plant,0,1);w=f*(k?.031*y.load+.295*y.reach+.16*y.plant:.127*y.load+.213*y.reach+.11*y.trail),h=h*(1-.88*P)+(k?-.106:.151)*P,b=b*(1-P)+(k?.142*y.reach:.179*y.trail),d=d*(1-P)-(k?.062*y.reach:.351*y.trail),v=b<.007,g=y.side*(k?.226:.487)*P}let T=Math.sqrt(Math.max(.001,(W0+G0-.002)**2-h*h)),M=l-.031-.099-b,A=Math.min(T,w?Math.hypot(M,w):M),S=w?Math.atan2(w,M):0,z=Math.acos(D((A*A+h*h-W0*W0-G0*G0)/(2*W0*G0),-1,1)),C=Math.atan2(-h,A)+Math.atan2(G0*Math.sin(z),W0+G0*Math.cos(z));return{phase:s,support:s<a&&v,turning:g,spread:S,lateral:w,plantar:b,z:h,y:A,pitch:d,thigh:C,knee:-z,ankle:d+z-C,lift:m}}var kr=new S0,za=new no,Ee=new Y;function zr(t){let o=[];for(let f of t.children){if(!f.isMesh)continue;f.updateMatrix();let n=f.geometry.attributes.position;for(let l=0;l<n.count;l++)Ee.fromBufferAttribute(n,l).applyMatrix4(f.matrix),Ee.y<.046&&o.push(Ee.x,Ee.y,Ee.z)}return new Float32Array(o)}function Sr(t,o,f){let{thigh:n,shin:l,foot:r}=f;n.updateMatrix(),l.updateMatrix(),r.updateMatrix();let i=kr.copy(o.matrix).multiply(n.matrix).multiply(l.matrix).multiply(r.matrix).elements,p=f.sole??(f.sole=zr(r)),e=t.u+t.across*i[12]+t.back*i[14],a=t.across*i[0]+t.back*i[2],c=t.across*i[4]+t.back*i[6],s=t.across*i[8]+t.back*i[10],u=t.base+.009+i[13],h=2;for(let m=0;m<p.length;m+=3){let d=p[m],b=p[m+1],x=p[m+2],g=e+a*d+c*b+s*x;h=Math.min(h,u+i[1]*d+i[5]*b+i[9]*x-Xo(g))}return h}function Sa(t,o,f,n,l){let r=Math.sign(-f.back),i=Math.abs(f.back);if(i<.74)return o;let p=l>3.22?2:1,e=2*de*p/i,a=me[1]-me[0]-13*de,c=f.u-me[0]-.5*de+r*.067;for(let h=1;h<3;h++)c-=a*D((f.u-me[h]+1.86)/1.86,0,1);p===2&&(t.contact=Math.min(t.contact,.224));let s=.5*t.contact+r*c/(2*de*p),u=s-o-Math.round(s-o);return t.stride=e,(o+D(u,-n*2.94,n*2.94)+2)%1}function Aa(t,o){let f=Math.min(...me.map(n=>Math.max(n-t.u,0,t.u-n-10*de)));return D(1-1.17*Math.max(0,f-.31),0,1)*(.074+.058*o)}function Pa(t,o,f,n,l){t.updateMatrix();let r=0;for(let i of o){let{pose:p,thigh:e}=i,c=.004-Sr(n,t,i),s=p.support?0:Math.min(1,p.plantar*12),u=Math.max(c,c*(1-s)+s*.084),h=Math.cos(e.rotation.z),m=Math.sqrt(Math.max(.001,(W0+G0-.002)**2-p.z**2)),d=p.y-(l.air?Math.max(0,u):u)/h;p.support&&(r=Math.min(r,(m-d)*h)),i.rise=u,i.drop=Math.min(d,p.support?1/0:m)}t.position.y+=r;for(let i of o){let{thigh:p,shin:e,foot:a,pose:c,contact:s}=i,u=D(i.drop+r/Math.cos(p.rotation.z),.01,W0+G0-.002),h=Math.acos(D((u*u+c.z**2-W0**2-G0**2)/(2*W0*G0),-1,1));za.copy(p.quaternion).multiply(e.quaternion).multiply(a.quaternion),p.rotation.x=Math.atan2(-c.z,u)+Math.atan2(G0*Math.sin(h),W0+G0*Math.cos(h)),e.rotation.x=-h,a.quaternion.copy(p.quaternion).multiply(e.quaternion).invert().multiply(za),c.y=u,c.thigh=p.rotation.x,c.knee=-h,s.position.y+=i.rise}f.position.y=.032+Xo(n.u)-n.base}var T1=new WeakMap;function Ar(t){if(!t.sheets?.length||!t.index)return t;if(T1.has(t))return T1.get(t);let o=t.index.array,f=new o.constructor(o.length),n=0,l=0;function r(e){e>n&&(f.set(o.subarray(n,e),l),l+=e-n),n=e}for(let{vertex:e,offset:a,n:c,m:s,reverse:u,wrap:h,chin:m,radius:d}of t.sheets){if(r(a),h&&d<34e-5&&e%5!==0){n=a+c*s*6;continue}let b=c+(h?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),g=h?Math.min(c,Math.max(4,Math.ceil(c*.55))):x(c),v=h&&d<.001?Math.max(4,Math.ceil(s/3)):x(s),y=0;for(let w=1;w<=s;w++){let T=m?.[w];if(w<s&&!(T>=930&&T<=951)&&Math.floor((w+.5)*v/s)===Math.floor((w-.5)*v/s))continue;let M=0;for(let A=1;A<=g;A++){let S=h&&A===g?0:Math.round(A*c/g),z=e+y*b+M,C=e+y*b+S,k=e+w*b+M,P=e+w*b+S;f[l++]=z,f[l++]=u?k:C,f[l++]=P,f[l++]=P,f[l++]=u?C:k,f[l++]=z,M=S}y=w}n=a+c*s*6}if(r(o.length),l>=o.length)return t;let i=new o0,p=f.slice(0,l);if(i.name=t.name,t.morphAttributes.position){let c=function(s){let{array:u,itemSize:h,normalized:m}=s,d=new u.constructor(a.length*h);for(let b=0;b<a.length;b++)for(let x=0;x<h;x++)d[b*h+x]=u[a[b]*h+x];return new j0(d,h,m)},e=new Uint32Array(t.attributes.position.count),a=[];for(let s=0;s<l;s++){let u=p[s];e[u]||(e[u]=a.push(u)),p[s]=e[u]-1}for(let[s,u]of Object.entries(t.attributes))i.setAttribute(s,c(u));i.morphTargetsRelative=t.morphTargetsRelative;for(let[s,u]of Object.entries(t.morphAttributes))i.morphAttributes[s]=u.map(c)}else for(let[e,a]of Object.entries(t.attributes))i.setAttribute(e,a);return i.setIndex(new j0(p,1)),T1.set(t,i),i}function Ca(t){let o=!1,f;return(n,l,r)=>{if(!t.visible)return;let i=n.matrixWorldInverse.elements,p=t.position,e=-(p.x*i[2]+(p.y+1.59)*i[6]+p.z*i[10]+i[14]),a=.12*l*n.projectionMatrix.elements[5]/Math.max(.001,e),c=r??a<(o?97:78);if(c!==o){f||(f=[],t.traverse(s=>{if(!s.isMesh||!s.geometry.sheets)return;let u=s.geometry,h=Ar(u);u!==h&&f.push({obj:s,full:u,far:h})}));for(let{obj:s,full:u,far:h}of f)s.geometry=c?h:u;o=c}}}var Se=t=>Math.max(0,Math.min(1,t)),Pr=t=>{let o=Se(t);return o*o*(3-2*o)},Oe=(t,o,f,n)=>t+(o-t)*(1-Math.exp(-f*n));function Ba(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(o,f,n,l)=>{if(!o)return t;let r=Se((Math.abs(f)-2.35)*.25),i=l?.load||0,p=l?.reach||0,e=l?.plant||0,a=Se(n.launch+(n.air?1:0)+.8*n.land+i+p+.79*e),c=Se(.78*n.launch+.44*n.tuck+.78*n.land+.74*i+.36*p+.42*e),s=Pr((n.s-.24)/.43),u=-2.76*n.launch+(n.air?-2.42+7.42*s:0)+3.56*n.land-.91*i+.86*p+3.94*e,h=Math.max(.42*r,a),m=Se(.28*r+c),d=Se(.13*n.launch+.59*n.land+.18*p+.41*e),b=Math.max(r,.76*a);return t.attention=Oe(t.attention,h,h>t.attention?39:9,o),t.vertical=Oe(t.vertical,u,a>.2?29:12,o),t.brow=Oe(t.brow,m,m>t.brow?24:8.5,o),t.exhale=Oe(t.exhale,d,d>t.exhale?20:7.3,o),t.heat=Oe(t.heat,b,b>t.heat?1.64:.48,o),t}}function Cr(t=!1){let o=new J,f=I0(o,0,.935),n=I0(f),l=I0(n,0,.644,-.014),r=w1(l,t),i=t?Yn(n,f):Wn(n,f),p=T0(96,96,T=>{let M=T.createRadialGradient(48,48,6,48,48,48);M.addColorStop(0,"#030511c0"),M.addColorStop(1,"#03041100"),T.fillStyle=M,T.fillRect(0,0,96,96)}),e=new n0({map:p,depthWrite:!1,transparent:!0}),a=new no,c=new O1(0,0,0,"YXZ"),s=s0(o,new f0(1.04,1.05),e,0,.035,0);s.rotation.x=-Math.PI/2;for(let T of i)T.contact=s0(o,new f0(.285,.456),e,0,.034,0),T.contact.rotation.x=-Math.PI/2;let u=va(),h=Ba(),m,d=0,b=0,x=0,g=0,v=0,y=0,w=0;return{root:o,street:Ca(o),climb:t,head:l,body:n,hips:f,sides:i,get stride(){return{cycle:d,speed:v,motion:x,air:!!m?.jump.air,bank:m?.bank,dodge:m?.dodge,pivot:m?.pivot,land:m?.jump.land}},update(T,M,A=0,S=!0,z=0,C=0,k=0,P=0,B=null){y+=(D(z,-1,1)-y)*(1-Math.exp(-T*7.84)),w+=(D(C,-1,1)-w)*(1-Math.exp(-T*14)),b+=T;let G=D(Math.abs(M)/1.52,0,1);x+=(G-x)*(1-Math.exp(-T*19)),Math.abs(M)>.1&&(v+=(Math.abs(M)-v)*(1-Math.exp(-T*15)));let F=D(A/.83,0,1);g=A?F*F*(3-2*F):g*Math.exp(-T*9);let j=m=u(T,M,B,g),L=j.jump,R=Ma(v),_=R.sprint;d=(d+1+T*M/R.stride*(1-L.tuck))%1;let K=B?.stair;K&&Math.abs(M)>.21&&!L.air&&!j.dodge&&(d=Sa(R,d,K,T,v));let U=d*2*Math.PI,N=x*Math.sin(U),X=x*Math.cos(U),Z=x*(1-g)*(1-.5*L.tuck),a0=t&&!j.dodge&&!L.air?(1-x)**3*(1-g)**3*(1-L.land)*(1-L.launch):0,q=a0*(.86+.14*Math.sin(b*1.36));j.ready=a0,j.rest=q;let E=Ta(d,_,Z)-.346*g-j.sink-.016*a0-(K?Aa(K,Z):0);f.position.set(.016*N+.024*j.bank+j.shift+.027*q,E+L.height,.076*g+.048*L.land+.034*L.launch),s.scale.setScalar(1+.41*L.height),f.rotation.y=(.104+.083*_)*X,n.rotation.set(-.094*Z-.145*_*Z-.566*g+.009*Math.sin(b*2.96)+j.pitch,-(.221+_*.164)*X-.117*g+j.twist-.124*a0,.04*N-.027*g+j.roll+.036*q),l.rotation.set(.079*Z+.097*_*Z+.149*g+.014*Math.cos(b*3.03)-j.pitch*.61,.111*X+.058*Math.sin(b*1.334)+j.headTurn+.108*a0,-.019*N-j.roll*.55-.083*q);let e0=h(T,M,L,j.dodge),v0=(.11+.38*e0.heat)*Math.max(0,.34+.66*Math.sin(2.96*b+.16)),U0=y-(1-Math.abs(y))*e0.brow;r.update(b,T,U,Z,l.rotation.y,g,S,U0,D(w+.84*j.look,-1,1),Math.max(v0*(1-.54*e0.brow),k,e0.exhale),P,e0);for(let W of i){let{s:h0,thigh:Vt,shin:N0,foot:se,shoulder:$e,elbow:Ke,hand:Je,contact:M0}=W,u0=ka(R,d,h0,Z,E,f.rotation.y,g,j);W.pose=u0,j.dodge||a0>.001||B?.stair?Vt.rotation.set(u0.thigh,0,u0.spread,"ZXY"):Vt.rotation.set(u0.thigh,0,h0*(.094*Z*u0.lift+.161*g),"XYZ"),N0.rotation.x=u0.knee,c.set(u0.pitch,.053*h0+u0.turning-h0*.126*a0,-.038*h0*g,"YXZ"),a.setFromEuler(c),se.quaternion.copy(f.quaternion).multiply(Vt.quaternion).multiply(N0.quaternion).invert().multiply(a);let E0=h0===-1?g:0,ot=j.dodge,_t=ot?h0*ot.side*(.431*ot.load-.839*ot.reach+.61*ot.plant):0,ut=Math.cos(u0.phase*2*Math.PI-Math.PI*R.contact+.531)*Z,it=Math.sin(u0.phase*2*Math.PI-Math.PI*R.contact)*Z;$e.rotation.set((.463+.427*_)*it-.086-.226*Z-.131*_*Z+g*.362+E0*.67-h0*L.lead*L.tuck*.673-.481*L.launch+.119*L.land+_t+(h0===1?-.19:.089)*q,-.076*h0*Z,h0*(.137+.05*Z+.095*_*Z-.319*E0+j.spring*.62+.125*Math.abs(j.bank))),Ke.rotation.set(.198+(h0===1?.436:.103)*q+Z*(.356+.799*_+.107*ut)+E0*.653+.295*L.launch+(ot?.reach||0)*.739-.22*L.tuck*Z,h0*.122*Z,0),Je.rotation.set(-.071+.182*E0,-h0*(.044+.787*E0),.027*h0);let O0=.24+.296*Z*_+.044*Z*(1+h0*Math.sin(U))+.113*L.tuck+.024*Math.sin(b*1.79);Je.userData.grip(O0*(1-.968*E0)),M0.visible=!L.air&&u0.plantar<.18,M0.position.set(h0*.091+f.position.x+u0.lateral,.032,u0.z-.052),M0.scale.setScalar(1-.61*u0.plantar)}B?.stair?Pa(f,i,s,B.stair,L):s.position.y=.035;for(let{kneeGuide:W,shin:h0}of i)W.rotation.x=h0.rotation.x*.5;i.tick?.(T,b,U,Z,j.bank,L.land)}}}function Br(t,o,f,n){let l=Math.min(2160/Math.max(t,o),Math.sqrt(3e6/(t*o)),f*3/t,n*3/o);return[Math.max(1,Math.floor(t*l)),Math.max(1,Math.floor(o*l))]}function Ir(t,o,f){let{scene:n,camera:l}=o,r=t.domElement,i=r.width,p=r.height,[e,a]=Br(f.width,f.height,i,p),c=document.createElement("canvas");c.width=e,c.height=a;let s=c.getContext("2d",{alpha:!1}),u=l.aspect;try{let h=t.getPixelRatio();for(let m=0;m<a;m+=p)for(let d=0;d<e;d+=i){let b=Math.min(e-d,i),x=Math.min(a-m,p);t.setViewport(0,(p-x)/h,b/h,x/h),l.setViewOffset(e,a,d,m,b,x),t.render(n,l),s.drawImage(r,0,0,b,x,d,m,b,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return c}finally{l.aspect=u,l.clearViewOffset(),t.setViewport(0,innerHeight-f.bottom,f.width,f.height),t.info.reset(),t.render(n,l)}}function Ia(){let t=M=>document.getElementById(M),o=t("poseHold"),f=t("poseRate"),n=t("poseStep"),l=t("photoTake"),r=t("photoSheet"),i=t("printShot"),p=t("photoSave"),e=t("photoStatus"),a=[1,.5,.25],c=!1,s=0,u=0,h=!1,m=0,d="";function b(){let M=c?"동작 재생":"동작 정지";o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",M),o.title=M+" (P)",f.textContent=a[s]+"×",f.setAttribute("aria-label","재생 속도 "+a[s]+"배"),f.dataset.slow=String(s!==0)}function x(){m++,d&&URL.revokeObjectURL(d),d="",p.removeAttribute("href"),i.removeAttribute("src"),p.hidden=i.hidden=!0}r.onclose=()=>{r.open||x()},t("photoClose").onclick=()=>r.close();function g(){c=!c,u=0,b()}function v(){s=(s+1)%a.length,b()}function y(){c=!0,u++,b()}function w(){h=!0}o.onclick=g,n.onclick=y,f.onclick=v,l.onclick=w;let T={KeyP:g,KeyL:v,Period:y,KeyF:w};return{get reviewing(){return r.open},reset(){c=h=!1,s=u=0,r.open&&r.close(),b()},control(M){return r.open?(M==="Escape"&&r.close(),!0):Object.hasOwn(T,M)?(T[M](),!0):!1},tick(M){return r.open?0:u?(u--,1/30):h||c?0:M*a[s]},capture(M,A,S,z){if(!h||u||r.open)return;h=!1,x();let C=m;e.textContent="사진 준비 중",r.showModal();let k=()=>{C===m&&(e.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let P=Ir(M,A,S),B=P.width+" × "+P.height;P.toBlob(G=>{if(!(!r.open||C!==m)){if(!G)return k();d=URL.createObjectURL(G),i.onerror=k,i.onload=()=>{!r.open||C!==m||(p.href=d,p.download="Nightline-"+z+".jpg",e.textContent=B,p.hidden=i.hidden=!1)},i.src=d}},"image/jpeg",.957)}catch{k()}}}}var i0=t=>document.getElementById(t),Gr=t=>"#"+t.toString(16).padStart(6,"0");function Dr(t){let o=Jo[t],f=mt[t];return T0(384,512,(n,l,r)=>{n.translate(l/2,r/2),n.scale(l/(f.width*1.7),r/(f.length*1.37));function i(p,e,a,c,s,u){n.save(),n.translate(p,e),n.scale(a,c);let h=n.createRadialGradient(0,0,u,0,0,1);h.addColorStop(0,"rgba(1,3,11,"+s+")"),h.addColorStop(.54,"rgba(1,3,12,"+s*.48+")"),h.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=h,n.fillRect(-1,-1,2,2),n.restore()}i(0,0,f.width*.82,f.length*.675,.87,.26);for(let p of[-1,1]){i(p*f.width*.198,0,f.width*.423,f.length*.593,.84,.39);for(let[e,a]of[[o.front,o.frontTrack],[o.back,o.rearTrack]]){let c=p*a;i(c,e,.386,.484,.76,.13),i(c,e,.222,.263,1,.29),i(c,e,.154,.138,.91,.32)}}})}function jr(){let t=new ao,o=new Z1(35,1,.05,48),f=x0(9957113),n=x0(14740735),l=x0(16363088),r=new J;t.userData.depot=!0,t.add(r),t.background=new d0(1054500),t.fog=new Q1(1318197,9,27),t.add(new Y1(14937855,10323104,1.46));let i=[];for(let[x,g,v,y,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let T=new E1(x,g);T.position.set(v,y,w),t.add(T),i.push(T)}let p=T0(1024,1024,(x,g,v)=>{x.fillStyle="#444e61",x.fillRect(0,0,g,v),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=g;w+=128)x.strokeRect(w,0,128,v),x.strokeRect(0,w,g,128);x.translate(512,512);for(let[w,T,M]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=T,x.lineWidth=M,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let y=x.createRadialGradient(0,0,80,0,0,545);y.addColorStop(0,"#a4bfd137"),y.addColorStop(1,"#040c20b0"),x.fillStyle=y,x.fillRect(-512,-512,1024,1024)});I(r,0,-.15,0,60,.2,60,1514539),s0(r,new f0(10,10),new c0({map:p,shininess:5}),0,.001).rotation.x=-Math.PI/2;let e=T0(256,256,x=>{let g=x.createRadialGradient(128,128,34,128,128,128);g.addColorStop(0,"#00000aff"),g.addColorStop(.53,"#00000ae6"),g.addColorStop(1,"#00000a00"),x.fillStyle=g,x.fillRect(0,0,256,256)}),a=s0(t,new f0(1,1),new n0({map:e,transparent:!0,depthWrite:!1}),0,.012,0);a.rotation.x=-Math.PI/2;let c=T0(2048,512,(x,g,v)=>{x.fillStyle="#283549",x.fillRect(0,0,g,v),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let y=0;y<512;y+=24)x.fillRect(0,y,g,4)}),s=new n0({map:c});for(let x=0;x<4;x++){let g=new J;g.rotation.y=x*Math.PI/2,t.add(g),I(g,0,4,-8.4,16.8,9,.25,2108994),s0(g,new f0(10.6,2.65),s,0,2.86,-8.21);for(let v=-8;v<=8;v++)Math.abs(v)>=6&&(I(g,v,3,-8,.27,6,.42,1253684),I(g,v,2,-7.77,.046,3.63,.027,v%2?f:n)),I(g,v,.4,-8,.981,.8,.48,1054501),I(g,v,.397,-7.74,.55,.041,.023,l);for(let v=-7;v<0;v+=2.1)I(g,0,5.5,v,14,.142,.366,1515314),I(g,0,5.414,v,12,.037,.189,n);I(g,0,1.146,-8.11,16,.045,.11,f),I(g,0,4.441,-8.025,16,.102,.14,n),t0(g)}t0(r);let u=new J;t.add(u);let h=T0(1024,1024,(x,g,v)=>{let y=x.createRadialGradient(g*.62,v*.46,15,g*.55,v*.5,g*.56);y.addColorStop(0,"#516375"),y.addColorStop(.45,"#2a3c50"),y.addColorStop(1,"#0c1224"),x.fillStyle=y,x.fillRect(0,0,g,v);let w=x.createLinearGradient(0,0,g,v);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,g,v)}),m=s0(t,new f0(2,2),new n0({map:h,depthTest:!0,depthWrite:!0}));m.renderOrder=-100;let d=[];function b(x){a.material.map=x==null?e:d[x]??(d[x]=Dr(x))}return{scene:t,camera:o,turntable:u,shadow:a,shell:r,lamps:i,sweep:m,setGround:b}}function qr(t,o,f,n,l){let r=null,i=0,p,e=0,a=0,c=null,s=0,u=Ia(),h=i0("turntable"),m,d=[],b=!1,x=0,g=[...i0("carView").children],v=new Y,y=new Y,w=new Y(0,1,0);function T(q){x=q,e=[.82,Math.PI-.288,1.934,-.054,.329,2.115][q],a=[.245,.157,.134,.286,.213,.089][q];for(let[E,e0]of g.entries())e0.setAttribute("aria-pressed",E===q?"true":"false");i0("dragText").textContent=q===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",s=performance.now()}for(let[q,E]of g.entries())E.onclick=()=>T(q);let M=!1,A,S=!0,z=!1,C=0,k=0,P=0,B=1,G=new Map;function F(q){z=q,G.has(z)||G.set(z,n().runner(z)),A=G.get(z),r.turntable.clear(),r.turntable.add(A.root),i0("profession").textContent=z?"심야선 복구반　·　고층 구조 장비":"심야선 통신 복구반　·　현장 기사"}let j=["frameRack","paceRack","gearRack","moodRack"];function L(){for(let[q,E]of j.entries())for(let[e0,v0]of[...i0(E).children].entries())v0.setAttribute("aria-pressed",e0===[B,C,z?2:S?0:1,k][q]?"true":"false")}for(let[q,E]of j.entries())for(let[e0,v0]of[...i0(E).children].entries())v0.onclick=()=>{q===0&&(B=e0),q===1&&(C=e0,P=0,e0&&(B=0)),q===2&&(S=e0===0,z!==(e0===2)&&(F(e0===2),B=0,C=0,P=0)),q===3&&(k=e0,P=0,B=Math.max(2,B),C=0),s=performance.now()+3400,L()};function R(q){M=q,i0("gearPage").hidden=!M,i0("carPage").hidden=M,i0("inspectMode").textContent=M?"차량 보기　↗":"윤해솔 보기　↗",i0("inspectMode").ariaLabel=M?"차량 보기":"윤해솔 인물 보기",i0("dragText").textContent=M?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",s=performance.now(),M?(F(z),e=Math.PI+.281,a=.016,r.turntable.clear(),r.turntable.add(A.root),r.setGround(null),r.shadow.scale.set(.88,1.11,1),L()):(T(0),_())}i0("inspectMode").onclick=()=>R(!M),i0("gearApply").onclick=()=>N(!0);function _(){let q=i,E=mt[q],e0=f(q);r.turntable.clear(),m=null;let v0=e0.root.clone(!0);v0.visible=!0,v0.traverse(W=>{(W.name==="driver street"||W.name==="grip"||W.name==="driver arms"||W.name==="exhaust")&&(W.visible=!1),["steering","knuckle","rolling","coach"].includes(W.name)&&W.rotation.set(0,0,0),W.name==="wiper"&&(W.rotation.z=.051),W.name==="deck brake"&&(W.children[0].rotation.x=0,W.position.y=0),W.name==="active spoiler"&&(W.rotation.x=0,W.position.y=W.userData.rest??.945),W.name==="side view"&&(W.material=k0(6124937))}),v0.position.set(0,.012,0),v0.rotation.set(0,0,0),r.turntable.add(v0),r.setGround(q),r.shadow.scale.set(E.width*1.7,E.length*1.37,1),i0("carName").textContent=E.name,b=z!==!!o.climb||S!==(o.helmet!==!1),i0("carChoose").textContent=b?"장비와 차량 함께 적용":"이 차량 선택",i0("carCode").textContent=E.code,i0("carInfo").textContent=E.summary,i0("carIndex").textContent="0"+(q+1)+"   /   0"+mt.length,i0("vehicleSpecs").innerHTML=[["길이",E.length.toFixed(2)+" m"],["주행 상한",Math.round(E.top*3.6)+" km/h"],["부스트 상한",Math.round(E.boost*3.6)+" km/h"]].map(([W,h0])=>"<div><span>"+W+"</span><b>"+h0+"</b></div>").join("");let U0=i0("swatches");U0.replaceChildren();for(let[W,[h0,Vt]]of E.colors.entries()){let N0=document.createElement("button");N0.style.setProperty("--paint",Gr(Vt)),N0.title=h0,N0.setAttribute("aria-label",h0),N0.onclick=()=>{p[i]=W,K()},U0.appendChild(N0)}K()}function K(){let q=i,E=p[q];f(q).paint.color.setHex(No(q,E)),i0("colorName").textContent=mt[q].colors[E][0];for(let[e0,v0]of[...i0("swatches").children].entries())v0.setAttribute("aria-pressed",e0===E?"true":"false")}function U(q=!1,E,e0=!1){u.reset(),P=0,r||(r=jr()),i=E??o.vehicleId,p=[...o.paint],e=.82,a=.245,s=performance.now(),i0("showroom").hidden=!1,document.body.classList.add("inGarage"),i0("hud").inert=!0,S=!e0&&o.helmet!==!1,z=e0||!!o.climb,b=!1,C=0,k=0,B=1,R(q),e0&&T(5)}function N(q){if(i0("showroom").hidden)return;q&&((M||b)&&(o.helmet=S,o.climb=z),M||(W1(o,i),o.paint=p),o.save(o));for(let e0=0;e0<mt.length;e0++)f(e0,!1)?.paint.color.setHex(No(e0,o.paint[e0]));i0("showroom").hidden=!0,document.body.classList.remove("inGarage"),i0("hud").inert=!1,r.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),c=null;let E=b&&!M?z?"등강복":S?"현장 헬멧":"무전 이어셋":"";for(let e0 of d)e0?.torso.removeFromParent();m=null,l(q,M,E)}function X(q){if(M){B=(B+q+5)%5,L();return}i=(i+q+mt.length)%mt.length,_()}i0("carPrev").onclick=()=>X(-1),i0("carNext").onclick=()=>X(1),i0("carChoose").onclick=()=>N(!0),i0("carBack").onclick=()=>N(!1),h.onpointerdown=q=>{q.target.closest("button")||(h.setPointerCapture(q.pointerId),c={id:q.pointerId,x:q.clientX,y:q.clientY})},h.onpointermove=q=>{if(!c||q.pointerId!==c.id)return;e+=(q.clientX-c.x)*.009;let E=!M&&x===3;a=D(a+(q.clientY-c.y)*.0045,M||E?-.375:.045,M?.565:1.07),E&&(e=D(e,-1.33,1.33)),c.x=q.clientX,c.y=q.clientY,s=performance.now()+3100},h.onlostpointercapture=h.onpointercancel=h.onpointerup=()=>{c=null};function Z(q){u.control(q)||((q==="ArrowLeft"||q==="KeyA")&&X(-1),(q==="ArrowRight"||q==="KeyD")&&X(1),(q==="Escape"||q==="KeyG")&&N(!1),q==="KeyH"&&R(!M),q==="Enter"&&N(!0))}function a0(q,E,e0){if(!r||i0("showroom").hidden||u.reviewing)return;E=u.tick(E),!c&&e0&&q-s>2e3&&!M&&!x&&(e+=E*.118);let v0=h.getBoundingClientRect(),U0=v0.width/v0.height,{camera:W,turntable:h0,shadow:Vt}=r;W.aspect=U0;let N0=!M&&x===5;if(r.scene.userData.occupant=N0,N0&&!m&&(m=gn(h0.children[0],i,n(),z,d)),!M&&m&&m(N0,E,S,e0),M){let M0=[3.67,1.589,.884,1.143,1.204][B],u0=[C===4?.975:.5,.405,.184,.152,.074][B],E0=[C===3?1.35:1.19,.48,.208,.147,.061][B],ot=C===3?1.052:.877;if(!B&&v0.height<480){let it=Math.min(.29,65/v0.height),O0=.072,Rt=C===3?2.24:1.86;E0=Math.max(E0,Rt/(2*(1-it-O0))),ot=Rt*.5+Math.max(E0,u0/U0)*(O0-it)}W.fov=2*Math.atan(Math.max(E0,u0/U0)/M0)*180/Math.PI,P+=E;let _t=null;if(C===3){let it=P,O0=(it%2.12-.618)*60,Rt=Math.floor(it/2.12)%2?1:-1;_t={jump:O0<0||O0>an?null:{...sn(O0),lead:Rt}}}if(M&&(A.root.position.x=0),C===4){let it=P,O0=(it%1.337-.318)*60,Rt=Math.floor(it/1.337)%2?1:-1;_t={dodge:O0>0&&O0<on?nn(O0,Rt):null};let Uo=D((O0-4)/22,0,1);A.root.position.x=(Uo*Uo*(3-2*Uo)-.5)*.56*Rt}let ut=k===3?ca(P):null;A.update(E,[0,2.35,6.35,5.33,0][C],0,S,ut?.expression??[0,-1,1][k],ut?.gaze??[0,.45,-.36][k],ut?.jaw??0,0,_t),h0.rotation.y=e,B>=2?(y.set(0,B===4?-.003:-.012,B===4?-.081:B===3?-.023:-.016),A.head.localToWorld(y)):B===1?(y.set(0,.397,-.024),A.body.localToWorld(y)):y.set(0,ot,0),W.position.copy(y),W.position.z+=M0*Math.cos(a),W.position.y+=M0*Math.sin(a),W.lookAt(y)}else if(N0)v.set(bn(i),i===1?1.235:i===2?1.012:1.044,.017).applyAxisAngle(w,e),W.position.copy(v),W.position.z+=2.43*Math.cos(a),W.position.y+=2.43*Math.sin(a),W.fov=Math.atan(Math.max(.31,.398/U0)/2.43)*360/Math.PI,W.lookAt(v);else if(x===3)W.fov=D(Math.atan(1.228/U0)*360/Math.PI,62,94),W.position.set(-.071,i===1?1.368:i===2?1.121:1.17,.303),W.rotation.set(-a,-e,0,"YXZ");else if(x){let M0=Jo[i],u0=x===2,E0=x===1,ot=u0?.636:1.19,_t=u0?.798:1.768,ut=u0?1.86:5.491;v.set(u0?-M0.frontTrack:0,u0?M0.radius+.056:i===1?.834:.646,u0?M0.front:E0?-1.131:1.212).applyAxisAngle(w,e),W.position.copy(v),W.position.z+=ut*Math.cos(a),W.position.y+=ut*Math.sin(a),W.fov=Math.atan(Math.max(ot,_t/U0)/ut)*360/Math.PI,W.lookAt(v)}else{let M0=Math.min(7.15,4.42/Math.max(.001,Math.sin(a)));W.fov=Math.max(31,2*Math.atan((mt[i].length*.5+.84)/(U0*M0))*180/Math.PI,2*Math.atan((1.57+Math.sin(a)*1.36)/M0)*180/Math.PI),W.position.set(0,.78+Math.sin(a)*M0,Math.cos(a)*M0),W.lookAt(0,i===1?.88:.74,0)}let se=M&&(B>=1||z);if(r.shell.visible=!se,r.sweep.visible=se,r.shadow.visible=!se||M&&B===0,se){let M0=B===0?5.6:4,u0=Math.tan(Math.PI*W.fov/360)*M0;r.sweep.quaternion.copy(W.quaternion),r.sweep.position.copy(W.position).addScaledVector(W.getWorldDirection(new Y),M0),r.sweep.scale.set(u0*Math.max(1,U0)*1.001,u0*1.001,1)}let[$e,Ke,Je]=r.lamps;$e.position.set(...M?[4.6,6.7,6.92]:[6,12,3]),$e.intensity=M?2.06:2.43,Ke.position.set(...M?[-5,3,-3]:[-8,6,-4]),Ke.intensity=M?2.55:2.03,Je.intensity=M?2.07:1.24,W.updateProjectionMatrix(),h0.rotation.y=!M&&x===3?0:e,Vt.rotation.set(-Math.PI/2,0,e,"YXZ"),t.setViewport(0,innerHeight-v0.bottom,v0.width,v0.height),t.info.reset(),t.render(r.scene,W),u.capture(t,r,v0,M?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][i])}return{enter:U,command:Z,draw:a0,previewCharacter(q){M&&(S=!1,F(q==="ascent"),q==="gear"&&(C=1),q==="motion"&&(C=3,P=.914,u.control("KeyL"),u.control("KeyL")),B=q==="eyes"?4:q==="haesol"||q==="motion"?3:0,z||(e=Math.PI+(q==="gear"?.667:.193),a=.013),L())},get display(){return r?.turntable.children[0]},get inspecting(){return M?A:null},get open(){return!i0("showroom").hidden}}}var k1=t=>document.getElementById(t),Ae=(t,o,f)=>{let n=D((t-o)/(f-o),0,1);return n*n*(3-2*n)},Ga=new Y,z1=new Y,S1=Math.max(.048,Mn(yt.x,yt.z)),Lr={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]};function Fr(t){let o=t.echo,f=t.stage===7&&pn(o);if(document.body.classList.toggle("last-call",f),k1("callStrip").hidden=!f,!f)return;let n=o.phase==="parking"?["삼성역 1번 출구",o.both?"두 회선 모두 복구":o.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:Lr[o.both?"dual":o.primary][o.arrival.replied?1:0];for(let[l,r]of["callWho","callWords"].entries())k1(r).textContent!==n[l]&&(k1(r).textContent=n[l])}function Hr(t,o,f){let n=o.echo,l=n.arrival.elapsed,r=Ae(l,2.87,4.55),i=Ae(l,3.16,3.81),p=Ae(l,5.2,6.76),e=n.both?.98:n.primary==="shuttle"?.42:.6,a=Ae(l,.1,.85)*(1-p),c=.65-.98*r+.54*p;t.root.visible=!0,t.root.position.set(yt.x,S1,yt.z),t.root.rotation.y=-Math.PI-.24;let s=3.23,u=n.both?[0,.36,.55,.75,.96,1.33,1.52,1.65,1.82,2.02,2.27,2.44,2.63,2.8]:[0,.21,.36,.57,.73,1.11,1.28,1.47,1.61,1.82,2.01,2.28,2.43,2.59,2.77],h=0;for(let[v,y]of u.entries()){let w=(l-s-y)/(.072+.021*(v*3%4));h=Math.max(h,(.48+v*7%5*.119)*Math.exp(-w*w))}t.update(f,0,0,o.helmet!==!1,(-.45+(e+.45)*r)*(1-.36*p),c,h);let{body:m,head:d,sides:b}=t;m.rotation.set(.012*Math.sin(l*2.65),-.212+.251*r,-.016),d.rotation.set(-.104+.167*r-.055*Math.sin(3.32*l)*i-.132*p,.205-.283*r+.222*p,-.045-.072*a+.041*i);let x=b[1],g=Ga.set(o.helmet===!1?.106:.132,-.024,-.018);g.applyQuaternion(d.quaternion).add(d.position),g.lerp(z1.set(.208,-.138,-.088),1-a),z1.set(.824,-.722,-.985),bo(x,Ga,z1),x.hand.userData.grip(.236-.083*a,.22-.115*a),b[0].elbow.rotation.x=.255+.172*a}function Vr(t,o,f){let n=o.echo,l=n.arrival,r=t.aspect,i=r<.99;if(n.phase==="parking"){let h=f?Ae(l.elapsed/l.duration,.01,.97):.5,m=i?1.36:1;t.position.set(o.x+(2.52+2.84*h)*m,2.41+h*1.84,o.z-(6.2+1.87*h)*m),t.lookAt(o.x,.91+h*1.82,o.z+1.16+h*4.09),t.fov=i?63:51;return}let p=l.elapsed,e=f?Ae(p,0,6.42):.5,a=1.59-.416*e,c=.772-.413*e;t.position.set(yt.x-a*Math.sin(c),1.673+S1+.052*(1-e),yt.z+a*Math.cos(c));let s=yt.x+(i?.018:.173)*(1-.57*e);t.lookAt(s,1.429+S1+.12*e,yt.z-.044);let u=(.475-.179*e)*(i?1.52:1);t.fov=360/Math.PI*Math.atan(u/a)}function _r(){let t=new o0,o=[],f=[];function n(l,r,i,p){o.push(...l,...r,...i);for(let e=0;e<3;e++)f.push(...p)}for(let l of[-1,1]){let r=[.72,.043,0],i=[-.46,-.164,0],p=[-.43,.033,l*.12],e=[-.571,.144,l*.609],a=[-.26,.147,l*.458],c=[-.59,.208,l*.59];n(r,i,p,[.08,.35,.69]),n(r,p,e,l<0?[.92,1,1]:[.53,.93,1]),n(a,e,c,[.115,.61,.84]),n(r,[-.45,.035,l*.154],[-.44,.051,l*.204],[.21,.61,.82]),n(r,[.1,.057,l*.109],[.145,.078,l*.239],[.25,.88,1])}return t.setAttribute("position",new V(o,3)),t.setAttribute("color",new V(f,3)),t}function Rr(){let t={state:{value:new Z0},path:{value:new Z0}},o=new A0({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:mo,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${P0.x}.,${P0.z}.);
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
    }`}),f=new O(new f0(139,5.59),o);return f.rotation.x=-Math.PI/2,f.position.set(P0.x+65,.047,P0.z),f}function Wr(t){let o=new J,f=new nt(_r(),new n0({vertexColors:!0,side:$}),34),n=new nt(new Nt(.874,.028,5,34),new n0,12),l=new nt(new Q0,new n0,26),r=Rr(),i=new ie,p=new d0(7796479),e=new d0(16761420),a=new d0(12253695),c=new d0(7641276),s=[f,n,l];for(let h of s)h.frustumCulled=!1;o.add(...s,r),t.add(o);function u(h,m,d,b,x,g,v,y,w=0,T=0,M=0){let A=h.count++;i.position.set(d,b,x),i.scale.set(g,v,y),i.rotation.set(w,T,M,"YXZ"),i.updateMatrix(),h.setMatrixAt(A,i.matrix),h.setColorAt(A,m)}return(h,m,d)=>{if(o.visible=h.stage===8,!o.visible)return;let b=h.paper,x=De[b.index],g=r.material.uniforms;d||(m=0),g.state.value.set((x?.x||P0.x)-P0.x,m,+!!x,+!!x?.jump),g.path.value.set((x?.lane||0)*Zo,h.x,0,0),r.visible=b.phase!=="sent"&&b.phase!=="choice";for(let v of s)v.count=0;for(let v=b.index;v<Math.min(b.index+3,De.length);v++){let y=De[v],w=v===b.index,T=w?1:.67,M=1.15+.1*Math.sin(2.66*m+v);if(y.jump){for(let A of[-1,1])u(l,e,y.x,.47,P0.z+A*2.68,.085,.94,.085),u(l,a,y.x,.925,P0.z+A*2.68,.134,.08,.134);u(l,e,y.x,.185,P0.z,.039,.032,5.34);for(let A of[-1,0,1])u(f,w?e:c,y.x,1.45+.11*Math.sin(3*m+A),P0.z+A*Zo,.62,.62,.62,.123*A,2.44,.153)}else u(n,w?p:c,y.x,1.118,y.z,T,T,T,0,Math.PI/2),u(f,w?a:c,y.x,M,y.z,T*.91,T*.91,T*.91,.33*Math.cos(m*2.224),2.19+.27*Math.sin(1.84*m),.18)}if(b.blink>0&&d&&b.mask&1<<b.index-1){let v=.74-b.blink,y=De[b.index-1];for(let w=0;w<14;w++){let T=w*2.39,M=(1-v/.74)*(.08+.035*(w%3)),A=y.x+v*(h.s[3]*.91+Math.cos(T)*2.6),S=.96+v*(2.74+Math.sin(T*1.57)*1.86)-4.905*v*v,z=(y.jump?h.z:y.z)+Math.sin(T)*(.49+v*2.72);u(f,w%3===1?e:a,A,Math.max(.06,S),z,M,M,M,v*6.15+T,v*4.5+T,T)}}if(b.phase==="run"||b.phase==="ready"){for(let v of[-1,1])u(l,p,P0.finish,1.7,P0.z+v*2.74,.092,3.4,.092);u(l,a,P0.finish,3.38,P0.z,.093,.084,5.56)}else if(b.phase!=="miss"){let v=b.phase==="sent"?b.elapsed:0;for(let y=0;y<b.hits;y++){let w=y*.876+m*.349,T=Math.max(0,v-y*.092),M=Math.sin(w)*(1.7+.15*y)-T*3.39,A=.52*Math.cos(w*1.84)+T*1.59,S=Math.cos(w)*(1.8+.104*y)+b.choice*T*.72,z=y===0?.664:.315;u(f,y%3===0?e:a,h.x+M,2.7+A,h.z+S,z,z,z,.21*Math.sin(w),T>0?Math.PI+.11*b.choice:w+Math.PI*.5,-.214)}}for(let v of s)v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0)}}function Ur(t,o,f,n){let l=o.paper;if(l.phase==="choice"||l.phase==="sent"||l.phase==="miss"){let p=n?D(l.elapsed*.184,0,1):0,e=f?4.35:3.515;t.position.set(o.x+e,1.47+p*.61,o.z+e*(.55-.32*p)),t.lookAt(o.x-1.5*p,1.462+1.92*p,o.z+.275*p*l.choice);return}let r=n?(o.jump?.height||0)*.34:0,i=o.z-P0.z;t.position.set(o.x-(f?6.16:4.94),3.19+r,P0.z+i*.485),t.lookAt(o.x+3.54,1.01+r,P0.z+i*.206)}var Ht=7041416,Ce=11846367,D0=1119270,Nr=1250596,Da=1586256,Pe=7355076,Vo=12024319,ja=13945831,A1=5765887;function C1(t,o){let f=[];function n(l,r,i,p,e,a,c,s=0,u=0,h=0,m){let d=m||new Q0;d.scale(e,a,c),d.rotateX(s),d.rotateY(u),d.rotateZ(h),d.translate(r,i,p);let b=d,x=new d0(l),g=b.attributes.position.count,v=new Float32Array(g*3);for(let y=0;y<g;y++)x.toArray(v,y*3);b.setAttribute("color",new j0(v,3)),f.push(b)}return n.round=(l,r,i,p,e,a,c,s=.062)=>n(l,r,i,p,1,1,1,0,0,0,vn(e,a,c,s)),n.finish=()=>{let l=yn(f),r=new O(l,o);t.add(r);for(let i of f)i.dispose();return f.length=0,r},n}function P1(t,o,f,n,l,r,i,p=0){let e=new O(new f0(l,r),new n0({map:i}));e.position.set(o,f,n),e.rotation.y=p,t.add(e)}function qa(t=!1){return T0(768,256,(o,f,n)=>{o.fillStyle="#100e26",o.fillRect(0,0,f,n);let l=" Pretendard, sans-serif";o.fillStyle="#ab91ff",o.fillRect(10,14,748,9),o.fillRect(10,234,748,9),o.font="900 150px"+l,o.fillText("07",34,175),o.fillStyle="#f4efff",o.font="900 82px"+l,o.fillText(t?"전력 이송":"심야선",255,125,445),o.font="700 41px"+l,o.fillStyle="#83eaff",o.fillText("B A T T E R Y   /   219",263,198,470)})}function Er(t){let o=new J,f=C1(o,t),n=(l,r,i,p)=>f(p,l,0,0,1,1,1,0,0,Math.PI/2,new F0(i,i,r,32));n(0,.312,.427,Nr),n(.158,.012,.338,3224392),n(.166,.025,.293,Ce),n(.18,.01,.23,D0),n(.196,.025,.139,Ht),n(.215,.015,.076,Vo);for(let l=0;l<8;l++){let r=l*Math.PI/4;f(Ce,.188,.205*Math.cos(r),.205*Math.sin(r),.03,.164,.064,r),f(D0,.223,.104*Math.cos(r),.104*Math.sin(r),.014,.034,.031,r)}return f.finish(),o}function La(t){let o=new J;t.add(o);let f=new oo({vertexColors:!0,metalness:.3,roughness:.49}),n=new n0({vertexColors:!0}),l=C1(o,f),r=C1(o,n);l(D0,0,.49,0,1.86,.29,5.25),l.round(Pe,0,.948,-1.74,2.095,.836,1.99,.145),l.round(Ht,0,.546,-2.669,2.12,.268,.216),l(D0,0,.885,-2.74,1.48,.215,.038),l.round(Da,0,1.667,-1.547,1.991,.968,1.493),l(Da,0,1.67,-2.36,1.897,.956,.082,.391),l(D0,0,1.244,-2.582,1.928,.109,.108,.391),l.round(Pe,0,2.18,-1.473,2.088,.18,1.613,.077),l.round(ja,0,2.299,-1.11,1.26,.136,.675),r(A1,0,2.31,-1.462,1.156,.05,.024);for(let d=-3;d<=3;d++)l(Ht,d*.16,.86,-2.766,.022,.123,.042);l.round(D0,0,.872,1,2.148,.26,3.464),l.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),l.round(Pe,0,2.332,.995,2.154,.19,3.414),l(D0,0,2.43,1,1.81,.05,2.83),r(Vo,0,2.349,2.718,1.903,.061,.018);for(let d=0;d<13;d++){let b=-.315+d*.219;l(Ht,0,2.465,b,1.617,.052,.036)}for(let d of[-1,1]){l(Pe,d*1.004,1.683,-.879,.085,1,.188),l(Pe,d*.96,1.707,-2.345,.085,.961,.101,.391),l(Pe,d*1.011,1.242,-1.558,.089,.094,1.662),l(D0,d*1.049,1.149,-1.225,.04,.065,.22),l(D0,d*1.09,1.63,-2.012,.22,.062,.063),l.round(D0,d*1.201,1.65,-2.01,.094,.32,.155,.039),l(Ce,d*1.198,1.665,-1.936,.08,.235,.016),r(13236223,d*.795,1.039,-2.716,.36,.142,.062),r(A1,d*.53,1.061,-2.748,.25,.053,.027),l(Ht,d*1.058,.501,-.037,.086,.207,2.128);for(let b=0;b<4;b++){let x=-.277+b*.825;l.round(4600184,d*1.049,1.618,x,.099,1.037,.746,.036),l(D0,d*1.111,1.62,x,.042,.842,.607);for(let g=0;g<4;g++)l(8744620,d*1.129,1.339+g*.18,x,.049,.118,.482),r(g===3?Vo:A1,d*1.154,1.335+g*.18,x-.018,.008,.044,.395);l(Ht,d*1.124,1.624,x+.336,.099,1.206,.069)}l(ja,d*1.083,2.26,.993,.065,.083,3.416),l(D0,d*.886,1.636,2.667,.26,1.156,.072),r(16724303,d*.895,1.708,2.718,.096,.912,.045),l(Ht,d*.694,1.577,2.7,.061,1.17,.07);for(let b=0;b<3;b++)l(Ce,d*.714,1.125+b*.464,2.744,.102,.075,.033);for(let b=0;b<6;b++)r(16731509,d*(.48+b*.087),.801,2.757,.062,.097,.044);for(let b of[-1.755,1.714])for(let x=0;x<9;x++){let g=-.445+1.135*(x/8);l(D0,d*1.008,.43+.497*Math.cos(g),b+.51*Math.sin(g),.221,.085,.092,g)}}l.round(D0,0,.577,2.718,2.16,.252,.181),l(Ce,0,.541,2.815,1.975,.074,.021),l(D0,0,1.485,2.687,1.257,1.012,.068);for(let d=0;d<4;d++)l(Ht,0,1.14+d*.095,2.727,1.065,.031,.024);for(let d=0;d<8;d++)l(d%2===0?15777355:1446948,-.826+d*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let d of[-1,1])l(D0,d*.853,2.492,2.36,.138,.127,.141),l(Ce,d*.853,2.723,2.36,.034,.418,.034),r(Vo,d*.853,2.926,2.36,.054,.066,.054);l.finish(),r.finish();let i=qa(!0);for(let d of[-1,1])P1(o,d*1.166,1.623,.554,1.113,.371,i,d*Math.PI*.5);P1(o,0,1.772,2.749,1.186,.396,qa());let p=T0(512,128,(d,b,x)=>{d.fillStyle="#e6f2fa",d.fillRect(0,0,b,x),d.fillStyle="#14172b",d.font="900 94px Pretendard,sans-serif",d.textAlign="center",d.fillText("서울 07 0219",256,97,493)});P1(o,0,.761,2.821,.628,.157,p);let e=[],a=Er(f);for(let d of[-1,1])for(let b of[-1.755,1.714]){let x=new J,g=a.clone();x.rotation.y=d===1?0:Math.PI,x.position.set(d*.942,.434,b),x.add(g),e.push({w:g,sign:d,wrapper:x,front:b<0}),o.add(x)}let c=new ro({map:be(),color:12545535,opacity:.7,blending:to,depthWrite:!1}),s=new so(c);s.scale.set(4,2.05,1),s.position.set(0,2.37,2.79),o.add(s);let u=new O(new f0(4.55,9.45),new n0({map:be(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.072,o.add(u);let h=new n0({color:7666943}),m=new O(new Q0(1.158,.097,.078),h);return m.position.set(0,2.166,2.738),o.add(m),{root:o,update(d,b,x,g){o.position.set(d.x,0,d.z),o.rotation.y=-d.a;for(let{w:v,sign:y,wrapper:w,front:T}of e)v.rotation.x=-y*(d.travel??d.z)/.425,T&&(w.rotation.y=(y===1?0:Math.PI)-(d.steer||0));h.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),c.color.copy(h.color),c.opacity=g?.58+Math.sin(b*8)*.27:.62,m.scale.x=.87+(g?.13*Math.sin(b*4):0)}}}var B1=6352383,Fa=15249919,Or=16761686,Va=13303634,G1=new f0;function I1(t,o,f,n,l,r,i){let p=new O(G1,new n0({map:o,color:f,transparent:!0,depthWrite:!1,opacity:.95}));return p.rotation.x=-Math.PI/2,p.position.set(n,.088,l),p.scale.set(r,i,1),t.add(p),p}function Qe(t,o,f,n,l,r,i,p){let e=new O(new Q0(r,i,p),o);return e.position.set(f,n,l),t.add(e),e}function Qr(){return T0(256,1024,(t,o,f)=>{let n=t.createLinearGradient(0,0,0,f);for(let[l,r]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(l,"rgba(255,255,255,"+r+")");t.fillStyle=n,t.fillRect(0,0,o,f);for(let l=0;l<10;l++){let r=l*102+35;t.fillStyle="#ffffffec",t.fillRect(3,r-32,9,86),t.fillRect(244,r-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,r+35),t.lineTo(128,r-12),t.lineTo(197,r+35),t.stroke()}})}function Ha(t,o,f,n){let l=ho[f],r=f==="station"?B1:Or,i=new J;i.position.set(Ut(o)-l.lane,0,o),i.rotation.y=-Math.PI-Eo(o),t.add(i);let p=new oo({color:2434115,metalness:.4,roughness:.36}),e=new n0({color:r}),a=I1(i,n,r,0,7.6,3.43,16.7);for(let h of[-1,1])Qe(i,p,1.82*h,2.25,0,.168,4.53,.181),Qe(i,e,1.82*h,2.25,.099,.096,4.34,.033),Qe(i,e,1.37*h,3.51,.123,.8,.077,.043);Qe(i,p,0,4.26,0,3.81,1.34,.19),Qe(i,e,0,.12,0,3.712,.032,.27);let c=T0(768,256,(h,m,d)=>{h.fillStyle="#131731",h.fillRect(0,0,m,d),h.fillStyle=f==="station"?"#5aecff":"#ffc951",h.fillRect(0,0,m,14),h.fillRect(0,d-14,m,14),h.font="800 48px Pretendard, sans-serif",h.textAlign="center",h.fillText(f==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),h.font="900 126px Pretendard, sans-serif",h.fillStyle="#fff",h.fillText(l.name,384,207)}),s=new O(G1,new n0({map:c}));s.scale.set(3.67,1.23,1),s.position.set(0,4.26,.119),i.add(s);let u=new so(new ro({map:be(),color:r,transparent:!0,opacity:.69,depthWrite:!1,blending:to}));return u.position.set(0,3.54,.31),u.scale.set(7,1.3,1),i.add(u),{group:i,show(h,m){i.visible=h,a.material.opacity=m?.89:.36,u.visible=m,e.color.set(r).multiplyScalar(m?1:.43)}}}function Yr(t){let o=new J;t.add(o);let f=T0(256,192,(l,r,i)=>{l.fillStyle="#18223b",l.beginPath(),l.roundRect(5,5,246,182,24),l.fill(),l.strokeStyle="#fff",l.lineWidth=7,l.stroke(),l.lineWidth=22,l.lineJoin="round";for(let p of[40,118])l.beginPath(),l.moveTo(p,36),l.lineTo(p+69,96),l.lineTo(p,156),l.stroke()}),n=new O(G1,new n0({color:Va,map:f,transparent:!0,depthWrite:!1,side:$}));return o.add(n),n.position.set(0,2.984,1.81),(l,r,i)=>{o.visible=r,r&&(n.scale.set(l*1.6,1.2,1),n.position.x=l*(.78+i*.112))}}function Xr(t){let o=new J;t.add(o);let f=La(o),n=Yr(f.root),l=Qr(),r=I1(o,l,B1,0,0,3.34,39.2);r.rotation.order="YXZ";let i=I1(o,be(),Fa,0,0,6.71,7.32),p={};for(let a of Object.keys(ho))p[a]=[Ha(o,po,a,l),Ha(o,Ko,a,l)];let e;return(a,c,s,u)=>{let h=a.echo;if(o.visible=a.stage===7,!o.visible)return;let m=h.index<3,d=h.truck,b=h.phase==="return";if(f.root.visible=m,r.visible=m&&!b,i.visible=m,m){f.update(u||d,c,h.phase,s);let x=h.phase==="pass",g=cn[h.index].side,v=x?Va:h.phase==="ready"?15925106:h.cached?Fa:B1,y=s?Math.sin(6*c):.43;n(g,x,y);let w=d.z-(x?9:31.6),T=x?rn+3.84*g:hn(h);r.position.set(Ut(w)-T,.086,w),r.rotation.y=-Math.PI-Eo(w),r.scale.y=x?36:39.2,r.material.color.set(v),r.material.opacity=.69+.105*y,i.position.set(d.x,.091,d.z-2.2),i.material.color.set(v),i.material.opacity=.8+.17*y}e=h.primary??fn(a);for(let x of Object.keys(ho))p[x][0].show(!m&&Math.abs(a.z-po)<405&&a.z<po+13,x===e),p[x][1].show(h.perfect>=2&&!!h.primary&&x===ln(h.primary)&&a.z<Ko+13,!0)}}var Be=13462564,_a=10110236,At=16771014,Ra=16774111,_o=2298395;function Wa(t){let o=T0(96,96,n=>{let l=n.createRadialGradient(48,48,7,48,48,48);l.addColorStop(0,"#000412cc"),l.addColorStop(1,"#00041200"),n.fillStyle=l,n.fillRect(0,0,96,96)}),f=new O(new f0(t,t),new n0({map:o,transparent:!0,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f}function z0(t,o=0,f=0,n=0){let l=new J;return l.position.set(o,f,n),t.add(l),l}function Zr(){let t=new J,o=z0(t,0,.878),f=z0(o),n=z0(f,0,.703,-.035),l=3821676,r=3612970,i=16759586,p=15116163,e=1910850,a=[],c=[];for(let x of[-1,1]){let g=z0(o,x*.095),v=z0(g,0,-.413),y=z0(v,0,-.39);l0(g,[0,.04,0],[0,-.41,0],.104,e),H(v,0,0,0,.099,.104,.103,e),l0(v,[0,0,0],[0,-.361,0],.086,e),I(y,0,.022,-.052,.177,.135,.311,r,.046),I(y,0,-.048,-.052,.182,.044,.327,1445401,.015),I(y,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[g,v,y])t0(w);a.push({thigh:g,knee:v,foot:y,s:x})}s0(f,new F0(.198,.274,.669,18),k0(l),0,.173).scale.z=.705,H(f,0,.469,0,.245,.146,.163,l);for(let x=0;x<4;x++)H(f,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])l0(f,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,e);H(n,0,.001,-.007,.157,.19,.16,p),H(n,0,.056,.057,.169,.167,.165,r),H(n,0,.023,.179,.114,.124,.135,r),H(n,-.046,.109,-.085,.137,.059,.086,r).rotation.z=.32,H(n,.097,.093,-.066,.083,.053,.086,r).rotation.z=-.7,H(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let g=z0(n,x*.058,.011,-.157);c.push(g),H(g,0,0,0,.017,.023,.011,_o),H(g,-.004,.008,-.009,.005,.005,.004,16777201),H(n,x*.059,.049,-.146,.032,.008,.009,r).rotation.z=-x*.146,H(n,x*.092,-.029,-.135,.03,.013,.008,15371383),H(n,x*.143,.038,-.017,.042,.103,.088,r),H(n,x*.153,-.028,.014,.032,.046,.027,p),H(n,x*.166,-.054,.013,.011,.014,.011,i),l0(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),t0(g)}H(f,0,.552,-.03,.213,.076,.184,i),l0(f,[0,.522,-.159],[.106,.198,-.201],.049,i);for(let x=-1;x<=1;x++)l0(f,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let s=z0(f,.203,.469),u=z0(s,0,-.29);H(s,0,0,0,.103,.112,.109,l),l0(s,[0,0,0],[0,-.29,0],.085,l),H(u,0,0,0,.083,.091,.088,l),l0(u,[0,.005,0],[0,-.237,0],.074,l),l0(u,[0,-.176,0],[0,-.224,0],.079,2108486),H(u,0,-.278,0,.052,.084,.076,p),H(u,-.038,-.266,-.031,.037,.043,.037,p);for(let x=-1;x<=2;x++)H(u,0,-.341,x*.026-.014,.031,.065,.014,p);l0(f,[-.204,.483,0],[-.269,.256,-.027],.081,l),l0(f,[-.269,.256,-.027],[-.263,.331,-.253],.069,l),H(f,-.263,.331,-.253,.067,.085,.062,p);let h=z0(f,-.263,.331,-.253);l0(h,[0,-.17,0],[0,1.105,0],.013,r),H(h,0,-.162,0,.022,.053,.023,12683313);let m=z0(h,0,.739,0),d=[i,16766788].map(x=>new c0({color:x,side:$}));for(let x=0;x<10;x++){let g=[];for(let w=0;w<4;w++){let T=w*.242,M=.315-w*w*.035;for(let A=0;A<=4;A++){let S=(x+A/4)*Math.PI/5;g.push(Math.cos(S)*T,M+Math.sin(A*Math.PI*.25)*.015*w,Math.sin(S)*T)}}let v=new o0;v.setAttribute("position",new V(g,3));let y=[];for(let w=0;w<3;w++)for(let T=0;T<4;T++){let M=w*5+T;y.push(M,M+1,M+5,M+1,M+6,M+5)}v.setIndex(y),v.computeVertexNormals(),s0(m,v,d[x%2]),l0(m,[0,.303,0],g.slice(45,48),.006,4336934)}let b=Wa(1.44);b.position.y=.015,t.add(b);for(let x of[m,h,f,s,u,n])t0(x);return t.userData.greet=(x,g,v)=>{let y=Math.hypot(x.x-Tt.x,x.z-Tt.z),w=D((4.4-y)/3.36,0,1),T=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-Tt.x,Tt.z-x.z),o.position.y=.875-.372*T,f.rotation.x=-.075-.48*T+.013*Math.sin(g*3),n.rotation.x=-.15-.15*T+.056*Math.sin(g*4.1),n.rotation.z=.106*T;for(let M of c)M.scale.y=Math.max(.09,Math.min(1,Math.abs(g%2.4-.67)*11.2));s.rotation.x=.21+1.163*T+.068*T*Math.sin(v*7.6),s.rotation.z=.166-.451*T,u.rotation.x=.791-.448*T+.09*T*Math.sin(v*7.6),h.rotation.x=-f.rotation.x+.086,h.rotation.z=.092+.126*T+.029*Math.sin(v*1.79);for(let{thigh:M,knee:A,foot:S,s:z}of a){let C=z*.344*T+.048*z,k=o.position.y-.075,P=Math.acos(D((k*k+C*C-.413**2-.39**2)/(2*.413*.39),-1,1));M.rotation.x=Math.atan2(-C,k)+Math.atan2(.39*Math.sin(P),.413+.39*Math.cos(P)),A.rotation.x=-P,S.rotation.x=P-M.rotation.x}},t.position.set(Tt.x,.175,Tt.z),t.rotation.y=-Tt.a,t}function Ua(t){let o=z0(t),f=z0(o,0,.333,.02),n=z0(f,0,0,-.153);H(f,0,0,.034,.155,.176,.32,Be),H(f,0,-.068,.025,.146,.12,.276,At),H(n,0,-.017,-.019,.168,.193,.17,At),H(f,0,.089,.026,.152,.119,.266,_a);let l=z0(n,0,.236,-.116);H(l,0,0,0,.204,.194,.197,Be),H(l,0,.067,-.087,.039,.13,.111,At),H(l,0,-.054,-.087,.195,.126,.139,Ra),H(l,0,-.073,-.208,.106,.061,.087,At),H(l,0,-.037,-.274,.056,.035,.036,_o),H(l,-.012,-.018,-.304,.014,.005,.004,16774900),H(l,0,-.112,-.206,.071,.045,.044,_o);let r=H(l,0,-.146,-.222,.035,.038,.015,14906759);r.userData.keep=!0;let i=[];for(let d of[-1,1]){H(l,d*.077,.006,-.183,.032,.037,.024,_o),H(l,d*.077-.007,.019,-.206,.009,.009,.006,16777215),H(l,d*.085,.064,-.175,.041,.019,.012,At).rotation.z=d*.2;let b=z0(l,d*.121,.102,.023);b.rotation.z=-d*.29,s0(b,new Oo(.106,.225,12),k0(_a),0,.061).scale.z=.67,s0(b,new Oo(.065,.172,12),k0(15835800),0,.051,-.027).scale.z=.64,i.push(b),t0(b)}let p=s0(n,new Nt(.149,.025,9,28),k0(16755712),0,.108,-.057);p.rotation.x=1.71;let e=s0(n,new F0(.04,.04,.014,16),x0(16768571),0,.068,-.208);e.rotation.x=Math.PI/2,H(n,0,.062,-.218,.015,.013,.004,8999706);let a=z0(f,0,.04,.27);l0(a,[0,0,0],[0,.139,.126],.061,Be),H(a,0,.129,.122,.067,.103,.088,Be),H(a,0,.197,.082,.073,.084,.121,At),H(a,0,.211,-.016,.069,.061,.084,At);let c=[];for(let d of[-1,1])for(let b of[-1,1]){let x=b<0,g=z0(o,d*.105,.344,x?-.144:.208);H(g,0,-.07,0,.069,.12,.078,x?At:Be);let v=z0(g,0,-.143,0);l0(v,[0,0,0],[0,-.143,0],.046,x?At:Be),H(v,0,-.153,-.022,.059,.058,.082,Ra),c.push({leg:g,ankle:v,sign:d*b,front:x}),t0(g),t0(v)}t0(l),t0(n),t0(f),t0(a);let s=Wa(1.13);s.scale.x=.74,s.position.y=.008,o.add(s);let u=Zr();t.add(u);let h=0,m=1;return(d,b,x)=>{let g=d.stage===6?d.rescue:null,v=g?.dog;if(u.visible=!!g&&d.z<150&&Math.abs(d.x-Tt.x)<100&&g.leg===1,u.visible&&u.userData.greet(g.carried?d:v,b,g.reunion||0),o.visible=!!v&&!g.carried&&(d.walk||g.phase==="reunion"||g.phase==="trail"),!o.visible)return;let y=Math.abs(v.x-Ut(v.z)),w=g.phase==="reunion"?D((y-15.95)/.48,0,1):0;o.position.set(v.x,.038+.14*w,v.z),o.rotation.y=-v.a;let T=Math.min(1,v.v/3.5);m+=((v.pose==="sit"?1:0)-m)*(1-Math.exp(-x*6)),h+=x*v.v*3.24,f.rotation.x=-.36*m+.037*T*Math.cos(h),f.position.y=.351-.061*m+.015*Math.sin(b*4)+.042*T*Math.abs(Math.cos(h)),n.position.y=.128*m,l.rotation.x=.34*m+.096+.063*Math.sin(b*4.2),l.rotation.z=Math.sin(b*2.6)*.055+(g.phase==="comfort"?.31:0),l.rotation.y=.097*Math.sin(b*1.73),r.scale.y=.036+.007*Math.sin(b*9),a.rotation.y=Math.sin(b*(g.buddy?16:10))*(g.buddy?.84:.47),a.rotation.x=-.23*m+.17*Math.cos(b*8);for(let M=0;M<2;M++)i[M].rotation.x=.16*Math.sin(b*3+M)+(g.hide>0?.78:0);for(let{leg:M,ankle:A,sign:S,front:z}of c){let C=z?0:m;M.position.y=.348-C*.172+T*.025*Math.abs(Math.cos(h)),M.rotation.x=.66*S*Math.sin(h)*T+.93*C,A.rotation.x=-.41*Math.max(0,S*Math.cos(h))*T-.73*C}}}var Ye=16766810,Na=8059647;function $r(){let t=new J,o=3941177,f=x0(16769712),n=2049627,l=16759875;function r(i,p,e,a,c,s,u,h,m="#ffc641",d="#24172c"){let b=new n0({map:dn(i,p,m,d),side:$});s0(t,new f0(s,u),b,e,a,c).rotation.y=h}I(t,267.36,2.33,305.33,11.89,4.64,.43,n),I(t,267.38,1.83,305.58,11.5,2.82,.069,o),I(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),I(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let i=0;i<6;i++){let p=261.78+i*2.25;if(I(t,p,1.876,305.727,.127,3.04,.16,n),i<5){let e=T0(256,326,(a,c,s)=>{a.fillStyle="#fff0cb",a.fillRect(0,0,c,s),a.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][i],a.fillRect(12,12,c-24,s-81),a.fillStyle="#ffe7b5",a.beginPath(),a.arc(76+i*14,86,45,0,7),a.fill();for(let u=0;u<3;u++){a.fillStyle=["#784464","#34556b","#162f4a"][u],a.beginPath(),a.moveTo(12,258);for(let h=12;h<c-11;h++)a.lineTo(h,154+u*40+Math.sin(h*.035+i+u)*19);a.lineTo(c-12,258),a.fill()}a.font="bold 17px Arial",a.fillStyle="#3f4251",a.fillText("SEOUL    —    CUT  0"+(i+1),18,298)});s0(t,new f0(1.223,1.61),new n0({map:e}),p+1.12,1.84,305.793)}}I(t,267.45,3.81,305.714,11.63,1.21,.416,o),r("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),I(t,262.286,4.58,306.167,.263,1.26,1.245,o,.047),r("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),I(t,267.387,3.16,306.067,11.797,.141,.923,o);for(let i=0;i<44;i++){let p=261.663+i*.266;I(t,p,3.099,306.108,.267,.043,.91,i%2?15851971:l).rotation.x=.138,I(t,p,3.01,306.56,.267,.15,.054,i%2?15851971:l)}for(let i=0;i<4;i++)I(t,262.6+i*3.05,2.98,306.02,1.47,.07,.132,f),xo(t,262.6+i*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[i,p]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let e=p%2<.6?.6:.42;s0(t,new F0(.31,.233,e,10),new c0({color:10245699}),i,e/2,p);for(let a=0;a<8;a++){let c=a*2.4;H(t,i+Math.cos(c)*.19,e+.16,p+Math.sin(c)*.19,.142,.341,.115,[2249305,4494689,9149793][a%3]).rotation.z=Math.sin(c)*.82}}for(let i=0;i<8;i++){let p=313+i*3.42,e=4.601+Math.sin(i*.64)*.56;l0(t,[256.11,e,p],[263.33,e-.369,p+.7],.013,2629937);for(let a=0;a<4;a++){let c=257.6+a*1.413;H(t,c,e-.17-a*.074,p+.134+a*.144,.092,.139,.092,f),a===2&&xo(t,c,e-.17-a*.074,p+.134+a*.144,.8,.75,16761180,.87)}}return I(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),I(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),I(t,260.744,.651,339.015,.271,.711,.736,13809281),I(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),t0(t),t}function Kr(){return T0(128,128,t=>{t.fillStyle="#ffd351";for(let[o,f,n,l,r]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(o,f,n,l,r,0,Math.PI*2),t.fill()})}function Jr(t){let o=Ua(t),f=$r();t.add(f);let n=new J,l=new J,r=x0(Ye),i=x0(16773819);for(let m of[-1,1])I(l,0,2.802+m*.49,0,.213,1.432,.183,r,.038).rotation.z=m*.805,I(l,-.838,2.802+m*.49,0,.127,1.432,.139,i,.037).rotation.z=m*.805;xo(l,0,2.76,.11,3.4,3.35,Ye,.42),n.add(l);let p=new n0({color:Ye,transparent:!0,opacity:.85,depthWrite:!1,side:$}),e=new nt(new Q0(1,1,1),p,64);e.frustumCulled=!1,n.add(e);let a=new n0({map:Kr(),transparent:!0,depthWrite:!1}),c=new nt(new f0(.315,.34),a,40);c.frustumCulled=!1,n.add(c);let s=new ie,u=[{x:265,z:310.453},...K1],h=0;for(let m=1;m<u.length;m++){let d=u[m-1],b=u[m],x=Math.ceil(Math.hypot(b.x-d.x,b.z-d.z)/1.059);for(let g=0;g<x;g++){let v=g/x;s.position.set(d.x+(b.x-d.x)*v+(g%2?.16:-.16),.082,d.z+(b.z-d.z)*v),s.rotation.set(-Math.PI/2,-Math.atan2(b.x-d.x,d.z-b.z)+.15*(m%3-1),0,"YXZ"),s.updateMatrix(),c.setMatrixAt(h++,s.matrix)}}return c.count=h,t.add(n),(m,d,b)=>{let x=m.stage===6?m.rescue:null;if(o(m,d,b),f.visible=Math.hypot(m.x-259,m.z-310)<145,n.visible=!!x,!x)return;let g=xn(x),v=x.next;if(c.visible=x.phase==="trail"||x.phase==="comfort",e.visible=g,l.visible=g&&!!v&&v.enter-x.u<101&&v.u>x.u,!g)return;let y=J1[x.leg];if(l.visible){let T=y.sample(v.enter);l.position.set(v.x,.142*Math.sin(d*3),v.z),l.rotation.y=-T.a+(v.direction<0?Math.PI:0),r.color.set(x.locked?Na:Ye)}p.color.set(x.locked?Na:Ye);let w=0;for(let T=Math.max(x.u+2,0)+d*2.46%3.6;T<Math.min(y.length,x.u+92);T+=3.6){let M=y.sample(T);s.position.set(M.x,.116,M.z),s.rotation.set(0,-M.a,0,"YXZ"),s.scale.set(.179,.026,1.852),s.updateMatrix(),e.setMatrixAt(w++,s.matrix)}e.count=w,e.instanceMatrix.needsUpdate=!0}}var ti=$0(0,0);function ei(t){t.save(),t.translate(...ti),t.rotate(-le),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[o,f,n,l]of tn)t.fillRect(o-n/2,f-l/2,n,l);t.fillStyle="#b4becb";for(let o of lo)t.fillRect(o-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-xt,0),t.lineTo(-vt,0),t.lineTo(-vt-jt*H0,jt),t.lineTo(vt-jt*H0,jt),t.lineTo(vt,0),t.lineTo(xt,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-xt,0),t.lineTo(xt,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[o,f,n,l]of ue)t.fillRect(o-f*H0-n/2,f-l/2,n,l);t.fillStyle="#75a785";for(let[o,f]of he)for(let n of[-1,1])t.beginPath(),t.arc(n*o-f*H0,f,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(gt,bt,pe,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function oi(t,o){if(o<1786||o>1864||t<-15||t>50)return null;let[f,n]=fe(t,o),l=Math.min(1,(34-Math.abs(f+Math.max(0,n)*H0))/20,(n+28)/16);return l<=0||n>jt?null:{zoom:1.45+5.45*l*l*(3-2*l),draw:ei}}function Ea(t){let o=[],f=[],n=[],{sin:l,cos:r,PI:i}=Math;for(let[a,c]of he)for(let s of[-1,1]){let m=function(g,v,y,w,T){o.push(u+g,v,c+y),f.push(w[0]*T,w[1]*T,w[2]*T)},u=a*s,h=(u+32)*3.443+c*8.573,d=o.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let g=0;g<b.length;g++){let[v,y,w]=b[g];for(let T=0;T<22;T++){let M=i*T/11,A=d+g*22+T,S=d+g*22+(T+1)%22;m(y*r(M),v,y*l(M),[.54,.402,.248],w*(.567+.294*r(M+1.633)+.119*l(19*M))),g&&n.push(A-22,S-22,S,A-22,S,A)}}let x=.89+Q(h)*.34;for(let g=0;g<31;g++){let v=g*2.3994+h,y=Q(h+5*g),w=g%5/4,T=(.23+.485*w)*(.814+y*.39),M=x*(1.041-.426*w+.29*y),A=.516*w,S=[.026+y*.068,.089+.137*y,.045+y*.043],z=(.074+.079*Q(31.6*g))*(1-.27*w),C=Q(h+64.7*g)-.5;d=o.length/3;for(let k=0;k<=9;k++){let P=k/9,B=v+C*P*.64,G=Math.max(0,l((P-.22)*i/.78)),F=.58+M*(1-(1-P)**1.93)-A*P**3,j=.028+T*P**1.37,L=.006+z*G**.704;for(let R=-1;R<=1;R++){let _=L*R,K=F+(R===0?.21*L:_*C)+.104*L*r(3*P+v+R),U=o.length/3;m(j*r(B)+_*l(B),K,j*l(B)-_*r(B),S,(.46+P*.75)*(1.23+R*.32+.125*l(v))),k&&R>-1&&n.push(U-4,U-3,U,U,U-1,U-4)}}}}let p=new o0;p.setAttribute("position",new V(o,3)),p.setAttribute("color",new V(f,3)),p.setIndex(n);let e=new O(p,new n0({vertexColors:!0,side:$}));e.name="Mezzanine • planters",t.add(e)}var ni=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,ai=`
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
   v.x+=v.z*${H0.toFixed(6)};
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
`;function Oa(t,o){let f=[],n=[],l=[];function r(s,u,h,m){let d=n.length;for(let[b,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let g=0;g<3;g++)f.push(s[g]+u[g]*b+h[g]*x);n.push(m)}l.push(d,d+1,d+2,d+2,d+3,d)}r([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),r([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let s of[-1,1])r([s*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),r([s*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),r([s*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let i=new o0;i.setAttribute("position",new V(f,3)),i.setAttribute("surface",new V(n,1)),i.setIndex(l);let[p,e]=$0(0,0),a=new A0({uniforms:{night:qt,clockTime:o,axis:{value:new Z0(p,e,Math.sin(Dt),Math.cos(Dt))}},side:$,vertexShader:ni,fragmentShader:J0+ai+Y0}),c=new O(i,a);c.name="Mezzanine • roof lights and galleries",t.add(c)}function*si(t){let o="#78e6dc",f="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function l(e,a,c,s,u,h=2){t.lineWidth=h,t.strokeStyle=u,t.beginPath(),t.moveTo(e,a),t.lineTo(c,s),t.stroke()}function r(e,a,c,s,u=n,h=700){t.font=h+" "+s+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=u,t.fillText(e,a,c)}function i(e,a,c,s){t.fillStyle=s,t.beginPath(),t.arc(e,a,c,0,Math.PI*2),t.fill()}r("440",138,41,52,f,850),r("테헤란로",286,40,38),l(405,19,405,60,o),yield"street number",r("유 리 홀",547,41,48),r("GLASS    HALL",818,42,31,o,600),yield"entrance name";for(let e=0;e<2;e++){let a=e*512;l(a+18,92,a+494,92,f,4),r(e?"EAST":"WEST",a+103,147,46),r(e?"동관":"서관",a+232,147,39,o),l(a+314,127,a+314,167,"#82a2ac"),r(e?"02":"01",a+399,147,55,f)}yield"lift panels";let p=t.createLinearGradient(0,210,621,503);p.addColorStop(0,"#0a2230"),p.addColorStop(.67,"#165469"),p.addColorStop(1,"#287f86"),t.fillStyle=p,t.fillRect(0,204,640,308);for(let e=0;e<32;e++)t.beginPath(),t.moveTo(213,213+e*4),t.bezierCurveTo(392,360+e*4,441,246+e*7,632,215+e*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=e%6===0?2:1,t.stroke();yield"waves",r("유리홀",131,288,62,n,800),r("MIDNIGHT     LINE",130,339,17,f),l(53,406,584,406,o,5),["역삼","선릉","삼성"].forEach((e,a)=>{let c=90+225*a;i(c,406,13,n),i(c,406,6,"#142a37"),r(e,c,451,29)}),i(414,406,15,f),i(414,406,8,"#142a37"),r("440",414,373,25,f);for(let e=0;e<2;e++){yield e?"east sign":"line diagram";let a=741+e*192;l(a-74,224,a+74,224,o,5),r(e?"1F":"440",a,280,e?79:73,f,800),r(e?"유리홀":"테헤란로",a,349,33,n),r(e?"GLASS HALL":"TEHERAN-RO",a,386,20,o),l(a-73,413,a+73,413,"#36535c");let c=e?-1:1;l(a-30,456,a+30,456,n,5);for(let s of[-1,1])l(a+10*c,456+s*20,a+30*c,456,n,5)}}function*Qa(t,o,f){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*si(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let l=new eo(n);l.colorSpace=Ct,l.anisotropy=4,f.initTexture(l),yield"atlas";let r=new n0({map:l});function i(p,e){let a=[],c=[],s=[];function u(d,b,x,g,v,y,w,T,M,A=!1){let S=a.length/3;for(let[z,C]of[[0,0],[1,0],[1,1],[0,1]])a.push(d+(z-.5)*g*(A?1:-1),b+(C-.5)*v,x),c.push((y+2+z*(T-4))/1024,1-(w+2+(1-C)*(M-4))/512);s.push(S,S+1,S+2,S,S+2,S+3)}e(u);let h=new o0;h.setAttribute("position",new V(a,3)),h.setAttribute("uv",new V(c,2)),h.setIndex(s);let m=new O(h,r);m.name="440 • hall lettering",p.add(m)}i(t,p=>{p(0,3.98,-.302,5.6,.364,0,0,1024,80),p(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let e of[-1,1])p(4.57*e,1.702,-.236,1.11,1.89,e>0?650:842,206,182,301),p(4.57*e,1.702,-.113,1.11,1.89,e>0?842:650,206,182,301,!0)}),i(o,p=>{p(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let e of[-1,1])p(e*7.31,3.029,27.031,2.03,.453,e<0?0:512,81,512,121)})}var D1=t=>t.toFixed(3),ri=`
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
  warped.x+=warped.y*${H0.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${ue.map(([t,o,f,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,o,f/2,n/2].map(D1).join(",")+")));").join(`
`)}
    float pot=80.;
    ${he.map(([t,o])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+D1(t)+","+D1(o)+")));").join(`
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
`;function Ya(t,o,f){let[n,l]=$0(0,0),r={night:qt,weather:fo,clockTime:f,axis:{value:new Z0(n,l,Math.sin(Dt),Math.cos(Dt))},tank:{value:new Y(gt,bt,pe)}};for(let[i,p,e,a,c]of[[t,23.46,27.9,0,13.95],[o,68,18.64,-13,-9.32]]){let s=new A0({uniforms:r,vertexShader:mo,fragmentShader:J0+ri+Y0,defines:i===o?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),u=new O(new f0(p,e),s);u.rotation.x=-Math.PI/2,u.position.set(a,.019,c),u.name=i===o?"Court • light guides":"Atrium • inlaid floor",i.add(u)}}function Xa(t,o,f){let n=[],l=[],r=[],i=[],p=[];function e(m,d,b,x,g,v){n.push(m,d,b),l.push(...x),p.push(g),i.push(v)}function a(m,d,b,x,g,v,y){let T=p.length,M=Q(y*73.935),A=M>.69?[.42,.38,.28]:M>.34?[.13,.304,.318]:[.263,.433,.441];for(let S=0;S<4;S++){let z=[.91,1,.61,.12][S];for(let C=0;C<8;C++){let k=C*2*Math.PI/8+.22*S+y,P=.77+.38*Q(y*188.1+C*3.1+S*.41);e(m+z*P*x*Math.cos(k),d+g*(S*.316+.18*(P-.8)),b+z*P*v*Math.sin(k),A,(.47+S*.249)*P,0);let B=T+8*S+C,G=T+8*S+(C+1)%8;S&&r.push(B-8,B,G,G,G-8,B-8),S===3&&C>1&&r.push(T+24,B,B-1)}}}for(let m=0;m<101;m++){let d=m*2.3999,b=1.83*Math.sqrt(m/101),x=.066+.104*Q(177+m*85);a(b*Math.cos(d),.419,b*Math.sin(d),x,.026+.047*Q(m*714),x*.77,m+.16)}for(let m=0;m<17;m++){let d=m*4.631,b=.14*Q(m*71.44),x=(.142+.169*Q(m*313))*(1-m*.029);a(b*Math.cos(d),.441+m*.061,b*Math.sin(d),x,.165+.43*Q(m*57),x*.88,17.2+m)}function c(m,d,b,x,g,v,y){let w=Math.cos(x),T=Math.sin(x),M=p.length,A=y>.88?[.813,.404,.241]:y>.61?[.42,.69,.257]:[.052,.471,.314];for(let S=0;S<=6;S++){let z=S/6,C=z*z*v+.016*Math.sin(z*6.38),k=.008+.021*Math.sin(z*3.09)-.007*z;for(let B of[-1,1])e(m+C*w+k*B*T,d+z*g,b+C*T-k*B*w,A,.56+z*.58+B*.071,z*z);let P=M+S*2;S&&r.push(P-2,P-1,P+1,P+1,P,P-2)}}for(let m=0;m<44;m++){let d=6.28318*Q(88.72*m+9),b=m<26,x=b?.176+.111*Q(m*5.21):1.798;for(let g=0;g<8;g++){let v=19*g+124.53*m,y=(b?.266:.041)*(1.1+2.65*Q(19+v*37.37));c(x*Math.cos(d),.444+(b?.55*Q(v*922.56):0),x*Math.sin(d),d+g*2.48,y,.038+.066*Q(107.36*v),Q(211.32*m))}}let s=new o0;for(let[m,d,b]of[["position",n,3],["shade",p,1],["pigment",l,3],["bend",i,1]])s.setAttribute(m,new V(d,b));s.setIndex(r);let u=new O(s,new A0({uniforms:o,side:$,vertexShader:`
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
     }`,fragmentShader:f+`
     varying vec3 tint,Q;
     void main(){
       vec3 col=tint+vec3(.024,.107,.12);
       col+=vec3(.145,.277,.234)*laces(Q.xz*2.7+Q.y);
       col*=.67+.33*smoothstep(.41,.53,Q.y);
   `+Y0}));u.name="Tide • garden",t.add(u);let h=new O(new N1(1.983,72),new A0({uniforms:o,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:J0+f+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+Y0}));h.rotation.x=-Math.PI/2,h.position.y=.437,t.add(h)}function ii(){let t=[],o=[],f=[],n=(e,a,c,s=0)=>(f.push(s),t.push(e,a,c),f.length-1),l=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],r=10;for(let e=0;e<l.length;e++){let[a,c,s,u]=l[e];for(let h=0;h<r;h++){let m=Math.PI*2*h/r;if(n(a,u+c*Math.cos(m),s*Math.sin(m)),e>0){let d=e*r+h,b=e*r+(h+1)%r;o.push(d-r,b-r,b,d-r,b,d)}}}function i(e,a=1){let c=e.map(s=>n(...s,a));for(let s=2;s<c.length;s++)o.push(c[0],c[s-1],c[s])}i([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),i([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),i([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),i([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let e of[-1,1])i([[.077,-.011,e*.062],[-.05,-.119,e*.117],[-.122,-.087,e*.142],[-.015,-.032,e*.058]],3);let p=new o0;return p.setAttribute("position",new V(t,3)),p.setAttribute("part",new V(f,1)),p.setIndex(o),p.computeVertexNormals(),p}var j1=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,ci=`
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
 }`,li=`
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
`,Za=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,fi=`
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
`,pi=`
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
 }`;function $a(t,o){let f=new J;f.position.set(gt,0,bt),f.name="Glass Hall • tide",t.add(f);let n={clockTime:o};function l(a,c){let s=new A0({uniforms:n,vertexShader:Za,...c?{side:U1}:{},transparent:!c,depthWrite:c,fragmentShader:J0+j1+a+(c?Y0:"")}),u=c?1.978:2,h=new O(new F0(u,u,4.12,76,1,!0),s);h.position.y=2.472,h.renderOrder=c?0:1,f.add(h)}l(fi,!0),l(pi,!1),Xa(f,n,j1);let r=new A0({uniforms:n,vertexShader:Za,fragmentShader:J0+j1+`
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
    `+Y0}),i=new n0({color:11205119});for(let[a,c,s,u]of[[.195,.4,pe],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let h=new O(new F0(s,s,c,72),u?i:r);h.position.y=a,f.add(h)}let p=new nt(ii(),new A0({side:$,uniforms:n,vertexShader:ci,fragmentShader:li+Y0}),56);p.name="Tide • shoals";let e=new S0;for(let a=0;a<p.count;a++){let c=a%7,s=Math.floor(a/7),u=.47+.459*Q(a*7+33),h=.77+.185*(s%5)+.057*Q(c*4.5+a),m=c*5.43+s*.631+Q(a*3.762)*.086,d=.86+c*.527+.121*Q(a*23.41)-.061;e.identity(),e.elements[0]=u,e.elements[1]=d,e.elements[2]=Q(c+33.57),e.setPosition(m,(c%2?-1:1)*(.31+.077*Q(53*c)),h),p.setMatrixAt(a,e)}return p.geometry.computeBoundingSphere(),p.boundingSphere=p.geometry.boundingSphere.clone().set(new Y(0,2.46,0),2.96),f.add(p),f}var hi=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],Ka=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,ui=`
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
`;function Ja(t,o){let f={night:qt,weather:fo,openHall:{value:0},...mn(o,hi)},n=new A0({uniforms:f,side:$,vertexShader:t.vertexShader,fragmentShader:$o+J0+t1+Ka+ui+Y0}),l=new A0({uniforms:f,side:$,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:$o+J0+t1+Ka+`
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
   }`});return{mat:n,doors:l}}var es=[];for(let t of[-12.2,12.2])for(let o of[-.24,.38]){let[f,n]=$0(t,o);for(let l of[-.2,Yo+.2])es.push(new Z0(f,l,n,1))}var ts=new S0,ne=new Z0;function os(t){let{x:o,y:f,z:n}=t.position;if(f<.14||f>Yo-.55||n<1809||n>1842||o>21||o<-11)return 0;let[l,r]=fe(o,n);if(r<.58||r>jt-.1||Math.abs(l+r*H0)>vt-.16)return 0;ts.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let i=31;for(let p of es){ne.copy(p).applyMatrix4(ts);let e=ne.w+.035;if(i&=(ne.x<-e?1:0)|(ne.x>e?2:0)|(ne.y<-e?4:0)|(ne.y>e?8:0)|(ne.z<-e?16:0),!i)return 1}return 2}function mi(t,o){let f=[],n=[],l=new ie;function r(e,a,c,s,u,h,m,d=0,b=0,x=0,g=!1){l.position.set(e,a,c),l.rotation.set(b,d,x,"YXZ"),l.scale.set(s,u,h),l.updateMatrix(),(g?n:f).push([l.matrix.clone(),m])}function i(e,a,c,s,u,h,m,d=0,b=0,x=0){r(e,a,c,s,u,h,m,d,b,x,!0)}function p(e,a,c){for(let s of[f,n]){if(!s.length)continue;let u=new nt(e,s===f?a:c,s.length);for(let h=0;h<s.length;h++)u.setMatrixAt(h,s[h][0]),u.setColorAt(h,new d0(s[h][1]));u.name=o+(s===f?" • steel":" • lights"),t.add(u)}}return{add:r,bright:i,finish:p}}function di({add:t,bright:o}){for(let f of[!0,!1]){let n=f?-33.41:-24,l=f?1870:1794,r=f?136:91.25,i=f?41.4:51,p=f?33:32,e=f?-.0036:.029,a=(c,s,u,h,m,d,b)=>t(n+c,s+r,l+u,h,m,d,b,e);a(0,1.32,0,i,2.64,p,5005415),a(0,2.76,0,i+.7,.28,p+.6,12239546);for(let c of[-1,1]){for(let s=-2;s<=2;s++)a(8*c,3.24,s*5.66,7.6,.96,4.37,7832202),a(8*c,3.76,s*5.66,7.35,.12,4.16,3753294);for(let s=0;s<9;s++)a(c*i*.503,.22+s*.255,0,.16,.094,p,9545386);o(n+i*.485*c,r+3.14,l+p*.485*c,.32,.36,.32,16143411)}if(f)a(0,5.34,0,20,4.95,8.18,3820373),a(0,7.97,0,22,.42,10,11123128);else{a(9.2,5.38,0,51,.39,34,6649218);for(let c=-3;c<=3;c++){a(9.2,5.03,5.18*c,50,.38,.29,10135470);for(let s of[-11,26])a(s,3.54,5.18*c,.35,3.15,.35,6913153)}for(let c=-6;c<=6;c++)a(10.1,5.63,2.4*c,45,.19,2.244,8100770);for(let c of[-1,1])a(8,4.7,16.8*c,53,1.3,.17,12701390)}}for(let f of[-1,1]){let n=-8.34+f*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),o(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let f=0;f<9;f++){let n=134+f*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),f>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),o(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let f=0;f<17;f++)t(-56+3*f,24.33,1841,.17,.28,12.42,12507099),f%4===0&&t(-56+3*f,11.79,1842.6,.9,23.64,.9,7767941)}function xi({add:t,bright:o}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),o(0,4.31,-4.04,23.77,.047,.068,16767902);for(let i of lo)t(i,2.23,-3.61,.29,4.46,.29,9150884),t(i,.21,-3.61,.4,.42,.4,3295065),t(i,4.17,-2.06,.154,.3,4.46,12307663);for(let i=-11;i<=11;i++)t(i,4.358,-2.13,.057,.19,4.1,9871515),i%2&&o(i,4.224,-2.13,.053,.063,3.71,16767666);let r=16634262;for(let i of[-1,1]){let p=6.6*i;t(p,.42,-6.68,.24,.84,.24,3295065),o(p,.771,-6.68,.27,.1,.27,r),t(i*xt,1.93,0,.125,3.86,.32,9150884),t(i*2.59,1.74,.02,.064,3.33,.3,6453376),t(i*2.59,1.3,-.178,.057,.78,.07,16113084),t(i*7.1,.16,-.096,9.69,.32,.19,3295065);for(let e=0;e<=3;e++){let a=i*(3+e*3);t(a,11.46,.17,.148,22.91,.23,9150884),t(a,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let i of[-1,1])t(4.57*i,1.708,-.18,1.168,1.95,.096,9150884),o(4.57*i,.729,-.186,1.102,.023,.068,9622226);o(0,3.734,-.06,5.92,.031,.213,r);for(let i=0;i<=6;i++){let p=4.8+i*2.94;t(0,p,.21,24,.112,.17,12307663),t(0,p,.788,24,.105,.128,9150884);for(let e=-5;e<=5;e++)t(e*2.28,p,.463,.058,.064,.87,12307663,.39*(e%2?-1:1))}}function bi({add:t,bright:o}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let r=-4;r<=4;r++)t(r*2.566,2,27.28,2.51,4,.114,5268331),o(r*2.566,3.34,27.183,2.35,.032,.047,16764553),t(r*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),o(0,.427,27.16,5.991,.032,.12,8773598);for(let r of[-1,1]){let i=r*7.31;t(i,1.72,27.176,3.36,3.44,.124,2372669);for(let p of[-1,1])t(i+.613*p,1.306,27.064,1.2,2.612,.067,10398629),t(i+1.314*p,1.347,27.095,.158,2.694,.185,4413029),t(i+1.44*p,1.338,27.052,.061,2.676,.063,11839384),o(i+1.415*p,1.322,27.011,.032,2.644,.042,16770481);t(i,2.67,27.077,2.782,.094,.087,5794415),t(i,3.01,27.111,2.76,.514,.128,1319980),t(i-r*1.755,1.32,27.127,.157,.47,.084,1252388);for(let p=0;p<2;p++)o(i-r*1.755,1.284+p*.095,27.073,.054,.041,.025,p?11530991:15252858);for(let p of[3.403,9.557])for(let e=0;e<10;e++){let a=r*(p+e*.158);t(a,1.862,27.134,.078,3.61,.133,e%3?8938821:12032107),(e===0||e===9)&&o(a,1.89,27.046,.014,3.11,.022,15910793)}}for(let r=0;r<4;r++){let i=4.314+r*4.54;t(0,i,26.254,23.12,.592,2.117,10332070),t(0,i-.116,25.154,23.12,.167,.088,2372669),o(0,i-.224,25.148,22.37,.043,.067,16765058),t(0,i+1.319,25.187,22.991,.052,.081,2242885);for(let p=-8;p<=8;p++)t(p*1.349,i+.814,25.211,.038,1.02,.047,11322055);for(let p=-4;p<=4;p++){let e=p*2.466;t(e,i+2.28,27.08,2.381,3.883,.087,1590357),t(e+1.21,i+2.28,27.021,.082,3.89,.154,8889517),o(e,i+3.647,26.973,2.189,.059,.042,(p+r)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let r=0;r<21;r++)t(-11.4+r*1.14,5.94,18.83,.044,.919,.056,2372669);o(0,4.91,19,23,.045,.088,16772545);for(let r of[-1,1]){let i=r*(vt+.12);t(i,11.29,13.82,.18,22.58,27.64,3623252);for(let p=0;p<9;p++){let e=1.83+3*p;t(i-r*.133,2.02,e,.083,3.94,2.938,p%4?7169116:1519413),t(i-r*.207,1.928,e,.085,3.8,.043,10521442),t(i-r*.11,14,e,.063,16.6,.15,10335162),p%2===0&&(t(i-r*.24,11.27,e,.56,22.54,.74,2372669),o(i-r*.54,2.5,e,.054,3.21,.098,16766878))}for(let p=0;p<4;p++){let e=4.3+p*4.54;t(i-r*.724,e,13.87,1.64,.62,27.92,10198426),t(i-r*1.47,e+1.28,13.87,.088,.065,27.92,2372669),o(i-r*1.53,e-.08,13.87,.1,.054,27.92,16770743);for(let a=0;a<16;a++)t(i-r*1.47,e+.731,.9+a*1.73,.065,1.125,.072,7440277)}for(let p=0;p<6;p++){let e=4.7+p*4.1;o(i-r*.161,15.2,e,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let r=0;r<12;r++){let i=r*2.45;t(0,22.2,i,23.6,.17,.19,2372669),t(0,21.41,i,23.6,.15,.146,7440277);for(let p=-5;p<=5;p++)t(p*1.89,21.81,i,2.07,.106,.132,7440277,0,0,p%2?.41:-.41);r%2&&o(0,22.44,i+.88,22.6,.097,.521,14610427)}for(let r=-6;r<=6;r++)t(r*1.75,21.98,13.96,.144,.3,28,7440277);for(let[r,i,p,e]of ue){let a=p>e,c=Math.max(p,e),s=Math.min(p,e),u=(m,d,b,x,g,v,y,w=!1)=>(w?o:t)(r+(a?b:m),d,i+(a?m:b),a?v:x,g,a?x:v,y);u(0,.407,0,s*.964,.113,c*.987,2372669);for(let m of[-1,1])u(0,.202,c*.346*m,s*.803,.404,.159,2505285),u(0,.046,c*.346*m,s*.85,.09,.245,2503489),u(m*s*.389,.359,0,.028,.018,c*.916,16172663,!0),u(m*s*.458,.433,0,.041,.039,c,12301993);let h=[9790015,11367750,11764568,8540728,10052673];for(let m=-5;m<=5;m++){let d=s*.09*m;u(d,.494,0,s*.079,.078,c,h[(m+5)%5]),u(d,.538,0,s*.067,.012,c-.022,h[(m+7)%5]);for(let b of[-1,1])u(d,.545,b*c*.45,.013,.005,.013,2169367)}}}function gi(t,o,f,n,l){let r=t.children[0];if(!r)return Object.assign(()=>{},{view:()=>null});let{mat:i,doors:p}=Ja(r.material,o),[e,a]=$0(0,0),c=new J,s=new J,u=new J,h=new J;c.position.set(e,0,a),c.rotation.y=le,c.add(s,u),u.matrixAutoUpdate=!1,u.matrix.elements[8]=-H0,u.matrixWorldNeedsUpdate=!0;let m={value:0},d={group:t,actor:null,sealed:!1},b=new ao;b.fog=n.fog,b.children.push(...n.children.filter(k=>k.isLight));let x,g=!1,v,y=!1,w=new Set,T=new Z0;function M(k,P){let B=f.getRenderTarget(),G=f.getScissorTest(),F=k.frustumCulled;f.getScissor(T);try{P?f.setRenderTarget(x):(f.setScissor(0,0,1,1),f.setScissorTest(!0)),k.frustumCulled=!1,b.children.push(k),f.render(b,l)}finally{b.children.pop(),k.frustumCulled=F,P?f.setRenderTarget(B):(f.setScissor(T),f.setScissorTest(G))}}function*A(k,P){if(g)return;let B=[];k.traverse(G=>{G.isMesh&&!w.has(G.material)&&(w.add(G.material),B.push(G))});for(let G of B){if(g||(f.compile(G,l,b),yield"day",g))return;if(P){x??(x=new co(1,1));let F=f.getRenderTarget();try{f.setRenderTarget(x),f.compile(G,l,b)}finally{f.setRenderTarget(F)}yield"wet"}}if(P)for(let G of B){if(g||(M(G,!1),yield"main pixel",g)||(yield"settle",g)||(M(G,!0),yield"mirror pixel",g))return;yield"settle"}}function*S(k){yield*A(new O(r.geometry,i),k),r.material=i;let P=new Q0,B=new X1({color:16777215,emissive:2106669}),G=new n0;for(let[j,L,R]of[[h,"Cornices",di],[s,"Entrance",xi],[u,"Mezzanine",bi]]){let _=mi(j,L);R(_),_.finish(P,B,G),yield L,j===h&&(yield*A(j,k),t.add(j))}let F=(j,L,R,_)=>{let K=new f0(R,_),U=K.attributes.position;for(let X=0;X<U.count;X++)K.attributes.uv.setXY(X,(j+U.getX(X))/24+.5,(L+U.getY(X))/22.8);let N=new O(K,p);N.position.set(j,L,-.122),s.add(N)};F(0,13.35,24,18.9);for(let j of[-1,1])F(j*(12+xt)*.5,1.95,12-xt,3.9);yield*Qa(s,u,f),yield"type",Ea(u),yield"leaves",Oa(u,m),Ya(u,s,m),yield"surfaces",v=$a(c,m),yield"shoals",yield*A(c,k),x?.dispose(),w.clear(),t.add(c),t.userData.open=!0}let z;function C(k,P,B,G,F){let j=Math.hypot(k-e,P-a);if(!y){g=j<(B?318:214),z??(z=S(B));do{let L=z.next();y=L.done,t.userData.phase=L.value}while(g&&!y);y&&(z=null)}h.visible=j<(B?473:337),s.visible=y&&j<(B?310:198),u.visible=y&&j<(B?167:113),i.uniforms.openHall.value=u.visible?1:0,v&&(v.visible=u.visible),F&&u.visible&&(m.value=G)}return C.view=(k,P)=>{let B=u.visible&&os(k);return B?(d.actor=P,d.sealed=B===2,d.sealed&&(h.visible=!1),d):null},C}var L1=4.36,Xe=7.84,ns=1.07,Ro=2.31,F1=.212,as=.124,q1=.031,Ie=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],Ze=(t,o=L1)=>$0(gt-o*Math.sin(t),bt-o*Math.cos(t));function ss(t,o){let[f,n]=fe(t,o);return Math.atan2(gt-f,bt-n)}function rs(t,o){let[f,n]=Ze(t,ns*o);return{x:f,z:n,y:Ro,scale:1-o*ns/Xe}}function vi(t){t.visitSteel(),t.stage=9;let o=0,f=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Ie[n.index]},get target(){let a=n.memory;return a.bearing+a.sway*Math.sin(a.rate*f)},get delta(){return re(n.angle,n.target)},get near(){return Math.abs(n.delta)<=as},get perfect(){return Math.abs(n.delta)<=q1},get score(){return n.points.reduce((a,c)=>a+c,0)+(n.points.length===Ie.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(a=>a===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:p,action:e,recover:i};function l(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=f=o=0,t.say("byeol",n.memory.intro,7)}function r(){let a=n.angle-F1,[c,s]=Ze(a),u=-Math.PI/2-Dt-a,h=D(n.turn*L1/.52,-1,1)*Math.PI/2,m=u+h,d=t.resetCamera?m:t.a+D(re(t.a,m),-.16,.16);t.s.set([c,s,d,Math.abs(n.turn)*L1,0])}function i(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?Ie[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,l(),r())}function p(a){if(t.sim.run(0,0,!1,!0,t.x-Ut(t.z),!1),n.time+=Wt,n.feedback=Math.max(0,n.feedback-Wt),n.phase==="focus"){let c=D(a.turn||0,-1,1),s=Math.abs(n.delta);n.fine=!!a.brake,c&&(t.moving=!0),t.moving&&(t.time+=Wt),f+=Wt*(n.fine?.32:1);let u=n.fine?.216:.358+.852*D((s-.12)/.255,0,1),h=(!c||n.turn*c<0?9.6:5.35)*Wt;n.turn+=D(c*u-n.turn,-h,h),n.angle=re(0,n.angle+n.turn*Wt),!n.lit&&n.near&&n.time-o>.38&&(o=n.time,t.effect("near")),n.lit=n.near}r()}function e(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Ie.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,l();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let c=(Math.abs(n.delta)-q1)/(as-q1);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*c))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}l(),r()}function is(){let t=new J;t.name="Summer • field camera";let o=1581870,f=10987948,n=5661808,l=14701880;I(t,0,0,0,.18,.094,.049,o,.009),I(t,0,.036,0,.181,.019,.051,f,.005),I(t,-.026,.046,0,.049,.023,.044,o,.006),I(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let c of[-1,1]){I(t,c*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let s=0;s<5;s++)I(t,c*.092,.009-.009*s,-.012,.005,.003,.034,n,.001);I(t,c*.079,-.036,.018,.018,.009,.018,l,.002)}for(let[c,s,u,h]of[[.04,.015,-.029,n],[.038,.032,-.048,o],[.039,.005,-.061,f],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])s0(t,new F0(c,c,s,32),new c0({color:h,shininess:42}),0,0,u).rotation.x=Math.PI/2;for(let c=0;c<3;c++)I(t,.06,.015-.015*c,.026,.007,.008,.004,n,.001);I(t,-.009,-.003,.026,.118,.071,.009,396313,.004),I(t,-.009,-.003,.031,.109,.063,.002,x0(423293)),I(t,-.009,-.017,.032,.086,.012,.002,x0(742760));for(let c of[-1,1])I(t,-.009+c*.029,-.003,.033,.002,.025,.001,x0(9894108)),I(t,-.009,.014*c-.003,.033,.059,.002,.001,x0(9894108));let r=new n0({color:13757303});I(t,-.009,0,.034,.015,.006,.001,r),I(t,.062,.026,.027,.008,.003,.003,r),t0(t);let i=I(t,.061,.049,0,.026,.01,.023,l,.003),p=new Y,e=new Y,a=1;return function(s,u,h,m){if(t.visible=u.stage===9,!t.visible)return;s.body!==t.parent&&s.body.add(t);let d=u.summer,b=1-D(Math.abs(d.turn)/.86,0,1);a+=(b-a)*(1-Math.exp(-h*9));let x=d.phase==="review"&&d.time<.26?Math.sin(Math.PI*d.time/.26):0;r.color.set(d.near?10682334:16100707),i.position.y=.049-.004*x;let g=.295+.306*a+(m?.004*Math.sin(u.time*3):0),v=-.359-.059*a;t.position.set(0,g,v),t.rotation.x=.13*a-.06,s.head.rotation.x+=.132*a,s.head.rotation.y*=.42;for(let y of s.sides){let w=y.s;p.set(w*.089,g-.005,v+.001),e.set(w*.53,-1,.11),bo(y,p,e),y.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var yi="#ffb442",wi="#5fffe4";function cs(t,o){let f=document.createElement("canvas");f.width=900,f.height=540;let n=f.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let l=o?yi:wi;n.lineCap="round",n.lineJoin="round";function r(a,c=6,s=0){typeof a=="string"&&(a=new Path2D(a)),s&&(n.globalAlpha=s,n.fillStyle=l,n.fill(a)),n.shadowColor=l,n.strokeStyle=l,n.lineWidth=c*2.75,n.shadowBlur=c*3,n.globalAlpha=.24,n.stroke(a),n.shadowBlur=c,n.globalAlpha=.88,n.lineWidth=c*1.64,n.stroke(a),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=c*.68,n.strokeStyle=o?"#fffce0":"#ecffff",n.stroke(a)}function i(a,c,s,u,h){let m=new Path2D;m.arc(a,c,s,0,Math.PI*2),r(m,u,h)}function p(a,c,s){n.save(),n.translate(a,c),n.scale(s/10,s/10),r("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)o?(r("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),r("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),r("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),r("M-235 183 Q-205 164 -176 183 T-118 183",3),p(175,-153,18),p(222,-114,8),p(-345,80,11)):(r("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),r("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),r("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),r("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),r("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),p(-240,-145,14),i(-191,-106,8,4),p(292,85,12));else if(t===1)if(o)r("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),r("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),r("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),r("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),p(-310,-122,19),p(194,170,10);else{r("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),r("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let a of[-155,153])i(a,115,36,8),i(a,115,10,5,.9);r("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),p(315,-84,19),p(289,-137,8)}else n.save(),o||n.rotate(Math.PI),r("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),r("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),r("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),r("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),i(-146,-84,8,5,1),i(-230,-129,7,4),i(-260,-166,14,4),p(206,-183,13),p(337,-68,10),n.restore();o?i(0,0,22,5):i(0,0,6,6,1);let e=new eo(f);return e.colorSpace=Ct,e.anisotropy=4,e}var H1=696,V1=278,_1=5.02,ls=t=>360/Math.PI*Math.atan(.5*t/Xe);function Mi(t,o,f,n){let l=n.width,r=n.height,i=new Uint8Array(l*r*4),p=new co(l,r,{colorSpace:Ct,samples:2}),e=f.clone();e.aspect=l/r,e.fov=ls(_1/e.aspect),e.updateProjectionMatrix();let a=t.getRenderTarget();try{t.setRenderTarget(p),t.render(o,e)}finally{t.setRenderTarget(a)}return t.readRenderTargetPixelsAsync(p,0,0,l,r,i).then(()=>{let c=n.getContext("2d"),s=c.createImageData(l,r);for(let u=0;u<r;u++)s.data.set(i.subarray(u*l*4,(u+1)*l*4),(r-1-u)*l*4);c.putImageData(s,0,0),n.dataset.kind="print"}).finally(()=>p.dispose())}function Ti(t,o,f){let n=is(),l=new J;l.name="Summer • glass negatives",t.add(l);let r=[],[i,p]=Ze(0,0),e=new f0(3.18,1.908,20,2);function a(d){d.uniforms.tankAxis={value:new io(i,p)},d.vertexShader=`uniform vec2 tankAxis;
`+d.vertexShader.replace("#include <project_vertex>",`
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
    `)}for(let d of[-1,1]){let b=new O(e,new n0({side:$,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=a,b.renderOrder=9+d,b.name=d>0?"Summer • amber":"Summer • sea",r.push(b),l.add(b)}let c=new Map,s=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),u;function h(d,b,x,g,v,y){if(n(g,b,v,y),l.visible=b.stage===9,!l.visible)return;let w=b.summer,[T,M]=Ze(w.phase==="review"?w.angle:ss(x.x,x.z)+F1,Xe);d.position.set(T,Ro,M),d.lookAt(i,Ro,p);let A=Math.max(5.23*d.aspect,s.matches?8.92:5.84);u!==A&&document.querySelector("#lens").style.setProperty("--printWidth",100*_1/A+"vw"),u=A,d.fov=ls(A/d.aspect);let S=w.target;for(let z=0;z<2;z++){let C=r[z],k=w.index*2+z;c.has(k)||c.set(k,cs(w.index,z===1)),C.material.map=c.get(k),C.material.opacity=.14+.85*D((Math.cos(w.delta)+.15)/.84,0,1);let P=rs(S,z===1?1:-1);C.position.set(P.x,P.y,P.z),C.rotation.y=le+Math.PI+S,C.scale.setScalar(P.scale)}}function m(d,b){if(d.phase!=="review"||d.pictures.length>d.index)return;let x=document.createElement("canvas");x.width=H1,x.height=V1,d.pictures.push(x);let g=f.domElement,v=2*Xe*Math.tan(b.fov*Math.PI/360),y=_1/v*g.height,w=y*V1/H1;x.getContext("2d").drawImage(g,(g.width-y)/2,(g.height-w)/2,y,w,0,0,H1,V1),x.dataset.kind="frame",Mi(f,o,b,x).catch(()=>{})}return{frame:h,expose:m}}var Wo={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var fs=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var p0=t=>document.getElementById(t),R1=(t,o)=>{let f=p0(t);f.textContent!==o&&(f.textContent=o)};function Si(t,o,f){let n=t.stage===9&&t.summer,l=p0("focusHUD");if(n&&!p0("insetFilm")){let u=document.createElement("style");u.id="insetFilm",u.textContent=fs,document.head.append(u)}if(ae&&ae!==t.summer&&ps(),!n&&l.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),l.hidden=!n,!n){p0("stick").dataset.cue="",p0("use").classList.remove("framed");return}let r=n.phase==="review",i=n.near||r,p=n.delta>0;l.classList.toggle("review",r),l.classList.toggle("centred",i),l.classList.toggle("precise",n.perfect),p0("retake").hidden=!r,p0("use").classList.toggle("framed",i),p0("stick").dataset.cue=i?"":p?"KeyD":"KeyA";for(let[u,h]of[...p0("focusDots").children].entries())h.classList.toggle("lit",n.points.length>u),h.classList.toggle("active",u===n.index);let e=n.feedback>0&&!i,a=r?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:i?n.perfect?"은빛 초점":"초점이 맞았어요":e?p?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":p?"오른쪽으로　→":"←　왼쪽으로";R1("focusHint",a);let c=Math.tanh(n.delta*1.45);p0("focusBar").style.setProperty("--aim",(50+c*47).toFixed(2)+"%");let s=r?o?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":i?o?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?o?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":o?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";R1("focusCue",s),p0("lens").classList.toggle("blink",f&&r&&n.time<.19)}function Ai(t){let o=document.createElement("canvas");o.width=1080,o.height=1350;let f=o.getContext("2d"),n="#102e40",l="#233f4a",r="#006d68",i="#ed6438";function p(b,x,g,v,y){f.fillStyle=y,f.fillRect(b,x,g,v)}function e(b,x,g,v,y=l,w=650,T=975,M="ui"){f.fillStyle=y,f.font=w+" "+v+"px "+M+", Arial, sans-serif",f.fillText(b,x,g,T)}function a(b,x,g){p(b,x,g,2,"#96a49b")}p(0,0,1080,1350,"#faf4df"),p(0,0,1080,15,r),e("심야선    /    여름 우편국",50,67,25,r,850),e("TEHERAN–RO    •    SEOUL     05",675,66,22,r,850,355,"Arial"),a(50,87,980),e("유리 속의 여름",48,167,71,n,850),e("윤해솔    ×    윤별",747,157,29,l,700,283);let c=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let x=202+b*291,g=b===1,v=g?50:746,y=x+35;f.drawImage(t.pictures[b],g?334:50,x,696,278),p(v,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),e("0"+(b+1),v+26,y+12,31,g?r:l,850),e("+"+t.points[b],v+194,y+10,25,l,700),e(Ie[b].title,v+26,y+72,35,n,840,236),a(v+26,y+94,230),c[b].forEach((w,T)=>e(w,v+26,y+143+38*T,25,l,580,233))}a(50,1090,980),e("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),e("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,r,680,697),e("심야선    /    "+t.score+"점",50,1294,28,n,800),e("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,l,650,364);let s=Wo.rows.length,u=Math.floor(240/(s+8)),h=(s+8)*u,m=1030-h,d=1111;return p(m,d,h,h,"#fff"),Wo.rows.forEach((b,x)=>{for(let g=0;g<s;g++)b[g]==="1"&&p(m+u*(g+4),d+u*(x+4),u,u,n)}),p(0,1339,1080,11,i),o.toDataURL("image/jpeg",.955)}function Pi(){let t=p0("photoSheet"),o=p0("printShot"),f=p0("photoSave");if(t.open||!p0("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),l=f.textContent,r=o.alt;t.setAttribute("aria-label","엽서 미리보기"),p0("photoClose").onclick=()=>t.close(),o.alt=p0("keepsake").alt,o.src=f.href=p0("savePrint").href,f.download=p0("savePrint").download,f.textContent="엽서 저장 ↓",p0("photoStatus").textContent="1080 × 1350",f.hidden=o.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),o.alt=r,f.textContent=l,o.removeAttribute("src"),f.removeAttribute("href"),o.hidden=f.hidden=!0},{once:!0}),t.showModal()}var ae;function ps(){p0("keepsake").removeAttribute("src"),p0("savePrint").removeAttribute("href"),ae=null}function Ci(t,o){let f=t.summer,n=f?.phase==="done"&&(o==="end"||o==="pause")&&f.pictures.length===3;if(p0("summerCard").hidden=!n,n&&ae!==f){let r=Ai(f);p0("keepsake").src=r,p0("savePrint").href=r,p0("copyMission").dataset.link=Wo.address,p0("viewPrint").onclick=Pi,ae=f}if(ae&&ae!==f&&ps(),o!=="end"||f?.phase!=="done")return;p0("panel").querySelector("h2").textContent="한 정거장 더",R1("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let l=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(r=>en[r]).join(" · ")+"</div>":"";p0("outcome").innerHTML='<div class="summary">'+[["촬영",3+f.errors+f.retakes+"회"],["은빛 초점",f.silver+"/3"],["합계",f.score],["최고",t.summerBest]].map(([r,i])=>"<span><strong>"+i+"</strong>"+r+"</span>").join("")+"</div>"+l}export{Jr as alleyDecor,Vr as callCamera,Fr as callHUD,qr as createGarage,w1 as createHead,Es as drivingSuit,Xr as echoScene,oi as hallMap,vi as openSummer,Ur as paperCamera,Wr as paperScene,Hr as poseLastCall,Cr as runner,er as seatedAscent,gi as steelScene,Si as summerHUD,Ci as summerPanel,Ti as summerScene};
