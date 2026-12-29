import{A as zt,B as Ws,C as Fr,D as Xo,E as Ur,G as To,H as Fs,a as Ts,b as yo,c as zs,e as Ft,f as w0,g as wo,h as _n,i as We,j as Ss,k as As,l as ve,n as ye,o as Hs,x as _s,y as Ns}from"./chunk-VAFGHWI5.js";import{E as qs,F as js,G as Ds,H as rt,I as Nt,J as Ct,K as q,L as _,M as mt,N as Gs,R as Wn,S as et,a as xs,j as Dt,k as Mo,l as Se,m as Ae,n as Cs,o as Nn,p as Zo,q as r0,r as a0,s as Is,t as Bs,w as Ls}from"./chunk-33UK3UQ2.js";import{A as vo,B as Vs,C as Wr,K as Rs,b as Vr,c as Te,d as $t,m as qe,o as _r,p as ks}from"./chunk-5UZJIEUF.js";import"./chunk-K4MRRE57.js";import{a as Ko,b as Ps}from"./chunk-B34MQWPM.js";import{j as $,n as ut,o as be,u as Vt}from"./chunk-RDQVKA6J.js";import{N as Fn,O as we,P as Pe,i as po,j as ho,x as Rr}from"./chunk-YVPOBL6S.js";import{$ as q0,A as qn,Aa as go,B as Jt,Ba as Rn,C as Gr,Ca as bo,D as g0,Ga as Hr,H as It,Ia as y0,J as jn,Ja as Hn,L as ys,N as Y,O as co,Q as Tt,Qa as Nr,R as pt,Sa as _t,T as Dn,Ta as ko,V as ot,X as jt,_ as lo,a as le,aa as fo,b as gs,ba as F,c as Z,ca as Gn,da as nt,e as In,f as bs,fa as U,g as ao,ga as ht,ha as ge,ia as ws,j as Yo,k as Bn,ka as Lt,l as Ln,la as Ne,m as Dr,ma as Vn,n as d0,na as b0,o as $e,pa as uo,q as m0,qa as ze,ra as mo,s as Le,sa as fe,t as so,ta as t0,u as x0,ua as e0,v as E,va as xo,wa as o0,xa as n0,y as io,ya as v0,z as vs,za as Ms}from"./chunk-ANNOBGLH.js";import{a as Ec,d as Je,e as jr,f as ms,h as tt,i as L}from"./chunk-ESC5ABED.js";function Jo(t,e){let o=new Float32Array(t.length);for(let n=0;n<e.length;n+=3){let a=3*e[n],i=3*e[n+1],s=3*e[n+2],c=t[s]-t[i],r=t[s+1]-t[i+1],f=t[s+2]-t[i+2],l=t[a]-t[i],p=t[a+1]-t[i+1],u=t[a+2]-t[i+2],h=r*u-f*p,d=f*l-c*u,m=c*p-r*l;o[a]+=h,o[a+1]+=d,o[a+2]+=m,o[i]+=h,o[i+1]+=d,o[i+2]+=m,o[s]+=h,o[s+1]+=d,o[s+2]+=m}for(let n=0;n<o.length;n+=3){let a=o[n],i=o[n+1],s=o[n+2],c=1/(Math.sqrt(a*a+i*i+s*s)||1);o[n]=a*c,o[n+1]=i*c,o[n+2]=s*c}return o}function M0(t){t.setAttribute("normal",new jt(Jo(t.attributes.position.array,t.index.array),3))}var{sin:Qc,cos:Oc,PI:Er}=Math,xt=(t,e)=>Math.sign(t)*Math.abs(t)**e,Us=t=>Math.max(0,Math.min(1,t)),Gt=t=>{let e=Us(t);return e*e*(3-2*e)};function Ut(t,e){let o=t.length-1,n=0;for(;n<o-1&&e>t[n+1][0];)n++;let a=t[n],i=t[n+1],s=t[Math.max(0,n-1)],c=t[Math.min(o,n+2)],r=i[0]-a[0],f=Us((e-a[0])/r),l=f*f*(3-2*f),p=[];for(let u=1;u<a.length;u++){let h=(i[u]-s[u])/(i[0]-s[0]),d=(c[u]-a[u])/(c[0]-a[0]);p.push(a[u]+(i[u]-a[u])*l+r*f*(1-f)*((1-f)*h-f*d))}return p}var Qr=new Map;function Yc(t){return Qr.has(t)||Qr.set(t,new Tt(t)),Qr.get(t)}var $o;function j0(){return $o||($o=new ht({vertexColors:!0,shininess:22,specular:2368298,side:Y}),$o.onBeforeCompile=t=>{t.vertexShader=`varying vec3 loom;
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
     `)},$o)}function Wt(t=1){let e=[],o=[],n=[],a=[],i=[];function s(l,p){let[u,h,d,m=1]=l;e.push(u*t*.001,h*.001,d*.001);let g=Yc(p);o.push(g.r*m,g.g*m,g.b*m)}function c(l,p,u,h,{flip:d=!1,loop:m=!1}={}){let g=d!==t<0;i.push({vertex:e.length/3,offset:n.length,n:l,m:p,reverse:g});for(let x=0;x<=p;x++){let b=x/p,v=e.length/3;for(let y=0;y<=l;y++){let w=y/l,M=u(w,b,y,x),k=e.length/3;if(s(M,typeof h=="function"?h(w,b,M):h),y&&x){let T=k-l-2,C=T+1,P=k-1;g?n.push(T,P,k,k,C,T):n.push(T,C,k,k,P,T)}}m&&a.push([v,v+l])}}function r(l,p,u,h=16,d=5,m=1){let g=new g0(l.map(v=>new E(...v))),x=g.computeFrenetFrames(h,!1),b=g.getSpacedPoints(h);c(d,h,(v,y,w,M)=>{let k=b[M],T=x.normals[M],C=x.binormals[M],P=typeof p=="function"?p(y):p,S=P*Oc(2*Er*v),z=P*Qc(2*Er*v)*m;return[k.x+S*T.x+z*C.x,k.y+S*T.y+z*C.y,k.z+S*T.z+z*C.z,.92+.08*Math.cos(2*Er*v)]},u,{loop:!0})}function f(){let l=new nt;l.setAttribute("position",new F(e,3)),l.setAttribute("color",new F(o,3)),l.sheets=i,l.setIndex(n),M0(l);let p=l.attributes.normal,u=new E,h=new E;for(let[d,m]of a)u.fromBufferAttribute(p,d).add(h.fromBufferAttribute(p,m)).normalize(),p.setXYZ(d,u.x,u.y,u.z),p.setXYZ(m,u.x,u.y,u.z);return l}return{grid:c,cord:r,finish:f,get count(){return e.length/3}}}function s0(t,e,o){let n=new U(e,j0());return n.name=o,n.userData.keep=!0,t.add(n),n}var{sin:Fe,cos:zo,PI:k0,abs:lp,exp:Es}=Math,Kc=2237233,So=1382178,Zc=11824193,Xc=[[0,54,15,61],[.047,58,17,63],[.25,59,19,63],[.36,60,19,61],[.69,61,21,61],[.84,60,20,60],[.94,57,18,57],[.987,52,15,54],[1,45,9,49]];function Jc(t,e){let{grid:o,cord:n,finish:a}=Wt(t),i=e&&t<0,s=i?.743:e?.889:1,c=i?99:e?123:142,r=i?163:e?171:141,f=i?13:e?5:-5;function l(h,d,m=0){let[g,x,b]=Ut(Xc,d),v=xt(zo(h),.613),y=xt(Fe(h),.733),w=1.7*zo(y*10.91-d*4.44)+1.32*Fe(d*11.26+y*9.73),M=2.91*Es(-(((d-.29)/.08)**2)),k=r+d*c+y*(2.37+2.54*d),T=f+y*(g*s+1.19*Fe(d*17.16+y*8.17))-3.76*y*Es(-((v/.32)**2));return[b+16-.00283*T*T+v*(x+m+w-M)-d*3.19,-k,T,.765+.15*v+.066*w-.124*M]}o(40,22,(h,d)=>l(h*k0*2,d),(h,d)=>d<.109||d>.9?So:e?3749440:3224131,{loop:!0});for(let h of[0,1])o(40,5,(d,m)=>{let[g,x,b]=l(d*2*k0,h),v=m*.986;return[g+(59-g)*v,x-(h?2:-2)*Fe(m*k0),b+(f-b)*v]},Kc,{loop:!0,flip:!h});function p(h,d,m=0){let g=1.39*h*(1-.14*d**8),x=.016+d*(.345-.095*h*h)+.03*zo(1.7*g),b=l(g,x,3.2+4.9*x+m);return b[1]+=6.89*(1-d),b[3]=.858+.13*Fe(d*k0)+.079*zo(4.1*g),b}o(26,11,(h,d)=>p(2*h-1,d),(h,d)=>d>.92?So:3947339);let u=(h,d)=>Array.from({length:h+1},(m,g)=>d(g/h));for(let h of[.786,.966])n(u(19,d=>p(d*1.945-.972,h,.48)),h<.9?.66:1.26,h<.9?7758934:So,27,5);for(let h of[-1,1])n(u(13,d=>l((.93+.046*Fe(d*k0))*h,.313+.632*d,1.39)),1.32,So,19,5),n(u(13,d=>l(.853*h,.34+.603*d,.953)),.596,7298642,17,4);o(10,12,(h,d)=>{let m=p((h-.5)*.286,d*.747+.446,3.23+Fe(k0*d)*2.11);return m[0]+=d**4*5,m},(h,d)=>d>.63&&d<.8?e?Zc:9733749:So);for(let h of[-1,1]){let[d,m,g]=p(h*.483,.557,1.025);o(12,7,(x,b)=>{let v=2*k0*x,y=k0*(b*.963+.018);return[d+1.896*zo(y),m+4.64*zo(v)*Fe(y),g+4.64*Fe(v)*Fe(y)]},(x,b)=>b>.288&&b<.46?6445147:So,{loop:!0,flip:!0})}return a()}var Or=new Map;function Un(t,e,o=!1){let n=e*(o?2:1);Or.has(n)||Or.set(n,Jc(e,o)),s0(t,Or.get(n),"Canvas pouch")}function Ue(t,e,o,n){let a=new $e;return a.position.set(e,o,n),t.add(a),a}function tn(t,e,o,n,a,i=.061,s=1,c=null){let r=e.geometry,f=r.attributes.position,l=new Uint16Array(f.count*4),p=new Float32Array(f.count*4);for(let m=0;m<f.count;m++){let g=Math.max(.024,i-.367*f.getZ(m)*s),x=(n.position.y-f.getY(m))/g,b=Gt(.5+x*.5);if(c){let v=1-.68*Gt(.5+f.getZ(m)/.115),y=v*(1-Gt(Math.abs(x))),w=v*Gt(x)+(1-v)*b;p[4*m]=Math.max(0,1-w-y),p[4*m+1]=w,p[4*m+2]=y,l[4*m+2]=p[4*m+2]?2:0}else p[4*m]=1-b,p[4*m+1]=b;l[4*m+1]=p[4*m+1]?1:0}r.setAttribute("skinIndex",new lo(l,4)),r.setAttribute("skinWeight",new F(p,4)),r.translate(o.position.x,o.position.y,o.position.z);let u=[o.position,o.position.clone().add(n.position)].map(m=>new It().makeTranslation(-m.x,-m.y,-m.z)),h=[o,n];c&&(h.push(c),u.push(u[1].clone()));let d=new d0(r,e.material);return d.name=a,d.bind(new m0(h,u),new It),d.frustumCulled=!1,d.userData.keep=!0,t.add(d),d}var{cos:Yr,sin:D0,PI:G0}=Math,$c;function tl(){let{grid:t,cord:e,finish:o}=Wt();function n(i,s,c=0){let r=Math.max(0,1-i*i-s*s);return[i*(59+6*s),76*s+2,-52-26*r+30*i*i-6*s-c]}let a=[[[.07,5],[.44,4],[.74,5],[.83,8],[.94,6],[.974,4],[1,.2],[.987,-6],[.907,-14],[.6,-26],[.07,-39]],[[26e-5,11],[.301,11],[.521,11],[.668,11],[.742,10],[.768,9],[.803,7],[.803,5],[.749,4]]];for(let[i,s]of a.entries())t(48,s.length-1,(c,r,f,l)=>{let p=c*2*G0,[u,h]=s[l],d=u*xt(Yr(p),.87),m=u*xt(D0(p),.87),g=n(d,m,h);return g[3]=.8+.28*D0(G0*r)+.064*Yr(26*d)*D0(18*m),l||(g[2]-=i?0:14),g},(c,r)=>i===0?r<.47?2500398:1645089:r<.62?4211530:r<.89?2632499:1184799,{loop:!0});for(let[i,s,c]of[[.925,6.58,6049608],[.79,8.17,1711652]]){let r=Array.from({length:41},(f,l)=>n(i*xt(Yr(G0*l/20),.87),i*xt(D0(G0*l/20),.87),s));e(r,.998,c,66,5)}for(let i=-2;i<=2;i++){let s=(r,f,l)=>{let p=(r-.5)*(1.23-.106*i*i),u=i*.215-.063+.218*p*p+f;return n(p,u,10.91+(1-p*p)*l)};t(26,10,(r,f)=>s(r,(f-.5)*.157,6.872*D0(G0*f)**1.06*Math.max(0,D0(G0*r))**.51),(r,f)=>f>.79?2697776:5066578,{flip:!0});let c=Array.from({length:13},(r,f)=>s(f/12,.099,1.48));e(c,r=>.411+.83*D0(G0*r),1710884,16,5)}for(let i of[-1,1])e([n(.036*i,.559,12.2),n(.18*i,.589,12.2)],1.59,15106882,5);return o()}function Qs(t){s0(t,$c??($c=tl()),"Ascent • impact pad")}function En(t,e,o,n,a){let i=new vs(new ImageData(new Uint8ClampedArray([...o,255]),1,1));i.colorSpace=Ne,i.anisotropy=n,i.needsUpdate=!0;let s=0,c=!1,r=!1,f;async function l(u,h){let d=new Image;d.decoding="async",d.fetchPriority="high",d.src=u;try{await d.decode()}catch{h===2&&s<2&&!t.startsWith("data:")&&(window.addEventListener("online",p),r||(r=!0,f=setTimeout(p,3e3)));return}finally{h===2&&(c=!1)}s>=h||(s=h,i.dispose(),i.image=d,i.needsUpdate=!0,performance.mark(a+(h===1?"-small":"-full")),s===2&&(clearTimeout(f),window.removeEventListener("online",p)))}function p(){c||s===2||(clearTimeout(f),c=!0,l(t,2))}return l(e,1),p(),i}var Os="data:image/webp;base64,UklGRsQPAABXRUJQVlA4ILgPAABQQACdASqgAKMAPm0ylEckIyIhKHT8CIANiWJEFRvskLLLeZ1Plo8t94XtbKR3b9h+cLzH/svYX/dP1a96v+F9QT+/dBHzAeZ//yvUf+0nsAfsl6wXqzf2H/Zewj+2vpy+x//e/+91AH//xxu+HyQ/OZSFw31082+nHfbwCMOOyAAJ1ZWq/4H5aDxCft/+w9gX+a/4j0itG6Yq4pMXR1jsqsSBW0QhtYlhap99pfdksDUF8I22MB9fGqeXXAXgp3FJtOlEP6wcxW8xx1rv6U5FDUZGP8FklAAEz5/gR7/I0C84D1HjkRv8SFfR7l8zEIzC0O7hZ4GAHAcn9ME76wu9UHesMFuDbUxTxWKYipZUB9W00ltdyWbXS1WFcnRKSEGjk27uPBkBqnMbChhCE/y7RaSvBl1S8nWAIKj/RbeCgf7F/6Q4/9CrumR7gLo7fMtm/KQ119vrYBqdCOAYQ034W7p5iDC32+jIuzV0GCONj2rqLbWYQVtsgUF8lbYNRkxFHb/yoQlU7aJomxqtFXyp3FfRXpQFbJNXao9OruCu/VscCgEwQKyXivNXOLa/GpN1XIEKXSLNYVBMT0XrbIZhmJPwGcILMGRC+gptxLOTxjFWNa09XlBWrFU0YJXslr2ObgjPun8OfmnRhZV3h934ogdCiCnDJCDBOrlw0R470vJP+hibRqpt8WAAAP7oupi8wr/gPUvAdf+aEe6MWfUEQJ/jaLtgQPfvez797vHYn49gTNinW9C9ySJKueRNWYvo8O7ZekK4xzBGGmNsQEv3HMQbjR1aigY3fsyGoHXU1kztJqm6smCEj1628qndIeBh1dJgz3V8dMFBhtcBlJPa2YTGcWjPj/K3a/eGl5V6dP9NQnABi8LRfFTZERaCuhXOR6NXdpXE1rwV1FIgSX3aLkJV7hEX2UNQ9bLqDjg1iVSnDEw16CVbRBIgWmZWHT83dnz6omnV/OWhtlTJMBsGyr/r27W6LdU24jk5iTGhip8XgAgIGiIIWkfkRVF6nXEXLbTmOF95oFn5b0VkCXD8vfr6ex6cuiSK9BRoNeCkS56qlovN5cZgIWIEsomN4oKJboWgPxgrAiWCG0othFKCLYuZN6yLZUz7Mu26B7krBOS2WFI5/GQPh72UggL4mTZGpAJOJhQpBv4VRbfR0Q8fP9on4AJ5UGzqaM2k+O5GXCzibnW1SF/jOZztNUffKIcNUySsx92WcxZGmXTQn3HJm4Y6OCSyCd9cB0GPYAkPQizfpFKI/yemW+SyoMrc/kvwdiKp97JNr4dn4SeLDoiAqD7zmnyCp+cWLCvSoI+mRvEyPTQGW1XS4hUudgyRjafLbgM5cjUnTGuXdlLsc43nOk0doDTU+38GiJBrM/GTJxH+0K0EgoGnbCt2ojsrSCnUs1U1MedantbgzL5n/m3M18fjkh6Z92q2hBLdLgc1p2wwN8nCmXjLAv0D1/w8wLRHbtiTz7NmbxQ0OfOGsfvuzdupFK8D+Z7CLTJXr8cRY+f1t+if05xO08IAvWd5MfgsAMyOIX13DromUp73pxV91tkrO9wPO12Or3DSzL1r8EKYSDTxbVIiw7YOnS8Mbk0rUssOCX+qRdkxs+gqbsrH4MNDfvAXe/TGy2W6z5tP7CFCoIuYxLEa7w2hu5VLhCEDainpYCvzRPoxfmNCGTbPJsjtioa4Yr+SN42qGmiLlRRxhTkbGFJYnIJogAns/AHj7XNysXm6/skNgQVPPY+DmhdMvgUhREg8t5NI5zVDFbiXnoy0P2OXjZaJHbIx8DGormmOjNK6ToQhUCvP1QPl2tTKbWVm1GC3hF/eRgs38q8EfT5/5hWklw4YK/1Mh/Rk9hYCajaFjdXQz5PUWpwGMWW2gyt7/0RC7oMrjn3A1swTnjPIbd8lcY1vPG0W8qkZAtfwCMUqI0soAW5uBRV0ZiSS9+BBRiHndvtHwqVwu433yvy2Zhc/jFw0pGK7v5h4iO0GIhGXVxwgdQJLYe5gv3rcvaV6xituU7SE8X1q0zb157OyJBjei5fi64bTVbdEJ2E7cAcle2dfezXok0AvlV4mfukxuCj1DRkSB3yvoTM27/FTKejnvv284GQkJEZxvgemPlEipxzVjiPKCo7fk6qaHEnUaAccYmVLUTtAogHp3SC7OAdTiT7OTRNAC4/pykTthWoV4CeWaZurkWM/7J6bdGT+Ys0Ouga2zrGrZm5fwQbygjiGDV3ybpa+1xHDdrfajDRCD61nr5BB7BFaGPAJi/new3SwnZ9Qta0cLlyNLtiJJglKaucP6cVl5LQ8MS7Ee1AYPe2GD+b4pznstrpE8+NzKOMKRqWeztxfvFA4rE6nbaAEItJG+OMZxmSBkbTqtz88WEv7QCXsNN/rfVUQ+CaRVXP2x476WzFbjySBLRrtuu3qBBeUAyjPhnnvwieOfh32yVhvOPYvQ1TIg64h8BbE3oAaTMCjhQA90WMr3ksn1aYitm9h2GE4JQ95H+RMU6RB20Si33RyFrLzQ8OGWuR76K22haQncicRdSAXzRoQbkxBdPtpBqKTjGNwhQkYXHy+KO5iWar8JxmvV3ikkmCXk7I89GZdmocWvh+64sJyg8kY1KaP4LPdrCPiNJy13utINhnVzmu+QFRqnMTgMwZzkWMcx+yDIbeG0blcVu96QJ1ht3lXd/fIzNrA6e+kdjYjLY+KcFvdNOBdQ9gEK/9N76DNOzfUcgHP21stJ2C9lBBgx5Tmu2uDZj6hSAdVsx3wykvC6Jp/zzsaTPTm9/7UINqJtbcqE6v8Yj3gUue4CsMPdj4agO044JvnZxE+vXqfmlM4BX/8Ml97zLLm6Rpu6D8nbYsaj19+FKx7B1i9ek84zBmCgeud1dbL3/8MqyvDB4BzXNVCFw2U2FbIpNHnuwQGJT/k+hT1s2Cmcm8uS5pOeAhqOw2Cw0x9EdnRrm1KDXIImdsEQVNZDa3tq9Pz7D91bH4k9LWS0WcljRpgu+5DFx1SmdNc8nUBtfZzTOJy+AvV6R77803cJJsL7PBBuSwy2orpKf8zLY2yUUuVE04zmIb2PkayNBhCvxbMZBCNjS4bhsNMERECDQGTAzsmqgd1c8DO08ziJ5udNT18EQ+0iCQzJV3wukZOygeqsyoyLSPzitFL5CobRVa798g/Ry/B/mhopDXQ9sNmdm5WcvDep+4qNARFnjBQ3qtKinW8PEOx6/OB3KhnsL5VT8an3s2sPbZcDEpgcqcx1mwJyijP5ZSlrmgsF2nVlozjMwSjfosy+LX+DpjQ8yiqqyXdzMHKZrPUn8CYe4cUW8p7OKo0XSZjtfjLIvkFn97n5YuWq9Ceh2HK6ILVQSaaZ8Wjahs71GcZMRs6zKNcQi6RTm3AoU7vq7bZrZWLSkd//u/epr7biM2TGnq7++RZ6Fhlv3FauoYqaiUrOUGCGRluI9WDKTUJYVacc0S2dFAKAIrKhGLsFbemQTQXuUr0U3AeAtpUcaOrV984Gi3b+2nX8PB9pn6f3Y1KwvLzbKm2u0EYKpVLE3SCCnn3UdYO/rQO1VtFmv4xibf5XW+5QUJh6R61hCOKuKbMcBnEZiF0/KFU/0PskP+k2Ikuf/BWEOpC2YHls6lr7ylUPJiOvXUbDuAYay0mWjw1l35KpsRp03sjShtyZ9MVEbFxw3448vRdT9NRLV9/ertbmR7rtUiNPLrnLNyAfWvB/vbdjcBtKuH+eErOv+TIrkvTTib1uEZG36jzMRCwqUhX9MdzVMje+vl91eQCdSbFZpIs/rx+RxwQbT1KO5YeQypbftPn4Sg4TVqLuMafa0SFcwEATa+yNoYeKwX3rtOkDsBc7lI6xYNsjF8VqrV1EUL0BNPYWW/s0MObEpVevPynR4RzvtwhOpgTwslTnJMRX92yspKxzWrAizGCerMYt8US5frZNPBozbMVE4MHjKJycGNQ0QY10wqXnYg2ZMx2wO3to+GlmsPpvc9Vtzs1F5pds3EiVKoQkM4Z0/qOmV6e2YnYHp4anM2IJ6oKlUXTZmT5fBBD1xIO6eAScCaqSCwRknv1hMjBb35UnYJgaCcAuNSgvXgrLE3cj7bFGNulnsyQ0sR3+vDsS5XG3Fcin6cniF5c2UksUQdijalRG2ZOm8ojCCEFTgBFaLwL+rjUnFhNERGCX6O6PO6A6tz4hkmVQ05S4X8uh2m+BwOvWD3erEiQ8ubiInjOc7Ce8AS+qY3z3ZZxLT5jjQCAi1+Mgd7eHgHyQPSGjis6dzNcN6nqKt+HRRKvvl+AYNfa7Ly5vgYbDZTZZyyhkJKKNFuRMWDDoeqHmB2tH97KNTAgR2DyeTQDITvp9OctRdjnp/zxDCW09k8RhwCA5+w34k1IeHbTPPSQAQrCn9R4ATVd1w7Fx/T63d7YN+gIK+wIlL9VZUr+QBoqZJOXQZWqZi5NKkJJAsAaBfXITLC2GJ573idpuGDyiHtQjNi2Mg/nFEROAWW5EYuaCnIDjJ5aoCzVd/jieXUWk5Xn/RM3CVBPGE+aaM2kRKxuLqYqRmLLyMXxqEgiQ2rMdmRfRsr1JDFbPKQDEcv2kdhV+xMshUNTvSLjNvEmUjDFzRU3B1llbyyaPIsM2fRWF3xKV0UoVp8JGFdfPoyU5gCLTGkXFJspkU62aHECrXHNy41YAaArB/vO2R+hCWAOg0jgpTpIkhLdltfToEPWe0jl650uevpVjVfgxfsTucyX2WyHhFwyK5xb9XN9wc9VfHihOm3l4HgabubkdqxwvfX+wBzONcdlYN4XOlo/0DsESHPna8W8mLKbByx4Ig3DS9O49sxZ3ZgIjULhzxBvRHZ1QlR4xX0fWfhN5jVSkZ1c29RBWOwURuVELZVd6WEfza8EZ7FAL/vxbPXTHpcKlabDHnMPgmn8qoK6cEQGecCTo1h0BJv9zOFnDwUQOBYeEjNBNjGGCUEIjj3ClLucjkpZPyB+5FBC7lgKQ0PQSRsOX2BMTEiRrlb1B1HVrnU+rkrNB5vQTtyY059ZetYGkAhNtEaDGY+4njGEs+WatHtPOBkhtqzOQFWRhYb2ZxTkunqJ1CQmM7nt1XMJAuTexKZqcmAIKuA003tB+3O/BPfEnjMhWRL/wBdrY1PkTBzB8i8d2h+PhG/ua7PqChSlbbjpFA8jW9pC0c+GppMH0WeJsTcvBfGD7vCVorHQKm2Y+C0/D3S1C9lkYV3VROHx6wz4bcMZiPFFI7vNVTfuRyy8dXKLqPjuL7Fv+uWeJg7F9lKlnp7zeZhl3r5whjEYqbMof6lTbl3AC2mLwDU7fMx0M90ikaZvR2DlvF6+3t2NA+ubhtbyAKqBNIfggADLHdawgaUck9MnpJFqSoP1OSaNnAAA";var{sin:pe,cos:Qn,PI:i0,abs:Kr,exp:ol}=Math,R0=1185054,V0=1843245,Ys=3159881,On=4671569,Zr=13529404,nl=[[0,43,19,33],[4,68,41,36],[13,87,51,37],[36,103,59,40],[73,112,62,43],[101,116,62,44],[129,114,60,44],[146,114,57,45],[170,118,60,46],[206,117,62,44],[236,115,62,43],[262,112,57,43],[283,104,52,40],[297,87,43,37],[304,61,28,36],[306,42,18,36]],rl;function al(){let{grid:t,cord:e,finish:o}=Wt(),n=(c,r)=>Array.from({length:c+1},(f,l)=>r(l/c)),a=c=>ol(-c*c),i=(c,r,f=0)=>{let[l,p,u]=Ut(nl,r),h=xt(pe(c),.696),d=xt(Qn(c),.678),g=(a((r-151)/17)+a((r-244)/24)+.76*a((r-51)/33))*(1.82*pe(13.1*c+.32*r)+1.13*pe(19*c-.196*r))+.92*Qn(7.9*c+.162*r);return[h*(l+f+g),156-r+1.52*pe(7*c+.041*r)*Kr(h),u+d*(p+f+g),.887+.093*g+.114*d]};t(64,58,(c,r)=>i(i0*2*c,r*306),(c,r)=>r<.04||r>.931?V0:Kr(pe(2*i0*c))>.87?2632764:3290182,{loop:!0,flip:!0});for(let c of[0,306])t(56,5,(r,f)=>{let[l,p,u]=i(2*i0*r,c);return[l*(1-.998*f),p+(c?-1:1)*pe(i0*f),u+(36-u)*f]},V0,{loop:!0,flip:!c});function s(c,r,f=0){let l=c*2-1,p=2*r-1,u=1-.211*Kr(p)**3.91;return[l*96*u,122-r*246-7.9*l*l+3.29*pe(l*i0),111+8.7*(1-l*l)-2.9*p**4-12.92*l**4+f,.92+.061*Qn(11*l+r*7.31)]}t(38,42,(c,r)=>s(c,r),(c,r)=>c<.052||c>.948||r<.062||r>.934?V0:2632504,{flip:!0});for(let c of[0,1]){let r=.02+.036*c,f=[...n(36,l=>s(r+(1-2*r)*l,r,1)),...n(35,l=>s(1-r,r+(1-2*r)*(l+.02)/1.02,1)),...n(26,l=>s(1-r-(1-2*r)*(l+.02)/1.02,1-r,1)),...n(35,l=>s(r,1-r-(1-2*r)*(l+.02)/1.02,1))];e(f,c?1.03:3.04,c?On:R0,139,6)}for(let c of[-1,1]){let r=function(h,d,m=0){let g=c*(1.151+.772*(1-h)**10+.205*h**8+.087*pe(h*5.3)+m);return i(g,10+282*h,d)};for(let h of[-.043,.043])e(n(31,d=>r(d,2.2,h)),2.87,R0,61,7);e(n(32,h=>r(h,2.91)),1.94,6906730,61);let f=c<0?.195:.289,[l,p,u]=r(f,4.38);e([[l,p+7,u],[l+4*c,p+1,u+4],[l,p-8,u+2]],3.25,On,8,6),e([[l,p+2,u+5],[l+8*c,p-15,u+6],[l+9*c,p-30,u],[l+5*c,p-27,u],[l+2*c,p-8,u+5]],1.57,Zr,17,5);for(let h of[138,249]){let d=(m,g)=>i(c*(.646+1.83*m),h+g*25.4-5.1*pe(4.63*m),5.75);t(29,7,d,(m,g)=>g<.2||g>.8?R0:V0,{flip:c>0});for(let m of[.116,.86])e(n(19,g=>d(g,m)),.713,On,28,4);for(let m of[0,.99])e(n(7,g=>i(c*(.73+g*.289),h+25.5*m-3,9)),2.72,6444891,9);for(let m of[.732,1.036])e(n(6,g=>i(c*m,h+25.5*g-3,9)),2.37,6444891,7);e(n(6,m=>i(c*.911,h+25.53*m-3,9.26)),1.81,Zr,8)}t(18,21,(h,d)=>{let m=c*(1.506+.541*(h-.5));return i(m,171+d*91,5.31+6.13*pe(d*i0))},(h,d)=>d<.08?R0:d<.16?11186357:d<.198?Zr:V0,{flip:c>0})}for(let[c,r,f]of[[65,71,43],[-54,78,38]])t(48,8,(l,p)=>{let u=2*i0*l,h=[.006,.566,.837,.906,.955,1,1.042,1.104,1.109][Math.round(p*8)];return[r*h*xt(Qn(u),.415),c+f*h*xt(pe(u),.403),122.63+(p>.55?3.23*pe((p-.55)*11):0)-52*Math.max(0,p-.75)*2]},(l,p)=>p<.581?V0:p<.724?On:R0,{loop:!0,flip:!0});return o()}function Ks(t){s0(t,rl??(rl=al()),"219 • field receiver")}function Zs(t,e){let{grid:o,cord:n,finish:a}=Wt();for(let s of[-1,1]){let c=[];for(let l=0;l<=8;l++){let p=l/4-1,u=(d,m,g)=>[d*s,m,g],h=(d,m,g,x)=>e(d,(m+p*g)*s,x).map(b=>b*1e3);c.push([u(93,158+p*13,138),u(135,141+p*12,83),u(157,128+p*12,49),u(168,127+p*13,5),u(161,134+p*13,-35),u(147+p*4,153+p*11,-60),h(441,88,7,.011),h(415,85,7,.012),h(391,84,8,.011),h(360,85,9,.013),h(328,89,11,.014),h(308,81,12,.014),h(284,78,12,.014),h(258,78,14,.013),h(243,76,12,.014),u(103+p*19,472-p*6,-27),u(102+p*19,481-p*5,4),u(102+p*18,471-p*5,41),u(101+p*17,453-p*4,66),u(89+p*18,415,92),u(76+p*16,395,119),u(68+p*15,371,142)])}let r=c.map(l=>l.map((p,u)=>[u,...p])),f=(l,p)=>Ut(r[l],p*(r[l].length-1));o(8,72,(l,p,u)=>[...f(u,p),.76+.218*pe(l*i0)],l=>l<.14||l>.86?V0:Ys,{flip:s>0});for(let l of[0,8,2,6])n(Array.from({length:49},(p,u)=>f(l,u/48)),l===0||l===8?1.78:.621,l===0||l===8?R0:6707019,62,4)}let i=(s,c)=>e(285+11*c+1.58*pe(s*i0),-83+s*166,.024).map(r=>r*1e3);o(41,6,i,(s,c)=>c<.18||c>.82?R0:Ys);for(let s of[.12,.88])n(Array.from({length:28},(c,r)=>i(r/27,s)),.872,5524296,36,4);s0(t,a(),"219 • padded straps")}var{sin:oe,cos:en,PI:he,exp:sl,abs:yp}=Math,H0=t=>sl(-t*t),Yn=1381922,il=2368563;var Kn=3618630,Xs=2697010,Js=[[89,34,23,19,9.31,-27.4],[92,37,25,20,9.74,-8.9],[88,35,23,19,9.37,9.52],[82,29,19,16,8.54,27.2]],cl=[[-33,30,33,0],[-12,28,31,0],[6,26,30,0],[24,23,31,-.7],[52,20,35,-2.4],[72,18.61,38,-1.7],[86,16.22,37,.21],[94,13.43,34,-.6],[99,9.93,30,-2.7],[103,1.25,23,-3]],ll=[[34,-7,-19,8.74],[48,-9.6,-23,14.2],[61,-16,-32,13.64],[72,-23,-40,12.36],[84,-26,-46,11.24],[99,-28,-48,10.48],[111,-30,-47.41,9.87],[117,-31,-46,6.92],[119,-31,-45,.2]];function fl(t){let e=Wt(t),{grid:o,cord:n}=e,a=[],i=[[0,0,0]],s=[-1],c=(x,b,v,y=0)=>{let w=i.length;return i.push([x*t,b,v]),s.push(y),w},r=(x,b,v=0)=>{let[y,w,M]=Ut(cl,b),k=en(x),T=oe(x),C=2.77*H0((b-57)/23)*Math.max(0,-T);return[xt(k,.81)*(y+v)+.85*oe(b*.066),-b,M+xt(T,.87)*(w+C+v)]};o(32,34,(x,b)=>{let v=2*he*x,y=-33+136*b;return[...r(v,y,.37*oe(y*.65+1.83*v)),.817+.17*Math.max(0,en(v))]},(x,b)=>b<.41?Yn:il,{loop:!0}),o(36,10,(x,b)=>r(x*he*2,-20+31*b+5*oe(x*2*he),2.1+1.46*oe(b*he)),(x,b)=>b<.18||b>.82?Kn:Yn,{loop:!0}),o(14,7,(x,b)=>{let v=(x-.5)*1.57;return r(v,-14+19*b+5*oe(v),4.25+1.93*oe(b*he)*oe(x*he))},Kn);for(let x of[0,6.4])n(Array.from({length:8},(b,v)=>r(-.38+.12*v,x-11+.37*v,5.82)),.72,x?12746061:9931636,10,5);for(let x=0;x<4;x++){o(15,12,(v,y)=>{let w=Math.abs(v-.5)*2,M=33+10*w**2+(Js[x][0]-28-15*w**2)*y,k=(x-1.5)*.479+(v-.5)*(.289+.193*y)*(.578+.42*oe(he*y)),T=5.13*H0((y-.72)/.273)+2.31*y;return[...r(k,M,.53+T*oe(he*v)**.77*oe(he*y)**.52),.767+.231*oe(he*v)]},x%2?3552322:3158334);let b=Array.from({length:9},(v,y)=>r((x-1.5)*.477-.169-.046*oe(y*he/8),32+y*6.1,1.07));n(b,.74,x%2?6443329:1316641,11,4)}let f=e.count;for(let[x,[b,v,y,w,M,k]]of Js.entries()){let T=c(0,-b,k);c(0,-b-v,k,T),c(0,-b-v-y,k,T+1);let C=v+y+w,P=e.count,S=(z,A,B=0)=>{let I=M*(1.036-.197*A+.065*H0((A-.44)/.082)+.071*H0((A-.76)/.086)),G=Math.sqrt(Math.max(1e-4,1-((Math.max(.854,A)-.854)/.146)**2)),D=I*G+B;return[en(z)*D,-b-C*A,k+oe(z)*D*.944+(x-1.5)*1.68*A]};o(14,22,(z,A)=>{let B=.048*en(A*79)*H0((A-.45)/.109),I=S(he*2*z,A,B*6),G=.95-.17*H0((A-.45)/.041)-.16*H0((A-.762)/.041)+B;return[...I,G]},(z,A)=>A>.835?Yn:Math.cos(z*2*he)>-.07?Xs:1776677,{loop:!0});for(let z of[-1,1])n(Array.from({length:10},(A,B)=>S(z*1.234,.018+B*.101,.09)),.49,Kn,14,4);a.push([P,e.count,T])}let l=c(-10,-48,-23);c(-23,-72,-40,l),c(-28,-99,-48,l+1);let p=e.count,u=(x,b,v=0)=>{let y=34+b*85,[w,M,k]=Ut(ll,y);return[w+(k+v)*en(x),-y,M+(k+v)*oe(x)]};o(19,26,(x,b)=>u(2*he*x,b),(x,b)=>b>.682?Yn:Xs,{loop:!0}),n(Array.from({length:11},(x,b)=>u(-1.33,b*.087,.1)),.65,Kn,16,5),a.push([p,e.count,l]);let h=e.finish(),d=h.attributes.position,m=new Uint16Array(d.count*4),g=new Float32Array(d.count*4);for(let x=0;x<f;x++)g[x*4]=1;for(let[x,b,v]of a)for(let y=x;y<b;y++){let w=d.getY(y)*1e3,M=0;for(;M<2&&w<(i[v+M][1]+i[v+M+1][1])*.5;)M++;let k=v+M,T=Gt(.5+(i[k][1]-w)/(M?13:21)),C=y*4;m[C]=T<1?s[k]:k,m[C+1]=T>0&&T<1?k:0,g[C]=T===1?1:1-T,g[C+1]=T===1?0:T}return h.setAttribute("skinIndex",new lo(m,4)),h.setAttribute("skinWeight",new F(g,4)),{geometry:h,parents:s,joint:i}}var Xr=new Map;function Zn(t,e){Xr.has(e)||Xr.set(e,fl(e));let{geometry:o,parents:n,joint:a}=Xr.get(e),i=a.map(()=>new $e),s=[];for(let r=0;r<i.length;r++){let f=i[r],l=n[r];f.name=(e<0?"Left":"Right")+" glove "+r,f.position.fromArray(a[r]).multiplyScalar(.001),s.push(new It().makeTranslation(-f.position.x,-f.position.y,-f.position.z)),r&&f.position.sub(new E().fromArray(a[l]).multiplyScalar(.001)),(r?i[l]:t).add(f)}let c=new d0(o,j0());c.name=e<0?"Left glove":"Right glove",c.userData.keep=!0,c.frustumCulled=!1,c.bind(new m0(i,s),new It),t.add(c),t.userData.grip=(r,f=r,l=0)=>{for(let p=0;p<4;p++){let u=1+p*3,h=p?r+(p-1)*l:f;i[u].rotation.set((1.5-p)*.036*(1-h),0,-e*(.046+(.85+p*.064)*h)),i[u+1].rotation.z=-e*(.054+1.28*h),i[u+2].rotation.z=-e*(.026+.875*h)}i[13].rotation.set(-.23*r,.27*e*r,-e*.096),i[14].rotation.set(-.416*r,0,.122*e*r),i[15].rotation.x=-.194*r},t.userData.grip(.267)}var pl=[[242,242,465,780,996,10],[264,235,472,775,1007,16],[286,227,480,768,1014,20],[315,218,491,757,1025,22],[343,214,494,754,1028,23],[381,212,497,751,1032,25],[411,209,497,750,1034,23],[432,208,495,748,1036,23],[450,203,498,744,1039,23],[470,201,501,741,1042,24],[492,196,504,735,1046,24],[514,189,509,730,1049,23],[540,184,510,727,1054,21],[560,182,515,719,1056,19],[578,178,517,718,1059,17],[599,176,519,716,1059,16]],hl=[[538,297,410,834,945,43],[584,296,412,833,946,46],[619,292,415,826,951,47],[655,289,421,823,954,49],[688,286,422,818,958,47],[730,284,425,813,961,43],[763,275,427,810,965,45],[797,277,425,813,962,41],[835,275,428,810,964,38],[866,273,430,807,965,34],[891,269,434,804,972,33],[918,262,437,799,977,32],[952,260,441,796,980,33],[985,258,440,794,981,33],[1016,259,441,792,982,31],[1044,255,448,791,984,29],[1077,251,443,790,986,28],[1094,257,444,790,990,23],[1113,256,442,792,982,20]];function Jr(t,e,o,n,a){let i=Ut(t?hl:pl,e),s=n?-a:a;return i[(n?0:2)+(s>0?1:0)]+s*o*i[4]}var{abs:zp,sin:ne,cos:Me,PI:qt,exp:ea}=Math,$s=1316386,ti=2301736,ul=3354683,ei=4736338,dl=4405568,oi=12348983,ml=[[-78,53,192,69],[-68,54,198,67],[-54,53,192,66],[-45,52,178,65],[-39,51,158,64],[-31,49,129,62],[-20,47,103,60],[-5,46,82,57],[12,45,67,57],[31,44,57,58],[52,44,51,59],[70,45,49,57],[88,44,50,56],[99,40,46,51]],xl=[[-92,54,199,73],[-90,56,202,74],[-84,57,205,75],[-80,57,207,75],[-76,56,206,74],[-70,55,204,72],[-67,53,199,70]];function ri(t,e,o,n=0){let[a,i,s]=Ut(t,e),c=ne(o),r=Me(o),f=xt(c,.843),l=xt(r,.787),p=(s-i)*.5-l*((s+i)*.5+n),u=Gt((-e-12)/41),h=.103*ea(-(((p+18)/39)**2))*(1-.7*c),d=a*(1+u*(.095*r-.06-h))+n,m=f*d-8*u*Gt((-p-104)/78)+2.1*u*r,g=u*(8.2*Gt((-p-149)/49)+2.3*Gt((p-41)/30));return[m,e+g,p]}var Ee=(t,e,o=0)=>ri(ml,t,e,o),$r=(t,e,o=0)=>ri(xl,t,e,o),ni=(t,e=42)=>Array.from({length:e+1},(o,n)=>t(n*2*qt/e));function gl(t=1){let{grid:e,cord:o,finish:n}=Wt(t);e(52,50,(r,f)=>{let l=-78+177*f,p=r*2*qt,u=.77*Me(l*.321+.37*ne(p*7))*ea(-(((l-16)/32)**2));return[...Ee(l,p,u),.92+.066*ne(4*p+l*.051)+u*.054]},(r,f)=>f<.42?ti:ul,{loop:!0}),e(54,16,(r,f)=>$r(-92+25*f,2*qt*r),$s,{loop:!0}),e(54,5,(r,f)=>$r(-84+8*f,2*qt*r,1.21),ei,{loop:!0}),e(54,2,(r,f)=>{let[l,p,u]=$r(-92,2*qt*r);return[l*(1-.997*f),p,-62+(u+62)*(1-.997*f),.73]},$s,{loop:!0}),e(56,12,(r,f)=>{let l=r*qt*2,p=Gt((Me(l)-.31)/.61),u=Gt((-Me(l)-.19)/.69),d=-74+(-58+17.9*p+31.9*u+74)*f;return[...Ee(d,l,1.9+2.1*ne(f*qt)),.83+.16*ne(qt*f)]},2368817,{loop:!0}),o(ni(r=>Ee(-58+17.9*Gt((Me(r)-.31)/.61)+31.9*Gt((-Me(r)-.19)/.69),r,2.24)),1.08,ei,64),e(50,15,(r,f)=>{let l=r*2*qt,p=52+f*43+6*Me(l),u=2.2+4.1*ne(qt*f)-5.8*Gt((f-.84)/.16);return[...Ee(p,l,u),.83+.17*ne(f*qt)]},(r,f)=>f>.88?ti:3157817,{loop:!0}),e(52,5,(r,f)=>Ee(95+6*Me(2*qt*r)-16*f,2*qt*r,-3.5-12*f),1447456,{loop:!0}),o(ni(r=>Ee(54+6*Me(r),r,3)),1.26,1710115,49);let a=(r,f,l=0)=>Ee(r,f,2.7+3.94*ea(-((f/.319)**2))+l);e(16,32,(r,f)=>a(-37+131*f,(r-.5)*.98),2434100);let i=[65,44,23,4,-12,-25,-34],s=[.635,.63,.625,.583,.543,.502,.459];for(let r of[-1,1]){let f=l=>r*(.412+.132*l);e(11,32,(l,p)=>{let u=-38+105*p,h=f(p)+r*(.51+.136*Math.sin(qt*p))*l;return a(u,h,1.95+.59*ne(qt*l))},dl);for(let l of[.048,.44]){let p=Array.from({length:17},(u,h)=>a(-37.4+104*h/16,f(h/16)+r*l,2.29));o(p,.73,l>.3?8218712:1513253,22,4)}for(let[l,p]of i.entries()){let u=r*s[l],h=(y,w,M)=>y.map((k,T)=>(k-w[T])/M),d=h(a(p+.2,u,3),a(p-.2,u,3),.4),m=h(a(p,u+.006,3),a(p,u-.006,3),.012),g=Math.hypot(...d),x=d.reduce((y,w,M)=>y+w*m[M],0)/g,b=Math.sqrt(Math.max(1,Math.hypot(...m)**2-x**2));if(e(14,5,(y,w)=>{let M=qt*2*y,k=2.3+2.17*w,T=k*Me(M)/b;return a(p+(k*ne(M)-x*T)/g,u+T,3+ne(w*qt)*.981)},l<2?oi:8746339,{loop:!0}),l===i.length-1){r===1&&o(Array.from({length:12},(y,w)=>a(p,u*(1-w*2/11),4.23)),1.81,6050382,16,6);continue}let v=Array.from({length:11},(y,w)=>{let M=w/10,k=ne(M*qt),T=p*(1-M)+i[l+1]*M,C=u*(1-M)-r*s[l+1]*M;return a(T,C,4.73+k*(r===1?4.95:1.63))});o(v,1.87,l===0?9327670:5589330,13,6)}}e(8,23,(r,f)=>Ee(-32+117*f,qt+(r-.5)*.362,4.8+1.07*Me((r-.5)*qt)),2697520),o([[0,62,66],[0,84,68],[0,105,65],[0,114,58],[0,108,51],[0,86,51]],3.7,oi,18,7,1.43);for(let r of[-1,1]){for(let f of[0,.091])o(Array.from({length:18},(l,p)=>{let u=p/17;return Ee(-48+u*103,r*(1.107+1.18*u+.14*ne(qt*u)+f),2.66)}),.64,f?8614507:6509651,24,4);e(8,22,(f,l)=>{let p=1.14+1.2100000000000002*l,u=-41+f*9.75+l*72;return Ee(u,p*r,2.29+ne(qt*f))},4866372)}function c(r,f,l,p,u,h=0){let d=Me(u),m=ne(u);e(16,5,(g,x,b,v)=>{let y=g*2*qt,w=[.85,.98,1,.96,.85,.01][v],M=l*w*xt(ne(y),.48),k=p*w*xt(Me(y),.48),T=[-87.4,-89.8,-94.7,-97.9,-99,-99][v];return[r+M*d-k*m,T+x*h,f+k*d+M*m,.93-.17*x]},1644578,{loop:!0})}for(let r of[-1,1]){for(let[f,l]of[50,28,3,-27,-56,-85,-114,-143,-169].entries()){let p=f===8;c((p?29:f===0?24:f===1?29:f===2||f===3?31:38)*r-(p?4:0),l,9.45,9.4,-r*.236,p?5:0),f!==3&&c(r*(f===0?8.5:13.2)-(p?4:0),l-2,f===0?6.54:10.4,7.7,.372*r,p?4:0)}c(r*11-6,-187,11,9,.191*r,8)}return n()}var ta=new Map;function Xn(t,e){return ta.has(e)||ta.set(e,gl(e)),s0(t,ta.get(e),"field boot")}var Ao=`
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
`;var oa=.46,na=.31,bl=t=>{let e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)},vl;function yl(){let{sin:t,cos:e,exp:o,abs:n,PI:a}=Math,i=b=>o(-b*b),s=[],c=[],r=[],f=new Tt(13999488),l=new Tt(5515551),p=new Tt,u=76,h=44;for(let b=0;b<=h;b++){let v=b/h,y=465+v*146;for(let w=0;w<u;w++){let M=w*2*a/u,k=t(M),T=e(M),C=n(k),P=Math.max(0,T),S=Math.acos(T),z=i((S-.256-1.81*v)/.183)*i((v-.435)/.496),A=i((S-.544-1.856*v)/.273),B=i(C/.285)*i((v-.362)/.136)*P,I=3.14*z+1.58*B-1.34*A,G=i((v-.738)/.25),D=i(v/.267),V=37.55+17.3*D+8.93*G+2.84*v+I,R=39.64+10.11*D+6.83*G+10.21*i((v-.562)/.162)*P+2.45*v+I,W=k*V,N=-T*R+2.25-12.1*v+3.61*t(v*a);s.push(W*.001,y*.001,N*.001);let Q=525+31*(1-P)+6*C-y,X=1/(1+o((Q-8)/8.3)),ct=1/(1+o((y-493+9*P)/4.7)),vt=.016*t(3.17*W+2.35*y)*e(N*1.07),O=.121+.756*X+.39*ct+.137*A-.076*z+.031*B+vt;if(p.copy(f).lerp(l,Math.min(1,O)),c.push(p.r,p.g,p.b),b){let lt=b*u+w,J=b*u+(w+1)%u;r.push(lt-u,lt,J,J,J-u,lt-u)}}}let d=new nt;d.setAttribute("position",new F(s,3)),d.setAttribute("color",new F(c,3)),d.setIndex(r),M0(d);let m=d.attributes.position.array,g=d.attributes.normal.array;d.morphTargetsRelative=!0,d.morphAttributes.position=[],d.morphAttributes.normal=[];for(let[b,v,y]of[["TurnLeft",oa,0],["TurnRight",-oa,0],["LookUp",0,na],["LookDown",0,-na]]){let w=m.slice();for(let T=0;T<m.length;T+=3){let C=m[T],P=m[T+1],S=m[T+2],z=bl((P-.491)/.101);if(z===0)continue;let A=v*z*.9,B=y*z*.61,I=S+.009,G=P-.57;w[T]=e(A)*C+t(A)*I;let D=e(A)*I-t(A)*C;w[T+1]=.57+e(B)*G-t(B)*D,w[T+2]=e(B)*D+t(B)*G-.009}let M=Jo(w,d.index.array);for(let T=0;T<w.length;T++)w[T]-=m[T],M[T]-=g[T];let k=new jt(w,3);k.name=b,d.morphAttributes.position.push(k),d.morphAttributes.normal.push(new jt(M,3))}let x=new ht({vertexColors:!0,specular:2167826,shininess:24,side:Y});return x.onBeforeCompile=b=>{b.vertexShader=`varying vec3 throat;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
throat=position*1000.;`),b.fragmentShader=Ao+`varying vec3 throat;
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
    `)},{geometry:d,material:x}}function Po(t){let{geometry:e,material:o}=vl??(vl=yl()),n=new U(e,o);n.userData.keep=!0,n.name="Haesol • throat",t.add(n);let a=n.morphTargetInfluences;return i=>{let s=Math.min(1,Math.max(-1,i.rotation.y/oa)),c=Math.min(1,Math.max(-1,i.rotation.x/na));a[0]=Math.max(s,0),a[1]=Math.max(-s,0),a[2]=Math.max(c,0),a[3]=Math.max(-c,0)}}var ai="./media/haesol-gear.jpg?v=27acb1399be4";var _0=2369078,ue=1448229,er=7172483,nn=13984043,Jn=1250334,an=3158077,rn=2764869,ra=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),$n=.001398,on,wl,aa=()=>wl??(wl=Ct(7667703));function Zt(t,e=0,o=0,n=0){let a=new Z;return t.add(a),a.position.set(e,o,n),a}function si(){if(on)return on;let t=En(ai,Os,[65,68,83],8,"gear");return on=new ht({map:t,specular:1512481,shininess:16,side:Y}),on.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 panel;varying vec4 patchTint;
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
    `)},on}function tr(t,e){let o=0;for(;o<t.length-2&&t[o+1][0]<e;)o++;let n=t[o],a=t[o+1],i=L((e-n[0])/(a[0]-n[0]),0,1),s=t[Math.max(0,o-1)],c=t[Math.min(o+2,t.length-1)],r=f=>{let l=n[f]??0,p=a[f]??0,u=p-l,h=.5*(p-(s[f]??0)),d=.5*((c[f]??0)-l);return l+u*i*i*(3-2*i)+i*(1-i)*(h*(1-i)-d*i)};return[r(1),r(2),r(3),r(4),r(5)]}function Ce(t,e,o,{side:n=1,power:a=.9,color:i=_0,crease:s=0,panels:c,warp:r,lining:f=null,surface:l=null,nu:p=24,nv:u=28}={}){let h=[],d=[],m=[],g=[],x=new Tt,b=S=>{let z=Math.cos(S),A=Math.sin(S);return{a:S,co:z,sn:A,across:ra(A,a),depth:ra(z,a)}};function v(S,{a:z,co:A,sn:B,across:I,depth:G},D=0,V=tr(o,S)){let[R,W,N,Q,X]=V,ct=s*(.43*Math.sin(S*.171+B*2.91+A*5.4)+.31*Math.cos(S*.307+B*4.64-A*2.14)+.226*Math.sin(S*.072+5*z)),vt=r?.(S,A,B,I)||{},O=D+ct*(vt.wrinkle??1)+(vt.swell||0),lt=Q*$n+I*(R*$n+O),J=X*.001-G*((A>0?W:N)*.001+O);return[lt*n,(e-S-(vt.hem||0))*$n,J]}let y=o[0][0],w=o.at(-1)[0];for(let S=0;S<2;S++){let z=S===0,A=Array.from({length:p+1},(B,I)=>b((I/p-.5+S)*Math.PI));for(let B=0;B<=u;B++){let I=y+(w-y)*B/u,G=tr(o,I);for(let D=0;D<=p;D++){let V=A[D],{co:R,across:W}=V,N=c?.(I,W,z,R)||{},[Q,X,ct]=v(I,V,0,G);h.push(Q,X,ct),d.push((N.x||354)/1246,1-(N.y??I)/1263),x.setHex(N.color??i),N.shade!==void 0&&x.multiplyScalar(N.shade);let vt=(N.opacity??(c?.956:0))*L((Math.abs(R)-.065)/.31,0,1);m.push(x.r,x.g,x.b,vt);let O=h.length/3-1;if(D&&B){let lt=O-p-2,J=O-p-1,gt=O-1;n>0?g.push(lt,J,O,O,gt,lt):g.push(lt,gt,O,O,J,lt)}}}}if(f!==null){let S=p*2,z=S+1,A=h.length/3,B=[[0,1e-4,0,13525550],[0,-.0015,.00154,14911058],[0,-.004,.00189,8929572],[1,-.0055,0,f],[11,-.0074,0,f],[26,-.009,0,2432554],[57,-.012,0,1841447],[85,-.014,0,1644328]];for(let I=0;I<B.length;I++){let[G,D,V,R]=B[I];for(let W=0;W<=S;W++){let N=(W/p-.5)*Math.PI,Q=v(y+G,b(N),D);if(h.push(Q[0],Q[1]+V,Q[2]),d.push(W/S*.66,I*.121),x.setHex(R),m.push(x.r,x.g,x.b,0),W>0&&I>0){let X=A+I*z+W;g.push(X-z-1,X-1,X,X,X-z,X-z-1)}}}}for(let S of[!1,!0]){if(f!==null&&!S)continue;let z=[];for(let R=0;R<2;R++){let W=(R*(u+1)+(S?u:0))*(p+1);for(let N=0;N<p;N++)z.push(W+N)}let A=h.length/3,B=0,I=0,G=0;x.setHex(i);for(let R of z){let[W,N,Q]=h.slice(R*3,R*3+3);h.push(W,N,Q),B+=W,I+=N,G+=Q,d.push(.29,.6),m.push(x.r,x.g,x.b,0)}let D=z.length,V=A+D;h.push(B/D,I/D,G/D),d.push(.29,.6),m.push(x.r,x.g,x.b,0);for(let R=0;R<D;R++){let W=A+R,N=A+(R+1)%D;S===(n===1)?g.push(V,W,N):g.push(V,N,W)}}let M=new nt;if(M.setAttribute("position",new F(h,3)),M.setAttribute("uv",new F(d,2)),l){let S=new Float32Array(m.length/4*3);for(let z=0,A=0;z<m.length;z+=4)S[A++]=m[z],S[A++]=m[z+1],S[A++]=m[z+2];M.setAttribute("color",new jt(S,3))}else M.setAttribute("panel",new F(m,4));M.sheets=[0,1].map(S=>({vertex:S*(p+1)*(u+1),offset:S*6*p*u,n:p,m:u,reverse:n<0})),M.setIndex(g),M0(M);let k=M.attributes.normal,T=new E,C=new E,P=(p+1)*(u+1);for(let S=0;S<=u;S++)for(let z of[0,p]){let A=S*(p+1)+z,B=S*(p+1)+P+p-z;for(let I of[k,M.attributes.color])I&&(T.fromBufferAttribute(I,A).add(C.fromBufferAttribute(I,B)),I===k?T.normalize():T.multiplyScalar(.5),I.setXYZ(A,T.x,T.y,T.z),I.setXYZ(B,T.x,T.y,T.z))}return rt(t,M,l||si()),(S,z,A=.0018,B=!1)=>{let[I,,,G]=tr(o,S),D=Math.asin(ra(L((z-G)/I,-1,1),1/a));return v(S,b(B?Math.PI-D:D),A)}}function Bt(t,e,o,n,a=18){let i=new g0(e.map(s=>new E(...s)));return rt(t,new fo(i,a,o,5),Nt(n))}function Ml(t,e,o,n,a,i,s,c=1){let[r,f,l,p]=s,u=new pt(a,i),h=u.attributes.uv;for(let d=0;d<4;d++)h.setXY(d,(r+(l-r)*h.getX(d))/1246,1-(f+(p-f)*(1-h.getY(d)))/1263);u.setAttribute("panel",new F(Array(4).fill([1,1,1,1]).flat(),4)),rt(t,u,si(),e,o,n).rotation.y=c>0?0:Math.PI}function ii(t){let e=[[212,48,48,58,0,2],[224,69,73,75],[235,91,83,85],[254,114,94,99],[281,129,105,104],[318,134,122,105],[351,130,136,103],[379,122,132,99],[411,109,112,96],[444,100,99,92],[485,109,104,102],[510,111,106,104],[531,104,98,97],[544,101,96,95]],o=p=>tr([[212,47],[245,88],[300,109],[342,108],[385,102],[425,96],[477,103],[531,100]],p)[0],n=Ce(t,565,e,{color:_0,crease:.0047,nu:46,nv:66,power:.89,panels:(p,u,h,d)=>{let m=h?355-o(p)*u:888+.927*o(p)*u,g=Math.abs(u);return{x:m,color:p<324?nn:_0,opacity:g>.91?.58:.986}},warp:(p,u,h,d)=>({wrinkle:.6+.53*(p>370),swell:p>290&&p<425?.0033*Math.cos(d*8)*Math.abs(u):0})});Ce(t,565,[[197,34,48,53],[198,37,54,58],[201,38,57,59],[204,38,58,61],[215,41,65,65],[233,46,68,69],[284,43,106,69]],{color:ue,nu:82,nv:38,warp:(p,u,h)=>({hem:(5.41*Math.max(0,u)**3-2.77*h+1.46*Math.cos(4*h))*(281-p)/84,swell:86e-5*Math.cos(59*Math.acos(u))+.00162*Math.cos(.386*p+4*h)}),panels:(p,u,h,d)=>({x:355-21*u,y:L(p,212,228),opacity:.36,color:p<201?4603978:2105904,shade:1+.33*Math.cos(59*Math.acos(d))})});let a=Ce(t,565,[[181,59,87,82],[188,63,88,86],[207,60,81,87],[221,64,81,86],[238,78,85,91],[261,90,91,95],[280,88,95,99]],{color:nn,lining:3744561,crease:.00285,nu:48,nv:30,warp:(p,u,h,d)=>({hem:(Math.max(0,u)**7*66+4.2*h+1.82*Math.sin(7.1*d))*Math.max(0,1-(p-181)/90),swell:-.008*Math.max(0,u)**4+.001*Math.sin(p*.7)}),panels:(p,u,h)=>({x:h?355-u*58:896+u*56,y:h?Math.max(202,p+Math.max(0,1-Math.abs(u)*1.8)*21):Math.max(191,p),opacity:.86})});for(let p of[-1,1]){let u=Array.from({length:71},(d,m)=>a(185,p*62.02*Math.sin(Math.PI*m/70),87e-5,m>35));Bt(t,u,84e-5,10897955,76);let h=Array.from({length:27},(d,m)=>a(182+3.58*m,p*4.4,.00332));Bt(t,h,.0031,ue,31)}let i=Array.from({length:28},(p,u)=>280+u*9.4),s=(p,u)=>i.map(h=>n(h,p,u));Bt(t,s(0,.0036),.0043,ue,34);for(let p of[-1,1]){Bt(t,s(p*5,.0021),.0011,11224604,28);let u=Array.from({length:10},(y,w)=>n(422+9.02*w,p*(63+w*1.96),.0048));Bt(t,u,.0041,_0,12);let[h,d,m]=u[0];q(t,h,d-.012,m-.002,.008,.03,.007,ue,.002);let[g,x,b]=n(326,89*p,.017),v=q(t,g,x,b,.044,.032,.013,ue,.004);v.rotation.y=-.473*p,v.rotation.z=.23*p,q(t,g,x,b-.007,.036,.007,.005,er,.001).rotation.y=-.473*p}Zs(t,n);let c=n(290,0,.026);q(t,0,c[1],c[2]-.005,.046,.023,.016,ue,.004);for(let p of[-1,1])q(t,p*.017,c[1],c[2]-.013,.005,.021,.003,er);let r=n(310,0,.008);q(t,...r,.009,.031,.006,5198690,.002);let f=Zt(t,...n(262,-77,.035));f.rotation.y=.49,q(f,0,0,0,.054,.074,.032,ue,.009),q(f,0,.003,-.016,.045,.057,.008,an,.004);for(let p=0;p<5;p++)q(f,0,-.011+p*.005,-.021,.036,.002,.003,Jn);q(f,.011,.02,-.022,.014,.003,.003,aa()),mt(f,[-.019,.016,.003],[-.019,.064,.001],.004,ue),et(f);let l=[];for(let p=0;p<=84;p++){let u=p/84,h=u*2*Math.PI*13;l.push([f.position.x-.054*u+.005*Math.cos(h),f.position.y-.029-.132*Math.sin(u*2.41),f.position.z-.062*Math.sin(u*2.6)+.006*Math.sin(h)+.066*u])}Bt(t,l,.0029,ue,126)}function kl(t){let e=Zt(t,0,.275,.104);Ks(e),Ml(e,0,.064,.1235,.117,.051,[860,308,942,344]),q(e,0,.099,.125,.052,.004,.004,aa(),.001);for(let o of[-1,1])for(let n of[.093,.041,-.028,-.08])_(e,o*.059,n,.123,.00276,.00276,.0017,5591908);for(let o=0;o<6;o++)q(e,-.031,-.065+.009*o,.124,.082,.004,.003,Jn,.001);q(e,.043,-.048,.126,.038,.033,.004,ue,.002);for(let o=0;o<4;o++)q(e,.032+o*.0074,-.048,.13,.003,.017,.001,o>2?12153154:aa());mt(e,[.08,.111,.074],[.1,.232,.084],.0044,Jn),mt(e,[.08,.111,.074],[.087,.153,.078],.0094,an),mt(e,[.086,.149,.078],[.087,.156,.078],.0096,er),_(e,.1,.232,.084,.0054,.0054,.0054,Jn),Bt(e,[[-.044,.141,.057],[-.038,.16,.057],[.036,.16,.057],[.044,.141,.057]],.006,ue),et(e)}function Tl(t){Ce(t,565,[[518,97,94,95],[534,114,105,111],[558,119,108,113],[589,125,112,119],[624,126,111,123],[640,107,93,104],[650,66,72,79],[654,14,14,18]],{power:.9,crease:.0036,color:rn,nu:36,nv:23,panels:(e,o,n)=>({x:n?354-103*o:888+103*o,y:e,opacity:.95})}),Ce(t,565,[[521,109,98,97],[525,114,109,111],[538,116,111,115],[556,118,112,116],[558,113,109,110]],{power:.95,color:an,nu:36,nv:8,panels:(e,o,n)=>({x:n?358-106*o:895+106*o,y:L(e,531,550),opacity:.88})}),q(t,0,.034,-.112,.062,.041,.016,ue,.005);for(let e of[-1,1])q(t,.026*e,.034,-.122,.007,.038,.003,er,.001),q(t,.075*e,.034,-.102,.013,.055,.012,rn,.002).rotation.y=-e*.426,q(t,.081*e,.033,.108,.015,.057,.012,rn,.002).rotation.y=e*.489,q(t,.152*e,.038,.023,.037,.058,.077,ue,.007),q(t,.172*e,.04,.023,.008,.04,.063,an,.002)}function ci(t,e,o=!1){let n=Ue(t,.171*e,289*$n,.005),a=Ue(n,0,-.263,0),i=Zt(a,0,-.227,0),s=(r,f,l,p)=>{let u=r>330&&r<344||r>352&&r<366;return{x:Jr(!1,r-4*f,f,l,e),y:r-4*f,color:u?14538187:!l&&r>433&&r<517?an:nn,opacity:r>244&&r<577?u?.36:.89:.27}},c=new Z;Ce(c,276,[[229,2,5,6,-30],[238,23,39,48,-20],[251,35,51,57,-11],[270,36,58,59],[297,39,63,66],[331,38,61,66],[355,39,59,64],[385,35,58,61],[414,34,54,54],[435,32,51,54],[450,31,51,53],[463,32,49,54],[476,32,48,52],[495,35,52,56],[523,34,52,54],[553,29,45,44],[577,25,38,39],[594,22,34,34],[606,21,31,32],[615,18,25,26]],{side:e,power:.952,color:nn,crease:.0041,nu:24,nv:82,panels:s,warp:(r,f,l)=>({wrinkle:r>597?.18:r>406?.87+.46*Math.cos(l*2.74):r>329&&r<366?.32:.721,swell:-.00382*Math.exp(-(((r-463)/8)**2))*Math.max(0,f)+.00123*Math.sin(l*8.7)*Math.max(0,f)})}),tn(t,c.children[0],n,a,e<0?"Left sleeve":"Right sleeve",.071);for(let r of[333,352])Ce(n,276,[[r,40,64,68],[r+1,41,65,69],[r+11,41,65,69],[r+12,39,64,67]],{side:e,power:.95,color:12960963,crease:95e-5,nu:22,nv:4,warp:(f,l,p)=>({hem:-5*p}),panels:(f,l,p)=>({x:p?210-19*l:750+19*l,y:340-6*l,opacity:.215})});q(n,.051*e,-.026,.004,.011,.045,.057,9912105,.003),q(n,.056*e,-.025,.005,.004,.038,.051,nn,.002);for(let r=0;r<2;r++)q(n,.059*e,-.032+r*.01,.004,.002,.004,.029,r?_0:15656139);return Ce(a,447,[[573,24,36,36],[580,28,43,43],[584,28,43,43],[593,24,38,38],[604,22,37,37],[607,22,36,36],[609,21,34,34]],{side:e,color:_0,nu:25,nv:12,panels:r=>({color:r<582?10307628:r>605?ue:_0,opacity:0,shade:.84+.16*Math.sin(r*1.04)})}),o||Zn(i,e),{shoulder:n,elbow:a,hand:i}}function zl(t,e){let o=new Z,n=Ue(t,e*.081,-.031,0),a=Ue(n,0,-.416,0),i=Ue(n,0,-.416,0),s=Zt(a,0,-.395,0),r=Ce(o,587,[[542,30,49,62],[559,47,81,93],[587,56,97,107],[617,62,104,109],[645,63,99,103],[688,60,99,92],[733,58,94,93],[767,54,89,91],[825,47,74,78],[856,44,69,66],[880,43,68,63],[891,43,67,64],[911,44,65,69],[942,41,61,74,0,4],[984,41,58,72,0,7],[1015,39,53,68,0,6],[1045,36,52,58,0,3],[1077,36,55,57],[1091,33,48,54],[1106,26,43,47],[1113,27,41,48]],{side:e,power:.924,color:rn,crease:.0043,nu:30,nv:112,panels:(f,l,p)=>{let u=p?Math.abs(((Math.abs(f-883)/60)**3+(Math.abs(l)/.821)**3)**.3333333333333333-1):9;return{x:Jr(!0,f,l,p,e),y:f,opacity:.916-.312*Math.exp(-890*u*u),color:u<.078?7823185:rn}},warp:(f,l,p)=>({wrinkle:.8+.4*Math.exp(-(((f-844)/54)**2)),swell:.0038*Math.max(0,l)*Math.exp(-(((f-883)/49)**4+(p/.85)**4))})});return tn(t,o.children[0],n,a,"Patrol • articulated trousers",.102,-1,i),Un(n,e),Bt(n,[r(667,61,.001),r(763,55,.002),r(804,49,.001)],.0016,6705474),Xn(s,e),{thigh:n,shin:a,foot:s,kneeGuide:i}}function li(t,e){ii(t),kl(t),Tl(e);let o=Po(t),n=[];for(let a of[-1,1]){let i={...zl(e,a),...ci(t,a)};for(let s of Object.values(i))et(s);n.push({s:a,...i})}return n.throat=o,et(t),et(e),n}function Sl(t){let e=Zt(t,0,-.644,0);ii(e);let o=Po(e),n=[-1,1].map(a=>{let{shoulder:i,elbow:s,hand:c}=ci(e,a,!0);return c.removeFromParent(),s.removeFromParent(),e.add(s),et(i),et(s),{side:a,shoulder:i,elbow:s}});return n.throat=o,et(e),n}var sa=1317156;var Al=12078881,Pl=16092475,Cl=11978442;function Co(t,e,o,n,a=[1,0,0],i=.005){let s=new g0(e.map(h=>new E(...h))),c=new E(...a).normalize(),r=[],f=[],l=Math.max(9,e.length*3);for(let h=0;h<=l;h++){let d=s.getPoint(h/l),m=s.getTangent(h/l),g=new E().crossVectors(m,c).normalize().multiplyScalar(i*.5),x=new E().crossVectors(g,m).normalize().multiplyScalar(o*.5);for(let[b,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let y=d.clone().addScaledVector(x,b).addScaledVector(g,v);r.push(y.x,y.y,y.z)}if(h)for(let b=0;b<4;b++){let v=h*4+b,y=h*4+(b+1)%4;f.push(v-4,y-4,y,v-4,y,v)}}let p=4*l;f.push(2,1,0,0,3,2,p,p+1,p+2,p+2,p+3,p);let u=new nt;return u.setAttribute("position",new F(r,3)),u.setIndex(f),u.computeVertexNormals(),rt(t,u,Nt(n))}function or(t,e,o,n,a,i=Pl){let s=Zt(t,e,o,n);s.rotation.z=a,Bt(s,[[.023,-.012,0],[.01,.004,0],[-.013,.001,0],[-.025,-.012,0],[-.018,-.057,0],[-.01,-.08,0],[.008,-.085,0],[.019,-.08,0],[.02,-.059,0]],.0052,i,30),mt(s,[.02,-.064,0],[.022,-.011,0],.0042,Cl),mt(s,[.02,-.044,0],[.022,-.02,0],.0074,6518920);for(let f=0;f<5;f++)mt(s,[.021,-.026-f*.0038,0],[.021,-.0272-f*.0038,0],.0077,sa);return _(s,.02,-.064,0,.006,.007,.006,i),_(s,.02,-.064,-.0055,.0025,.0025,.0016,sa),et(s),s}function fi(t,e){let o=[];for(let r of[-1,1]){let f=or(t,r*.137,-.003,-.082,-r*.23,r===1?15430950:10010571);f.rotation.y=-r*.61;let l=or(t,r*.142,-.006,.084,r*.19,r===1?10986668:3055559);l.rotation.y=r*.53;let p=[[[r*.109,.044,-.095],[r*.123,.01,-.114],[r*.156,-.005,-.08],[r*.174,-.003,-.035],[r*.165,.035,-.027]],[[r*.168,.035,.038],[r*.169,-.007,.063],[r*.137,-.008,.101],[r*.088,.002,.127],[r*.077,.048,.106]]];for(let u of p){Bt(t,u,.005,sa,18);for(let h of[u[0],u.at(-1)])q(t,...h,.019,.031,.014,Al,.004)}o.push({front:f,rear:l,s:r,velocity:0,swing:0})}let n=[],a=Nt(3617082);for(let{thigh:r,s:f}of e){let l=[[-.103,.011,.015],[.105,.01,.075]];for(let p=0;p<2;p++){let[u,h,d]=l[p],m=new E(d*f,h,u),g=new E(f*(p===0?-.044:.025),-.137,p===0?-.082:.094),x=rt(t,new ge(.024,1,.008),a);x.name="Thigh link",x.userData.keep=!0,n.push({thigh:r,start:m,local:g,strap:x})}}let i=new E(0,1,0),s=new E,c=new E;return(r,f,l,p,u,h)=>{for(let d of n)c.copy(d.local).applyQuaternion(d.thigh.quaternion).add(d.thigh.position),s.subVectors(c,d.start),d.strap.position.copy(d.start).lerp(c,.5),d.strap.scale.y=s.length(),d.strap.quaternion.setFromUnitVectors(i,s.normalize());for(let d of o){let m=p*.29*Math.cos(l-.22)*d.s+.09*u+.14*h+.017*Math.sin(2.43*f),g=Math.min(r,.09);for(;g>0;){let x=Math.min(.01,g);d.velocity+=((m-d.swing)*135-d.velocity*14)*x,d.swing+=d.velocity*x,g-=x}d.front.rotation.x=.24+d.swing*.7,d.rear.rotation.x=-.24+d.swing*.8}}}var yt=1448486,pi=3160135,c0=2435637,N0=12999466,Bo=15499582,cn=11254204,rr=15722190,ia=2380138,ar=1518915,Io=1057073,Il=8548702,Bl=1448227,{sin:je,cos:T0,abs:sr,PI:hi}=Math,Rt=t=>Math.exp(-t*t),sn,nr;function Ll(){return sn||(sn=new ht({vertexColors:!0,side:Y,shininess:17,specular:2106411}),sn.onBeforeCompile=t=>{t.vertexShader=`varying vec3 threadPt;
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
   `)},sn)}function Qe(t,e,o,n){return Ce(t,e,o,{surface:Ll(),color:yt,...n})}function ql(t,e){Bt(t,e,.0058,yt,27),Bt(t,e.map(([i,s,c])=>[i,s,c-.0048]),.0016,8943219,29);let[o,n,a]=e[1];q(t,o,n,a-.006,.011,.018,.008,cn,.002),q(t,o+.001,n-.017,a-.011,.009,.026,.003,yt,.001),q(t,o+.001,n-.025,a-.013,.009,.004,.002,Bo)}function ui(t,e){let o=Qe(t,565,[[217,42,59,66],[223,59,66,79],[237,90,77,90],[250,112,86,93],[269,128,95,98],[290,129,101,97],[313,124,109,94],[341,119,123,90],[364,115,124,88],[387,108,111,84],[414,99,94,82],[439,93,90,80],[469,96,93,87],[497,105,97,96],[532,108,99,98],[552,110,96,98]],{power:.906,nu:45,nv:70,color:ia,crease:.00255,panels:(s,c,r)=>{let f=sr(c),l=s<250+55*f**3,p=f>.76-.14*Rt((s-425)/75),u=1-.22*Rt((s-393)/27)-.23*f**3-.26*Rt((s-529)/21)+.074*je(.23*s+7*c);return{color:l?ar:p?Io:r?ia:2505552,shade:u}},warp:(s,c,r,f)=>({wrinkle:.3+1.2*Rt((s-485)/54)+.61*Rt((s-402)/28),swell:.0017*T0(8*f)*Math.max(0,c)*Rt((s-348)/51)+.002*Rt((s-446-23*f)/6)})});Qe(t,565,[[196,34,49,51],[196.9,39,56,54],[199,42,62,58],[202,43,63,61],[207,46,66,65],[222,50,70,67],[238,60,83,79],[255,66,90,81]],{color:Io,nu:53,nv:41,power:.974,panels:(s,c,r,f)=>({color:s<197?Io:s<202?N0:s<204?7554349:Io,shade:.88+.106*je(62*Math.acos(f))+.058*T0(c*8)}),warp:(s,c,r)=>({hem:(Math.max(0,c)**4*.356+.04*r)*(254-s),swell:58e-5*je(62*Math.acos(c))+.00135*T0(.36*s+2.43*r)})}),ql(t,[236,247,260,282,313,338,363,387,409,435,468,499,529].map(s=>o(s,0,s<259?.0089:.0023)));for(let s of[-1,1]){let c=[[266,68],[294,97],[317,94],[353,83],[395,71],[448,57],[475,59],[515,70]];for(let p of[0,1])Bt(t,c.map(([u,h])=>o(u,(h+p*2.5)*s,.0018)),p?75e-5:.0015,p?5731200:ar,26);let f=[[247,75],[269,83],[299,83],[332,81],[351,79],[385,78],[413,77],[455,85],[476,90],[502,92],[516,93]].map(([p,u])=>o(p,s*u,.012));f.unshift([s*.11,.471,-.051],[s*.103,.474,-.073]),Co(t,f,.042,c0,[1,0,0],.007),Bt(t,f.map(([p,u,h])=>[p-.015*s,u,h-.004]),.0017,6643031,22);let l=o(292,83*s,.022);q(t,...l,.049,.044,.014,yt,.004).rotation.y=-s*.41;for(let p=-1;p<=1;p++)q(t,l[0],l[1]+p*.011,l[2]-.009,.037,.003,.006,p?5857649:N0,.001).rotation.y=-s*.41;Co(t,[[s*.105,.468,-.068],[s*.106,.472,.008],[s*.1,.455,.074],[s*.09,.39,.098],[s*.084,.26,.103],[s*.113,.118,.088]],.042,pi,[1,0,0],.009),Co(t,[[s*.109,.356,-.105],[s*.062,.355,-.116],[s*.026,.354,-.12],[0,.354,-.121]],.017,yt,[0,1,0]),q(t,s*.022,.355,-.123,.009,.027,.011,s<0?cn:yt,.002)}q(t,0,.354,-.129,.036,.025,.011,c0,.003),q(t,0,.354,-.136,.019,.015,.005,Bo,.002);let n=Zt(t,-.113,.285,-.112);n.rotation.set(.05,.5,-.05),q(n,0,0,0,.048,.081,.031,c0,.006),q(n,0,.013,-.017,.04,.032,.004,yt,.001),q(n,0,.014,-.02,.03,.014,.002,Ct(6479057));for(let s=0;s<5;s++)q(n,0,-.009-s*.0047,-.017,.034,.0018,.004,1054756);if(mt(n,[-.015,.035,0],[-.017,.126,.008],.003,yt),mt(n,[-.015,.037,0],[-.017,.065,.002],.0062,yt),mt(n,[.013,.039,0],[.013,.047,0],.0063,Bo),et(n),e)return;let a=Zt(t,0,.288,.089),i=Qe(a,134,[[11,42,29,27],[19,68,36,55],[44,82,41,73],[87,84,46,84],[161,80,46,87],[212,72,44,75],[243,52,32,57],[249,29,20,23]],{color:c0,nu:32,nv:36,crease:.0025,power:.69,panels:(s,c,r)=>({color:sr(c)>.8?yt:s<71?N0:4739162,shade:.95+.065*Math.cos(s*.17+4*c)})});for(let s of[-1,1]){Bt(a,[[18,29],[34,52],[74,70],[111,68],[153,65],[218,53],[243,25]].map(([r,f])=>i(r,s*f,.004,!0)),.0033,yt,26),Co(a,[[33,32],[66,47],[123,48],[175,45],[222,35]].map(([r,f])=>i(r,f*s,.005,!0)),.023,yt,[1,0,0]);for(let r=0;r<5;r++){let f=i(84+r*22,s*(48-r),.012,!0);q(a,...f,.026,.009,.01,r===4?N0:pi,.001).rotation.y=.26*s}}Bt(a,[[-.038,.149,.022],[-.035,.183,.01],[.033,.183,.01],[.042,.147,.02]],.007,yt);for(let s=0;s<4;s++){let c=109+s*26;Bt(a,[i(c,-46,.014,!0),i(c+17,0,.012,!0),i(c+26,46,.014,!0)],.0024,13935977),Bt(a,[i(c,46,.014,!0),i(c+17,0,.013,!0),i(c+26,-46,.014,!0)],.0024,13935977)}q(a,0,.061,.085,.096,.05,.02,yt,.008),q(a,0,.061,.097,.081,.034,.009,2642013,.004);for(let[s,c]of[2,1,9].entries()){let r=[93,36,111][s];for(let f=0;f<7;f++)if(r>>f&1){let l=[0,-1,1,0,-1,1,0][f],p=[2,1,1,0,-1,-1,-2][f];q(a,(s-1)*.019+l*.005,.061+p*.005,.102,l?.0023:.011,l?.009:.002,.002,rr)}}q(a,0,.095,.078,.042,.005,.005,Ct(9829083),.001);for(let s=0;s<9;s++){let c=(s-4)*.017,r=Array.from({length:20},(f,l)=>[c+.002*je(l*.9),-.114+.031*T0(l*hi*2/19),.083+.03*je(l*hi*2/19)]);Bt(a,r,.0085,s%3===0?10766372:14251055,22)}for(let s of[-1,1])Co(a,[[s*.054,-.062,.092],[s*.054,-.083,.116],[s*.054,-.126,.121],[s*.054,-.151,.09],[s*.054,-.142,.037]],.019,yt,[1,0,0]);or(a,.097,-.009,.095,-.26,9419202),et(a)}function di(t,e,o){let n=new $e,a=new $e;n.position.set(e*.17,.414,.003),a.position.set(0,-.268,0),t.add(n),n.add(a);let i=Zt(a,0,-.237,0);nr||(nr=new ht({vertexColors:!0,shininess:17,specular:2694425,side:Y}));let s=new Z;Ce(s,276,[[258,19,29,32,-7],[277,30,45,45],[304,32,51,52],[342,33,51,51],[371,31,52,52],[389,30,53,54],[410,29,48,48],[432,27,41,43],[449,24,36,41,0,2],[460,25,35,42,0,4],[470,25,34,42,0,4],[484,26,37,41,0,2],[498,29,41,40],[510,30,44,40],[530,29,41,37],[554,26,37,32],[575,23,32,29],[605,19,27,25],[615,15,23,21],[621,10,15,15]],{side:e,power:.987,color:13140832,nu:32,nv:76,surface:nr,panels:(h,d,m)=>({color:13337447,shade:1-.22*Rt((h-345)/16)-.14*Rt((h-465)/11)-.08*Rt((h-560)/15)+d*.055}),warp:(h,d,m)=>({swell:.0026*d*Rt((h-396)/30)+.0025*m*Rt((h-448)/16)+.0021*je(m*6)*Rt((h-507)/22)-.0016*Rt((h-465)/3)*Math.max(0,d)})});let c=s.children[0].geometry,r=c.attributes.position,f=[],l=[];for(let h=0;h<r.count;h++){let d=.052-.38*r.getZ(h),m=L(.5-(r.getY(h)+.268)/(d*2),0,1),g=m*m*(3-2*m);f.push(0,g>0?1:0,0,0),l.push(1-g,g,0,0)}c.setAttribute("skinIndex",new lo(f,4)),c.setAttribute("skinWeight",new F(l,4)),c.translate(...n.position.toArray());let p=[.414,.146].map(h=>new It().makeTranslation(-e*.17,-h,-.003)),u=new d0(c,nr);u.name=e<0?"Left arm":"Right arm",u.userData.keep=!0,u.bind(new m0([n,a],p),new It),u.frustumCulled=!1,t.add(u),Qe(n,276,[[226,8,10,12,-28],[233,23,39,42,-19],[246,31,49,52,-8],[261,36,56,56],[288,39,61,62],[311,38,58,58],[337,36,57,56],[342,36,56,57],[346,35,56,56],[350,33,53,55]],{side:e,power:.951,crease:.0021,nu:26,nv:31,color:ar,panels:(h,d)=>({color:h>341?N0:h>335?yt:h<280?ar:ia,shade:1+.09*je(d*8+.11*h)}),warp:(h,d,m)=>({hem:h>310?2.8*m:0})}),q(n,.055*e,-.027,.005,.006,.059,.052,Io,.003);for(let h=0;h<2;h++)for(let d of[-1,1]){let m=q(n,.058*e,-.022-h*.012,d*.009+.005,.002,.005,.022,h?Bo:rr,.001);m.rotation.x=.31*d}Qe(a,455,[[549,23,37,34],[553,26,39,36],[562,26,37,35],[579,23,34,31],[612,22,32,31],[621,21,31,32]],{side:e,color:yt,crease:.00135,power:.937,nu:21,nv:18,panels:(h,d)=>({color:h>613?7358262:h<557?10768683:c0,shade:.77+.16*je(h*.7)})});for(let h=0;h<4;h++){let d=552+h*12;Qe(a,455,[[d,27-h,39-h*1.4,36-h*.9],[d+3,27-h,40-h*1.4,36-h*.9],[d+7,27-h,39-h*1.4,36-h*.9]],{side:e,nu:12,nv:2,color:h===1?6773070:Bl,warp:(m,g,x)=>({hem:x*4})})}if(e===-1){q(a,-.036,-.18,.001,.016,.046,.044,yt,.006),q(a,-.036-.008,-.18,0,.004,.042,.04,cn,.001),q(a,-.036-.011,-.18,0,.003,.038,.035,1057323,.001);for(let m=0;m<4;m++)q(a,-.036-.014,-.18-.005+m*.003,.004,.001,.001,.009+m*.004,m%2?2199458:Ct(7596522));_(a,-.036,-.18+.006,-.024,.003,.005,.003,N0)}return o||Zn(i,e),{shoulder:n,elbow:a,hand:i}}function jl(t){Qe(t,565,[[514,98,94,94],[526,107,101,107],[550,114,106,119],[584,123,113,124],[610,122,111,122],[624,114,103,115],[643,80,77,82],[657,48,50,52],[664,14,19,20]],{color:5656644,power:.917,crease:.0027,nu:40,nv:28,panels:(e,o)=>({color:sr(o)>.83?c0:5590601,shade:.87+.1*T0(12*o)-.16*Rt((e-541)/21)})}),Qe(t,565,[[507,105,99,105],[510,114,106,109],[527,119,111,116],[551,126,119,129],[562,123,118,127],[565,112,109,112]],{color:yt,power:.909,nu:40,nv:16,panels:e=>({color:e<514||e>556?11098666:e>524&&e<548?3618365:yt})});for(let e of[-1,1]){for(let o of[0,1,2]){let n=e*(.36+o*.56),a=q(t,.171*je(n),.04,-.121*T0(n),.017,.072,.011,1120292,.004);a.rotation.y=-n}q(t,.063*e,.04,-.116,.055,.043,.014,yt,.004).rotation.y=-.36*e,q(t,.059*e,.04,-.125,.028,.028,.006,cn,.001).rotation.y=-.36*e,q(t,.059*e,.04,-.128,.018,.017,.006,yt,.001).rotation.y=-.36*e}q(t,0,.04,-.122,.062,.06,.025,Io,.009),q(t,0,.04,-.138,.05,.036,.007,Bo,.003),q(t,0,.04,-.143,.035,.022,.006,yt,.002),Bt(t,[[-.013,.025,-.137],[-.022,.009,-.159],[0,-.032,-.16],[.022,.009,-.159],[.013,.025,-.137]],.0059,13928516,25),q(t,0,.01,.136,.146,.084,.054,c0,.014),q(t,0,.009,.162,.126,.071,.02,4801610,.007),q(t,.018,.012,.174,.009,.037,.003,rr),q(t,.018,.012,.174,.037,.009,.003,rr),q(t,-.041,.014,.174,.007,.049,.003,Bo)}function Dl(t,e){let o=new Z,n=Ue(t,e*.081,-.031,0),a=Ue(n,0,-.416,0),i=Ue(n,0,-.416,0),s=Zt(a,0,-.395,0),c=(l,p,u)=>({color:sr(p)>.82?3486778:u?6313804:5261891,shade:.92+.055*je(15*p+.13*l)-.2*Rt((l-654)/21)-.23*Rt((l-880)/21)+.09*T0(11*p)}),r=Qe(o,587,[[546,32,59,63],[557,44,76,89],[582,54,91,103],[609,60,98,106],[645,61,96,101],[674,59,92,94],[707,57,94,89],[740,55,91,86],[773,51,82,75],[817,46,73,73],[847,43,67,67],[876,42,65,62],[887,42,64,61],[903,42,66,67],[931,39,61,71,0,4],[981,39,54,69,0,7],[1010,34,49,63,0,5],[1051,30,42,53,0,2],[1082,28,41,47],[1113,25,36,43],[1139,22,32,35]],{side:e,panels:(l,p,u,h)=>{let d=Math.abs(l-885+3.8*h-2*p);return d>28&&d<45?{color:d<31||d>42?yt:2698294,shade:.78+.25*T0(d*1.4)}:l>1025?{color:c0}:c(l,p,u)},power:.946,nu:28,nv:126,crease:.00356,warp:(l,p,u)=>({wrinkle:.515+.97*Rt((l-841)/41)+1.11*Rt((l-1018)/42),swell:.0026*je(.121*l+9*u)*Rt((l-746)/105)+.0043*Rt((Math.abs(l-885+3.8*p-2*u)-37)/9)})});tn(t,o.children[0],n,a,"Ascent • articulated trousers",.099,-1,i),Qe(n,587,[[651,59,96,101],[654,63,101,103],[662,64,102,103],[681,63,101,101],[690,61,98,98],[694,58,93,94]],{side:e,nu:31,nv:12,power:.934,panels:l=>({color:l<657||l>686?N0:l<662||l>681?yt:3684418}),warp:(l,p,u)=>({hem:7*u-7*p})}),q(n,.087*e,-.134,-.041,.012,.053,.057,yt,.006).rotation.y=.335*e,q(n,.094*e,-.134,-.044,.01,.031,.042,cn,.004).rotation.y=.335*e,q(n,.099*e,-.134,-.045,.01,.022,.024,c0,.003).rotation.y=.335*e;for(let l of[-1,1])Bt(n,[[695,56],[721,54],[768,50],[802,46]].map(([p,u])=>r(p,u,.0018,l===-1)),.0014,8286298,23);Qs(i);let f=(l,p,u)=>{let h=r(l,p,u);return h[1]-=a.position.y,h};for(let l of[1,2])Bt(a,[[947,31],[971,29],[1013,25],[1041,23],[1082,19]].map(([p,u])=>f(p,u+l*1.7,.0022)),.0011,l===1?Il:yt);return Un(n,e,!0),Xn(s,e),{thigh:n,shin:a,foot:s,kneeGuide:i}}function mi(t,e){ui(t,!1);let o=Po(t);jl(e);let n=[-1,1].map(a=>{let i={...Dl(e,a),...di(t,a,!1)};for(let s of Object.values(i))et(s);return{s:a,...i}});return n.tick=fi(e,n),n.throat=o,et(t),et(e),n}function Gl(t){let e=Zt(t,0,-.644,0);ui(e,!0);let o=Po(e),n=[-1,1].map(a=>{let{shoulder:i,elbow:s,hand:c}=di(e,a,!0);return c.removeFromParent(),e.add(s),et(i),et(s),{side:a,shoulder:i,elbow:s}});return n.throat=o,et(e),n}var F0=[[0,0,0],[.016,.013,.053],[.041,-.018,.116],[.069,-.086,.156],[.071,-.141,.194],[.052,-.221,.215]],W0=[0];for(let t=1;t<F0.length;t++)W0.push(W0.at(-1)+Math.hypot(...F0[t].map((e,o)=>e-F0[t-1][o])));function xi(t){let e=0;for(;e<W0.length-2&&W0[e+1]<t;)e++;let o=L((t-W0[e])/(W0[e+1]-W0[e]),0,1);return o>=1?[e+1,0,0]:[e,o>0?e+1:0,o]}function gi(){let t=F0.map(()=>({pitch:0,yaw:0,dp:0,dy:0,x:0,y:0,z:0}));return function(o,n,a){let i=L(o,0,.1);for(;i>1e-9;){let s=Math.min(i,.005555555555555556);for(let c=0;c<t.length;c++){let r=t[c],f=t[c-1],l=f?.yaw??L(n,-.67,.67),p=f?.pitch??L(a,-.63,.44),u=c?34-2.64*c:13.55,h=c?1.66:1.34,d=u*u;r.dy+=((l-r.yaw)*d-h*u*r.dy)*s,r.dp+=((p-r.pitch)*d-h*u*r.dp)*s,r.yaw+=r.dy*s,r.pitch+=r.dp*s}i-=s}for(let s=0;s<t.length;s++){let c=t[s],r=t[s-1];c.x=r?L(c.pitch-r.pitch,-.17,.16):c.pitch,c.y=r?L(c.yaw-r.yaw,-.156,.156):c.yaw,c.z=r?L((c.yaw-r.yaw)*s*.196,-.142,.142):0}return t}}function bi(t,e,o){let n=[],a=[];for(let[c,r]of F0.entries()){let f=new $e;f.name="Tie "+c,f.position.fromArray(r),c&&f.position.sub(new E().fromArray(F0[c-1])),a.push(new It().makeTranslation(-r[0],-r[1],-r[2])),(n[c-1]??t).add(f),n.push(f)}let i=new d0(e,o);i.name="Haesol • bound hair",i.bind(new m0(n,a),new It),i.userData.keep=!0,i.frustumCulled=!1,t.add(i);let s=gi();return(c,r,f)=>{let l=s(c,r,f),p=l[0];t.rotation.set(p.x,p.y,0,"YXZ");for(let u=1;u<n.length;u++){let{x:h,y:d,z:m}=l[u];n[u].rotation.set(h,d,m,"YXZ")}}}function vi(t=!1){let e=new ht({vertexColors:!0,shininess:22,specular:2103585,...t?{transparent:!0,depthWrite:!1}:{side:Y}});return t&&(e.userData.pixels={value:1}),e.customProgramCacheKey=()=>t?"root-aa":"tail",e.onBeforeCompile=o=>{o.vertexShader=`attribute vec4 fibre; attribute vec3 wisp; varying vec3 axis; varying vec4 curl;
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
        #include <opaque_fragment>`))},e}var Vl;function Rl(){let{sin:t,cos:e,exp:o}=Math,n=[],a=[],i=[],s=new Tt(13075052),c=new Tt(14786172),r=new Tt(6823449),f=new Tt,l=(g,x=0)=>o(-g*g-x*x),p=43,u=84;for(let g of[-1,1])for(let x=0;x<=p;x++)for(let b=0;b<=u;b++){let v=b/u*2*Math.PI,y=x/p,w=L((y-.804)/.196,0,1),M=y-.201*w*w,k=M*t(v),T=M*e(v),C=-18.25+T*(31.78+1.17*T+k*1.76)+1.21*w*w-5.4*T*w*w-1.16*l((k+.19)/.38,(T+.66)/.31),P=1.71+k*(18.26+4.3*T)-.92*T*T+T*5.6-1.63*w+.68*l((k+.79)/.2,T/.35)-1.31*l((k-.63)/.28,(T+.3)/.24),S=l((y-.778-.037*k-.021*t(3*v))/.089)*(1-L(-1.37*T,0,.87)),z=l((k+.1)/.41,(T+.021)/.37),A=l((k+.554)/.139,(T+.093)/.17),B=l((k+.127)/.389,(T+.742)/.25),I=l((k-.16+.48*T)/.172,(T-.296)/.173),G=l((k-.396+.69*(T-.09)**2)/.103,(T-.06)/.484),D=l((T-.136-.21*k-.17*k*k)/.081,(k+.254)/.351),V=l((k+.387)/.09,(T+.24)/.133),R=l((k+.059)/.21,(T+.373)/.16),W=l((k+.116+.62*T)/.184,(T-.463)/.144),N=l((k+.21-.15*T)/.196,(T+.027)/.221),Q=l((k-.316+.36*T)/.1,(T-.432)/.24),X=2.79*D-1.51*V+3.13*Q-1.47*W+S*3.87+G*3.43+A*4.29+B*2.31+R*1.74+1.93*I,ct=4.93+4.35*k+2.62*T+X-2.19*z-2.21*N,vt=w,O=4.19*l((T-.867)/.158),lt=3.09*l((T+.878)/.134),J=72.44+ct-O-lt-(14.3+Math.max(0,-T)*1.6)*vt*vt,gt=n.length/3;n.push(J*g*.001,C*.001,P*.001);let Pt=L(.13+.62*z+.52*N+.47*W+.44*l((y-.612-.025*k)/.08)+.27*V+.43*vt-.24*S-.03*X,0,1);if(f.copy(s).lerp(c,L(X*.178,0,1)).lerp(r,Pt),i.push(f.r,f.g,f.b),b&&x){let Mt=gt-u-1;g>0?a.push(Mt-1,gt-1,gt,gt,Mt,Mt-1):a.push(Mt-1,Mt,gt,gt,gt-1,Mt-1)}}let h=new nt;h.setAttribute("position",new F(n,3)),h.setAttribute("color",new F(i,3)),h.setIndex(a),h.computeVertexNormals();let d=h.attributes.normal;for(let g of[0,(p+1)*(u+1)])for(let x=0;x<=p;x++){let b=g+x*(u+1),v=new E,y=x?u:1;for(let w=0;w<=u;w+=y)v.add(new E().fromBufferAttribute(d,b+w));v.normalize();for(let w=0;w<=u;w+=y)d.setXYZ(b+w,v.x,v.y,v.z)}let m=new ht({vertexColors:!0,side:Y,specular:3219740,emissive:3281938,shininess:23});return m.onBeforeCompile=g=>{g.vertexShader=`varying vec3 auricle;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
auricle=position*1000.;`),g.fragmentShader=Ao+`varying vec3 auricle;
`+g.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec2 uvSkin=auricle.zy+auricle.xx*vec2(.243,.116);
     float fine=1.-smoothstep(.28,1.16,max(length(dFdx(uvSkin)),length(dFdy(uvSkin))));
     float grain=pore(uvSkin*2.89)-.5;
     float pink=pore(uvSkin*.371)-.5;
     diffuseColor.rgb*=1.+fine*(.082*grain+vec3(.015,-.074,-.081)*pink);
     float rim=smoothstep(79.,85.,abs(auricle.x));
     diffuseColor.rgb+=rim*vec3(.039,.005,.003);
    `)},{g:h,m}}function yi(t){let{g:e,m:o}=Vl??(Vl=Rl());t.add(new U(e,o))}var{sin:Hl,cos:_l,abs:Nl}=Math,ir=[[0,124],[.19,136],[.43,141],[.65,165],[.8,196],[.97,249],[1.093,314],[1.16,378],[1.188,436],[1.197,520],[1.266,642],[1.315,591],[1.409,514],[1.55,482],[1.662,508],[1.731,550],[1.762,654],[1.861,748],[2.038,823],[2.37,901],[2.66,944],[Math.PI,955]];function U0(t){let e=Nl(t),o=1;for(;o<ir.length-1&&e>ir[o][0];)o++;let[n,a]=ir[o-1],[i,s]=ir[o];return a+(e-n)/(i-n)*(s-a)+3.6*Hl(t*23)+2.7*_l(t*31.6)}var{sin:Oe,cos:ln,PI:E0}=Math;function wi(t,e){let o=Zo(t,e,-1.2),n=o[0]/.079,a=(o[1]-.004)/.128,i=(o[2]-.006)/.112,s=Math.hypot(n,a,i),c=Math.atan2(n,a),r=Math.acos(-i/s),f=.013*Oe(t*21.7)+.008*Oe(t*47.2)+.005*ln(t*84);return(l,p=0)=>{let u=Math.min(1,l*5.72),h=u*u*(3-2*u),d=r+(E0-.146-r)*l,m=c+(t-c)*l+.04*Oe(E0*l)+.011*Oe(6*l+t*5),g=(1.026+f*(1-l))*h+s*(1-h)+p,x=g*Oe(d),b=.009*Oe(E0*l)*Math.max(0,ln(t)),v=.079*x*Oe(m),y=.006-.112*g*ln(d),w=.004+.126*x*ln(m)+b*.47-.037*l**3+.017*Math.max(0,-Math.cos(m))*Math.sin(Math.PI*l);if(w>.022&&w<.129){let k=565-(w*1e3+1.27*Math.exp(-(((w-.071)/.022)**2)))/Ae,[T,C,P]=Mo(k),S=.0031+.056*f+.092*p,z=Math.abs(v)/(.001*T*Ae+S),A=y/(.001*(y>0?P:C)+S),B=z**(y>0?2:2.31)+A*A,I=Math.min(1.58,1/Math.sqrt(Math.max(1e-6,B)))-1,G=.5*(I+Math.sqrt(I*I+.0016)),D=Dt(Math.min(1,l*9.3))*Dt(Math.min(1,(w-.022)/.034))*Dt(Math.min(1,(.129-w)/.018));v*=1+D*G,y*=1+D*G}let M=Dt(L((.021-w)/.013,0,1))*Dt(L((.031-Math.abs(y-.002))/.015,0,1));return v-=Math.sign(v)*M*Math.max(0,Math.abs(v)-.0712),[v,w,y]}}var Wl;function Fl(){let t=[],e=[],o=[];for(let c=0;c<=287;c++){let r=(2*c/287-1)*E0,f=wi(r,U0(r));for(let l=0;l<=44;l++){let p=l/44;t.push(...f(p)),e.push(c/287,p);let u=t.length/3-1;c&&l&&o.push(u-44-2,u-1,u,u-44-2,u,u-44-1)}}let i=new nt;i.sheets=[{vertex:0,offset:0,n:44,m:287,reverse:!0}],i.setIndex(o),i.setAttribute("position",new F(t,3)),i.setAttribute("uv",new F(e,2)),i.computeVertexNormals(),i.computeTangents();let s=new ht({color:2167836,specular:3221296,shininess:29,side:Y});return s.onBeforeCompile=c=>{c.vertexShader=`#ifndef USE_TANGENT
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
   `)},{g:i,m:s}}function Mi(t,e){let{g:o,m:n}=Wl??(Wl=Fl());t.add(new U(o,n));for(let a=0;a<367;a++){let i=((a+$(a+191)*.97)/367*2-1)*E0,s=$(121+a*17.3),c=$(34+a*91),r=$(915+a),f=a%3===0,l=wi(i,U0(i)+(f?1:0)*(3+26*s)+8*c),p=f?7:11,u=f?.27+.39*s:.96,h=[];for(let d=0;d<=p;d++){let m=u*d/p,g=Oe(E0*d/p),x=(.002+.012*c)*g+.002*c+.002*ln(m*13+s),b=l(m,x);f&&(b[0]+=.0019*Oe(m*16+.4*a)*g,b[1]+=.0022*Oe(m*22+a)*g),h.push(b)}e.line(h,f?11e-5+11e-5*c:184e-6+323e-6*r,.18,.028,null,f?1:1.55,p+3,4)}for(let a of[-1,1]){for(let i=0;i<113;i++){let s=$(74.16*i+18*a+1),c=$(672.86*i+69),r=$(937.15*i+a*21),f=1.109+.266*s,l=f+.024*c,p=U0(f*a)-64-47*c,u=85+121*r+29*Math.sin(7.2*s),h=[];for(let d=0;d<=9;d++){let m=d/9,g=(l-(.092-.06*c)*m+.014*Math.sin(6*m+s*13)+.066*m*m)*a,x=Zo(g,p+m*u,.59+.61*Math.sin(E0*m)+.61*r);h.push(x)}e.line(h,86e-6+137e-6*c,.52,.006,null,1.13,10,4)}for(let i=0;i<36;i++){let s=$(561+i*9.1+a*17),c=$(654+i*11.1+a*16),r=$(i+316+a*131),f=i<13,l=a*(f?.95+.095*s:1.096+.05*s),p=U0(l)-26+r*14,u=Zo(l,p,.6),h=u[1],d=f?.062+.012*s:.034+.013*s;e.line([u,[a*(f?.064+.004*c:.072+.002*s),h-.016,-d+.001*r],[a*(f?.065+.003*s:.073+.002*s),.004+.005*c,-d+.009*r],[a*(f?.063+.005*c:.072+.004*c),-.018-.008*s,-d+.016*c],[a*(.056+.008*c+.004*s),-.038-(f?.039:.024)*c,-d+.009*r]],87e-6+218e-6*r,.24,.008,null,1.19,13,4)}}}function ki(){let t=[],e=[],o=[],n=[],i=[1176];for(let[r,f]of[[1173,2],[1168,2],[1140,6],[1010,15],[951,17],[943,4],[941,2],[939,2],[936,1],[890,14],[817,14],[782,14],[705,14],[621,13],[517,24],[423,14],[255,15],[80,11],[-73,15]]){let l=i.at(-1);for(let p=1;p<=f;p++)i.push(l+(r-l)*p/f)}let s=Array.from({length:185},(r,f)=>{let l=(f/184-.5)*Math.PI*2,p=l-.54*Math.sin(l);return{sa:Math.sin(p),ca:Math.cos(p),hairline:U0(p)}});for(let[r,f]of i.entries()){let[l,p,u]=Mo(f);for(let h=0;h<=184;h++){let{sa:d,ca:m,hairline:g}=s[h],x=l*Ae*d,b=Cs(f),v=Dt(L((22.6-Math.abs(x))/6.8,0,1))*Dt(L(m*1.4,0,1)),y=Dt(L(1-Math.abs(f-940.5)/2.5,0,1))*v,w=m>0?Nn(x,f,l,p)+1.48*y:b+(u-b)*-m,M=a0(f)+(1.56*Math.sin(.45*(Math.abs(x)-3.5))-.085*x)*v*Se(0,(f-940)/24)*Ae,k=634-l*d*.993;t.push(r0(x,f)*.001,M*.001,w*.001);let T=Dt(L((f-1005)/151,0,1))*Dt(L((Math.abs(x)-15)/21,0,1)),C=f-54*Dt(L((f-1070)/132,0,1))-26*T;if(e.push(k/1254,1-L(C/1254,.002,.998)),n.push(m,f,y,g),r&&h){let P=r*185+h;o.push(P-184-2,P-1,P,P,P-184-1,P-184-2)}}}let c=new nt;return c.setAttribute("position",new F(t,3)),c.setAttribute("uv",new F(e,2)),c.setAttribute("land",new F(n,4)),c.sheets=[{vertex:0,offset:0,n:184,m:i.length-1,reverse:!0,chin:i}],c.setIndex(o),M0(c),ca(c),c}function ca(t){let e=t.attributes.position.array,o=t.attributes.normal;t.morphTargetsRelative=!0,t.morphAttributes.position=[],t.morphAttributes.normal=[];let n=Array.from({length:5},()=>e.slice()),[a,i,s,c,r]=n;for(let f=0;f<e.length;f+=3){let l=e[f]*1e3,p=e[f+1]*1e3,u=e[f+2]*1e3,h=Math.abs(l),d=Math.sign(l),m=Dt(L((-u-23)/43,0,1)),g=t.attributes.land.getY(f/3),x=t.attributes.land.getZ(f/3);if(g>=826&&g<=1060&&h<=45&&m>=.001){let P=Dt(L((45-h)/19,0,1)),S=Dt(L(1-Math.abs(g-941)/111,0,1)),z=P*S*m,A=Dt(L(h/22,0,1)),B=Se(h/22,(g-941)/48);c[f]-=d*4.68*A*z*.001,c[f+1]+=(.041*(941-g)*B-.8*A)*z*.001,c[f+2]-=(2.62+1.84*B-2.65*x)*z*.001,r[f]+=d*3.25*A*z*.001,r[f+1]+=(1.33*A-.026*(941-g)*B)*z*.001,r[f+2]+=(.16+.83*A)*z*.001}{let P=Dt(L((23.8-h)/11.1,0,1)),S=Dt(L((g-939)/3,0,1)),z=Dt(L((g-944)/89,0,1))*(.39+.61*m),A=P*Se(0,(g-941)/48)*m;s[f]-=d*A*63e-5,s[f+1]+=(A*(.84-6.54*S)-3.87*z)*.001,s[f+2]+=(z*1.83-A*.68+8.29*x*P)*.001}if(!m)continue;let b=Se((h-21)/12,(p+71)/11.5),v=Se(h/18,(p+71.5)/7),y=Se(h/34,(p+92)/19),w=Se((h-36)/18,(p+32)/16),M=Se((h-18)/18,(p-17.5)/8.2),k=Se((h-38)/16,(p-24)/8.3),T=Se((h-11.2)/7.7,(p+43)/9),C=Se((h-47)/12,(p+3)/13);a[f]+=(-2.22*M-.62*b-.83*k)*d*m*.001,a[f+1]+=(-3.43*M+.67*k-1.65*b+.4*y-.43*C)*m*.001,a[f+2]+=(-1.11*M-.71*v-.87*k)*m*.001,i[f]+=(3.45*b+.82*w+.49*T)*d*m*.001,i[f+1]+=((3.61+.016*l)*b+1.2*v+2.92*w+.84*k+1.43*C+.77*T)*m*.001,i[f+2]+=(2.69*b-.84*v-1.83*w+.72*y)*m*.001}for(let f of n){let l=Jo(f,t.index.array);for(let p=0;p<f.length;p++)f[p]-=e[p],l[p]-=o.array[p];t.morphAttributes.position.push(new jt(f,3)),t.morphAttributes.normal.push(new jt(l,3))}}var Ul=[[8.54,9.89,3.14,.122,0],[6.65,8.43,3.22,.454,1.05],[6.5,9.41,3.41,.893,.75]],cr=(t,e)=>Math.sign(t)*Math.pow(Math.abs(t),e),El;function Ql(){let t=[],e=[],o=[];for(let s of[-1,1]){let c=-.045,r=87.59;for(let[f,[l,p,u,h,d]]of Ul.entries()){let m=Math.cos(h),g=Math.sin(h),x=c+.5*l*m,b=r-.5*l*g-.5*u,v=-72.78+d+s*(f===1?.18:.055);for(let y=0;y<=12;y++){let w=(y/12-.5)*Math.PI,M=cr(Math.cos(w),.285),k=(cr(Math.sin(w),.459)+1)*.5;for(let T=0;T<=24;T++){let C=2*Math.PI*T/24,P=cr(Math.sin(C),.659),S=cr(Math.cos(C),.792),z=.5*l*M*P*(1-.061*k),A=.5*u*M*S+k*.61,B=v+(.231+.078*f)*P*P+.158*P+(f===2?.69*Math.abs(P):0),I=t.length/3;t.push((x+m*z+g*A)*s*.001,(B+p*k)*.001,-(b-g*z+m*A)*.001);let G=(.43+.57*Math.max(S,0))*(1.13-.9*k)*(1-.186*f);if(e.push(G*.377,G*.311,G*.258),T&&y){let D=I-24-1;s>0?o.push(D-1,I-1,I,I,D,D-1):o.push(D-1,D,I,I,I-1,D-1)}}}c+=l*m-.083,r-=l*g}}let i=new nt;return i.setAttribute("position",new F(t,3)),i.setAttribute("color",new F(e,3)),i.setIndex(o),i.computeVertexNormals(),i}function Ti(){let t=new U(El??(El=Ql()),new ht({vertexColors:!0,side:Y,specular:1512213,shininess:35,emissive:2495765}));return t.name="Haesol • upper arch",t}var la={a:[.94,.03,.11],ae:[.69,0,.61],eo:[.79,.09,.07],e:[.59,.015,.67],o:[.52,.85,0],u:[.36,1,0],eu:[.31,.02,.33],i:[.33,0,.93]},lr=[0,0,0],Ol=["a","ae","ia","iae","eo","e","ieo","ie","o","oa","oae","oe","io","u","ueo","ue","ui","iu","eu","eui","i"],Yl=new Set([6,7,8,17]),Kl=new Set([10,14,16,17,18,26]),Zl={jaw:0,round:0,spread:0,drive:0,seal:0,index:-1},Xl=t=>t*t*(3-2*t),fn=(t,e,o)=>t+(e-t)*o,Jl=t=>Math.min(1,Math.max(0,t));function $l(t){let e=t.codePointAt(0)-44032;if(!(e>=0&&e<11172))return null;let o=Math.floor(e/588),n=Math.floor(e%588/28),a=e%28,i=Ol[n],s=la[i]?null:i==="eui"?"eu":i[0];return{onset:o,nucleus:n,coda:a,attack:Yl.has(o),release:Kl.has(a),glide:s?la[s]:null,vowel:la[s?i.slice(s.length):i]}}function pn(t,e=1/0){let o=[],n=[],a=0,i=0;for(let f of t.normalize("NFC").replaceAll("219번","이백십구번").replace(/[0-9]/g,l=>"영일이삼사오육칠팔구"[+l])){let l=$l(f);if(l){let p=1+(l.coda?.094:0)+(l.glide?.091:0);o.push({...l,letter:f,index:i,units:a,step:p}),a+=p}else/[.,…!?，]/.test(f)?a+=f===","?.52:.88:/\s/.test(f)&&(a+=.135);i++}let s=Math.min(.266,Math.max(0,e)/(a+.98)),c=(f,l,p=1,u=0)=>{let[h,d,m]=l;n.push({at:f*s,jaw:h,round:d,spread:m,drive:p,seal:u})};c(0,lr,0);for(let[f,l]of o.entries()){let p=.42+l.units,u=p+l.step,h=o[f+1];l.start=p*s,l.stop=u*s;let[d,m,g]=l.vowel;l.attack||o[f-1]?.release&&p-o[f-1]?.stop/s<.33?c(p,[0,.1*m,.04*g],1,1):l.glide?c(p,[.23,l.glide[1]*.83,l.glide[2]*.73]):c(p,[Math.min(.24,d*.46),m*.53,g*.51]),l.glide&&l.attack&&c(p+.22,[.22,l.glide[1]*.86,l.glide[2]*.67]),l.peak=(p+.53*l.step)*s,c(p+.53*l.step,l.vowel),l.release?c(u-.112,lr,1,1):!h||h.units-l.units-l.step>.34?c(u-.017,[.065,m*.16,g*.16]):h.attack?c(u-.07,lr,1,1):c(u-.195,[d*.72,m*.69+.21*h.vowel[1],g*.66+.24*h.vowel[2]])}let r=(o.at(-1)?.stop??0)+.38*s;return c(r,lr,0),{text:t,beats:o,frames:n,end:r}}function hn(t,e){if(!t||!(e>=0&&e<t.end))return Zl;let o=0,n=t.frames.length-1;for(;n-o>1;){let r=o+n>>1;t.frames[r].at<=e?o=r:n=r}let a=t.frames[o],i=t.frames[n],s=Xl(Jl((e-a.at)/(i.at-a.at))),c=t.beats.find(r=>r.start<=e&&e<r.stop);return{jaw:fn(a.jaw,i.jaw,s),round:fn(a.round,i.round,s),spread:fn(a.spread,i.spread,s),drive:fn(a.drive,i.drive,s),seal:fn(a.seal,i.seal,s),index:c?.index??-1}}var zi=new WeakMap;function t2(t){if(t?.who!=="haesol"||!t.line)return null;let e=zi.get(t);if(!e){let n=t.duration??t.left;e={timing:pn(t.line,n),total:n},zi.set(t,e)}let o=hn(e.timing,e.total-t.left);return o.drive?o:null}var Q0=[{text:"별아, 내 말 들리니?",time:4.4,feeling:-.81,gaze:.48,nod:-.049},{text:"나 지금 삼성역이야.",time:3.32,feeling:-.32,gaze:-.51,nod:.073},{text:"보라색 우산 기억나?",time:3.85,feeling:.34,gaze:.35,nod:-.024},{text:"오늘은 내가 마중 갈게.",time:4.21,feeling:.74,gaze:-.16,nod:.072}],un=0;for(let t of Q0)t.start=un,t.score=pn(t.text,Math.min(2.85,t.time-1.09)),un+=t.time;var Si=t=>Math.min(1,Math.max(0,t)),pa=t=>(t=Si(t),t*t*(3-2*t)),fa=(t,e)=>pa(1-Math.abs(t)/e);function fr(t){let e=(t%un+un)%un,o=Q0.findIndex(m=>e<m.start+m.time),n=o<0?0:o,a=Q0[n],i=Q0[(n+3)%4],s=e-a.start,c=.165,r=hn(a.score,s-c),f=Si(s/a.time),l=fa(f-.796,.235),p=fa(s-.56,.433)+.55*fa(s-1.98,.471),u=pa((s+.02)/.51),h=i.feeling+(a.feeling-i.feeling)*u,d=i.gaze+(a.gaze-i.gaze)*pa(s/.26);return{...r,idx:n,text:a.text,progress:f,elapsed:s,expression:h*(.86+.13*p),gaze:d*(.7+.3*p)-.36*l*(n%2?-1:1),pitch:a.nod*p-.037*l,turn:.061*(d-a.gaze*l)+.047*l,lean:(.034*p-.056*l)*(n%2?-1:1),down:3.64*l-1.23*p,listening:s>=a.score.end+c}}var Lo=t=>Math.min(1,Math.max(0,t)),dn=t=>t*t*(3-2*t);function Ai(t,e,o=1.78){let n=Math.max(0,-t),a=Math.max(0,t),i=Math.max(-.028,Math.min(.058,(o-1.78)*.0106)),s=.199+.035*n+.005*a+i,c=.072+.026*n+.077*a-.49*i,r=Lo(e);return[s+(.782-s)*r,c+(.247-c)*r]}function Pi(t,e=0,o=0){let n=(a,i,s,c)=>{let r=((t-a)%15.94+15.94)%15.94;return r>=i+s+c?0:r<i?dn(r/i):1-dn(Lo((r-i-s)/c))};return Math.max(dn(Lo(e)),(1-.91*Lo(o))*Math.max(n(2.126,.087,.026,.16),n(5.335,.086,.023,.147),n(5.782,.072,.009,.118)*.67,n(8.88,.085,.018,.178),n(13.354,.074,.021,.134)))}function Ci(t,e,o,n){let a=(t%11.18+11.18)%11.18,i=(f,l)=>dn(Lo((a-f)/.064))-dn(Lo((a-l)/.09)),s=n?.beacon?0:i(1.317,2.224)-.73*i(5.39,6.43)+.66*i(8.55,9.98),c=n?.beacon?0:i(3.8,4.27)+.68*i(8.65,9.07),r=(1-.38*Math.abs(o))*(1-.94*(n?.attention||0));return[Math.max(-14.6,Math.min(14.6,11.9*e+r*(3.86*s+.49*Math.sin(2.03*t)+.27*Math.cos(8.61*t)))),Math.max(-2.2,Math.min(7.5,1.78+(n?.vertical||0)+r*(3.96*c+.52*Math.sin(1.543*t)+.39*Math.cos(2.47*t))-.75*o))]}function pr(t,e){let o=(t>0?89+164*e:98+159*e)*t,n=Math.pow(Math.max(0,Math.sin(e*Math.PI)),.723),a=(t>0?589.75:590.2)-20.34*e+1.39*Math.sin(2*Math.PI*e),i=a-(45.27-2.63*e)*n,s=a+(16.81+1.88*e)*n;return{x:o,top:i,bottom:s,edge:n}}var Ii=t=>t>0?169.65:-175.05;var e2=`
 attribute vec2 region;
 varying vec2 locationPx,edges,viewFacing;
 void main(){
   vec4 eyePoint=modelViewMatrix*vec4(position,1.);
   vec3 toView=normalize(-eyePoint.xyz);
   viewFacing=vec2(dot(normalize(normalMatrix[0]),toView),dot(normalize(normalMatrix[1]),toView));
   locationPx=region;edges=uv;
   gl_Position=projectionMatrix*eyePoint;
 }
`,o2=`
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
   vec3 brown=mix(vec3(.098,.059,.053),vec3(.466,.29,.178),clamp(sun,0.,1.));
   brown*=.59+.44*burn;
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
`;function Bi(t,e,o){let n=[],a=[],i=[],s=[];for(let v of[-1,1])for(let y=0;y<=20;y++)for(let w=0;w<=56;w++){let M=w/56,k=y/20,{x:T,top:C,bottom:P,edge:S}=pr(v,M),z=C+(P-C)*k,A=n.length/3,B=S*Math.sin(Math.PI*k);n.push(r0(T*o,z)*.001,a0(z)*.001,e(T,z)-315e-6-764e-6*B),a.push(M,k),i.push((r0(T*o,z)-r0(Ii(v)*o,565))/o,(a0(v>0?568.1:568.9)-a0(z))/o),w&&y&&s.push(A-56-2,A-1,A,A,A-56-1,A-56-2)}let f=new nt;for(let[v,y,w]of[["position",n,3],["uv",a,2],["region",i,2]])f.setAttribute(v,new F(y,w));f.setIndex(s);let l={value:new so},p={value:0},u={value:new E},h={value:new E},d={value:0},m=new Lt({uniforms:{gaze:l,shield:p,irisMotion:h,evening:d,beacon:u},side:Y,transparent:!0,depthWrite:!1,vertexShader:e2,fragmentShader:o2}),g=new U(f,m);g.name="Haesol • corneas",g.onBeforeRender=(v,y)=>{d.value=y.userData.depot?0:y0.value},t.add(g);let x=.025,b=-1;return(v,y,w,M,k,T)=>{let C=Math.min(.12,Math.max(0,v-b));b=v,l.value.set(...Ci(v,y,k,T));let P=T?.beacon;P?u.value.set(P.look*23,P.down*3.71-4.6,Math.min(1,Math.abs(P.look)*2.6+Math.abs(P.down)*.44)):u.value.set(0,0,0);let S=-.044*u.value.z+(w?.046:0)+d.value*.076+.018*Math.sin(.914*v);x+=(S-x)*(1-Math.exp(-C*4.67));let z=Ai(k,M,l.value.y);return h.value.set(...z,x),p.value=w?1:0,g.visible=M<.934,z}}var Li="data:image/webp;base64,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";var qi="./media/haesol-face.jpg?v=6057b6d96159";var ha,r2=`
 uniform float cover;
 uniform float field;
 uniform vec3 expression;
 varying vec4 outline;
 varying vec3 mm;
 ${Ao}
 float patchAt(vec2 v){
    return exp(-dot(v,v));
 }
`,a2=`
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
 float jaw=smoothstep(940.,1146.,h)*(1.-smoothstep(-.52,-.23,outline.x)*.48);
 float chinShade = smoothstep(1001.,1174.,h)*(1.-smoothstep(-.33,.54,outline.x));
 float chinDrop=smoothstep(1110.,1185.,h);
 diffuseColor.rgb*=1.-.23*jaw-vec3(.086,.137,.147)*chinShade-vec3(.082,.135,.159)*chinDrop;
 float gap=smoothstep(.12,.74,inner);
 vec3 oral=mix(vec3(.059,.011,.014),vec3(.018,.003,.006),smoothstep(.16,.87,inner));
 float tongue=patchAt(vec2((h-941.18)*2.06,ax/9.96))*smoothstep(.33,.94,expression.y);
 oral+=vec3(.063,.009,.012)*tongue;
 diffuseColor.rgb=mix(diffuseColor.rgb,oral,gap);
`,s2=`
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
`,i2=`
 #include <lights_phong_fragment>
 float sheen=expression.z*(.43*forehead+.35*cheekHigh+.14*nose);
 float oil=clamp(.51*nose+.34*cheekHigh+.12*forehead+.24*mouth+.67*lower+sheen,0.,1.);
 material.specularColor=vec3(.021,.017,.015)*(.64+oil*.87);
 material.specularStrength=(1.-gap)*(1.-.81*eye)*(.8+.26*grain*fine)*skinOnly;
 material.specularShininess=22.+oil*36.;
`,c2=`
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
      +spark*vec3(.033,.032,.032)*(.28+.72*oil+.6*lower)*(1.+cells*1.03*fine));
 #include <opaque_fragment>
`;function ji(t=!1){ha||(ha=En(qi,Li,[187,133,106],4,"face"));let e=new ht({map:ha}),o={value:0},n={value:new E};return e.userData={helmet:o,expression:n},e.onBeforeCompile=a=>{a.uniforms.cover=o,a.uniforms.field={value:t?1:0},a.uniforms.expression=n,a.vertexShader=`attribute vec4 land; varying vec4 outline; varying vec3 mm;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
outline=land;mm=position*1000.;`),a.fragmentShader=r2+a.fragmentShader.replace("#include <map_fragment>",a2).replace("#include <normal_fragment_maps>",s2).replace("#include <lights_phong_fragment>",i2).replace("#include <opaque_fragment>",c2)},e}var Di;function da(t,e){let[o,n]=Mo(e);return Nn(t*Ae,e,o,n)*.001}function Gi(t,e,o){let s=new Float32Array(3066),c=new Float32Array(1022*2),r=new Float32Array(1022*2),f=[],l=Array.from({length:73},(C,P)=>pr(e,P/72));for(let C of[0,7])for(let P=0;P<6;P++)for(let S=0;S<72;S++){let z=S+(P+C)*73;f.push(z,z+1,z+73,z+1,z+73+1,z+73)}let p=new nt;p.setAttribute("position",new jt(s,3).setUsage(Dr)),p.setAttribute("uv",new jt(c,2)),p.setAttribute("lidFold",new jt(r,2)),p.setIndex(f);let u=new U(p,o);u.frustumCulled=!1,t.add(u);let h=[],d=[],m=[],g=[],x=C=>{let P=Math.sin(C*5.12837+e*2.43)*149.459;return P-Math.floor(P)};for(let C of[!1,!0])for(let P=C?13:7;P<71;P++){if(C&&x(P*11.32)<.69)continue;let S=P/72,z=x(P*31),A=x(Math.floor(P/3)+43),B=x(P*13.43)-.5,I=h.length*5;h.push({i:P,lower:C,spread:e*(S*S*.46+.045+.192*(A-.5)+B*.172+.065*(1-P%3)),width:(C?45e-6:101e-6)+(C?38e-6:61e-6)*z,length:((C?55e-5:.00181)+(C?.00129:.00279)*Math.sin((S-.12)*2.82))*(.63+.41*z+.205*A),rnd:z,sway:B}),m.push(I,I+1,I+2,I+1,I+2,I+3,I+2,I+3,I+4),d.push(...Array(15).fill(0));for(let G=0;G<5;G++){let D=(C?.053:.014)+.009*z+(G===4?.029:0);g.push(D*1.36,D*.68,D*.59)}}let b=h.length*5;for(let C=0;C<73;C++){d.push(0,0,0,0,0,0),g.push(.017,.006,.007,.026,.012,.011);let P=b+C*2;C>0&&m.push(P-2,P-1,P,P-1,P,P+1)}let v=new nt;v.setIndex(m);let y=new F(d,3).setUsage(Dr);v.setAttribute("position",y),v.setAttribute("color",new F(g,3));let w=new U(v,new ot({vertexColors:!0,side:Y}));w.frustumCulled=!1,t.add(w);let M=-1,k=-1,T=-1;return(C,[P,S])=>{if(!(M===C&&Math.abs(P-k)<.0028&&Math.abs(S-T)<.0028)){M=C,k=P,T=S;for(let z=0;z<=72;z++){let{x:A,top:B,bottom:I,edge:G}=l[z],D=I-B,V=B+D*P,R=I-D*S;for(let W=0;W<14;W++){let N=W<7,X=(N?W:13-W)/6,ct=N?B-12-7*G*C:I+7+4*G*C,vt=N?V+.85:R-.84,O=ct+(vt-ct)*X,lt=11e-6+.00124*G*Dt(Math.min(1,X*(1.17+.26*C)))+35e-5*G*(N?1:.28)*Math.sin(X*Math.PI)**2+455e-6*G*C*Math.sin(X*Math.PI)**2,J=z+W*73;s[3*J]=r0(A*Ae,O)*.001,s[3*J+1]=a0(O)*.001,s[3*J+2]=da(A,O)-lt,c[2*J]=(634-.993*A)/1254;let gt=N?ct+16*X:ct-8*X;c[2*J+1]=1-gt/1254,r[2*J]=z/72,r[2*J+1]=(N?1:-1)*(1+X)}}for(let z=0;z<h.length;z++){let{i:A,lower:B,length:I,spread:G,width:D,rnd:V,sway:R}=h[z],W=3*(A+(B?7:6)*73),N=s[W]+R*255e-6,Q=s[W+1],X=s[W+2]-6e-5,ct=I*(B?-.46-.14*V:.324+.293*V-.823*C),vt=I*G,O=B?-44e-6:-32e-5,lt=z*5;y.setXYZ(lt,N-D,Q,X),y.setXYZ(lt+1,N+D,Q,X),y.setXYZ(lt+2,N+vt*.4-D*.76,Q+ct*.3+O,X-I*.57),y.setXYZ(lt+3,N+vt*.4+D*.76,Q+ct*.3+O,X-I*.57),y.setXYZ(lt+4,N+vt,Q+ct,X-I)}for(let z=0;z<73;z++){let A=3*(z+438),I=59e-5*l[z].edge*(.57+.78*z/72),G=b+z*2,D=s[A+2]-165e-6;y.setXYZ(G,s[A],s[A+1]-22e-6,D),y.setXYZ(G+1,s[A],s[A+1]+I,D-9e-5)}y.needsUpdate=!0,p.attributes.position.needsUpdate=p.attributes.uv.needsUpdate=!0,p.computeVertexNormals()}}}var ua;function l2(t,e){if(!ua){let n=new nt,a=[],i=[],s=[],c=r=>{let f=Math.sin(r*123.456)*83.718;return f-Math.floor(f)};for(let r of[-1,1])for(let f=0;f<122;f++){let l=(f+c(f*8+r))/122,p=12.4+44*l,u=499-22*l-18*Math.sin(l*Math.PI)+9.5*Math.cos(l*2.85)-22*c(f+r*634),h=3.2+3.6*c(f*117)+2.44*Math.sin(Math.PI*l),d=.18+Math.min(1,l*3.45)*.83,m=25.6*Math.exp(-l*3.42)+3.3-16.2*l,g=.033+.053*c(f*52+.43);for(let x=0;x<=3;x++){let b=x/3,v=(p+h*b*d)*r,y=u-(m+5.8*(c(f*131.4+r)-.5))*b-(3.5+3.7*c(f+78))*Math.sin(Math.PI*b);for(let w of[-1,1]){let M=y+w*g*(1-b*.97)/Ae,k=a.length/3;a.push(r0(v,M)*.001,a0(M)*.001,da(v/Ae,M)-(24e-5+51e-5*Math.sin(Math.PI*b))),i.push(.526,M,0),x&&w===1&&s.push(k-3,k-2,k,k,k-1,k-3)}}}n.setAttribute("position",new F(a,3)),n.setAttribute("land",new F(i,3)),n.setIndex(s),n.computeVertexNormals(),ca(n),ua=n}let o=new U(ua,new ot({color:3086870,side:Y}));o.morphTargetInfluences=e.morphTargetInfluences,t.add(o)}function Vi(t,e=!1){Di??(Di=ki());let o=ji(e),n=new U(Di,o);n.name="Haesol • face",t.add(n),l2(t,n),t.add(Ti());let a=new ht({map:o.map,side:Y,emissive:3414294,specular:1971217,shininess:23});a.userData.shut={value:0},a.onBeforeCompile=c=>{c.uniforms.shut=a.userData.shut,c.vertexShader=`attribute vec2 lidFold;varying vec2 margin;varying vec3 lidPoint;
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
    `)};let i=Bi(t,da,Ae),s=[Gi(t,1,a),Gi(t,-1,a)];return(c,r,f=0,l=0,p=0,u=0,h)=>{n.morphTargetInfluences[2]=L(p,0,1),n.morphTargetInfluences[3]=h?.round||0,n.morphTargetInfluences[4]=h?.spread||0,o.userData.expression.value.set(f,p,h?.heat||0),n.morphTargetInfluences[0]=L(-f,0,1),n.morphTargetInfluences[1]=L(f,0,1),o.userData.helmet.value=r?1:0;let d=Pi(c,u,h?.attention);a.userData.shut.value=d;let m=i(c,l,r,d,f,h);for(let g of s)g(d,m)}}var qo=t=>{let e=new Z;return t.add(e),e},hr=t=>new g0(t.map(e=>new E(...e))),Ri=[1511706,2169125,3087908,1512483,2102561,3941413,1380637];function Hi(t,e,o){let n=[],a=[];for(let s=0;s<=o;s++)for(let c=0;c<=e;c++){n.push(...t(c/e,s/o));let r=n.length/3-1;c&&s&&a.push(r-e-2,r-1,r,r,r-e-1,r-e-2)}let i=new nt;return i.setAttribute("position",new F(n,3)),i.setIndex(a),i.computeVertexNormals(),i}function _i(t=!1){let e=[],o=0,n=0;function a(s,c,r=.92,f=.015,l=null,p=1.17,u=12,h=6){e.push({points:s,base:c,root:r,tip:f,color:l,w:p,res:u,rad:h}),o+=(u+1)*h,n+=u*h*6}function i(s){let c=new nt,r=(I,G,D=Float32Array,V=!1)=>{let R=new D(o*G);return c.setAttribute(I,new jt(R,G,V)),R},f=r("position",3),l=r("normal",3),p=r("color",3),u=r("fibre",4),h=r("wisp",3),d=t&&r("skinIndex",4,Uint16Array),m=t&&r("skinWeight",4),g=!t&&r("brush",4,Int16Array,!0),x=o>65535?new Uint32Array(n):new Uint16Array(n);c.setIndex(new jt(x,1));let b=c.sheets=[],v=32767/.002,y=new Tt,w=0,M=0,k=0,T=[],C=[],P=[],S=[];for(let{points:I,base:G,root:D,tip:V,color:R,w:W,res:N,rad:Q}of e){let X=hr(I),ct=X.computeFrenetFrames(N,!1),vt=X.getLength();b.push({vertex:w,offset:M,n:Q,m:N,wrap:!0,radius:G}),k++,y.set(R||Ri[Math.floor($(k*18)*Ri.length)]);let O=$(k*74.31),lt=Math.sqrt(W);for(let J=0;J<Q;J++){let gt=J*2*Math.PI/Q;T[J]=Math.cos(gt),C[J]=Math.sin(gt);let Pt=T[J]/W;P[J]=1/Math.sqrt(Pt*Pt+C[J]*C[J]),S[J]=.19*$(k*34+J)}for(let J=0;J<=N;J++){let gt=J/N,Pt=G*(D+(.99-D)*Math.sin(Math.PI*gt))*(1-(1-V)*gt**2.62),Mt=X.getPointAt(gt),ae=ct.normals[J],se=ct.binormals[J],Ie=ct.tangents[J],ie=t?xi(gt*vt):null;for(let dt=0;dt<Q;dt++,w++){let Qt=3*w,Kt=4*w,j=T[dt],K=C[dt],at=j/W,ft=j*Pt*W,kt=K*Pt;f[Qt]=Mt.x+ae.x*ft+se.x*kt,f[Qt+1]=Mt.y+ae.y*ft+se.y*kt,f[Qt+2]=Mt.z+ae.z*ft+se.z*kt,l[Qt]=(ae.x*at+se.x*K)*P[dt],l[Qt+1]=(ae.y*at+se.y*K)*P[dt],l[Qt+2]=(ae.z*at+se.z*K)*P[dt],u[Kt]=Ie.x,u[Kt+1]=Ie.y,u[Kt+2]=Ie.z,u[Kt+3]=O,h[Qt]=j,h[Qt+1]=K,h[Qt+2]=gt,t?(d[Kt]=ie[0],d[Kt+1]=ie[1],m[Kt]=1-ie[2],m[Kt+1]=ie[2]):(g[Kt]=Math.round((ae.x*ft+se.x*kt)*v),g[Kt+1]=Math.round((ae.y*ft+se.y*kt)*v),g[Kt+2]=Math.round((ae.z*ft+se.z*kt)*v),g[Kt+3]=Math.round(Pt*lt*v));let H=.61+.34*gt+S[dt];if(p[Qt]=y.r*H,p[Qt+1]=y.g*H,p[Qt+2]=y.b*H,J){let Ht=dt+1===Q?w+1-Q:w+1;x[M++]=w-Q,x[M++]=Ht-Q,x[M++]=Ht,x[M++]=Ht,x[M++]=w,x[M++]=w-Q}}}}let z=vi(!t);if(t)return bi(s,c,z);let A=rt(s,c,z),B=new le;return A.onBeforeRender=I=>{z.userData.pixels.value=I.getCurrentViewport(B).w},A.userData.keep=!0,A}return{line:a,make:i}}function f2(t,e=!1){let o=qo(t),n=_i(),a=_i(!0);if(Mi(o,n),e)for(let r of[-1,1])for(let f=0;f<68;f++){let l=$(f*319+r),p=$(138+f*.442+r),u=f>48,h=r<0?.081:.039,d=u?.009+.018*l:.009*l,m=[[r*(.019+.016*p),.094+p*.003,-.022-.009*l],[r*(.038+.012*p),.086+l*.008,-.061],[r*(.051+.009*p),.066+l*.007,-.078-.003*p],[r*(.06+.006*p+d*.34),.043+l*.005,-.079+.008*p],[r*(.061+.009*p+d*.64),.012-.005*p,-.073+.009*p],[r*(.062+.006*p+d*.67),-.011-h*.28,-.066+.008*p],[r*(.056+.008*p+d),-.008-h*(.79+.27*p),-.064+.016*l]];n.line(m,u?155e-6:44e-5+46e-5*l,.23,.007,f%8===0?4796460:null,1.39,19,4)}n.make(o);let i=qo(t);i.position.set(0,e?-.012:-.033,.111);let s=48;for(let r=0;r<s+112;r++){let f=r>=s,l=r*2.39995,p=$(r+614),u=$(r*9-12),h=$(r+231),d=f?1.05+.226*p:Math.sqrt((r+1)/s),m=.32*(h-.37),g=.002+.007*p,x=(Math.sin(l)*.5+.5)*.58+.42*u,b=[[0,0,0,.013,.014],[.007,.007,.031,.018,.019],[.018,.013,.061,.026,.03],[.043,-.018,.116,.034,.036],[.066,-.082,.159,.038,.034],[.07,-.144,.19,.033,.043],[.055,-.207,.206,.037,.039],[.024+u*.03,-.238-h*.079,.213+.031*p,.039,.044]].map(([v,y,w,M,k],T)=>{let C=T/7,P=l+m*T+.23*Math.sin(C*6.4+u),S=Math.cos(P)*d,z=Math.sin(P)*d,A=g*C*Math.sin(11*C+l);return[v+M*S+A,y+k*z*(1-C*C*.9)-x*.013*C*C,w+k*z*C+A*.44]});a.line(b,f?169e-6+u*465e-6:.00624+.0054*u,f?.31:.535,.009,r%19===11?4859940:null,f?1.1:1.358,f?22:32,f?4:7)}if(e){for(let r=0;r<68;r++){let f=$(721+r),l=f-.5,p=$(r*7+231);a.line([[0,0,.011],[.017+l*.063,.042-p*.024,.061],[.068+l*.088,-.023,.136+p*.032],[.089+l*.121,-.111,.225+p*.013],[.034+l*.086,-.232,.204+.071*p],[l*.081,-.316-p*.067,.156+.052*p]],64e-5+p*.00166,.16,.009,r%8?null:5583655,1.32,22,5)}for(let r=0;r<5;r++){let f=rt(i,new q0(.022+.001*r,.003,7,27),Nt(r%2?4467497:12871986),.004+r*.001,.002+r*.001,.013+.004*r);f.rotation.y=.16}}let c=a.make(i);_(i,.003,.004,.013,.0248,.0242,.018,4595488);for(let r=0;r<6;r++){let f=rt(i,new q0(.0208+4e-4*r,.00269,9,46),Nt(r===1||r===5?12409640:r%2?5384997:7420201),.0011*r,.0015+.00131*r,.002+.0046*r);f.rotation.set(-.193,.164+.091*Math.sin(r*3.23),0),f.scale.y=.963}return et(i),function(r,f,l,p,u,h){let d=-u*.503+Math.sin(l-.96)*.211*p+.031*Math.sin(r*2.31)+.27*h,m=Math.sin(l*2-1)*.185*p-.028*Math.cos(r*2)-.207*p-.289*h;c(f,d,m)}}function p2(t){let e=qo(t),o=Gs(1253170),n=725536,a=15491102,i=8291476,s=Ct(6094841);function c(d,m,g=1){let x=Math.cos(d),b=Math.sin(d),v=(1.647-.422*x+.218*(1-x*x))*m+.002;return[g*.101*Math.sin(v)*b,.015+.135*g*Math.cos(v),.007-.123*g*Math.sin(v)*x]}let r=(d,m,g,x)=>rt(e,Hi((b,v)=>c((.5-b)*Math.PI*2,d+v*(m-d),g),72,21),x);r(.01,1,1,o),r(.953,1.025,1.009,Nt(n));let f=(d,m,g)=>rt(e,new fo(hr(d),Math.max(8,d.length),m,6),Nt(g)),l=(d,m,g,x,b)=>f(Array.from({length:49},(v,y)=>c(d+(m-d)*y/48,g,1.012)),x,b);l(-Math.PI,Math.PI,.966,.0022,i),l(2,4.28,.872,.0047,a);for(let d of[-1,1]){let m=[];for(let v=-12;v<=12;v++){let y=v/12;m.push(c((y<0?Math.PI:0)+d*(.271+Math.abs(y)*.06),Math.abs(y)*.678+.057,1.01))}f(m,.002,15628334);let g=d*.091;_(e,g,4e-4,-.003,.017,.058,.048,n);for(let[v,y,w,M]of[[.008,.042,.024,i],[.021,.036,.012,n],[.029,.026,.006,a],[.033,.015,.003,2764868]])rt(e,new Jt(y,y,w,32),Nt(M),d*(.09+v),.003,-.005).rotation.z=1.571;for(let v=0;v<6;v++){let y=v*Math.PI/3;_(e,d*.118,.003+Math.sin(y)*.032,-.005+Math.cos(y)*.032,.002,.002,.002,i)}let x=hr([[g,-.019,.009],[d*.077,-.068,-.001],[d*.06,-.106,-.032],[d*.03,-.121,-.051],[0,-.122,-.055]]),b=new fo(x,15,.0066,6);rt(e,b,Nt(n)),q(e,d*.061,-.102,-.029,.014,.024,.024,d>0?a:n,.004),q(e,d*.064,.065,-.082,.021,.008,.009,s,.002).rotation.y=-d*.72}let p=new ht({color:11325406,specular:16113914,shininess:77,opacity:.27,depthWrite:!1,transparent:!0,side:Y});function u(d,m){let g=(d-.5)*2.78,x=1-Math.sin(m*1.12)**2*.39;return[Math.sin(g)*.119*x,.006+Math.cos(g)*.059+.083*m,.002-Math.cos(g)*.149*x]}let h=rt(e,Hi(u,42,11),p);h.renderOrder=4,h.userData.keep=!0;for(let d of[0,1])f(Array.from({length:32},(m,g)=>u(g/31,d)),.00166,i);return q(e,0,.054,.124,.077,.031,.017,n,.007),q(e,0,.053,.134,.06,.008,.007,s,.002),et(e),e}function ma(t,e=!1){let o=qo(t),n=Vi(o,e),a=f2(t,e),i=p2(t),s=qo(t),c=qo(t);for(let f of[-1,1])_(s,f*.07688,-.039,-.0039,.00185,.00235,.00208,15316593),_(s,f*.07789,-.03864,-.004,.00133,.00148,.00145,16771531);yi(t);let r=1381667;_(c,.084,-.018,-.002,.011,.024,.017,r),_(c,.092,-.018,-.002,.004,.016,.011,3622241),rt(c,new fo(hr([[.095,-.011,-.002],[.093,-.047,-.029],[.073,-.071,-.072],[.042,-.081,-.1]]),19,.0027,8),Nt(r)),_(c,.041,-.081,-.102,.011,.0065,.007,r),_(c,.036,-.081,-.108,.003,.002,.002,Ct(7077868));for(let f=0;f<12;f++){let l=f/12*Math.PI*2;_(c,.096,-.018+.012*Math.cos(l),-.002+.008*Math.sin(l),7e-4,.00109,82e-5,527125)}return _(c,.096,-.018,-.002,.002,.0078,.0057,1318961),_(c,.0976,-.0145,-.002,.001,.001,.0027,Ct(7077868)),et(s),et(c),{cap:i,update(f,l,p,u,h,d,m=!0,g=0,x=0,b=0,v=0,y){i.visible=m,n(f,m,g,x,b,v,y),a(f,l,p,u,h,d)}}}var xa=(t,e)=>1-Math.exp(-t*e),h2={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Ni(){let t=0,e,o=0,n=0,a=0,i=0,s=0;return(c,r,f,l=0)=>{let p=f?.jump||h2,u=f?.dodge,h=u?.side||0,d=u?.load||0,m=u?.reach||0,g=u?.plant||0,x=u?.trail||0,b=f?.heading,y=e===void 0?0:Vt(e,b??0);e=b;let w=f?.reset||Math.abs(y)>.81,M=L(Math.abs(r)/2.16,0,1),k=L((Math.abs(r)-1.71)/4.64,0,1),T=w?0:L(y/Math.max(1e-5,c*2.65),-1,1),C=L((r-t)/Math.max(c*18,.001),-1,1),P=Math.abs(r)<Math.abs(t)?Math.abs(C):0;w&&(n=0,a=0,o=0,s=0),t=r,o+=((w?0:C)-o)*xa(c,17.82),n+=(T-n)*xa(c,9.32),a+=(T-a)*xa(c,19.46),s=Math.max(s*Math.exp(-c*7.72),P);let S=Math.abs(n)*(1-M);i+=c*(Math.min(Math.abs(T)+.29,1.17)*1.378),i-=Math.floor(i);let z=(1-l)*(1-p.tuck),A=(.038*s+.025*Math.abs(o)+.019*Math.abs(n)*k+.034*S)*z;return{dodge:u,shift:h*(.052*m-.058*d+.026*x),sink:A+.141*d+.147*m+.166*g+.061*x+.124*p.launch+.194*p.land,pitch:(-.169*o+.024*s)*z-.183*p.launch-.254*p.land-.18*p.tuck-.193*d-.249*m-.189*g,headTurn:-.276*a*z-h*(.371*d+.243*m-.099*g),twist:-.163*n*z+.241*p.tuck*p.lead+h*(.283*d-.412*m+.213*g),roll:-n*(.058+.064*M+.182*k)*z+h*(.092*d-.367*m+.174*g),look:a*z+h*(d+.46*m-.17*g),pivot:S,transfer:i,bank:n*z,spring:.197*p.launch+.71*p.tuck+.292*p.land+.67*m+.42*g,jump:p}}}function Wi(t,e,o){let{jump:n,pivot:a,transfer:i,bank:s}=t,c=(i+(e===1?.5:0))%1,r=a*Math.pow(Math.max(0,Math.sin(2*Math.PI*c)),1.64),f=e===n.lead,l=n.tuck**1.14,p=n.launch,u=n.land,h=L(p+u+l*1.45,0,1),d=o*(1-h)+(f?-.244:.186)*l+e*(.061*p-.056*u)+e*s*a*Math.sin(c*2*Math.PI)*.066,m=(f?.362:.226)*l+r*.089,g=-(f?.23:.809)*l-r*.103;return{z:d,y:m,toe:g,settle:h,contact:!n.air&&r<.001,turn:s*a*(c-.5)*.37}}var mn=t=>t*t*(3-2*t),de=.416,te=.395;function Fi(t){return .4-.04*L(t-2.5,0,1)-.03*L(t-3.5,0,1)-.087*L((t-4.5)/1.85,0,1)}function Ui(t){let e=L((t-2.36)/3.99,0,1),o=mn(L((t-2.35)/.15,0,1)),n=(1.427+e*1.693+.173*o*(1-e))*L(.48+t*.321,.48,1),a=(1-o)*.515+o*Fi(t);return{sprint:e,stride:n,contact:a,run:o,speed:t}}function Ei(t,e,o){let n=t*2-Math.floor(t*2),a=.85+.077*Math.sin(n*Math.PI)**2,i=2.36+3.99*e,s=mn(L((i-2.36)/.14,0,1)),c=Fi(i),r=.847-.057*e,l=(.868-.036*L((i-2.5)/2,0,1)+.005*L((i-4.5)/1.85,0,1)-r)/(1-Math.cos(c*Math.PI*2)),p=r+l*(1-Math.cos((n-c)*Math.PI*2));return .935+o*((1-s)*a+s*p-.935-.017*s*(1-s))}function Qi(t,e,o,n,a,i=0,s=0,c=null){let{stride:r,contact:f,sprint:l}=t,p=(e+(o===1?0:.5))%1,u=r*f*.5,h,d=0,m=0;if(p<f)h=(p/f-.5)*f*r;else{let z=(p-f)/(1-f),A=Math.sin(z*Math.PI),B=Math.min(1.87,(1-f)*r);h=u*(1-2*mn(z))+B*(2*z-1)*z*(z-1);let I=Math.sin(Math.pow(z,.731)*Math.PI);if(d=.102*A+.282*l*I**1.343,t.run>0){let G=L((t.speed-2.5)*.5,0,1),D=.692-.022*G-.019*L((t.speed-4.5)/1.85,0,1),R=p<D?(p-f)/(D-f):(1-p)/(1-D),W=Math.sin(Math.PI*.5*R)**2,Q=.17+((92+27*G+12*L((t.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*W,X=de*de+te*te+2*de*te*Math.cos(Q),ct=.173-.025*G,vt=Math.sin(Math.PI*z);h+=t.run*(ct-h)*W*(.87-.75*mn(L((p-D)/.236,0,1)));let O=a-.13-Math.sqrt(Math.max(.018,X-h*h)),lt=mn(L(Math.min(p-f,1-p)/.125,0,1));d+=(Math.max(.086*vt,O)-d)*t.run*lt}m=Math.max(-.438*A-.605*l*I+.201*Math.sin((z-.561)*Math.PI*2)*A,-d*4.24)}h=((h-s*.086)*n+.296*s*o+.081*o*Math.sin(i))/Math.cos(i),m*=n;let g=n*d,x=0,b=0,v=!0;if(c){let z=Wi(c,o,h);h=z.z,g=g*(1-z.settle)+z.y,x=z.toe,b=z.turn,v=z.contact,m=m*(1-z.settle)+x}let y=c?.dodge,w=0;if(c?.ready&&(w+=o*.051*c.ready-.027*c.rest,h+=o*.104*c.ready),y){let z=o===y.side,A=L(y.load+y.reach+y.trail+y.plant,0,1);w=o*(z?.031*y.load+.295*y.reach+.16*y.plant:.127*y.load+.213*y.reach+.11*y.trail),h=h*(1-.88*A)+(z?-.106:.151)*A,g=g*(1-A)+(z?.142*y.reach:.179*y.trail),m=m*(1-A)-(z?.062*y.reach:.351*y.trail),v=g<.007,b=y.side*(z?.226:.487)*A}let M=Math.sqrt(Math.max(.001,(de+te-.002)**2-h*h)),k=a-.031-.099-g,T=Math.min(M,w?Math.hypot(k,w):k),C=w?Math.atan2(w,k):0,P=Math.acos(L((T*T+h*h-de*de-te*te)/(2*de*te),-1,1)),S=Math.atan2(-h,T)+Math.atan2(te*Math.sin(P),de+te*Math.cos(P));return{phase:p,support:p<f&&v,turning:b,spread:C,lateral:w,plantar:g,z:h,y:T,pitch:m,thigh:S,knee:-P,ankle:m+P-S,lift:d}}var u2=new It,Oi=new x0,xn=new E;function d2(t){let e=[];for(let o of t.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let a=0;a<n.count;a++)xn.fromBufferAttribute(n,a).applyMatrix4(o.matrix),xn.y<.046&&e.push(xn.x,xn.y,xn.z)}return new Float32Array(e)}function m2(t,e,o){let{thigh:n,shin:a,foot:i}=o;n.updateMatrix(),a.updateMatrix(),i.updateMatrix();let s=u2.copy(e.matrix).multiply(n.matrix).multiply(a.matrix).multiply(i.matrix).elements,c=o.sole??(o.sole=d2(i)),r=t.u+t.across*s[12]+t.back*s[14],f=t.across*s[0]+t.back*s[2],l=t.across*s[4]+t.back*s[6],p=t.across*s[8]+t.back*s[10],u=t.base+.009+s[13],h=2;for(let d=0;d<c.length;d+=3){let m=c[d],g=c[d+1],x=c[d+2],b=r+f*m+l*g+p*x;h=Math.min(h,u+s[1]*m+s[5]*g+s[9]*x-Rr(b))}return h}function Yi(t,e,o,n,a){let i=Math.sign(-o.back),s=Math.abs(o.back);if(s<.74)return e;let c=a>3.22?2:1,r=2*ho*c/s,f=po[1]-po[0]-13*ho,l=o.u-po[0]-.5*ho+i*.067;for(let h=1;h<3;h++)l-=f*L((o.u-po[h]+1.86)/1.86,0,1);c===2&&(t.contact=Math.min(t.contact,.224));let p=.5*t.contact+i*l/(2*ho*c),u=p-e-Math.round(p-e);return t.stride=r,(e+L(u,-n*2.94,n*2.94)+2)%1}function Ki(t,e){let o=Math.min(...po.map(n=>Math.max(n-t.u,0,t.u-n-10*ho)));return L(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*e)}function Zi(t,e,o,n,a){t.updateMatrix();let i=0;for(let s of e){let{pose:c,thigh:r}=s,l=.004-m2(n,t,s),p=c.support?0:Math.min(1,c.plantar*12),u=Math.max(l,l*(1-p)+p*.084),h=Math.cos(r.rotation.z),d=Math.sqrt(Math.max(.001,(de+te-.002)**2-c.z**2)),m=c.y-(a.air?Math.max(0,u):u)/h;c.support&&(i=Math.min(i,(d-m)*h)),s.rise=u,s.drop=Math.min(m,c.support?1/0:d)}t.position.y+=i;for(let s of e){let{thigh:c,shin:r,foot:f,pose:l,contact:p}=s,u=L(s.drop+i/Math.cos(c.rotation.z),.01,de+te-.002),h=Math.acos(L((u*u+l.z**2-de**2-te**2)/(2*de*te),-1,1));Oi.copy(c.quaternion).multiply(r.quaternion).multiply(f.quaternion),c.rotation.x=Math.atan2(-l.z,u)+Math.atan2(te*Math.sin(h),de+te*Math.cos(h)),r.rotation.x=-h,f.quaternion.copy(c.quaternion).multiply(r.quaternion).invert().multiply(Oi),l.y=u,l.thigh=c.rotation.x,l.knee=-h,p.position.y+=s.rise}o.position.y=.032+Rr(n.u)-n.base}function Xi(t){let e=Gt((t-2.87)/1.68),o=Gt((t-3.16)/.65),n=Gt((t-5.2)/1.56),a=Gt((t-.04)/1.24)*(1-n);return{ease:e,end:n,active:a,pitch:-.104+.167*e-.055*Math.sin(3.32*t)*o-.132*n,yaw:.205-.283*e+.222*n,lean:-.045-.072*a+.041*o}}var x2=new E(0,-1,0),O0=new E,Y0=new E,ur=new E,ga=new E,gn=new E,bn=new E,dr=new E,g2=new It,ba=new x0,va=new x0,b2=new x0().setFromEuler(new jn(-2.49,.37,.02));function Ji({shoulder:t,elbow:e,hand:o},n,a,i=1){let s=4*i*(1-i);O0.set((a?.1245:.098)+.05625,(a?.003:-.018)-.10235,(a?-.005:-.002)-.09312),O0.applyQuaternion(n.quaternion).add(n.position),O0.lerp(Y0.set(.183,-.094,-.094),1-i),O0.x+=(.022+.096*i*i)*s,O0.z-=.131*s,va.copy(n.quaternion).multiply(b2);let c=e.position.length(),r=o.position.length();Y0.subVectors(O0,t.position);let f=Math.min(c+r-.001,Math.max(Math.abs(c-r)+.001,Y0.length()));Y0.normalize();let l=(c*c-r*r+f*f)/(2*f);ur.set(.196,-1,.396-1.111*i),ur.addScaledVector(Y0,-ur.dot(Y0)).normalize(),ga.copy(t.position).addScaledVector(Y0,l).addScaledVector(ur,Math.sqrt(Math.max(0,c*c-l*l))),t.quaternion.setFromUnitVectors(x2,bn.subVectors(ga,t.position).normalize()),gn.set(1,0,0).applyQuaternion(va),gn.lerp(dr.set(1,0,0),1-i),bn.subVectors(ga,O0).normalize(),dr.crossVectors(gn,bn).normalize(),gn.crossVectors(bn,dr),ba.setFromRotationMatrix(g2.makeBasis(gn,bn,dr)),e.quaternion.copy(t.quaternion).invert().multiply(ba),o.quaternion.identity().slerp(ba.invert().multiply(va),i**6),o.userData.grip(.236+.222*i,.21+.203*i,.097*i)}var ya=new WeakMap;function v2(t){if(!t.sheets?.length||!t.index)return t;if(ya.has(t))return ya.get(t);let e=t.index.array,o=new e.constructor(e.length),n=0,a=0;function i(r){r>n&&(o.set(e.subarray(n,r),a),a+=r-n),n=r}for(let{vertex:r,offset:f,n:l,m:p,reverse:u,wrap:h,chin:d,radius:m}of t.sheets){if(i(f),h&&m<34e-5&&r%5!==0){n=f+l*p*6;continue}let g=l+(h?0:1),x=w=>w<=5?w:Math.max(4,Math.ceil(w/(w>=38?3:2))),b=h?Math.min(l,Math.max(4,Math.ceil(l*.55))):x(l),v=h&&m<.001?Math.max(4,Math.ceil(p/3)):x(p),y=0;for(let w=1;w<=p;w++){let M=d?.[w];if(w<p&&!(M>=930&&M<=951)&&Math.floor((w+.5)*v/p)===Math.floor((w-.5)*v/p))continue;let k=0;for(let T=1;T<=b;T++){let C=h&&T===b?0:Math.round(T*l/b),P=r+y*g+k,S=r+y*g+C,z=r+w*g+k,A=r+w*g+C;o[a++]=P,o[a++]=u?z:S,o[a++]=A,o[a++]=A,o[a++]=u?S:z,o[a++]=P,k=C}y=w}n=f+l*p*6}if(i(e.length),a>=e.length)return t;let s=new nt,c=o.slice(0,a);if(s.name=t.name,t.morphAttributes.position){let l=function(p){let{array:u,itemSize:h,normalized:d}=p,m=new u.constructor(f.length*h);for(let g=0;g<f.length;g++)for(let x=0;x<h;x++)m[g*h+x]=u[f[g]*h+x];return new jt(m,h,d)},r=new Uint32Array(t.attributes.position.count),f=[];for(let p=0;p<a;p++){let u=c[p];r[u]||(r[u]=f.push(u)),c[p]=r[u]-1}for(let[p,u]of Object.entries(t.attributes))s.setAttribute(p,l(u));s.morphTargetsRelative=t.morphTargetsRelative;for(let[p,u]of Object.entries(t.morphAttributes))s.morphAttributes[p]=u.map(l)}else for(let[r,f]of Object.entries(t.attributes))s.setAttribute(r,f);return s.setIndex(new jt(c,1)),ya.set(t,s),s}function $i(t){let e=!1,o;return(n,a,i)=>{if(!t.visible)return;let s=n.matrixWorldInverse.elements,c=t.position,r=-(c.x*s[2]+(c.y+1.59)*s[6]+c.z*s[10]+s[14]),f=.12*a*n.projectionMatrix.elements[5]/Math.max(.001,r),l=i??f<(e?97:78);if(l!==e){o||(o=[],t.traverse(p=>{if(!p.isMesh||!p.geometry.sheets)return;let u=p.geometry,h=v2(u);u!==h&&o.push({obj:p,full:u,far:h})}));for(let{obj:p,full:u,far:h}of o)p.geometry=l?h:u;e=l}}}var jo=t=>Math.max(0,Math.min(1,t)),y2=t=>{let e=jo(t);return e*e*(3-2*e)},vn=(t,e,o,n)=>t+(e-t)*(1-Math.exp(-o*n));function t1(){let t={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(e,o,n,a)=>{if(!e)return t;let i=jo((Math.abs(o)-2.35)*.25),s=a?.load||0,c=a?.reach||0,r=a?.plant||0,f=jo(n.launch+(n.air?1:0)+.8*n.land+s+c+.79*r),l=jo(.78*n.launch+.44*n.tuck+.78*n.land+.74*s+.36*c+.42*r),p=y2((n.s-.24)/.43),u=-2.76*n.launch+(n.air?-2.42+7.42*p:0)+3.56*n.land-.91*s+.86*c+3.94*r,h=Math.max(.42*i,f),d=jo(.28*i+l),m=jo(.13*n.launch+.59*n.land+.18*c+.41*r),g=Math.max(i,.76*f);return t.attention=vn(t.attention,h,h>t.attention?39:9,e),t.vertical=vn(t.vertical,u,f>.2?29:12,e),t.brow=vn(t.brow,d,d>t.brow?24:8.5,e),t.exhale=vn(t.exhale,m,m>t.exhale?20:7.3,e),t.heat=vn(t.heat,g,g>t.heat?1.64:.48,e),t}}function w2(t=!1){let e=new Z,o=Zt(e,0,.935),n=Zt(o),a=Zt(n,0,.644,-.014),i=ma(a,t),s=t?mi(n,o):li(n,o),c=_t(96,96,M=>{let k=M.createRadialGradient(48,48,6,48,48,48);k.addColorStop(0,"#030511c0"),k.addColorStop(1,"#03041100"),M.fillStyle=k,M.fillRect(0,0,96,96)}),r=new ot({map:c,depthWrite:!1,transparent:!0}),f=new x0,l=new jn(0,0,0,"YXZ"),p=rt(e,new pt(1.04,1.05),r,0,.035,0);p.rotation.x=-Math.PI/2;for(let M of s)M.contact=rt(e,new pt(.285,.456),r,0,.034,0),M.contact.rotation.x=-Math.PI/2;let u=Ni(),h=t1(),d,m=0,g=0,x=0,b=0,v=0,y=0,w=0;return{root:e,street:$i(e),listen:(M,k)=>Ji(s[1],a,M,k),climb:t,head:a,body:n,hips:o,sides:s,get stride(){return{cycle:m,speed:v,motion:x,air:!!d?.jump.air,bank:d?.bank,dodge:d?.dodge,pivot:d?.pivot,land:d?.jump.land}},update(M,k,T=0,C=!0,P=0,S=0,z=0,A=0,B=null){y+=(L(P,-1,1)-y)*(1-Math.exp(-M*7.84));let I=B?.fixation;I?w=I.look:w+=(L(S,-1,1)-w)*(1-Math.exp(-M*14)),g+=M;let G=L(Math.abs(k)/1.52,0,1);x+=(G-x)*(1-Math.exp(-M*19)),Math.abs(k)>.1&&(v+=(Math.abs(k)-v)*(1-Math.exp(-M*15)));let D=L(T/.83,0,1);b=T?D*D*(3-2*D):b*Math.exp(-M*9);let V=d=u(M,k,B,b),R=V.jump,W=Ui(v),N=W.sprint;m=(m+1+M*k/W.stride*(1-R.tuck))%1;let Q=B?.stair;Q&&Math.abs(k)>.21&&!R.air&&!V.dodge&&(m=Yi(W,m,Q,M,v));let X=m*2*Math.PI,ct=x*Math.sin(X),vt=x*Math.cos(X),O=x*(1-b)*(1-.5*R.tuck),lt=t&&!V.dodge&&!R.air?(1-x)**3*(1-b)**3*(1-R.land)*(1-R.launch):0,J=lt*(.86+.14*Math.sin(g*1.36));V.ready=lt,V.rest=J;let gt=Ei(m,N,O)-.346*b-V.sink-.016*lt-(Q?Ki(Q,O):0);o.position.set(.016*ct+.024*V.bank+V.shift+.027*J,gt+R.height,.076*b+.048*R.land+.034*R.launch),p.scale.setScalar(1+.41*R.height),o.rotation.y=(.104+.083*N)*vt,n.rotation.set(-.094*O-.145*N*O-.566*b+.009*Math.sin(g*2.96)+V.pitch,-(.221+N*.164)*vt-.117*b+V.twist-.124*lt,.04*ct-.027*b+V.roll+.036*J),a.rotation.set(.079*O+.097*N*O+.149*b+.014*Math.cos(g*3.03)-V.pitch*.61,.111*vt+.058*Math.sin(g*1.334)+V.headTurn+.108*lt,-.019*ct-V.roll*.55-.083*J);let Pt=B?.voice;Pt&&(a.rotation.x+=Pt.pitch||0,a.rotation.y+=Pt.turn||0,a.rotation.z+=Pt.lean||0),I&&(a.rotation.x+=I.pitch,a.rotation.y+=I.yaw-.047*Math.sin(g*1.334),a.rotation.z+=I.roll),s.throat(a);let Mt=h(M,k,R,V.dodge),ae=I?{...Mt,beacon:I,vertical:Mt.vertical+I.down,attention:Math.max(Mt.attention,I.interest)}:Mt,se=(.11+.38*Mt.heat)*Math.max(0,.34+.66*Math.sin(2.96*g+.16)),Ie=y-(1-Math.abs(y))*Mt.brow;i.update(g,M,X,O,a.rotation.y,b,C,Ie,L(w+.84*V.look,-1,1),Pt?Pt.drive*Pt.jaw+(1-Pt.drive)*Math.max(se*(1-.54*Mt.brow),Mt.exhale):Math.max(se*(1-.54*Mt.brow),z,Mt.exhale),A,Pt?{...Mt,vertical:Mt.vertical+(Pt.down||0),round:Pt.round,spread:Pt.spread}:ae);for(let ie of s){let{s:dt,thigh:Qt,shin:Kt,foot:j,shoulder:K,elbow:at,hand:ft,contact:kt}=ie,H=Qi(W,m,dt,O,gt,o.rotation.y,b,V);ie.pose=H,V.dodge||lt>.001||B?.stair?Qt.rotation.set(H.thigh,0,H.spread,"ZXY"):Qt.rotation.set(H.thigh,0,dt*(.094*O*H.lift+.161*b),"XYZ"),Kt.rotation.x=H.knee,l.set(H.pitch,.053*dt+H.turning-dt*.126*lt,-.038*dt*b,"YXZ"),f.setFromEuler(l),j.quaternion.copy(o.quaternion).multiply(Qt.quaternion).multiply(Kt.quaternion).invert().multiply(f);let Ht=dt===-1?b:0,Re=V.dodge,ke=Re?dt*Re.side*(.431*Re.load-.839*Re.reach+.61*Re.plant):0,Qo=Math.cos(H.phase*2*Math.PI-Math.PI*W.contact+.531)*O,ro=Math.sin(H.phase*2*Math.PI-Math.PI*W.contact)*O;K.rotation.set((.463+.427*N)*ro-.086-.226*O-.131*N*O+b*.362+Ht*.67-dt*R.lead*R.tuck*.673-.481*R.launch+.119*R.land+ke+(dt===1?-.19:.089)*J,-.076*dt*O,dt*(.137+.05*O+.095*N*O-.319*Ht+V.spring*.62+.125*Math.abs(V.bank))),at.rotation.set(.198+(dt===1?.436:.103)*J+O*(.356+.799*N+.107*Qo)+Ht*.653+.295*R.launch+(Re?.reach||0)*.739-.22*R.tuck*O,dt*.122*O,0),ft.rotation.set(-.071+.182*Ht,-dt*(.044+.787*Ht),.027*dt);let Cn=.24+.296*O*N+.044*O*(1+dt*Math.sin(X))+.113*R.tuck+.024*Math.sin(g*1.79);ft.userData.grip(Cn*(1-.968*Ht)),kt.visible=!R.air&&H.plantar<.18,kt.position.set(dt*.091+o.position.x+H.lateral,.032,H.z-.052),kt.scale.setScalar(1-.61*H.plantar)}B?.stair?Zi(o,s,p,B.stair,R):p.position.y=.035;for(let{kneeGuide:ie,shin:dt}of s)ie.rotation.x=dt.rotation.x*.5;s.tick?.(M,g,X,O,V.bank,R.land)}}}var St=t=>document.getElementById(t);function M2(){let t=new ao,e=new Vn(27,1,.03,40),o={value:new so},n=new U(new pt(2,2),new Lt({depthTest:!1,depthWrite:!1,uniforms:{center:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      uniform vec2 center;
      void main(){
        vec2 p=(gl_FragCoord.xy-center.xy)/max(100.,center.y);
        vec3 c=mix(vec3(.028,.054,.097),vec3(.17,.34,.4),exp(-dot(p,p)*1.45));
        c+=vec3(.14,.076,.08)*exp(-dot(p-vec2(.48,.2),p-vec2(.48,.2))*3.);
        c+=vec3(.09,.14,.15)*(1.-smoothstep(.0,.013,abs(length(p)-.70)))*.34;
        c+=.016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(c,1.);
      }`}));n.frustumCulled=!1,n.renderOrder=-1;let a=new Yo(16772832,2.18);a.position.set(-3,4,4);let i=new Yo(11004671,3.2);i.position.set(2,3,-3);let s=new U(new pt(1.4,.8),new Lt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.02,.04,.07,.68*exp(-20.*dot(p,p)));}"}));return s.rotation.x=-Math.PI/2,t.add(n,s,a,i,new In(15857663,12959176,1.68)),{scene:t,camera:e,center:o}}function k2(t,e,o){let n=St("castSheet"),a=St("castFrame"),{scene:i,camera:s,center:c}=M2(),r=0,f=!1,l=!1,p=0,u,h,d=0;function m(){n.classList.toggle("closeup",f),St("castZoom").setAttribute("aria-pressed",String(f)),St("castFull").setAttribute("aria-pressed",String(!f)),St("castWalk").setAttribute("aria-pressed",String(l)),St("castWalk").textContent=l?"멈추기":"걷기"}function g(b){let v=++d;r=(b+To.length)%To.length;let y=To[r];h?.root.removeFromParent(),h=null,p=-.18,u=null,St("castName").textContent=y.name,St("castPlace").textContent=y.place,St("castLine").textContent=y.line,St("castNumber").textContent=String(r+1).padStart(2,"0"),St("castMeet").disabled=!0,St("castRetry").hidden=!0,St("castStatus").hidden=!1,St("castStatus").textContent="인물을 불러오는 중",m(),e.get(y.id).then(w=>{if(v!==d)return;h=w;let M=h.root;M.visible=!0,M.position.set(0,0,0),i.add(M),h.pose(l?"walk":"idle",0,1,!0),St("castMeet").disabled=!1,St("castStatus").hidden=!0}).catch(()=>{v===d&&(St("castStatus").textContent="인물을 불러오지 못했습니다",St("castRetry").hidden=!1)})}function x(b=!1){d++,e.cancel(),h?.root.removeFromParent(),h=null,document.body.classList.remove("inCast"),n.close(),o(b?To[r]:null)}return n.oncancel=b=>{b.preventDefault(),x()},St("castBack").onclick=()=>x(),St("castMeet").onclick=()=>x(!0),St("castNext").onclick=()=>g(r+1),St("castPrev").onclick=()=>g(r-1),St("castRetry").onclick=()=>g(r),St("castZoom").onclick=()=>{f=!0,m()},St("castFull").onclick=()=>{f=!1,m()},St("castWalk").onclick=()=>{l=!l,m()},n.onkeydown=b=>{(b.code==="ArrowRight"||b.code==="ArrowLeft")&&(b.preventDefault(),b.repeat||g(r+(b.code==="ArrowRight"?1:-1)))},a.onpointerdown=b=>{b.button!==0||u||(a.setPointerCapture(b.pointerId),u={id:b.pointerId,x:b.clientX,start:p})},a.onpointermove=b=>{u?.id===b.pointerId&&(p=u.start+(b.clientX-u.x)*.012)},a.onlostpointercapture=()=>{u=null},{get open(){return n.open},enter(b){document.body.classList.add("inCast"),n.showModal(),g(Math.max(0,To.findIndex(v=>v.id===b)))},draw(b){h&&(h.root.rotation.y=p,h.pose(l?"walk":"idle",b));let v=a.getBoundingClientRect();if(!v.width||!v.height)return;let y=v.left+v.width*.5,w=v.top+v.height*.5,M=t.getPixelRatio();c.value.set(y*M,(innerHeight-w)*M);let k=f?1.505:.89,T=Math.max((f?.61:2.04)/v.height,(f?.48:1.16)/v.width),C=innerHeight*T/(2*Math.tan(s.fov*Math.PI/360));s.position.set(0,k+(f?.05:.28),C),s.lookAt(0,k,0),s.setViewOffset(innerWidth,innerHeight,innerWidth/2-y,innerHeight/2-w,innerWidth,innerHeight),t.setViewport(0,0,innerWidth,innerHeight),t.info.reset(),t.render(i,s)}}}var T2=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],wa=[],{cos:l0,sin:me,exp:z2,PI:Ma}=Math,e1=Ma*2,Do=t=>z2(-t*t);function S2(t,e){let o=T2[+e],n=Wt(t),a=(c,r,f=0)=>{let[l,p]=Ut(o,r),u=e&&r>124,h=u?-.92*Do((r-167+9*l0(c))/19):(.32+.68*Math.min(1,r/110))*(1.44*me(.195*r+3.82*l0(c)+2.55*me(c))+1.045*l0(.126*r-3.69*me(c)+1.94*l0(c))+.75*me(.062*r+5*c)),d=u?0:-(3.39*Do((r-98-10*me(c))/4.77)+4.88*Do((r-137-16*l0(c+.45))/7.2)+2.54*Do((r-213+29*me(c))/11.1)+3.04*Do((r-255+20*me(c+.84))/9.41)),m=h+d+f,g=c+.223*me(r*.008),x=u?1.29*l0(3*g)*Do((r-211)/77):0;return[(l+m+x)*l0(g)+2.62*me(r*.021),r,(p+m)*me(g)+2.75*me(r*.018),(.91+.022*h+.077*d)*(1+.062*l0(g))]},i=(c,r,[f,l])=>l<9?1251619:l<39?2043198:l<79?1647923:l<92?1186084:e?l<125?1844018:l<202?12876375:l<300?13996652:13666654:l<137?16218678:l<167?13979170:l<255?14902568:15037746;n.grid(28,98,(c,r)=>a(c*e1,340*r),i,{loop:!0,flip:!0});let s=(c,r,f,l,p=0)=>n.grid(28,7,(u,h)=>{let d=u*e1,m=me(h*Ma);return a(d,c+(h-.5)*r+p*l0(d-1.5),f*(.25+.75*m**.27))},l,{loop:!0,flip:!0});if(s(22,8,2.64,3686996),s(54,25,2.6,3424851,3),s(55,2.46,3.15,7967638,3),s(75,15.2,3.18,1448747),s(75,4.3,3.88,8572891),s(92,9.5,3.81,2437189),s(99,6.55,3.61,e?14842954:16749634),e)s(116,13.21,2.21,3422281),s(122,1.87,2.8,8285790);else{for(let c of[.32,3.364]){let r=(f,l,p)=>a(c+.28*(f-.5)+.11*me(3.8*l),103+193*l,p);n.grid(6,50,(f,l)=>r(f,l,.64+.94*me(f*Ma)),9319457,{flip:!0});for(let f=0;f<23;f++)n.grid(2,3,(l,p)=>r(.434+.108*l,(f+.15+.54*p)/23,1.87),16757085,{flip:!0})}for(let c of[.93,2.55,4.11,5.72])for(let r of[0,1])n.grid(18,4,(f,l)=>{let p=c+.84*(f-.5);return a(p,111+13*r+7*l+12*Math.abs(2*f-1),1.04)},r?13125411:16758653,{flip:!0})}return n.finish()}function ka(t,e){let o=2*Number(e)+ +(t>0),n=new U(wa[o]??(wa[o]=S2(t,e)),j0());return n.name="sleeve",n}var{sin:Yt,cos:De,PI:xr}=Math,K0=2*xr,A2=1119517,yn=t=>Math.exp(-t*t),Mn=[16419639,5955007,8507369];function wn(t,e=0){let o=De(t),n=Yt(t),a=yn((n-.48)/.176),i=Math.max(0,-n-.63)/.37,s=yn(n/.54),c=[161,167,163][e];return[(c-1.85*a)*o,(c-(e===1?4:12)*i*i)*n,18+s+3.28*a,17.5+1.6*s+2.53*a]}var o1=2369847,Ta=4805995,mr=1513762;function n1(t,e){let o=Wt(t),n=Mn[e],a=wn(0,e)[0],i=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function s(u,h,d=0){let[m,g,x,b,v]=Ut(i,7*u),y=xt(De(h),.8),w=xt(Yt(h),.82),M=d+.48*Yt(1.23*x+4*h)+.29*Yt(x+2*h);return[a+m-161+y*(v+M),g+w*(b+M),x+4*y-5.8*w,.83+.17*y]}o.grid(28,29,(u,h)=>s(h,K0*u),(u,h)=>h<.172?A2:h<.354?mr:o1,{loop:!0,flip:!0});for(let u=0;u<4;u++){o.grid(9,10,(d,m)=>{let g=Yt(xr*m)*Yt(xr*d);return s(.286+.474*m,(1.5-u)*.51+(d-.5)*(.27+.18*m),.86+3.9*g**.53)},(d,m)=>m<.123||m>.946?mr:3686481);let h=Array.from({length:8},(d,m)=>s(.32+.4*m/7,(1.5-u)*.51-.19,1.05));o.cord(h,.63,Ta,10,4)}o.grid(30,9,(u,h)=>{let d=K0*u;return s(.075+.137*h+.018*Yt(d),d,1.3+2.1*Yt(xr*h)**.31)},(u,h)=>h>.28&&h<.44?n:2896192,{loop:!0,flip:!0});let c=o.count;for(let[u,h]of[19.4,20.3,18.4,16.7].entries()){let d=[30,9,-11,-30][u],m=Math.asin(d/(a-1)),g=[3.41,3.59,3.36,3.18][u],x=(b,v,y=0)=>{let w=1.272-v*g,M=(1.5-u)*.011*v,k=m+M,[T,C,P,S]=wn(k,e),z=Math.sqrt(Math.max(6e-4,1-(Math.max(0,v-.854)/.146)**2)),A=h*.5*(1.04-.167*v+.063*yn((v-.36)/.08)+.069*yn((v-.696)/.085))*z,B=A+y,I=De(b)*B,G=Yt(b)*B,D=A+I+.19+(.91+Yt(b*2)*.36)*yn((v-.5)/.19),V=(P+D)*De(w),R=(S+D)*Yt(w);return[T+V*De(k)-G*Yt(k),C+V*Yt(k)+G*De(k),R,.776+.22*De(b)]};o.grid(16,24,(b,v)=>x(K0*b,v),(b,v)=>v>.71||De(b*K0)<-.1?mr:o1,{loop:!0});for(let b of[.314,.625]){let v=Array.from({length:10},(y,w)=>x(-1.27+w*.28,b+.012*Yt(w*.8),.66));o.cord(v,.55,Ta,10,4)}o.cord(Array.from({length:10},(b,v)=>x(-1.22,.11+v*.085,.364)),.52,6711411,12,4)}let r=o.count,f=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],l=(u,h,d=0)=>{let[m,g,x,b]=Ut(f,7*h),v=K0*u,y=(a-161)*.068*h;return[a+m-161+y+(b+d)*De(v),g+(b+d)*.83*Yt(v),x+(b+d)*.6*Yt(v)]};o.grid(19,23,(u,h)=>l(u,h),(u,h)=>h>.83?mr:3028291,{loop:!0}),o.cord(Array.from({length:10},(u,h)=>l(.412,h*.096,.62)),.66,Ta,12,5);let p=new U(o.finish(),j0());return p.name=t<0?"Grip left":"Grip right",p.userData.pads=[c,r],p}function za(t,e,o,n=0){let[a,i,s,c]=wn(e,t),r=(s+n)*De(o);return[a+r*De(e),i+r*Yt(e),(c+n)*Yt(o)]}var P2=160;function r1(t,e){let o=Wt(),n=P2,a=20;o.grid(n,a,(f,l)=>za(t,K0*f,K0*l),e,{loop:!0});let i=o.finish(),s=i.attributes.normal,c=new E,r=new E;for(let f=0;f<=n;f++){let l=f+a*(n+1);c.fromBufferAttribute(s,f).add(r.fromBufferAttribute(s,l)).normalize(),s.setXYZ(f,c.x,c.y,c.z),s.setXYZ(l,c.x,c.y,c.z)}return i}var{sin:Go,cos:Vo,PI:z0}=Math,Z0=2*z0,C2=[2105386,2309693,2697010],Aa=8950948,Ro=1119517,Sa=[],a1=new WeakMap,Pa=new ht({vertexColors:!0,side:Y,specular:3158075,shininess:47}),s1=new ht({vertexColors:!0,side:Y,specular:3158329,shininess:32});s1.onBeforeCompile=t=>{t.vertexShader=`varying vec3 grain;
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
 #include <opaque_fragment>`)};function I2(t,e){let o=Mn[e],n=(c,r,f)=>za(e,c,r,f),a=rt(t,r1(e,C2[e]),s1);a.name="Wrap";let i=Wt(),s=(c,r,f,l)=>i.grid(5,22,(p,u)=>n(c+(p-.5)*r,Z0*u,f),l);s(z0/2,.104,.64,Ro),s(z0/2,.074,1.02,o);for(let c of[-1,1]){s(z0/2+c*.071,.012,.777,Aa);for(let r of[-.45,.47])s(r+(c<0?z0-2*r:0),.016,.43,Ro)}for(let c of[.51,z0+.5]){let r=z0-1.02;for(let f of[2.155,2.345]){let l=Array.from({length:61},(p,u)=>n(c+r*u/60,f,.33));i.cord(l,.78,Ro,75,5)}for(let f=0;f<57;f++){let l=c+r*(f+.11)/57,p=n(l,2.15,.73),u=n(l+.019,2.36,.73);i.cord([p,n(l+.009,2.255,1.08),u],.475,e===0?12938040:o,2,4)}}rt(t,i.finish(),Pa).name="Top index and thread"}function B2(t,e){let o=Wt(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(i,s)=>{let c=Z0*i,r=xt(Vo(c),.78),f=xt(Go(c),.8),[l,p,u]=Ut(n,s*14);return[l*r*(1+.19*f),p*f-5,u]},(i,s)=>s<.34?Ro:s<.46?Aa:s<.59?658966:s<.64?5856872:2632244,{loop:!0});let a=Mn[e];for(let i of[-1,1]){for(let s of[0,1])o.grid(18,16,(c,r)=>{let f=Z0*c,l=(s?14:18)+6*r**3+7*(1-r)**2;return[i*((s?72:54)+(s?68:101)*r),4-9*r+(l-3*s)*xt(Vo(f),.44),(s?15:3)+(s?5:10)*xt(Go(f),.5)-6*r]},s?2106416:7831948,{loop:!0,flip:i<0});for(let s of[-1,1])q(t,i*(.096+.017*s),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(s,c)=>{let r=Z0*s,f=15+7*(1-c)**3;return[i*(43-15*c+Vo(r)*f),-43-91*c,5-8*c+7.3*Go(r)]},(s,c)=>Vo(Z0*s)>.6?7833239:2303795,{loop:!0,flip:i===-1}),o.cord([[i*51,-45,9],[i*44,-77,9],[i*37,-104,5],[i*29,-134,3]],1.6,a,15,6),o.grid(18,24,(s,c)=>{let r=Z0*s,f=Go(c*z0);return[i*(108-11*c*c+(10.5+2*f)*xt(Vo(r),.49)),-36+119*c,-36+11*c*c+3.2*xt(Go(r),.55)]},(s,c)=>c>.945?4475221:10398648,{loop:!0,flip:i>0}),o.cord([[i*95,67,-25],[i*105,67,-25]],1.04,Ro,3,6),i>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,Ro,3,6);for(let s=0;s<11;s++){let c=i*(92+s*1.08);o.cord([[c,-5,21],[c,2,23.8],[c,9,21]],.73,s===5?a:7502982,5,5)}}rt(t,o.finish(),Pa).name="Hub"}function L2(t,e){let o=Wt(),n=Mn[e],a=(i,s,c,r)=>{o.grid(60,7,(f,l)=>{let p=f*Z0;return[i*Vo(p)*(1-.995*l**4),i*Go(p)*(1-.995*l**4)-4,c+s*(1-(l-1)**4)]},r,{loop:!0})};a(24,2.7,48,5530225),a(22,1.35,50.4,1316898);for(let i of[-1,1])o.cord([[i*13,5,52],[i*11,-2,52.5],[i*2,-12,53]],2,Aa,8,7),o.cord([[i*8,5,52],[i*6,1,53],[i*1,-5,53]],1.62,n,8,7);for(let i of[-1,1]){let s=i*113;o.cord([[s-3,2,21.8],[s+3,2,21.8]],.81,13888255,2,5),i>0&&o.cord([[s,-1,21.8],[s,5,21.8]],.81,13888255,2,5),o.cord([[i*79,-2,22],[i*82,2,22],[i*79,6,22]],.91,14740991,5,5)}rt(t,o.finish(),Pa).name="Relay crest"}function q2(t){if(Sa[t])return Sa[t];let e=new Z,o=new Z;e.name="Fitted wheel",o.name="Grip pads",I2(e,t),B2(e,t),L2(e,t);for(let n of e.children)n.name&&(n.userData.keep=!0);et(e);for(let n of[-1,1])o.add(n1(n,t));return Sa[t]={hardware:e,leather:o}}function gr(t,e,o=!0){let n=a1.get(t);if(!n){let a=t.getObjectByName("steering"),i=a.getObjectByName("grip"),s=a.getObjectByName("Fitted wheel"),c=i.getObjectByName("Grip pads");if(!s){let r=q2(e);s=r.hardware.clone(!0),c=r.leather.clone(!0),a.add(s),i.add(c)}n={wheel:a,grip:i,hardware:s,leather:c,enabled:null},a1.set(t,n)}if(n.enabled!==o){let{wheel:a,grip:i,hardware:s,leather:c}=n;for(let r of a.children)r.isMesh&&(r.visible=!o);for(let r of i.children)r.isMesh&&(r.visible=!o);s.visible=c.visible=o,n.enabled=o,a.makeCuff=o?ka:null,a.userData.wrist=o?[wn(0,e)[0]*.001+.011,-.025,.084]:null}return n}function i1(t,e,o){let{wheel:n,grip:a}=gr(t,e),i=n.parent,s=i.position;if(!o[e]){let l=new Z,p=new Z;l.name="Wheel preview",p.userData.wrist=n.userData.wrist,p.makeCuff=ka;let u=Is(l,{position:s.clone(),quaternion:i.quaternion.clone()},p,s.x,s.y+.089);l.children[0].name="Preview sleeves",o[e]={anchor:l,bind:p,sleeves:u}}let{anchor:c,bind:r,sleeves:f}=o[e];return i.parent.add(c),(l,p,u)=>(c.visible=l,a.visible=l,n.rotation.z=l?p:0,l&&(r.quaternion.copy(n.quaternion),f(!0,u)),s)}var Ca=t=>Math.max(-1,Math.min(1,t));function c1(t,e,o,n,a,i){let s=Math.exp(-a*n),c=Math.exp(-i*n);return e+(t-e)*c+(o-e)*i*(s-c)/(i-a)}function j2(){let t=0,e=0,o=0,n=0,a=0,i=0,s={yaw:0,pitch:0,roll:0,look:0,down:0,interest:0};function c(l,p){t=Ca(l),e=Ca(p)}function r(l){if(l==="ArrowLeft"||l==="KeyA")c(t-.44,e);else if(l==="ArrowRight"||l==="KeyD")c(t+.44,e);else if(l==="ArrowUp"||l==="KeyW")c(t,e-.44);else if(l==="ArrowDown"||l==="KeyS")c(t,e+.44);else if(l==="Space"||l==="Home")c(0,0);else return!1;return!0}function f(l){return l>0&&(a=c1(a,t,o,l,25,6.1),i=c1(i,e,n,l,21,5.4),o+=(t-o)*(1-Math.exp(-25*l)),n+=(e-n)*(1-Math.exp(-21*l))),s.yaw=.449*a,s.pitch=-.222*i,s.roll=.041*a-.022*i,s.look=-Ca(.57*o+.58*(o-a)),s.down=3.28*n+1.53*(n-i),s.interest=Math.min(1,Math.hypot(o-a,n-i)),s}return{aim:c,control:r,tick:f,get x(){return t},get y(){return e},reset(){t=e=o=n=a=i=0,f(0)}}}function l1(t){let e=document.getElementById("sightCue"),o=document.getElementById("starCue"),n=j2(),a=!1;function i(){o.style.left=50+44*n.x+"%",o.style.top=50+39*n.y+"%",o.hidden=n.x===0&&n.y===0}return{get active(){return a},show(s){a=s,t.classList.toggle("sighting",a),e.hidden=!a,a?i():(n.reset(),o.hidden=!0)},aim(s){let c=t.getBoundingClientRect(),r=s.clientX-c.left-c.width*.5,f=s.clientY-c.top-c.height*.5;Math.hypot(r,f)<=Math.min(28,Math.max(18,.05*Math.min(c.width,c.height)))?n.aim(0,0):n.aim(r/(.44*c.width),f/(.39*c.height)),i()},key(s){let c=n.control(s);return c&&i(),c},tick:n.tick}}function D2(t,e,o,n){let a=Math.min(2160/Math.max(t,e),Math.sqrt(3e6/(t*e)),o*3/t,n*3/e);return[Math.max(1,Math.floor(t*a)),Math.max(1,Math.floor(e*a))]}function G2(t,e,o){let{scene:n,camera:a}=e,i=t.domElement,s=i.width,c=i.height,[r,f]=D2(o.width,o.height,s,c),l=document.createElement("canvas");l.width=r,l.height=f;let p=l.getContext("2d",{alpha:!1}),u=a.aspect;try{let h=t.getPixelRatio();for(let d=0;d<f;d+=c)for(let m=0;m<r;m+=s){let g=Math.min(r-m,s),x=Math.min(f-d,c);t.setViewport(0,(c-x)/h,g/h,x/h),a.setViewOffset(r,f,m,d,g,x),t.render(n,a),p.drawImage(i,0,0,g,x,m,d,g,x)}if(t.getContext().isContextLost())throw Error("No graphics context");return l}finally{a.aspect=u,a.clearViewOffset(),t.setViewport(0,innerHeight-o.bottom,o.width,o.height),t.info.reset(),t.render(n,a)}}function f1(){let t=k=>document.getElementById(k),e=t("poseHold"),o=t("poseRate"),n=t("poseStep"),a=t("photoTake"),i=t("photoSheet"),s=t("printShot"),c=t("photoSave"),r=t("photoStatus"),f=[1,.5,.25],l=!1,p=0,u=0,h=!1,d=0,m="";function g(){let k=l?"동작 재생":"동작 정지";e.setAttribute("aria-pressed",String(l)),e.setAttribute("aria-label",k),e.title=k+" (P)",o.textContent=f[p]+"×",o.setAttribute("aria-label","재생 속도 "+f[p]+"배"),o.dataset.slow=String(p!==0)}function x(){d++,m&&URL.revokeObjectURL(m),m="",c.removeAttribute("href"),s.removeAttribute("src"),c.hidden=s.hidden=!0}i.onclose=()=>{i.open||x()},t("photoClose").onclick=()=>i.close();function b(){l=!l,u=0,g()}function v(){p=(p+1)%f.length,g()}function y(){l=!0,u++,g()}function w(){h=!0}e.onclick=b,n.onclick=y,o.onclick=v,a.onclick=w;let M={KeyP:b,KeyL:v,Period:y,KeyF:w};return{get reviewing(){return i.open},reset(){l=h=!1,p=u=0,i.open&&i.close(),g()},control(k){return i.open?(k==="Escape"&&i.close(),!0):Object.hasOwn(M,k)?(M[k](),!0):!1},tick(k){return i.open?0:u?(u--,1/30):h||l?0:k*f[p]},capture(k,T,C,P){if(!h||u||i.open)return;h=!1,x();let S=d;r.textContent="사진 준비 중",i.showModal();let z=()=>{S===d&&(r.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let A=G2(k,T,C),B=A.width+" × "+A.height;A.toBlob(I=>{if(!(!i.open||S!==d)){if(!I)return z();m=URL.createObjectURL(I),s.onerror=z,s.onload=()=>{!i.open||S!==d||(c.href=m,c.download="Nightline-"+P+".jpg",r.textContent=B,c.hidden=s.hidden=!1)},s.src=m}},"image/jpeg",.957)}catch{z()}}}}var it=t=>document.getElementById(t),V2=t=>"#"+t.toString(16).padStart(6,"0");function R2(t){let e=Ko[t],o=Je[t];return _t(384,512,(n,a,i)=>{n.translate(a/2,i/2),n.scale(a/(o.width*1.7),i/(o.length*1.37));function s(c,r,f,l,p,u){n.save(),n.translate(c,r),n.scale(f,l);let h=n.createRadialGradient(0,0,u,0,0,1);h.addColorStop(0,"rgba(1,3,11,"+p+")"),h.addColorStop(.54,"rgba(1,3,12,"+p*.48+")"),h.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=h,n.fillRect(-1,-1,2,2),n.restore()}s(0,0,o.width*.82,o.length*.675,.87,.26);for(let c of[-1,1]){s(c*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[r,f]of[[e.front,e.frontTrack],[e.back,e.rearTrack]]){let l=c*f;s(l,r,.386,.484,.76,.13),s(l,r,.222,.263,1,.29),s(l,r,.154,.138,.91,.32)}}})}function H2(){let t=new ao,e=new Vn(35,1,.05,48),o=Ct(9957113),n=Ct(14740735),a=Ct(16363088),i=new Z;t.userData.depot=!0,t.add(i),t.background=new Tt(1054500),t.fog=new bs(1318197,9,27),t.add(new In(14937855,10323104,1.46));let s=[];for(let[x,b,v,y,w]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let M=new Yo(x,b);M.position.set(v,y,w),t.add(M),s.push(M)}let c=_t(1024,1024,(x,b,v)=>{x.fillStyle="#444e61",x.fillRect(0,0,b,v),x.strokeStyle="#222c41",x.lineWidth=2;for(let w=0;w<=b;w+=128)x.strokeRect(w,0,128,v),x.strokeRect(0,w,b,128);x.translate(512,512);for(let[w,M,k]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])x.strokeStyle=M,x.lineWidth=k,x.beginPath(),x.arc(0,0,w,0,Math.PI*2),x.stroke();for(let w=0;w<96;w++)x.fillStyle=w%4?"#acbdd3":"#d1ff66",x.fillRect(-1,380,2,w%4?6:14),x.rotate(Math.PI/48);for(let w of[-1,1])x.fillStyle="#dbe6f6",x.fillRect(-264,w*180,528,3),x.fillRect(-264,w*187,528,1),x.fillStyle="#182238",x.fillRect(-259,w*225,89,13),x.fillStyle="#b6efdd",x.font="bold 10px Arial",x.fillText("T H R    /    2 1 9",-252,w*225+10);let y=x.createRadialGradient(0,0,80,0,0,545);y.addColorStop(0,"#a4bfd137"),y.addColorStop(1,"#040c20b0"),x.fillStyle=y,x.fillRect(-512,-512,1024,1024)});q(i,0,-.15,0,60,.2,60,1514539),rt(i,new pt(10,10),new ht({map:c,shininess:5}),0,.001).rotation.x=-Math.PI/2;let r=_t(256,256,x=>{let b=x.createRadialGradient(128,128,34,128,128,128);b.addColorStop(0,"#00000aff"),b.addColorStop(.53,"#00000ae6"),b.addColorStop(1,"#00000a00"),x.fillStyle=b,x.fillRect(0,0,256,256)}),f=rt(t,new pt(1,1),new ot({map:r,transparent:!0,depthWrite:!1}),0,.012,0);f.rotation.x=-Math.PI/2;let l=_t(2048,512,(x,b,v)=>{x.fillStyle="#283549",x.fillRect(0,0,b,v),x.fillStyle="#b6e8f1",x.font="italic 950 215px Arial",x.fillText("NIGHTLINE",82,293,1480),x.fillStyle="#a9b8d0",x.font="bold 58px Arial",x.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),x.fillStyle="#caff55",x.font="italic 900 292px Arial",x.fillText("02",1590,354,377),x.fillStyle="#0e18252e";for(let y=0;y<512;y+=24)x.fillRect(0,y,b,4)}),p=new ot({map:l});for(let x=0;x<4;x++){let b=new Z;b.rotation.y=x*Math.PI/2,t.add(b),q(b,0,4,-8.4,16.8,9,.25,2108994),rt(b,new pt(10.6,2.65),p,0,2.86,-8.21);for(let v=-8;v<=8;v++)Math.abs(v)>=6&&(q(b,v,3,-8,.27,6,.42,1253684),q(b,v,2,-7.77,.046,3.63,.027,v%2?o:n)),q(b,v,.4,-8,.981,.8,.48,1054501),q(b,v,.397,-7.74,.55,.041,.023,a);for(let v=-7;v<0;v+=2.1)q(b,0,5.5,v,14,.142,.366,1515314),q(b,0,5.414,v,12,.037,.189,n);q(b,0,1.146,-8.11,16,.045,.11,o),q(b,0,4.441,-8.025,16,.102,.14,n),et(b)}et(i);let u=new Z;t.add(u);let h=_t(1024,1024,(x,b,v)=>{let y=x.createRadialGradient(b*.62,v*.46,15,b*.55,v*.5,b*.56);y.addColorStop(0,"#516375"),y.addColorStop(.45,"#2a3c50"),y.addColorStop(1,"#0c1224"),x.fillStyle=y,x.fillRect(0,0,b,v);let w=x.createLinearGradient(0,0,b,v);w.addColorStop(0,"rgba(89,170,183,.32)"),w.addColorStop(.54,"rgba(120,190,219,0)"),w.addColorStop(1,"rgba(242,156,114,.19)"),x.fillStyle=w,x.fillRect(0,0,b,v)}),d=rt(t,new pt(2,2),new ot({map:h,depthTest:!0,depthWrite:!0}));d.renderOrder=-100;let m=[];function g(x){f.material.map=x==null?r:m[x]??(m[x]=R2(x))}return{scene:t,camera:e,turntable:u,shadow:f,shell:i,lamps:s,sweep:d,setGround:g}}function _2(t,e,o,n,a){let i=null,s=0,c,r=0,f=0,l=null,p=0,u=f1(),h=it("turntable"),d=l1(h),m,g,x=0,b=[],v=[],y=!1,w=0,M=[...it("carView").children],k=new E,T=new E,C=new E(0,1,0);function P(j){w=j,j===6&&(x=0),r=[.82,Math.PI-.288,1.934,-.054,.329,2.115,0][j],f=[.245,.157,.134,.286,.213,.089,.175][j];for(let[K,at]of M.entries())at.setAttribute("aria-pressed",K===j?"true":"false");it("dragText").textContent=j===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":j===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",p=performance.now()}for(let[j,K]of M.entries())K.onclick=()=>P(j);let S=!1,z,A=!0,B=!1,I=0,G=0,D=0,V=1,R=it("broadcast"),W=it("airSay"),N=it("airNo"),Q=-1,X=-1,ct=-1;function vt(j){if(R.hidden!==!j&&(R.hidden=!j),!j)return;X!==j.idx&&(X=j.idx,ct=-1,R.setAttribute("aria-label",j.text+"　다음 대사"),W.replaceChildren(...Array.from(j.text,ft=>{let kt=document.createElement("span");return kt.textContent=ft,kt})));let K=j.listening?"수신 대기":"송신 0"+(j.idx+1);N.textContent!==K&&(N.textContent=K,R.classList.toggle("listening",j.listening)),j.index!==ct&&(W.children[ct]?.classList.remove("saying"),ct=j.index,W.children[ct]?.classList.add("saying"));let at=Math.round(j.progress*400);Q!==at&&(Q=at,R.style.setProperty("--read",at*.25+"%"))}R.onclick=()=>{!S||G!==3||(D=Q0[(fr(D).idx+1)%Q0.length].start+.06)};let O=new Map;function lt(j){B=j,O.has(B)||O.set(B,n().runner(B)),z=O.get(B),i.turntable.clear(),i.turntable.add(z.root),it("profession").textContent=B?"심야선 복구반　·　고층 구조 장비":"심야선 통신 복구반　·　현장 기사"}let J=["frameRack","paceRack","gearRack","moodRack"];function gt(){d.show(S&&G===4),R.hidden=!S||G!==3,it("dragText").hidden=!R.hidden,h.classList.toggle("airing",!R.hidden);for(let[j,K]of J.entries())for(let[at,ft]of[...it(K).children].entries())ft.setAttribute("aria-pressed",at===[V,I,B?2:A?0:1,G][j]?"true":"false")}for(let[j,K]of J.entries())for(let[at,ft]of[...it(K).children].entries())ft.onclick=()=>{j===0&&(V=at),j===1&&(I=at,D=0,at&&(V=0)),j===2&&(A=at===0,B!==(at===2)&&(lt(at===2),V=0,I=0,D=0)),j===3&&(G=at,D=0,V=Math.max(2,V),I=0),G===4&&(j===1&&at>0?G=0:(r=Math.PI,f=0,(j===3||j===2)&&(V=3))),p=performance.now()+3400,gt()};function Pt(j){S=j,S||d.show(!1),R.hidden=!S||G!==3,it("dragText").hidden=!R.hidden,h.classList.toggle("airing",!R.hidden),it("gearPage").hidden=!S,it("carPage").hidden=S,it("inspectMode").textContent=S?"차량 보기　↗":"윤해솔 보기　↗",it("inspectMode").ariaLabel=S?"차량 보기":"윤해솔 인물 보기",it("dragText").textContent=S?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",p=performance.now(),S?(lt(B),r=Math.PI+(G===4?0:.281),f=G===4?0:.016,i.turntable.clear(),i.turntable.add(z.root),i.setGround(null),i.shadow.scale.set(.88,1.11,1),gt()):(P(0),Mt())}it("inspectMode").onclick=()=>Pt(!S),it("gearApply").onclick=()=>Ie(!0);function Mt(){let j=s,K=Je[j],at=o(j);i.turntable.clear(),m=null;let ft=at.root.clone(!0);gr(ft,j),g=null,ft.visible=!0,ft.traverse(H=>{(H.name==="driver street"||H.name==="grip"||H.name==="driver arms"||H.name==="exhaust")&&(H.visible=!1),["steering","knuckle","rolling","coach"].includes(H.name)&&H.rotation.set(0,0,0),H.name==="wiper"&&(H.rotation.z=.051),H.name==="deck brake"&&(H.children[0].rotation.x=0,H.position.y=0),H.name==="active spoiler"&&(H.rotation.x=0,H.position.y=H.userData.rest??.945),H.name==="side view"&&(H.material=Nt(6124937))}),ft.position.set(0,.012,0),ft.rotation.set(0,0,0),i.turntable.add(ft),i.setGround(j),i.shadow.scale.set(K.width*1.7,K.length*1.37,1),it("carName").textContent=K.name,y=B!==!!e.climb||A!==(e.helmet!==!1),it("carChoose").textContent=y?"장비와 차량 함께 적용":"이 차량 선택",it("carCode").textContent=K.code,it("carInfo").textContent=K.summary,it("carIndex").textContent="0"+(j+1)+"   /   0"+Je.length,it("vehicleSpecs").innerHTML=[["길이",K.length.toFixed(2)+" m"],["주행 상한",Math.round(K.top*3.6)+" km/h"],["부스트 상한",Math.round(K.boost*3.6)+" km/h"]].map(([H,Ht])=>"<div><span>"+H+"</span><b>"+Ht+"</b></div>").join("");let kt=it("swatches");kt.replaceChildren();for(let[H,[Ht,Re]]of K.colors.entries()){let ke=document.createElement("button");ke.style.setProperty("--paint",V2(Re)),ke.title=Ht,ke.setAttribute("aria-label",Ht),ke.onclick=()=>{c[s]=H,ae()},kt.appendChild(ke)}ae()}function ae(){let j=s,K=c[j];o(j).paint.color.setHex(jr(j,K)),it("colorName").textContent=Je[j].colors[K][0];for(let[at,ft]of[...it("swatches").children].entries())ft.setAttribute("aria-pressed",at===K?"true":"false")}function se(j=!1,K,at=!1){u.reset(),D=0,i||(i=H2()),s=K??e.vehicleId,c=[...e.paint],r=.82,f=.245,p=performance.now(),it("showroom").hidden=!1,document.body.classList.add("inGarage"),it("hud").inert=!0,A=!at&&e.helmet!==!1,B=at||!!e.climb,y=!1,I=0,G=0,V=1,Pt(j),at&&P(5)}function Ie(j){if(it("showroom").hidden)return;j&&((S||y)&&(e.helmet=A,e.climb=B),S||(ms(e,s),e.paint=c),e.save(e,S?"crew":"vehicle"));for(let at=0;at<Je.length;at++)o(at,!1)?.paint.color.setHex(jr(at,e.paint[at]));it("showroom").hidden=!0,document.body.classList.remove("inGarage"),it("hud").inert=!1,i.turntable.clear(),t.setViewport(0,0,innerWidth,innerHeight),l=null;let K=y&&!S?B?"등강복":A?"현장 헬멧":"무전 이어셋":"";for(let at of v)at?.torso.removeFromParent();m=null,a(j,S,K)}function ie(j){if(S){V=(V+j+5)%5,gt();return}s=(s+j+Je.length)%Je.length,Mt()}it("carPrev").onclick=()=>ie(-1),it("carNext").onclick=()=>ie(1),it("carChoose").onclick=()=>Ie(!0),it("carBack").onclick=()=>Ie(!1);function dt(j){it("poseHold").getAttribute("aria-pressed")!=="true"&&u.control("KeyP");let K=j===0?0:L(Math.sin(x*1.28)+j,-1,1);x=Math.asin(K)/1.28}h.onpointerdown=j=>{j.target.closest("button")||l||j.button!==0||(h.setPointerCapture(j.pointerId),d.active&&d.aim(j),l={id:j.pointerId,x:j.clientX,y:j.clientY})},h.onpointermove=j=>{if(!l||j.pointerId!==l.id)return;if(d.active)return d.aim(j);if(!S&&w===6){j.clientX!==l.x&&dt((j.clientX-l.x)*3.4/h.clientWidth),f=L(f+(j.clientY-l.y)*.002,-.02,.38),l.x=j.clientX,l.y=j.clientY;return}r+=(j.clientX-l.x)*.009;let K=!S&&w===3;f=L(f+(j.clientY-l.y)*.0045,S||K?-.375:.045,S?.565:1.07),K&&(r=L(r,-1.33,1.33)),l.x=j.clientX,l.y=j.clientY,p=performance.now()+3100},h.onlostpointercapture=h.onpointercancel=h.onpointerup=j=>{j.pointerId===l?.id&&(l=null)};function Qt(j){if(!u.control(j)&&!(d.active&&d.key(j))){if(!S&&w===6&&["KeyA","KeyD","KeyS"].includes(j))return dt(j==="KeyS"?0:j==="KeyA"?-.18:.18);(j==="ArrowLeft"||j==="KeyA")&&ie(-1),(j==="ArrowRight"||j==="KeyD")&&ie(1),(j==="Escape"||j==="KeyG")&&Ie(!1),j==="KeyH"&&Pt(!S),j==="Enter"&&Ie(!0)}}function Kt(j,K,at){if(!i||it("showroom").hidden||u.reviewing)return;K=u.tick(K),!l&&at&&j-p>2e3&&!S&&!w&&(r+=K*.118);let ft=h.getBoundingClientRect(),kt=ft.width/ft.height,{camera:H,turntable:Ht,shadow:Re}=i;H.aspect=kt;let ke=!S&&w===5;i.scene.userData.occupant=ke;let Qo=!S&&w===6;if(!Qo&&!S&&g&&g(!1,0,B),ke&&!m&&(m=Ls(Ht.children[0],s,n(),B,v)),!S&&m&&m(ke,K,A,at),S){let Ot=[3.67,1.589,.884,1.143,1.204][V],ce=[I===4?.975:.5,.405,.184,.152,.074][V],He=[I===3?1.35:1.19,.48,.208,.147,.061][V],B0=I===3?1.052:.877;if(!V&&ft.height<480){let u0=Math.min(.29,65/ft.height),Be=.072,L0=I===3?2.24:1.86;He=Math.max(He,L0/(2*(1-u0-Be))),B0=L0*.5+Math.max(He,ce/kt)*(Be-u0)}H.fov=2*Math.atan(Math.max(He,ce/kt)/Ot)*180/Math.PI,D+=K;let h0=null;if(I===3){let u0=D,Be=(u0%2.12-.618)*60,L0=Math.floor(u0/2.12)%2?1:-1;h0={jump:Be<0||Be>_s?null:{...Ns(Be),lead:L0}}}if(S&&(z.root.position.x=0),I===4){let u0=D,Be=(u0%1.337-.318)*60,L0=Math.floor(u0/1.337)%2?1:-1;h0={dodge:Be>0&&Be<Ts?zs(Be,L0):null};let qr=L((Be-4)/22,0,1);z.root.position.x=(qr*qr*(3-2*qr)-.5)*.56*L0}let _e=G===3?fr(D):null,Oo=d.active?d.tick(K):null;Oo&&(h0={fixation:Oo}),_e&&(vt(_e),h0={...h0,voice:_e}),z.update(K,[0,2.35,6.35,5.33,0][I],0,A,_e?.expression??(Oo?-Oo.interest*.24:[0,-1,1][G]),_e?.gaze??Oo?.look??[0,.45,-.36][G],_e?.jaw??0,0,h0),Ht.rotation.y=r,V>=2?(T.set(0,V===4?-.003:-.012,V===4?-.081:V===3?-.023:-.016),z.head.localToWorld(T)):V===1?(T.set(0,.397,-.024),z.body.localToWorld(T)):T.set(0,B0,0),H.position.copy(T),H.position.z+=Ot*Math.cos(f),H.position.y+=Ot*Math.sin(f),H.lookAt(T)}else if(ke)k.set(Bs(s),s===1?1.235:s===2?1.012:1.044,.017).applyAxisAngle(C,r),H.position.copy(k),H.position.z+=2.43*Math.cos(f),H.position.y+=2.43*Math.sin(f),H.fov=Math.atan(Math.max(.31,.398/kt)/2.43)*360/Math.PI,H.lookAt(k);else if(Qo){g??(g=i1(Ht.children[0],s,b)),x+=K;let Ot=at||l||it("poseHold").getAttribute("aria-pressed")==="true"?-1.204*Math.sin(x*1.28):0,ce=g(!0,Ot,B),He=.494;k.copy(ce);let B0=L((480-ft.height)/234,0,1);k.y+=.029-.021*B0,H.position.copy(k),H.position.y+=He*Math.sin(f),H.position.z+=He*Math.cos(f),H.lookAt(k),H.fov=Math.atan(Math.max(.234+.051*B0,.274/kt)/He)*360/Math.PI}else if(w===3)H.fov=L(Math.atan(1.228/kt)*360/Math.PI,62,94),H.position.set(-.071,s===1?1.368:s===2?1.121:1.17,.303),H.rotation.set(-f,-r,0,"YXZ");else if(w){let Ot=Ko[s],ce=w===2,He=w===1,B0=ce?.636:1.19,h0=ce?.798:1.768,_e=ce?1.86:5.491;k.set(ce?-Ot.frontTrack:0,ce?Ot.radius+.056:s===1?.834:.646,ce?Ot.front:He?-1.131:1.212).applyAxisAngle(C,r),H.position.copy(k),H.position.z+=_e*Math.cos(f),H.position.y+=_e*Math.sin(f),H.fov=Math.atan(Math.max(B0,h0/kt)/_e)*360/Math.PI,H.lookAt(k)}else{let Ot=Math.min(7.15,4.42/Math.max(.001,Math.sin(f)));H.fov=Math.max(31,2*Math.atan((Je[s].length*.5+.84)/(kt*Ot))*180/Math.PI,2*Math.atan((1.57+Math.sin(f)*1.36)/Ot)*180/Math.PI),H.position.set(0,.78+Math.sin(f)*Ot,Math.cos(f)*Ot),H.lookAt(0,s===1?.88:.74,0)}let ro=S&&(V>=1||B);if(i.shell.visible=!ro,i.sweep.visible=ro,i.shadow.visible=!ro||S&&V===0,ro){let Ot=V===0?5.6:4,ce=Math.tan(Math.PI*H.fov/360)*Ot;i.sweep.quaternion.copy(H.quaternion),i.sweep.position.copy(H.position).addScaledVector(H.getWorldDirection(new E),Ot),i.sweep.scale.set(ce*Math.max(1,kt)*1.001,ce*1.001,1)}let[Cn,ds,Uc]=i.lamps;Cn.position.set(...S?[4.6,6.7,6.92]:[6,12,3]),Cn.intensity=S?2.06:2.43,ds.position.set(...S?[-5,3,-3]:[-8,6,-4]),ds.intensity=S?2.55:2.03,Uc.intensity=S?2.07:1.24,H.updateProjectionMatrix(),Ht.rotation.y=!S&&(w===3||Qo)?0:r,Re.rotation.set(-Math.PI/2,0,r,"YXZ"),t.setViewport(0,innerHeight-ft.bottom,ft.width,ft.height),t.info.reset(),t.render(i.scene,H),u.capture(t,i,ft,S?"Haesol":["Haetae-GT","Moa-R","Seolho-S"][s])}return{enter:se,command:Qt,draw:Kt,previewWheel(){P(6)},previewCharacter(j){S&&(A=!1,lt(j==="ascent"),j==="gear"&&(I=1),j==="motion"&&(I=3,D=.914,u.control("KeyL"),u.control("KeyL")),j==="radio"&&(G=3),j==="gaze"&&(G=4),V=j==="eyes"?4:j==="gaze"||j==="haesol"||j==="motion"||j==="radio"?3:0,B||(r=Math.PI+(j==="gear"?.667:.193),f=.013),G===4&&(r=Math.PI,f=0),gt())},get display(){return i?.turntable.children[0]},get inspecting(){return S?z:null},get open(){return!it("showroom").hidden}}}var vr=3.39,Ba=6.98,Xt=9.6,S0=2226,$0=2441,yr=2486,re={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},Ye=t=>t==="station"?"shuttle":"station",X0=(t,e)=>({x:ut(t)-e,z:t,lane:-e}),A0=t=>ut(t.z)-t.x<Xt?"station":"shuttle",p1=t=>t&&t.index<3,wr=t=>t.echo.truck.z-t.z,Ke=t=>-t.truck.lane;function h1(t){let{index:e,perfect:o,retries:n,faults:a}=t.echo;e>0&&(t.echoSave={version:1,index:e,perfect:o,retries:n,faults:a,z:t.echo.z,elapsed:t.time,collisions:t.mission.collisions}),t.save(t)}function u1(t,e=!1){let o=t.echo,n=Ft[o.index],a=o.z??n?.start??1942;t.place(a,n?-5.76:-9.6,Math.PI+be(a));let i=a+83;Object.assign(o,{phase:n?"seek":"route",truck:{...X0(i,Xt),v:12,a:Math.PI+be(i)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:a,lean:null,tracking:0,cached:0}),t.charge=n?26:80,t.moving=!1,v1(o),e&&t.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function d1(t,e=null){let o=As(e);t.newRun(),t.stage=7,t.echo={...o||Ss(),continued:!!o},t.time=t.echo.elapsed,t.mission.collisions=t.echo.collisions,u1(t)}function J0(t,e,o=1.85){t.message=e,t.flash=o}function br(t,e="저장한 신호부터 다시 출발합니다"){let o=t.echo;o.retries++,o.attempted=!0,u1(t,!0),J0(o,e,2.5),h1(t)}function m1(t){let e=t.echo;return w0(e)||e.phase==="done"?null:e.phase==="home"?X0(yr,re[e.both?Ye(e.primary):e.primary].lane):e.phase==="bonus"?X0($0,re[Ye(e.primary)].lane):e.phase==="route"?X0(S0,re[A0(t)].lane):e.phase==="return"?X0(t.z+47,e.returnLane):e.phase==="pass"?X0(e.truck.z+11,Xt+3.84*Ft[e.index].side):X0(e.truck.z-21,Ke(e))}function x1(t){let e=t.echo;return w0(e)?"건너뛰기":e.phase==="ready"?"접속":e.phase==="pass"?"추월 중":e.phase==="return"?"재탐색":e.phase==="seek"?"수신 중":"전력 전송"}function La(t){let e=t.echo;if(w0(e))return g1(t);if(e.phase==="seek"&&e.hold>.66){e.buffer=.55;return}if(e.phase!=="ready"){e.phase==="seek"&&J0(e,"발신차 뒤 12~51m에서 신호 수신",1.5);return}e.phase="pass",e.turnTime=1/0,e.readTime=0,e.passed=0,e.buffer=0,e.wrong=0,t.effect("pickup")}function N2(t){let e=t.echo,o=L(68+e.perfect*7+(e.both?11:0)-Math.min(18,e.faults*3+e.retries*6)-Math.min(12,t.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function g1(t){let e=t.echo;e.phase="done",t.place(wo,_n,Math.PI+be(wo)),e.rating=N2(t),t.stage=4,t.s[3]=0,t.boostTime=0,t.radio=null,t.heat=0,t.echoSave=null,t.reward(12,!0),t.reward(e.primary==="station"?13:14,!0),e.both&&t.reward(15,!0),e.perfect===3&&!e.retries&&!t.mission.collisions&&!e.faults&&t.reward(16,!0),!e.continued&&!e.retries&&(t.echoBest=Math.min(t.time,t.echoBest||1/0)),t.echoScore=Math.max(t.echoScore||0,e.rating.total),t.completed=!0,t.save(t),t.effect("finish")}function W2(t){let e=t.echo,o=e.readTime<=4.65&&!e.attempted&&e.openTime<2.6&&e.turnTime<1.02;e.z=Math.floor((t.z-9)/5)*5,e.index++,o&&e.perfect++,e.attempted=!1,e.phase=e.index===3?"route":"return",e.returnLane=Xt+3.84*Ft[e.index-1].side,e.age=0,e.tracking=e.cached=0,e.hold=e.readTime=e.openTime=0,t.effect("pickup"),Xo(t,e.index===3?65:21),J0(e,(o?"정밀 복사":"기록 복구")+"  ·  "+e.index+" / 3"),e.index===3?t.say("haesol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):t.say(...Ft[e.index].line,6),h1(t)}function Ia(t,e){let o=t.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=ut(t.z)-t.x<Xt?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,J0(o,e,2.3),t.effect("miss")}function F2(t,e){let o=ut(t.z)-t.x;if(e.phase==="route")t.z>=S0&&(e.primary=A0(t),e.phase=e.perfect>=2?"bonus":"home",t.effect("pickup"),J0(e,re[e.primary].name+" 전력 연결"),e.phase==="bonus"?t.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):t.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(e.phase==="bonus"&&t.z>=$0)e.both=Math.abs(o-re[Ye(e.primary)].lane)<=2.33,e.phase="home",e.both&&(J0(e,"두 회선 모두 복구"),t.effect("pickup"));else if(e.phase==="home"&&t.z>=yr){let n=L(t.s[3],21,61);e.phase="parking",e.arrival={z0:t.z,speed:n,lane:t.x-ut(t.z),elapsed:0,duration:2*(wo-t.z)/n},t.radio=null,t.boostTime=0,t.heat=0,t.hit=0}}function b1(t){let e=t.echo,o=e.arrival;if(o.elapsed+=tt,t.sim.run(0,0,!0,!1,t.x-ut(t.z)),e.phase==="parking"){let n=L(o.elapsed/o.duration,0,1),a=1-(1-n)*(1-n),i=o.z0+(wo-o.z0)*a,s=y1(a),c=o.lane+(_n-o.lane)*s,r=(_n-o.lane)*6*a*(1-a)/(wo-o.z0);t.s.set([ut(i)+c,i,Math.PI+be(i)-Math.atan(r),o.speed*(1-n),0]),n>=1&&(e.phase="call",o.elapsed=0,t.effect("door"))}else o.elapsed>Ba?g1(t):o.elapsed>vr&&!o.replied&&(o.replied=!0,t.effect("radio"))}function v1(t){let e=Ft[t.index];if(t.lean=null,!e||!t.index)return;let o=Math.max(t.truck.z+26,e.open-286),n=e.open-17;n-o>131&&(t.lean={a:o,b:n,sign:t.index===1?1:-1})}function y1(t){return t=L(t,0,1),t*t*(3-2*t)}function kn(t,e=t.truck.z){let o=t.lean;if(!o||e<=o.a||e>=o.b)return Xt;let n=Math.min((o.b-o.a)*.355,62);return Xt+o.sign*3.84*y1(Math.min(e-o.a,o.b-e)/n)}function U2(t,e,o,n){let a=e.truck,i=a.z-t.z,s=ut(t.z)-t.x-Ke(e),c=e.phase==="return",r=c?Math.max(o.speed+8,t.s[3]+15):o.speed;!c&&i>91&&(r=Math.max(4,o.speed-(i-91)*.34)),c&&i>20&&(r=Math.max(o.speed,t.s[3]+(37-i)*.56)),c&&i<0&&Math.abs(s)<2.36&&(r=Math.min(r,Math.max(0,t.s[3]-(i+10)*1.6))),a.v+=L(r-a.v,-17*n,(c?13:6)*n);let f=a.x,l=a.z,p=a.a;a.z+=a.v*n,a.lane=-kn(e),a.x=ut(a.z)+a.lane;let u=(ut(a.z+.2)-kn(e,a.z+.2)-ut(a.z-.2)+kn(e,a.z-.2))/.4;a.a=Math.PI-Math.atan(u);let h=Math.hypot(a.z-l,a.x-f);a.travel=(a.travel||0)+h,a.steer=h>.012?L(Math.atan(3.469*Vt(p,a.a)/h),-.48,.48):0,s=ut(t.z)-t.x+a.lane;let d=a.z-t.z,m=Math.abs(s);if(m<2.16&&Math.abs(d)<5.36){if(m>1.63||Math.abs(d)<4.88){let g=Math.sign(s)||1;t.s[0]=ut(t.z)+a.lane-g*2.18,t.lane=Ws(a.lane-g*3.84),e.contact||Ur(t,4.1)}else if(d<0)a.z=t.z-5.39,a.v=Math.min(a.v,Math.max(0,t.s[3]-.6)),a.x=ut(a.z)+a.lane;else{t.s[1]=a.z-5.39;let g=t.s[3];t.s[3]=Math.min(t.s[3],a.v-.5),e.contact||Ur(t,g-a.v)}e.contact=.45}e.contact=Math.max(0,(e.contact||0)-n)}function w1(t,e){let o=t.echo;if(o.cruise=!1,!p1(o))return e;let n=o.truck,a=n.z-t.z,i=Math.abs(ut(t.z)-t.x-Xt);if(!t.steeringAssist||e.brake||e.gas<0||Math.abs(Vt(t.a,Math.PI+be(t.z)))>.42)return e;let s=o.phase==="ready"||o.phase==="seek",c=a>0&&a<83,r=s&&c?n.v+(a-28)*.51:o.phase==="pass"&&i<2.12?n.v+Math.max(0,(a-11)*.66):o.phase==="return"?Ft[o.index].speed+4:1/0;return t.s[3]>r&&t.s[3]>1?(t.s[3]=Math.max(1,r,t.s[3]-24*tt),o.cruise=!0,t.boostTime=0,{...e,gas:0,boost:!1}):e}function M1(t){let e=t.echo;if(!t.moving)return;if(e.flash=Math.max(0,e.flash-tt),e.age+=tt,e.age<=tt&&e.index===0&&!e.retries&&t.say(...Ft[0].line,6),e.age<=tt&&e.continued&&e.index>0&&!e.began&&t.say(...Ft[e.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),e.began=!0,Math.abs(ut(t.z)-t.x)>18||t.z<e.origin-138?e.off+=tt:e.off=0,e.off>5.5)return br(t,"발신 구역 이탈  ·  저장 지점에서 출발");if(!p1(e)){e.age>5.15&&e.phase==="route"&&!e.warned&&(e.warned=!0,t.say("control",e.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),F2(t,e);return}let o=Ft[e.index];U2(t,e,o,tt);let n=wr(t),a=ut(t.z)-t.x-Xt;if(t.z>o.deadline||e.truck.z>o.deadline+68||n>189)return br(t,"신호 이탈  ·  이번 기록부터 다시");let i=Math.abs(a+Xt-Ke(e))<1.86&&n>=12&&n<=51&&t.s[3]>6&&Math.abs(Vt(t.a,Math.PI+be(t.z)))<.38;if(e.phase==="return"){n>29&&(e.phase="seek",e.age=0,v1(e));return}if(e.phase==="pass")return e.readTime+=tt,a*o.side>1.04&&e.turnTime===1/0&&(e.turnTime=e.readTime),a*o.side>2.1&&a*o.side<5.65&&Math.abs(n)<7&&(e.passed+=tt),n<-6.3?e.passed>.21&&a*o.side>1.86?W2(t):Ia(t,"반대쪽을 지났어요  ·  다시 수신"):e.readTime>7.5||n>85?Ia(t,"시간 초과  ·  다시 수신"):void 0;if(n<1)return Ia(t,"신호를 받기 전에 앞질렀어요");if(e.buffer=Math.max(0,e.buffer-tt),t.z<o.open){e.lean&&Math.abs(Xt-Ke(e))>3.2&&i&&(e.tracking+=tt,e.tracking>=1.325&&!e.cached&&(e.cached=.86,Xo(t,14),t.effect("pickup"),J0(e,"밀착 수신  ·  다음 접속 단축")));return}e.cached>0&&(e.hold=e.cached,e.cached=0),i?e.hold=Math.min(1,e.hold+tt/(1.05+.19*e.index)):e.hold=Math.max(0,e.hold-tt*.78),e.hold===1?(e.openTime+=tt,e.phase!=="ready"&&(t.effect("checkpoint"),e.phase="ready"),e.buffer>0&&La(t)):e.hold<.63&&(e.phase="seek")}var qa={dual:[["윤별","언니, 전광판에 버스가 한 대만 떠. 저거 진짜지?"],["윤해솔","응, 우리 차야. 이번엔 나도 같이 타고 갈게."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["윤해솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["윤별","우리 막차 왔어! 이제 승강기만 남았지?"],["윤해솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},E2=Object.fromEntries(Object.entries(qa).map(([t,e])=>[t,pn(e[1][1],Ba-vr-.16)])),ja=t=>t.both?"dual":t.primary;function k1(t){if(!t.arrival.replied)return null;let e=hn(E2[ja(t)],t.arrival.elapsed-vr);return e.drive?e:null}var Da=t=>document.getElementById(t),T1=(t,e,o)=>{let n=L((t-e)/(o-e),0,1);return n*n*(3-2*n)},Ga=Math.max(.048,Fs(We.x,We.z));function Q2(t){let e=t.echo,o=!!t.grove?.film,n=o||t.stage===7&&w0(e);if(document.body.classList.toggle("last-call",n),Da("callStrip").hidden=!n,!n)return;let a=o?[t.radio?.who==="byeol"?"윤별  ·  02:19":"윤해솔  ·  02:19",t.radio?.line||""]:e.phase==="parking"?["삼성역 1번 출구",e.both?"두 회선 모두 복구":e.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:qa[ja(e)][e.arrival.replied?1:0];for(let[i,s]of["callWho","callWords"].entries())Da(s).textContent!==a[i]&&(Da(s).textContent=a[i])}function O2(t,e,o){let n=e.echo,a=n.arrival.elapsed,{ease:i,end:s,active:c,pitch:r,yaw:f,lean:l}=Xi(a),p=n.both?.98:n.primary==="shuttle"?.42:.6,u=.65-.98*i+.54*s;t.root.visible=!0,t.root.position.set(We.x,Ga,We.z),t.root.rotation.y=-Math.PI-.24,t.update(o,0,0,e.helmet!==!1,(-.45+(p+.45)*i)*(1-.36*s),u,0,0,{voice:k1(n)});let{body:h,head:d,sides:m}=t;h.rotation.set(.012*Math.sin(a*2.65),-.212+.251*i,-.016),d.rotation.set(r,f,l),t.listen(e.helmet!==!1,c),m[0].elbow.rotation.x=.255+.172*c}function Y2(t,e,o){let n=e.echo,a=n.arrival,i=t.aspect,s=i<.99;if(n.phase==="parking"){let h=o?T1(a.elapsed/a.duration,.01,.97):.5,d=s?1.36:1;t.position.set(e.x+(2.52+2.84*h)*d,2.41+h*1.84,e.z-(6.2+1.87*h)*d),t.lookAt(e.x,.91+h*1.82,e.z+1.16+h*4.09),t.fov=s?63:51;return}let c=a.elapsed,r=o?T1(c,0,6.42):.5,f=1.59-.416*r,l=.772-.413*r;t.position.set(We.x-f*Math.sin(l),1.673+Ga+.052*(1-r),We.z+f*Math.cos(l));let p=We.x+(s?.018:.173)*(1-.57*r);t.lookAt(p,1.429+Ga+.12*r,We.z-.044);let u=(.475-.179*r)*(s?1.52:1);t.fov=360/Math.PI*Math.atan(u/f)}var At={x:137,z:2462,finish:269},Ge=[-1,0,1,null,0,-1,null,0,1,null].map((t,e)=>({x:At.x+14+12*e,z:At.z+yo*t,lane:t,jump:t===null})),Va=7.06;function Ra(t){t.newRun(),t.stage=8,t.walk=!0,t.car={x:At.finish+7,z:At.z+2.7,a:Math.PI/2},t.s.set([At.x,At.z,Math.PI/2,0,0]),t.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},t.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function z1(t){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[t.phase]||"복귀"}function S1(t){t.paper.phase="run",t.moving=!0,t.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function A1(t){let e=t.paper;if(e.phase==="ready")return S1(t);if(e.phase==="run"&&(e.queued=10),e.phase==="miss")return Ra(t);if(e.phase==="sent")return P1(t);if(e.phase==="choice"){if(!e.choice){t.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}e.phase="sent",e.elapsed=0,t.say("haesol",e.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),t.effect("pickup")}}function P1(t){let e=t.paper;e.phase="done",t.paperReplies|=e.choice<0?1:2,t.paperBest=Math.max(t.paperBest,e.score),t.reward(17,!0),e.hits===Ge.length&&t.time<23&&t.reward(18,!0),t.paperReplies===3&&t.reward(19,!0),t.radio=null,t.effect("finish"),t.stage=4,t.completed=!0,t.resetCamera=!0}function C1(t,e){let o=t.paper,n=Math.sign(e.turn||e.dodge||0),a=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&e.gas>0&&S1(t),o.phase==="choice"&&a&&(o.choice=n),o.phase!=="run")return{};a&&(o.target=L(o.target+n,-1,1));let i=Ge[o.index],s=e.gas<0,c=i?.x-t.x,r=!!(e.boost||e.brake);r&&!o.held&&(o.queued=10),o.held=r;let f=s?3.86:6.35,l=Math.max(3.86,t.s[3])*.5;o.queued>0&&i?.jump&&c>l&&c<=Va+.26&&(o.queued=60);let p=!1,u=0;if(!t.jump&&!t.dodge){if(o.queued>0)(!i?.jump||c<=l||c>Va+.26)&&(p=!0,o.queued=0);else if(t.physicsTime>=t.nextDodge){let h=At.z+o.target*yo-t.z;Math.abs(h)>.9&&(u=Math.sign(h))}}return o.queued>0&&o.queued--,{gas:f/6.35,brake:!0,guided:!0,dodge:u,boost:p}}function I1(t){let e=t.paper;if(e.blink>0&&(e.blink-=tt),e.phase==="sent"){let n=e.elapsed;e.elapsed+=tt,n<3.15&&e.elapsed>=3.15&&t.say("byeol",e.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),e.elapsed>6.94&&P1(t);return}if(e.phase!=="run")return;t.time+=tt;let o=Ge[e.index];if(o&&t.x>=o.x){let n=Math.abs(t.z-o.z),a=t.jump?.height||0,i=o.jump?a>=.105:n<=.81,s=i&&(o.jump?a>.37:n<.18);i?(e.mask|=1<<e.index,e.hits++,e.chain++,e.combo=Math.max(e.combo,e.chain),s&&e.precision++,e.message=e.chain>1?"연속 "+e.chain+"개":o.jump?"도약 성공":"조각 회수",t.effect("pickup")):(e.chain=0,e.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",t.effect("miss")),e.blink=.74,e.index++,e.index===4&&t.say("haesol","이거, 네가 접은 파란 비행기잖아.",2.6),e.index===7&&t.say("byeol",e.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}t.x<At.finish||(e.queued=0,e.blink=0,e.phase=e.hits>=7?"choice":"miss",e.score=e.hits*70+e.precision*15+e.combo*10+Math.max(0,50-Math.round(Math.max(0,t.time-21)*4)),t.s[3]=0,e.phase==="choice"?t.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):t.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function B1(t){let e=t.paper,o="04  /  별의 답장";return e.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:e.phase==="run"?[o+"　"+e.hits+" / 10",e.hits>=7?"편지가 열렸습니다":"조각 "+(7-e.hits)+"개 더 모으기",t.time.toFixed(1)+"초    ·    최장 연속 "+e.combo+"개"]:e.phase==="choice"?[o,"별에게 보낼 답장",e.choice<0?"집에 가자":e.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:e.phase==="miss"?[o,"편지에 조각 "+(7-e.hits)+"개가 모자라요","회수 "+e.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",e.hits+" / 10    ·    "+e.score+"점"]}function L1(t,e){let o=t.paper,n=s=>({code:"KeyE",msg:e?s:"E　"+s});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let a=Ge[o.index];if(!a)return null;if(a.jump){if(t.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let s=a.x-t.x<=Va;return{code:s?e?"KeyE":"ShiftLeft":void 0,msg:s?e?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:s}}let i=a.lane-o.target;return i?{code:i<0?"KeyA":"KeyD",msg:(i<0?"← 왼쪽":"오른쪽 →")+(Math.abs(i)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function K2(){let t=new nt,e=[],o=[];function n(a,i,s,c){e.push(...a,...i,...s);for(let r=0;r<3;r++)o.push(...c)}for(let a of[-1,1]){let i=[.72,.043,0],s=[-.46,-.164,0],c=[-.43,.033,a*.12],r=[-.571,.144,a*.609],f=[-.26,.147,a*.458],l=[-.59,.208,a*.59];n(i,s,c,[.08,.35,.69]),n(i,c,r,a<0?[.92,1,1]:[.53,.93,1]),n(f,r,l,[.115,.61,.84]),n(i,[-.45,.035,a*.154],[-.44,.051,a*.204],[.21,.61,.82]),n(i,[.1,.057,a*.109],[.145,.078,a*.239],[.25,.88,1])}return t.setAttribute("position",new F(e,3)),t.setAttribute("color",new F(o,3)),t}function Z2(){let t={state:{value:new le},path:{value:new le}},e=new Lt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:Fn,fragmentShader:`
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
    }`}),o=new U(new pt(139,5.59),e);return o.rotation.x=-Math.PI/2,o.position.set(At.x+65,.047,At.z),o}function X2(t){let e=new Z,o=new Le(K2(),new ot({vertexColors:!0,side:Y}),34),n=new Le(new q0(.874,.028,5,34),new ot,12),a=new Le(new ge,new ot,26),i=Z2(),s=new co,c=new Tt(7796479),r=new Tt(16761420),f=new Tt(12253695),l=new Tt(7641276),p=[o,n,a];for(let h of p)h.frustumCulled=!1;e.add(...p,i),t.add(e);function u(h,d,m,g,x,b,v,y,w=0,M=0,k=0){let T=h.count++;s.position.set(m,g,x),s.scale.set(b,v,y),s.rotation.set(w,M,k,"YXZ"),s.updateMatrix(),h.setMatrixAt(T,s.matrix),h.setColorAt(T,d)}return(h,d,m)=>{if(e.visible=h.stage===8,!e.visible)return;let g=h.paper,x=Ge[g.index],b=i.material.uniforms;m||(d=0),b.state.value.set((x?.x||At.x)-At.x,d,+!!x,+!!x?.jump),b.path.value.set((x?.lane||0)*yo,h.x,0,0),i.visible=g.phase!=="sent"&&g.phase!=="choice";for(let v of p)v.count=0;for(let v=g.index;v<Math.min(g.index+3,Ge.length);v++){let y=Ge[v],w=v===g.index,M=w?1:.67,k=1.15+.1*Math.sin(2.66*d+v);if(y.jump){for(let T of[-1,1])u(a,r,y.x,.47,At.z+T*2.68,.085,.94,.085),u(a,f,y.x,.925,At.z+T*2.68,.134,.08,.134);u(a,r,y.x,.185,At.z,.039,.032,5.34);for(let T of[-1,0,1])u(o,w?r:l,y.x,1.45+.11*Math.sin(3*d+T),At.z+T*yo,.62,.62,.62,.123*T,2.44,.153)}else u(n,w?c:l,y.x,1.118,y.z,M,M,M,0,Math.PI/2),u(o,w?f:l,y.x,k,y.z,M*.91,M*.91,M*.91,.33*Math.cos(d*2.224),2.19+.27*Math.sin(1.84*d),.18)}if(g.blink>0&&m&&g.mask&1<<g.index-1){let v=.74-g.blink,y=Ge[g.index-1];for(let w=0;w<14;w++){let M=w*2.39,k=(1-v/.74)*(.08+.035*(w%3)),T=y.x+v*(h.s[3]*.91+Math.cos(M)*2.6),C=.96+v*(2.74+Math.sin(M*1.57)*1.86)-4.905*v*v,P=(y.jump?h.z:y.z)+Math.sin(M)*(.49+v*2.72);u(o,w%3===1?r:f,T,Math.max(.06,C),P,k,k,k,v*6.15+M,v*4.5+M,M)}}if(g.phase==="run"||g.phase==="ready"){for(let v of[-1,1])u(a,c,At.finish,1.7,At.z+v*2.74,.092,3.4,.092);u(a,f,At.finish,3.38,At.z,.093,.084,5.56)}else if(g.phase!=="miss"){let v=g.phase==="sent"?g.elapsed:0;for(let y=0;y<g.hits;y++){let w=y*.876+d*.349,M=Math.max(0,v-y*.092),k=Math.sin(w)*(1.7+.15*y)-M*3.39,T=.52*Math.cos(w*1.84)+M*1.59,C=Math.cos(w)*(1.8+.104*y)+g.choice*M*.72,P=y===0?.664:.315;u(o,y%3===0?r:f,h.x+k,2.7+T,h.z+C,P,P,P,.21*Math.sin(w),M>0?Math.PI+.11*g.choice:w+Math.PI*.5,-.214)}}for(let v of p)v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0,v.instanceColor.needsUpdate=!0)}}function J2(t,e,o,n){let a=e.paper;if(a.phase==="choice"||a.phase==="sent"||a.phase==="miss"){let c=n?L(a.elapsed*.184,0,1):0,r=o?4.35:3.515;t.position.set(e.x+r,1.47+c*.61,e.z+r*(.55-.32*c)),t.lookAt(e.x-1.5*c,1.462+1.92*c,e.z+.275*c*a.choice);return}let i=n?(e.jump?.height||0)*.34:0,s=e.z-At.z;t.position.set(e.x-(o?6.16:4.94),3.19+i,At.z+s*.485),t.lookAt(e.x+3.54,1.01+i,At.z+s*.206)}var P0=7041416,_o=11846367,ee=1119270,$2=1250596,q1=1586256,Ho=7355076,Mr=12024319,j1=13945831,Ha=5765887;function Na(t,e){let o=[];function n(a,i,s,c,r,f,l,p=0,u=0,h=0,d){let m=d||new ge;m.scale(r,f,l),m.rotateX(p),m.rotateY(u),m.rotateZ(h),m.translate(i,s,c);let g=m,x=new Tt(a),b=g.attributes.position.count,v=new Float32Array(b*3);for(let y=0;y<b;y++)x.toArray(v,y*3);g.setAttribute("color",new jt(v,3)),o.push(g)}return n.round=(a,i,s,c,r,f,l,p=.062)=>n(a,i,s,c,1,1,1,0,0,0,qs(r,f,l,p)),n.finish=()=>{let a=js(o),i=new U(a,e);t.add(i);for(let s of o)s.dispose();return o.length=0,i},n}function _a(t,e,o,n,a,i,s,c=0){let r=new U(new pt(a,i),new ot({map:s}));r.position.set(e,o,n),r.rotation.y=c,t.add(r)}function D1(t=!1){return _t(768,256,(e,o,n)=>{e.fillStyle="#100e26",e.fillRect(0,0,o,n);let a=" Pretendard, sans-serif";e.fillStyle="#ab91ff",e.fillRect(10,14,748,9),e.fillRect(10,234,748,9),e.font="900 150px"+a,e.fillText("07",34,175),e.fillStyle="#f4efff",e.font="900 82px"+a,e.fillText(t?"전력 이송":"심야선",255,125,445),e.font="700 41px"+a,e.fillStyle="#83eaff",e.fillText("B A T T E R Y   /   219",263,198,470)})}function tf(t){let e=new Z,o=Na(e,t),n=(a,i,s,c)=>o(c,a,0,0,1,1,1,0,0,Math.PI/2,new Jt(s,s,i,32));n(0,.312,.427,$2),n(.158,.012,.338,3224392),n(.166,.025,.293,_o),n(.18,.01,.23,ee),n(.196,.025,.139,P0),n(.215,.015,.076,Mr);for(let a=0;a<8;a++){let i=a*Math.PI/4;o(_o,.188,.205*Math.cos(i),.205*Math.sin(i),.03,.164,.064,i),o(ee,.223,.104*Math.cos(i),.104*Math.sin(i),.014,.034,.031,i)}return o.finish(),e}function G1(t){let e=new Z;t.add(e);let o=new Gn({vertexColors:!0,metalness:.3,roughness:.49}),n=new ot({vertexColors:!0}),a=Na(e,o),i=Na(e,n);a(ee,0,.49,0,1.86,.29,5.25),a.round(Ho,0,.948,-1.74,2.095,.836,1.99,.145),a.round(P0,0,.546,-2.669,2.12,.268,.216),a(ee,0,.885,-2.74,1.48,.215,.038),a.round(q1,0,1.667,-1.547,1.991,.968,1.493),a(q1,0,1.67,-2.36,1.897,.956,.082,.391),a(ee,0,1.244,-2.582,1.928,.109,.108,.391),a.round(Ho,0,2.18,-1.473,2.088,.18,1.613,.077),a.round(j1,0,2.299,-1.11,1.26,.136,.675),i(Ha,0,2.31,-1.462,1.156,.05,.024);for(let m=-3;m<=3;m++)a(P0,m*.16,.86,-2.766,.022,.123,.042);a.round(ee,0,.872,1,2.148,.26,3.464),a.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),a.round(Ho,0,2.332,.995,2.154,.19,3.414),a(ee,0,2.43,1,1.81,.05,2.83),i(Mr,0,2.349,2.718,1.903,.061,.018);for(let m=0;m<13;m++){let g=-.315+m*.219;a(P0,0,2.465,g,1.617,.052,.036)}for(let m of[-1,1]){a(Ho,m*1.004,1.683,-.879,.085,1,.188),a(Ho,m*.96,1.707,-2.345,.085,.961,.101,.391),a(Ho,m*1.011,1.242,-1.558,.089,.094,1.662),a(ee,m*1.049,1.149,-1.225,.04,.065,.22),a(ee,m*1.09,1.63,-2.012,.22,.062,.063),a.round(ee,m*1.201,1.65,-2.01,.094,.32,.155,.039),a(_o,m*1.198,1.665,-1.936,.08,.235,.016),i(13236223,m*.795,1.039,-2.716,.36,.142,.062),i(Ha,m*.53,1.061,-2.748,.25,.053,.027),a(P0,m*1.058,.501,-.037,.086,.207,2.128);for(let g=0;g<4;g++){let x=-.277+g*.825;a.round(4600184,m*1.049,1.618,x,.099,1.037,.746,.036),a(ee,m*1.111,1.62,x,.042,.842,.607);for(let b=0;b<4;b++)a(8744620,m*1.129,1.339+b*.18,x,.049,.118,.482),i(b===3?Mr:Ha,m*1.154,1.335+b*.18,x-.018,.008,.044,.395);a(P0,m*1.124,1.624,x+.336,.099,1.206,.069)}a(j1,m*1.083,2.26,.993,.065,.083,3.416),a(ee,m*.886,1.636,2.667,.26,1.156,.072),i(16724303,m*.895,1.708,2.718,.096,.912,.045),a(P0,m*.694,1.577,2.7,.061,1.17,.07);for(let g=0;g<3;g++)a(_o,m*.714,1.125+g*.464,2.744,.102,.075,.033);for(let g=0;g<6;g++)i(16731509,m*(.48+g*.087),.801,2.757,.062,.097,.044);for(let g of[-1.755,1.714])for(let x=0;x<9;x++){let b=-.445+1.135*(x/8);a(ee,m*1.008,.43+.497*Math.cos(b),g+.51*Math.sin(b),.221,.085,.092,b)}}a.round(ee,0,.577,2.718,2.16,.252,.181),a(_o,0,.541,2.815,1.975,.074,.021),a(ee,0,1.485,2.687,1.257,1.012,.068);for(let m=0;m<4;m++)a(P0,0,1.14+m*.095,2.727,1.065,.031,.024);for(let m=0;m<8;m++)a(m%2===0?15777355:1446948,-.826+m*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let m of[-1,1])a(ee,m*.853,2.492,2.36,.138,.127,.141),a(_o,m*.853,2.723,2.36,.034,.418,.034),i(Mr,m*.853,2.926,2.36,.054,.066,.054);a.finish(),i.finish();let s=D1(!0);for(let m of[-1,1])_a(e,m*1.166,1.623,.554,1.113,.371,s,m*Math.PI*.5);_a(e,0,1.772,2.749,1.186,.396,D1());let c=_t(512,128,(m,g,x)=>{m.fillStyle="#e6f2fa",m.fillRect(0,0,g,x),m.fillStyle="#14172b",m.font="900 94px Pretendard,sans-serif",m.textAlign="center",m.fillText("서울 07 0219",256,97,493)});_a(e,0,.761,2.821,.628,.157,c);let r=[],f=tf(o);for(let m of[-1,1])for(let g of[-1.755,1.714]){let x=new Z,b=f.clone();x.rotation.y=m===1?0:Math.PI,x.position.set(m*.942,.434,g),x.add(b),r.push({w:b,sign:m,wrapper:x,front:g<0}),e.add(x)}let l=new Bn({map:ko(),color:12545535,opacity:.7,blending:Dn,depthWrite:!1}),p=new Ln(l);p.scale.set(4,2.05,1),p.position.set(0,2.37,2.79),e.add(p);let u=new U(new pt(4.55,9.45),new ot({map:ko(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.072,e.add(u);let h=new ot({color:7666943}),d=new U(new ge(1.158,.097,.078),h);return d.position.set(0,2.166,2.738),e.add(d),{root:e,update(m,g,x,b){e.position.set(m.x,0,m.z),e.rotation.y=-m.a;for(let{w:v,sign:y,wrapper:w,front:M}of r)v.rotation.x=-y*(m.travel??m.z)/.425,M&&(w.rotation.y=(y===1?0:Math.PI)-(m.steer||0));h.color.set(x==="ready"?14352214:x==="pass"?16764508:6878719),l.color.copy(h.color),l.opacity=b?.58+Math.sin(g*8)*.27:.62,d.scale.x=.87+(b?.13*Math.sin(g*4):0)}}}var Wa=6352383,V1=15249919,ef=16761686,H1=13303634,Ua=new pt;function Fa(t,e,o,n,a,i,s){let c=new U(Ua,new ot({map:e,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return c.rotation.x=-Math.PI/2,c.position.set(n,.088,a),c.scale.set(i,s,1),t.add(c),c}function Tn(t,e,o,n,a,i,s,c){let r=new U(new ge(i,s,c),e);return r.position.set(o,n,a),t.add(r),r}function of(){return _t(256,1024,(t,e,o)=>{let n=t.createLinearGradient(0,0,0,o);for(let[a,i]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(a,"rgba(255,255,255,"+i+")");t.fillStyle=n,t.fillRect(0,0,e,o);for(let a=0;a<10;a++){let i=a*102+35;t.fillStyle="#ffffffec",t.fillRect(3,i-32,9,86),t.fillRect(244,i-32,9,86),t.strokeStyle="#ffffffaf",t.lineWidth=10,t.beginPath(),t.moveTo(59,i+35),t.lineTo(128,i-12),t.lineTo(197,i+35),t.stroke()}})}function R1(t,e,o,n){let a=re[o],i=o==="station"?Wa:ef,s=new Z;s.position.set(ut(e)-a.lane,0,e),s.rotation.y=-Math.PI-be(e),t.add(s);let c=new Gn({color:2434115,metalness:.4,roughness:.36}),r=new ot({color:i}),f=Fa(s,n,i,0,7.6,3.43,16.7);for(let h of[-1,1])Tn(s,c,1.82*h,2.25,0,.168,4.53,.181),Tn(s,r,1.82*h,2.25,.099,.096,4.34,.033),Tn(s,r,1.37*h,3.51,.123,.8,.077,.043);Tn(s,c,0,4.26,0,3.81,1.34,.19),Tn(s,r,0,.12,0,3.712,.032,.27);let l=_t(768,256,(h,d,m)=>{h.fillStyle="#131731",h.fillRect(0,0,d,m),h.fillStyle=o==="station"?"#5aecff":"#ffc951",h.fillRect(0,0,d,14),h.fillRect(0,m-14,d,14),h.font="800 48px Pretendard, sans-serif",h.textAlign="center",h.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),h.font="900 126px Pretendard, sans-serif",h.fillStyle="#fff",h.fillText(a.name,384,207)}),p=new U(Ua,new ot({map:l}));p.scale.set(3.67,1.23,1),p.position.set(0,4.26,.119),s.add(p);let u=new Ln(new Bn({map:ko(),color:i,transparent:!0,opacity:.69,depthWrite:!1,blending:Dn}));return u.position.set(0,3.54,.31),u.scale.set(7,1.3,1),s.add(u),{group:s,show(h,d){s.visible=h,f.material.opacity=d?.89:.36,u.visible=d,r.color.set(i).multiplyScalar(d?1:.43)}}}function nf(t){let e=new Z;t.add(e);let o=_t(256,192,(a,i,s)=>{a.fillStyle="#18223b",a.beginPath(),a.roundRect(5,5,246,182,24),a.fill(),a.strokeStyle="#fff",a.lineWidth=7,a.stroke(),a.lineWidth=22,a.lineJoin="round";for(let c of[40,118])a.beginPath(),a.moveTo(c,36),a.lineTo(c+69,96),a.lineTo(c,156),a.stroke()}),n=new U(Ua,new ot({color:H1,map:o,transparent:!0,depthWrite:!1,side:Y}));return e.add(n),n.position.set(0,2.984,1.81),(a,i,s)=>{e.visible=i,i&&(n.scale.set(a*1.6,1.2,1),n.position.x=a*(.78+s*.112))}}function rf(t){let e=new Z;t.add(e);let o=G1(e),n=nf(o.root),a=of(),i=Fa(e,a,Wa,0,0,3.34,39.2);i.rotation.order="YXZ";let s=Fa(e,ko(),V1,0,0,6.71,7.32),c={};for(let f of Object.keys(re))c[f]=[R1(e,S0,f,a),R1(e,$0,f,a)];let r;return(f,l,p,u)=>{let h=f.echo;if(e.visible=f.stage===7,!e.visible)return;let d=h.index<3,m=h.truck,g=h.phase==="return";if(o.root.visible=d,i.visible=d&&!g,s.visible=d,d){o.update(u||m,l,h.phase,p);let x=h.phase==="pass",b=Ft[h.index].side,v=x?H1:h.phase==="ready"?15925106:h.cached?V1:Wa,y=p?Math.sin(6*l):.43;n(b,x,y);let w=m.z-(x?9:31.6),M=x?Xt+3.84*b:Ke(h);i.position.set(ut(w)-M,.086,w),i.rotation.y=-Math.PI-be(w),i.scale.y=x?36:39.2,i.material.color.set(v),i.material.opacity=.69+.105*y,s.position.set(m.x,.091,m.z-2.2),s.material.color.set(v),s.material.opacity=.8+.17*y}r=h.primary??A0(f);for(let x of Object.keys(re))c[x][0].show(!d&&Math.abs(f.z-S0)<405&&f.z<S0+13,x===r),c[x][1].show(h.perfect>=2&&!!h.primary&&x===Ye(h.primary)&&f.z<$0+13,!0)}}var C0=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z),Tr=(t,e)=>{t.place(e.z,e.x-ut(e.z),e.a),t.s[0]=e.x},af=t=>t.leg?"219번 정류장":"달빛 사진관";var to=t=>t>0?"우회전":"좌회전";function Ea(t){t.newRun(),t.stage=6,t.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...Vr,a:.04,v:0,pose:"sit"},next:$t[0].required[0]};let e=t.rescue;t.charge=60,Tr(t,$t[0].points[0]),t.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function sf(t,e){let o=t.rescue,n=$t[o.leg].sample(e);Tr(t,n),o.u=e,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=$t[o.leg].required[o.index]}function zr(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion=5.4;return}if(t.mission.recoveryCount++,ye(e)){let o=$t[e.leg].required[e.index-1];sf(t,o?o.exit+1.1:0)}else{let o=e.phase==="heel";e.leg=0,e.phase=o?"heel":"trail",e.trail=o?-1:0,e.dog.pose="sit",e.dog.v=0,e.footAssist=!0,e.hide=0,e.breadcrumbs=[],Tr(t,$t[0].end),o?(_1(t),e.dog.x=t.x-1,e.dog.z=t.z+.5):Object.assign(e.dog,Vr)}}function _1(t){let e=t.rescue,o=t.a;t.car={x:t.x,z:t.z,a:o},t.walk=!0;let n=t.x-Math.cos(o)*1.75,a=t.z-Math.sin(o)*1.75;vo(n,a,.42)&&(n=t.x+Math.cos(o)*1.75,a=t.z+Math.sin(o)*1.75),t.s.set([n,a,C0({x:n,z:a},Te[0]),0,0]),t.resetCamera=!0,Fr(t),t.effect("door")}function kr(t,e,o,n){let a=Math.min(n,Math.hypot(e-t.x,o-t.z)/tt),i=Math.atan2(e-t.x,t.z-o);t.a+=L(Vt(t.a,i),-tt*10,tt*10);let s=t.x+Math.sin(i)*a*tt,c=t.z-Math.cos(i)*a*tt,r=t.x,f=t.z;vo(s,c,.205)?vo(s,t.z,.205)?vo(t.x,c,.205)||(t.z=c):t.x=s:(t.x=s,t.z=c),t.v=Math.hypot(t.x-r,t.z-f)/tt}function N1(t,e){let o=Math.ceil(zt(t,e)/.157);for(let n=1;n<o;n++){let a=n/o;if(vo(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a,.21))return!1}return!0}function cf(t,e){let o=t.at(-1);if(o&&zt(o,e)<.33)return;let n={x:e.x,z:e.z};if(t.length>1){let a=t.at(-2);if(zt(a,e)<4.6&&N1(a,n)){t[t.length-1]=n;return}}t.push(n)}function W1(t){let e=t.rescue,o=e.dog;if(e.phase==="reunion"){e.reunion=5.4;return}if(ye(e)){t.speed<6&&e.manual?(zr(t),t.notify("안내 경로로 돌아왔습니다")):t.notify(e.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!t.walk){_1(t),t.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(e.phase==="trail"&&zt(t,o)<2.9){if(e.hide>0){t.notify("잠시 멈춰서 보리를 안심시키세요");return}e.phase="comfort",e.hand=0,t.s[3]=0,t.s[2]=C0(t,o),t.say("haesol","보리야, 나 해솔이야. 이렇게 손부터, 기억나?",3.5),t.resetCamera=!0,t.effect("open");return}if(e.phase==="comfort")return;if(e.phase==="heel"){if(zt(t,t.car)<4.8&&zt(o,t.car)<6.2){t.s.set([t.car.x,t.car.z,t.car.a,0,0]),t.car=null,t.walk=!1,Fr(t),e.phase="inbound",e.leg=1,e.carried=!0,e.index=0,e.u=0,e.manual=!1,e.lastTap=0,e.holding=0,e.next=$t[1].required[0],e.locked=!1,e.entered=!1,e.offTime=0,t.effect("door"),t.resetCamera=!0,t.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),t.signal("buddy"),t.rememberRescue();return}o.pose="stand",e.called=!0,e.usedCall=!0,t.say("haesol","보리야, 이리 와. 같이 가자.",2.5),t.effect("radio")}let n=Sr(t);n&&(e.footAssist=!0,t.s[2]=C0(t,n),t.resetCamera=!0)}function Sr(t){let e=t.rescue;if(e.phase==="reunion")return null;if(ye(e)){let o=$t[e.leg];return o.required[e.index]||o.end}return e.phase==="heel"?t.car?e.trail>=0?Te[e.trail]:t.car:t:t.walk?e.trail<Te.length-1?Te[e.trail]:e.dog:Te[0]}function No(t){let e=t.rescue;return e.phase==="reunion"?"건너뛰기":ye(e)?e.manual?"길 복귀":"안내":t.walk?e.phase==="heel"?zt(t,t.car)<4.8&&zt(e.dog,t.car)<6.2?"같이 탑승":"보리 부르기":e.phase==="comfort"?"기다리기":zt(t,e.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function lf(t,e){let o=t.rescue,n=Sr(t);return!t.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((e.turn||e.gas<0)&&(o.footAssist=!1),e.gas>0&&o.footAssist&&(t.s[2]+=L(Vt(t.a,C0(t,n)),-tt*4.5,tt*4.5),n===t.car&&zt(t,t.car)<3.33||n===o.dog&&zt(t,o.dog)<1.88)?{...e,gas:0}:e)}function ff(t){let e=t.rescue,o=e.dog;if(!t.walk)return;let n=zt(o,t);if(o.v=0,e.phase==="trail")e.trail<Te.length-1&&zt(t,Te[e.trail])<1.48&&(e.trail++,e.trail===2&&t.say("haesol","보리야? 나 여기 있어. 집에 가자.")),e.hide=Math.max(0,e.hide-tt),n<8.6&&t.speed>19&&!e.spooked&&(e.spooked=!0,e.startles++,e.hide=2.4,t.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||t.speed<4&&e.hide<=0)&&(e.spooked=!1),e.hide>0?(o.pose="stand",kr(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=Vt(o.a,C0(o,t))*tt*5.6)),n<2.4&&!e.prompted&&(t.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),e.prompted=!0);else if(e.phase==="comfort")e.hand+=tt,o.a+=Vt(o.a,C0(o,t))*tt*7,o.pose=e.hand<.65?"sit":"stand",e.hand>.7&&n>1.146&&kr(o,t.x,t.z,1.25),e.hand>2.45&&(e.phase="heel",e.buddy=!0,e.trail=2,e.footAssist=!0,e.breadcrumbs=[{x:t.x,z:t.z}],t.s[2]=C0(t,Te[2]),t.resetCamera=!0,t.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),t.reward(8),t.rememberRescue());else if(e.phase==="heel"){e.trail>=0&&zt(t,Te[e.trail])<1.23&&e.trail--;let a=e.breadcrumbs;if(cf(a,t),n>6.85&&!e.called&&!e.waited&&(e.waited=!0,t.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(e.waited=!1,e.called=!1),n>1.03&&(!e.waited||e.called)){for(o.pose="stand";a.length>1&&zt(o,a[0])<.58&&(zt(o,a[0])<.055||N1(o,a[1]));)a.shift();let i=a[0]||t;kr(o,i.x,i.z,e.called?6.25:L(n*2.4,2,4.88))}else o.pose="sit",o.a+=Vt(o.a,C0(o,t))*tt*4.3;e.waited&&e.called&&n>3&&zt(o,a[0]||o)>.7&&o.v<.1&&e.returns++}}function F1(t,e){let o=t.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!ye(o))return lf(t,e);let n=$t[o.leg],a=n.required[o.index],i=n.nearest(t,o.u),s=a?a.enter-o.u:1/0,c=e.gas||0,r=e.turn||0,f=zt(t,i),l=r!==0&&o.lastTap!==r;if(r?o.holding+=tt:o.holding=0,o.lastTap=r,pf(t,e,o)&&(o.manual=!0),(o.manual||!t.steeringAssist)&&(f<1.65&&!r&&t.steeringAssist&&c>=0&&Math.abs(Vt(t.a,i.a))<.34&&(o.manual=!1),o.manual||!t.steeringAssist))return e;l&&a&&!o.locked&&s<=55?r===a.direction?(o.locked=!0,o.precision=s>6&&s<31,t.effect("clear")):(o.error=!0,o.misses++,t.notify("반대쪽입니다  ·  "+to(a.direction)),t.effect("miss")):l&&s>55&&a&&t.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let p=t.s[3];e.brake&&a&&s<40&&s>=-1&&(o.braked=!0);let u=n.length-o.u,h=o.leg&&o.index===n.required.length,d=h?43:23;if(a){let w=o.locked?Math.max(4.25,Math.min(7.65,(a.exit-a.enter)*.53)):0;s>0?d=Math.min(d,Math.sqrt(w**2+19*Math.max(s-(o.locked?0:1.5),0))):d=Math.min(d,w),!o.locked&&s<2.25&&p<3&&!o.waited&&(o.waited=!0,o.stops++,t.notify(to(a.direction)+" 방향을 짧게 누르세요"))}u<94&&(d=Math.min(d,Math.sqrt(Math.max(0,u)*20)+.21)),(!h||u<95)&&(p>d&&(t.s[3]=d),t.boostTime=0);let m=n.sample(o.u+Math.max(0,t.s[3])*.112+.05),g=(i.x-t.x)*Math.cos(i.a)+(i.z-t.z)*Math.sin(i.a),x=L(g*.49,-.4,.4),b=Vt(t.a,m.a+x),v=Math.min(2.68,Math.max(0,t.s[3])*.52),y=L(b*10.2,-v,v);return t.s[2]+=y*tt,t.s[4]=0,t.lane=null,o.visualTurn=L(y/1.58,-1,1),o.leg&&e.boost&&h&&t.charge>=40&&u>112&&!o.rough&&(o.rough=!0,t.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:d<.5?0:c,brake:e.brake||d<.5,turn:0,guided:!0,boost:!!e.boost&&h&&u>112}}function pf(t,e,o){return t.steeringAssist?!o.manual&&(o.holding>.55||e.gas<0)?(o.overrides++,t.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function U1(t){let e=t.rescue;if(e.phase==="reunion"){e.reunion+=tt;let s=e.dog;zt(s,ve)>1.05?kr(s,ve.x,ve.z,Math.min(4.6,e.reunion*4.55)):(s.v=0,s.pose="sit",e.greeted||(t.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),e.greeted=!0)),e.reunion>5.35&&(e.phase="done",t.stage=4,t.completed=!0,t.radio=null,t.rescueSave=null,e.rank=e.precise===7&&!e.startles&&!e.rough&&!e.usedCall&&!t.mission.collisions&&!t.mission.recoveryCount?"S":e.precise>=4&&!e.rough?"A":e.precise>=1?"B":"C",t.rescueBest=Math.min(t.rescueBest||1/0,t.time),t.reward(9,!0),e.precise===7&&!t.mission.recoveryCount&&t.reward(10,!0),!e.startles&&!e.usedCall&&!e.rough&&!t.mission.recoveryCount&&t.reward(11,!0),t.effect("finish"));return}if(!ye(e)){ff(t);return}let o=$t[e.leg],n=o.required[e.index],a=o.nearest(t,e.u);if(zt(t,a)>6.5){e.offTime+=tt,e.offTime>3.4&&(t.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),e.offTime=-6);return}if(e.u=a.u,e.offTime=0,n&&e.u>=n.enter&&!e.entered&&(e.entrySpeed=t.speed,e.entered=!0),n&&e.u>n.exit+.55){e.index++;let s=e.braked&&e.entrySpeed<31,c=(e.precision&&e.locked||s||e.manual&&e.entrySpeed<32)&&!e.waited&&!e.error;e.safe++,c&&e.precise++,e.error=!1,e.lastStop=e.u,e.locked=!1,e.braked=!1,e.entered=!1,e.precision=!1,e.waited=!1,Xo(t,c?12:6),t.signal(c?"perfect":"corner",n),e.next=o.required[e.index],t.rememberRescue(),e.leg?(e.index===1&&t.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),e.index===3&&t.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(e.index===1&&t.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),e.index===3&&t.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),e.index===4&&t.say("haesol","노란 간판이 보여. 여기부터는 걸어갈게."))}zt(t,o.end)<2.1&&e.index===o.required.length&&(e.leg?(t.s[3]=0,t.boostTime=0,e.phase="reunion",e.reunion=0,e.next=null,e.carried=!1,Object.assign(e.dog,{x:t.x+1.7,z:t.z-.28,a:.2,pose:"stand",v:0}),t.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),t.effect("door")):(e.u=o.length,Tr(t,o.end),e.phase="trail",e.trail=0,e.footAssist=!0,e.next=null,e.waited=!1,t.signal("paw"),t.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),t.rememberRescue()))}function E1(t){let e=t.rescue;if(e.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(ye(e)){let n=$t[e.leg].required[e.index],a=n?.from||$t[e.leg].nodes.at(-2)[2];if(e.offTime>1.4||e.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+a,e.leg?"보리와 정류장으로":"사진관 앞에 정차",e.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let i=n.enter-e.u,s=e.locked?to(n.direction)+" 준비 완료":i<=55?to(n.direction)+"  ·  "+n.name:af(e)+"으로",c=e.manual?"직접 조향":e.locked?"가속을 유지하세요":i<=55?i>6&&i<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(i)+"m 앞 "+to(n.direction);return["마지막 승객  ·  "+a,s,c]}let o="마지막 승객  ·  달빛 사진관";return t.walk?e.phase==="trail"?[o,e.hide>0?"보리가 놀랐어요":zt(t,e.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",e.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:e.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,e.waited&&!e.called?"보리 이름 부르기":No(t)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+zt(t,e.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function Q1(t){let e=t.rescue;return!e||e.phase==="done"?null:{version:1,phase:e.phase,leg:e.leg,index:e.index,time:t.time,charge:t.charge,precise:e.precise,recovery:t.mission.recoveryCount,collisions:t.mission.collisions,stops:e.stops,startles:e.startles,usedCall:e.usedCall,rough:!!e.rough,misses:e.misses,overrides:e.overrides}}function O1(t,e){if(e?.version!==1||!["outbound","trail","heel","inbound"].includes(e.phase)||(e.phase==="inbound"?1:0)!==e.leg||!Number.isInteger(e.index)||e.index<0||e.index>$t[e.leg].required.length||!Number.isFinite(e.time)||e.time<0||e.time>86400)return!1;Ea(t);let o=t.rescue,n=a=>Number.isFinite(a)?L(Math.floor(a),0,1e4):0;return o.leg=e.leg,o.index=e.index,o.phase=e.phase,o.safe=e.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(e.precise)),o.stops=n(e.stops),o.startles=n(e.startles),o.usedCall=!!e.usedCall,o.rough=!!e.rough,o.misses=n(e.misses),o.overrides=n(e.overrides),o.buddy=!!(e.leg||e.phase==="heel"),t.time=e.time,t.charge=L(n(e.charge),0,100),t.mission.collisions=n(e.collisions),t.mission.recoveryCount=n(e.recovery),t.moving=!0,zr(t),t.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var Wo=13462564,Y1=10110236,f0=16771014,K1=16774111,Ar=2298395;function Z1(t){let e=_t(96,96,n=>{let a=n.createRadialGradient(48,48,7,48,48,48);a.addColorStop(0,"#000412cc"),a.addColorStop(1,"#00041200"),n.fillStyle=a,n.fillRect(0,0,96,96)}),o=new U(new pt(t,t),new ot({map:e,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function Et(t,e=0,o=0,n=0){let a=new Z;return a.position.set(e,o,n),t.add(a),a}function hf(){let t=new Z,e=Et(t,0,.878),o=Et(e),n=Et(o,0,.703,-.035),a=3821676,i=3612970,s=16759586,c=15116163,r=1910850,f=[],l=[];for(let x of[-1,1]){let b=Et(e,x*.095),v=Et(b,0,-.413),y=Et(v,0,-.39);mt(b,[0,.04,0],[0,-.41,0],.104,r),_(v,0,0,0,.099,.104,.103,r),mt(v,[0,0,0],[0,-.361,0],.086,r),q(y,0,.022,-.052,.177,.135,.311,i,.046),q(y,0,-.048,-.052,.182,.044,.327,1445401,.015),q(y,0,.075,-.069,.156,.039,.085,7558472,.013);for(let w of[b,v,y])et(w);f.push({thigh:b,knee:v,foot:y,s:x})}rt(o,new Jt(.198,.274,.669,18),Nt(a),0,.173).scale.z=.705,_(o,0,.469,0,.245,.146,.163,a);for(let x=0;x<4;x++)_(o,-.04,.323-x*.138,-.166,.017,.017,.018,14600336);for(let x of[-1,1])mt(o,[.135*x,.11,-.164],[.202*x,.037,-.118],.018,r);_(n,0,.001,-.007,.157,.19,.16,c),_(n,0,.056,.057,.169,.167,.165,i),_(n,0,.023,.179,.114,.124,.135,i),_(n,-.046,.109,-.085,.137,.059,.086,i).rotation.z=.32,_(n,.097,.093,-.066,.083,.053,.086,i).rotation.z=-.7,_(n,0,-.021,-.162,.017,.021,.014,15441025);for(let x of[-1,1]){let b=Et(n,x*.058,.011,-.157);l.push(b),_(b,0,0,0,.017,.023,.011,Ar),_(b,-.004,.008,-.009,.005,.005,.004,16777201),_(n,x*.059,.049,-.146,.032,.008,.009,i).rotation.z=-x*.146,_(n,x*.092,-.029,-.135,.03,.013,.008,15371383),_(n,x*.143,.038,-.017,.042,.103,.088,i),_(n,x*.153,-.028,.014,.032,.046,.027,c),_(n,x*.166,-.054,.013,.011,.014,.011,s),mt(n,[0,-.076,-.158],[x*.043,-.059,-.15],.0054,10570321),et(b)}_(o,0,.552,-.03,.213,.076,.184,s),mt(o,[0,.522,-.159],[.106,.198,-.201],.049,s);for(let x=-1;x<=1;x++)mt(o,[.098+.025*x,.23,-.198],[.109+.026*x,.13,-.206],.009,16763962);let p=Et(o,.203,.469),u=Et(p,0,-.29);_(p,0,0,0,.103,.112,.109,a),mt(p,[0,0,0],[0,-.29,0],.085,a),_(u,0,0,0,.083,.091,.088,a),mt(u,[0,.005,0],[0,-.237,0],.074,a),mt(u,[0,-.176,0],[0,-.224,0],.079,2108486),_(u,0,-.278,0,.052,.084,.076,c),_(u,-.038,-.266,-.031,.037,.043,.037,c);for(let x=-1;x<=2;x++)_(u,0,-.341,x*.026-.014,.031,.065,.014,c);mt(o,[-.204,.483,0],[-.269,.256,-.027],.081,a),mt(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,a),_(o,-.263,.331,-.253,.067,.085,.062,c);let h=Et(o,-.263,.331,-.253);mt(h,[0,-.17,0],[0,1.105,0],.013,i),_(h,0,-.162,0,.022,.053,.023,12683313);let d=Et(h,0,.739,0),m=[s,16766788].map(x=>new ht({color:x,side:Y}));for(let x=0;x<10;x++){let b=[];for(let w=0;w<4;w++){let M=w*.242,k=.315-w*w*.035;for(let T=0;T<=4;T++){let C=(x+T/4)*Math.PI/5;b.push(Math.cos(C)*M,k+Math.sin(T*Math.PI*.25)*.015*w,Math.sin(C)*M)}}let v=new nt;v.setAttribute("position",new F(b,3));let y=[];for(let w=0;w<3;w++)for(let M=0;M<4;M++){let k=w*5+M;y.push(k,k+1,k+5,k+1,k+6,k+5)}v.setIndex(y),v.computeVertexNormals(),rt(d,v,m[x%2]),mt(d,[0,.303,0],b.slice(45,48),.006,4336934)}let g=Z1(1.44);g.position.y=.015,t.add(g);for(let x of[d,h,o,p,u,n])et(x);return t.userData.greet=(x,b,v)=>{let y=Math.hypot(x.x-ve.x,x.z-ve.z),w=L((4.4-y)/3.36,0,1),M=w*w*(3-2*w);t.rotation.y=-Math.atan2(x.x-ve.x,ve.z-x.z),e.position.y=.875-.372*M,o.rotation.x=-.075-.48*M+.013*Math.sin(b*3),n.rotation.x=-.15-.15*M+.056*Math.sin(b*4.1),n.rotation.z=.106*M;for(let k of l)k.scale.y=Math.max(.09,Math.min(1,Math.abs(b%2.4-.67)*11.2));p.rotation.x=.21+1.163*M+.068*M*Math.sin(v*7.6),p.rotation.z=.166-.451*M,u.rotation.x=.791-.448*M+.09*M*Math.sin(v*7.6),h.rotation.x=-o.rotation.x+.086,h.rotation.z=.092+.126*M+.029*Math.sin(v*1.79);for(let{thigh:k,knee:T,foot:C,s:P}of f){let S=P*.344*M+.048*P,z=e.position.y-.075,A=Math.acos(L((z*z+S*S-.413**2-.39**2)/(2*.413*.39),-1,1));k.rotation.x=Math.atan2(-S,z)+Math.atan2(.39*Math.sin(A),.413+.39*Math.cos(A)),T.rotation.x=-A,C.rotation.x=A-k.rotation.x}},t.position.set(ve.x,.175,ve.z),t.rotation.y=-ve.a,t}function X1(t){let e=Et(t),o=Et(e,0,.333,.02),n=Et(o,0,0,-.153);_(o,0,0,.034,.155,.176,.32,Wo),_(o,0,-.068,.025,.146,.12,.276,f0),_(n,0,-.017,-.019,.168,.193,.17,f0),_(o,0,.089,.026,.152,.119,.266,Y1);let a=Et(n,0,.236,-.116);_(a,0,0,0,.204,.194,.197,Wo),_(a,0,.067,-.087,.039,.13,.111,f0),_(a,0,-.054,-.087,.195,.126,.139,K1),_(a,0,-.073,-.208,.106,.061,.087,f0),_(a,0,-.037,-.274,.056,.035,.036,Ar),_(a,-.012,-.018,-.304,.014,.005,.004,16774900),_(a,0,-.112,-.206,.071,.045,.044,Ar);let i=_(a,0,-.146,-.222,.035,.038,.015,14906759);i.userData.keep=!0;let s=[];for(let m of[-1,1]){_(a,m*.077,.006,-.183,.032,.037,.024,Ar),_(a,m*.077-.007,.019,-.206,.009,.009,.006,16777215),_(a,m*.085,.064,-.175,.041,.019,.012,f0).rotation.z=m*.2;let g=Et(a,m*.121,.102,.023);g.rotation.z=-m*.29,rt(g,new Gr(.106,.225,12),Nt(Y1),0,.061).scale.z=.67,rt(g,new Gr(.065,.172,12),Nt(15835800),0,.051,-.027).scale.z=.64,s.push(g),et(g)}let c=rt(n,new q0(.149,.025,9,28),Nt(16755712),0,.108,-.057);c.rotation.x=1.71;let r=rt(n,new Jt(.04,.04,.014,16),Ct(16768571),0,.068,-.208);r.rotation.x=Math.PI/2,_(n,0,.062,-.218,.015,.013,.004,8999706);let f=Et(o,0,.04,.27);mt(f,[0,0,0],[0,.139,.126],.061,Wo),_(f,0,.129,.122,.067,.103,.088,Wo),_(f,0,.197,.082,.073,.084,.121,f0),_(f,0,.211,-.016,.069,.061,.084,f0);let l=[];for(let m of[-1,1])for(let g of[-1,1]){let x=g<0,b=Et(e,m*.105,.344,x?-.144:.208);_(b,0,-.07,0,.069,.12,.078,x?f0:Wo);let v=Et(b,0,-.143,0);mt(v,[0,0,0],[0,-.143,0],.046,x?f0:Wo),_(v,0,-.153,-.022,.059,.058,.082,K1),l.push({leg:b,ankle:v,sign:m*g,front:x}),et(b),et(v)}et(a),et(n),et(o),et(f);let p=Z1(1.13);p.scale.x=.74,p.position.y=.008,e.add(p);let u=hf();t.add(u);let h=0,d=1;return(m,g,x)=>{let b=m.stage===6?m.rescue:null,v=b?.dog;if(u.visible=!!b&&m.z<150&&Math.abs(m.x-ve.x)<100&&b.leg===1,u.visible&&u.userData.greet(b.carried?m:v,g,b.reunion||0),e.visible=!!v&&!b.carried&&(m.walk||b.phase==="reunion"||b.phase==="trail"),!e.visible)return;let y=Math.abs(v.x-ut(v.z)),w=b.phase==="reunion"?L((y-15.95)/.48,0,1):0;e.position.set(v.x,.038+.14*w,v.z),e.rotation.y=-v.a;let M=Math.min(1,v.v/3.5);d+=((v.pose==="sit"?1:0)-d)*(1-Math.exp(-x*6)),h+=x*v.v*3.24,o.rotation.x=-.36*d+.037*M*Math.cos(h),o.position.y=.351-.061*d+.015*Math.sin(g*4)+.042*M*Math.abs(Math.cos(h)),n.position.y=.128*d,a.rotation.x=.34*d+.096+.063*Math.sin(g*4.2),a.rotation.z=Math.sin(g*2.6)*.055+(b.phase==="comfort"?.31:0),a.rotation.y=.097*Math.sin(g*1.73),i.scale.y=.036+.007*Math.sin(g*9),f.rotation.y=Math.sin(g*(b.buddy?16:10))*(b.buddy?.84:.47),f.rotation.x=-.23*d+.17*Math.cos(g*8);for(let k=0;k<2;k++)s[k].rotation.x=.16*Math.sin(g*3+k)+(b.hide>0?.78:0);for(let{leg:k,ankle:T,sign:C,front:P}of l){let S=P?0:d;k.position.y=.348-S*.172+M*.025*Math.abs(Math.cos(h)),k.rotation.x=.66*C*Math.sin(h)*M+.93*S,T.rotation.x=-.41*Math.max(0,C*Math.cos(h))*M-.73*S}}}var zn=16766810,J1=8059647;function uf(){let t=new Z,e=3941177,o=Ct(16769712),n=2049627,a=16759875;function i(s,c,r,f,l,p,u,h,d="#ffc641",m="#24172c"){let g=new ot({map:Rs(s,c,d,m),side:Y});rt(t,new pt(p,u),g,r,f,l).rotation.y=h}q(t,267.36,2.33,305.33,11.89,4.64,.43,n),q(t,267.38,1.83,305.58,11.5,2.82,.069,e),q(t,267.4,1.74,305.65,11.28,2.58,.122,6247011),q(t,267.4,.163,305.76,11.62,.29,.66,8942985);for(let s=0;s<6;s++){let c=261.78+s*2.25;if(q(t,c,1.876,305.727,.127,3.04,.16,n),s<5){let r=_t(256,326,(f,l,p)=>{f.fillStyle="#fff0cb",f.fillRect(0,0,l,p),f.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][s],f.fillRect(12,12,l-24,p-81),f.fillStyle="#ffe7b5",f.beginPath(),f.arc(76+s*14,86,45,0,7),f.fill();for(let u=0;u<3;u++){f.fillStyle=["#784464","#34556b","#162f4a"][u],f.beginPath(),f.moveTo(12,258);for(let h=12;h<l-11;h++)f.lineTo(h,154+u*40+Math.sin(h*.035+s+u)*19);f.lineTo(l-12,258),f.fill()}f.font="bold 17px Arial",f.fillStyle="#3f4251",f.fillText("SEOUL    —    CUT  0"+(s+1),18,298)});rt(t,new pt(1.223,1.61),new ot({map:r}),c+1.12,1.84,305.793)}}q(t,267.45,3.81,305.714,11.63,1.21,.416,e),i("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),q(t,262.286,4.58,306.167,.263,1.26,1.245,e,.047),i("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),q(t,267.387,3.16,306.067,11.797,.141,.923,e);for(let s=0;s<44;s++){let c=261.663+s*.266;q(t,c,3.099,306.108,.267,.043,.91,s%2?15851971:a).rotation.x=.138,q(t,c,3.01,306.56,.267,.15,.054,s%2?15851971:a)}for(let s=0;s<4;s++)q(t,262.6+s*3.05,2.98,306.02,1.47,.07,.132,o),Wn(t,262.6+s*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[s,c]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let r=c%2<.6?.6:.42;rt(t,new Jt(.31,.233,r,10),new ht({color:10245699}),s,r/2,c);for(let f=0;f<8;f++){let l=f*2.4;_(t,s+Math.cos(l)*.19,r+.16,c+Math.sin(l)*.19,.142,.341,.115,[2249305,4494689,9149793][f%3]).rotation.z=Math.sin(l)*.82}}for(let s=0;s<8;s++){let c=313+s*3.42,r=4.601+Math.sin(s*.64)*.56;mt(t,[256.11,r,c],[263.33,r-.369,c+.7],.013,2629937);for(let f=0;f<4;f++){let l=257.6+f*1.413;_(t,l,r-.17-f*.074,c+.134+f*.144,.092,.139,.092,o),f===2&&Wn(t,l,r-.17-f*.074,c+.134+f*.144,.8,.75,16761180,.87)}}return q(t,261.064,.183,339.024,1.23,.286,.81,7426120,.025),q(t,261.132,.646,339.099,.9,.704,.718,11764056,.017),q(t,260.744,.651,339.015,.271,.711,.736,13809281),q(t,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),et(t),t}function df(){return _t(128,128,t=>{t.fillStyle="#ffd351";for(let[e,o,n,a,i]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])t.beginPath(),t.ellipse(e,o,n,a,i,0,Math.PI*2),t.fill()})}function mf(t){let e=X1(t),o=uf();t.add(o);let n=new Z,a=new Z,i=Ct(zn),s=Ct(16773819);for(let d of[-1,1])q(a,0,2.802+d*.49,0,.213,1.432,.183,i,.038).rotation.z=d*.805,q(a,-.838,2.802+d*.49,0,.127,1.432,.139,s,.037).rotation.z=d*.805;Wn(a,0,2.76,.11,3.4,3.35,zn,.42),n.add(a);let c=new ot({color:zn,transparent:!0,opacity:.85,depthWrite:!1,side:Y}),r=new Le(new ge(1,1,1),c,64);r.frustumCulled=!1,n.add(r);let f=new ot({map:df(),transparent:!0,depthWrite:!1}),l=new Le(new pt(.315,.34),f,40);l.frustumCulled=!1,n.add(l);let p=new co,u=[{x:265,z:310.453},...Te],h=0;for(let d=1;d<u.length;d++){let m=u[d-1],g=u[d],x=Math.ceil(Math.hypot(g.x-m.x,g.z-m.z)/1.059);for(let b=0;b<x;b++){let v=b/x;p.position.set(m.x+(g.x-m.x)*v+(b%2?.16:-.16),.082,m.z+(g.z-m.z)*v),p.rotation.set(-Math.PI/2,-Math.atan2(g.x-m.x,m.z-g.z)+.15*(d%3-1),0,"YXZ"),p.updateMatrix(),l.setMatrixAt(h++,p.matrix)}}return l.count=h,t.add(n),(d,m,g)=>{let x=d.stage===6?d.rescue:null;if(e(d,m,g),o.visible=Math.hypot(d.x-259,d.z-310)<145,n.visible=!!x,!x)return;let b=ye(x),v=x.next;if(l.visible=x.phase==="trail"||x.phase==="comfort",r.visible=b,a.visible=b&&!!v&&v.enter-x.u<101&&v.u>x.u,!b)return;let y=$t[x.leg];if(a.visible){let M=y.sample(v.enter);a.position.set(v.x,.142*Math.sin(m*3),v.z),a.rotation.y=-M.a+(v.direction<0?Math.PI:0),i.color.set(x.locked?J1:zn)}c.color.set(x.locked?J1:zn);let w=0;for(let M=Math.max(x.u+2,0)+m*2.46%3.6;M<Math.min(y.length,x.u+92);M+=3.6){let k=y.sample(M);p.position.set(k.x,.116,k.z),p.rotation.set(0,-k.a,0,"YXZ"),p.scale.set(.179,.026,1.852),p.updateMatrix(),r.setMatrixAt(w++,p.matrix)}r.count=w,r.instanceMatrix.needsUpdate=!0}}var xf=ze(0,0);function gf(t){t.save(),t.translate(...xf),t.rotate(-uo),t.lineJoin="round",t.lineCap="round",t.fillStyle="#638a79";for(let[e,o,n,a]of Ms)t.fillRect(e-n/2,o-a/2,n,a);t.fillStyle="#b4becb";for(let e of Rn)t.fillRect(e-.47,-4.08,.94,.94);t.fillStyle="#203d52",t.strokeStyle="#99bac8",t.lineWidth=.51,t.beginPath(),t.moveTo(-t0,0),t.lineTo(-n0,0),t.lineTo(-n0-v0*fe,v0),t.lineTo(n0-v0*fe,v0),t.lineTo(n0,0),t.lineTo(t0,0),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-t0,0),t.lineTo(t0,0),t.strokeStyle="#f9dc96",t.lineWidth=.81,t.stroke(),t.fillStyle="#c89876";for(let[e,o,n,a]of bo)t.fillRect(e-o*fe-n/2,o-a/2,n,a);t.fillStyle="#75a785";for(let[e,o]of go)for(let n of[-1,1])t.beginPath(),t.arc(n*e-o*fe,o,.71,0,Math.PI*2),t.fill();t.fillStyle="#00b4c8",t.strokeStyle="#9cffff",t.lineWidth=.42,t.beginPath(),t.arc(o0,e0,xo,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}function bf(t,e){if(e<1786||e>1864||t<-15||t>50)return null;let[o,n]=mo(t,e),a=Math.min(1,(34-Math.abs(o+Math.max(0,n)*fe))/20,(n+28)/16);return a<=0||n>v0?null:{zoom:1.45+5.45*a*a*(3-2*a),draw:gf}}function $1(t){let e=[],o=[],n=[],{sin:a,cos:i,PI:s}=Math;for(let[f,l]of go)for(let p of[-1,1]){let d=function(b,v,y,w,M){e.push(u+b,v,l+y),o.push(w[0]*M,w[1]*M,w[2]*M)},u=f*p,h=(u+32)*3.443+l*8.573,m=e.length/3,g=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let b=0;b<g.length;b++){let[v,y,w]=g[b];for(let M=0;M<22;M++){let k=s*M/11,T=m+b*22+M,C=m+b*22+(M+1)%22;d(y*i(k),v,y*a(k),[.54,.402,.248],w*(.567+.294*i(k+1.633)+.119*a(19*k))),b&&n.push(T-22,C-22,C,T-22,C,T)}}let x=.89+$(h)*.34;for(let b=0;b<31;b++){let v=b*2.3994+h,y=$(h+5*b),w=b%5/4,M=(.23+.485*w)*(.814+y*.39),k=x*(1.041-.426*w+.29*y),T=.516*w,C=[.026+y*.068,.089+.137*y,.045+y*.043],P=(.074+.079*$(31.6*b))*(1-.27*w),S=$(h+64.7*b)-.5;m=e.length/3;for(let z=0;z<=9;z++){let A=z/9,B=v+S*A*.64,I=Math.max(0,a((A-.22)*s/.78)),G=.58+k*(1-(1-A)**1.93)-T*A**3,D=.028+M*A**1.37,V=.006+P*I**.704;for(let R=-1;R<=1;R++){let W=V*R,N=G+(R===0?.21*V:W*S)+.104*V*i(3*A+v+R),Q=e.length/3;d(D*i(B)+W*a(B),N,D*a(B)-W*i(B),C,(.46+A*.75)*(1.23+R*.32+.125*a(v))),z&&R>-1&&n.push(Q-4,Q-3,Q,Q,Q-1,Q-4)}}}}let c=new nt;c.setAttribute("position",new F(e,3)),c.setAttribute("color",new F(o,3)),c.setIndex(n);let r=new U(c,new ot({vertexColors:!0,side:Y}));r.name="Mezzanine • planters",t.add(r)}var vf=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,yf=`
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
`;function tc(t,e){let o=[],n=[],a=[];function i(p,u,h,d){let m=n.length;for(let[g,x]of[[0,0],[1,0],[1,1],[0,1]]){for(let b=0;b<3;b++)o.push(p[b]+u[b]*g+h[b]*x);n.push(d)}a.push(m,m+1,m+2,m+2,m+3,m)}i([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),i([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let p of[-1,1])i([p*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),i([p*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),i([p*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let s=new nt;s.setAttribute("position",new F(o,3)),s.setAttribute("surface",new F(n,1)),s.setIndex(a);let[c,r]=ze(0,0),f=new Lt({uniforms:{night:y0,clockTime:e,axis:{value:new le(c,r,Math.sin(b0),Math.cos(b0))}},side:Y,vertexShader:vf,fragmentShader:Pe+yf+we}),l=new U(s,f);l.name="Mezzanine • roof lights and galleries",t.add(l)}function*wf(t){let e="#78e6dc",o="#ffcd86",n="#fbf2d5";t.fillStyle="#10242e",t.fillRect(0,0,1024,512);function a(r,f,l,p,u,h=2){t.lineWidth=h,t.strokeStyle=u,t.beginPath(),t.moveTo(r,f),t.lineTo(l,p),t.stroke()}function i(r,f,l,p,u=n,h=700){t.font=h+" "+p+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',t.textBaseline="middle",t.textAlign="center",t.fillStyle=u,t.fillText(r,f,l)}function s(r,f,l,p){t.fillStyle=p,t.beginPath(),t.arc(r,f,l,0,Math.PI*2),t.fill()}i("440",138,41,52,o,850),i("테헤란로",286,40,38),a(405,19,405,60,e),yield"street number",i("유 리 홀",547,41,48),i("GLASS    HALL",818,42,31,e,600),yield"entrance name";for(let r=0;r<2;r++){let f=r*512;a(f+18,92,f+494,92,o,4),i(r?"EAST":"WEST",f+103,147,46),i(r?"동관":"서관",f+232,147,39,e),a(f+314,127,f+314,167,"#82a2ac"),i(r?"02":"01",f+399,147,55,o)}yield"lift panels";let c=t.createLinearGradient(0,210,621,503);c.addColorStop(0,"#0a2230"),c.addColorStop(.67,"#165469"),c.addColorStop(1,"#287f86"),t.fillStyle=c,t.fillRect(0,204,640,308);for(let r=0;r<32;r++)t.beginPath(),t.moveTo(213,213+r*4),t.bezierCurveTo(392,360+r*4,441,246+r*7,632,215+r*4),t.strokeStyle="rgba(178,252,226,.33)",t.lineWidth=r%6===0?2:1,t.stroke();yield"waves",i("유리홀",131,288,62,n,800),i("MIDNIGHT     LINE",130,339,17,o),a(53,406,584,406,e,5),["역삼","선릉","삼성"].forEach((r,f)=>{let l=90+225*f;s(l,406,13,n),s(l,406,6,"#142a37"),i(r,l,451,29)}),s(414,406,15,o),s(414,406,8,"#142a37"),i("440",414,373,25,o);for(let r=0;r<2;r++){yield r?"east sign":"line diagram";let f=741+r*192;a(f-74,224,f+74,224,e,5),i(r?"1F":"440",f,280,r?79:73,o,800),i(r?"유리홀":"테헤란로",f,349,33,n),i(r?"GLASS HALL":"TEHERAN-RO",f,386,20,e),a(f-73,413,f+73,413,"#36535c");let l=r?-1:1;a(f-30,456,f+30,456,n,5);for(let p of[-1,1])a(f+10*l,456+p*20,f+30*l,456,n,5)}}function*ec(t,e,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*wf(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let a=new io(n);a.colorSpace=Ne,a.anisotropy=4,o.initTexture(a),yield"atlas";let i=new ot({map:a});function s(c,r){let f=[],l=[],p=[];function u(m,g,x,b,v,y,w,M,k,T=!1){let C=f.length/3;for(let[P,S]of[[0,0],[1,0],[1,1],[0,1]])f.push(m+(P-.5)*b*(T?1:-1),g+(S-.5)*v,x),l.push((y+2+P*(M-4))/1024,1-(w+2+(1-S)*(k-4))/512);p.push(C,C+1,C+2,C,C+2,C+3)}r(u);let h=new nt;h.setAttribute("position",new F(f,3)),h.setAttribute("uv",new F(l,2)),h.setIndex(p);let d=new U(h,i);d.name="440 • hall lettering",c.add(d)}s(t,c=>{c(0,3.98,-.302,5.6,.364,0,0,1024,80),c(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let r of[-1,1])c(4.57*r,1.702,-.236,1.11,1.89,r>0?650:842,206,182,301),c(4.57*r,1.702,-.113,1.11,1.89,r>0?842:650,206,182,301,!0)}),s(e,c=>{c(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let r of[-1,1])c(r*7.31,3.029,27.031,2.03,.453,r<0?0:512,81,512,121)})}var Qa=t=>t.toFixed(3),Mf=`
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
    ${bo.map(([t,e,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[t,e,o/2,n/2].map(Qa).join(",")+")));").join(`
`)}
    float pot=80.;
    ${go.map(([t,e])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+Qa(t)+","+Qa(e)+")));").join(`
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
`;function oc(t,e,o){let[n,a]=ze(0,0),i={night:y0,weather:Hn,clockTime:o,axis:{value:new le(n,a,Math.sin(b0),Math.cos(b0))},tank:{value:new E(o0,e0,xo)}};for(let[s,c,r,f,l]of[[t,23.46,27.9,0,13.95],[e,68,18.64,-13,-9.32]]){let p=new Lt({uniforms:i,vertexShader:Fn,fragmentShader:Pe+Mf+we,defines:s===e?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),u=new U(new pt(c,r),p);u.rotation.x=-Math.PI/2,u.position.set(f,.019,l),u.name=s===e?"Court • light guides":"Atrium • inlaid floor",s.add(u)}}function nc(t,e,o){let n=[],a=[],i=[],s=[],c=[];function r(d,m,g,x,b,v){n.push(d,m,g),a.push(...x),c.push(b),s.push(v)}function f(d,m,g,x,b,v,y){let M=c.length,k=$(y*73.935),T=k>.69?[.42,.38,.28]:k>.34?[.13,.304,.318]:[.263,.433,.441];for(let C=0;C<4;C++){let P=[.91,1,.61,.12][C];for(let S=0;S<8;S++){let z=S*2*Math.PI/8+.22*C+y,A=.77+.38*$(y*188.1+S*3.1+C*.41);r(d+P*A*x*Math.cos(z),m+b*(C*.316+.18*(A-.8)),g+P*A*v*Math.sin(z),T,(.47+C*.249)*A,0);let B=M+8*C+S,I=M+8*C+(S+1)%8;C&&i.push(B-8,B,I,I,I-8,B-8),C===3&&S>1&&i.push(M+24,B,B-1)}}}for(let d=0;d<101;d++){let m=d*2.3999,g=1.83*Math.sqrt(d/101),x=.066+.104*$(177+d*85);f(g*Math.cos(m),.419,g*Math.sin(m),x,.026+.047*$(d*714),x*.77,d+.16)}for(let d=0;d<17;d++){let m=d*4.631,g=.14*$(d*71.44),x=(.142+.169*$(d*313))*(1-d*.029);f(g*Math.cos(m),.441+d*.061,g*Math.sin(m),x,.165+.43*$(d*57),x*.88,17.2+d)}function l(d,m,g,x,b,v,y){let w=Math.cos(x),M=Math.sin(x),k=c.length,T=y>.88?[.813,.404,.241]:y>.61?[.42,.69,.257]:[.052,.471,.314];for(let C=0;C<=6;C++){let P=C/6,S=P*P*v+.016*Math.sin(P*6.38),z=.008+.021*Math.sin(P*3.09)-.007*P;for(let B of[-1,1])r(d+S*w+z*B*M,m+P*b,g+S*M-z*B*w,T,.56+P*.58+B*.071,P*P);let A=k+C*2;C&&i.push(A-2,A-1,A+1,A+1,A,A-2)}}for(let d=0;d<44;d++){let m=6.28318*$(88.72*d+9),g=d<26,x=g?.176+.111*$(d*5.21):1.798;for(let b=0;b<8;b++){let v=19*b+124.53*d,y=(g?.266:.041)*(1.1+2.65*$(19+v*37.37));l(x*Math.cos(m),.444+(g?.55*$(v*922.56):0),x*Math.sin(m),m+b*2.48,y,.038+.066*$(107.36*v),$(211.32*d))}}let p=new nt;for(let[d,m,g]of[["position",n,3],["shade",c,1],["pigment",a,3],["bend",s,1]])p.setAttribute(d,new F(m,g));p.setIndex(i);let u=new U(p,new Lt({uniforms:e,side:Y,vertexShader:`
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
   `+we}));u.name="Tide • garden",t.add(u);let h=new U(new gs(1.983,72),new Lt({uniforms:e,vertexShader:`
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
   `+we}));h.rotation.x=-Math.PI/2,h.position.y=.437,t.add(h)}function kf(){let t=[],e=[],o=[],n=(r,f,l,p=0)=>(o.push(p),t.push(r,f,l),o.length-1),a=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],i=10;for(let r=0;r<a.length;r++){let[f,l,p,u]=a[r];for(let h=0;h<i;h++){let d=Math.PI*2*h/i;if(n(f,u+l*Math.cos(d),p*Math.sin(d)),r>0){let m=r*i+h,g=r*i+(h+1)%i;e.push(m-i,g-i,g,m-i,g,m)}}}function s(r,f=1){let l=r.map(p=>n(...p,f));for(let p=2;p<l.length;p++)e.push(l[0],l[p-1],l[p])}s([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),s([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),s([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),s([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let r of[-1,1])s([[.077,-.011,r*.062],[-.05,-.119,r*.117],[-.122,-.087,r*.142],[-.015,-.032,r*.058]],3);let c=new nt;return c.setAttribute("position",new F(t,3)),c.setAttribute("part",new F(o,1)),c.setIndex(e),c.computeVertexNormals(),c}var Oa=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,Tf=`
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
 }`,zf=`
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
`,rc=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,Sf=`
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
`,Af=`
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
 }`;function ac(t,e){let o=new Z;o.position.set(o0,0,e0),o.name="Glass Hall • tide",t.add(o);let n={clockTime:e};function a(f,l){let p=new Lt({uniforms:n,vertexShader:rc,...l?{side:ys}:{},transparent:!l,depthWrite:l,fragmentShader:Pe+Oa+f+(l?we:"")}),u=l?1.978:2,h=new U(new Jt(u,u,4.12,76,1,!0),p);h.position.y=2.472,h.renderOrder=l?0:1,o.add(h)}a(Sf,!0),a(Af,!1),nc(o,n,Oa);let i=new Lt({uniforms:n,vertexShader:rc,fragmentShader:Pe+Oa+`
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
    `+we}),s=new ot({color:11205119});for(let[f,l,p,u]of[[.195,.4,xo],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let h=new U(new Jt(p,p,l,72),u?s:i);h.position.y=f,o.add(h)}let c=new Le(kf(),new Lt({side:Y,uniforms:n,vertexShader:Tf,fragmentShader:zf+we}),56);c.name="Tide • shoals";let r=new It;for(let f=0;f<c.count;f++){let l=f%7,p=Math.floor(f/7),u=.47+.459*$(f*7+33),h=.77+.185*(p%5)+.057*$(l*4.5+f),d=l*5.43+p*.631+$(f*3.762)*.086,m=.86+l*.527+.121*$(f*23.41)-.061;r.identity(),r.elements[0]=u,r.elements[1]=m,r.elements[2]=$(l+33.57),r.setPosition(d,(l%2?-1:1)*(.31+.077*$(53*l)),h),c.setMatrixAt(f,r)}return c.geometry.computeBoundingSphere(),c.boundingSphere=c.geometry.boundingSphere.clone().set(new E(0,2.46,0),2.96),o.add(c),o}var Pf=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],sc=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,Cf=`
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
`;function ic(t,e){let o={night:y0,weather:Hn,openHall:{value:0},...Vs(e,Pf)},n=new Lt({uniforms:o,side:Y,vertexShader:t.vertexShader,fragmentShader:Nr+Pe+Wr+sc+Cf+we}),a=new Lt({uniforms:o,side:Y,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:Nr+Pe+Wr+sc+`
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
   }`});return{mat:n,doors:a}}var lc=[];for(let t of[-12.2,12.2])for(let e of[-.24,.38]){let[o,n]=ze(t,e);for(let a of[-.2,Hr+.2])lc.push(new le(o,a,n,1))}var cc=new It,eo=new le;function fc(t){let{x:e,y:o,z:n}=t.position;if(o<.14||o>Hr-.55||n<1809||n>1842||e>21||e<-11)return 0;let[a,i]=mo(e,n);if(i<.58||i>v0-.1||Math.abs(a+i*fe)>n0-.16)return 0;cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let s=31;for(let c of lc){eo.copy(c).applyMatrix4(cc);let r=eo.w+.035;if(s&=(eo.x<-r?1:0)|(eo.x>r?2:0)|(eo.y<-r?4:0)|(eo.y>r?8:0)|(eo.z<-r?16:0),!s)return 1}return 2}function If(t,e){let o=[],n=[],a=new co;function i(r,f,l,p,u,h,d,m=0,g=0,x=0,b=!1){a.position.set(r,f,l),a.rotation.set(g,m,x,"YXZ"),a.scale.set(p,u,h),a.updateMatrix(),(b?n:o).push([a.matrix.clone(),d])}function s(r,f,l,p,u,h,d,m=0,g=0,x=0){i(r,f,l,p,u,h,d,m,g,x,!0)}function c(r,f,l){for(let p of[o,n]){if(!p.length)continue;let u=new Le(r,p===o?f:l,p.length);for(let h=0;h<p.length;h++)u.setMatrixAt(h,p[h][0]),u.setColorAt(h,new Tt(p[h][1]));u.name=e+(p===o?" • steel":" • lights"),t.add(u)}}return{add:i,bright:s,finish:c}}function Bf({add:t,bright:e}){for(let o of[!0,!1]){let n=o?-33.41:-24,a=o?1870:1794,i=o?136:91.25,s=o?41.4:51,c=o?33:32,r=o?-.0036:.029,f=(l,p,u,h,d,m,g)=>t(n+l,p+i,a+u,h,d,m,g,r);f(0,1.32,0,s,2.64,c,5005415),f(0,2.76,0,s+.7,.28,c+.6,12239546);for(let l of[-1,1]){for(let p=-2;p<=2;p++)f(8*l,3.24,p*5.66,7.6,.96,4.37,7832202),f(8*l,3.76,p*5.66,7.35,.12,4.16,3753294);for(let p=0;p<9;p++)f(l*s*.503,.22+p*.255,0,.16,.094,c,9545386);e(n+s*.485*l,i+3.14,a+c*.485*l,.32,.36,.32,16143411)}if(o)f(0,5.34,0,20,4.95,8.18,3820373),f(0,7.97,0,22,.42,10,11123128);else{f(9.2,5.38,0,51,.39,34,6649218);for(let l=-3;l<=3;l++){f(9.2,5.03,5.18*l,50,.38,.29,10135470);for(let p of[-11,26])f(p,3.54,5.18*l,.35,3.15,.35,6913153)}for(let l=-6;l<=6;l++)f(10.1,5.63,2.4*l,45,.19,2.244,8100770);for(let l of[-1,1])f(8,4.7,16.8*l,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;t(n,82.33,1846.04,.48,119,1.66,8691109),t(n,88.3,1845.51,.21,131.1,.56,13754075),e(n,154,1845.51,.29,.4,.3,15885138)}t(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;t(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&t(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}t(-8.11,157.38,1845.73,.12,8.75,.12,12044228),e(-8.11,161.83,1845.73,.27,.35,.27,16727606),t(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)t(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&t(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function Lf({add:t,bright:e}){t(0,4.55,-1.86,24.34,.31,4.75,3295065),t(0,4.78,-1.86,24.31,.18,4.73,12307663),t(0,4.38,-4.19,24.14,.13,.16,9150884),e(0,4.31,-4.04,23.77,.047,.068,16767902);for(let s of Rn)t(s,2.23,-3.61,.29,4.46,.29,9150884),t(s,.21,-3.61,.4,.42,.4,3295065),t(s,4.17,-2.06,.154,.3,4.46,12307663);for(let s=-11;s<=11;s++)t(s,4.358,-2.13,.057,.19,4.1,9871515),s%2&&e(s,4.224,-2.13,.053,.063,3.71,16767666);let i=16634262;for(let s of[-1,1]){let c=6.6*s;t(c,.42,-6.68,.24,.84,.24,3295065),e(c,.771,-6.68,.27,.1,.27,i),t(s*t0,1.93,0,.125,3.86,.32,9150884),t(s*2.59,1.74,.02,.064,3.33,.3,6453376),t(s*2.59,1.3,-.178,.057,.78,.07,16113084),t(s*7.1,.16,-.096,9.69,.32,.19,3295065);for(let r=0;r<=3;r++){let f=s*(3+r*3);t(f,11.46,.17,.148,22.91,.23,9150884),t(f,11.46,.41,.048,22.91,.23,3755610)}}t(0,3.93,-.036,24,.21,.224,9150884),t(0,3.97,-.13,5.72,.37,.32,3295065);for(let s of[-1,1])t(4.57*s,1.708,-.18,1.168,1.95,.096,9150884),e(4.57*s,.729,-.186,1.102,.023,.068,9622226);e(0,3.734,-.06,5.92,.031,.213,i);for(let s=0;s<=6;s++){let c=4.8+s*2.94;t(0,c,.21,24,.112,.17,12307663),t(0,c,.788,24,.105,.128,9150884);for(let r=-5;r<=5;r++)t(r*2.28,c,.463,.058,.064,.87,12307663,.39*(r%2?-1:1))}}function qf({add:t,bright:e}){t(0,11.31,27.73,23.34,22.64,.26,5269112),t(0,2.18,27.47,23.32,4.36,.28,3360336);for(let i=-4;i<=4;i++)t(i*2.566,2,27.28,2.51,4,.114,5268331),e(i*2.566,3.34,27.183,2.35,.032,.047,16764553),t(i*2.566,12.94,27.28,.1,18.9,.4,7440277);t(0,1.856,27.153,5.89,2.82,.17,1515303),e(0,.427,27.16,5.991,.032,.12,8773598);for(let i of[-1,1]){let s=i*7.31;t(s,1.72,27.176,3.36,3.44,.124,2372669);for(let c of[-1,1])t(s+.613*c,1.306,27.064,1.2,2.612,.067,10398629),t(s+1.314*c,1.347,27.095,.158,2.694,.185,4413029),t(s+1.44*c,1.338,27.052,.061,2.676,.063,11839384),e(s+1.415*c,1.322,27.011,.032,2.644,.042,16770481);t(s,2.67,27.077,2.782,.094,.087,5794415),t(s,3.01,27.111,2.76,.514,.128,1319980),t(s-i*1.755,1.32,27.127,.157,.47,.084,1252388);for(let c=0;c<2;c++)e(s-i*1.755,1.284+c*.095,27.073,.054,.041,.025,c?11530991:15252858);for(let c of[3.403,9.557])for(let r=0;r<10;r++){let f=i*(c+r*.158);t(f,1.862,27.134,.078,3.61,.133,r%3?8938821:12032107),(r===0||r===9)&&e(f,1.89,27.046,.014,3.11,.022,15910793)}}for(let i=0;i<4;i++){let s=4.314+i*4.54;t(0,s,26.254,23.12,.592,2.117,10332070),t(0,s-.116,25.154,23.12,.167,.088,2372669),e(0,s-.224,25.148,22.37,.043,.067,16765058),t(0,s+1.319,25.187,22.991,.052,.081,2242885);for(let c=-8;c<=8;c++)t(c*1.349,s+.814,25.211,.038,1.02,.047,11322055);for(let c=-4;c<=4;c++){let r=c*2.466;t(r,s+2.28,27.08,2.381,3.883,.087,1590357),t(r+1.21,s+2.28,27.021,.082,3.89,.154,8889517),e(r,s+3.647,26.973,2.189,.059,.042,(c+i)%3===0?16767354:7379873)}}t(0,5.21,20.92,23.27,.57,4.1,14475484),t(0,5.48,18.82,23.3,.23,.13,7440277),t(0,6.36,18.83,23.3,.061,.077,2112328);for(let i=0;i<21;i++)t(-11.4+i*1.14,5.94,18.83,.044,.919,.056,2372669);e(0,4.91,19,23,.045,.088,16772545);for(let i of[-1,1]){let s=i*(n0+.12);t(s,11.29,13.82,.18,22.58,27.64,3623252);for(let c=0;c<9;c++){let r=1.83+3*c;t(s-i*.133,2.02,r,.083,3.94,2.938,c%4?7169116:1519413),t(s-i*.207,1.928,r,.085,3.8,.043,10521442),t(s-i*.11,14,r,.063,16.6,.15,10335162),c%2===0&&(t(s-i*.24,11.27,r,.56,22.54,.74,2372669),e(s-i*.54,2.5,r,.054,3.21,.098,16766878))}for(let c=0;c<4;c++){let r=4.3+c*4.54;t(s-i*.724,r,13.87,1.64,.62,27.92,10198426),t(s-i*1.47,r+1.28,13.87,.088,.065,27.92,2372669),e(s-i*1.53,r-.08,13.87,.1,.054,27.92,16770743);for(let f=0;f<16;f++)t(s-i*1.47,r+.731,.9+f*1.73,.065,1.125,.072,7440277)}for(let c=0;c<6;c++){let r=4.7+c*4.1;e(s-i*.161,15.2,r,.152,12.79,1.26,3302518)}}t(0,22.62,14,23.42,.084,28,7905702);for(let i=0;i<12;i++){let s=i*2.45;t(0,22.2,s,23.6,.17,.19,2372669),t(0,21.41,s,23.6,.15,.146,7440277);for(let c=-5;c<=5;c++)t(c*1.89,21.81,s,2.07,.106,.132,7440277,0,0,c%2?.41:-.41);i%2&&e(0,22.44,s+.88,22.6,.097,.521,14610427)}for(let i=-6;i<=6;i++)t(i*1.75,21.98,13.96,.144,.3,28,7440277);for(let[i,s,c,r]of bo){let f=c>r,l=Math.max(c,r),p=Math.min(c,r),u=(d,m,g,x,b,v,y,w=!1)=>(w?e:t)(i+(f?g:d),m,s+(f?d:g),f?v:x,b,f?x:v,y);u(0,.407,0,p*.964,.113,l*.987,2372669);for(let d of[-1,1])u(0,.202,l*.346*d,p*.803,.404,.159,2505285),u(0,.046,l*.346*d,p*.85,.09,.245,2503489),u(d*p*.389,.359,0,.028,.018,l*.916,16172663,!0),u(d*p*.458,.433,0,.041,.039,l,12301993);let h=[9790015,11367750,11764568,8540728,10052673];for(let d=-5;d<=5;d++){let m=p*.09*d;u(m,.494,0,p*.079,.078,l,h[(d+5)%5]),u(m,.538,0,p*.067,.012,l-.022,h[(d+7)%5]);for(let g of[-1,1])u(m,.545,g*l*.45,.013,.005,.013,2169367)}}}function jf(t,e,o,n,a){let i=t.children[0];if(!i)return Object.assign(()=>{},{view:()=>null});let{mat:s,doors:c}=ic(i.material,e),[r,f]=ze(0,0),l=new Z,p=new Z,u=new Z,h=new Z;l.position.set(r,0,f),l.rotation.y=uo,l.add(p,u),u.matrixAutoUpdate=!1,u.matrix.elements[8]=-fe,u.matrixWorldNeedsUpdate=!0;let d={value:0},m={group:t,actor:null,sealed:!1},g=new ao;g.fog=n.fog,g.children.push(...n.children.filter(z=>z.isLight));let x,b=!1,v,y=!1,w=new Set,M=new le;function k(z,A){let B=o.getRenderTarget(),I=o.getScissorTest(),G=z.frustumCulled;o.getScissor(M);try{A?o.setRenderTarget(x):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),z.frustumCulled=!1,g.children.push(z),o.render(g,a)}finally{g.children.pop(),z.frustumCulled=G,A?o.setRenderTarget(B):(o.setScissor(M),o.setScissorTest(I))}}function*T(z,A){if(b)return;let B=[];z.traverse(I=>{I.isMesh&&!w.has(I.material)&&(w.add(I.material),B.push(I))});for(let I of B){if(b||(o.compile(I,a,g),yield"day",b))return;if(A){x??(x=new qn(1,1));let G=o.getRenderTarget();try{o.setRenderTarget(x),o.compile(I,a,g)}finally{o.setRenderTarget(G)}yield"wet"}}if(A)for(let I of B){if(b||(k(I,!1),yield"main pixel",b)||(yield"settle",b)||(k(I,!0),yield"mirror pixel",b))return;yield"settle"}}function*C(z){yield*T(new U(i.geometry,s),z),i.material=s;let A=new ge,B=new ws({color:16777215,emissive:2106669}),I=new ot;for(let[D,V,R]of[[h,"Cornices",Bf],[p,"Entrance",Lf],[u,"Mezzanine",qf]]){let W=If(D,V);R(W),W.finish(A,B,I),yield V,D===h&&(yield*T(D,z),t.add(D))}let G=(D,V,R,W)=>{let N=new pt(R,W),Q=N.attributes.position;for(let ct=0;ct<Q.count;ct++)N.attributes.uv.setXY(ct,(D+Q.getX(ct))/24+.5,(V+Q.getY(ct))/22.8);let X=new U(N,c);X.position.set(D,V,-.122),p.add(X)};G(0,13.35,24,18.9);for(let D of[-1,1])G(D*(12+t0)*.5,1.95,12-t0,3.9);yield*ec(p,u,o),yield"type",$1(u),yield"leaves",tc(u,d),oc(u,p,d),yield"surfaces",v=ac(l,d),yield"shoals",yield*T(l,z),x?.dispose(),w.clear(),t.add(l),t.userData.open=!0}let P;function S(z,A,B,I,G){let D=Math.hypot(z-r,A-f);if(!y){b=D<(B?318:214),P??(P=C(B));do{let V=P.next();y=V.done,t.userData.phase=V.value}while(b&&!y);y&&(P=null)}h.visible=D<(B?473:337),p.visible=y&&D<(B?310:198),u.visible=y&&D<(B?167:113),s.uniforms.openHall.value=u.visible?1:0,v&&(v.visible=u.visible),G&&u.visible&&(d.value=I)}return S.view=(z,A)=>{let B=u.visible&&fc(z);return B?(m.actor=A,m.sealed=B===2,m.sealed&&(h.visible=!1),m):null},S}var Ka=4.36,Sn=7.84,pc=1.07,Pr=2.31,Za=.212,hc=.124,Ya=.031,Fo=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"haesol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"haesol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],An=(t,e=Ka)=>ze(o0-e*Math.sin(t),e0-e*Math.cos(t));function uc(t,e){let[o,n]=mo(t,e);return Math.atan2(o0-o,e0-n)}function dc(t,e){let[o,n]=An(t,pc*e);return{x:o,z:n,y:Pr,scale:1-e*pc/Sn}}function Df(t){t.visitSteel(),t.stage=9;let e=0,o=0,n=t.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Fo[n.index]},get target(){let f=n.memory;return f.bearing+f.sway*Math.sin(f.rate*o)},get delta(){return Vt(n.angle,n.target)},get near(){return Math.abs(n.delta)<=hc},get perfect(){return Math.abs(n.delta)<=Ya},get score(){return n.points.reduce((f,l)=>f+l,0)+(n.points.length===Fo.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(f=>f===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:c,action:r,recover:s};function a(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=e=0,t.say("byeol",n.memory.intro,7)}function i(){let f=n.angle-Za,[l,p]=An(f),u=-Math.PI/2-b0-f,h=L(n.turn*Ka/.52,-1,1)*Math.PI/2,d=u+h,m=t.resetCamera?d:t.a+L(Vt(t.a,d),-.16,.16);t.s.set([l,p,m,Math.abs(n.turn)*Ka,0])}function s(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,t.radio=null,t.effect("open")):n.phase==="focus"&&(n.angle=n.index?Fo[n.index-1].bearing:0,n.turn=0,t.resetCamera=!0,a(),i())}function c(f){if(t.sim.run(0,0,!1,!0,t.x-ut(t.z),!1),n.time+=tt,n.feedback=Math.max(0,n.feedback-tt),n.phase==="focus"){let l=L(f.turn||0,-1,1),p=Math.abs(n.delta);n.fine=!!f.brake,l&&(t.moving=!0),t.moving&&(t.time+=tt),o+=tt*(n.fine?.32:1);let u=n.fine?.216:.358+.852*L((p-.12)/.255,0,1),h=(!l||n.turn*l<0?9.6:5.35)*tt;n.turn+=L(l*u-n.turn,-h,h),n.angle=Vt(0,n.angle+n.turn*tt),!n.lit&&n.near&&n.time-e>.38&&(e=n.time,t.effect("near")),n.lit=n.near}i()}function r(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Fo.length-1){n.phase="done",t.summerBest=Math.max(t.summerBest||0,n.score),t.reward(20,!0),!n.errors&&!n.retakes&&t.reward(21,!0),n.silver===3&&t.reward(22,!0),t.radio=null,t.stage=4,t.completed=!0,t.resetCamera=!0,t.effect("finish");return}n.index++,a();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,t.effect("miss");return}let l=(Math.abs(n.delta)-Ya)/(hc-Ya);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*l))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,t.s[3]=0,t.effect("pickup"),t.say(n.memory.who,n.memory.reply,60)}a(),i()}function mc(){let t=new Z;t.name="Summer • field camera";let e=1581870,o=10987948,n=5661808,a=14701880;q(t,0,0,0,.18,.094,.049,e,.009),q(t,0,.036,0,.181,.019,.051,o,.005),q(t,-.026,.046,0,.049,.023,.044,e,.006),q(t,-.026,.045,.022,.033,.015,.011,n,.003);for(let l of[-1,1]){q(t,l*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let p=0;p<5;p++)q(t,l*.092,.009-.009*p,-.012,.005,.003,.034,n,.001);q(t,l*.079,-.036,.018,.018,.009,.018,a,.002)}for(let[l,p,u,h]of[[.04,.015,-.029,n],[.038,.032,-.048,e],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])rt(t,new Jt(l,l,p,32),new ht({color:h,shininess:42}),0,0,u).rotation.x=Math.PI/2;for(let l=0;l<3;l++)q(t,.06,.015-.015*l,.026,.007,.008,.004,n,.001);q(t,-.009,-.003,.026,.118,.071,.009,396313,.004),q(t,-.009,-.003,.031,.109,.063,.002,Ct(423293)),q(t,-.009,-.017,.032,.086,.012,.002,Ct(742760));for(let l of[-1,1])q(t,-.009+l*.029,-.003,.033,.002,.025,.001,Ct(9894108)),q(t,-.009,.014*l-.003,.033,.059,.002,.001,Ct(9894108));let i=new ot({color:13757303});q(t,-.009,0,.034,.015,.006,.001,i),q(t,.062,.026,.027,.008,.003,.003,i),et(t);let s=q(t,.061,.049,0,.026,.01,.023,a,.003),c=new E,r=new E,f=1;return function(p,u,h,d){if(t.visible=u.stage===9,!t.visible)return;p.body!==t.parent&&p.body.add(t);let m=u.summer,g=1-L(Math.abs(m.turn)/.86,0,1);f+=(g-f)*(1-Math.exp(-h*9));let x=m.phase==="review"&&m.time<.26?Math.sin(Math.PI*m.time/.26):0;i.color.set(m.near?10682334:16100707),s.position.y=.049-.004*x;let b=.295+.306*f+(d?.004*Math.sin(u.time*3):0),v=-.359-.059*f;t.position.set(0,b,v),t.rotation.x=.13*f-.06,p.head.rotation.x+=.132*f,p.head.rotation.y*=.42;for(let y of p.sides){let w=y.s;c.set(w*.089,b-.005,v+.001),r.set(w*.53,-1,.11),Hs(y,c,r),y.hand.userData.grip(.44,w===1?.19+.4*x:.34)}}}var Gf="#ffb442",Vf="#5fffe4";function xc(t,e){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let a=e?Gf:Vf;n.lineCap="round",n.lineJoin="round";function i(f,l=6,p=0){typeof f=="string"&&(f=new Path2D(f)),p&&(n.globalAlpha=p,n.fillStyle=a,n.fill(f)),n.shadowColor=a,n.strokeStyle=a,n.lineWidth=l*2.75,n.shadowBlur=l*3,n.globalAlpha=.24,n.stroke(f),n.shadowBlur=l,n.globalAlpha=.88,n.lineWidth=l*1.64,n.stroke(f),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=l*.68,n.strokeStyle=e?"#fffce0":"#ecffff",n.stroke(f)}function s(f,l,p,u,h){let d=new Path2D;d.arc(f,l,p,0,Math.PI*2),i(d,u,h)}function c(f,l,p){n.save(),n.translate(f,l),n.scale(p/10,p/10),i("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(t===0)e?(i("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),i("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),i("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),i("M-235 183 Q-205 164 -176 183 T-118 183",3),c(175,-153,18),c(222,-114,8),c(-345,80,11)):(i("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),i("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),i("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),i("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),i("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),c(-240,-145,14),s(-191,-106,8,4),c(292,85,12));else if(t===1)if(e)i("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),i("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),i("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),i("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),c(-310,-122,19),c(194,170,10);else{i("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),i("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let f of[-155,153])s(f,115,36,8),s(f,115,10,5,.9);i("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),c(315,-84,19),c(289,-137,8)}else n.save(),e||n.rotate(Math.PI),i("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),i("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),i("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),i("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),s(-146,-84,8,5,1),s(-230,-129,7,4),s(-260,-166,14,4),c(206,-183,13),c(337,-68,10),n.restore();e?s(0,0,22,5):s(0,0,6,6,1);let r=new io(o);return r.colorSpace=Ne,r.anisotropy=4,r}var Xa=696,Ja=278,$a=5.02,gc=t=>360/Math.PI*Math.atan(.5*t/Sn);function Rf(t,e,o,n){let a=n.width,i=n.height,s=new Uint8Array(a*i*4),c=new qn(a,i,{colorSpace:Ne,samples:2}),r=o.clone();r.aspect=a/i,r.fov=gc($a/r.aspect),r.updateProjectionMatrix();let f=t.getRenderTarget();try{t.setRenderTarget(c),t.render(e,r)}finally{t.setRenderTarget(f)}return t.readRenderTargetPixelsAsync(c,0,0,a,i,s).then(()=>{let l=n.getContext("2d"),p=l.createImageData(a,i);for(let u=0;u<i;u++)p.data.set(s.subarray(u*a*4,(u+1)*a*4),(i-1-u)*a*4);l.putImageData(p,0,0),n.dataset.kind="print"}).finally(()=>c.dispose())}function Hf(t,e,o){let n=mc(),a=new Z;a.name="Summer • glass negatives",t.add(a);let i=[],[s,c]=An(0,0),r=new pt(3.18,1.908,20,2);function f(m){m.uniforms.tankAxis={value:new so(s,c)},m.vertexShader=`uniform vec2 tankAxis;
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
    `)}for(let m of[-1,1]){let g=new U(r,new ot({side:Y,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));g.material.onBeforeCompile=f,g.renderOrder=9+m,g.name=m>0?"Summer • amber":"Summer • sea",i.push(g),a.add(g)}let l=new Map,p=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),u;function h(m,g,x,b,v,y){if(n(b,g,v,y),a.visible=g.stage===9,!a.visible)return;let w=g.summer,[M,k]=An(w.phase==="review"?w.angle:uc(x.x,x.z)+Za,Sn);m.position.set(M,Pr,k),m.lookAt(s,Pr,c);let T=Math.max(5.23*m.aspect,p.matches?8.92:5.84);u!==T&&document.querySelector("#lens").style.setProperty("--printWidth",100*$a/T+"vw"),u=T,m.fov=gc(T/m.aspect);let C=w.target;for(let P=0;P<2;P++){let S=i[P],z=w.index*2+P;l.has(z)||l.set(z,xc(w.index,P===1)),S.material.map=l.get(z),S.material.opacity=.14+.85*L((Math.cos(w.delta)+.15)/.84,0,1);let A=dc(C,P===1?1:-1);S.position.set(A.x,A.y,A.z),S.rotation.y=uo+Math.PI+C,S.scale.setScalar(A.scale)}}function d(m,g){if(m.phase!=="review"||m.pictures.length>m.index)return;let x=document.createElement("canvas");x.width=Xa,x.height=Ja,m.pictures.push(x);let b=o.domElement,v=2*Sn*Math.tan(g.fov*Math.PI/360),y=$a/v*b.height,w=y*Ja/Xa;x.getContext("2d").drawImage(b,(b.width-y)/2,(b.height-w)/2,y,w,0,0,Xa,Ja),x.dataset.kind="frame",Rf(o,e,g,x).catch(()=>{})}return{frame:h,expose:d}}var Cr={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var bc=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var bt=t=>document.getElementById(t),ts=(t,e)=>{let o=bt(t);o.textContent!==e&&(o.textContent=e)};function Wf(t,e,o){let n=t.stage===9&&t.summer,a=bt("focusHUD");if(n&&!bt("insetFilm")){let u=document.createElement("style");u.id="insetFilm",u.textContent=bc,document.head.append(u)}if(oo&&oo!==t.summer&&vc(),!n&&a.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),a.hidden=!n,!n){bt("stick").dataset.cue="",bt("use").classList.remove("framed");return}let i=n.phase==="review",s=n.near||i,c=n.delta>0;a.classList.toggle("review",i),a.classList.toggle("centred",s),a.classList.toggle("precise",n.perfect),bt("retake").hidden=!i,bt("use").classList.toggle("framed",s),bt("stick").dataset.cue=s?"":c?"KeyD":"KeyA";for(let[u,h]of[...bt("focusDots").children].entries())h.classList.toggle("lit",n.points.length>u),h.classList.toggle("active",u===n.index);let r=n.feedback>0&&!s,f=i?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:s?n.perfect?"은빛 초점":"초점이 맞았어요":r?c?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":c?"오른쪽으로　→":"←　왼쪽으로";ts("focusHint",f);let l=Math.tanh(n.delta*1.45);bt("focusBar").style.setProperty("--aim",(50+l*47).toFixed(2)+"%");let p=i?e?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":s?e?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?e?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":e?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";ts("focusCue",p),bt("lens").classList.toggle("blink",o&&i&&n.time<.19)}function Ff(t){let e=document.createElement("canvas");e.width=1080,e.height=1350;let o=e.getContext("2d"),n="#102e40",a="#233f4a",i="#006d68",s="#ed6438";function c(g,x,b,v,y){o.fillStyle=y,o.fillRect(g,x,b,v)}function r(g,x,b,v,y=a,w=650,M=975,k="ui"){o.fillStyle=y,o.font=w+" "+v+"px "+k+", Arial, sans-serif",o.fillText(g,x,b,M)}function f(g,x,b){c(g,x,b,2,"#96a49b")}c(0,0,1080,1350,"#faf4df"),c(0,0,1080,15,i),r("심야선    /    여름 우편국",50,67,25,i,850),r("TEHERAN–RO    •    SEOUL     05",675,66,22,i,850,355,"Arial"),f(50,87,980),r("유리 속의 여름",48,167,71,n,850),r("윤해솔    ×    윤별",747,157,29,a,700,283);let l=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let g=0;g<3;g++){let x=202+g*291,b=g===1,v=b?50:746,y=x+35;o.drawImage(t.pictures[g],b?334:50,x,696,278),c(v,x,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][g]),r("0"+(g+1),v+26,y+12,31,b?i:a,850),r("+"+t.points[g],v+194,y+10,25,a,700),r(Fo[g].title,v+26,y+72,35,n,840,236),f(v+26,y+94,230),l[g].forEach((w,M)=>r(w,v+26,y+143+38*M,25,a,580,233))}f(50,1090,980),r("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),r("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,i,680,697),r("심야선    /    "+t.score+"점",50,1294,28,n,800),r("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,a,650,364);let p=Cr.rows.length,u=Math.floor(240/(p+8)),h=(p+8)*u,d=1030-h,m=1111;return c(d,m,h,h,"#fff"),Cr.rows.forEach((g,x)=>{for(let b=0;b<p;b++)g[b]==="1"&&c(d+u*(b+4),m+u*(x+4),u,u,n)}),c(0,1339,1080,11,s),e.toDataURL("image/jpeg",.955)}function Uf(){let t=bt("photoSheet"),e=bt("printShot"),o=bt("photoSave");if(t.open||!bt("savePrint").hasAttribute("href"))return;let n=t.getAttribute("aria-label"),a=o.textContent,i=e.alt;t.setAttribute("aria-label","엽서 미리보기"),bt("photoClose").onclick=()=>t.close(),e.alt=bt("keepsake").alt,e.src=o.href=bt("savePrint").href,o.download=bt("savePrint").download,o.textContent="엽서 저장 ↓",bt("photoStatus").textContent="1080 × 1350",o.hidden=e.hidden=!1,t.addEventListener("close",()=>{t.setAttribute("aria-label",n),e.alt=i,o.textContent=a,e.removeAttribute("src"),o.removeAttribute("href"),e.hidden=o.hidden=!0},{once:!0}),t.showModal()}var oo;function vc(){bt("keepsake").removeAttribute("src"),bt("savePrint").removeAttribute("href"),oo=null}function Ef(t,e){let o=t.summer,n=o?.phase==="done"&&(e==="end"||e==="pause")&&o.pictures.length===3;if(bt("summerCard").hidden=!n,n&&oo!==o){let i=Ff(o);bt("keepsake").src=i,bt("savePrint").href=i,bt("copyMission").dataset.link=Cr.address,bt("viewPrint").onclick=Uf,oo=o}if(oo&&oo!==o&&vc(),e!=="end"||o?.phase!=="done")return;bt("panel").querySelector("h2").textContent="한 정거장 더",ts("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 해솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let a=t.newBadges.length?'<div class="reward">새 배지　'+t.newBadges.map(i=>ks[i]).join(" · ")+"</div>":"";bt("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",t.summerBest]].map(([i,s])=>"<span><strong>"+s+"</strong>"+i+"</span>").join("")+"</div>"+a}var Ac={};Ec(Ac,{actRescue:()=>W1,alleyEnding:()=>Tc,alleyHUD:()=>kc,echoAction:()=>La,echoCoach:()=>yc,echoControls:()=>w1,echoDestination:()=>m1,echoEnding:()=>Sc,echoHUD:()=>zc,echoPrompt:()=>x1,echoText:()=>wc,endingShot:()=>w0,instructions:()=>Mc,loadSide:()=>O1,openPaper:()=>Ra,paperAction:()=>A1,paperCoach:()=>L1,paperControls:()=>C1,paperPrompt:()=>z1,paperRoute:()=>Ge,paperText:()=>B1,rescueControls:()=>F1,rescuePrompt:()=>No,rescueTarget:()=>Sr,rescueText:()=>E1,resetRescue:()=>zr,restartEcho:()=>br,rollCredits:()=>b1,saveSide:()=>Q1,startEcho:()=>d1,startRescue:()=>Ea,updateEcho:()=>M1,updatePaper:()=>I1,updateRescue:()=>U1});function Qf(t){let e=t.echo;switch(e.phase){case"seek":case"ready":return kn(e,e.truck.z+e.truck.v*.44);case"pass":return Xt+Ft[e.index].side*3.84;case"return":return e.returnLane;case"bonus":return re[Ye(e.primary)].lane;default:return 0}}function yc(t,e){let o=t.echo;if(o.off>.92)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};if(t.s[3]<4.2)return{code:"KeyW",msg:e?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:e?"접속 누르기":"E 접속",urgency:!0};let n=Qf(t),a=t.steeringAssist&&t.lane!==null?-t.lane:ut(t.z)-t.x;if(n&&Math.abs(n-a)>1.93){let i=n>a;return{code:i?"KeyD":"KeyA",msg:(i?"→ ":"← ")+(e?"한 번":"짧게 "+(i?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!t.steeringAssist&&o.phase==="seek"&&wr(t)<44&&t.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function wc(t){let e=t.echo,o=e.index,n="03   /   유령 주파수",a=n+"   ·   "+o+" / 3",i=ut(t.z)-t.x;if(e.phase==="seek"){let s=Math.round(wr(t)),c=t.z<Ft[o].open&&s<=56;return[a,Math.abs(i-Ke(e))>1.86?"발신차 뒤로 이동":s>51?"발신차 따라잡기":c?"속도 유지":"신호 수신 중",c?"수신 구간까지  "+Math.ceil(Ft[o].open-t.z)+" m":"간격  "+s+" m  ·  목표 12~51 m"]}return e.phase==="ready"?[a,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:e.phase==="pass"?[a,(Ft[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-e.readTime).toFixed(1)+"초 남음"]:e.phase==="return"?[a,"발신차 보내기","옆 차로에서 가속 유지"]:e.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+re[A0(t)].name+"  ·  "+Math.max(0,Math.round(S0-t.z))+" m"]:e.phase==="bonus"?[n,re[Ye(e.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round($0-t.z))+" m"]:[n,"삼성역 진입",e.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(yr-t.z))+" m"]}var Ze=t=>document.getElementById(t),I0=(t,e)=>{Ze(t).textContent!==e&&(Ze(t).textContent=e)};function Mc(t,e){let o=t.rescue;if(ye(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:e?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let i=n.direction>0?"D":"A";return{code:"Key"+i,msg:(n.direction>0?"→ ":"← ")+(e?"한 번":"짧게 "+i)}}return o.phase==="reunion"||o.phase==="comfort"?null:!t.walk||o.phase==="heel"&&(o.waited&&!o.called||No(t)==="같이 탑승")||o.phase==="trail"&&zt(t,o.dog)<2.9?{code:"KeyE",msg:(e?"":"E ")+No(t)}:o.footAssist?{code:"KeyW",msg:(e?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:e?"방향 안내":"E 방향 안내"}}function kc(t,e){let o=t.stage===6?t.rescue:null;Ze("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let a=o.next,i=ye(o);if(Ze("turnPanel").classList.toggle("onFoot",!i),i){let s=a?a.enter-o.u:1/0,c=s<=55&&!o.locked&&!o.manual;I0("turnLead",o.leg?"귀환":"수색"),I0("turnStatus",o.safe+" / 7"),Ze("turnRange").hidden=!c,Ze("turnPanel").classList.toggle("confirmed",o.locked),c&&(Ze("turnNeedle").style.left=L((55-s)*100/55,.5,99.5)+"%"),I0("turnName",o.locked?"방향 입력 완료":a?(a.direction===1?"↱  ":"↰  ")+to(a.direction)+"  "+Math.max(0,Math.round(s))+" m":o.leg?"219번 정류장":"달빛 사진관")}else I0("turnLead","보리"),I0("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),Ze("turnRange").hidden=!0,I0("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Tc(t){let e=t.rescue;Ze("panel").querySelector("h2").textContent="마지막 승객",I0("story","역삼역 정류장  ·  "+t.time.toFixed(1)+"초  ·  "+e.rank+" 등급"),I0("episodeBest","보리와 귀환  "+t.rescueBest.toFixed(1)+"초");let o=e.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":e.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=t.newBadges.filter(a=>a>=8).map(a=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][a-8]);Ze("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>윤별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>윤해솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",e.precise+"/7"],["방향 실수",e.misses],["놀람",e.startles],["복귀",t.mission.recoveryCount]].map(([a,i])=>"<span><strong>"+i+"</strong>"+a+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var xe=t=>document.getElementById(t),es=(t,e)=>{xe(t).textContent!==e&&(xe(t).textContent=e)};function zc(t){let e=t.echo,o=t.stage===7;if(xe("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=e.phase,a=n==="ready",i=n==="pass",r=n==="route"?A0(t):n==="bonus"?Ye(e.primary):null,f=Ft[e.index],l=n==="seek"&&Math.abs(Ke(e)-Xt)>2.15,p=a?"접속 가능":i?f.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?l?"밀착 수신":e.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";xe("echoHUD").dataset.tone=r||(a||i?"active":n),es("echoLabel",p),xe("echoLabel").hidden=!!r,xe("echoValue").hidden=!!r,xe("echoOptions").hidden=!r,r&&(xe("echoStation").classList.toggle("marked",r==="station"),xe("echoShuttle").classList.toggle("marked",r==="shuttle"));let u=i?1-e.readTime/7.5:l?Math.min(1,e.tracking/1.325):a?1:e.cached||e.hold;xe("echoProgress").hidden=!!r||n==="return"||n==="home",xe("echoFill").style.width=100*u+"%",es("echoValue",i?(7.5-e.readTime).toFixed(1)+"초":n==="home"?e.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(u*100)+"%");for(let h=0;h<3;h++)xe("packets").children[h].classList.toggle("read",h<e.index)}function Sc(t,e,o){let n=t.echo,a=n.primary==="station";xe("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":a?"한 층의 불빛":"막차는 간다",es("story","유령 주파수  ·  "+re[n.primary].name+" 우선  ·  "+t.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let s=(a?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([l,p])=>'<div class="quote"><span class="portrait" data-face="'+_r[l].tile+'"></span><div><b>'+_r[l].name+"</b><p>"+p+"</p></div></div>").join(""),c=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",r='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+c+"</p></div></div>",f=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",t.mission.collisions],["다시 수신",n.faults+n.retries]]);xe("outcome").innerHTML=s+r+f+e}var Pc=["ok.1dy.24a.2tg.3w8.4nm.590.5zi.6ku.78a~ABcikgPBc6kgQBeSkgQBgikgQBjykgfBsakgfB4CkgfCGqkggCYakgbCpSkgjDA6kg_Dr6kg-EWSkg-FAikg_FrikgtGKSkeIGPqoaJGVyxWQGgjGXNGpTSaPGzjadTHAbff-HqzhhLHyTcmMH6bOrUIIC3nUIVqrjXIlamhnJACkgMJIKfnMJQSRrTJdR6nUJq5ujXJ6hohnKVJng-K_hmgbLR5ngJLYBpcOLhh2VNLqSHXMLyaTaOL76bcPMGKgeVMUajf_M_akgUNMakgKNS6nbNNbi0VTNoTMYMNwbVbNN5TbdmOTLhg-O9jhg_PojhgsQGjhiJQMrcmJQSzSrIQYLFvLQfiuyKQmSYwIQrqKtMQzx6oNQ8pxkYRNBphnRnpng-SR5mg_S85mglTWBmgZTl5mgaT0xmgJT55pbNUBZ1UPUKCIVMUQyUZOUYaccQUgigeVUqSjfbU1SkgjVBKkgTVHKkgLVKyhqHVNabvJVQyQyRVXh8tNVdByoNVjBskSVsBohSV2BngdWHpmgZWYZmgIWdxodIWjRtYJWpR4VVW3aRZMW_qZcNXIaeeXXYKifnXyykg_Ydykg-ZICkg_ZzCkg-adakgxa-6kgObIapaNbRK4VUberPZNbnbYcQbybde-ccbhgZcsDhgMczbdmNc7zOuNdES0yPdOSTvNdXB_qPdhRylTduRqi_eZRmg-fDpmg_fuhmgMf2xraNf_h5VTgMSQZTgZKcdYgpiifmhDikg_huikgLh2CkgLh9ioaOiG64VOiQbJYMiYjUbYiozdemjCzhg_jtzhgOj3TelNkALQrSkMa6oRkX6ukeksamhKkzSilMk7aWrLlC6HqNlLx5nOlVRwkPlfhqiUltJniKlz5hoLl7ZTrUmJA8nWmYAvjYmoYrhmnCYpg_ntYpg-oXopgUolQpeLosowYNo1JBSSo_xkNNpHB8QNpN6NVJpSyYSKpYapPSpi7GVMpqDSZNpyTacQp87efVqLThg_q2LhghrMzigdrgjjgLroDihLrvjemOr5DNrOsCi8oNsLSxlYsbqoins2SkgbtIykgKtPqikKtWaboPtgiIqOtp55nNtyxxkQt9priUuLRoh-u1pmg-vf5mg_wK5mgmwk5mhYw1Rkg","nq.1d4.23i.2ss.3ve.4my.58e.5yw.6k6.77m~ABcikgPBdCkgQBeqkgQBhakgQBlKkgPBpqkgPBvCkgQB1ikgQB9CkgeCNCkggCgqkg-DKqkg_D1qkg-Ef6kg-FKKkg_F1KkgLF8qleIGCCpaOGLa5VPGVjLYOGfDWbYGvbefnHJ7hguHpThhIHuzelIH0LWqSIAa_pMIIi0mOISKsjSIeanhaIwKkgKI3CilNI_yVrNJIqEqNJRh3mNJaZvkQJlRqiUJy5oh-KdJmg-LHhmgNLQZngMLYhraNLhR6VNLqCKXMLyKVaYMCagemMcSjg_NGqkgKNM6leINSCpZNNai4VQNlTMYPNvbXcYN_zefmOZrhg-PEDhg_Pu7hgaQArhgLQILelMQQTRsNQZC5xQQjyWwNQsiBqPQ2pzlSRC5riXRSpohoRt5mg-SYRmg_TDJmgiTZ5mgcTqpmgNTx5mgLT4BqZOUAJ6TNUHiLWLUNqVZMUUCbbNUaqgdTUjiifTUrijgcU1ykgiVAykgIVDSkhIVF6hpHVIicvJVMCRyPVR5_uPVYRyoYVkJpiTVupngTV6BmguWYpnfIWeJqbIWjhxWRWu6HXNW3yUaPXB6cdSXOKhf-X4akg_Yjakg-ZNykg-Z4Ckg-aiSkgma8SkgGbASleJbGaqZKbNK1VPbXTIXNbgDUbPbqTbdTb3LffmcQ7hgYcgThgOcojhgFcrjhjMcyzZpMc6bHwMdCKtzIdHibxNdQSFrNdZB2nQdkBtjUdxpph_ecpmg-fG5mgzfppmgLfxJpbPf7R5VVgJaSZNgSSacOgbyfeXgrajfnhGCkg-hwSkgNh5KoaNiB63VSiODMYSiaTZcYiqjffmjEjhg4jqrhgHjvjgjJj1raoLj9DNrUkKq2nWkZqqjWkoqmhKkviimNk4SUrSlEh9oVlSxukbllRohOluxhnMl25TrUmEg8nOmOAykQmZAti-nDQpg_nuQpg-oYgpgPoioqdMoqw0WIov4_SJo1ZQOSo_p0OJpEiCSKpJ6OVJpOyZSLpU6sPNpcrCULpjTPYLpqTXbNpy7demqMzhg_q3zhghrOTigdriDjgNrq7fmNrzrQrSr_66oSsMKtkYscimhns3KkgVtFakgLtM6hlOtWaTqQthKAoNtqB1lNtyxujkuLZng-u1pmg-vf5mg_wK5mgmwkxmhYw1Jkg","o4.1di.23y.2t6.3w0.4ni.58w.5ze.6ke.77s~ABcikgPBdCkgQBeakgQBg6kgQBkSkgPBoakgQBtqkgfB6KkgeCJSkggCcKkg-DF6kg_Dw6kg-EbKkg-FFikg_FwikgYGA6kgJGHCmcOGQi0VPGajHXMGirSaOGsLadlHFbgg-HvzhgMH37cmMIADOrTINC4nTIZ6sjSImSnhaI4CkgJI-KikJJESbpKJLCOrLJSiApKJZZ3mOJi5vjSJvJph-KZhmg-LD5mgMLMBmgMLUJraOLdp7VNLmaLXMLuiWbYL-6gemMYyjg_NDakgWNRKkgKNXSnbNNfi0VRNq7KYMNzDUbNN77adlOVLgg-O_bhg_PqbhgZP7jhgLQDDelNQL7PsNQUi3yQQfSUvNQoCAqPQyRylSQ-hriXRORohoRphmg-ST5mg_S-5mgkTXJmgaTnZmgcT25mgJT7xobNUDB0UMUJyEUNURCRYOUYabbQUgageUUpqjfcU0ykgiVASkgXVHakgKVKqhpHVNKcvIVQSSyPVWKAvNVbp0pNVhptlSVqxohSV05ngbWFpmgjWdRnfLWkxsZLWsJ5VUW5qRZVXH6ddXXXqifnXySkg_YdSkg-ZHqkg-Zx6kg-acSkg2bBKkgJbHSmcIbMqsYIbSC1VVbgLOZMboTXcNbxLceYcBjgfmcbLhgdctLhgKczLflMc6rUsMdCa_xJdISqzJdOSXwMdWaDrOdf51mSdsJsiXd75ohoeXRng-fBhmgxfjBmgNfr5raNf0p5VVgCySZNgLqacQgWige-hAykg_hrykfLhzSpaMh7a3VTiILNZUiVzadYimLffmjADhg_jrDhgNjz7hiJj6LcmOkDrMrNkMa8oNkVSxlQkgSqiUkt6mhIkzakkJk5icpKlASPrMlIaApLlP52mXlfpriIllBnmIlqhfqHlvRVsLl2xGqMl-46nOmIgykSmUwsh-m_Apg_nqApg-oUYpgXokApgLorYtbNo0A7UPo9JWOkpRieNMpY63RHpdbDUIpibMXLppzWbNpyjcdmqMjhg_q3bhghrODigdrhzjhMrqDdnMryDPrTr-64nTsL6sjYscSmhns26kgStDKkgMtLagmOtU6RqSthB8nNtpxzlNtyptjkuLRng-u1hmg-vf5mg_wK5mgmwk5mhYw1Rkg"];var Bc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Cc=qe[qe.length-1].z,Lc=250,Ir=10800,Yf=3600*60;function qc(t){return t.map(e=>(e.tick*2+ +e.miss).toString(36)).join(".")}function rs(t){if(typeof t!="string"||t.length>52||!/^[a-z0-9.]+$/.test(t))return null;let e=t.split(".");if(e.length!==qe.length)return null;let o=0,n=0,a=[];for(let i=0;i<e.length;i++){let s=parseInt(e[i],36),c=Math.floor(s/2),r=!!(s%2),f=qe[i].z-(i?qe[i-1].z:74);if(!Number.isSafeInteger(s)||s.toString(36)!==e[i]||c-o<Math.floor(f*.88)||c>Yf)return null;n+=r?300:0,a.push({tick:c,miss:r,total:c+n}),o=c}return a}function as(t){return[t.x,t.z,Vt(Math.PI,t.a)]}function Uo(t){return Bc[t&63]}function os(t,e){let o="",n=0;function a(c){let[r,f,l]=t[c],p=Math.round(f*10),u=Math.round((r-ut(f))*16)+256,h=Math.round(Vt(be(f),l)*70)+32;return!Number.isFinite(p+u+h)||p<0||p>=32768||u<0||u>=512||h<0||h>=64||c-n>63?!1:(o+=Uo(c-n)+Uo(p>>9)+Uo(p>>3)+Uo(p<<3|u>>6)+Uo(u)+Uo(h),n=c,o.length<=6*Lc)}let i=t.length-1;if(!a(0))return"";let s=[i];for(;s.length;){let c=s.pop(),r=c-n,f=e,l=-1,[p,u,h]=t[n],[d,m,g]=t[c];if(r>63){let x=Math.ceil(r/63);l=n+Math.round(r*Math.floor(x/2)/x)}else for(let x=n+1;x<c;x++){let b=(x-n)/r,[v,y,w]=t[x],M=Math.max(Math.abs(v-p-b*(d-p))/.1,Math.abs(y-u-b*(m-u))/.34,Math.abs(w-h-b*(g-h))/.024);M>f&&(f=M,l=x)}if(l>=0)s.push(c,l);else if(!a(c))return""}return o}function jc(t){return!t||t.length<2||t.length>Ir+1?"":os(t,1)||os(t,1.6)||os(t,2.2)}function ns(t,e){return(e.z-t.z)/(e.t-t.t)}function ss(t,e){if(!e||typeof t!="string"||t.length>Lc*6||t.length<12||t.length%6||!/^[\w-]+$/.test(t))return null;let o=[],n=0,a,i=s=>Bc.indexOf(t[s]);for(let s=0;s<t.length;s+=6){let c=i(s),r=((i(s+1)<<9)+(i(s+2)<<3)+(i(s+3)>>3))/10,f=(((i(s+3)&7)<<6)+i(s+4)-256)/16,l=ut(r)+f,p=be(r)+(i(s+5)-32)/70;if(n+=c,a){if(!c||n>Ir||r<50||r>Cc+1.5||r<a.z||f>-.3||Math.hypot(l-a.x,r-a.z)>c*1.14+.16)return null}else if(c||r!==74||Math.abs(f+5.75)>.1)return null;a={x:l,z:r,a:p,t:n,v:0},o.push(a)}if(n!==e.at(-1).tick||Math.abs(a.z-Cc)>1.2)return null;for(let s=1;s<o.length-1;s++){let c=ns(o[s-1],o[s]),r=ns(o[s],o[s+1]);c>0&&r>0&&(o[s].v=2*c*r/(c+r))}a.v=ns(o.at(-2),a);for(let[s,c]of e.entries()){let r=is(o,c.tick);if(!r||Math.abs(r.z-qe[s].z)>3.5)return null}return o}function Ic(t,e,o,n,a,i){let s=e-t,c=((1-a)*(o-s)+a*(s-n))*a*(1-a);return t+s*a+Math.max(-i,Math.min(i,c))}function is(t,e){if(!t||!Number.isFinite(e)||e<0||e>t.at(-1).t)return null;let o=0,n=t.length-1;for(;n-o>1;){let l=o+n>>1;t[l].t>e?n=l:o=l}let a=t[o],i=t[n],s=i.t-a.t,c=(e-a.t)/s,r=Ic(a.z,i.z,a.v*s,i.v*s,c,.19);return{x:Ic(a.x,i.x,-Math.tan(a.a)*a.v*s,-Math.tan(i.a)*i.v*s,c,.064),z:r,a:Math.PI+a.a+(i.a-a.a)*c}}var Dc=t=>"nightline-pace-1-"+t,Xe=t=>(t/60).toFixed(2);function cs(t,e,o,n){if(!o)return"";let a=new URL(t),i=e.vehicleId,s=new URLSearchParams({mission:"pace",ride:xs[i],paint:e.paint[i]});return e.lighting===2&&e.precip===3&&s.set("weather","shower"),e.lighting===1&&e.precip===1&&s.set("weather","sunset"),n&&s.set("lite","1"),a.search=s.toString(),a.hash="lap="+o,a.href}function Br(t,e="friend"){if(typeof t!="string"||t.length>1560)return null;let[o,n,a]=t.split("~"),i=rs(o);if(!i||a!==void 0)return null;let s=n?ss(n,i):null;return{key:s?t:o,kind:e,splits:i,frames:s,total:i.at(-1).total}}function ls(t,e){try{return Br(e.getItem(Dc(t)),"best")}catch{return null}}function fs(t){return/^#lap=[\w.~-]+$/.test(t)&&t.length<=1565?Br(t.slice(5)):null}function Gc(t,e,o,n){if(!e)throw Error("Missing pace line");t.startTrial(!1);let a=t.vehicleId,i=[],s=[as(t)],c=o||e,r=ls(a,n);return t.pace={car:a,rival:c,prior:r,splits:i,line:e,delta:null,lastTick:0,hide:!1,label:c.kind==="friend"?"친구":c.kind==="best"?"나":"별",toggle(l){this.rival.frames?(this.hide=!this.hide,l.notify(this.hide?"기록차 꺼짐":"기록차 켜짐 · 충돌 없음")):l.notify("목표 "+Xe(this.rival.total)+"초")},words(l){let p=this.delta,u=c.kind==="best"?"내 기록":this.label+"의 기록",h=(l.time+l.penalties).toFixed(1)+"초";return[l.gate+1+" / 10　·　삼성역",p===null?u+" "+Xe(c.total)+"초":p===0?"같은 기록":Xe(Math.abs(p))+"초 "+(p<0?"앞섬":"뒤짐"),l.moving?"합계 "+h+"　벌점 +"+l.penalties:"출발하면 측정  ·  누락 +5초"]},sample(l){!s||!l.moving||(s.length>Ir||l.mission.recoveryCount||l.vehicleId!==a?s=null:s.push(as(l)))},stamp(l,p){let u=Math.round(l.time*60),h=u+l.penalties*60,d=i.length;i.push({tick:u,miss:p,total:h}),this.delta=h-c.splits[d].total,this.lastTick=u},finish(l){let p=qc(i),u=rs(p),h=i.at(-1).total,d=l.vehicleId===a&&!l.mission.recoveryCount;if(this.won=h<c.total,this.record=d&&(!r||h<r.total),this.booked=!1,this.saved=!1,this.key="",u&&l.vehicleId===a){let m=jc(s),g=ss(m,u);if(this.key=p+(g?"~"+m:""),this.hasTrail=!!g,this.record)try{n.setItem(Dc(a),this.key),this.saved=!0}catch{}}s=null,d&&h<e.total&&l.hits===qe.length&&!l.mission.collisions&&(this.booked=!0,l.reward(24,!0))}}}var Vc={getItem(t){return localStorage.getItem(t)},setItem(t,e){localStorage.setItem(t,e)}};function Kf(t,e="line",o=""){let n=Br(Pc[t.vehicleId],"line"),a=e==="again"&&t.pace?.car===t.vehicleId?t.pace.rival:e==="best"?ls(t.vehicleId,Vc):e==="link"?fs(o):null;return Gc(t,n,a,Vc)}function Zf(t,e,o){let n=t.cabin,a=[];n.updateWorldMatrix(!0,!0);let i=new It().copy(n.matrixWorld).invert(),s=(l,p)=>{let u=new nt;for(let h of["position","normal"])u.setAttribute(h,l.attributes[h]);l.index&&u.setIndex(l.index),a.push({geometry:u,matrix:p})};n.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.normal||l.isSkinnedMesh||l.isInstancedMesh)return;let p=l.material;p!==t.paint&&!(p.transparent&&p.opacity>.12&&!p.map&&!p.isMeshBasicMaterial)||s(l.geometry,new It().multiplyMatrices(i,l.matrixWorld))});let c=Ko[e];for(let l of[c.front,c.back]){let{radius:p,width:u}=Ps(c,l),h=l>0?c.rearTrack:c.frontTrack,d=new Jt(p,p,u,28).rotateZ(Math.PI/2);for(let m of[-1,1])s(d,new It().makeTranslation(m*h,p,l))}let r=Ds(a),f=new U(r,o);return f.name="Eastbound recording",f.renderOrder=7,f}function Xf(){return new Lt({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`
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
    }`})}function ps(t,e){let o=document.createElement("canvas");o.width=t,o.height=e;let n=new io(o);return n.colorSpace=Ne,{ctx:o.getContext("2d"),texture:n}}function hs(t,e,o,n,a,i,s,c=!1){let r=new U(new pt(o,n),new ot({map:e,depthWrite:!1,transparent:!0,side:Y}));return r.position.set(a,i,s),r.rotation.y=Math.PI,c&&(r.rotation.x=-Math.PI/2),t.add(r),r}function Jf(){let t=new Z;t.name="219 · timed gate";let{ctx:e,texture:o}=ps(768,144),n=hs(t,o,7.96,1.49,0,5.1,0),a=ps(512,256),i=a.ctx,s=i.createLinearGradient(0,0,0,256);s.addColorStop(0,"#c7ff58a8"),s.addColorStop(.56,"#bfff671e"),s.addColorStop(1,"#bfff6700"),i.fillStyle=s,i.fillRect(0,0,512,256),i.fillStyle="#edffae",i.fillRect(0,2,512,8),i.fillRect(0,16,512,3);for(let u=0;u<3;u++)i.strokeStyle="rgba(222,255,157,"+(1-u*.28)+")",i.lineWidth=8,i.beginPath(),i.moveTo(160,80+u*70),i.lineTo(256,38+u*70),i.lineTo(352,80+u*70),i.stroke();hs(t,a.texture,7.18,5.2,0,.039,-2.58,!0);let c=ps(128,512),r=c.ctx,f=r.createLinearGradient(0,0,128,0);for(let[u,h]of[[0,0],[.25,.17],[.4,.54],[.5,.98],[.6,.54],[.75,.17],[1,0]])f.addColorStop(u,"rgba(192,255,75,"+h+")");r.fillStyle=f,r.fillRect(0,0,128,512);for(let u of[-1,1])hs(t,c.texture,1.16,5,u*3.6,2.5,-.012);let l=-1;function p(u){if(u===l)return;l=u;let h=u===qe.length-1;e.clearRect(0,0,768,144),e.fillStyle=h?"#ffdb55":"#d5ff57",e.beginPath(),e.roundRect(4,9,760,128,38),e.fill(),e.fillStyle="#12182a",e.beginPath(),e.roundRect(12,17,744,112,32),e.fill(),e.textAlign="center",e.textBaseline="middle",e.fillStyle=h?"#ffdb55":"#d5ff57",e.font="900 italic 91px Arial",e.fillText(h?"FINISH":"0"+(u+1),384,79);for(let d of[-1,1]){if(e.save(),e.translate(384,0),e.scale(d,1),h)for(let m=0;m<5;m++)for(let g=0;g<4;g++)(m+g)%2===0&&e.fillRect(205+m*25,23+g*25,25,25);else{e.beginPath(),e.roundRect(128,68,107,9,4),e.fill();for(let m of[258,303])e.beginPath(),e.moveTo(m,28),e.lineTo(m+26,28),e.lineTo(m+1,73),e.lineTo(m+26,118),e.lineTo(m,118),e.lineTo(m-25,73),e.fill()}e.restore()}n.material.map.needsUpdate=!0}return{gate:t,reset:p}}function $f(t,e){let o=Xf(),n=[],{gate:a,reset:i}=Jf();e.add(a);let s;return function(r,f,l,p){s&&(s.visible=!1);let u=r.stage===5&&r.pace;if(a.visible=!!u,!u||(i(r.gate),u.hide))return;let h=u.rival.frames,d=is(h,l);if(!d)return;let m=Math.hypot(d.x-r.x,d.z-r.z);m<2.6||m>132||d.z<r.z-22||(s=n[r.vehicleId],s||(s=n[r.vehicleId]=Zf(f,r.vehicleId,o),t.add(s)),s.visible=!0,o.uniforms.fade.value=L((m-2.6)/4,0,1)*L((132-m)/33,0,1)*(p?.78:1),s.position.set(d.x,.028,d.z),s.rotation.y=-d.a)}}var Rc=`#paceStrip {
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
`;var no=t=>document.getElementById(t),Eo=(t,e)=>{t.textContent!==e&&(t.textContent=e)},Pn,Ve,_c,p0,Nc,Wc,Lr=0;function Fc(){if(Ve)return;let t=document.createElement("style");t.textContent=Rc,document.head.append(t),Ve=document.createElement("div"),Ve.id="paceStrip",Ve.setAttribute("aria-hidden","true"),_c=Array.from({length:10},()=>Ve.appendChild(document.createElement("i"))),no("mission").append(Ve),p0=wt(no("hud"),"aside"),p0.id="paceIntro",p0.setAttribute("role","status");let e=wt(p0,"span","portrait");e.dataset.face="1";let o=wt(p0,"div");Nc=wt(o,"b"),Wc=wt(o,"p")}function ep(t){if(!t.pace&&!Ve)return;let e=t.stage===5&&t.pace;if(e&&!Ve&&Fc(),!!Ve){if(!e){Pn&&(Pn=null,Ve.hidden=p0.hidden=!0,document.body.classList.remove("pacing"));return}if(p0.hidden!==t.moving&&(p0.hidden=t.moving),!(e===Pn&&Lr===t.gate)){if(Ve.hidden=!1,document.body.classList.add("pacing"),e!==Pn){let o=e.rival.kind==="line",n=e.rival.kind==="friend";p0.querySelector("span").hidden=!o,Eo(Nc,o?"윤별　·　야간 연습":n?"친구의 도전":"내 최고 기록에 도전"),Eo(Wc,o?"언니, 파란 차가 내 기록이야. 삼성역에서 만나!":e.rival.frames?"파란 차와 함께 연두색 문 열 개를 지나세요.":"게이트마다 두 기록의 차이를 알려 드려요.")}Pn=e,Lr=t.gate,_c.forEach((o,n)=>o.className=n>Lr?"":n===Lr?"pending":e.splits[n].miss?"miss":"ok")}}}function wt(t,e,o,n){let a=document.createElement(e);return n!==void 0&&(a.textContent=n),o&&(a.className=o),t.append(a),a}function us(t,e,o,n){let a=wt(t,"button",null,o);return a.id=e,a.type="button",a.onclick=n,a}var Hc=t=>t===0?"동점":Xe(Math.abs(t))+"초 "+(t<0?"앞섬":"뒤짐");function op(t,e,{begin:o,copy:n,cancelCopy:a,address:i,lite:s}){let c=t.pace,r=no("panel"),f=!!(c&&t.trialResult&&e==="end");if(r.classList.toggle("paceEnd",f),!c||(e==="pause"&&t.stage===5&&Eo(no("story"),"역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. "+(c.rival.frames?"파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. ":"친구가 보낸 구간 시간을 기준으로 비교합니다. ")+"차를 교체하면 새 기록을 시작합니다."),!f))return;no("shareGame").hidden=!0,Fc();let l=c.rival,p=c.splits.at(-1).total,u=l.kind==="best"?"내 최고 기록":c.label+"의 기록",h=c.record&&c.saved;Eo(r.querySelector("h2"),h&&c.prior?"최고 기록 경신":"삼성역 도착");let d=p===l.total?"같은 시간에 도착했어요":p<l.total?"조금 빠른 걸? 다음엔 운전도 부탁할게.":t.hits<10?"문을 놓치지 마. 하나에 오 초야!":t.mission.collisions?"부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.":t.mission.boosts?"한 번 더 달릴까? 가로등 켜지는 길을 따라와.":"길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!";Eo(no("story"),l.kind==="line"?"윤별　“"+d+"”":u+"과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.");let m=no("outcome"),g=m.querySelector(".reward");m.replaceChildren();let x=wt(m,"section","paceCard"),b=wt(x,"div","raceHead"),v=wt(b,"div");wt(v,"span","",t.vehicle.name+"　·　"+t.hits+" / 10 성공"),wt(v,"b","",Xe(p)+"초");let y=wt(b,"div");wt(y,"span","",u+"  "+Xe(l.total)+"초"),wt(y,"b",p<=l.total?"ahead":"behind",Hc(p-l.total));let w=wt(x,"div","paceGates");w.setAttribute("role","group"),w.setAttribute("aria-label","구간별 기록");let M=wt(x,"div","paceDetail"),k=P=>{let S=c.splits[P],z=S.total-l.splits[P].total;Eo(M,P+1+"번 "+(S.miss?"누락 +5초":"통과")+"　"+Xe(S.total)+"초　·　"+Hc(z));for(let[A,B]of[...w.children].entries())B.setAttribute("aria-pressed",String(A===P))};for(let[P,S]of c.splits.entries()){let z=wt(w,"button",S.miss?"failed":S.total<=l.splits[P].total?"early":"late",P+1);z.setAttribute("aria-label",P+1+"번 "+(S.miss?"게이트 누락":"게이트 통과")),z.onclick=()=>k(P)}if(k(9),wt(x,"p","paceTotal","주행 "+Xe(p-t.penalties*60)+"초 + 벌점 "+t.penalties+"초　·　충돌 "+t.mission.collisions+"회"),g)m.append(g);else if(!c.booked){let P=t.mission.collisions?"충돌 없이 완주하기":t.mission.recoveryCount?"도로 복귀 없이 완주하기":t.hits<10?"빠진 게이트 채우기":Xe(c.line.total)+"초 안에 들어오기";wt(m,"p","paceTip","빛보다 한 발　·　"+P)}let T=wt(m,"div","paceActions"),C=wt(T,"div","paceAgain");if(us(C,"paceRetry","다시 달리기",()=>o("again")),(h||c.prior)&&us(C,"paceBest","내 기록과 대결",()=>o("best")),c.key){let P=cs(i,t,c.key,s),S=cs(i,t,c.key.split("~",1)[0],s),z=P,A=us(T,"paceShare","도전 링크 복사",()=>n(z,A));if(A.setAttribute("aria-live","polite"),c.hasTrail){let B=wt(T,"label","shareTrace"),I=wt(B,"input");I.type="checkbox",I.id="shareTrace",I.checked=!0,wt(B,"span",null,"게임 속 주행 경로 포함");let G=wt(T,"p","paceNote","차와 구간 시간도 함께 보내요.");I.onchange=()=>{a(),z=I.checked?P:S,A.textContent=I.checked?"도전 링크 복사":"짧은 링크 복사",G.textContent=I.checked?"차와 구간 시간도 함께 보내요.":"차와 구간 시간만 보내요."}}else wt(T,"p","paceNote","차와 구간 시간만 공유해요.")}c.record&&!c.saved&&wt(m,"p","paceNote","기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.")}export{mf as alleyDecor,Y2 as callCamera,Q2 as callHUD,k2 as castView,_2 as createGarage,ma as createHead,Sl as drivingSuit,rf as echoScene,gr as equipWheel,bf as hallMap,t2 as lineMotion,Kf as openPace,Df as openSummer,ep as paceHud,op as pacePanel,$f as paceScene,J2 as paperCamera,X2 as paperScene,O2 as poseLastCall,fs as readChallenge,w2 as runner,Gl as seatedAscent,jf as steelScene,Ac as stories,Wf as summerHUD,Ef as summerPanel,Hf as summerScene};
