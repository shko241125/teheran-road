import{A as Qa,C as pe,D as Wa,E as l0,F as Yo,G as p0,I as Za,J as Ja,N as _a,a as ua,c as za,d as qo,e as Ca,g as Te,h as Jt,i as Ao,j as Ln,k as xt,l as Pa,m as La,n as ye,p as Ye,q as Ka,z as Va}from"./chunk-72XITQSH.js";import{a as ga,e as Ba}from"./chunk-WSZRKVGU.js";import{A as Io,B as ja,C as c0,K as Ra,b as n0,c as tt,d as Ae,m as pt,o as i0,p as Sa}from"./chunk-W4Z2I77D.js";import{N as qn,O as Fe,P as nt,i as wo,j as To,x as a0}from"./chunk-YVPOBL6S.js";import"./chunk-ON4J6G5P.js";import{j as le,n as X,o as Ue,u as be}from"./chunk-6UEY6LYE.js";import{a as Oa,b as Ga,c as $i,d as f0,e as d0}from"./chunk-JTPQJNBW.js";import{e as Ia,f as qa,g as Na,h as xe,i as Aa,j as Xe,k as Q,l as re,m as je,o as In,p as Ee}from"./chunk-DVDB4UDZ.js";import{$ as Ma,A as vn,Aa as Cn,B as _e,Ba as Lo,C as ka,Fa as r0,H as et,Ha as No,Ia as Pn,K as Mn,M as va,O as te,P as Mo,Pa as s0,R as He,Ra as ke,S as E,Sa as jo,U as wn,W as H,Y as Tn,a as $e,b as ba,ba as me,c as _,ca as Sn,da as ze,e as gn,ea as Z,f as ya,fa as De,g as ko,ga as lt,ha as wa,j as Uo,ja as ge,k as bn,ka as Ot,l as yn,la as zn,ma as Gt,oa as So,pa as ot,qa as zo,ra as Oe,s as ct,sa as Ct,t as kn,ta as Pt,u as Wt,ua as Co,v as F,va as Lt,wa as It,xa as Zt,y as vo,ya as Ta,za as Po}from"./chunk-3KS4V75I.js";import{a as Fi,c as Do,e as ma,f as Qt,g as o0,h as xa,j as O,k as P}from"./chunk-Q3MAUXMX.js";var h0=(e,t)=>1-Math.exp(-e*t),es={air:!1,height:0,launch:0,land:0,s:0,tuck:0,lead:1};function Ha(){let e=0,t,o=0,n=0,a=0,r=0,i=0;return(s,c,l,p=0)=>{let f=l?.jump||es,u=l?.dodge,d=u?.side||0,m=u?.load||0,x=u?.reach||0,b=u?.plant||0,h=u?.trail||0,g=l?.heading,k=t===void 0?0:be(t,g??0);t=g;let v=l?.reset||Math.abs(k)>.81,S=P(Math.abs(c)/2.16,0,1),T=P((Math.abs(c)-1.71)/4.64,0,1),C=v?0:P(k/Math.max(1e-5,s*2.65),-1,1),q=P((c-e)/Math.max(s*18,.001),-1,1),L=Math.abs(c)<Math.abs(e)?Math.abs(q):0;v&&(n=0,a=0,o=0,i=0),e=c,o+=((v?0:q)-o)*h0(s,17.82),n+=(C-n)*h0(s,9.32),a+=(C-a)*h0(s,19.46),i=Math.max(i*Math.exp(-s*7.72),L);let w=Math.abs(n)*(1-S);r+=s*(Math.min(Math.abs(C)+.29,1.17)*1.378),r-=Math.floor(r);let z=(1-p)*(1-f.tuck),I=(.038*i+.025*Math.abs(o)+.019*Math.abs(n)*T+.034*w)*z;return{dodge:u,shift:d*(.052*x-.058*m+.026*h),sink:I+.141*m+.147*x+.166*b+.061*h+.124*f.launch+.194*f.land,pitch:(-.169*o+.024*i)*z-.183*f.launch-.254*f.land-.18*f.tuck-.193*m-.249*x-.189*b,headTurn:-.276*a*z-d*(.371*m+.243*x-.099*b),twist:-.163*n*z+.241*f.tuck*f.lead+d*(.283*m-.412*x+.213*b),roll:-n*(.058+.064*S+.182*T)*z+d*(.092*m-.367*x+.174*b),look:a*z+d*(m+.46*x-.17*b),pivot:w,transfer:r,bank:n*z,spring:.197*f.launch+.71*f.tuck+.292*f.land+.67*x+.42*b,jump:f}}}function Da(e,t,o){let{jump:n,pivot:a,transfer:r,bank:i}=e,s=(r+(t===1?.5:0))%1,c=a*Math.pow(Math.max(0,Math.sin(2*Math.PI*s)),1.64),l=t===n.lead,p=n.tuck**1.14,f=n.launch,u=n.land,d=P(f+u+p*1.45,0,1),m=o*(1-d)+(l?-.244:.186)*p+t*(.061*f-.056*u)+t*i*a*Math.sin(s*2*Math.PI)*.066,x=(l?.362:.226)*p+c*.089,b=-(l?.23:.809)*p-c*.103;return{z:m,y:x,toe:b,settle:d,contact:!n.air&&c<.001,turn:i*a*(s-.5)*.37}}var Xo=e=>e*e*(3-2*e),Ge=.416,Re=.395;function Ua(e){return .4-.04*P(e-2.5,0,1)-.03*P(e-3.5,0,1)-.087*P((e-4.5)/1.85,0,1)}function Ya(e){let t=P((e-2.36)/3.99,0,1),o=Xo(P((e-2.35)/.15,0,1)),n=(1.427+t*1.693+.173*o*(1-t))*P(.48+e*.321,.48,1),a=(1-o)*.515+o*Ua(e);return{sprint:t,stride:n,contact:a,run:o,speed:e}}function Xa(e,t,o){let n=e*2-Math.floor(e*2),a=.85+.077*Math.sin(n*Math.PI)**2,r=2.36+3.99*t,i=Xo(P((r-2.36)/.14,0,1)),s=Ua(r),c=.847-.057*t,p=(.868-.036*P((r-2.5)/2,0,1)+.005*P((r-4.5)/1.85,0,1)-c)/(1-Math.cos(s*Math.PI*2)),f=c+p*(1-Math.cos((n-s)*Math.PI*2));return .935+o*((1-i)*a+i*f-.935-.017*i*(1-i))}function Ea(e,t,o,n,a,r=0,i=0,s=null){let{stride:c,contact:l,sprint:p}=e,f=(t+(o===1?0:.5))%1,u=c*l*.5,d,m=0,x=0;if(f<l)d=(f/l-.5)*l*c;else{let z=(f-l)/(1-l),I=Math.sin(z*Math.PI),R=Math.min(1.87,(1-l)*c);d=u*(1-2*Xo(z))+R*(2*z-1)*z*(z-1);let B=Math.sin(Math.pow(z,.731)*Math.PI);if(m=.102*I+.282*p*B**1.343,e.run>0){let J=P((e.speed-2.5)*.5,0,1),K=.692-.022*J-.019*P((e.speed-4.5)/1.85,0,1),V=f<K?(f-l)/(K-l):(1-f)/(1-K),W=Math.sin(Math.PI*.5*V)**2,ae=.17+((92+27*J+12*P((e.speed-4.5)/1.85,0,1))*Math.PI/180-.17)*W,ve=Ge*Ge+Re*Re+2*Ge*Re*Math.cos(ae),Be=.173-.025*J,ie=Math.sin(Math.PI*z);d+=e.run*(Be-d)*W*(.87-.75*Xo(P((f-K)/.236,0,1)));let de=a-.13-Math.sqrt(Math.max(.018,ve-d*d)),at=Xo(P(Math.min(f-l,1-f)/.125,0,1));m+=(Math.max(.086*ie,de)-m)*e.run*at}x=Math.max(-.438*I-.605*p*B+.201*Math.sin((z-.561)*Math.PI*2)*I,-m*4.24)}d=((d-i*.086)*n+.296*i*o+.081*o*Math.sin(r))/Math.cos(r),x*=n;let b=n*m,h=0,g=0,y=!0;if(s){let z=Da(s,o,d);d=z.z,b=b*(1-z.settle)+z.y,h=z.toe,g=z.turn,y=z.contact,x=x*(1-z.settle)+h}let k=s?.dodge,v=0;if(s?.ready&&(v+=o*.051*s.ready-.027*s.rest,d+=o*.104*s.ready),k){let z=o===k.side,I=P(k.load+k.reach+k.trail+k.plant,0,1);v=o*(z?.031*k.load+.295*k.reach+.16*k.plant:.127*k.load+.213*k.reach+.11*k.trail),d=d*(1-.88*I)+(z?-.106:.151)*I,b=b*(1-I)+(z?.142*k.reach:.179*k.trail),x=x*(1-I)-(z?.062*k.reach:.351*k.trail),y=b<.007,g=k.side*(z?.226:.487)*I}let S=Math.sqrt(Math.max(.001,(Ge+Re-.002)**2-d*d)),T=a-.031-.099-b,C=Math.min(S,v?Math.hypot(T,v):T),q=v?Math.atan2(v,T):0,L=Math.acos(P((C*C+d*d-Ge*Ge-Re*Re)/(2*Ge*Re),-1,1)),w=Math.atan2(-d,C)+Math.atan2(Re*Math.sin(L),Ge+Re*Math.cos(L));return{phase:f,support:f<l&&y,turning:g,spread:q,lateral:v,plantar:b,z:d,y:C,pitch:x,thigh:w,knee:-L,ankle:x+L-w,lift:m}}var ts=new et,Fa=new Wt,Eo=new F;function os(e){let t=[];for(let o of e.children){if(!o.isMesh)continue;o.updateMatrix();let n=o.geometry.attributes.position;for(let a=0;a<n.count;a++)Eo.fromBufferAttribute(n,a).applyMatrix4(o.matrix),Eo.y<.046&&t.push(Eo.x,Eo.y,Eo.z)}return new Float32Array(t)}function ns(e,t,o){let{thigh:n,shin:a,foot:r}=o;n.updateMatrix(),a.updateMatrix(),r.updateMatrix();let i=ts.copy(t.matrix).multiply(n.matrix).multiply(a.matrix).multiply(r.matrix).elements,s=o.sole??(o.sole=os(r)),c=e.u+e.across*i[12]+e.back*i[14],l=e.across*i[0]+e.back*i[2],p=e.across*i[4]+e.back*i[6],f=e.across*i[8]+e.back*i[10],u=e.base+.009+i[13],d=2;for(let m=0;m<s.length;m+=3){let x=s[m],b=s[m+1],h=s[m+2],g=c+l*x+p*b+f*h;d=Math.min(d,u+i[1]*x+i[5]*b+i[9]*h-a0(g))}return d}function $a(e,t,o,n,a){let r=Math.sign(-o.back),i=Math.abs(o.back);if(i<.74)return t;let s=a>3.22?2:1,c=2*To*s/i,l=wo[1]-wo[0]-13*To,p=o.u-wo[0]-.5*To+r*.067;for(let d=1;d<3;d++)p-=l*P((o.u-wo[d]+1.86)/1.86,0,1);s===2&&(e.contact=Math.min(e.contact,.224));let f=.5*e.contact+r*p/(2*To*s),u=f-t-Math.round(f-t);return e.stride=c,(t+P(u,-n*2.94,n*2.94)+2)%1}function er(e,t){let o=Math.min(...wo.map(n=>Math.max(n-e.u,0,e.u-n-10*To)));return P(1-1.17*Math.max(0,o-.31),0,1)*(.074+.058*t)}function tr(e,t,o,n,a){e.updateMatrix();let r=0;for(let i of t){let{pose:s,thigh:c}=i,p=.004-ns(n,e,i),f=s.support?0:Math.min(1,s.plantar*12),u=Math.max(p,p*(1-f)+f*.084),d=Math.cos(c.rotation.z),m=Math.sqrt(Math.max(.001,(Ge+Re-.002)**2-s.z**2)),x=s.y-(a.air?Math.max(0,u):u)/d;s.support&&(r=Math.min(r,(m-x)*d)),i.rise=u,i.drop=Math.min(x,s.support?1/0:m)}e.position.y+=r;for(let i of t){let{thigh:s,shin:c,foot:l,pose:p,contact:f}=i,u=P(i.drop+r/Math.cos(s.rotation.z),.01,Ge+Re-.002),d=Math.acos(P((u*u+p.z**2-Ge**2-Re**2)/(2*Ge*Re),-1,1));Fa.copy(s.quaternion).multiply(c.quaternion).multiply(l.quaternion),s.rotation.x=Math.atan2(-p.z,u)+Math.atan2(Re*Math.sin(d),Ge+Re*Math.cos(d)),c.rotation.x=-d,l.quaternion.copy(s.quaternion).multiply(c.quaternion).invert().multiply(Fa),p.y=u,p.thigh=s.rotation.x,p.knee=-d,f.position.y+=i.rise}o.position.y=.032+a0(n.u)-n.base}function as(e,t){let o=new Float32Array(e.length);for(let n=0;n<t.length;n+=3){let a=3*t[n],r=3*t[n+1],i=3*t[n+2],s=e[i]-e[r],c=e[i+1]-e[r+1],l=e[i+2]-e[r+2],p=e[a]-e[r],f=e[a+1]-e[r+1],u=e[a+2]-e[r+2],d=c*u-l*f,m=l*p-s*u,x=s*f-c*p;o[a]+=d,o[a+1]+=m,o[a+2]+=x,o[r]+=d,o[r+1]+=m,o[r+2]+=x,o[i]+=d,o[i+1]+=m,o[i+2]+=x}for(let n=0;n<o.length;n+=3){let a=o[n],r=o[n+1],i=o[n+2],s=1/(Math.sqrt(a*a+r*r+i*i)||1);o[n]=a*s,o[n+1]=r*s,o[n+2]=i*s}return o}function or(e){e.setAttribute("normal",new Tn(as(e.attributes.position.array,e.index.array),3))}var{sin:rs,cos:is,PI:u0}=Math,gt=(e,t)=>Math.sign(e)*Math.abs(e)**t,nr=e=>Math.max(0,Math.min(1,e)),$o=e=>{let t=nr(e);return t*t*(3-2*t)};function to(e,t){let o=e.length-1,n=0;for(;n<o-1&&t>e[n+1][0];)n++;let a=e[n],r=e[n+1],i=e[Math.max(0,n-1)],s=e[Math.min(o,n+2)],c=r[0]-a[0],l=nr((t-a[0])/c),p=l*l*(3-2*l),f=[];for(let u=1;u<a.length;u++){let d=(r[u]-i[u])/(r[0]-i[0]),m=(s[u]-a[u])/(s[0]-a[0]);f.push(a[u]+(r[u]-a[u])*p+c*l*(1-l)*((1-l)*d-l*m))}return f}var m0=new Map;function ss(e){return m0.has(e)||m0.set(e,new He(e)),m0.get(e)}var Fo;function Nn(){return Fo||(Fo=new De({vertexColors:!0,shininess:22,specular:2368298,side:te}),Fo.onBeforeCompile=e=>{e.vertexShader=`varying vec3 loom;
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
     `)},Fo)}function qt(e=1){let t=[],o=[],n=[],a=[],r=[];function i(p,f){let[u,d,m,x=1]=p;t.push(u*e*.001,d*.001,m*.001);let b=ss(f);o.push(b.r*x,b.g*x,b.b*x)}function s(p,f,u,d,{flip:m=!1,loop:x=!1}={}){let b=m!==e<0;r.push({vertex:t.length/3,offset:n.length,n:p,m:f,reverse:b});for(let h=0;h<=f;h++){let g=h/f,y=t.length/3;for(let k=0;k<=p;k++){let v=k/p,S=u(v,g,k,h),T=t.length/3;if(i(S,typeof d=="function"?d(v,g,S):d),k&&h){let C=T-p-2,q=C+1,L=T-1;b?n.push(C,L,T,T,q,C):n.push(C,q,T,T,L,C)}}x&&a.push([y,y+p])}}function c(p,f,u,d=16,m=5,x=1){let b=new ka(p.map(y=>new F(...y))),h=b.computeFrenetFrames(d,!1),g=b.getSpacedPoints(d);s(m,d,(y,k,v,S)=>{let T=g[S],C=h.normals[S],q=h.binormals[S],L=typeof f=="function"?f(k):f,w=L*is(2*u0*y),z=L*rs(2*u0*y)*x;return[T.x+w*C.x+z*q.x,T.y+w*C.y+z*q.y,T.z+w*C.z+z*q.z,.92+.08*Math.cos(2*u0*y)]},u,{loop:!0})}function l(){let p=new ze;p.setAttribute("position",new me(t,3)),p.setAttribute("color",new me(o,3)),p.sheets=r,p.setIndex(n),or(p);let f=p.attributes.normal,u=new F,d=new F;for(let[m,x]of a)u.fromBufferAttribute(f,m).add(d.fromBufferAttribute(f,x)).normalize(),f.setXYZ(m,u.x,u.y,u.z),f.setXYZ(x,u.x,u.y,u.z);return p}return{grid:s,cord:c,finish:l,get count(){return t.length/3}}}function ar(e){let t=$o((e-2.87)/1.68),o=$o((e-3.16)/.65),n=$o((e-5.2)/1.56),a=$o((e-.04)/1.24)*(1-n);return{ease:t,end:n,active:a,pitch:-.104+.167*t-.055*Math.sin(3.32*e)*o-.132*n,yaw:.205-.283*t+.222*n,lean:-.045-.072*a+.041*o}}var cs=new F(0,-1,0),oo=new F,no=new F,An=new F,x0=new F,en=new F,tn=new F,jn=new F,ls=new et,g0=new Wt,b0=new Wt,ps=new Wt().setFromEuler(new Mn(-2.49,.37,.02));function rr({shoulder:e,elbow:t,hand:o},n,a,r=1){let i=4*r*(1-r);oo.set((a?.1245:.098)+.05625,(a?.003:-.018)-.10235,(a?-.005:-.002)-.09312),oo.applyQuaternion(n.quaternion).add(n.position),oo.lerp(no.set(.183,-.094,-.094),1-r),oo.x+=(.022+.096*r*r)*i,oo.z-=.131*i,b0.copy(n.quaternion).multiply(ps);let s=t.position.length(),c=o.position.length();no.subVectors(oo,e.position);let l=Math.min(s+c-.001,Math.max(Math.abs(s-c)+.001,no.length()));no.normalize();let p=(s*s-c*c+l*l)/(2*l);An.set(.196,-1,.396-1.111*r),An.addScaledVector(no,-An.dot(no)).normalize(),x0.copy(e.position).addScaledVector(no,p).addScaledVector(An,Math.sqrt(Math.max(0,s*s-p*p))),e.quaternion.setFromUnitVectors(cs,tn.subVectors(x0,e.position).normalize()),en.set(1,0,0).applyQuaternion(b0),en.lerp(jn.set(1,0,0),1-r),tn.subVectors(x0,oo).normalize(),jn.crossVectors(en,tn).normalize(),en.crossVectors(tn,jn),g0.setFromRotationMatrix(ls.makeBasis(en,tn,jn)),t.quaternion.copy(e.quaternion).invert().multiply(g0),o.quaternion.identity().slerp(g0.invert().multiply(b0),r**6),o.userData.grip(.236+.222*r,.21+.203*r,.097*r)}var Ro=e=>Math.max(0,Math.min(1,e)),fs=e=>{let t=Ro(e);return t*t*(3-2*t)},on=(e,t,o,n)=>e+(t-e)*(1-Math.exp(-o*n));function ir(){let e={attention:0,vertical:0,brow:0,exhale:0,heat:0};return(t,o,n,a)=>{if(!t)return e;let r=Ro((Math.abs(o)-2.35)*.25),i=a?.load||0,s=a?.reach||0,c=a?.plant||0,l=Ro(n.launch+(n.air?1:0)+.8*n.land+i+s+.79*c),p=Ro(.78*n.launch+.44*n.tuck+.78*n.land+.74*i+.36*s+.42*c),f=fs((n.s-.24)/.43),u=-2.76*n.launch+(n.air?-2.42+7.42*f:0)+3.56*n.land-.91*i+.86*s+3.94*c,d=Math.max(.42*r,l),m=Ro(.28*r+p),x=Ro(.13*n.launch+.59*n.land+.18*s+.41*c),b=Math.max(r,.76*l);return e.attention=on(e.attention,d,d>e.attention?39:9,t),e.vertical=on(e.vertical,u,l>.2?29:12,t),e.brow=on(e.brow,m,m>e.brow?24:8.5,t),e.exhale=on(e.exhale,x,x>e.exhale?20:7.3,t),e.heat=on(e.heat,b,b>e.heat?1.64:.48,t),e}}function bt(e,t=0,o=0,n=0){let a=new _;return e.add(a),a.position.set(t,o,n),a}function ds(e,t,o){let n=bt(e,.171*o,.466,.005),a=bt(n,0,-.263),r=bt(a,0,-.227);r.userData.grip=p=>{r.userData.curl=p};let i=bt(t,.081*o,-.031),s=bt(i,0,-.416),c=bt(s,0,-.395),l=new Float32Array([-.038,-.098,-.176,.038,-.098,-.176,-.039,-.098,.045,.039,-.098,.045]);return{s:o,thigh:i,shin:s,foot:c,shoulder:n,elbow:a,hand:r,sole:l}}var y0=!1,hs=()=>y0;function us(e,t,o,n){let a=bt(e,...t.toArray());a.name="driver close";let r,i,s=0,c=2500,l=()=>{i=import("./field-unit-FPWKNLUC.js").then(p=>p.drivingIsol(a,o,n)).then(p=>{r=p,y0=!0}).catch(p=>{console.warn("Isol driver",p),s=performance.now()+c,c=Math.min(3e4,c*2),i=null})};return l(),{torso:a,get ready(){return!!r},update(p,f,u,d,m){r?r(p,f,u,d,m):!i&&performance.now()>=s&&l()}}}function ms(e=!1,t=!1){let o=new _,n=bt(o,0,.935),a=bt(n),r=bt(a,0,.644,-.014),i=[-1,1].map(w=>ds(a,n,w)),s=ke(96,96,w=>{let z=w.createRadialGradient(48,48,6,48,48,48);z.addColorStop(0,"#030511c0"),z.addColorStop(1,"#03041100"),w.fillStyle=z,w.fillRect(0,0,96,96)}),c=new H({map:s,depthWrite:!1,transparent:!0}),l=new Wt,p=new Mn(0,0,0,"YXZ"),f=xe(o,new E(1.04,1.05),c,0,.035,0);f.rotation.x=-Math.PI/2;for(let w of i)w.contact=xe(o,new E(.285,.456),c,0,.034,0),w.contact.rotation.x=-Math.PI/2;let u=Ha(),d=ir(),m,x,b,h,g="loading";function y(){g="loading",import("./field-unit-FPWKNLUC.js").then(w=>w.fieldUnit(o,n,a,r,i,e,t)).then(w=>{x=w,y0=!0,x.dress(h),g="ready"}).catch(w=>{g="fallback",console.warn("한이솔 모델을 불러오지 못했습니다",w)})}y();let k=0,v=0,S=0,T=0,C=0,q=0,L=0;return{root:o,classic:t,outfit(w){w!==h&&(h=w,x?.dress(h))},retry(){g==="fallback"?y():x?.unit.userData.fit==="fallback"&&x.dress(h,!0)},get model(){return x?.unit},get uniform(){return g==="ready"?x.unit.userData.fit:g},street(){b?.listen&&x.pose(b)},gesture(){b&&(b.listen=1)},listen:(w,z)=>rr(i[1],r,w,z),climb:e,head:r,body:a,hips:n,sides:i,get stride(){return{cycle:k,speed:C,motion:S,air:!!m?.jump.air,bank:m?.bank,dodge:m?.dodge,pivot:m?.pivot,land:m?.jump.land}},update(w,z,I=0,R=!0,B=0,J=0,K=0,Y=0,V=null){a.position.set(0,0,0),q+=(P(B,-1,1)-q)*(1-Math.exp(-w*7.84));let W=V?.lab,G=W?.scan!=null&&x?x.scan(W.scan):null;W&&(W.mood!=null&&(q=W.mood),L=G?P(G.y*.67,-.94,.94):W.gaze);let ae=V?.fixation;ae?L=-ae.look:W||(L+=(P(J,-1,1)-L)*(1-Math.exp(-w*14))),v+=w;let ve=P(Math.abs(z)/1.52,0,1);S+=(ve-S)*(1-Math.exp(-w*19)),Math.abs(z)>.1&&(C+=(Math.abs(z)-C)*(1-Math.exp(-w*15)));let Be=P(I/.83,0,1);T=I?Be*Be*(3-2*Be):T*Math.exp(-w*9);let ie=m=u(w,z,V,T),de=ie.jump,at=Ya(C),Ne=at.sprint;k=(k+1+w*z/at.stride*(1-de.tuck))%1;let mo=V?.stair;mo&&Math.abs(z)>.21&&!de.air&&!ie.dodge&&(k=$a(at,k,mo,w,C));let Kt=k*2*Math.PI,xo=S*Math.sin(Kt),Bt=S*Math.cos(Kt),ue=S*(1-T)*(1-.5*de.tuck),Me=e&&!ie.dodge&&!de.air?(1-S)**3*(1-T)**3*(1-de.land)*(1-de.launch):0,wt=Me*(.86+.14*Math.sin(v*1.36));ie.ready=Me,ie.rest=wt;let go=Xa(k,Ne,ue)-.346*T-ie.sink-.016*Me-(mo?er(mo,ue):0);n.position.set(.016*xo+.024*ie.bank+ie.shift+.027*wt,go+de.height,.076*T+.048*de.land+.034*de.launch),f.scale.setScalar(1+.41*de.height),n.rotation.y=(.104+.083*Ne)*Bt,a.rotation.set(-.094*ue-.145*Ne*ue-.566*T+.009*Math.sin(v*2.96)+ie.pitch,-(.221+Ne*.164)*Bt-.117*T+ie.twist-.124*Me,.04*xo-.027*T+ie.roll+.036*wt),r.rotation.set(.079*ue+.097*Ne*ue+.149*T+.014*Math.cos(v*3.03)-ie.pitch*.61,.111*Bt+.058*Math.sin(v*1.334)+ie.headTurn+.108*Me,-.019*xo-ie.roll*.55-.083*wt);let Pe=V?.voice;Pe&&(r.rotation.x+=Pe.pitch||0,r.rotation.y+=Pe.turn||0,r.rotation.z+=Pe.lean||0),ae&&(r.rotation.x+=ae.pitch,r.rotation.y+=ae.yaw-.047*Math.sin(v*1.334),r.rotation.z+=ae.roll),W&&(r.rotation.x+=P(W.nod+(G?(G.x+.12)*.68:0),-.31,.32),r.rotation.y+=P(W.turn+(G?G.y*.635:0),-.85,.85),G&&(r.rotation.z+=G.z*.49));let Le=d(w,z,de,ie.dodge),mn=ae?{...Le,beacon:ae,vertical:Le.vertical+ae.down,attention:Math.max(Le.attention,ae.interest)}:Le,bo=(.11+.38*Le.heat)*Math.max(0,.34+.66*Math.sin(2.96*v+.16)),_o=q-(1-Math.abs(q))*Le.brow;x?.face(v,w,Kt,ue,r.rotation.y,T,R,_o,P(L+.84*ie.look,-1,1),Pe?Pe.drive*Pe.jaw+(1-Pe.drive)*Math.max(bo*(1-.54*Le.brow),Le.exhale):Math.max(bo*(1-.54*Le.brow),K,Le.exhale),Y,Pe?{...Le,vertical:Le.vertical+(Pe.down||0),round:Pe.round,spread:Pe.spread}:mn);for(let Ho of i){let{s:we,thigh:Tt,shin:Ft,foot:xn,shoulder:En,elbow:Fn,hand:M,contact:j}=Ho,A=Ea(at,k,we,ue,go,n.rotation.y,T,ie);Ho.pose=A,ie.dodge||Me>.001||V?.stair?Tt.rotation.set(A.thigh,0,A.spread,"ZXY"):Tt.rotation.set(A.thigh,0,we*(.094*ue*A.lift+.161*T),"XYZ"),Ft.rotation.x=A.knee,p.set(A.pitch,.053*we+A.turning-we*.126*Me,-.038*we*T,"YXZ"),l.setFromEuler(p),xn.quaternion.copy(n.quaternion).multiply(Tt.quaternion).multiply(Ft.quaternion).invert().multiply(l);let $=we===-1?T:0,ee=ie.dodge,D=ee?we*ee.side*(.431*ee.load-.839*ee.reach+.61*ee.plant):0,$t=Math.cos(A.phase*2*Math.PI-Math.PI*at.contact+.531)*ue,yo=Math.sin(A.phase*2*Math.PI-Math.PI*at.contact)*ue;En.rotation.set((.463+.427*Ne)*yo-.086-.226*ue-.131*Ne*ue+T*.362+$*.67-we*de.lead*de.tuck*.673-.481*de.launch+.119*de.land+D+(we===1?-.19:.089)*wt,-.076*we*ue,we*(.137+.05*ue+.095*Ne*ue-.319*$+ie.spring*.62+.125*Math.abs(ie.bank))),Fn.rotation.set(.198+(we===1?.436:.103)*wt+ue*(.356+.799*Ne+.107*$t)+$*.653+.295*de.launch+(ee?.reach||0)*.739-.22*de.tuck*ue,we*.122*ue,0),M.rotation.set(-.071+.182*$,-we*(.044+.787*$),.027*we);let Se=.24+.296*ue*Ne+.044*ue*(1+we*Math.sin(Kt))+.113*de.tuck+.024*Math.sin(v*1.79);M.userData.grip(Se*(1-.968*$)),j.visible=!de.air&&A.plantar<.18,j.position.set(we*.091+n.position.x+A.lateral,.032,A.z-.052),j.scale.setScalar(1-.61*A.plantar)}V?.stair?tr(n,i,f,V.stair,de):f.position.y=.035,x&&(b={t:v,v:z,cycle:k,motion:S,crouch:T,weight:ie,scan:W?.scan,preview:W?.clip,time:W?.time,radio:!!Pe},x.pose(b))}}}var _t=(e,t)=>Math.atan2(t.x-e.x,e.z-t.z),Kn=(e,t)=>{e.place(t.z,t.x-X(t.z),t.a),e.s[0]=t.x},xs=e=>e.leg?"219번 정류장":"달빛 사진관";var ao=e=>e>0?"우회전":"좌회전";function k0(e){e.newRun(),e.stage=6,e.rescue={phase:"outbound",leg:0,u:0,index:0,stamp:0,turning:0,visualTurn:0,entered:!1,locked:!1,precise:0,safe:0,misses:0,stops:0,braked:!1,overrides:0,hand:0,hide:0,calm:0,startles:0,spooked:!1,prompted:!1,called:!1,waited:!1,returns:0,carried:!1,usedCall:!1,trust:0,buddy:!1,manual:!1,holding:0,lastTap:0,offTime:0,trail:0,lastStop:null,goodDistance:0,allDistance:0,footAssist:!0,breadcrumbs:[],dog:{...n0,a:.04,v:0,pose:"sit"},next:Ae[0].required[0]};let t=e.rescue;e.charge=60,Kn(e,Ae[0].points[0]),e.say("byeol","언니, 셔틀 문이 열릴 때 보리가 뛰어나갔어. 노란 목줄 한 강아지야!",5.6)}function gs(e,t){let o=e.rescue,n=Ae[o.leg].sample(t);Kn(e,n),o.u=t,o.holding=0,o.manual=!1,o.offTime=0,o.lastTap=0,o.locked=!1,o.braked=!1,o.turning=0,o.visualTurn=0,o.entered=!1,o.waited=!1,o.error=!1,o.precision=!1,o.next=Ae[o.leg].required[o.index]}function Bn(e){let t=e.rescue;if(t.phase==="reunion"){t.reunion=5.4;return}if(e.mission.recoveryCount++,Ye(t)){let o=Ae[t.leg].required[t.index-1];gs(e,o?o.exit+1.1:0)}else{let o=t.phase==="heel";t.leg=0,t.phase=o?"heel":"trail",t.trail=o?-1:0,t.dog.pose="sit",t.dog.v=0,t.footAssist=!0,t.hide=0,t.breadcrumbs=[],Kn(e,Ae[0].end),o?(sr(e),t.dog.x=e.x-1,t.dog.z=e.z+.5):Object.assign(t.dog,n0)}}function sr(e){let t=e.rescue,o=e.a;e.car={x:e.x,z:e.z,a:o},e.walk=!0;let n=e.x-Math.cos(o)*1.75,a=e.z-Math.sin(o)*1.75;Io(n,a,.42)&&(n=e.x+Math.cos(o)*1.75,a=e.z+Math.sin(o)*1.75),e.s.set([n,a,_t({x:n,z:a},tt[0]),0,0]),e.resetCamera=!0,l0(e),e.effect("door")}function Rn(e,t,o,n){let a=Math.min(n,Math.hypot(t-e.x,o-e.z)/O),r=Math.atan2(t-e.x,e.z-o);e.a+=P(be(e.a,r),-O*10,O*10);let i=e.x+Math.sin(r)*a*O,s=e.z-Math.cos(r)*a*O,c=e.x,l=e.z;Io(i,s,.205)?Io(i,e.z,.205)?Io(e.x,s,.205)||(e.z=s):e.x=i:(e.x=i,e.z=s),e.v=Math.hypot(e.x-c,e.z-l)/O}function cr(e,t){let o=Math.ceil(pe(e,t)/.157);for(let n=1;n<o;n++){let a=n/o;if(Io(e.x+(t.x-e.x)*a,e.z+(t.z-e.z)*a,.21))return!1}return!0}function bs(e,t){let o=e.at(-1);if(o&&pe(o,t)<.33)return;let n={x:t.x,z:t.z};if(e.length>1){let a=e.at(-2);if(pe(a,t)<4.6&&cr(a,n)){e[e.length-1]=n;return}}e.push(n)}function lr(e){let t=e.rescue,o=t.dog;if(t.phase==="reunion"){t.reunion=5.4;return}if(Ye(t)){e.speed<6&&t.manual?(Bn(e),e.notify("안내 경로로 돌아왔습니다")):e.notify(t.leg?"정류장까지 안전하게 데려다주세요":"달빛 사진관 앞에서 내리세요");return}if(!e.walk){sr(e),e.say("byeol","여기 발자국! 골목으로 들어갔어. 뛰면 또 놀랄 거야.",4.5);return}if(t.phase==="trail"&&pe(e,o)<2.9){if(t.hide>0){e.notify("잠시 멈춰서 보리를 안심시키세요");return}t.phase="comfort",t.hand=0,e.s[3]=0,e.s[2]=_t(e,o),e.say("isol","보리야, 나 이솔이야. 이렇게 손부터, 기억나?",3.5),e.resetCamera=!0,e.effect("open");return}if(t.phase==="comfort")return;if(t.phase==="heel"){if(pe(e,e.car)<4.8&&pe(o,e.car)<6.2){e.s.set([e.car.x,e.car.z,e.car.a,0,0]),e.car=null,e.walk=!1,l0(e),t.phase="inbound",t.leg=1,t.carried=!0,t.index=0,t.u=0,t.manual=!1,t.lastTap=0,t.holding=0,t.next=Ae[1].required[0],t.locked=!1,t.entered=!1,t.offTime=0,e.effect("door"),e.resetCamera=!0,e.say("driver","주인분이 정류장에서 기다려요. 가는 길에 너무 세게 밟지 말고요.",5.5),e.signal("buddy"),e.rememberRescue();return}o.pose="stand",t.called=!0,t.usedCall=!0,e.say("isol","보리야, 이리 와. 같이 가자.",2.5),e.effect("radio")}let n=Vn(e);n&&(t.footAssist=!0,e.s[2]=_t(e,n),e.resetCamera=!0)}function Vn(e){let t=e.rescue;if(t.phase==="reunion")return null;if(Ye(t)){let o=Ae[t.leg];return o.required[t.index]||o.end}return t.phase==="heel"?e.car?t.trail>=0?tt[t.trail]:e.car:e:e.walk?t.trail<tt.length-1?tt[t.trail]:t.dog:tt[0]}function Ko(e){let t=e.rescue;return t.phase==="reunion"?"건너뛰기":Ye(t)?t.manual?"길 복귀":"안내":e.walk?t.phase==="heel"?pe(e,e.car)<4.8&&pe(t.dog,e.car)<6.2?"같이 탑승":"보리 부르기":t.phase==="comfort"?"기다리기":pe(e,t.dog)<2.9?"손 내밀기":"길 찾기":"하차"}function ys(e,t){let o=e.rescue,n=Vn(e);return!e.walk||o.phase==="comfort"?{brake:!0,gas:0,turn:0}:((t.turn||t.gas<0)&&(o.footAssist=!1),t.gas>0&&o.footAssist&&(e.s[2]+=P(be(e.a,_t(e,n)),-O*4.5,O*4.5),n===e.car&&pe(e,e.car)<3.33||n===o.dog&&pe(e,o.dog)<1.88)?{...t,gas:0}:t)}function ks(e){let t=e.rescue,o=t.dog;if(!e.walk)return;let n=pe(o,e);if(o.v=0,t.phase==="trail")t.trail<tt.length-1&&pe(e,tt[t.trail])<1.48&&(t.trail++,t.trail===2&&e.say("isol","보리야? 나 여기 있어. 집에 가자.")),t.hide=Math.max(0,t.hide-O),n<8.6&&e.speed>19&&!t.spooked&&(t.spooked=!0,t.startles++,t.hide=2.4,e.notify("큰 발소리에 놀랐어요. 달리기를 놓으세요.")),(n>11||e.speed<4&&t.hide<=0)&&(t.spooked=!1),t.hide>0?(o.pose="stand",Rn(o,260.8,342,3.75)):(o.pose="sit",n<12&&(o.a+=be(o.a,_t(o,e))*O*5.6)),n<2.4&&!t.prompted&&(e.say("byeol","손을 천천히 내밀어 봐. 보리가 먼저 다가올 거야."),t.prompted=!0);else if(t.phase==="comfort")t.hand+=O,o.a+=be(o.a,_t(o,e))*O*7,o.pose=t.hand<.65?"sit":"stand",t.hand>.7&&n>1.146&&Rn(o,e.x,e.z,1.25),t.hand>2.45&&(t.phase="heel",t.buddy=!0,t.trail=2,t.footAssist=!0,t.breadcrumbs=[{x:e.x,z:e.z}],e.s[2]=_t(e,tt[2]),e.resetCamera=!0,e.say("byeol","따라온다! 앞에서 천천히 걸어 줘. 멈추면 이름을 불러 봐."),e.reward(8),e.rememberRescue());else if(t.phase==="heel"){t.trail>=0&&pe(e,tt[t.trail])<1.23&&t.trail--;let a=t.breadcrumbs;if(bs(a,e),n>6.85&&!t.called&&!t.waited&&(t.waited=!0,e.say("byeol","보리가 멈췄어. 이름을 불러 줘!")),n<3&&(t.waited=!1,t.called=!1),n>1.03&&(!t.waited||t.called)){for(o.pose="stand";a.length>1&&pe(o,a[0])<.58&&(pe(o,a[0])<.055||cr(o,a[1]));)a.shift();let r=a[0]||e;Rn(o,r.x,r.z,t.called?6.25:P(n*2.4,2,4.88))}else o.pose="sit",o.a+=be(o.a,_t(o,e))*O*4.3;t.waited&&t.called&&n>3&&pe(o,a[0]||o)>.7&&o.v<.1&&t.returns++}}function pr(e,t){let o=e.rescue;if(o.phase==="reunion")return{brake:!0,gas:0,turn:0};if(!Ye(o))return ys(e,t);let n=Ae[o.leg],a=n.required[o.index],r=n.nearest(e,o.u),i=a?a.enter-o.u:1/0,s=t.gas||0,c=t.turn||0,l=pe(e,r),p=c!==0&&o.lastTap!==c;if(c?o.holding+=O:o.holding=0,o.lastTap=c,vs(e,t,o)&&(o.manual=!0),(o.manual||!e.steeringAssist)&&(l<1.65&&!c&&e.steeringAssist&&s>=0&&Math.abs(be(e.a,r.a))<.34&&(o.manual=!1),o.manual||!e.steeringAssist))return t;p&&a&&!o.locked&&i<=55?c===a.direction?(o.locked=!0,o.precision=i>6&&i<31,e.effect("clear")):(o.error=!0,o.misses++,e.notify("반대쪽입니다  ·  "+ao(a.direction)),e.effect("miss")):p&&i>55&&a&&e.notify("모퉁이 55m 안에서 방향을 눌러 주세요");let f=e.s[3];t.brake&&a&&i<40&&i>=-1&&(o.braked=!0);let u=n.length-o.u,d=o.leg&&o.index===n.required.length,m=d?43:23;if(a){let v=o.locked?Math.max(4.25,Math.min(7.65,(a.exit-a.enter)*.53)):0;i>0?m=Math.min(m,Math.sqrt(v**2+19*Math.max(i-(o.locked?0:1.5),0))):m=Math.min(m,v),!o.locked&&i<2.25&&f<3&&!o.waited&&(o.waited=!0,o.stops++,e.notify(ao(a.direction)+" 방향을 짧게 누르세요"))}u<94&&(m=Math.min(m,Math.sqrt(Math.max(0,u)*20)+.21)),(!d||u<95)&&(f>m&&(e.s[3]=m),e.boostTime=0);let x=n.sample(o.u+Math.max(0,e.s[3])*.112+.05),b=(r.x-e.x)*Math.cos(r.a)+(r.z-e.z)*Math.sin(r.a),h=P(b*.49,-.4,.4),g=be(e.a,x.a+h),y=Math.min(2.68,Math.max(0,e.s[3])*.52),k=P(g*10.2,-y,y);return e.s[2]+=k*O,e.s[4]=0,e.lane=null,o.visualTurn=P(k/1.58,-1,1),o.leg&&t.boost&&d&&e.charge>=40&&u>112&&!o.rough&&(o.rough=!0,e.say("byeol","보리가 놀랐잖아! 오늘은 천천히 가도 돼.")),{gas:m<.5?0:s,brake:t.brake||m<.5,turn:0,guided:!0,boost:!!t.boost&&d&&u>112}}function vs(e,t,o){return e.steeringAssist?!o.manual&&(o.holding>.55||t.gas<0)?(o.overrides++,e.notify("직접 조향 중  ·  복귀로 안내 경로에 돌아옵니다"),!0):!1:!0}function fr(e){let t=e.rescue;if(t.phase==="reunion"){t.reunion+=O;let i=t.dog;pe(i,ye)>1.05?Rn(i,ye.x,ye.z,Math.min(4.6,t.reunion*4.55)):(i.v=0,i.pose="sit",t.greeted||(e.say("driver","이제야 진짜 마지막 승객이 내리네요.",4),t.greeted=!0)),t.reunion>5.35&&(t.phase="done",e.stage=4,e.completed=!0,e.radio=null,e.rescueSave=null,t.rank=t.precise===7&&!t.startles&&!t.rough&&!t.usedCall&&!e.mission.collisions&&!e.mission.recoveryCount?"S":t.precise>=4&&!t.rough?"A":t.precise>=1?"B":"C",e.rescueBest=Math.min(e.rescueBest||1/0,e.time),e.reward(9,!0),t.precise===7&&!e.mission.recoveryCount&&e.reward(10,!0),!t.startles&&!t.usedCall&&!t.rough&&!e.mission.recoveryCount&&e.reward(11,!0),e.effect("finish"));return}if(!Ye(t)){ks(e);return}let o=Ae[t.leg],n=o.required[t.index],a=o.nearest(e,t.u);if(pe(e,a)>6.5){t.offTime+=O,t.offTime>3.4&&(e.notify("경로를 벗어났어요  ·  복귀로 모퉁이부터 다시 시작"),t.offTime=-6);return}if(t.u=a.u,t.offTime=0,n&&t.u>=n.enter&&!t.entered&&(t.entrySpeed=e.speed,t.entered=!0),n&&t.u>n.exit+.55){t.index++;let i=t.braked&&t.entrySpeed<31,s=(t.precision&&t.locked||i||t.manual&&t.entrySpeed<32)&&!t.waited&&!t.error;t.safe++,s&&t.precise++,t.error=!1,t.lastStop=t.u,t.locked=!1,t.braked=!1,t.entered=!1,t.precision=!1,t.waited=!1,Yo(e,s?12:6),e.signal(s?"perfect":"corner",n),t.next=o.required[t.index],e.rememberRescue(),t.leg?(t.index===1&&e.say("byeol","차 안에서는 얌전하네. 창밖에 뭘 그렇게 보니?"),t.index===3&&e.say("driver","정류장에 노란 우산 보이죠? 그분이 보리 주인이에요.")):(t.index===1&&e.say("control","목줄에서 신호가 와. 사진관 앞 골목이야. 모퉁이 전에 방향을 짧게 눌러."),t.index===3&&e.say("byeol","지난번에 봤을 땐 언니 손부터 킁킁거렸잖아."),t.index===4&&e.say("isol","노란 간판이 보여. 여기부터는 걸어갈게."))}pe(e,o.end)<2.1&&t.index===o.required.length&&(t.leg?(e.s[3]=0,e.boostTime=0,t.phase="reunion",t.reunion=0,t.next=null,t.carried=!1,Object.assign(t.dog,{x:e.x+1.7,z:e.z-.28,a:.2,pose:"stand",v:0}),e.say("byeol","보리야, 저기 노란 우산! 기다리고 계셔.",3.1),e.effect("door")):(t.u=o.length,Kn(e,o.end),t.phase="trail",t.trail=0,t.footAssist=!0,t.next=null,t.waited=!1,e.signal("paw"),e.say("control","여기서 신호가 끊겨. 차에서 내려 골목을 살펴봐."),e.rememberRescue()))}function dr(e){let t=e.rescue;if(t.phase==="reunion")return["마지막 승객  ·  역삼역","보리의 귀가","노란 우산 아래로"];if(Ye(t)){let n=Ae[t.leg].required[t.index],a=n?.from||Ae[t.leg].nodes.at(-2)[2];if(t.offTime>1.4||t.offTime<0)return["마지막 승객  ·  수동","경로에서 벗어남","복귀 버튼으로 마지막 모퉁이 이동"];if(!n)return["마지막 승객  ·  "+a,t.leg?"보리와 정류장으로":"사진관 앞에 정차",t.leg?"대기 중인 219번으로":"노란 간판 앞에서 하차"];let r=n.enter-t.u,i=t.locked?ao(n.direction)+" 준비 완료":r<=55?ao(n.direction)+"  ·  "+n.name:xs(t)+"으로",s=t.manual?"직접 조향":t.locked?"가속을 유지하세요":r<=55?r>6&&r<31?"지금 방향 버튼을 누르세요":"방향 버튼을 짧게 누르세요":Math.round(r)+"m 앞 "+ao(n.direction);return["마지막 승객  ·  "+a,i,s]}let o="마지막 승객  ·  달빛 사진관";return e.walk?t.phase==="trail"?[o,t.hide>0?"보리가 놀랐어요":pe(e,t.dog)<2.9?"보리에게 손 내밀기":"발자국 따라가기",t.hide>0?"멈춰서 잠시 기다리세요":"달리기를 놓고 천천히 접근"]:t.phase==="comfort"?[o,"보리와 인사하기","다가올 때까지 잠시 기다리세요"]:[o,t.waited&&!t.called?"보리 이름 부르기":Ko(e)==="같이 탑승"?"보리와 차에 탑승":"보리와 차로 돌아가기","보리와 거리  ·  "+pe(e,t.dog).toFixed(1)+"m"]:[o,"보리 찾기","차에서 내려 발자국을 따라가세요"]}function hr(e){let t=e.rescue;return!t||t.phase==="done"?null:{version:1,phase:t.phase,leg:t.leg,index:t.index,time:e.time,charge:e.charge,precise:t.precise,recovery:e.mission.recoveryCount,collisions:e.mission.collisions,stops:t.stops,startles:t.startles,usedCall:t.usedCall,rough:!!t.rough,misses:t.misses,overrides:t.overrides}}function ur(e,t){if(t?.version!==1||!["outbound","trail","heel","inbound"].includes(t.phase)||(t.phase==="inbound"?1:0)!==t.leg||!Number.isInteger(t.index)||t.index<0||t.index>Ae[t.leg].required.length||!Number.isFinite(t.time)||t.time<0||t.time>86400)return!1;k0(e);let o=e.rescue,n=a=>Number.isFinite(a)?P(Math.floor(a),0,1e4):0;return o.leg=t.leg,o.index=t.index,o.phase=t.phase,o.safe=t.index+o.leg*4,o.carried=!!o.leg,o.precise=Math.min(o.safe,n(t.precise)),o.stops=n(t.stops),o.startles=n(t.startles),o.usedCall=!!t.usedCall,o.rough=!!t.rough,o.misses=n(t.misses),o.overrides=n(t.overrides),o.buddy=!!(t.leg||t.phase==="heel"),e.time=t.time,e.charge=P(n(t.charge),0,100),e.mission.collisions=n(t.collisions),e.mission.recoveryCount=n(t.recovery),e.moving=!0,Bn(e),e.say("byeol",o.leg?"이제 보리를 정류장까지 데려다주자.":o.phase==="heel"?"보리도 준비됐어. 이제 같이 차에 타자.":"사진관 주변에서 목줄 신호를 확인해 보자."),!0}var Ms=2298395;function gr(e){let t=ke(96,96,n=>{let a=n.createRadialGradient(48,48,7,48,48,48);a.addColorStop(0,"#000412cc"),a.addColorStop(1,"#00041200"),n.fillStyle=a,n.fillRect(0,0,96,96)}),o=new Z(new E(e,e),new H({map:t,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o}function ft(e,t=0,o=0,n=0){let a=new _;return a.position.set(t,o,n),e.add(a),a}function ws(){let e=new _,t=ft(e,0,.878),o=ft(t),n=ft(o,0,.703,-.035),a=3821676,r=3612970,i=16759586,s=15116163,c=1910850,l=[],p=[];for(let h of[-1,1]){let g=ft(t,h*.095),y=ft(g,0,-.413),k=ft(y,0,-.39);je(g,[0,.04,0],[0,-.41,0],.104,c),re(y,0,0,0,.099,.104,.103,c),je(y,[0,0,0],[0,-.361,0],.086,c),Q(k,0,.022,-.052,.177,.135,.311,r,.046),Q(k,0,-.048,-.052,.182,.044,.327,1445401,.015),Q(k,0,.075,-.069,.156,.039,.085,7558472,.013);for(let v of[g,y,k])Ee(v);l.push({thigh:g,knee:y,foot:k,s:h})}xe(o,new _e(.198,.274,.669,18),Aa(a),0,.173).scale.z=.705,re(o,0,.469,0,.245,.146,.163,a);for(let h=0;h<4;h++)re(o,-.04,.323-h*.138,-.166,.017,.017,.018,14600336);for(let h of[-1,1])je(o,[.135*h,.11,-.164],[.202*h,.037,-.118],.018,c);re(n,0,.001,-.007,.157,.19,.16,s),re(n,0,.056,.057,.169,.167,.165,r),re(n,0,.023,.179,.114,.124,.135,r),re(n,-.046,.109,-.085,.137,.059,.086,r).rotation.z=.32,re(n,.097,.093,-.066,.083,.053,.086,r).rotation.z=-.7,re(n,0,-.021,-.162,.017,.021,.014,15441025);for(let h of[-1,1]){let g=ft(n,h*.058,.011,-.157);p.push(g),re(g,0,0,0,.017,.023,.011,Ms),re(g,-.004,.008,-.009,.005,.005,.004,16777201),re(n,h*.059,.049,-.146,.032,.008,.009,r).rotation.z=-h*.146,re(n,h*.092,-.029,-.135,.03,.013,.008,15371383),re(n,h*.143,.038,-.017,.042,.103,.088,r),re(n,h*.153,-.028,.014,.032,.046,.027,s),re(n,h*.166,-.054,.013,.011,.014,.011,i),je(n,[0,-.076,-.158],[h*.043,-.059,-.15],.0054,10570321),Ee(g)}re(o,0,.552,-.03,.213,.076,.184,i),je(o,[0,.522,-.159],[.106,.198,-.201],.049,i);for(let h=-1;h<=1;h++)je(o,[.098+.025*h,.23,-.198],[.109+.026*h,.13,-.206],.009,16763962);let f=ft(o,.203,.469),u=ft(f,0,-.29);re(f,0,0,0,.103,.112,.109,a),je(f,[0,0,0],[0,-.29,0],.085,a),re(u,0,0,0,.083,.091,.088,a),je(u,[0,.005,0],[0,-.237,0],.074,a),je(u,[0,-.176,0],[0,-.224,0],.079,2108486),re(u,0,-.278,0,.052,.084,.076,s),re(u,-.038,-.266,-.031,.037,.043,.037,s);for(let h=-1;h<=2;h++)re(u,0,-.341,h*.026-.014,.031,.065,.014,s);je(o,[-.204,.483,0],[-.269,.256,-.027],.081,a),je(o,[-.269,.256,-.027],[-.263,.331,-.253],.069,a),re(o,-.263,.331,-.253,.067,.085,.062,s);let d=ft(o,-.263,.331,-.253);je(d,[0,-.17,0],[0,1.105,0],.013,r),re(d,0,-.162,0,.022,.053,.023,12683313);let m=ft(d,0,.739,0),x=[i,16766788].map(h=>new De({color:h,side:te}));for(let h=0;h<10;h++){let g=[];for(let v=0;v<4;v++){let S=v*.242,T=.315-v*v*.035;for(let C=0;C<=4;C++){let q=(h+C/4)*Math.PI/5;g.push(Math.cos(q)*S,T+Math.sin(C*Math.PI*.25)*.015*v,Math.sin(q)*S)}}let y=new ze;y.setAttribute("position",new me(g,3));let k=[];for(let v=0;v<3;v++)for(let S=0;S<4;S++){let T=v*5+S;k.push(T,T+1,T+5,T+1,T+6,T+5)}y.setIndex(k),y.computeVertexNormals(),xe(m,y,x[h%2]),je(m,[0,.303,0],g.slice(45,48),.006,4336934)}let b=gr(1.44);b.position.y=.015,e.add(b);for(let h of[m,d,o,f,u,n])Ee(h);return e.userData.greet=(h,g,y)=>{let k=Math.hypot(h.x-ye.x,h.z-ye.z),v=P((4.4-k)/3.36,0,1),S=v*v*(3-2*v);e.rotation.y=-Math.atan2(h.x-ye.x,ye.z-h.z),t.position.y=.875-.372*S,o.rotation.x=-.075-.48*S+.013*Math.sin(g*3),n.rotation.x=-.15-.15*S+.056*Math.sin(g*4.1),n.rotation.z=.106*S;for(let T of p)T.scale.y=Math.max(.09,Math.min(1,Math.abs(g%2.4-.67)*11.2));f.rotation.x=.21+1.163*S+.068*S*Math.sin(y*7.6),f.rotation.z=.166-.451*S,u.rotation.x=.791-.448*S+.09*S*Math.sin(y*7.6),d.rotation.x=-o.rotation.x+.086,d.rotation.z=.092+.126*S+.029*Math.sin(y*1.79);for(let{thigh:T,knee:C,foot:q,s:L}of l){let w=L*.344*S+.048*L,z=t.position.y-.075,I=Math.acos(P((z*z+w*w-.413**2-.39**2)/(2*.413*.39),-1,1));T.rotation.x=Math.atan2(-w,z)+Math.atan2(.39*Math.sin(I),.413+.39*Math.cos(I)),C.rotation.x=-I,q.rotation.x=I-T.rotation.x}},e.position.set(ye.x,.175,ye.z),e.rotation.y=-ye.a,e}var Nt,Ht,mr,xr,br=()=>mr??(mr=import("./puppy-JQGDW6T2.js").then(e=>Nt=e.puppy()).catch(e=>{throw mr=null,e})),yr=()=>xr??(xr=import("./yellow-coat-5XEAFA2D.js").then(e=>e.guardian()).then(e=>Ht=e).catch(e=>{throw xr=null,e}));function nn(e,t){t.parent!==e&&e.add(t),t.visible=!0}async function kr(e){let t=e==="reunion",[o,n]=await Promise.all([br(),t?yr():null]),a=new _,r=0,i=0;return{root:a,get drop(){return i*.45},attach(){nn(a,o.root),o.root.position.set(t?-.46:0,0,t?.32:0),o.root.rotation.y=t?-1.12:Math.PI,t&&(nn(a,n.root),n.root.position.set(.41,0,-.15),n.root.rotation.y=-.87)},pose(s,c,l,p){r+=c;let f=s==="walk";n&&(i+=(Number(f)-i)*(p?1:1-Math.exp(-c*4)),n.pose(r,i),o.root.rotation.y=-1.07),o.pose(t?"sit":s,c,!t&&f?1.41:0,p,0,!0,!0,t?.34:0)}}}function vr(e){let t,o,n=gr(1.1);e.add(n),n.visible=!1;function a(){br().catch(()=>{}),yr().catch(()=>{})}a();function r(i,s,c){let l=i.stage===6?i.rescue:null,p=l?.dog,f=!!l&&i.z<150&&Math.abs(i.x-ye.x)<100&&l.leg===1,u=!!p&&!l.carried&&(i.walk||l.phase==="reunion"||l.phase==="trail");if(Nt&&(Nt.root.visible=!1),Ht&&(Ht.root.visible=!1),t&&(t.visible=!1),n.visible=!1,f){let b=l.carried?i:p;if(Ht){nn(e,Ht.root),Ht.root.position.set(ye.x,.175,ye.z),Ht.root.rotation.y=Math.atan2(b.x-ye.x,b.z-ye.z);let h=P((4.1-Math.hypot(b.x-ye.x,b.z-ye.z))/3,0,1);Ht.pose(s,h*h*(3-2*h)),n.position.set(ye.x,.188,ye.z),n.visible=!0}else t??(t=ws()),nn(e,t),t.userData.greet(b,s,l.reunion||0)}if(!u||!Nt){o=null;return}let d=o!==l||Nt.root.parent!==e;o=l,nn(e,Nt.root);let m=Math.abs(p.x-X(p.z)),x=l.phase==="reunion"?P((m-15.95)/.48,0,1):0;Nt.root.position.set(p.x,.038+.14*x,p.z),Nt.root.rotation.y=-p.a,Nt.pose(l.phase==="comfort"&&p.v<.05&&p.pose!=="sit"?"greet":p.pose,c,p.v,d,P(l.hide*3,0,1),l.buddy,Math.hypot(i.x-p.x,i.z-p.z)<10,l.greeted?.32:l.phase==="trail"&&i.walk?.1:0)}return r}var At=[...Za,{id:"bori",rescue:!0,name:"보리",place:"달빛 사진관",line:"빗속에서 작은 발자국이 끊겼다. 손을 내밀자 노란 목줄에 달린 이름표가 살짝 흔들렸다."},{id:"reunion",rescue:!0,name:"노란 우산",place:"역삼역 정류장",line:"“보리야, 집에 가자.” 낯익은 목소리가 들리자 보리의 꼬리가 더 빠르게 흔들렸다."}],oe=e=>document.getElementById(e);function Ts(){let e=new ko,t=new zn(27,1,.03,40),o={value:new kn},n=new Z(new E(2,2),new ge({depthTest:!1,depthWrite:!1,uniforms:{center:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      uniform vec2 center;
      void main(){
        vec2 p=(gl_FragCoord.xy-center.xy)/max(100.,center.y);
        vec3 c=mix(vec3(.028,.054,.097),vec3(.17,.34,.4),exp(-dot(p,p)*1.45));
        c+=vec3(.14,.076,.08)*exp(-dot(p-vec2(.48,.2),p-vec2(.48,.2))*3.);
        c+=vec3(.09,.14,.15)*(1.-smoothstep(.0,.013,abs(length(p)-.70)))*.34;
        c+=.016*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        gl_FragColor=vec4(c,1.);
      }`}));n.frustumCulled=!1,n.renderOrder=-1;let a=new Uo(16772832,2.18);a.position.set(-3,4,4);let r=new Uo(11004671,3.2);r.position.set(2,3,-3);let i=new Z(new E(1.4,.8),new ge({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){gl_FragColor=vec4(.02,.04,.07,.68*exp(-20.*dot(p,p)));}"}));return i.rotation.x=-Math.PI/2,e.add(n,i,a,r,new gn(15857663,12959176,1.68)),{scene:e,camera:t,center:o}}function Ss(e,t,o){let n=oe("castSheet"),a=oe("castFrame"),{scene:r,camera:i,center:s}=Ts(),c=0,l=!1,p=!1,f=0,u,d,m=0;function x(){n.classList.toggle("closeup",l),oe("castZoom").setAttribute("aria-pressed",String(l)),oe("castFull").setAttribute("aria-pressed",String(!l)),oe("castWalk").setAttribute("aria-pressed",String(p)),oe("castWalk").textContent=At[c].id==="reunion"?p?"기다리기":"반기기":p?"멈추기":"걷기"}function b(g){let y=++m;c=(g+At.length)%At.length;let k=At[c];d?.root.removeFromParent(),d=null,f=k.id==="bori"?.13:k.id==="reunion"?.25:-.18,u=null,oe("castTotal").textContent="/ "+At.length,oe("castHelp").textContent=k.rescue?"보리 찾기를 누르면 두 번째 임무가 시작됩니다.":"거리에서 만나면 자유 주행으로 전환됩니다.",oe("castMeet").textContent=k.rescue?"보리 찾기":"거리에서 만나기",oe("castName").textContent=k.name,oe("castPlace").textContent=k.place,oe("castLine").textContent=k.line,oe("castNumber").textContent=String(c+1).padStart(2,"0"),oe("castMeet").disabled=!0,oe("castRetry").hidden=!0,oe("castStatus").hidden=!1,oe("castStatus").textContent="인물을 불러오는 중",x(),k.rescue&&t.cancel(),(k.rescue?kr(k.id):t.get(k.id)).then(S=>{if(y!==m)return;d=S,d.attach?.();let T=d.root;T.visible=!0,T.position.set(0,0,0),r.add(T),d.pose(p?"walk":"idle",0,1,!0),oe("castMeet").disabled=!1,oe("castStatus").hidden=!0}).catch(S=>{location.search.includes("qa")&&console.warn(S),y===m&&(oe("castStatus").textContent="인물을 불러오지 못했습니다",oe("castRetry").hidden=!1)})}function h(g=!1){m++,t.cancel(),d?.root.removeFromParent(),d=null,document.body.classList.remove("inCast"),n.close(),o(g?At[c]:null)}return n.oncancel=g=>{g.preventDefault(),h()},oe("castBack").onclick=()=>h(),oe("castMeet").onclick=()=>h(!0),oe("castNext").onclick=()=>b(c+1),oe("castPrev").onclick=()=>b(c-1),oe("castRetry").onclick=()=>b(c),oe("castZoom").onclick=()=>{l=!0,x()},oe("castFull").onclick=()=>{l=!1,x()},oe("castWalk").onclick=()=>{p=!p,x()},n.onkeydown=g=>{(g.code==="ArrowRight"||g.code==="ArrowLeft")&&(g.preventDefault(),g.repeat||b(c+(g.code==="ArrowRight"?1:-1)))},a.onpointerdown=g=>{g.button!==0||u||(a.setPointerCapture(g.pointerId),u={id:g.pointerId,x:g.clientX,start:f})},a.onpointermove=g=>{u?.id===g.pointerId&&(f=u.start+(g.clientX-u.x)*.012)},a.onlostpointercapture=()=>{u=null},{get open(){return n.open},enter(g){p=g==="reunion",l=!1,document.body.classList.add("inCast"),n.showModal(),b(Math.max(0,At.findIndex(y=>y.id===g)))},draw(g){d&&(d.root.rotation.y=f,d.pose(p?"walk":"idle",g));let y=a.getBoundingClientRect();if(!y.width||!y.height)return;let k=y.left+y.width*.5,v=y.top+y.height*.5,S=e.getPixelRatio();s.value.set(k*S,(innerHeight-v)*S);let T=At[c].id==="bori",C=At[c].id==="reunion",q=T?l?.564:.418:C?l?1.49-(d?.drop||0):1.14-(d?.drop||0)*.42:l?1.505:.89,L=T?Math.max((l?.64:1.08)/y.height,(l?.6:1.18)/y.width):C?Math.max((l?1.08:2.79)/y.height,(l?1.03:2.06)/y.width):Math.max((l?.61:2.04)/y.height,(l?.48:1.16)/y.width),w=innerHeight*L/(2*Math.tan(i.fov*Math.PI/360));i.position.set(0,q+(l?.05:.28),w+(T?.28:0)),i.lookAt(0,q,0),i.setViewOffset(innerWidth,innerHeight,innerWidth/2-k,innerHeight/2-v,innerWidth,innerHeight),e.setViewport(0,0,innerWidth,innerHeight),e.info.reset(),e.render(r,i)}}}var v0=e=>Math.max(-1,Math.min(1,e));function Mr(e,t,o,n,a,r){let i=Math.exp(-a*n),s=Math.exp(-r*n);return t+(e-t)*s+(o-t)*r*(i-s)/(r-a)}function zs(){let e=0,t=0,o=0,n=0,a=0,r=0,i={yaw:0,pitch:0,roll:0,look:0,down:0,interest:0};function s(p,f){e=v0(p),t=v0(f)}function c(p){if(p==="ArrowLeft"||p==="KeyA")s(e-.44,t);else if(p==="ArrowRight"||p==="KeyD")s(e+.44,t);else if(p==="ArrowUp"||p==="KeyW")s(e,t-.44);else if(p==="ArrowDown"||p==="KeyS")s(e,t+.44);else if(p==="Space"||p==="Home")s(0,0);else return!1;return!0}function l(p){return p>0&&(a=Mr(a,e,o,p,25,6.1),r=Mr(r,t,n,p,21,5.4),o+=(e-o)*(1-Math.exp(-25*p)),n+=(t-n)*(1-Math.exp(-21*p))),i.yaw=.449*a,i.pitch=-.222*r,i.roll=.041*a-.022*r,i.look=-v0(.57*o+.58*(o-a)),i.down=3.28*n+1.53*(n-r),i.interest=Math.min(1,Math.hypot(o-a,n-r)),i}return{aim:s,control:c,tick:l,get x(){return e},get y(){return t},reset(){e=t=o=n=a=r=0,l(0)}}}function wr(e){let t=document.getElementById("sightCue"),o=document.getElementById("starCue"),n=zs(),a=!1;function r(){o.style.left=50+44*n.x+"%",o.style.top=50+39*n.y+"%",o.hidden=n.x===0&&n.y===0}return{get active(){return a},show(i){a=i,e.classList.toggle("sighting",a),t.hidden=!a,a?r():(n.reset(),o.hidden=!0)},aim(i){let s=e.getBoundingClientRect(),c=i.clientX-s.left-s.width*.5,l=i.clientY-s.top-s.height*.5;Math.hypot(c,l)<=Math.min(28,Math.max(18,.05*Math.min(s.width,s.height)))?n.aim(0,0):n.aim(c/(.44*s.width),l/(.39*s.height)),r()},key(i){let s=n.control(i);return s&&r(),s},tick:n.tick}}function Cs(e,t,o,n){let a=Math.min(2160/Math.max(e,t),Math.sqrt(3e6/(e*t)),o*3/e,n*3/t);return[Math.max(1,Math.floor(e*a)),Math.max(1,Math.floor(t*a))]}function Ps(e,t,o){let{scene:n,camera:a}=t,r=e.domElement,i=r.width,s=r.height,[c,l]=Cs(o.width,o.height,i,s),p=document.createElement("canvas");p.width=c,p.height=l;let f=p.getContext("2d",{alpha:!1}),u=a.aspect;try{let d=e.getPixelRatio();for(let m=0;m<l;m+=s)for(let x=0;x<c;x+=i){let b=Math.min(c-x,i),h=Math.min(l-m,s);e.setViewport(0,(s-h)/d,b/d,h/d),a.setViewOffset(c,l,x,m,b,h),e.render(n,a),f.drawImage(r,0,0,b,h,x,m,b,h)}if(e.getContext().isContextLost())throw Error("No graphics context");return p}finally{a.aspect=u,a.clearViewOffset(),e.setViewport(0,innerHeight-o.bottom,o.width,o.height),e.info.reset(),e.render(n,a)}}function Tr(){let e=T=>document.getElementById(T),t=e("poseHold"),o=e("poseRate"),n=e("poseStep"),a=e("photoTake"),r=e("photoSheet"),i=e("printShot"),s=e("photoSave"),c=e("photoStatus"),l=[1,.5,.25],p=!1,f=0,u=0,d=!1,m=0,x="";function b(){let T=p?"동작 재생":"동작 정지";t.setAttribute("aria-pressed",String(p)),t.setAttribute("aria-label",T),t.title=T+" (P)",o.textContent=l[f]+"×",o.setAttribute("aria-label","재생 속도 "+l[f]+"배"),o.dataset.slow=String(f!==0)}function h(){m++,x&&URL.revokeObjectURL(x),x="",s.removeAttribute("href"),i.removeAttribute("src"),s.hidden=i.hidden=!0}r.onclose=()=>{r.open||h()},e("photoClose").onclick=()=>r.close();function g(){p=!p,u=0,b()}function y(){f=(f+1)%l.length,b()}function k(){p=!0,u++,b()}function v(){d=!0}t.onclick=g,n.onclick=k,o.onclick=y,a.onclick=v;let S={KeyP:g,KeyL:y,Period:k,KeyF:v};return{get reviewing(){return r.open},reset(){p=d=!1,f=u=0,r.open&&r.close(),b()},control(T){return r.open?(T==="Escape"&&r.close(),!0):Object.hasOwn(S,T)?(S[T](),!0):!1},tick(T){return r.open?0:u?(u--,1/30):d||p?0:T*l[f]},capture(T,C,q,L){if(!d||u||r.open)return;d=!1,h();let w=m;c.textContent="사진 준비 중",r.showModal();let z=()=>{w===m&&(c.textContent="사진을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.")};try{let I=Ps(T,C,q),R=I.width+" × "+I.height;I.toBlob(B=>{if(!(!r.open||w!==m)){if(!B)return z();x=URL.createObjectURL(B),i.onerror=z,i.onload=()=>{!r.open||w!==m||(s.href=x,s.download="Nightline-"+L+".jpg",c.textContent=R,s.hidden=i.hidden=!1)},i.src=x}},"image/jpeg",.957)}catch{z()}}}}var N=e=>document.getElementById(e),Ls=e=>"#"+e.toString(16).padStart(6,"0");function Is(e){let t=Do[e],o=Qt[e];return ke(384,512,(n,a,r)=>{n.translate(a/2,r/2),n.scale(a/(o.width*1.7),r/(o.length*1.37));function i(s,c,l,p,f,u){n.save(),n.translate(s,c),n.scale(l,p);let d=n.createRadialGradient(0,0,u,0,0,1);d.addColorStop(0,"rgba(1,3,11,"+f+")"),d.addColorStop(.54,"rgba(1,3,12,"+f*.48+")"),d.addColorStop(1,"rgba(1,4,12,0)"),n.fillStyle=d,n.fillRect(-1,-1,2,2),n.restore()}i(0,0,o.width*.82,o.length*.675,.87,.26);for(let s of[-1,1]){i(s*o.width*.198,0,o.width*.423,o.length*.593,.84,.39);for(let[c,l]of[[t.front,t.frontTrack],[t.back,t.rearTrack]]){let p=s*l;i(p,c,.386,.484,.76,.13),i(p,c,.222,.263,1,.29),i(p,c,.154,.138,.91,.32)}}})}function qs(){let e=new ko,t=new zn(35,1,.05,48),o=Xe(9957113),n=Xe(14740735),a=Xe(16363088),r=new _;e.userData.depot=!0,e.add(r),e.background=new He(1054500),e.fog=new ya(1318197,9,27),e.add(new gn(14937855,10323104,1.46));let i=[];for(let[h,g,y,k,v]of[[16772566,2.43,6,12,3],[7987199,2.03,-8,6,-4],[16758446,1.24,2,3,-7]]){let S=new Uo(h,g);S.position.set(y,k,v),e.add(S),i.push(S)}let s=ke(1024,1024,(h,g,y)=>{h.fillStyle="#444e61",h.fillRect(0,0,g,y),h.strokeStyle="#222c41",h.lineWidth=2;for(let v=0;v<=g;v+=128)h.strokeRect(v,0,128,y),h.strokeRect(0,v,g,128);h.translate(512,512);for(let[v,S,T]of[[410,"#192339",4],[400,"#7888a1",1.5],[374,"#d6f6f8",2],[348,"#243244",1]])h.strokeStyle=S,h.lineWidth=T,h.beginPath(),h.arc(0,0,v,0,Math.PI*2),h.stroke();for(let v=0;v<96;v++)h.fillStyle=v%4?"#acbdd3":"#d1ff66",h.fillRect(-1,380,2,v%4?6:14),h.rotate(Math.PI/48);for(let v of[-1,1])h.fillStyle="#dbe6f6",h.fillRect(-264,v*180,528,3),h.fillRect(-264,v*187,528,1),h.fillStyle="#182238",h.fillRect(-259,v*225,89,13),h.fillStyle="#b6efdd",h.font="bold 10px Arial",h.fillText("T H R    /    2 1 9",-252,v*225+10);let k=h.createRadialGradient(0,0,80,0,0,545);k.addColorStop(0,"#a4bfd137"),k.addColorStop(1,"#040c20b0"),h.fillStyle=k,h.fillRect(-512,-512,1024,1024)});Q(r,0,-.15,0,60,.2,60,1514539),xe(r,new E(10,10),new De({map:s,shininess:5}),0,.001).rotation.x=-Math.PI/2;let c=ke(256,256,h=>{let g=h.createRadialGradient(128,128,34,128,128,128);g.addColorStop(0,"#00000aff"),g.addColorStop(.53,"#00000ae6"),g.addColorStop(1,"#00000a00"),h.fillStyle=g,h.fillRect(0,0,256,256)}),l=xe(e,new E(1,1),new H({map:c,transparent:!0,depthWrite:!1}),0,.012,0);l.rotation.x=-Math.PI/2;let p=ke(2048,512,(h,g,y)=>{h.fillStyle="#283549",h.fillRect(0,0,g,y),h.fillStyle="#b6e8f1",h.font="italic 950 215px Arial",h.fillText("NIGHTLINE",82,293,1480),h.fillStyle="#a9b8d0",h.font="bold 58px Arial",h.fillText("T E H E R A N     /     S E O U L      •      M O B I L I T Y",108,398,1270),h.fillStyle="#caff55",h.font="italic 900 292px Arial",h.fillText("02",1590,354,377),h.fillStyle="#0e18252e";for(let k=0;k<512;k+=24)h.fillRect(0,k,g,4)}),f=new H({map:p});for(let h=0;h<4;h++){let g=new _;g.rotation.y=h*Math.PI/2,r.add(g),Q(g,0,4,-8.4,16.8,9,.25,2108994),xe(g,new E(10.6,2.65),f,0,2.86,-8.21);for(let y=-8;y<=8;y++)Math.abs(y)>=6&&(Q(g,y,3,-8,.27,6,.42,1253684),Q(g,y,2,-7.77,.046,3.63,.027,y%2?o:n)),Q(g,y,.4,-8,.981,.8,.48,1054501),Q(g,y,.397,-7.74,.55,.041,.023,a);for(let y=-7;y<0;y+=2.1)Q(g,0,5.5,y,14,.142,.366,1515314),Q(g,0,5.414,y,12,.037,.189,n);Q(g,0,1.146,-8.11,16,.045,.11,o),Q(g,0,4.441,-8.025,16,.102,.14,n),Ee(g)}Ee(r);let u=new _;e.add(u);let d=ke(1024,1024,(h,g,y)=>{let k=h.createRadialGradient(g*.62,y*.46,15,g*.55,y*.5,g*.56);k.addColorStop(0,"#516375"),k.addColorStop(.45,"#2a3c50"),k.addColorStop(1,"#0c1224"),h.fillStyle=k,h.fillRect(0,0,g,y);let v=h.createLinearGradient(0,0,g,y);v.addColorStop(0,"rgba(89,170,183,.32)"),v.addColorStop(.54,"rgba(120,190,219,0)"),v.addColorStop(1,"rgba(242,156,114,.19)"),h.fillStyle=v,h.fillRect(0,0,g,y)}),m=xe(e,new E(2,2),new H({map:d,depthTest:!0,depthWrite:!0}));m.renderOrder=-100;let x=[];function b(h){l.material.map=h==null?c:x[h]??(x[h]=Is(h))}return{scene:e,camera:t,turntable:u,shadow:l,shell:r,lamps:i,sweep:m,setGround:b}}function Ns(e,t,o,n,a){let r=null,i=0,s,c=0,l=0,p=null,f=0,u=Tr(),d=N("turntable"),m=wr(d),x,b,h=0,g=0,y=[],k=!1,v=0,S=[...N("carView").children],T=new F,C=new F,q=new F(0,1,0);function L(M){v=M,M===6&&(g=0),c=[2.42,Math.PI-.288,1.934,-.054,.329,-2.12,0][M],l=[.245,.157,.134,.286,.213,.013,.175][M];for(let[j,A]of S.entries())A.setAttribute("aria-pressed",j===M?"true":"false");N("dragText").textContent=M===6?"좌우로 드래그  ·  A D 조향  ·  S 정렬":M===3?"드래그해서 실내 둘러보기":"드래그해서 차량 둘러보기",f=performance.now()}for(let[M,j]of S.entries())j.onclick=()=>L(M);let w=!1,z,I=!0,R=!1,B=!1,J=0,K=0,Y=0,V=1,W,G,ae,ve=N("broadcast"),Be=N("airSay"),ie=N("airNo"),de=-1,at=-1,Ne=-1;function mo(M){if(ve.hidden!==!M&&(ve.hidden=!M),!M)return;at!==M.idx&&(at=M.idx,Ne=-1,ve.setAttribute("aria-label",M.text+"　다음 대사"),Be.replaceChildren(...Array.from(M.text,$=>{let ee=document.createElement("span");return ee.textContent=$,ee})));let j=M.listening?"수신 대기":"송신 0"+(M.idx+1);ie.textContent!==j&&(ie.textContent=j,ve.classList.toggle("listening",M.listening)),M.index!==Ne&&(Be.children[Ne]?.classList.remove("saying"),Ne=M.index,Be.children[Ne]?.classList.add("saying"));let A=Math.round(M.progress*400);de!==A&&(de=A,ve.style.setProperty("--read",A*.25+"%"))}ve.onclick=()=>{!w||K!==3||(Y=f0[(d0(Y).idx+1)%f0.length].start+.06)};let Kt=new Map;N("retryIsol").onclick=()=>z.retry();function xo(){let M=z.uniform==="ready",j=z.uniform==="fallback";N("retryIsol").hidden=!j;let A=N("gearApply");A.disabled=!M;let $=j?"불러오기 실패":M?G?"의상 적용 후 돌아가기":"장비 적용":W?.look?"의상을 불러오는 중…":"한이솔을 불러오는 중…";A.textContent!==$&&(A.textContent=$);let ee=R?"심야선 복구반　·　고층 구조 장비":B?"심야선 통신 복구반　·　작업복":z.uniform==="loading"?"219 기동복을 불러오는 중":z.uniform==="fallback"?"연결을 확인하고 다시 시도하세요":W?.look?ua[W.look]:W?(W.top==="tee"?"반팔 티":"스포츠 브라")+"　/　"+{base:"기본 쇼츠",leggings:"레깅스",denim:"청바지",skirt:"치마"}[W.bottom]:"통신 복구반　·　재킷과 레깅스";N("profession").textContent!==ee&&(N("profession").textContent=ee)}function Bt(M,j=!1){R=M,B=j;let A=R?"ascent":B?"work":"unit";Kt.has(A)||Kt.set(A,n().runner(R,B)),z=Kt.get(A),z.outfit(W),r.turntable.clear(),r.turntable.add(z.root),xo()}let ue=["frameRack","paceRack","gearRack","moodRack"];function Me(){if(G){N("ridePose").setAttribute("aria-pressed",!!G.clip),N("scanLook").setAttribute("aria-pressed",G.scanning);for(let M of["look","top","bottom","section"])for(let j of N("gearPage").querySelectorAll("[data-"+M+"]"))j.setAttribute("aria-pressed",j.dataset[M]===(M==="section"?ae:W?.[M]));N("baseSet").setAttribute("aria-pressed",W?.top==="sport"&&W.bottom==="base"),N("uniformSet").setAttribute("aria-pressed",!W)}m.show(w&&K===4),ve.hidden=!w||K!==3,N("dragText").hidden=!ve.hidden,d.classList.toggle("airing",!ve.hidden);for(let[M,j]of ue.entries())for(let[A,$]of[...N(j).children].entries())$.setAttribute("aria-pressed",A===[V,G?.scanning||G?.clip?-1:J,W?-1:R?2:B?3:I?0:1,K][M]?"true":"false")}for(let[M,j]of ue.entries())for(let[A,$]of[...N(j).children].entries())$.onclick=()=>{M===0&&(V=A),M===1&&G&&(G.scanning=!1,G.clip=null),M===1&&(J=A,Y=0,A&&(V=0)),M===2&&(W=null,z.outfit(null),I=A===0,(R!==(A===2)||B!==(A===3))&&(Bt(A===2,A===3),V=0,J=0,Y=0)),M===3&&(K=A,Y=0,V=Math.max(2,V),J=0),K===4&&(M===1&&A>0?K=0:(c=Math.PI,l=0,(M===3||M===2)&&(V=3))),f=performance.now()+3400,Me()};function wt(){G={scanning:!1};for(let M of N("adjust").querySelectorAll("input"))M.value=M.defaultValue,M.oninput();c=Math.PI,l=0,K=J=Y=0,Me()}function go(M){ae=M,G.clip=null,N("gearPage").scrollTop=0,N("gearPage").dataset.panel=ae,ae==="face"?(J=0,G.scanning=!1,V=3):(V=0,K>=3&&(K=0)),Me()}function Pe(M){let j=M?"캐릭터 관찰실":"테헤란 차고";if(N("roomName").textContent=j,N("inspectMode").hidden=M,N("showroom").ariaLabel=j,N("gearPage").classList.toggle("lab",M),N("gearPage").scrollTop=0,N("gearApply").textContent=M?"의상 적용 후 돌아가기":"장비 적용",!M){G=null;return}I=!1,Bt(!1),wt(),go("face")}N("visitLab").onclick=()=>Pe(!0);for(let M of N("labTabs").children)M.onclick=()=>go(M.dataset.section);for(let[M,j]of[...N("orbitRack").children].entries())j.onclick=()=>{c=[Math.PI,Math.PI*1.5,0,5.56][M],l=M===3?-.32:0,M===3&&(V=3),K===4&&(K=0),Me()};for(let M of N("adjust").querySelectorAll("input"))M.oninput=()=>{let j=M.id.slice(3).toLowerCase(),A=j==="turn"||j==="nod";G[j]=Number(M.value)*(A?Math.PI/180:.01),M.nextElementSibling.value=M.value+(A?"°":"%"),(j==="jaw"||j==="gaze")&&K>=3&&(K=0,Me())};N("labReset").onclick=wt,N("scanLook").onclick=()=>{G.clip=null,G.scanning=!G.scanning,Y=J=K=0,G.scanning&&(V=2),Me()},N("ridePose").onclick=()=>{G.scanning=!1,G.clip=G.clip?null:"ride",Y=J=K=V=0,l=0,c=G.clip?Math.PI*1.39:Math.PI,Me()};function Le(M){W=M,z.outfit(M),V=0,l=0,Me()}let mn={top:"sport",bottom:"base"};for(let M of N("wardrobe").querySelectorAll("[data-top],[data-bottom]"))M.onclick=()=>Le({...W?.top?W:mn,...M.dataset});for(let M of N("lookRack").querySelectorAll("[data-look]"))M.onclick=()=>Le({look:M.dataset.look});N("baseSet").onclick=()=>Le(mn),N("uniformSet").onclick=()=>Le(null);function bo(M){Pe(!1),w=M,w||m.show(!1),ve.hidden=!w||K!==3,N("dragText").hidden=!ve.hidden,d.classList.toggle("airing",!ve.hidden),N("gearPage").hidden=!w,N("carPage").hidden=w,N("inspectMode").textContent=w?"차량 보기　↗":"한이솔 보기　↗",N("inspectMode").ariaLabel=w?"차량 보기":"한이솔 인물 보기",N("dragText").textContent=w?"드래그해서 둘러보기":"드래그해서 차량 둘러보기",f=performance.now(),w?(Bt(R,B),c=Math.PI+(K===4?0:.281),l=K===4?0:.016,r.turntable.clear(),r.turntable.add(z.root),r.setGround(null),r.shadow.scale.set(.88,1.11,1),Me()):(L(0),_o())}N("inspectMode").onclick=()=>bo(!w),N("gearApply").onclick=()=>Tt(!0);function _o(){let M=i,j=Qt[M],A=o(M);v||(c=[2.42,.82,2.42,.82,2.42,.82,2.42,.82,2.42,.82][M]);let $=++h;b=x=null,r.turntable.clear();let ee=N("carChoose");ee.disabled=!0;let D=()=>{if($!==h||w||N("showroom").hidden)return;let Se=A.root.clone(!0);for(let Ie of Se.getObjectsByProperty("name","driver close"))Ie.removeFromParent();Se.traverse(Ie=>{["grip","driver arms","driver street"].includes(Ie.name)&&(Ie.visible=!1),["knuckle","rolling","steering","coach"].includes(Ie.name)&&Ie.rotation.set(0,0,0)}),Se.position.set(0,.012,0),Se.rotation.set(0,0,0),Se.visible=!0,r.turntable.add(Se),b=Se.getObjectByName("steering"),ee.disabled=!1,ee.textContent=k?"장비와 차량 함께 적용":"이 차량 선택"},$t=()=>{$!==h||w||N("showroom").hidden||(ee.textContent="차량 다시 불러오기",ee.disabled=!1)};r.setGround(M),r.shadow.scale.set(j.width*1.7,j.length*1.37,1),N("carName").textContent=j.name,k=B!==!!t.classic||R!==!!t.climb||I!==(t.helmet!==!1),ee.textContent="차량을 불러오는 중",A.loaded?D():A.ready.then(D,$t),N("carCode").textContent=j.code,N("carInfo").textContent=j.summary,N("carIndex").textContent=String(M+1).padStart(2,"0")+"   /   "+Qt.length,N("vehicleSpecs").innerHTML=[["길이",j.length.toFixed(2)+" m"],["주행 상한",Math.round(j.top*3.6)+" km/h"],["부스트 상한",Math.round(j.boost*3.6)+" km/h"]].map(([Se,Ie])=>"<div><span>"+Se+"</span><b>"+Ie+"</b></div>").join("");let yo=N("swatches");yo.replaceChildren();for(let[Se,[Ie,U]]of j.colors.entries()){let mt=document.createElement("button");mt.style.setProperty("--paint",Ls(U)),mt.title=Ie,mt.setAttribute("aria-label",Ie),mt.onclick=()=>{s[i]=Se,Ho()},yo.appendChild(mt)}Ho()}function Ho(){let M=i,j=s[M];o(M).paint.color.setHex(o0(M,j)),N("colorName").textContent=Qt[M].colors[j][0];for(let[A,$]of[...N("swatches").children].entries())$.setAttribute("aria-pressed",A===j?"true":"false")}function we(M=!1,j,A=!1){u.reset(),Y=0,r||(r=qs()),i=j??t.vehicleId,s=[...t.paint],c=.82,l=.245,f=performance.now(),N("showroom").hidden=!1,document.body.classList.add("inGarage"),N("hud").inert=!0,W=A?null:t.outfit,I=!A&&t.helmet!==!1,R=A||!!t.climb,B=!R&&!!t.classic,k=!1,J=0,K=0,V=1,bo(M),A&&L(5)}function Tt(M){if(M&&w&&z.uniform!=="ready")return;if(M&&!w&&!b){N("carChoose").disabled||(o(i).load(),_o());return}if(N("showroom").hidden)return;M&&((w||k)&&(t.helmet=I,t.climb=R,t.classic=B,t.outfit=R||B?null:W),w||(xa(t,i),t.paint=s),t.save(t,w?"crew":"vehicle"));for(let A=0;A<Qt.length;A++)o(A,!1)?.paint.color.setHex(o0(A,t.paint[A]));N("showroom").hidden=!0,document.body.classList.remove("inGarage"),N("hud").inert=!1,r.turntable.clear(),e.setViewport(0,0,innerWidth,innerHeight),p=null;let j=k&&!w?R?"등강복":B?"기존 작업복":I?"현장 헬멧":"무전 이어셋":"";for(let A of y)A?.torso.removeFromParent();x=null,a(M,w,j)}function Ft(M){if(w){V=(V+M+5)%5,Me();return}i=(i+M+Qt.length)%Qt.length,_o()}N("carPrev").onclick=()=>Ft(-1),N("carNext").onclick=()=>Ft(1),N("carChoose").onclick=()=>Tt(!0),N("carBack").onclick=()=>Tt(!1);function xn(M){N("poseHold").getAttribute("aria-pressed")!=="true"&&u.control("KeyP");let j=M===0?0:P(Math.sin(g*1.28)+M,-1,1);g=Math.asin(j)/1.28}d.onpointerdown=M=>{M.target.closest("button")||p||M.button!==0||(d.setPointerCapture(M.pointerId),m.active&&m.aim(M),p={id:M.pointerId,x:M.clientX,y:M.clientY})},d.onpointermove=M=>{if(!p||M.pointerId!==p.id)return;if(m.active)return m.aim(M);if(!w&&v===6){M.clientX!==p.x&&xn((M.clientX-p.x)*3.4/d.clientWidth),l=P(l+(M.clientY-p.y)*.002,-.02,.38),p.x=M.clientX,p.y=M.clientY;return}c+=(M.clientX-p.x)*.009;let j=!w&&v===3;l=P(l+(M.clientY-p.y)*.0045,w||j?-.375:.045,w?.565:1.07),j&&(c=P(c,-1.33,1.33)),p.x=M.clientX,p.y=M.clientY,f=performance.now()+3100},d.onlostpointercapture=d.onpointercancel=d.onpointerup=M=>{M.pointerId===p?.id&&(p=null)};function En(M){if(!u.control(M)&&!(m.active&&m.key(M))){if(!w&&v===6&&["KeyA","KeyD","KeyS"].includes(M))return xn(M==="KeyS"?0:M==="KeyA"?-.18:.18);(M==="ArrowLeft"||M==="KeyA")&&Ft(-1),(M==="ArrowRight"||M==="KeyD")&&Ft(1),(M==="Escape"||M==="KeyG")&&Tt(!1),M==="KeyH"&&bo(!w),M==="Enter"&&Tt(!0)}}function Fn(M,j,A){if(!r||N("showroom").hidden||u.reviewing)return;j=u.tick(j),!p&&A&&M-f>2e3&&!w&&!v&&(c+=j*.118);let $=d.getBoundingClientRect(),ee=$.width/$.height,{camera:D,turntable:$t,shadow:yo}=r;D.aspect=ee;let Se=!w&&v===5;r.scene.userData.occupant=Se;let Ie=!w&&v===6,U=Do[i];if(!w&&b){let ce=$t.children[0],We=v===2;g+=j;let it=(A||p||N("poseHold").getAttribute("aria-pressed")==="true")&&(Se||Ie||We||v===3)?Math.sin(g*1.28)*(Ie?1:.55):0;if(Ba(b,U,it),ma(ce,U,Math.tan(it*.41)/U.wheelbase,We&&A?j*.83:0),!x&&(Se||Ie||U.bike||v===3||n().hasIsol())){let Ve=new F(...U.origin),St=b.parent.parent,zt=R?1:B?0:2;x=y[zt]??(y[zt]=n().driver(St,Ve,R,B)),x.torso.position.copy(Ve),St.add(x.torso)}x&&(x.torso.visible=x.ready,x.update(j,it,I,W,b))}if(w){xo();let ce=[3.67,1.589,.884,1.143,1.204][V],We=[J===4?.975:.5,.405,.184,.152,.074][V],rt=[J===3?1.35:1.19,.48,.235,.172,.061][V],it=J===3?1.052:.877;if(!V&&$.height<480){let Vt=Math.min(.29,65/$.height),st=.072,eo=J===3?2.24:1.86;rt=Math.max(rt,eo/(2*(1-Vt-st))),it=eo*.5+Math.max(rt,We/ee)*(st-Vt)}D.fov=2*Math.atan(Math.max(rt,We/ee)/ce)*180/Math.PI,Y+=j;let Ve=null;if(J===3){let Vt=Y,st=(Vt%2.12-.618)*60,eo=Math.floor(Vt/2.12)%2?1:-1;Ve={jump:st<0||st>Va?null:{...Qa(st),lead:eo}}}if(w&&(z.root.position.x=0),J===4){let Vt=Y,st=(Vt%1.337-.318)*60,eo=Math.floor(Vt/1.337)%2?1:-1;Ve={dodge:st>0&&st<za?Ca(st,eo):null};let t0=P((st-4)/22,0,1);z.root.position.x=(t0*t0*(3-2*t0)-.5)*.56*eo}let St=K===3?d0(Y):null,zt=m.active?m.tick(j):null;zt&&(Ve={fixation:zt}),St&&(mo(St),Ve={...Ve,voice:St}),G&&(Ve={...Ve,lab:{...G,mood:K<3?[0,-1,1][K]:null,scan:G.scanning?Y:null,time:Y}}),z.update(j,[0,2.35,6.35,5.33,0][J],0,I,St?.expression??(zt?-zt.interest*.24:[0,-1,1][K]),St?.gaze??zt?.look??[0,.45,-.36][K],St?.jaw??G?.jaw??0,0,Ve),$t.rotation.y=c,V>=2?(C.set(0,V===4?.001:-.008,V===4?-.081:V===3?-.012:-.016),z.head.localToWorld(C)):V===1?(C.set(0,.397,-.024),z.body.localToWorld(C)):C.set(0,it,0),D.position.copy(C),D.position.z+=ce*Math.cos(l),D.position.y+=ce*Math.sin(l),D.lookAt(C)}else if(Se){let ce=U.bike?1.75:.68;T.fromArray(U.face),T.y-=U.bike?.12:.071,T.applyAxisAngle(q,c),D.position.copy(T),D.position.z+=ce*Math.cos(l),D.position.y+=ce*Math.sin(l),D.fov=Math.atan(Math.max(U.bike?.46:.34,(U.bike?.51:.39)/ee)/ce)*360/Math.PI,D.lookAt(T)}else if(Ie){let ce=U.bike?.43:.41;T.fromArray(U.hub),D.position.copy(T),D.position.y+=ce*Math.sin(l+(U.bike?.84:.3)),D.position.z+=ce*Math.cos(l+(U.bike?.84:.3)),D.lookAt(T),D.fov=Math.atan(Math.max(.253,(U.bike?.45:.31)/ee)/ce)*360/Math.PI}else if(v===3)D.fov=P(Math.atan(1.228/ee)*360/Math.PI,70,100),D.position.fromArray(U.eye),D.position.x+=U.bike?0:.128,D.rotation.set(-l,-c,0,"YXZ");else if(v){let ce=v===2,We=v===1,rt=ce?U.radius*1.81:U.height*.82,it=ce?U.radius*2.25:U.width*.94,Ve=ce?1.86:U.length>7?6.4:4.25;T.set(ce?-U.frontTrack:0,ce?U.radius+.056:U.height*.5,ce?U.front:(We?-1:1)*U.length*.43).applyAxisAngle(q,c),D.position.copy(T),D.position.z+=Ve*Math.cos(l),D.position.y+=Ve*Math.sin(l),D.fov=Math.atan(Math.max(rt,it/ee)/Ve)*360/Math.PI,D.lookAt(T)}else{let ce=U.length>7,We=ce?14:U.bike?4.5:Math.min(7.15,4.42/Math.max(.001,Math.sin(l))),rt=U.bike?.84:U.height*.51,it=U.bike?1.47:U.length*.5+.78;D.fov=2*Math.atan(Math.max(it/ee,rt+.88+Math.sin(l)*it*.52,ce?3.74:0)/We)*180/Math.PI,D.position.set(0,rt+Math.sin(l)*We,Math.cos(l)*We),D.lookAt(0,rt,0)}let mt=w&&(!!G||V>=1||R),$n=!w&&U.length>7;if(r.shell.scale.setScalar($n?2.35:1),r.scene.fog.near=$n?20:9,r.scene.fog.far=$n?49:27,r.shell.visible=!mt,r.sweep.visible=mt,r.shadow.visible=!mt||w&&V===0,mt){let ce=V===0?5.6:4,We=Math.tan(Math.PI*D.fov/360)*ce;r.sweep.quaternion.copy(D.quaternion),r.sweep.position.copy(D.position).addScaledVector(D.getWorldDirection(new F),ce),r.sweep.scale.set(We*Math.max(1,ee)*1.001,We*1.001,1)}let[da,ha,e0]=r.lamps;da.position.set(...w?[4.6,6.7,6.92]:[6,12,3]),da.intensity=w?2.32:2.43,ha.position.set(...w?[-5,3,-3]:[-8,6,-4]),ha.intensity=w?2.55:2.03,e0.position.set(...w?[-4,1.8,6.7]:[2,3,-7]),e0.color.setHex(w?16772837:16758446),e0.intensity=w?1.4*(G?.light??1):1.24,D.updateProjectionMatrix(),$t.rotation.y=!w&&(v===3||Ie)?0:c,yo.rotation.set(-Math.PI/2,0,c,"YXZ"),e.setViewport(0,innerHeight-$.bottom,$.width,$.height),e.info.reset(),e.render(r.scene,D),u.capture(e,r,$,w?"Isol":U.key)}return{enter:we,command:En,draw:Fn,previewWheel(){L(6)},previewCharacter(M){if(w){if(I=!1,M==="lab"||M==="closet"){Pe(!0),M==="closet"&&go("closet");return}Bt(M==="ascent"),M==="gear"&&(J=1),M==="motion"&&(J=3,Y=.914,u.control("KeyL"),u.control("KeyL")),M==="unit"&&(J=0,K=0),M==="radio"&&(K=3),M==="gaze"&&(K=4),V=M==="eyes"?4:M==="gaze"||M==="isol"||M==="motion"||M==="radio"?3:0,R||(c=Math.PI+(M==="gear"?.667:.193),l=.013),K===4&&(c=Math.PI,l=0),Me()}},get display(){return r?.turntable.children[0]},get inspecting(){return w?z:null},get open(){return!N("showroom").hidden}}}var Wn=3.39,w0=6.98,qe=9.6,Dt=2226,so=2441,On=2486,Qe={station:{name:"승강기",lane:5.76,side:-1},shuttle:{name:"막차",lane:13.44,side:1}},yt=e=>e==="station"?"shuttle":"station",ro=(e,t)=>({x:X(e)-t,z:e,lane:-t}),Ut=e=>X(e.z)-e.x<qe?"station":"shuttle",Sr=e=>e&&e.index<3,Gn=e=>e.echo.truck.z-e.z,kt=e=>-e.truck.lane;function zr(e){let{index:t,perfect:o,retries:n,faults:a}=e.echo;t>0&&(e.echoSave={version:1,index:t,perfect:o,retries:n,faults:a,z:e.echo.z,elapsed:e.time,collisions:e.mission.collisions}),e.save(e)}function Cr(e,t=!1){let o=e.echo,n=Te[o.index],a=o.z??n?.start??1942;e.place(a,n?-5.76:-9.6,Math.PI+Ue(a));let r=a+83;Object.assign(o,{phase:n?"seek":"route",truck:{...ro(r,qe),v:12,a:Math.PI+Ue(r)},hold:0,readTime:0,passed:0,buffer:0,age:0,off:0,flash:0,primary:null,both:!1,wrong:0,message:"",cruise:!1,contact:0,warned:!1,openTime:0,origin:a,lean:null,tracking:0,cached:0}),e.charge=n?26:80,e.moving=!1,Ar(o),t&&e.say(...n?.line||["control","왼쪽 승강기, 오른쪽 막차. 먼저 켤 쪽으로 달려."])}function Pr(e,t=null){let o=La(t);e.newRun(),e.stage=7,e.echo={...o||Pa(),continued:!!o},e.time=e.echo.elapsed,e.mission.collisions=e.echo.collisions,Cr(e)}function io(e,t,o=1.85){e.message=t,e.flash=o}function Qn(e,t="저장한 신호부터 다시 출발합니다"){let o=e.echo;o.retries++,o.attempted=!0,Cr(e,!0),io(o,t,2.5),zr(e)}function Lr(e){let t=e.echo;return Jt(t)||t.phase==="done"?null:t.phase==="home"?ro(On,Qe[t.both?yt(t.primary):t.primary].lane):t.phase==="bonus"?ro(so,Qe[yt(t.primary)].lane):t.phase==="route"?ro(Dt,Qe[Ut(e)].lane):t.phase==="return"?ro(e.z+47,t.returnLane):t.phase==="pass"?ro(t.truck.z+11,qe+3.84*Te[t.index].side):ro(t.truck.z-21,kt(t))}function Ir(e){let t=e.echo;return Jt(t)?"건너뛰기":t.phase==="ready"?"접속":t.phase==="pass"?"추월 중":t.phase==="return"?"재탐색":t.phase==="seek"?"수신 중":"전력 전송"}function T0(e){let t=e.echo;if(Jt(t))return qr(e);if(t.phase==="seek"&&t.hold>.66){t.buffer=.55;return}if(t.phase!=="ready"){t.phase==="seek"&&io(t,"발신차 뒤 12~51m에서 신호 수신",1.5);return}t.phase="pass",t.turnTime=1/0,t.readTime=0,t.passed=0,t.buffer=0,t.wrong=0,e.effect("pickup")}function As(e){let t=e.echo,o=P(68+t.perfect*7+(t.both?11:0)-Math.min(18,t.faults*3+t.retries*6)-Math.min(12,e.mission.collisions*3),20,100);return{total:o,rank:o>=96?"S":o>=84?"A":o>=72?"B":"C"}}function qr(e){let t=e.echo;t.phase="done",e.place(Ao,Ln,Math.PI+Ue(Ao)),t.rating=As(e),e.stage=4,e.s[3]=0,e.boostTime=0,e.radio=null,e.heat=0,e.echoSave=null,e.reward(12,!0),e.reward(t.primary==="station"?13:14,!0),t.both&&e.reward(15,!0),t.perfect===3&&!t.retries&&!e.mission.collisions&&!t.faults&&e.reward(16,!0),!t.continued&&!t.retries&&(e.echoBest=Math.min(e.time,e.echoBest||1/0)),e.echoScore=Math.max(e.echoScore||0,t.rating.total),e.completed=!0,e.save(e),e.effect("finish")}function js(e){let t=e.echo,o=t.readTime<=4.65&&!t.attempted&&t.openTime<2.6&&t.turnTime<1.02;t.z=Math.floor((e.z-9)/5)*5,t.index++,o&&t.perfect++,t.attempted=!1,t.phase=t.index===3?"route":"return",t.returnLane=qe+3.84*Te[t.index-1].side,t.age=0,t.tracking=t.cached=0,t.hold=t.readTime=t.openTime=0,e.effect("pickup"),Yo(e,t.index===3?65:21),io(t,(o?"정밀 복사":"기록 복구")+"  ·  "+t.index+" / 3"),t.index===3?e.say("isol","반복 호출을 끊었어. 남은 전기로 승강기나 막차를 살릴 수 있어.",5):e.say(...Te[t.index].line,6),zr(e)}function M0(e,t){let o=e.echo;o.faults++,o.attempted=!0,o.phase="return",o.returnLane=X(e.z)-e.x<qe?5.76:13.44,o.age=0,o.hold=o.readTime=o.openTime=0,o.buffer=0,io(o,t,2.3),e.effect("miss")}function Rs(e,t){let o=X(e.z)-e.x;if(t.phase==="route")e.z>=Dt&&(t.primary=Ut(e),t.phase=t.perfect>=2?"bonus":"home",e.effect("pickup"),io(t,Qe[t.primary].name+" 전력 연결"),t.phase==="bonus"?e.say("control","전기가 더 남았어! 반대쪽에도 불을 켤 수 있어.",4.45):e.say("control","먼저 연결한 쪽부터 들어왔어. 나머지는 복구반에 맡겨.",4.3));else if(t.phase==="bonus"&&e.z>=so)t.both=Math.abs(o-Qe[yt(t.primary)].lane)<=2.33,t.phase="home",t.both&&(io(t,"두 회선 모두 복구"),e.effect("pickup"));else if(t.phase==="home"&&e.z>=On){let n=P(e.s[3],21,61);t.phase="parking",t.arrival={z0:e.z,speed:n,lane:e.x-X(e.z),elapsed:0,duration:2*(Ao-e.z)/n},e.radio=null,e.boostTime=0,e.heat=0,e.hit=0}}function Nr(e){let t=e.echo,o=t.arrival;if(o.elapsed+=O,e.sim.run(0,0,!0,!1,e.x-X(e.z)),t.phase==="parking"){let n=P(o.elapsed/o.duration,0,1),a=1-(1-n)*(1-n),r=o.z0+(Ao-o.z0)*a,i=jr(a),s=o.lane+(Ln-o.lane)*i,c=(Ln-o.lane)*6*a*(1-a)/(Ao-o.z0);e.s.set([X(r)+s,r,Math.PI+Ue(r)-Math.atan(c),o.speed*(1-n),0]),n>=1&&(t.phase="call",o.elapsed=0,e.effect("door"))}else o.elapsed>w0?qr(e):o.elapsed>Wn&&!o.replied&&(o.replied=!0,e.effect("radio"))}function Ar(e){let t=Te[e.index];if(e.lean=null,!t||!e.index)return;let o=Math.max(e.truck.z+26,t.open-286),n=t.open-17;n-o>131&&(e.lean={a:o,b:n,sign:e.index===1?1:-1})}function jr(e){return e=P(e,0,1),e*e*(3-2*e)}function an(e,t=e.truck.z){let o=e.lean;if(!o||t<=o.a||t>=o.b)return qe;let n=Math.min((o.b-o.a)*.355,62);return qe+o.sign*3.84*jr(Math.min(t-o.a,o.b-t)/n)}function Ks(e,t,o,n){let a=t.truck,r=a.z-e.z,i=X(e.z)-e.x-kt(t),s=t.phase==="return",c=s?Math.max(o.speed+8,e.s[3]+15):o.speed;!s&&r>91&&(c=Math.max(4,o.speed-(r-91)*.34)),s&&r>20&&(c=Math.max(o.speed,e.s[3]+(37-r)*.56)),s&&r<0&&Math.abs(i)<2.36&&(c=Math.min(c,Math.max(0,e.s[3]-(r+10)*1.6))),a.v+=P(c-a.v,-17*n,(s?13:6)*n);let l=a.x,p=a.z,f=a.a;a.z+=a.v*n,a.lane=-an(t),a.x=X(a.z)+a.lane;let u=(X(a.z+.2)-an(t,a.z+.2)-X(a.z-.2)+an(t,a.z-.2))/.4;a.a=Math.PI-Math.atan(u);let d=Math.hypot(a.z-p,a.x-l);a.travel=(a.travel||0)+d,a.steer=d>.012?P(Math.atan(3.469*be(f,a.a)/d),-.48,.48):0,i=X(e.z)-e.x+a.lane;let m=a.z-e.z,x=Math.abs(i);if(x<2.16&&Math.abs(m)<5.36){if(x>1.63||Math.abs(m)<4.88){let b=Math.sign(i)||1;e.s[0]=X(e.z)+a.lane-b*2.18,e.lane=Wa(a.lane-b*3.84),t.contact||p0(e,4.1)}else if(m<0)a.z=e.z-5.39,a.v=Math.min(a.v,Math.max(0,e.s[3]-.6)),a.x=X(a.z)+a.lane;else{e.s[1]=a.z-5.39;let b=e.s[3];e.s[3]=Math.min(e.s[3],a.v-.5),t.contact||p0(e,b-a.v)}t.contact=.45}t.contact=Math.max(0,(t.contact||0)-n)}function Rr(e,t){let o=e.echo;if(o.cruise=!1,!Sr(o))return t;let n=o.truck,a=n.z-e.z,r=Math.abs(X(e.z)-e.x-qe);if(!e.steeringAssist||t.brake||t.gas<0||Math.abs(be(e.a,Math.PI+Ue(e.z)))>.42)return t;let i=o.phase==="ready"||o.phase==="seek",s=a>0&&a<83,c=i&&s?n.v+(a-28)*.51:o.phase==="pass"&&r<2.12?n.v+Math.max(0,(a-11)*.66):o.phase==="return"?Te[o.index].speed+4:1/0;return e.s[3]>c&&e.s[3]>1?(e.s[3]=Math.max(1,c,e.s[3]-24*O),o.cruise=!0,e.boostTime=0,{...t,gas:0,boost:!1}):t}function Kr(e){let t=e.echo;if(!e.moving)return;if(t.flash=Math.max(0,t.flash-O),t.age+=O,t.age<=O&&t.index===0&&!t.retries&&e.say(...Te[0].line,6),t.age<=O&&t.continued&&t.index>0&&!t.began&&e.say(...Te[t.index]?.line||["control","삼성역 쪽에 전력을 보내. 왼쪽은 승강기, 오른쪽은 막차야."]),t.began=!0,Math.abs(X(e.z)-e.x)>18||e.z<t.origin-138?t.off+=O:t.off=0,t.off>5.5)return Qn(e,"발신 구역 이탈  ·  저장 지점에서 출발");if(!Sr(t)){t.age>5.15&&t.phase==="route"&&!t.warned&&(t.warned=!0,e.say("control",t.perfect>=2?"정밀 복사 덕에 두 곳 다 가능해. 하나를 켜고 반대 차로로 넘어가.":"왼쪽은 승강기, 오른쪽은 막차. 먼저 살릴 쪽으로 들어가.",5.85)),Rs(e,t);return}let o=Te[t.index];Ks(e,t,o,O);let n=Gn(e),a=X(e.z)-e.x-qe;if(e.z>o.deadline||t.truck.z>o.deadline+68||n>189)return Qn(e,"신호 이탈  ·  이번 기록부터 다시");let r=Math.abs(a+qe-kt(t))<1.86&&n>=12&&n<=51&&e.s[3]>6&&Math.abs(be(e.a,Math.PI+Ue(e.z)))<.38;if(t.phase==="return"){n>29&&(t.phase="seek",t.age=0,Ar(t));return}if(t.phase==="pass")return t.readTime+=O,a*o.side>1.04&&t.turnTime===1/0&&(t.turnTime=t.readTime),a*o.side>2.1&&a*o.side<5.65&&Math.abs(n)<7&&(t.passed+=O),n<-6.3?t.passed>.21&&a*o.side>1.86?js(e):M0(e,"반대쪽을 지났어요  ·  다시 수신"):t.readTime>7.5||n>85?M0(e,"시간 초과  ·  다시 수신"):void 0;if(n<1)return M0(e,"신호를 받기 전에 앞질렀어요");if(t.buffer=Math.max(0,t.buffer-O),e.z<o.open){t.lean&&Math.abs(qe-kt(t))>3.2&&r&&(t.tracking+=O,t.tracking>=1.325&&!t.cached&&(t.cached=.86,Yo(e,14),e.effect("pickup"),io(t,"밀착 수신  ·  다음 접속 단축")));return}t.cached>0&&(t.hold=t.cached,t.cached=0),r?t.hold=Math.min(1,t.hold+O/(1.05+.19*t.index)):t.hold=Math.max(0,t.hold-O*.78),t.hold===1?(t.openTime+=O,t.phase!=="ready"&&(e.effect("checkpoint"),t.phase="ready"),t.buffer>0&&T0(e)):t.hold<.63&&(t.phase="seek")}var S0={dual:[["한별","언니, 승강기에서 나왔어. 지금 손전등 보이지?"],["한이솔","하나, 둘, 셋. 찾았다! 별아, 오늘은 같이 타고 가자."]],station:[["박기수","승강기 문이 열렸어요. 마지막 분까지 제가 기다릴게요."],["한이솔","고마워요, 기사님. 저도 막차가 올 때까지 여기 있을게요."]],shuttle:[["한별","우리 막차 왔어! 이제 승강기만 남았지?"],["한이솔","응. 조금만 더 기다려. 내가 그쪽으로 갈게."]]},Bs=Object.fromEntries(Object.entries(S0).map(([e,t])=>[e,Oa(t[1][1],w0-Wn-.16)])),z0=e=>e.both?"dual":e.primary;function Br(e){if(!e.arrival.replied)return null;let t=Ga(Bs[z0(e)],e.arrival.elapsed-Wn);return t.drive?t:null}var C0=e=>document.getElementById(e),Vr=(e,t,o)=>{let n=P((e-t)/(o-t),0,1);return n*n*(3-2*n)},P0=Math.max(.048,Ja(xt.x,xt.z));function Vs(e){let t=e.echo,o=!!e.grove?.film,n=o||e.stage===7&&Jt(t);if(document.body.classList.toggle("last-call",n),C0("callStrip").hidden=!n,!n)return;let a=o?[e.radio?.who==="byeol"?"한별  ·  02:19":"한이솔  ·  02:19",e.radio?.line||""]:t.phase==="parking"?["삼성역 1번 출구",t.both?"두 회선 모두 복구":t.primary==="station"?"승강기 전력 복구":"막차 전력 복구"]:S0[z0(t)][t.arrival.replied?1:0];for(let[r,i]of["callWho","callWords"].entries())C0(i).textContent!==a[r]&&(C0(i).textContent=a[r])}function Qs(e,t,o){let n=t.echo,a=n.arrival.elapsed,{ease:r,end:i,active:s,pitch:c,yaw:l,lean:p}=ar(a),f=n.both?.98:n.primary==="shuttle"?.42:.6,u=.65-.98*r+.54*i;e.root.visible=!0,e.root.position.set(xt.x,P0,xt.z),e.root.rotation.y=-Math.PI-.24,e.update(o,0,0,t.helmet!==!1,(-.45+(f+.45)*r)*(1-.36*i),u,0,0,{voice:Br(n)});let{body:d,head:m,sides:x}=e;d.rotation.set(.012*Math.sin(a*2.65),-.212+.251*r,-.016),m.rotation.set(c,l,p),e.listen(t.helmet!==!1,s),x[0].elbow.rotation.x=.255+.172*s}function Ws(e,t,o){let n=t.echo,a=n.arrival,r=e.aspect,i=r<.99;if(n.phase==="parking"){let d=o?Vr(a.elapsed/a.duration,.01,.97):.5,m=i?1.36:1;e.position.set(t.x+(2.52+2.84*d)*m,2.41+d*1.84,t.z-(6.2+1.87*d)*m),e.lookAt(t.x,.91+d*1.82,t.z+1.16+d*4.09),e.fov=i?63:51;return}let s=a.elapsed,c=o?Vr(s,0,6.42):.5,l=1.59-.416*c,p=.772-.413*c;e.position.set(xt.x-l*Math.sin(p),1.673+P0+.052*(1-c),xt.z+l*Math.cos(p));let f=xt.x+(i?.018:.173)*(1-.57*c);e.lookAt(f,1.429+P0+.12*c,xt.z-.044);let u=(.475-.179*c)*(i?1.52:1);e.fov=360/Math.PI*Math.atan(u/l)}var fe={x:137,z:2462,finish:269},dt=[-1,0,1,null,0,-1,null,0,1,null].map((e,t)=>({x:fe.x+14+12*t,z:fe.z+qo*e,lane:e,jump:e===null})),L0=7.06;function I0(e){e.newRun(),e.stage=8,e.walk=!0,e.car={x:fe.finish+7,z:fe.z+2.7,a:Math.PI/2},e.s.set([fe.x,fe.z,Math.PI/2,0,0]),e.paper={phase:"ready",index:0,hits:0,chain:0,combo:0,precision:0,mask:0,target:0,turn:0,held:!1,queued:0,choice:0,elapsed:0,blink:0,message:"",score:0},e.say("byeol","언니, 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나?",6.6)}function Qr(e){return{ready:"출발",run:"도약",choice:"보내기",sent:"건너뛰기",miss:"재도전"}[e.phase]||"복귀"}function Wr(e){e.paper.phase="run",e.moving=!0,e.say("byeol","광장에 내 편지 숨겨 뒀어. 일곱 조각을 모으면 읽을 수 있어.",4.4)}function Or(e){let t=e.paper;if(t.phase==="ready")return Wr(e);if(t.phase==="run"&&(t.queued=10),t.phase==="miss")return I0(e);if(t.phase==="sent")return Gr(e);if(t.phase==="choice"){if(!t.choice){e.notify("왼쪽이나 오른쪽으로 답장을 먼저 고르세요");return}t.phase="sent",t.elapsed=0,e.say("isol",t.choice<0?"별아, 집에 가자. 내가 오늘 설거지할게.":"한 바퀴만 더 돌까? 이번엔 네가 길을 정해.",3.15),e.effect("pickup")}}function Gr(e){let t=e.paper;t.phase="done",e.paperReplies|=t.choice<0?1:2,e.paperBest=Math.max(e.paperBest,t.score),e.reward(17,!0),t.hits===dt.length&&e.time<23&&e.reward(18,!0),e.paperReplies===3&&e.reward(19,!0),e.radio=null,e.effect("finish"),e.stage=4,e.completed=!0,e.resetCamera=!0}function Zr(e,t){let o=e.paper,n=Math.sign(t.turn||t.dodge||0),a=n&&n!==o.turn;if(o.turn=n,o.phase==="ready"&&t.gas>0&&Wr(e),o.phase==="choice"&&a&&(o.choice=n),o.phase!=="run")return{};a&&(o.target=P(o.target+n,-1,1));let r=dt[o.index],i=t.gas<0,s=r?.x-e.x,c=!!(t.boost||t.brake);c&&!o.held&&(o.queued=10),o.held=c;let l=i?3.86:6.35,p=Math.max(3.86,e.s[3])*.5;o.queued>0&&r?.jump&&s>p&&s<=L0+.26&&(o.queued=60);let f=!1,u=0;if(!e.jump&&!e.dodge){if(o.queued>0)(!r?.jump||s<=p||s>L0+.26)&&(f=!0,o.queued=0);else if(e.physicsTime>=e.nextDodge){let d=fe.z+o.target*qo-e.z;Math.abs(d)>.9&&(u=Math.sign(d))}}return o.queued>0&&o.queued--,{gas:l/6.35,brake:!0,guided:!0,dodge:u,boost:f}}function Jr(e){let t=e.paper;if(t.blink>0&&(t.blink-=O),t.phase==="sent"){let n=t.elapsed;t.elapsed+=O,n<3.15&&t.elapsed>=3.15&&e.say("byeol",t.choice<0?"그럼 난 계란말이. 끝에 바삭한 데는 언니 거야.":"좋아. 다음 모퉁이에서 왼쪽이야. 천천히 가자.",3.75),t.elapsed>6.94&&Gr(e);return}if(t.phase!=="run")return;e.time+=O;let o=dt[t.index];if(o&&e.x>=o.x){let n=Math.abs(e.z-o.z),a=e.jump?.height||0,r=o.jump?a>=.105:n<=.81,i=r&&(o.jump?a>.37:n<.18);r?(t.mask|=1<<t.index,t.hits++,t.chain++,t.combo=Math.max(t.combo,t.chain),i&&t.precision++,t.message=t.chain>1?"연속 "+t.chain+"개":o.jump?"도약 성공":"조각 회수",e.effect("pickup")):(t.chain=0,t.message=o.jump?"선을 넘기 전에 도약":"조각을 놓쳤어요",e.effect("miss")),t.blink=.74,t.index++,t.index===4&&e.say("isol","이거, 네가 접은 파란 비행기잖아.",2.6),t.index===7&&e.say("byeol",t.hits>=6?"거의 다 왔어. 맨 끝에서 하늘 봐.":"노란 선이 가까워지면 뛰어올라 봐.",2.85)}e.x<fe.finish||(t.queued=0,t.blink=0,t.phase=t.hits>=7?"choice":"miss",t.score=t.hits*70+t.precision*15+t.combo*10+Math.max(0,50-Math.round(Math.max(0,e.time-21)*4)),e.s[3]=0,t.phase==="choice"?e.say("byeol","오늘 내 생일 소원은 언니랑 같이 퇴근하는 거야. 이제 어디로 갈까?",8):e.say("byeol","종이가 바람에 흩어졌어. 천천히 가도 괜찮아.",5.2))}function _r(e){let t=e.paper,o="04  /  별의 답장";return t.phase==="ready"?[o,"종이비행기 조각을 따라가세요","10개 중 7개 회수  ·  출발하면 자동 달리기"]:t.phase==="run"?[o+"　"+t.hits+" / 10",t.hits>=7?"편지가 열렸습니다":"조각 "+(7-t.hits)+"개 더 모으기",e.time.toFixed(1)+"초    ·    최장 연속 "+t.combo+"개"]:t.phase==="choice"?[o,"별에게 보낼 답장",t.choice<0?"집에 가자":t.choice>0?"한 바퀴 더":"왼쪽 또는 오른쪽을 선택하세요"]:t.phase==="miss"?[o,"편지에 조각 "+(7-t.hits)+"개가 모자라요","회수 "+t.hits+" / 10   ·   천천히 다시 도전해 보세요"]:[o,"답장을 보냈습니다",t.hits+" / 10    ·    "+t.score+"점"]}function Hr(e,t){let o=e.paper,n=i=>({code:"KeyE",msg:t?i:"E　"+i});if(o.phase==="ready")return n("출발");if(o.phase==="miss")return n("재도전");if(o.phase==="choice")return o.choice?n("보내기"):{msg:"←   답장 선택   →"};if(o.phase!=="run")return null;let a=dt[o.index];if(!a)return null;if(a.jump){if(e.jump)return{msg:"도약 중"};if(o.queued)return{msg:"도약 준비"};let i=a.x-e.x<=L0;return{code:i?t?"KeyE":"ShiftLeft":void 0,msg:i?t?"지금 도약":"Shift　지금 도약":"노란 선에서 도약",urgency:i}}let r=a.lane-o.target;return r?{code:r<0?"KeyA":"KeyD",msg:(r<0?"← 왼쪽":"오른쪽 →")+(Math.abs(r)>1?" 두 번":" 한 번")}:{msg:"그대로 직진"}}function Os(){let e=new ze,t=[],o=[];function n(a,r,i,s){t.push(...a,...r,...i);for(let c=0;c<3;c++)o.push(...s)}for(let a of[-1,1]){let r=[.72,.043,0],i=[-.46,-.164,0],s=[-.43,.033,a*.12],c=[-.571,.144,a*.609],l=[-.26,.147,a*.458],p=[-.59,.208,a*.59];n(r,i,s,[.08,.35,.69]),n(r,s,c,a<0?[.92,1,1]:[.53,.93,1]),n(l,c,p,[.115,.61,.84]),n(r,[-.45,.035,a*.154],[-.44,.051,a*.204],[.21,.61,.82]),n(r,[.1,.057,a*.109],[.145,.078,a*.239],[.25,.88,1])}return e.setAttribute("position",new me(t,3)),e.setAttribute("color",new me(o,3)),e}function Gs(){let e={state:{value:new $e},path:{value:new $e}},t=new ge({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:qn,fragmentShader:`
    varying vec2 U;
    varying vec3 P;
    uniform vec4 state;
    uniform vec4 path;
    float stroke(float d,float r){
      float a=clamp(fwidth(d)*.82,.002,.075);
      return 1.-smoothstep(r-a,r+a,abs(d));
    }
    void main(){
      vec2 p=P.xz-vec2(${fe.x}.,${fe.z}.);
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
    }`}),o=new Z(new E(139,5.59),t);return o.rotation.x=-Math.PI/2,o.position.set(fe.x+65,.047,fe.z),o}function Zs(e){let t=new _,o=new ct(Os(),new H({vertexColors:!0,side:te}),34),n=new ct(new Ma(.874,.028,5,34),new H,12),a=new ct(new lt,new H,26),r=Gs(),i=new Mo,s=new He(7796479),c=new He(16761420),l=new He(12253695),p=new He(7641276),f=[o,n,a];for(let d of f)d.frustumCulled=!1;t.add(...f,r),e.add(t);function u(d,m,x,b,h,g,y,k,v=0,S=0,T=0){let C=d.count++;i.position.set(x,b,h),i.scale.set(g,y,k),i.rotation.set(v,S,T,"YXZ"),i.updateMatrix(),d.setMatrixAt(C,i.matrix),d.setColorAt(C,m)}return(d,m,x)=>{if(t.visible=d.stage===8,!t.visible)return;let b=d.paper,h=dt[b.index],g=r.material.uniforms;x||(m=0),g.state.value.set((h?.x||fe.x)-fe.x,m,+!!h,+!!h?.jump),g.path.value.set((h?.lane||0)*qo,d.x,0,0),r.visible=b.phase!=="sent"&&b.phase!=="choice";for(let y of f)y.count=0;for(let y=b.index;y<Math.min(b.index+3,dt.length);y++){let k=dt[y],v=y===b.index,S=v?1:.67,T=1.15+.1*Math.sin(2.66*m+y);if(k.jump){for(let C of[-1,1])u(a,c,k.x,.47,fe.z+C*2.68,.085,.94,.085),u(a,l,k.x,.925,fe.z+C*2.68,.134,.08,.134);u(a,c,k.x,.185,fe.z,.039,.032,5.34);for(let C of[-1,0,1])u(o,v?c:p,k.x,1.45+.11*Math.sin(3*m+C),fe.z+C*qo,.62,.62,.62,.123*C,2.44,.153)}else u(n,v?s:p,k.x,1.118,k.z,S,S,S,0,Math.PI/2),u(o,v?l:p,k.x,T,k.z,S*.91,S*.91,S*.91,.33*Math.cos(m*2.224),2.19+.27*Math.sin(1.84*m),.18)}if(b.blink>0&&x&&b.mask&1<<b.index-1){let y=.74-b.blink,k=dt[b.index-1];for(let v=0;v<14;v++){let S=v*2.39,T=(1-y/.74)*(.08+.035*(v%3)),C=k.x+y*(d.s[3]*.91+Math.cos(S)*2.6),q=.96+y*(2.74+Math.sin(S*1.57)*1.86)-4.905*y*y,L=(k.jump?d.z:k.z)+Math.sin(S)*(.49+y*2.72);u(o,v%3===1?c:l,C,Math.max(.06,q),L,T,T,T,y*6.15+S,y*4.5+S,S)}}if(b.phase==="run"||b.phase==="ready"){for(let y of[-1,1])u(a,s,fe.finish,1.7,fe.z+y*2.74,.092,3.4,.092);u(a,l,fe.finish,3.38,fe.z,.093,.084,5.56)}else if(b.phase!=="miss"){let y=b.phase==="sent"?b.elapsed:0;for(let k=0;k<b.hits;k++){let v=k*.876+m*.349,S=Math.max(0,y-k*.092),T=Math.sin(v)*(1.7+.15*k)-S*3.39,C=.52*Math.cos(v*1.84)+S*1.59,q=Math.cos(v)*(1.8+.104*k)+b.choice*S*.72,L=k===0?.664:.315;u(o,k%3===0?c:l,d.x+T,2.7+C,d.z+q,L,L,L,.21*Math.sin(v),S>0?Math.PI+.11*b.choice:v+Math.PI*.5,-.214)}}for(let y of f)y.visible=y.count>0,y.visible&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0)}}function Js(e,t,o,n){let a=t.paper;if(a.phase==="choice"||a.phase==="sent"||a.phase==="miss"){let s=n?P(a.elapsed*.184,0,1):0,c=o?4.35:3.515;e.position.set(t.x+c,1.47+s*.61,t.z+c*(.55-.32*s)),e.lookAt(t.x-1.5*s,1.462+1.92*s,t.z+.275*s*a.choice);return}let r=n?(t.jump?.height||0)*.34:0,i=t.z-fe.z;e.position.set(t.x-(o?6.16:4.94),3.19+r,fe.z+i*.485),e.lookAt(t.x+3.54,1.01+r,fe.z+i*.206)}var Yt=7041416,Bo=11846367,Ke=1119270,_s=1250596,Dr=1586256,co=7355076,Zn=12024319,Ur=13945831,q0=5765887;function A0(e,t){let o=[];function n(a,r,i,s,c,l,p,f=0,u=0,d=0,m){let x=m||new lt;x.scale(c,l,p),x.rotateX(f),x.rotateY(u),x.rotateZ(d),x.translate(r,i,s);let b=x,h=new He(a),g=b.attributes.position.count,y=new Float32Array(g*3);for(let k=0;k<g;k++)h.toArray(y,k*3);b.setAttribute("color",new Tn(y,3)),o.push(b)}return n.round=(a,r,i,s,c,l,p,f=.062)=>n(a,r,i,s,1,1,1,0,0,0,Ia(c,l,p,f)),n.finish=()=>{let a=qa(o),r=new Z(a,t);e.add(r);for(let i of o)i.dispose();return o.length=0,r},n}function rn(e,t,o,n,a,r,i,s=0){let c=new Z(new E(a,r),new H({map:i}));c.position.set(t,o,n),c.rotation.y=s,e.add(c)}function N0(e=!1){return ke(768,256,(t,o,n)=>{t.fillStyle="#100e26",t.fillRect(0,0,o,n);let a=" Pretendard, sans-serif";t.fillStyle="#ab91ff",t.fillRect(10,14,748,9),t.fillRect(10,234,748,9),t.font="900 150px"+a,t.fillText("07",34,175),t.fillStyle="#f4efff",t.font="900 82px"+a,t.fillText(e?"전력 이송":"심야선",255,125,445),t.font="700 41px"+a,t.fillStyle="#83eaff",t.fillText("B A T T E R Y   /   219",263,198,470)})}function Hs(e){let t=new _,o=A0(t,e),n=(a,r,i,s)=>o(s,a,0,0,1,1,1,0,0,Math.PI/2,new _e(i,i,r,32));n(0,.312,.427,_s),n(.158,.012,.338,3224392),n(.166,.025,.293,Bo),n(.18,.01,.23,Ke),n(.196,.025,.139,Yt),n(.215,.015,.076,Zn);for(let a=0;a<8;a++){let r=a*Math.PI/4;o(Bo,.188,.205*Math.cos(r),.205*Math.sin(r),.03,.164,.064,r),o(Ke,.223,.104*Math.cos(r),.104*Math.sin(r),.014,.034,.031,r)}return o.finish(),t}function Yr(e){let t=new _;e.add(t);let o=new Sn({vertexColors:!0,metalness:.3,roughness:.49}),n=new H({vertexColors:!0}),a=A0(t,o),r=A0(t,n);a(Ke,0,.49,0,1.86,.29,5.25),a.round(co,0,.948,-1.74,2.095,.836,1.99,.145),a.round(Yt,0,.546,-2.669,2.12,.268,.216),a(Ke,0,.885,-2.74,1.48,.215,.038),a.round(Dr,0,1.667,-1.547,1.991,.968,1.493),a(Dr,0,1.67,-2.36,1.897,.956,.082,.391),a(Ke,0,1.244,-2.582,1.928,.109,.108,.391),a.round(co,0,2.18,-1.473,2.088,.18,1.613,.077),a.round(Ur,0,2.299,-1.11,1.26,.136,.675),r(q0,0,2.31,-1.462,1.156,.05,.024);for(let h=-3;h<=3;h++)a(Yt,h*.16,.86,-2.766,.022,.123,.042);a.round(Ke,0,.872,1,2.148,.26,3.464),a.round(2761800,0,1.638,1,2.072,1.445,3.316,.13),a.round(co,0,2.332,.995,2.154,.19,3.414),a(Ke,0,2.43,1,1.81,.05,2.83),r(Zn,0,2.349,2.718,1.903,.061,.018);for(let h=0;h<13;h++){let g=-.315+h*.219;a(Yt,0,2.465,g,1.617,.052,.036)}for(let h of[-1,1]){a(co,h*1.004,1.683,-.879,.085,1,.188),a(co,h*.96,1.707,-2.345,.085,.961,.101,.391),a(co,h*1.011,1.242,-1.558,.089,.094,1.662),a(Ke,h*1.049,1.149,-1.225,.04,.065,.22),a(Ke,h*1.09,1.63,-2.012,.22,.062,.063),a.round(Ke,h*1.201,1.65,-2.01,.094,.32,.155,.039),a(Bo,h*1.198,1.665,-1.936,.08,.235,.016),r(13236223,h*.795,1.039,-2.716,.36,.142,.062),r(q0,h*.53,1.061,-2.748,.25,.053,.027),a(Yt,h*1.058,.501,-.037,.086,.207,2.128);for(let g=0;g<4;g++){let y=-.277+g*.825;a.round(4600184,h*1.049,1.618,y,.099,1.037,.746,.036),a(Ke,h*1.111,1.62,y,.042,.842,.607);for(let k=0;k<4;k++)a(8744620,h*1.129,1.339+k*.18,y,.049,.118,.482),r(k===3?Zn:q0,h*1.154,1.335+k*.18,y-.018,.008,.044,.395);a(Yt,h*1.124,1.624,y+.336,.099,1.206,.069)}a(Ur,h*1.083,2.26,.993,.065,.083,3.416),a(Ke,h*.886,1.636,2.667,.26,1.156,.072),r(16724303,h*.895,1.708,2.718,.096,.912,.045),a(Yt,h*.694,1.577,2.7,.061,1.17,.07);for(let g=0;g<3;g++)a(Bo,h*.714,1.125+g*.464,2.744,.102,.075,.033);for(let g=0;g<6;g++)r(16731509,h*(.48+g*.087),.801,2.757,.062,.097,.044);for(let g of[-1.755,1.714])for(let y=0;y<9;y++){let k=-.445+1.135*(y/8);a(Ke,h*1.008,.43+.497*Math.cos(k),g+.51*Math.sin(k),.221,.085,.092,k)}}a.round(Ke,0,.577,2.718,2.16,.252,.181),a(Bo,0,.541,2.815,1.975,.074,.021),a(Ke,0,1.485,2.687,1.257,1.012,.068);for(let h=0;h<4;h++)a(Yt,0,1.14+h*.095,2.727,1.065,.031,.024);for(let h=0;h<8;h++)a(h%2===0?15777355:1446948,-.826+h*.23,.322,2.746,.205,.131,.03,0,0,-.19);for(let h of[-1,1])a(Ke,h*.853,2.492,2.36,.138,.127,.141),a(Bo,h*.853,2.723,2.36,.034,.418,.034),r(Zn,h*.853,2.926,2.36,.054,.066,.054);a.finish(),r.finish();let i=N0(!0);for(let h of[-1,1])rn(t,h*1.166,1.623,.554,1.113,.371,i,h*Math.PI*.5);rn(t,0,1.772,2.749,1.186,.396,N0());let s=ke(512,128,(h,g,y)=>{h.fillStyle="#e6f2fa",h.fillRect(0,0,g,y),h.fillStyle="#14172b",h.font="900 94px Pretendard,sans-serif",h.textAlign="center",h.fillText("서울 07 0219",256,97,493)});rn(t,0,.761,2.821,.628,.157,s);let c=[],l=Hs(o);for(let h of[-1,1])for(let g of[-1.755,1.714]){let y=new _,k=l.clone();y.rotation.y=h===1?0:Math.PI,y.position.set(h*.942,.434,g),y.add(k),c.push({w:k,sign:h,wrapper:y,front:g<0}),t.add(y)}let p=[...t.children],f=_a(t,"truck",co);f.ready.then(()=>{for(let h of p)h.visible=!1;rn(f.root,0,1.65,2.762,1.186,.396,N0());for(let h of[-1,1])rn(f.root,h*1.019,1.64,.65,1.23,.41,i,h*Math.PI*.5)}).catch(()=>{});let u=new bn({map:jo(),color:12545535,opacity:.7,blending:wn,depthWrite:!1}),d=new yn(u);d.scale.set(4,2.05,1),d.position.set(0,2.37,2.79),t.add(d);let m=new Z(new E(4.55,9.45),new H({map:jo(),color:2626894,transparent:!0,opacity:.86,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.072,t.add(m);let x=new H({color:7666943}),b=new Z(new lt(1.158,.097,.078),x);return b.position.set(0,2.166,2.738),t.add(b),{root:t,update(h,g,y,k){t.position.set(h.x,0,h.z),t.rotation.y=-h.a,f.step(h);for(let{w:v,sign:S,wrapper:T,front:C}of c)v.rotation.x=-S*(h.travel??h.z)/.425,C&&(T.rotation.y=(S===1?0:Math.PI)-(h.steer||0));x.color.set(y==="ready"?14352214:y==="pass"?16764508:6878719),u.color.copy(x.color),u.opacity=k?.58+Math.sin(g*8)*.27:.62,b.scale.x=.87+(k?.13*Math.sin(g*4):0)}}}var j0=6352383,Xr=15249919,Ds=16761686,Fr=13303634,K0=new E;function R0(e,t,o,n,a,r,i){let s=new Z(K0,new H({map:t,color:o,transparent:!0,depthWrite:!1,opacity:.95}));return s.rotation.x=-Math.PI/2,s.position.set(n,.088,a),s.scale.set(r,i,1),e.add(s),s}function sn(e,t,o,n,a,r,i,s){let c=new Z(new lt(r,i,s),t);return c.position.set(o,n,a),e.add(c),c}function Us(){return ke(256,1024,(e,t,o)=>{let n=e.createLinearGradient(0,0,0,o);for(let[a,r]of[[0,.02],[.17,.21],[.82,.19],[1,.02]])n.addColorStop(a,"rgba(255,255,255,"+r+")");e.fillStyle=n,e.fillRect(0,0,t,o);for(let a=0;a<10;a++){let r=a*102+35;e.fillStyle="#ffffffec",e.fillRect(3,r-32,9,86),e.fillRect(244,r-32,9,86),e.strokeStyle="#ffffffaf",e.lineWidth=10,e.beginPath(),e.moveTo(59,r+35),e.lineTo(128,r-12),e.lineTo(197,r+35),e.stroke()}})}function Er(e,t,o,n){let a=Qe[o],r=o==="station"?j0:Ds,i=new _;i.position.set(X(t)-a.lane,0,t),i.rotation.y=-Math.PI-Ue(t),e.add(i);let s=new Sn({color:2434115,metalness:.4,roughness:.36}),c=new H({color:r}),l=R0(i,n,r,0,7.6,3.43,16.7);for(let d of[-1,1])sn(i,s,1.82*d,2.25,0,.168,4.53,.181),sn(i,c,1.82*d,2.25,.099,.096,4.34,.033),sn(i,c,1.37*d,3.51,.123,.8,.077,.043);sn(i,s,0,4.26,0,3.81,1.34,.19),sn(i,c,0,.12,0,3.712,.032,.27);let p=ke(768,256,(d,m,x)=>{d.fillStyle="#131731",d.fillRect(0,0,m,x),d.fillStyle=o==="station"?"#5aecff":"#ffc951",d.fillRect(0,0,m,14),d.fillRect(0,x-14,m,14),d.font="800 48px Pretendard, sans-serif",d.textAlign="center",d.fillText(o==="station"?"02     SAMSEONG":"219     NIGHTLINE",384,70),d.font="900 126px Pretendard, sans-serif",d.fillStyle="#fff",d.fillText(a.name,384,207)}),f=new Z(K0,new H({map:p}));f.scale.set(3.67,1.23,1),f.position.set(0,4.26,.119),i.add(f);let u=new yn(new bn({map:jo(),color:r,transparent:!0,opacity:.69,depthWrite:!1,blending:wn}));return u.position.set(0,3.54,.31),u.scale.set(7,1.3,1),i.add(u),{group:i,show(d,m){i.visible=d,l.material.opacity=m?.89:.36,u.visible=m,c.color.set(r).multiplyScalar(m?1:.43)}}}function Ys(e){let t=new _;e.add(t);let o=ke(256,192,(a,r,i)=>{a.fillStyle="#18223b",a.beginPath(),a.roundRect(5,5,246,182,24),a.fill(),a.strokeStyle="#fff",a.lineWidth=7,a.stroke(),a.lineWidth=22,a.lineJoin="round";for(let s of[40,118])a.beginPath(),a.moveTo(s,36),a.lineTo(s+69,96),a.lineTo(s,156),a.stroke()}),n=new Z(K0,new H({color:Fr,map:o,transparent:!0,depthWrite:!1,side:te}));return t.add(n),n.position.set(0,2.984,1.81),(a,r,i)=>{t.visible=r,r&&(n.scale.set(a*1.6,1.2,1),n.position.x=a*(.78+i*.112))}}function Xs(e){let t=new _;e.add(t);let o=Yr(t),n=Ys(o.root),a=Us(),r=R0(t,a,j0,0,0,3.34,39.2);r.rotation.order="YXZ";let i=R0(t,jo(),Xr,0,0,6.71,7.32),s={};for(let l of Object.keys(Qe))s[l]=[Er(t,Dt,l,a),Er(t,so,l,a)];let c;return(l,p,f,u)=>{let d=l.echo;if(t.visible=l.stage===7,!t.visible)return;let m=d.index<3,x=d.truck,b=d.phase==="return";if(o.root.visible=m,r.visible=m&&!b,i.visible=m,m){o.update(u||x,p,d.phase,f);let h=d.phase==="pass",g=Te[d.index].side,y=h?Fr:d.phase==="ready"?15925106:d.cached?Xr:j0,k=f?Math.sin(6*p):.43;n(g,h,k);let v=x.z-(h?9:31.6),S=h?qe+3.84*g:kt(d);r.position.set(X(v)-S,.086,v),r.rotation.y=-Math.PI-Ue(v),r.scale.y=h?36:39.2,r.material.color.set(y),r.material.opacity=.69+.105*k,i.position.set(x.x,.091,x.z-2.2),i.material.color.set(y),i.material.opacity=.8+.17*k}c=d.primary??Ut(l);for(let h of Object.keys(Qe))s[h][0].show(!m&&Math.abs(l.z-Dt)<405&&l.z<Dt+13,h===c),s[h][1].show(d.perfect>=2&&!!d.primary&&h===yt(d.primary)&&l.z<so+13,!0)}}var cn=16766810,$r=8059647;function Es(){let e=new _,t=3941177,o=Xe(16769712),n=2049627,a=16759875;function r(i,s,c,l,p,f,u,d,m="#ffc641",x="#24172c"){let b=new H({map:Ra(i,s,m,x),side:te});xe(e,new E(f,u),b,c,l,p).rotation.y=d}Q(e,267.36,2.33,305.33,11.89,4.64,.43,n),Q(e,267.38,1.83,305.58,11.5,2.82,.069,t),Q(e,267.4,1.74,305.65,11.28,2.58,.122,6247011),Q(e,267.4,.163,305.76,11.62,.29,.66,8942985);for(let i=0;i<6;i++){let s=261.78+i*2.25;if(Q(e,s,1.876,305.727,.127,3.04,.16,n),i<5){let c=ke(256,326,(l,p,f)=>{l.fillStyle="#fff0cb",l.fillRect(0,0,p,f),l.fillStyle=["#E17355","#83a4b8","#44577c","#1b3347","#ffd451"][i],l.fillRect(12,12,p-24,f-81),l.fillStyle="#ffe7b5",l.beginPath(),l.arc(76+i*14,86,45,0,7),l.fill();for(let u=0;u<3;u++){l.fillStyle=["#784464","#34556b","#162f4a"][u],l.beginPath(),l.moveTo(12,258);for(let d=12;d<p-11;d++)l.lineTo(d,154+u*40+Math.sin(d*.035+i+u)*19);l.lineTo(p-12,258),l.fill()}l.font="bold 17px Arial",l.fillStyle="#3f4251",l.fillText("SEOUL    —    CUT  0"+(i+1),18,298)});xe(e,new E(1.223,1.61),new H({map:c}),s+1.12,1.84,305.793)}}Q(e,267.45,3.81,305.714,11.63,1.21,.416,t),r("달 빛 사 진 관","MOONLIGHT  /  FILM  LAB",267.45,3.81,305.939,11.46,1.047,0),Q(e,262.286,4.58,306.167,.263,1.26,1.245,t,.047),r("사진","FILM",262.436,4.58,306.167,1.214,1.202,Math.PI/2),Q(e,267.387,3.16,306.067,11.797,.141,.923,t);for(let i=0;i<44;i++){let s=261.663+i*.266;Q(e,s,3.099,306.108,.267,.043,.91,i%2?15851971:a).rotation.x=.138,Q(e,s,3.01,306.56,.267,.15,.054,i%2?15851971:a)}for(let i=0;i<4;i++)Q(e,262.6+i*3.05,2.98,306.02,1.47,.07,.132,o),In(e,262.6+i*3.05,2.96,306.03,2.32,.53,16757867,.5);for(let[i,s]of[[257.13,317],[262.24,324.8],[257.29,334.75],[258.43,344.02],[262.08,333.43]]){let c=s%2<.6?.6:.42;xe(e,new _e(.31,.233,c,10),new De({color:10245699}),i,c/2,s);for(let l=0;l<8;l++){let p=l*2.4;re(e,i+Math.cos(p)*.19,c+.16,s+Math.sin(p)*.19,.142,.341,.115,[2249305,4494689,9149793][l%3]).rotation.z=Math.sin(p)*.82}}for(let i=0;i<8;i++){let s=313+i*3.42,c=4.601+Math.sin(i*.64)*.56;je(e,[256.11,c,s],[263.33,c-.369,s+.7],.013,2629937);for(let l=0;l<4;l++){let p=257.6+l*1.413;re(e,p,c-.17-l*.074,s+.134+l*.144,.092,.139,.092,o),l===2&&In(e,p,c-.17-l*.074,s+.134+l*.144,.8,.75,16761180,.87)}}return Q(e,261.064,.183,339.024,1.23,.286,.81,7426120,.025),Q(e,261.132,.646,339.099,.9,.704,.718,11764056,.017),Q(e,260.744,.651,339.015,.271,.711,.736,13809281),Q(e,260.998,1.149,339.051,1.178,.231,.677,12621929,.021),Ee(e),e}function Fs(){return ke(128,128,e=>{e.fillStyle="#ffd351";for(let[t,o,n,a,r]of[[64,87,38,27,0],[23,57,12,18,-.53],[48,30,13,19,-.104],[81,31,12,19,.207],[106,56,12,18,.48]])e.beginPath(),e.ellipse(t,o,n,a,r,0,Math.PI*2),e.fill()})}function $s(e){let t=vr(e),o=Es();e.add(o);let n=new _,a=new _,r=Xe(cn),i=Xe(16773819);for(let m of[-1,1])Q(a,0,2.802+m*.49,0,.213,1.432,.183,r,.038).rotation.z=m*.805,Q(a,-.838,2.802+m*.49,0,.127,1.432,.139,i,.037).rotation.z=m*.805;In(a,0,2.76,.11,3.4,3.35,cn,.42),n.add(a);let s=new H({color:cn,transparent:!0,opacity:.85,depthWrite:!1,side:te}),c=new ct(new lt(1,1,1),s,64);c.frustumCulled=!1,n.add(c);let l=new H({map:Fs(),transparent:!0,depthWrite:!1}),p=new ct(new E(.315,.34),l,40);p.frustumCulled=!1,n.add(p);let f=new Mo,u=[{x:265,z:310.453},...tt],d=0;for(let m=1;m<u.length;m++){let x=u[m-1],b=u[m],h=Math.ceil(Math.hypot(b.x-x.x,b.z-x.z)/1.059);for(let g=0;g<h;g++){let y=g/h;f.position.set(x.x+(b.x-x.x)*y+(g%2?.16:-.16),.082,x.z+(b.z-x.z)*y),f.rotation.set(-Math.PI/2,-Math.atan2(b.x-x.x,x.z-b.z)+.15*(m%3-1),0,"YXZ"),f.updateMatrix(),p.setMatrixAt(d++,f.matrix)}}return p.count=d,e.add(n),(m,x,b)=>{let h=m.stage===6?m.rescue:null;if(t(m,x,b),o.visible=Math.hypot(m.x-259,m.z-310)<145,n.visible=!!h,!h)return;let g=Ye(h),y=h.next;if(p.visible=h.phase==="trail"||h.phase==="comfort",c.visible=g,a.visible=g&&!!y&&y.enter-h.u<101&&y.u>h.u,!g)return;let k=Ae[h.leg];if(a.visible){let S=k.sample(y.enter);a.position.set(y.x,.142*Math.sin(x*3),y.z),a.rotation.y=-S.a+(y.direction<0?Math.PI:0),r.color.set(h.locked?$r:cn)}s.color.set(h.locked?$r:cn);let v=0;for(let S=Math.max(h.u+2,0)+x*2.46%3.6;S<Math.min(k.length,h.u+92);S+=3.6){let T=k.sample(S);f.position.set(T.x,.116,T.z),f.rotation.set(0,-T.a,0,"YXZ"),f.scale.set(.179,.026,1.852),f.updateMatrix(),c.setMatrixAt(v++,f.matrix)}c.count=v,c.instanceMatrix.needsUpdate=!0}}var e1=ot(0,0);function t1(e){e.save(),e.translate(...e1),e.rotate(-So),e.lineJoin="round",e.lineCap="round",e.fillStyle="#638a79";for(let[t,o,n,a]of Ta)e.fillRect(t-n/2,o-a/2,n,a);e.fillStyle="#b4becb";for(let t of Cn)e.fillRect(t-.47,-4.08,.94,.94);e.fillStyle="#203d52",e.strokeStyle="#99bac8",e.lineWidth=.51,e.beginPath(),e.moveTo(-Ct,0),e.lineTo(-It,0),e.lineTo(-It-Zt*Oe,Zt),e.lineTo(It-Zt*Oe,Zt),e.lineTo(It,0),e.lineTo(Ct,0),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-Ct,0),e.lineTo(Ct,0),e.strokeStyle="#f9dc96",e.lineWidth=.81,e.stroke(),e.fillStyle="#c89876";for(let[t,o,n,a]of Lo)e.fillRect(t-o*Oe-n/2,o-a/2,n,a);e.fillStyle="#75a785";for(let[t,o]of Po)for(let n of[-1,1])e.beginPath(),e.arc(n*t-o*Oe,o,.71,0,Math.PI*2),e.fill();e.fillStyle="#00b4c8",e.strokeStyle="#9cffff",e.lineWidth=.42,e.beginPath(),e.arc(Lt,Pt,Co,0,Math.PI*2),e.fill(),e.stroke(),e.restore()}function o1(e,t){if(t<1786||t>1864||e<-15||e>50)return null;let[o,n]=zo(e,t),a=Math.min(1,(34-Math.abs(o+Math.max(0,n)*Oe))/20,(n+28)/16);return a<=0||n>Zt?null:{zoom:1.45+5.45*a*a*(3-2*a),draw:t1}}function ei(e){let t=[],o=[],n=[],{sin:a,cos:r,PI:i}=Math;for(let[l,p]of Po)for(let f of[-1,1]){let m=function(g,y,k,v,S){t.push(u+g,y,p+k),o.push(v[0]*S,v[1]*S,v[2]*S)},u=l*f,d=(u+32)*3.443+p*8.573,x=t.length/3,b=[[.022,.263,.19],[.059,.268,.39],[.073,.303,.92],[.561,.421,1.18],[.626,.417,1.24],[.635,.389,1.2],[.586,.377,.31],[.585,0,.08]];for(let g=0;g<b.length;g++){let[y,k,v]=b[g];for(let S=0;S<22;S++){let T=i*S/11,C=x+g*22+S,q=x+g*22+(S+1)%22;m(k*r(T),y,k*a(T),[.54,.402,.248],v*(.567+.294*r(T+1.633)+.119*a(19*T))),g&&n.push(C-22,q-22,q,C-22,q,C)}}let h=.89+le(d)*.34;for(let g=0;g<31;g++){let y=g*2.3994+d,k=le(d+5*g),v=g%5/4,S=(.23+.485*v)*(.814+k*.39),T=h*(1.041-.426*v+.29*k),C=.516*v,q=[.026+k*.068,.089+.137*k,.045+k*.043],L=(.074+.079*le(31.6*g))*(1-.27*v),w=le(d+64.7*g)-.5;x=t.length/3;for(let z=0;z<=9;z++){let I=z/9,R=y+w*I*.64,B=Math.max(0,a((I-.22)*i/.78)),J=.58+T*(1-(1-I)**1.93)-C*I**3,K=.028+S*I**1.37,Y=.006+L*B**.704;for(let V=-1;V<=1;V++){let W=Y*V,G=J+(V===0?.21*Y:W*w)+.104*Y*r(3*I+y+V),ae=t.length/3;m(K*r(R)+W*a(R),G,K*a(R)-W*r(R),q,(.46+I*.75)*(1.23+V*.32+.125*a(y))),z&&V>-1&&n.push(ae-4,ae-3,ae,ae,ae-1,ae-4)}}}}let s=new ze;s.setAttribute("position",new me(t,3)),s.setAttribute("color",new me(o,3)),s.setIndex(n);let c=new Z(s,new H({vertexColors:!0,side:te}));c.name="Mezzanine • planters",e.add(c)}var n1=`
 varying vec3 Local,W;
 attribute float surface;
 varying float kind;
 void main(){
    Local=position;
    vec4 v=modelMatrix*vec4(position,1.);
    W=v.xyz;kind=surface;
    gl_Position=projectionMatrix*viewMatrix*v;
 }
`,a1=`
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
   v.x+=v.z*${Oe.toFixed(6)};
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
`;function ti(e,t){let o=[],n=[],a=[];function r(f,u,d,m){let x=n.length;for(let[b,h]of[[0,0],[1,0],[1,1],[0,1]]){for(let g=0;g<3;g++)o.push(f[g]+u[g]*b+d[g]*h);n.push(m)}a.push(x,x+1,x+2,x+2,x+3,x)}r([-11.54,22.513,0],[23.08,0,0],[0,0,27.69],3),r([-11.47,4.61,26.914],[22.94,0,0],[0,17.88,0],-1);for(let f of[-1,1])r([f*11.379,4.607,.12],[0,0,27.06],[0,17.91,0],0),r([f*11.434,.026,.12],[0,0,27.06],[0,3.98,0],1),r([f*7.31-1.218,.044,27.009],[2.436,0,0],[0,2.56,0],2);let i=new ze;i.setAttribute("position",new me(o,3)),i.setAttribute("surface",new me(n,1)),i.setIndex(a);let[s,c]=ot(0,0),l=new ge({uniforms:{night:No,clockTime:t,axis:{value:new $e(s,c,Math.sin(Gt),Math.cos(Gt))}},side:te,vertexShader:n1,fragmentShader:nt+a1+Fe}),p=new Z(i,l);p.name="Mezzanine • roof lights and galleries",e.add(p)}function*r1(e){let t="#78e6dc",o="#ffcd86",n="#fbf2d5";e.fillStyle="#10242e",e.fillRect(0,0,1024,512);function a(c,l,p,f,u,d=2){e.lineWidth=d,e.strokeStyle=u,e.beginPath(),e.moveTo(c,l),e.lineTo(p,f),e.stroke()}function r(c,l,p,f,u=n,d=700){e.font=d+" "+f+'px "Pretendard Variable", Arial, "Apple SD Gothic Neo", sans-serif',e.textBaseline="middle",e.textAlign="center",e.fillStyle=u,e.fillText(c,l,p)}function i(c,l,p,f){e.fillStyle=f,e.beginPath(),e.arc(c,l,p,0,Math.PI*2),e.fill()}r("440",138,41,52,o,850),r("테헤란로",286,40,38),a(405,19,405,60,t),yield"street number",r("유 리 홀",547,41,48),r("GLASS    HALL",818,42,31,t,600),yield"entrance name";for(let c=0;c<2;c++){let l=c*512;a(l+18,92,l+494,92,o,4),r(c?"EAST":"WEST",l+103,147,46),r(c?"동관":"서관",l+232,147,39,t),a(l+314,127,l+314,167,"#82a2ac"),r(c?"02":"01",l+399,147,55,o)}yield"lift panels";let s=e.createLinearGradient(0,210,621,503);s.addColorStop(0,"#0a2230"),s.addColorStop(.67,"#165469"),s.addColorStop(1,"#287f86"),e.fillStyle=s,e.fillRect(0,204,640,308);for(let c=0;c<32;c++)e.beginPath(),e.moveTo(213,213+c*4),e.bezierCurveTo(392,360+c*4,441,246+c*7,632,215+c*4),e.strokeStyle="rgba(178,252,226,.33)",e.lineWidth=c%6===0?2:1,e.stroke();yield"waves",r("유리홀",131,288,62,n,800),r("MIDNIGHT     LINE",130,339,17,o),a(53,406,584,406,t,5),["역삼","선릉","삼성"].forEach((c,l)=>{let p=90+225*l;i(p,406,13,n),i(p,406,6,"#142a37"),r(c,p,451,29)}),i(414,406,15,o),i(414,406,8,"#142a37"),r("440",414,373,25,o);for(let c=0;c<2;c++){yield c?"east sign":"line diagram";let l=741+c*192;a(l-74,224,l+74,224,t,5),r(c?"1F":"440",l,280,c?79:73,o,800),r(c?"유리홀":"테헤란로",l,349,33,n),r(c?"GLASS HALL":"TEHERAN-RO",l,386,20,t),a(l-73,413,l+73,413,"#36535c");let p=c?-1:1;a(l-30,456,l+30,456,n,5);for(let f of[-1,1])a(l+10*p,456+f*20,l+30*p,456,n,5)}}function*oi(e,t,o){let n=document.createElement("canvas");n.width=1024,n.height=512,yield*r1(n.getContext("2d",{willReadFrequently:!0})),yield"west sign";let a=new vo(n);a.colorSpace=Ot,a.anisotropy=4,o.initTexture(a),yield"atlas";let r=new H({map:a});function i(s,c){let l=[],p=[],f=[];function u(x,b,h,g,y,k,v,S,T,C=!1){let q=l.length/3;for(let[L,w]of[[0,0],[1,0],[1,1],[0,1]])l.push(x+(L-.5)*g*(C?1:-1),b+(w-.5)*y,h),p.push((k+2+L*(S-4))/1024,1-(v+2+(1-w)*(T-4))/512);f.push(q,q+1,q+2,q,q+2,q+3)}c(u);let d=new ze;d.setAttribute("position",new me(l,3)),d.setAttribute("uv",new me(p,2)),d.setIndex(f);let m=new Z(d,r);m.name="440 • hall lettering",s.add(m)}i(e,s=>{s(0,3.98,-.302,5.6,.364,0,0,1024,80),s(0,3.98,.149,5.6,.364,0,0,1024,80,!0);for(let c of[-1,1])s(4.57*c,1.702,-.236,1.11,1.89,c>0?650:842,206,182,301),s(4.57*c,1.702,-.113,1.11,1.89,c>0?842:650,206,182,301,!0)}),i(t,s=>{s(0,1.855,27.052,5.77,2.69,0,205,640,305);for(let c of[-1,1])s(c*7.31,3.029,27.031,2.03,.453,c<0?0:512,81,512,121)})}var B0=e=>e.toFixed(3),i1=`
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
  warped.x+=warped.y*${Oe.toFixed(7)}*(1.-step(xy.y,0.));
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
    ${Lo.map(([e,t,o,n])=>"bench=min(bench,seatDist(warped,vec4("+[e,t,o/2,n/2].map(B0).join(",")+")));").join(`
`)}
    float pot=80.;
    ${Po.map(([e,t])=>"pot=min(pot,length(vec2(abs(warped.x),warped.y)-vec2("+B0(e)+","+B0(t)+")));").join(`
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
`;function ni(e,t,o){let[n,a]=ot(0,0),r={night:No,weather:Pn,clockTime:o,axis:{value:new $e(n,a,Math.sin(Gt),Math.cos(Gt))},tank:{value:new F(Lt,Pt,Co)}};for(let[i,s,c,l,p]of[[e,23.46,27.9,0,13.95],[t,68,18.64,-13,-9.32]]){let f=new ge({uniforms:r,vertexShader:qn,fragmentShader:nt+i1+Fe,defines:i===t?{COURT:1}:{},polygonOffset:!0,polygonOffsetFactor:-1.52,polygonOffsetUnits:-1}),u=new Z(new E(s,c),f);u.rotation.x=-Math.PI/2,u.position.set(l,.019,p),u.name=i===t?"Court • light guides":"Atrium • inlaid floor",i.add(u)}}function ai(e,t,o){let n=[],a=[],r=[],i=[],s=[];function c(m,x,b,h,g,y){n.push(m,x,b),a.push(...h),s.push(g),i.push(y)}function l(m,x,b,h,g,y,k){let S=s.length,T=le(k*73.935),C=T>.69?[.42,.38,.28]:T>.34?[.13,.304,.318]:[.263,.433,.441];for(let q=0;q<4;q++){let L=[.91,1,.61,.12][q];for(let w=0;w<8;w++){let z=w*2*Math.PI/8+.22*q+k,I=.77+.38*le(k*188.1+w*3.1+q*.41);c(m+L*I*h*Math.cos(z),x+g*(q*.316+.18*(I-.8)),b+L*I*y*Math.sin(z),C,(.47+q*.249)*I,0);let R=S+8*q+w,B=S+8*q+(w+1)%8;q&&r.push(R-8,R,B,B,B-8,R-8),q===3&&w>1&&r.push(S+24,R,R-1)}}}for(let m=0;m<101;m++){let x=m*2.3999,b=1.83*Math.sqrt(m/101),h=.066+.104*le(177+m*85);l(b*Math.cos(x),.419,b*Math.sin(x),h,.026+.047*le(m*714),h*.77,m+.16)}for(let m=0;m<17;m++){let x=m*4.631,b=.14*le(m*71.44),h=(.142+.169*le(m*313))*(1-m*.029);l(b*Math.cos(x),.441+m*.061,b*Math.sin(x),h,.165+.43*le(m*57),h*.88,17.2+m)}function p(m,x,b,h,g,y,k){let v=Math.cos(h),S=Math.sin(h),T=s.length,C=k>.88?[.813,.404,.241]:k>.61?[.42,.69,.257]:[.052,.471,.314];for(let q=0;q<=6;q++){let L=q/6,w=L*L*y+.016*Math.sin(L*6.38),z=.008+.021*Math.sin(L*3.09)-.007*L;for(let R of[-1,1])c(m+w*v+z*R*S,x+L*g,b+w*S-z*R*v,C,.56+L*.58+R*.071,L*L);let I=T+q*2;q&&r.push(I-2,I-1,I+1,I+1,I,I-2)}}for(let m=0;m<44;m++){let x=6.28318*le(88.72*m+9),b=m<26,h=b?.176+.111*le(m*5.21):1.798;for(let g=0;g<8;g++){let y=19*g+124.53*m,k=(b?.266:.041)*(1.1+2.65*le(19+y*37.37));p(h*Math.cos(x),.444+(b?.55*le(y*922.56):0),h*Math.sin(x),x+g*2.48,k,.038+.066*le(107.36*y),le(211.32*m))}}let f=new ze;for(let[m,x,b]of[["position",n,3],["shade",s,1],["pigment",a,3],["bend",i,1]])f.setAttribute(m,new me(x,b));f.setIndex(r);let u=new Z(f,new ge({uniforms:t,side:te,vertexShader:`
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
   `+Fe}));u.name="Tide • garden",e.add(u);let d=new Z(new ba(1.983,72),new ge({uniforms:t,vertexShader:`
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:nt+o+`
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   `+Fe}));d.rotation.x=-Math.PI/2,d.position.y=.437,e.add(d)}function s1(){let e=[],t=[],o=[],n=(c,l,p,f=0)=>(o.push(f),e.push(c,l,p),o.length-1),a=[[-.293,.029,.022,.008],[-.238,.053,.031,.004],[-.111,.113,.05,.017],[.013,.147,.069,.016],[.13,.12,.061,.018],[.208,.074,.04,.016],[.254,.035,.027,.001],[.275,.008,.008,-.005]],r=10;for(let c=0;c<a.length;c++){let[l,p,f,u]=a[c];for(let d=0;d<r;d++){let m=Math.PI*2*d/r;if(n(l,u+p*Math.cos(m),f*Math.sin(m)),c>0){let x=c*r+d,b=c*r+(d+1)%r;t.push(x-r,b-r,b,x-r,b,x)}}}function i(c,l=1){let p=c.map(f=>n(...f,l));for(let f=2;f<p.length;f++)t.push(p[0],p[f-1],p[f])}i([[-.262,.04,0],[-.41,.136,0],[-.37,.045,0],[-.342,.006,0],[-.298,-.024,0]]),i([[-.27,-.027,0],[-.395,-.107,0],[-.366,-.038,0],[-.342,.006,0],[-.27,.032,0]]),i([[.09,.099,0],[.081,.185,0],[-.087,.224,0],[-.162,.18,0],[-.184,.059,0]],2),i([[-.032,-.069,0],[-.152,-.153,0],[-.18,-.02,0]],2);for(let c of[-1,1])i([[.077,-.011,c*.062],[-.05,-.119,c*.117],[-.122,-.087,c*.142],[-.015,-.032,c*.058]],3);let s=new ze;return s.setAttribute("position",new me(e,3)),s.setAttribute("part",new me(o,1)),s.setIndex(t),s.computeVertexNormals(),s}var V0=`
 uniform float clockTime;
 float laces(vec2 q){
    float t=clockTime;
    vec2 v=q+.26*sin(q.yx*2.7+vec2(.62,.42)*t)+.21*sin(.65*q.x-.41*q.y+t*.58);
    float a=abs(sin(v.x*2.7-v.y+.49*t)+sin(2.4*v.y+sin(v.x+t*.29)));
    return .42*exp(-3.*a)+.58*exp(-17.*a);
 }
`,c1=`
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
 }`,l1=`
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
`,ri=`
 varying vec3 p,W,N;
 void main(){
   p=position;N=mat3(modelMatrix)*normal;
   vec4 v=modelMatrix*vec4(position,1.);
   W=v.xyz;
   gl_Position=projectionMatrix*viewMatrix*v;
 }`,p1=`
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
`,f1=`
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
 }`;function ii(e,t){let o=new _;o.position.set(Lt,0,Pt),o.name="Glass Hall • tide",e.add(o);let n={clockTime:t};function a(l,p){let f=new ge({uniforms:n,vertexShader:ri,...p?{side:va}:{},transparent:!p,depthWrite:p,fragmentShader:nt+V0+l+(p?Fe:"")}),u=p?1.978:2,d=new Z(new _e(u,u,4.12,76,1,!0),f);d.position.y=2.472,d.renderOrder=p?0:1,o.add(d)}a(p1,!0),a(f1,!1),ai(o,n,V0);let r=new ge({uniforms:n,vertexShader:ri,fragmentShader:nt+V0+`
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
    `+Fe}),i=new H({color:11205119});for(let[l,p,f,u]of[[.195,.4,Co],[.401,.052,2.09,1],[4.603,.194,2.12],[4.534,.04,2.13,1]]){let d=new Z(new _e(f,f,p,72),u?i:r);d.position.y=l,o.add(d)}let s=new ct(s1(),new ge({side:te,uniforms:n,vertexShader:c1,fragmentShader:l1+Fe}),56);s.name="Tide • shoals";let c=new et;for(let l=0;l<s.count;l++){let p=l%7,f=Math.floor(l/7),u=.47+.459*le(l*7+33),d=.77+.185*(f%5)+.057*le(p*4.5+l),m=p*5.43+f*.631+le(l*3.762)*.086,x=.86+p*.527+.121*le(l*23.41)-.061;c.identity(),c.elements[0]=u,c.elements[1]=x,c.elements[2]=le(p+33.57),c.setPosition(m,(p%2?-1:1)*(.31+.077*le(53*p)),d),s.setMatrixAt(l,c)}return s.geometry.computeBoundingSphere(),s.boundingSphere=s.geometry.boundingSphere.clone().set(new F(0,2.46,0),2.96),o.add(s),o}var d1=[804792729,804792730,804792731,804792732,804792733,804792734,1078788202,703780984],si=`
 float joinAt(float t,float r){
   float a=clamp(fwidth(t)*.52,.00012,.49);
   return (1.-smoothstep(r-a,r+a,abs(fract(t+.5)-.5)))*min(1.,r*1.9/a);
 }
 float band(float at,float span,float x){
   float a=clamp(fwidth(x)*.5,.00041,.38);
   return 1.-smoothstep(span-a,span+a,abs(x-at));
 }
`,h1=`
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
`;function ci(e,t){let o={night:No,weather:Pn,openHall:{value:0},...ja(t,d1)},n=new ge({uniforms:o,side:te,vertexShader:e.vertexShader,fragmentShader:s0+nt+c0+si+h1+Fe}),a=new ge({uniforms:o,side:te,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`
  varying vec3 world;
  varying vec2 point;
  varying vec3 n;
  void main(){
    point=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;
    n=mat3(modelMatrix)*normal;
    gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:s0+nt+c0+si+`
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
   }`});return{mat:n,doors:a}}var pi=[];for(let e of[-12.2,12.2])for(let t of[-.24,.38]){let[o,n]=ot(e,t);for(let a of[-.2,r0+.2])pi.push(new $e(o,a,n,1))}var li=new et,lo=new $e;function fi(e){let{x:t,y:o,z:n}=e.position;if(o<.14||o>r0-.55||n<1809||n>1842||t>21||t<-11)return 0;let[a,r]=zo(t,n);if(r<.58||r>Zt-.1||Math.abs(a+r*Oe)>It-.16)return 0;li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let i=31;for(let s of pi){lo.copy(s).applyMatrix4(li);let c=lo.w+.035;if(i&=(lo.x<-c?1:0)|(lo.x>c?2:0)|(lo.y<-c?4:0)|(lo.y>c?8:0)|(lo.z<-c?16:0),!i)return 1}return 2}function u1(e,t){let o=[],n=[],a=new Mo;function r(c,l,p,f,u,d,m,x=0,b=0,h=0,g=!1){a.position.set(c,l,p),a.rotation.set(b,x,h,"YXZ"),a.scale.set(f,u,d),a.updateMatrix(),(g?n:o).push([a.matrix.clone(),m])}function i(c,l,p,f,u,d,m,x=0,b=0,h=0){r(c,l,p,f,u,d,m,x,b,h,!0)}function s(c,l,p){for(let f of[o,n]){if(!f.length)continue;let u=new ct(c,f===o?l:p,f.length);for(let d=0;d<f.length;d++)u.setMatrixAt(d,f[d][0]),u.setColorAt(d,new He(f[d][1]));u.name=t+(f===o?" • steel":" • lights"),e.add(u)}}return{add:r,bright:i,finish:s}}function m1({add:e,bright:t}){for(let o of[!0,!1]){let n=o?-33.41:-24,a=o?1870:1794,r=o?136:91.25,i=o?41.4:51,s=o?33:32,c=o?-.0036:.029,l=(p,f,u,d,m,x,b)=>e(n+p,f+r,a+u,d,m,x,b,c);l(0,1.32,0,i,2.64,s,5005415),l(0,2.76,0,i+.7,.28,s+.6,12239546);for(let p of[-1,1]){for(let f=-2;f<=2;f++)l(8*p,3.24,f*5.66,7.6,.96,4.37,7832202),l(8*p,3.76,f*5.66,7.35,.12,4.16,3753294);for(let f=0;f<9;f++)l(p*i*.503,.22+f*.255,0,.16,.094,s,9545386);t(n+i*.485*p,r+3.14,a+s*.485*p,.32,.36,.32,16143411)}if(o)l(0,5.34,0,20,4.95,8.18,3820373),l(0,7.97,0,22,.42,10,11123128);else{l(9.2,5.38,0,51,.39,34,6649218);for(let p=-3;p<=3;p++){l(9.2,5.03,5.18*p,50,.38,.29,10135470);for(let f of[-11,26])l(f,3.54,5.18*p,.35,3.15,.35,6913153)}for(let p=-6;p<=6;p++)l(10.1,5.63,2.4*p,45,.19,2.244,8100770);for(let p of[-1,1])l(8,4.7,16.8*p,53,1.3,.17,12701390)}}for(let o of[-1,1]){let n=-8.34+o*1.41;e(n,82.33,1846.04,.48,119,1.66,8691109),e(n,88.3,1845.51,.21,131.1,.56,13754075),t(n,154,1845.51,.29,.4,.3,15885138)}e(-8.34,88.16,1845.83,2.71,130.47,1.16,2642010);for(let o=0;o<9;o++){let n=134+o*2.45;e(-8.34,n,1845.12,3.66,.19,1.49,11124419),o>1&&e(-8.34,n+.93,1845.09,.72,1.49,1.68,11125958)}e(-8.11,157.38,1845.73,.12,8.75,.12,12044228),t(-8.11,161.83,1845.73,.27,.35,.27,16727606),e(-32,23.51,1841,49,1.38,12.3,6325643);for(let o=0;o<17;o++)e(-56+3*o,24.33,1841,.17,.28,12.42,12507099),o%4===0&&e(-56+3*o,11.79,1842.6,.9,23.64,.9,7767941)}function x1({add:e,bright:t}){e(0,4.55,-1.86,24.34,.31,4.75,3295065),e(0,4.78,-1.86,24.31,.18,4.73,12307663),e(0,4.38,-4.19,24.14,.13,.16,9150884),t(0,4.31,-4.04,23.77,.047,.068,16767902);for(let i of Cn)e(i,2.23,-3.61,.29,4.46,.29,9150884),e(i,.21,-3.61,.4,.42,.4,3295065),e(i,4.17,-2.06,.154,.3,4.46,12307663);for(let i=-11;i<=11;i++)e(i,4.358,-2.13,.057,.19,4.1,9871515),i%2&&t(i,4.224,-2.13,.053,.063,3.71,16767666);let r=16634262;for(let i of[-1,1]){let s=6.6*i;e(s,.42,-6.68,.24,.84,.24,3295065),t(s,.771,-6.68,.27,.1,.27,r),e(i*Ct,1.93,0,.125,3.86,.32,9150884),e(i*2.59,1.74,.02,.064,3.33,.3,6453376),e(i*2.59,1.3,-.178,.057,.78,.07,16113084),e(i*7.1,.16,-.096,9.69,.32,.19,3295065);for(let c=0;c<=3;c++){let l=i*(3+c*3);e(l,11.46,.17,.148,22.91,.23,9150884),e(l,11.46,.41,.048,22.91,.23,3755610)}}e(0,3.93,-.036,24,.21,.224,9150884),e(0,3.97,-.13,5.72,.37,.32,3295065);for(let i of[-1,1])e(4.57*i,1.708,-.18,1.168,1.95,.096,9150884),t(4.57*i,.729,-.186,1.102,.023,.068,9622226);t(0,3.734,-.06,5.92,.031,.213,r);for(let i=0;i<=6;i++){let s=4.8+i*2.94;e(0,s,.21,24,.112,.17,12307663),e(0,s,.788,24,.105,.128,9150884);for(let c=-5;c<=5;c++)e(c*2.28,s,.463,.058,.064,.87,12307663,.39*(c%2?-1:1))}}function g1({add:e,bright:t}){e(0,11.31,27.73,23.34,22.64,.26,5269112),e(0,2.18,27.47,23.32,4.36,.28,3360336);for(let r=-4;r<=4;r++)e(r*2.566,2,27.28,2.51,4,.114,5268331),t(r*2.566,3.34,27.183,2.35,.032,.047,16764553),e(r*2.566,12.94,27.28,.1,18.9,.4,7440277);e(0,1.856,27.153,5.89,2.82,.17,1515303),t(0,.427,27.16,5.991,.032,.12,8773598);for(let r of[-1,1]){let i=r*7.31;e(i,1.72,27.176,3.36,3.44,.124,2372669);for(let s of[-1,1])e(i+.613*s,1.306,27.064,1.2,2.612,.067,10398629),e(i+1.314*s,1.347,27.095,.158,2.694,.185,4413029),e(i+1.44*s,1.338,27.052,.061,2.676,.063,11839384),t(i+1.415*s,1.322,27.011,.032,2.644,.042,16770481);e(i,2.67,27.077,2.782,.094,.087,5794415),e(i,3.01,27.111,2.76,.514,.128,1319980),e(i-r*1.755,1.32,27.127,.157,.47,.084,1252388);for(let s=0;s<2;s++)t(i-r*1.755,1.284+s*.095,27.073,.054,.041,.025,s?11530991:15252858);for(let s of[3.403,9.557])for(let c=0;c<10;c++){let l=r*(s+c*.158);e(l,1.862,27.134,.078,3.61,.133,c%3?8938821:12032107),(c===0||c===9)&&t(l,1.89,27.046,.014,3.11,.022,15910793)}}for(let r=0;r<4;r++){let i=4.314+r*4.54;e(0,i,26.254,23.12,.592,2.117,10332070),e(0,i-.116,25.154,23.12,.167,.088,2372669),t(0,i-.224,25.148,22.37,.043,.067,16765058),e(0,i+1.319,25.187,22.991,.052,.081,2242885);for(let s=-8;s<=8;s++)e(s*1.349,i+.814,25.211,.038,1.02,.047,11322055);for(let s=-4;s<=4;s++){let c=s*2.466;e(c,i+2.28,27.08,2.381,3.883,.087,1590357),e(c+1.21,i+2.28,27.021,.082,3.89,.154,8889517),t(c,i+3.647,26.973,2.189,.059,.042,(s+r)%3===0?16767354:7379873)}}e(0,5.21,20.92,23.27,.57,4.1,14475484),e(0,5.48,18.82,23.3,.23,.13,7440277),e(0,6.36,18.83,23.3,.061,.077,2112328);for(let r=0;r<21;r++)e(-11.4+r*1.14,5.94,18.83,.044,.919,.056,2372669);t(0,4.91,19,23,.045,.088,16772545);for(let r of[-1,1]){let i=r*(It+.12);e(i,11.29,13.82,.18,22.58,27.64,3623252);for(let s=0;s<9;s++){let c=1.83+3*s;e(i-r*.133,2.02,c,.083,3.94,2.938,s%4?7169116:1519413),e(i-r*.207,1.928,c,.085,3.8,.043,10521442),e(i-r*.11,14,c,.063,16.6,.15,10335162),s%2===0&&(e(i-r*.24,11.27,c,.56,22.54,.74,2372669),t(i-r*.54,2.5,c,.054,3.21,.098,16766878))}for(let s=0;s<4;s++){let c=4.3+s*4.54;e(i-r*.724,c,13.87,1.64,.62,27.92,10198426),e(i-r*1.47,c+1.28,13.87,.088,.065,27.92,2372669),t(i-r*1.53,c-.08,13.87,.1,.054,27.92,16770743);for(let l=0;l<16;l++)e(i-r*1.47,c+.731,.9+l*1.73,.065,1.125,.072,7440277)}for(let s=0;s<6;s++){let c=4.7+s*4.1;t(i-r*.161,15.2,c,.152,12.79,1.26,3302518)}}e(0,22.62,14,23.42,.084,28,7905702);for(let r=0;r<12;r++){let i=r*2.45;e(0,22.2,i,23.6,.17,.19,2372669),e(0,21.41,i,23.6,.15,.146,7440277);for(let s=-5;s<=5;s++)e(s*1.89,21.81,i,2.07,.106,.132,7440277,0,0,s%2?.41:-.41);r%2&&t(0,22.44,i+.88,22.6,.097,.521,14610427)}for(let r=-6;r<=6;r++)e(r*1.75,21.98,13.96,.144,.3,28,7440277);for(let[r,i,s,c]of Lo){let l=s>c,p=Math.max(s,c),f=Math.min(s,c),u=(m,x,b,h,g,y,k,v=!1)=>(v?t:e)(r+(l?b:m),x,i+(l?m:b),l?y:h,g,l?h:y,k);u(0,.407,0,f*.964,.113,p*.987,2372669);for(let m of[-1,1])u(0,.202,p*.346*m,f*.803,.404,.159,2505285),u(0,.046,p*.346*m,f*.85,.09,.245,2503489),u(m*f*.389,.359,0,.028,.018,p*.916,16172663,!0),u(m*f*.458,.433,0,.041,.039,p,12301993);let d=[9790015,11367750,11764568,8540728,10052673];for(let m=-5;m<=5;m++){let x=f*.09*m;u(x,.494,0,f*.079,.078,p,d[(m+5)%5]),u(x,.538,0,f*.067,.012,p-.022,d[(m+7)%5]);for(let b of[-1,1])u(x,.545,b*p*.45,.013,.005,.013,2169367)}}}function b1(e,t,o,n,a){let r=e.children[0];if(!r)return Object.assign(()=>{},{view:()=>null});let{mat:i,doors:s}=ci(r.material,t),[c,l]=ot(0,0),p=new _,f=new _,u=new _,d=new _;p.position.set(c,0,l),p.rotation.y=So,p.add(f,u),u.matrixAutoUpdate=!1,u.matrix.elements[8]=-Oe,u.matrixWorldNeedsUpdate=!0;let m={value:0},x={group:e,actor:null,sealed:!1},b=new ko;b.fog=n.fog,b.children.push(...n.children.filter(z=>z.isLight));let h,g=!1,y,k=!1,v=new Set,S=new $e;function T(z,I){let R=o.getRenderTarget(),B=o.getScissorTest(),J=z.frustumCulled;o.getScissor(S);try{I?o.setRenderTarget(h):(o.setScissor(0,0,1,1),o.setScissorTest(!0)),z.frustumCulled=!1,b.children.push(z),o.render(b,a)}finally{b.children.pop(),z.frustumCulled=J,I?o.setRenderTarget(R):(o.setScissor(S),o.setScissorTest(B))}}function*C(z,I){if(g)return;let R=[];z.traverse(B=>{B.isMesh&&!v.has(B.material)&&(v.add(B.material),R.push(B))});for(let B of R){if(g||(o.compile(B,a,b),yield"day",g))return;if(I){h??(h=new vn(1,1));let J=o.getRenderTarget();try{o.setRenderTarget(h),o.compile(B,a,b)}finally{o.setRenderTarget(J)}yield"wet"}}if(I)for(let B of R){if(g||(T(B,!1),yield"main pixel",g)||(yield"settle",g)||(T(B,!0),yield"mirror pixel",g))return;yield"settle"}}function*q(z){yield*C(new Z(r.geometry,i),z),r.material=i;let I=new lt,R=new wa({color:16777215,emissive:2106669}),B=new H;for(let[K,Y,V]of[[d,"Cornices",m1],[f,"Entrance",x1],[u,"Mezzanine",g1]]){let W=u1(K,Y);V(W),W.finish(I,R,B),yield Y,K===d&&(yield*C(K,z),e.add(K))}let J=(K,Y,V,W)=>{let G=new E(V,W),ae=G.attributes.position;for(let Be=0;Be<ae.count;Be++)G.attributes.uv.setXY(Be,(K+ae.getX(Be))/24+.5,(Y+ae.getY(Be))/22.8);let ve=new Z(G,s);ve.position.set(K,Y,-.122),f.add(ve)};J(0,13.35,24,18.9);for(let K of[-1,1])J(K*(12+Ct)*.5,1.95,12-Ct,3.9);yield*oi(f,u,o),yield"type",ei(u),yield"leaves",ti(u,m),ni(u,f,m),yield"surfaces",y=ii(p,m),yield"shoals",yield*C(p,z),h?.dispose(),v.clear(),e.add(p),e.userData.open=!0}let L;function w(z,I,R,B,J){let K=Math.hypot(z-c,I-l);if(!k){g=K<(R?318:214),L??(L=q(R));do{let Y=L.next();k=Y.done,e.userData.phase=Y.value}while(g&&!k);k&&(L=null)}d.visible=K<(R?473:337),f.visible=k&&K<(R?310:198),u.visible=k&&K<(R?167:113),i.uniforms.openHall.value=u.visible?1:0,y&&(y.visible=u.visible),J&&u.visible&&(m.value=B)}return w.view=(z,I)=>{let R=u.visible&&fi(z);return R?(x.actor=I,x.sealed=R===2,x.sealed&&(d.visible=!1),x):null},w}var W0=4.36,ln=7.84,di=1.07,Jn=2.31,O0=.212,hi=.124,Q0=.031,Vo=[{title:"접어 둔 여름",object:"종이배",bearing:.919,sway:0,rate:0,intro:"언니, 유리 안에 종이배가 반쪽만 보여. 옆으로 걸어 볼래?",who:"isol",reply:"네가 접은 배다. 소나기가 그치면 구두 상자에 한 척씩 말려 뒀지."},{title:"막차의 창가",object:"219번",bearing:-1.176,sway:.066,rate:1.44,intro:"그날은 배 한 척이 없어졌어. 219번 창가에 두고 내렸나 봐.",who:"isol",reply:"네가 잠들어서 한 정거장 더 갔던 날? 난 네가 깰까 봐 숨도 못 쉬었어."},{title:"나란히",object:"물고기 한 쌍",bearing:2.974,sway:.104,rate:1.72,intro:"사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어.",who:"byeol",reply:"그 배는 그날 창문에 붙여 뒀어. 비가 올 때마다 같이 달리라고."}],pn=(e,t=W0)=>ot(Lt-t*Math.sin(e),Pt-t*Math.cos(e));function ui(e,t){let[o,n]=zo(e,t);return Math.atan2(Lt-o,Pt-n)}function mi(e,t){let[o,n]=pn(e,di*t);return{x:o,z:n,y:Jn,scale:1-t*di/ln}}function y1(e){e.visitSteel(),e.stage=9;let t=0,o=0,n=e.summer={phase:"focus",index:0,turn:0,angle:0,time:0,feedback:0,errors:0,retakes:0,points:[],pictures:[],fine:!1,lit:!1,get memory(){return Vo[n.index]},get target(){let l=n.memory;return l.bearing+l.sway*Math.sin(l.rate*o)},get delta(){return be(n.angle,n.target)},get near(){return Math.abs(n.delta)<=hi},get perfect(){return Math.abs(n.delta)<=Q0},get score(){return n.points.reduce((l,p)=>l+p,0)+(n.points.length===Vo.length&&!n.errors&&!n.retakes?10:0)},get silver(){return n.points.filter(l=>l===330).length},get prompt(){return n.phase==="review"?n.index===2?"엽서":"다음":"촬영"},get words(){return["05  /  유리 속의 여름","0"+(n.index+1)+"　"+n.memory.title,n.memory.object+"  ·  두 조각을 겹쳐 보세요"]},advance:s,action:c,recover:i};function a(){n.phase="focus",n.fine=n.lit=!1,n.time=n.feedback=o=t=0,e.say("byeol",n.memory.intro,7)}function r(){let l=n.angle-O0,[p,f]=pn(l),u=-Math.PI/2-Gt-l,d=P(n.turn*W0/.52,-1,1)*Math.PI/2,m=u+d,x=e.resetCamera?m:e.a+P(be(e.a,m),-.16,.16);e.s.set([p,f,x,Math.abs(n.turn)*W0,0])}function i(){n.phase==="review"?(n.points.pop(),n.pictures.pop(),n.retakes++,n.phase="focus",n.time=0,e.radio=null,e.effect("open")):n.phase==="focus"&&(n.angle=n.index?Vo[n.index-1].bearing:0,n.turn=0,e.resetCamera=!0,a(),r())}function s(l){if(e.sim.run(0,0,!1,!0,e.x-X(e.z),!1),n.time+=O,n.feedback=Math.max(0,n.feedback-O),n.phase==="focus"){let p=P(l.turn||0,-1,1),f=Math.abs(n.delta);n.fine=!!l.brake,p&&(e.moving=!0),e.moving&&(e.time+=O),o+=O*(n.fine?.32:1);let u=n.fine?.216:.358+.852*P((f-.12)/.255,0,1),d=(!p||n.turn*p<0?9.6:5.35)*O;n.turn+=P(p*u-n.turn,-d,d),n.angle=be(0,n.angle+n.turn*O),!n.lit&&n.near&&n.time-t>.38&&(t=n.time,e.effect("near")),n.lit=n.near}r()}function c(){if(n.phase==="review"){if(n.time<.33)return;if(n.index===Vo.length-1){n.phase="done",e.summerBest=Math.max(e.summerBest||0,n.score),e.reward(20,!0),!n.errors&&!n.retakes&&e.reward(21,!0),n.silver===3&&e.reward(22,!0),e.radio=null,e.stage=4,e.completed=!0,e.resetCamera=!0,e.effect("finish");return}n.index++,a();return}if(n.phase!=="focus")return;if(!n.near){if(n.feedback>.89)return;n.feedback=1.16,n.errors++,e.effect("miss");return}let p=(Math.abs(n.delta)-Q0)/(hi-Q0);n.points.push(n.perfect?330:330-Math.max(1,Math.round(80*p))),n.phase="review",n.turn=n.time=n.feedback=0,n.fine=!1,e.s[3]=0,e.effect("pickup"),e.say(n.memory.who,n.memory.reply,60)}a(),r()}function xi(){let e=new _;e.name="Summer • field camera";let t=1581870,o=10987948,n=5661808,a=14701880;Q(e,0,0,0,.18,.094,.049,t,.009),Q(e,0,.036,0,.181,.019,.051,o,.005),Q(e,-.026,.046,0,.049,.023,.044,t,.006),Q(e,-.026,.045,.022,.033,.015,.011,n,.003);for(let p of[-1,1]){Q(e,p*.08,-.005,-.011,.028,.088,.063,2370359,.008);for(let f=0;f<5;f++)Q(e,p*.092,.009-.009*f,-.012,.005,.003,.034,n,.001);Q(e,p*.079,-.036,.018,.018,.009,.018,a,.002)}for(let[p,f,u,d]of[[.04,.015,-.029,n],[.038,.032,-.048,t],[.039,.005,-.061,o],[.033,.012,-.064,1522242],[.027,.002,-.071,924200]])xe(e,new _e(p,p,f,32),new De({color:d,shininess:42}),0,0,u).rotation.x=Math.PI/2;for(let p=0;p<3;p++)Q(e,.06,.015-.015*p,.026,.007,.008,.004,n,.001);Q(e,-.009,-.003,.026,.118,.071,.009,396313,.004),Q(e,-.009,-.003,.031,.109,.063,.002,Xe(423293)),Q(e,-.009,-.017,.032,.086,.012,.002,Xe(742760));for(let p of[-1,1])Q(e,-.009+p*.029,-.003,.033,.002,.025,.001,Xe(9894108)),Q(e,-.009,.014*p-.003,.033,.059,.002,.001,Xe(9894108));let r=new H({color:13757303});Q(e,-.009,0,.034,.015,.006,.001,r),Q(e,.062,.026,.027,.008,.003,.003,r),Ee(e);let i=Q(e,.061,.049,0,.026,.01,.023,a,.003),s=new F,c=new F,l=1;return function(f,u,d,m){if(e.visible=u.stage===9,!e.visible)return;f.body!==e.parent&&f.body.add(e);let x=u.summer,b=1-P(Math.abs(x.turn)/.86,0,1);l+=(b-l)*(1-Math.exp(-d*9));let h=x.phase==="review"&&x.time<.26?Math.sin(Math.PI*x.time/.26):0;r.color.set(x.near?10682334:16100707),i.position.y=.049-.004*h;let g=.295+.306*l+(m?.004*Math.sin(u.time*3):0),y=-.359-.059*l;e.position.set(0,g,y),e.rotation.x=.13*l-.06,f.head.rotation.x+=.132*l,f.head.rotation.y*=.42;for(let k of f.sides){let v=k.s;s.set(v*.089,g-.005,y+.001),c.set(v*.53,-1,.11),Ka(k,s,c),k.hand.userData.grip(.44,v===1?.19+.4*h:.34)}}}var k1="#ffb442",v1="#5fffe4";function gi(e,t){let o=document.createElement("canvas");o.width=900,o.height=540;let n=o.getContext("2d",{willReadFrequently:!0});n.translate(450,270);let a=t?k1:v1;n.lineCap="round",n.lineJoin="round";function r(l,p=6,f=0){typeof l=="string"&&(l=new Path2D(l)),f&&(n.globalAlpha=f,n.fillStyle=a,n.fill(l)),n.shadowColor=a,n.strokeStyle=a,n.lineWidth=p*2.75,n.shadowBlur=p*3,n.globalAlpha=.24,n.stroke(l),n.shadowBlur=p,n.globalAlpha=.88,n.lineWidth=p*1.64,n.stroke(l),n.globalAlpha=1,n.shadowBlur=0,n.lineWidth=p*.68,n.strokeStyle=t?"#fffce0":"#ecffff",n.stroke(l)}function i(l,p,f,u,d){let m=new Path2D;m.arc(l,p,f,0,Math.PI*2),r(m,u,d)}function s(l,p,f){n.save(),n.translate(l,p),n.scale(f/10,f/10),r("M-11 0 Q-1 -1 0 -13 Q1 -1 11 0 Q1 1 0 13 Q-1 1 -11 0Z",2.6,.54),n.restore()}if(e===0)t?(r("M-305 -24 L-179 109 L156 109 L304 -24 L27 53 L-23 53 Z",8,.31),r("M-300 -21 L-239 62 L-62 43 M158 105 L69 43 M-27 53 L-174 105",4),r("M-98 147 Q-68 128 -39 147 T19 147 T77 147 T135 147 T193 147",4.8),r("M-235 183 Q-205 164 -176 183 T-118 183",3),s(175,-153,18),s(222,-114,8),s(-345,80,11)):(r("M-136 17 L-5 -189 L132 17 M-5 -188 L-5 -48",7,.19),r("M-7 -180 L-91 -26 M30 -87 L78 -16",3.2),r("M-5 -174 L-91 -138 L-5 -120 Z",4.8,.5),r("M-288 -17 L-104 -40 M289 -16 L104 -40",4.8),r("M-303 145 Q-273 126 -244 145 T-186 145 T-128 145 M204 178 Q234 159 263 178 T321 178",5.3),s(-240,-145,14),i(-191,-106,8,4),s(292,85,12));else if(e===1)if(t)r("M-273 35 V-96 Q-273 -154 -220 -154 H186 Q237 -154 254 -103 L277 35 M-268 -82 H251 M-214 -75 V14 M-127 -75 V14 M-46 -75 V14 M55 -75 V14 M142 -75 V14 M178 -75 L194 14",7),r("M-184 -155 V-179 H-36 V-155 M-252 -45 H-232 M229 -15 H258",5),r("M61 -133 H84 V-117 H61 V-101 H84 M98 -133 H108 V-101 M128 -101 H151 V-133 H128 V-117 H151",6),r("M-305 2 H-344 M-306 -34 H-374 M-310 45 H-334",5),s(-310,-122,19),s(194,170,10);else{r("M-272 33 H277 V94 Q277 112 251 112 H206 C200 35 106 35 99 112 H-103 C-110 35 -201 35 -208 112 H-250 Q-272 112 -272 94Z",7,.18),r("M-79 68 H79 M-76 85 H35 M-222 75 H-246 M228 75 H252",5);for(let l of[-155,153])i(l,115,36,8),i(l,115,10,5,.9);r("M-307 157 H264 M-262 179 H-145 M-27 179 H103",4.7),s(315,-84,19),s(289,-137,8)}else n.save(),t||n.rotate(Math.PI),r("M-199 -73 Q-100 -201 42 -144 Q118 -112 181 -81 Q113 -53 48 -34 Q-91 7 -199 -73 Z",7,.15),r("M160 -86 Q221 -150 283 -141 Q266 -96 236 -71 Q263 -35 270 5 Q218 -7 158 -74 M225 -79 L260 -112 M226 -61 L249 -28",6,.13),r("M-59 -147 Q5 -218 103 -180 L38 -145 M-38 -26 Q-11 4 44 2 L24 -27 M-112 -129 Q-71 -88 -110 -34",5,.16),r("M-44 -96 Q23 -96 54 -68 Q-8 -49 -44 -96 M74 -109 L116 -88 M88 -63 L124 -74",4),i(-146,-84,8,5,1),i(-230,-129,7,4),i(-260,-166,14,4),s(206,-183,13),s(337,-68,10),n.restore();t?i(0,0,22,5):i(0,0,6,6,1);let c=new vo(o);return c.colorSpace=Ot,c.anisotropy=4,c}var G0=696,Z0=278,J0=5.02,bi=e=>360/Math.PI*Math.atan(.5*e/ln);function M1(e,t,o,n){let a=n.width,r=n.height,i=new Uint8Array(a*r*4),s=new vn(a,r,{colorSpace:Ot,samples:2}),c=o.clone();c.aspect=a/r,c.fov=bi(J0/c.aspect),c.updateProjectionMatrix();let l=e.getRenderTarget();try{e.setRenderTarget(s),e.render(t,c)}finally{e.setRenderTarget(l)}return e.readRenderTargetPixelsAsync(s,0,0,a,r,i).then(()=>{let p=n.getContext("2d"),f=p.createImageData(a,r);for(let u=0;u<r;u++)f.data.set(i.subarray(u*a*4,(u+1)*a*4),(r-1-u)*a*4);p.putImageData(f,0,0),n.dataset.kind="print"}).finally(()=>s.dispose())}function w1(e,t,o){let n=xi(),a=new _;a.name="Summer • glass negatives",e.add(a);let r=[],[i,s]=pn(0,0),c=new E(3.18,1.908,20,2);function l(x){x.uniforms.tankAxis={value:new kn(i,s)},x.vertexShader=`uniform vec2 tankAxis;
`+x.vertexShader.replace("#include <project_vertex>",`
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
    `)}for(let x of[-1,1]){let b=new Z(c,new H({side:te,transparent:!0,forceSinglePass:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));b.material.onBeforeCompile=l,b.renderOrder=9+x,b.name=x>0?"Summer • amber":"Summer • sea",r.push(b),a.add(b)}let p=new Map,f=matchMedia("(min-aspect-ratio:9/10) and (max-aspect-ratio:3/2) and (min-height:601px) and (pointer:coarse)"),u;function d(x,b,h,g,y,k){if(n(g,b,y,k),a.visible=b.stage===9,!a.visible)return;let v=b.summer,[S,T]=pn(v.phase==="review"?v.angle:ui(h.x,h.z)+O0,ln);x.position.set(S,Jn,T),x.lookAt(i,Jn,s);let C=Math.max(5.23*x.aspect,f.matches?8.92:5.84);u!==C&&document.querySelector("#lens").style.setProperty("--printWidth",100*J0/C+"vw"),u=C,x.fov=bi(C/x.aspect);let q=v.target;for(let L=0;L<2;L++){let w=r[L],z=v.index*2+L;p.has(z)||p.set(z,gi(v.index,L===1)),w.material.map=p.get(z),w.material.opacity=.14+.85*P((Math.cos(v.delta)+.15)/.84,0,1);let I=mi(q,L===1?1:-1);w.position.set(I.x,I.y,I.z),w.rotation.y=So+Math.PI+q,w.scale.setScalar(I.scale)}}function m(x,b){if(x.phase!=="review"||x.pictures.length>x.index)return;let h=document.createElement("canvas");h.width=G0,h.height=Z0,x.pictures.push(h);let g=o.domElement,y=2*ln*Math.tan(b.fov*Math.PI/360),k=J0/y*g.height,v=k*Z0/G0;h.getContext("2d").drawImage(g,(g.width-k)/2,(g.height-v)/2,k,v,0,0,G0,Z0),h.dataset.kind="frame",M1(o,t,b,h).catch(()=>{})}return{frame:d,expose:m}}var _n={address:"https://shko241125.github.io/teheran-road/play/?mission=summer",rows:["11111110111110110001111110010111101111111","10000010001100100110000110010010101000001","10111010100011101011011000111010001011101","10111010100111111111000011010110001011101","10111010011001001010000011011010001011101","10000010110000111100110101010101001000001","11111110101010101010101010101010101111111","00000000101010010000010100011110000000000","01010111111111000011011101010001111101101","10100100111101011110110111100000101001101","11001111001101011001101111000101010101110","01001101000100110110110111000010000110101","00111010000101010000111101001111011101001","00001001001110011101010100110000000001010","11100111010110000001011101011000101111111","11110001100010010011101101101111001110011","00101111010101000001000000011111000101000","01010100100110010001000100101010001100011","10001010010111011111001011000010011011011","00101000001010110101010011011110001101010","01101110000110011110100010111110011100110","00101101000011100010010001001010111000011","01011111101111000111100011101011100110110","01000000110011000111100111011000010110111","00001110110101101010001101100101111000010","01100101001100001111101000101001010101000","10010011001101011100001111000000101110011","10111000011101100001000001001110111000000","00111111111000010011101010011100100000011","00010100101001010000001010110111010101001","10011011111011001111010110100101100011111","00010000001101101001001010111111110001001","10111011101010001000010011101001111111110","00000000101010000101100011001001100011011","11111110111001111010110001101100101010100","10000010100010010101001111011100100010100","10111010011101001001000110111000111110011","10111010101111000000100010100000011011100","10111010011101010011000100001011100011001","10000010110001000011110101111111110100010","11111110011010001110011000100101101111010"]};var yi=`body.summerWalk #hud :is(#cluster, #coach, #minibtn, #viewBtn, #dodge, #turbo, #leapHelp),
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
`;var ne=e=>document.getElementById(e),_0=(e,t)=>{let o=ne(e);o.textContent!==t&&(o.textContent=t)};function z1(e,t,o){let n=e.stage===9&&e.summer,a=ne("focusHUD");if(n&&!ne("insetFilm")){let u=document.createElement("style");u.id="insetFilm",u.textContent=yi,document.head.append(u)}if(po&&po!==e.summer&&ki(),!n&&a.hidden)return;if(document.body.classList.toggle("summerWalk",!!n),a.hidden=!n,!n){ne("stick").dataset.cue="",ne("use").classList.remove("framed");return}let r=n.phase==="review",i=n.near||r,s=n.delta>0;a.classList.toggle("review",r),a.classList.toggle("centred",i),a.classList.toggle("precise",n.perfect),ne("retake").hidden=!r,ne("use").classList.toggle("framed",i),ne("stick").dataset.cue=i?"":s?"KeyD":"KeyA";for(let[u,d]of[...ne("focusDots").children].entries())d.classList.toggle("lit",n.points.length>u),d.classList.toggle("active",u===n.index);let c=n.feedback>0&&!i,l=r?(n.points[n.index]===330?"은빛 초점":"사진에 담았어요")+"　+"+n.points[n.index]:i?n.perfect?"은빛 초점":"초점이 맞았어요":c?s?"오른쪽으로 조금 더　→":"←　왼쪽으로 조금 더":s?"오른쪽으로　→":"←　왼쪽으로";_0("focusHint",l);let p=Math.tanh(n.delta*1.45);ne("focusBar").style.setProperty("--aim",(50+p*47).toFixed(2)+"%");let f=r?t?n.index===2?"엽서에 담기":"다음 사진으로":"E "+(n.index===2?"엽서 만들기":"다음 장면")+"  ·  R 다시 찍기":i?t?"촬영을 누르세요":"E로 촬영":n.fine?"정밀 이동  ·  두 원을 맞추세요":Math.abs(n.delta)>.34?t?"좌우 이동 · 두 빛을 겹치세요":"A  D  좌우 이동  ·  Space 정밀":t?"정밀 버튼을 누른 채 이동":"Space를 누른 채 이동";_0("focusCue",f),ne("lens").classList.toggle("blink",o&&r&&n.time<.19)}function C1(e){let t=document.createElement("canvas");t.width=1080,t.height=1350;let o=t.getContext("2d"),n="#102e40",a="#233f4a",r="#006d68",i="#ed6438";function s(b,h,g,y,k){o.fillStyle=k,o.fillRect(b,h,g,y)}function c(b,h,g,y,k=a,v=650,S=975,T="ui"){o.fillStyle=k,o.font=v+" "+y+"px "+T+", Arial, sans-serif",o.fillText(b,h,g,S)}function l(b,h,g){s(b,h,g,2,"#96a49b")}s(0,0,1080,1350,"#faf4df"),s(0,0,1080,15,r),c("심야선    /    여름 우편국",50,67,25,r,850),c("TEHERAN–RO    •    SEOUL     05",675,66,22,r,850,355,"Arial"),l(50,87,980),c("유리 속의 여름",48,167,71,n,850),c("한이솔    ×    한별",747,157,29,a,700,283);let p=[["소나기가 지나면","종이배를 말렸다."],["창가에 비친 막차.","어깨가 따뜻했다."],["한 정거장쯤 더,","나란히 가고 싶었다."]];for(let b=0;b<3;b++){let h=202+b*291,g=b===1,y=g?50:746,k=h+35;o.drawImage(e.pictures[b],g?334:50,h,696,278),s(y,h,284,278,["#ffe0ae","#cdeae2","#d5e7e8"][b]),c("0"+(b+1),y+26,k+12,31,g?r:a,850),c("+"+e.points[b],y+194,k+10,25,a,700),c(Vo[b].title,y+26,k+72,35,n,840,236),l(y+26,k+94,230),p[b].forEach((v,S)=>c(v,y+26,k+143+38*S,25,a,580,233))}l(50,1090,980),c("별아, 다음 비가 오면 내가 창가에 앉을래.",50,1161,36,n,830,715),c("테헤란로 440    /    유리홀에서 함께 찍은 세 장",50,1216,26,r,680,697),c("심야선    /    "+e.score+"점",50,1294,28,n,800),c("휴대폰으로 비춰서 촬영 시작   →",395,1293,23,a,650,364);let f=_n.rows.length,u=Math.floor(240/(f+8)),d=(f+8)*u,m=1030-d,x=1111;return s(m,x,d,d,"#fff"),_n.rows.forEach((b,h)=>{for(let g=0;g<f;g++)b[g]==="1"&&s(m+u*(g+4),x+u*(h+4),u,u,n)}),s(0,1339,1080,11,i),t.toDataURL("image/jpeg",.955)}function P1(){let e=ne("photoSheet"),t=ne("printShot"),o=ne("photoSave");if(e.open||!ne("savePrint").hasAttribute("href"))return;let n=e.getAttribute("aria-label"),a=o.textContent,r=t.alt;e.setAttribute("aria-label","엽서 미리보기"),ne("photoClose").onclick=()=>e.close(),t.alt=ne("keepsake").alt,t.src=o.href=ne("savePrint").href,o.download=ne("savePrint").download,o.textContent="엽서 저장 ↓",ne("photoStatus").textContent="1080 × 1350",o.hidden=t.hidden=!1,e.addEventListener("close",()=>{e.setAttribute("aria-label",n),t.alt=r,o.textContent=a,t.removeAttribute("src"),o.removeAttribute("href"),t.hidden=o.hidden=!0},{once:!0}),e.showModal()}var po;function ki(){ne("keepsake").removeAttribute("src"),ne("savePrint").removeAttribute("href"),po=null}function L1(e,t){let o=e.summer,n=o?.phase==="done"&&(t==="end"||t==="pause")&&o.pictures.length===3;if(ne("summerCard").hidden=!n,n&&po!==o){let r=C1(o);ne("keepsake").src=r,ne("savePrint").href=r,ne("copyMission").dataset.link=_n.address,ne("viewPrint").onclick=P1,po=o}if(po&&po!==o&&ki(),t!=="end"||o?.phase!=="done")return;ne("panel").querySelector("h2").textContent="한 정거장 더",_0("story","별에게서 다시 문자가 왔다. “언니, 내일 비 온대.” 이솔은 신발장 위에서 빈 구두 상자를 꺼냈다.");let a=e.newBadges.length?'<div class="reward">새 배지　'+e.newBadges.map(r=>Sa[r]).join(" · ")+"</div>":"";ne("outcome").innerHTML='<div class="summary">'+[["촬영",3+o.errors+o.retakes+"회"],["은빛 초점",o.silver+"/3"],["합계",o.score],["최고",e.summerBest]].map(([r,i])=>"<span><strong>"+i+"</strong>"+r+"</span>").join("")+"</div>"+a}var Pi={};Fi(Pi,{actRescue:()=>lr,alleyEnding:()=>Si,alleyHUD:()=>Ti,echoAction:()=>T0,echoCoach:()=>vi,echoControls:()=>Rr,echoDestination:()=>Lr,echoEnding:()=>Ci,echoHUD:()=>zi,echoPrompt:()=>Ir,echoText:()=>Mi,endingShot:()=>Jt,instructions:()=>wi,loadSide:()=>ur,openPaper:()=>I0,paperAction:()=>Or,paperCoach:()=>Hr,paperControls:()=>Zr,paperPrompt:()=>Qr,paperRoute:()=>dt,paperText:()=>_r,rescueControls:()=>pr,rescuePrompt:()=>Ko,rescueTarget:()=>Vn,rescueText:()=>dr,resetRescue:()=>Bn,restartEcho:()=>Qn,rollCredits:()=>Nr,saveSide:()=>hr,startEcho:()=>Pr,startRescue:()=>k0,updateEcho:()=>Kr,updatePaper:()=>Jr,updateRescue:()=>fr});function I1(e){let t=e.echo;switch(t.phase){case"seek":case"ready":return an(t,t.truck.z+t.truck.v*.44);case"pass":return qe+Te[t.index].side*3.84;case"return":return t.returnLane;case"bonus":return Qe[yt(t.primary)].lane;default:return 0}}function vi(e,t){let o=e.echo;if(o.off>.92)return{code:"KeyR",msg:t?"복귀 버튼":"R 복귀"};if(e.s[3]<4.2)return{code:"KeyW",msg:t?"↑ 누르기":"W 가속"};if(o.phase==="ready")return{code:"KeyE",msg:t?"접속 누르기":"E 접속",urgency:!0};let n=I1(e),a=e.steeringAssist&&e.lane!==null?-e.lane:X(e.z)-e.x;if(n&&Math.abs(n-a)>1.93){let r=n>a;return{code:r?"KeyD":"KeyA",msg:(r?"→ ":"← ")+(t?"한 번":"짧게 "+(r?"D":"A")),urgency:o.phase==="pass"||o.phase==="bonus"}}return!e.steeringAssist&&o.phase==="seek"&&Gn(e)<44&&e.s[3]>o.truck.v+3?{code:"Space",msg:"간격 유지 · 제동"}:null}function Mi(e){let t=e.echo,o=t.index,n="03   /   유령 주파수",a=n+"   ·   "+o+" / 3",r=X(e.z)-e.x;if(t.phase==="seek"){let i=Math.round(Gn(e)),s=e.z<Te[o].open&&i<=56;return[a,Math.abs(r-kt(t))>1.86?"발신차 뒤로 이동":i>51?"발신차 따라잡기":s?"속도 유지":"신호 수신 중",s?"수신 구간까지  "+Math.ceil(Te[o].open-e.z)+" m":"간격  "+i+" m  ·  목표 12~51 m"]}return t.phase==="ready"?[a,"접속 버튼 누르기","수신 완료  ·  추월 준비"]:t.phase==="pass"?[a,(Te[o].side<0?"왼쪽":"오른쪽")+" 차로로 추월","기록 복사  ·  "+Math.max(0,7.5-t.readTime).toFixed(1)+"초 남음"]:t.phase==="return"?[a,"발신차 보내기","옆 차로에서 가속 유지"]:t.phase==="route"?[n,"먼저 불을 켤 곳 선택","현재  "+Qe[Ut(e)].name+"  ·  "+Math.max(0,Math.round(Dt-e.z))+" m"]:t.phase==="bonus"?[n,Qe[yt(t.primary)].name+"도 켜기","반대편 통과  ·  "+Math.max(0,Math.round(so-e.z))+" m"]:[n,"삼성역 진입",t.both?"두 회선 복구 완료":"남은 거리  "+Math.max(0,Math.round(On-e.z))+" m"]}var vt=e=>document.getElementById(e),Xt=(e,t)=>{vt(e).textContent!==t&&(vt(e).textContent=t)};function wi(e,t){let o=e.rescue;if(Ye(o)){if(o.offTime>1.35||o.offTime<0)return{code:"KeyR",msg:t?"복귀 버튼":"R 복귀"};let n=o.next;if(!n||o.manual||n.enter-o.u>55||o.locked)return null;let r=n.direction>0?"D":"A";return{code:"Key"+r,msg:(n.direction>0?"→ ":"← ")+(t?"한 번":"짧게 "+r)}}return o.phase==="reunion"||o.phase==="comfort"?null:!e.walk||o.phase==="heel"&&(o.waited&&!o.called||Ko(e)==="같이 탑승")||o.phase==="trail"&&pe(e,o.dog)<2.9?{code:"KeyE",msg:(t?"":"E ")+Ko(e)}:o.footAssist?{code:"KeyW",msg:(t?"↑":"W")+" 천천히 걷기"}:{code:"KeyE",msg:t?"방향 안내":"E 방향 안내"}}function Ti(e,t){let o=e.stage===6?e.rescue:null;vt("turnPanel").hidden=!o;let n=o?.phase==="reunion";if(document.body.classList.toggle("reunion",!!n),!o)return;let a=o.next,r=Ye(o);if(vt("turnPanel").classList.toggle("onFoot",!r),r){let i=a?a.enter-o.u:1/0,s=i<=55&&!o.locked&&!o.manual;Xt("turnLead",o.leg?"귀환":"수색"),Xt("turnStatus",o.safe+" / 7"),vt("turnRange").hidden=!s,vt("turnPanel").classList.toggle("confirmed",o.locked),s&&(vt("turnNeedle").style.left=P((55-i)*100/55,.5,99.5)+"%"),Xt("turnName",o.locked?"방향 입력 완료":a?(a.direction===1?"↱  ":"↰  ")+ao(a.direction)+"  "+Math.max(0,Math.round(i))+" m":o.leg?"219번 정류장":"달빛 사진관")}else Xt("turnLead","보리"),Xt("turnStatus",o.phase==="comfort"?Math.min(100,Math.round(o.hand/2.45*100))+"%":""),vt("turnRange").hidden=!0,Xt("turnName",o.phase==="trail"?o.hide>0?"놀랐어요":"발자국 "+Math.min(3,o.trail)+" / 3":o.phase==="comfort"?"냄새를 맡는 중":o.waited&&!o.called?"기다리는 중":o.called?"다가오는 중":"함께 걷는 중")}function Si(e){let t=e.rescue;vt("panel").querySelector("h2").textContent="마지막 승객",Xt("story","역삼역 정류장  ·  "+e.time.toFixed(1)+"초  ·  "+t.rank+" 등급"),Xt("episodeBest","보리와 귀환  "+e.rescueBest.toFixed(1)+"초");let o=t.startles?"보리 놀라서 숨을 때 나도 심장이 멎는 줄 알았어.":t.usedCall?"아까 이름을 부르니까 꼬리부터 움직이던 거 봤어?":"보리가 언니 보폭에 딱 맞춰 걷던 거 봤어?",n=e.newBadges.filter(a=>a>=8).map(a=>["먼저 내민 손","마지막 승객","골목의 달인","발맞추기"][a-8]);vt("outcome").innerHTML='<div class="quote"><span class="portrait" data-face="1"></span><div><b>한별</b><p>'+o+'</p></div></div><div class="quote"><span class="portrait" data-face="2"></span><div><b>한이솔</b><p>알고 보니 내가 길을 잃을까 봐 기다려 준 거 아냐?</p></div></div><div class="quote"><span class="portrait" data-face="3"></span><div><b>박기수</b><p>보리도 집에 갑니다. 오늘 운행은 여기까지예요.</p></div></div><div class="summary">'+[["정밀 회전",t.precise+"/7"],["방향 실수",t.misses],["놀람",t.startles],["복귀",e.mission.recoveryCount]].map(([a,r])=>"<span><strong>"+r+"</strong>"+a+"</span>").join("")+"</div>"+(n.length?'<div class="reward">새 배지　'+n.join(" · ")+"</div>":"")}var Ze=e=>document.getElementById(e),H0=(e,t)=>{Ze(e).textContent!==t&&(Ze(e).textContent=t)};function zi(e){let t=e.echo,o=e.stage===7;if(Ze("echoHUD").hidden=!o,document.body.classList.toggle("chase-radio",o),!o)return;let n=t.phase,a=n==="ready",r=n==="pass",c=n==="route"?Ut(e):n==="bonus"?yt(t.primary):null,l=Te[t.index],p=n==="seek"&&Math.abs(kt(t)-qe)>2.15,f=a?"접속 가능":r?l.side===-1?"← 왼쪽 추월":"오른쪽 추월 →":n==="return"?"옆 차로 유지":n==="seek"?p?"밀착 수신":t.cached?"수신 가속":"신호 수신":n==="home"?"전력 연결":"";Ze("echoHUD").dataset.tone=c||(a||r?"active":n),H0("echoLabel",f),Ze("echoLabel").hidden=!!c,Ze("echoValue").hidden=!!c,Ze("echoOptions").hidden=!c,c&&(Ze("echoStation").classList.toggle("marked",c==="station"),Ze("echoShuttle").classList.toggle("marked",c==="shuttle"));let u=r?1-t.readTime/7.5:p?Math.min(1,t.tracking/1.325):a?1:t.cached||t.hold;Ze("echoProgress").hidden=!!c||n==="return"||n==="home",Ze("echoFill").style.width=100*u+"%",H0("echoValue",r?(7.5-t.readTime).toFixed(1)+"초":n==="home"?t.both?"2 / 2":"1 / 2":n==="return"?"07":Math.round(u*100)+"%");for(let d=0;d<3;d++)Ze("packets").children[d].classList.toggle("read",d<t.index)}function Ci(e,t,o){let n=e.echo,a=n.primary==="station";Ze("panel").querySelector("h2").textContent=n.both?"두 갈래 빛":a?"한 층의 불빛":"막차는 간다",H0("story","유령 주파수  ·  "+Qe[n.primary].name+" 우선  ·  "+e.time.toFixed(1)+"초"+(n.continued?"  ·  이어하기":""));let i=(a?[["byeol","언니, 승강기 문 열렸어. 유아차랑 같이 내려갈게."],["driver",n.both?"막차도 들어왔습니다. 지하에서 올라오는 분들까지 기다릴게요.":"막차는 조금 더 걸리겠네요. 제가 여기서 손님들 모아 놓을게요."]]:[["driver","안내판에 다시 219번이 뜹니다. 이번엔 진짜 막차예요."],["byeol",n.both?"언니, 승강기까지 켜졌어. 다 같이 탈 수 있겠다.":"승강기는 아직이야. 난 여기서 다음 복구반을 기다릴게."]]).map(([p,f])=>'<div class="quote"><span class="portrait" data-face="'+i0[p].tile+'"></span><div><b>'+i0[p].name+"</b><p>"+f+"</p></div></div>").join(""),s=n.both?"반복 호출이 멈췄고 두 회선이 모두 살아났습니다.":n.perfect>=2?"첫 번째 전력선을 지나면 반대쪽 차로로 건너가세요.":"접속 후 바로 방향을 바꿔 정밀 복사 두 번을 노리세요.",c='<div class="result-grade"><b>'+n.rating.rank+"</b><div><strong>복구 평가　"+n.rating.total+"점</strong><p>"+s+"</p></div></div>",l=o([["정밀 복사",n.perfect+"/3"],["복구 회선",n.both?"2/2":"1/2"],["충돌",e.mission.collisions],["다시 수신",n.faults+n.retries]]);Ze("outcome").innerHTML=i+c+l+t}var q1=[[[0,27,28],[18,34,32],[37,37,34],[48,39,38],[54,38,38],[65,40,39],[75,41,40],[84,45,44],[92,44,42],[97,48,46],[115,52,50],[139,50,47],[173,54,53],[207,57,55],[239,60,55],[259,57,51],[277,59,55],[304,58,55],[330,60,55],[340,44,42]],[[0,27,27],[15,33,30],[43,35,31],[57,37,34],[82,37,34],[91,39,36],[100,38,35],[114,35,32],[124,38,32],[139,37,32],[167,39,34],[195,42,36],[230,46,41],[257,48,42],[290,47,41],[310,43,41],[333,41,39],[341,27,28]]],D0=[],{cos:jt,sin:Je,exp:N1,PI:U0}=Math,Li=U0*2,Qo=e=>N1(-e*e);function A1(e,t,o){let n=q1[+t],a=qt(e),r=(c,l,p=0)=>{let[f,u]=to(n,l),d=t&&l>124,m=d?-.92*Qo((l-167+9*jt(c))/19):(.32+.68*Math.min(1,l/110))*(1.44*Je(.195*l+3.82*jt(c)+2.55*Je(c))+1.045*jt(.126*l-3.69*Je(c)+1.94*jt(c))+.75*Je(.062*l+5*c)),x=d?0:-(3.39*Qo((l-98-10*Je(c))/4.77)+4.88*Qo((l-137-16*jt(c+.45))/7.2)+2.54*Qo((l-213+29*Je(c))/11.1)+3.04*Qo((l-255+20*Je(c+.84))/9.41)),b=m+x+p,h=c+.223*Je(l*.008),g=d?1.29*jt(3*h)*Qo((l-211)/77):0;return[(f+b+g)*jt(h)+2.62*Je(l*.021),l,(u+b)*Je(h)+2.75*Je(l*.018),(.91+.022*m+.077*x)*(1+.062*jt(h))]},i=(c,l,[p,f])=>f<9?1251619:f<39?2043198:f<79?1647923:f<92?1186084:o?f<132?3158849:f<230?3751240:2501432:t?f<125?1844018:f<202?12876375:f<300?13996652:13666654:f<137?16218678:f<167?13979170:f<255?14902568:15037746;a.grid(28,98,(c,l)=>r(c*Li,340*l),i,{loop:!0,flip:!0});let s=(c,l,p,f,u=0)=>a.grid(28,7,(d,m)=>{let x=d*Li,b=Je(m*U0);return r(x,c+(m-.5)*l+u*jt(x-1.5),p*(.25+.75*b**.27))},f,{loop:!0,flip:!0});if(s(22,8,2.64,3686996),s(54,25,2.6,3424851,3),s(55,2.46,3.15,7967638,3),s(75,15.2,3.18,1448747),s(75,4.3,3.88,8572891),s(92,9.5,3.81,2437189),s(99,6.55,3.61,t?14842954:16749634),t)s(116,13.21,2.21,3422281),s(122,1.87,2.8,8285790);else{for(let c of[.32,3.364]){let l=(p,f,u)=>r(c+.28*(p-.5)+.11*Je(3.8*f),103+193*f,u);a.grid(6,50,(p,f)=>l(p,f,.64+.94*Je(p*U0)),o?1184803:9319457,{flip:!0});for(let p=0;p<23;p++)a.grid(2,3,(f,u)=>l(.434+.108*f,(p+.15+.54*u)/23,1.87),16757085,{flip:!0})}for(let c of[.93,2.55,4.11,5.72])for(let l of[0,1])a.grid(18,4,(p,f)=>{let u=c+.84*(p-.5);return r(u,111+13*l+7*f+12*Math.abs(2*p-1),1.04)},l?13125411:16758653,{flip:!0})}return a.finish()}function Ii(e,t,o=!1){let n=2*(o?2:Number(t))+ +(e>0),a=new Z(D0[n]??(D0[n]=A1(e,t,o)),Nn());return a.name="sleeve",a}var{sin:Ce,cos:ht,PI:Dn}=Math,fo=2*Dn,j1=1119517,fn=e=>Math.exp(-e*e),hn=[16419639,5955007,8507369];function dn(e,t=0){let o=ht(e),n=Ce(e),a=fn((n-.48)/.176),r=Math.max(0,-n-.63)/.37,i=fn(n/.54),s=[161,167,163][t];return[(s-1.85*a)*o,(s-(t===1?4:12)*r*r)*n,18+i+3.28*a,17.5+1.6*i+2.53*a]}var qi=2369847,Y0=4805995,Hn=1513762;function Ni(e,t){let o=qt(e),n=hn[t],a=dn(0,t)[0],r=[[0,173,-28,106,25,29],[1,172,-25,83,31,29],[2,171,-20,65,34,30],[3,169,-10,51,38,27],[4,171,-6,40,39,20],[5,178,-4,32,37,15],[6,182,-2,28,32,12],[7,185,-2,26,9,.4]];function i(u,d,m=0){let[x,b,h,g,y]=to(r,7*u),k=gt(ht(d),.8),v=gt(Ce(d),.82),S=m+.48*Ce(1.23*h+4*d)+.29*Ce(h+2*d);return[a+x-161+k*(y+S),b+v*(g+S),h+4*k-5.8*v,.83+.17*k]}o.grid(28,29,(u,d)=>i(d,fo*u),(u,d)=>d<.172?j1:d<.354?Hn:qi,{loop:!0,flip:!0});for(let u=0;u<4;u++){o.grid(9,10,(m,x)=>{let b=Ce(Dn*x)*Ce(Dn*m);return i(.286+.474*x,(1.5-u)*.51+(m-.5)*(.27+.18*x),.86+3.9*b**.53)},(m,x)=>x<.123||x>.946?Hn:3686481);let d=Array.from({length:8},(m,x)=>i(.32+.4*x/7,(1.5-u)*.51-.19,1.05));o.cord(d,.63,Y0,10,4)}o.grid(30,9,(u,d)=>{let m=fo*u;return i(.075+.137*d+.018*Ce(m),m,1.3+2.1*Ce(Dn*d)**.31)},(u,d)=>d>.28&&d<.44?n:2896192,{loop:!0,flip:!0});let s=o.count;for(let[u,d]of[19.4,20.3,18.4,16.7].entries()){let m=[30,9,-11,-30][u],x=Math.asin(m/(a-1)),b=[3.41,3.59,3.36,3.18][u],h=(g,y,k=0)=>{let v=1.272-y*b,S=(1.5-u)*.011*y,T=x+S,[C,q,L,w]=dn(T,t),z=Math.sqrt(Math.max(6e-4,1-(Math.max(0,y-.854)/.146)**2)),I=d*.5*(1.04-.167*y+.063*fn((y-.36)/.08)+.069*fn((y-.696)/.085))*z,R=I+k,B=ht(g)*R,J=Ce(g)*R,K=I+B+.19+(.91+Ce(g*2)*.36)*fn((y-.5)/.19),Y=(L+K)*ht(v),V=(w+K)*Ce(v);return[C+Y*ht(T)-J*Ce(T),q+Y*Ce(T)+J*ht(T),V,.776+.22*ht(g)]};o.grid(16,24,(g,y)=>h(fo*g,y),(g,y)=>y>.71||ht(g*fo)<-.1?Hn:qi,{loop:!0});for(let g of[.314,.625]){let y=Array.from({length:10},(k,v)=>h(-1.27+v*.28,g+.012*Ce(v*.8),.66));o.cord(y,.55,Y0,10,4)}o.cord(Array.from({length:10},(g,y)=>h(-1.22,.11+y*.085,.364)),.52,6711411,12,4)}let c=o.count,l=[[0,159,-21,66,14],[1,145,-12,52,18],[2,139,2,36,16],[3,137,15,28,13],[4,132,27,22,12.4],[5,127,36,14,11],[6,126,41,5,9.2],[7,127,42,0,.3]],p=(u,d,m=0)=>{let[x,b,h,g]=to(l,7*d),y=fo*u,k=(a-161)*.068*d;return[a+x-161+k+(g+m)*ht(y),b+(g+m)*.83*Ce(y),h+(g+m)*.6*Ce(y)]};o.grid(19,23,(u,d)=>p(u,d),(u,d)=>d>.83?Hn:3028291,{loop:!0}),o.cord(Array.from({length:10},(u,d)=>p(.412,d*.096,.62)),.66,Y0,12,5);let f=new Z(o.finish(),Nn());return f.name=e<0?"Grip left":"Grip right",f.userData.pads=[s,c],f}function X0(e,t,o,n=0){let[a,r,i,s]=dn(t,e),c=(i+n)*ht(o);return[a+c*ht(t),r+c*Ce(t),(s+n)*Ce(o)]}var R1=160;function Ai(e,t){let o=qt(),n=R1,a=20;o.grid(n,a,(l,p)=>X0(e,fo*l,fo*p),t,{loop:!0});let r=o.finish(),i=r.attributes.normal,s=new F,c=new F;for(let l=0;l<=n;l++){let p=l+a*(n+1);s.fromBufferAttribute(i,l).add(c.fromBufferAttribute(i,p)).normalize(),i.setXYZ(l,s.x,s.y,s.z),i.setXYZ(p,s.x,s.y,s.z)}return r}var{sin:Wo,cos:Oo,PI:Et}=Math,ho=2*Et,K1=[2105386,2309693,2697010],F0=8950948,Go=1119517,E0=[],ji=new WeakMap,$0=new De({vertexColors:!0,side:te,specular:3158075,shininess:47}),Ri=new De({vertexColors:!0,side:te,specular:3158329,shininess:32});Ri.onBeforeCompile=e=>{e.vertexShader=`varying vec3 grain;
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
 #include <opaque_fragment>`)};function B1(e,t){let o=hn[t],n=(s,c,l)=>X0(t,s,c,l),a=xe(e,Ai(t,K1[t]),Ri);a.name="Wrap";let r=qt(),i=(s,c,l,p)=>r.grid(5,22,(f,u)=>n(s+(f-.5)*c,ho*u,l),p);i(Et/2,.104,.64,Go),i(Et/2,.074,1.02,o);for(let s of[-1,1]){i(Et/2+s*.071,.012,.777,F0);for(let c of[-.45,.47])i(c+(s<0?Et-2*c:0),.016,.43,Go)}for(let s of[.51,Et+.5]){let c=Et-1.02;for(let l of[2.155,2.345]){let p=Array.from({length:61},(f,u)=>n(s+c*u/60,l,.33));r.cord(p,.78,Go,75,5)}for(let l=0;l<57;l++){let p=s+c*(l+.11)/57,f=n(p,2.15,.73),u=n(p+.019,2.36,.73);r.cord([f,n(p+.009,2.255,1.08),u],.475,t===0?12938040:o,2,4)}}xe(e,r.finish(),$0).name="Top index and thread"}function V1(e,t){let o=qt(),n=[[0,4,3,-26],[1,63,51,-19],[2,73,56,-11],[3,77,58,4],[4,77,57,18],[5,73,55,25],[6,67,52,29],[7,66,51,30],[8,65,51,32],[9,66,51,34],[10,65,50,39],[11,61,46,44],[12,47,37,47],[13,21,16,49],[14,.01,.01,49.5]];o.grid(66,28,(r,i)=>{let s=ho*r,c=gt(Oo(s),.78),l=gt(Wo(s),.8),[p,f,u]=to(n,i*14);return[p*c*(1+.19*l),f*l-5,u]},(r,i)=>i<.34?Go:i<.46?F0:i<.59?658966:i<.64?5856872:2632244,{loop:!0});let a=hn[t];for(let r of[-1,1]){for(let i of[0,1])o.grid(18,16,(s,c)=>{let l=ho*s,p=(i?14:18)+6*c**3+7*(1-c)**2;return[r*((i?72:54)+(i?68:101)*c),4-9*c+(p-3*i)*gt(Oo(l),.44),(i?15:3)+(i?5:10)*gt(Wo(l),.5)-6*c]},i?2106416:7831948,{loop:!0,flip:r<0});for(let i of[-1,1])Q(e,r*(.096+.017*i),.0017,.019,.015,.018,.004,1053723,.002);o.grid(24,17,(i,s)=>{let c=ho*i,l=15+7*(1-s)**3;return[r*(43-15*s+Oo(c)*l),-43-91*s,5-8*s+7.3*Wo(c)]},(i,s)=>Oo(ho*i)>.6?7833239:2303795,{loop:!0,flip:r===-1}),o.cord([[r*51,-45,9],[r*44,-77,9],[r*37,-104,5],[r*29,-134,3]],1.6,a,15,6),o.grid(18,24,(i,s)=>{let c=ho*i,l=Wo(s*Et);return[r*(108-11*s*s+(10.5+2*l)*gt(Oo(c),.49)),-36+119*s,-36+11*s*s+3.2*gt(Wo(c),.55)]},(i,s)=>s>.945?4475221:10398648,{loop:!0,flip:r>0}),o.cord([[r*95,67,-25],[r*105,67,-25]],1.04,Go,3,6),r>0&&o.cord([[100,62,-25],[100,72,-25]],1.04,Go,3,6);for(let i=0;i<11;i++){let s=r*(92+i*1.08);o.cord([[s,-5,21],[s,2,23.8],[s,9,21]],.73,i===5?a:7502982,5,5)}}xe(e,o.finish(),$0).name="Hub"}function Q1(e,t){let o=qt(),n=hn[t],a=(r,i,s,c)=>{o.grid(60,7,(l,p)=>{let f=l*ho;return[r*Oo(f)*(1-.995*p**4),r*Wo(f)*(1-.995*p**4)-4,s+i*(1-(p-1)**4)]},c,{loop:!0})};a(24,2.7,48,5530225),a(22,1.35,50.4,1316898);for(let r of[-1,1])o.cord([[r*13,5,52],[r*11,-2,52.5],[r*2,-12,53]],2,F0,8,7),o.cord([[r*8,5,52],[r*6,1,53],[r*1,-5,53]],1.62,n,8,7);for(let r of[-1,1]){let i=r*113;o.cord([[i-3,2,21.8],[i+3,2,21.8]],.81,13888255,2,5),r>0&&o.cord([[i,-1,21.8],[i,5,21.8]],.81,13888255,2,5),o.cord([[r*79,-2,22],[r*82,2,22],[r*79,6,22]],.91,14740991,5,5)}xe(e,o.finish(),$0).name="Relay crest"}function W1(e){if(E0[e])return E0[e];let t=new _,o=new _;t.name="Fitted wheel",o.name="Grip pads",B1(t,e),V1(t,e),Q1(t,e);for(let n of t.children)n.name&&(n.userData.keep=!0);Ee(t);for(let n of[-1,1])o.add(Ni(n,e));return E0[e]={hardware:t,leather:o}}function O1(e,t,o=!0){let n=ji.get(e);if(!n){let a=e.getObjectByName("steering"),r=a.getObjectByName("grip"),i=a.getObjectByName("Fitted wheel"),s=r.getObjectByName("Grip pads");if(!i){let c=W1(t);i=c.hardware.clone(!0),s=c.leather.clone(!0),a.add(i),r.add(s)}n={wheel:a,grip:r,hardware:i,leather:s,enabled:null},ji.set(e,n)}if(n.enabled!==o){let{wheel:a,grip:r,hardware:i,leather:s}=n;for(let c of a.children)c.isMesh&&(c.visible=!o);for(let c of r.children)c.isMesh&&(c.visible=!o);i.visible=s.visible=o,n.enabled=o,a.makeCuff=o?Ii:null,a.userData.wrist=o?[dn(0,t)[0]*.001+.011,-.025,.084]:null}return n}var Ki=["ok.1dy.24a.2tg.3w8.4nm.590.5zi.6ku.78a~ABcikgPBc6kgQBeSkgQBgikgQBjykgfBsakgfB4CkgfCGqkggCYakgbCpSkgjDA6kg_Dr6kg-EWSkg-FAikg_FrikgtGKSkeIGPqoaJGVyxWQGgjGXNGpTSaPGzjadTHAbff-HqzhhLHyTcmMH6bOrUIIC3nUIVqrjXIlamhnJACkgMJIKfnMJQSRrTJdR6nUJq5ujXJ6hohnKVJng-K_hmgbLR5ngJLYBpcOLhh2VNLqSHXMLyaTaOL76bcPMGKgeVMUajf_M_akgUNMakgKNS6nbNNbi0VTNoTMYMNwbVbNN5TbdmOTLhg-O9jhg_PojhgsQGjhiJQMrcmJQSzSrIQYLFvLQfiuyKQmSYwIQrqKtMQzx6oNQ8pxkYRNBphnRnpng-SR5mg_S85mglTWBmgZTl5mgaT0xmgJT55pbNUBZ1UPUKCIVMUQyUZOUYaccQUgigeVUqSjfbU1SkgjVBKkgTVHKkgLVKyhqHVNabvJVQyQyRVXh8tNVdByoNVjBskSVsBohSV2BngdWHpmgZWYZmgIWdxodIWjRtYJWpR4VVW3aRZMW_qZcNXIaeeXXYKifnXyykg_Ydykg-ZICkg_ZzCkg-adakgxa-6kgObIapaNbRK4VUberPZNbnbYcQbybde-ccbhgZcsDhgMczbdmNc7zOuNdES0yPdOSTvNdXB_qPdhRylTduRqi_eZRmg-fDpmg_fuhmgMf2xraNf_h5VTgMSQZTgZKcdYgpiifmhDikg_huikgLh2CkgLh9ioaOiG64VOiQbJYMiYjUbYiozdemjCzhg_jtzhgOj3TelNkALQrSkMa6oRkX6ukeksamhKkzSilMk7aWrLlC6HqNlLx5nOlVRwkPlfhqiUltJniKlz5hoLl7ZTrUmJA8nWmYAvjYmoYrhmnCYpg_ntYpg-oXopgUolQpeLosowYNo1JBSSo_xkNNpHB8QNpN6NVJpSyYSKpYapPSpi7GVMpqDSZNpyTacQp87efVqLThg_q2LhghrMzigdrgjjgLroDihLrvjemOr5DNrOsCi8oNsLSxlYsbqoins2SkgbtIykgKtPqikKtWaboPtgiIqOtp55nNtyxxkQt9priUuLRoh-u1pmg-vf5mg_wK5mgmwk5mhYw1Rkg","nq.1d4.23i.2ss.3ve.4my.58e.5yw.6k6.77m~ABcikgPBdCkgQBeqkgQBhakgQBlKkgPBpqkgPBvCkgQB1ikgQB9CkgeCNCkggCgqkg-DKqkg_D1qkg-Ef6kg-FKKkg_F1KkgLF8qleIGCCpaOGLa5VPGVjLYOGfDWbYGvbefnHJ7hguHpThhIHuzelIH0LWqSIAa_pMIIi0mOISKsjSIeanhaIwKkgKI3CilNI_yVrNJIqEqNJRh3mNJaZvkQJlRqiUJy5oh-KdJmg-LHhmgNLQZngMLYhraNLhR6VNLqCKXMLyKVaYMCagemMcSjg_NGqkgKNM6leINSCpZNNai4VQNlTMYPNvbXcYN_zefmOZrhg-PEDhg_Pu7hgaQArhgLQILelMQQTRsNQZC5xQQjyWwNQsiBqPQ2pzlSRC5riXRSpohoRt5mg-SYRmg_TDJmgiTZ5mgcTqpmgNTx5mgLT4BqZOUAJ6TNUHiLWLUNqVZMUUCbbNUaqgdTUjiifTUrijgcU1ykgiVAykgIVDSkhIVF6hpHVIicvJVMCRyPVR5_uPVYRyoYVkJpiTVupngTV6BmguWYpnfIWeJqbIWjhxWRWu6HXNW3yUaPXB6cdSXOKhf-X4akg_Yjakg-ZNykg-Z4Ckg-aiSkgma8SkgGbASleJbGaqZKbNK1VPbXTIXNbgDUbPbqTbdTb3LffmcQ7hgYcgThgOcojhgFcrjhjMcyzZpMc6bHwMdCKtzIdHibxNdQSFrNdZB2nQdkBtjUdxpph_ecpmg-fG5mgzfppmgLfxJpbPf7R5VVgJaSZNgSSacOgbyfeXgrajfnhGCkg-hwSkgNh5KoaNiB63VSiODMYSiaTZcYiqjffmjEjhg4jqrhgHjvjgjJj1raoLj9DNrUkKq2nWkZqqjWkoqmhKkviimNk4SUrSlEh9oVlSxukbllRohOluxhnMl25TrUmEg8nOmOAykQmZAti-nDQpg_nuQpg-oYgpgPoioqdMoqw0WIov4_SJo1ZQOSo_p0OJpEiCSKpJ6OVJpOyZSLpU6sPNpcrCULpjTPYLpqTXbNpy7demqMzhg_q3zhghrOTigdriDjgNrq7fmNrzrQrSr_66oSsMKtkYscimhns3KkgVtFakgLtM6hlOtWaTqQthKAoNtqB1lNtyxujkuLZng-u1pmg-vf5mg_wK5mgmwkxmhYw1Jkg","o4.1di.23y.2t6.3w0.4ni.58w.5ze.6ke.77s~ABcikgPBdCkgQBeakgQBg6kgQBkSkgPBoakgQBtqkgfB6KkgeCJSkggCcKkg-DF6kg_Dw6kg-EbKkg-FFikg_FwikgYGA6kgJGHCmcOGQi0VPGajHXMGirSaOGsLadlHFbgg-HvzhgMH37cmMIADOrTINC4nTIZ6sjSImSnhaI4CkgJI-KikJJESbpKJLCOrLJSiApKJZZ3mOJi5vjSJvJph-KZhmg-LD5mgMLMBmgMLUJraOLdp7VNLmaLXMLuiWbYL-6gemMYyjg_NDakgWNRKkgKNXSnbNNfi0VRNq7KYMNzDUbNN77adlOVLgg-O_bhg_PqbhgZP7jhgLQDDelNQL7PsNQUi3yQQfSUvNQoCAqPQyRylSQ-hriXRORohoRphmg-ST5mg_S-5mgkTXJmgaTnZmgcT25mgJT7xobNUDB0UMUJyEUNURCRYOUYabbQUgageUUpqjfcU0ykgiVASkgXVHakgKVKqhpHVNKcvIVQSSyPVWKAvNVbp0pNVhptlSVqxohSV05ngbWFpmgjWdRnfLWkxsZLWsJ5VUW5qRZVXH6ddXXXqifnXySkg_YdSkg-ZHqkg-Zx6kg-acSkg2bBKkgJbHSmcIbMqsYIbSC1VVbgLOZMboTXcNbxLceYcBjgfmcbLhgdctLhgKczLflMc6rUsMdCa_xJdISqzJdOSXwMdWaDrOdf51mSdsJsiXd75ohoeXRng-fBhmgxfjBmgNfr5raNf0p5VVgCySZNgLqacQgWige-hAykg_hrykfLhzSpaMh7a3VTiILNZUiVzadYimLffmjADhg_jrDhgNjz7hiJj6LcmOkDrMrNkMa8oNkVSxlQkgSqiUkt6mhIkzakkJk5icpKlASPrMlIaApLlP52mXlfpriIllBnmIlqhfqHlvRVsLl2xGqMl-46nOmIgykSmUwsh-m_Apg_nqApg-oUYpgXokApgLorYtbNo0A7UPo9JWOkpRieNMpY63RHpdbDUIpibMXLppzWbNpyjcdmqMjhg_q3bhghrODigdrhzjhMrqDdnMryDPrTr-64nTsL6sjYscSmhns26kgStDKkgMtLagmOtU6RqSthB8nNtpxzlNtyptjkuLRng-u1hmg-vf5mg_wK5mgmwk5mhYw1Rkg","ow.1ec.24q.2tw.3wa.4o0.59g.5zy.6li.78y~ABcikgfBeSkgQBgakgQBjikgfBrykggB3ikgfCFikggCWikgeCoikggC9akg_Doakg-ESykg_E9qkg_FoqkgmGCikgGGGqleJGMyqZJGSy0VQGdjIXNGmbUbPGwjbdTG9jff-HnzhgOHxThgMH5jdmOIDDNrMILK-pLISq0mYIjCoimI86kiLJEaenLJL6RrUJZh5nVJnxtjXJ3hohnKSJng_K9JmgZLOJmgJLURpbOLdx3VPLnyKXMLv6VaNL4ycdlMR6jg_M86kgiNTKkgHNXildKNdysXMNlq7VONvDMYNN3zWbQOCrceUOQTgf-O6rhg_PljhgjP9bhgHQCTgjKQJDZoKQPzMtQQaisyKQhKWwJQnSHsNQwB4nPQ6RujXRKBohoRlRng-SPhmg_S6hmgpTWZmgVTkBmgVTwpmgKT2hpbOT-54USUJyOXNURSYaNUYiedlUq6jfcU2akgiVCSkgPVHCkhLVKygrHVNaawJVQyOyVVZZ3qMVepvmNVk5qjlV45ngYWHZmgZWXpmgOWhJsaNWp57VUW3aSZOXA6bcQXLyge-X2Ckg_YhCkg_ZMCkg_Z3Ckg-ahSkg_bMSkfLbTypaMbby3VTborNZUb2LadYcGjffncgrhgic1DhgIc5rgkLdALYqKdGLJwQdQKozKdWiTwIdb6FsNdkp3nPdu5ujXd-pohoeZ5ng-fEJmg2fpBmgJfvJocIf0huYIf554VWgIySZMgQ6acNgZyfeXgpaifnhECkg_hvCkgUh8qkgKiDanbOiM61VSiZDLYMihLVbNiqDbdmjD7hg_ju7hgMj3DhgMj_TdmOkIzNrNkRi9pLkZCzmRkkqqjWkzqmhIk5KkkIk-idoIlECUrOlNiBpMlVp2mLldJvkMllRriOlu5ipLl2ZTsUmD47nOmNgykSmZwsi-nEApg_nvApg-oZQpgYopYpgLowwtaNo5Y7UPpCZWOKpIBpNKpNZ8QOpUqOVJpZaZRJpeSoOLpka7RMprTLWOpzrXbPp9DdeVqK7gf_q17hghrMbigdrgLjgir3bigHr8LhjKsC7aoMsLDKrOsUi6oNsdawlQsoSpiUs16lhitNKkgHtR6kiKtYqenLtgKRrPtqR_oOtzpzlPt95sjTuKxoh-u1Jmg_vgJmg_wLBmgmwlBmhYw1Zkg","p6.1qc.39m.3yu.4vy.5n2.68m.6z4.7ji.8by~ABcikgfBeKkggBjSkgfBrSkggB2ikgfCECkggCUikgfCmikggC66kg-DlKkg_EQCkg_E7Ckg_FmCkg3GLikgIGQ6ijIGWadoJGciSrVGqx6nLGyRylNG7JsimHVBngHHZ5mjJHgBgoJHmBVrPHwRCpNH5I3lPIDAvjUIPorhgIhopgfIwopggI9opgfJHopgaJOgpgkJWopg_Jjopg_JwQpg_J84pg_KJYpg_KV4pg-KiQpgyKsQpgNKvIsVMKyA0OXK3xINOK6hTNOK9xcUZLEhkdmLOpmg_LeZmg-Ltxmg_L9Jmg_MMhmgYMSZmgLMVRoXLMYRwPRMdiDNVMkicNVMsa5NVMzrPUMM4LYZNM9jdcTNGLgfTNPzhgeNgbhggN0Lhg_Oerhg_PJjhg_P0jhgVQC7hiMQLDYpNQTzFvKQaiwyHQfKgyNQn6IsNQwp5nQQ7pujURJRph_R0JmgaSEpmgJSKRklNSShYrPScZEpMSkg4mNStYxjQS4QsiVTGoqg_Txgpg_Ucgpg-VGwpg_VxwpgPV74qeKWCwwYIWII5VSWURQVMWcJlQPWmKAUNWu6QYQW5ybcTXGqhf_Xxqkg-Yb6kg_ZG6kglZgKkgGZkKleKZrCrYKZxq3VPZ7zJYNaErUbQaPjceTacbff3bB7hgIbHbgjIbMzanIbSTRrQbdK9pPbnSwlIbsyqoHbxihsRb9CHrNcFx5nPcQBvkSccZqh_dHRmgmdhRmgGdlRmiJdrZgnKdyRVrPd8ZCpNeFQ3lPePgvjUedIrh-fHYpgwfoIpgIftoqdHfyYvZNf7JASOgERcOKgK5yQIgQKATMgYCQYGgcCWXOglSrSLgsq9UJgyrJXNg7bUbPhFrbdXhVTgfohwrhg_ibjhgXirThgKiyDelNi67RrQjFy9pMjN6ymOjXirjljwylg_kbqkg_lGqkgKlNijiIlS6fmOlcaPrQlnR8oPlxhxkYmB5phmmbxng_nGxmg_nxxmg_ocpmgQonpmgLovBqbOo4h5VMpAiJXKpHSSZMpPaacNpYSfempyKjg-qcakg_rHakgYrXylgnrySkg_sdSkg_tISkgNtRKkiKtYCfmOthaPrNtqJ_oMtyR1mZuDRqimudJng_vIJmgive5mgcvwBmgfwApmggwPRmgdwaZmgiwk5mg-w1Jmg","q0.1qg.39s.3z0.4w8.5ne.68w.6ze.7ju.8c0~ABcikgfBeCkggBiykgfBqKkggB0ikgfCBCkggCQKkgfCgqkggCzakgeDGKkggDbakg_EGSkg_ExSkg_FcKkg_GHKkgLGOqkgMGWygmOGgSQrNGpJ_pMGxR1mZHCZqimHcRngMHkZngMHsZimOH15SrNH-xCpMIGo4mOIPgwjSIaQshfIq4qgfI5ApggJFIpgcJNgpgiJV4pg_JjQpg_JwApg_J8gpg_KJIpg_KVopg-KiApggKoYpgIKqAqaKKsYuRNKvg5NdK2RRNRK6RdVRK-pjbYLExmfnLOpmg_LeRmg-LtZmg_L8xmg_MMJmgYMSBmgKMUpoYLMXpvQSMcyBNVMjaZNVMrS2NKMvDDPLMzLOUMM3zXZNM9bccmNPrhgeNgDhggNzDhgeOGLhghOcThg_PHLhg_PyLhgVQAbhiMQIrYpNQRbFvKQYCwyHQcygyNQlaIsNQuR5nQQ5JujURGxph_RxpmgaSChmgJSIJklOSRJWrOSaREpMSiQ5mNSrIxjQS2AsiVTEYqg_TvYpg_UaQpg-VEgpg_VvgpgbWBgpgJWHYrcOWQo4VNWZRJWJWfRVTKWl5nQKWsh6SJWyiHWMW6qUaNXDicdXXTKifoXuakg-YYqkg_ZDqkg3ZpCkgIZualdIZzyrYJZ561VVaIDOZMaQLXcNaZDceXaorgfobD7hgQbOzhiKbVranIbbDRrSbnS6rKbuCpwQb4qMtNcBh7oPcLxwkTcYpqi_dDpmg4dpxmgHduhljJd0pgoLd8JSrVeKY6nWeZYviXepArhnfDopgwfkYpgIfp4qdHfuovZNf3RASOgAhcOKgHByQIgMaATMgUaQYGgYaWXOghyrSLgpC9UJgvLJXNg37UbQhCzceXhSbgfohtrhg_iYrhgsi2rhiJi8zcmJjC7SrQjNy-pNjWiymPjgyrjTjtymh_kYykg_lDqkgPlN6hlOlXaSrRli59oRluhwkYl-5phmmYxng_nDxmg_nupmg_oZpmgPojxmgLorRqbOo0p5VMo8yJXLpEKTaMpMSbcNpVKfempvCjg-qZSkg_rEKkgarV6lglrvKlg_saKkg_tFCkgMtNSjiKtUCemOtdiOqOtm5-oMtvB0lZuABqimuZ5ng_vE5mgkvdJmgavtZmgfv-pmggwN5mgewZ5mghwkhmg-w1Bmg","qa.1qg.3ne.4pg.5n8.6ec.6zs.7qg.8ay.8ye~ABcikgfBeCkggBiqkgfBp6kgfBzqkgeB_akggCOCkgfCeCkggCwKkgeDCakggDXCkg-EBCkg_Er6kg-FWKkg-GAakgQGLSkgLGSyglOGcSRrMGkaCpKGrR4nMGzZwkNG8RrilHVhngRHhJngLHopjmOHyJTrVIAQ7nYIP4vjUIb4rhTImQqgfI1QpgfJCApgcJLYpgiJUQpg_JiApg-Juopg-J7Apg_KHgpg-KT4pg-KgIpgqKogpgKKqwrXLKtQxPkK15QNaK8JgYXLCBleoLMJmg-Lbhmg-Lqxmg_L6Jmg-MJRmglMSRmgMMVhpVNMZB0OSMeKGNRMjCVTOMnKdYOMrShd-M9akg-NPakg_Nhikg-Nzakg_OFqkg_OXykgpOjqkgKOmymXLOqKvPQOvTANTO1bSUMO5bZZPO-jed_PTrhg-Pobhg-P9Dhg_QSDhg-Qmrhg1Q4bhgJQ7jgmKQ_LZvKRDDNyiRRqZzJRV6KxNRcZ6qNRjJwmQRsBqiUR3hnheSJ5nghSfJmg-TJRmg-Tzhmg_UeZmgNUnRmgMUvZimOU45SrMVBBDpLVIg5mYVY4uimVywpgyWU4pgNWdotaOWnA-TRWxxfNQW7R-SPXD6RXIXIiaTJXNqpPLXUK8SJXZrJWMXhLUaNXpjbdXX4rgfoYT7hgMYcDcmMYkTOrTYxK4nTY-CsjYZOamhnZpCkg_aT6kg-a-Skg-boikgxcJ6khOcTacoLca6OrUcoZ4nOcyBvkRc9hqi-dnxmg_eSxmg-e9Bmg-fnRnfLfuxsZLf2J5VUgDqRZVgR6ddXghiifng8Ckg_hnCkg_iR6kg-i8Kkg-jmikg1kKikgKkRKmcHkV6sYIkbS1VVkpbOZMkxjXcOk7Dce-llThgLlszhgGlw7gjNl5zWpJl_zJuKmGi1yOmP6WwKmWqFrKmdZ5oJmjhwrKmqRfuMmyRMsLm5w-oLnBQ1lNnKIvjmnkAqg5oKwpgGoOwqeMoWwyXYom5QVMouxlQOo4B_TMpACOYOpJiZcQpUafeVpiqjf_qNqkg-q3ykfKq-ipZMrGq4VLrODGWJrUDQZUrhrcdXrxbgfosMrhg-s27hgZtIDhgKtOzfkLtWTXpQthDDpSttKylSt5aqjJt_ilnKuGSarIuLiOsNuUR-oOudxylPuoBsiUu1hoh-vfxmg_wKxmgmwkpmhYw1Bkg","qw.1rk.3o0.4so.5q8.6hc.72q.7ti.8ec.91u~ABcikgfBd6kggBiSkgfBpKkgfByakgeB9ikggCLakgfCaikggCrykgeC9KkggDQykg-D5akg_EkSkg-FOikg-F4ykghGPSkgHGUCjjKGaycoNGjqMrNGsZ8oOG2BylPHARsiUHN5oh0HwhmgLH3hklOIAZVrVINw8oNIVo0lPIeIujfIuIqhfI7wpgdJGYpghJPwpg_JeApg-Jqopg-J3Apg_KDgpg-KP4pg-KcQpgXKgwpgLKjIrXLKloxPSKpw_NQKtpNNRKxhaTdK4pkd_LIhmg_LX5mg-LnBmg-L2JmgLL45mfNL7xqSNL-pzOaME6KNOMIiVSNMMCcYjMV6jf-Mnykg_M6Ckg-NL6kg-Ndykg_Nv6kg-OB6kg_OUCkgXOaqkgKOdqmXLOg6uPTOmrDNOOrLQTNOvbYYPO0bdcUO7Lgf-PP7hg_Pk7hg-P5jhg-QOThg_QjThg-Q37hg-RMjhgURTThgMRXjdrLRbjSxURji3zVRsyVzPRz6AtMR550oOSBJtkYSOhohnSlhmg-TNJmg-T3Jmg_UiJmglU7RmgZVLJneKVRZsZLVYZ5UUVlKRZVVzCddYWDSifnWd6kg-XHykgLXOykeJXUipZOXdi5VOXmjKYOXv7WbYYALefnYarhgvY6rhhIZADelHZEzXpKZLrKrLZTC9pKZZ60mOZjasjSZvqnh_aaqkg-bE6kg-bvKkg_caCkgLchikgMcpygmOczSQrNc8B_pMdEJ1mYdUhrimduhng_eZZmg-fDpmgxflBmgNft5raNf2p5VVgEySZNgNiacQgYige-hCykg_htqkg_iYikg-jCykg-jtKkg_kYCkgSkkCkgLkrSnaNkzy1VUlBLNZLlIjWbMlQzbdnlrTgglmEjhgGmIjgiKmPbanKmWLOtQmg6uyQmriNuQm2B5oOm_RnuQnJxMsNnSg8oPncwykSnpAsi_oT4pgWoiApgNoqIuZNoyQ-SOo7BaNPpEh5RNpNCMXPpXKZbTpkCge_qO6kg-q5KkgYrJilgTrWClgKrcqpbJriixWRrtzHXNr2jTaPsAzadSsNDff-s3ThgStDjhgMtLzdlOtVLPqSthS6nNtqKwlNty6qjluMKlgMuUShmNudCSrTupx7oSu2BvkYvGZphmvgRng_wLJmgmwlBmhYw1Zkg","o6.1dk.240.2t8.3w4.4nk.590.5zg.6kg.77u~ABcikgPBdCkgQBeakgQBg6kgQBkSkgfBtikgfB6CkgeCI6kggCbikgVCpCkgpDFCkg_DwCkg-Eaakg-FEqkg_FvykgYGAKkgJGGSmcOGPq0VPGZzHXMGh7SaOGrbadlHEjgg-Hu7hgMH3DcmMH_TOrTIMK4nTIZKsjSIlanhaI3KkgJI9SikJJDabpLJK6NrUJYh3mOJiJvjSJuZph-KYxmg-LDBmgMLLRmgMLTZraOLc57VNLlqLXMLtyWbYL-KgemMYCjg_NCykgWNQikgKNWqnbNNfC0VRNqTKYMNybUbNN7TadlOUjgg-O-zhg_Pp7hguQJThhIQOzelIQULWqKQbDHvMQjCuyKQpqYwIQvCKtKQ1x8pMQ-BylYROZqhnRpBng-STZmg_S-ZmgkTWxmgaTnBmgcT2hmgJT7ZobNUCp0UMUJaEUNUQiRYOUYCbbQUgCgeUUpKjfdU0qkghU_ykgXVHCkgKVKShpHVMycvJVQSRyOVVyAuNVbJ0pNVhJtlQVpJpiUV0RngcWFZmgiWcRnfLWjxsZLWrJ5VUW4qRZVXG6ddXXWqifnXxSkg_YcSkg-ZGikg-Zw6kg-abSkg2bAKkgJbGSmcIbLysYIbRK1VVbfTOZMbnbXcNbwTceYcArgfmcabhgdcsbhgKcybflMc57UsMdBq_xJdHirzJdNiXwMdVqDrOdfJ1mSdrZsiXd7JohoeWZng-fAxmg-frBmgLfyhneIf4BsaOgBZ8VPgLiOYPgVyZcYgmChfmhACkg_hrCkgQh2CkgLh9inbOiG63VViVDPZMidLXcNimDceli_Thg_jqThgNjzLhiJj5bcmNkCLNrOkLq8oNkUixlQkfiqiUktKmhIkyqkkJk4ycpKk_iPrMlHqApLlPJ2mXle5riIlkZnmIlpxfqSl2BGqMl-Q6nOmHwykSmUAsh-m-Ypg_npYpg-oTwpgXojYpgLoqwtbNozY7UPo8hWOkpQ6eNLpXq1QIpczDUIph7MXLppLWbNpyDcdmqL7hg_q2zhghrNbigdrhLjhMrpTdnMrxbPrTr-S4nTsLSsjYsbqmhns2SkgjtOKkgGtSSkiKtZKfmLtgiTqQtrR_oNt0J0lPt-RtjTuLRph-u1pmg-vgBmg_wLBmgmwlBmhYw1Zkg","o8.1dm.242.2t8.3v8.4mw.58c.5yu.6k6.77m~ABcikgPBdCkgQBeikgQBhKkgQBkqkgeBtykggB66kgeCJ6kggCcKkgcCt6kgiDE6kg_Dvykg-EaCkg-FESkg_FvSkgYF_qkgJGFymcOGPK0VPGZTHXMGhTSaOGqzadlHEDgg-HuThgMH2bcmMH-rOrTILi4nTIYasjSIkynhaI2akgJI8iikJJCqbpKJJiOrLJQ6ApKJXx3mOJhRvjRJs5qh-KXJmg-LBZmgNLKRmgLLRxqaOLbJ6VNLj6KXMLsCVaYL8SgemMWSjg_NBCkgXNP6kgKNWKnbNNei0VQNpLJXMNxTTaNN6DadlOTTgg-O9jhg_PojhgvQIjhhIQODelHQSzXpKQZjJuMQhiwySQtiLtLQ059pLQ8ZzlYRMxqinRnZng-SRpmg_S8pmgmTWZmgYTlxmgdT2ZmgJT7RobNUCp0ULUJCCUNUQaRXOUYCabQUgSgdUUpyifdU1qkghVBKkgIVDykhIVGihpHVJKbvIVMSSyRVTZ9tOVZ5xnYVmRpimV8pnguWbJnfIWgpqbIWmBxWSWyCJXMW6KUaPXEacdSXQqhf-X66kg_Ylykg-ZQKkg-Z6akg-akqkgma-ikgGbCqleJbIyqZKbPa1VPbZjIXNbiTUbPbsjbdTb5bfflcSjhgZciThgOcqbhgFctThjMc0jZqMc7zHwNdECszHdIidxNdRKFsNdZ53nQdkxtjUdyhph_edZmg-fHpmgzfqZmgLfx5pbPf8B5VVgKKSZMgSSacPgcifeXgsKjfnhGykg-hxCkgMh5KnbNiB61VTiOzMYSia7ZcYirTffmjFLhg4jrThgHjwLgjJj2TaoLj9rNrUkLS2nWkaSqjWkpSmhKkwCimNk46UrSlFJ9oVlTZukbllxohOlvZhnMl3hTrVmFw7nNmOoykQmZgti-nDwpg_nuwpg-oZApgPojIqdMorQ0WIowY_SJo15QOSpAJ0PJpFKCSKpKiOWJpPaZSLpVisPMpcbBTMpjzPYLpq7XbNpzbdemqNThg_q4ThggrODigerijjgNrrbfmNr0LQrSsAS6oSsMitkYsc6mhns3ikgVtFykgLtNShlOtWyTqQthiAoNtqZ1lNtzJujkuLpng-u2Bmg-vgRmg_wLJmgmwlJmhYw1Zkg"];var Qi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",Bi=pt[pt.length-1].z,Wi=250,Un=10800,Z1=3600*60;function Oi(e){return e.map(t=>(t.tick*2+ +t.miss).toString(36)).join(".")}function oa(e){if(typeof e!="string"||e.length>52||!/^[a-z0-9.]+$/.test(e))return null;let t=e.split(".");if(t.length!==pt.length)return null;let o=0,n=0,a=[];for(let r=0;r<t.length;r++){let i=parseInt(t[r],36),s=Math.floor(i/2),c=!!(i%2),l=pt[r].z-(r?pt[r-1].z:74);if(!Number.isSafeInteger(i)||i.toString(36)!==t[r]||s-o<Math.floor(l*.88)||s>Z1)return null;n+=c?300:0,a.push({tick:s,miss:c,total:s+n}),o=s}return a}function na(e){return[e.x,e.z,be(Math.PI,e.a)]}function Zo(e){return Qi[e&63]}function ea(e,t){let o="",n=0;function a(s){let[c,l,p]=e[s],f=Math.round(l*10),u=Math.round((c-X(l))*16)+256,d=Math.round(be(Ue(l),p)*70)+32;return!Number.isFinite(f+u+d)||f<0||f>=32768||u<0||u>=512||d<0||d>=64||s-n>63?!1:(o+=Zo(s-n)+Zo(f>>9)+Zo(f>>3)+Zo(f<<3|u>>6)+Zo(u)+Zo(d),n=s,o.length<=6*Wi)}let r=e.length-1;if(!a(0))return"";let i=[r];for(;i.length;){let s=i.pop(),c=s-n,l=t,p=-1,[f,u,d]=e[n],[m,x,b]=e[s];if(c>63){let h=Math.ceil(c/63);p=n+Math.round(c*Math.floor(h/2)/h)}else for(let h=n+1;h<s;h++){let g=(h-n)/c,[y,k,v]=e[h],S=Math.max(Math.abs(y-f-g*(m-f))/.1,Math.abs(k-u-g*(x-u))/.34,Math.abs(v-d-g*(b-d))/.024);S>l&&(l=S,p=h)}if(p>=0)i.push(s,p);else if(!a(s))return""}return o}function Gi(e){return!e||e.length<2||e.length>Un+1?"":ea(e,1)||ea(e,1.6)||ea(e,2.2)}function ta(e,t){return(t.z-e.z)/(t.t-e.t)}function aa(e,t){if(!t||typeof e!="string"||e.length>Wi*6||e.length<12||e.length%6||!/^[\w-]+$/.test(e))return null;let o=[],n=0,a,r=i=>Qi.indexOf(e[i]);for(let i=0;i<e.length;i+=6){let s=r(i),c=((r(i+1)<<9)+(r(i+2)<<3)+(r(i+3)>>3))/10,l=(((r(i+3)&7)<<6)+r(i+4)-256)/16,p=X(c)+l,f=Ue(c)+(r(i+5)-32)/70;if(n+=s,a){if(!s||n>Un||c<50||c>Bi+1.5||c<a.z||l>-.3||Math.hypot(p-a.x,c-a.z)>s*1.14+.16)return null}else if(s||c!==74||Math.abs(l+5.75)>.1)return null;a={x:p,z:c,a:f,t:n,v:0},o.push(a)}if(n!==t.at(-1).tick||Math.abs(a.z-Bi)>1.2)return null;for(let i=1;i<o.length-1;i++){let s=ta(o[i-1],o[i]),c=ta(o[i],o[i+1]);s>0&&c>0&&(o[i].v=2*s*c/(s+c))}a.v=ta(o.at(-2),a);for(let[i,s]of t.entries()){let c=ra(o,s.tick);if(!c||Math.abs(c.z-pt[i].z)>3.5)return null}return o}function Vi(e,t,o,n,a,r){let i=t-e,s=((1-a)*(o-i)+a*(i-n))*a*(1-a);return e+i*a+Math.max(-r,Math.min(r,s))}function ra(e,t){if(!e||!Number.isFinite(t)||t<0||t>e.at(-1).t)return null;let o=0,n=e.length-1;for(;n-o>1;){let p=o+n>>1;e[p].t>t?n=p:o=p}let a=e[o],r=e[n],i=r.t-a.t,s=(t-a.t)/i,c=Vi(a.z,r.z,a.v*i,r.v*i,s,.19);return{x:Vi(a.x,r.x,-Math.tan(a.a)*a.v*i,-Math.tan(r.a)*r.v*i,s,.064),z:c,a:Math.PI+a.a+(r.a-a.a)*s}}var Zi=e=>"nightline-pace-1-"+e,Mt=e=>(e/60).toFixed(2);function ia(e,t,o,n){if(!o)return"";let a=new URL(e),r=t.vehicleId,i=new URLSearchParams({mission:"pace",ride:ga[r],paint:t.paint[r]});return t.lighting===2&&t.precip===3&&i.set("weather","shower"),t.lighting===1&&t.precip===1&&i.set("weather","sunset"),n&&i.set("lite","1"),a.search=i.toString(),a.hash="lap="+o,a.href}function Yn(e,t="friend"){if(typeof e!="string"||e.length>1560)return null;let[o,n,a]=e.split("~"),r=oa(o);if(!r||a!==void 0)return null;let i=n?aa(n,r):null;return{key:i?e:o,kind:t,splits:r,frames:i,total:r.at(-1).total}}function sa(e,t){try{return Yn(t.getItem(Zi(e)),"best")}catch{return null}}function ca(e){return/^#lap=[\w.~-]+$/.test(e)&&e.length<=1565?Yn(e.slice(5)):null}function Ji(e,t,o,n){if(!t)throw Error("Missing pace line");e.startTrial(!1);let a=e.vehicleId,r=[],i=[na(e)],s=o||t,c=sa(a,n);return e.pace={car:a,rival:s,prior:c,splits:r,line:t,delta:null,lastTick:0,hide:!1,label:s.kind==="friend"?"친구":s.kind==="best"?"나":"별",toggle(p){this.rival.frames?(this.hide=!this.hide,p.notify(this.hide?"기록차 꺼짐":"기록차 켜짐 · 충돌 없음")):p.notify("목표 "+Mt(this.rival.total)+"초")},words(p){let f=this.delta,u=s.kind==="best"?"내 기록":this.label+"의 기록",d=(p.time+p.penalties).toFixed(1)+"초";return[p.gate+1+" / 10　·　삼성역",f===null?u+" "+Mt(s.total)+"초":f===0?"같은 기록":Mt(Math.abs(f))+"초 "+(f<0?"앞섬":"뒤짐"),p.moving?"합계 "+d+"　벌점 +"+p.penalties:"출발하면 측정  ·  누락 +5초"]},sample(p){!i||!p.moving||(i.length>Un||p.mission.recoveryCount||p.vehicleId!==a?i=null:i.push(na(p)))},stamp(p,f){let u=Math.round(p.time*60),d=u+p.penalties*60,m=r.length;r.push({tick:u,miss:f,total:d}),this.delta=d-s.splits[m].total,this.lastTick=u},finish(p){let f=Oi(r),u=oa(f),d=r.at(-1).total,m=p.vehicleId===a&&!p.mission.recoveryCount;if(this.won=d<s.total,this.record=m&&(!c||d<c.total),this.booked=!1,this.saved=!1,this.key="",u&&p.vehicleId===a){let x=Gi(i),b=aa(x,u);if(this.key=f+(b?"~"+x:""),this.hasTrail=!!b,this.record)try{n.setItem(Zi(a),this.key),this.saved=!0}catch{}}i=null,m&&d<t.total&&p.hits===pt.length&&!p.mission.collisions&&(this.booked=!0,p.reward(24,!0))}}}var _i={getItem(e){return localStorage.getItem(e)},setItem(e,t){localStorage.setItem(e,t)}};function J1(e,t="line",o=""){let n=Yn(Ki[e.vehicleId],"line"),a=t==="again"&&e.pace?.car===e.vehicleId?e.pace.rival:t==="best"?sa(e.vehicleId,_i):t==="link"?ca(o):null;return Ji(e,n,a,_i)}function _1(e,t,o){let n=e.cabin,a=[];n.updateWorldMatrix(!0,!0);let r=new et().copy(n.matrixWorld).invert(),i=(p,f)=>{let u=new ze;for(let d of["position","normal"])u.setAttribute(d,p.attributes[d]);p.index&&u.setIndex(p.index),a.push({geometry:u,matrix:f})};n.traverse(p=>{if(!p.isMesh||!p.geometry.attributes.normal||p.isSkinnedMesh||p.isInstancedMesh)return;let f=p.material;f!==e.paint&&!(f.transparent&&f.opacity>.12&&!f.map&&!f.isMeshBasicMaterial)||i(p.geometry,new et().multiplyMatrices(r,p.matrixWorld))});let s=Do[t];for(let p of[s.front,s.back]){let{radius:f,widthAtTyre:u}=s,d=p>0?s.rearTrack:s.frontTrack,m=new _e(f,f,u,28).rotateZ(Math.PI/2);for(let x of d?[-1,1]:[0])i(m,new et().makeTranslation(x*d,f,p))}let c=Na(a),l=new Z(c,o);return l.name="Eastbound recording",l.renderOrder=7,l}function H1(){return new ge({transparent:!0,depthWrite:!1,uniforms:{fade:{value:1}},vertexShader:`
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
    }`})}function la(e,t){let o=document.createElement("canvas");o.width=e,o.height=t;let n=new vo(o);return n.colorSpace=Ot,{ctx:o.getContext("2d"),texture:n}}function pa(e,t,o,n,a,r,i,s=!1){let c=new Z(new E(o,n),new H({map:t,depthWrite:!1,transparent:!0,side:te}));return c.position.set(a,r,i),c.rotation.y=Math.PI,s&&(c.rotation.x=-Math.PI/2),e.add(c),c}function D1(){let e=new _;e.name="219 · timed gate";let{ctx:t,texture:o}=la(768,144),n=pa(e,o,7.96,1.49,0,5.1,0),a=la(512,256),r=a.ctx,i=r.createLinearGradient(0,0,0,256);i.addColorStop(0,"#c7ff58a8"),i.addColorStop(.56,"#bfff671e"),i.addColorStop(1,"#bfff6700"),r.fillStyle=i,r.fillRect(0,0,512,256),r.fillStyle="#edffae",r.fillRect(0,2,512,8),r.fillRect(0,16,512,3);for(let u=0;u<3;u++)r.strokeStyle="rgba(222,255,157,"+(1-u*.28)+")",r.lineWidth=8,r.beginPath(),r.moveTo(160,80+u*70),r.lineTo(256,38+u*70),r.lineTo(352,80+u*70),r.stroke();pa(e,a.texture,7.18,5.2,0,.039,-2.58,!0);let s=la(128,512),c=s.ctx,l=c.createLinearGradient(0,0,128,0);for(let[u,d]of[[0,0],[.25,.17],[.4,.54],[.5,.98],[.6,.54],[.75,.17],[1,0]])l.addColorStop(u,"rgba(192,255,75,"+d+")");c.fillStyle=l,c.fillRect(0,0,128,512);for(let u of[-1,1])pa(e,s.texture,1.16,5,u*3.6,2.5,-.012);let p=-1;function f(u){if(u===p)return;p=u;let d=u===pt.length-1;t.clearRect(0,0,768,144),t.fillStyle=d?"#ffdb55":"#d5ff57",t.beginPath(),t.roundRect(4,9,760,128,38),t.fill(),t.fillStyle="#12182a",t.beginPath(),t.roundRect(12,17,744,112,32),t.fill(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=d?"#ffdb55":"#d5ff57",t.font="900 italic 91px Arial",t.fillText(d?"FINISH":"0"+(u+1),384,79);for(let m of[-1,1]){if(t.save(),t.translate(384,0),t.scale(m,1),d)for(let x=0;x<5;x++)for(let b=0;b<4;b++)(x+b)%2===0&&t.fillRect(205+x*25,23+b*25,25,25);else{t.beginPath(),t.roundRect(128,68,107,9,4),t.fill();for(let x of[258,303])t.beginPath(),t.moveTo(x,28),t.lineTo(x+26,28),t.lineTo(x+1,73),t.lineTo(x+26,118),t.lineTo(x,118),t.lineTo(x-25,73),t.fill()}t.restore()}n.material.map.needsUpdate=!0}return{gate:e,reset:f}}function U1(e,t){let o=H1(),n=[],{gate:a,reset:r}=D1();t.add(a);let i;return function(c,l,p,f){i&&(i.visible=!1);let u=c.stage===5&&c.pace;if(a.visible=!!u,!u||(r(c.gate),u.hide))return;let d=u.rival.frames,m=ra(d,p);if(!m)return;let x=Math.hypot(m.x-c.x,m.z-c.z);x<2.6||x>132||m.z<c.z-22||(i=n[c.vehicleId],i||(i=n[c.vehicleId]=_1(l,c.vehicleId,o),e.add(i)),i.visible=!0,o.uniforms.fade.value=P((x-2.6)/4,0,1)*P((132-x)/33,0,1)*(f?.78:1),i.position.set(m.x,.028,m.z),i.rotation.y=-m.a)}}var Hi=`#paceStrip {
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
`;var uo=e=>document.getElementById(e),Jo=(e,t)=>{e.textContent!==t&&(e.textContent=t)},un,ut,Ui,Rt,Yi,Xi,Xn=0;function Ei(){if(ut)return;let e=document.createElement("style");e.textContent=Hi,document.head.append(e),ut=document.createElement("div"),ut.id="paceStrip",ut.setAttribute("aria-hidden","true"),Ui=Array.from({length:10},()=>ut.appendChild(document.createElement("i"))),uo("mission").append(ut),Rt=se(uo("hud"),"aside"),Rt.id="paceIntro",Rt.setAttribute("role","status");let t=se(Rt,"span","portrait");t.dataset.face="1";let o=se(Rt,"div");Yi=se(o,"b"),Xi=se(o,"p")}function X1(e){if(!e.pace&&!ut)return;let t=e.stage===5&&e.pace;if(t&&!ut&&Ei(),!!ut){if(!t){un&&(un=null,ut.hidden=Rt.hidden=!0,document.body.classList.remove("pacing"));return}if(Rt.hidden!==e.moving&&(Rt.hidden=e.moving),!(t===un&&Xn===e.gate)){if(ut.hidden=!1,document.body.classList.add("pacing"),t!==un){let o=t.rival.kind==="line",n=t.rival.kind==="friend";Rt.querySelector("span").hidden=!o,Jo(Yi,o?"한별　·　야간 연습":n?"친구의 도전":"내 최고 기록에 도전"),Jo(Xi,o?"언니, 파란 차가 내 기록이야. 삼성역에서 만나!":t.rival.frames?"파란 차와 함께 연두색 문 열 개를 지나세요.":"게이트마다 두 기록의 차이를 알려 드려요.")}un=t,Xn=e.gate,Ui.forEach((o,n)=>o.className=n>Xn?"":n===Xn?"pending":t.splits[n].miss?"miss":"ok")}}}function se(e,t,o,n){let a=document.createElement(t);return n!==void 0&&(a.textContent=n),o&&(a.className=o),e.append(a),a}function fa(e,t,o,n){let a=se(e,"button",null,o);return a.id=t,a.type="button",a.onclick=n,a}var Di=e=>e===0?"동점":Mt(Math.abs(e))+"초 "+(e<0?"앞섬":"뒤짐");function E1(e,t,{begin:o,copy:n,cancelCopy:a,address:r,lite:i}){let s=e.pace,c=uo("panel"),l=!!(s&&e.trialResult&&t==="end");if(c.classList.toggle("paceEnd",l),!s||(t==="pause"&&e.stage===5&&Jo(uo("story"),"역삼역에서 삼성역까지 연두색 문 10개를 통과하세요. 놓치면 하나에 5초가 더해집니다. "+(s.rival.frames?"파란 차는 부딪히지 않는 주행 기록입니다. 기록차 버튼이나 E로 숨길 수 있습니다. ":"친구가 보낸 구간 시간을 기준으로 비교합니다. ")+"차를 교체하면 새 기록을 시작합니다."),!l))return;uo("shareGame").hidden=!0,Ei();let p=s.rival,f=s.splits.at(-1).total,u=p.kind==="best"?"내 최고 기록":s.label+"의 기록",d=s.record&&s.saved;Jo(c.querySelector("h2"),d&&s.prior?"최고 기록 경신":"삼성역 도착");let m=f===p.total?"같은 시간에 도착했어요":f<p.total?"조금 빠른 걸? 다음엔 운전도 부탁할게.":e.hits<10?"문을 놓치지 마. 하나에 오 초야!":e.mission.collisions?"부딪히면 속도가 줄어. 다음엔 먼저 차선을 바꿔 봐.":e.mission.boosts?"한 번 더 달릴까? 가로등 켜지는 길을 따라와.":"길이 비면 번개를 눌러 봐. 나 따라잡을 수 있어!";Jo(uo("story"),p.kind==="line"?"한별　“"+m+"”":u+"과 비교해 보세요. 숫자를 누르면 구간별 차이가 보입니다.");let x=uo("outcome"),b=x.querySelector(".reward");x.replaceChildren();let h=se(x,"section","paceCard"),g=se(h,"div","raceHead"),y=se(g,"div");se(y,"span","",e.vehicle.name+"　·　"+e.hits+" / 10 성공"),se(y,"b","",Mt(f)+"초");let k=se(g,"div");se(k,"span","",u+"  "+Mt(p.total)+"초"),se(k,"b",f<=p.total?"ahead":"behind",Di(f-p.total));let v=se(h,"div","paceGates");v.setAttribute("role","group"),v.setAttribute("aria-label","구간별 기록");let S=se(h,"div","paceDetail"),T=L=>{let w=s.splits[L],z=w.total-p.splits[L].total;Jo(S,L+1+"번 "+(w.miss?"누락 +5초":"통과")+"　"+Mt(w.total)+"초　·　"+Di(z));for(let[I,R]of[...v.children].entries())R.setAttribute("aria-pressed",String(I===L))};for(let[L,w]of s.splits.entries()){let z=se(v,"button",w.miss?"failed":w.total<=p.splits[L].total?"early":"late",L+1);z.setAttribute("aria-label",L+1+"번 "+(w.miss?"게이트 누락":"게이트 통과")),z.onclick=()=>T(L)}if(T(9),se(h,"p","paceTotal","주행 "+Mt(f-e.penalties*60)+"초 + 벌점 "+e.penalties+"초　·　충돌 "+e.mission.collisions+"회"),b)x.append(b);else if(!s.booked){let L=e.mission.collisions?"충돌 없이 완주하기":e.mission.recoveryCount?"도로 복귀 없이 완주하기":e.hits<10?"빠진 게이트 채우기":Mt(s.line.total)+"초 안에 들어오기";se(x,"p","paceTip","빛보다 한 발　·　"+L)}let C=se(x,"div","paceActions"),q=se(C,"div","paceAgain");if(fa(q,"paceRetry","다시 달리기",()=>o("again")),(d||s.prior)&&fa(q,"paceBest","내 기록과 대결",()=>o("best")),s.key){let L=ia(r,e,s.key,i),w=ia(r,e,s.key.split("~",1)[0],i),z=L,I=fa(C,"paceShare","도전 링크 복사",()=>n(z,I));if(I.setAttribute("aria-live","polite"),s.hasTrail){let R=se(C,"label","shareTrace"),B=se(R,"input");B.type="checkbox",B.id="shareTrace",B.checked=!0,se(R,"span",null,"게임 속 주행 경로 포함");let J=se(C,"p","paceNote","차와 구간 시간도 함께 보내요.");B.onchange=()=>{a(),z=B.checked?L:w,I.textContent=B.checked?"도전 링크 복사":"짧은 링크 복사",J.textContent=B.checked?"차와 구간 시간도 함께 보내요.":"차와 구간 시간만 보내요."}}else se(C,"p","paceNote","차와 구간 시간만 공유해요.")}s.record&&!s.saved&&se(x,"p","paceNote","기기 저장 공간을 쓸 수 없어 이번 기록을 저장하지 못했습니다.")}export{$s as alleyDecor,Ws as callCamera,Vs as callHUD,Ss as castView,Ns as createGarage,us as driver,Xs as echoScene,O1 as equipWheel,o1 as hallMap,hs as hasIsol,$i as lineMotion,J1 as openPace,y1 as openSummer,X1 as paceHud,E1 as pacePanel,U1 as paceScene,Js as paperCamera,Zs as paperScene,Qs as poseLastCall,ca as readChallenge,ms as runner,b1 as steelScene,Pi as stories,z1 as summerHUD,L1 as summerPanel,w1 as summerScene};
