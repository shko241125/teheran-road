import{A as Va,C as se,D as Da,E as c0,F as Qo,G as l0,I as Fa,J as Qa,a as ua,c as za,d as zo,e as Sa,g as we,h as Vt,i as Po,j as Sn,k as ut,l as Pa,m as Ca,n as be,p as Qe,q as Ga,z as Ha}from"./chunk-5V7XNPRN.js";import{a as xa}from"./chunk-OQY3ICPB.js";import{A as To,B as Wa,C as s0,K as Na,b as o0,c as Je,d as Ie,m as it,o as r0,p as Ta}from"./chunk-RWOZ76SI.js";import{N as An,O as _e,P as et,i as bo,j as go,x as n0}from"./chunk-YVPOBL6S.js";import"./chunk-M7BUWPKM.js";import{j as ie,n as Y,o as Fe,u as xe}from"./chunk-RDQVKA6J.js";import{a as Ea,b as Ua,c as es,d as f0,e as p0}from"./chunk-JTPQJNBW.js";import{A as Le,E as Cn,F as Oe,g as Ia,h as La,k as qa,s as Ra,t as Ba,u as ja,v as ue,w as Pn,x as Ke,y as V,z as ne}from"./chunk-RDUESX5L.js";import{a as Fo,b as Aa}from"./chunk-PG3SWBTU.js";import{A as gn,Aa as Tn,B as De,Ba as ko,D as ya,Fa as a0,H as Xe,Ha as So,Ia as zn,J as yn,L as va,N as $,O as xo,Pa as i0,Q as Ee,R as X,Ra as ge,Sa as Co,T as vn,V as O,X as Mn,_ as Ma,a as Ye,aa as he,b as ba,ba as wn,c as Q,ca as Te,e as un,ea as F,f as ga,fa as Ue,g as uo,ga as rt,ha as wa,j as Uo,ja as me,k as mn,ka as Nt,l as xn,la as kn,ma as Gt,oa as yo,pa as $e,qa as vo,ra as Ne,s as at,sa as Tt,t as bn,ta as zt,u as Wt,ua as Mo,v as J,va as St,wa as Pt,xa as Ht,y as mo,ya as ka,za as wo}from"./chunk-LEFT4V5S.js";import{a as $i,d as kt,e as t0,f as ma,h as E,i as P}from"./chunk-ESC5ABED.js";var d0=(e,t)=>1-Math.exp(-e*t),ts={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Ka(){let e=0,t,o=0,n=0,a=0,r=0,i=0;return(s,c,f,l=0)=>{let p=f?.jump||ts,h=f?.dodge,d=h?.side||0,x=h?.load||0,u=h?.reach||0,b=h?.plant||0,m=h?.trail||0,g=f?.heading,v=t===void 0?0:xe(t,g??0);t=g;let M=f?.reset||Math.abs(v)>.81,T=P(Math.abs(c)/2.16,0,1),z=P((Math.abs(c)-1.71)/4.64,0,1),C=M?0:P(v/Math.max(1e-5,s*2.65),-1,1),L=P((c-e)/Math.max(s*18,.001),-1,1),A=Math.abs(c)<Math.abs(e)?Math.abs(L):0;M&&(n=0,a=0,o=0,i=0),e=c,o+=((M?0:L)-o)*d0(s,17.82),n+=(C-n)*d0(s,9.32),a+=(C-a)*d0(s,19.46),i=Math.max(i*Math.exp(-s*7.72),A);let k=Math.abs(n)*(1-T);r+=s*(Math.min(Math.abs(C)+.29,1.17)*1.378),r-=Math.floor(r);let S=(1-l)*(1-p.tuck),I=(.038*i+.025*Math.abs(o)+.019*Math.abs(n)*z+.034*k)*S;return{dodge:h,shift:d*(.052*u-.058*x+.026*m),sink:I+.141*x+.147*u+.166*b+.061*m+.124*p.launch+.194*p.land,pitch:(-.169*o+.024*i)*S-.183*p.launch-.254*p.land-.18*p.tuck-.193*x-.249*u-.189*b,headTurn:-.276*a*S-d*(.371*x+.243*u-.099*b),twist:-.163*n*S+.241*p.tuck*p.lead+d*(.283*x-.412*u+.213*b),roll:-n*(.058+.064*T+.182*z)*S+d*(.092*x-.367*u+.174*b),look:a*S+d*(x+.46*u-.17*b),pivot:k,transfer:r,bank:n*S,spring:.197*p.launch+.71*p.tuck+.292*p.land+.67*u+.42*b,jump:p}}}function Oa(e,t,o){let{jump:n,pivot:a,transfer:r,bank:i}=e,s=(r+(t===1?.5:0))%1,c=a*Math.pow(Math.max(0,Math.sin(2*Math.PI*s)),1.64),f=t===n.lead,l=n.tuck**1.14,p=n.launch,h=n.land,d=P(p+h+l*1.45,0,1),x=o*(1-d)+(f?-.244:.186)*l+t*(.061*p-.056*h)+t*i*a*Math.sin(s*2*Math.PI)*.066,u=(f?.362:.226)*l+c*.089,b=-(f?.23:.809)*l-c*.103;return{z:x,y:u,toe:b,settle:d,contact:!n.air&&c<.001,turn:i*a*(s-.5)*.37}}var Ko=e=>e*e*(3-2*e),Ge=.416,qe=.395;function _a(e){return .4-.04*P(e-2.5,0,1)-.03*P(e-3.5,0,1)-.087*P((e-4.5)/1.85,0,1)}function Za(e){let t=P((e-2.36)/3.99,0,1),o=Ko(P((e-2.35)/.15,0,1)),n=(1.427+t*1.693+.173*o*(1-t))*P(.48+e*.321,.48,1),a=(1-o)*.515+o*_a(e);return{sprint:t,stride:n,contact:a,run:o,speed:e}}function Ya(e,t,o){let n=e*2-Math.floor(e*2),a=.85+.077*Math.sin(n*Math.PI)**2,r=2.36+3.99*t,i=Ko(P((r-2.36)/.14,0,1)),s=_a(r),c=.847-.057*t,l=(.868-.036*P((r-2.5)/2,0,1)+.005*P((r-4.5)/1.85,0,1)-c)/(1-Math.cos(s*Math.PI*2)),p=c+l*(1-Math.cos((n-s)*Math.PI*2));return .935+o*((1-i)*a+i*p-.935-.017*i*(1-i))}function Xa(e,t,o,n,a,r=0,i=0,s=null){let{stride:c,contact:f,sprint:l}=e,p=(t+(o===1?0:.5))%1,h=c*f*.5,d,x=0,u=0;if(p<f)d=(p/f-.5)*f*c;else{let S=(p-f)/(1-f),I=Math.sin(S*Math.PI),R=Math.min(1.87,(1-f)*c);d=h*(1-2*Ko(S))+R*(2*S-1)*S*(S-1);let G=Math.sin(Math.pow(S,.731)*Math.PI);if(x=.102*I+.282*l*G**1.343,e.run>0){let K=P((e.speed-2.5)*.5,0,1),N=.692-.022*K-.019*P((e.speed-4.5)/1.85,0,1),H=p<N?(p-f)/(N-f):(1-p)/(1-N),D=Math.sin(Math.PI*.5*H)**2,oe=.17+((92+27*K+12*P((e.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*D,ye=Ge*Ge+qe*qe+2*Ge*qe*Math.cos(oe),Be=.173-.025*K,ae=Math.sin(Math.PI*S);d+=e.run*(Be-d)*D*(.87-.75*Ko(P((p-N)/.236,0,1)));let le=a-.13-Math.sqrt(Math.max(.018,ye-d*d)),tt=Ko(P(Math.min(p-f,1-p)/.125,0,1));x+=(Math.max(.086*ae,le)-x)*e.run*tt}u=Math.max(-.438*I-.605*l*G+.201*Math.sin((S-.561)*Math.PI*2)*I,-x*4.24)}d=((d-i*.086)*n+.296*i*o+.081*o*Math.sin(r))/Math.cos(r),u*=n;let b=n*x,m=0,g=0,y=!0;if(s){let S=Oa(s,o,d);d=S.z,b=b*(1-S.settle)+S.y,m=S.toe,g=S.turn,y=S.contact,u=u*(1-S.settle)+m}let v=s?.dodge,M=0;if(s?.ready&&(M+=o*.051*s.ready-.027*s.rest,d+=o*.104*s.ready),v){let S=o===v.side,I=P(v.load+v.reach+v.trail+v.plant,0,1);M=o*(S?.031*v.load+.295*v.reach+.16*v.plant:.127*v.load+.213*v.reach+.11*v.trail),d=d*(1-.88*I)+(S?-.106:.151)*I,b=b*(1-I)+(S?.142*v.reach:.179*v.trail),u=u*(1-I)-(S?.062*v.reach:.351*v.trail),y=b<.007,g=v.side*(S?.226:.487)*I}let T=Math.sqrt(Math.max(.001,(Ge+qe-.002)**2-d*d)),z=a-.031-.099-b,C=Math.min(T,M?Math.hypot(z,M):z),L=M?Math.atan2(M,z):0,A=Math.acos(P((C*C+d*d-Ge*Ge-qe*qe)/(2*Ge*qe),-1,1)),k=Math.atan2(-d,C)+Math.atan2(qe*Math.sin(A),Ge+qe*Math.cos(A));return{phase:p,support:p<f&&y,turning:g,spread:L,lateral:M,plantar:b,z:d,y:C,pitch:u,thigh:k,knee:-A,ankle:u+A-k,lift:x}}var os=new Xe,Ja=new Wt,Oo=new J;function ns(e){let t=[];for(let o of e.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let a=0;a<n.count;a++)Oo.fromBufferAttribute(n,a).applyMatrix4(o.matrix),Oo.y<.046&&t.push(Oo.x,Oo.y,Oo.z)}return new Float32Array(t)}function as(e,t,o){let{thigh:n,shin:a,foot:r}=o;n.updateMatrix(),a.updateMatrix(),r.updateMatrix();let i=os.copy(t.matrix).multiply(n.matrix).multiply(a.matrix).multiply(r.matrix).elements,s=o.sole??(o.sole=ns(r)),c=e.u+e.across*i[12]+e.back*i[14],f=e.across*i[0]+e.back*i[2],l=e.across*i[4]+e.back*i[6],p=e.across*i[8]+e.back*i[10],h=e.base+.009+i[13],d=2;for(let x=0;x<s.length;x+=3){let u=s[x],b=s[x+1],m=s[x+2],g=c+f*u+l*b+p*m;d=Math.min(d,h+i[1]*u+i[5]*b+i[9]*m-n0(g))}return d}function $a(e,t,o,n,a){let r=Math.sign(-o.back),i=Math.abs(o.back);if(i<.74)return t;let s=a>3.22?2:1,c=2*go*s/i,f=bo[1]-bo[0]-13*go,l=o.u-bo[0]-.5*go+r*.067;for(let d=1;d<3;d++)l-=f*P((o.u-bo[d]+1.86)/1.86,0,1);s===2&&(e.contact=Math.min(e.contact,.224));let p=.5*e.contact+r*l/(2*go*s),h=p-t-Math.round(p-t);return e.stride=c,(t+P(h,-n*2.94,n*2.94)+2)%1}function er(e,t){let o=Math.min(...bo.map(n=>Math.max(n-e.u,0,e.u-n-10*go)));return P(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*t)}function tr(e,t,o,n,a){e.updateMatrix();let r=0;for(let i of t){let{pose:s,thigh:c}=i,l=.004-as(n,e,i),p=s.support?0:Math.min(1,s.plantar*12),h=Math.max(l,l*(1-p)+p*.084),d=Math.cos(c.rotation.z),x=Math.sqrt(Math.max(.001,(Ge+qe-.002)**2-s.z**2)),u=s.y-(a.air?Math.max(0,h):h)/d;s.support&&(r=Math.min(r,(x-u)*d)),i.rise=h,i.drop=Math.min(u,s.support?1/0:x)}e.position.y+=r;for(let i of t){let{thigh:s,shin:c,foot:f,pose:l,contact:p}=i,h=P(i.drop+r/Math.cos(s.rotation.z),.01,Ge+qe-.002),d=Math.acos(P((h*h+l.z**2-Ge**2-qe**2)/(2*Ge*qe),-1,1));Ja.copy(s.quaternion).multiply(c.quaternion).multiply(f.quaternion),s.rotation.x=Math.atan2(-l.z,h)+Math.atan2(qe*Math.sin(d),Ge+qe*Math.cos(d)),c.rotation.x=-d,f.quaternion.copy(s.quaternion).multiply(c.quaternion).invert().multiply(Ja),l.y=h,l.thigh=s.rotation.x,l.knee=-d,p.position.y+=i.rise}o.position.y=.032+n0(n.u)-n.base}function rs(e,t){let o=new Float32Array(e.length);for(let n=0;n<t.length;n+=3){let a=3*t[n],r=3*t[n+1],i=3*t[n+2],s=e[i]-e[r],c=e[i+1]-e[r+1],f=e[i+2]-e[r+2],l=e[a]-e[r],p=e[a+1]-e[r+1],h=e[a+2]-e[r+2],d=c*h-f*p,x=f*l-s*h,u=s*p-c*l;o[a]+=d,o[a+1]+=x,o[a+2]+=u,o[r]+=d,o[r+1]+=x,o[r+2]+=u,o[i]+=d,o[i+1]+=x,o[i+2]+=u}for(let n=0;n<o.length;n+=3){let a=o[n],r=o[n+1],i=o[n+2],s=1/(Math.sqrt(a*a+r*r+i*i)||1);o[n]=a*s,o[n+1]=r*s,o[n+2]=i*s}return o}function or(e){e.setAttribute("normal",new Mn(rs(e.attributes.position.array,e.index.array),3))}var{sin:is,cos:ss,PI:h0}=Math,mt=(e,t)=>Math.sign(e)*Math.abs(e)**t,nr=e=>Math.max(0,Math.min(1,e)),Zo=e=>{let t=nr(e);return t*t*(3-2*t)};function Xt(e,t){let o=e.length-1,n=0;for(;n<o-1&&t>e[n+1][0];)n++;let a=e[n],r=e[n+1],i=e[Math.max(0,n-1)],s=e[Math.min(o,n+2)],c=r[0]-a[0],f=nr((t-a[0])/c),l=f*f*(3-2*f),p=[];for(let h=1;h<a.length;h++){let d=(r[h]-i[h])/(r[0]-i[0]),x=(s[h]-a[h])/(s[0]-a[0]);p.push(a[h]+(r[h]-a[h])*l+c*f*(1-f)*((1-f)*d-f*x))}return p}var u0=new Map;function cs(e){return u0.has(e)||u0.set(e,new Ee(e)),u0.get(e)}var _o;function In(){return _o||(_o=new Ue({vertexColors:!0,shininess:22,specular:2368298,side:$}),_o.onBeforeCompile=e=>{e.vertexShader=`varying vec3 loom;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
loom=position*1000.;`),e.fragmentShader=`varying vec3 loom;
`+e.fragmentShader.replace("#include <color_fragment>",`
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
     `)},_o)}function Ct(e=1){let t=[],o=[],n=[],a=[],r=[];function i(l,p){let[h,d,x,u=1]=l;t.push(h*e*.001,d*.001,x*.001);let b=cs(p);o.push(b.r*u,b.g*u,b.b*u)}function s(l,p,h,d,{flip:x=!1,loop:u=!1}={}){let b=x!==e<0;r.push({vertex:t.length/3,offset:n.length,n:l,m:p,reverse:b});for(let m=0;m<=p;m++){let g=m/p,y=t.length/3;for(let v=0;v<=l;v++){let M=v/l,T=h(M,g,v,m),z=t.length/3;if(i(T,typeof d=="function"?d(M,g,T):d),v&&m){let C=z-l-2,L=C+1,A=z-1;b?n.push(C,A,z,z,L,C):n.push(C,L,z,z,A,C)}}u&&a.push([y,y+l])}}function c(l,p,h,d=16,x=5,u=1){let b=new ya(l.map(y=>new J(...y))),m=b.computeFrenetFrames(d,!1),g=b.getSpacedPoints(d);s(x,d,(y,v,M,T)=>{let z=g[T],C=m.normals[T],L=m.binormals[T],A=typeof p=="function"?p(v):p,k=A*ss(2*h0*y),S=A*is(2*h0*y)*u;return[z.x+k*C.x+S*L.x,z.y+k*C.y+S*L.y,z.z+k*C.z+S*L.z,.92+.08*Math.cos(2*h0*y)]},h,{loop:!0})}function f(){let l=new Te;l.setAttribute("position",new he(t,3)),l.setAttribute("color",new he(o,3)),l.sheets=r,l.setIndex(n),or(l);let p=l.attributes.normal,h=new J,d=new J;for(let[x,u]of a)h.fromBufferAttribute(p,x).add(d.fromBufferAttribute(p,u)).normalize(),p.setXYZ(x,h.x,h.y,h.z),p.setXYZ(u,h.x,h.y,h.z);return l}return{grid:s,cord:c,finish:f,get count(){return t.length/3}}}function ar(e){let t=Zo((e-2.87)/1.68),o=Zo((e-3.16)/.65),n=Zo((e-5.2)/1.56),a=Zo((e-.04)/1.24)*(1-n);return{ease:t,end:n,active:a,pitch:-.104+.167*t-.055*Math.sin(3.32*e)*o-.132*n,yaw:.205-.283*t+.222*n,lean:-.045-.072*a+.041*o}}var ls=new J(0,-1,0),Jt=new J,$t=new J,Ln=new J,m0=new J,Yo=new J,Xo=new J,qn=new J,fs=new Xe,x0=new Wt,b0=new Wt,ps=new Wt().setFromEuler(new yn(-2.49,.37,.02));function rr({shoulder:e,elbow:t,hand:o},n,a,r=1){let i=4*r*(1-r);Jt.set((a?.1245:.098)+.05625,(a?.003:-.018)-.10235,(a?-.005:-.002)-.09312),Jt.applyQuaternion(n.quaternion).add(n.position),Jt.lerp($t.set(.183,-.094,-.094),1-r),Jt.x+=(.022+.096*r*r)*i,Jt.z-=.131*i,b0.copy(n.quaternion).multiply(ps);let s=t.position.length(),c=o.position.length();$t.subVectors(Jt,e.position);let f=Math.min(s+c-.001,Math.max(Math.abs(s-c)+.001,$t.length()));$t.normalize();let l=(s*s-c*c+f*f)/(2*f);Ln.set(.196,-1,.396-1.111*r),Ln.addScaledVector($t,-Ln.dot($t)).normalize(),m0.copy(e.position).addScaledVector($t,l).addScaledVector(Ln,Math.sqrt(Math.max(0,s*s-l*l))),e.quaternion.setFromUnitVectors(ls,Xo.subVectors(m0,e.position).normalize()),Yo.set(1,0,0).applyQuaternion(b0),Yo.lerp(qn.set(1,0,0),1-r),Xo.subVectors(m0,Jt).normalize(),qn.crossVectors(Yo,Xo).normalize(),Yo.crossVectors(Xo,qn),x0.setFromRotationMatrix(fs.makeBasis(Yo,Xo,qn)),t.quaternion.copy(e.quaternion).invert().multiply(x0),o.quaternion.identity().slerp(x0.invert().multiply(b0),r**6),o.userData.grip(.236+.222*r,.21+.203*r,.097*r)}var Ao=e=>Math.max(0,Math.min(1,e)),ds=e=>{let t=Ao(e);return t*t*(3-2*t)},Jo=(e,t,o,n)=>e+(t-e)*(1-Math.exp(-o*n));function ir(){let e={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(t,o,n,a)=>{if(!t)return e;let r=Ao((Math.abs(o)-2.35)*.25),i=a?.load||0,s=a?.reach||0,c=a?.plant||0,f=Ao(n.launch+(n.air?1:0)+.8*n.land+i+s+.79*c),l=Ao(.78*n.launch+.44*n.tuck+.78*n.land+.74*i+.36*s+.42*c),p=ds((n.s-.24)/.43),h=-2.76*n.launch+(n.air?-2.42+7.42*p:0)+3.56*n.land-.91*i+.86*s+3.94*c,d=Math.max(.42*r,f),x=Ao(.28*r+l),u=Ao(.13*n.launch+.59*n.land+.18*s+.41*c),b=Math.max(r,.76*f);return e.attention=Jo(e.attention,d,d>e.attention?39:9,t),e.vertical=Jo(e.vertical,h,f>.2?29:12,t),e.brow=Jo(e.brow,x,x>e.brow?24:8.5,t),e.exhale=Jo(e.exhale,u,u>e.exhale?20:7.3,t),e.heat=Jo(e.heat,b,b>e.heat?1.64:.48,t),e}}function xt(e,t=0,o=0,n=0){let a=new Q;return e.add(a),a.position.set(t,o,n),a}function hs(e,t,o){let n=xt(e,.171*o,.466,.005),a=xt(n,0,-.263),r=xt(a,0,-.227);r.userData.grip=l=>{r.userData.curl=l};let i=xt(t,.081*o,-.031),s=xt(i,0,-.416),c=xt(s,0,-.395),f=new Float32Array([-.038,-.098,-.176,.038,-.098,-.176,-.039,-.098,.045,.039,-.098,.045]);return{s:o,thigh:i,shin:s,foot:c,shoulder:n,elbow:a,hand:r,sole:f}}var g0=!1,us=()=>g0;function ms(e,t,o,n){let a=xt(e,...t.toArray());a.name="driver close";let r,i,s=0,c=2500,f=()=>{i=import("./field-unit-GRY2NJ5G.js").then(l=>l.drivingIsol(a,o,n)).then(l=>{r=l,g0=!0}).catch(l=>{console.warn("Isol driver",l),s=performance.now()+c,c=Math.min(3e4,c*2),i=null})};return f(),{torso:a,get ready(){return!!r},update(l,p,h,d,x){r?r(l,p,h,d,x):!i&&performance.now()>=s&&f()}}}function xs(e=!1,t=!1){let o=new Q,n=xt(o,0,.935),a=xt(n),r=xt(a,0,.644,-.014),i=[-1,1].map(k=>hs(a,n,k)),s=ge(96,96,k=>{let S=k.createRadialGradient(48,48,6,48,48,48);S.addColorStop(0,"#030511c0"),S.addColorStop(1,"#03041100"),k.fillStyle=S,k.fillRect(0,0,96,96)}),c=new O({map:s,depthWrite:!1,transparent:!0}),f=new Wt,l=new yn(0,0,0,"YXZ"),p=ue(o,new X(1.04,1.05),c,0,.035,0);p.rotation.x=-Math.PI/2;for(let k of i)k.contact=ue(o,new X(.285,.456),c,0,.034,0),k.contact.rotation.x=-Math.PI/2;let h=Ka(),d=ir(),x,u,b,m,g="loading";function y(){g="loading",import("./field-unit-GRY2NJ5G.js").then(k=>k.fieldUnit(o,n,a,r,i,e,t)).then(k=>{u=k,g0=!0,u.dress(m),g="ready"}).catch(k=>{g="fallback",console.warn("한이솔 모델을 불러오지 못했습니다",k)})}y();let v=0,M=0,T=0,z=0,C=0,L=0,A=0;return{root:o,classic:t,outfit(k){k!==m&&(m=k,u?.dress(m))},retry(){g==="fallback"?y():u?.unit.userData.fit==="fallback"&&u.dress(m,!0)},get model(){return u?.unit},get uniform(){return g==="ready"?u.unit.userData.fit:g},street(){b?.listen&&u.pose(b)},gesture(){b&&(b.listen=1)},listen:(k,S)=>rr(i[1],r,k,S),climb:e,head:r,body:a,hips:n,sides:i,get stride(){return{cycle:v,speed:C,motion:T,air:!!x?.jump.air,bank:x?.bank,dodge:x?.dodge,pivot:x?.pivot,land:x?.jump.land}},update(k,S,I=0,R=!0,G=0,K=0,N=0,_=0,H=null){a.position.set(0,0,0),L+=(P(G,-1,1)-L)*(1-Math.exp(-k*7.84));let D=H?.lab,U=D?.scan!=null&&u?u.scan(D.scan):null;D&&(D.mood!=null&&(L=D.mood),A=U?P(U.y*.67,-.94,.94):D.gaze);let oe=H?.fixation;oe?A=-oe.look:D||(A+=(P(K,-1,1)-A)*(1-Math.exp(-k*14))),M+=k;let ye=P(Math.abs(S)/1.52,0,1);T+=(ye-T)*(1-Math.exp(-k*19)),Math.abs(S)>.1&&(C+=(Math.abs(S)-C)*(1-Math.exp(-k*15)));let Be=P(I/.83,0,1);z=I?Be*Be*(3-2*Be):z*Math.exp(-k*9);let ae=x=h(k,S,H,z),le=ae.jump,tt=Za(C),Ae=tt.sprint;v=(v+1+k*S/tt.stride*(1-le.tuck))%1;let lo=H?.stair;lo&&Math.abs(S)>.21&&!le.air&&!ae.dodge&&(v=$a(tt,v,lo,k,C));let Rt=v*2*Math.PI,fo=T*Math.sin(Rt),Bt=T*Math.cos(Rt),de=T*(1-z)*(1-.5*le.tuck),ve=e&&!ae.dodge&&!le.air?(1-T)**3*(1-z)**3*(1-le.land)*(1-le.launch):0,Mt=ve*(.86+.14*Math.sin(M*1.36));ae.ready=ve,ae.rest=Mt;let po=Ya(v,Ae,de)-.346*z-ae.sink-.016*ve-(lo?er(lo,de):0);n.position.set(.016*fo+.024*ae.bank+ae.shift+.027*Mt,po+le.height,.076*z+.048*le.land+.034*le.launch),p.scale.setScalar(1+.41*le.height),n.rotation.y=(.104+.083*Ae)*Bt,a.rotation.set(-.094*de-.145*Ae*de-.566*z+.009*Math.sin(M*2.96)+ae.pitch,-(.221+Ae*.164)*Bt-.117*z+ae.twist-.124*ve,.04*fo-.027*z+ae.roll+.036*Mt),r.rotation.set(.079*de+.097*Ae*de+.149*z+.014*Math.cos(M*3.03)-ae.pitch*.61,.111*Bt+.058*Math.sin(M*1.334)+ae.headTurn+.108*ve,-.019*fo-ae.roll*.55-.083*Mt);let Se=H?.voice;Se&&(r.rotation.x+=Se.pitch||0,r.rotation.y+=Se.turn||0,r.rotation.z+=Se.lean||0),oe&&(r.rotation.x+=oe.pitch,r.rotation.y+=oe.yaw-.047*Math.sin(M*1.334),r.rotation.z+=oe.roll),D&&(r.rotation.x+=P(D.nod+(U?(U.x+.12)*.68:0),-.31,.32),r.rotation.y+=P(D.turn+(U?U.y*.635:0),-.85,.85),U&&(r.rotation.z+=U.z*.49));let Pe=d(k,S,le,ae.dodge),fn=oe?{...Pe,beacon:oe,vertical:Pe.vertical+oe.down,attention:Math.max(Pe.attention,oe.interest)}:Pe,ho=(.11+.38*Pe.heat)*Math.max(0,.34+.66*Math.sin(2.96*M+.16)),pn=L-(1-Math.abs(L))*Pe.brow;u?.face(M,k,Rt,de,r.rotation.y,z,R,pn,P(A+.84*ae.look,-1,1),Se?Se.drive*Se.jaw+(1-Se.drive)*Math.max(ho*(1-.54*Pe.brow),Pe.exhale):Math.max(ho*(1-.54*Pe.brow),N,Pe.exhale),_,Se?{...Pe,vertical:Pe.vertical+(Se.down||0),round:Se.round,spread:Se.spread}:fn);for(let Vo of i){let{s:Me,thigh:wt,shin:_t,foot:dn,shoulder:Yn,elbow:Xn,hand:w,contact:B}=Vo,j=Xa(tt,v,Me,de,po,n.rotation.y,z,ae);Vo.pose=j,ae.dodge||ve>.001||H?.stair?wt.rotation.set(j.thigh,0,j.spread,"ZXY"):wt.rotation.set(j.thigh,0,Me*(.094*de*j.lift+.161*z),"XYZ"),_t.rotation.x=j.knee,l.set(j.pitch,.053*Me+j.turning-Me*.126*ve,-.038*Me*z,"YXZ"),f.setFromEuler(l),dn.quaternion.copy(n.quaternion).multiply(wt.quaternion).multiply(_t.quaternion).invert().multiply(f);let Z=Me===-1?z:0,fe=ae.dodge,W=fe?Me*fe.side*(.431*fe.load-.839*fe.reach+.61*fe.plant):0,ot=Math.cos(j.phase*2*Math.PI-Math.PI*tt.contact+.531)*de,Do=Math.sin(j.phase*2*Math.PI-Math.PI*tt.contact)*de;Yn.rotation.set((.463+.427*Ae)*Do-.086-.226*de-.131*Ae*de+z*.362+Z*.67-Me*le.lead*le.tuck*.673-.481*le.launch+.119*le.land+W+(Me===1?-.19:.089)*Mt,-.076*Me*de,Me*(.137+.05*de+.095*Ae*de-.319*Z+ae.spring*.62+.125*Math.abs(ae.bank))),Xn.rotation.set(.198+(Me===1?.436:.103)*Mt+de*(.356+.799*Ae+.107*ot)+Z*.653+.295*le.launch+(fe?.reach||0)*.739-.22*le.tuck*de,Me*.122*de,0),w.rotation.set(-.071+.182*Z,-Me*(.044+.787*Z),.027*Me);let Ze=.24+.296*de*Ae+.044*de*(1+Me*Math.sin(Rt))+.113*le.tuck+.024*Math.sin(M*1.79);w.userData.grip(Ze*(1-.968*Z)),B.visible=!le.air&&j.plantar<.18,B.position.set(Me*.091+n.position.x+j.lateral,.032,j.z-.052),B.scale.setScalar(1-.61*j.plantar)}H?.stair?tr(n,i,p,H.stair,le):p.position.y=.035,u&&(b={t:M,v:S,cycle:v,motion:T,crouch:z,weight:ae,scan:D?.scan,preview:D?.clip,time:D?.time,radio:!!Se},u.pose(b))}}}var Dt=(e,t)=>Math.atan2(t.x-e.x,e.z-t.z),Bn=(e,t)=>{e.place(t.z,t.x-Y(t.z),t.a),e.s[0]=t.x},bs=e=>e.leg?"219번 정류장":"달빛 사진관";var eo=e=>e>0?"우회전":"좌회전";function y0(e){e.newRun(),e.stage=6,e.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...o0,a:.04,v:0,pose:"sit"},next:Ie[0].required[0]};let t=e.rescue;e.charge=60,Bn(e,Ie[0].points[0]),e.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function gs(e,t){let o=e.rescue,n=Ie[o.leg].sample(t);Bn(e,n),o.u=t,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=Ie[o.leg].required[o.index]}function jn(e){let t=e.rescue;if(t.phase==="reunion"){t.reunion=5.4;return}if(e.mission.recoveryCount++,Qe(t)){let o=Ie[t.leg].required[t.index-1];gs(e,o?o.exit+1.1:0)}else{let o=t.phase==="heel";t.leg=0,t.phase=o?"heel":"trail",t.trail=o?-1:0,t.dog.pose="sit",t.dog.v=0,t.footAssist=!0,t.hide=0,t.breadcrumbs=[],Bn(e,Ie[0].end),o?(sr(e),t.dog.x=e.x-1,t.dog.z=e.z+.5):Object.assign(t.dog,o0)}}function sr(e){let t=e.rescue,o=e.a;e.car={x:e.x,z:e.z,a:o},e.walk=!0;let n=e.x-Math.cos(o)*1.75,a=e.z-Math.sin(o)*1.75;To(n,a,.42)&&(n=e.x+Math.cos(o)*1.75,a=e.z+Math.sin(o)*1.75),e.s.set([n,a,Dt({x:n,z:a},Je[0]),0,0]),e.resetCamera=!0,c0(e),e.effect("door")}function Rn(e,t,o,n){let a=Math.min(n,Math.hypot(t-e.x,o-e.z)/E),r=Math.atan2(t-e.x,e.z-o);e.a+=P(xe(e.a,r),-E*10,E*10);let i=e.x+Math.sin(r)*a*E,s=e.z-Math.cos(r)*a*E,c=e.x,f=e.z;To(i,s,.205)?To(i,e.z,.205)?To(e.x,s,.205)||(e.z=s):e.x=i:(e.x=i,e.z=s),e.v=Math.hypot(e.x-c,e.z-f)/E}function cr(e,t){let o=Math.ceil(se(e,t)/.157);for(let n=1;n<o;n++){let a=n/o;if(To(e.x+(t.x-e.x)*a,e.z+(t.z-e.z)*a,.21))return!1}return!0}function ys(e,t){let o=e.at(-1);if(o&&se(o,t)<.33)return;let n={x:t.x,z:t.z};if(e.length>1){let a=e.at(-2);if(se(a,t)<4.6&&cr(a,n)){e[e.length-1]=n;return}}e.push(n)}function lr(e){let t=e.rescue,o=t.dog;if(t.phase==="reunion"){t.reunion=5.4;return}if(Qe(t)){e.speed<6&&t.manual?(jn(e),e.notify("안내 경로로 돌아왔습니다")):e.notify(t.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!e.walk){sr(e),e.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(t.phase==="trail"&&se(e,o)<2.9){if(t.hide>0){e.notify("잠시 멈춰서 보리를 안심시키세요");return}t.phase="comfort",t.hand=0,e.s[3]=0,e.s[2]=Dt(e,o),e.say("isol","보리야, 나 이솔이야. 이렇게 손부터, 기억나?",3.5),e.resetCamera=!0,e.effect("open");return}if(t.phase==="comfort")return;if(t.phase==="heel"){if(se(e,e.car)<4.8&&se(o,e.car)<6.2){e.s.set([e.car.x,e.car.z,e.car.a,0,0]),e.car=null,e.walk=!1,c0(e),t.phase="inbound",t.leg=1,t.carried=!0,t.index=0,t.u=0,t.manual=!1,t.lastTap=0,t.holding=0,t.next=Ie[1].required[0],t.locked=!1,t.entered=!1,t.offTime=0,e.effect("door"),e.resetCamera=!0,e.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),e.signal("buddy"),e.rememberRescue();return}o.pose="stand",t.called=!0,t.usedCall=!0,e.say("isol","보리야, 이리 와. 같이 가자.",2.5),e.effect("radio")}let n=Wn(e);n&&(t.footAssist=!0,e.s[2]=Dt(e,n),e.resetCamera=!0)}function Wn(e){let t=e.rescue;if(t.phase==="reunion")return null;if(Qe(t)){let o=Ie[t.leg];return o.required[t.index]||o.end}return t.phase==="heel"?e.car?t.trail>=0?Je[t.trail]:e.car:e:e.walk?t.trail<Je.length-1?Je[t.trail]:t.dog:Je[0]}function Io(e){let t=e.rescue;return t.phase==="reunion"?"건너뛰기":Qe(t)?t.manual?"길 복귀":"안내":e.walk?t.phase==="heel"?se(e,e.car)<4.8&&se(t.dog,e.car)<6.2?"같이 탑승":"보리 부르기":t.phase==="comfort"?"기다리기":se(e,t.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function vs(e,t){let o=e.rescue,n=Wn(e);return!e.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((t.turn||t.gas<0)&&(o.footAssist=!1),t.gas>0&&o.footAssist&&(e.s[2]+=P(xe(e.a,Dt(e,n)),-E*4.5,E*4.5),n===e.car&&se(e,e.car)<3.33||n===o.dog&&se(e,o.dog)<1.88)?{...t,gas:0}:t)}function Ms(e){let t=e.rescue,o=t.dog;if(!e.walk)return;let n=se(o,e);if(o.v=0,t.phase==="trail")t.trail<Je.length-1&&se(e,Je[t.trail])<1.48&&(t.trail++,t.trail===2&&e.say("isol","보리야? 나 여기 있어. 집에 가자.")),t.hide=Math.max(0,t.hide-E),n<8.6&&e.speed>19&&!t.spooked&&(t.spooked=!0,t.startles++,t.hide=2.4,e.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||e.speed<4&&t.hide<=0)&&(t.spooked=!1),t.hide>0?(o.pose="stand",Rn(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=xe(o.a,Dt(o,e))*E*5.6)),n<2.4&&!t.prompted&&(e.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),t.prompted=!0);else if(t.phase==="comfort")t.hand+=E,o.a+=xe(o.a,Dt(o,e))*E*7,o.pose=t.hand<.65?"sit":"stand",t.hand>.7&&n>1.146&&Rn(o,e.x,e.z,1.25),t.hand>2.45&&(t.phase="heel",t.buddy=!0,t.trail=2,t.footAssist=!0,t.breadcrumbs=[{x:e.x,z:e.z}],e.s[2]=Dt(e,Je[2]),e.resetCamera=!0,e.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),e.reward(8),e.rememberRescue());else if(t.phase==="heel"){t.trail>=0&&se(e,Je[t.trail])<1.23&&t.trail--;let a=t.breadcrumbs;if(ys(a,e),n>6.85&&!t.called&&!t.waited&&(t.waited=!0,e.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(t.waited=!1,t.called=!1),n>1.03&&(!t.waited||t.called)){for(o.pose="stand";a.length>1&&se(o,a[0])<.58&&(se(o,a[0])<.055||cr(o,a[1]));)a.shift();let r=a[0]||e;Rn(o,r.x,r.z,t.called?6.25:P(n*2.4,2,4.88))}else o.pose="sit",o.a+=xe(o.a,Dt(o,e))*E*4.3;t.waited&&t.called&&n>3&&se(o,a[0]||o)>.7&&o.v<.1&&t.returns++}}function fr(e,t){let o=e.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!Qe(o))return vs(e,t);let n=Ie[o.leg],a=n.required[o.index],r=n.nearest(e,o.u),i=a?a.enter-o.u:1/0,s=t.gas||0,c=t.turn||0,f=se(e,r),l=c!==0&&o.lastTap!==c;if(c?o.holding+=E:o.holding=0,o.lastTap=c,ws(e,t,o)&&(o.manual=!0),(o.manual||!e.steeringAssist)&&(f<1.65&&!c&&e.steeringAssist&&s>=0&&Math.abs(xe(e.a,r.a))<.34&&(o.manual=!1),o.manual||!e.steeringAssist))return t;l&&a&&!o.locked&&i<=55?c===a.direction?(o.locked=!0,o.precision=i>6&&i<31,e.effect("clear")):(o.error=!0,o.misses++,e.notify("반대쪽입니다  ·  "+eo(a.direction)),e.effect("miss")):l&&i>55&&a&&e.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let p=e.s[3];t.brake&&a&&i<40&&i>=-1&&(o.braked=!0);let h=n.length-o.u,d=o.leg&&o.index===n.required.length,x=d?43:23;if(a){let M=o.locked?Math.max(4.25,Math.min(7.65,(a.exit-a.enter)*.53)):0;i>0?x=Math.min(x,Math.sqrt(M**2+19*Math.max(i-(o.locked?0:1.5),0))):x=Math.min(x,M),!o.locked&&i<2.25&&p<3&&!o.waited&&(o.waited=!0,o.stops++,e.notify(eo(a.direction)+" 방향을 짧게 누르세요"))}h<94&&(x=Math.min(x,Math.sqrt(Math.max(0,h)*20)+.21)),(!d||h<95)&&(p>x&&(e.s[3]=x),e.boostTime=0);let u=n.sample(o.u+Math.max(0,e.s[3])*.112+.05),b=(r.x-e.x)*Math.cos(r.a)+(r.z-e.z)*Math.sin(r.a),m=P(b*.49,-.4,.4),g=xe(e.a,u.a+m),y=Math.min(2.68,Math.max(0,e.s[3])*.52),v=P(g*10.2,-y,y);return e.s[2]+=v*E,e.s[4]=0,e.lane=null,o.visualTurn=P(v/1.58,-1,1),o.leg&&t.boost&&d&&e.charge>=40&&h>112&&!o.rough&&(o.rough=!0,e.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:x<.5?0:s,brake:t.brake||x<.5,turn:0,guided:!0,boost:!!t.boost&&d&&h>112}}function ws(e,t,o){return e.steeringAssist?!o.manual&&(o.holding>.55||t.gas<0)?(o.overrides++,e.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function pr(e){let t=e.rescue;if(t.phase==="reunion"){t.reunion+=E;let i=t.dog;se(i,be)>1.05?Rn(i,be.x,be.z,Math.min(4.6,t.reunion*4.55)):(i.v=0,i.pose="sit",t.greeted||(e.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),t.greeted=!0)),t.reunion>5.35&&(t.phase="done",e.stage=4,e.completed=!0,e.radio=null,e.rescueSave=null,t.rank=t.precise===7&&!t.startles&&!t.rough&&!t.usedCall&&!e.mission.collisions&&!e.mission.recoveryCount?"S":t.precise>=4&&!t.rough?"A":t.precise>=1?"B":"C",e.rescueBest=Math.min(e.rescueBest||1/0,e.time),e.reward(9,!0),t.precise===7&&!e.mission.recoveryCount&&e.reward(10,!0),!t.startles&&!t.usedCall&&!t.rough&&!e.mission.recoveryCount&&e.reward(11,!0),e.effect("finish"));return}if(!Qe(t)){Ms(e);return}let o=Ie[t.leg],n=o.required[t.index],a=o.nearest(e,t.u);if(se(e,a)>6.5){t.offTime+=E,t.offTime>3.4&&(e.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),t.offTime=-6);return}if(t.u=a.u,t.offTime=0,n&&t.u>=n.enter&&!t.entered&&(t.entrySpeed=e.speed,t.entered=!0),n&&t.u>n.exit+.55){t.index++;let i=t.braked&&t.entrySpeed<31,s=(t.precision&&t.locked||i||t.manual&&t.entrySpeed<32)&&!t.waited&&!t.error;t.safe++,s&&t.precise++,t.error=!1,t.lastStop=t.u,t.locked=!1,t.braked=!1,t.entered=!1,t.precision=!1,t.waited=!1,Qo(e,s?12:6),e.signal(s?"perfect":"corner",n),t.next=o.required[t.index],e.rememberRescue(),t.leg?(t.index===1&&e.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),t.index===3&&e.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(t.index===1&&e.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),t.index===3&&e.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),t.index===4&&e.say("isol","노란 간판이 보여. 여기부터는 걸어갈게."))}se(e,o.end)<2.1&&t.index===o.required.length&&(t.leg?(e.s[3]=0,e.boostTime=0,t.phase="reunion",t.reunion=0,t.next=null,t.carried=!1,Object.assign(t.dog,{x:e.x+1.7,z:e.z-.28,a:.2,pose:"stand",v:0}),e.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),e.effect("door")):(t.u=o.length,Bn(e,o.end),t.phase="trail",t.trail=0,t.footAssist=!0,t.next=null,t.waited=!1,e.signal("paw"),e.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),e.rememberRescue()))}function dr(e){let t=e.rescue;if(t.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(Qe(t)){let n=Ie[t.leg].required[t.index],a=n?.from||Ie[t.leg].nodes.at(-2)[2];if(t.offTime>1.4||t.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+a,t.leg?"보리와 정류장으로":"사진관 앞에 정차",t.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let r=n.enter-t.u,i=t.locked?eo(n.direction)+" 준비 완료":r<=55?eo(n.direction)+"  ·  "+n.name:bs(t)+"으로",s=t.manual?"직접 조향":t.locked?"가속을 유지하세요":r<=55?r>6&&r<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(r)+"m 앞 "+eo(n.direction);return["마지막 승객  ·  "+a,i,s]}let o="마지막 승객  ·  달빛 사진관";return e.walk?t.phase==="trail"?[o,t.hide>0?"보리가 놀랐어요":se(e,t.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",t.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:t.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,t.waited&&!t.called?"보리 이름 부르기":Io(e)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+se(e,t.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function hr(e){let t=e.rescue;return!t||t.phase==="done"?null:{version:1,phase:t.phase,leg:t.leg,index:t.index,time:e.time,charge:e.charge,precise:t.precise,recovery:e.mission.recoveryCount,collisions:e.mission.collisions,stops:t.stops,startles:t.startles,usedCall:t.usedCall,rough:!!t.rough,misses:t.misses,overrides:t.overrides}}function ur(e,t){if(t?.version!==1||!["outbound","trail","heel","inbound"].includes(t.phase)||(t.phase==="inbound"?1:0)!==t.leg||!Number.isInteger(t.index)||t.index<0||t.index>Ie[t.leg].required.length||!Number.isFinite(t.time)||t.time<0||t.time>86400)return!1;y0(e);let o=e.rescue,n=a=>Number.isFinite(a)?P(Math.floor(a),0,1e4):0;return o.leg=t.leg,o.index=t.index,o.phase=t.phase,o.safe=t.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(t.precise)),o.stops=n(t.stops),o.startles=n(t.startles),o.usedCall=!!t.usedCall,o.rough=!!t.rough,o.misses=n(t.misses),o.overrides=n(t.overrides),o.buddy=!!(t.leg||t.phase==="heel"),e.time=t.time,e.charge=P(n(t.charge),0,100),e.mission.collisions=n(t.collisions),e.mission.recoveryCount=n(t.recovery),e.moving=!0,jn(e),e.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var ks=2298395;function br(e){let t=ge(96,96,n=>{let a=n.createRadialGradient(48,48,7,48,48,48);a.addColorStop(0,"#000412cc"),a.addColorStop(1,"#00041200"),n.fillStyle=a,n.fillRect(0,0,96,96)}),o=new F(new X(e,e),new O({map:t,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function st(e,t=0,o=0,n=0){let a=new Q;return a.position.set(t,o,n),e.add(a),a}function Ts(){let e=new Q,t=st(e,0,.878),o=st(t),n=st(o,0,.703,-.035),a=3821676,r=3612970,i=16759586,s=15116163,c=1910850,f=[],l=[];for(let m of[-1,1]){let g=st(t,m*.095),y=st(g,0,-.413),v=st(y,0,-.39);Le(g,[0,.04,0],[0,-.41,0],.104,c),ne(y,0,0,0,.099,.104,.103,c),Le(y,[0,0,0],[0,-.361,0],.086,c),V(v,0,.022,-.052,.177,.135,.311,r,.046),V(v,0,-.048,-.052,.182,.044,.327,1445401,.015),V(v,0,.075,-.069,.156,.039,.085,7558472,.013);for(let M of[g,y,v])Oe(M);f.push({thigh:g,knee:y,foot:v,s:m})}ue(o,new De(.198,.274,.669,18),Pn(a),0,.173).scale.z=.705,ne(o,0,.469,0,.245,.146,.163,a);for(let m=0;m<4;m++)ne(o,-.04,.323-m*.138,-.166,.017,.017,.018,14600336);for(let m of[-1,1])Le(o,[.135*m,.11,-.164],[.202*m,.037,-.118],.018,c);ne(n,0,.001,-.007,.157,.19,.16,s),ne(n,0,.056,.057,.169,.167,.165,r),ne(n,0,.023,.179,.114,.124,.135,r),ne(n,-.046,.109,-.085,.137,.059,.086,r).rotation.z=.32,ne(n,.097,.093,-.066,.083,.053,.086,r).rotation.z=-.7,ne(n,0,-.021,-.162,.017,.021,.014,15441025);for(let m of[-1,1]){let g=st(n,m*.058,.011,-.157);l.push(g),ne(g,0,0,0,.017,.023,.011,ks),ne(g,-.004,.008,-.009,.005,.005,.004,16777201),ne(n,m*.059,.049,-.146,.032,.008,.009,r).rotation.z=-m*.146,ne(n,m*.092,-.029,-.135,.03,.013,.008,15371383),ne(n,m*.143,.038,-.017,.042,.103,.088,r),ne(n,m*.153,-.028,.014,.032,.046,.027,s),ne(n,m*.166,-.054,.013,.011,.014,.011,i),Le(n,[0,-.076,-.158],[m*.043,-.059,-.15],.0054,10570321),Oe(g)}ne(o,0,.552,-.03,.213,.076,.184,i),Le(o,[0,.522,-.159],[.106,.198,-.201],.049,i);for(let m=-1;m<=1;m++)Le(o,[.098+.025*m,.23,-.198],[.109+.026*m,.13,-.206],.009,16763962);let p=st(o,.203,.469),h=st(p,0,-.29);ne(p,0,0,0,.103,.112,.109,a),Le(p,[0,0,0],[0,-.29,0],.085,a),ne(h,0,0,0,.083,.091,.088,a),Le(h,[0,.005,0],[0,-.237,0],.074,a),Le(h,[0,-.176,0],[0,-.224,0],.079,2108486),ne(h,0,-.278,0,.052,.084,.076,s),ne(h,-.038,-.266,-.031,.037,.043,.037,s);for(let m=-1;m<=2;m++)ne(h,0,-.341,m*.026-.014,.031,.065,.014,s);Le(o,[-.204,.483,0],[-.269,.256,-.027],.081,a),Le(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,a),ne(o,-.263,.331,-.253,.067,.085,.062,s);let d=st(o,-.263,.331,-.253);Le(d,[0,-.17,0],[0,1.105,0],.013,r),ne(d,0,-.162,0,.022,.053,.023,12683313);let x=st(d,0,.739,0),u=[i,16766788].map(m=>new Ue({color:m,side:$}));for(let m=0;m<10;m++){let g=[];for(let M=0;M<4;M++){let T=M*.242,z=.315-M*M*.035;for(let C=0;C<=4;C++){let L=(m+C/4)*Math.PI/5;g.push(Math.cos(L)*T,z+Math.sin(C*Math.PI*.25)*.015*M,Math.sin(L)*T)}}let y=new Te;y.setAttribute("position",new he(g,3));let v=[];for(let M=0;M<3;M++)for(let T=0;T<4;T++){let z=M*5+T;v.push(z,z+1,z+5,z+1,z+6,z+5)}y.setIndex(v),y.computeVertexNormals(),ue(x,y,u[m%2]),Le(x,[0,.303,0],g.slice(45,48),.006,4336934)}let b=br(1.44);b.position.y=.015,e.add(b);for(let m of[x,d,o,p,h,n])Oe(m);return e.userData.greet=(m,g,y)=>{let v=Math.hypot(m.x-be.x,m.z-be.z),M=P((4.4-v)/3.36,0,1),T=M*M*(3-2*M);e.rotation.y=-Math.atan2(m.x-be.x,be.z-m.z),t.position.y=.875-.372*T,o.rotation.x=-.075-.48*T+.013*Math.sin(g*3),n.rotation.x=-.15-.15*T+.056*Math.sin(g*4.1),n.rotation.z=.106*T;for(let z of l)z.scale.y=Math.max(.09,Math.min(1,Math.abs(g%2.4-.67)*11.2));p.rotation.x=.21+1.163*T+.068*T*Math.sin(y*7.6),p.rotation.z=.166-.451*T,h.rotation.x=.791-.448*T+.09*T*Math.sin(y*7.6),d.rotation.x=-o.rotation.x+.086,d.rotation.z=.092+.126*T+.029*Math.sin(y*1.79);for(let{thigh:z,knee:C,foot:L,s:A}of f){let k=A*.344*T+.048*A,S=t.position.y-.075,I=Math.acos(P((S*S+k*k-.413**2-.39**2)/(2*.413*.39),-1,1));z.rotation.x=Math.atan2(-k,S)+Math.atan2(.39*Math.sin(I),.413+.39*Math.cos(I)),C.rotation.x=-I,L.rotation.x=I-z.rotation.x}},e.position.set(be.x,.175,be.z),e.rotation.y=-be.a,e}var At,Et,mr,xr,gr=()=>mr??(mr=import("./puppy-CFUH5MA3.js").then(e=>At=e.puppy()).catch(e=>{throw mr=null,e})),yr=()=>xr??(xr=import("./yellow-coat-YR3WIN2A.js").then(e=>e.guardian()).then(e=>Et=e).catch(e=>{throw xr=null,e}));function $o(e,t){t.parent!==e&&e.add(t),t.visible=!0}async function vr(e){let t=e==="reunion",[o,n]=await Promise.all([gr(),t?yr():null]),a=new Q,r=0,i=0;return{root:a,get drop(){return i*.45},attach(){$o(a,o.root),o.root.position.set(t?-.46:0,0,t?.32:0),o.root.rotation.y=t?-1.12:Math.PI,t&&($o(a,n.root),n.root.position.set(.41,0,-.15),n.root.rotation.y=-.87)},pose(s,c,f,l){r+=c;let p=s==="walk";n&&(i+=(Number(p)-i)*(l?1:1-Math.exp(-c*4)),n.pose(r,i),o.root.rotation.y=-1.07),o.pose(t?"sit":s,c,!t&&p?1.41:0,l,0,!0,!0,t?.34:0)}}}function Mr(e){let t,o,n=br(1.1);e.add(n),n.visible=!1;function a(){gr().catch(()=>{}),yr().catch(()=>{})}a();function r(i,s,c){let f=i.stage===6?i.rescue:null,l=f?.dog,p=!!f&&i.z<150&&Math.abs(i.x-be.x)<100&&f.leg===1,h=!!l&&!f.carried&&(i.walk||f.phase==="reunion"||f.phase==="trail");if(At&&(At.root.visible=!1),Et&&(Et.root.visible=!1),t&&(t.visible=!1),n.visible=!1,p){let b=f.carried?i:l;if(Et){$o(e,Et.root),Et.root.position.set(be.x,.175,be.z),Et.root.rotation.y=Math.atan2(b.x-be.x,b.z-be.z);let m=P((4.1-Math.hypot(b.x-be.x,b.z-be.z))/3,0,1);Et.pose(s,m*m*(3-2*m)),n.position.set(be.x,.188,be.z),n.visible=!0}else t??(t=Ts()),$o(e,t),t.userData.greet(b,s,f.reunion||0)}if(!h||!At){o=null;return}let d=o!==f||At.root.parent!==e;o=f,$o(e,At.root);let x=Math.abs(l.x-Y(l.z)),u=f.phase==="reunion"?P((x-15.95)/.48,0,1):0;At.root.position.set(l.x,.038+.14*u,l.z),At.root.rotation.y=-l.a,At.pose(f.phase==="comfort"&&l.v<.05&&l.pose!=="sit"?"greet":l.pose,c,l.v,d,P(f.hide*3,0,1),f.buddy,Math.hypot(i.x-l.x,i.z-l.z)<10,f.greeted?.32:f.phase==="trail"&&i.walk?.1:0)}return r}var It=[...Fa,{id:"bori",rescue:!0,name:"보리",place:"달빛 사진관",line:"빗속에서 작은 발자국이 끊겼다. 손을 내밀자 노란 목줄에 달린 이름표가 살짝 흔들렸다."},{id:"reunion",rescue:!0,name:"노란 우산",place:"역삼역 정류장",line:"“보리야, 집에 가자.” 낯익은 목소리가 들리자 보리의 꼬리가 더 빠르게 흔들렸다."}],ee=e=>document.getElementById(e);function zs(){let e=new uo,t=new kn(27,1,.03,40),o={value:new bn},n=new F(new X(2,2),new me({depthTest:!1,depthWrite:!1,uniforms:{center:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      uniform vec2 center;
      void main(){
        vec2 p=(gl_FragCoord.xy-center.xy)/max(100.,center.y);
        vec3 c=mix(vec3(.028,.054,.097),vec3(.17,.34,.4),exp(-dot(p,p)*1.45));
        c+=vec3(.14,.076,.08)*exp(-dot(p-vec2(.48,.2),p-vec2(.48,.2))*3.);
        c+=vec3(.09,.14,.15)*(1.-smoothstep(.0,.013,abs(length(p)-.70)))*.34;
        c+=.016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(c,1.);
      }`}));n.frustumCulled=!1,n.renderOrder=-1;let a=new Uo(16772832,2.18);a.position.set(-3,4,4);let r=new Uo(11004671,3.2);r.position.set(2,3,-3);let i=new F(new X(1.4,.8),new me({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.02,.04,.07,.68*exp(-20.*dot(p,p)));}"}));return i.rotation.x=-Math.PI/2,e.add(n,i,a,r,new un(15857663,12959176,1.68)),{scene:e,camera:t,center:o}}function Ss(e,t,o){let n=ee("castSheet"),a=ee("castFrame"),{scene:r,camera:i,center:s}=zs(),c=0,f=!1,l=!1,p=0,h,d,x=0;function u(){n.classList.toggle("closeup",f),ee("castZoom").setAttribute("aria-pressed",String(f)),ee("castFull").setAttribute("aria-pressed",String(!f)),ee("castWalk").setAttribute("aria-pressed",String(l)),ee("castWalk").textContent=It[c].id==="reunion"?l?"기다리기":"반기기":l?"멈추기":"걷기"}function b(g){let y=++x;c=(g+It.length)%It.length;let v=It[c];d?.root.removeFromParent(),d=null,p=v.id==="bori"?.13:v.id==="reunion"?.25:-.18,h=null,ee("castTotal").textContent="/ "+It.length,ee("castHelp").textContent=v.rescue?"보리 찾기를 누르면 두 번째 임무가 시작됩니다.":"거리에서 만나면 자유 주행으로 전환됩니다.",ee("castMeet").textContent=v.rescue?"보리 찾기":"거리에서 만나기",ee("castName").textContent=v.name,ee("castPlace").textContent=v.place,ee("castLine").textContent=v.line,ee("castNumber").textContent=String(c+1).padStart(2,"0"),ee("castMeet").disabled=!0,ee("castRetry").hidden=!0,ee("castStatus").hidden=!1,ee("castStatus").textContent="인물을 불러오는 중",u(),v.rescue&&t.cancel(),(v.rescue?vr(v.id):t.get(v.id)).then(T=>{if(y!==x)return;d=T,d.attach?.();let z=d.root;z.visible=!0,z.position.set(0,0,0),r.add(z),d.pose(l?"walk":"idle",0,1,!0),ee("castMeet").disabled=!1,ee("castStatus").hidden=!0}).catch(T=>{location.search.includes("qa")&&console.warn(T),y===x&&(ee("castStatus").textContent="인물을 불러오지 못했습니다",ee("castRetry").hidden=!1)})}function m(g=!1){x++,t.cancel(),d?.root.removeFromParent(),d=null,document.body.classList.remove("inCast"),n.close(),o(g?It[c]:null)}return n.oncancel=g=>{g.preventDefault(),m()},ee("castBack").onclick=()=>m(),ee("castMeet").onclick=()=>m(!0),ee("castNext").onclick=()=>b(c+1),ee("castPrev").onclick=()=>b(c-1),ee("castRetry").onclick=()=>b(c),ee("castZoom").onclick=()=>{f=!0,u()},ee("castFull").onclick=()=>{f=!1,u()},ee("castWalk").onclick=()=>{l=!l,u()},n.onkeydown=g=>{(g.code==="ArrowRight"||g.code==="ArrowLeft")&&(g.preventDefault(),g.repeat||b(c+(g.code==="ArrowRight"?1:-1)))},a.onpointerdown=g=>{g.button!==0||h||(a.setPointerCapture(g.pointerId),h={id:g.pointerId,x:g.clientX,start:p})},a.onpointermove=g=>{h?.id===g.pointerId&&(p=h.start+(g.clientX-h.x)*.012)},a.onlostpointercapture=()=>{h=null},{get open(){return n.open},enter(g){l=g==="reunion",f=!1,document.body.classList.add("inCast"),n.showModal(),b(Math.max(0,It.findIndex(y=>y.id===g)))},draw(g){d&&(d.root.rotation.y=p,d.pose(l?"walk":"idle",g));let y=a.getBoundingClientRect();if(!y.width||!y.height)return;let v=y.left+y.width*.5,M=y.top+y.height*.5,T=e.getPixelRatio();s.value.set(v*T,(innerHeight-M)*T);let z=It[c].id==="bori",C=It[c].id==="reunion",L=z?f?.564:.418:C?f?1.49-(d?.drop||0):1.14-(d?.drop||0)*.42:f?1.505:.89,A=z?Math.max((f?.64:1.08)/y.height,(f?.6:1.18)/y.width):C?Math.max((f?1.08:2.79)/y.height,(f?1.03:2.06)/y.width):Math.max((f?.61:2.04)/y.height,(f?.48:1.16)/y.width),k=innerHeight*A/(2*Math.tan(i.fov*Math.PI/360));i.position.set(0,L+(f?.05:.28),k+(z?.28:0)),i.lookAt(0,L,0),i.setViewOffset(innerWidth,innerHeight,innerWidth/2-v,innerHeight/2-M,innerWidth,innerHeight),e.setViewport(0,0,innerWidth,innerHeight),e.info.reset(),e.render(r,i)}}}var Ps=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],v0=[],{cos:Lt,sin:He,exp:Cs,PI:M0}=Math,wr=M0*2,Lo=e=>Cs(-e*e);function As(e,t,o){let n=Ps[+t],a=Ct(e),r=(c,f,l=0)=>{let[p,h]=Xt(n,f),d=t&&f>124,x=d?-.92*Lo((f-167+9*Lt(c))/19):(.32+.68*Math.min(1,f/110))*(1.44*He(.195*f+3.82*Lt(c)+2.55*He(c))+1.045*Lt(.126*f-3.69*He(c)+1.94*Lt(c))+.75*He(.062*f+5*c)),u=d?0:-(3.39*Lo((f-98-10*He(c))/4.77)+4.88*Lo((f-137-16*Lt(c+.45))/7.2)+2.54*Lo((f-213+29*He(c))/11.1)+3.04*Lo((f-255+20*He(c+.84))/9.41)),b=x+u+l,m=c+.223*He(f*.008),g=d?1.29*Lt(3*m)*Lo((f-211)/77):0;return[(p+b+g)*Lt(m)+2.62*He(f*.021),f,(h+b)*He(m)+2.75*He(f*.018),(.91+.022*x+.077*u)*(1+.062*Lt(m))]},i=(c,f,[l,p])=>p<9?1251619:p<39?2043198:p<79?1647923:p<92?1186084:o?p<132?3158849:p<230?3751240:2501432:t?p<125?1844018:p<202?12876375:p<300?13996652:13666654:p<137?16218678:p<167?13979170:p<255?14902568:15037746;a.grid(28,98,(c,f)=>r(c*wr,340*f),i,{loop:!0,flip:!0});let s=(c,f,l,p,h=0)=>a.grid(28,7,(d,x)=>{let u=d*wr,b=He(x*M0);return r(u,c+(x-.5)*f+h*Lt(u-1.5),l*(.25+.75*b**.27))},p,{loop:!0,flip:!0});if(s(22,8,2.64,3686996),s(54,25,2.6,3424851,3),s(55,2.46,3.15,7967638,3),s(75,15.2,3.18,1448747),s(75,4.3,3.88,8572891),s(92,9.5,3.81,2437189),s(99,6.55,3.61,t?14842954:16749634),t)s(116,13.21,2.21,3422281),s(122,1.87,2.8,8285790);else{for(let c of[.32,3.364]){let f=(l,p,h)=>r(c+.28*(l-.5)+.11*He(3.8*p),103+193*p,h);a.grid(6,50,(l,p)=>f(l,p,.64+.94*He(l*M0)),o?1184803:9319457,{flip:!0});for(let l=0;l<23;l++)a.grid(2,3,(p,h)=>f(.434+.108*p,(l+.15+.54*h)/23,1.87),16757085,{flip:!0})}for(let c of[.93,2.55,4.11,5.72])for(let f of[0,1])a.grid(18,4,(l,p)=>{let h=c+.84*(l-.5);return r(h,111+13*f+7*p+12*Math.abs(2*l-1),1.04)},f?13125411:16758653,{flip:!0})}return a.finish()}function w0(e,t,o=!1){let n=2*(o?2:Number(t))+ +(e>0),a=new F(v0[n]??(v0[n]=As(e,t,o)),In());return a.name="sleeve",a}var{sin:ze,cos:ct,PI:Gn}=Math,to=2*Gn,Is=1119517,en=e=>Math.exp(-e*e),on=[16419639,5955007,8507369];function tn(e,t=0){let o=ct(e),n=ze(e),a=en((n-.48)/.176),r=Math.max(0,-n-.63)/.37,i=en(n/.54),s=[161,167,163][t];return[(s-1.85*a)*o,(s-(t===1?4:12)*r*r)*n,18+i+3.28*a,17.5+1.6*i+2.53*a]}var kr=2369847,k0=4805995,Nn=1513762;function Tr(e,t){let o=Ct(e),n=on[t],a=tn(0,t)[0],r=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function i(h,d,x=0){let[u,b,m,g,y]=Xt(r,7*h),v=mt(ct(d),.8),M=mt(ze(d),.82),T=x+.48*ze(1.23*m+4*d)+.29*ze(m+2*d);return[a+u-161+v*(y+T),b+M*(g+T),m+4*v-5.8*M,.83+.17*v]}o.grid(28,29,(h,d)=>i(d,to*h),(h,d)=>d<.172?Is:d<.354?Nn:kr,{loop:!0,flip:!0});for(let h=0;h<4;h++){o.grid(9,10,(x,u)=>{let b=ze(Gn*u)*ze(Gn*x);return i(.286+.474*u,(1.5-h)*.51+(x-.5)*(.27+.18*u),.86+3.9*b**.53)},(x,u)=>u<.123||u>.946?Nn:3686481);let d=Array.from({length:8},(x,u)=>i(.32+.4*u/7,(1.5-h)*.51-.19,1.05));o.cord(d,.63,k0,10,4)}o.grid(30,9,(h,d)=>{let x=to*h;return i(.075+.137*d+.018*ze(x),x,1.3+2.1*ze(Gn*d)**.31)},(h,d)=>d>.28&&d<.44?n:2896192,{loop:!0,flip:!0});let s=o.count;for(let[h,d]of[19.4,20.3,18.4,16.7].entries()){let x=[30,9,-11,-30][h],u=Math.asin(x/(a-1)),b=[3.41,3.59,3.36,3.18][h],m=(g,y,v=0)=>{let M=1.272-y*b,T=(1.5-h)*.011*y,z=u+T,[C,L,A,k]=tn(z,t),S=Math.sqrt(Math.max(6e-4,1-(Math.max(0,y-.854)/.146)**2)),I=d*.5*(1.04-.167*y+.063*en((y-.36)/.08)+.069*en((y-.696)/.085))*S,R=I+v,G=ct(g)*R,K=ze(g)*R,N=I+G+.19+(.91+ze(g*2)*.36)*en((y-.5)/.19),_=(A+N)*ct(M),H=(k+N)*ze(M);return[C+_*ct(z)-K*ze(z),L+_*ze(z)+K*ct(z),H,.776+.22*ct(g)]};o.grid(16,24,(g,y)=>m(to*g,y),(g,y)=>y>.71||ct(g*to)<-.1?Nn:kr,{loop:!0});for(let g of[.314,.625]){let y=Array.from({length:10},(v,M)=>m(-1.27+M*.28,g+.012*ze(M*.8),.66));o.cord(y,.55,k0,10,4)}o.cord(Array.from({length:10},(g,y)=>m(-1.22,.11+y*.085,.364)),.52,6711411,12,4)}let c=o.count,f=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],l=(h,d,x=0)=>{let[u,b,m,g]=Xt(f,7*d),y=to*h,v=(a-161)*.068*d;return[a+u-161+v+(g+x)*ct(y),b+(g+x)*.83*ze(y),m+(g+x)*.6*ze(y)]};o.grid(19,23,(h,d)=>l(h,d),(h,d)=>d>.83?Nn:3028291,{loop:!0}),o.cord(Array.from({length:10},(h,d)=>l(.412,d*.096,.62)),.66,k0,12,5);let p=new F(o.finish(),In());return p.name=e<0?"Grip left":"Grip right",p.userData.pads=[s,c],p}function T0(e,t,o,n=0){let[a,r,i,s]=tn(t,e),c=(i+n)*ct(o);return[a+c*ct(t),r+c*ze(t),(s+n)*ze(o)]}var Ls=160;function zr(e,t){let o=Ct(),n=Ls,a=20;o.grid(n,a,(f,l)=>T0(e,to*f,to*l),t,{loop:!0});let r=o.finish(),i=r.attributes.normal,s=new J,c=new J;for(let f=0;f<=n;f++){let l=f+a*(n+1);s.fromBufferAttribute(i,f).add(c.fromBufferAttribute(i,l)).normalize(),i.setXYZ(f,s.x,s.y,s.z),i.setXYZ(l,s.x,s.y,s.z)}return r}var{sin:qo,cos:Ro,PI:Ut}=Math,oo=2*Ut,qs=[2105386,2309693,2697010],S0=8950948,Bo=1119517,z0=[],Sr=new WeakMap,P0=new Ue({vertexColors:!0,side:$,specular:3158075,shininess:47}),Pr=new Ue({vertexColors:!0,side:$,specular:3158329,shininess:32});Pr.onBeforeCompile=e=>{e.vertexShader=`varying vec3 grain;
`+e.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 grain=position*1000.;`),e.fragmentShader=`varying vec3 grain;
`+e.fragmentShader.replace("#include <color_fragment>",`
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
 #include <opaque_fragment>`)};function Rs(e,t){let o=on[t],n=(s,c,f)=>T0(t,s,c,f),a=ue(e,zr(t,qs[t]),Pr);a.name="Wrap";let r=Ct(),i=(s,c,f,l)=>r.grid(5,22,(p,h)=>n(s+(p-.5)*c,oo*h,f),l);i(Ut/2,.104,.64,Bo),i(Ut/2,.074,1.02,o);for(let s of[-1,1]){i(Ut/2+s*.071,.012,.777,S0);for(let c of[-.45,.47])i(c+(s<0?Ut-2*c:0),.016,.43,Bo)}for(let s of[.51,Ut+.5]){let c=Ut-1.02;for(let f of[2.155,2.345]){let l=Array.from({length:61},(p,h)=>n(s+c*h/60,f,.33));r.cord(l,.78,Bo,75,5)}for(let f=0;f<57;f++){let l=s+c*(f+.11)/57,p=n(l,2.15,.73),h=n(l+.019,2.36,.73);r.cord([p,n(l+.009,2.255,1.08),h],.475,t===0?12938040:o,2,4)}}ue(e,r.finish(),P0).name="Top index and thread"}function Bs(e,t){let o=Ct(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(r,i)=>{let s=oo*r,c=mt(Ro(s),.78),f=mt(qo(s),.8),[l,p,h]=Xt(n,i*14);return[l*c*(1+.19*f),p*f-5,h]},(r,i)=>i<.34?Bo:i<.46?S0:i<.59?658966:i<.64?5856872:2632244,{loop:!0});let a=on[t];for(let r of[-1,1]){for(let i of[0,1])o.grid(18,16,(s,c)=>{let f=oo*s,l=(i?14:18)+6*c**3+7*(1-c)**2;return[r*((i?72:54)+(i?68:101)*c),4-9*c+(l-3*i)*mt(Ro(f),.44),(i?15:3)+(i?5:10)*mt(qo(f),.5)-6*c]},i?2106416:7831948,{loop:!0,flip:r<0});for(let i of[-1,1])V(e,r*(.096+.017*i),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(i,s)=>{let c=oo*i,f=15+7*(1-s)**3;return[r*(43-15*s+Ro(c)*f),-43-91*s,5-8*s+7.3*qo(c)]},(i,s)=>Ro(oo*i)>.6?7833239:2303795,{loop:!0,flip:r===-1}),o.cord([[r*51,-45,9],[r*44,-77,9],[r*37,-104,5],[r*29,-134,3]],1.6,a,15,6),o.grid(18,24,(i,s)=>{let c=oo*i,f=qo(s*Ut);return[r*(108-11*s*s+(10.5+2*f)*mt(Ro(c),.49)),-36+119*s,-36+11*s*s+3.2*mt(qo(c),.55)]},(i,s)=>s>.945?4475221:10398648,{loop:!0,flip:r>0}),o.cord([[r*95,67,-25],[r*105,67,-25]],1.04,Bo,3,6),r>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,Bo,3,6);for(let i=0;i<11;i++){let s=r*(92+i*1.08);o.cord([[s,-5,21],[s,2,23.8],[s,9,21]],.73,i===5?a:7502982,5,5)}}ue(e,o.finish(),P0).name="Hub"}function js(e,t){let o=Ct(),n=on[t],a=(r,i,s,c)=>{o.grid(60,7,(f,l)=>{let p=f*oo;return[r*Ro(p)*(1-.995*l**4),r*qo(p)*(1-.995*l**4)-4,s+i*(1-(l-1)**4)]},c,{loop:!0})};a(24,2.7,48,5530225),a(22,1.35,50.4,1316898);for(let r of[-1,1])o.cord([[r*13,5,52],[r*11,-2,52.5],[r*2,-12,53]],2,S0,8,7),o.cord([[r*8,5,52],[r*6,1,53],[r*1,-5,53]],1.62,n,8,7);for(let r of[-1,1]){let i=r*113;o.cord([[i-3,2,21.8],[i+3,2,21.8]],.81,13888255,2,5),r>0&&o.cord([[i,-1,21.8],[i,5,21.8]],.81,13888255,2,5),o.cord([[r*79,-2,22],[r*82,2,22],[r*79,6,22]],.91,14740991,5,5)}ue(e,o.finish(),P0).name="Relay crest"}function Ws(e){if(z0[e])return z0[e];let t=new Q,o=new Q;t.name="Fitted wheel",o.name="Grip pads",Rs(t,e),Bs(t,e),js(t,e);for(let n of t.children)n.name&&(n.userData.keep=!0);Oe(t);for(let n of[-1,1])o.add(Tr(n,e));return z0[e]={hardware:t,leather:o}}function Hn(e,t,o=!0){let n=Sr.get(e);if(!n){let a=e.getObjectByName("steering"),r=a.getObjectByName("grip"),i=a.getObjectByName("Fitted wheel"),s=r.getObjectByName("Grip pads");if(!i){let c=Ws(t);i=c.hardware.clone(!0),s=c.leather.clone(!0),a.add(i),r.add(s)}n={wheel:a,grip:r,hardware:i,leather:s,enabled:null},Sr.set(e,n)}if(n.enabled!==o){let{wheel:a,grip:r,hardware:i,leather:s}=n;for(let c of a.children)c.isMesh&&(c.visible=!o);for(let c of r.children)c.isMesh&&(c.visible=!o);i.visible=s.visible=o,n.enabled=o,a.makeCuff=o?w0:null,a.userData.wrist=o?[tn(0,t)[0]*.001+.011,-.025,.084]:null}return n}function Cr(e,t,o){let{wheel:n,grip:a}=Hn(e,t),r=n.parent,i=r.position;if(!o[t]){let l=new Q,p=new Q;l.name="Wheel preview",p.userData.wrist=n.userData.wrist,p.makeCuff=w0;let h=Ia(l,{position:i.clone(),quaternion:r.quaternion.clone()},p,i.x,i.y+.089);l.children[0].name="Preview sleeves",o[t]={anchor:l,bind:p,sleeves:h}}let{anchor:s,bind:c,sleeves:f}=o[t];return r.parent.add(s),(l,p,h,d)=>(s.visible=l,a.visible=l,n.rotation.z=l?p:0,l&&(c.quaternion.copy(n.quaternion),f(!0,h,d)),i)}var C0=e=>Math.max(-1,Math.min(1,e));function Ar(e,t,o,n,a,r){let i=Math.exp(-a*n),s=Math.exp(-r*n);return t+(e-t)*s+(o-t)*r*(i-s)/(r-a)}function Ns(){let e=0,t=0,o=0,n=0,a=0,r=0,i={yaw:0,pitch:0,roll:0,look:0,down:0,interest:0};function s(l,p){e=C0(l),t=C0(p)}function c(l){if(l==="ArrowLeft"||l==="KeyA")s(e-.44,t);else if(l==="ArrowRight"||l==="KeyD")s(e+.44,t);else if(l==="ArrowUp"||l==="KeyW")s(e,t-.44);else if(l==="ArrowDown"||l==="KeyS")s(e,t+.44);else if(l==="Space"||l==="Home")s(0,0);else return!1;return!0}function f(l){return l>0&&(a=Ar(a,e,o,l,25,6.1),r=Ar(r,t,n,l,21,5.4),o+=(e-o)*(1-Math.exp(-25*l)),n+=(t-n)*(1-Math.exp(-21*l))),i.yaw=.449*a,i.pitch=-.222*r,i.roll=.041*a-.022*r,i.look=-C0(.57*o+.58*(o-a)),i.down=3.28*n+1.53*(n-r),i.interest=Math.min(1,Math.hypot(o-a,n-r)),i}return{aim:s,control:c,tick:f,get x(){return e},get y(){return t},reset(){e=t=o=n=a=r=0,f(0)}}}function Ir(e){let t=document.getElementById("sightCue"),o=document.getElementById("starCue"),n=Ns(),a=!1;function r(){o.style.left=50+44*n.x+"%",o.style.top=50+39*n.y+"%",o.hidden=n.x===0&&n.y===0}return{get active(){return a},show(i){a=i,e.classList.toggle("sighting",a),t.hidden=!a,a?r():(n.reset(),o.hidden=!0)},aim(i){let s=e.getBoundingClientRect(),c=i.clientX-s.left-s.width*.5,f=i.clientY-s.top-s.height*.5;Math.hypot(c,f)<=Math.min(28,Math.max(18,.05*Math.min(s.width,s.height)))?n.aim(0,0):n.aim(c/(.44*s.width),f/(.39*s.height)),r()},key(i){let s=n.control(i);return s&&r(),s},tick:n.tick}}function Gs(e,t,o,n){let a=Math.min(2160/Math.max(e,t),Math.sqrt(3e6/(e*t)),o*3/e,n*3/t);return[Math.max(1,Math.floor(e*a)),Math.max(1,Math.floor(t*a))]}function Hs(e,t,o){let{scene:n,camera:a}=t,r=e.domElement,i=r.width,s=r.height,[c,f]=Gs(o.width,o.height,i,s),l=document.createElement("canvas");l.width=c,l.height=f;let p=l.getContext("2d",{alpha:!1}),h=a.aspect;try{let d=e.getPixelRatio();for(let x=0;x<f;x+=s)for(let u=0;u<c;u+=i){let b=Math.min(c-u,i),m=Math.min(f-x,s);e.setViewport(0,(s-m)/d,b/d,m/d),a.setViewOffset(c,f,u,x,b,m),e.render(n,a),p.drawImage(r,0,0,b,m,u,x,b,m)}if(e.getContext().isContextLost())throw Error("No graphics context");return l}finally{a.aspect=h,a.clearViewOffset(),e.setViewport(0,innerHeight-o.bottom,o.width,o.height),e.info.reset(),e.render(n,a)}}function Lr(){let e=z=>document.getElementById(z),t=e("poseHold"),o=e("poseRate"),n=e("poseStep"),a=e("photoTake"),r=e("photoSheet"),i=e("printShot"),s=e("photoSave"),c=e("photoStatus"),f=[1,.5,.25],l=!1,p=0,h=0,d=!1,x=0,u="";function b(){let z=l?"동작 재생":"동작 정지";t.setAttribute("aria-pressed",String(l)),t.setAttribute("aria-label",z),t.title=z+" (P)",o.textContent=f[p]+"×",o.setAttribute("aria-label","재생 속도 "+f[p]+"배"),o.dataset.slow=String(p!==0)}function m(){x++,u&&URL.revokeObjectURL(u),u="",s.removeAttribute("href"),i.removeAttribute("src"),s.hidden=i.hidden=!0}r.onclose=()=>{r.open||m()},e("photoClose").onclick=()=>r.close();function g(){l=!l,h=0,b()}function y(){p=(p+1)%f.length,b()}function v(){l=!0,h++,b()}function M(){d=!0}t.onclick=g,n.onclick=v,o.onclick=y,a.onclick=M;let T={KeyP:g,KeyL:y,Period:v,KeyF:M};return{get reviewing(){return r.open},reset(){l=d=!1,p=h=0,r.open&&r.close(),b()},control(z){return r.open?(z==="Escape"&&r.close(),!0):Object.hasOwn(T,z)?(T[z](),!0):!1},tick(z){return r.open?0:h?(h--,1/30):d||l?0:z*f[p]},capture(z,C,L,A){if(!d||h||r.open)return;d=!1,m();let k=x;c.textContent="사진 준비 중",r.showModal();let S=()=>{k===x&&(c.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let I=Hs(z,C,L),R=I.width+" × "+I.height;I.toBlob(G=>{if(!(!r.open||k!==x)){if(!G)return S();u=URL.createObjectURL(G),i.onerror=S,i.onload=()=>{!r.open||k!==x||(s.href=u,s.download="Nightline-"+A+".jpg",c.textContent=R,s.hidden=i.hidden=!1)},i.src=u}},"image/jpeg",.957)}catch{S()}}}}var q=e=>document.getElementById(e),Vs=e=>"#"+e.toString(16).padStart(6,"0");function Ds(e){let t=Fo[e],o=kt[e];return ge(384,512,(n,a,r)=>{n.translate(a/2,r/2),n.scale(a/(o.width*1.7),r/(o.length*1.37));function i(s,c,f,l,p,h){n.save(),n.translate(s,c),n.scale(f,l);let d=n.createRadialGradient(0,0,h,0,0,1);d.addColorStop(0,"rgba(1,3,11,"+p+")"),d.addColorStop(.54,"rgba(1,3,12,"+p*.48+")"),d.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=d,n.fillRect(-1,-1,2,2),n.restore()}i(0,0,o.width*.82,o.length*.675,.87,.26);for(let s of[-1,1]){i(s*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[c,f]of[[t.front,t.frontTrack],[t.back,t.rearTrack]]){let l=s*f;i(l,c,.386,.484,.76,.13),i(l,c,.222,.263,1,.29),i(l,c,.154,.138,.91,.32)}}})}function Es(){let e=new uo,t=new kn(35,1,.05,48),o=Ke(9957113),n=Ke(14740735),a=Ke(16363088),r=new Q;e.userData.depot=!0,e.add(r),e.background=new Ee(1054500),e.fog=new ga(1318197,9,27),e.add(new un(14937855,10323104,1.46));let i=[];for(let[m,g,y,v,M]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let T=new Uo(m,g);T.position.set(y,v,M),e.add(T),i.push(T)}let s=ge(1024,1024,(m,g,y)=>{m.fillStyle="#444e61",m.fillRect(0,0,g,y),m.strokeStyle="#222c41",m.lineWidth=2;for(let M=0;M<=g;M+=128)m.strokeRect(M,0,128,y),m.strokeRect(0,M,g,128);m.translate(512,512);for(let[M,T,z]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])m.strokeStyle=T,m.lineWidth=z,m.beginPath(),m.arc(0,0,M,0,Math.PI*2),m.stroke();for(let M=0;M<96;M++)m.fillStyle=M%4?"#acbdd3":"#d1ff66",m.fillRect(-1,380,2,M%4?6:14),m.rotate(Math.PI/48);for(let M of[-1,1])m.fillStyle="#dbe6f6",m.fillRect(-264,M*180,528,3),m.fillRect(-264,M*187,528,1),m.fillStyle="#182238",m.fillRect(-259,M*225,89,13),m.fillStyle="#b6efdd",m.font="bold 10px Arial",m.fillText("T H R    /    2 1 9",-252,M*225+10);let v=m.createRadialGradient(0,0,80,0,0,545);v.addColorStop(0,"#a4bfd137"),v.addColorStop(1,"#040c20b0"),m.fillStyle=v,m.fillRect(-512,-512,1024,1024)});V(r,0,-.15,0,60,.2,60,1514539),ue(r,new X(10,10),new Ue({map:s,shininess:5}),0,.001).rotation.x=-Math.PI/2;let c=ge(256,256,m=>{let g=m.createRadialGradient(128,128,34,128,128,128);g.addColorStop(0,"#00000aff"),g.addColorStop(.53,"#00000ae6"),g.addColorStop(1,"#00000a00"),m.fillStyle=g,m.fillRect(0,0,256,256)}),f=ue(e,new X(1,1),new O({map:c,transparent:!0,depthWrite:!1}),0,.012,0);f.rotation.x=-Math.PI/2;let l=ge(2048,512,(m,g,y)=>{m.fillStyle="#283549",m.fillRect(0,0,g,y),m.fillStyle="#b6e8f1",m.font="italic 950 215px Arial",m.fillText("NIGHTLINE",82,293,1480),m.fillStyle="#a9b8d0",m.font="bold 58px Arial",m.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),m.fillStyle="#caff55",m.font="italic 900 292px Arial",m.fillText("02",1590,354,377),m.fillStyle="#0e18252e";for(let v=0;v<512;v+=24)m.fillRect(0,v,g,4)}),p=new O({map:l});for(let m=0;m<4;m++){let g=new Q;g.rotation.y=m*Math.PI/2,e.add(g),V(g,0,4,-8.4,16.8,9,.25,2108994),ue(g,new X(10.6,2.65),p,0,2.86,-8.21);for(let y=-8;y<=8;y++)Math.abs(y)>=6&&(V(g,y,3,-8,.27,6,.42,1253684),V(g,y,2,-7.77,.046,3.63,.027,y%2?o:n)),V(g,y,.4,-8,.981,.8,.48,1054501),V(g,y,.397,-7.74,.55,.041,.023,a);for(let y=-7;y<0;y+=2.1)V(g,0,5.5,y,14,.142,.366,1515314),V(g,0,5.414,y,12,.037,.189,n);V(g,0,1.146,-8.11,16,.045,.11,o),V(g,0,4.441,-8.025,16,.102,.14,n),Oe(g)}Oe(r);let h=new Q;e.add(h);let d=ge(1024,1024,(m,g,y)=>{let v=m.createRadialGradient(g*.62,y*.46,15,g*.55,y*.5,g*.56);v.addColorStop(0,"#516375"),v.addColorStop(.45,"#2a3c50"),v.addColorStop(1,"#0c1224"),m.fillStyle=v,m.fillRect(0,0,g,y);let M=m.createLinearGradient(0,0,g,y);M.addColorStop(0,"rgba(89,170,183,.32)"),M.addColorStop(.54,"rgba(120,190,219,0)"),M.addColorStop(1,"rgba(242,156,114,.19)"),m.fillStyle=M,m.fillRect(0,0,g,y)}),x=ue(e,new X(2,2),new O({map:d,depthTest:!0,depthWrite:!0}));x.renderOrder=-100;let u=[];function b(m){f.material.map=m==null?c:u[m]??(u[m]=Ds(m))}return{scene:e,camera:t,turntable:h,shadow:f,shell:r,lamps:i,sweep:x,setGround:b}}function Us(e,t,o,n,a){let r=null,i=0,s,c=0,f=0,l=null,p=0,h=Lr(),d=q("turntable"),x=Ir(d),u,b,m=0,g=[],y=[],v=!1,M=0,T=[...q("carView").children],z=new J,C=new J,L=new J(0,1,0);function A(w){M=w,w===6&&(m=0),c=[.82,Math.PI-.288,1.934,-.054,.329,2.115,0][w],f=[.245,.157,.134,.286,.213,.089,.175][w];for(let[B,j]of T.entries())j.setAttribute("aria-pressed",B===w?"true":"false");q("dragText").textContent=w===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":w===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",p=performance.now()}for(let[w,B]of T.entries())B.onclick=()=>A(w);let k=!1,S,I=!0,R=!1,G=!1,K=0,N=0,_=0,H=1,D,U,oe,ye=q("broadcast"),Be=q("airSay"),ae=q("airNo"),le=-1,tt=-1,Ae=-1;function lo(w){if(ye.hidden!==!w&&(ye.hidden=!w),!w)return;tt!==w.idx&&(tt=w.idx,Ae=-1,ye.setAttribute("aria-label",w.text+"　다음 대사"),Be.replaceChildren(...Array.from(w.text,Z=>{let fe=document.createElement("span");return fe.textContent=Z,fe})));let B=w.listening?"수신 대기":"송신 0"+(w.idx+1);ae.textContent!==B&&(ae.textContent=B,ye.classList.toggle("listening",w.listening)),w.index!==Ae&&(Be.children[Ae]?.classList.remove("saying"),Ae=w.index,Be.children[Ae]?.classList.add("saying"));let j=Math.round(w.progress*400);le!==j&&(le=j,ye.style.setProperty("--read",j*.25+"%"))}ye.onclick=()=>{!k||N!==3||(_=f0[(p0(_).idx+1)%f0.length].start+.06)};let Rt=new Map;q("retryIsol").onclick=()=>S.retry();function fo(){let w=S.uniform==="ready",B=S.uniform==="fallback";q("retryIsol").hidden=!B;let j=q("gearApply");j.disabled=!w;let Z=B?"불러오기 실패":w?U?"의상 적용 후 돌아가기":"장비 적용":D?.look?"의상을 불러오는 중…":"한이솔을 불러오는 중…";j.textContent!==Z&&(j.textContent=Z);let fe=R?"심야선 복구반　·　고층 구조 장비":G?"심야선 통신 복구반　·　작업복":S.uniform==="loading"?"219 기동복을 불러오는 중":S.uniform==="fallback"?"연결을 확인하고 다시 시도하세요":D?.look?ua[D.look]:D?(D.top==="tee"?"반팔 티":"스포츠 브라")+"　/　"+{base:"기본 쇼츠",leggings:"레깅스",denim:"청바지",skirt:"치마"}[D.bottom]:"통신 복구반　·　재킷과 레깅스";q("profession").textContent!==fe&&(q("profession").textContent=fe)}function Bt(w,B=!1){R=w,G=B;let j=R?"ascent":G?"work":"unit";Rt.has(j)||Rt.set(j,n().runner(R,G)),S=Rt.get(j),S.outfit(D),r.turntable.clear(),r.turntable.add(S.root),fo()}let de=["frameRack","paceRack","gearRack","moodRack"];function ve(){if(U){q("ridePose").setAttribute("aria-pressed",!!U.clip),q("scanLook").setAttribute("aria-pressed",U.scanning);for(let w of["look","top","bottom","section"])for(let B of q("gearPage").querySelectorAll("[data-"+w+"]"))B.setAttribute("aria-pressed",B.dataset[w]===(w==="section"?oe:D?.[w]));q("baseSet").setAttribute("aria-pressed",D?.top==="sport"&&D.bottom==="base"),q("uniformSet").setAttribute("aria-pressed",!D)}x.show(k&&N===4),ye.hidden=!k||N!==3,q("dragText").hidden=!ye.hidden,d.classList.toggle("airing",!ye.hidden);for(let[w,B]of de.entries())for(let[j,Z]of[...q(B).children].entries())Z.setAttribute("aria-pressed",j===[H,U?.scanning||U?.clip?-1:K,D?-1:R?2:G?3:I?0:1,N][w]?"true":"false")}for(let[w,B]of de.entries())for(let[j,Z]of[...q(B).children].entries())Z.onclick=()=>{w===0&&(H=j),w===1&&U&&(U.scanning=!1,U.clip=null),w===1&&(K=j,_=0,j&&(H=0)),w===2&&(D=null,S.outfit(null),I=j===0,(R!==(j===2)||G!==(j===3))&&(Bt(j===2,j===3),H=0,K=0,_=0)),w===3&&(N=j,_=0,H=Math.max(2,H),K=0),N===4&&(w===1&&j>0?N=0:(c=Math.PI,f=0,(w===3||w===2)&&(H=3))),p=performance.now()+3400,ve()};function Mt(){U={scanning:!1};for(let w of q("adjust").querySelectorAll("input"))w.value=w.defaultValue,w.oninput();c=Math.PI,f=0,N=K=_=0,ve()}function po(w){oe=w,U.clip=null,q("gearPage").scrollTop=0,q("gearPage").dataset.panel=oe,oe==="face"?(K=0,U.scanning=!1,H=3):(H=0,N>=3&&(N=0)),ve()}function Se(w){let B=w?"캐릭터 관찰실":"테헤란 차고";if(q("roomName").textContent=B,q("inspectMode").hidden=w,q("showroom").ariaLabel=B,q("gearPage").classList.toggle("lab",w),q("gearPage").scrollTop=0,q("gearApply").textContent=w?"의상 적용 후 돌아가기":"장비 적용",!w){U=null;return}I=!1,Bt(!1),Mt(),po("face")}q("visitLab").onclick=()=>Se(!0);for(let w of q("labTabs").children)w.onclick=()=>po(w.dataset.section);for(let[w,B]of[...q("orbitRack").children].entries())B.onclick=()=>{c=[Math.PI,Math.PI*1.5,0,5.56][w],f=w===3?-.32:0,w===3&&(H=3),N===4&&(N=0),ve()};for(let w of q("adjust").querySelectorAll("input"))w.oninput=()=>{let B=w.id.slice(3).toLowerCase(),j=B==="turn"||B==="nod";U[B]=Number(w.value)*(j?Math.PI/180:.01),w.nextElementSibling.value=w.value+(j?"°":"%"),(B==="jaw"||B==="gaze")&&N>=3&&(N=0,ve())};q("labReset").onclick=Mt,q("scanLook").onclick=()=>{U.clip=null,U.scanning=!U.scanning,_=K=N=0,U.scanning&&(H=2),ve()},q("ridePose").onclick=()=>{U.scanning=!1,U.clip=U.clip?null:"ride",_=K=N=H=0,f=0,c=U.clip?Math.PI*1.39:Math.PI,ve()};function Pe(w){D=w,S.outfit(w),H=0,f=0,ve()}let fn={top:"sport",bottom:"base"};for(let w of q("wardrobe").querySelectorAll("[data-top],[data-bottom]"))w.onclick=()=>Pe({...D?.top?D:fn,...w.dataset});for(let w of q("lookRack").querySelectorAll("[data-look]"))w.onclick=()=>Pe({look:w.dataset.look});q("baseSet").onclick=()=>Pe(fn),q("uniformSet").onclick=()=>Pe(null);function ho(w){Se(!1),k=w,k||x.show(!1),ye.hidden=!k||N!==3,q("dragText").hidden=!ye.hidden,d.classList.toggle("airing",!ye.hidden),q("gearPage").hidden=!k,q("carPage").hidden=k,q("inspectMode").textContent=k?"차량 보기　↗":"한이솔 보기　↗",q("inspectMode").ariaLabel=k?"차량 보기":"한이솔 인물 보기",q("dragText").textContent=k?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",p=performance.now(),k?(Bt(R,G),c=Math.PI+(N===4?0:.281),f=N===4?0:.016,r.turntable.clear(),r.turntable.add(S.root),r.setGround(null),r.shadow.scale.set(.88,1.11,1),ve()):(A(0),pn())}q("inspectMode").onclick=()=>ho(!k),q("gearApply").onclick=()=>wt(!0);function pn(){let w=i,B=kt[w],j=o(w);r.turntable.clear(),u=null;let Z=j.root.clone(!0);for(let W of Z.getObjectsByProperty("name","driver close"))W.removeFromParent();Hn(Z,w),b=null,Z.visible=!0,Z.traverse(W=>{(W.name==="driver street"||W.name==="grip"||W.name==="driver arms"||W.name==="exhaust")&&(W.visible=!1),["steering","knuckle","rolling","coach"].includes(W.name)&&W.rotation.set(0,0,0),W.name==="wiper"&&(W.rotation.z=.051),W.name==="deck brake"&&(W.children[0].rotation.x=0,W.position.y=0),W.name==="active spoiler"&&(W.rotation.x=0,W.position.y=W.userData.rest??.945),W.name==="side view"&&(W.material=Pn(6124937))}),Z.position.set(0,.012,0),Z.rotation.set(0,0,0),r.turntable.add(Z),r.setGround(w),r.shadow.scale.set(B.width*1.7,B.length*1.37,1),q("carName").textContent=B.name,v=G!==!!t.classic||R!==!!t.climb||I!==(t.helmet!==!1),q("carChoose").textContent=v?"장비와 차량 함께 적용":"이 차량 선택",q("carCode").textContent=B.code,q("carInfo").textContent=B.summary,q("carIndex").textContent="0"+(w+1)+"   /   0"+kt.length,q("vehicleSpecs").innerHTML=[["길이",B.length.toFixed(2)+" m"],["주행 상한",Math.round(B.top*3.6)+" km/h"],["부스트 상한",Math.round(B.boost*3.6)+" km/h"]].map(([W,ot])=>"<div><span>"+W+"</span><b>"+ot+"</b></div>").join("");let fe=q("swatches");fe.replaceChildren();for(let[W,[ot,Do]]of B.colors.entries()){let Ze=document.createElement("button");Ze.style.setProperty("--paint",Vs(Do)),Ze.title=ot,Ze.setAttribute("aria-label",ot),Ze.onclick=()=>{s[i]=W,Vo()},fe.appendChild(Ze)}Vo()}function Vo(){let w=i,B=s[w];o(w).paint.color.setHex(t0(w,B)),q("colorName").textContent=kt[w].colors[B][0];for(let[j,Z]of[...q("swatches").children].entries())Z.setAttribute("aria-pressed",j===B?"true":"false")}function Me(w=!1,B,j=!1){h.reset(),_=0,r||(r=Es()),i=B??t.vehicleId,s=[...t.paint],c=.82,f=.245,p=performance.now(),q("showroom").hidden=!1,document.body.classList.add("inGarage"),q("hud").inert=!0,D=j?null:t.outfit,I=!j&&t.helmet!==!1,R=j||!!t.climb,G=!R&&!!t.classic,v=!1,K=0,N=0,H=1,ho(w),j&&A(5)}function wt(w){if(w&&k&&S.uniform!=="ready"||q("showroom").hidden)return;w&&((k||v)&&(t.helmet=I,t.climb=R,t.classic=G,t.outfit=R||G?null:D),k||(ma(t,i),t.paint=s),t.save(t,k?"crew":"vehicle"));for(let j=0;j<kt.length;j++)o(j,!1)?.paint.color.setHex(t0(j,t.paint[j]));q("showroom").hidden=!0,document.body.classList.remove("inGarage"),q("hud").inert=!1,r.turntable.clear(),e.setViewport(0,0,innerWidth,innerHeight),l=null;let B=v&&!k?R?"등강복":G?"기존 작업복":I?"현장 헬멧":"무전 이어셋":"";for(let j of y)j?.torso.removeFromParent();u=null,a(w,k,B)}function _t(w){if(k){H=(H+w+5)%5,ve();return}i=(i+w+kt.length)%kt.length,pn()}q("carPrev").onclick=()=>_t(-1),q("carNext").onclick=()=>_t(1),q("carChoose").onclick=()=>wt(!0),q("carBack").onclick=()=>wt(!1);function dn(w){q("poseHold").getAttribute("aria-pressed")!=="true"&&h.control("KeyP");let B=w===0?0:P(Math.sin(m*1.28)+w,-1,1);m=Math.asin(B)/1.28}d.onpointerdown=w=>{w.target.closest("button")||l||w.button!==0||(d.setPointerCapture(w.pointerId),x.active&&x.aim(w),l={id:w.pointerId,x:w.clientX,y:w.clientY})},d.onpointermove=w=>{if(!l||w.pointerId!==l.id)return;if(x.active)return x.aim(w);if(!k&&M===6){w.clientX!==l.x&&dn((w.clientX-l.x)*3.4/d.clientWidth),f=P(f+(w.clientY-l.y)*.002,-.02,.38),l.x=w.clientX,l.y=w.clientY;return}c+=(w.clientX-l.x)*.009;let B=!k&&M===3;f=P(f+(w.clientY-l.y)*.0045,k||B?-.375:.045,k?.565:1.07),B&&(c=P(c,-1.33,1.33)),l.x=w.clientX,l.y=w.clientY,p=performance.now()+3100},d.onlostpointercapture=d.onpointercancel=d.onpointerup=w=>{w.pointerId===l?.id&&(l=null)};function Yn(w){if(!h.control(w)&&!(x.active&&x.key(w))){if(!k&&M===6&&["KeyA","KeyD","KeyS"].includes(w))return dn(w==="KeyS"?0:w==="KeyA"?-.18:.18);(w==="ArrowLeft"||w==="KeyA")&&_t(-1),(w==="ArrowRight"||w==="KeyD")&&_t(1),(w==="Escape"||w==="KeyG")&&wt(!1),w==="KeyH"&&ho(!k),w==="Enter"&&wt(!0)}}function Xn(w,B,j){if(!r||q("showroom").hidden||h.reviewing)return;B=h.tick(B),!l&&j&&w-p>2e3&&!k&&!M&&(c+=B*.118);let Z=d.getBoundingClientRect(),fe=Z.width/Z.height,{camera:W,turntable:ot,shadow:Do}=r;W.aspect=fe;let Ze=!k&&M===5;r.scene.userData.occupant=Ze;let Jn=!k&&M===6;if(!Jn&&!k&&b&&b(!1,0,R),Ze&&!u&&(u=qa(ot.children[0],i,n(),R,y,G)),!k&&u&&u(Ze,B,I,j,D),k){fo();let ke=[3.67,1.589,.884,1.143,1.204][H],We=[K===4?.975:.5,.405,.184,.152,.074][H],pt=[K===3?1.35:1.19,.48,.235,.172,.061][H],Zt=K===3?1.052:.877;if(!H&&Z.height<480){let jt=Math.min(.29,65/Z.height),nt=.072,Yt=K===3?2.24:1.86;pt=Math.max(pt,Yt/(2*(1-jt-nt))),Zt=Yt*.5+Math.max(pt,We/fe)*(nt-jt)}W.fov=2*Math.atan(Math.max(pt,We/fe)/ke)*180/Math.PI,_+=B;let dt=null;if(K===3){let jt=_,nt=(jt%2.12-.618)*60,Yt=Math.floor(jt/2.12)%2?1:-1;dt={jump:nt<0||nt>Ha?null:{...Va(nt),lead:Yt}}}if(k&&(S.root.position.x=0),K===4){let jt=_,nt=(jt%1.337-.318)*60,Yt=Math.floor(jt/1.337)%2?1:-1;dt={dodge:nt>0&&nt<za?Sa(nt,Yt):null};let e0=P((nt-4)/22,0,1);S.root.position.x=(e0*e0*(3-2*e0)-.5)*.56*Yt}let ht=N===3?p0(_):null,Eo=x.active?x.tick(B):null;Eo&&(dt={fixation:Eo}),ht&&(lo(ht),dt={...dt,voice:ht}),U&&(dt={...dt,lab:{...U,mood:N<3?[0,-1,1][N]:null,scan:U.scanning?_:null,time:_}}),S.update(B,[0,2.35,6.35,5.33,0][K],0,I,ht?.expression??(Eo?-Eo.interest*.24:[0,-1,1][N]),ht?.gaze??Eo?.look??[0,.45,-.36][N],ht?.jaw??U?.jaw??0,0,dt),ot.rotation.y=c,H>=2?(C.set(0,H===4?.001:-.008,H===4?-.081:H===3?-.012:-.016),S.head.localToWorld(C)):H===1?(C.set(0,.397,-.024),S.body.localToWorld(C)):C.set(0,Zt,0),W.position.copy(C),W.position.z+=ke*Math.cos(f),W.position.y+=ke*Math.sin(f),W.lookAt(C)}else if(Ze)z.set(La(i),i===1?1.235:i===2?1.012:1.044,.017).applyAxisAngle(L,c),W.position.copy(z),W.position.z+=2.43*Math.cos(f),W.position.y+=2.43*Math.sin(f),W.fov=Math.atan(Math.max(.31,.398/fe)/2.43)*360/Math.PI,W.lookAt(z);else if(Jn){b??(b=Cr(ot.children[0],i,g)),m+=B;let ke=j||l||q("poseHold").getAttribute("aria-pressed")==="true"?-1.204*Math.sin(m*1.28):0,We=b(!0,ke,R,!R&&!G),pt=.494;z.copy(We);let Zt=P((480-Z.height)/234,0,1);z.y+=.029-.021*Zt,W.position.copy(z),W.position.y+=pt*Math.sin(f),W.position.z+=pt*Math.cos(f),W.lookAt(z),W.fov=Math.atan(Math.max(.234+.051*Zt,.274/fe)/pt)*360/Math.PI}else if(M===3)W.fov=P(Math.atan(1.228/fe)*360/Math.PI,62,94),W.position.set(-.071,i===1?1.368:i===2?1.121:1.17,.303),W.rotation.set(-f,-c,0,"YXZ");else if(M){let ke=Fo[i],We=M===2,pt=M===1,Zt=We?.636:1.19,dt=We?.798:1.768,ht=We?1.86:5.491;z.set(We?-ke.frontTrack:0,We?ke.radius+.056:i===1?.834:.646,We?ke.front:pt?-1.131:1.212).applyAxisAngle(L,c),W.position.copy(z),W.position.z+=ht*Math.cos(f),W.position.y+=ht*Math.sin(f),W.fov=Math.atan(Math.max(Zt,dt/fe)/ht)*360/Math.PI,W.lookAt(z)}else{let ke=Math.min(7.15,4.42/Math.max(.001,Math.sin(f)));W.fov=Math.max(31,2*Math.atan((kt[i].length*.5+.84)/(fe*ke))*180/Math.PI,2*Math.atan((1.57+Math.sin(f)*1.36)/ke)*180/Math.PI),W.position.set(0,.78+Math.sin(f)*ke,Math.cos(f)*ke),W.lookAt(0,i===1?.88:.74,0)}let hn=k&&(!!U||H>=1||R);if(r.shell.visible=!hn,r.sweep.visible=hn,r.shadow.visible=!hn||k&&H===0,hn){let ke=H===0?5.6:4,We=Math.tan(Math.PI*W.fov/360)*ke;r.sweep.quaternion.copy(W.quaternion),r.sweep.position.copy(W.position).addScaledVector(W.getWorldDirection(new J),ke),r.sweep.scale.set(We*Math.max(1,fe)*1.001,We*1.001,1)}let[da,ha,$n]=r.lamps;da.position.set(...k?[4.6,6.7,6.92]:[6,12,3]),da.intensity=k?2.32:2.43,ha.position.set(...k?[-5,3,-3]:[-8,6,-4]),ha.intensity=k?2.55:2.03,$n.position.set(...k?[-4,1.8,6.7]:[2,3,-7]),$n.color.setHex(k?16772837:16758446),$n.intensity=k?1.4*(U?.light??1):1.24,W.updateProjectionMatrix(),ot.rotation.y=!k&&(M===3||Jn)?0:c,Do.rotation.set(-Math.PI/2,0,c,"YXZ"),e.setViewport(0,innerHeight-Z.bottom,Z.width,Z.height),e.info.reset(),e.render(r.scene,W),h.capture(e,r,Z,k?"Isol":["Haetae-GT","Moa-R","Seolho-S"][i])}return{enter:Me,command:Yn,draw:Xn,previewWheel(){A(6)},previewCharacter(w){if(k){if(I=!1,w==="lab"||w==="closet"){Se(!0),w==="closet"&&po("closet");return}Bt(w==="ascent"),w==="gear"&&(K=1),w==="motion"&&(K=3,_=.914,h.control("KeyL"),h.control("KeyL")),w==="unit"&&(K=0,N=0),w==="radio"&&(N=3),w==="gaze"&&(N=4),H=w==="eyes"?4:w==="gaze"||w==="isol"||w==="motion"||w==="radio"?3:0,R||(c=Math.PI+(w==="gear"?.667:.193),f=.013),N===4&&(c=Math.PI,f=0),ve()}},get display(){return r?.turntable.children[0]},get inspecting(){return k?S:null},get open(){return!q("showroom").hidden}}}var Dn=3.39,I0=6.98,Ce=9.6,Ft=2226,ro=2441,En=2486,je={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},bt=e=>e==="station"?"shuttle":"station",no=(e,t)=>({x:Y(e)-t,z:e,lane:-t}),Qt=e=>Y(e.z)-e.x<Ce?"station":"shuttle",qr=e=>e&&e.index<3,Un=e=>e.echo.truck.z-e.z,gt=e=>-e.truck.lane;function Rr(e){let{index:t,perfect:o,retries:n,faults:a}=e.echo;t>0&&(e.echoSave={version:1,index:t,perfect:o,retries:n,faults:a,z:e.echo.z,elapsed:e.time,collisions:e.mission.collisions}),e.save(e)}function Br(e,t=!1){let o=e.echo,n=we[o.index],a=o.z??n?.start??1942;e.place(a,n?-5.76:-9.6,Math.PI+Fe(a));let r=a+83;Object.assign(o,{phase:n?"seek":"route",truck:{...no(r,Ce),v:12,a:Math.PI+Fe(r)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:a,lean:null,tracking:0,cached:0}),e.charge=n?26:80,e.moving=!1,Vr(o),t&&e.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function jr(e,t=null){let o=Ca(t);e.newRun(),e.stage=7,e.echo={...o||Pa(),continued:!!o},e.time=e.echo.elapsed,e.mission.collisions=e.echo.collisions,Br(e)}function ao(e,t,o=1.85){e.message=t,e.flash=o}function Vn(e,t="저장한 신호부터 다시 출발합니다"){let o=e.echo;o.retries++,o.attempted=!0,Br(e,!0),ao(o,t,2.5),Rr(e)}function Wr(e){let t=e.echo;return Vt(t)||t.phase==="done"?null:t.phase==="home"?no(En,je[t.both?bt(t.primary):t.primary].lane):t.phase==="bonus"?no(ro,je[bt(t.primary)].lane):t.phase==="route"?no(Ft,je[Qt(e)].lane):t.phase==="return"?no(e.z+47,t.returnLane):t.phase==="pass"?no(t.truck.z+11,Ce+3.84*we[t.index].side):no(t.truck.z-21,gt(t))}function Nr(e){let t=e.echo;return Vt(t)?"건너뛰기":t.phase==="ready"?"접속":t.phase==="pass"?"추월 중":t.phase==="return"?"재탐색":t.phase==="seek"?"수신 중":"전력 전송"}function L0(e){let t=e.echo;if(Vt(t))return Gr(e);if(t.phase==="seek"&&t.hold>.66){t.buffer=.55;return}if(t.phase!=="ready"){t.phase==="seek"&&ao(t,"발신차 뒤 12~51m에서 신호 수신",1.5);return}t.phase="pass",t.turnTime=1/0,t.readTime=0,t.passed=0,t.buffer=0,t.wrong=0,e.effect("pickup")}function Fs(e){let t=e.echo,o=P(68+t.perfect*7+(t.both?11:0)-Math.min(18,t.faults*3+t.retries*6)-Math.min(12,e.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function Gr(e){let t=e.echo;t.phase="done",e.place(Po,Sn,Math.PI+Fe(Po)),t.rating=Fs(e),e.stage=4,e.s[3]=0,e.boostTime=0,e.radio=null,e.heat=0,e.echoSave=null,e.reward(12,!0),e.reward(t.primary==="station"?13:14,!0),t.both&&e.reward(15,!0),t.perfect===3&&!t.retries&&!e.mission.collisions&&!t.faults&&e.reward(16,!0),!t.continued&&!t.retries&&(e.echoBest=Math.min(e.time,e.echoBest||1/0)),e.echoScore=Math.max(e.echoScore||0,t.rating.total),e.completed=!0,e.save(e),e.effect("finish")}function Qs(e){let t=e.echo,o=t.readTime<=4.65&&!t.attempted&&t.openTime<2.6&&t.turnTime<1.02;t.z=Math.floor((e.z-9)/5)*5,t.index++,o&&t.perfect++,t.attempted=!1,t.phase=t.index===3?"route":"return",t.returnLane=Ce+3.84*we[t.index-1].side,t.age=0,t.tracking=t.cached=0,t.hold=t.readTime=t.openTime=0,e.effect("pickup"),Qo(e,t.index===3?65:21),ao(t,(o?"정밀 복사":"기록 복구")+"  ·  "+t.index+" / 3"),t.index===3?e.say("isol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):e.say(...we[t.index].line,6),Rr(e)}function A0(e,t){let o=e.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=Y(e.z)-e.x<Ce?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,ao(o,t,2.3),e.effect("miss")}function Ks(e,t){let o=Y(e.z)-e.x;if(t.phase==="route")e.z>=Ft&&(t.primary=Qt(e),t.phase=t.perfect>=2?"bonus":"home",e.effect("pickup"),ao(t,je[t.primary].name+" 전력 연결"),t.phase==="bonus"?e.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):e.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(t.phase==="bonus"&&e.z>=ro)t.both=Math.abs(o-je[bt(t.primary)].lane)<=2.33,t.phase="home",t.both&&(ao(t,"두 회선 모두 복구"),e.effect("pickup"));else if(t.phase==="home"&&e.z>=En){let n=P(e.s[3],21,61);t.phase="parking",t.arrival={z0:e.z,speed:n,lane:e.x-Y(e.z),elapsed:0,duration:2*(Po-e.z)/n},e.radio=null,e.boostTime=0,e.heat=0,e.hit=0}}function Hr(e){let t=e.echo,o=t.arrival;if(o.elapsed+=E,e.sim.run(0,0,!0,!1,e.x-Y(e.z)),t.phase==="parking"){let n=P(o.elapsed/o.duration,0,1),a=1-(1-n)*(1-n),r=o.z0+(Po-o.z0)*a,i=Dr(a),s=o.lane+(Sn-o.lane)*i,c=(Sn-o.lane)*6*a*(1-a)/(Po-o.z0);e.s.set([Y(r)+s,r,Math.PI+Fe(r)-Math.atan(c),o.speed*(1-n),0]),n>=1&&(t.phase="call",o.elapsed=0,e.effect("door"))}else o.elapsed>I0?Gr(e):o.elapsed>Dn&&!o.replied&&(o.replied=!0,e.effect("radio"))}function Vr(e){let t=we[e.index];if(e.lean=null,!t||!e.index)return;let o=Math.max(e.truck.z+26,t.open-286),n=t.open-17;n-o>131&&(e.lean={a:o,b:n,sign:e.index===1?1:-1})}function Dr(e){return e=P(e,0,1),e*e*(3-2*e)}function nn(e,t=e.truck.z){let o=e.lean;if(!o||t<=o.a||t>=o.b)return Ce;let n=Math.min((o.b-o.a)*.355,62);return Ce+o.sign*3.84*Dr(Math.min(t-o.a,o.b-t)/n)}function Os(e,t,o,n){let a=t.truck,r=a.z-e.z,i=Y(e.z)-e.x-gt(t),s=t.phase==="return",c=s?Math.max(o.speed+8,e.s[3]+15):o.speed;!s&&r>91&&(c=Math.max(4,o.speed-(r-91)*.34)),s&&r>20&&(c=Math.max(o.speed,e.s[3]+(37-r)*.56)),s&&r<0&&Math.abs(i)<2.36&&(c=Math.min(c,Math.max(0,e.s[3]-(r+10)*1.6))),a.v+=P(c-a.v,-17*n,(s?13:6)*n);let f=a.x,l=a.z,p=a.a;a.z+=a.v*n,a.lane=-nn(t),a.x=Y(a.z)+a.lane;let h=(Y(a.z+.2)-nn(t,a.z+.2)-Y(a.z-.2)+nn(t,a.z-.2))/.4;a.a=Math.PI-Math.atan(h);let d=Math.hypot(a.z-l,a.x-f);a.travel=(a.travel||0)+d,a.steer=d>.012?P(Math.atan(3.469*xe(p,a.a)/d),-.48,.48):0,i=Y(e.z)-e.x+a.lane;let x=a.z-e.z,u=Math.abs(i);if(u<2.16&&Math.abs(x)<5.36){if(u>1.63||Math.abs(x)<4.88){let b=Math.sign(i)||1;e.s[0]=Y(e.z)+a.lane-b*2.18,e.lane=Da(a.lane-b*3.84),t.contact||l0(e,4.1)}else if(x<0)a.z=e.z-5.39,a.v=Math.min(a.v,Math.max(0,e.s[3]-.6)),a.x=Y(a.z)+a.lane;else{e.s[1]=a.z-5.39;let b=e.s[3];e.s[3]=Math.min(e.s[3],a.v-.5),t.contact||l0(e,b-a.v)}t.contact=.45}t.contact=Math.max(0,(t.contact||0)-n)}function Er(e,t){let o=e.echo;if(o.cruise=!1,!qr(o))return t;let n=o.truck,a=n.z-e.z,r=Math.abs(Y(e.z)-e.x-Ce);if(!e.steeringAssist||t.brake||t.gas<0||Math.abs(xe(e.a,Math.PI+Fe(e.z)))>.42)return t;let i=o.phase==="ready"||o.phase==="seek",s=a>0&&a<83,c=i&&s?n.v+(a-28)*.51:o.phase==="pass"&&r<2.12?n.v+Math.max(0,(a-11)*.66):o.phase==="return"?we[o.index].speed+4:1/0;return e.s[3]>c&&e.s[3]>1?(e.s[3]=Math.max(1,c,e.s[3]-24*E),o.cruise=!0,e.boostTime=0,{...t,gas:0,boost:!1}):t}function Ur(e){let t=e.echo;if(!e.moving)return;if(t.flash=Math.max(0,t.flash-E),t.age+=E,t.age<=E&&t.index===0&&!t.retries&&e.say(...we[0].line,6),t.age<=E&&t.continued&&t.index>0&&!t.began&&e.say(...we[t.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),t.began=!0,Math.abs(Y(e.z)-e.x)>18||e.z<t.origin-138?t.off+=E:t.off=0,t.off>5.5)return Vn(e,"발신 구역 이탈  ·  저장 지점에서 출발");if(!qr(t)){t.age>5.15&&t.phase==="route"&&!t.warned&&(t.warned=!0,e.say("control",t.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),Ks(e,t);return}let o=we[t.index];Os(e,t,o,E);let n=Un(e),a=Y(e.z)-e.x-Ce;if(e.z>o.deadline||t.truck.z>o.deadline+68||n>189)return Vn(e,"신호 이탈  ·  이번 기록부터 다시");let r=Math.abs(a+Ce-gt(t))<1.86&&n>=12&&n<=51&&e.s[3]>6&&Math.abs(xe(e.a,Math.PI+Fe(e.z)))<.38;if(t.phase==="return"){n>29&&(t.phase="seek",t.age=0,Vr(t));return}if(t.phase==="pass")return t.readTime+=E,a*o.side>1.04&&t.turnTime===1/0&&(t.turnTime=t.readTime),a*o.side>2.1&&a*o.side<5.65&&Math.abs(n)<7&&(t.passed+=E),n<-6.3?t.passed>.21&&a*o.side>1.86?Qs(e):A0(e,"반대쪽을 지났어요  ·  다시 수신"):t.readTime>7.5||n>85?A0(e,"시간 초과  ·  다시 수신"):void 0;if(n<1)return A0(e,"신호를 받기 전에 앞질렀어요");if(t.buffer=Math.max(0,t.buffer-E),e.z<o.open){t.lean&&Math.abs(Ce-gt(t))>3.2&&r&&(t.tracking+=E,t.tracking>=1.325&&!t.cached&&(t.cached=.86,Qo(e,14),e.effect("pickup"),ao(t,"밀착 수신  ·  다음 접속 단축")));return}t.cached>0&&(t.hold=t.cached,t.cached=0),r?t.hold=Math.min(1,t.hold+E/(1.05+.19*t.index)):t.hold=Math.max(0,t.hold-E*.78),t.hold===1?(t.openTime+=E,t.phase!=="ready"&&(e.effect("checkpoint"),t.phase="ready"),t.buffer>0&&L0(e)):t.hold<.63&&(t.phase="seek")}var q0={dual:[["한별","언니, 승강기에서 나왔어. 지금 손전등 보이지?"],["한이솔","하나, 둘, 셋. 찾았다! 별아, 오늘은 같이 타고 가자."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["한이솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["한별","우리 막차 왔어! 이제 승강기만 남았지?"],["한이솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},_s=Object.fromEntries(Object.entries(q0).map(([e,t])=>[e,Ea(t[1][1],I0-Dn-.16)])),R0=e=>e.both?"dual":e.primary;function Fr(e){if(!e.arrival.replied)return null;let t=Ua(_s[R0(e)],e.arrival.elapsed-Dn);return t.drive?t:null}var B0=e=>document.getElementById(e),Qr=(e,t,o)=>{let n=P((e-t)/(o-t),0,1);return n*n*(3-2*n)},j0=Math.max(.048,Qa(ut.x,ut.z));function Zs(e){let t=e.echo,o=!!e.grove?.film,n=o||e.stage===7&&Vt(t);if(document.body.classList.toggle("last-call",n),B0("callStrip").hidden=!n,!n)return;let a=o?[e.radio?.who==="byeol"?"한별  ·  02:19":"한이솔  ·  02:19",e.radio?.line||""]:t.phase==="parking"?["삼성역 1번 출구",t.both?"두 회선 모두 복구":t.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:q0[R0(t)][t.arrival.replied?1:0];for(let[r,i]of["callWho","callWords"].entries())B0(i).textContent!==a[r]&&(B0(i).textContent=a[r])}function Ys(e,t,o){let n=t.echo,a=n.arrival.elapsed,{ease:r,end:i,active:s,pitch:c,yaw:f,lean:l}=ar(a),p=n.both?.98:n.primary==="shuttle"?.42:.6,h=.65-.98*r+.54*i;e.root.visible=!0,e.root.position.set(ut.x,j0,ut.z),e.root.rotation.y=-Math.PI-.24,e.update(o,0,0,t.helmet!==!1,(-.45+(p+.45)*r)*(1-.36*i),h,0,0,{voice:Fr(n)});let{body:d,head:x,sides:u}=e;d.rotation.set(.012*Math.sin(a*2.65),-.212+.251*r,-.016),x.rotation.set(c,f,l),e.listen(t.helmet!==!1,s),u[0].elbow.rotation.x=.255+.172*s}function Xs(e,t,o){let n=t.echo,a=n.arrival,r=e.aspect,i=r<.99;if(n.phase==="parking"){let d=o?Qr(a.elapsed/a.duration,.01,.97):.5,x=i?1.36:1;e.position.set(t.x+(2.52+2.84*d)*x,2.41+d*1.84,t.z-(6.2+1.87*d)*x),e.lookAt(t.x,.91+d*1.82,t.z+1.16+d*4.09),e.fov=i?63:51;return}let s=a.elapsed,c=o?Qr(s,0,6.42):.5,f=1.59-.416*c,l=.772-.413*c;e.position.set(ut.x-f*Math.sin(l),1.673+j0+.052*(1-c),ut.z+f*Math.cos(l));let p=ut.x+(i?.018:.173)*(1-.57*c);e.lookAt(p,1.429+j0+.12*c,ut.z-.044);let h=(.475-.179*c)*(i?1.52:1);e.fov=360/Math.PI*Math.atan(h/f)}var ce={x:137,z:2462,finish:269},lt=[-1,0,1,null,0,-1,null,0,1,null].map((e,t)=>({x:ce.x+14+12*t,z:ce.z+zo*e,lane:e,jump:e===null})),W0=7.06;function N0(e){e.newRun(),e.stage=8,e.walk=!0,e.car={x:ce.finish+7,z:ce.z+2.7,a:Math.PI/2},e.s.set([ce.x,ce.z,Math.PI/2,0,0]),e.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},e.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function Kr(e){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[e.phase]||"복귀"}function Or(e){e.paper.phase="run",e.moving=!0,e.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function _r(e){let t=e.paper;if(t.phase==="ready")return Or(e);if(t.phase==="run"&&(t.queued=10),t.phase==="miss")return N0(e);if(t.phase==="sent")return Zr(e);if(t.phase==="choice"){if(!t.choice){e.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}t.phase="sent",t.elapsed=0,e.say("isol",t.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),e.effect("pickup")}}function Zr(e){let t=e.paper;t.phase="done",e.paperReplies|=t.choice<0?1:2,e.paperBest=Math.max(e.paperBest,t.score),e.reward(17,!0),t.hits===lt.length&&e.time<23&&e.reward(18,!0),e.paperReplies===3&&e.reward(19,!0),e.radio=null,e.effect("finish"),e.stage=4,e.completed=!0,e.resetCamera=!0}function Yr(e,t){let o=e.paper,n=Math.sign(t.turn||t.dodge||0),a=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&t.gas>0&&Or(e),o.phase==="choice"&&a&&(o.choice=n),o.phase!=="run")return{};a&&(o.target=P(o.target+n,-1,1));let r=lt[o.index],i=t.gas<0,s=r?.x-e.x,c=!!(t.boost||t.brake);c&&!o.held&&(o.queued=10),o.held=c;let f=i?3.86:6.35,l=Math.max(3.86,e.s[3])*.5;o.queued>0&&r?.jump&&s>l&&s<=W0+.26&&(o.queued=60);let p=!1,h=0;if(!e.jump&&!e.dodge){if(o.queued>0)(!r?.jump||s<=l||s>W0+.26)&&(p=!0,o.queued=0);else if(e.physicsTime>=e.nextDodge){let d=ce.z+o.target*zo-e.z;Math.abs(d)>.9&&(h=Math.sign(d))}}return o.queued>0&&o.queued--,{gas:f/6.35,brake:!0,guided:!0,dodge:h,boost:p}}function Xr(e){let t=e.paper;if(t.blink>0&&(t.blink-=E),t.phase==="sent"){let n=t.elapsed;t.elapsed+=E,n<3.15&&t.elapsed>=3.15&&e.say("byeol",t.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),t.elapsed>6.94&&Zr(e);return}if(t.phase!=="run")return;e.time+=E;let o=lt[t.index];if(o&&e.x>=o.x){let n=Math.abs(e.z-o.z),a=e.jump?.height||0,r=o.jump?a>=.105:n<=.81,i=r&&(o.jump?a>.37:n<.18);r?(t.mask|=1<<t.index,t.hits++,t.chain++,t.combo=Math.max(t.combo,t.chain),i&&t.precision++,t.message=t.chain>1?"연속 "+t.chain+"개":o.jump?"도약 성공":"조각 회수",e.effect("pickup")):(t.chain=0,t.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",e.effect("miss")),t.blink=.74,t.index++,t.index===4&&e.say("isol","이거, 네가 접은 파란 비행기잖아.",2.6),t.index===7&&e.say("byeol",t.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}e.x<ce.finish||(t.queued=0,t.blink=0,t.phase=t.hits>=7?"choice":"miss",t.score=t.hits*70+t.precision*15+t.combo*10+Math.max(0,50-Math.round(Math.max(0,e.time-21)*4)),e.s[3]=0,t.phase==="choice"?e.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):e.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function Jr(e){let t=e.paper,o="04  /  별의 답장";return t.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:t.phase==="run"?[o+"　"+t.hits+" / 10",t.hits>=7?"편지가 열렸습니다":"조각 "+(7-t.hits)+"개 더 모으기",e.time.toFixed(1)+"초    ·    최장 연속 "+t.combo+"개"]:t.phase==="choice"?[o,"별에게 보낼 답장",t.choice<0?"집에 가자":t.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:t.phase==="miss"?[o,"편지에 조각 "+(7-t.hits)+"개가 모자라요","회수 "+t.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",t.hits+" / 10    ·    "+t.score+"점"]}function $r(e,t){let o=e.paper,n=i=>({code:"KeyE",msg:t?i:"E　"+i});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let a=lt[o.index];if(!a)return null;if(a.jump){if(e.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let i=a.x-e.x<=W0;return{code:i?t?"KeyE":"ShiftLeft":void 0,msg:i?t?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:i}}let r=a.lane-o.target;return r?{code:r<0?"KeyA":"KeyD",msg:(r<0?"← 왼쪽":"오른쪽 →")+(Math.abs(r)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function Js(){let e=new Te,t=[],o=[];function n(a,r,i,s){t.push(...a,...r,...i);for(let c=0;c<3;c++)o.push(...s)}for(let a of[-1,1]){let r=[.72,.043,0],i=[-.46,-.164,0],s=[-.43,.033,a*.12],c=[-.571,.144,a*.609],f=[-.26,.147,a*.458],l=[-.59,.208,a*.59];n(r,i,s,[.08,.35,.69]),n(r,s,c,a<0?[.92,1,1]:[.53,.93,1]),n(f,c,l,[.115,.61,.84]),n(r,[-.45,.035,a*.154],[-.44,.051,a*.204],[.21,.61,.82]),n(r,[.1,.057,a*.109],[.145,.078,a*.239],[.25,.88,1])}return e.setAttribute("position",new he(t,3)),e.setAttribute("color",new he(o,3)),e}function $s(){let e={state:{value:new Ye},path:{value:new Ye}},t=new me({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:An,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${ce.x}.,${ce.z}.);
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
    }`}),o=new F(new X(139,5.59),t);return o.rotation.x=-Math.PI/2,o.position.set(ce.x+65,.047,ce.z),o}function e1(e){let t=new Q,o=new at(Js(),new O({vertexColors:!0,side:$}),34),n=new at(new Ma(.874,.028,5,34),new O,12),a=new at(new rt,new O,26),r=$s(),i=new xo,s=new Ee(7796479),c=new Ee(16761420),f=new Ee(12253695),l=new Ee(7641276),p=[o,n,a];for(let d of p)d.frustumCulled=!1;t.add(...p,r),e.add(t);function h(d,x,u,b,m,g,y,v,M=0,T=0,z=0){let C=d.count++;i.position.set(u,b,m),i.scale.set(g,y,v),i.rotation.set(M,T,z,"YXZ"),i.updateMatrix(),d.setMatrixAt(C,i.matrix),d.setColorAt(C,x)}return(d,x,u)=>{if(t.visible=d.stage===8,!t.visible)return;let b=d.paper,m=lt[b.index],g=r.material.uniforms;u||(x=0),g.state.value.set((m?.x||ce.x)-ce.x,x,+!!m,+!!m?.jump),g.path.value.set((m?.lane||0)*zo,d.x,0,0),r.visible=b.phase!=="sent"&&b.phase!=="choice";for(let y of p)y.count=0;for(let y=b.index;y<Math.min(b.index+3,lt.length);y++){let v=lt[y],M=y===b.index,T=M?1:.67,z=1.15+.1*Math.sin(2.66*x+y);if(v.jump){for(let C of[-1,1])h(a,c,v.x,.47,ce.z+C*2.68,.085,.94,.085),h(a,f,v.x,.925,ce.z+C*2.68,.134,.08,.134);h(a,c,v.x,.185,ce.z,.039,.032,5.34);for(let C of[-1,0,1])h(o,M?c:l,v.x,1.45+.11*Math.sin(3*x+C),ce.z+C*zo,.62,.62,.62,.123*C,2.44,.153)}else h(n,M?s:l,v.x,1.118,v.z,T,T,T,0,Math.PI/2),h(o,M?f:l,v.x,z,v.z,T*.91,T*.91,T*.91,.33*Math.cos(x*2.224),2.19+.27*Math.sin(1.84*x),.18)}if(b.blink>0&&u&&b.mask&1<<b.index-1){let y=.74-b.blink,v=lt[b.index-1];for(let M=0;M<14;M++){let T=M*2.39,z=(1-y/.74)*(.08+.035*(M%3)),C=v.x+y*(d.s[3]*.91+Math.cos(T)*2.6),L=.96+y*(2.74+Math.sin(T*1.57)*1.86)-4.905*y*y,A=(v.jump?d.z:v.z)+Math.sin(T)*(.49+y*2.72);h(o,M%3===1?c:f,C,Math.max(.06,L),A,z,z,z,y*6.15+T,y*4.5+T,T)}}if(b.phase==="run"||b.phase==="ready"){for(let y of[-1,1])h(a,s,ce.finish,1.7,ce.z+y*2.74,.092,3.4,.092);h(a,f,ce.finish,3.38,ce.z,.093,.084,5.56)}else if(b.phase!=="miss"){let y=b.phase==="sent"?b.elapsed:0;for(let v=0;v<b.hits;v++){let M=v*.876+x*.349,T=Math.max(0,y-v*.092),z=Math.sin(M)*(1.7+.15*v)-T*3.39,C=.52*Math.cos(M*1.84)+T*1.59,L=Math.cos(M)*(1.8+.104*v)+b.choice*T*.72,A=v===0?.664:.315;h(o,v%3===0?c:f,d.x+z,2.7+C,d.z+L,A,A,A,.21*Math.sin(M),T>0?Math.PI+.11*b.choice:M+Math.PI*.5,-.214)}}for(let y of p)y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}}function t1(e,t,o,n){let a=t.paper;if(a.phase==="choice"||a.phase==="sent"||a.phase==="miss"){let s=n?P(a.elapsed*.184,0,1):0,c=o?4.35:3.515;e.position.set(t.x+c,1.47+s*.61,t.z+c*(.55-.32*s)),e.lookAt(t.x-1.5*s,1.462+1.92*s,t.z+.275*s*a.choice);return}let r=n?(t.jump?.height||0)*.34:0,i=t.z-ce.z;e.position.set(t.x-(o?6.16:4.94),3.19+r,ce.z+i*.485),e.lookAt(t.x+3.54,1.01+r,ce.z+i*.206)}var Kt=7041416,Wo=11846367,Re=1119270,o1=1250596,ei=1586256,jo=7355076,Fn=12024319,ti=13945831,G0=5765887;function V0(e,t){let o=[];function n(a,r,i,s,c,f,l,p=0,h=0,d=0,x){let u=x||new rt;u.scale(c,f,l),u.rotateX(p),u.rotateY(h),u.rotateZ(d),u.translate(r,i,s);let b=u,m=new Ee(a),g=b.attributes.position.count,y=new Float32Array(g*3);for(let v=0;v<g;v++)m.toArray(y,v*3);b.setAttribute("color",new Mn(y,3)),o.push(b)}return n.round=(a,r,i,s,c,f,l,p=.062)=>n(a,r,i,s,1,1,1,0,0,0,Ra(c,f,l,p)),n.finish=()=>{let a=Ba(o),r=new F(a,t);e.add(r);for(let i of o)i.dispose();return o.length=0,r},n}function H0(e,t,o,n,a,r,i,s=0){let c=new F(new X(a,r),new O({map:i}));c.position.set(t,o,n),c.rotation.y=s,e.add(c)}function oi(e=!1){return ge(768,256,(t,o,n)=>{t.fillStyle="#100e26",t.fillRect(0,0,o,n);let a=" Pretendard, sans-serif";t.fillStyle="#ab91ff",t.fillRect(10,14,748,9),t.fillRect(10,234,748,9),t.font="900 150px"+a,t.fillText("07",34,175),t.fillStyle="#f4efff",t.font="900 82px"+a,t.fillText(e?"전력 이송":"심야선",255,125,445),t.font="700 41px"+a,t.fillStyle="#83eaff",t.fillText("B A T T E R Y   /   219",263,198,470)})}function n1(e){let t=new Q,o=V0(t,e),n=(a,r,i,s)=>o(s,a,0,0,1,1,1,0,0,Math.PI/2,new De(i,i,r,32));n(0,.312,.427,o1),n(.158,.012,.338,3224392),n(.166,.025,.293,Wo),n(.18,.01,.23,Re),n(.196,.025,.139,Kt),n(.215,.015,.076,Fn);for(let a=0;a<8;a++){let r=a*Math.PI/4;o(Wo,.188,.205*Math.cos(r),.205*Math.sin(r),.03,.164,.064,r),o(Re,.223,.104*Math.cos(r),.104*Math.sin(r),.014,.034,.031,r)}return o.finish(),t}function ni(e){let t=new Q;e.add(t);let o=new wn({vertexColors:!0,metalness:.3,roughness:.49}),n=new O({vertexColors:!0}),a=V0(t,o),r=V0(t,n);a(Re,0,.49,0,1.86,.29,5.25),a.round(jo,0,.948,-1.74,2.095,.836,1.99,.145),a.round(Kt,0,.546,-2.669,2.12,.268,.216),a(Re,0,.885,-2.74,1.48,.215,.038),a.round(ei,0,1.667,-1.547,1.991,.968,1.493),a(ei,0,1.67,-2.36,1.897,.956,.082,.391),a(Re,0,1.244,-2.582,1.928,.109,.108,.391),a.round(jo,0,2.18,-1.473,2.088,.18,1.613,.077),a.round(ti,0,2.299,-1.11,1.26,.136,.675),r(G0,0,2.31,-1.462,1.156,.05,.024);for(let u=-3;u<=3;u++)a(Kt,u*.16,.86,-2.766,.022,.123,.042);a.round(Re,0,.872,1,2.148,.26,3.464),a.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),a.round(jo,0,2.332,.995,2.154,.19,3.414),a(Re,0,2.43,1,1.81,.05,2.83),r(Fn,0,2.349,2.718,1.903,.061,.018);for(let u=0;u<13;u++){let b=-.315+u*.219;a(Kt,0,2.465,b,1.617,.052,.036)}for(let u of[-1,1]){a(jo,u*1.004,1.683,-.879,.085,1,.188),a(jo,u*.96,1.707,-2.345,.085,.961,.101,.391),a(jo,u*1.011,1.242,-1.558,.089,.094,1.662),a(Re,u*1.049,1.149,-1.225,.04,.065,.22),a(Re,u*1.09,1.63,-2.012,.22,.062,.063),a.round(Re,u*1.201,1.65,-2.01,.094,.32,.155,.039),a(Wo,u*1.198,1.665,-1.936,.08,.235,.016),r(13236223,u*.795,1.039,-2.716,.36,.142,.062),r(G0,u*.53,1.061,-2.748,.25,.053,.027),a(Kt,u*1.058,.501,-.037,.086,.207,2.128);for(let b=0;b<4;b++){let m=-.277+b*.825;a.round(4600184,u*1.049,1.618,m,.099,1.037,.746,.036),a(Re,u*1.111,1.62,m,.042,.842,.607);for(let g=0;g<4;g++)a(8744620,u*1.129,1.339+g*.18,m,.049,.118,.482),r(g===3?Fn:G0,u*1.154,1.335+g*.18,m-.018,.008,.044,.395);a(Kt,u*1.124,1.624,m+.336,.099,1.206,.069)}a(ti,u*1.083,2.26,.993,.065,.083,3.416),a(Re,u*.886,1.636,2.667,.26,1.156,.072),r(16724303,u*.895,1.708,2.718,.096,.912,.045),a(Kt,u*.694,1.577,2.7,.061,1.17,.07);for(let b=0;b<3;b++)a(Wo,u*.714,1.125+b*.464,2.744,.102,.075,.033);for(let b=0;b<6;b++)r(16731509,u*(.48+b*.087),.801,2.757,.062,.097,.044);for(let b of[-1.755,1.714])for(let m=0;m<9;m++){let g=-.445+1.135*(m/8);a(Re,u*1.008,.43+.497*Math.cos(g),b+.51*Math.sin(g),.221,.085,.092,g)}}a.round(Re,0,.577,2.718,2.16,.252,.181),a(Wo,0,.541,2.815,1.975,.074,.021),a(Re,0,1.485,2.687,1.257,1.012,.068);for(let u=0;u<4;u++)a(Kt,0,1.14+u*.095,2.727,1.065,.031,.024);for(let u=0;u<8;u++)a(u%2===0?15777355:1446948,-.826+u*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let u of[-1,1])a(Re,u*.853,2.492,2.36,.138,.127,.141),a(Wo,u*.853,2.723,2.36,.034,.418,.034),r(Fn,u*.853,2.926,2.36,.054,.066,.054);a.finish(),r.finish();let i=oi(!0);for(let u of[-1,1])H0(t,u*1.166,1.623,.554,1.113,.371,i,u*Math.PI*.5);H0(t,0,1.772,2.749,1.186,.396,oi());let s=ge(512,128,(u,b,m)=>{u.fillStyle="#e6f2fa",u.fillRect(0,0,b,m),u.fillStyle="#14172b",u.font="900 94px Pretendard,sans-serif",u.textAlign="center",u.fillText("서울 07 0219",256,97,493)});H0(t,0,.761,2.821,.628,.157,s);let c=[],f=n1(o);for(let u of[-1,1])for(let b of[-1.755,1.714]){let m=new Q,g=f.clone();m.rotation.y=u===1?0:Math.PI,m.position.set(u*.942,.434,b),m.add(g),c.push({w:g,sign:u,wrapper:m,front:b<0}),t.add(m)}let l=new mn({map:Co(),color:12545535,opacity:.7,blending:vn,depthWrite:!1}),p=new xn(l);p.scale.set(4,2.05,1),p.position.set(0,2.37,2.79),t.add(p);let h=new F(new X(4.55,9.45),new O({map:Co(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.072,t.add(h);let d=new O({color:7666943}),x=new F(new rt(1.158,.097,.078),d);return x.position.set(0,2.166,2.738),t.add(x),{root:t,update(u,b,m,g){t.position.set(u.x,0,u.z),t.rotation.y=-u.a;for(let{w:y,sign:v,wrapper:M,front:T}of c)y.rotation.x=-v*(u.travel??u.z)/.425,T&&(M.rotation.y=(v===1?0:Math.PI)-(u.steer||0));d.color.set(m==="ready"?14352214:m==="pass"?16764508:6878719),l.color.copy(d.color),l.opacity=g?.58+Math.sin(b*8)*.27:.62,x.scale.x=.87+(g?.13*Math.sin(b*4):0)}}}var D0=6352383,ai=15249919,a1=16761686,ii=13303634,U0=new X;function E0(e,t,o,n,a,r,i){let s=new F(U0,new O({map:t,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return s.rotation.x=-Math.PI/2,s.position.set(n,.088,a),s.scale.set(r,i,1),e.add(s),s}function an(e,t,o,n,a,r,i,s){let c=new F(new rt(r,i,s),t);return c.position.set(o,n,a),e.add(c),c}function r1(){return ge(256,1024,(e,t,o)=>{let n=e.createLinearGradient(0,0,0,o);for(let[a,r]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(a,"rgba(255,255,255,"+r+")");e.fillStyle=n,e.fillRect(0,0,t,o);for(let a=0;a<10;a++){let r=a*102+35;e.fillStyle="#ffffffec",e.fillRect(3,r-32,9,86),e.fillRect(244,r-32,9,86),e.strokeStyle="#ffffffaf",e.lineWidth=10,e.beginPath(),e.moveTo(59,r+35),e.lineTo(128,r-12),e.lineTo(197,r+35),e.stroke()}})}function ri(e,t,o,n){let a=je[o],r=o==="station"?D0:a1,i=new Q;i.position.set(Y(t)-a.lane,0,t),i.rotation.y=-Math.PI-Fe(t),e.add(i);let s=new wn({color:2434115,metalness:.4,roughness:.36}),c=new O({color:r}),f=E0(i,n,r,0,7.6,3.43,16.7);for(let d of[-1,1])an(i,s,1.82*d,2.25,0,.168,4.53,.181),an(i,c,1.82*d,2.25,.099,.096,4.34,.033),an(i,c,1.37*d,3.51,.123,.8,.077,.043);an(i,s,0,4.26,0,3.81,1.34,.19),an(i,c,0,.12,0,3.712,.032,.27);let l=ge(768,256,(d,x,u)=>{d.fillStyle="#131731",d.fillRect(0,0,x,u),d.fillStyle=o==="station"?"#5aecff":"#ffc951",d.fillRect(0,0,x,14),d.fillRect(0,u-14,x,14),d.font="800 48px Pretendard, sans-serif",d.textAlign="center",d.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),d.font="900 126px Pretendard, sans-serif",d.fillStyle="#fff",d.fillText(a.name,384,207)}),p=new F(U0,new O({map:l}));p.scale.set(3.67,1.23,1),p.position.set(0,4.26,.119),i.add(p);let h=new xn(new mn({map:Co(),color:r,transparent:!0,opacity:.69,depthWrite:!1,blending:vn}));return h.position.set(0,3.54,.31),h.scale.set(7,1.3,1),i.add(h),{group:i,show(d,x){i.visible=d,f.material.opacity=x?.89:.36,h.visible=x,c.color.set(r).multiplyScalar(x?1:.43)}}}function i1(e){let t=new Q;e.add(t);let o=ge(256,192,(a,r,i)=>{a.fillStyle="#18223b",a.beginPath(),a.roundRect(5,5,246,182,24),a.fill(),a.strokeStyle="#fff",a.lineWidth=7,a.stroke(),a.lineWidth=22,a.lineJoin="round";for(let s of[40,118])a.beginPath(),a.moveTo(s,36),a.lineTo(s+69,96),a.lineTo(s,156),a.stroke()}),n=new F(U0,new O({color:ii,map:o,transparent:!0,depthWrite:!1,side:$}));return t.add(n),n.position.set(0,2.984,1.81),(a,r,i)=>{t.visible=r,r&&(n.scale.set(a*1.6,1.2,1),n.position.x=a*(.78+i*.112))}}function s1(e){let t=new Q;e.add(t);let o=ni(t),n=i1(o.root),a=r1(),r=E0(t,a,D0,0,0,3.34,39.2);r.rotation.order="YXZ";let i=E0(t,Co(),ai,0,0,6.71,7.32),s={};for(let f of Object.keys(je))s[f]=[ri(t,Ft,f,a),ri(t,ro,f,a)];let c;return(f,l,p,h)=>{let d=f.echo;if(t.visible=f.stage===7,!t.visible)return;let x=d.index<3,u=d.truck,b=d.phase==="return";if(o.root.visible=x,r.visible=x&&!b,i.visible=x,x){o.update(h||u,l,d.phase,p);let m=d.phase==="pass",g=we[d.index].side,y=m?ii:d.phase==="ready"?15925106:d.cached?ai:D0,v=p?Math.sin(6*l):.43;n(g,m,v);let M=u.z-(m?9:31.6),T=m?Ce+3.84*g:gt(d);r.position.set(Y(M)-T,.086,M),r.rotation.y=-Math.PI-Fe(M),r.scale.y=m?36:39.2,r.material.color.set(y),r.material.opacity=.69+.105*v,i.position.set(u.x,.091,u.z-2.2),i.material.color.set(y),i.material.opacity=.8+.17*v}c=d.primary??Qt(f);for(let m of Object.keys(je))s[m][0].show(!x&&Math.abs(f.z-Ft)<405&&f.z<Ft+13,m===c),s[m][1].show(d.perfect>=2&&!!d.primary&&m===bt(d.primary)&&f.z<ro+13,!0)}}var rn=16766810,si=8059647;function c1(){let e=new Q,t=3941177,o=Ke(16769712),n=2049627,a=16759875;function r(i,s,c,f,l,p,h,d,x="#ffc641",u="#24172c"){let b=new O({map:Na(i,s,x,u),side:$});ue(e,new X(p,h),b,c,f,l).rotation.y=d}V(e,267.36,2.33,305.33,11.89,4.64,.43,n),V(e,267.38,1.83,305.58,11.5,2.82,.069,t),V(e,267.4,1.74,305.65,11.28,2.58,.122,6247011),V(e,267.4,.163,305.76,11.62,.29,.66,8942985);for(let i=0;i<6;i++){let s=261.78+i*2.25;if(V(e,s,1.876,305.727,.127,3.04,.16,n),i<5){let c=ge(256,326,(f,l,p)=>{f.fillStyle="#fff0cb",f.fillRect(0,0,l,p),f.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][i],f.fillRect(12,12,l-24,p-81),f.fillStyle="#ffe7b5",f.beginPath(),f.arc(76+i*14,86,45,0,7),f.fill();for(let h=0;h<3;h++){f.fillStyle=["#784464","#34556b","#162f4a"][h],f.beginPath(),f.moveTo(12,258);for(let d=12;d<l-11;d++)f.lineTo(d,154+h*40+Math.sin(d*.035+i+h)*19);f.lineTo(l-12,258),f.fill()}f.font="bold 17px Arial",f.fillStyle="#3f4251",f.fillText("SEOUL    —    CUT  0"+(i+1),18,298)});ue(e,new X(1.223,1.61),new O({map:c}),s+1.12,1.84,305.793)}}V(e,267.45,3.81,305.714,11.63,1.21,.416,t),r("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),V(e,262.286,4.58,306.167,.263,1.26,1.245,t,.047),r("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),V(e,267.387,3.16,306.067,11.797,.141,.923,t);for(let i=0;i<44;i++){let s=261.663+i*.266;V(e,s,3.099,306.108,.267,.043,.91,i%2?15851971:a).rotation.x=.138,V(e,s,3.01,306.56,.267,.15,.054,i%2?15851971:a)}for(let i=0;i<4;i++)V(e,262.6+i*3.05,2.98,306.02,1.47,.07,.132,o),Cn(e,262.6+i*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[i,s]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let c=s%2<.6?.6:.42;ue(e,new De(.31,.233,c,10),new Ue({color:10245699}),i,c/2,s);for(let f=0;f<8;f++){let l=f*2.4;ne(e,i+Math.cos(l)*.19,c+.16,s+Math.sin(l)*.19,.142,.341,.115,[2249305,4494689,9149793][f%3]).rotation.z=Math.sin(l)*.82}}for(let i=0;i<8;i++){let s=313+i*3.42,c=4.601+Math.sin(i*.64)*.56;Le(e,[256.11,c,s],[263.33,c-.369,s+.7],.013,2629937);for(let f=0;f<4;f++){let l=257.6+f*1.413;ne(e,l,c-.17-f*.074,s+.134+f*.144,.092,.139,.092,o),f===2&&Cn(e,l,c-.17-f*.074,s+.134+f*.144,.8,.75,16761180,.87)}}return V(e,261.064,.183,339.024,1.23,.286,.81,7426120,.025),V(e,261.132,.646,339.099,.9,.704,.718,11764056,.017),V(e,260.744,.651,339.015,.271,.711,.736,13809281),V(e,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),Oe(e),e}function l1(){return ge(128,128,e=>{e.fillStyle="#ffd351";for(let[t,o,n,a,r]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])e.beginPath(),e.ellipse(t,o,n,a,r,0,Math.PI*2),e.fill()})}function f1(e){let t=Mr(e),o=c1();e.add(o);let n=new Q,a=new Q,r=Ke(rn),i=Ke(16773819);for(let x of[-1,1])V(a,0,2.802+x*.49,0,.213,1.432,.183,r,.038).rotation.z=x*.805,V(a,-.838,2.802+x*.49,0,.127,1.432,.139,i,.037).rotation.z=x*.805;Cn(a,0,2.76,.11,3.4,3.35,rn,.42),n.add(a);let s=new O({color:rn,transparent:!0,opacity:.85,depthWrite:!1,side:$}),c=new at(new rt(1,1,1),s,64);c.frustumCulled=!1,n.add(c);let f=new O({map:l1(),transparent:!0,depthWrite:!1}),l=new at(new X(.315,.34),f,40);l.frustumCulled=!1,n.add(l);let p=new xo,h=[{x:265,z:310.453},...Je],d=0;for(let x=1;x<h.length;x++){let u=h[x-1],b=h[x],m=Math.ceil(Math.hypot(b.x-u.x,b.z-u.z)/1.059);for(let g=0;g<m;g++){let y=g/m;p.position.set(u.x+(b.x-u.x)*y+(g%2?.16:-.16),.082,u.z+(b.z-u.z)*y),p.rotation.set(-Math.PI/2,-Math.atan2(b.x-u.x,u.z-b.z)+.15*(x%3-1),0,"YXZ"),p.updateMatrix(),l.setMatrixAt(d++,p.matrix)}}return l.count=d,e.add(n),(x,u,b)=>{let m=x.stage===6?x.rescue:null;if(t(x,u,b),o.visible=Math.hypot(x.x-259,x.z-310)<145,n.visible=!!m,!m)return;let g=Qe(m),y=m.next;if(l.visible=m.phase==="trail"||m.phase==="comfort",c.visible=g,a.visible=g&&!!y&&y.enter-m.u<101&&y.u>m.u,!g)return;let v=Ie[m.leg];if(a.visible){let T=v.sample(y.enter);a.position.set(y.x,.142*Math.sin(u*3),y.z),a.rotation.y=-T.a+(y.direction<0?Math.PI:0),r.color.set(m.locked?si:rn)}s.color.set(m.locked?si:rn);let M=0;for(let T=Math.max(m.u+2,0)+u*2.46%3.6;T<Math.min(v.length,m.u+92);T+=3.6){let z=v.sample(T);p.position.set(z.x,.116,z.z),p.rotation.set(0,-z.a,0,"YXZ"),p.scale.set(.179,.026,1.852),p.updateMatrix(),c.setMatrixAt(M++,p.matrix)}c.count=M,c.instanceMatrix.needsUpdate=!0}}var p1=$e(0,0);function d1(e){e.save(),e.translate(...p1),e.rotate(-yo),e.lineJoin="round",e.lineCap="round",e.fillStyle="#638a79";for(let[t,o,n,a]of ka)e.fillRect(t-n/2,o-a/2,n,a);e.fillStyle="#b4becb";for(let t of Tn)e.fillRect(t-.47,-4.08,.94,.94);e.fillStyle="#203d52",e.strokeStyle="#99bac8",e.lineWidth=.51,e.beginPath(),e.moveTo(-Tt,0),e.lineTo(-Pt,0),e.lineTo(-Pt-Ht*Ne,Ht),e.lineTo(Pt-Ht*Ne,Ht),e.lineTo(Pt,0),e.lineTo(Tt,0),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-Tt,0),e.lineTo(Tt,0),e.strokeStyle="#f9dc96",e.lineWidth=.81,e.stroke(),e.fillStyle="#c89876";for(let[t,o,n,a]of ko)e.fillRect(t-o*Ne-n/2,o-a/2,n,a);e.fillStyle="#75a785";for(let[t,o]of wo)for(let n of[-1,1])e.beginPath(),e.arc(n*t-o*Ne,o,.71,0,Math.PI*2),e.fill();e.fillStyle="#00b4c8",e.strokeStyle="#9cffff",e.lineWidth=.42,e.beginPath(),e.arc(St,zt,Mo,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}function h1(e,t){if(t<1786||t>1864||e<-15||e>50)return null;let[o,n]=vo(e,t),a=Math.min(1,(34-Math.abs(o+Math.max(0,n)*Ne))/20,(n+28)/16);return a<=0||n>Ht?null:{zoom:1.45+5.45*a*a*(3-2*a),draw:d1}}function ci(e){let t=[],o=[],n=[],{sin:a,cos:r,PI:i}=Math;for(let[f,l]of wo)for(let p of[-1,1]){let x=function(g,y,v,M,T){t.push(h+g,y,l+v),o.push(M[0]*T,M[1]*T,M[2]*T)},h=f*p,d=(h+32)*3.443+l*8.573,u=t.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let g=0;g<b.length;g++){let[y,v,M]=b[g];for(let T=0;T<22;T++){let z=i*T/11,C=u+g*22+T,L=u+g*22+(T+1)%22;x(v*r(z),y,v*a(z),[.54,.402,.248],M*(.567+.294*r(z+1.633)+.119*a(19*z))),g&&n.push(C-22,L-22,L,C-22,L,C)}}let m=.89+ie(d)*.34;for(let g=0;g<31;g++){let y=g*2.3994+d,v=ie(d+5*g),M=g%5/4,T=(.23+.485*M)*(.814+v*.39),z=m*(1.041-.426*M+.29*v),C=.516*M,L=[.026+v*.068,.089+.137*v,.045+v*.043],A=(.074+.079*ie(31.6*g))*(1-.27*M),k=ie(d+64.7*g)-.5;u=t.length/3;for(let S=0;S<=9;S++){let I=S/9,R=y+k*I*.64,G=Math.max(0,a((I-.22)*i/.78)),K=.58+z*(1-(1-I)**1.93)-C*I**3,N=.028+T*I**1.37,_=.006+A*G**.704;for(let H=-1;H<=1;H++){let D=_*H,U=K+(H===0?.21*_:D*k)+.104*_*r(3*I+y+H),oe=t.length/3;x(N*r(R)+D*a(R),U,N*a(R)-D*r(R),L,(.46+I*.75)*(1.23+H*.32+.125*a(y))),S&&H>-1&&n.push(oe-4,oe-3,oe,oe,oe-1,oe-4)}}}}let s=new Te;s.setAttribute("position",new he(t,3)),s.setAttribute("color",new he(o,3)),s.setIndex(n);let c=new F(s,new O({vertexColors:!0,side:$}));c.name="Mezzanine • planters",e.add(c)}var u1=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,m1=`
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
   v.x+=v.z*${Ne.toFixed(6)};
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
`;function li(e,t){let o=[],n=[],a=[];function r(p,h,d,x){let u=n.length;for(let[b,m]of[[0,0],[1,0],[1,1],[0,1]]){for(let g=0;g<3;g++)o.push(p[g]+h[g]*b+d[g]*m);n.push(x)}a.push(u,u+1,u+2,u+2,u+3,u)}r([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),r([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let p of[-1,1])r([p*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),r([p*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),r([p*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let i=new Te;i.setAttribute("position",new he(o,3)),i.setAttribute("surface",new he(n,1)),i.setIndex(a);let[s,c]=$e(0,0),f=new me({uniforms:{night:So,clockTime:t,axis:{value:new Ye(s,c,Math.sin(Gt),Math.cos(Gt))}},side:$,vertexShader:u1,fragmentShader:et+m1+_e}),l=new F(i,f);l.name="Mezzanine • roof lights and galleries",e.add(l)}function*x1(e){let t="#78e6dc",o="#ffcd86",n="#fbf2d5";e.fillStyle="#10242e",e.fillRect(0,0,1024,512);function a(c,f,l,p,h,d=2){e.lineWidth=d,e.strokeStyle=h,e.beginPath(),e.moveTo(c,f),e.lineTo(l,p),e.stroke()}function r(c,f,l,p,h=n,d=700){e.font=d+" "+p+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',e.textBaseline="middle",e.textAlign="center",e.fillStyle=h,e.fillText(c,f,l)}function i(c,f,l,p){e.fillStyle=p,e.beginPath(),e.arc(c,f,l,0,Math.PI*2),e.fill()}r("440",138,41,52,o,850),r("테헤란로",286,40,38),a(405,19,405,60,t),yield"street number",r("유 리 홀",547,41,48),r("GLASS    HALL",818,42,31,t,600),yield"entrance name";for(let c=0;c<2;c++){let f=c*512;a(f+18,92,f+494,92,o,4),r(c?"EAST":"WEST",f+103,147,46),r(c?"동관":"서관",f+232,147,39,t),a(f+314,127,f+314,167,"#82a2ac"),r(c?"02":"01",f+399,147,55,o)}yield"lift panels";let s=e.createLinearGradient(0,210,621,503);s.addColorStop(0,"#0a2230"),s.addColorStop(.67,"#165469"),s.addColorStop(1,"#287f86"),e.fillStyle=s,e.fillRect(0,204,640,308);for(let c=0;c<32;c++)e.beginPath(),e.moveTo(213,213+c*4),e.bezierCurveTo(392,360+c*4,441,246+c*7,632,215+c*4),e.strokeStyle="rgba(178,252,226,.33)",e.lineWidth=c%6===0?2:1,e.stroke();yield"waves",r("유리홀",131,288,62,n,800),r("MIDNIGHT     LINE",130,339,17,o),a(53,406,584,406,t,5),["역삼","선릉","삼성"].forEach((c,f)=>{let l=90+225*f;i(l,406,13,n),i(l,406,6,"#142a37"),r(c,l,451,29)}),i(414,406,15,o),i(414,406,8,"#142a37"),r("440",414,373,25,o);for(let c=0;c<2;c++){yield c?"east sign":"line diagram";let f=741+c*192;a(f-74,224,f+74,224,t,5),r(c?"1F":"440",f,280,c?79:73,o,800),r(c?"유리홀":"테헤란로",f,349,33,n),r(c?"GLASS HALL":"TEHERAN-RO",f,386,20,t),a(f-73,413,f+73,413,"#36535c");let l=c?-1:1;a(f-30,456,f+30,456,n,5);for(let p of[-1,1])a(f+10*l,456+p*20,f+30*l,456,n,5)}}function*fi(e,t,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*x1(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let a=new mo(n);a.colorSpace=Nt,a.anisotropy=4,o.initTexture(a),yield"atlas";let r=new O({map:a});function i(s,c){let f=[],l=[],p=[];function h(u,b,m,g,y,v,M,T,z,C=!1){let L=f.length/3;for(let[A,k]of[[0,0],[1,0],[1,1],[0,1]])f.push(u+(A-.5)*g*(C?1:-1),b+(k-.5)*y,m),l.push((v+2+A*(T-4))/1024,1-(M+2+(1-k)*(z-4))/512);p.push(L,L+1,L+2,L,L+2,L+3)}c(h);let d=new Te;d.setAttribute("position",new he(f,3)),d.setAttribute("uv",new he(l,2)),d.setIndex(p);let x=new F(d,r);x.name="440 • hall lettering",s.add(x)}i(e,s=>{s(0,3.98,-.302,5.6,.364,0,0,1024,80),s(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let c of[-1,1])s(4.57*c,1.702,-.236,1.11,1.89,c>0?650:842,206,182,301),s(4.57*c,1.702,-.113,1.11,1.89,c>0?842:650,206,182,301,!0)}),i(t,s=>{s(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let c of[-1,1])s(c*7.31,3.029,27.031,2.03,.453,c<0?0:512,81,512,121)})}var F0=e=>e.toFixed(3),b1=`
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
  warped.x+=warped.y*${Ne.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${ko.map(([e,t,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[e,t,o/2,n/2].map(F0).join(",")+")));").join(`
`)}
    float pot=80.;
    ${wo.map(([e,t])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+F0(e)+","+F0(t)+")));").join(`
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
`;function pi(e,t,o){let[n,a]=$e(0,0),r={night:So,weather:zn,clockTime:o,axis:{value:new Ye(n,a,Math.sin(Gt),Math.cos(Gt))},tank:{value:new J(St,zt,Mo)}};for(let[i,s,c,f,l]of[[e,23.46,27.9,0,13.95],[t,68,18.64,-13,-9.32]]){let p=new me({uniforms:r,vertexShader:An,fragmentShader:et+b1+_e,defines:i===t?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),h=new F(new X(s,c),p);h.rotation.x=-Math.PI/2,h.position.set(f,.019,l),h.name=i===t?"Court • light guides":"Atrium • inlaid floor",i.add(h)}}function di(e,t,o){let n=[],a=[],r=[],i=[],s=[];function c(x,u,b,m,g,y){n.push(x,u,b),a.push(...m),s.push(g),i.push(y)}function f(x,u,b,m,g,y,v){let T=s.length,z=ie(v*73.935),C=z>.69?[.42,.38,.28]:z>.34?[.13,.304,.318]:[.263,.433,.441];for(let L=0;L<4;L++){let A=[.91,1,.61,.12][L];for(let k=0;k<8;k++){let S=k*2*Math.PI/8+.22*L+v,I=.77+.38*ie(v*188.1+k*3.1+L*.41);c(x+A*I*m*Math.cos(S),u+g*(L*.316+.18*(I-.8)),b+A*I*y*Math.sin(S),C,(.47+L*.249)*I,0);let R=T+8*L+k,G=T+8*L+(k+1)%8;L&&r.push(R-8,R,G,G,G-8,R-8),L===3&&k>1&&r.push(T+24,R,R-1)}}}for(let x=0;x<101;x++){let u=x*2.3999,b=1.83*Math.sqrt(x/101),m=.066+.104*ie(177+x*85);f(b*Math.cos(u),.419,b*Math.sin(u),m,.026+.047*ie(x*714),m*.77,x+.16)}for(let x=0;x<17;x++){let u=x*4.631,b=.14*ie(x*71.44),m=(.142+.169*ie(x*313))*(1-x*.029);f(b*Math.cos(u),.441+x*.061,b*Math.sin(u),m,.165+.43*ie(x*57),m*.88,17.2+x)}function l(x,u,b,m,g,y,v){let M=Math.cos(m),T=Math.sin(m),z=s.length,C=v>.88?[.813,.404,.241]:v>.61?[.42,.69,.257]:[.052,.471,.314];for(let L=0;L<=6;L++){let A=L/6,k=A*A*y+.016*Math.sin(A*6.38),S=.008+.021*Math.sin(A*3.09)-.007*A;for(let R of[-1,1])c(x+k*M+S*R*T,u+A*g,b+k*T-S*R*M,C,.56+A*.58+R*.071,A*A);let I=z+L*2;L&&r.push(I-2,I-1,I+1,I+1,I,I-2)}}for(let x=0;x<44;x++){let u=6.28318*ie(88.72*x+9),b=x<26,m=b?.176+.111*ie(x*5.21):1.798;for(let g=0;g<8;g++){let y=19*g+124.53*x,v=(b?.266:.041)*(1.1+2.65*ie(19+y*37.37));l(m*Math.cos(u),.444+(b?.55*ie(y*922.56):0),m*Math.sin(u),u+g*2.48,v,.038+.066*ie(107.36*y),ie(211.32*x))}}let p=new Te;for(let[x,u,b]of[["position",n,3],["shade",s,1],["pigment",a,3],["bend",i,1]])p.setAttribute(x,new he(u,b));p.setIndex(r);let h=new F(p,new me({uniforms:t,side:$,vertexShader:`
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
   `+_e}));h.name="Tide • garden",e.add(h);let d=new F(new ba(1.983,72),new me({uniforms:t,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:et+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+_e}));d.rotation.x=-Math.PI/2,d.position.y=.437,e.add(d)}function g1(){let e=[],t=[],o=[],n=(c,f,l,p=0)=>(o.push(p),e.push(c,f,l),o.length-1),a=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],r=10;for(let c=0;c<a.length;c++){let[f,l,p,h]=a[c];for(let d=0;d<r;d++){let x=Math.PI*2*d/r;if(n(f,h+l*Math.cos(x),p*Math.sin(x)),c>0){let u=c*r+d,b=c*r+(d+1)%r;t.push(u-r,b-r,b,u-r,b,u)}}}function i(c,f=1){let l=c.map(p=>n(...p,f));for(let p=2;p<l.length;p++)t.push(l[0],l[p-1],l[p])}i([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),i([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),i([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),i([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let c of[-1,1])i([[.077,-.011,c*.062],[-.05,-.119,c*.117],[-.122,-.087,c*.142],[-.015,-.032,c*.058]],3);let s=new Te;return s.setAttribute("position",new he(e,3)),s.setAttribute("part",new he(o,1)),s.setIndex(t),s.computeVertexNormals(),s}var Q0=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,y1=`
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
 }`,v1=`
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
`,hi=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,M1=`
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
`,w1=`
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
 }`;function ui(e,t){let o=new Q;o.position.set(St,0,zt),o.name="Glass Hall • tide",e.add(o);let n={clockTime:t};function a(f,l){let p=new me({uniforms:n,vertexShader:hi,...l?{side:va}:{},transparent:!l,depthWrite:l,fragmentShader:et+Q0+f+(l?_e:"")}),h=l?1.978:2,d=new F(new De(h,h,4.12,76,1,!0),p);d.position.y=2.472,d.renderOrder=l?0:1,o.add(d)}a(M1,!0),a(w1,!1),di(o,n,Q0);let r=new me({uniforms:n,vertexShader:hi,fragmentShader:et+Q0+`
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
    `+_e}),i=new O({color:11205119});for(let[f,l,p,h]of[[.195,.4,Mo],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let d=new F(new De(p,p,l,72),h?i:r);d.position.y=f,o.add(d)}let s=new at(g1(),new me({side:$,uniforms:n,vertexShader:y1,fragmentShader:v1+_e}),56);s.name="Tide • shoals";let c=new Xe;for(let f=0;f<s.count;f++){let l=f%7,p=Math.floor(f/7),h=.47+.459*ie(f*7+33),d=.77+.185*(p%5)+.057*ie(l*4.5+f),x=l*5.43+p*.631+ie(f*3.762)*.086,u=.86+l*.527+.121*ie(f*23.41)-.061;c.identity(),c.elements[0]=h,c.elements[1]=u,c.elements[2]=ie(l+33.57),c.setPosition(x,(l%2?-1:1)*(.31+.077*ie(53*l)),d),s.setMatrixAt(f,c)}return s.geometry.computeBoundingSphere(),s.boundingSphere=s.geometry.boundingSphere.clone().set(new J(0,2.46,0),2.96),o.add(s),o}var k1=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],mi=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,T1=`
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
`;function xi(e,t){let o={night:So,weather:zn,openHall:{value:0},...Wa(t,k1)},n=new me({uniforms:o,side:$,vertexShader:e.vertexShader,fragmentShader:i0+et+s0+mi+T1+_e}),a=new me({uniforms:o,side:$,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:i0+et+s0+mi+`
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
   }`});return{mat:n,doors:a}}var gi=[];for(let e of[-12.2,12.2])for(let t of[-.24,.38]){let[o,n]=$e(e,t);for(let a of[-.2,a0+.2])gi.push(new Ye(o,a,n,1))}var bi=new Xe,io=new Ye;function yi(e){let{x:t,y:o,z:n}=e.position;if(o<.14||o>a0-.55||n<1809||n>1842||t>21||t<-11)return 0;let[a,r]=vo(t,n);if(r<.58||r>Ht-.1||Math.abs(a+r*Ne)>Pt-.16)return 0;bi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let i=31;for(let s of gi){io.copy(s).applyMatrix4(bi);let c=io.w+.035;if(i&=(io.x<-c?1:0)|(io.x>c?2:0)|(io.y<-c?4:0)|(io.y>c?8:0)|(io.z<-c?16:0),!i)return 1}return 2}function z1(e,t){let o=[],n=[],a=new xo;function r(c,f,l,p,h,d,x,u=0,b=0,m=0,g=!1){a.position.set(c,f,l),a.rotation.set(b,u,m,"YXZ"),a.scale.set(p,h,d),a.updateMatrix(),(g?n:o).push([a.matrix.clone(),x])}function i(c,f,l,p,h,d,x,u=0,b=0,m=0){r(c,f,l,p,h,d,x,u,b,m,!0)}function s(c,f,l){for(let p of[o,n]){if(!p.length)continue;let h=new at(c,p===o?f:l,p.length);for(let d=0;d<p.length;d++)h.setMatrixAt(d,p[d][0]),h.setColorAt(d,new Ee(p[d][1]));h.name=t+(p===o?" • steel":" • lights"),e.add(h)}}return{add:r,bright:i,finish:s}}function S1({add:e,bright:t}){for(let o of[!0,!1]){let n=o?-33.41:-24,a=o?1870:1794,r=o?136:91.25,i=o?41.4:51,s=o?33:32,c=o?-.0036:.029,f=(l,p,h,d,x,u,b)=>e(n+l,p+r,a+h,d,x,u,b,c);f(0,1.32,0,i,2.64,s,5005415),f(0,2.76,0,i+.7,.28,s+.6,12239546);for(let l of[-1,1]){for(let p=-2;p<=2;p++)f(8*l,3.24,p*5.66,7.6,.96,4.37,7832202),f(8*l,3.76,p*5.66,7.35,.12,4.16,3753294);for(let p=0;p<9;p++)f(l*i*.503,.22+p*.255,0,.16,.094,s,9545386);t(n+i*.485*l,r+3.14,a+s*.485*l,.32,.36,.32,16143411)}if(o)f(0,5.34,0,20,4.95,8.18,3820373),f(0,7.97,0,22,.42,10,11123128);else{f(9.2,5.38,0,51,.39,34,6649218);for(let l=-3;l<=3;l++){f(9.2,5.03,5.18*l,50,.38,.29,10135470);for(let p of[-11,26])f(p,3.54,5.18*l,.35,3.15,.35,6913153)}for(let l=-6;l<=6;l++)f(10.1,5.63,2.4*l,45,.19,2.244,8100770);for(let l of[-1,1])f(8,4.7,16.8*l,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;e(n,82.33,1846.04,.48,119,1.66,8691109),e(n,88.3,1845.51,.21,131.1,.56,13754075),t(n,154,1845.51,.29,.4,.3,15885138)}e(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;e(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&e(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}e(-8.11,157.38,1845.73,.12,8.75,.12,12044228),t(-8.11,161.83,1845.73,.27,.35,.27,16727606),e(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)e(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&e(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function P1({add:e,bright:t}){e(0,4.55,-1.86,24.34,.31,4.75,3295065),e(0,4.78,-1.86,24.31,.18,4.73,12307663),e(0,4.38,-4.19,24.14,.13,.16,9150884),t(0,4.31,-4.04,23.77,.047,.068,16767902);for(let i of Tn)e(i,2.23,-3.61,.29,4.46,.29,9150884),e(i,.21,-3.61,.4,.42,.4,3295065),e(i,4.17,-2.06,.154,.3,4.46,12307663);for(let i=-11;i<=11;i++)e(i,4.358,-2.13,.057,.19,4.1,9871515),i%2&&t(i,4.224,-2.13,.053,.063,3.71,16767666);let r=16634262;for(let i of[-1,1]){let s=6.6*i;e(s,.42,-6.68,.24,.84,.24,3295065),t(s,.771,-6.68,.27,.1,.27,r),e(i*Tt,1.93,0,.125,3.86,.32,9150884),e(i*2.59,1.74,.02,.064,3.33,.3,6453376),e(i*2.59,1.3,-.178,.057,.78,.07,16113084),e(i*7.1,.16,-.096,9.69,.32,.19,3295065);for(let c=0;c<=3;c++){let f=i*(3+c*3);e(f,11.46,.17,.148,22.91,.23,9150884),e(f,11.46,.41,.048,22.91,.23,3755610)}}e(0,3.93,-.036,24,.21,.224,9150884),e(0,3.97,-.13,5.72,.37,.32,3295065);for(let i of[-1,1])e(4.57*i,1.708,-.18,1.168,1.95,.096,9150884),t(4.57*i,.729,-.186,1.102,.023,.068,9622226);t(0,3.734,-.06,5.92,.031,.213,r);for(let i=0;i<=6;i++){let s=4.8+i*2.94;e(0,s,.21,24,.112,.17,12307663),e(0,s,.788,24,.105,.128,9150884);for(let c=-5;c<=5;c++)e(c*2.28,s,.463,.058,.064,.87,12307663,.39*(c%2?-1:1))}}function C1({add:e,bright:t}){e(0,11.31,27.73,23.34,22.64,.26,5269112),e(0,2.18,27.47,23.32,4.36,.28,3360336);for(let r=-4;r<=4;r++)e(r*2.566,2,27.28,2.51,4,.114,5268331),t(r*2.566,3.34,27.183,2.35,.032,.047,16764553),e(r*2.566,12.94,27.28,.1,18.9,.4,7440277);e(0,1.856,27.153,5.89,2.82,.17,1515303),t(0,.427,27.16,5.991,.032,.12,8773598);for(let r of[-1,1]){let i=r*7.31;e(i,1.72,27.176,3.36,3.44,.124,2372669);for(let s of[-1,1])e(i+.613*s,1.306,27.064,1.2,2.612,.067,10398629),e(i+1.314*s,1.347,27.095,.158,2.694,.185,4413029),e(i+1.44*s,1.338,27.052,.061,2.676,.063,11839384),t(i+1.415*s,1.322,27.011,.032,2.644,.042,16770481);e(i,2.67,27.077,2.782,.094,.087,5794415),e(i,3.01,27.111,2.76,.514,.128,1319980),e(i-r*1.755,1.32,27.127,.157,.47,.084,1252388);for(let s=0;s<2;s++)t(i-r*1.755,1.284+s*.095,27.073,.054,.041,.025,s?11530991:15252858);for(let s of[3.403,9.557])for(let c=0;c<10;c++){let f=r*(s+c*.158);e(f,1.862,27.134,.078,3.61,.133,c%3?8938821:12032107),(c===0||c===9)&&t(f,1.89,27.046,.014,3.11,.022,15910793)}}for(let r=0;r<4;r++){let i=4.314+r*4.54;e(0,i,26.254,23.12,.592,2.117,10332070),e(0,i-.116,25.154,23.12,.167,.088,2372669),t(0,i-.224,25.148,22.37,.043,.067,16765058),e(0,i+1.319,25.187,22.991,.052,.081,2242885);for(let s=-8;s<=8;s++)e(s*1.349,i+.814,25.211,.038,1.02,.047,11322055);for(let s=-4;s<=4;s++){let c=s*2.466;e(c,i+2.28,27.08,2.381,3.883,.087,1590357),e(c+1.21,i+2.28,27.021,.082,3.89,.154,8889517),t(c,i+3.647,26.973,2.189,.059,.042,(s+r)%3===0?16767354:7379873)}}e(0,5.21,20.92,23.27,.57,4.1,14475484),e(0,5.48,18.82,23.3,.23,.13,7440277),e(0,6.36,18.83,23.3,.061,.077,2112328);for(let r=0;r<21;r++)e(-11.4+r*1.14,5.94,18.83,.044,.919,.056,2372669);t(0,4.91,19,23,.045,.088,16772545);for(let r of[-1,1]){let i=r*(Pt+.12);e(i,11.29,13.82,.18,22.58,27.64,3623252);for(let s=0;s<9;s++){let c=1.83+3*s;e(i-r*.133,2.02,c,.083,3.94,2.938,s%4?7169116:1519413),e(i-r*.207,1.928,c,.085,3.8,.043,10521442),e(i-r*.11,14,c,.063,16.6,.15,10335162),s%2===0&&(e(i-r*.24,11.27,c,.56,22.54,.74,2372669),t(i-r*.54,2.5,c,.054,3.21,.098,16766878))}for(let s=0;s<4;s++){let c=4.3+s*4.54;e(i-r*.724,c,13.87,1.64,.62,27.92,10198426),e(i-r*1.47,c+1.28,13.87,.088,.065,27.92,2372669),t(i-r*1.53,c-.08,13.87,.1,.054,27.92,16770743);for(let f=0;f<16;f++)e(i-r*1.47,c+.731,.9+f*1.73,.065,1.125,.072,7440277)}for(let s=0;s<6;s++){let c=4.7+s*4.1;t(i-r*.161,15.2,c,.152,12.79,1.26,3302518)}}e(0,22.62,14,23.42,.084,28,7905702);for(let r=0;r<12;r++){let i=r*2.45;e(0,22.2,i,23.6,.17,.19,2372669),e(0,21.41,i,23.6,.15,.146,7440277);for(let s=-5;s<=5;s++)e(s*1.89,21.81,i,2.07,.106,.132,7440277,0,0,s%2?.41:-.41);r%2&&t(0,22.44,i+.88,22.6,.097,.521,14610427)}for(let r=-6;r<=6;r++)e(r*1.75,21.98,13.96,.144,.3,28,7440277);for(let[r,i,s,c]of ko){let f=s>c,l=Math.max(s,c),p=Math.min(s,c),h=(x,u,b,m,g,y,v,M=!1)=>(M?t:e)(r+(f?b:x),u,i+(f?x:b),f?y:m,g,f?m:y,v);h(0,.407,0,p*.964,.113,l*.987,2372669);for(let x of[-1,1])h(0,.202,l*.346*x,p*.803,.404,.159,2505285),h(0,.046,l*.346*x,p*.85,.09,.245,2503489),h(x*p*.389,.359,0,.028,.018,l*.916,16172663,!0),h(x*p*.458,.433,0,.041,.039,l,12301993);let d=[9790015,11367750,11764568,8540728,10052673];for(let x=-5;x<=5;x++){let u=p*.09*x;h(u,.494,0,p*.079,.078,l,d[(x+5)%5]),h(u,.538,0,p*.067,.012,l-.022,d[(x+7)%5]);for(let b of[-1,1])h(u,.545,b*l*.45,.013,.005,.013,2169367)}}}function A1(e,t,o,n,a){let r=e.children[0];if(!r)return Object.assign(()=>{},{view:()=>null});let{mat:i,doors:s}=xi(r.material,t),[c,f]=$e(0,0),l=new Q,p=new Q,h=new Q,d=new Q;l.position.set(c,0,f),l.rotation.y=yo,l.add(p,h),h.matrixAutoUpdate=!1,h.matrix.elements[8]=-Ne,h.matrixWorldNeedsUpdate=!0;let x={value:0},u={group:e,actor:null,sealed:!1},b=new uo;b.fog=n.fog,b.children.push(...n.children.filter(S=>S.isLight));let m,g=!1,y,v=!1,M=new Set,T=new Ye;function z(S,I){let R=o.getRenderTarget(),G=o.getScissorTest(),K=S.frustumCulled;o.getScissor(T);try{I?o.setRenderTarget(m):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),S.frustumCulled=!1,b.children.push(S),o.render(b,a)}finally{b.children.pop(),S.frustumCulled=K,I?o.setRenderTarget(R):(o.setScissor(T),o.setScissorTest(G))}}function*C(S,I){if(g)return;let R=[];S.traverse(G=>{G.isMesh&&!M.has(G.material)&&(M.add(G.material),R.push(G))});for(let G of R){if(g||(o.compile(G,a,b),yield"day",g))return;if(I){m??(m=new gn(1,1));let K=o.getRenderTarget();try{o.setRenderTarget(m),o.compile(G,a,b)}finally{o.setRenderTarget(K)}yield"wet"}}if(I)for(let G of R){if(g||(z(G,!1),yield"main pixel",g)||(yield"settle",g)||(z(G,!0),yield"mirror pixel",g))return;yield"settle"}}function*L(S){yield*C(new F(r.geometry,i),S),r.material=i;let I=new rt,R=new wa({color:16777215,emissive:2106669}),G=new O;for(let[N,_,H]of[[d,"Cornices",S1],[p,"Entrance",P1],[h,"Mezzanine",C1]]){let D=z1(N,_);H(D),D.finish(I,R,G),yield _,N===d&&(yield*C(N,S),e.add(N))}let K=(N,_,H,D)=>{let U=new X(H,D),oe=U.attributes.position;for(let Be=0;Be<oe.count;Be++)U.attributes.uv.setXY(Be,(N+oe.getX(Be))/24+.5,(_+oe.getY(Be))/22.8);let ye=new F(U,s);ye.position.set(N,_,-.122),p.add(ye)};K(0,13.35,24,18.9);for(let N of[-1,1])K(N*(12+Tt)*.5,1.95,12-Tt,3.9);yield*fi(p,h,o),yield"type",ci(h),yield"leaves",li(h,x),pi(h,p,x),yield"surfaces",y=ui(l,x),yield"shoals",yield*C(l,S),m?.dispose(),M.clear(),e.add(l),e.userData.open=!0}let A;function k(S,I,R,G,K){let N=Math.hypot(S-c,I-f);if(!v){g=N<(R?318:214),A??(A=L(R));do{let _=A.next();v=_.done,e.userData.phase=_.value}while(g&&!v);v&&(A=null)}d.visible=N<(R?473:337),p.visible=v&&N<(R?310:198),h.visible=v&&N<(R?167:113),i.uniforms.openHall.value=h.visible?1:0,y&&(y.visible=h.visible),K&&h.visible&&(x.value=G)}return k.view=(S,I)=>{let R=h.visible&&yi(S);return R?(u.actor=I,u.sealed=R===2,u.sealed&&(d.visible=!1),u):null},k}var O0=4.36,sn=7.84,vi=1.07,Qn=2.31,_0=.212,Mi=.124,K0=.031,No=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"isol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"isol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],cn=(e,t=O0)=>$e(St-t*Math.sin(e),zt-t*Math.cos(e));function wi(e,t){let[o,n]=vo(e,t);return Math.atan2(St-o,zt-n)}function ki(e,t){let[o,n]=cn(e,vi*t);return{x:o,z:n,y:Qn,scale:1-t*vi/sn}}function I1(e){e.visitSteel(),e.stage=9;let t=0,o=0,n=e.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return No[n.index]},get target(){let f=n.memory;return f.bearing+f.sway*Math.sin(f.rate*o)},get delta(){return xe(n.angle,n.target)},get near(){return Math.abs(n.delta)<=Mi},get perfect(){return Math.abs(n.delta)<=K0},get score(){return n.points.reduce((f,l)=>f+l,0)+(n.points.length===No.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(f=>f===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:s,action:c,recover:i};function a(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=t=0,e.say("byeol",n.memory.intro,7)}function r(){let f=n.angle-_0,[l,p]=cn(f),h=-Math.PI/2-Gt-f,d=P(n.turn*O0/.52,-1,1)*Math.PI/2,x=h+d,u=e.resetCamera?x:e.a+P(xe(e.a,x),-.16,.16);e.s.set([l,p,u,Math.abs(n.turn)*O0,0])}function i(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,e.radio=null,e.effect("open")):n.phase==="focus"&&(n.angle=n.index?No[n.index-1].bearing:0,n.turn=0,e.resetCamera=!0,a(),r())}function s(f){if(e.sim.run(0,0,!1,!0,e.x-Y(e.z),!1),n.time+=E,n.feedback=Math.max(0,n.feedback-E),n.phase==="focus"){let l=P(f.turn||0,-1,1),p=Math.abs(n.delta);n.fine=!!f.brake,l&&(e.moving=!0),e.moving&&(e.time+=E),o+=E*(n.fine?.32:1);let h=n.fine?.216:.358+.852*P((p-.12)/.255,0,1),d=(!l||n.turn*l<0?9.6:5.35)*E;n.turn+=P(l*h-n.turn,-d,d),n.angle=xe(0,n.angle+n.turn*E),!n.lit&&n.near&&n.time-t>.38&&(t=n.time,e.effect("near")),n.lit=n.near}r()}function c(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===No.length-1){n.phase="done",e.summerBest=Math.max(e.summerBest||0,n.score),e.reward(20,!0),!n.errors&&!n.retakes&&e.reward(21,!0),n.silver===3&&e.reward(22,!0),e.radio=null,e.stage=4,e.completed=!0,e.resetCamera=!0,e.effect("finish");return}n.index++,a();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,e.effect("miss");return}let l=(Math.abs(n.delta)-K0)/(Mi-K0);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*l))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,e.s[3]=0,e.effect("pickup"),e.say(n.memory.who,n.memory.reply,60)}a(),r()}function Ti(){let e=new Q;e.name="Summer • field camera";let t=1581870,o=10987948,n=5661808,a=14701880;V(e,0,0,0,.18,.094,.049,t,.009),V(e,0,.036,0,.181,.019,.051,o,.005),V(e,-.026,.046,0,.049,.023,.044,t,.006),V(e,-.026,.045,.022,.033,.015,.011,n,.003);for(let l of[-1,1]){V(e,l*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let p=0;p<5;p++)V(e,l*.092,.009-.009*p,-.012,.005,.003,.034,n,.001);V(e,l*.079,-.036,.018,.018,.009,.018,a,.002)}for(let[l,p,h,d]of[[.04,.015,-.029,n],[.038,.032,-.048,t],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])ue(e,new De(l,l,p,32),new Ue({color:d,shininess:42}),0,0,h).rotation.x=Math.PI/2;for(let l=0;l<3;l++)V(e,.06,.015-.015*l,.026,.007,.008,.004,n,.001);V(e,-.009,-.003,.026,.118,.071,.009,396313,.004),V(e,-.009,-.003,.031,.109,.063,.002,Ke(423293)),V(e,-.009,-.017,.032,.086,.012,.002,Ke(742760));for(let l of[-1,1])V(e,-.009+l*.029,-.003,.033,.002,.025,.001,Ke(9894108)),V(e,-.009,.014*l-.003,.033,.059,.002,.001,Ke(9894108));let r=new O({color:13757303});V(e,-.009,0,.034,.015,.006,.001,r),V(e,.062,.026,.027,.008,.003,.003,r),Oe(e);let i=V(e,.061,.049,0,.026,.01,.023,a,.003),s=new J,c=new J,f=1;return function(p,h,d,x){if(e.visible=h.stage===9,!e.visible)return;p.body!==e.parent&&p.body.add(e);let u=h.summer,b=1-P(Math.abs(u.turn)/.86,0,1);f+=(b-f)*(1-Math.exp(-d*9));let m=u.phase==="review"&&u.time<.26?Math.sin(Math.PI*u.time/.26):0;r.color.set(u.near?10682334:16100707),i.position.y=.049-.004*m;let g=.295+.306*f+(x?.004*Math.sin(h.time*3):0),y=-.359-.059*f;e.position.set(0,g,y),e.rotation.x=.13*f-.06,p.head.rotation.x+=.132*f,p.head.rotation.y*=.42;for(let v of p.sides){let M=v.s;s.set(M*.089,g-.005,y+.001),c.set(M*.53,-1,.11),Ga(v,s,c),v.hand.userData.grip(.44,M===1?.19+.4*m:.34)}}}var L1="#ffb442",q1="#5fffe4";function zi(e,t){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let a=t?L1:q1;n.lineCap="round",n.lineJoin="round";function r(f,l=6,p=0){typeof f=="string"&&(f=new Path2D(f)),p&&(n.globalAlpha=p,n.fillStyle=a,n.fill(f)),n.shadowColor=a,n.strokeStyle=a,n.lineWidth=l*2.75,n.shadowBlur=l*3,n.globalAlpha=.24,n.stroke(f),n.shadowBlur=l,n.globalAlpha=.88,n.lineWidth=l*1.64,n.stroke(f),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=l*.68,n.strokeStyle=t?"#fffce0":"#ecffff",n.stroke(f)}function i(f,l,p,h,d){let x=new Path2D;x.arc(f,l,p,0,Math.PI*2),r(x,h,d)}function s(f,l,p){n.save(),n.translate(f,l),n.scale(p/10,p/10),r("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(e===0)t?(r("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),r("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),r("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),r("M-235 183 Q-205 164 -176 183 T-118 183",3),s(175,-153,18),s(222,-114,8),s(-345,80,11)):(r("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),r("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),r("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),r("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),r("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),s(-240,-145,14),i(-191,-106,8,4),s(292,85,12));else if(e===1)if(t)r("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),r("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),r("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),r("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),s(-310,-122,19),s(194,170,10);else{r("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),r("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let f of[-155,153])i(f,115,36,8),i(f,115,10,5,.9);r("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),s(315,-84,19),s(289,-137,8)}else n.save(),t||n.rotate(Math.PI),r("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),r("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),r("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),r("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),i(-146,-84,8,5,1),i(-230,-129,7,4),i(-260,-166,14,4),s(206,-183,13),s(337,-68,10),n.restore();t?i(0,0,22,5):i(0,0,6,6,1);let c=new mo(o);return c.colorSpace=Nt,c.anisotropy=4,c}var Z0=696,Y0=278,X0=5.02,Si=e=>360/Math.PI*Math.atan(.5*e/sn);function R1(e,t,o,n){let a=n.width,r=n.height,i=new Uint8Array(a*r*4),s=new gn(a,r,{colorSpace:Nt,samples:2}),c=o.clone();c.aspect=a/r,c.fov=Si(X0/c.aspect),c.updateProjectionMatrix();let f=e.getRenderTarget();try{e.setRenderTarget(s),e.render(t,c)}finally{e.setRenderTarget(f)}return e.readRenderTargetPixelsAsync(s,0,0,a,r,i).then(()=>{let l=n.getContext("2d"),p=l.createImageData(a,r);for(let h=0;h<r;h++)p.data.set(i.subarray(h*a*4,(h+1)*a*4),(r-1-h)*a*4);l.putImageData(p,0,0),n.dataset.kind="print"}).finally(()=>s.dispose())}function B1(e,t,o){let n=Ti(),a=new Q;a.name="Summer • glass negatives",e.add(a);let r=[],[i,s]=cn(0,0),c=new X(3.18,1.908,20,2);function f(u){u.uniforms.tankAxis={value:new bn(i,s)},u.vertexShader=`uniform vec2 tankAxis;
`+u.vertexShader.replace("#include <project_vertex>",`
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
    `)}for(let u of[-1,1]){let b=new F(c,new O({side:$,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=f,b.renderOrder=9+u,b.name=u>0?"Summer • amber":"Summer • sea",r.push(b),a.add(b)}let l=new Map,p=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),h;function d(u,b,m,g,y,v){if(n(g,b,y,v),a.visible=b.stage===9,!a.visible)return;let M=b.summer,[T,z]=cn(M.phase==="review"?M.angle:wi(m.x,m.z)+_0,sn);u.position.set(T,Qn,z),u.lookAt(i,Qn,s);let C=Math.max(5.23*u.aspect,p.matches?8.92:5.84);h!==C&&document.querySelector("#lens").style.setProperty("--printWidth",100*X0/C+"vw"),h=C,u.fov=Si(C/u.aspect);let L=M.target;for(let A=0;A<2;A++){let k=r[A],S=M.index*2+A;l.has(S)||l.set(S,zi(M.index,A===1)),k.material.map=l.get(S),k.material.opacity=.14+.85*P((Math.cos(M.delta)+.15)/.84,0,1);let I=ki(L,A===1?1:-1);k.position.set(I.x,I.y,I.z),k.rotation.y=yo+Math.PI+L,k.scale.setScalar(I.scale)}}function x(u,b){if(u.phase!=="review"||u.pictures.length>u.index)return;let m=document.createElement("canvas");m.width=Z0,m.height=Y0,u.pictures.push(m);let g=o.domElement,y=2*sn*Math.tan(b.fov*Math.PI/360),v=X0/y*g.height,M=v*Y0/Z0;m.getContext("2d").drawImage(g,(g.width-v)/2,(g.height-M)/2,v,M,0,0,Z0,Y0),m.dataset.kind="frame",R1(o,t,b,m).catch(()=>{})}return{frame:d,expose:x}}var Kn={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var Pi=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var te=e=>document.getElementById(e),J0=(e,t)=>{let o=te(e);o.textContent!==t&&(o.textContent=t)};function N1(e,t,o){let n=e.stage===9&&e.summer,a=te("focusHUD");if(n&&!te("insetFilm")){let h=document.createElement("style");h.id="insetFilm",h.textContent=Pi,document.head.append(h)}if(so&&so!==e.summer&&Ci(),!n&&a.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),a.hidden=!n,!n){te("stick").dataset.cue="",te("use").classList.remove("framed");return}let r=n.phase==="review",i=n.near||r,s=n.delta>0;a.classList.toggle("review",r),a.classList.toggle("centred",i),a.classList.toggle("precise",n.perfect),te("retake").hidden=!r,te("use").classList.toggle("framed",i),te("stick").dataset.cue=i?"":s?"KeyD":"KeyA";for(let[h,d]of[...te("focusDots").children].entries())d.classList.toggle("lit",n.points.length>h),d.classList.toggle("active",h===n.index);let c=n.feedback>0&&!i,f=r?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:i?n.perfect?"은빛 초점":"초점이 맞았어요":c?s?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":s?"오른쪽으로　→":"←　왼쪽으로";J0("focusHint",f);let l=Math.tanh(n.delta*1.45);te("focusBar").style.setProperty("--aim",(50+l*47).toFixed(2)+"%");let p=r?t?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":i?t?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?t?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":t?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";J0("focusCue",p),te("lens").classList.toggle("blink",o&&r&&n.time<.19)}function G1(e){let t=document.createElement("canvas");t.width=1080,t.height=1350;let o=t.getContext("2d"),n="#102e40",a="#233f4a",r="#006d68",i="#ed6438";function s(b,m,g,y,v){o.fillStyle=v,o.fillRect(b,m,g,y)}function c(b,m,g,y,v=a,M=650,T=975,z="ui"){o.fillStyle=v,o.font=M+" "+y+"px "+z+", Arial, sans-serif",o.fillText(b,m,g,T)}function f(b,m,g){s(b,m,g,2,"#96a49b")}s(0,0,1080,1350,"#faf4df"),s(0,0,1080,15,r),c("심야선    /    여름 우편국",50,67,25,r,850),c("TEHERAN–RO    •    SEOUL     05",675,66,22,r,850,355,"Arial"),f(50,87,980),c("유리 속의 여름",48,167,71,n,850),c("한이솔    ×    한별",747,157,29,a,700,283);let l=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let m=202+b*291,g=b===1,y=g?50:746,v=m+35;o.drawImage(e.pictures[b],g?334:50,m,696,278),s(y,m,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),c("0"+(b+1),y+26,v+12,31,g?r:a,850),c("+"+e.points[b],y+194,v+10,25,a,700),c(No[b].title,y+26,v+72,35,n,840,236),f(y+26,v+94,230),l[b].forEach((M,T)=>c(M,y+26,v+143+38*T,25,a,580,233))}f(50,1090,980),c("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),c("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,r,680,697),c("심야선    /    "+e.score+"점",50,1294,28,n,800),c("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,a,650,364);let p=Kn.rows.length,h=Math.floor(240/(p+8)),d=(p+8)*h,x=1030-d,u=1111;return s(x,u,d,d,"#fff"),Kn.rows.forEach((b,m)=>{for(let g=0;g<p;g++)b[g]==="1"&&s(x+h*(g+4),u+h*(m+4),h,h,n)}),s(0,1339,1080,11,i),t.toDataURL("image/jpeg",.955)}function H1(){let e=te("photoSheet"),t=te("printShot"),o=te("photoSave");if(e.open||!te("savePrint").hasAttribute("href"))return;let n=e.getAttribute("aria-label"),a=o.textContent,r=t.alt;e.setAttribute("aria-label","엽서 미리보기"),te("photoClose").onclick=()=>e.close(),t.alt=te("keepsake").alt,t.src=o.href=te("savePrint").href,o.download=te("savePrint").download,o.textContent="엽서 저장 ↓",te("photoStatus").textContent="1080 × 1350",o.hidden=t.hidden=!1,e.addEventListener("close",()=>{e.setAttribute("aria-label",n),t.alt=r,o.textContent=a,t.removeAttribute("src"),o.removeAttribute("href"),t.hidden=o.hidden=!0},{once:!0}),e.showModal()}var so;function Ci(){te("keepsake").removeAttribute("src"),te("savePrint").removeAttribute("href"),so=null}function V1(e,t){let o=e.summer,n=o?.phase==="done"&&(t==="end"||t==="pause")&&o.pictures.length===3;if(te("summerCard").hidden=!n,n&&so!==o){let r=G1(o);te("keepsake").src=r,te("savePrint").href=r,te("copyMission").dataset.link=Kn.address,te("viewPrint").onclick=H1,so=o}if(so&&so!==o&&Ci(),t!=="end"||o?.phase!=="done")return;te("panel").querySelector("h2").textContent="한 정거장 더",J0("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 이솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let a=e.newBadges.length?'<div class="reward">새 배지　'+e.newBadges.map(r=>Ta[r]).join(" · ")+"</div>":"";te("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",e.summerBest]].map(([r,i])=>"<span><strong>"+i+"</strong>"+r+"</span>").join("")+"</div>"+a}var Wi={};$i(Wi,{actRescue:()=>lr,alleyEnding:()=>Ri,alleyHUD:()=>qi,echoAction:()=>L0,echoCoach:()=>Ai,echoControls:()=>Er,echoDestination:()=>Wr,echoEnding:()=>ji,echoHUD:()=>Bi,echoPrompt:()=>Nr,echoText:()=>Ii,endingShot:()=>Vt,instructions:()=>Li,loadSide:()=>ur,openPaper:()=>N0,paperAction:()=>_r,paperCoach:()=>$r,paperControls:()=>Yr,paperPrompt:()=>Kr,paperRoute:()=>lt,paperText:()=>Jr,rescueControls:()=>fr,rescuePrompt:()=>Io,rescueTarget:()=>Wn,rescueText:()=>dr,resetRescue:()=>jn,restartEcho:()=>Vn,rollCredits:()=>Hr,saveSide:()=>hr,startEcho:()=>jr,startRescue:()=>y0,updateEcho:()=>Ur,updatePaper:()=>Xr,updateRescue:()=>pr});function D1(e){let t=e.echo;switch(t.phase){case"seek":case"ready":return nn(t,t.truck.z+t.truck.v*.44);case"pass":return Ce+we[t.index].side*3.84;case"return":return t.returnLane;case"bonus":return je[bt(t.primary)].lane;default:return 0}}function Ai(e,t){let o=e.echo;if(o.off>.92)return{code:"KeyR",msg:t?"복귀 버튼":"R 복귀"};if(e.s[3]<4.2)return{code:"KeyW",msg:t?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:t?"접속 누르기":"E 접속",urgency:!0};let n=D1(e),a=e.steeringAssist&&e.lane!==null?-e.lane:Y(e.z)-e.x;if(n&&Math.abs(n-a)>1.93){let r=n>a;return{code:r?"KeyD":"KeyA",msg:(r?"→ ":"← ")+(t?"한 번":"짧게 "+(r?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!e.steeringAssist&&o.phase==="seek"&&Un(e)<44&&e.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function Ii(e){let t=e.echo,o=t.index,n="03   /   유령 주파수",a=n+"   ·   "+o+" / 3",r=Y(e.z)-e.x;if(t.phase==="seek"){let i=Math.round(Un(e)),s=e.z<we[o].open&&i<=56;return[a,Math.abs(r-gt(t))>1.86?"발신차 뒤로 이동":i>51?"발신차 따라잡기":s?"속도 유지":"신호 수신 중",s?"수신 구간까지  "+Math.ceil(we[o].open-e.z)+" m":"간격  "+i+" m  ·  목표 12~51 m"]}return t.phase==="ready"?[a,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:t.phase==="pass"?[a,(we[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-t.readTime).toFixed(1)+"초 남음"]:t.phase==="return"?[a,"발신차 보내기","옆 차로에서 가속 유지"]:t.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+je[Qt(e)].name+"  ·  "+Math.max(0,Math.round(Ft-e.z))+" m"]:t.phase==="bonus"?[n,je[bt(t.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(ro-e.z))+" m"]:[n,"삼성역 진입",t.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(En-e.z))+" m"]}var yt=e=>document.getElementById(e),Ot=(e,t)=>{yt(e).textContent!==t&&(yt(e).textContent=t)};function Li(e,t){let o=e.rescue;if(Qe(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:t?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let r=n.direction>0?"D":"A";return{code:"Key"+r,msg:(n.direction>0?"→ ":"← ")+(t?"한 번":"짧게 "+r)}}return o.phase==="reunion"||o.phase==="comfort"?null:!e.walk||o.phase==="heel"&&(o.waited&&!o.called||Io(e)==="같이 탑승")||o.phase==="trail"&&se(e,o.dog)<2.9?{code:"KeyE",msg:(t?"":"E ")+Io(e)}:o.footAssist?{code:"KeyW",msg:(t?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:t?"방향 안내":"E 방향 안내"}}function qi(e,t){let o=e.stage===6?e.rescue:null;yt("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let a=o.next,r=Qe(o);if(yt("turnPanel").classList.toggle("onFoot",!r),r){let i=a?a.enter-o.u:1/0,s=i<=55&&!o.locked&&!o.manual;Ot("turnLead",o.leg?"귀환":"수색"),Ot("turnStatus",o.safe+" / 7"),yt("turnRange").hidden=!s,yt("turnPanel").classList.toggle("confirmed",o.locked),s&&(yt("turnNeedle").style.left=P((55-i)*100/55,.5,99.5)+"%"),Ot("turnName",o.locked?"방향 입력 완료":a?(a.direction===1?"↱  ":"↰  ")+eo(a.direction)+"  "+Math.max(0,Math.round(i))+" m":o.leg?"219번 정류장":"달빛 사진관")}else Ot("turnLead","보리"),Ot("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),yt("turnRange").hidden=!0,Ot("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Ri(e){let t=e.rescue;yt("panel").querySelector("h2").textContent="마지막 승객",Ot("story","역삼역 정류장  ·  "+e.time.toFixed(1)+"초  ·  "+t.rank+" 등급"),Ot("episodeBest","보리와 귀환  "+e.rescueBest.toFixed(1)+"초");let o=t.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":t.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=e.newBadges.filter(a=>a>=8).map(a=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][a-8]);yt("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>한별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>한이솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",t.precise+"/7"],["방향 실수",t.misses],["놀람",t.startles],["복귀",e.mission.recoveryCount]].map(([a,r])=>"<span><strong>"+r+"</strong>"+a+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var Ve=e=>document.getElementById(e),$0=(e,t)=>{Ve(e).textContent!==t&&(Ve(e).textContent=t)};function Bi(e){let t=e.echo,o=e.stage===7;if(Ve("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=t.phase,a=n==="ready",r=n==="pass",c=n==="route"?Qt(e):n==="bonus"?bt(t.primary):null,f=we[t.index],l=n==="seek"&&Math.abs(gt(t)-Ce)>2.15,p=a?"접속 가능":r?f.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?l?"밀착 수신":t.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";Ve("echoHUD").dataset.tone=c||(a||r?"active":n),$0("echoLabel",p),Ve("echoLabel").hidden=!!c,Ve("echoValue").hidden=!!c,Ve("echoOptions").hidden=!c,c&&(Ve("echoStation").classList.toggle("marked",c==="station"),Ve("echoShuttle").classList.toggle("marked",c==="shuttle"));let h=r?1-t.readTime/7.5:l?Math.min(1,t.tracking/1.325):a?1:t.cached||t.hold;Ve("echoProgress").hidden=!!c||n==="return"||n==="home",Ve("echoFill").style.width=100*h+"%",$0("echoValue",r?(7.5-t.readTime).toFixed(1)+"초":n==="home"?t.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(h*100)+"%");for(let d=0;d<3;d++)Ve("packets").children[d].classList.toggle("read",d<t.index)}function ji(e,t,o){let n=e.echo,a=n.primary==="station";Ve("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":a?"한 층의 불빛":"막차는 간다",$0("story","유령 주파수  ·  "+je[n.primary].name+" 우선  ·  "+e.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let i=(a?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([l,p])=>'<div class="quote"><span class="portrait" data-face="'+r0[l].tile+'"></span><div><b>'+r0[l].name+"</b><p>"+p+"</p></div></div>").join(""),s=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",c='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+s+"</p></div></div>",f=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",e.mission.collisions],["다시 수신",n.faults+n.retries]]);Ve("outcome").innerHTML=i+c+f+t}var Ni=["ok.1dy.24a.2tg.3w8.4nm.590.5zi.6ku.78a~ABcikgPBc6kgQBeSkgQBgikgQBjykgfBsakgfB4CkgfCGqkggCYakgbCpSkgjDA6kg_Dr6kg-EWSkg-FAikg_FrikgtGKSkeIGPqoaJGVyxWQGgjGXNGpTSaPGzjadTHAbff-HqzhhLHyTcmMH6bOrUIIC3nUIVqrjXIlamhnJACkgMJIKfnMJQSRrTJdR6nUJq5ujXJ6hohnKVJng-K_hmgbLR5ngJLYBpcOLhh2VNLqSHXMLyaTaOL76bcPMGKgeVMUajf_M_akgUNMakgKNS6nbNNbi0VTNoTMYMNwbVbNN5TbdmOTLhg-O9jhg_PojhgsQGjhiJQMrcmJQSzSrIQYLFvLQfiuyKQmSYwIQrqKtMQzx6oNQ8pxkYRNBphnRnpng-SR5mg_S85mglTWBmgZTl5mgaT0xmgJT55pbNUBZ1UPUKCIVMUQyUZOUYaccQUgigeVUqSjfbU1SkgjVBKkgTVHKkgLVKyhqHVNabvJVQyQyRVXh8tNVdByoNVjBskSVsBohSV2BngdWHpmgZWYZmgIWdxodIWjRtYJWpR4VVW3aRZMW_qZcNXIaeeXXYKifnXyykg_Ydykg-ZICkg_ZzCkg-adakgxa-6kgObIapaNbRK4VUberPZNbnbYcQbybde-ccbhgZcsDhgMczbdmNc7zOuNdES0yPdOSTvNdXB_qPdhRylTduRqi_eZRmg-fDpmg_fuhmgMf2xraNf_h5VTgMSQZTgZKcdYgpiifmhDikg_huikgLh2CkgLh9ioaOiG64VOiQbJYMiYjUbYiozdemjCzhg_jtzhgOj3TelNkALQrSkMa6oRkX6ukeksamhKkzSilMk7aWrLlC6HqNlLx5nOlVRwkPlfhqiUltJniKlz5hoLl7ZTrUmJA8nWmYAvjYmoYrhmnCYpg_ntYpg-oXopgUolQpeLosowYNo1JBSSo_xkNNpHB8QNpN6NVJpSyYSKpYapPSpi7GVMpqDSZNpyTacQp87efVqLThg_q2LhghrMzigdrgjjgLroDihLrvjemOr5DNrOsCi8oNsLSxlYsbqoins2SkgbtIykgKtPqikKtWaboPtgiIqOtp55nNtyxxkQt9priUuLRoh-u1pmg-vf5mg_wK5mgmwk5mhYw1Rkg","nq.1d4.23i.2ss.3ve.4my.58e.5yw.6k6.77m~ABcikgPBdCkgQBeqkgQBhakgQBlKkgPBpqkgPBvCkgQB1ikgQB9CkgeCNCkggCgqkg-DKqkg_D1qkg-Ef6kg-FKKkg_F1KkgLF8qleIGCCpaOGLa5VPGVjLYOGfDWbYGvbefnHJ7hguHpThhIHuzelIH0LWqSIAa_pMIIi0mOISKsjSIeanhaIwKkgKI3CilNI_yVrNJIqEqNJRh3mNJaZvkQJlRqiUJy5oh-KdJmg-LHhmgNLQZngMLYhraNLhR6VNLqCKXMLyKVaYMCagemMcSjg_NGqkgKNM6leINSCpZNNai4VQNlTMYPNvbXcYN_zefmOZrhg-PEDhg_Pu7hgaQArhgLQILelMQQTRsNQZC5xQQjyWwNQsiBqPQ2pzlSRC5riXRSpohoRt5mg-SYRmg_TDJmgiTZ5mgcTqpmgNTx5mgLT4BqZOUAJ6TNUHiLWLUNqVZMUUCbbNUaqgdTUjiifTUrijgcU1ykgiVAykgIVDSkhIVF6hpHVIicvJVMCRyPVR5_uPVYRyoYVkJpiTVupngTV6BmguWYpnfIWeJqbIWjhxWRWu6HXNW3yUaPXB6cdSXOKhf-X4akg_Yjakg-ZNykg-Z4Ckg-aiSkgma8SkgGbASleJbGaqZKbNK1VPbXTIXNbgDUbPbqTbdTb3LffmcQ7hgYcgThgOcojhgFcrjhjMcyzZpMc6bHwMdCKtzIdHibxNdQSFrNdZB2nQdkBtjUdxpph_ecpmg-fG5mgzfppmgLfxJpbPf7R5VVgJaSZNgSSacOgbyfeXgrajfnhGCkg-hwSkgNh5KoaNiB63VSiODMYSiaTZcYiqjffmjEjhg4jqrhgHjvjgjJj1raoLj9DNrUkKq2nWkZqqjWkoqmhKkviimNk4SUrSlEh9oVlSxukbllRohOluxhnMl25TrUmEg8nOmOAykQmZAti-nDQpg_nuQpg-oYgpgPoioqdMoqw0WIov4_SJo1ZQOSo_p0OJpEiCSKpJ6OVJpOyZSLpU6sPNpcrCULpjTPYLpqTXbNpy7demqMzhg_q3zhghrOTigdriDjgNrq7fmNrzrQrSr_66oSsMKtkYscimhns3KkgVtFakgLtM6hlOtWaTqQthKAoNtqB1lNtyxujkuLZng-u1pmg-vf5mg_wK5mgmwkxmhYw1Jkg","o4.1di.23y.2t6.3w0.4ni.58w.5ze.6ke.77s~ABcikgPBdCkgQBeakgQBg6kgQBkSkgPBoakgQBtqkgfB6KkgeCJSkggCcKkg-DF6kg_Dw6kg-EbKkg-FFikg_FwikgYGA6kgJGHCmcOGQi0VPGajHXMGirSaOGsLadlHFbgg-HvzhgMH37cmMIADOrTINC4nTIZ6sjSImSnhaI4CkgJI-KikJJESbpKJLCOrLJSiApKJZZ3mOJi5vjSJvJph-KZhmg-LD5mgMLMBmgMLUJraOLdp7VNLmaLXMLuiWbYL-6gemMYyjg_NDakgWNRKkgKNXSnbNNfi0VRNq7KYMNzDUbNN77adlOVLgg-O_bhg_PqbhgZP7jhgLQDDelNQL7PsNQUi3yQQfSUvNQoCAqPQyRylSQ-hriXRORohoRphmg-ST5mg_S-5mgkTXJmgaTnZmgcT25mgJT7xobNUDB0UMUJyEUNURCRYOUYabbQUgageUUpqjfcU0ykgiVASkgXVHakgKVKqhpHVNKcvIVQSSyPVWKAvNVbp0pNVhptlSVqxohSV05ngbWFpmgjWdRnfLWkxsZLWsJ5VUW5qRZVXH6ddXXXqifnXySkg_YdSkg-ZHqkg-Zx6kg-acSkg2bBKkgJbHSmcIbMqsYIbSC1VVbgLOZMboTXcNbxLceYcBjgfmcbLhgdctLhgKczLflMc6rUsMdCa_xJdISqzJdOSXwMdWaDrOdf51mSdsJsiXd75ohoeXRng-fBhmgxfjBmgNfr5raNf0p5VVgCySZNgLqacQgWige-hAykg_hrykfLhzSpaMh7a3VTiILNZUiVzadYimLffmjADhg_jrDhgNjz7hiJj6LcmOkDrMrNkMa8oNkVSxlQkgSqiUkt6mhIkzakkJk5icpKlASPrMlIaApLlP52mXlfpriIllBnmIlqhfqHlvRVsLl2xGqMl-46nOmIgykSmUwsh-m_Apg_nqApg-oUYpgXokApgLorYtbNo0A7UPo9JWOkpRieNMpY63RHpdbDUIpibMXLppzWbNpyjcdmqMjhg_q3bhghrODigdrhzjhMrqDdnMryDPrTr-64nTsL6sjYscSmhns26kgStDKkgMtLagmOtU6RqSthB8nNtpxzlNtyptjkuLRng-u1hmg-vf5mg_wK5mgmwk5mhYw1Rkg"];var Vi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Gi=it[it.length-1].z,Di=250,On=10800,U1=3600*60;function Ei(e){return e.map(t=>(t.tick*2+ +t.miss).toString(36)).join(".")}function oa(e){if(typeof e!="string"||e.length>52||!/^[a-z0-9.]+$/.test(e))return null;let t=e.split(".");if(t.length!==it.length)return null;let o=0,n=0,a=[];for(let r=0;r<t.length;r++){let i=parseInt(t[r],36),s=Math.floor(i/2),c=!!(i%2),f=it[r].z-(r?it[r-1].z:74);if(!Number.isSafeInteger(i)||i.toString(36)!==t[r]||s-o<Math.floor(f*.88)||s>U1)return null;n+=c?300:0,a.push({tick:s,miss:c,total:s+n}),o=s}return a}function na(e){return[e.x,e.z,xe(Math.PI,e.a)]}function Go(e){return Vi[e&63]}function ea(e,t){let o="",n=0;function a(s){let[c,f,l]=e[s],p=Math.round(f*10),h=Math.round((c-Y(f))*16)+256,d=Math.round(xe(Fe(f),l)*70)+32;return!Number.isFinite(p+h+d)||p<0||p>=32768||h<0||h>=512||d<0||d>=64||s-n>63?!1:(o+=Go(s-n)+Go(p>>9)+Go(p>>3)+Go(p<<3|h>>6)+Go(h)+Go(d),n=s,o.length<=6*Di)}let r=e.length-1;if(!a(0))return"";let i=[r];for(;i.length;){let s=i.pop(),c=s-n,f=t,l=-1,[p,h,d]=e[n],[x,u,b]=e[s];if(c>63){let m=Math.ceil(c/63);l=n+Math.round(c*Math.floor(m/2)/m)}else for(let m=n+1;m<s;m++){let g=(m-n)/c,[y,v,M]=e[m],T=Math.max(Math.abs(y-p-g*(x-p))/.1,Math.abs(v-h-g*(u-h))/.34,Math.abs(M-d-g*(b-d))/.024);T>f&&(f=T,l=m)}if(l>=0)i.push(s,l);else if(!a(s))return""}return o}function Ui(e){return!e||e.length<2||e.length>On+1?"":ea(e,1)||ea(e,1.6)||ea(e,2.2)}function ta(e,t){return(t.z-e.z)/(t.t-e.t)}function aa(e,t){if(!t||typeof e!="string"||e.length>Di*6||e.length<12||e.length%6||!/^[\w-]+$/.test(e))return null;let o=[],n=0,a,r=i=>Vi.indexOf(e[i]);for(let i=0;i<e.length;i+=6){let s=r(i),c=((r(i+1)<<9)+(r(i+2)<<3)+(r(i+3)>>3))/10,f=(((r(i+3)&7)<<6)+r(i+4)-256)/16,l=Y(c)+f,p=Fe(c)+(r(i+5)-32)/70;if(n+=s,a){if(!s||n>On||c<50||c>Gi+1.5||c<a.z||f>-.3||Math.hypot(l-a.x,c-a.z)>s*1.14+.16)return null}else if(s||c!==74||Math.abs(f+5.75)>.1)return null;a={x:l,z:c,a:p,t:n,v:0},o.push(a)}if(n!==t.at(-1).tick||Math.abs(a.z-Gi)>1.2)return null;for(let i=1;i<o.length-1;i++){let s=ta(o[i-1],o[i]),c=ta(o[i],o[i+1]);s>0&&c>0&&(o[i].v=2*s*c/(s+c))}a.v=ta(o.at(-2),a);for(let[i,s]of t.entries()){let c=ra(o,s.tick);if(!c||Math.abs(c.z-it[i].z)>3.5)return null}return o}function Hi(e,t,o,n,a,r){let i=t-e,s=((1-a)*(o-i)+a*(i-n))*a*(1-a);return e+i*a+Math.max(-r,Math.min(r,s))}function ra(e,t){if(!e||!Number.isFinite(t)||t<0||t>e.at(-1).t)return null;let o=0,n=e.length-1;for(;n-o>1;){let l=o+n>>1;e[l].t>t?n=l:o=l}let a=e[o],r=e[n],i=r.t-a.t,s=(t-a.t)/i,c=Hi(a.z,r.z,a.v*i,r.v*i,s,.19);return{x:Hi(a.x,r.x,-Math.tan(a.a)*a.v*i,-Math.tan(r.a)*r.v*i,s,.064),z:c,a:Math.PI+a.a+(r.a-a.a)*s}}var Fi=e=>"nightline-pace-1-"+e,vt=e=>(e/60).toFixed(2);function ia(e,t,o,n){if(!o)return"";let a=new URL(e),r=t.vehicleId,i=new URLSearchParams({mission:"pace",ride:xa[r],paint:t.paint[r]});return t.lighting===2&&t.precip===3&&i.set("weather","shower"),t.lighting===1&&t.precip===1&&i.set("weather","sunset"),n&&i.set("lite","1"),a.search=i.toString(),a.hash="lap="+o,a.href}function _n(e,t="friend"){if(typeof e!="string"||e.length>1560)return null;let[o,n,a]=e.split("~"),r=oa(o);if(!r||a!==void 0)return null;let i=n?aa(n,r):null;return{key:i?e:o,kind:t,splits:r,frames:i,total:r.at(-1).total}}function sa(e,t){try{return _n(t.getItem(Fi(e)),"best")}catch{return null}}function ca(e){return/^#lap=[\w.~-]+$/.test(e)&&e.length<=1565?_n(e.slice(5)):null}function Qi(e,t,o,n){if(!t)throw Error("Missing pace line");e.startTrial(!1);let a=e.vehicleId,r=[],i=[na(e)],s=o||t,c=sa(a,n);return e.pace={car:a,rival:s,prior:c,splits:r,line:t,delta:null,lastTick:0,hide:!1,label:s.kind==="friend"?"친구":s.kind==="best"?"나":"별",toggle(l){this.rival.frames?(this.hide=!this.hide,l.notify(this.hide?"기록차 꺼짐":"기록차 켜짐 · 충돌 없음")):l.notify("목표 "+vt(this.rival.total)+"초")},words(l){let p=this.delta,h=s.kind==="best"?"내 기록":this.label+"의 기록",d=(l.time+l.penalties).toFixed(1)+"초";return[l.gate+1+" / 10　·　삼성역",p===null?h+" "+vt(s.total)+"초":p===0?"같은 기록":vt(Math.abs(p))+"초 "+(p<0?"앞섬":"뒤짐"),l.moving?"합계 "+d+"　벌점 +"+l.penalties:"출발하면 측정  ·  누락 +5초"]},sample(l){!i||!l.moving||(i.length>On||l.mission.recoveryCount||l.vehicleId!==a?i=null:i.push(na(l)))},stamp(l,p){let h=Math.round(l.time*60),d=h+l.penalties*60,x=r.length;r.push({tick:h,miss:p,total:d}),this.delta=d-s.splits[x].total,this.lastTick=h},finish(l){let p=Ei(r),h=oa(p),d=r.at(-1).total,x=l.vehicleId===a&&!l.mission.recoveryCount;if(this.won=d<s.total,this.record=x&&(!c||d<c.total),this.booked=!1,this.saved=!1,this.key="",h&&l.vehicleId===a){let u=Ui(i),b=aa(u,h);if(this.key=p+(b?"~"+u:""),this.hasTrail=!!b,this.record)try{n.setItem(Fi(a),this.key),this.saved=!0}catch{}}i=null,x&&d<t.total&&l.hits===it.length&&!l.mission.collisions&&(this.booked=!0,l.reward(24,!0))}}}var Ki={getItem(e){return localStorage.getItem(e)},setItem(e,t){localStorage.setItem(e,t)}};function F1(e,t="line",o=""){let n=_n(Ni[e.vehicleId],"line"),a=t==="again"&&e.pace?.car===e.vehicleId?e.pace.rival:t==="best"?sa(e.vehicleId,Ki):t==="link"?ca(o):null;return Qi(e,n,a,Ki)}function Q1(e,t,o){let n=e.cabin,a=[];n.updateWorldMatrix(!0,!0);let r=new Xe().copy(n.matrixWorld).invert(),i=(l,p)=>{let h=new Te;for(let d of["position","normal"])h.setAttribute(d,l.attributes[d]);l.index&&h.setIndex(l.index),a.push({geometry:h,matrix:p})};n.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.normal||l.isSkinnedMesh||l.isInstancedMesh)return;let p=l.material;p!==e.paint&&!(p.transparent&&p.opacity>.12&&!p.map&&!p.isMeshBasicMaterial)||i(l.geometry,new Xe().multiplyMatrices(r,l.matrixWorld))});let s=Fo[t];for(let l of[s.front,s.back]){let{radius:p,width:h}=Aa(s,l),d=l>0?s.rearTrack:s.frontTrack,x=new De(p,p,h,28).rotateZ(Math.PI/2);for(let u of[-1,1])i(x,new Xe().makeTranslation(u*d,p,l))}let c=ja(a),f=new F(c,o);return f.name="Eastbound recording",f.renderOrder=7,f}function K1(){return new me({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`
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
    }`})}function la(e,t){let o=document.createElement("canvas");o.width=e,o.height=t;let n=new mo(o);return n.colorSpace=Nt,{ctx:o.getContext("2d"),texture:n}}function fa(e,t,o,n,a,r,i,s=!1){let c=new F(new X(o,n),new O({map:t,depthWrite:!1,transparent:!0,side:$}));return c.position.set(a,r,i),c.rotation.y=Math.PI,s&&(c.rotation.x=-Math.PI/2),e.add(c),c}function O1(){let e=new Q;e.name="219 · timed gate";let{ctx:t,texture:o}=la(768,144),n=fa(e,o,7.96,1.49,0,5.1,0),a=la(512,256),r=a.ctx,i=r.createLinearGradient(0,0,0,256);i.addColorStop(0,"#c7ff58a8"),i.addColorStop(.56,"#bfff671e"),i.addColorStop(1,"#bfff6700"),r.fillStyle=i,r.fillRect(0,0,512,256),r.fillStyle="#edffae",r.fillRect(0,2,512,8),r.fillRect(0,16,512,3);for(let h=0;h<3;h++)r.strokeStyle="rgba(222,255,157,"+(1-h*.28)+")",r.lineWidth=8,r.beginPath(),r.moveTo(160,80+h*70),r.lineTo(256,38+h*70),r.lineTo(352,80+h*70),r.stroke();fa(e,a.texture,7.18,5.2,0,.039,-2.58,!0);let s=la(128,512),c=s.ctx,f=c.createLinearGradient(0,0,128,0);for(let[h,d]of[[0,0],[.25,.17],[.4,.54],[.5,.98],[.6,.54],[.75,.17],[1,0]])f.addColorStop(h,"rgba(192,255,75,"+d+")");c.fillStyle=f,c.fillRect(0,0,128,512);for(let h of[-1,1])fa(e,s.texture,1.16,5,h*3.6,2.5,-.012);let l=-1;function p(h){if(h===l)return;l=h;let d=h===it.length-1;t.clearRect(0,0,768,144),t.fillStyle=d?"#ffdb55":"#d5ff57",t.beginPath(),t.roundRect(4,9,760,128,38),t.fill(),t.fillStyle="#12182a",t.beginPath(),t.roundRect(12,17,744,112,32),t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=d?"#ffdb55":"#d5ff57",t.font="900 italic 91px Arial",t.fillText(d?"FINISH":"0"+(h+1),384,79);for(let x of[-1,1]){if(t.save(),t.translate(384,0),t.scale(x,1),d)for(let u=0;u<5;u++)for(let b=0;b<4;b++)(u+b)%2===0&&t.fillRect(205+u*25,23+b*25,25,25);else{t.beginPath(),t.roundRect(128,68,107,9,4),t.fill();for(let u of[258,303])t.beginPath(),t.moveTo(u,28),t.lineTo(u+26,28),t.lineTo(u+1,73),t.lineTo(u+26,118),t.lineTo(u,118),t.lineTo(u-25,73),t.fill()}t.restore()}n.material.map.needsUpdate=!0}return{gate:e,reset:p}}function _1(e,t){let o=K1(),n=[],{gate:a,reset:r}=O1();t.add(a);let i;return function(c,f,l,p){i&&(i.visible=!1);let h=c.stage===5&&c.pace;if(a.visible=!!h,!h||(r(c.gate),h.hide))return;let d=h.rival.frames,x=ra(d,l);if(!x)return;let u=Math.hypot(x.x-c.x,x.z-c.z);u<2.6||u>132||x.z<c.z-22||(i=n[c.vehicleId],i||(i=n[c.vehicleId]=Q1(f,c.vehicleId,o),e.add(i)),i.visible=!0,o.uniforms.fade.value=P((u-2.6)/4,0,1)*P((132-u)/33,0,1)*(p?.78:1),i.position.set(x.x,.028,x.z),i.rotation.y=-x.a)}}var Oi=`#paceStrip {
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
`;var co=e=>document.getElementById(e),Ho=(e,t)=>{e.textContent!==t&&(e.textContent=t)},ln,ft,Zi,qt,Yi,Xi,Zn=0;function Ji(){if(ft)return;let e=document.createElement("style");e.textContent=Oi,document.head.append(e),ft=document.createElement("div"),ft.id="paceStrip",ft.setAttribute("aria-hidden","true"),Zi=Array.from({length:10},()=>ft.appendChild(document.createElement("i"))),co("mission").append(ft),qt=re(co("hud"),"aside"),qt.id="paceIntro",qt.setAttribute("role","status");let t=re(qt,"span","portrait");t.dataset.face="1";let o=re(qt,"div");Yi=re(o,"b"),Xi=re(o,"p")}function Y1(e){if(!e.pace&&!ft)return;let t=e.stage===5&&e.pace;if(t&&!ft&&Ji(),!!ft){if(!t){ln&&(ln=null,ft.hidden=qt.hidden=!0,document.body.classList.remove("pacing"));return}if(qt.hidden!==e.moving&&(qt.hidden=e.moving),!(t===ln&&Zn===e.gate)){if(ft.hidden=!1,document.body.classList.add("pacing"),t!==ln){let o=t.rival.kind==="line",n=t.rival.kind==="friend";qt.querySelector("span").hidden=!o,Ho(Yi,o?"한별　·　야간 연습":n?"친구의 도전":"내 최고 기록에 도전"),Ho(Xi,o?"언니, 파란 차가 내 기록이야. 삼성역에서 만나!":t.rival.frames?"파란 차와 함께 연두색 문 열 개를 지나세요.":"게이트마다 두 기록의 차이를 알려 드려요.")}ln=t,Zn=e.gate,Zi.forEach((o,n)=>o.className=n>Zn?"":n===Zn?"pending":t.splits[n].miss?"miss":"ok")}}}function re(e,t,o,n){let a=document.createElement(t);return n!==void 0&&(a.textContent=n),o&&(a.className=o),e.append(a),a}function pa(e,t,o,n){let a=re(e,"button",null,o);return a.id=t,a.type="button",a.onclick=n,a}var _i=e=>e===0?"동점":vt(Math.abs(e))+"초 "+(e<0?"앞섬":"뒤짐");function X1(e,t,{begin:o,copy:n,cancelCopy:a,address:r,lite:i}){let s=e.pace,c=co("panel"),f=!!(s&&e.trialResult&&t==="end");if(c.classList.toggle("paceEnd",f),!s||(t==="pause"&&e.stage===5&&Ho(co("story"),"역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. "+(s.rival.frames?"파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. ":"친구가 보낸 구간 시간을 기준으로 비교합니다. ")+"차를 교체하면 새 기록을 시작합니다."),!f))return;co("shareGame").hidden=!0,Ji();let l=s.rival,p=s.splits.at(-1).total,h=l.kind==="best"?"내 최고 기록":s.label+"의 기록",d=s.record&&s.saved;Ho(c.querySelector("h2"),d&&s.prior?"최고 기록 경신":"삼성역 도착");let x=p===l.total?"같은 시간에 도착했어요":p<l.total?"조금 빠른 걸? 다음엔 운전도 부탁할게.":e.hits<10?"문을 놓치지 마. 하나에 오 초야!":e.mission.collisions?"부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.":e.mission.boosts?"한 번 더 달릴까? 가로등 켜지는 길을 따라와.":"길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!";Ho(co("story"),l.kind==="line"?"한별　“"+x+"”":h+"과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.");let u=co("outcome"),b=u.querySelector(".reward");u.replaceChildren();let m=re(u,"section","paceCard"),g=re(m,"div","raceHead"),y=re(g,"div");re(y,"span","",e.vehicle.name+"　·　"+e.hits+" / 10 성공"),re(y,"b","",vt(p)+"초");let v=re(g,"div");re(v,"span","",h+"  "+vt(l.total)+"초"),re(v,"b",p<=l.total?"ahead":"behind",_i(p-l.total));let M=re(m,"div","paceGates");M.setAttribute("role","group"),M.setAttribute("aria-label","구간별 기록");let T=re(m,"div","paceDetail"),z=A=>{let k=s.splits[A],S=k.total-l.splits[A].total;Ho(T,A+1+"번 "+(k.miss?"누락 +5초":"통과")+"　"+vt(k.total)+"초　·　"+_i(S));for(let[I,R]of[...M.children].entries())R.setAttribute("aria-pressed",String(I===A))};for(let[A,k]of s.splits.entries()){let S=re(M,"button",k.miss?"failed":k.total<=l.splits[A].total?"early":"late",A+1);S.setAttribute("aria-label",A+1+"번 "+(k.miss?"게이트 누락":"게이트 통과")),S.onclick=()=>z(A)}if(z(9),re(m,"p","paceTotal","주행 "+vt(p-e.penalties*60)+"초 + 벌점 "+e.penalties+"초　·　충돌 "+e.mission.collisions+"회"),b)u.append(b);else if(!s.booked){let A=e.mission.collisions?"충돌 없이 완주하기":e.mission.recoveryCount?"도로 복귀 없이 완주하기":e.hits<10?"빠진 게이트 채우기":vt(s.line.total)+"초 안에 들어오기";re(u,"p","paceTip","빛보다 한 발　·　"+A)}let C=re(u,"div","paceActions"),L=re(C,"div","paceAgain");if(pa(L,"paceRetry","다시 달리기",()=>o("again")),(d||s.prior)&&pa(L,"paceBest","내 기록과 대결",()=>o("best")),s.key){let A=ia(r,e,s.key,i),k=ia(r,e,s.key.split("~",1)[0],i),S=A,I=pa(C,"paceShare","도전 링크 복사",()=>n(S,I));if(I.setAttribute("aria-live","polite"),s.hasTrail){let R=re(C,"label","shareTrace"),G=re(R,"input");G.type="checkbox",G.id="shareTrace",G.checked=!0,re(R,"span",null,"게임 속 주행 경로 포함");let K=re(C,"p","paceNote","차와 구간 시간도 함께 보내요.");G.onchange=()=>{a(),S=G.checked?A:k,I.textContent=G.checked?"도전 링크 복사":"짧은 링크 복사",K.textContent=G.checked?"차와 구간 시간도 함께 보내요.":"차와 구간 시간만 보내요."}}else re(C,"p","paceNote","차와 구간 시간만 공유해요.")}s.record&&!s.saved&&re(u,"p","paceNote","기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.")}export{f1 as alleyDecor,Xs as callCamera,Zs as callHUD,Ss as castView,Us as createGarage,ms as driver,s1 as echoScene,Hn as equipWheel,h1 as hallMap,us as hasIsol,es as lineMotion,F1 as openPace,I1 as openSummer,Y1 as paceHud,X1 as pacePanel,_1 as paceScene,t1 as paperCamera,e1 as paperScene,Ys as poseLastCall,ca as readChallenge,xs as runner,A1 as steelScene,Wi as stories,N1 as summerHUD,V1 as summerPanel,B1 as summerScene};
