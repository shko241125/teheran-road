import{A as zt,B as Os,C as Or,D as tn,E as Yr,G as Ys,H as Ks,a as Cs,b as zo,c as Is,e as Ot,f as z0,g as So,h as En,i as Fe,j as Bs,k as Ls,l as Ht,n as ve,o as Us,x as Es,y as Qs}from"./chunk-6TF275DP.js";import{a as ws}from"./chunk-OQY3ICPB.js";import{A as To,B as Ws,C as Qr,K as Fs,b as Nr,c as Te,d as te,m as qe,o as Ur,p as Ps}from"./chunk-UCDNKVXX.js";import{N as Yn,O as ye,P as Pe,i as go,j as bo,x as Wr}from"./chunk-YVPOBL6S.js";import"./chunk-K4MRRE57.js";import{j as O,n as dt,o as be,u as Rt}from"./chunk-RDQVKA6J.js";import{B as Rs,C as Hs,D as _s,E as st,F as Zt,G as Bt,H as j,I as $,J as bt,K as Ns,O as On,P as lt,g as jt,h as Ao,i as Se,j as Ae,k as js,l as Qn,m as $o,n as s0,o as i0,p as Ds,q as Vs,t as Gs}from"./chunk-6EAANHR5.js";import{a as Jo,b as qs}from"./chunk-B34MQWPM.js";import{$ as mo,A as Rn,Aa as Mo,B as re,Ba as Fn,Ca as ko,D as w0,Ga as Fr,H as Pt,Ia as T0,J as Hn,Ja as Un,L as zs,N as Z,O as uo,Q as Tt,Qa as Er,R as pt,Sa as Wt,T as _n,Ta as Po,V as ot,X as qt,_ as ho,a as le,aa as xo,b as Ms,ba as _,c as J,ca as Nn,da as nt,e as Dn,f as ks,fa as N,g as fo,ga as ut,ha as ge,ia as Ss,j as Xo,k as Vn,ka as It,l as Gn,la as We,m as _r,ma as Wn,n as g0,na as M0,o as e0,pa as vo,q as b0,qa as ze,ra as yo,s as Le,sa as fe,t as v0,ta as o0,u as y0,ua as n0,v as F,va as wo,wa as r0,xa as a0,y as po,ya as k0,z as Ts,za as As}from"./chunk-ANNOBGLH.js";import{a as Xc,d as t0,e as Hr,f as ys,h as et,i as q}from"./chunk-ESC5ABED.js";function en(t,e){let o=new Float32Array(t.length);for(let n=0;n<e.length;n+=3){let a=3*e[n],i=3*e[n+1],r=3*e[n+2],l=t[r]-t[i],s=t[r+1]-t[i+1],f=t[r+2]-t[i+2],c=t[a]-t[i],p=t[a+1]-t[i+1],h=t[a+2]-t[i+2],u=s*h-f*p,d=f*c-l*h,m=l*p-s*c;o[a]+=u,o[a+1]+=d,o[a+2]+=m,o[i]+=u,o[i+1]+=d,o[i+2]+=m,o[r]+=u,o[r+1]+=d,o[r+2]+=m}for(let n=0;n<o.length;n+=3){let a=o[n],i=o[n+1],r=o[n+2],l=1/(Math.sqrt(a*a+i*i+r*r)||1);o[n]=a*l,o[n+1]=i*l,o[n+2]=r*l}return o}function S0(t){t.setAttribute("normal",new qt(en(t.attributes.position.array,t.index.array),3))}var{sin:Jc,cos:$c,PI:Kr}=Math,mt=(t,e)=>Math.sign(t)*Math.abs(t)**e,Zs=t=>Math.max(0,Math.min(1,t)),Dt=t=>{let e=Zs(t);return e*e*(3-2*e)};function Yt(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let a=t[n],i=t[n+1],r=t[Math.max(0,n-1)],l=t[Math.min(o,n+2)],s=i[0]-a[0],f=Zs((e-a[0])/s),c=f*f*(3-2*f),p=[];for(let h=1;h<a.length;h++){let u=(i[h]-r[h])/(i[0]-r[0]),d=(l[h]-a[h])/(l[0]-a[0]);p.push(a[h]+(i[h]-a[h])*c+s*f*(1-f)*((1-f)*u-f*d))}return p}var Zr=new Map;function tl(t){return Zr.has(t)||Zr.set(t,new Tt(t)),Zr.get(t)}var on;function _0(){return on||(on=new ut({vertexColors:!0,shininess:22,specular:2368298,side:Z}),on.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},on)}function Ft(t=1){let e=[],o=[],n=[],a=[],i=[];function r(c,p){let[h,u,d,m=1]=c;e.push(h*t*.001,u*.001,d*.001);let g=tl(p);o.push(g.r*m,g.g*m,g.b*m)}function l(c,p,h,u,{flip:d=!1,loop:m=!1}={}){let g=d!==t<0;i.push({vertex:e.length/3,offset:n.length,n:c,m:p,reverse:g});for(let x=0;x<=p;x++){let b=x/p,v=e.length/3;for(let y=0;y<=c;y++){let w=y/c,T=h(w,b,y,x),k=e.length/3;if(r(T,typeof u=="function"?u(w,b,T):u),y&&x){let z=k-c-2,C=z+1,P=k-1;g?n.push(z,P,k,k,C,z):n.push(z,C,k,k,P,z)}}m&&a.push([v,v+c])}}function s(c,p,h,u=16,d=5,m=1){let g=new w0(c.map(v=>new F(...v))),x=g.computeFrenetFrames(u,!1),b=g.getSpacedPoints(u);l(d,u,(v,y,w,T)=>{let k=b[T],z=x.normals[T],C=x.binormals[T],P=typeof p=="function"?p(y):p,S=P*$c(2*Kr*v),M=P*Jc(2*Kr*v)*m;return[k.x+S*z.x+M*C.x,k.y+S*z.y+M*C.y,k.z+S*z.z+M*C.z,.92+.08*Math.cos(2*Kr*v)]},h,{loop:!0})}function f(){let c=new nt;c.setAttribute("position",new _(e,3)),c.setAttribute("color",new _(o,3)),c.sheets=i,c.setIndex(n),S0(c);let p=c.attributes.normal,h=new F,u=new F;for(let[d,m]of a)h.fromBufferAttribute(p,d).add(u.fromBufferAttribute(p,m)).normalize(),p.setXYZ(d,h.x,h.y,h.z),p.setXYZ(m,h.x,h.y,h.z);return c}return{grid:l,cord:s,finish:f,get count(){return e.length/3}}}function c0(t,e,o){let n=new N(e,_0());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:Ue,cos:Co,PI:A0,abs:bp,exp:Xs}=Math,el=2237233,Io=1382178,ol=11824193,nl=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function rl(t,e){let{grid:o,cord:n,finish:a}=Ft(t),i=e&&t<0,r=i?.743:e?.889:1,l=i?99:e?123:142,s=i?163:e?171:141,f=i?13:e?5:-5;function c(u,d,m=0){let[g,x,b]=Yt(nl,d),v=mt(Co(u),.613),y=mt(Ue(u),.733),w=1.7*Co(y*10.91-d*4.44)+1.32*Ue(d*11.26+y*9.73),T=2.91*Xs(-(((d-.29)/.08)**2)),k=s+d*l+y*(2.37+2.54*d),z=f+y*(g*r+1.19*Ue(d*17.16+y*8.17))-3.76*y*Xs(-((v/.32)**2));return[b+16-.00283*z*z+v*(x+m+w-T)-d*3.19,-k,z,.765+.15*v+.066*w-.124*T]}o(40,22,(u,d)=>c(u*A0*2,d),(u,d)=>d<.109||d>.9?Io:e?3749440:3224131,{loop:!0});for(let u of[0,1])o(40,5,(d,m)=>{let[g,x,b]=c(d*2*A0,u),v=m*.986;return[g+(59-g)*v,x-(u?2:-2)*Ue(m*A0),b+(f-b)*v]},el,{loop:!0,flip:!u});function p(u,d,m=0){let g=1.39*u*(1-.14*d**8),x=.016+d*(.345-.095*u*u)+.03*Co(1.7*g),b=c(g,x,3.2+4.9*x+m);return b[1]+=6.89*(1-d),b[3]=.858+.13*Ue(d*A0)+.079*Co(4.1*g),b}o(26,11,(u,d)=>p(2*u-1,d),(u,d)=>d>.92?Io:3947339);let h=(u,d)=>Array.from({length:u+1},(m,g)=>d(g/u));for(let u of[.786,.966])n(h(19,d=>p(d*1.945-.972,u,.48)),u<.9?.66:1.26,u<.9?7758934:Io,27,5);for(let u of[-1,1])n(h(13,d=>c((.93+.046*Ue(d*A0))*u,.313+.632*d,1.39)),1.32,Io,19,5),n(h(13,d=>c(.853*u,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(u,d)=>{let m=p((u-.5)*.286,d*.747+.446,3.23+Ue(A0*d)*2.11);return m[0]+=d**4*5,m},(u,d)=>d>.63&&d<.8?e?ol:9733749:Io);for(let u of[-1,1]){let[d,m,g]=p(u*.483,.557,1.025);o(12,7,(x,b)=>{let v=2*A0*x,y=A0*(b*.963+.018);return[d+1.896*Co(y),m+4.64*Co(v)*Ue(y),g+4.64*Ue(v)*Ue(y)]},(x,b)=>b>.288&&b<.46?6445147:Io,{loop:!0,flip:!0})}return a()}var Xr=new Map;function Kn(t,e,o=!1){let n=e*(o?2:1);Xr.has(n)||Xr.set(n,rl(e,o)),c0(t,Xr.get(n),"Canvas pouch")}function Ee(t,e,o,n){let a=new e0;return a.position.set(e,o,n),t.add(a),a}function nn(t,e,o,n,a,i=.061,r=1,l=null){let s=e.geometry,f=s.attributes.position,c=new Uint16Array(f.count*4),p=new Float32Array(f.count*4);for(let m=0;m<f.count;m++){let g=Math.max(.024,i-.367*f.getZ(m)*r),x=(n.position.y-f.getY(m))/g,b=Dt(.5+x*.5);if(l){let v=1-.68*Dt(.5+f.getZ(m)/.115),y=v*(1-Dt(Math.abs(x))),w=v*Dt(x)+(1-v)*b;p[4*m]=Math.max(0,1-w-y),p[4*m+1]=w,p[4*m+2]=y,c[4*m+2]=p[4*m+2]?2:0}else p[4*m]=1-b,p[4*m+1]=b;c[4*m+1]=p[4*m+1]?1:0}s.setAttribute("skinIndex",new ho(c,4)),s.setAttribute("skinWeight",new _(p,4)),s.translate(o.position.x,o.position.y,o.position.z);let h=[o.position,o.position.clone().add(n.position)].map(m=>new Pt().makeTranslation(-m.x,-m.y,-m.z)),u=[o,n];l&&(u.push(l),h.push(h[1].clone()));let d=new g0(s,e.material);return d.name=a,d.bind(new b0(u,h),new Pt),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:Jr,sin:N0,PI:W0}=Math,al;function sl(){let{grid:t,cord:e,finish:o}=Ft();function n(i,r,l=0){let s=Math.max(0,1-i*i-r*r);return[i*(59+6*r),76*r+2,-52-26*s+30*i*i-6*r-l]}let a=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[i,r]of a.entries())t(48,r.length-1,(l,s,f,c)=>{let p=l*2*W0,[h,u]=r[c],d=h*mt(Jr(p),.87),m=h*mt(N0(p),.87),g=n(d,m,u);return g[3]=.8+.28*N0(W0*s)+.064*Jr(26*d)*N0(18*m),c||(g[2]-=i?0:14),g},(l,s)=>i===0?s<.47?2500398:1645089:s<.62?4211530:s<.89?2632499:1184799,{loop:!0});for(let[i,r,l]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let s=Array.from({length:41},(f,c)=>n(i*mt(Jr(W0*c/20),.87),i*mt(N0(W0*c/20),.87),r));e(s,.998,l,66,5)}for(let i=-2;i<=2;i++){let r=(s,f,c)=>{let p=(s-.5)*(1.23-.106*i*i),h=i*.215-.063+.218*p*p+f;return n(p,h,10.91+(1-p*p)*c)};t(26,10,(s,f)=>r(s,(f-.5)*.157,6.872*N0(W0*f)**1.06*Math.max(0,N0(W0*s))**.51),(s,f)=>f>.79?2697776:5066578,{flip:!0});let l=Array.from({length:13},(s,f)=>r(f/12,.099,1.48));e(l,s=>.411+.83*N0(W0*s),1710884,16,5)}for(let i of[-1,1])e([n(.036*i,.559,12.2),n(.18*i,.589,12.2)],1.59,15106882,5);return o()}function Js(t){c0(t,al??(al=sl()),"Ascent • impact pad")}function Zn(t,e,o,n,a){let i=new Ts(new ImageData(new Uint8ClampedArray([...o,255]),1,1));i.colorSpace=We,i.anisotropy=n,i.needsUpdate=!0;let r=0,l=!1,s=!1,f;async function c(h,u){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=h;try{await d.decode()}catch{u===2&&r<2&&!t.startsWith("data:")&&(window.addEventListener("online",p),s||(s=!0,f=setTimeout(p,3e3)));return}finally{u===2&&(l=!1)}r>=u||(r=u,i.dispose(),i.image=d,i.needsUpdate=!0,performance.mark(a+(u===1?"-small":"-full")),r===2&&(clearTimeout(f),window.removeEventListener("online",p)))}function p(){l||r===2||(clearTimeout(f),l=!0,c(t,2))}return c(e,1),p(),i}var $s="data:image/webp;base64,UklGRsQPAABXRUJQVlA4ILgPAABQQACdASqgAKMAPm0ylEckIyIhKHT8CIANiWJEFRvskLLLeZ1Plo8t94XtbKR3b9h+cLzH/svYX/dP1a96v+F9QT+/dBHzAeZ//yvUf+0nsAfsl6wXqzf2H/Zewj+2vpy+x//e/+91AH//xxu+HyQ/OZSFw31082+nHfbwCMOOyAAJ1ZWq/4H5aDxCft/+w9gX+a/4j0itG6Yq4pMXR1jsqsSBW0QhtYlhap99pfdksDUF8I22MB9fGqeXXAXgp3FJtOlEP6wcxW8xx1rv6U5FDUZGP8FklAAEz5/gR7/I0C84D1HjkRv8SFfR7l8zEIzC0O7hZ4GAHAcn9ME76wu9UHesMFuDbUxTxWKYipZUB9W00ltdyWbXS1WFcnRKSEGjk27uPBkBqnMbChhCE/y7RaSvBl1S8nWAIKj/RbeCgf7F/6Q4/9CrumR7gLo7fMtm/KQ119vrYBqdCOAYQ034W7p5iDC32+jIuzV0GCONj2rqLbWYQVtsgUF8lbYNRkxFHb/yoQlU7aJomxqtFXyp3FfRXpQFbJNXao9OruCu/VscCgEwQKyXivNXOLa/GpN1XIEKXSLNYVBMT0XrbIZhmJPwGcILMGRC+gptxLOTxjFWNa09XlBWrFU0YJXslr2ObgjPun8OfmnRhZV3h934ogdCiCnDJCDBOrlw0R470vJP+hibRqpt8WAAAP7oupi8wr/gPUvAdf+aEe6MWfUEQJ/jaLtgQPfvez797vHYn49gTNinW9C9ySJKueRNWYvo8O7ZekK4xzBGGmNsQEv3HMQbjR1aigY3fsyGoHXU1kztJqm6smCEj1628qndIeBh1dJgz3V8dMFBhtcBlJPa2YTGcWjPj/K3a/eGl5V6dP9NQnABi8LRfFTZERaCuhXOR6NXdpXE1rwV1FIgSX3aLkJV7hEX2UNQ9bLqDjg1iVSnDEw16CVbRBIgWmZWHT83dnz6omnV/OWhtlTJMBsGyr/r27W6LdU24jk5iTGhip8XgAgIGiIIWkfkRVF6nXEXLbTmOF95oFn5b0VkCXD8vfr6ex6cuiSK9BRoNeCkS56qlovN5cZgIWIEsomN4oKJboWgPxgrAiWCG0othFKCLYuZN6yLZUz7Mu26B7krBOS2WFI5/GQPh72UggL4mTZGpAJOJhQpBv4VRbfR0Q8fP9on4AJ5UGzqaM2k+O5GXCzibnW1SF/jOZztNUffKIcNUySsx92WcxZGmXTQn3HJm4Y6OCSyCd9cB0GPYAkPQizfpFKI/yemW+SyoMrc/kvwdiKp97JNr4dn4SeLDoiAqD7zmnyCp+cWLCvSoI+mRvEyPTQGW1XS4hUudgyRjafLbgM5cjUnTGuXdlLsc43nOk0doDTU+38GiJBrM/GTJxH+0K0EgoGnbCt2ojsrSCnUs1U1MedantbgzL5n/m3M18fjkh6Z92q2hBLdLgc1p2wwN8nCmXjLAv0D1/w8wLRHbtiTz7NmbxQ0OfOGsfvuzdupFK8D+Z7CLTJXr8cRY+f1t+if05xO08IAvWd5MfgsAMyOIX13DromUp73pxV91tkrO9wPO12Or3DSzL1r8EKYSDTxbVIiw7YOnS8Mbk0rUssOCX+qRdkxs+gqbsrH4MNDfvAXe/TGy2W6z5tP7CFCoIuYxLEa7w2hu5VLhCEDainpYCvzRPoxfmNCGTbPJsjtioa4Yr+SN42qGmiLlRRxhTkbGFJYnIJogAns/AHj7XNysXm6/skNgQVPPY+DmhdMvgUhREg8t5NI5zVDFbiXnoy0P2OXjZaJHbIx8DGormmOjNK6ToQhUCvP1QPl2tTKbWVm1GC3hF/eRgs38q8EfT5/5hWklw4YK/1Mh/Rk9hYCajaFjdXQz5PUWpwGMWW2gyt7/0RC7oMrjn3A1swTnjPIbd8lcY1vPG0W8qkZAtfwCMUqI0soAW5uBRV0ZiSS9+BBRiHndvtHwqVwu433yvy2Zhc/jFw0pGK7v5h4iO0GIhGXVxwgdQJLYe5gv3rcvaV6xituU7SE8X1q0zb157OyJBjei5fi64bTVbdEJ2E7cAcle2dfezXok0AvlV4mfukxuCj1DRkSB3yvoTM27/FTKejnvv284GQkJEZxvgemPlEipxzVjiPKCo7fk6qaHEnUaAccYmVLUTtAogHp3SC7OAdTiT7OTRNAC4/pykTthWoV4CeWaZurkWM/7J6bdGT+Ys0Ouga2zrGrZm5fwQbygjiGDV3ybpa+1xHDdrfajDRCD61nr5BB7BFaGPAJi/new3SwnZ9Qta0cLlyNLtiJJglKaucP6cVl5LQ8MS7Ee1AYPe2GD+b4pznstrpE8+NzKOMKRqWeztxfvFA4rE6nbaAEItJG+OMZxmSBkbTqtz88WEv7QCXsNN/rfVUQ+CaRVXP2x476WzFbjySBLRrtuu3qBBeUAyjPhnnvwieOfh32yVhvOPYvQ1TIg64h8BbE3oAaTMCjhQA90WMr3ksn1aYitm9h2GE4JQ95H+RMU6RB20Si33RyFrLzQ8OGWuR76K22haQncicRdSAXzRoQbkxBdPtpBqKTjGNwhQkYXHy+KO5iWar8JxmvV3ikkmCXk7I89GZdmocWvh+64sJyg8kY1KaP4LPdrCPiNJy13utINhnVzmu+QFRqnMTgMwZzkWMcx+yDIbeG0blcVu96QJ1ht3lXd/fIzNrA6e+kdjYjLY+KcFvdNOBdQ9gEK/9N76DNOzfUcgHP21stJ2C9lBBgx5Tmu2uDZj6hSAdVsx3wykvC6Jp/zzsaTPTm9/7UINqJtbcqE6v8Yj3gUue4CsMPdj4agO044JvnZxE+vXqfmlM4BX/8Ml97zLLm6Rpu6D8nbYsaj19+FKx7B1i9ek84zBmCgeud1dbL3/8MqyvDB4BzXNVCFw2U2FbIpNHnuwQGJT/k+hT1s2Cmcm8uS5pOeAhqOw2Cw0x9EdnRrm1KDXIImdsEQVNZDa3tq9Pz7D91bH4k9LWS0WcljRpgu+5DFx1SmdNc8nUBtfZzTOJy+AvV6R77803cJJsL7PBBuSwy2orpKf8zLY2yUUuVE04zmIb2PkayNBhCvxbMZBCNjS4bhsNMERECDQGTAzsmqgd1c8DO08ziJ5udNT18EQ+0iCQzJV3wukZOygeqsyoyLSPzitFL5CobRVa798g/Ry/B/mhopDXQ9sNmdm5WcvDep+4qNARFnjBQ3qtKinW8PEOx6/OB3KhnsL5VT8an3s2sPbZcDEpgcqcx1mwJyijP5ZSlrmgsF2nVlozjMwSjfosy+LX+DpjQ8yiqqyXdzMHKZrPUn8CYe4cUW8p7OKo0XSZjtfjLIvkFn97n5YuWq9Ceh2HK6ILVQSaaZ8Wjahs71GcZMRs6zKNcQi6RTm3AoU7vq7bZrZWLSkd//u/epr7biM2TGnq7++RZ6Fhlv3FauoYqaiUrOUGCGRluI9WDKTUJYVacc0S2dFAKAIrKhGLsFbemQTQXuUr0U3AeAtpUcaOrV984Gi3b+2nX8PB9pn6f3Y1KwvLzbKm2u0EYKpVLE3SCCnn3UdYO/rQO1VtFmv4xibf5XW+5QUJh6R61hCOKuKbMcBnEZiF0/KFU/0PskP+k2Ikuf/BWEOpC2YHls6lr7ylUPJiOvXUbDuAYay0mWjw1l35KpsRp03sjShtyZ9MVEbFxw3448vRdT9NRLV9/ertbmR7rtUiNPLrnLNyAfWvB/vbdjcBtKuH+eErOv+TIrkvTTib1uEZG36jzMRCwqUhX9MdzVMje+vl91eQCdSbFZpIs/rx+RxwQbT1KO5YeQypbftPn4Sg4TVqLuMafa0SFcwEATa+yNoYeKwX3rtOkDsBc7lI6xYNsjF8VqrV1EUL0BNPYWW/s0MObEpVevPynR4RzvtwhOpgTwslTnJMRX92yspKxzWrAizGCerMYt8US5frZNPBozbMVE4MHjKJycGNQ0QY10wqXnYg2ZMx2wO3to+GlmsPpvc9Vtzs1F5pds3EiVKoQkM4Z0/qOmV6e2YnYHp4anM2IJ6oKlUXTZmT5fBBD1xIO6eAScCaqSCwRknv1hMjBb35UnYJgaCcAuNSgvXgrLE3cj7bFGNulnsyQ0sR3+vDsS5XG3Fcin6cniF5c2UksUQdijalRG2ZOm8ojCCEFTgBFaLwL+rjUnFhNERGCX6O6PO6A6tz4hkmVQ05S4X8uh2m+BwOvWD3erEiQ8ubiInjOc7Ce8AS+qY3z3ZZxLT5jjQCAi1+Mgd7eHgHyQPSGjis6dzNcN6nqKt+HRRKvvl+AYNfa7Ly5vgYbDZTZZyyhkJKKNFuRMWDDoeqHmB2tH97KNTAgR2DyeTQDITvp9OctRdjnp/zxDCW09k8RhwCA5+w34k1IeHbTPPSQAQrCn9R4ATVd1w7Fx/T63d7YN+gIK+wIlL9VZUr+QBoqZJOXQZWqZi5NKkJJAsAaBfXITLC2GJ573idpuGDyiHtQjNi2Mg/nFEROAWW5EYuaCnIDjJ5aoCzVd/jieXUWk5Xn/RM3CVBPGE+aaM2kRKxuLqYqRmLLyMXxqEgiQ2rMdmRfRsr1JDFbPKQDEcv2kdhV+xMshUNTvSLjNvEmUjDFzRU3B1llbyyaPIsM2fRWF3xKV0UoVp8JGFdfPoyU5gCLTGkXFJspkU62aHECrXHNy41YAaArB/vO2R+hCWAOg0jgpTpIkhLdltfToEPWe0jl650uevpVjVfgxfsTucyX2WyHhFwyK5xb9XN9wc9VfHihOm3l4HgabubkdqxwvfX+wBzONcdlYN4XOlo/0DsESHPna8W8mLKbByx4Ig3DS9O49sxZ3ZgIjULhzxBvRHZ1QlR4xX0fWfhN5jVSkZ1c29RBWOwURuVELZVd6WEfza8EZ7FAL/vxbPXTHpcKlabDHnMPgmn8qoK6cEQGecCTo1h0BJv9zOFnDwUQOBYeEjNBNjGGCUEIjj3ClLucjkpZPyB+5FBC7lgKQ0PQSRsOX2BMTEiRrlb1B1HVrnU+rkrNB5vQTtyY059ZetYGkAhNtEaDGY+4njGEs+WatHtPOBkhtqzOQFWRhYb2ZxTkunqJ1CQmM7nt1XMJAuTexKZqcmAIKuA003tB+3O/BPfEnjMhWRL/wBdrY1PkTBzB8i8d2h+PhG/ua7PqChSlbbjpFA8jW9pC0c+GppMH0WeJsTcvBfGD7vCVorHQKm2Y+C0/D3S1C9lkYV3VROHx6wz4bcMZiPFFI7vNVTfuRyy8dXKLqPjuL7Fv+uWeJg7F9lKlnp7zeZhl3r5whjEYqbMof6lTbl3AC2mLwDU7fMx0M90ikaZvR2DlvF6+3t2NA+ubhtbyAKqBNIfggADLHdawgaUck9MnpJFqSoP1OSaNnAAA";var{sin:pe,cos:Xn,PI:l0,abs:$r,exp:cl}=Math,U0=1185054,F0=1843245,ti=3159881,Jn=4671569,ta=13529404,ll=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],fl;function pl(){let{grid:t,cord:e,finish:o}=Ft(),n=(l,s)=>Array.from({length:l+1},(f,c)=>s(c/l)),a=l=>cl(-l*l),i=(l,s,f=0)=>{let[c,p,h]=Yt(ll,s),u=mt(pe(l),.696),d=mt(Xn(l),.678),g=(a((s-151)/17)+a((s-244)/24)+.76*a((s-51)/33))*(1.82*pe(13.1*l+.32*s)+1.13*pe(19*l-.196*s))+.92*Xn(7.9*l+.162*s);return[u*(c+f+g),156-s+1.52*pe(7*l+.041*s)*$r(u),h+d*(p+f+g),.887+.093*g+.114*d]};t(64,58,(l,s)=>i(l0*2*l,s*306),(l,s)=>s<.04||s>.931?F0:$r(pe(2*l0*l))>.87?2632764:3290182,{loop:!0,flip:!0});for(let l of[0,306])t(56,5,(s,f)=>{let[c,p,h]=i(2*l0*s,l);return[c*(1-.998*f),p+(l?-1:1)*pe(l0*f),h+(36-h)*f]},F0,{loop:!0,flip:!l});function r(l,s,f=0){let c=l*2-1,p=2*s-1,h=1-.211*$r(p)**3.91;return[c*96*h,122-s*246-7.9*c*c+3.29*pe(c*l0),111+8.7*(1-c*c)-2.9*p**4-12.92*c**4+f,.92+.061*Xn(11*c+s*7.31)]}t(38,42,(l,s)=>r(l,s),(l,s)=>l<.052||l>.948||s<.062||s>.934?F0:2632504,{flip:!0});for(let l of[0,1]){let s=.02+.036*l,f=[...n(36,c=>r(s+(1-2*s)*c,s,1)),...n(35,c=>r(1-s,s+(1-2*s)*(c+.02)/1.02,1)),...n(26,c=>r(1-s-(1-2*s)*(c+.02)/1.02,1-s,1)),...n(35,c=>r(s,1-s-(1-2*s)*(c+.02)/1.02,1))];e(f,l?1.03:3.04,l?Jn:U0,139,6)}for(let l of[-1,1]){let s=function(u,d,m=0){let g=l*(1.151+.772*(1-u)**10+.205*u**8+.087*pe(u*5.3)+m);return i(g,10+282*u,d)};for(let u of[-.043,.043])e(n(31,d=>s(d,2.2,u)),2.87,U0,61,7);e(n(32,u=>s(u,2.91)),1.94,6906730,61);let f=l<0?.195:.289,[c,p,h]=s(f,4.38);e([[c,p+7,h],[c+4*l,p+1,h+4],[c,p-8,h+2]],3.25,Jn,8,6),e([[c,p+2,h+5],[c+8*l,p-15,h+6],[c+9*l,p-30,h],[c+5*l,p-27,h],[c+2*l,p-8,h+5]],1.57,ta,17,5);for(let u of[138,249]){let d=(m,g)=>i(l*(.646+1.83*m),u+g*25.4-5.1*pe(4.63*m),5.75);t(29,7,d,(m,g)=>g<.2||g>.8?U0:F0,{flip:l>0});for(let m of[.116,.86])e(n(19,g=>d(g,m)),.713,Jn,28,4);for(let m of[0,.99])e(n(7,g=>i(l*(.73+g*.289),u+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,g=>i(l*m,u+25.5*g-3,9)),2.37,6444891,7);e(n(6,m=>i(l*.911,u+25.53*m-3,9.26)),1.81,ta,8)}t(18,21,(u,d)=>{let m=l*(1.506+.541*(u-.5));return i(m,171+d*91,5.31+6.13*pe(d*l0))},(u,d)=>d<.08?U0:d<.16?11186357:d<.198?ta:F0,{flip:l>0})}for(let[l,s,f]of[[65,71,43],[-54,78,38]])t(48,8,(c,p)=>{let h=2*l0*c,u=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(p*8)];return[s*u*mt(Xn(h),.415),l+f*u*mt(pe(h),.403),122.63+(p>.55?3.23*pe((p-.55)*11):0)-52*Math.max(0,p-.75)*2]},(c,p)=>p<.581?F0:p<.724?Jn:U0,{loop:!0,flip:!0});return o()}function ei(t){c0(t,fl??(fl=pl()),"219 • field receiver")}function oi(t,e){let{grid:o,cord:n,finish:a}=Ft();for(let r of[-1,1]){let l=[];for(let c=0;c<=8;c++){let p=c/4-1,h=(d,m,g)=>[d*r,m,g],u=(d,m,g,x)=>e(d,(m+p*g)*r,x).map(b=>b*1e3);l.push([h(93,158+p*13,138),h(135,141+p*12,83),h(157,128+p*12,49),h(168,127+p*13,5),h(161,134+p*13,-35),h(147+p*4,153+p*11,-60),u(441,88,7,.011),u(415,85,7,.012),u(391,84,8,.011),u(360,85,9,.013),u(328,89,11,.014),u(308,81,12,.014),u(284,78,12,.014),u(258,78,14,.013),u(243,76,12,.014),h(103+p*19,472-p*6,-27),h(102+p*19,481-p*5,4),h(102+p*18,471-p*5,41),h(101+p*17,453-p*4,66),h(89+p*18,415,92),h(76+p*16,395,119),h(68+p*15,371,142)])}let s=l.map(c=>c.map((p,h)=>[h,...p])),f=(c,p)=>Yt(s[c],p*(s[c].length-1));o(8,72,(c,p,h)=>[...f(h,p),.76+.218*pe(c*l0)],c=>c<.14||c>.86?F0:ti,{flip:r>0});for(let c of[0,8,2,6])n(Array.from({length:49},(p,h)=>f(c,h/48)),c===0||c===8?1.78:.621,c===0||c===8?U0:6707019,62,4)}let i=(r,l)=>e(285+11*l+1.58*pe(r*l0),-83+r*166,.024).map(s=>s*1e3);o(41,6,i,(r,l)=>l<.18||l>.82?U0:ti);for(let r of[.12,.88])n(Array.from({length:28},(l,s)=>i(s/27,r)),.872,5524296,36,4);c0(t,a(),"219 • padded straps")}var{sin:ae,cos:rn,PI:ue,exp:ul,abs:Cp}=Math,E0=t=>ul(-t*t),$n=1381922,hl=2368563;var tr=3618630,ni=2697010,ri=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],dl=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],ml=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function xl(t){let e=Ft(t),{grid:o,cord:n}=e,a=[],i=[[0,0,0]],r=[-1],l=(x,b,v,y=0)=>{let w=i.length;return i.push([x*t,b,v]),r.push(y),w},s=(x,b,v=0)=>{let[y,w,T]=Yt(dl,b),k=rn(x),z=ae(x),C=2.77*E0((b-57)/23)*Math.max(0,-z);return[mt(k,.81)*(y+v)+.85*ae(b*.066),-b,T+mt(z,.87)*(w+C+v)]};o(32,34,(x,b)=>{let v=2*ue*x,y=-33+136*b;return[...s(v,y,.37*ae(y*.65+1.83*v)),.817+.17*Math.max(0,rn(v))]},(x,b)=>b<.41?$n:hl,{loop:!0}),o(36,10,(x,b)=>s(x*ue*2,-20+31*b+5*ae(x*2*ue),2.1+1.46*ae(b*ue)),(x,b)=>b<.18||b>.82?tr:$n,{loop:!0}),o(14,7,(x,b)=>{let v=(x-.5)*1.57;return s(v,-14+19*b+5*ae(v),4.25+1.93*ae(b*ue)*ae(x*ue))},tr);for(let x of[0,6.4])n(Array.from({length:8},(b,v)=>s(-.38+.12*v,x-11+.37*v,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(v,y)=>{let w=Math.abs(v-.5)*2,T=33+10*w**2+(ri[x][0]-28-15*w**2)*y,k=(x-1.5)*.479+(v-.5)*(.289+.193*y)*(.578+.42*ae(ue*y)),z=5.13*E0((y-.72)/.273)+2.31*y;return[...s(k,T,.53+z*ae(ue*v)**.77*ae(ue*y)**.52),.767+.231*ae(ue*v)]},x%2?3552322:3158334);let b=Array.from({length:9},(v,y)=>s((x-1.5)*.477-.169-.046*ae(y*ue/8),32+y*6.1,1.07));n(b,.74,x%2?6443329:1316641,11,4)}let f=e.count;for(let[x,[b,v,y,w,T,k]]of ri.entries()){let z=l(0,-b,k);l(0,-b-v,k,z),l(0,-b-v-y,k,z+1);let C=v+y+w,P=e.count,S=(M,A,L=0)=>{let B=T*(1.036-.197*A+.065*E0((A-.44)/.082)+.071*E0((A-.76)/.086)),V=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,A)-.854)/.146)**2)),D=B*V+L;return[rn(M)*D,-b-C*A,k+ae(M)*D*.944+(x-1.5)*1.68*A]};o(14,22,(M,A)=>{let L=.048*rn(A*79)*E0((A-.45)/.109),B=S(ue*2*M,A,L*6),V=.95-.17*E0((A-.45)/.041)-.16*E0((A-.762)/.041)+L;return[...B,V]},(M,A)=>A>.835?$n:Math.cos(M*2*ue)>-.07?ni:1776677,{loop:!0});for(let M of[-1,1])n(Array.from({length:10},(A,L)=>S(M*1.234,.018+L*.101,.09)),.49,tr,14,4);a.push([P,e.count,z])}let c=l(-10,-48,-23);l(-23,-72,-40,c),l(-28,-99,-48,c+1);let p=e.count,h=(x,b,v=0)=>{let y=34+b*85,[w,T,k]=Yt(ml,y);return[w+(k+v)*rn(x),-y,T+(k+v)*ae(x)]};o(19,26,(x,b)=>h(2*ue*x,b),(x,b)=>b>.682?$n:ni,{loop:!0}),n(Array.from({length:11},(x,b)=>h(-1.33,b*.087,.1)),.65,tr,16,5),a.push([p,e.count,c]);let u=e.finish(),d=u.attributes.position,m=new Uint16Array(d.count*4),g=new Float32Array(d.count*4);for(let x=0;x<f;x++)g[x*4]=1;for(let[x,b,v]of a)for(let y=x;y<b;y++){let w=d.getY(y)*1e3,T=0;for(;T<2&&w<(i[v+T][1]+i[v+T+1][1])*.5;)T++;let k=v+T,z=Dt(.5+(i[k][1]-w)/(T?13:21)),C=y*4;m[C]=z<1?r[k]:k,m[C+1]=z>0&&z<1?k:0,g[C]=z===1?1:1-z,g[C+1]=z===1?0:z}return u.setAttribute("skinIndex",new ho(m,4)),u.setAttribute("skinWeight",new _(g,4)),{geometry:u,parents:r,joint:i}}var ea=new Map;function er(t,e){ea.has(e)||ea.set(e,xl(e));let{geometry:o,parents:n,joint:a}=ea.get(e),i=a.map(()=>new e0),r=[];for(let s=0;s<i.length;s++){let f=i[s],c=n[s];f.name=(e<0?"Left":"Right")+" glove "+s,f.position.fromArray(a[s]).multiplyScalar(.001),r.push(new Pt().makeTranslation(-f.position.x,-f.position.y,-f.position.z)),s&&f.position.sub(new F().fromArray(a[c]).multiplyScalar(.001)),(s?i[c]:t).add(f)}let l=new g0(o,_0());l.name=e<0?"Left glove":"Right glove",l.userData.keep=!0,l.frustumCulled=!1,l.bind(new b0(i,r),new Pt),t.add(l),t.userData.grip=(s,f=s,c=0)=>{for(let p=0;p<4;p++){let h=1+p*3,u=p?s+(p-1)*c:f;i[h].rotation.set((1.5-p)*.036*(1-u),0,-e*(.046+(.85+p*.064)*u)),i[h+1].rotation.z=-e*(.054+1.28*u),i[h+2].rotation.z=-e*(.026+.875*u)}i[13].rotation.set(-.23*s,.27*e*s,-e*.096),i[14].rotation.set(-.416*s,0,.122*e*s),i[15].rotation.x=-.194*s},t.userData.grip(.267)}var gl=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],bl=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function oa(t,e,o,n,a){let i=Yt(t?bl:gl,e),r=n?-a:a;return i[(n?0:2)+(r>0?1:0)]+r*o*i[4]}var{abs:jp,sin:se,cos:we,PI:Lt,exp:aa}=Math,ai=1316386,si=2301736,vl=3354683,ii=4736338,yl=4405568,ci=12348983,wl=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],Ml=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function fi(t,e,o,n=0){let[a,i,r]=Yt(t,e),l=se(o),s=we(o),f=mt(l,.843),c=mt(s,.787),p=(r-i)*.5-c*((r+i)*.5+n),h=Dt((-e-12)/41),u=.103*aa(-(((p+18)/39)**2))*(1-.7*l),d=a*(1+h*(.095*s-.06-u))+n,m=f*d-8*h*Dt((-p-104)/78)+2.1*h*s,g=h*(8.2*Dt((-p-149)/49)+2.3*Dt((p-41)/30));return[m,e+g,p]}var Qe=(t,e,o=0)=>fi(wl,t,e,o),na=(t,e,o=0)=>fi(Ml,t,e,o),li=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*Lt/e));function kl(t=1){let{grid:e,cord:o,finish:n}=Ft(t);e(52,50,(s,f)=>{let c=-78+177*f,p=s*2*Lt,h=.77*we(c*.321+.37*se(p*7))*aa(-(((c-16)/32)**2));return[...Qe(c,p,h),.92+.066*se(4*p+c*.051)+h*.054]},(s,f)=>f<.42?si:vl,{loop:!0}),e(54,16,(s,f)=>na(-92+25*f,2*Lt*s),ai,{loop:!0}),e(54,5,(s,f)=>na(-84+8*f,2*Lt*s,1.21),ii,{loop:!0}),e(54,2,(s,f)=>{let[c,p,h]=na(-92,2*Lt*s);return[c*(1-.997*f),p,-62+(h+62)*(1-.997*f),.73]},ai,{loop:!0}),e(56,12,(s,f)=>{let c=s*Lt*2,p=Dt((we(c)-.31)/.61),h=Dt((-we(c)-.19)/.69),d=-74+(-58+17.9*p+31.9*h+74)*f;return[...Qe(d,c,1.9+2.1*se(f*Lt)),.83+.16*se(Lt*f)]},2368817,{loop:!0}),o(li(s=>Qe(-58+17.9*Dt((we(s)-.31)/.61)+31.9*Dt((-we(s)-.19)/.69),s,2.24)),1.08,ii,64),e(50,15,(s,f)=>{let c=s*2*Lt,p=52+f*43+6*we(c),h=2.2+4.1*se(Lt*f)-5.8*Dt((f-.84)/.16);return[...Qe(p,c,h),.83+.17*se(f*Lt)]},(s,f)=>f>.88?si:3157817,{loop:!0}),e(52,5,(s,f)=>Qe(95+6*we(2*Lt*s)-16*f,2*Lt*s,-3.5-12*f),1447456,{loop:!0}),o(li(s=>Qe(54+6*we(s),s,3)),1.26,1710115,49);let a=(s,f,c=0)=>Qe(s,f,2.7+3.94*aa(-((f/.319)**2))+c);e(16,32,(s,f)=>a(-37+131*f,(s-.5)*.98),2434100);let i=[65,44,23,4,-12,-25,-34],r=[.635,.63,.625,.583,.543,.502,.459];for(let s of[-1,1]){let f=c=>s*(.412+.132*c);e(11,32,(c,p)=>{let h=-38+105*p,u=f(p)+s*(.51+.136*Math.sin(Lt*p))*c;return a(h,u,1.95+.59*se(Lt*c))},yl);for(let c of[.048,.44]){let p=Array.from({length:17},(h,u)=>a(-37.4+104*u/16,f(u/16)+s*c,2.29));o(p,.73,c>.3?8218712:1513253,22,4)}for(let[c,p]of i.entries()){let h=s*r[c],u=(y,w,T)=>y.map((k,z)=>(k-w[z])/T),d=u(a(p+.2,h,3),a(p-.2,h,3),.4),m=u(a(p,h+.006,3),a(p,h-.006,3),.012),g=Math.hypot(...d),x=d.reduce((y,w,T)=>y+w*m[T],0)/g,b=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(y,w)=>{let T=Lt*2*y,k=2.3+2.17*w,z=k*we(T)/b;return a(p+(k*se(T)-x*z)/g,h+z,3+se(w*Lt)*.981)},c<2?ci:8746339,{loop:!0}),c===i.length-1){s===1&&o(Array.from({length:12},(y,w)=>a(p,h*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let v=Array.from({length:11},(y,w)=>{let T=w/10,k=se(T*Lt),z=p*(1-T)+i[c+1]*T,C=h*(1-T)-s*r[c+1]*T;return a(z,C,4.73+k*(s===1?4.95:1.63))});o(v,1.87,c===0?9327670:5589330,13,6)}}e(8,23,(s,f)=>Qe(-32+117*f,Lt+(s-.5)*.362,4.8+1.07*we((s-.5)*Lt)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,ci,18,7,1.43);for(let s of[-1,1]){for(let f of[0,.091])o(Array.from({length:18},(c,p)=>{let h=p/17;return Qe(-48+h*103,s*(1.107+1.18*h+.14*se(Lt*h)+f),2.66)}),.64,f?8614507:6509651,24,4);e(8,22,(f,c)=>{let p=1.14+1.2100000000000002*c,h=-41+f*9.75+c*72;return Qe(h,p*s,2.29+se(Lt*f))},4866372)}function l(s,f,c,p,h,u=0){let d=we(h),m=se(h);e(16,5,(g,x,b,v)=>{let y=g*2*Lt,w=[.85,.98,1,.96,.85,.01][v],T=c*w*mt(se(y),.48),k=p*w*mt(we(y),.48),z=[-87.4,-89.8,-94.7,-97.9,-99,-99][v];return[s+T*d-k*m,z+x*u,f+k*d+T*m,.93-.17*x]},1644578,{loop:!0})}for(let s of[-1,1]){for(let[f,c]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let p=f===8;l((p?29:f===0?24:f===1?29:f===2||f===3?31:38)*s-(p?4:0),c,9.45,9.4,-s*.236,p?5:0),f!==3&&l(s*(f===0?8.5:13.2)-(p?4:0),c-2,f===0?6.54:10.4,7.7,.372*s,p?4:0)}l(s*11-6,-187,11,9,.191*s,8)}return n()}var ra=new Map;function or(t,e){return ra.has(e)||ra.set(e,kl(e)),c0(t,ra.get(e),"field boot")}var Bo=`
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
`;var sa=.46,ia=.31,Tl=t=>{let e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)},zl;function Sl(){let{sin:t,cos:e,exp:o,abs:n,PI:a}=Math,i=b=>o(-b*b),r=[],l=[],s=[],f=new Tt(13999488),c=new Tt(5515551),p=new Tt,h=76,u=44;for(let b=0;b<=u;b++){let v=b/u,y=465+v*146;for(let w=0;w<h;w++){let T=w*2*a/h,k=t(T),z=e(T),C=n(k),P=Math.max(0,z),S=Math.acos(z),M=i((S-.256-1.81*v)/.183)*i((v-.435)/.496),A=i((S-.544-1.856*v)/.273),L=i(C/.285)*i((v-.362)/.136)*P,B=3.14*M+1.58*L-1.34*A,V=i((v-.738)/.25),D=i(v/.267),Q=37.55+17.3*D+8.93*V+2.84*v+B,G=39.64+10.11*D+6.83*V+10.21*i((v-.562)/.162)*P+2.45*v+B,R=k*Q,U=-z*G+2.25-12.1*v+3.61*t(v*a);r.push(R*.001,y*.001,U*.001);let X=525+31*(1-P)+6*C-y,H=1/(1+o((X-8)/8.3)),Y=1/(1+o((y-493+9*P)/4.7)),ft=.016*t(3.17*R+2.35*y)*e(U*1.07),it=.121+.756*H+.39*Y+.137*A-.076*M+.031*L+ft;if(p.copy(f).lerp(c,Math.min(1,it)),l.push(p.r,p.g,p.b),b){let ht=b*h+w,tt=b*h+(w+1)%h;s.push(ht-h,ht,tt,tt,tt-h,ht-h)}}}let d=new nt;d.setAttribute("position",new _(r,3)),d.setAttribute("color",new _(l,3)),d.setIndex(s),S0(d);let m=d.attributes.position.array,g=d.attributes.normal.array;d.morphTargetsRelative=!0,d.morphAttributes.position=[],d.morphAttributes.normal=[];for(let[b,v,y]of[["TurnLeft",sa,0],["TurnRight",-sa,0],["LookUp",0,ia],["LookDown",0,-ia]]){let w=m.slice();for(let z=0;z<m.length;z+=3){let C=m[z],P=m[z+1],S=m[z+2],M=Tl((P-.491)/.101);if(M===0)continue;let A=v*M*.9,L=y*M*.61,B=S+.009,V=P-.57;w[z]=e(A)*C+t(A)*B;let D=e(A)*B-t(A)*C;w[z+1]=.57+e(L)*V-t(L)*D,w[z+2]=e(L)*D+t(L)*V-.009}let T=en(w,d.index.array);for(let z=0;z<w.length;z++)w[z]-=m[z],T[z]-=g[z];let k=new qt(w,3);k.name=b,d.morphAttributes.position.push(k),d.morphAttributes.normal.push(new qt(T,3))}let x=new ut({vertexColors:!0,specular:2167826,shininess:24,side:Z});return x.onBeforeCompile=b=>{b.vertexShader=`varying vec3 throat;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
throat=position*1000.;`),b.fragmentShader=Bo+`varying vec3 throat;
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
    `)},{geometry:d,material:x}}function Lo(t){let{geometry:e,material:o}=zl??(zl=Sl()),n=new N(e,o);n.userData.keep=!0,n.name="Haesol • throat",t.add(n);let a=n.morphTargetInfluences;return i=>{let r=Math.min(1,Math.max(-1,i.rotation.y/sa)),l=Math.min(1,Math.max(-1,i.rotation.x/ia));a[0]=Math.max(r,0),a[1]=Math.max(-r,0),a[2]=Math.max(l,0),a[3]=Math.max(-l,0)}}var pi="./media/haesol-gear.jpg?v=27acb1399be4";var Q0=2369078,he=1448229,sr=7172483,sn=13984043,nr=1250334,ln=3158077,cn=2764869,ca=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),rr=.001398,qo,Al,la=()=>Al??(Al=Bt(7667703));function Jt(t,e=0,o=0,n=0){let a=new J;return t.add(a),a.position.set(e,o,n),a}function fa(){if(qo)return qo;let t=Zn(pi,$s,[65,68,83],8,"gear");return qo=new ut({map:t,specular:1512481,shininess:16,side:Z}),qo.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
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
    `)},qo}function ar(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],a=t[o+1],i=q((e-n[0])/(a[0]-n[0]),0,1),r=t[Math.max(0,o-1)],l=t[Math.min(o+2,t.length-1)],s=f=>{let c=n[f]??0,p=a[f]??0,h=p-c,u=.5*(p-(r[f]??0)),d=.5*((l[f]??0)-c);return c+h*i*i*(3-2*i)+i*(1-i)*(u*(1-i)-d*i)};return[s(1),s(2),s(3),s(4),s(5)]}function Ce(t,e,o,{side:n=1,power:a=.9,color:i=Q0,crease:r=0,panels:l,warp:s,lining:f=null,surface:c=null,nu:p=24,nv:h=28}={}){let u=[],d=[],m=[],g=[],x=new Tt,b=S=>{let M=Math.cos(S),A=Math.sin(S);return{a:S,co:M,sn:A,across:ca(A,a),depth:ca(M,a)}};function v(S,{a:M,co:A,sn:L,across:B,depth:V},D=0,Q=ar(o,S)){let[G,R,U,X,H]=Q,Y=r*(.43*Math.sin(S*.171+L*2.91+A*5.4)+.31*Math.cos(S*.307+L*4.64-A*2.14)+.226*Math.sin(S*.072+5*M)),ft=s?.(S,A,L,B)||{},it=D+Y*(ft.wrinkle??1)+(ft.swell||0),ht=X*rr+B*(G*rr+it),tt=H*.001-V*((A>0?R:U)*.001+it);return[ht*n,(e-S-(ft.hem||0))*rr,tt]}let y=o[0][0],w=o.at(-1)[0];for(let S=0;S<2;S++){let M=S===0,A=Array.from({length:p+1},(L,B)=>b((B/p-.5+S)*Math.PI));for(let L=0;L<=h;L++){let B=y+(w-y)*L/h,V=ar(o,B);for(let D=0;D<=p;D++){let Q=A[D],{co:G,across:R}=Q,U=l?.(B,R,M,G)||{},[X,H,Y]=v(B,Q,0,V);u.push(X,H,Y),d.push((U.x||354)/1246,1-(U.y??B)/1263),x.setHex(U.color??i),U.shade!==void 0&&x.multiplyScalar(U.shade);let ft=(U.opacity??(l?.956:0))*q((Math.abs(G)-.065)/.31,0,1);m.push(x.r,x.g,x.b,ft);let it=u.length/3-1;if(D&&L){let ht=it-p-2,tt=it-p-1,xt=it-1;n>0?g.push(ht,tt,it,it,xt,ht):g.push(ht,xt,it,it,tt,ht)}}}}if(f!==null){let S=p*2,M=S+1,A=u.length/3,L=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,f],[11,-.0074,0,f],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let B=0;B<L.length;B++){let[V,D,Q,G]=L[B];for(let R=0;R<=S;R++){let U=(R/p-.5)*Math.PI,X=v(y+V,b(U),D);if(u.push(X[0],X[1]+Q,X[2]),d.push(R/S*.66,B*.121),x.setHex(G),m.push(x.r,x.g,x.b,0),R>0&&B>0){let H=A+B*M+R;g.push(H-M-1,H-1,H,H,H-M,H-M-1)}}}}for(let S of[!1,!0]){if(f!==null&&!S)continue;let M=[];for(let G=0;G<2;G++){let R=(G*(h+1)+(S?h:0))*(p+1);for(let U=0;U<p;U++)M.push(R+U)}let A=u.length/3,L=0,B=0,V=0;x.setHex(i);for(let G of M){let[R,U,X]=u.slice(G*3,G*3+3);u.push(R,U,X),L+=R,B+=U,V+=X,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let D=M.length,Q=A+D;u.push(L/D,B/D,V/D),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let G=0;G<D;G++){let R=A+G,U=A+(G+1)%D;S===(n===1)?g.push(Q,R,U):g.push(Q,U,R)}}let T=new nt;if(T.setAttribute("position",new _(u,3)),T.setAttribute("uv",new _(d,2)),c){let S=new Float32Array(m.length/4*3);for(let M=0,A=0;M<m.length;M+=4)S[A++]=m[M],S[A++]=m[M+1],S[A++]=m[M+2];T.setAttribute("color",new qt(S,3))}else T.setAttribute("panel",new _(m,4));T.sheets=[0,1].map(S=>({vertex:S*(p+1)*(h+1),offset:S*6*p*h,n:p,m:h,reverse:n<0})),T.setIndex(g),S0(T);let k=T.attributes.normal,z=new F,C=new F,P=(p+1)*(h+1);for(let S=0;S<=h;S++)for(let M of[0,p]){let A=S*(p+1)+M,L=S*(p+1)+P+p-M;for(let B of[k,T.attributes.color])B&&(z.fromBufferAttribute(B,A).add(C.fromBufferAttribute(B,L)),B===k?z.normalize():z.multiplyScalar(.5),B.setXYZ(A,z.x,z.y,z.z),B.setXYZ(L,z.x,z.y,z.z))}return st(t,T,c||fa()),(S,M,A=.0018,L=!1)=>{let[B,,,V]=ar(o,S),D=Math.asin(ca(q((M-V)/B,-1,1),1/a));return v(S,b(L?Math.PI-D:D),A)}}function Ct(t,e,o,n,a=18){let i=new w0(e.map(r=>new F(...r)));return st(t,new xo(i,a,o,5),Zt(n))}function Pl(t,e,o,n,a,i,r,l=1){let[s,f,c,p]=r,h=new pt(a,i),u=h.attributes.uv;for(let d=0;d<4;d++)u.setXY(d,(s+(c-s)*u.getX(d))/1246,1-(f+(p-f)*(1-u.getY(d)))/1263);h.setAttribute("panel",new _(Array(4).fill([1,1,1,1]).flat(),4)),st(t,h,fa(),e,o,n).rotation.y=l>0?0:Math.PI}function ui(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=p=>ar([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],p)[0],n=Ce(t,565,e,{color:Q0,crease:.0047,nu:46,nv:66,power:.89,panels:(p,h,u,d)=>{let m=u?355-o(p)*h:888+.927*o(p)*h,g=Math.abs(h);return{x:m,color:p<324?sn:Q0,opacity:g>.91?.58:.986}},warp:(p,h,u,d)=>({wrinkle:.6+.53*(p>370),swell:p>290&&p<425?.0033*Math.cos(d*8)*Math.abs(h):0})});Ce(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:he,nu:82,nv:38,warp:(p,h,u)=>({hem:(5.41*Math.max(0,h)**3-2.77*u+1.46*Math.cos(4*u))*(281-p)/84,swell:86e-5*Math.cos(59*Math.acos(h))+.00162*Math.cos(.386*p+4*u)}),panels:(p,h,u,d)=>({x:355-21*h,y:q(p,212,228),opacity:.36,color:p<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let a=Ce(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:sn,lining:3744561,crease:.00285,nu:48,nv:30,warp:(p,h,u,d)=>({hem:(Math.max(0,h)**7*66+4.2*u+1.82*Math.sin(7.1*d))*Math.max(0,1-(p-181)/90),swell:-.008*Math.max(0,h)**4+.001*Math.sin(p*.7)}),panels:(p,h,u)=>({x:u?355-h*58:896+h*56,y:u?Math.max(202,p+Math.max(0,1-Math.abs(h)*1.8)*21):Math.max(191,p),opacity:.86})});for(let p of[-1,1]){let h=Array.from({length:71},(d,m)=>a(185,p*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));Ct(t,h,84e-5,10897955,76);let u=Array.from({length:27},(d,m)=>a(182+3.58*m,p*4.4,.00332));Ct(t,u,.0031,he,31)}let i=Array.from({length:28},(p,h)=>280+h*9.4),r=(p,h)=>i.map(u=>n(u,p,h));Ct(t,r(0,.0036),.0043,he,34);for(let p of[-1,1]){Ct(t,r(p*5,.0021),.0011,11224604,28);let h=Array.from({length:10},(y,w)=>n(422+9.02*w,p*(63+w*1.96),.0048));Ct(t,h,.0041,Q0,12);let[u,d,m]=h[0];j(t,u,d-.012,m-.002,.008,.03,.007,he,.002);let[g,x,b]=n(326,89*p,.017),v=j(t,g,x,b,.044,.032,.013,he,.004);v.rotation.y=-.473*p,v.rotation.z=.23*p,j(t,g,x,b-.007,.036,.007,.005,sr,.001).rotation.y=-.473*p}oi(t,n);let l=n(290,0,.026);j(t,0,l[1],l[2]-.005,.046,.023,.016,he,.004);for(let p of[-1,1])j(t,p*.017,l[1],l[2]-.013,.005,.021,.003,sr);let s=n(310,0,.008);j(t,...s,.009,.031,.006,5198690,.002);let f=Jt(t,...n(262,-77,.035));f.rotation.y=.49,j(f,0,0,0,.054,.074,.032,he,.009),j(f,0,.003,-.016,.045,.057,.008,ln,.004);for(let p=0;p<5;p++)j(f,0,-.011+p*.005,-.021,.036,.002,.003,nr);j(f,.011,.02,-.022,.014,.003,.003,la()),bt(f,[-.019,.016,.003],[-.019,.064,.001],.004,he),lt(f);let c=[];for(let p=0;p<=84;p++){let h=p/84,u=h*2*Math.PI*13;c.push([f.position.x-.054*h+.005*Math.cos(u),f.position.y-.029-.132*Math.sin(h*2.41),f.position.z-.062*Math.sin(h*2.6)+.006*Math.sin(u)+.066*h])}Ct(t,c,.0029,he,126)}function Cl(t){let e=Jt(t,0,.275,.104);ei(e),Pl(e,0,.064,.1235,.117,.051,[860,308,942,344]),j(e,0,.099,.125,.052,.004,.004,la(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])$(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)j(e,-.031,-.065+.009*o,.124,.082,.004,.003,nr,.001);j(e,.043,-.048,.126,.038,.033,.004,he,.002);for(let o=0;o<4;o++)j(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:la());bt(e,[.08,.111,.074],[.1,.232,.084],.0044,nr),bt(e,[.08,.111,.074],[.087,.153,.078],.0094,ln),bt(e,[.086,.149,.078],[.087,.156,.078],.0096,sr),$(e,.1,.232,.084,.0054,.0054,.0054,nr),Ct(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,he),lt(e)}function Il(t){Ce(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:cn,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),Ce(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:ln,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:q(e,531,550),opacity:.88})}),j(t,0,.034,-.112,.062,.041,.016,he,.005);for(let e of[-1,1])j(t,.026*e,.034,-.122,.007,.038,.003,sr,.001),j(t,.075*e,.034,-.102,.013,.055,.012,cn,.002).rotation.y=-e*.426,j(t,.081*e,.033,.108,.015,.057,.012,cn,.002).rotation.y=e*.489,j(t,.152*e,.038,.023,.037,.058,.077,he,.007),j(t,.172*e,.04,.023,.008,.04,.063,ln,.002)}function hi(t,e,o=!1){let n=Ee(t,.171*e,289*rr,.005),a=Ee(n,0,-.263,0),i=Jt(a,0,-.227,0),r=(s,f,c,p)=>{let h=s>330&&s<344||s>352&&s<366;return{x:oa(!1,s-4*f,f,c,e),y:s-4*f,color:h?14538187:!c&&s>433&&s<517?ln:sn,opacity:s>244&&s<577?h?.36:.89:.27}},l=new J;Ce(l,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:sn,crease:.0041,nu:24,nv:82,panels:r,warp:(s,f,c)=>({wrinkle:s>597?.18:s>406?.87+.46*Math.cos(c*2.74):s>329&&s<366?.32:.721,swell:-.00382*Math.exp(-(((s-463)/8)**2))*Math.max(0,f)+.00123*Math.sin(c*8.7)*Math.max(0,f)})}),nn(t,l.children[0],n,a,e<0?"Left sleeve":"Right sleeve",.071);for(let s of[333,352])Ce(n,276,[[s,40,64,68],[s+1,41,65,69],[s+11,41,65,69],[s+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(f,c,p)=>({hem:-5*p}),panels:(f,c,p)=>({x:p?210-19*c:750+19*c,y:340-6*c,opacity:.215})});j(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),j(n,.056*e,-.025,.005,.004,.038,.051,sn,.002);for(let s=0;s<2;s++)j(n,.059*e,-.032+s*.01,.004,.002,.004,.029,s?Q0:15656139);return Ce(a,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:Q0,nu:25,nv:12,panels:s=>({color:s<582?10307628:s>605?he:Q0,opacity:0,shade:.84+.16*Math.sin(s*1.04)})}),o||er(i,e),{shoulder:n,elbow:a,hand:i}}function Bl(t,e){let o=new J,n=Ee(t,e*.081,-.031,0),a=Ee(n,0,-.416,0),i=Ee(n,0,-.416,0),r=Jt(a,0,-.395,0),s=Ce(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:cn,crease:.0043,nu:30,nv:112,panels:(f,c,p)=>{let h=p?Math.abs(((Math.abs(f-883)/60)**3+(Math.abs(c)/.821)**3)**.3333333333333333-1):9;return{x:oa(!0,f,c,p,e),y:f,opacity:.916-.312*Math.exp(-890*h*h),color:h<.078?7823185:cn}},warp:(f,c,p)=>({wrinkle:.8+.4*Math.exp(-(((f-844)/54)**2)),swell:.0038*Math.max(0,c)*Math.exp(-(((f-883)/49)**4+(p/.85)**4))})});return nn(t,o.children[0],n,a,"Patrol • articulated trousers",.102,-1,i),Kn(n,e),Ct(n,[s(667,61,.001),s(763,55,.002),s(804,49,.001)],.0016,6705474),or(r,e),{thigh:n,shin:a,foot:r,kneeGuide:i}}function di(t,e){ui(t),Cl(t),Il(e);let o=Lo(t),n=[];for(let a of[-1,1]){let i={...Bl(e,a),...hi(t,a)};for(let r of Object.values(i))lt(r);n.push({s:a,...i})}return n.throat=o,lt(t),lt(e),n}var an;function Ll(){if(an)return an;let t=fa();return an=t.clone(),an.onBeforeCompile=e=>{t.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       float suitDye=smoothstep(.065,.31,diffuseColor.r-diffuseColor.b);
       vec3 neutral=vec3(.68,.73,.8)*diffuseColor.r;
       diffuseColor.rgb=mix(diffuseColor.rgb,neutral,suitDye);
    `)},an}function ql(t,e=!1){let o=Jt(t,0,-.644,0);ui(o);let n=Lo(o),a=[-1,1].map(i=>{let{shoulder:r,elbow:l,hand:s}=hi(o,i,!0);return s.removeFromParent(),l.removeFromParent(),o.add(l),lt(r),lt(l),{side:i,shoulder:r,elbow:l}});return a.throat=n,lt(o),e&&o.traverse(i=>{i.material===qo&&(i.material=Ll())}),a}var pa=1317156;var jl=12078881,Dl=16092475,Vl=11978442;function jo(t,e,o,n,a=[1,0,0],i=.005){let r=new w0(e.map(u=>new F(...u))),l=new F(...a).normalize(),s=[],f=[],c=Math.max(9,e.length*3);for(let u=0;u<=c;u++){let d=r.getPoint(u/c),m=r.getTangent(u/c),g=new F().crossVectors(m,l).normalize().multiplyScalar(i*.5),x=new F().crossVectors(g,m).normalize().multiplyScalar(o*.5);for(let[b,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let y=d.clone().addScaledVector(x,b).addScaledVector(g,v);s.push(y.x,y.y,y.z)}if(u)for(let b=0;b<4;b++){let v=u*4+b,y=u*4+(b+1)%4;f.push(v-4,y-4,y,v-4,y,v)}}let p=4*c;f.push(2,1,0,0,3,2,p,p+1,p+2,p+2,p+3,p);let h=new nt;return h.setAttribute("position",new _(s,3)),h.setIndex(f),h.computeVertexNormals(),st(t,h,Zt(n))}function ir(t,e,o,n,a,i=Dl){let r=Jt(t,e,o,n);r.rotation.z=a,Ct(r,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,i,30),bt(r,[.02,-.064,0],[.022,-.011,0],.0042,Vl),bt(r,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let f=0;f<5;f++)bt(r,[.021,-.026-f*.0038,0],[.021,-.0272-f*.0038,0],.0077,pa);return $(r,.02,-.064,0,.006,.007,.006,i),$(r,.02,-.064,-.0055,.0025,.0025,.0016,pa),lt(r),r}function mi(t,e){let o=[];for(let s of[-1,1]){let f=ir(t,s*.137,-.003,-.082,-s*.23,s===1?15430950:10010571);f.rotation.y=-s*.61;let c=ir(t,s*.142,-.006,.084,s*.19,s===1?10986668:3055559);c.rotation.y=s*.53;let p=[[[s*.109,.044,-.095],[s*.123,.01,-.114],[s*.156,-.005,-.08],[s*.174,-.003,-.035],[s*.165,.035,-.027]],[[s*.168,.035,.038],[s*.169,-.007,.063],[s*.137,-.008,.101],[s*.088,.002,.127],[s*.077,.048,.106]]];for(let h of p){Ct(t,h,.005,pa,18);for(let u of[h[0],h.at(-1)])j(t,...u,.019,.031,.014,jl,.004)}o.push({front:f,rear:c,s,velocity:0,swing:0})}let n=[],a=Zt(3617082);for(let{thigh:s,s:f}of e){let c=[[-.103,.011,.015],[.105,.01,.075]];for(let p=0;p<2;p++){let[h,u,d]=c[p],m=new F(d*f,u,h),g=new F(f*(p===0?-.044:.025),-.137,p===0?-.082:.094),x=st(t,new ge(.024,1,.008),a);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:s,start:m,local:g,strap:x})}}let i=new F(0,1,0),r=new F,l=new F;return(s,f,c,p,h,u)=>{for(let d of n)l.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),r.subVectors(l,d.start),d.strap.position.copy(d.start).lerp(l,.5),d.strap.scale.y=r.length(),d.strap.quaternion.setFromUnitVectors(i,r.normalize());for(let d of o){let m=p*.29*Math.cos(c-.22)*d.s+.09*h+.14*u+.017*Math.sin(2.43*f),g=Math.min(s,.09);for(;g>0;){let x=Math.min(.01,g);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,g-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var Mt=1448486,xi=3160135,f0=2435637,O0=12999466,Vo=15499582,pn=11254204,lr=15722190,ua=2380138,fr=1518915,Do=1057073,Gl=8548702,Rl=1448227,{sin:je,cos:P0,abs:pr,PI:gi}=Math,_t=t=>Math.exp(-t*t),fn,cr;function Hl(){return fn||(fn=new ut({vertexColors:!0,side:Z,shininess:17,specular:2106411}),fn.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},fn)}function Oe(t,e,o,n){return Ce(t,e,o,{surface:Hl(),color:Mt,...n})}function _l(t,e){Ct(t,e,.0058,Mt,27),Ct(t,e.map(([i,r,l])=>[i,r,l-.0048]),.0016,8943219,29);let[o,n,a]=e[1];j(t,o,n,a-.006,.011,.018,.008,pn,.002),j(t,o+.001,n-.017,a-.011,.009,.026,.003,Mt,.001),j(t,o+.001,n-.025,a-.013,.009,.004,.002,Vo)}function bi(t,e){let o=Oe(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:ua,crease:.00255,panels:(r,l,s)=>{let f=pr(l),c=r<250+55*f**3,p=f>.76-.14*_t((r-425)/75),h=1-.22*_t((r-393)/27)-.23*f**3-.26*_t((r-529)/21)+.074*je(.23*r+7*l);return{color:c?fr:p?Do:s?ua:2505552,shade:h}},warp:(r,l,s,f)=>({wrinkle:.3+1.2*_t((r-485)/54)+.61*_t((r-402)/28),swell:.0017*P0(8*f)*Math.max(0,l)*_t((r-348)/51)+.002*_t((r-446-23*f)/6)})});Oe(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:Do,nu:53,nv:41,power:.974,panels:(r,l,s,f)=>({color:r<197?Do:r<202?O0:r<204?7554349:Do,shade:.88+.106*je(62*Math.acos(f))+.058*P0(l*8)}),warp:(r,l,s)=>({hem:(Math.max(0,l)**4*.356+.04*s)*(254-r),swell:58e-5*je(62*Math.acos(l))+.00135*P0(.36*r+2.43*s)})}),_l(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(r=>o(r,0,r<259?.0089:.0023)));for(let r of[-1,1]){let l=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let p of[0,1])Ct(t,l.map(([h,u])=>o(h,(u+p*2.5)*r,.0018)),p?75e-5:.0015,p?5731200:fr,26);let f=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([p,h])=>o(p,r*h,.012));f.unshift([r*.11,.471,-.051],[r*.103,.474,-.073]),jo(t,f,.042,f0,[1,0,0],.007),Ct(t,f.map(([p,h,u])=>[p-.015*r,h,u-.004]),.0017,6643031,22);let c=o(292,83*r,.022);j(t,...c,.049,.044,.014,Mt,.004).rotation.y=-r*.41;for(let p=-1;p<=1;p++)j(t,c[0],c[1]+p*.011,c[2]-.009,.037,.003,.006,p?5857649:O0,.001).rotation.y=-r*.41;jo(t,[[r*.105,.468,-.068],[r*.106,.472,.008],[r*.1,.455,.074],[r*.09,.39,.098],[r*.084,.26,.103],[r*.113,.118,.088]],.042,xi,[1,0,0],.009),jo(t,[[r*.109,.356,-.105],[r*.062,.355,-.116],[r*.026,.354,-.12],[0,.354,-.121]],.017,Mt,[0,1,0]),j(t,r*.022,.355,-.123,.009,.027,.011,r<0?pn:Mt,.002)}j(t,0,.354,-.129,.036,.025,.011,f0,.003),j(t,0,.354,-.136,.019,.015,.005,Vo,.002);let n=Jt(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),j(n,0,0,0,.048,.081,.031,f0,.006),j(n,0,.013,-.017,.04,.032,.004,Mt,.001),j(n,0,.014,-.02,.03,.014,.002,Bt(6479057));for(let r=0;r<5;r++)j(n,0,-.009-r*.0047,-.017,.034,.0018,.004,1054756);if(bt(n,[-.015,.035,0],[-.017,.126,.008],.003,Mt),bt(n,[-.015,.037,0],[-.017,.065,.002],.0062,Mt),bt(n,[.013,.039,0],[.013,.047,0],.0063,Vo),lt(n),e)return;let a=Jt(t,0,.288,.089),i=Oe(a,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:f0,nu:32,nv:36,crease:.0025,power:.69,panels:(r,l,s)=>({color:pr(l)>.8?Mt:r<71?O0:4739162,shade:.95+.065*Math.cos(r*.17+4*l)})});for(let r of[-1,1]){Ct(a,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([s,f])=>i(s,r*f,.004,!0)),.0033,Mt,26),jo(a,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([s,f])=>i(s,f*r,.005,!0)),.023,Mt,[1,0,0]);for(let s=0;s<5;s++){let f=i(84+s*22,r*(48-s),.012,!0);j(a,...f,.026,.009,.01,s===4?O0:xi,.001).rotation.y=.26*r}}Ct(a,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,Mt);for(let r=0;r<4;r++){let l=109+r*26;Ct(a,[i(l,-46,.014,!0),i(l+17,0,.012,!0),i(l+26,46,.014,!0)],.0024,13935977),Ct(a,[i(l,46,.014,!0),i(l+17,0,.013,!0),i(l+26,-46,.014,!0)],.0024,13935977)}j(a,0,.061,.085,.096,.05,.02,Mt,.008),j(a,0,.061,.097,.081,.034,.009,2642013,.004);for(let[r,l]of[2,1,9].entries()){let s=[93,36,111][r];for(let f=0;f<7;f++)if(s>>f&1){let c=[0,-1,1,0,-1,1,0][f],p=[2,1,1,0,-1,-1,-2][f];j(a,(r-1)*.019+c*.005,.061+p*.005,.102,c?.0023:.011,c?.009:.002,.002,lr)}}j(a,0,.095,.078,.042,.005,.005,Bt(9829083),.001);for(let r=0;r<9;r++){let l=(r-4)*.017,s=Array.from({length:20},(f,c)=>[l+.002*je(c*.9),-.114+.031*P0(c*gi*2/19),.083+.03*je(c*gi*2/19)]);Ct(a,s,.0085,r%3===0?10766372:14251055,22)}for(let r of[-1,1])jo(a,[[r*.054,-.062,.092],[r*.054,-.083,.116],[r*.054,-.126,.121],[r*.054,-.151,.09],[r*.054,-.142,.037]],.019,Mt,[1,0,0]);ir(a,.097,-.009,.095,-.26,9419202),lt(a)}function vi(t,e,o){let n=new e0,a=new e0;n.position.set(e*.17,.414,.003),a.position.set(0,-.268,0),t.add(n),n.add(a);let i=Jt(a,0,-.237,0);cr||(cr=new ut({vertexColors:!0,shininess:17,specular:2694425,side:Z}));let r=new J;Ce(r,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:cr,panels:(u,d,m)=>({color:13337447,shade:1-.22*_t((u-345)/16)-.14*_t((u-465)/11)-.08*_t((u-560)/15)+d*.055}),warp:(u,d,m)=>({swell:.0026*d*_t((u-396)/30)+.0025*m*_t((u-448)/16)+.0021*je(m*6)*_t((u-507)/22)-.0016*_t((u-465)/3)*Math.max(0,d)})});let l=r.children[0].geometry,s=l.attributes.position,f=[],c=[];for(let u=0;u<s.count;u++){let d=.052-.38*s.getZ(u),m=q(.5-(s.getY(u)+.268)/(d*2),0,1),g=m*m*(3-2*m);f.push(0,g>0?1:0,0,0),c.push(1-g,g,0,0)}l.setAttribute("skinIndex",new ho(f,4)),l.setAttribute("skinWeight",new _(c,4)),l.translate(...n.position.toArray());let p=[.414,.146].map(u=>new Pt().makeTranslation(-e*.17,-u,-.003)),h=new g0(l,cr);h.name=e<0?"Left arm":"Right arm",h.userData.keep=!0,h.bind(new b0([n,a],p),new Pt),h.frustumCulled=!1,t.add(h),Oe(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:fr,panels:(u,d)=>({color:u>341?O0:u>335?Mt:u<280?fr:ua,shade:1+.09*je(d*8+.11*u)}),warp:(u,d,m)=>({hem:u>310?2.8*m:0})}),j(n,.055*e,-.027,.005,.006,.059,.052,Do,.003);for(let u=0;u<2;u++)for(let d of[-1,1]){let m=j(n,.058*e,-.022-u*.012,d*.009+.005,.002,.005,.022,u?Vo:lr,.001);m.rotation.x=.31*d}Oe(a,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:Mt,crease:.00135,power:.937,nu:21,nv:18,panels:(u,d)=>({color:u>613?7358262:u<557?10768683:f0,shade:.77+.16*je(u*.7)})});for(let u=0;u<4;u++){let d=552+u*12;Oe(a,455,[[d,27-u,39-u*1.4,36-u*.9],[d+3,27-u,40-u*1.4,36-u*.9],[d+7,27-u,39-u*1.4,36-u*.9]],{side:e,nu:12,nv:2,color:u===1?6773070:Rl,warp:(m,g,x)=>({hem:x*4})})}if(e===-1){j(a,-.036,-.18,.001,.016,.046,.044,Mt,.006),j(a,-.036-.008,-.18,0,.004,.042,.04,pn,.001),j(a,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)j(a,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:Bt(7596522));$(a,-.036,-.18+.006,-.024,.003,.005,.003,O0)}return o||er(i,e),{shoulder:n,elbow:a,hand:i}}function Nl(t){Oe(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:pr(o)>.83?f0:5590601,shade:.87+.1*P0(12*o)-.16*_t((e-541)/21)})}),Oe(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:Mt,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:Mt})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),a=j(t,.171*je(n),.04,-.121*P0(n),.017,.072,.011,1120292,.004);a.rotation.y=-n}j(t,.063*e,.04,-.116,.055,.043,.014,Mt,.004).rotation.y=-.36*e,j(t,.059*e,.04,-.125,.028,.028,.006,pn,.001).rotation.y=-.36*e,j(t,.059*e,.04,-.128,.018,.017,.006,Mt,.001).rotation.y=-.36*e}j(t,0,.04,-.122,.062,.06,.025,Do,.009),j(t,0,.04,-.138,.05,.036,.007,Vo,.003),j(t,0,.04,-.143,.035,.022,.006,Mt,.002),Ct(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),j(t,0,.01,.136,.146,.084,.054,f0,.014),j(t,0,.009,.162,.126,.071,.02,4801610,.007),j(t,.018,.012,.174,.009,.037,.003,lr),j(t,.018,.012,.174,.037,.009,.003,lr),j(t,-.041,.014,.174,.007,.049,.003,Vo)}function Wl(t,e){let o=new J,n=Ee(t,e*.081,-.031,0),a=Ee(n,0,-.416,0),i=Ee(n,0,-.416,0),r=Jt(a,0,-.395,0),l=(c,p,h)=>({color:pr(p)>.82?3486778:h?6313804:5261891,shade:.92+.055*je(15*p+.13*c)-.2*_t((c-654)/21)-.23*_t((c-880)/21)+.09*P0(11*p)}),s=Oe(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(c,p,h,u)=>{let d=Math.abs(c-885+3.8*u-2*p);return d>28&&d<45?{color:d<31||d>42?Mt:2698294,shade:.78+.25*P0(d*1.4)}:c>1025?{color:f0}:l(c,p,h)},power:.946,nu:28,nv:126,crease:.00356,warp:(c,p,h)=>({wrinkle:.515+.97*_t((c-841)/41)+1.11*_t((c-1018)/42),swell:.0026*je(.121*c+9*h)*_t((c-746)/105)+.0043*_t((Math.abs(c-885+3.8*p-2*h)-37)/9)})});nn(t,o.children[0],n,a,"Ascent • articulated trousers",.099,-1,i),Oe(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:c=>({color:c<657||c>686?O0:c<662||c>681?Mt:3684418}),warp:(c,p,h)=>({hem:7*h-7*p})}),j(n,.087*e,-.134,-.041,.012,.053,.057,Mt,.006).rotation.y=.335*e,j(n,.094*e,-.134,-.044,.01,.031,.042,pn,.004).rotation.y=.335*e,j(n,.099*e,-.134,-.045,.01,.022,.024,f0,.003).rotation.y=.335*e;for(let c of[-1,1])Ct(n,[[695,56],[721,54],[768,50],[802,46]].map(([p,h])=>s(p,h,.0018,c===-1)),.0014,8286298,23);Js(i);let f=(c,p,h)=>{let u=s(c,p,h);return u[1]-=a.position.y,u};for(let c of[1,2])Ct(a,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([p,h])=>f(p,h+c*1.7,.0022)),.0011,c===1?Gl:Mt);return Kn(n,e,!0),or(r,e),{thigh:n,shin:a,foot:r,kneeGuide:i}}function yi(t,e){bi(t,!1);let o=Lo(t);Nl(e);let n=[-1,1].map(a=>{let i={...Wl(e,a),...vi(t,a,!1)};for(let r of Object.values(i))lt(r);return{s:a,...i}});return n.tick=mi(e,n),n.throat=o,lt(t),lt(e),n}function Fl(t){let e=Jt(t,0,-.644,0);bi(e,!0);let o=Lo(e),n=[-1,1].map(a=>{let{shoulder:i,elbow:r,hand:l}=vi(e,a,!0);return l.removeFromParent(),e.add(r),lt(i),lt(r),{side:a,shoulder:i,elbow:r}});return n.throat=o,lt(e),n}var K0=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],Y0=[0];for(let t=1;t<K0.length;t++)Y0.push(Y0.at(-1)+Math.hypot(...K0[t].map((e,o)=>e-K0[t-1][o])));function wi(t){let e=0;for(;e<Y0.length-2&&Y0[e+1]<t;)e++;let o=q((t-Y0[e])/(Y0[e+1]-Y0[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function Mi(){let t=K0.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,a){let i=q(o,0,.1);for(;i>1e-9;){let r=Math.min(i,.005555555555555556);for(let l=0;l<t.length;l++){let s=t[l],f=t[l-1],c=f?.yaw??q(n,-.67,.67),p=f?.pitch??q(a,-.63,.44),h=l?34-2.64*l:13.55,u=l?1.66:1.34,d=h*h;s.dy+=((c-s.yaw)*d-u*h*s.dy)*r,s.dp+=((p-s.pitch)*d-u*h*s.dp)*r,s.yaw+=s.dy*r,s.pitch+=s.dp*r}i-=r}for(let r=0;r<t.length;r++){let l=t[r],s=t[r-1];l.x=s?q(l.pitch-s.pitch,-.17,.16):l.pitch,l.y=s?q(l.yaw-s.yaw,-.156,.156):l.yaw,l.z=s?q((l.yaw-s.yaw)*r*.196,-.142,.142):0}return t}}function ki(t,e,o){let n=[],a=[];for(let[l,s]of K0.entries()){let f=new e0;f.name="Tie "+l,f.position.fromArray(s),l&&f.position.sub(new F().fromArray(K0[l-1])),a.push(new Pt().makeTranslation(-s[0],-s[1],-s[2])),(n[l-1]??t).add(f),n.push(f)}let i=new g0(e,o);i.name="Haesol • bound hair",i.bind(new b0(n,a),new Pt),i.userData.keep=!0,i.frustumCulled=!1,t.add(i);let r=Mi();return(l,s,f)=>{let c=r(l,s,f),p=c[0];t.rotation.set(p.x,p.y,0,"YXZ");for(let h=1;h<n.length;h++){let{x:u,y:d,z:m}=c[h];n[h].rotation.set(u,d,m,"YXZ")}}}function Ti(t=!1){let e=new ut({vertexColors:!0,shininess:22,specular:2103585,...t?{transparent:!0,depthWrite:!1}:{side:Z}});return t&&(e.userData.pixels={value:1}),e.customProgramCacheKey=()=>t?"root-aa":"tail",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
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
        #include <opaque_fragment>`))},e}var Ul;function El(){let{sin:t,cos:e,exp:o}=Math,n=[],a=[],i=[],r=new Tt(13075052),l=new Tt(14786172),s=new Tt(6823449),f=new Tt,c=(g,x=0)=>o(-g*g-x*x),p=43,h=84;for(let g of[-1,1])for(let x=0;x<=p;x++)for(let b=0;b<=h;b++){let v=b/h*2*Math.PI,y=x/p,w=q((y-.804)/.196,0,1),T=y-.201*w*w,k=T*t(v),z=T*e(v),C=-18.25+z*(31.78+1.17*z+k*1.76)+1.21*w*w-5.4*z*w*w-1.16*c((k+.19)/.38,(z+.66)/.31),P=1.71+k*(18.26+4.3*z)-.92*z*z+z*5.6-1.63*w+.68*c((k+.79)/.2,z/.35)-1.31*c((k-.63)/.28,(z+.3)/.24),S=c((y-.778-.037*k-.021*t(3*v))/.089)*(1-q(-1.37*z,0,.87)),M=c((k+.1)/.41,(z+.021)/.37),A=c((k+.554)/.139,(z+.093)/.17),L=c((k+.127)/.389,(z+.742)/.25),B=c((k-.16+.48*z)/.172,(z-.296)/.173),V=c((k-.396+.69*(z-.09)**2)/.103,(z-.06)/.484),D=c((z-.136-.21*k-.17*k*k)/.081,(k+.254)/.351),Q=c((k+.387)/.09,(z+.24)/.133),G=c((k+.059)/.21,(z+.373)/.16),R=c((k+.116+.62*z)/.184,(z-.463)/.144),U=c((k+.21-.15*z)/.196,(z+.027)/.221),X=c((k-.316+.36*z)/.1,(z-.432)/.24),H=2.79*D-1.51*Q+3.13*X-1.47*R+S*3.87+V*3.43+A*4.29+L*2.31+G*1.74+1.93*B,Y=4.93+4.35*k+2.62*z+H-2.19*M-2.21*U,ft=w,it=4.19*c((z-.867)/.158),ht=3.09*c((z+.878)/.134),tt=72.44+Y-it-ht-(14.3+Math.max(0,-z)*1.6)*ft*ft,xt=n.length/3;n.push(tt*g*.001,C*.001,P*.001);let ne=q(.13+.62*M+.52*U+.47*R+.44*c((y-.612-.025*k)/.08)+.27*Q+.43*ft-.24*S-.03*H,0,1);if(f.copy(r).lerp(l,q(H*.178,0,1)).lerp(s,ne),i.push(f.r,f.g,f.b),b&&x){let ct=xt-h-1;g>0?a.push(ct-1,xt-1,xt,xt,ct,ct-1):a.push(ct-1,ct,xt,xt,xt-1,ct-1)}}let u=new nt;u.setAttribute("position",new _(n,3)),u.setAttribute("color",new _(i,3)),u.setIndex(a),u.computeVertexNormals();let d=u.attributes.normal;for(let g of[0,(p+1)*(h+1)])for(let x=0;x<=p;x++){let b=g+x*(h+1),v=new F,y=x?h:1;for(let w=0;w<=h;w+=y)v.add(new F().fromBufferAttribute(d,b+w));v.normalize();for(let w=0;w<=h;w+=y)d.setXYZ(b+w,v.x,v.y,v.z)}let m=new ut({vertexColors:!0,side:Z,specular:3219740,emissive:3281938,shininess:23});return m.onBeforeCompile=g=>{g.vertexShader=`varying vec3 auricle;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
auricle=position*1000.;`),g.fragmentShader=Bo+`varying vec3 auricle;
`+g.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 uvSkin=auricle.zy+auricle.xx*vec2(.243,.116);
     float fine=1.-smoothstep(.28,1.16,max(length(dFdx(uvSkin)),length(dFdy(uvSkin))));
     float grain=pore(uvSkin*2.89)-.5;
     float pink=pore(uvSkin*.371)-.5;
     diffuseColor.rgb*=1.+fine*(.082*grain+vec3(.015,-.074,-.081)*pink);
     float rim=smoothstep(79.,85.,abs(auricle.x));
     diffuseColor.rgb+=rim*vec3(.039,.005,.003);
    `)},{g:u,m}}function zi(t){let{g:e,m:o}=Ul??(Ul=El());t.add(new N(e,o))}var{sin:Ql,cos:Ol,abs:Yl}=Math,ur=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function Z0(t){let e=Yl(t),o=1;for(;o<ur.length-1&&e>ur[o][0];)o++;let[n,a]=ur[o-1],[i,r]=ur[o];return a+(e-n)/(i-n)*(r-a)+3.6*Ql(t*23)+2.7*Ol(t*31.6)}var{sin:Ye,cos:un,PI:X0}=Math;function Si(t,e){let o=$o(t,e,-1.2),n=o[0]/.079,a=(o[1]-.004)/.128,i=(o[2]-.006)/.112,r=Math.hypot(n,a,i),l=Math.atan2(n,a),s=Math.acos(-i/r),f=.013*Ye(t*21.7)+.008*Ye(t*47.2)+.005*un(t*84);return(c,p=0)=>{let h=Math.min(1,c*5.72),u=h*h*(3-2*h),d=s+(X0-.146-s)*c,m=l+(t-l)*c+.04*Ye(X0*c)+.011*Ye(6*c+t*5),g=(1.026+f*(1-c))*u+r*(1-u)+p,x=g*Ye(d),b=.009*Ye(X0*c)*Math.max(0,un(t)),v=.079*x*Ye(m),y=.006-.112*g*un(d),w=.004+.126*x*un(m)+b*.47-.037*c**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*c);if(w>.022&&w<.129){let k=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/Ae,[z,C,P]=Ao(k),S=.0031+.056*f+.092*p,M=Math.abs(v)/(.001*z*Ae+S),A=y/(.001*(y>0?P:C)+S),L=M**(y>0?2:2.31)+A*A,B=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,L)))-1,V=.5*(B+Math.sqrt(B*B+.0016)),D=jt(Math.min(1,c*9.3))*jt(Math.min(1,(w-.022)/.034))*jt(Math.min(1,(.129-w)/.018));v*=1+D*V,y*=1+D*V}let T=jt(q((.021-w)/.013,0,1))*jt(q((.031-Math.abs(y-.002))/.015,0,1));return v-=Math.sign(v)*T*Math.max(0,Math.abs(v)-.0712),[v,w,y]}}var Kl;function Zl(){let t=[],e=[],o=[];for(let l=0;l<=287;l++){let s=(2*l/287-1)*X0,f=Si(s,Z0(s));for(let c=0;c<=44;c++){let p=c/44;t.push(...f(p)),e.push(l/287,p);let h=t.length/3-1;l&&c&&o.push(h-44-2,h-1,h,h-44-2,h,h-44-1)}}let i=new nt;i.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],i.setIndex(o),i.setAttribute("position",new _(t,3)),i.setAttribute("uv",new _(e,2)),i.computeVertexNormals(),i.computeTangents();let r=new ut({color:2167836,specular:3221296,shininess:29,side:Z});return r.onBeforeCompile=l=>{l.vertexShader=`#ifndef USE_TANGENT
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
   `)},{g:i,m:r}}function Ai(t,e){let{g:o,m:n}=Kl??(Kl=Zl());t.add(new N(o,n));for(let a=0;a<367;a++){let i=((a+O(a+191)*.97)/367*2-1)*X0,r=O(121+a*17.3),l=O(34+a*91),s=O(915+a),f=a%3===0,c=Si(i,Z0(i)+(f?1:0)*(3+26*r)+8*l),p=f?7:11,h=f?.27+.39*r:.96,u=[];for(let d=0;d<=p;d++){let m=h*d/p,g=Ye(X0*d/p),x=(.002+.012*l)*g+.002*l+.002*un(m*13+r),b=c(m,x);f&&(b[0]+=.0019*Ye(m*16+.4*a)*g,b[1]+=.0022*Ye(m*22+a)*g),u.push(b)}e.line(u,f?11e-5+11e-5*l:184e-6+323e-6*s,.18,.028,null,f?1:1.55,p+3,4)}for(let a of[-1,1]){for(let i=0;i<113;i++){let r=O(74.16*i+18*a+1),l=O(672.86*i+69),s=O(937.15*i+a*21),f=1.109+.266*r,c=f+.024*l,p=Z0(f*a)-64-47*l,h=85+121*s+29*Math.sin(7.2*r),u=[];for(let d=0;d<=9;d++){let m=d/9,g=(c-(.092-.06*l)*m+.014*Math.sin(6*m+r*13)+.066*m*m)*a,x=$o(g,p+m*h,.59+.61*Math.sin(X0*m)+.61*s);u.push(x)}e.line(u,86e-6+137e-6*l,.52,.006,null,1.13,10,4)}for(let i=0;i<36;i++){let r=O(561+i*9.1+a*17),l=O(654+i*11.1+a*16),s=O(i+316+a*131),f=i<13,c=a*(f?.95+.095*r:1.096+.05*r),p=Z0(c)-26+s*14,h=$o(c,p,.6),u=h[1],d=f?.062+.012*r:.034+.013*r;e.line([h,[a*(f?.064+.004*l:.072+.002*r),u-.016,-d+.001*s],[a*(f?.065+.003*r:.073+.002*r),.004+.005*l,-d+.009*s],[a*(f?.063+.005*l:.072+.004*l),-.018-.008*r,-d+.016*l],[a*(.056+.008*l+.004*r),-.038-(f?.039:.024)*l,-d+.009*s]],87e-6+218e-6*s,.24,.008,null,1.19,13,4)}}}function Pi(){let t=[],e=[],o=[],n=[],i=[1176];for(let[s,f]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let c=i.at(-1);for(let p=1;p<=f;p++)i.push(c+(s-c)*p/f)}let r=Array.from({length:185},(s,f)=>{let c=(f/184-.5)*Math.PI*2,p=c-.54*Math.sin(c);return{sa:Math.sin(p),ca:Math.cos(p),hairline:Z0(p)}});for(let[s,f]of i.entries()){let[c,p,h]=Ao(f);for(let u=0;u<=184;u++){let{sa:d,ca:m,hairline:g}=r[u],x=c*Ae*d,b=js(f),v=jt(q((22.6-Math.abs(x))/6.8,0,1))*jt(q(m*1.4,0,1)),y=jt(q(1-Math.abs(f-940.5)/2.5,0,1))*v,w=m>0?Qn(x,f,c,p)+1.48*y:b+(h-b)*-m,T=i0(f)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*v*Se(0,(f-940)/24)*Ae,k=634-c*d*.993;t.push(s0(x,f)*.001,T*.001,w*.001);let z=jt(q((f-1005)/151,0,1))*jt(q((Math.abs(x)-15)/21,0,1)),C=f-54*jt(q((f-1070)/132,0,1))-26*z;if(e.push(k/1254,1-q(C/1254,.002,.998)),n.push(m,f,y,g),s&&u){let P=s*185+u;o.push(P-184-2,P-1,P,P,P-184-1,P-184-2)}}}let l=new nt;return l.setAttribute("position",new _(t,3)),l.setAttribute("uv",new _(e,2)),l.setAttribute("land",new _(n,4)),l.sheets=[{vertex:0,offset:0,n:184,m:i.length-1,reverse:!0,chin:i}],l.setIndex(o),S0(l),ha(l),l}function ha(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];let n=Array.from({length:5},()=>e.slice()),[a,i,r,l,s]=n;for(let f=0;f<e.length;f+=3){let c=e[f]*1e3,p=e[f+1]*1e3,h=e[f+2]*1e3,u=Math.abs(c),d=Math.sign(c),m=jt(q((-h-23)/43,0,1)),g=t.attributes.land.getY(f/3),x=t.attributes.land.getZ(f/3);if(g>=826&&g<=1060&&u<=45&&m>=.001){let P=jt(q((45-u)/19,0,1)),S=jt(q(1-Math.abs(g-941)/111,0,1)),M=P*S*m,A=jt(q(u/22,0,1)),L=Se(u/22,(g-941)/48);l[f]-=d*4.68*A*M*.001,l[f+1]+=(.041*(941-g)*L-.8*A)*M*.001,l[f+2]-=(2.62+1.84*L-2.65*x)*M*.001,s[f]+=d*3.25*A*M*.001,s[f+1]+=(1.33*A-.026*(941-g)*L)*M*.001,s[f+2]+=(.16+.83*A)*M*.001}{let P=jt(q((23.8-u)/11.1,0,1)),S=jt(q((g-939)/3,0,1)),M=jt(q((g-944)/89,0,1))*(.39+.61*m),A=P*Se(0,(g-941)/48)*m;r[f]-=d*A*63e-5,r[f+1]+=(A*(.84-6.54*S)-3.87*M)*.001,r[f+2]+=(M*1.83-A*.68+8.29*x*P)*.001}if(!m)continue;let b=Se((u-21)/12,(p+71)/11.5),v=Se(u/18,(p+71.5)/7),y=Se(u/34,(p+92)/19),w=Se((u-36)/18,(p+32)/16),T=Se((u-18)/18,(p-17.5)/8.2),k=Se((u-38)/16,(p-24)/8.3),z=Se((u-11.2)/7.7,(p+43)/9),C=Se((u-47)/12,(p+3)/13);a[f]+=(-2.22*T-.62*b-.83*k)*d*m*.001,a[f+1]+=(-3.43*T+.67*k-1.65*b+.4*y-.43*C)*m*.001,a[f+2]+=(-1.11*T-.71*v-.87*k)*m*.001,i[f]+=(3.45*b+.82*w+.49*z)*d*m*.001,i[f+1]+=((3.61+.016*c)*b+1.2*v+2.92*w+.84*k+1.43*C+.77*z)*m*.001,i[f+2]+=(2.69*b-.84*v-1.83*w+.72*y)*m*.001}for(let f of n){let c=en(f,t.index.array);for(let p=0;p<f.length;p++)f[p]-=e[p],c[p]-=o.array[p];t.morphAttributes.position.push(new qt(f,3)),t.morphAttributes.normal.push(new qt(c,3))}}var Xl=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],hr=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),Jl;function $l(){let t=[],e=[],o=[];for(let r of[-1,1]){let l=-.045,s=87.59;for(let[f,[c,p,h,u,d]]of Xl.entries()){let m=Math.cos(u),g=Math.sin(u),x=l+.5*c*m,b=s-.5*c*g-.5*h,v=-72.78+d+r*(f===1?.18:.055);for(let y=0;y<=12;y++){let w=(y/12-.5)*Math.PI,T=hr(Math.cos(w),.285),k=(hr(Math.sin(w),.459)+1)*.5;for(let z=0;z<=24;z++){let C=2*Math.PI*z/24,P=hr(Math.sin(C),.659),S=hr(Math.cos(C),.792),M=.5*c*T*P*(1-.061*k),A=.5*h*T*S+k*.61,L=v+(.231+.078*f)*P*P+.158*P+(f===2?.69*Math.abs(P):0),B=t.length/3;t.push((x+m*M+g*A)*r*.001,(L+p*k)*.001,-(b-g*M+m*A)*.001);let V=(.43+.57*Math.max(S,0))*(1.13-.9*k)*(1-.186*f);if(e.push(V*.377,V*.311,V*.258),z&&y){let D=B-24-1;r>0?o.push(D-1,B-1,B,B,D,D-1):o.push(D-1,D,B,B,B-1,D-1)}}}l+=c*m-.083,s-=c*g}}let i=new nt;return i.setAttribute("position",new _(t,3)),i.setAttribute("color",new _(e,3)),i.setIndex(o),i.computeVertexNormals(),i}function Ci(){let t=new N(Jl??(Jl=$l()),new ut({vertexColors:!0,side:Z,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var da={a:[.94,.03,.11],ae:[.69,0,.61],eo:[.79,.09,.07],e:[.59,.015,.67],o:[.52,.85,0],u:[.36,1,0],eu:[.31,.02,.33],i:[.33,0,.93]},dr=[0,0,0],t2=["a","ae","ia","iae","eo","e","ieo","ie","o","oa","oae","oe","io","u","ueo","ue","ui","iu","eu","eui","i"],e2=new Set([6,7,8,17]),o2=new Set([10,14,16,17,18,26]),n2={jaw:0,round:0,spread:0,drive:0,seal:0,index:-1},r2=t=>t*t*(3-2*t),hn=(t,e,o)=>t+(e-t)*o,a2=t=>Math.min(1,Math.max(0,t));function s2(t){let e=t.codePointAt(0)-44032;if(!(e>=0&&e<11172))return null;let o=Math.floor(e/588),n=Math.floor(e%588/28),a=e%28,i=t2[n],r=da[i]?null:i==="eui"?"eu":i[0];return{onset:o,nucleus:n,coda:a,attack:e2.has(o),release:o2.has(a),glide:r?da[r]:null,vowel:da[r?i.slice(r.length):i]}}function dn(t,e=1/0){let o=[],n=[],a=0,i=0;for(let f of t.normalize("NFC").replaceAll("219번","이백십구번").replace(/[0-9]/g,c=>"영일이삼사오육칠팔구"[+c])){let c=s2(f);if(c){let p=1+(c.coda?.094:0)+(c.glide?.091:0);o.push({...c,letter:f,index:i,units:a,step:p}),a+=p}else/[.,…!?，]/.test(f)?a+=f===","?.52:.88:/\s/.test(f)&&(a+=.135);i++}let r=Math.min(.266,Math.max(0,e)/(a+.98)),l=(f,c,p=1,h=0)=>{let[u,d,m]=c;n.push({at:f*r,jaw:u,round:d,spread:m,drive:p,seal:h})};l(0,dr,0);for(let[f,c]of o.entries()){let p=.42+c.units,h=p+c.step,u=o[f+1];c.start=p*r,c.stop=h*r;let[d,m,g]=c.vowel;c.attack||o[f-1]?.release&&p-o[f-1]?.stop/r<.33?l(p,[0,.1*m,.04*g],1,1):c.glide?l(p,[.23,c.glide[1]*.83,c.glide[2]*.73]):l(p,[Math.min(.24,d*.46),m*.53,g*.51]),c.glide&&c.attack&&l(p+.22,[.22,c.glide[1]*.86,c.glide[2]*.67]),c.peak=(p+.53*c.step)*r,l(p+.53*c.step,c.vowel),c.release?l(h-.112,dr,1,1):!u||u.units-c.units-c.step>.34?l(h-.017,[.065,m*.16,g*.16]):u.attack?l(h-.07,dr,1,1):l(h-.195,[d*.72,m*.69+.21*u.vowel[1],g*.66+.24*u.vowel[2]])}let s=(o.at(-1)?.stop??0)+.38*r;return l(s,dr,0),{text:t,beats:o,frames:n,end:s}}function mn(t,e){if(!t||!(e>=0&&e<t.end))return n2;let o=0,n=t.frames.length-1;for(;n-o>1;){let s=o+n>>1;t.frames[s].at<=e?o=s:n=s}let a=t.frames[o],i=t.frames[n],r=r2(a2((e-a.at)/(i.at-a.at))),l=t.beats.find(s=>s.start<=e&&e<s.stop);return{jaw:hn(a.jaw,i.jaw,r),round:hn(a.round,i.round,r),spread:hn(a.spread,i.spread,r),drive:hn(a.drive,i.drive,r),seal:hn(a.seal,i.seal,r),index:l?.index??-1}}var Ii=new WeakMap;function i2(t){if(t?.who!=="haesol"||!t.line)return null;let e=Ii.get(t);if(!e){let n=t.duration??t.left;e={timing:dn(t.line,n),total:n},Ii.set(t,e)}let o=mn(e.timing,e.total-t.left);return o.drive?o:null}var J0=[{text:"별아, 내 말 들리니?",time:4.4,feeling:-.81,gaze:.48,nod:-.049},{text:"나 지금 삼성역이야.",time:3.32,feeling:-.32,gaze:-.51,nod:.073},{text:"보라색 우산 기억나?",time:3.85,feeling:.34,gaze:.35,nod:-.024},{text:"오늘은 내가 마중 갈게.",time:4.21,feeling:.74,gaze:-.16,nod:.072}],xn=0;for(let t of J0)t.start=xn,t.score=dn(t.text,Math.min(2.85,t.time-1.09)),xn+=t.time;var Bi=t=>Math.min(1,Math.max(0,t)),xa=t=>(t=Bi(t),t*t*(3-2*t)),ma=(t,e)=>xa(1-Math.abs(t)/e);function mr(t){let e=(t%xn+xn)%xn,o=J0.findIndex(m=>e<m.start+m.time),n=o<0?0:o,a=J0[n],i=J0[(n+3)%4],r=e-a.start,l=.165,s=mn(a.score,r-l),f=Bi(r/a.time),c=ma(f-.796,.235),p=ma(r-.56,.433)+.55*ma(r-1.98,.471),h=xa((r+.02)/.51),u=i.feeling+(a.feeling-i.feeling)*h,d=i.gaze+(a.gaze-i.gaze)*xa(r/.26);return{...s,idx:n,text:a.text,progress:f,elapsed:r,expression:u*(.86+.13*p),gaze:d*(.7+.3*p)-.36*c*(n%2?-1:1),pitch:a.nod*p-.037*c,turn:.061*(d-a.gaze*c)+.047*c,lean:(.034*p-.056*c)*(n%2?-1:1),down:3.64*c-1.23*p,listening:r>=a.score.end+l}}var Go=t=>Math.min(1,Math.max(0,t)),gn=t=>t*t*(3-2*t);function Li(t,e,o=1.78){let n=Math.max(0,-t),a=Math.max(0,t),i=Math.max(-.028,Math.min(.058,(o-1.78)*.0106)),r=.199+.035*n+.005*a+i,l=.072+.026*n+.077*a-.49*i,s=Go(e);return[r+(.782-r)*s,l+(.247-l)*s]}function qi(t,e=0,o=0){let n=(a,i,r,l)=>{let s=((t-a)%15.94+15.94)%15.94;return s>=i+r+l?0:s<i?gn(s/i):1-gn(Go((s-i-r)/l))};return Math.max(gn(Go(e)),(1-.91*Go(o))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function ji(t,e,o,n){let a=(t%11.18+11.18)%11.18,i=(f,c)=>gn(Go((a-f)/.064))-gn(Go((a-c)/.09)),r=n?.beacon?0:i(1.317,2.224)-.73*i(5.39,6.43)+.66*i(8.55,9.98),l=n?.beacon?0:i(3.8,4.27)+.68*i(8.65,9.07),s=(1-.38*Math.abs(o))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*e+s*(3.86*r+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+s*(3.96*l+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*o))]}function xr(t,e){let o=(t>0?89+164*e:98+159*e)*t,n=Math.pow(Math.max(0,Math.sin(e*Math.PI)),.723),a=(t>0?589.75:590.2)-20.34*e+1.39*Math.sin(2*Math.PI*e),i=a-(45.27-2.63*e)*n,r=a+(16.81+1.88*e)*n;return{x:o,top:i,bottom:r,edge:n}}var Di=t=>t>0?169.65:-175.05;var c2=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,l2=`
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
   vec3 c=mix(white,iris,limbus);
   float occlusion=1.-.48*exp(-4.72*aperture)-.148*exp(-9.35*(1.-aperture));
   float warm = 1.-.156*pow(abs(2.*u-1.),1.52);
   c*=occlusion*(.957-.11*evening)*warm;
   c*=1.-.216*shield;
   // Horizon strip and two distinct reflected sources at eye height.
   vec2 cornea=locationPx-gaze*.45-view*14.25;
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
     vec2 lightDelta=cornea-beacon.xy;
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
   gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(2.2)),fade);
   #include <colorspace_fragment>
 }
`;function Vi(t,e,o){let n=[],a=[],i=[],r=[];for(let v of[-1,1])for(let y=0;y<=20;y++)for(let w=0;w<=56;w++){let T=w/56,k=y/20,{x:z,top:C,bottom:P,edge:S}=xr(v,T),M=C+(P-C)*k,A=n.length/3,L=S*Math.sin(Math.PI*k);n.push(s0(z*o,M)*.001,i0(M)*.001,e(z,M)-315e-6-764e-6*L),a.push(T,k),i.push((s0(z*o,M)-s0(Di(v)*o,565))/o,(i0(v>0?568.1:568.9)-i0(M))/o),w&&y&&r.push(A-56-2,A-1,A,A,A-56-1,A-56-2)}let f=new nt;for(let[v,y,w]of[["position",n,3],["uv",a,2],["region",i,2]])f.setAttribute(v,new _(y,w));f.setIndex(r);let c={value:new v0},p={value:0},h={value:new F},u={value:new F},d={value:0},m=new It({uniforms:{gaze:c,shield:p,irisMotion:u,evening:d,beacon:h},side:Z,transparent:!0,depthWrite:!1,vertexShader:c2,fragmentShader:l2}),g=new N(f,m);g.name="Haesol • corneas",g.onBeforeRender=(v,y)=>{d.value=y.userData.depot?0:T0.value},t.add(g);let x=.025,b=-1;return(v,y,w,T,k,z)=>{let C=Math.min(.12,Math.max(0,v-b));b=v,c.value.set(...ji(v,y,k,z));let P=z?.beacon;P?h.value.set(P.look*23,P.down*3.71-4.6,Math.min(1,Math.abs(P.look)*2.6+Math.abs(P.down)*.44)):h.value.set(0,0,0);let S=-.044*h.value.z+(w?.046:0)+d.value*.076+.018*Math.sin(.914*v);x+=(S-x)*(1-Math.exp(-C*4.67));let M=Li(k,T,c.value.y);return u.value.set(...M,x),p.value=w?1:0,g.visible=T<.934,M}}var Gi="data:image/webp;base64,UklGRrgUAABXRUJQVlA4IKwUAABweQCdASoAAQABPm0ylEckIyIhKRMreIANiWVu9JPq5gYh1z/GHyshYtHWEtaFv0Jz5vMR6CXmG84D0af4L1AP6r/wOtI9ADy2/3I+FX9x/S+weRvAAWb+FRYtVq5Vt63C4ne55KY+QTFj/dSiArHXp8iH+RA/5r7bk2zpFLSaEU91T8u7wQv/6QXGVz1tnxfCZKpP49arHzUPgzzdu2qMnRhjtP3yehJ7LGvYxYXmRPrTeha9VxEdoZOWepQmc7nqo7eCSviGfeLhojsr6UKMb/5f/3AuG0s3B9JWc55W1Iqo373zinIsSurE0iqR+Hh4lM+jXK097zfO/OzYPk5H9oZF65jNev8TT1jagr/Ih24mZmDfXJNuWykWzQ+hIIvrWPgmjg/rzayx1eoSfx6/6E6m/qUaiuHmjSnPE9yU0slz3Tcf5QUfYrxBrDKrDlkdkyBH/jVhU3Q9kYq+9whE5bnu53bhAJWP+k6Ko+tnHoYSVsA6tBvuuctuWslCECea2S7h9g24EjekyRVWspFgLx8gedEdOncW2+fnAngwxs5v6tAsv5gVYtRUPOVD3yOMFKPpIvGXt8Vf7IzAmMMz/vg5+yh4UnG5qg8DUdYqmaCqXvX2eiMw+aMTobttzeXGNyTfXzCgwToFqpcpgg7ajkndbsSAoOJ38r68G/fu4Zqegn+gRpNt+Bgafse7v5icZwqXdESOeM5Y+/le/ENVKPQIPKs5DQqJzUZsrATHwEiErltpNPXfM0XjoselY8LcyW6lUTkJrEi7p39HCwrgNE19CqtdGFNu4MZjldtbbhmQ2PryLUxXOwKSaIz+dSb8FN6cY+El21a9AQHVq5fudHmXt+5jjInKxZ/GQIeAHsaoQr2Qp8+r/h6m/d1QDKR+aWwpDr83mbzb7Pvk4ivhSl/Of3XzihNmMClCKIIg57t/i9t49/ih9syc71lhaRiXznVJU9u71vE8C9R7jIr0ouUfLCVpkPMPRBUB6kdMIeTQm+TloLpZyFdstWR+uzSFtr0A91smuMTTZXr9fMhFHRfwEviK3LG/vzT8HDlP0V+oC+dfkR5KDvdR1u2vUQu51iwgty1jRWX6Ap0Wcge6Z27WOsMu6203LgWvTpt+Sq2nND90W4GtG5kZh+B4UIhj4GgNBQV8c2oAPjZblBiR2ykRu6VYevW5c0yLi4mB0qlG/MMNhf9GCYGVi1xNyDSxPavMCs7Lk5IW3HeWAdHvFVl+PBdVCa/wSn9XnZAcN239fWBswiE8AbRuuLuCR+vL8m7v3tHNSFCFtqkbYv7o207AAAD+6USdoUFHmCpoA/AegBN2ayrk2pKzUdsUezmTrIe2bfOM4duc47PYeL+lwBSDO0e1vJJ+nvIbEgSn0LbbCL/BViw79OLja+ULCDEj7jpPfc9j6pZKxVFo2ZRB2TPBjx6gQmMKOF7z+co42nDRd4AfaFFxMhWg/rKr7PxHMt51rzvFzqniQ1g4tEn7meFeRu3zLxDR/UdO7g54B4yVcb1Vo65whT/6dJeE+HOPkDY34MdibalUXcD+XnJYcxHUm6zO/VvhWsaz2eJubs6U56v9je/sBngh9qr/Qi7SN/RGVBuYjHHLZTaIRIcs1BRWnN+edkfMUDjHSPeX+OT4gpKC/8aZVvnYIrMLqRuhRciQGxw7NwhkTUy5B4rDJAAWUGvj1gpztx3qG2oV/J2tIePjDo0YBOBSxr5VPoz9ywobvqeyFcrU+m4gxfDhomSBuhvDTURR9cLesAjIamjbsHcnXaGI9YGeqWLrKcW5xJ2cxx/77sPvPhX2aBrKsMA3GbVdCBjT9ukYRkDW8yuvZEfyLhpOXA7bB3TAe6oCy1cDGAPZrdOmcEjwAQkkFVscwkk30R1w3NjSf8IR3uxkIae/+oV7p5Y3hJ32Bl6U9RXQXKFVxubrDBsI/Aew4HA2G7sMtc1iXvmnkNWLnd1EzbdWmnPn/oy1dC+c21iAn+moWS3Bllv9rmR5uixhpV5blldLfwXJj3w2CuL5cimO0j79JhuVuA/1yi83GRzCgy1Y5Y8qCmDyEZDV+OgIdXaERUt7dVAFUUUf2oNmfNlzkpUi4NxMQsWN0OvBY5B08x3KS+3uUygx1pOkvkjR/wUPTL4Rs64UX4cVNX0BmgS0nl+6AfA2dN9Wf9FPu+P4thRV0w5gJVROBQMbCV3RRu9K90/R1F8/OTiZ/WFlDaMxXXRpXAsAUBDvHat/592r1XUPC0OooJhFvHoFVCGyJr5Mw0cvH303GD004Oadw/J+tlrzRkaeQ/ShIY06X26DhyRlHRVnwP/DBGMBD2Dn9OSyG2IUW7REavZvsA1D6w6/xQGdiU9fTOnodQBVBwvel38InwarMtHY/QTt8z+3i3WxDge7twSkCwuHO+4O9rDs7cZxOVCi1EhKMmiTXj9NBzA+FIUsIC8tNqQ2BfTkO2YBh7dhMAPu6+gkDbIZeyS7pIjQ1XJCPZ7WGknXvv8xDWTpEnNCIvnvX4+bwz4/RkLx4qDNF4KTxB4RNeqawsBYgh5ZztYlo6JDO/zD1DrcQytI0gFg2eAWOcukmOTjuUfSmsKutGptAolNdTB86BhsrO3WnnkCQUqnWLLboCMf7zzYuaonKCS/DGumbBpZwmiSTU81Dli4Gc1fk1ffZokPPxXNzl8MYjArAxHgQKgU5JtDC5f5XpOfDj8BBTThlR2pzdIAD3bbSb1gSWZ+YUZWa/JddIcckiODuxhKO1vN1ICBqO/DnRrU0RLiAAVikn1WJyApu3JNwchueJk74rmIOxEd2LnVMQHmsNGdIN2mjUz0Rb+/tG1w4nfbKpHI/SrdoqH16FEfJkZ2P/f3N3VDmSc2B+BE0bT3f72M7IlzlruWGBxmdQrVXnzmrvGqaAyCnh9jhzP0kQ1oRLt6TX/goSk/HPtMnxXagIIhJ9O5k4zF6dJFknLkroipnwg2y9lwcYihtn5hOkEbz7CxGlRn7nSHFoOwnqIX1O6AQuh8EzkS6VSMrSlZB0VXecgmbyaiuGvSmgdjsnkLxEfnov3QNZg6hmp7yurZm5gYFZqq6NTz0PZ0bPVAWTNBh+N3UkPA0tr63Xddvj/K60OXqGsOyglL8NaeDX35C1k0tF33cTvgxcaw3gpbX9YpBOXL7nxDPnnQj9PfnI8Lmw2Tx4omXvJummJKwa1E2hQLX9Z/tcRuRadFTp6Kyb46/eXGzoe4poXQ6dtConHWXr1zD4UsaXT4GpE0yUupQLSjiOxkcdO42LPNIBwI2IvDYymHwCMCjUlkA4CTC0aAmF5aqv9RkHAdDbzsV5D+XUz1DCLk5z+aVfmSBQbZqftS3ykasrg1gaZ1SSuoTtEmNlEB1/ItaKfsV5S2wi+EyJ6sYrmK+4d5RPcEUdi6e+eFtUD9tZ9A+b7AREg9A8zGBgODYpDYfZ55GAyS+FrC+fUPiU1J0eG6alo533bQ2b5RTfhZgSlnMCgZETM6QGng1Dy6XLP1ulzgMQWCAUseFTeQsMvxFIs7S813xzAj4nJ40Z6tzJYutw/ku6OxwKEeUWUyrk0D91owVqsQ8mZwJr9DE3HRw68Z6bSAEn01kSla+7bVR29vRGo7E2AC5+V1e2yA6Hfl570Nm5CJ1YjjxXS8tsmzpvNOPdRFIx9LPMNGZr36ea2l3dYjIuKDwvw6axBtw/L8KPM9aVGsaFFBR2ffM04rJDmJCvO0MF0CMYE+UyjDq73GgjatPBhDaAXOnuJznZUdOgoTxBPfVgZ16z4ugK9yA2SFxZyzVmE/IWQYQRr7LQLKBet75WWd2M1sGd3pkArgsKKcKGlPl/ATMHv9HLeNpTNKhomWUUKAbmxiw8xee6nxHe+CpAhEHvny6br+cMQEMfGeW1k6uOby5hWFcmFOUUl/XmHW144dR9cJi4I39wUwU7LZ4BVbLQnPm+yPO9/ujV2tNLUa9uOghjjL8LUFusPpwo4ZdplEiaZmB4ndo7Z8O7nEH02N9pIeeCC62UJ1YOntZ1sQ44M/r1meOjum1G1dpg1xfDM1zh3ky0AR0SfzE45JpK1dr+ig0FOoUqaeQfGOl8BJAoTaBQUuKZlTHtMKB+XiinBMmflNhbM0SyQaFJn3PdHJ9f+zY+yvpwzXBhCbT3CmrzrXUK2VZFjqg8bfUvWaKbXv3oWmXx5E1PusY+5OquxVkd9iFSww7lNWu7M59GTQCqEMH1A/NKRvKR1NGztqlTLntNnUiFWhQ5ub4ry5wuK0ztCwPaJ3v8YsKHXRJMwmYoPsixaG9Ze5qlTfvAwk5G95lFxyCJy3007nh+d4nkBfc57AABEe7gOY6g0mpjNoe6qAmr5LfdeSnXfhjyviz8xiLk5P1MLf3dz5oFswYTEIchoHDNusWAlSvHVTLlVd5wCZIXvcYDp8/d5ndlGUh9eHK1yrMNeF2+ldjizlvV+0fyxl2i4GOUKze1u0U0vOV+EkaMcbDVSGmddtc5e8lPtyJ0p3uyKMG+dPRV0kiSvXKoii3egbePKKpH1uz7X4fsncFQeWD5eWmuXlcKQ283PlfCvzmeSbHa4NTtQowyA/JzdX0jAcID9WOI4rIkS7/BEstOMZnnqdaZJPHXpJKQyzKImsYsVAaSRBObmSBCkZjr/5B+NqaXlPRk6fRwXAflzihWcC3xZ9ZZwaDZ6rzT36q/vx5sVypP32hpOk8oKeiElxoit0W/Mkwpz12HMoKQs03CZc6+pBy352Vo+NhJu4aSeTrR5HINCizbkaABc73lj2K2cUXUHQIRkkSGaV+ZDRxLOqo2rbY36fhrNM/JFwWTeJjZsIZDzFkYVyXFYi9zefHCxIw0LEprk6QAm8/noke/Bq3IxnmHJaxlRQQGGdD4NW9iq+NgqGc1BT29wP5DY6eUfcbjeX2AOWSjC+l/aOgrxYGMzb6YMwSzb2mtsH9v8BKWrNICU4qcUqtWtYISsMlJzfiM2wg0tF7+Soqm2vNtCKmHWkob5GY6I8k3dWD6uyoF6mTnlqHdzDMIWaB5wUBasbH1otWJFDQJIYG9hcmCfj0jweV4t/Fns7Xxy8XkcEBKTOQBFcB2yjcBEO0If1Jl4jQxE4BLrAQ8Dmq+F9In9PXuEVR3mRsntRIWG/VUFQthwvMwzDgZGzeWCLny+VbXUivyHcFCzPpGkp4H/MfY07ENvpY5JPLmg8LZ+VOQDVjtN8WjgdXMheYFWy8m6CEYU76KwTvSafm/ortQojLKxuYvw/SWehisCbrrEZxnlbaoppGBmLgbPHfyehIVlbcESqapEOZ4U+ZuloF6NCoW8cyhFWJaFJ0JgSpEVTwAFdPlm0fDtWMCU3hX1hSgx1dMA8HOxDfBrSJFsVzY5JHPRuamcN/QQVmos/U8t2kSHS0C2uSWdYWxLMre0vZRsW+Zd41yla7y8OOHQmOr60Mf+VL2N5Oeg0ZMlva4JglLdgg7DN7aeVQngQIi7kxHwbqmLuYo1W2BR5M79glV9SxcJgWa5pduqSRt8Sb1rK5Qplny0g2H1BWR7CbZRCJBBs/c7Qlxx3CuTE0RWtrUhiRzRiA/rTylHBDCtSpk630GIR+2H0JPeZDcayG6hH/MshaObLRcjdSn0Ot50m/dxwTqqYK/C7qRC3xgQ/IrbcGe6YBAMIhEGFWJ1f7t2OkLJu3R40Tw5545XLTt8ESQP7R9aGFtv3x8CAcSzOao5RKALmo2IemLeby25z8CumL/KRMBm43rnzjlnLPWLMo/Vd8C+eJEffU2oyTGVvp8x+VjNSHMEzLsQynkw5oo//w0vVrL3sPx4EFDG6IPDGWS+OFJ9UPqsIEo/WSRGvinDpWosqz2iqQLFd/vWj3NlaVnNS4gfTrB3mMhStOZ8jjF0jAEfd6qNeT8PhmYtGnCqlH+FLeRjcKTTnbWjOsYqMBhs7elA2h/utcwuzGUOCyXjlgpsdmqEJchC6735TSRO/ERS6nbWH54uutfYL7/RUecH5PT4KtteISZpb3zK1qHjRFu0MPKReNx7G8/fymva6uVTLY6bcqPQAAnjeIXZRPOndjN7jT+CdzDTTIN2WudJrwv34zkmHW5nfJak/lXl2pIF3mG2aYJ8SSDH1n1vPp203Ukk7icco3V5/U0fdx6UXlSBZsQkgUR/YtrAK6pk3IOivUDBEgUjuoB3TWHxk+Jle5B7bH4KU3CPHhrkifwZqM4hFUc+T/svXZnrPaGOBN7JJP50SgpR8fMZYrPYnAp5yv6lgqdS0OtD265D7/i3+2GmINWTpiXdck3NWz/vR4Czhsoopkey9bSkymNwZsAC8ku458t7tRn9bHBq5tqnkBMI6BnrBfx56/c2WtmkWOutuc1wwD/eVTilE/fEYiCToeJJWzRvS8brs/UY+5sKh4jb6YqkwXMsjws7QFlzQNPh7aifNjk5tdWYTbf0lbR2RuiKaqmjkAET+sd3dgfVubybXcrJoTA21dz1foRtZWKu16Uh6bHur2zXIz39s0ez62nwS+1AysoPx/FplBkitjZIPFsOgZmLozGZZqthlrFnG2skwWiPOEnKaheH3yOXtkLSSrA19d6GwOcJxUpI22VbYICfnffTxawYMb04ITxyqTFhEti2D4PHKZLMFkQ8RXIiGmxvp7dhiYw7/khjICt8fT61M+VEFnP+2+WSsJrO/Cz76b3fJmPmlBlzlH6Ngdgi8lzRbyybeLHZEPPxa9IkETCgu4sjshoCmtIUPbPjcHx1sA3y3hlJ2SJYGAGhwUUIUjqnfh8kchrVFLVy/BB2I3fJm9Oo72h2YUSSMaPX5DRc6NOVkkD8R3V31jtLWjzaAHggOXDs6QSgAunvT6x7eaNp/qEbkG79jr5D45qHXvlW9kcFNYtTdzVOMvSP/lAyPmM9mNfjel+UZp48BlIIN1Dbr2RXFICX3zzY58O8FIwPstT0A91n7RMN+s3j/JDNeliwA8Yl5VNTQmvOXeQJnsPB/x8QsCQt3qZ1UZ8d1qDSszLAt8sRR6tNfoxLweyXjoX1OFtwJlTQ/C7f5+8eUN7VR40B5rKgFtUEAAAA=";var Ri="./media/haesol-face.jpg?v=6057b6d96159";var ga,p2=`
 uniform float cover;
 uniform float field;
 uniform vec3 expression;
 varying vec4 outline;
 varying vec3 mm;
 ${Bo}
 float patchAt(vec2 v){
    return exp(-dot(v,v));
 }
`,u2=`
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
`,h2=`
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
`,d2=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,m2=`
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
`;function Hi(t=!1){ga||(ga=Zn(Ri,Gi,[187,133,106],4,"face"));let e=new ut({map:ga}),o={value:0},n={value:new F};return e.userData={helmet:o,expression:n},e.onBeforeCompile=a=>{a.uniforms.cover=o,a.uniforms.field={value:t?1:0},a.uniforms.expression=n,a.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),a.fragmentShader=p2+a.fragmentShader.replace("#include <map_fragment>",u2).replace("#include <normal_fragment_maps>",h2).replace("#include <lights_phong_fragment>",d2).replace("#include <opaque_fragment>",m2)},e}var _i;function va(t,e){let[o,n]=Ao(e);return Qn(t*Ae,e,o,n)*.001}function Ni(t,e,o){let r=new Float32Array(3066),l=new Float32Array(1022*2),s=new Float32Array(1022*2),f=[],c=Array.from({length:73},(C,P)=>xr(e,P/72));for(let C of[0,7])for(let P=0;P<6;P++)for(let S=0;S<72;S++){let M=S+(P+C)*73;f.push(M,M+1,M+73,M+1,M+73+1,M+73)}let p=new nt;p.setAttribute("position",new qt(r,3).setUsage(_r)),p.setAttribute("uv",new qt(l,2)),p.setAttribute("lidFold",new qt(s,2)),p.setIndex(f);let h=new N(p,o);h.frustumCulled=!1,t.add(h);let u=[],d=[],m=[],g=[],x=C=>{let P=Math.sin(C*5.12837+e*2.43)*149.459;return P-Math.floor(P)};for(let C of[!1,!0])for(let P=C?13:7;P<71;P++){if(C&&x(P*11.32)<.69)continue;let S=P/72,M=x(P*31),A=x(Math.floor(P/3)+43),L=x(P*13.43)-.5,B=u.length*5;u.push({i:P,lower:C,spread:e*(S*S*.46+.045+.192*(A-.5)+L*.172+.065*(1-P%3)),width:(C?45e-6:132e-6)+(C?38e-6:79e-6)*M,length:((C?55e-5:.00245)+(C?.00129:.00371)*Math.sin((S-.12)*2.82))*(.63+.41*M+.205*A),rnd:M,sway:L}),m.push(B,B+1,B+2,B+1,B+2,B+3,B+2,B+3,B+4),d.push(...Array(15).fill(0));for(let V=0;V<5;V++){let D=(C?.053:.014)+.009*M+(V===4?.029:0);g.push(D*1.36,D*.68,D*.59)}}let b=u.length*5;for(let C=0;C<73;C++){d.push(0,0,0,0,0,0),g.push(.017,.006,.007,.026,.012,.011);let P=b+C*2;C>0&&m.push(P-2,P-1,P,P-1,P,P+1)}let v=new nt;v.setIndex(m);let y=new _(d,3).setUsage(_r);v.setAttribute("position",y),v.setAttribute("color",new _(g,3));let w=new N(v,new ot({vertexColors:!0,side:Z}));w.frustumCulled=!1,t.add(w);let T=-1,k=-1,z=-1;return(C,[P,S])=>{if(!(T===C&&Math.abs(P-k)<.0028&&Math.abs(S-z)<.0028)){T=C,k=P,z=S;for(let M=0;M<=72;M++){let{x:A,top:L,bottom:B,edge:V}=c[M],D=B-L,Q=L+D*P,G=B-D*S;for(let R=0;R<14;R++){let U=R<7,H=(U?R:13-R)/6,Y=U?L-12-7*V*C:B+7+4*V*C,ft=U?Q+.85:G-.84,it=Y+(ft-Y)*H,ht=11e-6+.00124*V*jt(Math.min(1,H*(1.17+.26*C)))+35e-5*V*(U?1:.28)*Math.sin(H*Math.PI)**2+455e-6*V*C*Math.sin(H*Math.PI)**2,tt=M+R*73;r[3*tt]=s0(A*Ae,it)*.001,r[3*tt+1]=i0(it)*.001,r[3*tt+2]=va(A,it)-ht,l[2*tt]=(634-.993*A)/1254;let xt=U?Y+16*H:Y-8*H;l[2*tt+1]=1-xt/1254,s[2*tt]=M/72,s[2*tt+1]=(U?1:-1)*(1+H)}}for(let M=0;M<u.length;M++){let{i:A,lower:L,length:B,spread:V,width:D,rnd:Q,sway:G}=u[M],R=3*(A+(L?7:6)*73),U=r[R]+G*255e-6,X=r[R+1],H=r[R+2]-6e-5,Y=B*(L?-.46-.14*Q:.324+.293*Q-.823*C),ft=B*V,it=L?-44e-6:-32e-5,ht=M*5;y.setXYZ(ht,U-D,X,H),y.setXYZ(ht+1,U+D,X,H),y.setXYZ(ht+2,U+ft*.4-D*.76,X+Y*.3+it,H-B*.57),y.setXYZ(ht+3,U+ft*.4+D*.76,X+Y*.3+it,H-B*.57),y.setXYZ(ht+4,U+ft,X+Y,H-B)}for(let M=0;M<73;M++){let A=3*(M+438),B=87e-5*c[M].edge*(.57+.78*M/72),V=b+M*2,D=r[A+2]-165e-6;y.setXYZ(V,r[A],r[A+1]-22e-6,D),y.setXYZ(V+1,r[A],r[A+1]+B,D-9e-5)}y.needsUpdate=!0,p.attributes.position.needsUpdate=p.attributes.uv.needsUpdate=!0,p.computeVertexNormals()}}}var ba;function x2(t,e){if(!ba){let n=new nt,a=[],i=[],r=[],l=s=>{let f=Math.sin(s*123.456)*83.718;return f-Math.floor(f)};for(let s of[-1,1])for(let f=0;f<122;f++){let c=(f+l(f*8+s))/122,p=12.4+44*c,h=499-22*c-18*Math.sin(c*Math.PI)+9.5*Math.cos(c*2.85)-22*l(f+s*634),u=3.2+3.6*l(f*117)+2.44*Math.sin(Math.PI*c),d=.18+Math.min(1,c*3.45)*.83,m=25.6*Math.exp(-c*3.42)+3.3-16.2*c,g=.033+.053*l(f*52+.43);for(let x=0;x<=3;x++){let b=x/3,v=(p+u*b*d)*s,y=h-(m+5.8*(l(f*131.4+s)-.5))*b-(3.5+3.7*l(f+78))*Math.sin(Math.PI*b);for(let w of[-1,1]){let T=y+w*g*(1-b*.97)/Ae,k=a.length/3;a.push(s0(v,T)*.001,i0(T)*.001,va(v/Ae,T)-(24e-5+51e-5*Math.sin(Math.PI*b))),i.push(.526,T,0),x&&w===1&&r.push(k-3,k-2,k,k,k-1,k-3)}}}n.setAttribute("position",new _(a,3)),n.setAttribute("land",new _(i,3)),n.setIndex(r),n.computeVertexNormals(),ha(n),ba=n}let o=new N(ba,new ot({color:3086870,side:Z}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function Wi(t,e=!1){_i??(_i=Pi());let o=Hi(e),n=new N(_i,o);n.name="Haesol • face",t.add(n),x2(t,n),t.add(Ci());let a=new ut({map:o.map,side:Z,emissive:3414294,specular:1971217,shininess:23});a.userData.shut={value:0},a.onBeforeCompile=l=>{l.uniforms.shut=a.userData.shut,l.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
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
    `)};let i=Vi(t,va,Ae),r=[Ni(t,1,a),Ni(t,-1,a)];return(l,s,f=0,c=0,p=0,h=0,u)=>{n.morphTargetInfluences[2]=q(p,0,1),n.morphTargetInfluences[3]=u?.round||0,n.morphTargetInfluences[4]=u?.spread||0,o.userData.expression.value.set(f,p,u?.heat||0),n.morphTargetInfluences[0]=q(-f,0,1),n.morphTargetInfluences[1]=q(f,0,1),o.userData.helmet.value=s?1:0;let d=qi(l,h,u?.attention);a.userData.shut.value=d;let m=i(l,c,s,d,f,u);for(let g of r)g(d,m)}}var Ro=t=>{let e=new J;return t.add(e),e},gr=t=>new w0(t.map(e=>new F(...e))),Fi=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function Ui(t,e,o){let n=[],a=[];for(let r=0;r<=o;r++)for(let l=0;l<=e;l++){n.push(...t(l/e,r/o));let s=n.length/3-1;l&&r&&a.push(s-e-2,s-1,s,s,s-e-1,s-e-2)}let i=new nt;return i.setAttribute("position",new _(n,3)),i.setIndex(a),i.computeVertexNormals(),i}function ya(t=!1){let e=[],o=0,n=0;function a(r,l,s=.92,f=.015,c=null,p=1.17,h=12,u=6){e.push({points:r,base:l,root:s,tip:f,color:c,w:p,res:h,rad:u}),o+=(h+1)*u,n+=h*u*6}function i(r){let l=new nt,s=(B,V,D=Float32Array,Q=!1)=>{let G=new D(o*V);return l.setAttribute(B,new qt(G,V,Q)),G},f=s("position",3),c=s("normal",3),p=s("color",3),h=s("fibre",4),u=s("wisp",3),d=t&&s("skinIndex",4,Uint16Array),m=t&&s("skinWeight",4),g=!t&&s("brush",4,Int16Array,!0),x=o>65535?new Uint32Array(n):new Uint16Array(n);l.setIndex(new qt(x,1));let b=l.sheets=[],v=32767/.002,y=new Tt,w=0,T=0,k=0,z=[],C=[],P=[],S=[];for(let{points:B,base:V,root:D,tip:Q,color:G,w:R,res:U,rad:X}of e){let H=gr(B),Y=H.computeFrenetFrames(U,!1),ft=H.getLength();b.push({vertex:w,offset:T,n:X,m:U,wrap:!0,radius:V}),k++,y.set(G||Fi[Math.floor(O(k*18)*Fi.length)]);let it=O(k*74.31),ht=Math.sqrt(R);for(let tt=0;tt<X;tt++){let xt=tt*2*Math.PI/X;z[tt]=Math.cos(xt),C[tt]=Math.sin(xt);let ne=z[tt]/R;P[tt]=1/Math.sqrt(ne*ne+C[tt]*C[tt]),S[tt]=.19*O(k*34+tt)}for(let tt=0;tt<=U;tt++){let xt=tt/U,ne=V*(D+(.99-D)*Math.sin(Math.PI*xt))*(1-(1-Q)*xt**2.62),ct=H.getPointAt(xt),Vt=Y.normals[tt],Ut=Y.binormals[tt],$e=Y.tangents[tt],Et=t?wi(xt*ft):null;for(let wt=0;wt<X;wt++,w++){let Qt=3*w,Kt=4*w,V0=z[wt],Me=C[wt],I=V0/R,E=V0*ne*R,K=Me*ne;f[Qt]=ct.x+Vt.x*E+Ut.x*K,f[Qt+1]=ct.y+Vt.y*E+Ut.y*K,f[Qt+2]=ct.z+Vt.z*E+Ut.z*K,c[Qt]=(Vt.x*I+Ut.x*Me)*P[wt],c[Qt+1]=(Vt.y*I+Ut.y*Me)*P[wt],c[Qt+2]=(Vt.z*I+Ut.z*Me)*P[wt],h[Kt]=$e.x,h[Kt+1]=$e.y,h[Kt+2]=$e.z,h[Kt+3]=it,u[Qt]=V0,u[Qt+1]=Me,u[Qt+2]=xt,t?(d[Kt]=Et[0],d[Kt+1]=Et[1],m[Kt]=1-Et[2],m[Kt+1]=Et[2]):(g[Kt]=Math.round((Vt.x*E+Ut.x*K)*v),g[Kt+1]=Math.round((Vt.y*E+Ut.y*K)*v),g[Kt+2]=Math.round((Vt.z*E+Ut.z*K)*v),g[Kt+3]=Math.round(ne*ht*v));let gt=.61+.34*xt+S[wt];if(p[Qt]=y.r*gt,p[Qt+1]=y.g*gt,p[Qt+2]=y.b*gt,tt){let Gt=wt+1===X?w+1-X:w+1;x[T++]=w-X,x[T++]=Gt-X,x[T++]=Gt,x[T++]=Gt,x[T++]=w,x[T++]=w-X}}}}let M=Ti(!t);if(t)return ki(r,l,M);let A=st(r,l,M),L=new le;return A.onBeforeRender=B=>{M.userData.pixels.value=B.getCurrentViewport(L).w},A.userData.keep=!0,A}return{line:a,make:i}}function g2(t){let e=ya(),o=[[1,128,[[2,101,36],[11,101,62],[22,92,79],[36,77,84],[52,61,79],[67,44,62],[74,24,43],[75,2,31],[71,-21,28]]],[1,64,[[0,103,42],[11,95,69],[19,86,81],[28,66,89],[39,49,87],[56,33,72],[65,15,62],[69,-5,59],[67,-30,63]]],[1,23,[[4,99,59],[15,88,79],[19,71,87],[23,56,91],[34,42,89],[49,30,81],[57,16,77]]],[-1,114,[[1,103,32],[12,104,57],[30,96,72],[50,83,71],[63,66,67],[69,39,63],[71,19,60],[69,1,62],[64,-23,67],[68,-39,62]]],[-1,62,[[4,100,58],[17,96,72],[33,84,81],[46,67,82],[53,49,80],[61,28,75],[60,10,78],[56,-6,80],[58,-21,79]]],[-1,17,[[4,95,60],[14,79,83],[20,65,89],[33,50,88],[43,39,85],[50,28,81]]]];for(let[l,s,f]of o)for(let c=0;c<s;c++){let p=Math.floor(c/8),h=O(p*13+s+l)-.5,u=O(c*31.6+s)-.5,d=h+.13*u,m=c%9===0,g=O(c*4.12-l*7.1),x=s>80?1:s>40?.65:.37,b=f.map(([y,w,T],k)=>{let z=k/(f.length-1),C=Math.sin(Math.PI*z),P=.33+.67*C,S=(x*21+3)*d*P,M=u*(m?12:3)*C;return[l*(y+S+M+Math.sin(z*7+p)*z*.9)/1e3,(w+d*12*C+g*7*C-(15*h+u*13)*z**4)/1e3,-(T-5*d+(m?4:1.1)*C+O(c+3)*3+M*.32)/1e3]}),v=(m?91e-6:32e-5*x+64e-6)*(.81+g*.39);e.line(b,v,.55,.009,c%13===0?4337453:null,1.26,22,4)}for(let l of[-1,1])for(let s=0;s<65;s++){let f=O(s*21+l*14),c=O(2+l*81+s)*.014,p=f*.012;e.line([[l*.006,.102,-.036],[l*(.018+c),.103-p*.5,-.064],[l*(.035+c),.096-p,-.065],[l*(.055+c),.078-p,-.061],[l*(.068+c*.6),.062-p,-.047],[l*.079,.023+p,-.017]],17e-5+f*29e-5,.22,.016,null,1.2,16,4)}let n=e.make(t);n.name="Haesol • side fringe";let a=n.material,i=a.onBeforeCompile,r={value:new v0};return a.customProgramCacheKey=()=>"fringe-aa",a.onBeforeCompile=l=>{i(l),l.uniforms.fringe=r,l.vertexShader=`uniform vec2 fringe;
`+l.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float flex=wisp.z*wisp.z;
    transformed.x+=flex*fringe.x;
    transformed.z+=flex*fringe.y;
    `)},(l,s,f,c)=>{n.visible=!c;let p=1-Math.exp(-l*12);r.value.x+=(.014*s-r.value.x)*p,r.value.y+=(.011*f-r.value.y)*p}}function b2(t,e=!1){let o=e?null:g2(t),n=Ro(t),a=ya(),i=ya(!0);if(Ai(n,a),e)for(let f of[-1,1])for(let c=0;c<68;c++){let p=O(c*319+f),h=O(138+c*.442+f),u=c>48,d=f<0?.081:.039,m=u?.009+.018*p:.009*p,g=[[f*(.019+.016*h),.094+h*.003,-.022-.009*p],[f*(.038+.012*h),.086+p*.008,-.061],[f*(.051+.009*h),.066+p*.007,-.078-.003*h],[f*(.06+.006*h+m*.34),.043+p*.005,-.079+.008*h],[f*(.061+.009*h+m*.64),.012-.005*h,-.073+.009*h],[f*(.062+.006*h+m*.67),-.011-d*.28,-.066+.008*h],[f*(.056+.008*h+m),-.008-d*(.79+.27*h),-.064+.016*p]];a.line(g,u?155e-6:44e-5+46e-5*p,.23,.007,c%8===0?4796460:null,1.39,19,4)}a.make(n);let r=Ro(t);r.position.set(0,e?-.012:-.033,.111);let l=48;for(let f=0;f<l+112;f++){let c=f>=l,p=f*2.39995,h=O(f+614),u=O(f*9-12),d=O(f+231),m=c?1.05+.226*h:Math.sqrt((f+1)/l),g=.32*(d-.37),x=.002+.007*h,b=(Math.sin(p)*.5+.5)*.58+.42*u,v=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+u*.03,-.238-d*.079,.213+.031*h,.039,.044]].map(([y,w,T,k,z],C)=>{let P=C/7,S=p+g*C+.23*Math.sin(P*6.4+u),M=Math.cos(S)*m,A=Math.sin(S)*m,L=x*P*Math.sin(11*P+p);return[y+k*M+L,w+z*A*(1-P*P*.9)-b*.013*P*P,T+z*A*P+L*.44]});i.line(v,c?169e-6+u*465e-6:.00624+.0054*u,c?.31:.535,.009,f%19===11?4859940:null,c?1.1:1.358,c?22:32,c?4:7)}if(e){for(let f=0;f<68;f++){let c=O(721+f),p=c-.5,h=O(f*7+231);i.line([[0,0,.011],[.017+p*.063,.042-h*.024,.061],[.068+p*.088,-.023,.136+h*.032],[.089+p*.121,-.111,.225+h*.013],[.034+p*.086,-.232,.204+.071*h],[p*.081,-.316-h*.067,.156+.052*h]],64e-5+h*.00166,.16,.009,f%8?null:5583655,1.32,22,5)}for(let f=0;f<5;f++){let c=st(r,new mo(.022+.001*f,.003,7,27),Zt(f%2?4467497:12871986),.004+f*.001,.002+f*.001,.013+.004*f);c.rotation.y=.16}}let s=i.make(r);$(r,.003,.004,.013,.0248,.0242,.018,4595488);for(let f=0;f<6;f++){let c=st(r,new mo(.0208+4e-4*f,.00269,9,46),Zt(f===1||f===5?12409640:f%2?5384997:7420201),.0011*f,.0015+.00131*f,.002+.0046*f);c.rotation.set(-.193,.164+.091*Math.sin(f*3.23),0),c.scale.y=.963}return lt(r),function(f,c,p,h,u,d,m){let g=-u*.503+Math.sin(p-.96)*.211*h+.031*Math.sin(f*2.31)+.27*d,x=Math.sin(p*2-1)*.185*h-.028*Math.cos(f*2)-.207*h-.289*d;s(c,g,x),o?.(c,g,x,m)}}function v2(t){let e=Ro(t),o=Ns(1253170),n=725536,a=15491102,i=8291476,r=Bt(6094841);function l(d,m,g=1){let x=Math.cos(d),b=Math.sin(d),v=(1.647-.422*x+.218*(1-x*x))*m+.002;return[g*.101*Math.sin(v)*b,.015+.135*g*Math.cos(v),.007-.123*g*Math.sin(v)*x]}let s=(d,m,g,x)=>st(e,Ui((b,v)=>l((.5-b)*Math.PI*2,d+v*(m-d),g),72,21),x);s(.01,1,1,o),s(.953,1.025,1.009,Zt(n));let f=(d,m,g)=>st(e,new xo(gr(d),Math.max(8,d.length),m,6),Zt(g)),c=(d,m,g,x,b)=>f(Array.from({length:49},(v,y)=>l(d+(m-d)*y/48,g,1.012)),x,b);c(-Math.PI,Math.PI,.966,.0022,i),c(2,4.28,.872,.0047,a);for(let d of[-1,1]){let m=[];for(let v=-12;v<=12;v++){let y=v/12;m.push(l((y<0?Math.PI:0)+d*(.271+Math.abs(y)*.06),Math.abs(y)*.678+.057,1.01))}f(m,.002,15628334);let g=d*.091;$(e,g,4e-4,-.003,.017,.058,.048,n);for(let[v,y,w,T]of[[.008,.042,.024,i],[.021,.036,.012,n],[.029,.026,.006,a],[.033,.015,.003,2764868]])st(e,new re(y,y,w,32),Zt(T),d*(.09+v),.003,-.005).rotation.z=1.571;for(let v=0;v<6;v++){let y=v*Math.PI/3;$(e,d*.118,.003+Math.sin(y)*.032,-.005+Math.cos(y)*.032,.002,.002,.002,i)}let x=gr([[g,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),b=new xo(x,15,.0066,6);st(e,b,Zt(n)),j(e,d*.061,-.102,-.029,.014,.024,.024,d>0?a:n,.004),j(e,d*.064,.065,-.082,.021,.008,.009,r,.002).rotation.y=-d*.72}let p=new ut({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:Z});function h(d,m){let g=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(g)*.119*x,.006+Math.cos(g)*.059+.083*m,.002-Math.cos(g)*.149*x]}let u=st(e,Ui(h,42,11),p);u.renderOrder=4,u.userData.keep=!0;for(let d of[0,1])f(Array.from({length:32},(m,g)=>h(g/31,d)),.00166,i);return j(e,0,.054,.124,.077,.031,.017,n,.007),j(e,0,.053,.134,.06,.008,.007,r,.002),lt(e),e}function wa(t,e=!1){let o=Ro(t),n=Wi(o,e),a=b2(t,e),i=v2(t),r=Ro(t),l=Ro(t);for(let c of[-1,1])$(r,c*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),$(r,c*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);zi(t);let s=1381667;$(l,.084,-.018,-.002,.011,.024,.017,s),$(l,.092,-.018,-.002,.004,.016,.011,3622241),st(l,new xo(gr([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),Zt(s)),$(l,.041,-.081,-.102,.011,.0065,.007,s),$(l,.036,-.081,-.108,.003,.002,.002,Bt(7077868));for(let c=0;c<12;c++){let p=c/12*Math.PI*2;$(l,.096,-.018+.012*Math.cos(p),-.002+.008*Math.sin(p),7e-4,.00109,82e-5,527125)}$(l,.096,-.018,-.002,.002,.0078,.0057,1318961),$(l,.0976,-.0145,-.002,.001,.001,.0027,Bt(7077868)),lt(r);let f=st(l,new mo(.0114,.00125,7,32),Zt(11564116),.093,-.018,-.002);f.rotation.y=Math.PI/2,f.scale.y=1.42;for(let c=-2;c<=2;c++){let p=-.101+c*.00175;$(l,.0515-2e-4*c*c,-.081,p,65e-5,.00275-25e-5*c*c,45e-5,461075)}return lt(l),{cap:i,update(c,p,h,u,d,m,g=!0,x=0,b=0,v=0,y=0,w){i.visible=g,n(c,g,x,b,v,y,w),a(c,p,h,u,d,m,g)}}}var Ma=(t,e)=>1-Math.exp(-t*e),y2={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Ei(){let t=0,e,o=0,n=0,a=0,i=0,r=0;return(l,s,f,c=0)=>{let p=f?.jump||y2,h=f?.dodge,u=h?.side||0,d=h?.load||0,m=h?.reach||0,g=h?.plant||0,x=h?.trail||0,b=f?.heading,y=e===void 0?0:Rt(e,b??0);e=b;let w=f?.reset||Math.abs(y)>.81,T=q(Math.abs(s)/2.16,0,1),k=q((Math.abs(s)-1.71)/4.64,0,1),z=w?0:q(y/Math.max(1e-5,l*2.65),-1,1),C=q((s-t)/Math.max(l*18,.001),-1,1),P=Math.abs(s)<Math.abs(t)?Math.abs(C):0;w&&(n=0,a=0,o=0,r=0),t=s,o+=((w?0:C)-o)*Ma(l,17.82),n+=(z-n)*Ma(l,9.32),a+=(z-a)*Ma(l,19.46),r=Math.max(r*Math.exp(-l*7.72),P);let S=Math.abs(n)*(1-T);i+=l*(Math.min(Math.abs(z)+.29,1.17)*1.378),i-=Math.floor(i);let M=(1-c)*(1-p.tuck),A=(.038*r+.025*Math.abs(o)+.019*Math.abs(n)*k+.034*S)*M;return{dodge:h,shift:u*(.052*m-.058*d+.026*x),sink:A+.141*d+.147*m+.166*g+.061*x+.124*p.launch+.194*p.land,pitch:(-.169*o+.024*r)*M-.183*p.launch-.254*p.land-.18*p.tuck-.193*d-.249*m-.189*g,headTurn:-.276*a*M-u*(.371*d+.243*m-.099*g),twist:-.163*n*M+.241*p.tuck*p.lead+u*(.283*d-.412*m+.213*g),roll:-n*(.058+.064*T+.182*k)*M+u*(.092*d-.367*m+.174*g),look:a*M+u*(d+.46*m-.17*g),pivot:S,transfer:i,bank:n*M,spring:.197*p.launch+.71*p.tuck+.292*p.land+.67*m+.42*g,jump:p}}}function Qi(t,e,o){let{jump:n,pivot:a,transfer:i,bank:r}=t,l=(i+(e===1?.5:0))%1,s=a*Math.pow(Math.max(0,Math.sin(2*Math.PI*l)),1.64),f=e===n.lead,c=n.tuck**1.14,p=n.launch,h=n.land,u=q(p+h+c*1.45,0,1),d=o*(1-u)+(f?-.244:.186)*c+e*(.061*p-.056*h)+e*r*a*Math.sin(l*2*Math.PI)*.066,m=(f?.362:.226)*c+s*.089,g=-(f?.23:.809)*c-s*.103;return{z:d,y:m,toe:g,settle:u,contact:!n.air&&s<.001,turn:r*a*(l-.5)*.37}}var bn=t=>t*t*(3-2*t),de=.416,ee=.395;function Oi(t){return .4-.04*q(t-2.5,0,1)-.03*q(t-3.5,0,1)-.087*q((t-4.5)/1.85,0,1)}function Yi(t){let e=q((t-2.36)/3.99,0,1),o=bn(q((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*q(.48+t*.321,.48,1),a=(1-o)*.515+o*Oi(t);return{sprint:e,stride:n,contact:a,run:o,speed:t}}function Ki(t,e,o){let n=t*2-Math.floor(t*2),a=.85+.077*Math.sin(n*Math.PI)**2,i=2.36+3.99*e,r=bn(q((i-2.36)/.14,0,1)),l=Oi(i),s=.847-.057*e,c=(.868-.036*q((i-2.5)/2,0,1)+.005*q((i-4.5)/1.85,0,1)-s)/(1-Math.cos(l*Math.PI*2)),p=s+c*(1-Math.cos((n-l)*Math.PI*2));return .935+o*((1-r)*a+r*p-.935-.017*r*(1-r))}function Zi(t,e,o,n,a,i=0,r=0,l=null){let{stride:s,contact:f,sprint:c}=t,p=(e+(o===1?0:.5))%1,h=s*f*.5,u,d=0,m=0;if(p<f)u=(p/f-.5)*f*s;else{let M=(p-f)/(1-f),A=Math.sin(M*Math.PI),L=Math.min(1.87,(1-f)*s);u=h*(1-2*bn(M))+L*(2*M-1)*M*(M-1);let B=Math.sin(Math.pow(M,.731)*Math.PI);if(d=.102*A+.282*c*B**1.343,t.run>0){let V=q((t.speed-2.5)*.5,0,1),D=.692-.022*V-.019*q((t.speed-4.5)/1.85,0,1),G=p<D?(p-f)/(D-f):(1-p)/(1-D),R=Math.sin(Math.PI*.5*G)**2,X=.17+((92+27*V+12*q((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*R,H=de*de+ee*ee+2*de*ee*Math.cos(X),Y=.173-.025*V,ft=Math.sin(Math.PI*M);u+=t.run*(Y-u)*R*(.87-.75*bn(q((p-D)/.236,0,1)));let it=a-.13-Math.sqrt(Math.max(.018,H-u*u)),ht=bn(q(Math.min(p-f,1-p)/.125,0,1));d+=(Math.max(.086*ft,it)-d)*t.run*ht}m=Math.max(-.438*A-.605*c*B+.201*Math.sin((M-.561)*Math.PI*2)*A,-d*4.24)}u=((u-r*.086)*n+.296*r*o+.081*o*Math.sin(i))/Math.cos(i),m*=n;let g=n*d,x=0,b=0,v=!0;if(l){let M=Qi(l,o,u);u=M.z,g=g*(1-M.settle)+M.y,x=M.toe,b=M.turn,v=M.contact,m=m*(1-M.settle)+x}let y=l?.dodge,w=0;if(l?.ready&&(w+=o*.051*l.ready-.027*l.rest,u+=o*.104*l.ready),y){let M=o===y.side,A=q(y.load+y.reach+y.trail+y.plant,0,1);w=o*(M?.031*y.load+.295*y.reach+.16*y.plant:.127*y.load+.213*y.reach+.11*y.trail),u=u*(1-.88*A)+(M?-.106:.151)*A,g=g*(1-A)+(M?.142*y.reach:.179*y.trail),m=m*(1-A)-(M?.062*y.reach:.351*y.trail),v=g<.007,b=y.side*(M?.226:.487)*A}let T=Math.sqrt(Math.max(.001,(de+ee-.002)**2-u*u)),k=a-.031-.099-g,z=Math.min(T,w?Math.hypot(k,w):k),C=w?Math.atan2(w,k):0,P=Math.acos(q((z*z+u*u-de*de-ee*ee)/(2*de*ee),-1,1)),S=Math.atan2(-u,z)+Math.atan2(ee*Math.sin(P),de+ee*Math.cos(P));return{phase:p,support:p<f&&v,turning:b,spread:C,lateral:w,plantar:g,z:u,y:z,pitch:m,thigh:S,knee:-P,ankle:m+P-S,lift:d}}var w2=new Pt,Xi=new y0,vn=new F;function M2(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let a=0;a<n.count;a++)vn.fromBufferAttribute(n,a).applyMatrix4(o.matrix),vn.y<.046&&e.push(vn.x,vn.y,vn.z)}return new Float32Array(e)}function k2(t,e,o){let{thigh:n,shin:a,foot:i}=o;n.updateMatrix(),a.updateMatrix(),i.updateMatrix();let r=w2.copy(e.matrix).multiply(n.matrix).multiply(a.matrix).multiply(i.matrix).elements,l=o.sole??(o.sole=M2(i)),s=t.u+t.across*r[12]+t.back*r[14],f=t.across*r[0]+t.back*r[2],c=t.across*r[4]+t.back*r[6],p=t.across*r[8]+t.back*r[10],h=t.base+.009+r[13],u=2;for(let d=0;d<l.length;d+=3){let m=l[d],g=l[d+1],x=l[d+2],b=s+f*m+c*g+p*x;u=Math.min(u,h+r[1]*m+r[5]*g+r[9]*x-Wr(b))}return u}function Ji(t,e,o,n,a){let i=Math.sign(-o.back),r=Math.abs(o.back);if(r<.74)return e;let l=a>3.22?2:1,s=2*bo*l/r,f=go[1]-go[0]-13*bo,c=o.u-go[0]-.5*bo+i*.067;for(let u=1;u<3;u++)c-=f*q((o.u-go[u]+1.86)/1.86,0,1);l===2&&(t.contact=Math.min(t.contact,.224));let p=.5*t.contact+i*c/(2*bo*l),h=p-e-Math.round(p-e);return t.stride=s,(e+q(h,-n*2.94,n*2.94)+2)%1}function $i(t,e){let o=Math.min(...go.map(n=>Math.max(n-t.u,0,t.u-n-10*bo)));return q(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function t1(t,e,o,n,a){t.updateMatrix();let i=0;for(let r of e){let{pose:l,thigh:s}=r,c=.004-k2(n,t,r),p=l.support?0:Math.min(1,l.plantar*12),h=Math.max(c,c*(1-p)+p*.084),u=Math.cos(s.rotation.z),d=Math.sqrt(Math.max(.001,(de+ee-.002)**2-l.z**2)),m=l.y-(a.air?Math.max(0,h):h)/u;l.support&&(i=Math.min(i,(d-m)*u)),r.rise=h,r.drop=Math.min(m,l.support?1/0:d)}t.position.y+=i;for(let r of e){let{thigh:l,shin:s,foot:f,pose:c,contact:p}=r,h=q(r.drop+i/Math.cos(l.rotation.z),.01,de+ee-.002),u=Math.acos(q((h*h+c.z**2-de**2-ee**2)/(2*de*ee),-1,1));Xi.copy(l.quaternion).multiply(s.quaternion).multiply(f.quaternion),l.rotation.x=Math.atan2(-c.z,h)+Math.atan2(ee*Math.sin(u),de+ee*Math.cos(u)),s.rotation.x=-u,f.quaternion.copy(l.quaternion).multiply(s.quaternion).invert().multiply(Xi),c.y=h,c.thigh=l.rotation.x,c.knee=-u,p.position.y+=r.rise}o.position.y=.032+Wr(n.u)-n.base}function e1(t){let e=Dt((t-2.87)/1.68),o=Dt((t-3.16)/.65),n=Dt((t-5.2)/1.56),a=Dt((t-.04)/1.24)*(1-n);return{ease:e,end:n,active:a,pitch:-.104+.167*e-.055*Math.sin(3.32*t)*o-.132*n,yaw:.205-.283*e+.222*n,lean:-.045-.072*a+.041*o}}var T2=new F(0,-1,0),$0=new F,to=new F,br=new F,ka=new F,yn=new F,wn=new F,vr=new F,z2=new Pt,Ta=new y0,za=new y0,S2=new y0().setFromEuler(new Hn(-2.49,.37,.02));function o1({shoulder:t,elbow:e,hand:o},n,a,i=1){let r=4*i*(1-i);$0.set((a?.1245:.098)+.05625,(a?.003:-.018)-.10235,(a?-.005:-.002)-.09312),$0.applyQuaternion(n.quaternion).add(n.position),$0.lerp(to.set(.183,-.094,-.094),1-i),$0.x+=(.022+.096*i*i)*r,$0.z-=.131*r,za.copy(n.quaternion).multiply(S2);let l=e.position.length(),s=o.position.length();to.subVectors($0,t.position);let f=Math.min(l+s-.001,Math.max(Math.abs(l-s)+.001,to.length()));to.normalize();let c=(l*l-s*s+f*f)/(2*f);br.set(.196,-1,.396-1.111*i),br.addScaledVector(to,-br.dot(to)).normalize(),ka.copy(t.position).addScaledVector(to,c).addScaledVector(br,Math.sqrt(Math.max(0,l*l-c*c))),t.quaternion.setFromUnitVectors(T2,wn.subVectors(ka,t.position).normalize()),yn.set(1,0,0).applyQuaternion(za),yn.lerp(vr.set(1,0,0),1-i),wn.subVectors(ka,$0).normalize(),vr.crossVectors(yn,wn).normalize(),yn.crossVectors(wn,vr),Ta.setFromRotationMatrix(z2.makeBasis(yn,wn,vr)),e.quaternion.copy(t.quaternion).invert().multiply(Ta),o.quaternion.identity().slerp(Ta.invert().multiply(za),i**6),o.userData.grip(.236+.222*i,.21+.203*i,.097*i)}var Sa=new WeakMap;function A2(t){if(!t.sheets?.length||!t.index)return t;if(Sa.has(t))return Sa.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,a=0;function i(s){s>n&&(o.set(e.subarray(n,s),a),a+=s-n),n=s}for(let{vertex:s,offset:f,n:c,m:p,reverse:h,wrap:u,chin:d,radius:m}of t.sheets){if(i(f),u&&m<34e-5&&s%5!==0){n=f+c*p*6;continue}let g=c+(u?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),b=u?Math.min(c,Math.max(4,Math.ceil(c*.55))):x(c),v=u&&m<.001?Math.max(4,Math.ceil(p/3)):x(p),y=0;for(let w=1;w<=p;w++){let T=d?.[w];if(w<p&&!(T>=930&&T<=951)&&Math.floor((w+.5)*v/p)===Math.floor((w-.5)*v/p))continue;let k=0;for(let z=1;z<=b;z++){let C=u&&z===b?0:Math.round(z*c/b),P=s+y*g+k,S=s+y*g+C,M=s+w*g+k,A=s+w*g+C;o[a++]=P,o[a++]=h?M:S,o[a++]=A,o[a++]=A,o[a++]=h?S:M,o[a++]=P,k=C}y=w}n=f+c*p*6}if(i(e.length),a>=e.length)return t;let r=new nt,l=o.slice(0,a);if(r.name=t.name,t.morphAttributes.position){let c=function(p){let{array:h,itemSize:u,normalized:d}=p,m=new h.constructor(f.length*u);for(let g=0;g<f.length;g++)for(let x=0;x<u;x++)m[g*u+x]=h[f[g]*u+x];return new qt(m,u,d)},s=new Uint32Array(t.attributes.position.count),f=[];for(let p=0;p<a;p++){let h=l[p];s[h]||(s[h]=f.push(h)),l[p]=s[h]-1}for(let[p,h]of Object.entries(t.attributes))r.setAttribute(p,c(h));r.morphTargetsRelative=t.morphTargetsRelative;for(let[p,h]of Object.entries(t.morphAttributes))r.morphAttributes[p]=h.map(c)}else for(let[s,f]of Object.entries(t.attributes))r.setAttribute(s,f);return r.setIndex(new qt(l,1)),Sa.set(t,r),r}function n1(t){let e=!1,o;return(n,a,i)=>{if(!t.visible)return;let r=n.matrixWorldInverse.elements,l=t.position,s=-(l.x*r[2]+(l.y+1.59)*r[6]+l.z*r[10]+r[14]),f=.12*a*n.projectionMatrix.elements[5]/Math.max(.001,s),c=i??f<(e?97:78);if(c!==e){o||(o=[],t.traverse(p=>{if(!p.isMesh||!p.geometry.sheets)return;let h=p.geometry,u=A2(h);h!==u&&o.push({obj:p,full:h,far:u})}));for(let{obj:p,full:h,far:u}of o)p.geometry=c?u:h;e=c}}}var Ho=t=>Math.max(0,Math.min(1,t)),P2=t=>{let e=Ho(t);return e*e*(3-2*e)},Mn=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function r1(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,a)=>{if(!e)return t;let i=Ho((Math.abs(o)-2.35)*.25),r=a?.load||0,l=a?.reach||0,s=a?.plant||0,f=Ho(n.launch+(n.air?1:0)+.8*n.land+r+l+.79*s),c=Ho(.78*n.launch+.44*n.tuck+.78*n.land+.74*r+.36*l+.42*s),p=P2((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*p:0)+3.56*n.land-.91*r+.86*l+3.94*s,u=Math.max(.42*i,f),d=Ho(.28*i+c),m=Ho(.13*n.launch+.59*n.land+.18*l+.41*s),g=Math.max(i,.76*f);return t.attention=Mn(t.attention,u,u>t.attention?39:9,e),t.vertical=Mn(t.vertical,h,f>.2?29:12,e),t.brow=Mn(t.brow,d,d>t.brow?24:8.5,e),t.exhale=Mn(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=Mn(t.heat,g,g>t.heat?1.64:.48,e),t}}function C2(t=!1,e=!1){let o=new J,n=Jt(o,0,.935),a=Jt(n),i=Jt(a,0,.644,-.014),r=wa(i,t),l=t?yi(a,n):di(a,n),s=Wt(96,96,S=>{let M=S.createRadialGradient(48,48,6,48,48,48);M.addColorStop(0,"#030511c0"),M.addColorStop(1,"#03041100"),S.fillStyle=M,S.fillRect(0,0,96,96)}),f=new ot({map:s,depthWrite:!1,transparent:!0}),c=new y0,p=new Hn(0,0,0,"YXZ"),h=st(o,new pt(1.04,1.05),f,0,.035,0);h.rotation.x=-Math.PI/2;for(let S of l)S.contact=st(o,new pt(.285,.456),f,0,.034,0),S.contact.rotation.x=-Math.PI/2;let u=Ei(),d=r1(),m,g,x,b=n1(o),v=t||e?"original":"loading";if(v==="loading"){let S=[];n.traverse(M=>{if(!(!M.isMesh||M.name==="Haesol • throat")){for(let A=M;A;A=A.parent)if(A===i)return;S.push(M)}}),import("./field-unit-XI36FZDV.js").then(M=>M.fieldUnit(o,n,a,l,S)).then(M=>{g=M,v="ready"}).catch(M=>{v="fallback",console.warn("Haesol • field uniform",M)})}let y=0,w=0,T=0,k=0,z=0,C=0,P=0;return{root:o,classic:e,get uniform(){return v},street(S,M,A){x?.listen&&g.pose(x),b(S,M,A)},gesture(){x&&(x.listen=1)},listen:(S,M)=>o1(l[1],i,S,M),climb:t,head:i,body:a,hips:n,sides:l,get stride(){return{cycle:y,speed:z,motion:T,air:!!m?.jump.air,bank:m?.bank,dodge:m?.dodge,pivot:m?.pivot,land:m?.jump.land}},update(S,M,A=0,L=!0,B=0,V=0,D=0,Q=0,G=null){a.position.set(0,0,0),C+=(q(B,-1,1)-C)*(1-Math.exp(-S*7.84));let R=G?.fixation;R?P=R.look:P+=(q(V,-1,1)-P)*(1-Math.exp(-S*14)),w+=S;let U=q(Math.abs(M)/1.52,0,1);T+=(U-T)*(1-Math.exp(-S*19)),Math.abs(M)>.1&&(z+=(Math.abs(M)-z)*(1-Math.exp(-S*15)));let X=q(A/.83,0,1);k=A?X*X*(3-2*X):k*Math.exp(-S*9);let H=m=u(S,M,G,k),Y=H.jump,ft=Yi(z),it=ft.sprint;y=(y+1+S*M/ft.stride*(1-Y.tuck))%1;let ht=G?.stair;ht&&Math.abs(M)>.21&&!Y.air&&!H.dodge&&(y=Ji(ft,y,ht,S,z));let tt=y*2*Math.PI,xt=T*Math.sin(tt),ne=T*Math.cos(tt),ct=T*(1-k)*(1-.5*Y.tuck),Vt=t&&!H.dodge&&!Y.air?(1-T)**3*(1-k)**3*(1-Y.land)*(1-Y.launch):0,Ut=Vt*(.86+.14*Math.sin(w*1.36));H.ready=Vt,H.rest=Ut;let $e=Ki(y,it,ct)-.346*k-H.sink-.016*Vt-(ht?$i(ht,ct):0);n.position.set(.016*xt+.024*H.bank+H.shift+.027*Ut,$e+Y.height,.076*k+.048*Y.land+.034*Y.launch),h.scale.setScalar(1+.41*Y.height),n.rotation.y=(.104+.083*it)*ne,a.rotation.set(-.094*ct-.145*it*ct-.566*k+.009*Math.sin(w*2.96)+H.pitch,-(.221+it*.164)*ne-.117*k+H.twist-.124*Vt,.04*xt-.027*k+H.roll+.036*Ut),i.rotation.set(.079*ct+.097*it*ct+.149*k+.014*Math.cos(w*3.03)-H.pitch*.61,.111*ne+.058*Math.sin(w*1.334)+H.headTurn+.108*Vt,-.019*xt-H.roll*.55-.083*Ut);let Et=G?.voice;Et&&(i.rotation.x+=Et.pitch||0,i.rotation.y+=Et.turn||0,i.rotation.z+=Et.lean||0),R&&(i.rotation.x+=R.pitch,i.rotation.y+=R.yaw-.047*Math.sin(w*1.334),i.rotation.z+=R.roll),l.throat(i);let wt=d(S,M,Y,H.dodge),Qt=R?{...wt,beacon:R,vertical:wt.vertical+R.down,attention:Math.max(wt.attention,R.interest)}:wt,Kt=(.11+.38*wt.heat)*Math.max(0,.34+.66*Math.sin(2.96*w+.16)),V0=C-(1-Math.abs(C))*wt.brow;r.update(w,S,tt,ct,i.rotation.y,k,L,V0,q(P+.84*H.look,-1,1),Et?Et.drive*Et.jaw+(1-Et.drive)*Math.max(Kt*(1-.54*wt.brow),wt.exhale):Math.max(Kt*(1-.54*wt.brow),D,wt.exhale),Q,Et?{...wt,vertical:wt.vertical+(Et.down||0),round:Et.round,spread:Et.spread}:Qt);for(let Me of l){let{s:I,thigh:E,shin:K,foot:gt,shoulder:Gt,elbow:W,hand:ke,contact:G0}=Me,At=Zi(ft,y,I,ct,$e,n.rotation.y,k,H);Me.pose=At,H.dodge||Vt>.001||G?.stair?E.rotation.set(At.thigh,0,At.spread,"ZXY"):E.rotation.set(At.thigh,0,I*(.094*ct*At.lift+.161*k),"XYZ"),K.rotation.x=At.knee,p.set(At.pitch,.053*I+At.turning-I*.126*Vt,-.038*I*k,"YXZ"),c.setFromEuler(p),gt.quaternion.copy(n.quaternion).multiply(E.quaternion).multiply(K.quaternion).invert().multiply(c);let He=I===-1?k:0,Ie=H.dodge,qn=Ie?I*Ie.side*(.431*Ie.load-.839*Ie.reach+.61*Ie.plant):0,jn=Math.cos(At.phase*2*Math.PI-Math.PI*ft.contact+.531)*ct,Gr=Math.sin(At.phase*2*Math.PI-Math.PI*ft.contact)*ct;Gt.rotation.set((.463+.427*it)*Gr-.086-.226*ct-.131*it*ct+k*.362+He*.67-I*Y.lead*Y.tuck*.673-.481*Y.launch+.119*Y.land+qn+(I===1?-.19:.089)*Ut,-.076*I*ct,I*(.137+.05*ct+.095*it*ct-.319*He+H.spring*.62+.125*Math.abs(H.bank))),W.rotation.set(.198+(I===1?.436:.103)*Ut+ct*(.356+.799*it+.107*jn)+He*.653+.295*Y.launch+(Ie?.reach||0)*.739-.22*Y.tuck*ct,I*.122*ct,0),ke.rotation.set(-.071+.182*He,-I*(.044+.787*He),.027*I);let Nt=.24+.296*ct*it+.044*ct*(1+I*Math.sin(tt))+.113*Y.tuck+.024*Math.sin(w*1.79);ke.userData.grip(Nt*(1-.968*He)),G0.visible=!Y.air&&At.plantar<.18,G0.position.set(I*.091+n.position.x+At.lateral,.032,At.z-.052),G0.scale.setScalar(1-.61*At.plantar)}G?.stair?t1(n,l,h,G.stair,Y):h.position.y=.035;for(let{kneeGuide:Me,shin:I}of l)Me.rotation.x=I.rotation.x*.5;l.tick?.(S,w,tt,ct,H.bank,Y.land),g&&(x={t:w,v:M,cycle:y,motion:T,crouch:k,weight:H},g.pose(x))}}}var C0=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),wr=(t,e)=>{t.place(e.z,e.x-dt(e.z),e.a),t.s[0]=e.x},I2=t=>t.leg?"219번 정류장":"달빛 사진관";var eo=t=>t>0?"우회전":"좌회전";function Aa(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...Nr,a:.04,v:0,pose:"sit"},next:te[0].required[0]};let e=t.rescue;t.charge=60,wr(t,te[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function B2(t,e){let o=t.rescue,n=te[o.leg].sample(e);wr(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=te[o.leg].required[o.index]}function Mr(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,ve(e)){let o=te[e.leg].required[e.index-1];B2(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],wr(t,te[0].end),o?(a1(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,Nr)}}function a1(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,a=t.z-Math.sin(o)*1.75;To(n,a,.42)&&(n=t.x+Math.cos(o)*1.75,a=t.z+Math.sin(o)*1.75),t.s.set([n,a,C0({x:n,z:a},Te[0]),0,0]),t.resetCamera=!0,Or(t),t.effect("door")}function yr(t,e,o,n){let a=Math.min(n,Math.hypot(e-t.x,o-t.z)/et),i=Math.atan2(e-t.x,t.z-o);t.a+=q(Rt(t.a,i),-et*10,et*10);let r=t.x+Math.sin(i)*a*et,l=t.z-Math.cos(i)*a*et,s=t.x,f=t.z;To(r,l,.205)?To(r,t.z,.205)?To(t.x,l,.205)||(t.z=l):t.x=r:(t.x=r,t.z=l),t.v=Math.hypot(t.x-s,t.z-f)/et}function s1(t,e){let o=Math.ceil(zt(t,e)/.157);for(let n=1;n<o;n++){let a=n/o;if(To(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a,.21))return!1}return!0}function L2(t,e){let o=t.at(-1);if(o&&zt(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let a=t.at(-2);if(zt(a,e)<4.6&&s1(a,n)){t[t.length-1]=n;return}}t.push(n)}function i1(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(ve(e)){t.speed<6&&e.manual?(Mr(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){a1(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&zt(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=C0(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(zt(t,t.car)<4.8&&zt(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,Or(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=te[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=kr(t);n&&(e.footAssist=!0,t.s[2]=C0(t,n),t.resetCamera=!0)}function kr(t){let e=t.rescue;if(e.phase==="reunion")return null;if(ve(e)){let o=te[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?Te[e.trail]:t.car:t:t.walk?e.trail<Te.length-1?Te[e.trail]:e.dog:Te[0]}function _o(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":ve(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?zt(t,t.car)<4.8&&zt(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":zt(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function q2(t,e){let o=t.rescue,n=kr(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=q(Rt(t.a,C0(t,n)),-et*4.5,et*4.5),n===t.car&&zt(t,t.car)<3.33||n===o.dog&&zt(t,o.dog)<1.88)?{...e,gas:0}:e)}function j2(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=zt(o,t);if(o.v=0,e.phase==="trail")e.trail<Te.length-1&&zt(t,Te[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-et),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",yr(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=Rt(o.a,C0(o,t))*et*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=et,o.a+=Rt(o.a,C0(o,t))*et*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&yr(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=C0(t,Te[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&zt(t,Te[e.trail])<1.23&&e.trail--;let a=e.breadcrumbs;if(L2(a,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";a.length>1&&zt(o,a[0])<.58&&(zt(o,a[0])<.055||s1(o,a[1]));)a.shift();let i=a[0]||t;yr(o,i.x,i.z,e.called?6.25:q(n*2.4,2,4.88))}else o.pose="sit",o.a+=Rt(o.a,C0(o,t))*et*4.3;e.waited&&e.called&&n>3&&zt(o,a[0]||o)>.7&&o.v<.1&&e.returns++}}function c1(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!ve(o))return q2(t,e);let n=te[o.leg],a=n.required[o.index],i=n.nearest(t,o.u),r=a?a.enter-o.u:1/0,l=e.gas||0,s=e.turn||0,f=zt(t,i),c=s!==0&&o.lastTap!==s;if(s?o.holding+=et:o.holding=0,o.lastTap=s,D2(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(f<1.65&&!s&&t.steeringAssist&&l>=0&&Math.abs(Rt(t.a,i.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;c&&a&&!o.locked&&r<=55?s===a.direction?(o.locked=!0,o.precision=r>6&&r<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+eo(a.direction)),t.effect("miss")):c&&r>55&&a&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let p=t.s[3];e.brake&&a&&r<40&&r>=-1&&(o.braked=!0);let h=n.length-o.u,u=o.leg&&o.index===n.required.length,d=u?43:23;if(a){let w=o.locked?Math.max(4.25,Math.min(7.65,(a.exit-a.enter)*.53)):0;r>0?d=Math.min(d,Math.sqrt(w**2+19*Math.max(r-(o.locked?0:1.5),0))):d=Math.min(d,w),!o.locked&&r<2.25&&p<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify(eo(a.direction)+" 방향을 짧게 누르세요"))}h<94&&(d=Math.min(d,Math.sqrt(Math.max(0,h)*20)+.21)),(!u||h<95)&&(p>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),g=(i.x-t.x)*Math.cos(i.a)+(i.z-t.z)*Math.sin(i.a),x=q(g*.49,-.4,.4),b=Rt(t.a,m.a+x),v=Math.min(2.68,Math.max(0,t.s[3])*.52),y=q(b*10.2,-v,v);return t.s[2]+=y*et,t.s[4]=0,t.lane=null,o.visualTurn=q(y/1.58,-1,1),o.leg&&e.boost&&u&&t.charge>=40&&h>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:l,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&u&&h>112}}function D2(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function l1(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=et;let r=e.dog;zt(r,Ht)>1.05?yr(r,Ht.x,Ht.z,Math.min(4.6,e.reunion*4.55)):(r.v=0,r.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!ve(e)){j2(t);return}let o=te[e.leg],n=o.required[e.index],a=o.nearest(t,e.u);if(zt(t,a)>6.5){e.offTime+=et,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=a.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let r=e.braked&&e.entrySpeed<31,l=(e.precision&&e.locked||r||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,l&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,tn(t,l?12:6),t.signal(l?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}zt(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,wr(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function f1(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(ve(e)){let n=te[e.leg].required[e.index],a=n?.from||te[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+a,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let i=n.enter-e.u,r=e.locked?eo(n.direction)+" 준비 완료":i<=55?eo(n.direction)+"  ·  "+n.name:I2(e)+"으로",l=e.manual?"직접 조향":e.locked?"가속을 유지하세요":i<=55?i>6&&i<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(i)+"m 앞 "+eo(n.direction);return["마지막 승객  ·  "+a,r,l]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":zt(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":_o(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+zt(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function p1(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function u1(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>te[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;Aa(t);let o=t.rescue,n=a=>Number.isFinite(a)?q(Math.floor(a),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=q(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,Mr(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var V2=2298395;function m1(t){let e=Wt(96,96,n=>{let a=n.createRadialGradient(48,48,7,48,48,48);a.addColorStop(0,"#000412cc"),a.addColorStop(1,"#00041200"),n.fillStyle=a,n.fillRect(0,0,96,96)}),o=new N(new pt(t,t),new ot({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function De(t,e=0,o=0,n=0){let a=new J;return a.position.set(e,o,n),t.add(a),a}function G2(){let t=new J,e=De(t,0,.878),o=De(e),n=De(o,0,.703,-.035),a=3821676,i=3612970,r=16759586,l=15116163,s=1910850,f=[],c=[];for(let x of[-1,1]){let b=De(e,x*.095),v=De(b,0,-.413),y=De(v,0,-.39);bt(b,[0,.04,0],[0,-.41,0],.104,s),$(v,0,0,0,.099,.104,.103,s),bt(v,[0,0,0],[0,-.361,0],.086,s),j(y,0,.022,-.052,.177,.135,.311,i,.046),j(y,0,-.048,-.052,.182,.044,.327,1445401,.015),j(y,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[b,v,y])lt(w);f.push({thigh:b,knee:v,foot:y,s:x})}st(o,new re(.198,.274,.669,18),Zt(a),0,.173).scale.z=.705,$(o,0,.469,0,.245,.146,.163,a);for(let x=0;x<4;x++)$(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])bt(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,s);$(n,0,.001,-.007,.157,.19,.16,l),$(n,0,.056,.057,.169,.167,.165,i),$(n,0,.023,.179,.114,.124,.135,i),$(n,-.046,.109,-.085,.137,.059,.086,i).rotation.z=.32,$(n,.097,.093,-.066,.083,.053,.086,i).rotation.z=-.7,$(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let b=De(n,x*.058,.011,-.157);c.push(b),$(b,0,0,0,.017,.023,.011,V2),$(b,-.004,.008,-.009,.005,.005,.004,16777201),$(n,x*.059,.049,-.146,.032,.008,.009,i).rotation.z=-x*.146,$(n,x*.092,-.029,-.135,.03,.013,.008,15371383),$(n,x*.143,.038,-.017,.042,.103,.088,i),$(n,x*.153,-.028,.014,.032,.046,.027,l),$(n,x*.166,-.054,.013,.011,.014,.011,r),bt(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),lt(b)}$(o,0,.552,-.03,.213,.076,.184,r),bt(o,[0,.522,-.159],[.106,.198,-.201],.049,r);for(let x=-1;x<=1;x++)bt(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let p=De(o,.203,.469),h=De(p,0,-.29);$(p,0,0,0,.103,.112,.109,a),bt(p,[0,0,0],[0,-.29,0],.085,a),$(h,0,0,0,.083,.091,.088,a),bt(h,[0,.005,0],[0,-.237,0],.074,a),bt(h,[0,-.176,0],[0,-.224,0],.079,2108486),$(h,0,-.278,0,.052,.084,.076,l),$(h,-.038,-.266,-.031,.037,.043,.037,l);for(let x=-1;x<=2;x++)$(h,0,-.341,x*.026-.014,.031,.065,.014,l);bt(o,[-.204,.483,0],[-.269,.256,-.027],.081,a),bt(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,a),$(o,-.263,.331,-.253,.067,.085,.062,l);let u=De(o,-.263,.331,-.253);bt(u,[0,-.17,0],[0,1.105,0],.013,i),$(u,0,-.162,0,.022,.053,.023,12683313);let d=De(u,0,.739,0),m=[r,16766788].map(x=>new ut({color:x,side:Z}));for(let x=0;x<10;x++){let b=[];for(let w=0;w<4;w++){let T=w*.242,k=.315-w*w*.035;for(let z=0;z<=4;z++){let C=(x+z/4)*Math.PI/5;b.push(Math.cos(C)*T,k+Math.sin(z*Math.PI*.25)*.015*w,Math.sin(C)*T)}}let v=new nt;v.setAttribute("position",new _(b,3));let y=[];for(let w=0;w<3;w++)for(let T=0;T<4;T++){let k=w*5+T;y.push(k,k+1,k+5,k+1,k+6,k+5)}v.setIndex(y),v.computeVertexNormals(),st(d,v,m[x%2]),bt(d,[0,.303,0],b.slice(45,48),.006,4336934)}let g=m1(1.44);g.position.y=.015,t.add(g);for(let x of[d,u,o,p,h,n])lt(x);return t.userData.greet=(x,b,v)=>{let y=Math.hypot(x.x-Ht.x,x.z-Ht.z),w=q((4.4-y)/3.36,0,1),T=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-Ht.x,Ht.z-x.z),e.position.y=.875-.372*T,o.rotation.x=-.075-.48*T+.013*Math.sin(b*3),n.rotation.x=-.15-.15*T+.056*Math.sin(b*4.1),n.rotation.z=.106*T;for(let k of c)k.scale.y=Math.max(.09,Math.min(1,Math.abs(b%2.4-.67)*11.2));p.rotation.x=.21+1.163*T+.068*T*Math.sin(v*7.6),p.rotation.z=.166-.451*T,h.rotation.x=.791-.448*T+.09*T*Math.sin(v*7.6),u.rotation.x=-o.rotation.x+.086,u.rotation.z=.092+.126*T+.029*Math.sin(v*1.79);for(let{thigh:k,knee:z,foot:C,s:P}of f){let S=P*.344*T+.048*P,M=e.position.y-.075,A=Math.acos(q((M*M+S*S-.413**2-.39**2)/(2*.413*.39),-1,1));k.rotation.x=Math.atan2(-S,M)+Math.atan2(.39*Math.sin(A),.413+.39*Math.cos(A)),z.rotation.x=-A,C.rotation.x=A-k.rotation.x}},t.position.set(Ht.x,.175,Ht.z),t.rotation.y=-Ht.a,t}var p0,I0,h1,d1,x1=()=>h1??(h1=import("./puppy-BZZUBLRT.js").then(t=>p0=t.puppy()).catch(t=>{throw h1=null,t})),g1=()=>d1??(d1=import("./yellow-coat-MPSZVCOM.js").then(t=>t.guardian()).then(t=>I0=t).catch(t=>{throw d1=null,t}));function kn(t,e){e.parent!==t&&t.add(e),e.visible=!0}async function b1(t){let e=t==="reunion",[o,n]=await Promise.all([x1(),e?g1():null]),a=new J,i=0,r=0;return{root:a,get drop(){return r*.45},attach(){kn(a,o.root),o.root.position.set(e?-.46:0,0,e?.32:0),o.root.rotation.y=e?-1.12:Math.PI,e&&(kn(a,n.root),n.root.position.set(.41,0,-.15),n.root.rotation.y=-.87)},pose(l,s,f,c){i+=s;let p=l==="walk";n&&(r+=(Number(p)-r)*(c?1:1-Math.exp(-s*4)),n.pose(i,r),o.root.rotation.y=-1.07),o.pose(e?"sit":l,s,!e&&p?1.41:0,c,0,!0,!0,e?.34:0)}}}function v1(t){let e,o,n=m1(1.1);t.add(n),n.visible=!1;function a(){x1().catch(()=>{}),g1().catch(()=>{})}a();function i(r,l,s){let f=r.stage===6?r.rescue:null,c=f?.dog,p=!!f&&r.z<150&&Math.abs(r.x-Ht.x)<100&&f.leg===1,h=!!c&&!f.carried&&(r.walk||f.phase==="reunion"||f.phase==="trail");if(p0&&(p0.root.visible=!1),I0&&(I0.root.visible=!1),e&&(e.visible=!1),n.visible=!1,p){let g=f.carried?r:c;if(I0){kn(t,I0.root),I0.root.position.set(Ht.x,.175,Ht.z),I0.root.rotation.y=Math.atan2(g.x-Ht.x,g.z-Ht.z);let x=q((4.1-Math.hypot(g.x-Ht.x,g.z-Ht.z))/3,0,1);I0.pose(l,x*x*(3-2*x)),n.position.set(Ht.x,.188,Ht.z),n.visible=!0}else e??(e=G2()),kn(t,e),e.userData.greet(g,l,f.reunion||0)}if(!h||!p0){o=null;return}let u=o!==f||p0.root.parent!==t;o=f,kn(t,p0.root);let d=Math.abs(c.x-dt(c.z)),m=f.phase==="reunion"?q((d-15.95)/.48,0,1):0;p0.root.position.set(c.x,.038+.14*m,c.z),p0.root.rotation.y=-c.a,p0.pose(f.phase==="comfort"&&c.v<.05&&c.pose!=="sit"?"greet":c.pose,s,c.v,u,q(f.hide*3,0,1),f.buddy,Math.hypot(r.x-c.x,r.z-c.z)<10,f.greeted?.32:f.phase==="trail"&&r.walk?.1:0)}return i}var u0=[...Ys,{id:"bori",rescue:!0,name:"보리",place:"달빛 사진관",line:"빗속에서 작은 발자국이 끊겼다. 손을 내밀자 노란 목줄에 달린 이름표가 살짝 흔들렸다."},{id:"reunion",rescue:!0,name:"노란 우산",place:"역삼역 정류장",line:"“보리야, 집에 가자.” 낯익은 목소리가 들리자 보리의 꼬리가 더 빠르게 흔들렸다."}],vt=t=>document.getElementById(t);function R2(){let t=new fo,e=new Wn(27,1,.03,40),o={value:new v0},n=new N(new pt(2,2),new It({depthTest:!1,depthWrite:!1,uniforms:{center:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      uniform vec2 center;
      void main(){
        vec2 p=(gl_FragCoord.xy-center.xy)/max(100.,center.y);
        vec3 c=mix(vec3(.028,.054,.097),vec3(.17,.34,.4),exp(-dot(p,p)*1.45));
        c+=vec3(.14,.076,.08)*exp(-dot(p-vec2(.48,.2),p-vec2(.48,.2))*3.);
        c+=vec3(.09,.14,.15)*(1.-smoothstep(.0,.013,abs(length(p)-.70)))*.34;
        c+=.016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(c,1.);
      }`}));n.frustumCulled=!1,n.renderOrder=-1;let a=new Xo(16772832,2.18);a.position.set(-3,4,4);let i=new Xo(11004671,3.2);i.position.set(2,3,-3);let r=new N(new pt(1.4,.8),new It({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.02,.04,.07,.68*exp(-20.*dot(p,p)));}"}));return r.rotation.x=-Math.PI/2,t.add(n,r,a,i,new Dn(15857663,12959176,1.68)),{scene:t,camera:e,center:o}}function H2(t,e,o){let n=vt("castSheet"),a=vt("castFrame"),{scene:i,camera:r,center:l}=R2(),s=0,f=!1,c=!1,p=0,h,u,d=0;function m(){n.classList.toggle("closeup",f),vt("castZoom").setAttribute("aria-pressed",String(f)),vt("castFull").setAttribute("aria-pressed",String(!f)),vt("castWalk").setAttribute("aria-pressed",String(c)),vt("castWalk").textContent=u0[s].id==="reunion"?c?"기다리기":"반기기":c?"멈추기":"걷기"}function g(b){let v=++d;s=(b+u0.length)%u0.length;let y=u0[s];u?.root.removeFromParent(),u=null,p=y.id==="bori"?.13:y.id==="reunion"?.25:-.18,h=null,vt("castTotal").textContent="/ "+u0.length,vt("castHelp").textContent=y.rescue?"보리 찾기를 누르면 두 번째 임무가 시작됩니다.":"거리에서 만나면 자유 주행으로 전환됩니다.",vt("castMeet").textContent=y.rescue?"보리 찾기":"거리에서 만나기",vt("castName").textContent=y.name,vt("castPlace").textContent=y.place,vt("castLine").textContent=y.line,vt("castNumber").textContent=String(s+1).padStart(2,"0"),vt("castMeet").disabled=!0,vt("castRetry").hidden=!0,vt("castStatus").hidden=!1,vt("castStatus").textContent="인물을 불러오는 중",m(),y.rescue&&e.cancel(),(y.rescue?b1(y.id):e.get(y.id)).then(T=>{if(v!==d)return;u=T,u.attach?.();let k=u.root;k.visible=!0,k.position.set(0,0,0),i.add(k),u.pose(c?"walk":"idle",0,1,!0),vt("castMeet").disabled=!1,vt("castStatus").hidden=!0}).catch(T=>{location.search.includes("qa")&&console.warn(T),v===d&&(vt("castStatus").textContent="인물을 불러오지 못했습니다",vt("castRetry").hidden=!1)})}function x(b=!1){d++,e.cancel(),u?.root.removeFromParent(),u=null,document.body.classList.remove("inCast"),n.close(),o(b?u0[s]:null)}return n.oncancel=b=>{b.preventDefault(),x()},vt("castBack").onclick=()=>x(),vt("castMeet").onclick=()=>x(!0),vt("castNext").onclick=()=>g(s+1),vt("castPrev").onclick=()=>g(s-1),vt("castRetry").onclick=()=>g(s),vt("castZoom").onclick=()=>{f=!0,m()},vt("castFull").onclick=()=>{f=!1,m()},vt("castWalk").onclick=()=>{c=!c,m()},n.onkeydown=b=>{(b.code==="ArrowRight"||b.code==="ArrowLeft")&&(b.preventDefault(),b.repeat||g(s+(b.code==="ArrowRight"?1:-1)))},a.onpointerdown=b=>{b.button!==0||h||(a.setPointerCapture(b.pointerId),h={id:b.pointerId,x:b.clientX,start:p})},a.onpointermove=b=>{h?.id===b.pointerId&&(p=h.start+(b.clientX-h.x)*.012)},a.onlostpointercapture=()=>{h=null},{get open(){return n.open},enter(b){c=b==="reunion",f=!1,document.body.classList.add("inCast"),n.showModal(),g(Math.max(0,u0.findIndex(v=>v.id===b)))},draw(b){u&&(u.root.rotation.y=p,u.pose(c?"walk":"idle",b));let v=a.getBoundingClientRect();if(!v.width||!v.height)return;let y=v.left+v.width*.5,w=v.top+v.height*.5,T=t.getPixelRatio();l.value.set(y*T,(innerHeight-w)*T);let k=u0[s].id==="bori",z=u0[s].id==="reunion",C=k?f?.564:.418:z?f?1.49-(u?.drop||0):1.14-(u?.drop||0)*.42:f?1.505:.89,P=k?Math.max((f?.64:1.08)/v.height,(f?.6:1.18)/v.width):z?Math.max((f?1.08:2.79)/v.height,(f?1.03:2.06)/v.width):Math.max((f?.61:2.04)/v.height,(f?.48:1.16)/v.width),S=innerHeight*P/(2*Math.tan(r.fov*Math.PI/360));r.position.set(0,C+(f?.05:.28),S+(k?.28:0)),r.lookAt(0,C,0),r.setViewOffset(innerWidth,innerHeight,innerWidth/2-y,innerHeight/2-w,innerWidth,innerHeight),t.setViewport(0,0,innerWidth,innerHeight),t.info.reset(),t.render(i,r)}}}var _2=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],Pa=[],{cos:h0,sin:me,exp:N2,PI:Ca}=Math,y1=Ca*2,No=t=>N2(-t*t);function W2(t,e,o){let n=_2[+e],a=Ft(t),i=(s,f,c=0)=>{let[p,h]=Yt(n,f),u=e&&f>124,d=u?-.92*No((f-167+9*h0(s))/19):(.32+.68*Math.min(1,f/110))*(1.44*me(.195*f+3.82*h0(s)+2.55*me(s))+1.045*h0(.126*f-3.69*me(s)+1.94*h0(s))+.75*me(.062*f+5*s)),m=u?0:-(3.39*No((f-98-10*me(s))/4.77)+4.88*No((f-137-16*h0(s+.45))/7.2)+2.54*No((f-213+29*me(s))/11.1)+3.04*No((f-255+20*me(s+.84))/9.41)),g=d+m+c,x=s+.223*me(f*.008),b=u?1.29*h0(3*x)*No((f-211)/77):0;return[(p+g+b)*h0(x)+2.62*me(f*.021),f,(h+g)*me(x)+2.75*me(f*.018),(.91+.022*d+.077*m)*(1+.062*h0(x))]},r=(s,f,[c,p])=>p<9?1251619:p<39?2043198:p<79?1647923:p<92?1186084:o?p<132?3158849:p<230?3751240:2501432:e?p<125?1844018:p<202?12876375:p<300?13996652:13666654:p<137?16218678:p<167?13979170:p<255?14902568:15037746;a.grid(28,98,(s,f)=>i(s*y1,340*f),r,{loop:!0,flip:!0});let l=(s,f,c,p,h=0)=>a.grid(28,7,(u,d)=>{let m=u*y1,g=me(d*Ca);return i(m,s+(d-.5)*f+h*h0(m-1.5),c*(.25+.75*g**.27))},p,{loop:!0,flip:!0});if(l(22,8,2.64,3686996),l(54,25,2.6,3424851,3),l(55,2.46,3.15,7967638,3),l(75,15.2,3.18,1448747),l(75,4.3,3.88,8572891),l(92,9.5,3.81,2437189),l(99,6.55,3.61,e?14842954:16749634),e)l(116,13.21,2.21,3422281),l(122,1.87,2.8,8285790);else{for(let s of[.32,3.364]){let f=(c,p,h)=>i(s+.28*(c-.5)+.11*me(3.8*p),103+193*p,h);a.grid(6,50,(c,p)=>f(c,p,.64+.94*me(c*Ca)),o?1184803:9319457,{flip:!0});for(let c=0;c<23;c++)a.grid(2,3,(p,h)=>f(.434+.108*p,(c+.15+.54*h)/23,1.87),16757085,{flip:!0})}for(let s of[.93,2.55,4.11,5.72])for(let f of[0,1])a.grid(18,4,(c,p)=>{let h=s+.84*(c-.5);return i(h,111+13*f+7*p+12*Math.abs(2*c-1),1.04)},f?13125411:16758653,{flip:!0})}return a.finish()}function Ia(t,e,o=!1){let n=2*(o?2:Number(e))+ +(t>0),a=new N(Pa[n]??(Pa[n]=W2(t,e,o)),_0());return a.name="sleeve",a}var{sin:Xt,cos:Ve,PI:zr}=Math,oo=2*zr,F2=1119517,Tn=t=>Math.exp(-t*t),Sn=[16419639,5955007,8507369];function zn(t,e=0){let o=Ve(t),n=Xt(t),a=Tn((n-.48)/.176),i=Math.max(0,-n-.63)/.37,r=Tn(n/.54),l=[161,167,163][e];return[(l-1.85*a)*o,(l-(e===1?4:12)*i*i)*n,18+r+3.28*a,17.5+1.6*r+2.53*a]}var w1=2369847,Ba=4805995,Tr=1513762;function M1(t,e){let o=Ft(t),n=Sn[e],a=zn(0,e)[0],i=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function r(h,u,d=0){let[m,g,x,b,v]=Yt(i,7*h),y=mt(Ve(u),.8),w=mt(Xt(u),.82),T=d+.48*Xt(1.23*x+4*u)+.29*Xt(x+2*u);return[a+m-161+y*(v+T),g+w*(b+T),x+4*y-5.8*w,.83+.17*y]}o.grid(28,29,(h,u)=>r(u,oo*h),(h,u)=>u<.172?F2:u<.354?Tr:w1,{loop:!0,flip:!0});for(let h=0;h<4;h++){o.grid(9,10,(d,m)=>{let g=Xt(zr*m)*Xt(zr*d);return r(.286+.474*m,(1.5-h)*.51+(d-.5)*(.27+.18*m),.86+3.9*g**.53)},(d,m)=>m<.123||m>.946?Tr:3686481);let u=Array.from({length:8},(d,m)=>r(.32+.4*m/7,(1.5-h)*.51-.19,1.05));o.cord(u,.63,Ba,10,4)}o.grid(30,9,(h,u)=>{let d=oo*h;return r(.075+.137*u+.018*Xt(d),d,1.3+2.1*Xt(zr*u)**.31)},(h,u)=>u>.28&&u<.44?n:2896192,{loop:!0,flip:!0});let l=o.count;for(let[h,u]of[19.4,20.3,18.4,16.7].entries()){let d=[30,9,-11,-30][h],m=Math.asin(d/(a-1)),g=[3.41,3.59,3.36,3.18][h],x=(b,v,y=0)=>{let w=1.272-v*g,T=(1.5-h)*.011*v,k=m+T,[z,C,P,S]=zn(k,e),M=Math.sqrt(Math.max(6e-4,1-(Math.max(0,v-.854)/.146)**2)),A=u*.5*(1.04-.167*v+.063*Tn((v-.36)/.08)+.069*Tn((v-.696)/.085))*M,L=A+y,B=Ve(b)*L,V=Xt(b)*L,D=A+B+.19+(.91+Xt(b*2)*.36)*Tn((v-.5)/.19),Q=(P+D)*Ve(w),G=(S+D)*Xt(w);return[z+Q*Ve(k)-V*Xt(k),C+Q*Xt(k)+V*Ve(k),G,.776+.22*Ve(b)]};o.grid(16,24,(b,v)=>x(oo*b,v),(b,v)=>v>.71||Ve(b*oo)<-.1?Tr:w1,{loop:!0});for(let b of[.314,.625]){let v=Array.from({length:10},(y,w)=>x(-1.27+w*.28,b+.012*Xt(w*.8),.66));o.cord(v,.55,Ba,10,4)}o.cord(Array.from({length:10},(b,v)=>x(-1.22,.11+v*.085,.364)),.52,6711411,12,4)}let s=o.count,f=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],c=(h,u,d=0)=>{let[m,g,x,b]=Yt(f,7*u),v=oo*h,y=(a-161)*.068*u;return[a+m-161+y+(b+d)*Ve(v),g+(b+d)*.83*Xt(v),x+(b+d)*.6*Xt(v)]};o.grid(19,23,(h,u)=>c(h,u),(h,u)=>u>.83?Tr:3028291,{loop:!0}),o.cord(Array.from({length:10},(h,u)=>c(.412,u*.096,.62)),.66,Ba,12,5);let p=new N(o.finish(),_0());return p.name=t<0?"Grip left":"Grip right",p.userData.pads=[l,s],p}function La(t,e,o,n=0){let[a,i,r,l]=zn(e,t),s=(r+n)*Ve(o);return[a+s*Ve(e),i+s*Xt(e),(l+n)*Xt(o)]}var U2=160;function k1(t,e){let o=Ft(),n=U2,a=20;o.grid(n,a,(f,c)=>La(t,oo*f,oo*c),e,{loop:!0});let i=o.finish(),r=i.attributes.normal,l=new F,s=new F;for(let f=0;f<=n;f++){let c=f+a*(n+1);l.fromBufferAttribute(r,f).add(s.fromBufferAttribute(r,c)).normalize(),r.setXYZ(f,l.x,l.y,l.z),r.setXYZ(c,l.x,l.y,l.z)}return i}var{sin:Wo,cos:Fo,PI:B0}=Math,no=2*B0,E2=[2105386,2309693,2697010],ja=8950948,Uo=1119517,qa=[],T1=new WeakMap,Da=new ut({vertexColors:!0,side:Z,specular:3158075,shininess:47}),z1=new ut({vertexColors:!0,side:Z,specular:3158329,shininess:32});z1.onBeforeCompile=t=>{t.vertexShader=`varying vec3 grain;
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
 #include <opaque_fragment>`)};function Q2(t,e){let o=Sn[e],n=(l,s,f)=>La(e,l,s,f),a=st(t,k1(e,E2[e]),z1);a.name="Wrap";let i=Ft(),r=(l,s,f,c)=>i.grid(5,22,(p,h)=>n(l+(p-.5)*s,no*h,f),c);r(B0/2,.104,.64,Uo),r(B0/2,.074,1.02,o);for(let l of[-1,1]){r(B0/2+l*.071,.012,.777,ja);for(let s of[-.45,.47])r(s+(l<0?B0-2*s:0),.016,.43,Uo)}for(let l of[.51,B0+.5]){let s=B0-1.02;for(let f of[2.155,2.345]){let c=Array.from({length:61},(p,h)=>n(l+s*h/60,f,.33));i.cord(c,.78,Uo,75,5)}for(let f=0;f<57;f++){let c=l+s*(f+.11)/57,p=n(c,2.15,.73),h=n(c+.019,2.36,.73);i.cord([p,n(c+.009,2.255,1.08),h],.475,e===0?12938040:o,2,4)}}st(t,i.finish(),Da).name="Top index and thread"}function O2(t,e){let o=Ft(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(i,r)=>{let l=no*i,s=mt(Fo(l),.78),f=mt(Wo(l),.8),[c,p,h]=Yt(n,r*14);return[c*s*(1+.19*f),p*f-5,h]},(i,r)=>r<.34?Uo:r<.46?ja:r<.59?658966:r<.64?5856872:2632244,{loop:!0});let a=Sn[e];for(let i of[-1,1]){for(let r of[0,1])o.grid(18,16,(l,s)=>{let f=no*l,c=(r?14:18)+6*s**3+7*(1-s)**2;return[i*((r?72:54)+(r?68:101)*s),4-9*s+(c-3*r)*mt(Fo(f),.44),(r?15:3)+(r?5:10)*mt(Wo(f),.5)-6*s]},r?2106416:7831948,{loop:!0,flip:i<0});for(let r of[-1,1])j(t,i*(.096+.017*r),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(r,l)=>{let s=no*r,f=15+7*(1-l)**3;return[i*(43-15*l+Fo(s)*f),-43-91*l,5-8*l+7.3*Wo(s)]},(r,l)=>Fo(no*r)>.6?7833239:2303795,{loop:!0,flip:i===-1}),o.cord([[i*51,-45,9],[i*44,-77,9],[i*37,-104,5],[i*29,-134,3]],1.6,a,15,6),o.grid(18,24,(r,l)=>{let s=no*r,f=Wo(l*B0);return[i*(108-11*l*l+(10.5+2*f)*mt(Fo(s),.49)),-36+119*l,-36+11*l*l+3.2*mt(Wo(s),.55)]},(r,l)=>l>.945?4475221:10398648,{loop:!0,flip:i>0}),o.cord([[i*95,67,-25],[i*105,67,-25]],1.04,Uo,3,6),i>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,Uo,3,6);for(let r=0;r<11;r++){let l=i*(92+r*1.08);o.cord([[l,-5,21],[l,2,23.8],[l,9,21]],.73,r===5?a:7502982,5,5)}}st(t,o.finish(),Da).name="Hub"}function Y2(t,e){let o=Ft(),n=Sn[e],a=(i,r,l,s)=>{o.grid(60,7,(f,c)=>{let p=f*no;return[i*Fo(p)*(1-.995*c**4),i*Wo(p)*(1-.995*c**4)-4,l+r*(1-(c-1)**4)]},s,{loop:!0})};a(24,2.7,48,5530225),a(22,1.35,50.4,1316898);for(let i of[-1,1])o.cord([[i*13,5,52],[i*11,-2,52.5],[i*2,-12,53]],2,ja,8,7),o.cord([[i*8,5,52],[i*6,1,53],[i*1,-5,53]],1.62,n,8,7);for(let i of[-1,1]){let r=i*113;o.cord([[r-3,2,21.8],[r+3,2,21.8]],.81,13888255,2,5),i>0&&o.cord([[r,-1,21.8],[r,5,21.8]],.81,13888255,2,5),o.cord([[i*79,-2,22],[i*82,2,22],[i*79,6,22]],.91,14740991,5,5)}st(t,o.finish(),Da).name="Relay crest"}function K2(t){if(qa[t])return qa[t];let e=new J,o=new J;e.name="Fitted wheel",o.name="Grip pads",Q2(e,t),O2(e,t),Y2(e,t);for(let n of e.children)n.name&&(n.userData.keep=!0);lt(e);for(let n of[-1,1])o.add(M1(n,t));return qa[t]={hardware:e,leather:o}}function Sr(t,e,o=!0){let n=T1.get(t);if(!n){let a=t.getObjectByName("steering"),i=a.getObjectByName("grip"),r=a.getObjectByName("Fitted wheel"),l=i.getObjectByName("Grip pads");if(!r){let s=K2(e);r=s.hardware.clone(!0),l=s.leather.clone(!0),a.add(r),i.add(l)}n={wheel:a,grip:i,hardware:r,leather:l,enabled:null},T1.set(t,n)}if(n.enabled!==o){let{wheel:a,grip:i,hardware:r,leather:l}=n;for(let s of a.children)s.isMesh&&(s.visible=!o);for(let s of i.children)s.isMesh&&(s.visible=!o);r.visible=l.visible=o,n.enabled=o,a.makeCuff=o?Ia:null,a.userData.wrist=o?[zn(0,e)[0]*.001+.011,-.025,.084]:null}return n}function S1(t,e,o){let{wheel:n,grip:a}=Sr(t,e),i=n.parent,r=i.position;if(!o[e]){let c=new J,p=new J;c.name="Wheel preview",p.userData.wrist=n.userData.wrist,p.makeCuff=Ia;let h=Ds(c,{position:r.clone(),quaternion:i.quaternion.clone()},p,r.x,r.y+.089);c.children[0].name="Preview sleeves",o[e]={anchor:c,bind:p,sleeves:h}}let{anchor:l,bind:s,sleeves:f}=o[e];return i.parent.add(l),(c,p,h,u)=>(l.visible=c,a.visible=c,n.rotation.z=c?p:0,c&&(s.quaternion.copy(n.quaternion),f(!0,h,u)),r)}var Va=t=>Math.max(-1,Math.min(1,t));function A1(t,e,o,n,a,i){let r=Math.exp(-a*n),l=Math.exp(-i*n);return e+(t-e)*l+(o-e)*i*(r-l)/(i-a)}function Z2(){let t=0,e=0,o=0,n=0,a=0,i=0,r={yaw:0,pitch:0,roll:0,look:0,down:0,interest:0};function l(c,p){t=Va(c),e=Va(p)}function s(c){if(c==="ArrowLeft"||c==="KeyA")l(t-.44,e);else if(c==="ArrowRight"||c==="KeyD")l(t+.44,e);else if(c==="ArrowUp"||c==="KeyW")l(t,e-.44);else if(c==="ArrowDown"||c==="KeyS")l(t,e+.44);else if(c==="Space"||c==="Home")l(0,0);else return!1;return!0}function f(c){return c>0&&(a=A1(a,t,o,c,25,6.1),i=A1(i,e,n,c,21,5.4),o+=(t-o)*(1-Math.exp(-25*c)),n+=(e-n)*(1-Math.exp(-21*c))),r.yaw=.449*a,r.pitch=-.222*i,r.roll=.041*a-.022*i,r.look=-Va(.57*o+.58*(o-a)),r.down=3.28*n+1.53*(n-i),r.interest=Math.min(1,Math.hypot(o-a,n-i)),r}return{aim:l,control:s,tick:f,get x(){return t},get y(){return e},reset(){t=e=o=n=a=i=0,f(0)}}}function P1(t){let e=document.getElementById("sightCue"),o=document.getElementById("starCue"),n=Z2(),a=!1;function i(){o.style.left=50+44*n.x+"%",o.style.top=50+39*n.y+"%",o.hidden=n.x===0&&n.y===0}return{get active(){return a},show(r){a=r,t.classList.toggle("sighting",a),e.hidden=!a,a?i():(n.reset(),o.hidden=!0)},aim(r){let l=t.getBoundingClientRect(),s=r.clientX-l.left-l.width*.5,f=r.clientY-l.top-l.height*.5;Math.hypot(s,f)<=Math.min(28,Math.max(18,.05*Math.min(l.width,l.height)))?n.aim(0,0):n.aim(s/(.44*l.width),f/(.39*l.height)),i()},key(r){let l=n.control(r);return l&&i(),l},tick:n.tick}}function X2(t,e,o,n){let a=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*a)),Math.max(1,Math.floor(e*a))]}function J2(t,e,o){let{scene:n,camera:a}=e,i=t.domElement,r=i.width,l=i.height,[s,f]=X2(o.width,o.height,r,l),c=document.createElement("canvas");c.width=s,c.height=f;let p=c.getContext("2d",{alpha:!1}),h=a.aspect;try{let u=t.getPixelRatio();for(let d=0;d<f;d+=l)for(let m=0;m<s;m+=r){let g=Math.min(s-m,r),x=Math.min(f-d,l);t.setViewport(0,(l-x)/u,g/u,x/u),a.setViewOffset(s,f,m,d,g,x),t.render(n,a),p.drawImage(i,0,0,g,x,m,d,g,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return c}finally{a.aspect=h,a.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,a)}}function C1(){let t=k=>document.getElementById(k),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),a=t("photoTake"),i=t("photoSheet"),r=t("printShot"),l=t("photoSave"),s=t("photoStatus"),f=[1,.5,.25],c=!1,p=0,h=0,u=!1,d=0,m="";function g(){let k=c?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(c)),e.setAttribute("aria-label",k),e.title=k+" (P)",o.textContent=f[p]+"×",o.setAttribute("aria-label","재생 속도 "+f[p]+"배"),o.dataset.slow=String(p!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",l.removeAttribute("href"),r.removeAttribute("src"),l.hidden=r.hidden=!0}i.onclose=()=>{i.open||x()},t("photoClose").onclick=()=>i.close();function b(){c=!c,h=0,g()}function v(){p=(p+1)%f.length,g()}function y(){c=!0,h++,g()}function w(){u=!0}e.onclick=b,n.onclick=y,o.onclick=v,a.onclick=w;let T={KeyP:b,KeyL:v,Period:y,KeyF:w};return{get reviewing(){return i.open},reset(){c=u=!1,p=h=0,i.open&&i.close(),g()},control(k){return i.open?(k==="Escape"&&i.close(),!0):Object.hasOwn(T,k)?(T[k](),!0):!1},tick(k){return i.open?0:h?(h--,1/30):u||c?0:k*f[p]},capture(k,z,C,P){if(!u||h||i.open)return;u=!1,x();let S=d;s.textContent="사진 준비 중",i.showModal();let M=()=>{S===d&&(s.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let A=J2(k,z,C),L=A.width+" × "+A.height;A.toBlob(B=>{if(!(!i.open||S!==d)){if(!B)return M();m=URL.createObjectURL(B),r.onerror=M,r.onload=()=>{!i.open||S!==d||(l.href=m,l.download="Nightline-"+P+".jpg",s.textContent=L,l.hidden=r.hidden=!1)},r.src=m}},"image/jpeg",.957)}catch{M()}}}}var at=t=>document.getElementById(t),$2=t=>"#"+t.toString(16).padStart(6,"0");function tf(t){let e=Jo[t],o=t0[t];return Wt(384,512,(n,a,i)=>{n.translate(a/2,i/2),n.scale(a/(o.width*1.7),i/(o.length*1.37));function r(l,s,f,c,p,h){n.save(),n.translate(l,s),n.scale(f,c);let u=n.createRadialGradient(0,0,h,0,0,1);u.addColorStop(0,"rgba(1,3,11,"+p+")"),u.addColorStop(.54,"rgba(1,3,12,"+p*.48+")"),u.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=u,n.fillRect(-1,-1,2,2),n.restore()}r(0,0,o.width*.82,o.length*.675,.87,.26);for(let l of[-1,1]){r(l*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[s,f]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let c=l*f;r(c,s,.386,.484,.76,.13),r(c,s,.222,.263,1,.29),r(c,s,.154,.138,.91,.32)}}})}function ef(){let t=new fo,e=new Wn(35,1,.05,48),o=Bt(9957113),n=Bt(14740735),a=Bt(16363088),i=new J;t.userData.depot=!0,t.add(i),t.background=new Tt(1054500),t.fog=new ks(1318197,9,27),t.add(new Dn(14937855,10323104,1.46));let r=[];for(let[x,b,v,y,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let T=new Xo(x,b);T.position.set(v,y,w),t.add(T),r.push(T)}let l=Wt(1024,1024,(x,b,v)=>{x.fillStyle="#444e61",x.fillRect(0,0,b,v),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=b;w+=128)x.strokeRect(w,0,128,v),x.strokeRect(0,w,b,128);x.translate(512,512);for(let[w,T,k]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=T,x.lineWidth=k,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let y=x.createRadialGradient(0,0,80,0,0,545);y.addColorStop(0,"#a4bfd137"),y.addColorStop(1,"#040c20b0"),x.fillStyle=y,x.fillRect(-512,-512,1024,1024)});j(i,0,-.15,0,60,.2,60,1514539),st(i,new pt(10,10),new ut({map:l,shininess:5}),0,.001).rotation.x=-Math.PI/2;let s=Wt(256,256,x=>{let b=x.createRadialGradient(128,128,34,128,128,128);b.addColorStop(0,"#00000aff"),b.addColorStop(.53,"#00000ae6"),b.addColorStop(1,"#00000a00"),x.fillStyle=b,x.fillRect(0,0,256,256)}),f=st(t,new pt(1,1),new ot({map:s,transparent:!0,depthWrite:!1}),0,.012,0);f.rotation.x=-Math.PI/2;let c=Wt(2048,512,(x,b,v)=>{x.fillStyle="#283549",x.fillRect(0,0,b,v),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let y=0;y<512;y+=24)x.fillRect(0,y,b,4)}),p=new ot({map:c});for(let x=0;x<4;x++){let b=new J;b.rotation.y=x*Math.PI/2,t.add(b),j(b,0,4,-8.4,16.8,9,.25,2108994),st(b,new pt(10.6,2.65),p,0,2.86,-8.21);for(let v=-8;v<=8;v++)Math.abs(v)>=6&&(j(b,v,3,-8,.27,6,.42,1253684),j(b,v,2,-7.77,.046,3.63,.027,v%2?o:n)),j(b,v,.4,-8,.981,.8,.48,1054501),j(b,v,.397,-7.74,.55,.041,.023,a);for(let v=-7;v<0;v+=2.1)j(b,0,5.5,v,14,.142,.366,1515314),j(b,0,5.414,v,12,.037,.189,n);j(b,0,1.146,-8.11,16,.045,.11,o),j(b,0,4.441,-8.025,16,.102,.14,n),lt(b)}lt(i);let h=new J;t.add(h);let u=Wt(1024,1024,(x,b,v)=>{let y=x.createRadialGradient(b*.62,v*.46,15,b*.55,v*.5,b*.56);y.addColorStop(0,"#516375"),y.addColorStop(.45,"#2a3c50"),y.addColorStop(1,"#0c1224"),x.fillStyle=y,x.fillRect(0,0,b,v);let w=x.createLinearGradient(0,0,b,v);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,b,v)}),d=st(t,new pt(2,2),new ot({map:u,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function g(x){f.material.map=x==null?s:m[x]??(m[x]=tf(x))}return{scene:t,camera:e,turntable:h,shadow:f,shell:i,lamps:r,sweep:d,setGround:g}}function of(t,e,o,n,a){let i=null,r=0,l,s=0,f=0,c=null,p=0,h=C1(),u=at("turntable"),d=P1(u),m,g,x=0,b=[],v=[],y=!1,w=0,T=[...at("carView").children],k=new F,z=new F,C=new F(0,1,0);function P(I){w=I,I===6&&(x=0),s=[.82,Math.PI-.288,1.934,-.054,.329,2.115,0][I],f=[.245,.157,.134,.286,.213,.089,.175][I];for(let[E,K]of T.entries())K.setAttribute("aria-pressed",E===I?"true":"false");at("dragText").textContent=I===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":I===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",p=performance.now()}for(let[I,E]of T.entries())E.onclick=()=>P(I);let S=!1,M,A=!0,L=!1,B=!1,V=0,D=0,Q=0,G=1,R=at("broadcast"),U=at("airSay"),X=at("airNo"),H=-1,Y=-1,ft=-1;function it(I){if(R.hidden!==!I&&(R.hidden=!I),!I)return;Y!==I.idx&&(Y=I.idx,ft=-1,R.setAttribute("aria-label",I.text+"　다음 대사"),U.replaceChildren(...Array.from(I.text,gt=>{let Gt=document.createElement("span");return Gt.textContent=gt,Gt})));let E=I.listening?"수신 대기":"송신 0"+(I.idx+1);X.textContent!==E&&(X.textContent=E,R.classList.toggle("listening",I.listening)),I.index!==ft&&(U.children[ft]?.classList.remove("saying"),ft=I.index,U.children[ft]?.classList.add("saying"));let K=Math.round(I.progress*400);H!==K&&(H=K,R.style.setProperty("--read",K*.25+"%"))}R.onclick=()=>{!S||D!==3||(Q=J0[(mr(Q).idx+1)%J0.length].start+.06)};let ht=new Map;function tt(){let I=L?"심야선 복구반　·　고층 구조 장비":B?"심야선 통신 복구반　·　작업복":M.uniform==="loading"?"219 기동복을 불러오는 중":M.uniform==="fallback"?"기동복 연결 실패　·　작업복 착용 중":"통신 복구반　·　219 기동복";at("profession").textContent!==I&&(at("profession").textContent=I)}function xt(I,E=!1){L=I,B=E;let K=L?"ascent":B?"work":"unit";ht.has(K)||ht.set(K,n().runner(L,B)),M=ht.get(K),i.turntable.clear(),i.turntable.add(M.root),tt()}let ne=["frameRack","paceRack","gearRack","moodRack"];function ct(){d.show(S&&D===4),R.hidden=!S||D!==3,at("dragText").hidden=!R.hidden,u.classList.toggle("airing",!R.hidden);for(let[I,E]of ne.entries())for(let[K,gt]of[...at(E).children].entries())gt.setAttribute("aria-pressed",K===[G,V,L?2:B?3:A?0:1,D][I]?"true":"false")}for(let[I,E]of ne.entries())for(let[K,gt]of[...at(E).children].entries())gt.onclick=()=>{I===0&&(G=K),I===1&&(V=K,Q=0,K&&(G=0)),I===2&&(A=K===0,(L!==(K===2)||B!==(K===3))&&(xt(K===2,K===3),G=0,V=0,Q=0)),I===3&&(D=K,Q=0,G=Math.max(2,G),V=0),D===4&&(I===1&&K>0?D=0:(s=Math.PI,f=0,(I===3||I===2)&&(G=3))),p=performance.now()+3400,ct()};function Vt(I){S=I,S||d.show(!1),R.hidden=!S||D!==3,at("dragText").hidden=!R.hidden,u.classList.toggle("airing",!R.hidden),at("gearPage").hidden=!S,at("carPage").hidden=S,at("inspectMode").textContent=S?"차량 보기　↗":"윤해솔 보기　↗",at("inspectMode").ariaLabel=S?"차량 보기":"윤해솔 인물 보기",at("dragText").textContent=S?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",p=performance.now(),S?(xt(L,B),s=Math.PI+(D===4?0:.281),f=D===4?0:.016,i.turntable.clear(),i.turntable.add(M.root),i.setGround(null),i.shadow.scale.set(.88,1.11,1),ct()):(P(0),Ut())}at("inspectMode").onclick=()=>Vt(!S),at("gearApply").onclick=()=>wt(!0);function Ut(){let I=r,E=t0[I],K=o(I);i.turntable.clear(),m=null;let gt=K.root.clone(!0);Sr(gt,I),g=null,gt.visible=!0,gt.traverse(W=>{(W.name==="driver street"||W.name==="grip"||W.name==="driver arms"||W.name==="exhaust")&&(W.visible=!1),["steering","knuckle","rolling","coach"].includes(W.name)&&W.rotation.set(0,0,0),W.name==="wiper"&&(W.rotation.z=.051),W.name==="deck brake"&&(W.children[0].rotation.x=0,W.position.y=0),W.name==="active spoiler"&&(W.rotation.x=0,W.position.y=W.userData.rest??.945),W.name==="side view"&&(W.material=Zt(6124937))}),gt.position.set(0,.012,0),gt.rotation.set(0,0,0),i.turntable.add(gt),i.setGround(I),i.shadow.scale.set(E.width*1.7,E.length*1.37,1),at("carName").textContent=E.name,y=B!==!!e.classic||L!==!!e.climb||A!==(e.helmet!==!1),at("carChoose").textContent=y?"장비와 차량 함께 적용":"이 차량 선택",at("carCode").textContent=E.code,at("carInfo").textContent=E.summary,at("carIndex").textContent="0"+(I+1)+"   /   0"+t0.length,at("vehicleSpecs").innerHTML=[["길이",E.length.toFixed(2)+" m"],["주행 상한",Math.round(E.top*3.6)+" km/h"],["부스트 상한",Math.round(E.boost*3.6)+" km/h"]].map(([W,ke])=>"<div><span>"+W+"</span><b>"+ke+"</b></div>").join("");let Gt=at("swatches");Gt.replaceChildren();for(let[W,[ke,G0]]of E.colors.entries()){let At=document.createElement("button");At.style.setProperty("--paint",$2(G0)),At.title=ke,At.setAttribute("aria-label",ke),At.onclick=()=>{l[r]=W,$e()},Gt.appendChild(At)}$e()}function $e(){let I=r,E=l[I];o(I).paint.color.setHex(Hr(I,E)),at("colorName").textContent=t0[I].colors[E][0];for(let[K,gt]of[...at("swatches").children].entries())gt.setAttribute("aria-pressed",K===E?"true":"false")}function Et(I=!1,E,K=!1){h.reset(),Q=0,i||(i=ef()),r=E??e.vehicleId,l=[...e.paint],s=.82,f=.245,p=performance.now(),at("showroom").hidden=!1,document.body.classList.add("inGarage"),at("hud").inert=!0,A=!K&&e.helmet!==!1,L=K||!!e.climb,B=!L&&!!e.classic,y=!1,V=0,D=0,G=1,Vt(I),K&&P(5)}function wt(I){if(at("showroom").hidden)return;I&&((S||y)&&(e.helmet=A,e.climb=L,e.classic=B),S||(ys(e,r),e.paint=l),e.save(e,S?"crew":"vehicle"));for(let K=0;K<t0.length;K++)o(K,!1)?.paint.color.setHex(Hr(K,e.paint[K]));at("showroom").hidden=!0,document.body.classList.remove("inGarage"),at("hud").inert=!1,i.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),c=null;let E=y&&!S?L?"등강복":B?"기존 작업복":A?"현장 헬멧":"무전 이어셋":"";for(let K of v)K?.torso.removeFromParent();m=null,a(I,S,E)}function Qt(I){if(S){G=(G+I+5)%5,ct();return}r=(r+I+t0.length)%t0.length,Ut()}at("carPrev").onclick=()=>Qt(-1),at("carNext").onclick=()=>Qt(1),at("carChoose").onclick=()=>wt(!0),at("carBack").onclick=()=>wt(!1);function Kt(I){at("poseHold").getAttribute("aria-pressed")!=="true"&&h.control("KeyP");let E=I===0?0:q(Math.sin(x*1.28)+I,-1,1);x=Math.asin(E)/1.28}u.onpointerdown=I=>{I.target.closest("button")||c||I.button!==0||(u.setPointerCapture(I.pointerId),d.active&&d.aim(I),c={id:I.pointerId,x:I.clientX,y:I.clientY})},u.onpointermove=I=>{if(!c||I.pointerId!==c.id)return;if(d.active)return d.aim(I);if(!S&&w===6){I.clientX!==c.x&&Kt((I.clientX-c.x)*3.4/u.clientWidth),f=q(f+(I.clientY-c.y)*.002,-.02,.38),c.x=I.clientX,c.y=I.clientY;return}s+=(I.clientX-c.x)*.009;let E=!S&&w===3;f=q(f+(I.clientY-c.y)*.0045,S||E?-.375:.045,S?.565:1.07),E&&(s=q(s,-1.33,1.33)),c.x=I.clientX,c.y=I.clientY,p=performance.now()+3100},u.onlostpointercapture=u.onpointercancel=u.onpointerup=I=>{I.pointerId===c?.id&&(c=null)};function V0(I){if(!h.control(I)&&!(d.active&&d.key(I))){if(!S&&w===6&&["KeyA","KeyD","KeyS"].includes(I))return Kt(I==="KeyS"?0:I==="KeyA"?-.18:.18);(I==="ArrowLeft"||I==="KeyA")&&Qt(-1),(I==="ArrowRight"||I==="KeyD")&&Qt(1),(I==="Escape"||I==="KeyG")&&wt(!1),I==="KeyH"&&Vt(!S),I==="Enter"&&wt(!0)}}function Me(I,E,K){if(!i||at("showroom").hidden||h.reviewing)return;E=h.tick(E),!c&&K&&I-p>2e3&&!S&&!w&&(s+=E*.118);let gt=u.getBoundingClientRect(),Gt=gt.width/gt.height,{camera:W,turntable:ke,shadow:G0}=i;W.aspect=Gt;let At=!S&&w===5;i.scene.userData.occupant=At;let He=!S&&w===6;if(!He&&!S&&g&&g(!1,0,L),At&&!m&&(m=Gs(ke.children[0],r,n(),L,v,B)),!S&&m&&m(At,E,A,K),S){tt();let Nt=[3.67,1.589,.884,1.143,1.204][G],ce=[V===4?.975:.5,.405,.184,.152,.074][G],_e=[V===3?1.35:1.19,.48,.208,.147,.061][G],R0=V===3?1.052:.877;if(!G&&gt.height<480){let x0=Math.min(.29,65/gt.height),Be=.072,H0=V===3?2.24:1.86;_e=Math.max(_e,H0/(2*(1-x0-Be))),R0=H0*.5+Math.max(_e,ce/Gt)*(Be-x0)}W.fov=2*Math.atan(Math.max(_e,ce/Gt)/Nt)*180/Math.PI,Q+=E;let m0=null;if(V===3){let x0=Q,Be=(x0%2.12-.618)*60,H0=Math.floor(x0/2.12)%2?1:-1;m0={jump:Be<0||Be>Es?null:{...Qs(Be),lead:H0}}}if(S&&(M.root.position.x=0),V===4){let x0=Q,Be=(x0%1.337-.318)*60,H0=Math.floor(x0/1.337)%2?1:-1;m0={dodge:Be>0&&Be<Cs?Is(Be,H0):null};let Rr=q((Be-4)/22,0,1);M.root.position.x=(Rr*Rr*(3-2*Rr)-.5)*.56*H0}let Ne=D===3?mr(Q):null,Zo=d.active?d.tick(E):null;Zo&&(m0={fixation:Zo}),Ne&&(it(Ne),m0={...m0,voice:Ne}),M.update(E,[0,2.35,6.35,5.33,0][V],0,A,Ne?.expression??(Zo?-Zo.interest*.24:[0,-1,1][D]),Ne?.gaze??Zo?.look??[0,.45,-.36][D],Ne?.jaw??0,0,m0),ke.rotation.y=s,G>=2?(z.set(0,G===4?-.003:-.012,G===4?-.081:G===3?-.023:-.016),M.head.localToWorld(z)):G===1?(z.set(0,.397,-.024),M.body.localToWorld(z)):z.set(0,R0,0),W.position.copy(z),W.position.z+=Nt*Math.cos(f),W.position.y+=Nt*Math.sin(f),W.lookAt(z)}else if(At)k.set(Vs(r),r===1?1.235:r===2?1.012:1.044,.017).applyAxisAngle(C,s),W.position.copy(k),W.position.z+=2.43*Math.cos(f),W.position.y+=2.43*Math.sin(f),W.fov=Math.atan(Math.max(.31,.398/Gt)/2.43)*360/Math.PI,W.lookAt(k);else if(He){g??(g=S1(ke.children[0],r,b)),x+=E;let Nt=K||c||at("poseHold").getAttribute("aria-pressed")==="true"?-1.204*Math.sin(x*1.28):0,ce=g(!0,Nt,L,!L&&!B),_e=.494;k.copy(ce);let R0=q((480-gt.height)/234,0,1);k.y+=.029-.021*R0,W.position.copy(k),W.position.y+=_e*Math.sin(f),W.position.z+=_e*Math.cos(f),W.lookAt(k),W.fov=Math.atan(Math.max(.234+.051*R0,.274/Gt)/_e)*360/Math.PI}else if(w===3)W.fov=q(Math.atan(1.228/Gt)*360/Math.PI,62,94),W.position.set(-.071,r===1?1.368:r===2?1.121:1.17,.303),W.rotation.set(-f,-s,0,"YXZ");else if(w){let Nt=Jo[r],ce=w===2,_e=w===1,R0=ce?.636:1.19,m0=ce?.798:1.768,Ne=ce?1.86:5.491;k.set(ce?-Nt.frontTrack:0,ce?Nt.radius+.056:r===1?.834:.646,ce?Nt.front:_e?-1.131:1.212).applyAxisAngle(C,s),W.position.copy(k),W.position.z+=Ne*Math.cos(f),W.position.y+=Ne*Math.sin(f),W.fov=Math.atan(Math.max(R0,m0/Gt)/Ne)*360/Math.PI,W.lookAt(k)}else{let Nt=Math.min(7.15,4.42/Math.max(.001,Math.sin(f)));W.fov=Math.max(31,2*Math.atan((t0[r].length*.5+.84)/(Gt*Nt))*180/Math.PI,2*Math.atan((1.57+Math.sin(f)*1.36)/Nt)*180/Math.PI),W.position.set(0,.78+Math.sin(f)*Nt,Math.cos(f)*Nt),W.lookAt(0,r===1?.88:.74,0)}let Ie=S&&(G>=1||L);if(i.shell.visible=!Ie,i.sweep.visible=Ie,i.shadow.visible=!Ie||S&&G===0,Ie){let Nt=G===0?5.6:4,ce=Math.tan(Math.PI*W.fov/360)*Nt;i.sweep.quaternion.copy(W.quaternion),i.sweep.position.copy(W.position).addScaledVector(W.getWorldDirection(new F),Nt),i.sweep.scale.set(ce*Math.max(1,Gt)*1.001,ce*1.001,1)}let[qn,jn,Gr]=i.lamps;qn.position.set(...S?[4.6,6.7,6.92]:[6,12,3]),qn.intensity=S?2.06:2.43,jn.position.set(...S?[-5,3,-3]:[-8,6,-4]),jn.intensity=S?2.55:2.03,Gr.intensity=S?2.07:1.24,W.updateProjectionMatrix(),ke.rotation.y=!S&&(w===3||He)?0:s,G0.rotation.set(-Math.PI/2,0,s,"YXZ"),t.setViewport(0,innerHeight-gt.bottom,gt.width,gt.height),t.info.reset(),t.render(i.scene,W),h.capture(t,i,gt,S?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][r])}return{enter:Et,command:V0,draw:Me,previewWheel(){P(6)},previewCharacter(I){S&&(A=!1,xt(I==="ascent"),I==="gear"&&(V=1),I==="motion"&&(V=3,Q=.914,h.control("KeyL"),h.control("KeyL")),I==="unit"&&(V=0,D=0),I==="radio"&&(D=3),I==="gaze"&&(D=4),G=I==="eyes"?4:I==="gaze"||I==="haesol"||I==="motion"||I==="radio"?3:0,L||(s=Math.PI+(I==="gear"?.667:.193),f=.013),D===4&&(s=Math.PI,f=0),ct())},get display(){return i?.turntable.children[0]},get inspecting(){return S?M:null},get open(){return!at("showroom").hidden}}}var Pr=3.39,Ra=6.98,$t=9.6,L0=2226,so=2441,Cr=2486,ie={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},Ke=t=>t==="station"?"shuttle":"station",ro=(t,e)=>({x:dt(t)-e,z:t,lane:-e}),q0=t=>dt(t.z)-t.x<$t?"station":"shuttle",I1=t=>t&&t.index<3,Ir=t=>t.echo.truck.z-t.z,Ze=t=>-t.truck.lane;function B1(t){let{index:e,perfect:o,retries:n,faults:a}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:a,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function L1(t,e=!1){let o=t.echo,n=Ot[o.index],a=o.z??n?.start??1942;t.place(a,n?-5.76:-9.6,Math.PI+be(a));let i=a+83;Object.assign(o,{phase:n?"seek":"route",truck:{...ro(i,$t),v:12,a:Math.PI+be(i)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:a,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,R1(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function q1(t,e=null){let o=Ls(e);t.newRun(),t.stage=7,t.echo={...o||Bs(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,L1(t)}function ao(t,e,o=1.85){t.message=e,t.flash=o}function Ar(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,L1(t,!0),ao(o,e,2.5),B1(t)}function j1(t){let e=t.echo;return z0(e)||e.phase==="done"?null:e.phase==="home"?ro(Cr,ie[e.both?Ke(e.primary):e.primary].lane):e.phase==="bonus"?ro(so,ie[Ke(e.primary)].lane):e.phase==="route"?ro(L0,ie[q0(t)].lane):e.phase==="return"?ro(t.z+47,e.returnLane):e.phase==="pass"?ro(e.truck.z+11,$t+3.84*Ot[e.index].side):ro(e.truck.z-21,Ze(e))}function D1(t){let e=t.echo;return z0(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function Ha(t){let e=t.echo;if(z0(e))return V1(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&ao(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function nf(t){let e=t.echo,o=q(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function V1(t){let e=t.echo;e.phase="done",t.place(So,En,Math.PI+be(So)),e.rating=nf(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function rf(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=$t+3.84*Ot[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),tn(t,e.index===3?65:21),ao(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...Ot[e.index].line,6),B1(t)}function Ga(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=dt(t.z)-t.x<$t?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,ao(o,e,2.3),t.effect("miss")}function af(t,e){let o=dt(t.z)-t.x;if(e.phase==="route")t.z>=L0&&(e.primary=q0(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),ao(e,ie[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=so)e.both=Math.abs(o-ie[Ke(e.primary)].lane)<=2.33,e.phase="home",e.both&&(ao(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=Cr){let n=q(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-dt(t.z),elapsed:0,duration:2*(So-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function G1(t){let e=t.echo,o=e.arrival;if(o.elapsed+=et,t.sim.run(0,0,!0,!1,t.x-dt(t.z)),e.phase==="parking"){let n=q(o.elapsed/o.duration,0,1),a=1-(1-n)*(1-n),i=o.z0+(So-o.z0)*a,r=H1(a),l=o.lane+(En-o.lane)*r,s=(En-o.lane)*6*a*(1-a)/(So-o.z0);t.s.set([dt(i)+l,i,Math.PI+be(i)-Math.atan(s),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>Ra?V1(t):o.elapsed>Pr&&!o.replied&&(o.replied=!0,t.effect("radio"))}function R1(t){let e=Ot[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function H1(t){return t=q(t,0,1),t*t*(3-2*t)}function An(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return $t;let n=Math.min((o.b-o.a)*.355,62);return $t+o.sign*3.84*H1(Math.min(e-o.a,o.b-e)/n)}function sf(t,e,o,n){let a=e.truck,i=a.z-t.z,r=dt(t.z)-t.x-Ze(e),l=e.phase==="return",s=l?Math.max(o.speed+8,t.s[3]+15):o.speed;!l&&i>91&&(s=Math.max(4,o.speed-(i-91)*.34)),l&&i>20&&(s=Math.max(o.speed,t.s[3]+(37-i)*.56)),l&&i<0&&Math.abs(r)<2.36&&(s=Math.min(s,Math.max(0,t.s[3]-(i+10)*1.6))),a.v+=q(s-a.v,-17*n,(l?13:6)*n);let f=a.x,c=a.z,p=a.a;a.z+=a.v*n,a.lane=-An(e),a.x=dt(a.z)+a.lane;let h=(dt(a.z+.2)-An(e,a.z+.2)-dt(a.z-.2)+An(e,a.z-.2))/.4;a.a=Math.PI-Math.atan(h);let u=Math.hypot(a.z-c,a.x-f);a.travel=(a.travel||0)+u,a.steer=u>.012?q(Math.atan(3.469*Rt(p,a.a)/u),-.48,.48):0,r=dt(t.z)-t.x+a.lane;let d=a.z-t.z,m=Math.abs(r);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let g=Math.sign(r)||1;t.s[0]=dt(t.z)+a.lane-g*2.18,t.lane=Os(a.lane-g*3.84),e.contact||Yr(t,4.1)}else if(d<0)a.z=t.z-5.39,a.v=Math.min(a.v,Math.max(0,t.s[3]-.6)),a.x=dt(a.z)+a.lane;else{t.s[1]=a.z-5.39;let g=t.s[3];t.s[3]=Math.min(t.s[3],a.v-.5),e.contact||Yr(t,g-a.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function _1(t,e){let o=t.echo;if(o.cruise=!1,!I1(o))return e;let n=o.truck,a=n.z-t.z,i=Math.abs(dt(t.z)-t.x-$t);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(Rt(t.a,Math.PI+be(t.z)))>.42)return e;let r=o.phase==="ready"||o.phase==="seek",l=a>0&&a<83,s=r&&l?n.v+(a-28)*.51:o.phase==="pass"&&i<2.12?n.v+Math.max(0,(a-11)*.66):o.phase==="return"?Ot[o.index].speed+4:1/0;return t.s[3]>s&&t.s[3]>1?(t.s[3]=Math.max(1,s,t.s[3]-24*et),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function N1(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-et),e.age+=et,e.age<=et&&e.index===0&&!e.retries&&t.say(...Ot[0].line,6),e.age<=et&&e.continued&&e.index>0&&!e.began&&t.say(...Ot[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(dt(t.z)-t.x)>18||t.z<e.origin-138?e.off+=et:e.off=0,e.off>5.5)return Ar(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!I1(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),af(t,e);return}let o=Ot[e.index];sf(t,e,o,et);let n=Ir(t),a=dt(t.z)-t.x-$t;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return Ar(t,"신호 이탈  ·  이번 기록부터 다시");let i=Math.abs(a+$t-Ze(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(Rt(t.a,Math.PI+be(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,R1(e));return}if(e.phase==="pass")return e.readTime+=et,a*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),a*o.side>2.1&&a*o.side<5.65&&Math.abs(n)<7&&(e.passed+=et),n<-6.3?e.passed>.21&&a*o.side>1.86?rf(t):Ga(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?Ga(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return Ga(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-et),t.z<o.open){e.lean&&Math.abs($t-Ze(e))>3.2&&i&&(e.tracking+=et,e.tracking>=1.325&&!e.cached&&(e.cached=.86,tn(t,14),t.effect("pickup"),ao(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),i?e.hold=Math.min(1,e.hold+et/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-et*.78),e.hold===1?(e.openTime+=et,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&Ha(t)):e.hold<.63&&(e.phase="seek")}var _a={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},cf=Object.fromEntries(Object.entries(_a).map(([t,e])=>[t,dn(e[1][1],Ra-Pr-.16)])),Na=t=>t.both?"dual":t.primary;function W1(t){if(!t.arrival.replied)return null;let e=mn(cf[Na(t)],t.arrival.elapsed-Pr);return e.drive?e:null}var Wa=t=>document.getElementById(t),F1=(t,e,o)=>{let n=q((t-e)/(o-e),0,1);return n*n*(3-2*n)},Fa=Math.max(.048,Ks(Fe.x,Fe.z));function lf(t){let e=t.echo,o=!!t.grove?.film,n=o||t.stage===7&&z0(e);if(document.body.classList.toggle("last-call",n),Wa("callStrip").hidden=!n,!n)return;let a=o?[t.radio?.who==="byeol"?"윤별  ·  02:19":"윤해솔  ·  02:19",t.radio?.line||""]:e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:_a[Na(e)][e.arrival.replied?1:0];for(let[i,r]of["callWho","callWords"].entries())Wa(r).textContent!==a[i]&&(Wa(r).textContent=a[i])}function ff(t,e,o){let n=e.echo,a=n.arrival.elapsed,{ease:i,end:r,active:l,pitch:s,yaw:f,lean:c}=e1(a),p=n.both?.98:n.primary==="shuttle"?.42:.6,h=.65-.98*i+.54*r;t.root.visible=!0,t.root.position.set(Fe.x,Fa,Fe.z),t.root.rotation.y=-Math.PI-.24,t.update(o,0,0,e.helmet!==!1,(-.45+(p+.45)*i)*(1-.36*r),h,0,0,{voice:W1(n)});let{body:u,head:d,sides:m}=t;u.rotation.set(.012*Math.sin(a*2.65),-.212+.251*i,-.016),d.rotation.set(s,f,c),t.listen(e.helmet!==!1,l),m[0].elbow.rotation.x=.255+.172*l}function pf(t,e,o){let n=e.echo,a=n.arrival,i=t.aspect,r=i<.99;if(n.phase==="parking"){let u=o?F1(a.elapsed/a.duration,.01,.97):.5,d=r?1.36:1;t.position.set(e.x+(2.52+2.84*u)*d,2.41+u*1.84,e.z-(6.2+1.87*u)*d),t.lookAt(e.x,.91+u*1.82,e.z+1.16+u*4.09),t.fov=r?63:51;return}let l=a.elapsed,s=o?F1(l,0,6.42):.5,f=1.59-.416*s,c=.772-.413*s;t.position.set(Fe.x-f*Math.sin(c),1.673+Fa+.052*(1-s),Fe.z+f*Math.cos(c));let p=Fe.x+(r?.018:.173)*(1-.57*s);t.lookAt(p,1.429+Fa+.12*s,Fe.z-.044);let h=(.475-.179*s)*(r?1.52:1);t.fov=360/Math.PI*Math.atan(h/f)}var St={x:137,z:2462,finish:269},Ge=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:St.x+14+12*e,z:St.z+zo*t,lane:t,jump:t===null})),Ua=7.06;function Ea(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:St.finish+7,z:St.z+2.7,a:Math.PI/2},t.s.set([St.x,St.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function U1(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function E1(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function Q1(t){let e=t.paper;if(e.phase==="ready")return E1(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return Ea(t);if(e.phase==="sent")return O1(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function O1(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===Ge.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function Y1(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),a=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&E1(t),o.phase==="choice"&&a&&(o.choice=n),o.phase!=="run")return{};a&&(o.target=q(o.target+n,-1,1));let i=Ge[o.index],r=e.gas<0,l=i?.x-t.x,s=!!(e.boost||e.brake);s&&!o.held&&(o.queued=10),o.held=s;let f=r?3.86:6.35,c=Math.max(3.86,t.s[3])*.5;o.queued>0&&i?.jump&&l>c&&l<=Ua+.26&&(o.queued=60);let p=!1,h=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!i?.jump||l<=c||l>Ua+.26)&&(p=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let u=St.z+o.target*zo-t.z;Math.abs(u)>.9&&(h=Math.sign(u))}}return o.queued>0&&o.queued--,{gas:f/6.35,brake:!0,guided:!0,dodge:h,boost:p}}function K1(t){let e=t.paper;if(e.blink>0&&(e.blink-=et),e.phase==="sent"){let n=e.elapsed;e.elapsed+=et,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&O1(t);return}if(e.phase!=="run")return;t.time+=et;let o=Ge[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),a=t.jump?.height||0,i=o.jump?a>=.105:n<=.81,r=i&&(o.jump?a>.37:n<.18);i?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),r&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<St.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function Z1(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function X1(t,e){let o=t.paper,n=r=>({code:"KeyE",msg:e?r:"E　"+r});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let a=Ge[o.index];if(!a)return null;if(a.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let r=a.x-t.x<=Ua;return{code:r?e?"KeyE":"ShiftLeft":void 0,msg:r?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:r}}let i=a.lane-o.target;return i?{code:i<0?"KeyA":"KeyD",msg:(i<0?"← 왼쪽":"오른쪽 →")+(Math.abs(i)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function uf(){let t=new nt,e=[],o=[];function n(a,i,r,l){e.push(...a,...i,...r);for(let s=0;s<3;s++)o.push(...l)}for(let a of[-1,1]){let i=[.72,.043,0],r=[-.46,-.164,0],l=[-.43,.033,a*.12],s=[-.571,.144,a*.609],f=[-.26,.147,a*.458],c=[-.59,.208,a*.59];n(i,r,l,[.08,.35,.69]),n(i,l,s,a<0?[.92,1,1]:[.53,.93,1]),n(f,s,c,[.115,.61,.84]),n(i,[-.45,.035,a*.154],[-.44,.051,a*.204],[.21,.61,.82]),n(i,[.1,.057,a*.109],[.145,.078,a*.239],[.25,.88,1])}return t.setAttribute("position",new _(e,3)),t.setAttribute("color",new _(o,3)),t}function hf(){let t={state:{value:new le},path:{value:new le}},e=new It({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:Yn,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${St.x}.,${St.z}.);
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
    }`}),o=new N(new pt(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(St.x+65,.047,St.z),o}function df(t){let e=new J,o=new Le(uf(),new ot({vertexColors:!0,side:Z}),34),n=new Le(new mo(.874,.028,5,34),new ot,12),a=new Le(new ge,new ot,26),i=hf(),r=new uo,l=new Tt(7796479),s=new Tt(16761420),f=new Tt(12253695),c=new Tt(7641276),p=[o,n,a];for(let u of p)u.frustumCulled=!1;e.add(...p,i),t.add(e);function h(u,d,m,g,x,b,v,y,w=0,T=0,k=0){let z=u.count++;r.position.set(m,g,x),r.scale.set(b,v,y),r.rotation.set(w,T,k,"YXZ"),r.updateMatrix(),u.setMatrixAt(z,r.matrix),u.setColorAt(z,d)}return(u,d,m)=>{if(e.visible=u.stage===8,!e.visible)return;let g=u.paper,x=Ge[g.index],b=i.material.uniforms;m||(d=0),b.state.value.set((x?.x||St.x)-St.x,d,+!!x,+!!x?.jump),b.path.value.set((x?.lane||0)*zo,u.x,0,0),i.visible=g.phase!=="sent"&&g.phase!=="choice";for(let v of p)v.count=0;for(let v=g.index;v<Math.min(g.index+3,Ge.length);v++){let y=Ge[v],w=v===g.index,T=w?1:.67,k=1.15+.1*Math.sin(2.66*d+v);if(y.jump){for(let z of[-1,1])h(a,s,y.x,.47,St.z+z*2.68,.085,.94,.085),h(a,f,y.x,.925,St.z+z*2.68,.134,.08,.134);h(a,s,y.x,.185,St.z,.039,.032,5.34);for(let z of[-1,0,1])h(o,w?s:c,y.x,1.45+.11*Math.sin(3*d+z),St.z+z*zo,.62,.62,.62,.123*z,2.44,.153)}else h(n,w?l:c,y.x,1.118,y.z,T,T,T,0,Math.PI/2),h(o,w?f:c,y.x,k,y.z,T*.91,T*.91,T*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(g.blink>0&&m&&g.mask&1<<g.index-1){let v=.74-g.blink,y=Ge[g.index-1];for(let w=0;w<14;w++){let T=w*2.39,k=(1-v/.74)*(.08+.035*(w%3)),z=y.x+v*(u.s[3]*.91+Math.cos(T)*2.6),C=.96+v*(2.74+Math.sin(T*1.57)*1.86)-4.905*v*v,P=(y.jump?u.z:y.z)+Math.sin(T)*(.49+v*2.72);h(o,w%3===1?s:f,z,Math.max(.06,C),P,k,k,k,v*6.15+T,v*4.5+T,T)}}if(g.phase==="run"||g.phase==="ready"){for(let v of[-1,1])h(a,l,St.finish,1.7,St.z+v*2.74,.092,3.4,.092);h(a,f,St.finish,3.38,St.z,.093,.084,5.56)}else if(g.phase!=="miss"){let v=g.phase==="sent"?g.elapsed:0;for(let y=0;y<g.hits;y++){let w=y*.876+d*.349,T=Math.max(0,v-y*.092),k=Math.sin(w)*(1.7+.15*y)-T*3.39,z=.52*Math.cos(w*1.84)+T*1.59,C=Math.cos(w)*(1.8+.104*y)+g.choice*T*.72,P=y===0?.664:.315;h(o,y%3===0?s:f,u.x+k,2.7+z,u.z+C,P,P,P,.21*Math.sin(w),T>0?Math.PI+.11*g.choice:w+Math.PI*.5,-.214)}}for(let v of p)v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0)}}function mf(t,e,o,n){let a=e.paper;if(a.phase==="choice"||a.phase==="sent"||a.phase==="miss"){let l=n?q(a.elapsed*.184,0,1):0,s=o?4.35:3.515;t.position.set(e.x+s,1.47+l*.61,e.z+s*(.55-.32*l)),t.lookAt(e.x-1.5*l,1.462+1.92*l,e.z+.275*l*a.choice);return}let i=n?(e.jump?.height||0)*.34:0,r=e.z-St.z;t.position.set(e.x-(o?6.16:4.94),3.19+i,St.z+r*.485),t.lookAt(e.x+3.54,1.01+i,St.z+r*.206)}var j0=7041416,Qo=11846367,oe=1119270,xf=1250596,J1=1586256,Eo=7355076,Br=12024319,$1=13945831,Qa=5765887;function Ya(t,e){let o=[];function n(a,i,r,l,s,f,c,p=0,h=0,u=0,d){let m=d||new ge;m.scale(s,f,c),m.rotateX(p),m.rotateY(h),m.rotateZ(u),m.translate(i,r,l);let g=m,x=new Tt(a),b=g.attributes.position.count,v=new Float32Array(b*3);for(let y=0;y<b;y++)x.toArray(v,y*3);g.setAttribute("color",new qt(v,3)),o.push(g)}return n.round=(a,i,r,l,s,f,c,p=.062)=>n(a,i,r,l,1,1,1,0,0,0,Rs(s,f,c,p)),n.finish=()=>{let a=Hs(o),i=new N(a,e);t.add(i);for(let r of o)r.dispose();return o.length=0,i},n}function Oa(t,e,o,n,a,i,r,l=0){let s=new N(new pt(a,i),new ot({map:r}));s.position.set(e,o,n),s.rotation.y=l,t.add(s)}function tc(t=!1){return Wt(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let a=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+a,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+a,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+a,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function gf(t){let e=new J,o=Ya(e,t),n=(a,i,r,l)=>o(l,a,0,0,1,1,1,0,0,Math.PI/2,new re(r,r,i,32));n(0,.312,.427,xf),n(.158,.012,.338,3224392),n(.166,.025,.293,Qo),n(.18,.01,.23,oe),n(.196,.025,.139,j0),n(.215,.015,.076,Br);for(let a=0;a<8;a++){let i=a*Math.PI/4;o(Qo,.188,.205*Math.cos(i),.205*Math.sin(i),.03,.164,.064,i),o(oe,.223,.104*Math.cos(i),.104*Math.sin(i),.014,.034,.031,i)}return o.finish(),e}function ec(t){let e=new J;t.add(e);let o=new Nn({vertexColors:!0,metalness:.3,roughness:.49}),n=new ot({vertexColors:!0}),a=Ya(e,o),i=Ya(e,n);a(oe,0,.49,0,1.86,.29,5.25),a.round(Eo,0,.948,-1.74,2.095,.836,1.99,.145),a.round(j0,0,.546,-2.669,2.12,.268,.216),a(oe,0,.885,-2.74,1.48,.215,.038),a.round(J1,0,1.667,-1.547,1.991,.968,1.493),a(J1,0,1.67,-2.36,1.897,.956,.082,.391),a(oe,0,1.244,-2.582,1.928,.109,.108,.391),a.round(Eo,0,2.18,-1.473,2.088,.18,1.613,.077),a.round($1,0,2.299,-1.11,1.26,.136,.675),i(Qa,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)a(j0,m*.16,.86,-2.766,.022,.123,.042);a.round(oe,0,.872,1,2.148,.26,3.464),a.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),a.round(Eo,0,2.332,.995,2.154,.19,3.414),a(oe,0,2.43,1,1.81,.05,2.83),i(Br,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let g=-.315+m*.219;a(j0,0,2.465,g,1.617,.052,.036)}for(let m of[-1,1]){a(Eo,m*1.004,1.683,-.879,.085,1,.188),a(Eo,m*.96,1.707,-2.345,.085,.961,.101,.391),a(Eo,m*1.011,1.242,-1.558,.089,.094,1.662),a(oe,m*1.049,1.149,-1.225,.04,.065,.22),a(oe,m*1.09,1.63,-2.012,.22,.062,.063),a.round(oe,m*1.201,1.65,-2.01,.094,.32,.155,.039),a(Qo,m*1.198,1.665,-1.936,.08,.235,.016),i(13236223,m*.795,1.039,-2.716,.36,.142,.062),i(Qa,m*.53,1.061,-2.748,.25,.053,.027),a(j0,m*1.058,.501,-.037,.086,.207,2.128);for(let g=0;g<4;g++){let x=-.277+g*.825;a.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),a(oe,m*1.111,1.62,x,.042,.842,.607);for(let b=0;b<4;b++)a(8744620,m*1.129,1.339+b*.18,x,.049,.118,.482),i(b===3?Br:Qa,m*1.154,1.335+b*.18,x-.018,.008,.044,.395);a(j0,m*1.124,1.624,x+.336,.099,1.206,.069)}a($1,m*1.083,2.26,.993,.065,.083,3.416),a(oe,m*.886,1.636,2.667,.26,1.156,.072),i(16724303,m*.895,1.708,2.718,.096,.912,.045),a(j0,m*.694,1.577,2.7,.061,1.17,.07);for(let g=0;g<3;g++)a(Qo,m*.714,1.125+g*.464,2.744,.102,.075,.033);for(let g=0;g<6;g++)i(16731509,m*(.48+g*.087),.801,2.757,.062,.097,.044);for(let g of[-1.755,1.714])for(let x=0;x<9;x++){let b=-.445+1.135*(x/8);a(oe,m*1.008,.43+.497*Math.cos(b),g+.51*Math.sin(b),.221,.085,.092,b)}}a.round(oe,0,.577,2.718,2.16,.252,.181),a(Qo,0,.541,2.815,1.975,.074,.021),a(oe,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)a(j0,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)a(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])a(oe,m*.853,2.492,2.36,.138,.127,.141),a(Qo,m*.853,2.723,2.36,.034,.418,.034),i(Br,m*.853,2.926,2.36,.054,.066,.054);a.finish(),i.finish();let r=tc(!0);for(let m of[-1,1])Oa(e,m*1.166,1.623,.554,1.113,.371,r,m*Math.PI*.5);Oa(e,0,1.772,2.749,1.186,.396,tc());let l=Wt(512,128,(m,g,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,g,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});Oa(e,0,.761,2.821,.628,.157,l);let s=[],f=gf(o);for(let m of[-1,1])for(let g of[-1.755,1.714]){let x=new J,b=f.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,g),x.add(b),s.push({w:b,sign:m,wrapper:x,front:g<0}),e.add(x)}let c=new Vn({map:Po(),color:12545535,opacity:.7,blending:_n,depthWrite:!1}),p=new Gn(c);p.scale.set(4,2.05,1),p.position.set(0,2.37,2.79),e.add(p);let h=new N(new pt(4.55,9.45),new ot({map:Po(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,e.add(h);let u=new ot({color:7666943}),d=new N(new ge(1.158,.097,.078),u);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,g,x,b){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:v,sign:y,wrapper:w,front:T}of s)v.rotation.x=-y*(m.travel??m.z)/.425,T&&(w.rotation.y=(y===1?0:Math.PI)-(m.steer||0));u.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),c.color.copy(u.color),c.opacity=b?.58+Math.sin(g*8)*.27:.62,d.scale.x=.87+(b?.13*Math.sin(g*4):0)}}}var Ka=6352383,oc=15249919,bf=16761686,rc=13303634,Xa=new pt;function Za(t,e,o,n,a,i,r){let l=new N(Xa,new ot({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return l.rotation.x=-Math.PI/2,l.position.set(n,.088,a),l.scale.set(i,r,1),t.add(l),l}function Pn(t,e,o,n,a,i,r,l){let s=new N(new ge(i,r,l),e);return s.position.set(o,n,a),t.add(s),s}function vf(){return Wt(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[a,i]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(a,"rgba(255,255,255,"+i+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let a=0;a<10;a++){let i=a*102+35;t.fillStyle="#ffffffec",t.fillRect(3,i-32,9,86),t.fillRect(244,i-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,i+35),t.lineTo(128,i-12),t.lineTo(197,i+35),t.stroke()}})}function nc(t,e,o,n){let a=ie[o],i=o==="station"?Ka:bf,r=new J;r.position.set(dt(e)-a.lane,0,e),r.rotation.y=-Math.PI-be(e),t.add(r);let l=new Nn({color:2434115,metalness:.4,roughness:.36}),s=new ot({color:i}),f=Za(r,n,i,0,7.6,3.43,16.7);for(let u of[-1,1])Pn(r,l,1.82*u,2.25,0,.168,4.53,.181),Pn(r,s,1.82*u,2.25,.099,.096,4.34,.033),Pn(r,s,1.37*u,3.51,.123,.8,.077,.043);Pn(r,l,0,4.26,0,3.81,1.34,.19),Pn(r,s,0,.12,0,3.712,.032,.27);let c=Wt(768,256,(u,d,m)=>{u.fillStyle="#131731",u.fillRect(0,0,d,m),u.fillStyle=o==="station"?"#5aecff":"#ffc951",u.fillRect(0,0,d,14),u.fillRect(0,m-14,d,14),u.font="800 48px Pretendard, sans-serif",u.textAlign="center",u.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),u.font="900 126px Pretendard, sans-serif",u.fillStyle="#fff",u.fillText(a.name,384,207)}),p=new N(Xa,new ot({map:c}));p.scale.set(3.67,1.23,1),p.position.set(0,4.26,.119),r.add(p);let h=new Gn(new Vn({map:Po(),color:i,transparent:!0,opacity:.69,depthWrite:!1,blending:_n}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),r.add(h),{group:r,show(u,d){r.visible=u,f.material.opacity=d?.89:.36,h.visible=d,s.color.set(i).multiplyScalar(d?1:.43)}}}function yf(t){let e=new J;t.add(e);let o=Wt(256,192,(a,i,r)=>{a.fillStyle="#18223b",a.beginPath(),a.roundRect(5,5,246,182,24),a.fill(),a.strokeStyle="#fff",a.lineWidth=7,a.stroke(),a.lineWidth=22,a.lineJoin="round";for(let l of[40,118])a.beginPath(),a.moveTo(l,36),a.lineTo(l+69,96),a.lineTo(l,156),a.stroke()}),n=new N(Xa,new ot({color:rc,map:o,transparent:!0,depthWrite:!1,side:Z}));return e.add(n),n.position.set(0,2.984,1.81),(a,i,r)=>{e.visible=i,i&&(n.scale.set(a*1.6,1.2,1),n.position.x=a*(.78+r*.112))}}function wf(t){let e=new J;t.add(e);let o=ec(e),n=yf(o.root),a=vf(),i=Za(e,a,Ka,0,0,3.34,39.2);i.rotation.order="YXZ";let r=Za(e,Po(),oc,0,0,6.71,7.32),l={};for(let f of Object.keys(ie))l[f]=[nc(e,L0,f,a),nc(e,so,f,a)];let s;return(f,c,p,h)=>{let u=f.echo;if(e.visible=f.stage===7,!e.visible)return;let d=u.index<3,m=u.truck,g=u.phase==="return";if(o.root.visible=d,i.visible=d&&!g,r.visible=d,d){o.update(h||m,c,u.phase,p);let x=u.phase==="pass",b=Ot[u.index].side,v=x?rc:u.phase==="ready"?15925106:u.cached?oc:Ka,y=p?Math.sin(6*c):.43;n(b,x,y);let w=m.z-(x?9:31.6),T=x?$t+3.84*b:Ze(u);i.position.set(dt(w)-T,.086,w),i.rotation.y=-Math.PI-be(w),i.scale.y=x?36:39.2,i.material.color.set(v),i.material.opacity=.69+.105*y,r.position.set(m.x,.091,m.z-2.2),r.material.color.set(v),r.material.opacity=.8+.17*y}s=u.primary??q0(f);for(let x of Object.keys(ie))l[x][0].show(!d&&Math.abs(f.z-L0)<405&&f.z<L0+13,x===s),l[x][1].show(u.perfect>=2&&!!u.primary&&x===Ke(u.primary)&&f.z<so+13,!0)}}var Cn=16766810,ac=8059647;function Mf(){let t=new J,e=3941177,o=Bt(16769712),n=2049627,a=16759875;function i(r,l,s,f,c,p,h,u,d="#ffc641",m="#24172c"){let g=new ot({map:Fs(r,l,d,m),side:Z});st(t,new pt(p,h),g,s,f,c).rotation.y=u}j(t,267.36,2.33,305.33,11.89,4.64,.43,n),j(t,267.38,1.83,305.58,11.5,2.82,.069,e),j(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),j(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let r=0;r<6;r++){let l=261.78+r*2.25;if(j(t,l,1.876,305.727,.127,3.04,.16,n),r<5){let s=Wt(256,326,(f,c,p)=>{f.fillStyle="#fff0cb",f.fillRect(0,0,c,p),f.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][r],f.fillRect(12,12,c-24,p-81),f.fillStyle="#ffe7b5",f.beginPath(),f.arc(76+r*14,86,45,0,7),f.fill();for(let h=0;h<3;h++){f.fillStyle=["#784464","#34556b","#162f4a"][h],f.beginPath(),f.moveTo(12,258);for(let u=12;u<c-11;u++)f.lineTo(u,154+h*40+Math.sin(u*.035+r+h)*19);f.lineTo(c-12,258),f.fill()}f.font="bold 17px Arial",f.fillStyle="#3f4251",f.fillText("SEOUL    —    CUT  0"+(r+1),18,298)});st(t,new pt(1.223,1.61),new ot({map:s}),l+1.12,1.84,305.793)}}j(t,267.45,3.81,305.714,11.63,1.21,.416,e),i("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),j(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),i("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),j(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let r=0;r<44;r++){let l=261.663+r*.266;j(t,l,3.099,306.108,.267,.043,.91,r%2?15851971:a).rotation.x=.138,j(t,l,3.01,306.56,.267,.15,.054,r%2?15851971:a)}for(let r=0;r<4;r++)j(t,262.6+r*3.05,2.98,306.02,1.47,.07,.132,o),On(t,262.6+r*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[r,l]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let s=l%2<.6?.6:.42;st(t,new re(.31,.233,s,10),new ut({color:10245699}),r,s/2,l);for(let f=0;f<8;f++){let c=f*2.4;$(t,r+Math.cos(c)*.19,s+.16,l+Math.sin(c)*.19,.142,.341,.115,[2249305,4494689,9149793][f%3]).rotation.z=Math.sin(c)*.82}}for(let r=0;r<8;r++){let l=313+r*3.42,s=4.601+Math.sin(r*.64)*.56;bt(t,[256.11,s,l],[263.33,s-.369,l+.7],.013,2629937);for(let f=0;f<4;f++){let c=257.6+f*1.413;$(t,c,s-.17-f*.074,l+.134+f*.144,.092,.139,.092,o),f===2&&On(t,c,s-.17-f*.074,l+.134+f*.144,.8,.75,16761180,.87)}}return j(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),j(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),j(t,260.744,.651,339.015,.271,.711,.736,13809281),j(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),lt(t),t}function kf(){return Wt(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,a,i]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,a,i,0,Math.PI*2),t.fill()})}function Tf(t){let e=v1(t),o=Mf();t.add(o);let n=new J,a=new J,i=Bt(Cn),r=Bt(16773819);for(let d of[-1,1])j(a,0,2.802+d*.49,0,.213,1.432,.183,i,.038).rotation.z=d*.805,j(a,-.838,2.802+d*.49,0,.127,1.432,.139,r,.037).rotation.z=d*.805;On(a,0,2.76,.11,3.4,3.35,Cn,.42),n.add(a);let l=new ot({color:Cn,transparent:!0,opacity:.85,depthWrite:!1,side:Z}),s=new Le(new ge(1,1,1),l,64);s.frustumCulled=!1,n.add(s);let f=new ot({map:kf(),transparent:!0,depthWrite:!1}),c=new Le(new pt(.315,.34),f,40);c.frustumCulled=!1,n.add(c);let p=new uo,h=[{x:265,z:310.453},...Te],u=0;for(let d=1;d<h.length;d++){let m=h[d-1],g=h[d],x=Math.ceil(Math.hypot(g.x-m.x,g.z-m.z)/1.059);for(let b=0;b<x;b++){let v=b/x;p.position.set(m.x+(g.x-m.x)*v+(b%2?.16:-.16),.082,m.z+(g.z-m.z)*v),p.rotation.set(-Math.PI/2,-Math.atan2(g.x-m.x,m.z-g.z)+.15*(d%3-1),0,"YXZ"),p.updateMatrix(),c.setMatrixAt(u++,p.matrix)}}return c.count=u,t.add(n),(d,m,g)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,g),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let b=ve(x),v=x.next;if(c.visible=x.phase==="trail"||x.phase==="comfort",s.visible=b,a.visible=b&&!!v&&v.enter-x.u<101&&v.u>x.u,!b)return;let y=te[x.leg];if(a.visible){let T=y.sample(v.enter);a.position.set(v.x,.142*Math.sin(m*3),v.z),a.rotation.y=-T.a+(v.direction<0?Math.PI:0),i.color.set(x.locked?ac:Cn)}l.color.set(x.locked?ac:Cn);let w=0;for(let T=Math.max(x.u+2,0)+m*2.46%3.6;T<Math.min(y.length,x.u+92);T+=3.6){let k=y.sample(T);p.position.set(k.x,.116,k.z),p.rotation.set(0,-k.a,0,"YXZ"),p.scale.set(.179,.026,1.852),p.updateMatrix(),s.setMatrixAt(w++,p.matrix)}s.count=w,s.instanceMatrix.needsUpdate=!0}}var zf=ze(0,0);function Sf(t){t.save(),t.translate(...zf),t.rotate(-vo),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,a]of As)t.fillRect(e-n/2,o-a/2,n,a);t.fillStyle="#b4becb";for(let e of Fn)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-o0,0),t.lineTo(-a0,0),t.lineTo(-a0-k0*fe,k0),t.lineTo(a0-k0*fe,k0),t.lineTo(a0,0),t.lineTo(o0,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-o0,0),t.lineTo(o0,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,a]of ko)t.fillRect(e-o*fe-n/2,o-a/2,n,a);t.fillStyle="#75a785";for(let[e,o]of Mo)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*fe,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(r0,n0,wo,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function Af(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=yo(t,e),a=Math.min(1,(34-Math.abs(o+Math.max(0,n)*fe))/20,(n+28)/16);return a<=0||n>k0?null:{zoom:1.45+5.45*a*a*(3-2*a),draw:Sf}}function sc(t){let e=[],o=[],n=[],{sin:a,cos:i,PI:r}=Math;for(let[f,c]of Mo)for(let p of[-1,1]){let d=function(b,v,y,w,T){e.push(h+b,v,c+y),o.push(w[0]*T,w[1]*T,w[2]*T)},h=f*p,u=(h+32)*3.443+c*8.573,m=e.length/3,g=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let b=0;b<g.length;b++){let[v,y,w]=g[b];for(let T=0;T<22;T++){let k=r*T/11,z=m+b*22+T,C=m+b*22+(T+1)%22;d(y*i(k),v,y*a(k),[.54,.402,.248],w*(.567+.294*i(k+1.633)+.119*a(19*k))),b&&n.push(z-22,C-22,C,z-22,C,z)}}let x=.89+O(u)*.34;for(let b=0;b<31;b++){let v=b*2.3994+u,y=O(u+5*b),w=b%5/4,T=(.23+.485*w)*(.814+y*.39),k=x*(1.041-.426*w+.29*y),z=.516*w,C=[.026+y*.068,.089+.137*y,.045+y*.043],P=(.074+.079*O(31.6*b))*(1-.27*w),S=O(u+64.7*b)-.5;m=e.length/3;for(let M=0;M<=9;M++){let A=M/9,L=v+S*A*.64,B=Math.max(0,a((A-.22)*r/.78)),V=.58+k*(1-(1-A)**1.93)-z*A**3,D=.028+T*A**1.37,Q=.006+P*B**.704;for(let G=-1;G<=1;G++){let R=Q*G,U=V+(G===0?.21*Q:R*S)+.104*Q*i(3*A+v+G),X=e.length/3;d(D*i(L)+R*a(L),U,D*a(L)-R*i(L),C,(.46+A*.75)*(1.23+G*.32+.125*a(v))),M&&G>-1&&n.push(X-4,X-3,X,X,X-1,X-4)}}}}let l=new nt;l.setAttribute("position",new _(e,3)),l.setAttribute("color",new _(o,3)),l.setIndex(n);let s=new N(l,new ot({vertexColors:!0,side:Z}));s.name="Mezzanine • planters",t.add(s)}var Pf=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,Cf=`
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
   v.x+=v.z*${fe.toFixed(6)};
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
`;function ic(t,e){let o=[],n=[],a=[];function i(p,h,u,d){let m=n.length;for(let[g,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let b=0;b<3;b++)o.push(p[b]+h[b]*g+u[b]*x);n.push(d)}a.push(m,m+1,m+2,m+2,m+3,m)}i([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),i([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let p of[-1,1])i([p*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),i([p*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),i([p*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let r=new nt;r.setAttribute("position",new _(o,3)),r.setAttribute("surface",new _(n,1)),r.setIndex(a);let[l,s]=ze(0,0),f=new It({uniforms:{night:T0,clockTime:e,axis:{value:new le(l,s,Math.sin(M0),Math.cos(M0))}},side:Z,vertexShader:Pf,fragmentShader:Pe+Cf+ye}),c=new N(r,f);c.name="Mezzanine • roof lights and galleries",t.add(c)}function*If(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function a(s,f,c,p,h,u=2){t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(s,f),t.lineTo(c,p),t.stroke()}function i(s,f,c,p,h=n,u=700){t.font=u+" "+p+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=h,t.fillText(s,f,c)}function r(s,f,c,p){t.fillStyle=p,t.beginPath(),t.arc(s,f,c,0,Math.PI*2),t.fill()}i("440",138,41,52,o,850),i("테헤란로",286,40,38),a(405,19,405,60,e),yield"street number",i("유 리 홀",547,41,48),i("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let s=0;s<2;s++){let f=s*512;a(f+18,92,f+494,92,o,4),i(s?"EAST":"WEST",f+103,147,46),i(s?"동관":"서관",f+232,147,39,e),a(f+314,127,f+314,167,"#82a2ac"),i(s?"02":"01",f+399,147,55,o)}yield"lift panels";let l=t.createLinearGradient(0,210,621,503);l.addColorStop(0,"#0a2230"),l.addColorStop(.67,"#165469"),l.addColorStop(1,"#287f86"),t.fillStyle=l,t.fillRect(0,204,640,308);for(let s=0;s<32;s++)t.beginPath(),t.moveTo(213,213+s*4),t.bezierCurveTo(392,360+s*4,441,246+s*7,632,215+s*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=s%6===0?2:1,t.stroke();yield"waves",i("유리홀",131,288,62,n,800),i("MIDNIGHT     LINE",130,339,17,o),a(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((s,f)=>{let c=90+225*f;r(c,406,13,n),r(c,406,6,"#142a37"),i(s,c,451,29)}),r(414,406,15,o),r(414,406,8,"#142a37"),i("440",414,373,25,o);for(let s=0;s<2;s++){yield s?"east sign":"line diagram";let f=741+s*192;a(f-74,224,f+74,224,e,5),i(s?"1F":"440",f,280,s?79:73,o,800),i(s?"유리홀":"테헤란로",f,349,33,n),i(s?"GLASS HALL":"TEHERAN-RO",f,386,20,e),a(f-73,413,f+73,413,"#36535c");let c=s?-1:1;a(f-30,456,f+30,456,n,5);for(let p of[-1,1])a(f+10*c,456+p*20,f+30*c,456,n,5)}}function*cc(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*If(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let a=new po(n);a.colorSpace=We,a.anisotropy=4,o.initTexture(a),yield"atlas";let i=new ot({map:a});function r(l,s){let f=[],c=[],p=[];function h(m,g,x,b,v,y,w,T,k,z=!1){let C=f.length/3;for(let[P,S]of[[0,0],[1,0],[1,1],[0,1]])f.push(m+(P-.5)*b*(z?1:-1),g+(S-.5)*v,x),c.push((y+2+P*(T-4))/1024,1-(w+2+(1-S)*(k-4))/512);p.push(C,C+1,C+2,C,C+2,C+3)}s(h);let u=new nt;u.setAttribute("position",new _(f,3)),u.setAttribute("uv",new _(c,2)),u.setIndex(p);let d=new N(u,i);d.name="440 • hall lettering",l.add(d)}r(t,l=>{l(0,3.98,-.302,5.6,.364,0,0,1024,80),l(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let s of[-1,1])l(4.57*s,1.702,-.236,1.11,1.89,s>0?650:842,206,182,301),l(4.57*s,1.702,-.113,1.11,1.89,s>0?842:650,206,182,301,!0)}),r(e,l=>{l(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let s of[-1,1])l(s*7.31,3.029,27.031,2.03,.453,s<0?0:512,81,512,121)})}var Ja=t=>t.toFixed(3),Bf=`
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
  warped.x+=warped.y*${fe.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${ko.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(Ja).join(",")+")));").join(`
`)}
    float pot=80.;
    ${Mo.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+Ja(t)+","+Ja(e)+")));").join(`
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
`;function lc(t,e,o){let[n,a]=ze(0,0),i={night:T0,weather:Un,clockTime:o,axis:{value:new le(n,a,Math.sin(M0),Math.cos(M0))},tank:{value:new F(r0,n0,wo)}};for(let[r,l,s,f,c]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let p=new It({uniforms:i,vertexShader:Yn,fragmentShader:Pe+Bf+ye,defines:r===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new N(new pt(l,s),p);h.rotation.x=-Math.PI/2,h.position.set(f,.019,c),h.name=r===e?"Court • light guides":"Atrium • inlaid floor",r.add(h)}}function fc(t,e,o){let n=[],a=[],i=[],r=[],l=[];function s(d,m,g,x,b,v){n.push(d,m,g),a.push(...x),l.push(b),r.push(v)}function f(d,m,g,x,b,v,y){let T=l.length,k=O(y*73.935),z=k>.69?[.42,.38,.28]:k>.34?[.13,.304,.318]:[.263,.433,.441];for(let C=0;C<4;C++){let P=[.91,1,.61,.12][C];for(let S=0;S<8;S++){let M=S*2*Math.PI/8+.22*C+y,A=.77+.38*O(y*188.1+S*3.1+C*.41);s(d+P*A*x*Math.cos(M),m+b*(C*.316+.18*(A-.8)),g+P*A*v*Math.sin(M),z,(.47+C*.249)*A,0);let L=T+8*C+S,B=T+8*C+(S+1)%8;C&&i.push(L-8,L,B,B,B-8,L-8),C===3&&S>1&&i.push(T+24,L,L-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,g=1.83*Math.sqrt(d/101),x=.066+.104*O(177+d*85);f(g*Math.cos(m),.419,g*Math.sin(m),x,.026+.047*O(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,g=.14*O(d*71.44),x=(.142+.169*O(d*313))*(1-d*.029);f(g*Math.cos(m),.441+d*.061,g*Math.sin(m),x,.165+.43*O(d*57),x*.88,17.2+d)}function c(d,m,g,x,b,v,y){let w=Math.cos(x),T=Math.sin(x),k=l.length,z=y>.88?[.813,.404,.241]:y>.61?[.42,.69,.257]:[.052,.471,.314];for(let C=0;C<=6;C++){let P=C/6,S=P*P*v+.016*Math.sin(P*6.38),M=.008+.021*Math.sin(P*3.09)-.007*P;for(let L of[-1,1])s(d+S*w+M*L*T,m+P*b,g+S*T-M*L*w,z,.56+P*.58+L*.071,P*P);let A=k+C*2;C&&i.push(A-2,A-1,A+1,A+1,A,A-2)}}for(let d=0;d<44;d++){let m=6.28318*O(88.72*d+9),g=d<26,x=g?.176+.111*O(d*5.21):1.798;for(let b=0;b<8;b++){let v=19*b+124.53*d,y=(g?.266:.041)*(1.1+2.65*O(19+v*37.37));c(x*Math.cos(m),.444+(g?.55*O(v*922.56):0),x*Math.sin(m),m+b*2.48,y,.038+.066*O(107.36*v),O(211.32*d))}}let p=new nt;for(let[d,m,g]of[["position",n,3],["shade",l,1],["pigment",a,3],["bend",r,1]])p.setAttribute(d,new _(m,g));p.setIndex(i);let h=new N(p,new It({uniforms:e,side:Z,vertexShader:`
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
   `+ye}));h.name="Tide • garden",t.add(h);let u=new N(new Ms(1.983,72),new It({uniforms:e,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Pe+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+ye}));u.rotation.x=-Math.PI/2,u.position.y=.437,t.add(u)}function Lf(){let t=[],e=[],o=[],n=(s,f,c,p=0)=>(o.push(p),t.push(s,f,c),o.length-1),a=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],i=10;for(let s=0;s<a.length;s++){let[f,c,p,h]=a[s];for(let u=0;u<i;u++){let d=Math.PI*2*u/i;if(n(f,h+c*Math.cos(d),p*Math.sin(d)),s>0){let m=s*i+u,g=s*i+(u+1)%i;e.push(m-i,g-i,g,m-i,g,m)}}}function r(s,f=1){let c=s.map(p=>n(...p,f));for(let p=2;p<c.length;p++)e.push(c[0],c[p-1],c[p])}r([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),r([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),r([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),r([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let s of[-1,1])r([[.077,-.011,s*.062],[-.05,-.119,s*.117],[-.122,-.087,s*.142],[-.015,-.032,s*.058]],3);let l=new nt;return l.setAttribute("position",new _(t,3)),l.setAttribute("part",new _(o,1)),l.setIndex(e),l.computeVertexNormals(),l}var $a=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,qf=`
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
 }`,jf=`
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
`,pc=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,Df=`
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
`,Vf=`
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
 }`;function uc(t,e){let o=new J;o.position.set(r0,0,n0),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function a(f,c){let p=new It({uniforms:n,vertexShader:pc,...c?{side:zs}:{},transparent:!c,depthWrite:c,fragmentShader:Pe+$a+f+(c?ye:"")}),h=c?1.978:2,u=new N(new re(h,h,4.12,76,1,!0),p);u.position.y=2.472,u.renderOrder=c?0:1,o.add(u)}a(Df,!0),a(Vf,!1),fc(o,n,$a);let i=new It({uniforms:n,vertexShader:pc,fragmentShader:Pe+$a+`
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
    `+ye}),r=new ot({color:11205119});for(let[f,c,p,h]of[[.195,.4,wo],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let u=new N(new re(p,p,c,72),h?r:i);u.position.y=f,o.add(u)}let l=new Le(Lf(),new It({side:Z,uniforms:n,vertexShader:qf,fragmentShader:jf+ye}),56);l.name="Tide • shoals";let s=new Pt;for(let f=0;f<l.count;f++){let c=f%7,p=Math.floor(f/7),h=.47+.459*O(f*7+33),u=.77+.185*(p%5)+.057*O(c*4.5+f),d=c*5.43+p*.631+O(f*3.762)*.086,m=.86+c*.527+.121*O(f*23.41)-.061;s.identity(),s.elements[0]=h,s.elements[1]=m,s.elements[2]=O(c+33.57),s.setPosition(d,(c%2?-1:1)*(.31+.077*O(53*c)),u),l.setMatrixAt(f,s)}return l.geometry.computeBoundingSphere(),l.boundingSphere=l.geometry.boundingSphere.clone().set(new F(0,2.46,0),2.96),o.add(l),o}var Gf=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],hc=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,Rf=`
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
`;function dc(t,e){let o={night:T0,weather:Un,openHall:{value:0},...Ws(e,Gf)},n=new It({uniforms:o,side:Z,vertexShader:t.vertexShader,fragmentShader:Er+Pe+Qr+hc+Rf+ye}),a=new It({uniforms:o,side:Z,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:Er+Pe+Qr+hc+`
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
   }`});return{mat:n,doors:a}}var xc=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=ze(t,e);for(let a of[-.2,Fr+.2])xc.push(new le(o,a,n,1))}var mc=new Pt,io=new le;function gc(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>Fr-.55||n<1809||n>1842||e>21||e<-11)return 0;let[a,i]=yo(e,n);if(i<.58||i>k0-.1||Math.abs(a+i*fe)>a0-.16)return 0;mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let r=31;for(let l of xc){io.copy(l).applyMatrix4(mc);let s=io.w+.035;if(r&=(io.x<-s?1:0)|(io.x>s?2:0)|(io.y<-s?4:0)|(io.y>s?8:0)|(io.z<-s?16:0),!r)return 1}return 2}function Hf(t,e){let o=[],n=[],a=new uo;function i(s,f,c,p,h,u,d,m=0,g=0,x=0,b=!1){a.position.set(s,f,c),a.rotation.set(g,m,x,"YXZ"),a.scale.set(p,h,u),a.updateMatrix(),(b?n:o).push([a.matrix.clone(),d])}function r(s,f,c,p,h,u,d,m=0,g=0,x=0){i(s,f,c,p,h,u,d,m,g,x,!0)}function l(s,f,c){for(let p of[o,n]){if(!p.length)continue;let h=new Le(s,p===o?f:c,p.length);for(let u=0;u<p.length;u++)h.setMatrixAt(u,p[u][0]),h.setColorAt(u,new Tt(p[u][1]));h.name=e+(p===o?" • steel":" • lights"),t.add(h)}}return{add:i,bright:r,finish:l}}function _f({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,a=o?1870:1794,i=o?136:91.25,r=o?41.4:51,l=o?33:32,s=o?-.0036:.029,f=(c,p,h,u,d,m,g)=>t(n+c,p+i,a+h,u,d,m,g,s);f(0,1.32,0,r,2.64,l,5005415),f(0,2.76,0,r+.7,.28,l+.6,12239546);for(let c of[-1,1]){for(let p=-2;p<=2;p++)f(8*c,3.24,p*5.66,7.6,.96,4.37,7832202),f(8*c,3.76,p*5.66,7.35,.12,4.16,3753294);for(let p=0;p<9;p++)f(c*r*.503,.22+p*.255,0,.16,.094,l,9545386);e(n+r*.485*c,i+3.14,a+l*.485*c,.32,.36,.32,16143411)}if(o)f(0,5.34,0,20,4.95,8.18,3820373),f(0,7.97,0,22,.42,10,11123128);else{f(9.2,5.38,0,51,.39,34,6649218);for(let c=-3;c<=3;c++){f(9.2,5.03,5.18*c,50,.38,.29,10135470);for(let p of[-11,26])f(p,3.54,5.18*c,.35,3.15,.35,6913153)}for(let c=-6;c<=6;c++)f(10.1,5.63,2.4*c,45,.19,2.244,8100770);for(let c of[-1,1])f(8,4.7,16.8*c,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function Nf({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let r of Fn)t(r,2.23,-3.61,.29,4.46,.29,9150884),t(r,.21,-3.61,.4,.42,.4,3295065),t(r,4.17,-2.06,.154,.3,4.46,12307663);for(let r=-11;r<=11;r++)t(r,4.358,-2.13,.057,.19,4.1,9871515),r%2&&e(r,4.224,-2.13,.053,.063,3.71,16767666);let i=16634262;for(let r of[-1,1]){let l=6.6*r;t(l,.42,-6.68,.24,.84,.24,3295065),e(l,.771,-6.68,.27,.1,.27,i),t(r*o0,1.93,0,.125,3.86,.32,9150884),t(r*2.59,1.74,.02,.064,3.33,.3,6453376),t(r*2.59,1.3,-.178,.057,.78,.07,16113084),t(r*7.1,.16,-.096,9.69,.32,.19,3295065);for(let s=0;s<=3;s++){let f=r*(3+s*3);t(f,11.46,.17,.148,22.91,.23,9150884),t(f,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let r of[-1,1])t(4.57*r,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*r,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,i);for(let r=0;r<=6;r++){let l=4.8+r*2.94;t(0,l,.21,24,.112,.17,12307663),t(0,l,.788,24,.105,.128,9150884);for(let s=-5;s<=5;s++)t(s*2.28,l,.463,.058,.064,.87,12307663,.39*(s%2?-1:1))}}function Wf({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let i=-4;i<=4;i++)t(i*2.566,2,27.28,2.51,4,.114,5268331),e(i*2.566,3.34,27.183,2.35,.032,.047,16764553),t(i*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let i of[-1,1]){let r=i*7.31;t(r,1.72,27.176,3.36,3.44,.124,2372669);for(let l of[-1,1])t(r+.613*l,1.306,27.064,1.2,2.612,.067,10398629),t(r+1.314*l,1.347,27.095,.158,2.694,.185,4413029),t(r+1.44*l,1.338,27.052,.061,2.676,.063,11839384),e(r+1.415*l,1.322,27.011,.032,2.644,.042,16770481);t(r,2.67,27.077,2.782,.094,.087,5794415),t(r,3.01,27.111,2.76,.514,.128,1319980),t(r-i*1.755,1.32,27.127,.157,.47,.084,1252388);for(let l=0;l<2;l++)e(r-i*1.755,1.284+l*.095,27.073,.054,.041,.025,l?11530991:15252858);for(let l of[3.403,9.557])for(let s=0;s<10;s++){let f=i*(l+s*.158);t(f,1.862,27.134,.078,3.61,.133,s%3?8938821:12032107),(s===0||s===9)&&e(f,1.89,27.046,.014,3.11,.022,15910793)}}for(let i=0;i<4;i++){let r=4.314+i*4.54;t(0,r,26.254,23.12,.592,2.117,10332070),t(0,r-.116,25.154,23.12,.167,.088,2372669),e(0,r-.224,25.148,22.37,.043,.067,16765058),t(0,r+1.319,25.187,22.991,.052,.081,2242885);for(let l=-8;l<=8;l++)t(l*1.349,r+.814,25.211,.038,1.02,.047,11322055);for(let l=-4;l<=4;l++){let s=l*2.466;t(s,r+2.28,27.08,2.381,3.883,.087,1590357),t(s+1.21,r+2.28,27.021,.082,3.89,.154,8889517),e(s,r+3.647,26.973,2.189,.059,.042,(l+i)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let i=0;i<21;i++)t(-11.4+i*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let i of[-1,1]){let r=i*(a0+.12);t(r,11.29,13.82,.18,22.58,27.64,3623252);for(let l=0;l<9;l++){let s=1.83+3*l;t(r-i*.133,2.02,s,.083,3.94,2.938,l%4?7169116:1519413),t(r-i*.207,1.928,s,.085,3.8,.043,10521442),t(r-i*.11,14,s,.063,16.6,.15,10335162),l%2===0&&(t(r-i*.24,11.27,s,.56,22.54,.74,2372669),e(r-i*.54,2.5,s,.054,3.21,.098,16766878))}for(let l=0;l<4;l++){let s=4.3+l*4.54;t(r-i*.724,s,13.87,1.64,.62,27.92,10198426),t(r-i*1.47,s+1.28,13.87,.088,.065,27.92,2372669),e(r-i*1.53,s-.08,13.87,.1,.054,27.92,16770743);for(let f=0;f<16;f++)t(r-i*1.47,s+.731,.9+f*1.73,.065,1.125,.072,7440277)}for(let l=0;l<6;l++){let s=4.7+l*4.1;e(r-i*.161,15.2,s,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let i=0;i<12;i++){let r=i*2.45;t(0,22.2,r,23.6,.17,.19,2372669),t(0,21.41,r,23.6,.15,.146,7440277);for(let l=-5;l<=5;l++)t(l*1.89,21.81,r,2.07,.106,.132,7440277,0,0,l%2?.41:-.41);i%2&&e(0,22.44,r+.88,22.6,.097,.521,14610427)}for(let i=-6;i<=6;i++)t(i*1.75,21.98,13.96,.144,.3,28,7440277);for(let[i,r,l,s]of ko){let f=l>s,c=Math.max(l,s),p=Math.min(l,s),h=(d,m,g,x,b,v,y,w=!1)=>(w?e:t)(i+(f?g:d),m,r+(f?d:g),f?v:x,b,f?x:v,y);h(0,.407,0,p*.964,.113,c*.987,2372669);for(let d of[-1,1])h(0,.202,c*.346*d,p*.803,.404,.159,2505285),h(0,.046,c*.346*d,p*.85,.09,.245,2503489),h(d*p*.389,.359,0,.028,.018,c*.916,16172663,!0),h(d*p*.458,.433,0,.041,.039,c,12301993);let u=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=p*.09*d;h(m,.494,0,p*.079,.078,c,u[(d+5)%5]),h(m,.538,0,p*.067,.012,c-.022,u[(d+7)%5]);for(let g of[-1,1])h(m,.545,g*c*.45,.013,.005,.013,2169367)}}}function Ff(t,e,o,n,a){let i=t.children[0];if(!i)return Object.assign(()=>{},{view:()=>null});let{mat:r,doors:l}=dc(i.material,e),[s,f]=ze(0,0),c=new J,p=new J,h=new J,u=new J;c.position.set(s,0,f),c.rotation.y=vo,c.add(p,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-fe,h.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},g=new fo;g.fog=n.fog,g.children.push(...n.children.filter(M=>M.isLight));let x,b=!1,v,y=!1,w=new Set,T=new le;function k(M,A){let L=o.getRenderTarget(),B=o.getScissorTest(),V=M.frustumCulled;o.getScissor(T);try{A?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),M.frustumCulled=!1,g.children.push(M),o.render(g,a)}finally{g.children.pop(),M.frustumCulled=V,A?o.setRenderTarget(L):(o.setScissor(T),o.setScissorTest(B))}}function*z(M,A){if(b)return;let L=[];M.traverse(B=>{B.isMesh&&!w.has(B.material)&&(w.add(B.material),L.push(B))});for(let B of L){if(b||(o.compile(B,a,g),yield"day",b))return;if(A){x??(x=new Rn(1,1));let V=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(B,a,g)}finally{o.setRenderTarget(V)}yield"wet"}}if(A)for(let B of L){if(b||(k(B,!1),yield"main pixel",b)||(yield"settle",b)||(k(B,!0),yield"mirror pixel",b))return;yield"settle"}}function*C(M){yield*z(new N(i.geometry,r),M),i.material=r;let A=new ge,L=new Ss({color:16777215,emissive:2106669}),B=new ot;for(let[D,Q,G]of[[u,"Cornices",_f],[p,"Entrance",Nf],[h,"Mezzanine",Wf]]){let R=Hf(D,Q);G(R),R.finish(A,L,B),yield Q,D===u&&(yield*z(D,M),t.add(D))}let V=(D,Q,G,R)=>{let U=new pt(G,R),X=U.attributes.position;for(let Y=0;Y<X.count;Y++)U.attributes.uv.setXY(Y,(D+X.getX(Y))/24+.5,(Q+X.getY(Y))/22.8);let H=new N(U,l);H.position.set(D,Q,-.122),p.add(H)};V(0,13.35,24,18.9);for(let D of[-1,1])V(D*(12+o0)*.5,1.95,12-o0,3.9);yield*cc(p,h,o),yield"type",sc(h),yield"leaves",ic(h,d),lc(h,p,d),yield"surfaces",v=uc(c,d),yield"shoals",yield*z(c,M),x?.dispose(),w.clear(),t.add(c),t.userData.open=!0}let P;function S(M,A,L,B,V){let D=Math.hypot(M-s,A-f);if(!y){b=D<(L?318:214),P??(P=C(L));do{let Q=P.next();y=Q.done,t.userData.phase=Q.value}while(b&&!y);y&&(P=null)}u.visible=D<(L?473:337),p.visible=y&&D<(L?310:198),h.visible=y&&D<(L?167:113),r.uniforms.openHall.value=h.visible?1:0,v&&(v.visible=h.visible),V&&h.visible&&(d.value=B)}return S.view=(M,A)=>{let L=h.visible&&gc(M);return L?(m.actor=A,m.sealed=L===2,m.sealed&&(u.visible=!1),m):null},S}var es=4.36,In=7.84,bc=1.07,Lr=2.31,os=.212,vc=.124,ts=.031,Oo=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],Bn=(t,e=es)=>ze(r0-e*Math.sin(t),n0-e*Math.cos(t));function yc(t,e){let[o,n]=yo(t,e);return Math.atan2(r0-o,n0-n)}function wc(t,e){let[o,n]=Bn(t,bc*e);return{x:o,z:n,y:Lr,scale:1-e*bc/In}}function Uf(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Oo[n.index]},get target(){let f=n.memory;return f.bearing+f.sway*Math.sin(f.rate*o)},get delta(){return Rt(n.angle,n.target)},get near(){return Math.abs(n.delta)<=vc},get perfect(){return Math.abs(n.delta)<=ts},get score(){return n.points.reduce((f,c)=>f+c,0)+(n.points.length===Oo.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(f=>f===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:l,action:s,recover:r};function a(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function i(){let f=n.angle-os,[c,p]=Bn(f),h=-Math.PI/2-M0-f,u=q(n.turn*es/.52,-1,1)*Math.PI/2,d=h+u,m=t.resetCamera?d:t.a+q(Rt(t.a,d),-.16,.16);t.s.set([c,p,m,Math.abs(n.turn)*es,0])}function r(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?Oo[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,a(),i())}function l(f){if(t.sim.run(0,0,!1,!0,t.x-dt(t.z),!1),n.time+=et,n.feedback=Math.max(0,n.feedback-et),n.phase==="focus"){let c=q(f.turn||0,-1,1),p=Math.abs(n.delta);n.fine=!!f.brake,c&&(t.moving=!0),t.moving&&(t.time+=et),o+=et*(n.fine?.32:1);let h=n.fine?.216:.358+.852*q((p-.12)/.255,0,1),u=(!c||n.turn*c<0?9.6:5.35)*et;n.turn+=q(c*h-n.turn,-u,u),n.angle=Rt(0,n.angle+n.turn*et),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}i()}function s(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Oo.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,a();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let c=(Math.abs(n.delta)-ts)/(vc-ts);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*c))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}a(),i()}function Mc(){let t=new J;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,a=14701880;j(t,0,0,0,.18,.094,.049,e,.009),j(t,0,.036,0,.181,.019,.051,o,.005),j(t,-.026,.046,0,.049,.023,.044,e,.006),j(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let c of[-1,1]){j(t,c*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let p=0;p<5;p++)j(t,c*.092,.009-.009*p,-.012,.005,.003,.034,n,.001);j(t,c*.079,-.036,.018,.018,.009,.018,a,.002)}for(let[c,p,h,u]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])st(t,new re(c,c,p,32),new ut({color:u,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let c=0;c<3;c++)j(t,.06,.015-.015*c,.026,.007,.008,.004,n,.001);j(t,-.009,-.003,.026,.118,.071,.009,396313,.004),j(t,-.009,-.003,.031,.109,.063,.002,Bt(423293)),j(t,-.009,-.017,.032,.086,.012,.002,Bt(742760));for(let c of[-1,1])j(t,-.009+c*.029,-.003,.033,.002,.025,.001,Bt(9894108)),j(t,-.009,.014*c-.003,.033,.059,.002,.001,Bt(9894108));let i=new ot({color:13757303});j(t,-.009,0,.034,.015,.006,.001,i),j(t,.062,.026,.027,.008,.003,.003,i),lt(t);let r=j(t,.061,.049,0,.026,.01,.023,a,.003),l=new F,s=new F,f=1;return function(p,h,u,d){if(t.visible=h.stage===9,!t.visible)return;p.body!==t.parent&&p.body.add(t);let m=h.summer,g=1-q(Math.abs(m.turn)/.86,0,1);f+=(g-f)*(1-Math.exp(-u*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;i.color.set(m.near?10682334:16100707),r.position.y=.049-.004*x;let b=.295+.306*f+(d?.004*Math.sin(h.time*3):0),v=-.359-.059*f;t.position.set(0,b,v),t.rotation.x=.13*f-.06,p.head.rotation.x+=.132*f,p.head.rotation.y*=.42;for(let y of p.sides){let w=y.s;l.set(w*.089,b-.005,v+.001),s.set(w*.53,-1,.11),Us(y,l,s),y.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var Ef="#ffb442",Qf="#5fffe4";function kc(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let a=e?Ef:Qf;n.lineCap="round",n.lineJoin="round";function i(f,c=6,p=0){typeof f=="string"&&(f=new Path2D(f)),p&&(n.globalAlpha=p,n.fillStyle=a,n.fill(f)),n.shadowColor=a,n.strokeStyle=a,n.lineWidth=c*2.75,n.shadowBlur=c*3,n.globalAlpha=.24,n.stroke(f),n.shadowBlur=c,n.globalAlpha=.88,n.lineWidth=c*1.64,n.stroke(f),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=c*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(f)}function r(f,c,p,h,u){let d=new Path2D;d.arc(f,c,p,0,Math.PI*2),i(d,h,u)}function l(f,c,p){n.save(),n.translate(f,c),n.scale(p/10,p/10),i("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(i("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),i("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),i("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),i("M-235 183 Q-205 164 -176 183 T-118 183",3),l(175,-153,18),l(222,-114,8),l(-345,80,11)):(i("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),i("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),i("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),i("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),i("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),l(-240,-145,14),r(-191,-106,8,4),l(292,85,12));else if(t===1)if(e)i("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),i("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),i("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),i("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),l(-310,-122,19),l(194,170,10);else{i("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),i("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let f of[-155,153])r(f,115,36,8),r(f,115,10,5,.9);i("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),l(315,-84,19),l(289,-137,8)}else n.save(),e||n.rotate(Math.PI),i("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),i("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),i("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),i("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),r(-146,-84,8,5,1),r(-230,-129,7,4),r(-260,-166,14,4),l(206,-183,13),l(337,-68,10),n.restore();e?r(0,0,22,5):r(0,0,6,6,1);let s=new po(o);return s.colorSpace=We,s.anisotropy=4,s}var ns=696,rs=278,as=5.02,Tc=t=>360/Math.PI*Math.atan(.5*t/In);function Of(t,e,o,n){let a=n.width,i=n.height,r=new Uint8Array(a*i*4),l=new Rn(a,i,{colorSpace:We,samples:2}),s=o.clone();s.aspect=a/i,s.fov=Tc(as/s.aspect),s.updateProjectionMatrix();let f=t.getRenderTarget();try{t.setRenderTarget(l),t.render(e,s)}finally{t.setRenderTarget(f)}return t.readRenderTargetPixelsAsync(l,0,0,a,i,r).then(()=>{let c=n.getContext("2d"),p=c.createImageData(a,i);for(let h=0;h<i;h++)p.data.set(r.subarray(h*a*4,(h+1)*a*4),(i-1-h)*a*4);c.putImageData(p,0,0),n.dataset.kind="print"}).finally(()=>l.dispose())}function Yf(t,e,o){let n=Mc(),a=new J;a.name="Summer • glass negatives",t.add(a);let i=[],[r,l]=Bn(0,0),s=new pt(3.18,1.908,20,2);function f(m){m.uniforms.tankAxis={value:new v0(r,l)},m.vertexShader=`uniform vec2 tankAxis;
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
    `)}for(let m of[-1,1]){let g=new N(s,new ot({side:Z,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));g.material.onBeforeCompile=f,g.renderOrder=9+m,g.name=m>0?"Summer • amber":"Summer • sea",i.push(g),a.add(g)}let c=new Map,p=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function u(m,g,x,b,v,y){if(n(b,g,v,y),a.visible=g.stage===9,!a.visible)return;let w=g.summer,[T,k]=Bn(w.phase==="review"?w.angle:yc(x.x,x.z)+os,In);m.position.set(T,Lr,k),m.lookAt(r,Lr,l);let z=Math.max(5.23*m.aspect,p.matches?8.92:5.84);h!==z&&document.querySelector("#lens").style.setProperty("--printWidth",100*as/z+"vw"),h=z,m.fov=Tc(z/m.aspect);let C=w.target;for(let P=0;P<2;P++){let S=i[P],M=w.index*2+P;c.has(M)||c.set(M,kc(w.index,P===1)),S.material.map=c.get(M),S.material.opacity=.14+.85*q((Math.cos(w.delta)+.15)/.84,0,1);let A=wc(C,P===1?1:-1);S.position.set(A.x,A.y,A.z),S.rotation.y=vo+Math.PI+C,S.scale.setScalar(A.scale)}}function d(m,g){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=ns,x.height=rs,m.pictures.push(x);let b=o.domElement,v=2*In*Math.tan(g.fov*Math.PI/360),y=as/v*b.height,w=y*rs/ns;x.getContext("2d").drawImage(b,(b.width-y)/2,(b.height-w)/2,y,w,0,0,ns,rs),x.dataset.kind="frame",Of(o,e,g,x).catch(()=>{})}return{frame:u,expose:d}}var qr={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var zc=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var yt=t=>document.getElementById(t),ss=(t,e)=>{let o=yt(t);o.textContent!==e&&(o.textContent=e)};function Xf(t,e,o){let n=t.stage===9&&t.summer,a=yt("focusHUD");if(n&&!yt("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=zc,document.head.append(h)}if(co&&co!==t.summer&&Sc(),!n&&a.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),a.hidden=!n,!n){yt("stick").dataset.cue="",yt("use").classList.remove("framed");return}let i=n.phase==="review",r=n.near||i,l=n.delta>0;a.classList.toggle("review",i),a.classList.toggle("centred",r),a.classList.toggle("precise",n.perfect),yt("retake").hidden=!i,yt("use").classList.toggle("framed",r),yt("stick").dataset.cue=r?"":l?"KeyD":"KeyA";for(let[h,u]of[...yt("focusDots").children].entries())u.classList.toggle("lit",n.points.length>h),u.classList.toggle("active",h===n.index);let s=n.feedback>0&&!r,f=i?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:r?n.perfect?"은빛 초점":"초점이 맞았어요":s?l?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":l?"오른쪽으로　→":"←　왼쪽으로";ss("focusHint",f);let c=Math.tanh(n.delta*1.45);yt("focusBar").style.setProperty("--aim",(50+c*47).toFixed(2)+"%");let p=i?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":r?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";ss("focusCue",p),yt("lens").classList.toggle("blink",o&&i&&n.time<.19)}function Jf(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",a="#233f4a",i="#006d68",r="#ed6438";function l(g,x,b,v,y){o.fillStyle=y,o.fillRect(g,x,b,v)}function s(g,x,b,v,y=a,w=650,T=975,k="ui"){o.fillStyle=y,o.font=w+" "+v+"px "+k+", Arial, sans-serif",o.fillText(g,x,b,T)}function f(g,x,b){l(g,x,b,2,"#96a49b")}l(0,0,1080,1350,"#faf4df"),l(0,0,1080,15,i),s("심야선    /    여름 우편국",50,67,25,i,850),s("TEHERAN–RO    •    SEOUL     05",675,66,22,i,850,355,"Arial"),f(50,87,980),s("유리 속의 여름",48,167,71,n,850),s("윤해솔    ×    윤별",747,157,29,a,700,283);let c=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let g=0;g<3;g++){let x=202+g*291,b=g===1,v=b?50:746,y=x+35;o.drawImage(t.pictures[g],b?334:50,x,696,278),l(v,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][g]),s("0"+(g+1),v+26,y+12,31,b?i:a,850),s("+"+t.points[g],v+194,y+10,25,a,700),s(Oo[g].title,v+26,y+72,35,n,840,236),f(v+26,y+94,230),c[g].forEach((w,T)=>s(w,v+26,y+143+38*T,25,a,580,233))}f(50,1090,980),s("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),s("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,i,680,697),s("심야선    /    "+t.score+"점",50,1294,28,n,800),s("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,a,650,364);let p=qr.rows.length,h=Math.floor(240/(p+8)),u=(p+8)*h,d=1030-u,m=1111;return l(d,m,u,u,"#fff"),qr.rows.forEach((g,x)=>{for(let b=0;b<p;b++)g[b]==="1"&&l(d+h*(b+4),m+h*(x+4),h,h,n)}),l(0,1339,1080,11,r),e.toDataURL("image/jpeg",.955)}function $f(){let t=yt("photoSheet"),e=yt("printShot"),o=yt("photoSave");if(t.open||!yt("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),a=o.textContent,i=e.alt;t.setAttribute("aria-label","엽서 미리보기"),yt("photoClose").onclick=()=>t.close(),e.alt=yt("keepsake").alt,e.src=o.href=yt("savePrint").href,o.download=yt("savePrint").download,o.textContent="엽서 저장 ↓",yt("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=i,o.textContent=a,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var co;function Sc(){yt("keepsake").removeAttribute("src"),yt("savePrint").removeAttribute("href"),co=null}function tp(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(yt("summerCard").hidden=!n,n&&co!==o){let i=Jf(o);yt("keepsake").src=i,yt("savePrint").href=i,yt("copyMission").dataset.link=qr.address,yt("viewPrint").onclick=$f,co=o}if(co&&co!==o&&Sc(),e!=="end"||o?.phase!=="done")return;yt("panel").querySelector("h2").textContent="한 정거장 더",ss("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let a=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(i=>Ps[i]).join(" · ")+"</div>":"";yt("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([i,r])=>"<span><strong>"+r+"</strong>"+i+"</span>").join("")+"</div>"+a}var jc={};Xc(jc,{actRescue:()=>i1,alleyEnding:()=>Bc,alleyHUD:()=>Ic,echoAction:()=>Ha,echoCoach:()=>Ac,echoControls:()=>_1,echoDestination:()=>j1,echoEnding:()=>qc,echoHUD:()=>Lc,echoPrompt:()=>D1,echoText:()=>Pc,endingShot:()=>z0,instructions:()=>Cc,loadSide:()=>u1,openPaper:()=>Ea,paperAction:()=>Q1,paperCoach:()=>X1,paperControls:()=>Y1,paperPrompt:()=>U1,paperRoute:()=>Ge,paperText:()=>Z1,rescueControls:()=>c1,rescuePrompt:()=>_o,rescueTarget:()=>kr,rescueText:()=>f1,resetRescue:()=>Mr,restartEcho:()=>Ar,rollCredits:()=>G1,saveSide:()=>p1,startEcho:()=>q1,startRescue:()=>Aa,updateEcho:()=>N1,updatePaper:()=>K1,updateRescue:()=>l1});function ep(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return An(e,e.truck.z+e.truck.v*.44);case"pass":return $t+Ot[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return ie[Ke(e.primary)].lane;default:return 0}}function Ac(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=ep(t),a=t.steeringAssist&&t.lane!==null?-t.lane:dt(t.z)-t.x;if(n&&Math.abs(n-a)>1.93){let i=n>a;return{code:i?"KeyD":"KeyA",msg:(i?"→ ":"← ")+(e?"한 번":"짧게 "+(i?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&Ir(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function Pc(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",a=n+"   ·   "+o+" / 3",i=dt(t.z)-t.x;if(e.phase==="seek"){let r=Math.round(Ir(t)),l=t.z<Ot[o].open&&r<=56;return[a,Math.abs(i-Ze(e))>1.86?"발신차 뒤로 이동":r>51?"발신차 따라잡기":l?"속도 유지":"신호 수신 중",l?"수신 구간까지  "+Math.ceil(Ot[o].open-t.z)+" m":"간격  "+r+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[a,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[a,(Ot[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[a,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+ie[q0(t)].name+"  ·  "+Math.max(0,Math.round(L0-t.z))+" m"]:e.phase==="bonus"?[n,ie[Ke(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(so-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(Cr-t.z))+" m"]}var Xe=t=>document.getElementById(t),D0=(t,e)=>{Xe(t).textContent!==e&&(Xe(t).textContent=e)};function Cc(t,e){let o=t.rescue;if(ve(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let i=n.direction>0?"D":"A";return{code:"Key"+i,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+i)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||_o(t)==="같이 탑승")||o.phase==="trail"&&zt(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+_o(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function Ic(t,e){let o=t.stage===6?t.rescue:null;Xe("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let a=o.next,i=ve(o);if(Xe("turnPanel").classList.toggle("onFoot",!i),i){let r=a?a.enter-o.u:1/0,l=r<=55&&!o.locked&&!o.manual;D0("turnLead",o.leg?"귀환":"수색"),D0("turnStatus",o.safe+" / 7"),Xe("turnRange").hidden=!l,Xe("turnPanel").classList.toggle("confirmed",o.locked),l&&(Xe("turnNeedle").style.left=q((55-r)*100/55,.5,99.5)+"%"),D0("turnName",o.locked?"방향 입력 완료":a?(a.direction===1?"↱  ":"↰  ")+eo(a.direction)+"  "+Math.max(0,Math.round(r))+" m":o.leg?"219번 정류장":"달빛 사진관")}else D0("turnLead","보리"),D0("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),Xe("turnRange").hidden=!0,D0("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Bc(t){let e=t.rescue;Xe("panel").querySelector("h2").textContent="마지막 승객",D0("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),D0("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(a=>a>=8).map(a=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][a-8]);Xe("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([a,i])=>"<span><strong>"+i+"</strong>"+a+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var xe=t=>document.getElementById(t),is=(t,e)=>{xe(t).textContent!==e&&(xe(t).textContent=e)};function Lc(t){let e=t.echo,o=t.stage===7;if(xe("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,a=n==="ready",i=n==="pass",s=n==="route"?q0(t):n==="bonus"?Ke(e.primary):null,f=Ot[e.index],c=n==="seek"&&Math.abs(Ze(e)-$t)>2.15,p=a?"접속 가능":i?f.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?c?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";xe("echoHUD").dataset.tone=s||(a||i?"active":n),is("echoLabel",p),xe("echoLabel").hidden=!!s,xe("echoValue").hidden=!!s,xe("echoOptions").hidden=!s,s&&(xe("echoStation").classList.toggle("marked",s==="station"),xe("echoShuttle").classList.toggle("marked",s==="shuttle"));let h=i?1-e.readTime/7.5:c?Math.min(1,e.tracking/1.325):a?1:e.cached||e.hold;xe("echoProgress").hidden=!!s||n==="return"||n==="home",xe("echoFill").style.width=100*h+"%",is("echoValue",i?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let u=0;u<3;u++)xe("packets").children[u].classList.toggle("read",u<e.index)}function qc(t,e,o){let n=t.echo,a=n.primary==="station";xe("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":a?"한 층의 불빛":"막차는 간다",is("story","유령 주파수  ·  "+ie[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let r=(a?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([c,p])=>'<div class="quote"><span class="portrait" data-face="'+Ur[c].tile+'"></span><div><b>'+Ur[c].name+"</b><p>"+p+"</p></div></div>").join(""),l=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",s='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+l+"</p></div></div>",f=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);xe("outcome").innerHTML=r+s+f+e}var Dc=["ok.1dy.24a.2tg.3w8.4nm.590.5zi.6ku.78a~ABcikgPBc6kgQBeSkgQBgikgQBjykgfBsakgfB4CkgfCGqkggCYakgbCpSkgjDA6kg_Dr6kg-EWSkg-FAikg_FrikgtGKSkeIGPqoaJGVyxWQGgjGXNGpTSaPGzjadTHAbff-HqzhhLHyTcmMH6bOrUIIC3nUIVqrjXIlamhnJACkgMJIKfnMJQSRrTJdR6nUJq5ujXJ6hohnKVJng-K_hmgbLR5ngJLYBpcOLhh2VNLqSHXMLyaTaOL76bcPMGKgeVMUajf_M_akgUNMakgKNS6nbNNbi0VTNoTMYMNwbVbNN5TbdmOTLhg-O9jhg_PojhgsQGjhiJQMrcmJQSzSrIQYLFvLQfiuyKQmSYwIQrqKtMQzx6oNQ8pxkYRNBphnRnpng-SR5mg_S85mglTWBmgZTl5mgaT0xmgJT55pbNUBZ1UPUKCIVMUQyUZOUYaccQUgigeVUqSjfbU1SkgjVBKkgTVHKkgLVKyhqHVNabvJVQyQyRVXh8tNVdByoNVjBskSVsBohSV2BngdWHpmgZWYZmgIWdxodIWjRtYJWpR4VVW3aRZMW_qZcNXIaeeXXYKifnXyykg_Ydykg-ZICkg_ZzCkg-adakgxa-6kgObIapaNbRK4VUberPZNbnbYcQbybde-ccbhgZcsDhgMczbdmNc7zOuNdES0yPdOSTvNdXB_qPdhRylTduRqi_eZRmg-fDpmg_fuhmgMf2xraNf_h5VTgMSQZTgZKcdYgpiifmhDikg_huikgLh2CkgLh9ioaOiG64VOiQbJYMiYjUbYiozdemjCzhg_jtzhgOj3TelNkALQrSkMa6oRkX6ukeksamhKkzSilMk7aWrLlC6HqNlLx5nOlVRwkPlfhqiUltJniKlz5hoLl7ZTrUmJA8nWmYAvjYmoYrhmnCYpg_ntYpg-oXopgUolQpeLosowYNo1JBSSo_xkNNpHB8QNpN6NVJpSyYSKpYapPSpi7GVMpqDSZNpyTacQp87efVqLThg_q2LhghrMzigdrgjjgLroDihLrvjemOr5DNrOsCi8oNsLSxlYsbqoins2SkgbtIykgKtPqikKtWaboPtgiIqOtp55nNtyxxkQt9priUuLRoh-u1pmg-vf5mg_wK5mgmwk5mhYw1Rkg","nq.1d4.23i.2ss.3ve.4my.58e.5yw.6k6.77m~ABcikgPBdCkgQBeqkgQBhakgQBlKkgPBpqkgPBvCkgQB1ikgQB9CkgeCNCkggCgqkg-DKqkg_D1qkg-Ef6kg-FKKkg_F1KkgLF8qleIGCCpaOGLa5VPGVjLYOGfDWbYGvbefnHJ7hguHpThhIHuzelIH0LWqSIAa_pMIIi0mOISKsjSIeanhaIwKkgKI3CilNI_yVrNJIqEqNJRh3mNJaZvkQJlRqiUJy5oh-KdJmg-LHhmgNLQZngMLYhraNLhR6VNLqCKXMLyKVaYMCagemMcSjg_NGqkgKNM6leINSCpZNNai4VQNlTMYPNvbXcYN_zefmOZrhg-PEDhg_Pu7hgaQArhgLQILelMQQTRsNQZC5xQQjyWwNQsiBqPQ2pzlSRC5riXRSpohoRt5mg-SYRmg_TDJmgiTZ5mgcTqpmgNTx5mgLT4BqZOUAJ6TNUHiLWLUNqVZMUUCbbNUaqgdTUjiifTUrijgcU1ykgiVAykgIVDSkhIVF6hpHVIicvJVMCRyPVR5_uPVYRyoYVkJpiTVupngTV6BmguWYpnfIWeJqbIWjhxWRWu6HXNW3yUaPXB6cdSXOKhf-X4akg_Yjakg-ZNykg-Z4Ckg-aiSkgma8SkgGbASleJbGaqZKbNK1VPbXTIXNbgDUbPbqTbdTb3LffmcQ7hgYcgThgOcojhgFcrjhjMcyzZpMc6bHwMdCKtzIdHibxNdQSFrNdZB2nQdkBtjUdxpph_ecpmg-fG5mgzfppmgLfxJpbPf7R5VVgJaSZNgSSacOgbyfeXgrajfnhGCkg-hwSkgNh5KoaNiB63VSiODMYSiaTZcYiqjffmjEjhg4jqrhgHjvjgjJj1raoLj9DNrUkKq2nWkZqqjWkoqmhKkviimNk4SUrSlEh9oVlSxukbllRohOluxhnMl25TrUmEg8nOmOAykQmZAti-nDQpg_nuQpg-oYgpgPoioqdMoqw0WIov4_SJo1ZQOSo_p0OJpEiCSKpJ6OVJpOyZSLpU6sPNpcrCULpjTPYLpqTXbNpy7demqMzhg_q3zhghrOTigdriDjgNrq7fmNrzrQrSr_66oSsMKtkYscimhns3KkgVtFakgLtM6hlOtWaTqQthKAoNtqB1lNtyxujkuLZng-u1pmg-vf5mg_wK5mgmwkxmhYw1Jkg","o4.1di.23y.2t6.3w0.4ni.58w.5ze.6ke.77s~ABcikgPBdCkgQBeakgQBg6kgQBkSkgPBoakgQBtqkgfB6KkgeCJSkggCcKkg-DF6kg_Dw6kg-EbKkg-FFikg_FwikgYGA6kgJGHCmcOGQi0VPGajHXMGirSaOGsLadlHFbgg-HvzhgMH37cmMIADOrTINC4nTIZ6sjSImSnhaI4CkgJI-KikJJESbpKJLCOrLJSiApKJZZ3mOJi5vjSJvJph-KZhmg-LD5mgMLMBmgMLUJraOLdp7VNLmaLXMLuiWbYL-6gemMYyjg_NDakgWNRKkgKNXSnbNNfi0VRNq7KYMNzDUbNN77adlOVLgg-O_bhg_PqbhgZP7jhgLQDDelNQL7PsNQUi3yQQfSUvNQoCAqPQyRylSQ-hriXRORohoRphmg-ST5mg_S-5mgkTXJmgaTnZmgcT25mgJT7xobNUDB0UMUJyEUNURCRYOUYabbQUgageUUpqjfcU0ykgiVASkgXVHakgKVKqhpHVNKcvIVQSSyPVWKAvNVbp0pNVhptlSVqxohSV05ngbWFpmgjWdRnfLWkxsZLWsJ5VUW5qRZVXH6ddXXXqifnXySkg_YdSkg-ZHqkg-Zx6kg-acSkg2bBKkgJbHSmcIbMqsYIbSC1VVbgLOZMboTXcNbxLceYcBjgfmcbLhgdctLhgKczLflMc6rUsMdCa_xJdISqzJdOSXwMdWaDrOdf51mSdsJsiXd75ohoeXRng-fBhmgxfjBmgNfr5raNf0p5VVgCySZNgLqacQgWige-hAykg_hrykfLhzSpaMh7a3VTiILNZUiVzadYimLffmjADhg_jrDhgNjz7hiJj6LcmOkDrMrNkMa8oNkVSxlQkgSqiUkt6mhIkzakkJk5icpKlASPrMlIaApLlP52mXlfpriIllBnmIlqhfqHlvRVsLl2xGqMl-46nOmIgykSmUwsh-m_Apg_nqApg-oUYpgXokApgLorYtbNo0A7UPo9JWOkpRieNMpY63RHpdbDUIpibMXLppzWbNpyjcdmqMjhg_q3bhghrODigdrhzjhMrqDdnMryDPrTr-64nTsL6sjYscSmhns26kgStDKkgMtLagmOtU6RqSthB8nNtpxzlNtyptjkuLRng-u1hmg-vf5mg_wK5mgmwk5mhYw1Rkg"];var Rc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Vc=qe[qe.length-1].z,Hc=250,jr=10800,np=3600*60;function _c(t){return t.map(e=>(e.tick*2+ +e.miss).toString(36)).join(".")}function fs(t){if(typeof t!="string"||t.length>52||!/^[a-z0-9.]+$/.test(t))return null;let e=t.split(".");if(e.length!==qe.length)return null;let o=0,n=0,a=[];for(let i=0;i<e.length;i++){let r=parseInt(e[i],36),l=Math.floor(r/2),s=!!(r%2),f=qe[i].z-(i?qe[i-1].z:74);if(!Number.isSafeInteger(r)||r.toString(36)!==e[i]||l-o<Math.floor(f*.88)||l>np)return null;n+=s?300:0,a.push({tick:l,miss:s,total:l+n}),o=l}return a}function ps(t){return[t.x,t.z,Rt(Math.PI,t.a)]}function Yo(t){return Rc[t&63]}function cs(t,e){let o="",n=0;function a(l){let[s,f,c]=t[l],p=Math.round(f*10),h=Math.round((s-dt(f))*16)+256,u=Math.round(Rt(be(f),c)*70)+32;return!Number.isFinite(p+h+u)||p<0||p>=32768||h<0||h>=512||u<0||u>=64||l-n>63?!1:(o+=Yo(l-n)+Yo(p>>9)+Yo(p>>3)+Yo(p<<3|h>>6)+Yo(h)+Yo(u),n=l,o.length<=6*Hc)}let i=t.length-1;if(!a(0))return"";let r=[i];for(;r.length;){let l=r.pop(),s=l-n,f=e,c=-1,[p,h,u]=t[n],[d,m,g]=t[l];if(s>63){let x=Math.ceil(s/63);c=n+Math.round(s*Math.floor(x/2)/x)}else for(let x=n+1;x<l;x++){let b=(x-n)/s,[v,y,w]=t[x],T=Math.max(Math.abs(v-p-b*(d-p))/.1,Math.abs(y-h-b*(m-h))/.34,Math.abs(w-u-b*(g-u))/.024);T>f&&(f=T,c=x)}if(c>=0)r.push(l,c);else if(!a(l))return""}return o}function Nc(t){return!t||t.length<2||t.length>jr+1?"":cs(t,1)||cs(t,1.6)||cs(t,2.2)}function ls(t,e){return(e.z-t.z)/(e.t-t.t)}function us(t,e){if(!e||typeof t!="string"||t.length>Hc*6||t.length<12||t.length%6||!/^[\w-]+$/.test(t))return null;let o=[],n=0,a,i=r=>Rc.indexOf(t[r]);for(let r=0;r<t.length;r+=6){let l=i(r),s=((i(r+1)<<9)+(i(r+2)<<3)+(i(r+3)>>3))/10,f=(((i(r+3)&7)<<6)+i(r+4)-256)/16,c=dt(s)+f,p=be(s)+(i(r+5)-32)/70;if(n+=l,a){if(!l||n>jr||s<50||s>Vc+1.5||s<a.z||f>-.3||Math.hypot(c-a.x,s-a.z)>l*1.14+.16)return null}else if(l||s!==74||Math.abs(f+5.75)>.1)return null;a={x:c,z:s,a:p,t:n,v:0},o.push(a)}if(n!==e.at(-1).tick||Math.abs(a.z-Vc)>1.2)return null;for(let r=1;r<o.length-1;r++){let l=ls(o[r-1],o[r]),s=ls(o[r],o[r+1]);l>0&&s>0&&(o[r].v=2*l*s/(l+s))}a.v=ls(o.at(-2),a);for(let[r,l]of e.entries()){let s=hs(o,l.tick);if(!s||Math.abs(s.z-qe[r].z)>3.5)return null}return o}function Gc(t,e,o,n,a,i){let r=e-t,l=((1-a)*(o-r)+a*(r-n))*a*(1-a);return t+r*a+Math.max(-i,Math.min(i,l))}function hs(t,e){if(!t||!Number.isFinite(e)||e<0||e>t.at(-1).t)return null;let o=0,n=t.length-1;for(;n-o>1;){let c=o+n>>1;t[c].t>e?n=c:o=c}let a=t[o],i=t[n],r=i.t-a.t,l=(e-a.t)/r,s=Gc(a.z,i.z,a.v*r,i.v*r,l,.19);return{x:Gc(a.x,i.x,-Math.tan(a.a)*a.v*r,-Math.tan(i.a)*i.v*r,l,.064),z:s,a:Math.PI+a.a+(i.a-a.a)*l}}var Wc=t=>"nightline-pace-1-"+t,Je=t=>(t/60).toFixed(2);function ds(t,e,o,n){if(!o)return"";let a=new URL(t),i=e.vehicleId,r=new URLSearchParams({mission:"pace",ride:ws[i],paint:e.paint[i]});return e.lighting===2&&e.precip===3&&r.set("weather","shower"),e.lighting===1&&e.precip===1&&r.set("weather","sunset"),n&&r.set("lite","1"),a.search=r.toString(),a.hash="lap="+o,a.href}function Dr(t,e="friend"){if(typeof t!="string"||t.length>1560)return null;let[o,n,a]=t.split("~"),i=fs(o);if(!i||a!==void 0)return null;let r=n?us(n,i):null;return{key:r?t:o,kind:e,splits:i,frames:r,total:i.at(-1).total}}function ms(t,e){try{return Dr(e.getItem(Wc(t)),"best")}catch{return null}}function xs(t){return/^#lap=[\w.~-]+$/.test(t)&&t.length<=1565?Dr(t.slice(5)):null}function Fc(t,e,o,n){if(!e)throw Error("Missing pace line");t.startTrial(!1);let a=t.vehicleId,i=[],r=[ps(t)],l=o||e,s=ms(a,n);return t.pace={car:a,rival:l,prior:s,splits:i,line:e,delta:null,lastTick:0,hide:!1,label:l.kind==="friend"?"친구":l.kind==="best"?"나":"별",toggle(c){this.rival.frames?(this.hide=!this.hide,c.notify(this.hide?"기록차 꺼짐":"기록차 켜짐 · 충돌 없음")):c.notify("목표 "+Je(this.rival.total)+"초")},words(c){let p=this.delta,h=l.kind==="best"?"내 기록":this.label+"의 기록",u=(c.time+c.penalties).toFixed(1)+"초";return[c.gate+1+" / 10　·　삼성역",p===null?h+" "+Je(l.total)+"초":p===0?"같은 기록":Je(Math.abs(p))+"초 "+(p<0?"앞섬":"뒤짐"),c.moving?"합계 "+u+"　벌점 +"+c.penalties:"출발하면 측정  ·  누락 +5초"]},sample(c){!r||!c.moving||(r.length>jr||c.mission.recoveryCount||c.vehicleId!==a?r=null:r.push(ps(c)))},stamp(c,p){let h=Math.round(c.time*60),u=h+c.penalties*60,d=i.length;i.push({tick:h,miss:p,total:u}),this.delta=u-l.splits[d].total,this.lastTick=h},finish(c){let p=_c(i),h=fs(p),u=i.at(-1).total,d=c.vehicleId===a&&!c.mission.recoveryCount;if(this.won=u<l.total,this.record=d&&(!s||u<s.total),this.booked=!1,this.saved=!1,this.key="",h&&c.vehicleId===a){let m=Nc(r),g=us(m,h);if(this.key=p+(g?"~"+m:""),this.hasTrail=!!g,this.record)try{n.setItem(Wc(a),this.key),this.saved=!0}catch{}}r=null,d&&u<e.total&&c.hits===qe.length&&!c.mission.collisions&&(this.booked=!0,c.reward(24,!0))}}}var Uc={getItem(t){return localStorage.getItem(t)},setItem(t,e){localStorage.setItem(t,e)}};function rp(t,e="line",o=""){let n=Dr(Dc[t.vehicleId],"line"),a=e==="again"&&t.pace?.car===t.vehicleId?t.pace.rival:e==="best"?ms(t.vehicleId,Uc):e==="link"?xs(o):null;return Fc(t,n,a,Uc)}function ap(t,e,o){let n=t.cabin,a=[];n.updateWorldMatrix(!0,!0);let i=new Pt().copy(n.matrixWorld).invert(),r=(c,p)=>{let h=new nt;for(let u of["position","normal"])h.setAttribute(u,c.attributes[u]);c.index&&h.setIndex(c.index),a.push({geometry:h,matrix:p})};n.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.normal||c.isSkinnedMesh||c.isInstancedMesh)return;let p=c.material;p!==t.paint&&!(p.transparent&&p.opacity>.12&&!p.map&&!p.isMeshBasicMaterial)||r(c.geometry,new Pt().multiplyMatrices(i,c.matrixWorld))});let l=Jo[e];for(let c of[l.front,l.back]){let{radius:p,width:h}=qs(l,c),u=c>0?l.rearTrack:l.frontTrack,d=new re(p,p,h,28).rotateZ(Math.PI/2);for(let m of[-1,1])r(d,new Pt().makeTranslation(m*u,p,c))}let s=_s(a),f=new N(s,o);return f.name="Eastbound recording",f.renderOrder=7,f}function sp(){return new It({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`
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
    }`})}function gs(t,e){let o=document.createElement("canvas");o.width=t,o.height=e;let n=new po(o);return n.colorSpace=We,{ctx:o.getContext("2d"),texture:n}}function bs(t,e,o,n,a,i,r,l=!1){let s=new N(new pt(o,n),new ot({map:e,depthWrite:!1,transparent:!0,side:Z}));return s.position.set(a,i,r),s.rotation.y=Math.PI,l&&(s.rotation.x=-Math.PI/2),t.add(s),s}function ip(){let t=new J;t.name="219 · timed gate";let{ctx:e,texture:o}=gs(768,144),n=bs(t,o,7.96,1.49,0,5.1,0),a=gs(512,256),i=a.ctx,r=i.createLinearGradient(0,0,0,256);r.addColorStop(0,"#c7ff58a8"),r.addColorStop(.56,"#bfff671e"),r.addColorStop(1,"#bfff6700"),i.fillStyle=r,i.fillRect(0,0,512,256),i.fillStyle="#edffae",i.fillRect(0,2,512,8),i.fillRect(0,16,512,3);for(let h=0;h<3;h++)i.strokeStyle="rgba(222,255,157,"+(1-h*.28)+")",i.lineWidth=8,i.beginPath(),i.moveTo(160,80+h*70),i.lineTo(256,38+h*70),i.lineTo(352,80+h*70),i.stroke();bs(t,a.texture,7.18,5.2,0,.039,-2.58,!0);let l=gs(128,512),s=l.ctx,f=s.createLinearGradient(0,0,128,0);for(let[h,u]of[[0,0],[.25,.17],[.4,.54],[.5,.98],[.6,.54],[.75,.17],[1,0]])f.addColorStop(h,"rgba(192,255,75,"+u+")");s.fillStyle=f,s.fillRect(0,0,128,512);for(let h of[-1,1])bs(t,l.texture,1.16,5,h*3.6,2.5,-.012);let c=-1;function p(h){if(h===c)return;c=h;let u=h===qe.length-1;e.clearRect(0,0,768,144),e.fillStyle=u?"#ffdb55":"#d5ff57",e.beginPath(),e.roundRect(4,9,760,128,38),e.fill(),e.fillStyle="#12182a",e.beginPath(),e.roundRect(12,17,744,112,32),e.fill(),e.textAlign="center",e.textBaseline="middle",e.fillStyle=u?"#ffdb55":"#d5ff57",e.font="900 italic 91px Arial",e.fillText(u?"FINISH":"0"+(h+1),384,79);for(let d of[-1,1]){if(e.save(),e.translate(384,0),e.scale(d,1),u)for(let m=0;m<5;m++)for(let g=0;g<4;g++)(m+g)%2===0&&e.fillRect(205+m*25,23+g*25,25,25);else{e.beginPath(),e.roundRect(128,68,107,9,4),e.fill();for(let m of[258,303])e.beginPath(),e.moveTo(m,28),e.lineTo(m+26,28),e.lineTo(m+1,73),e.lineTo(m+26,118),e.lineTo(m,118),e.lineTo(m-25,73),e.fill()}e.restore()}n.material.map.needsUpdate=!0}return{gate:t,reset:p}}function cp(t,e){let o=sp(),n=[],{gate:a,reset:i}=ip();e.add(a);let r;return function(s,f,c,p){r&&(r.visible=!1);let h=s.stage===5&&s.pace;if(a.visible=!!h,!h||(i(s.gate),h.hide))return;let u=h.rival.frames,d=hs(u,c);if(!d)return;let m=Math.hypot(d.x-s.x,d.z-s.z);m<2.6||m>132||d.z<s.z-22||(r=n[s.vehicleId],r||(r=n[s.vehicleId]=ap(f,s.vehicleId,o),t.add(r)),r.visible=!0,o.uniforms.fade.value=q((m-2.6)/4,0,1)*q((132-m)/33,0,1)*(p?.78:1),r.position.set(d.x,.028,d.z),r.rotation.y=-d.a)}}var Ec=`#paceStrip {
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
`;var lo=t=>document.getElementById(t),Ko=(t,e)=>{t.textContent!==e&&(t.textContent=e)},Ln,Re,Oc,d0,Yc,Kc,Vr=0;function Zc(){if(Re)return;let t=document.createElement("style");t.textContent=Ec,document.head.append(t),Re=document.createElement("div"),Re.id="paceStrip",Re.setAttribute("aria-hidden","true"),Oc=Array.from({length:10},()=>Re.appendChild(document.createElement("i"))),lo("mission").append(Re),d0=kt(lo("hud"),"aside"),d0.id="paceIntro",d0.setAttribute("role","status");let e=kt(d0,"span","portrait");e.dataset.face="1";let o=kt(d0,"div");Yc=kt(o,"b"),Kc=kt(o,"p")}function fp(t){if(!t.pace&&!Re)return;let e=t.stage===5&&t.pace;if(e&&!Re&&Zc(),!!Re){if(!e){Ln&&(Ln=null,Re.hidden=d0.hidden=!0,document.body.classList.remove("pacing"));return}if(d0.hidden!==t.moving&&(d0.hidden=t.moving),!(e===Ln&&Vr===t.gate)){if(Re.hidden=!1,document.body.classList.add("pacing"),e!==Ln){let o=e.rival.kind==="line",n=e.rival.kind==="friend";d0.querySelector("span").hidden=!o,Ko(Yc,o?"윤별　·　야간 연습":n?"친구의 도전":"내 최고 기록에 도전"),Ko(Kc,o?"언니, 파란 차가 내 기록이야. 삼성역에서 만나!":e.rival.frames?"파란 차와 함께 연두색 문 열 개를 지나세요.":"게이트마다 두 기록의 차이를 알려 드려요.")}Ln=e,Vr=t.gate,Oc.forEach((o,n)=>o.className=n>Vr?"":n===Vr?"pending":e.splits[n].miss?"miss":"ok")}}}function kt(t,e,o,n){let a=document.createElement(e);return n!==void 0&&(a.textContent=n),o&&(a.className=o),t.append(a),a}function vs(t,e,o,n){let a=kt(t,"button",null,o);return a.id=e,a.type="button",a.onclick=n,a}var Qc=t=>t===0?"동점":Je(Math.abs(t))+"초 "+(t<0?"앞섬":"뒤짐");function pp(t,e,{begin:o,copy:n,cancelCopy:a,address:i,lite:r}){let l=t.pace,s=lo("panel"),f=!!(l&&t.trialResult&&e==="end");if(s.classList.toggle("paceEnd",f),!l||(e==="pause"&&t.stage===5&&Ko(lo("story"),"역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. "+(l.rival.frames?"파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. ":"친구가 보낸 구간 시간을 기준으로 비교합니다. ")+"차를 교체하면 새 기록을 시작합니다."),!f))return;lo("shareGame").hidden=!0,Zc();let c=l.rival,p=l.splits.at(-1).total,h=c.kind==="best"?"내 최고 기록":l.label+"의 기록",u=l.record&&l.saved;Ko(s.querySelector("h2"),u&&l.prior?"최고 기록 경신":"삼성역 도착");let d=p===c.total?"같은 시간에 도착했어요":p<c.total?"조금 빠른 걸? 다음엔 운전도 부탁할게.":t.hits<10?"문을 놓치지 마. 하나에 오 초야!":t.mission.collisions?"부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.":t.mission.boosts?"한 번 더 달릴까? 가로등 켜지는 길을 따라와.":"길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!";Ko(lo("story"),c.kind==="line"?"윤별　“"+d+"”":h+"과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.");let m=lo("outcome"),g=m.querySelector(".reward");m.replaceChildren();let x=kt(m,"section","paceCard"),b=kt(x,"div","raceHead"),v=kt(b,"div");kt(v,"span","",t.vehicle.name+"　·　"+t.hits+" / 10 성공"),kt(v,"b","",Je(p)+"초");let y=kt(b,"div");kt(y,"span","",h+"  "+Je(c.total)+"초"),kt(y,"b",p<=c.total?"ahead":"behind",Qc(p-c.total));let w=kt(x,"div","paceGates");w.setAttribute("role","group"),w.setAttribute("aria-label","구간별 기록");let T=kt(x,"div","paceDetail"),k=P=>{let S=l.splits[P],M=S.total-c.splits[P].total;Ko(T,P+1+"번 "+(S.miss?"누락 +5초":"통과")+"　"+Je(S.total)+"초　·　"+Qc(M));for(let[A,L]of[...w.children].entries())L.setAttribute("aria-pressed",String(A===P))};for(let[P,S]of l.splits.entries()){let M=kt(w,"button",S.miss?"failed":S.total<=c.splits[P].total?"early":"late",P+1);M.setAttribute("aria-label",P+1+"번 "+(S.miss?"게이트 누락":"게이트 통과")),M.onclick=()=>k(P)}if(k(9),kt(x,"p","paceTotal","주행 "+Je(p-t.penalties*60)+"초 + 벌점 "+t.penalties+"초　·　충돌 "+t.mission.collisions+"회"),g)m.append(g);else if(!l.booked){let P=t.mission.collisions?"충돌 없이 완주하기":t.mission.recoveryCount?"도로 복귀 없이 완주하기":t.hits<10?"빠진 게이트 채우기":Je(l.line.total)+"초 안에 들어오기";kt(m,"p","paceTip","빛보다 한 발　·　"+P)}let z=kt(m,"div","paceActions"),C=kt(z,"div","paceAgain");if(vs(C,"paceRetry","다시 달리기",()=>o("again")),(u||l.prior)&&vs(C,"paceBest","내 기록과 대결",()=>o("best")),l.key){let P=ds(i,t,l.key,r),S=ds(i,t,l.key.split("~",1)[0],r),M=P,A=vs(z,"paceShare","도전 링크 복사",()=>n(M,A));if(A.setAttribute("aria-live","polite"),l.hasTrail){let L=kt(z,"label","shareTrace"),B=kt(L,"input");B.type="checkbox",B.id="shareTrace",B.checked=!0,kt(L,"span",null,"게임 속 주행 경로 포함");let V=kt(z,"p","paceNote","차와 구간 시간도 함께 보내요.");B.onchange=()=>{a(),M=B.checked?P:S,A.textContent=B.checked?"도전 링크 복사":"짧은 링크 복사",V.textContent=B.checked?"차와 구간 시간도 함께 보내요.":"차와 구간 시간만 보내요."}}else kt(z,"p","paceNote","차와 구간 시간만 공유해요.")}l.record&&!l.saved&&kt(m,"p","paceNote","기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.")}export{Tf as alleyDecor,pf as callCamera,lf as callHUD,H2 as castView,of as createGarage,wa as createHead,ql as drivingSuit,wf as echoScene,Sr as equipWheel,Af as hallMap,i2 as lineMotion,rp as openPace,Uf as openSummer,fp as paceHud,pp as pacePanel,cp as paceScene,mf as paperCamera,df as paperScene,ff as poseLastCall,xs as readChallenge,C2 as runner,Fl as seatedAscent,Ff as steelScene,jc as stories,Xf as summerHUD,tp as summerPanel,Yf as summerScene};
