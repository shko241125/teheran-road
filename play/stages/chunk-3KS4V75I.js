import{k}from"./chunk-Q3MAUXMX.js";import{$b as S,$c as ce,Bc as ie,Dc as le,Dd as de,Ec as ue,Fc as fe,Gc as pe,Hc as he,Hd as me,Ic as xe,Jc as ve,Kb as ye,Kc as we,Lc as ge,Mc as Me,Nc as be,Oc as Se,Pc as Te,Qb as Ge,Rb as Be,Sb as T,Tb as ze,Uc as C,Xc as ke,Yc as P,_b as Ce,ac as Pe,ad as Ae,bd as Fe,cd as De,dc as Le,dd as Re,ed as Ve,fa as Ie,fc as qe,fd as Ee,g as Ue,gc as je,gd as He,h as Ne,hd as Oe,i as We,ic as _e,id as $e,jc as Ke,jd as Qe,kd as Xe,l as A,la as Ye,lc as Ze,ld as Je,mc as F,md as et,na as tt,nc as at,nd as st,od as ot,pc as rt,pd as nt,qc as D,qd as ct,rb as it,rc as lt,rd as dt,sb as ut,sc as ft,sd as pt,tb as ht,xb as mt,xc as L,yb as R,yc as xt}from"./engine-09d68ec44ae1.js";var I=8.399999999999999,q=1838.7-1771.9,w=Math.hypot(I,q),h=I/w,m=q/w,g=Math.atan2(h,m);function G(t,e=0){return[20.7+h*t+m*e,1838.7+m*t-h*e]}function B(t,e){let a=t-20.7,s=e-1838.7;return[a*h+s*m,a*m-s*h]}var H=g-Math.PI/2,z=(t,e)=>G(t-12,-e);function N(t,e){let[a,s]=B(t,e);return[a+12,-s]}var[O,W]=B(-77.3,1841),p=O/W,_=2.28,E=16.8,$=2.13,K=-p*E,Q=11.54,X=27.15,Y=[[-18,-7.8,8.42,3.4],[-37,-12.5,9.1,3.42],[-27,-4.2,4.8,2.4],[9.1,-9.1,5,3.2],[20,-5.2,7.4,3.33],[32,2,9,3.46],[39,-10.4,7.7,2.8],[43,14,10,4.3]],Z=[[9.85,4.53],[9.98,16.37],[4.85,25.91]],J=[-11.74,-6,6,11.74],ee=[[-7.8,8.84,1.16,3.8],[9.4,10.7,1.16,4.75],[7.3,23.96,4.26,1.07]];function vt(t){let e=(a,s,o,i,l)=>t(...z(a,s),H,o,i,l);for(let[a,s,o,i]of Y)e(a,s,o,i,.65),e(a,s,.41,.41,6.5);for(let[a,s]of Z)for(let o of[-1,1])e(o*a-p*s,s,.807,.807,1.72);for(let[a,s,o,i]of ee)e(a-p*s,s,o,i,.57);for(let a of J)e(a,-3.61,.29,.29,5);for(let a of[-6.6,6.6])e(a,-6.68,.24,.24,.85)}function te(t,e,a){if(a>.6||t<-13||t>23||e<1811||e>1840)return!1;let[s,o]=N(t,e);return o<=.17+a&&Math.abs(s)>_-a||o<-a-.04||o>X-a||Math.abs(s+o*p)>Q-a?!1:(s-K)**2+(o-E)**2>($+a)**2}function yt(t,e){if(te(t,e,0))return!0;if(e<1769||e>1899||t>45||t<-8)return!1;let[a,s]=B(t,e);return a>=-w&&a<55&&s>(a<0?-.4:-27)&&s<32}var v=(t,e,a)=>[t[0]+a*(e[0]-t[0]),t[1]+a*(e[1]-t[1])],y=(...t)=>[...t,t[0]];function ae(t,e){let[a,s,o,i]=t,l=e?.022:.034,c=e?.049:.043,r=e?.13:.184;function n(d,f){return v(v(a,i,d),v(s,o,d),f)}return y(n(l,c),n(l,1-r),n(1-l,1-r),n(1-l,c))}var x=22.8;function wt({id:t,p:e,h:a}){let s=t===840263996,o=s?30:20,i=a-(s?6.45:4.37),l=[],c=(n,d,f,u,b)=>l.push({p:n,low:d,high:f,kind:u,floor:(f-d)/b,narrow:0}),r;if(s)r=y(e[0],e[1],e[2],e[3]),c(e,0,x,24,5);else{let n=v(e[1],e[2],1-24/w);r=y(e[0],e[1],n,G(-24));let d=y(G(-24),n,e[2],e[3]);c(r,0,x,24,5),c(d,0,x,21,5)}return r=ae(r,s),c(r,x,i,20,o-5),c(r,i,a,22,1),l}var j={value:0},M={value:new S(0,0,0,0)},U={value:new T},se={value:new T(0,1,1)},St=["이야기","노을","저녁","심야"],Tt=["이야기","그침","이슬비","소나기"];function oe(t){let e=!!t.echo,a=!!t.rescue,s=[e?1:a?.59:0,0,.59,1][t.lighting]??0,o=[e?.18:a?.47:0,0,.41,.94][t.precip]??0;return{time:s,rain:o}}function Gt(t,e,a,s){let{time:o,rain:i}=oe(t),l=t.stage===8&&t.paper;l?U.value.set(1+l.hits,l.choice,s?l.elapsed:0):U.value.set(0,0,0),j.value=o;let c=t.walk?0:t.s[3];M.value.set(s?e:0,i,Math.sin(t.a)*c,-Math.cos(t.a)*c);let r=se.value,n=t.echo;if(!n){r.set(0,1,1);return}r.x||r.set(1,0,0);let d=s?a*1.6:1;for(let[f,u]of[["station","y"],["shuttle","z"]]){let b=n.both||n.primary===f;r[u]=b?k(r[u]+d,0,1):0}}var Bt=`
 uniform float night;
 vec3 twilight(vec3 d){
   return mix(vec3(.135,.192,.335),vec3(.038,.074,.185),smoothstep(-.025,.32,d.y));
 }
`;function zt(t){let a=new Float32Array(59400),s=44,o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let r=0;r<9900;r++){let n=o(),d=o(),f=o(),u=r*6;a[u]=a[u+3]=n,a[u+1]=a[u+4]=d,a[u+2]=f,a[u+5]=1+f}let i=new D;i.setAttribute("position",new F(a,3));let l=new L({uniforms:{weather:M,night:j,entrance:{value:new S(...z(0,0),Math.sin(g),Math.cos(g))}},transparent:!0,depthWrite:!1,blending:A,vertexShader:`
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
    }`}),c=new C(i,l);return c.frustumCulled=!1,c.renderOrder=20,t.add(c),(r,n)=>{let d=M.value.y;c.visible=!!(r&&d>0&&M.value.x>0),c.visible&&i.setDrawRange(0,Math.floor(9900*d*(n===2?1:n===1?.74:.4))*2)}}function re(t,e,a){let s=document.createElement("canvas");s.width=t,s.height=e,a(s.getContext("2d"),t,e);let o=new P(s);return o.colorSpace=R,o.anisotropy=4,o}function Ct(){return re(128,128,t=>{let e=t.createRadialGradient(64,64,0,64,64,64);for(let[a,s]of[[0,1],[.09,.64],[.24,.25],[.52,.068],[1,0]])e.addColorStop(a,"rgba(255,255,255,"+s+")");t.fillStyle=e,t.fillRect(0,0,128,128)})}export{S as a,ce as b,ie as c,le as d,de as e,ue as f,fe as g,pe as h,he as i,me as j,xe as k,ve as l,ye as m,we as n,ge as o,Me as p,be as q,Se as r,Te as s,Ge as t,Be as u,T as v,ze as w,ke as x,P as y,Ce as z,Pe as A,Ae as B,De as C,Le as D,Re as E,Ve as F,Ie as G,qe as H,Ee as I,Ue as J,je as K,He as L,Ne as M,Oe as N,We as O,_e as P,$e as Q,Ke as R,Qe as S,Xe as T,A as U,Ye as V,Ze as W,Je as X,F as Y,et as Z,tt as _,st as $,ot as aa,rt as ba,nt as ca,D as da,lt as ea,dt as fa,ft as ga,pt as ha,mt as ia,L as ja,R as ka,xt as la,g as ma,G as na,H as oa,z as pa,N as qa,p as ra,_ as sa,E as ta,$ as ua,K as va,Q as wa,X as xa,Y as ya,Z as za,J as Aa,ee as Ba,vt as Ca,te as Da,yt as Ea,x as Fa,wt as Ga,j as Ha,M as Ia,U as Ja,se as Ka,St as La,Tt as Ma,oe as Na,Gt as Oa,Bt as Pa,zt as Qa,re as Ra,Ct as Sa};
