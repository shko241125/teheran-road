import{J as N,L as G}from"./chunk-F6H5VIEV.js";import{b as D,d as m,f as z,g as V}from"./chunk-RDQVKA6J.js";import{O as H,P as I}from"./chunk-YVPOBL6S.js";import{Ia as B,K as T,Qa as E,ca as A,fa as j,l as P,ma as C}from"./chunk-FQHHF6NC.js";var M=525,v=([,a,t])=>Math.floor(a/M)*100+Math.floor(t/M);function O(a,t,e){let d=t.total-a.length;if(!Array.isArray(e)||e.length!==(t.elevations?3:2)||t.elevations&&(typeof e[2]!="string"||e[2].length!==t.elevations)||e[0]!==d||typeof e[1]!="string"||e[1].length!==t.bytes)throw Error("Background payload mismatch");let f=D({},d,e[1],e[2]).context,w=a.concat(f).sort((l,i)=>l[0]-i[0]),h=-1,g={...t.cells};for(let l of w){let[i,x,o,r,n,c,s,p]=l;if(!p||i<=h||!Number.isSafeInteger(i)||Math.abs(x)>1e5||Math.abs(o)>1e5||!r||!n||!c||Math.max(r,n,c,Math.abs(s))>1e4||!g[v(l)])throw Error("Invalid building location");g[v(l)]--,h=i}return w}function U(a){let t=new Map,e=M,d=new j({uniforms:{night:B},vertexShader:`
       varying vec3 P;
       varying vec2 V;
       varying float scale,seed,facing;
       void main(){
          vec4 world=instanceMatrix*vec4(position,1.);
          P=world.xyz;
          vec3 norm=normalize(mat3(instanceMatrix)*normal);
          facing=norm.y>.5?1.:norm.x*.28+norm.z*.11;
          scale=length(instanceMatrix[1].xyz);
          seed=fract(abs(instanceMatrix[3].x*.41274+instanceMatrix[3].z*.63375));
          V=vec2(dot(P.xz,vec2(norm.z,-norm.x)),P.y);
          gl_Position=projectionMatrix*viewMatrix*world;
       }
     `,fragmentShader:`
       varying vec3 P;varying vec2 V;varying float scale,seed,facing;
       `+E+I+`
       void main(){
          vec3 dir=normalize(P-cameraPosition);
          float d=distance(cameraPosition,P);
          vec3 wall=mix(vec3(.066,.103,.172),vec3(.24,.22,.28),seed);
          vec3 col=wall+facing*.152;
          vec2 grid=V/vec2(2.2+seed,3.35);
          float shade=H(floor(grid)+seed);
          float f=step(.12,fract(grid.x))*step(.22,fract(grid.y));
          vec3 lit=mix(vec3(.53,.81,.94),vec3(1.,.67,.36),step(.5,fract(seed*13.7)));
          float l=step(.78,shade)*f;
          col+=l*lit*.57*(1.-smoothstep(224.,699.,d));
          col+=vec3(.11,.094,.046)*step(scale-.6,P.y)*step(.42,seed);
          vec3 haze=mix(vec3(.93,.533,.526),vec3(.518,.37,.569),smoothstep(.01,.39,dir.y));
          float fog=.23+.58*smoothstep(24.,663.,d)+.19*smoothstep(680.,1330.,d);
          col*=mix(vec3(1.),vec3(.45,.47,.69),night);
          col=mix(col,mix(haze,twilight(dir),night),clamp(fog,0.,1.));
          `+H}),{layer:f}=m,w=new A,h=new T;function g(o){let r=new Set;for(let n of o){let[,c,s,p,_,,F]=n,S=z(n),y=v(n);if(!t.has(y)){let u=new P(w,d,l[y]);u.count=0,u.name="surroundings",u.userData.first=0,u.visible=!1,a.add(u),t.set(y,{x:(Math.floor(c/e)+.5)*e,z:(Math.floor(s/e)+.5)*e,mesh:u})}let{mesh:b}=t.get(y);h.position.set(c,(S-1)/2,s),h.rotation.y=F/100,h.scale.set(p,S+1,_),h.updateMatrix(),b.setMatrixAt(b.count++,h.matrix),r.add(b)}for(let n of r)n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere()}let l=f?.cells||{};if(!f)for(let o of m.context){let r=v(o);l[r]=(l[r]||0)+1}g(m.context);for(let o of t.values())o.mesh.userData.first=o.mesh.count;let i=f?"waiting":"ready";function x(o,r,n){for(let c of t.values()){let s=Math.max(0,Math.abs(c.x-o)-e*.5),p=Math.max(0,Math.abs(c.z-r)-e*.5);c.mesh.visible=s*s+p*p<(n===0?500:n===1?810:1140)**2}}return x.status=()=>({state:i,count:m.context.length,cells:t.size,instances:Array.from(t.values()).reduce((o,r)=>o+r.mesh.count,0)}),x.extend=async()=>{if(!f||i==="ready"||i==="reading")return;i="reading";let o,r=new AbortController,n=setTimeout(()=>r.abort(),12e3);try{let s=await fetch(f.url,{signal:r.signal,priority:"low"});if(!s.ok)throw Error("No background data");o=O(m.context,f,await s.json())}catch{i="partial";return}finally{clearTimeout(n)}let c=new Set(m.context);g(o.filter(s=>!c.has(s))),m.context=o,delete m.layer,performance.mark("perimeter"),i="ready"},x}var k;function rt(){if(k)return k;performance.mark("town-start");let a=new C,t=N(a),e=U(a),d=G(a,V.west?.seam);return performance.mark("town-ready"),k={scene:a,render:t,drawSkyline:e,updateCity:d}}export{rt as a};
