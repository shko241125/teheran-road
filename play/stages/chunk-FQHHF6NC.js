import{i as C}from"./chunk-ESC5ABED.js";import{$c as ce,Ac as ie,Bc as le,Cc as ue,Dc as fe,Ec as de,Fc as pe,Gc as he,Hc as me,Ib as xe,Ic as ve,Jc as we,Mc as k,Nb as ye,Nc as ge,Ob as be,Oc as A,Pb as S,Qb as Me,Rc as Se,Sc as Te,Tc as Ge,Uc as Be,Vc as ze,Wc as Ce,Xb as ke,Xc as Ae,Yb as T,Yc as Pe,Zb as Fe,Zc as Re,_c as De,ac as Le,ad as Ve,bc as Ie,bd as Ee,cd as Ne,dc as Oe,dd as Ue,ec as We,ed as qe,fa as Ze,fc as _e,fd as je,gc as P,gd as He,h as Xe,hc as Ye,hd as Qe,i as $e,id as Je,jc as Ke,kc as F,l as R,la as et,lc as tt,ld as at,mc as st,na as ot,nd as rt,pb as nt,qb as ct,rb as it,rc as D,sc as lt,vb as ut,vc as ft,wb as L,xc as dt,yc as pt,zc as ht}from"./engine-fdec28161d63.js";var I=8.399999999999999,E=1838.7-1771.9,y=Math.hypot(I,E),h=I/y,m=E/y,g=Math.atan2(h,m);function G(t,e=0){return[20.7+h*t+m*e,1838.7+m*t-h*e]}function B(t,e){let a=t-20.7,s=e-1838.7;return[a*h+s*m,a*m-s*h]}var W=g-Math.PI/2,z=(t,e)=>G(t-12,-e);function q(t,e){let[a,s]=B(t,e);return[a+12,-s]}var[Z,_]=B(-77.3,1841),p=Z/_,j=2.28,N=16.8,H=2.13,X=-p*N,Y=11.54,Q=27.15,$=[[-18,-7.8,8.42,3.4],[-37,-12.5,9.1,3.42],[-27,-4.2,4.8,2.4],[9.1,-9.1,5,3.2],[20,-5.2,7.4,3.33],[32,2,9,3.46],[39,-10.4,7.7,2.8],[43,14,10,4.3]],J=[[9.85,4.53],[9.98,16.37],[4.85,25.91]],K=[-11.74,-6,6,11.74],ee=[[-7.8,8.84,1.16,3.8],[9.4,10.7,1.16,4.75],[7.3,23.96,4.26,1.07]];function mt(t){let e=(a,s,o,i,l)=>t(...z(a,s),W,o,i,l);for(let[a,s,o,i]of $)e(a,s,o,i,.65),e(a,s,.41,.41,6.5);for(let[a,s]of J)for(let o of[-1,1])e(o*a-p*s,s,.807,.807,1.72);for(let[a,s,o,i]of ee)e(a-p*s,s,o,i,.57);for(let a of K)e(a,-3.61,.29,.29,5);for(let a of[-6.6,6.6])e(a,-6.68,.24,.24,.85)}function te(t,e,a){if(a>.6||t<-13||t>23||e<1811||e>1840)return!1;let[s,o]=q(t,e);return o<=.17+a&&Math.abs(s)>j-a||o<-a-.04||o>Q-a||Math.abs(s+o*p)>Y-a?!1:(s-X)**2+(o-N)**2>(H+a)**2}function xt(t,e){if(te(t,e,0))return!0;if(e<1769||e>1899||t>45||t<-8)return!1;let[a,s]=B(t,e);return a>=-y&&a<55&&s>(a<0?-.4:-27)&&s<32}var v=(t,e,a)=>[t[0]+a*(e[0]-t[0]),t[1]+a*(e[1]-t[1])],w=(...t)=>[...t,t[0]];function ae(t,e){let[a,s,o,i]=t,l=e?.022:.034,c=e?.049:.043,r=e?.13:.184;function n(u,d){return v(v(a,i,u),v(s,o,u),d)}return w(n(l,c),n(l,1-r),n(1-l,1-r),n(1-l,c))}var x=22.8;function vt({id:t,p:e,h:a}){let s=t===840263996,o=s?30:20,i=a-(s?6.45:4.37),l=[],c=(n,u,d,f,M)=>l.push({p:n,low:u,high:d,kind:f,floor:(d-u)/M,narrow:0}),r;if(s)r=w(e[0],e[1],e[2],e[3]),c(e,0,x,24,5);else{let n=v(e[1],e[2],1-24/y);r=w(e[0],e[1],n,G(-24));let u=w(G(-24),n,e[2],e[3]);c(r,0,x,24,5),c(u,0,x,21,5)}return r=ae(r,s),c(r,x,i,20,o-5),c(r,i,a,22,1),l}var U={value:0},b={value:new T(0,0,0,0)},O={value:new S},se={value:new S(0,1,1)},bt=["이야기","노을","저녁","심야"],Mt=["이야기","그침","이슬비","소나기"];function oe(t){let e=!!t.echo,a=!!t.rescue,s=[e?1:a?.59:0,0,.59,1][t.lighting]??0,o=[e?.18:a?.47:0,0,.41,.94][t.precip]??0;return{time:s,rain:o}}function St(t,e,a,s){let{time:o,rain:i}=oe(t),l=t.stage===8&&t.paper;l?O.value.set(1+l.hits,l.choice,s?l.elapsed:0):O.value.set(0,0,0),U.value=o;let c=t.walk?0:t.s[3];b.value.set(s?e:0,i,Math.sin(t.a)*c,-Math.cos(t.a)*c);let r=se.value,n=t.echo;if(!n){r.set(0,1,1);return}r.x||r.set(1,0,0);let u=s?a*1.6:1;for(let[d,f]of[["station","y"],["shuttle","z"]]){let M=n.both||n.primary===d;r[f]=M?C(r[f]+u,0,1):0}}var Tt=`
 uniform float night;
 vec3 twilight(vec3 d){
   return mix(vec3(.135,.192,.335),vec3(.038,.074,.185),smoothstep(-.025,.32,d.y));
 }
`;function Gt(t){let a=new Float32Array(59400),s=44,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<9900;r++){let n=o(),u=o(),d=o(),f=r*6;a[f]=a[f+3]=n,a[f+1]=a[f+4]=u,a[f+2]=d,a[f+5]=1+d}let i=new F;i.setAttribute("position",new P(a,3));let l=new D({uniforms:{weather:b,night:U,entrance:{value:new T(...z(0,0),Math.sin(g),Math.cos(g))}},transparent:!0,depthWrite:!1,blending:R,vertexShader:`
     uniform vec4 weather,entrance;
     varying float strength;
     void main(){
       float top=step(1.,position.z);
       float drift=position.y*2.1-1.05;
       float now=weather.x;
       vec3 seed=vec3(position.x,position.y,fract(position.z));
       vec3 size=vec3(45.,18.,55.);
       vec3 v=vec3(-1.85+drift,-12.4-6.1*seed.x,.85);
       vec3 delta=mod(seed*size+now*v-cameraPosition+.5*size,size)-.5*size;
       vec3 w=cameraPosition+delta;
       vec3 streak=(v-vec3(weather.z,0.,weather.w))*(.009+seed.y*.012);
       vec3 pos=w-top*streak;
       float r=length(delta);
       float fade=smoothstep(.25,2.9,r)*(1.-smoothstep(8.,24.,r));
       strength=fade*smoothstep(.07,.3,w.y)*(.18+seed.y*.14)*(1.-top*.84);
       vec2 q=w.xz-entrance.xy;
       float z=dot(q,vec2(-entrance.w,entrance.z));
       float x=dot(q,entrance.zw);
       if((z>=0.&&z<28.&&abs(x+z*${p.toFixed(7)})<12.&&w.y<22.8)
          || (z<0.&&z>-4.22&&abs(x)<12.1&&w.y<4.72))strength=0.;
       gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
     }`,fragmentShader:`
    uniform float night;
    varying float strength;
    void main(){
      gl_FragColor=vec4(mix(vec3(.68,.73,.9),vec3(.33,.62,.94),night),strength);
      #include <colorspace_fragment>
    }`}),c=new k(i,l);return c.frustumCulled=!1,c.renderOrder=20,t.add(c),(r,n)=>{let u=b.value.y;c.visible=!!(r&&u>0&&b.value.x>0),c.visible&&i.setDrawRange(0,Math.floor(9900*u*(n===2?1:n===1?.74:.4))*2)}}function re(t,e,a){let s=document.createElement("canvas");s.width=t,s.height=e,a(s.getContext("2d"),t,e);let o=new A(s);return o.colorSpace=L,o.anisotropy=4,o}function zt(){return re(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);for(let[a,s]of[[0,1],[.09,.64],[.24,.25],[.52,.068],[1,0]])e.addColorStop(a,"rgba(255,255,255,"+s+")");t.fillStyle=e,t.fillRect(0,0,128,128)})}export{ce as a,ie as b,le as c,ue as d,fe as e,de as f,pe as g,he as h,me as i,xe as j,ve as k,we as l,ye as m,ge as n,be as o,A as p,S as q,Me as r,Se as s,Te as t,Ge as u,Be as v,ze as w,Ce as x,ke as y,Ae as z,T as A,Pe as B,Fe as C,Re as D,De as E,Le as F,Ve as G,Ie as H,Ee as I,Ne as J,Oe as K,Ue as L,We as M,qe as N,Ze as O,_e as P,je as Q,P as R,He as S,Xe as T,Ye as U,Qe as V,$e as W,Je as X,Ke as Y,F as Z,R as _,et as $,tt as aa,at as ba,st as ca,ot as da,rt as ea,D as fa,lt as ga,ut as ha,ft as ia,L as ja,dt as ka,pt as la,ht as ma,g as na,G as oa,W as pa,z as qa,q as ra,p as sa,j as ta,N as ua,H as va,X as wa,Y as xa,Q as ya,$ as za,J as Aa,K as Ba,ee as Ca,mt as Da,te as Ea,xt as Fa,x as Ga,vt as Ha,U as Ia,b as Ja,O as Ka,se as La,bt as Ma,Mt as Na,oe as Oa,St as Pa,Tt as Qa,Gt as Ra,re as Sa,zt as Ta};
