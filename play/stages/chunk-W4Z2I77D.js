import{D as ko,F as zo,I as To,M as So,N as Jt,O as ft,P as wt,a as St,b as Ce,f as Kt,g as mo,h as Pt,i as me,j as At,k as Mt,l as qt,o as xo,p as vo,q as bo,r as go,s as yo,t as Ee,u as wo,v as Mo}from"./chunk-YVPOBL6S.js";import{a as ho}from"./chunk-ON4J6G5P.js";import{d as Xt,h as ct,j as O,k as xt,l as uo,m as ue,n as N,o as Gt,q as Be,r as Zt,t as gt,u as je}from"./chunk-6UEY6LYE.js";import{$ as lo,A as Pe,B as le,Ca as Io,Da as ve,E as to,Ea as Ro,F as Ae,G as eo,Ga as Bo,Ha as V,I as ce,Ia as Q,Ja as be,Ka as ge,L as oo,M as so,O as lt,P as ao,Pa as It,Qa as jo,R as et,Ra as yt,S as fe,Sa as Co,U as no,V as he,W as X,X as Ie,Y as Re,Z as ro,_ as io,ba as Y,c as re,da as W,ea as _,fa as co,g as Xe,ga as pe,h as ie,ha as Dt,i as Ut,ia as fo,ja as ot,la as de,m as Se,oa as Nt,p as Ze,pa as xe,qa as Po,s as Ke,t as it,v as Vt,x as Je,y as Qe,ya as Ao,z as $e}from"./chunk-3KS4V75I.js";import{c as Ve,i as po,j as mt,k as bt}from"./chunk-Q3MAUXMX.js";var kt={primary:16,primary_link:8,secondary:14,tertiary:9,residential:6.75,service:4.6,trunk:14,trunk_link:6,footway:2.4,pedestrian:3.4,path:1.6};var w0=St.walkways.flatMap(([t,e,n])=>{if(e.bridge==="yes"||e.tunnel==="yes"||Number(e.layer||0)!==0||n.length<2)return[];let i=e.highway==="cycleway",u=Number.parseFloat(e.width)||(i?2.6:kt[e.highway]||1.8);return[{id:t,p:n,cycle:i,width:Math.min(5,Math.max(1.45,u))}]}),M0=new Set(St.walkways.map(t=>t[0]));function Eo(){let t=document.createElement("canvas");t.width=1024,t.height=4096;let e=t.getContext("2d",{alpha:!1});e.lineCap=e.lineJoin="round",e.translate(430,500);function n(u){e.beginPath();for(let[m,r]of u)e.lineTo(m,r)}e.fillStyle="#0000ff";for(let u of ue)n(u),e.fill();for(let{p:u,cycle:m,width:r}of w0)n(u),e.lineWidth=r,e.strokeStyle=m?"#00ff00":"#007400",e.stroke();for(let u of[!0,!1])for(let{id:m,p:r,t:o}of xt){if(M0.has(m))continue;let c=kt[o.highway];!c||c<4!==u||o.name==="테헤란로"&&o.highway==="primary"||(n(r),e.lineWidth=c*(u?1:1.12),e.strokeStyle=u?"#270000":c>=9?"#ff8a00":"#ff1600",e.stroke())}e.beginPath();for(let u=-400;u<=3300;u+=8)e.lineTo(N(u),u);e.strokeStyle="#ffff00",e.lineWidth=34.5,e.stroke();let i=new Qe(t);return i.flipY=!1,i.colorSpace=fo,i.minFilter=io,i}var k0=[[34,49.5,"논현로"],[162.9,45.8,"논현로94길",8],[170.9,179.45,"테헤란로27길",5.6],[328,175.25,"논현로98길",6.4],[329,239,"논현로98길",13],[366,303.66,"테헤란로33길",5.3],[265.5,308.35,"달빛 사진관"]],z0=[[265.5,308.35,"테헤란로33길"],[183.15,310.33,"언주로93길",4.8],[190.35,442,"언주로93길",11],[209,519,"언주로93길",14],[211,575.3,"언주로",9.5],[N(575.3)+12.4,575.3,"테헤란로",11],[N(95)+13.45,95,"역삼역 임시 정류장"]],T0={x:259.6,z:337.5},Lo=[{x:259.34,z:310.92},{x:259.6,z:320.9},{x:259.6,z:328.2},T0],Fe=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),Ht=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n],Le=(t,e)=>Math.atan2(e[0]-t[0],t[1]-e[1]);function Fo(t){let e=[],n=[],i=0,u=t[0];function m(c){let b=u,g=Fe(b,c),w=Math.max(1,Math.ceil(g/.38)),s=Le(b,c);for(let v=0;v<w;v++){let h=Ht(b,c,v/w);e.push({x:h[0],z:h[1],u:i+g*v/w,a:s})}u=c,i+=g}for(let c=1;c<t.length-1;c++){let b=t[c-1],g=t[c],w=t[c+1],s=g[3],v=Ht(g,b,s/Fe(b,g)),h=Ht(g,w,s/Fe(g,w));m(v);let x=i,d=je(Le(b,g),Le(g,w));for(let y=1;y<=48;y++){let A=y/48;m(Ht(Ht(v,g,A),Ht(g,h,A),A))}n.push({x:g[0],z:g[1],enter:x,exit:i,u:(x+i)*.5,name:g[2],from:b[2],direction:Math.abs(d)<.77?0:Math.sign(d),delta:d})}m(t.at(-1)),e.push({x:u[0],z:u[1],a:e.at(-1).a,u:i});function r(c){let b=0,g=e.length-1;if(c<=0)return e[0];if(c>=i)return e[g];for(;b+1<g;){let h=b+g>>1;e[h].u>c?g=h:b=h}let w=e[b],s=e[g],v=(c-w.u)/(s.u-w.u);return{x:w.x+v*(s.x-w.x),z:w.z+v*(s.z-w.z),a:w.a+v*je(w.a,s.a),u:c}}function o(c,b=0){let g=b-10,w=b+12,s=1/0,v=null,h=0,x=e.length-1;for(;h<x;){let d=h+x>>1;e[d].u<g?h=d+1:x=d}for(let d=h;d<e.length&&e[d].u<=w;d++){let y=e[d],A=(y.x-c.x)**2+(y.z-c.z)**2;A<s&&(v=y,s=A)}return v||e[0]}return{nodes:t,points:e,turns:n,required:n.filter(c=>c.direction),sample:r,nearest:o,length:i,end:e.at(-1)}}var Uo=[Fo(k0),Fo(z0)];var Go=[];for(let{p:t,t:e}of xt){let n=kt[e.highway];if(!(!(n>=4)||e.name==="테헤란로"&&n>10))for(let i=1;i<t.length;i++){let[u,m]=t[i-1],[r,o]=t[i],c=r-u,b=o-m,g=Math.hypot(c,b);g>.54&&Go.push({x:u,z:m,dx:c/g,dz:b/g,l:g,w:n,t:e})}}function Do(t,e,n=!0,i=5.8){let u=Math.abs(t-N(e));if(n&&u<35){let o=t>N(e)?-1:1;return{yaw:o*Math.PI/2-Gt(e),main:!0,w:32,dist:u,side:-o}}let m,r=1e5;for(let o of Go){if(o.w<i||Math.abs(t-o.x)>o.l+24||Math.abs(e-o.z)>o.l+24)continue;let c=bt((t-o.x)*o.dx+(e-o.z)*o.dz,0,o.l),b=o.x+o.dx*c-t,g=o.z+o.dz*c-e,w=Math.hypot(b,g);if(w>33)continue;let s=w-.45*o.w+(c<=0||c>=o.l?2:0);if(r<=s)continue;let v=b*o.dz-g*o.dx>=0?1:-1;m={yaw:Math.atan2(v*o.dz,-v*o.dx),main:!1,w:o.w,dist:w,street:o.t.name},r=s}return m}var ye=new Map;function we(t,e,n){for(let i=Math.floor((t-n)/6);i<=Math.floor((t+n)/6);i++)for(let u=Math.floor((e-n)/6);u<=Math.floor((e+n)/6);u++){let m=i*1e3+u;ye.has(m)||ye.set(m,[]),ye.get(m).push([t,e,n*n])}}for(let t of Uo)for(let e=0;e<t.length;e+=1){let n=t.sample(e);we(n.x,n.z,2.49)}for(let t of Lo)we(t.x,t.z,5);we(65.8,1240,4);we(N(85)+18.99,85,3.2);function S0(t,e){return Math.abs(t-N(e))<16.28||ye.get(Math.floor(t/6)*1e3+Math.floor(e/6))?.some(([n,i,u])=>(n-t)**2+(i-e)**2<u)||!1}var P0=new Set;function A0(t,e,n,i,u){let m=Math.cos(n),r=Math.sin(n);for(let o of[-.5,0,.5])for(let c of[-.5,0,.5]){let b=t+m*i*o+r*u*c,g=e-r*i*o+m*u*c;if(S0(b,g)||gt(b,g,.065,P0))return!1}return!0}function I0(t,e,n,i,u){let m=Do(e,n,t!=="light",t==="light"?4:6.2);if(!m&&t!=="exit"&&t!=="charge"&&t!=="parking")return;let{yaw:r,main:o,side:c}=m||{yaw:Math.sign(N(n)-e)*Math.PI/2,main:!1},b=t==="exit",g=t==="bus",w=t==="bike",s=Math.sin(r),v=Math.cos(r),h=o?N(n)+c*(b?20.5:g?18.37:w?21.33:18.99):e,x=o||!m?0:bt(m.dist-m.w*.5-(b?2.5:g?1.75:.85),-7,0),d=o?[0,-2.3,2.3,4.2,-4.2]:[0,-1.75,1.75,-3.8,3.8],y=b?[[6.94,3.19],[5.37,2.92]]:g?[[7.1,2.38],[4.86,1.99]]:w?[[4.72,1.84]]:[];w||y.push([.52,.52]);for(let[A,a]of y)for(let z of d)for(let I of o?[0,-.59]:[x,0,x-1.7]){let j=h+s*I+v*z,E=n+v*I-s*z;if(t==="light"){let S=Do(j,E,!1,4);if(!S||S.dist<S.w*.56+.15)continue}if(A0(j,E,r,A,a)){let S=Math.abs(j-N(E)),P=S>16&&S<23.24&&!ct.some(C=>Math.abs(E-C)<(C===2528?40:19))?.163:.009;return{type:t,x:j,z:E,y:P,yaw:r,w:A,d:a,label:u,id:i,main:o,road:m?.street,rawX:e,rawZ:n}}}}var Rt=[],Qt=(t,e,n,i,u)=>{let m=I0(t,e,n,i,u);if(m){if(Rt.some(r=>(r.x-m.x)**2+(r.z-m.z)**2<((r.w+m.w)*.45+.3)**2))return;Rt.push(m)}};for(let[t,e,n]of uo)Qt("exit",e,n,Be(n)+" "+t,Be(n)+"  "+t+"번 출구");for(let[t,e,n,i,u]of Xt.nodes)e==="bus_stop"&&Qt("bus",n,i,t,u);for(let[t,e,n,i]of Xt.nodes)(e==="bicycle_rental"||e==="bicycle_parking")&&Qt("bike",n,i,t,"공유 자전거");for(let[t,e,n,i]of Xt.nodes)e==="street_lamp"&&Math.abs(n-N(i))>24&&Qt("light",n,i,t,"");for(let[t,e,n,i]of Xt.nodes)(e==="parking_entrance"||e==="charging_station")&&Qt(e==="charging_station"?"charge":"parking",n,i,t,e==="charging_station"?"전기차 충전":"주차장");function Ue(t,e,n=1){return Rt.some(i=>Math.abs(i.x-t)<6+n&&Math.abs(i.z-e)<6+n&&Math.abs((i.x-t)*Math.cos(i.yaw)-(i.z-e)*Math.sin(i.yaw))<i.w*.5+n&&Math.abs((i.x-t)*Math.sin(i.yaw)+(i.z-e)*Math.cos(i.yaw))<i.d*.5+n)}var $t=[];for(let t=-285;t<2950;t+=15)if(!ct.some(e=>Math.abs(t-e)<(e===2528?42:23)))for(let e of[-1,1]){let n=N(t)+e*17.35;if(Ue(n,t,1.83)||e>0&&(Math.abs(t-1245)<12||Math.abs(t-85)<7))continue;let i=!!(t%30);$t.push({x:n+(i?0:e*.91),z:t,side:e,lamp:i})}var te=-.68231825036,ee=.73105526824;function K(t,e){return[13.95+te*t+ee*e,2468.2+ee*t-te*e]}function No(t,e){let n=t-13.95,i=e-2468.2,u=n*te+i*ee,m=n*ee-i*te;return Math.abs(u)<23.75&&m>10.1&&m<40}var R0=[-25.8241,-.3078,8.1319],B0=[26.1308,.3029,8.0027],Ho=[1.2357,-93.4617,105.03005];function Oo(t,e=0){let[n,i,u]=Ho;return i+Math.sqrt((u+e)**2-(t-n)**2)}function qo(t=!1){let e=[],n=[];function i(s,v,h,x,d){let[y,A,a]=s,z=e.length;for(let I=0;I<=x;I++){let j=v+(h-v)*I/x;e.push(K(y+a*Math.cos(j),A+a*Math.sin(j)))}n.push({begin:z,n:x,kind:d,start:v,end:h,length:a*(h-v)})}let u=t?1.76:1.291,m=t?1.39:1.912;i(R0,u,5.17,24,12),e.push(K(-17.37,-12.3134),K(17.5112,-12.3134)),i(B0,-2.164,m,24,12);let r=t?.34:0,[o,c,b]=Ho,g=t?-27.52:-23.58,w=t?27.64:23.47;return i([o,c,b+r],Math.acos((w-o)/(b+r)),Math.acos((g-o)/(b+r)),32,11),e.push(e[0]),{p:e,runs:n}}function Yo(t){let n=t.h-7.4,i=qo(),u=qo(!0);return[{p:t.p,low:0,high:9.72,kind:15,floor:9.72/2},{...i,low:9.72,high:n,kind:11,floor:(n-9.72)/(t.levels-2)},{...u,low:n,high:t.h,kind:13,floor:t.h-n}]}var j0=Math.atan2(ee,te)-Math.PI/2;function Wo(t,e){let n=t.runs.find(({begin:r,n:o})=>e>r&&e<=r+o);if(!n)return null;let i=e-1-n.begin,u=(n.end-n.start)/n.n,m=j0-n.start-u*i;return{kind:t.kind===13?13:n.kind,u:i*n.length/n.n,v:(i+1)*n.length/n.n,a:m,b:m-u,length:n.length}}var Bs=2477,js={x:N(1254)+13.52,z:1254},De={x:N(1240)+18.86,z:1240},Cs={x:N(56)+6,z:56},C0=[259,508,765,1010,1334,1600,1810,2070,2270,2500].map((t,e)=>({z:t,x:N(t)-[6,12,4,10,4,11,4,12,4,10][e]})),E0={escort:"셔틀 호송",decoy:"회수차 유인"},Es={control:{name:"강도윤",role:"관제실",tile:0},byeol:{name:"한별",role:"219번 승객",tile:1},isol:{name:"한이솔",role:"복구 기사",tile:2},driver:{name:"박기수",role:"219번 기사",tile:3}},Fs=["주파수 추적","선릉 복구","역삼 도착","길잡이","미끼 작전","완벽한 수신","무사고","게이트 마스터","먼저 내민 손","마지막 승객","골목의 달인","발맞추기","유령 주파수","한 층의 불빛","막차는 간다","두 갈래 빛","주파수 장인","별의 답장","바람을 앞질러","두 장의 편지","물빛 엽서","필름 세 컷","은빛 초점","두 시 십구 분","빛보다 한 발"],Ls=["선릉역 도착","주파수 조율 성공","첫 임무 완수","셔틀 호송 성공","회수차 유인 성공","신호 5개 모두 수집","충돌·재시도 없이 완주","기록 도전 10개 모두 통과","보리와 인사하기","보리와 귀환","모퉁이 7곳 모두 정밀 통과","놀라게 하거나 부르지 않고 복귀","이동 기록 3개 복구","삼성역 승강기에 먼저 전력 공급","막차에 먼저 전력 공급","한 번의 운행으로 두 회선 복구","세 번 모두 정밀 복사 · 무사고 무재시도","조각 7개 이상 모으고 답장 보내기","23초 안에 조각 10개 모두 회수","별에게 두 종류의 답장 보내기","유리홀에서 세 장의 기억을 엽서에 담기","촬영 세 번으로 엽서 완성","세 장 모두 정밀 초점으로 촬영","물시계 정원 발판 세 곳을 켜고 테라스에서 시계 맞추기","충돌과 도로 복귀 없이 게이트 10개를 모두 통과하고 별의 기록 앞서기"],nt=(t,e,n=3.05)=>({x:N(t)+e,z:t,lane:e,r:n,a:Gt(t)}),F0=[nt(2304,5.76,3.25),nt(2070,13.44),nt(1810,1.92),nt(1584,9.6),nt(1390,5.76)],_o=[nt(981,3.84,3.94),nt(688,11.52,3.94),nt(350,3.84,3.94)],Us=[nt(1020,9.6,3.2),nt(722,1.92,3.2),nt(440,9.6,3.2),nt(205,5.76,3.2)],Ds=[["control","이솔아, 219번이 끊겼어. 도하가 뒷자리에서 불빛을 세 번 봤대."],["byeol","언니, 나야. 손전등 세 번! 어릴 때 우리 약속 기억나?"],["isol","세 번이면 여기 있다는 뜻이지. 별아, 창밖에 뭐가 보여?"],["byeol","선릉역 9번 출구야. 사람들이 손전등을 켜고 있어."],["control","정전으로 자동 회수차가 출동했어. 셔틀 배터리를 가져갈 거야."],["driver","배터리가 없으면 여기 갇힙니다. 9번 출구 중계기부터 살려 주세요."]],Gs={escort:[["driver","역삼역 도착했습니다. 다들 한 분씩, 천천히 내리세요."],["byeol","언니, 오늘은 내가 데리러 오기로 했는데 또 반대네."],["isol","그럼 집에 가는 길은 네가 앞장서. 손전등, 세 번 잊지 마."]],decoy:[["control","회수차가 빈 신호를 따라갔어. 219번은 역삼역에 무사히 도착했어."],["byeol","언니, 지금 여기 불 켜지는 거 보여?"],["isol","응, 세 번 다 보였어. 이번엔 내가 네 쪽으로 갈게."]]},L0=[.36,.71,.49,.28],U0=t=>1-Math.abs(1-t%2);function qs(){return{scans:0,next:0,locks:0,required:0,misses:0,fault:0,impactCount:0,cleanPasses:0,collisions:0,boosts:0,restarts:0,route:null,branchTime:0,mark:0,cleared:0,ignored:0,checkpoint:null,wait:0,gap:0,escortTime:0,goodTime:0,maxHeat:0,pressureTime:0,nearTime:0,minDistance:1e4,evasions:0,parkBonus:!1,braking:!1,coast:!1,recoveryCount:0}}function Ns(t,e){let n=Math.min(t.misses,5);t.phase+=e*(.78+.115*t.index)/(1+n*.16),t.cooldown=Math.max(0,t.cooldown-e)}function Hs(t){let e=L0[t.index],n=.16+Math.min(t.misses,5)*.035,i=U0(t.phase);return{value:i,target:e,tolerance:n,valid:Math.abs(i-e)<=n}}function Os(t){let e=t.mission;if(t.stage===0)return e.next<F0.length?["01 / 03   ·   삼성역","219번 신호 추적","파란 고리 통과  ·  "+e.scans+" / 5"]:["01 / 03   ·   선릉역","9번 출구에 정차",t.docking?"자동 진입 중  ·  제동으로 추가 충전":"오른쪽 차로로 이동 후 제동"];if(t.stage===1)return t.walk?["02 / 03   ·   선릉역",t.prompt==="조율 시작"?"중계기 주파수 복구":"중계기로 이동","수신 "+e.scans+" / 5  ·  조율 "+e.locks+" / "+e.required]:["02 / 03   ·   선릉역","차에서 내리기","보도에 있는 중계기로 이동"];if(t.stage===2)return["02 / 03   ·   "+E0[e.route],t.vehicle.name+"에 탑승",e.route==="decoy"?"회수차를 역삼역까지 유인하세요":"버스보다 조금 앞서 달리세요"];if(t.stage===3)return t.walk?["03 / 03   ·   역삼역","차량에 탑승","차량으로 돌아가세요"]:e.route==="escort"?t.z<74?["03 / 03   ·   역삼역","셔틀 도착 대기","호송 차량이 도착할 때까지 정차"]:["03 / 03   ·   셔틀 호송",e.gap>85?"감속해 신호 유지":e.gap<10?"셔틀 앞으로 이동":"219번을 역삼역으로","앞서기 10~85m  ·  유도등 "+e.cleared+" / 4"]:["03 / 03   ·   회수차 유인",e.mark<_o.length?"차단선 틈으로 통과":"역삼역까지 따돌리기",e.mark<_o.length?"연두색 통로  ·  "+e.cleared+" / 3":"포착 게이지가 차기 전에 도착"];if(t.stage===5&&t.pace)return t.pace.words(t);if(t.stage===5)return["TIME ATTACK","삼성역 게이트 "+(t.gate+1)+" / "+C0.length,t.time.toFixed(1)+"초  ·  벌점 +"+t.penalties+"초"];if(t.guide?.car)return["도보 안내","주차한 차로","전진을 누르세요  ·  방향 전환 시 해제"];if(t.guide)return["B1   ·   삼성역","지상 광장으로","전진을 누르세요  ·  방향 전환 시 해제"];if(t.walk&&t.prompt==="계단 안내")return["B1   ·   삼성역","밀레니엄광장","계단 안내를 누르면 출구를 찾습니다"];if(t.stage===4&&t.walk&&!t.pin&&To(t.x,t.z)&&t.gardenRules)return t.gardenRules.words(t);if(t.stage===4&&t.walk&&!t.pin&&ve(t.x,t.z,0)){let n=Po(t.x,t.z)[1];return["포스코센터   ·   1층","유리홀",n<10?"푸른 수조에 가까이 가 보세요":n<20?"화면을 위로 끌어 유리 천장을 보세요":"차량 안내를 누르면 출구를 찾습니다"]}return t.stage===4&&t.walk&&!t.pin&&Ro(t.x,t.z)?["테헤란로   ·   440","포스코센터",t.prompt==="탑승"?"탑승을 눌러 주행을 시작하세요":"유리홀 정면으로 걸어가 보세요"]:t.stage===4&&t.walk&&!t.pin&&No(t.x,t.z)?["삼성역   ·   3번 출구","글라스타워",t.prompt==="탑승"?"탑승을 눌러 주행을 시작하세요":"차량 안내를 누르면 돌아갈 길이 보입니다"]:["FREE DRIVE",t.signalHold&&!t.walk?t.signalHold+" · 신호 대기":t.pin?t.directions?.tip||"경로 계산 중":"자유 주행",t.pin?(t.pin.label||"목적지")+" 방향":"지도에서 목적지 설정"]}var oe=Math.atan2(.73105526824,.68231825036),Ge=[[-20.4,16.4,6.8,2.2],[-13.7,23.8,7.1,2.8],[14.5,18.5,5.4,2.34],[7.8,27.1,4.44,2.05],[-6.4,33,5.5,2.27],[4.9,36.3,4.9,2.36]],qe=[-7.86,7.86],Ne=[-7.5,-4.55,4.55,7.5];function Vo(t){let e=(n,i,u,m,r)=>t(...K(n,i),oe,u,m,r);for(let[n,i,u,m]of Ge)e(n,i,u,m,.62),e(n,i,.38,.38,6.5);for(let n of qe)e(n,16,.61,.61,4.14);for(let n of Ne)e(n,21.2,.19,.19,.92);e(0,11.4,16,.59,3.6)}var Me=new Map,D0=(t,e)=>Math.floor(t/12)*1e3+Math.floor(e/12);function Bt(t,e,n,i,u,m=3.35){let r=Math.cos(n),o=Math.sin(n),c=Math.sqrt(i*i+u*u)/2+2.3,b={x:t,z:e,c:r,s:o,w:i*.5,d:u*.5,h:m};for(let g=Math.floor((t-c)/12);g<=Math.floor((t+c)/12);g++)for(let w=Math.floor((e-c)/12);w<=Math.floor((e+c)/12);w++){let s=1e3*g+w;Me.has(s)||Me.set(s,[]),Me.get(s).push(b)}}for(let{type:t,x:e,z:n,yaw:i,w:u,d:m}of Rt){let r=(o,c,b,g,w)=>Bt(e+Math.cos(i)*o+Math.sin(i)*c,n-Math.sin(i)*o+Math.cos(i)*c,i,b,g,w);if(t==="exit"&&u>1)r(0,0,u-.12,m-.09);else if(t==="bus"&&u>1){r(0,.22-m/2,u-.21,.206),r(.06*u,-.376,.6*u,.662,1.05);for(let o of[-1,1])r(o*u*.46,.408,.19,.22)}else t==="bike"?r(0,0,u-.054,1.52,1.2):t==="charge"?r(.27,0,.93,.52,2.89):r(0,0,.204,.204,6.85)}Mo(Bt);Vo(Bt);Io(Bt);So(Bt);Bt(De.x,De.z,0,.862,.875,2.261);for(let t of $t)Bt(t.x,t.z,0,t.lamp?.28:.32,t.lamp?.28:.32,6.5);function G0(t,e,n=.36,i=0){if(Math.abs(t-N(e))<16-n)return!1;let u=Me.get(D0(t,e));if(!u)return!1;for(let m of u){if(i>m.h)continue;let r=t-m.x,o=e-m.z,c=Math.max(0,Math.abs(r*m.c-o*m.s)-m.w),b=Math.max(0,Math.abs(r*m.s+o*m.c)-m.d);if(c*c+b*b<n*n)return!0}return!1}function Xo(t,e,n=1,i=0){return gt(t,e,n)&&!ve(t,e,n)||G0(t,e,n,i)}var Ot=["논현로","언주로","선릉로","삼성로","영동대로"],J={amber:22,red:24.75,side:26.7,sideAmber:36.7,sideRed:39,repeat:42.15},Zo=t=>t===2528?45.45:25.45,jt=200,q0=Ot.map(t=>xt.filter(e=>e.t.name===t&&["primary","secondary"].includes(e.t.highway)));function Ko(t,e,n){let i=new Float64Array(jt*2+1),u=N(t);for(let c=-jt;c<=jt;c++){let b=u+c*n,g=1/0,w;for(let s of q0[e])for(let v=1;v<s.p.length;v++){let[h,x]=s.p[v-1],[d,y]=s.p[v];if((b-d)*(b-h)>0||Math.abs(d-h)<.01||s.t.oneway&&Math.sign(d-h)!==n)continue;let A=s.t.oneway?0:2.08*n,a=x+(b-h)*(y-x)/(d-h)+A,z=Math.abs(a-t);z<g&&(g=z,w=a)}if(w===void 0)throw Error("Incomplete cross-street data for "+Ot[e]+" at "+b);i[c+jt]=w}let m=(c,b)=>b<0?c[0]+b*(c[1]-c[0]):b>c.length-1?c.at(-1)+(b-c.length+1)*(c.at(-1)-c.at(-2)):c[b],r=i.map((c,b)=>{let g=0,w=0;for(let s=-10;s<=10;s++){let v=1+Math.cos(s*Math.PI/11);g+=v*m(i,b+s),w+=v}return g/w});function o(c,b=null){let g=bt(c+jt,0,r.length-1),w=Math.floor(g),s=g-w,v=m(r,w-1),h=r[w],x=m(r,w+1),d=m(r,w+2),y=(x-v)*.5,A=v-2*h+x,a=d-v+3*(h-x);if(b){let z=y+s*(A+.5*s*a);b.a=Math.atan2(n,-z),b.curvature=n*(A+s*a)/(1+z*z)**1.5}return(v+4*h+x)/6+s*(y+s*(.5*A+s*a/6))}return{k:t,i:e,d:n,x0:u,at:o,locate(c){let b=c.u;c.x=u+b*n,c.z=o(b,c)}}}var He=ct.map((t,e)=>[Ko(t,e,1),Ko(t,e,-1)]);function N0(t){let e=[];for(let n=0;n<4;n++){let i={u:-166+n*100+t.i*2+(t.d>0?15:0),v:11,x:0,z:0,a:0,id:t.i*8+n+(t.d>0?0:4),dir:t.d,stop:!1};t.locate(i),e.push(i)}return{route:t,convoy:e}}function aa(){let t=ct.map((e,n)=>({k:e,name:Ot[n],phase:[6.81,18.45,14.2,8.32,10.7][n],main:0,side:2,priority:!1,blocked:0,movements:He[n].map(N0)}));return{window:1400,items:t,cars:t.flatMap(e=>e.movements.flatMap(n=>n.convoy))}}function H0(t,e){if(t.stage===9||t.stage===4)return!1;let n=t.z-e.k;if(t.stage===6)return t.rescue.leg?e.k===580||e.k===46:e.k===46&&t.x<110;if(t.stage===3&&e.k===(t.mission.checkpoint?580:1189))return!0;let i=t.stage===5||t.stage===7?-n:n;return i>-148&&i<t.traffic.window}function O0(t,e,n){let{convoy:i,route:u}=n;for(let m=0;m<i.length;m++){let r=i[m],o=i[(m+1)%i.length];r.reserved=t.stage===6&&(u.k===46&&u.d===1||u.k===580&&u.d===-1);let c=11.6,b=o.u-r.u;b>0&&b<28&&(c=Math.min(c,Math.max(0,b-6.18)*.86));let g=-20.5-r.u;e.side!==0&&g>=0&&g<41&&(e.side!==1||g>r.v*r.v/18+.17)&&(c=Math.min(c,g*1.05,Math.sqrt(16*g)));let w=(t.x-r.x)*u.d;if(w>0&&w<28&&Math.abs(t.z-u.at(r.u+w))<2.59){let h=t.walk?4.66:5.54;c=Math.min(c,Math.max(0,w-h)*.87)}if(t.walk&&w>0&&w<28&&Math.abs(t.z-r.z)<16){let h=Math.sin(t.a)*t.s[3]*u.d,x=bt((w-2.81)/Math.max(1,r.v-h),.08,1.32),d=w+h*x,y=u.at(r.u+d),A=t.z-Math.cos(t.a)*t.s[3]*x;d>0&&Math.abs(A-y)<2.45&&(c=Math.min(c,.73*Math.max(0,Math.min(w,d)-5.36)))}if(t.walk&&t.car){let h=(t.car.x-r.x)*u.d;h>0&&h<27&&Math.abs(t.car.z-u.at(r.u+h))<2.48&&(c=Math.min(c,Math.max(0,h-5.17)*.87))}r.prev=r.u,r.stop=c<r.v-.42||r.v<1.22,r.v+=bt(c-r.v,-11*mt,4.28*mt),r.u+=r.v*mt,r.u>jt&&(r.u-=jt*2);let s=r.x,v=r.z;u.locate(r),r.prevTravel=r.travel||0,r.travel=r.prevTravel+(r.u>=r.prev?Math.hypot(r.x-s,r.z-v):r.v*mt)}}function na(t){let e=t.s;for(let n=0;n<t.traffic.items.length;n++){let i=t.traffic.items[n],u=H0(t,i);i.priority=u;let m=i.phase;if(u&&i.phase<J.amber?i.phase=Math.min(i.phase+mt,J.amber-.07):(i.phase+=mt,i.phase>=J.repeat&&(i.phase-=J.repeat),u&&m<J.side&&i.phase>=J.side&&(i.phase=0)),i.phase>=J.side&&m<J.side){let r=t.walk?t.car:t,o=!!r&&Math.abs(r.z-i.k)<Zo(i.k)-.24&&Math.abs(r.x-N(r.z))<17.4&&Math.abs(Math.cos(r.a))>.58;for(let c=8;c<8+4*po;c+=4)if(Math.abs(e[c]-i.k)<Zo(i.k)-3.2){o=!0;break}o&&i.blocked<3?(i.phase=J.side-.001,i.blocked+=mt):(o&&(i.phase=0),i.blocked=0)}i.phase<m&&m>J.sideRed&&(i.movements.some(o=>o.convoy.some(c=>Math.abs(c.u)<18.19))&&i.blocked<2.75?(i.phase=J.repeat-.001,i.blocked+=mt):i.blocked=0),i.main=i.phase<J.amber?0:i.phase<J.red?1:2,t.stopPlan===i&&i.main===0&&(t.stopPlan=null),i.side=i.phase<J.side||i.phase>=J.sideRed?2:i.phase<J.sideAmber?0:1,e[520+n]=i.main;for(let r of i.movements)O0(t,i,r)}}function Y0(t,e,n,i){let u=n-e.x,m=i-e.z,r=Math.cos(e.a),o=Math.sin(e.a),c=u*o-m*r,b=u*r+m*o,g=c-bt(c,-2.201,2.201),w=b-bt(b,-.91,.91),s=Math.hypot(g,w);s>1e-5?(g/=s,w/=s):2.201-Math.abs(c)<.91-Math.abs(b)?(g=c<0?-1:1,w=0):(g=0,w=b<0?-1:1);let v=g*o+w*r,h=-g*r+w*o,x=t.x-n,d=t.z-i,y=Math.hypot(x,d),A=v*x+h*d,a=-h*x+v*d;t.guide?.car&&A<0&&Math.abs(a)<.37*y&&(a=(a<0?-1:1)*.37*y);let z=Math.max(A,Math.min(.361-s,y*.48)),I=Math.min(1,y/Math.max(1e-7,Math.hypot(a,z))),j=n+(v*z-h*a)*I,E=i+(h*z+v*a)*I,S=!Xo(j,E,.36,t.jump?.height||0);t.s[0]=S?j:n,t.s[1]=S?E:i,t.s[3]=Math.sign(t.s[3])*Math.min(Math.abs(t.s[3]),Math.hypot(t.x-n,t.z-i)/mt)}function ra(t,e,n){let{walk:i,vehicle:u}=t;for(let m of t.traffic.items)if(!(Math.abs(t.z-m.k)>68))for(let r of m.movements)for(let o of r.convoy){if(o.reserved||Math.abs(o.x-t.x)>5.7||Math.abs(o.z-t.z)>5.7)continue;let c=t.x-o.x,b=t.z-o.z,g=Math.cos(o.a),w=Math.sin(o.a),s=c*w-b*g,v=c*g+b*w;if(i){if(Math.hypot(Math.max(0,Math.abs(s)-2.201),Math.max(0,Math.abs(v)-.91))>=.36)continue;return o.u=o.prev??o.u,o.travel=o.prevTravel??o.travel,o.v=0,o.stop=!0,r.route.locate(o),Y0(t,o,e,n),0}let h=Math.abs(Math.sin(o.a-t.a)),x=Math.abs(Math.cos(o.a-t.a)),d=u.length*.481,y=u.width*.478;if(Math.abs(s)>2.201+d*x+y*h||Math.abs(v)>.91+y*x+d*h||Math.abs(Math.sin(t.a)*c-Math.cos(t.a)*b)>d+2.201*x+.91*h||Math.abs(Math.cos(t.a)*c+Math.sin(t.a)*b)>y+.91*x+2.201*h)continue;let A=Math.hypot(t.s[3]-o.v*Math.cos(o.a-t.a),o.v*h);return o.travel=o.prevTravel??o.travel,o.u=o.prev??o.u,o.v=0,o.stop=!0,r.route.locate(o),t.s[0]=e,t.s[1]=n,t.s[3]=0,t.lane=null,A}return 0}function W0(t){let n=new W,i=new Re(new Float32Array(1536*3),3).setUsage(Se),u=new Re(new Float32Array(1536*4),4).setUsage(Se);n.setAttribute("position",i),n.setAttribute("launch",u);let m={value:1},r={value:0},o=new Je(n,new ot({uniforms:{weather:Q,night:V,height:m,stop:r},transparent:!0,depthWrite:!1,vertexShader:`
      uniform vec4 weather;
      uniform float height,night,stop;
      attribute vec4 launch;
      varying vec4 tint;
      varying float mist;
      void main(){
        float age=max(0.,weather.x-position.y);
        float seed=abs(launch.w);
        mist=step(0.,launch.w);
        float life=mix(.48,.68,mist)*(.74+.26*seed);
        float glide=(1.-exp(-age*3.8))*.26316;
        float h=.055+launch.y*age-mix(4.905,1.32,mist)*age*age;
        vec3 point=vec3(position.x+glide*launch.x,h,position.z+glide*launch.z);
        vec4 eye=viewMatrix*vec4(point,1.);
        gl_Position=projectionMatrix*eye;
        float diameter=mix(.006+.014*seed,(.23+age*2.3)*(.66+seed*.64),mist);
        gl_PointSize=clamp(height*.5*projectionMatrix[1][1]*diameter/max(.3,-eye.z),1.,112.);
        if(age>life||h<.012)gl_Position=vec4(2.,2.,2.,1.);
        float backlight=exp(-age*8.)*(.48+stop*.67);
        vec3 light=mix(vec3(.87,.85,.94),vec3(.33,.54,.83),night);
        light=mix(light,vec3(1.,.115,.057),backlight);
        float fade=(1.-smoothstep(.03,life,age))*smoothstep(0.,.05,h)*weather.y;
        tint=vec4(light,fade*mix(.75,.206,mist));
      }`,fragmentShader:`
      varying vec4 tint;
      varying float mist;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float k=max(0.,1.-dot(d,d));
        gl_FragColor=vec4(tint.rgb,tint.a*k*mix(1.,k,mist));
        #include <colorspace_fragment>
      }`}));o.frustumCulled=!1,o.name="Wheel spray",o.renderOrder=18,o.visible=!1,t.add(o);let c=0,b=0,g=847,w=0,s=-1,v=0,h=0,x=0,d=-1,y=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;function A(){b=c=0,s=-1,o.visible=!1,n.setDrawRange(0,0)}function a(z,I,j,E){let S=Q.value.x,P=S-s,C=z.s[3],l=Math.abs(C),f=Math.sign(C);(P>.16||P<0||d!==z.vehicleId||Math.hypot(z.x-v,z.z-h)>1+P*68)&&A(),s<0&&(v=z.x,h=z.z,x=z.a,w=S,d=z.vehicleId);let p=Ve[d],T=Math.min(1,(l-2)/22),M=Math.atan2(Math.sin(z.a-x),Math.cos(z.a-x)),k=1/(I===2?60:36),R=!1;for(;w<=S;){let B=P>0?Math.max(0,1-(S-w)/P):1,F=v+(z.x-v)*B,L=h+(z.z-h)*B,U=Math.sin(x+M*B),D=Math.cos(x+M*B),G=2*Math.ceil(T*(I===2?14:7));for(let q=0;q<G;q++){let H=q%2?1:-1,pt=y()<.19,Tt=q<Math.ceil(G*.33),ae=H*((pt?p.frontTrack:p.rearTrack)+(y()-.22)*p.widthAtTyre),Ft=(pt?p.front:p.back)+f*(.17+y()*.18),ne=H*(1+y()*5)*T,dt=C*(.25+.51*y()),Z=(Tt?.69+y()*1.11:.45+y()*3.63)*Math.sqrt(T);i.setXYZ(c,F+D*ae-U*Ft,w,L+U*ae+D*Ft),u.setXYZW(c,D*ne+U*dt,Z,U*ne-D*dt,(Tt?1:-1)*y()),c=(c+1)%1536,b=Math.min(1536,b+1),R=!0}w+=k}R&&(i.needsUpdate=u.needsUpdate=!0),s=S,v=z.x,h=z.z,x=z.a,m.value=j,r.value=E?1:0,n.setDrawRange(0,b),o.visible=b>0}return{obj:o,clear:A,update:a}}function Jo(t){let e;return(n,i,u,m)=>{if(!n){e&&(e.obj.visible=!1);return}if(!i||n.walk||!Q.value.x||!Q.value.y||Math.abs(n.s[3])<=2){e?.clear();return}e??(e=W0(t)),e.update(n,i,u,m)}}function Qo(){let t=new Ae([[-1450,-2900],[-1450,2900],[1450,2900],[1450,-2900]].map(([e,n])=>new it(e,n)));return t.holes.push(new to(Ce.map(([e,n])=>new it(e,1350-n)))),new Ie(t)}function $o(t){let e=new Ae(Ce.map(([s,v])=>new it(s,-v))),n=new _(new Ie(e),new ot({uniforms:{night:V},vertexShader:Jt,fragmentShader:`
    varying vec3 P;
    uniform float night;
    `+wt+`
    void main(){
     vec2 p=P.xz-vec2(195.,2432.76);
     vec2 r=vec2(p.x-.068*p.y,p.y+.068*p.x);
     vec2 cell=r*vec2(1.1,1.63);
     float lintel=min(11.3-abs(r.y),22.07-abs(r.x));
     float edge=max(abs(fract(cell.x)-.5),abs(fract(cell.y)-.5));
     float seam=smoothstep(.46,.498,edge)*(1.-smoothstep(9.,36.,distance(cameraPosition,P)));
     float s=H(floor(cell));
     vec3 col=vec3(.393,.384,.39)*(.89+.215*s-.21*seam);
     col*=mix(vec3(1.),vec3(.56,.63,.87),night);
     col+=vec3(.57,.379,.182)*exp(-abs(lintel-1.58)*.88)
       *(.53+smoothstep(.13,.54,abs(fract(p.x*.23)-.5))*.49);
     col+=vec3(.181,.172,.14)*(1.-smoothstep(.022,.051,abs(abs(r.y)-5.39)))*step(-19.,r.x);
     col*=.81+.19*smoothstep(-.1,.88,lintel);
     vec2 seat=abs(abs(r)-vec2(10.,6.33))-vec2(2.26,.73);
     float ao=length(max(vec2(0.),seat));
     col*=.57+.43*smoothstep(.0,.73,ao);
     col+=vec3(.245,.151,.09)*exp(-ao*2.65);
     col+=.038*noise2(r*7.);
    `+ft}));n.position.y=-Kt,n.rotation.x=-Math.PI/2,n.layers.set(2),t.add(n);let i=[],u=[];function m(s,v,h,x,d){let y=new et(d);for(let A of[s,v,h,s,h,x])i.push(...A),u.push(y.r,y.g,y.b)}function r(s,v,h){let[x,d]=Pt(s,h);return[x,v,d]}function o(s,v,h,x,d=0,y=1){m(r(s,h,d),r(s,h,y),r(v,h,y),r(v,h,d),x)}let c=0,b=0;for(let s of me){let v=-c*Mt;o(b,s,v,9473678);for(let h=0;h<2;h++)o(s-.36+h*.13,s-.295+h*.13,v+.006,14793080,.06,.94);for(let h=0;h<10;h++){let x=s+At*h,d=-c*Mt;o(x,x+.032,d+.001,15190410),m(r(x,d,0),r(x,d,1),r(x,d-Mt,1),r(x,d-Mt,0),5327705),o(x,x+At,d-Mt,h%2?9144454:8946823);for(let y of[.044,.918])o(x+.045,x+.104,d-Mt+.006,16045715,y,y+.039);for(let y=1;y<5;y++)o(x,x+At,d-Mt+.002,6907767,y/5,y/5+.003);c++}b=s+10*At}let g=new W;g.setAttribute("position",new Y(i,3)),g.setAttribute("color",new Y(u,3));let w=new _(g,new X({side:lt,vertexColors:!0}));w.layers.set(2),t.add(w)}var t0="./media/asphalt.jpg?v=1aa5ce99f58a";function ka(t){let e=jo(t),n=Jo(t),i=new _(new ro(1400,48,24),new ot({uniforms:{night:V,weather:Q},side:so,depthWrite:!1,vertexShader:Jt,fragmentShader:"varying vec3 P; uniform vec4 weather;"+It+wt+`
 void main(){
 vec3 d=normalize(P-cameraPosition);
 float h=max(d.y,0.);
 float w=smoothstep(-.55,1.,-d.z);
 vec3 col=mix(vec3(.93,.54,.6),vec3(1.,.62,.41),w);
 col=mix(col,vec3(.83,.39,.57),smoothstep(.01,.23,h));
 col=mix(col,vec3(.32,.27,.56),smoothstep(.09,.45,h));
 col=mix(col,vec3(.035,.09,.24),smoothstep(.32,.88,h));
 vec2 p=d.xz/(h+.055)*vec2(1.45,3.2);
 float cloud=noise2(p*.45)*.52+noise2(p)*.28+noise2(p*2.4)*.14+noise2(p*6.)*.06;
 col+=smoothstep(.48,.8,cloud)*vec3(.24,.12,.1)*(1.-smoothstep(.19,.67,h));
 float l=length(d-normalize(vec3(-.069,.129,-1.)));
 col+=vec3(.24,.29,.11)*exp(-l*5.)+vec3(.12,.16,.12)*exp(-l*17.);
 col=mix(col,vec3(1.,1.,.83),1.-smoothstep(.043,.045,l));
 float rain=weather.y;
 vec3 deep=twilight(d)+vec3(.055,.035,.087)*(1.-smoothstep(.0,.2,h));
 deep=mix(deep,vec3(.014,.024,.078),smoothstep(.13,.73,h));
 vec2 astro=d.xy*vec2(162.,162.)/max(.16,abs(d.z));
 vec2 tile=floor(astro);
 vec2 pt=fract(astro)-.5;
 float star=step(.985,H(tile))*(1.-smoothstep(.0,.14,length(pt)))*smoothstep(.04,.59,h);
 float moon=length(d-normalize(vec3(.12,.168,1.)));
 float disc=1.-smoothstep(.0294,.0307,moon);
 deep+=vec3(.78,.96,1.)*(star*.69+exp(-15.*moon)*.42+exp(-36.*moon)*.36);
 float sea=noise2(d.xy*113.)*.52+noise2(d.xy*260.)*.25;
 deep=mix(deep,vec3(.95,.951,.83)-.19*sea,disc);
 float cover=smoothstep(.42,.84,cloud);
 deep=mix(deep,twilight(d)*.91+vec3(.04,.029,.04),cover*(.47+rain*.5));
 col=mix(col,deep,night);
 col=mix(col,vec3(.259,.314,.468)+.09*cloud,rain*(.49-.24*night));
 `+ft}));t.add(i);let{hemi:u,sun:m}=ho(t),r=new Ze(new Uint8Array([128,123,126,255]),1,1);r.needsUpdate=!0,E.paving=()=>{let S=new Image;S.decoding="async",S.fetchPriority="low",S.src=t0,S.decode().then(()=>{let P=new $e(S);P.wrapS=P.wrapT=eo,P.anisotropy=4,P.needsUpdate=!0,c.paving.value=P,r.dispose(),performance.mark("asphalt")}).catch(()=>{})};let o=new Pe(640,360,{depthBuffer:!0,minFilter:he}),c={night:V,weather:Q,paving:{value:r},lanes:{value:Eo()},mirror:{value:o.texture},resolution:{value:new it},reflections:{value:1},car:{value:new Vt},footprint:{value:new it}},b=new _(Qo(),new ot({uniforms:c,vertexShader:Jt,fragmentShader:`
 varying vec3 P;
 uniform vec2 resolution;
 uniform vec3 car;
 uniform vec2 footprint;
 uniform sampler2D mirror,paving,lanes;
 uniform vec4 weather;
 uniform float reflections;
 `+It+wt+`
 void main(){
   vec2 uv=gl_FragCoord.xy/resolution;
   float dist=distance(P,cameraPosition);
   float a=texture2D(paving,P.xz*.16).g;
   float b=texture2D(paving,P.xz*vec2(.053,.027)).r;
   float puddle=noise2(P.xz*vec2(.36,.135));
   float grit=(a-.48)*.36+(b-.5)*.22;
   float wet=smoothstep(.18,.79,puddle-.16*grit+weather.y*.17);
   if(weather.y>.01&&dist<43.&&wet>.18){
     vec2 xy=P.xz*2.6;
     float id=H(floor(xy));
     float t=fract(weather.x*(1.45+id*.64)+id*8.);
     float radius=length(fract(xy)-.5);
     float ring=(1.-smoothstep(.0,.072,abs(radius-t*.47)))*(1.-t);
     grit+=.072*wet*ring*weather.y*(1.-smoothstep(12.,43.,dist));
   }
   vec2 off=vec2(.032,.105)*(grit+(.5-puddle)*.047)*min(1.,18./dist);
   vec2 uv2=vec2(uv.x,1.-uv.y)+off*1.6;
   vec3 reflection=pow(texture2D(mirror,clamp(uv2,.001,.999)).rgb,vec3(.455));
   vec3 col=vec3(.102,.102,.16)+grit*.76;
   col*=mix(vec3(1.),vec3(.52,.62,.77),night);
   col+=mix(mix(vec3(.24,.16,.24),vec3(.08,.11,.21),night),reflection,reflections)*(.15+wet*.26+smoothstep(5.,100.,dist)*.16);
   vec3 land=texture2D(lanes,(P.xz+vec2(430.,500.))/vec2(1024.,4096.)).rgb;
   vec2 joints=abs(fract((P.xz+vec2(.42,.28))*vec2(.87,1.166))-.5);
   float edge=max(joints.x,joints.y);
   float pressure=smoothstep(.457,.499,edge)*(1.-smoothstep(9.,33.,dist));
   vec3 stone=vec3(.233,.227,.259)+.65*grit+vec3(.047,.051,.052)*noise2(P.xz*.47)-.069*pressure;
   stone*=mix(vec3(1.),vec3(.48,.54,.73),night);
   stone+=reflection*(reflections*.103*(.55+wet));
   stone=mix(stone,vec3(.115,.208,.18)+grit*.9,land.b*.91);
   // The green-only channel distinguishes footpaths and red cycle lanes.
   float path=(1.-smoothstep(.03,.24,land.r))*smoothstep(.08,.384,land.g);
   vec3 surface=mix(vec3(.34,.327,.34),vec3(.38,.136,.096),smoothstep(.53,.88,land.g));
   surface*=mix(vec3(1.),vec3(.45,.48,.62),night);
   stone=mix(stone,surface+grit*.55-pressure*.067+reflection*wet*.14,path);
   // Local paving runs diagonally toward Glass Tower. Apply before the
   // road mask so none of the tile seams can cross a marked carriageway.
   if(P.z>2433.&&P.z<2515.&&P.x<67.&&P.x>-14.){
      vec2 p=P.xz-vec2(13.95,2468.2);
      vec2 plaza=mat2(-.682318,.731055,.731055,.682318)*p;
      vec2 qp=plaza*vec2(.82,1.31);
      vec2 joints=abs(fract(qp)-.5);
      float jointsY=smoothstep(.467,.497,max(joints.x,joints.y));
      float group=H(floor(qp));
      float lateral=abs(plaza.x);
      float inset=1.-smoothstep(.083,.114,min(abs(lateral-2.39),abs(lateral-6.08)));
      float bands=1.-smoothstep(.063,.098,abs(fract(plaza.y/7.64)-.5)*7.64);
      float aisle=1.-smoothstep(6.07,6.18,lateral);
      vec3 rock=mix(vec3(.346,.341,.362),vec3(.468,.467,.462),aisle);
      rock*=.89+group*.22-.21*jointsY-.338*inset-.215*bands;
      rock=mix(rock,reflection,.13*reflections+.16*wet)+.635*grit;
      rock*=mix(vec3(1.),vec3(.46,.526,.647),night);
      rock+=vec3(.461,.259,.13)*exp(-.217*abs(plaza.y-11.43))*night;
      float edge=max(max(lateral-26.,plaza.y+.43*lateral-45.),6.-plaza.y);
      stone=mix(stone,rock,1.-smoothstep(-.12,.06,edge));
   }
   // Paving and flush marker lights in front of the convention halls.
   // Keep the road coverage mask authoritative over these decorative slabs.
   if(P.x>111.&&P.x<337.&&P.z>2240.&&P.z<2491.){
      vec2 p=P.xz-vec2(204.,2439.);
      vec2 slab=vec2(p.x-.068*p.y,p.y+.068*p.x);
      vec2 stoneCell=slab*vec2(.62,1.32);
      vec2 between=abs(fract(stoneCell)-.5);
      float grout=smoothstep(.456,.506,max(between.x,between.y));
      float width=smoothstep(.452,.46,abs(fract(slab.y*.0367)-.5));
      float marble=H(floor(stoneCell));
      vec3 tile=vec3(.398,.411,.446)*(.87+.24*marble-.26*grout-.15*width);
      float seam=smoothstep(.482,.497,abs(fract(slab.x*.092)-.5));
      tile+=vec3(.13,.128,.123)*seam;
      tile=mix(tile,reflection,.19+.29*wet);
      vec2 dial=(P.xz-vec2(149.27,2440.08))*vec2(1.23,1.);
      float d=length(dial);
      if(d<16.225){
        float spoke=abs(fract(atan(dial.y,dial.x)*5.09296)-.5);
        float edge=abs(fract((d-1.)*.328)-.5);
        float border=smoothstep(.428,.46,edge)+smoothstep(.464,.499,spoke);
        float rim=smoothstep(14.98,15.18,d);
        tile=mix(tile,vec3(.56,.535,.47)+grit*.48-.126*border-.123*rim,.84);
        tile+=vec3(.32,.22,.1)*(1.-smoothstep(.062,.105,abs(d-15.78)));
      }
      tile*=1.-.6*(1.-smoothstep(4.62,5.9,length(P.xz-vec2(151.24,2439.27))));
      tile*=1.-.31*(1.-smoothstep(1.26,2.3,length(vec2(mod(p.x+3.88-1.16,7.76)-3.88,slab.y+21.18))))*step(171.,P.x)*step(P.x,216.);
      tile*=mix(vec3(1.),vec3(.328,.39,.647),night);
      float light=seam*step(.943,fract(slab.y*.287));
      tile+=vec3(.87,.74,.68)*light;
      stone=mix(stone,tile,1.-smoothstep(2486.,2491.,P.z));
   }
   col=mix(stone,col,smoothstep(.13,.79,land.r));
   col+=vec3(.013,.008,.004)*land.r*(1.-land.g);
   vec2 q=P.xz-car.xy;float s=sin(car.z),c=cos(car.z);
   q=mat2(c,-s,s,c)*q;
   q*=vec2(1.93,4.58)/footprint;
   col+=vec3(.6,.038,.012)*exp(-abs(abs(q.x)-.7)*3.-abs(q.y-2.52)*.77)*(.66+wet);
   col+=vec3(.17,.2,.25)*exp(-abs(abs(q.x)-.83)*.6-abs(q.y+5.)*.33);
   col*=1.-.84*exp(-pow(abs(q.x)*.76,4.)-pow(abs(q.y)*.41,4.));
   float forward=-q.y;
   float beam=step(2.3,forward)*(1.-smoothstep(5.,33.,forward))*(1.-smoothstep(1.14,2.135,abs(q.x)*6./max(7.,forward)));
   col+=night*.26*vec3(.69,.81,1.)*beam*(.78+1.24*grit);
   col=mix(col,mix(vec3(.85,.55,.62),twilight(normalize(P-cameraPosition)),night),smoothstep(110.,640.,dist));
 `+ft}));b.rotation.x=-Math.PI/2,b.position.z=1350,t.add(b);let g=new de,w=new Vt,s=new de(36,3.4,.15,430),v=new et(16765356),h=new et(10206719),x=new et(14257311),d=new et(2504023),y=new Pe(384,100,{minFilter:he,magFilter:he}),A=new X({map:y.texture,color:15332863,fog:!1}),a=new de(35,3.84,.25,382),z=-1e9,I=null,j=new Xe;return j.fog=t.fog,E;function E(S,P,C,l,f,p,T,M,k=!1,R=0,B,F,L){if(u.intensity=1.68-V.value*.67,m.intensity=2.3-V.value*1.04,m.color.copy(v).lerp(h,V.value),t.fog.color.copy(x).lerp(d,V.value),t.fog.density=.00235+Q.value.y*48e-5,P.layers.enable(2),i.position.copy(P.position),c.car.value.set(C,l,f),c.footprint.value.set(M?.fit?.width??1.93,M?.fit?.length??4.58),S.getDrawingBufferSize(c.resolution.value),L?.sealed){let D=j.children;D[0]=u,D[1]=m,D[2]=L.group,D[3]=L.actor,c.reflections.value=0,S.render(j,P);return}if(c.reflections.value=p?1:0,p){let D=Math.max(1,Math.round(c.resolution.value.x*(p===2?.5:.3)));o.setSize(D,Math.max(1,Math.round(D/P.aspect))),g.copy(P),g.layers.disable(2),g.position.y*=-1,P.getWorldDirection(w),w.y*=-1,g.lookAt(w.add(g.position)),b.visible=!1,S.setRenderTarget(o);let G=L?.actor?.visible;if(L?.omit)for(let q of L.omit)q.visible=!1;G&&(L.actor.visible=!1);try{S.render(t,g)}finally{if(G&&(L.actor.visible=!0),L?.omit)for(let q of L.omit)q.visible=!0}S.setRenderTarget(null),b.visible=!0}let U=k&&p>0&&(P.aspect>1.03||Math.abs(Math.sin(P.rotation.y+f))>.38);if(U&&(R-z>(p===2?.066:.104)||I!==M)&&(z=R,a.position.set(C-1.77*Math.sin(f),1.275,l+1.77*Math.cos(f)),a.rotation.set(-.064,Math.PI-f,0,"YXZ"),M.root.visible=!1,c.reflections.value=0,S.setRenderTarget(y),S.render(t,a),S.setRenderTarget(null),M.root.visible=!0,c.reflections.value=p?1:0),I&&(!U||I!==M))for(let{pane:D,backing:G}of I.mirrors)D.material=G;if(U&&I!==M)for(let{pane:D}of M.mirrors)D.material=A;if(I=U?M:null,e(!0,p),n(B,k?0:p,c.resolution.value.y,F),S.render(t,P),e(!1,p),n(null),T){let{width:D,height:G,left:q,bottom:H}=T,pt=innerHeight-H;s.aspect=D/G,s.updateProjectionMatrix();let Tt=M.fit.length*.5+.26;s.position.set(C-Math.sin(f)*Tt,1.48,l+Math.cos(f)*Tt),s.rotation.set(-.066,Math.PI-f,0,"YXZ"),S.setViewport(q,pt,D,G),S.setScissor(q,pt,D,G),S.setScissorTest(!0),c.reflections.value=0,S.render(t,s),S.setScissorTest(!1),S.setViewport(0,0,innerWidth,innerHeight)}}}function e0({item:t,bright:e,glow:n,tree:i}){let u=s=>(v,h,x,d,y,A,a,z=0,I=0)=>{let[j,E]=K(v,x);s(j,h,E,d,y,A,a,oe+z,void 0,void 0,I)},m=u(t),r=u(e),o=7104883,c=12371654,b=3163477,g=2110283,w=16767899;for(let[s,v,h,x]of Ge){m(s,.27,v,h-.15,.54,x-.12,o),m(s,.528,v,h,.122,x,11183525),m(s,.614,v,h-.27,.139,x-.28,3688503);for(let d of[-1,1]){let y=Math.ceil(h/.49),A=(h-.44)/y;for(let a=0;a<y;a++){let z=O(456*a+17*s+9*d),[I,j]=K(s+A*(a-(y-1)*.5),v+(x*.5-.494)*d+.072*(z-.5));i.shrub(I,.617,j,A*1.527,.37+.21*z,.75,z<.49?7970374:z<.88?5539417:11382095,oe+.38*z)}m(s,.56,v+(x*.5+.075)*d,h-.22,.062,.259,9925718),r(s,.427,v+x*.498*d,h-.39,.038,.022,16764823)}i(...K(s,v),.93,!1)}for(let s of Ne)m(s,.452,21.2,.189,.91,.189,b),r(s,.822,21.2,.194,.081,.194,w),m(s,.078,21.2,.29,.08,.29,o);m(0,.059,12.9,13.3,.035,3.16,3490131),m(0,1.83,11.285,15.98,3.67,.29,b);for(let s=-5;s<=5;s++){let v=1.388*s;if(m(v,2.997,11.532,1.37,.079,.067,c),r(v,3.533,11.524,1.27,.021,.026,16770763),m(v,.16,11.504,1.359,.21,.046,c),m(v,1.226,11.525,1.34,.043,.022,8559006),m(v-.681,1.875,11.55,.068,3.55,.113,c),Math.abs(s)<4){let h=v+.476*(s%2?1:-1);m(h,1.19,11.61,.047,1.113,.074,13090978);for(let x of[.69,1.7])m(h,x,11.56,.07,.06,.159,5724502)}}m(7.632,1.875,11.55,.068,3.55,.113,c);for(let s of qe)m(s,2.21,16,.568,4.37,.551,c),m(s,.365,16,.687,.68,.674,o),m(s,2.48,16.28,.127,3.42,.086,b),r(s,2.5,16.337,.038,3.2,.024,w);m(0,4.53,14.23,19.8,.22,6.64,b),m(0,4.392,14.23,19.73,.08,6.57,9601390),m(0,4.522,17.52,19.95,.458,.213,c),r(0,4.334,17.636,19.72,.048,.079,w);for(let s=-6;s<=6;s++){let v=1.555*s;m(v,4.293,14.28,.123,.176,6.54,5398636);for(let h of[13,15.9])r(v+.511,4.34,h,.474,.049,.21,16773322);s%2===0&&(m(v,6.82,14.095,.081,.091,6.858,c,0,.704),m(v,6.958,11.414,.214,5.4,.32,b),r(v,6.74,11.581,.055,3.97,.035,w),m(v,4.698,16.673,.257,.217,.365,c))}for(let s of[-6,0,6]){let[v,h]=K(s,17.56);n(v,4.306,h,3.1,1.72,16764319,oe)}for(let s of[-12,0,12]){m(s,139.36,-4,9.4,2.78,7.2,5330012);for(let v=0;v<4;v++)m(s,138.65+v*.48,-.348,9.26,.17,.164,3159362);m(s,140.8,-4,9.55,.18,7.34,8619145)}for(let s of[-28,28]){m(s,138.82,0,.129,1.78,.136,c),r(s,139.78,0,.269,.268,.273,15739967);let[v,h]=K(s,0);n(v,139.78,h,2.9,2.9,16726081)}}function o0(t,e,n,i){let[u,m]=bo,r=2*Math.PI,o=new le(.5,.5,1,72);for(let[h,x,d,y]of[[9.66,.128,.256,5327189],[9.29,.288,.132,12230261],[8.93,.39,.1,3422791],[7.8,.472,.06,5466487]])e(u,x,m,h,d,h,y,0,o);let c=[],b=[],g=[];for(let h=0;h<3;h++){let x=c.length/3;for(let d=0;d<=104;d++){let y=d/104,A=h*r/3+y*r*.892,a=Math.sin(y*Math.PI),z=2.43+1.35*Math.cos(5.62*y)-.63*y,I=.09+a*.43,j=.4+y*(h===0?10.9:9.92-h*.493),E=6.9*y-h*.91;for(let[S,P]of[-1,-.91,-.79,-.34,.34,.79,.91,1].entries()){let C=z+P*Math.cos(E)*I,l=A+P*I*Math.sin(E)/Math.max(.32,z);if(c.push(u+Math.cos(l)*C,j-.064*P*P,m+Math.sin(l)*C),b.push(h+y*.985,P),d&&S){let f=x+d*8+S;g.push(f-9,f-8,f,f-9,f,f-1)}}}}let w=new W;w.setAttribute("position",new Y(c,3)),w.setAttribute("uv",new Y(b,2)),w.setIndex(g),w.computeVertexNormals();let s=new ot({side:lt,uniforms:{night:V,weather:Q,letterLights:be},vertexShader:`varying vec3 P,N;varying vec2 X;
   void main(){P=position;N=normal;X=uv;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,fragmentShader:`
   varying vec3 P,N;varying vec2 X;
   uniform float night;uniform vec4 weather;uniform vec3 letterLights;
   void main(){
    vec3 v=normalize(P-cameraPosition);
    vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
    vec3 r=reflect(v,n);
    float az=atan(r.z,r.x);
    float skyline=.18+.62*pow(.5+.5*sin(floor(az*5.)*26.72),2.);
    float sky=smoothstep(skyline-.06,skyline+.04,r.y);
    vec3 col=mix(vec3(.18,.22,.34),vec3(.98,.78,.67),sky);
    col=mix(col,vec3(.63,.74,.97),smoothstep(.3,.96,r.y));
    col+=vec3(.51,.33,.19)*(1.-sky)*step(.13,r.y)*smoothstep(.77,.94,cos(r.y*181.))*smoothstep(.28,.94,cos(az*54.));
    col=mix(col,vec3(.52,.49,.52),1.-smoothstep(-.21,.02,r.y));
    col*=1.-night*.44;
    vec3 ink=X.x<1.?vec3(.99,.37,.35):X.x<2.?vec3(.39,.85,1.):vec3(.93,.99,.46);
    float s=fract(X.x);
    float pulse=pow(.5+.5*cos(3.*s*6.283-2.4*weather.x+floor(X.x)*2.094),6.);
    float on=letterLights.x>.5?step(s*10.,letterLights.x-1.):.67;
    col+=ink*(.25+.59*on+.43*pulse)*(smoothstep(.76,.92,abs(X.y))+.21);
    col+=.24*pow(1.-abs(dot(n,v)),3.);
   `+ft}),v=new _(w,s);v.name="세 개의 파장",t.add(v);for(let h=0;h<36;h++){let x=h*r/36,d=u+4.22*Math.cos(x),y=m+4.22*Math.sin(x);e(d,.48,y,.145,.082,.145,16768143,0,n),h%3===0&&i(d,.583,y,.93,.91,16755815,-x)}}function s0(t,e){let n={},i=[{pts:[],uv:[]},{pts:[],uv:[]}],u=e(1024,1024,o=>{function c(s,v,h,x,d,y){o.save(),o.translate(v,h),o.beginPath(),o.rect(0,0,x,d),o.clip(),y(x,d),o.restore(),n[s]=[(v+1)/1024,1-(h+d-1)/1024,(v+x-1)/1024,1-(h+1)/1024]}function b(s,v,h,x,d){o.fillStyle=s,o.fillRect(v,h,x,d)}function g(s,v,h,x="#ffffff",d=240,y=408,A=700){o.textAlign="center",o.fillStyle=x,o.font=A+" "+h+'px Arial, "Apple SD Gothic Neo", sans-serif',o.fillText(s,d,v,y)}function w(s,v){let h=o.createLinearGradient(0,0,s*.25,v);["#101934","#393273","#a9538c","#ff8264","#ffa15b"].forEach((x,d)=>h.addColorStop(d*.25,x)),b(h,0,0,s,v)}c("night",0,0,480,1018,(s,v)=>{w(s,v);let h=o.createRadialGradient(259,508,32,249,514,217);h.addColorStop(0,"#fffbd4"),h.addColorStop(1,"#ffc678"),o.fillStyle=h,o.beginPath(),o.arc(243,485,195,0,6.29),o.fill();for(let x=0;x<3;x++)for(let d=-1;d<26;d++){let y=Math.floor(563+108*x+105*Math.sin(d*d+37*x));b(["#d6545d","#65365d","#231f48"][x],d*22,y,23,550),(d+x)%6===0&&b("#814065",d*22+16,y-63,2,64);for(let A=0;A<17;A++)Math.sin(d*6+A*18+x)>.3&&b("#ffb476",22*d+5,y+10+A*10,11,4)}b("#131833",0,825,s,230),o.lineWidth=4,o.strokeStyle="#e1ff81";for(let x=0;x<3;x++)o.beginPath(),o.moveTo(-8,806+x*9),o.bezierCurveTo(319,836+x*5,68,484,514,423+x*19),o.stroke();g("S E O U L    /    L I N E",72,23,"#cdedff"),g("219",253,208,"#fcffda",237,408,900),g("심   야   선",332,62),g("삼성역    →    역삼역",892,36,"#d4f879"),g("T E H E R A N   R O",954,20)});for(let[s,v]of["삼성","선릉","역삼"].entries())c("radio"+s,484,2+s*191,538,187,(h,x)=>{b(["#204365","#512e74","#124e53"][s],0,0,h,x);for(let d=0;d<69;d++){let y=12+Math.sin(d*.21+s)*Math.sin(d*.48)*62;b(["#85edff","#ffa1c3","#c7ff86"][s],292+d*4,95-Math.abs(y),2,Math.abs(y)*2)}g("0"+(s+1)+"   /   219",56,26,"#f5fdab",141),g(v,137,78,"#fff",141)});for(let[s,v]of["서울  219   ·   MILLENNIUM","온  기     O N G I","LAST   TRAIN   PRESS","심야 정비소     /    0 2","↑   지상 광장     PLAZA","밀레니엄광장     B1    ↓"].entries())c("shop"+s,484,578+74*s,538,72,(h,x)=>{b(s===4?"#136862":s===5?"#212451":"#2a2431",0,0,h,x),g(v,50,39,s<4?"#ffe8ba":"#f6fff2",h/2,h-40)})});function m(o,c,b,g,w,s,v,h=!1){let[x,d,y,A]=n[o],{pts:a,uv:z}=i[+(b<0)];for(let I of h?[1,-1]:[1])for(let j of[0,1,2,0,2,3]){let E=j===1||j===2,S=(E?.5:-.5)*I*w;a.push(c+Math.cos(v)*S,b+(j>=2?.5:-.5)*s,g-Math.sin(v)*S),z.push(E?y:x,j>=2?A:d)}}function r(){let o=new X({map:u});for(let[c,{pts:b,uv:g}]of i.entries()){let w=new W;w.setAttribute("position",new Y(b,3)),w.setAttribute("uv",new Y(g,2));let s=new _(w,o);c&&s.layers.set(2),s.name="광장 · 심야선 전광판",t.add(s)}}return{put:m,finish:r}}var Ct=6845568,Yt=2633796,a0=11305564;function n0({item:t,bright:e,glow:n,chunk:i,tree:u,canvasTexture:m}){let r=i(191,2433).group,{put:o,finish:c}=s0(r,m);$o(r);let b=new pe,g=new co({transparent:!0,opacity:.28,depthWrite:!1,shininess:81,specular:10546175});function w(a,z,I,j,E,S,P){t(a,z,I,j,E,S,9822702,P,b,g)}function s(a,z,I){let j=(E,S,P)=>[a+Math.cos(I)*E+Math.sin(I)*P,S,z-Math.sin(I)*E+Math.cos(I)*P];return{prop:(E,S,P,C,l,f,p)=>t(...j(E,S,P),C,l,f,p,I),light:(E,S,P,C,l,f,p)=>e(...j(E,S,P),C,l,f,p,I),sign:(E,S,P,C,l,f,p=1)=>o(E,...j(S,P,C),l,f,I+(p<0?Math.PI:0))}}for(let{i:a,point:z,len:I,yaw:j,a:E}of xo){let{prop:S,light:P,sign:C}=s(...E,j),l=I/2,f=a===1||a===14;if(S(l,-Kt/2-.08,f?-1.46:-.02,I+.08,Kt+.16,.21,6314341),f){S(l,-4.86,-.7,I,.17,1.88,9201757),S(l,-.775,-.59,I,1.44,1.8,4011327);for(let F of[.06,I-.06])S(F,-2.64,-.67,.28,4.36,1.82,4470331);let[R,B]=z(l,.138);w(R,-3.048,B,I,2.931,.027,j)}S(l,.059,0,I+.06,.19,.352,9935786),S(l,1.173,0,I+.08,.078,.104,Ct),P(l,1.119,.008,I,.026,.044,15588550);let[p,T]=z(l);w(p,.62,T,I,1.03,.026,j);let M=Math.ceil(I/1.68),k=I/M;for(let R=0;R<M;R++){let B=k*R;S(B,.617,0,.057,1.17,.082,Ct),a!==9&&a!==12&&S(B,-2.3,.096,.036,4.62,.044,3880515),S(B+.088,.238,0,.108,.099,.095,Ct),S(B+.088,.99,0,.108,.099,.095,Ct)}if([0,1,14].includes(a)){S(l,-.364,.46,I,.69,1.07,4405575),S(l,-.65,1,I,.24,.154,a0),P(l,-.746,.839,I,.053,.18,16768949),P(l,-1.43,.216,I,.048,.13,16764553),S(l,-4.633,.162,I,.32,.21,2697272);for(let B=0;B<M;B++){let F=(B+.5)*k,L=B%7===0||B%7===1;if(P(F,-2.954,f?-1.31:.128,k-.016,2.99,.039,L?3160401:B<9?9396306:B<18?4216934:7816773),P(F,-1.74,.132,k-.185,.063,.07,16768418),f&&!L)if(Math.sin(B*257+a)>.2){for(let G=0;G<3;G++){let q=F+k*(G-1)*.28,H=-2.19-.25*Math.sin(q*7);S(q,(H-1.51)/2,-.71,.021,-1.51-H,.021,Yt),P(q,H,-.71,.211,.173,.161,16764555)}S(F,-4.24,-.76,k,1.09,.57,6309695),S(F,-3.68,-.75,k,.078,.65,9992550),P(F,-3.76,-.45,k,.03,.032,16761208)}else for(let G=0;G<4;G++){let q=-4.36+G*.54;S(F,q,-1.079,k-.085,.063,.386,7948335),P(F,q+.088,-.96,k-.17,.123,.089,G%2?12021317:11175776);for(let H=0;H<3;H++){let pt=.31+.12*Math.sin(121*B+G*7+H);S(F+.47*(H-1),q+pt*.5,-.845,.181,pt,.124,(B+G+H)%2?9647427:6312517)}}S(F-k*.5,-3.033,.181,.083,3.444,.137,a0),L&&S(F+(B%7===0?.38:-.38)*k,-3.64,.211,.048,.656,.087,14602935),B%7===0&&S(F+1.5*k,-2.76,.213,.404,4,.44,9731440),B%2===0&&P(F,-.733,.404,.25,.044,.219,16765100)}if(a===0){S(l,-2.382,.593,7.57,4.62,.316,Yt),C("radio2",l,-2.413,.757,7.2,4.4);for(let B of[-1,1])P(l+B*3.683,-2.393,.76,.042,4.39,.029,8191989)}let R=a===0?0:3;for(let B=0;B<R;B++)C("shop"+(a===0?0:1+(B+a)%3),I*(B+.5)/R,-1.068,.235,a===0?6.48:4.93,.631)}else{for(let R=0;R<6;R++)S(l,-.69-R*.708,.087,I,.022,.03,4471362);a!==9&&a!==12&&(P(l,-.456,.092,I,.052,.048,16768413),P(l,-4.506,.104,I,.05,.05,11397887))}}let v=new oo(.5,0);for(let[a,z,I]of yo){let{prop:j,light:E}=s(a,z,I);j(0,-4.512,0,4.46,.524,1.31,4999245),j(0,-4.239,0,4.48,.085,1.39,9402738);for(let S of[-1,1]){E(0,-4.423,.62*S,4.43,.078,.17,16367223);for(let P=0;P<5;P++)j(0,-4.312,S*(.431+P*.096),4.784,.078,.081,P%2?9921619:11432017);for(let P of[-1,1])j(2.26*P,-4.54,S*.718,.143,.52,.327,4604746)}for(let S=0;S<16;S++){let P=S*.265-1.91,C=.213*Math.cos(13*S+a),l=.47+.23*Math.sin(S*7);t(a+P,-4.08+l*.11,z+C-.068*P,.658,l,.62,S%3?5532758:9740382,S*.57,v)}}let h=new le(.5,.5,1,14);for(let[a,z]of vo)t(a,.438,z,.17,.876,.17,Ct,0,h),t(a,.77,z,.172,.106,.172,16434766,0,h);for(let a of[.057,.943]){let z=[0,...me.flatMap(I=>[I,I+At*10])];for(let I=1;I<z.length;I++){let j=z[I-1],E=z[I],S=qt(E)-qt(j),[P,C]=Pt(j,a),[l,f]=Pt(E,a),p=Math.hypot(l-P,f-C);for(let M of[.95,.46])t((P+l)/2,qt(j)+S/2+M,(C+f)/2,.065,.062,Math.hypot(p,S)+.04,M>.5?14929057:Ct,Math.atan2(l-P,f-C),void 0,void 0,-Math.atan2(S,p));let T=Math.ceil(p/1.47);for(let M=0;M<T;M++){let k=j+(E-j)*M/T,[R,B]=Pt(k,a);t(R,qt(k)+.384,B,.064,1.16,.064,Ct),e(R,qt(k)+.315,B,.068,.17,.068,16768939)}}}let[x,d]=Pt(-.91,.027),y=s(x,d,Math.PI-mo);y.prop(0,1.75,0,.13,3.5,.134,Yt),y.prop(2.12,3.22,0,4.42,.73,.159,Yt),y.sign("shop5",2.12,3.221,-.088,4.33,.61,-1),y.sign("shop4",2.12,3.221,.088,4.33,.61);let A=s(...go);A.prop(0,14.125,0,12.82,28.25,1.73,Yt);for(let a of[-1,1])A.sign("night",0,14.96,a*.872,12.3,26,a),A.light(0,1.26,a*.874,12.3,.064,.056,16766887);for(let a=0;a<Ee.length;a++){let z=s(...Ee[a]);z.prop(0,1.872,0,7.41,3.744,.704,Yt);for(let I of[-1,1])z.sign("radio"+a,0,2.033,I*.369,7,3,I),z.light(0,.184,I*.361,7.13,.071,.055,16764038)}for(let[a,z]of wo)t(a,.162,z,1.56,.33,1.56,7565436,.075),t(a,.339,z,1.32,.044,1.32,3619143,.075),u(a,z,.8,!1);o0(r,t,h,n),c()}var{sin:Et,cos:zt,PI:se}=Math,ht=(...t)=>new Vt(...t);function r0(){let t=19453;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function _0(t,e,n){let i=r0();t.clearRect(0,0,e,n),t.lineCap="round";let u=(r,o,c,b)=>{t.save(),t.translate(r,o),t.rotate(c);let g=b*(.208+.182*i());t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-g,-.25*b,-g,-.58*b,0,-b),t.bezierCurveTo(g*.74,-.56*b,g,-.25*b,0,0);let w=64+Math.floor(i()*31);t.fillStyle="hsl(69 26% "+w+"%)",t.fill(),t.strokeStyle="rgba(248,251,195,.57)",t.lineWidth=.93,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-b*.784),t.stroke(),t.restore()},m=(r,o,c,b,g)=>{let w=r+Et(c)*b,s=o-zt(c)*b;if(t.beginPath(),t.moveTo(r,o),t.lineTo(w,s),t.strokeStyle=g>2?"#967b55":"#b0ab76",t.lineWidth=g*.84,t.stroke(),g<3)for(let v=0;v<7;v++){let h=i();u(r+(w-r)*h,o+(s-o)*h,c+(v%2?1:-1)*(.25+i()*1.5),20+26*i())}if(g>0)for(let v of[-1,1])m(w,s,c+v*(.22+i()*.727),b*(.62+.143*i()),g-1);else u(w,s,c,b+22)};for(let r=-2;r<=2;r++)m(e*.5,n*.94,r*.408,101+42*i(),3)}function V0(){let t=r0(),e=[],n=[],i=[],u=[],m=[],r=[],o=[],c=[],b=[],g=new et;function w(j,E,S,P,C=6){let l=E.clone().sub(j).normalize(),f=l.clone().cross(ht(.35,.003,.83)).normalize(),p=l.clone().cross(f),T=e.length/3;for(let M=0;M<C;M++){let k=M*2*se/C,R=f.clone().multiplyScalar(zt(k)).addScaledVector(p,Et(k)),B=t()*.34+.64;g.setRGB(B,B*.877,B*.8);for(let[U,D]of[[j,S],[E,P]]){let G=U.clone().addScaledVector(R,D);e.push(G.x,G.y,G.z),n.push(g.r,g.g,g.b)}let F=T+M*2,L=T+(M+1)%C*2;i.push(F,L,L+1,F,L+1,F+1),C>=5&&c.push(F,L,L+1,F,L+1,F+1)}}function s(j,E,S,P){let C=t()*se*2,l=ht(zt(C),-.21+t()*.43,Et(C)).normalize(),f=E.clone().add(ht(t()-.5,.26+t()*.85,t()-.5)).normalize(),p=f.addScaledVector(l,-l.dot(f)).normalize(),T=u.length/3;for(let[M,k]of[[0,0],[1,0],[1,1],[0,1]]){let R=j.clone().addScaledVector(p,S*(k-.186)).addScaledVector(l,(M-.5)*S*1.22);u.push(R.x,R.y,R.z);let B=(.49+.077*j.y)*(.51+.67*k)*P;r.push(B,B,B),m.push(M,k)}o.push(T,T+1,T+2,T,T+2,T+3),T/4%2===1&&b.push(T,T+1,T+2,T,T+2,T+3)}let v=ht(0,0,0),h=ht(.025,.41,0),x=ht(-.077,2.42,.036),d=ht(.044,3.29,.17),y=ht(-.13,4.73,.041),A=ht(.16,6.4,.22);w(v,h,.26,.174,10),w(h,x,.177,.129,10),w(x,d,.141,.119,8),w(d,y,.118,.091,8),w(y,A,.082,.029);for(let j=0;j<14;j++){let E=j/14,S=j*2.4+t()*.28,P=E<.31?x.clone().lerp(d,E/.31):E<.72?d.clone().lerp(y,(E-.31)/.41):y.clone().lerp(A,(E-.72)/.28),C=1.46+.46*t()-.56*E,l=ht(zt(S),0,Et(S)),f=P.clone().addScaledVector(l,.39+.32*t());f.y+=.678+t()*.26;let p=P.clone().addScaledVector(l,C);p.y+=1.21+.77*t(),w(P,f,.081-.026*E,.05),w(f,p,.053,.025,5);for(let T=0;T<4;T++){let M=(T+1)/4,k=f.clone().lerp(p,M),R=S+(T%2?.82:-.87)+t()-.5,B=ht(zt(R),.24+.91*t(),Et(R)).normalize(),F=k.clone().addScaledVector(B,.43+.23*t());w(k,F,.023,.0085,4);for(let L=0;L<4;L++){let U=k.clone().lerp(F,.13+L*.29);s(U,B,1.08+.76*t(),.67+.39*t())}}}let a=(j,E,S,P)=>{let C=new W;return C.setAttribute("position",new Y(j,3)),C.setAttribute("color",new Y(E,3)),P&&C.setAttribute("uv",new Y(P,2)),C.setIndex(S),C.computeVertexNormals(),C.computeBoundingSphere(),C},z=a(e,n,i),I=a(u,r,o,m);for(let[j,E]of[[z,c],[I,b]]){let S=new W;for(let[P,C]of Object.entries(j.attributes))S.setAttribute(P,C);S.setIndex(E),S.boundingSphere=j.boundingSphere,j.userData.sparse=S}return{twigs:z,foliage:I}}function i0(t,e){let{twigs:n,foliage:i}=V0(),u=e(512,512,_0);u.anisotropy=2;let m=new Dt({vertexColors:!0}),r=new X({vertexColors:!0,map:u,side:lt,alphaTest:.269});r.onBeforeCompile=s=>{s.uniforms.gust=Q,s.uniforms.night=V,s.vertexShader=`uniform vec4 gust; uniform float night;
`+s.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float u=gust.x*1.55+instanceMatrix[3].z*.41+position.y*.457;
       transformed.x+=gust.x==0.?0.:uv.y*(.044+.054*gust.y)*sin(u);
       vColor.rgb*=mix(vec3(1.),vec3(.244,.358,.61),night);
    `),s.fragmentShader=s.fragmentShader.replace("#include <alphatest_fragment>",`
       float cutoff=mix(.28,.107,smoothstep(.013,.092,length(fwidth(vMapUv))));
       if(diffuseColor.a<cutoff)discard;
    `)};let o=new fe,c=new Dt({map:e(192,192,(s,v,h)=>{s.fillStyle="#27292c",s.fillRect(0,0,v,h);for(let x=0;x<4;x++){s.save(),s.translate(v/2,h/2),s.rotate(se*x/2),s.fillStyle="#85827d",s.fillRect(-96,-96,192,6),s.fillStyle="#35363a",s.fillRect(-90,-90,180,5);for(let d=-84;d<86;d+=12){let y=Math.min(58,88-Math.abs(d));s.fillStyle="#727672",s.fillRect(d-3,-85,7,y),s.fillStyle="#abadac",s.fillRect(d-3,-85,1,y)}s.restore()}s.strokeStyle="#82827f",s.lineWidth=4,s.beginPath(),s.arc(v/2,h/2,30,0,se*2),s.stroke()})}),b=[8232020,7247443,5866337,6522706,9281364,8823656,11054425,14331710],g=(s,v,h=1,x=!0)=>{let d=O(s*18.234+v*3.7565),y=O(4.321*v+s),A=d*6.28,a=h*(.86+.242*y),z=a*(.872+d*.252),I=x?.129:0;t(s,I,v,z,a,z,7561046,A,n,m),t(s,I,v,z,a,z,b[Math.floor(O(v*.767+s)*b.length)],A,i,r),x&&t(s,.173,v,1.586,1.586,1,15462126,0,o,c,-se/2)},w;return g.shrub=(s,v,h,x,d,y,A,a)=>{if(!w){let z=[],I=[],j=[],E=[];for(let S=0;S<16;S++){let P=S*2.4,C=Math.sqrt(S/16),l=.37*C,f=.773+.31*O(S+774);for(let T of[0,1])for(let M of[0,1]){let k=(M-.5)*(.58+.26*T);z.push(l*zt(P)*(.53+T)-k*Et(P),T*(1.15-C*.36+zt(7*S)*.075),l*Et(P)*(.53+T)+k*zt(P)),I.push(M,T);let R=f*(T?.99:.31);j.push(R,R,R*.825)}let p=4*S;E.push(p,p+1,p+2,p+2,p+1,p+3)}w=new W;for(let[S,P,C]of[["position",z,3],["color",j,3],["uv",I,2]])w.setAttribute(S,new Y(P,C));w.setIndex(E)}t(s,v,h,x,d,y,A,a,w,r)},g}var X0={G:["9788692908022070929454"],L:["090090"],A:["004990","2272"],S:["987929080625849391702001"],T:["0999","4940"],O:["207092977929070220"],W:["0920457099"],E:["99090090","0585"],R:["00096998866505","4590"]};function l0(t,e){let n="GLASS TOWER",i=(m,r)=>e(m[0],m[1],0,0,r,0,1,1,t),u=(m,r,o,c,b=17)=>{for(let g of[m,r,o,m,o,c])i(g,b)};for(let m=0;m<n.length;m++){let r=X0[n[m]];if(!r)continue;let o=(m-5)*-3.52+(m<5?-.63:.63),c=([b,g],w)=>[K(o-b,Oo(o-b,w)),t-5.49+g];for(let b of r){let g=[];for(let h=0;h<b.length;h+=2)g.push([(+b[h]-4.5)*.217,+b[h+1]*.408]);let w=g.slice(1).map(([h,x],d)=>{let y=h-g[d][0],A=x-g[d][1],a=Math.hypot(y,A);return[-A/a,y/a]}),s=b.slice(0,2)===b.slice(-2),v=g.map(([h,x],d)=>{let y=w[d-1]||(s?w.at(-1):w[0]),A=w[d]||(s?w[0]:w.at(-1)),a=.237/Math.max(.41,1+y[0]*A[0]+y[1]*A[1]);return[-1,1].map(z=>[h+z*(y[0]+A[0])*a,x+z*(y[1]+A[1])*a])});for(let h=1;h<v.length;h++){let x=[...v[h-1],v[h][1],v[h][0]],d=x.map(A=>c(A,.669)),y=x.map(A=>c(A,.31));u(...d,16);for(let A=0;A<4;A++){if(A===0&&(h>1||s)||A===2&&(h<v.length-1||s))continue;let a=(A+1)%4;u(y[A],d[A],d[a],y[a])}}}}}var Z0=[837196098,74056379,74056390,85032870,800177552,471384881,705120357,475633208];function c0(t,e=Z0){let n=new Float32Array(4*e.length),i=new Float32Array(e.length);for(let u of t){let m=e.indexOf(u.id);m<0||(n.set([u.left,u.top,u.right,u.bottom],4*m),i[m]=u.h)}return{walls:{value:n},heights:{value:i}}}var K0=`
 uniform vec4 walls[8];
 uniform float heights[8];
 vec3 reflectedStreet(vec3 d,vec3 p){
    float h=max(0.,d.y);
    float w=smoothstep(-.55,1.,-d.z);
    vec3 sky=mix(vec3(.95,.56,.65),vec3(1.,.64,.443),w);
    sky=mix(sky,vec3(.825,.41,.62),smoothstep(.01,.235,h));
    sky=mix(sky,vec3(.206,.358,.616),smoothstep(.062,.56,h));
    float flare=length(d-normalize(vec3(-.069,.129,-1.)));
    sky+=vec3(1.,.884,.503)*(.65*exp(-11.*flare)+.59*(1.-smoothstep(.042,.047,flare)));
    sky=mix(sky,twilight(d)+.055,night);
    float best=480.;
    float id=-1.;
    float run=0.;
    float lit=0.;
    float edge=0.;
    vec2 inverseDir=mix(vec2(-1.),vec2(1.),step(vec2(0.),d.xz))/max(abs(d.xz),vec2(.0001));
    for(int i=0;i<8;i++){
      vec2 a=(walls[i].xy-p.xz)*inverseDir;
      vec2 b=(walls[i].zw-p.xz)*inverseDir;
      vec2 l=min(a,b),r=max(a,b);
      float t=max(l.x,l.y);
      float y=p.y+t*d.y;
      if(t>0.&&t<best&&t<min(r.x,r.y)&&y>=0.&&y<heights[i]){
        best=t;
        id=float(i);
        vec2 q=p.xz+d.xz*t-walls[i].xy;
        run=l.x>l.y?q.y:q.x;
        lit=l.x>l.y?1.:.76;
        edge=heights[i]-y;
      }
    }
    if(id>=0.){
       vec2 room=vec2(run*.46+id*23.,(p.y+best*d.y)*.249);
       vec3 block=mix(vec3(.175,.176,.298),vec3(.309,.296,.381),H(vec2(id,8.)))*lit;
       float lines=step(.74,fract(room.y))+.51*step(.871,fract(room.x));
       float shine=step(.72,H(floor(room)*vec2(1.,2.)));
       block*=.864+.13*lines;
       block=mix(block,vec3(.081,.127,.196),night*.9);
       block+=vec3(.73,.49,.286)*shine*(.13+.34*night)*(1.-.62*lines);
       return mix(block,sky,.115+.34*smoothstep(110.,440.,best)+.18*(1.-smoothstep(0.,.8,edge)));
    }
    float horizon=.132*H(vec2(floor(atan(d.x,d.z+.0001)*23.),77.));
    float city=1.-smoothstep(horizon-.008,horizon+.007,d.y+p.y*.0025);
    return mix(sky,mix(vec3(.35,.281,.426),vec3(.093,.125,.216),night),city*.82);
 }
`,f0=K0+`
 // Project the exterior ray through the door into a shallow lobby.
 // Use a common room for all eleven leaves so the view survives seams.
 vec3 entrance(vec3 eye,vec2 n,vec2 t){
    float facing=max(.041,abs(dot(n,eye.xz)));
    vec2 shift=vec2(dot(t,eye.xz),eye.y)/facing;
    vec2 start=vec2(U.x-B.x*.5,P.y);
    float wall=10.85;
    float level=(shift.y>0.?4.16-start.y:start.y-.04)/max(.001,abs(shift.y));
    float side=(14.65-sign(shift.x)*start.x)/max(.001,abs(shift.x));
    float d=min(wall,min(level,side));
    vec2 point=start+shift*d;
    bool horizontal=d==level;
    vec2 uv=horizontal?vec2(point.x,d):vec2(d==side?d+14.65:point.x,point.y);
    vec3 gold=vec3(1.2,.875,.526);
    vec3 quartz=vec3(.646,.594,.511);
    vec3 black=vec3(.114,.104,.133);
    float grain=noise2(uv*vec2(1.23,12.7)+noise2(uv*4.));
    vec3 room=quartz*(.831+.158*grain);
    if(horizontal){
       vec2 grid=uv*vec2(.792,.88);
       vec2 tray=abs(fract(uv*vec2(.382,.427))-.5);
       float band=smoothstep(.411,.445,tray.x);
       float lamp=(1.-smoothstep(.045,.086,tray.x))*(1.-smoothstep(.32,.39,tray.y));
       if(shift.y>0.){
          room*=.764+.11*step(.06,tray.y);
          room+=gold*(.312*band+.77*lamp+.11*exp(-6.*tray.x));
       }else{
          room*=.656+.119*grain;
          room-=.069*max(stripe(grid.x,.008),stripe(grid.y,.008));
          room+=gold*(.06*band+.091*lamp+.17*exp(-4.*tray.x));
          room*=.65+.35*smoothstep(0.,3.5,d);
       }
    }else{
       float slat=stripe(uv.x*4.4,.072);
       room*=vec3(.863,.728,.575)-.112*slat;
       float hall=1.-smoothstep(.96,1.01,abs(fract(uv.x*.29)-.5)*3.43);
       if(uv.y<2.8){
          float recess=(1.-stripe(uv.x*.58,.007))*hall;
          room=mix(room,black+vec3(.165,.149,.116)*grain+.15*stripe(uv.x*.29+.213,.04),.93*recess);
       }
       room+=gold*(.23*exp(-3.*abs(uv.y-3.7))+.72*step(3.63,uv.y)*step(uv.y,3.72));
    }
    // A pair of stone columns and a low walnut reception desk.
    vec2 desk=start+shift*6.51;
    if(d>6.51&&abs(desk.x)<3.4&&desk.y<1.142){
       float slat=stripe(desk.x*7.16,.082);
       room=mix(vec3(.253,.175,.102),black,slat)+.086*grain;
       room+=gold*(.315*exp(-4.22*abs(1.1-desk.y))+.73*step(1.056,desk.y)+.462*step(desk.y,.171));
    }
    vec2 col=start+shift*3.75;
    float r=abs(abs(col.x)-5.53);
    if(d>3.75&&r<.557)room=quartz*(.594+.387*smoothstep(-.44,.55,abs(col.x)-5.53)-.1*stripe(col.y*.893,.016)+grain*.12);
    float pane=fract(U.x/1.388);
    float shade=abs(pane-.5)*2.;
    float frost=1.-smoothstep(.025,.036,abs(P.y-1.421));
    frost*=smoothstep(.026,.09,pane)*smoothstep(.026,.09,1.-pane);
    float dotMark=1.-smoothstep(.016,.021,length(vec2((fract(pane*13.)-.5)*.107,P.y-1.342)));
    vec2 mirror=reflect(eye.xz,n);
    vec3 reflected=reflectedStreet(vec3(mirror.x,eye.y,mirror.y),P);
    vec3 glass=room*vec3(.854,.91,.925)*(.95+.18*night)+vec3(.026,.058,.086);
    glass*=1.-.21*smoothstep(.869,1.,shade);
    glass=mix(glass,reflected*vec3(.738,.86,.967),.139+.497*pow(1.-facing,3.));
    glass+=.033*stripe(U.x/1.388-.023,.006);
    return mix(glass,vec3(.892,.835,.72),.67*max(frost,dotMark));
 }
 vec3 curtain(vec3 ray,vec2 normal,vec2 tangent,float kind,float angleSeed){
    bool flank=kind==12.;
    bool hall=kind==15.;
    float count=max(1.,floor(B.x/(flank?1.34:hall?1.85:1.483)+.5));
    vec2 q=vec2(U.x*count/max(.001,B.x),U.y/F.z);
    vec2 cell=floor(q);
    float tilt=(H(cell+angleSeed)-.5);
    float seed=H(cell+33.);
    float plane=H(vec2(cell.y,angleSeed));
    float wash=H(vec2(floor(cell.x*.211),cell.y)+angleSeed);
    float join=stripe(q.x,.023);
    float hand=stripe(q.y,.079);
    float rim=stripe(q.y-.077,.012);
    float under=stripe(q.y+.085,.012);
    float divider=stripe(q.y-.669,.011);
    float shine=pow(max(0.,dot(normal,vec2(.854,.52))),4.);
    float scuff=noise2(P.xz*.74+P.y*.35);
    float grazing=pow(1.-min(1.,abs(dot(ray.xz,normal))),2.);
    vec3 plate=mix(vec3(.805,.838,.859),vec3(.247,.337,.439),night);
    plate*=.85+.16*shine+.08*scuff;
    plate+=vec3(.157,.073,.034)*(1.-night)*pow(max(0.,dot(normal,vec2(.436,.9))),18.);
    if(kind==13.){
       float line=stripe(q.y*4.,.021);
       return plate*(1.-.265*max(line,join)+tilt*.068)+vec3(.09,.127,.14)*stripe(q.y,.025);
    }
    if(kind==14.)return plate*vec3(.31,.34,.39)*(1.-.43*join);
    vec2 bounce=reflect(ray.xz,normalize(normal+.006*tilt*tangent));
    vec3 mirror=reflectedStreet(normalize(vec3(bounce.x,ray.y+.004*tilt,bounce.y)),P);
    vec3 pane=mix(vec3(.048,.291,.388),vec3(.013,.063,.121),night);
    pane+=mirror*vec3(.489,.56,.664)*(.86+.37*grazing);
    pane*=.86+.12*seed+.041*plane+.041*scuff;
    vec2 room=q+vec2(dot(tangent,ray.xz)*.977,ray.y*.521);
    float lamps=step(.762,fract(room.y))*step(.44,fract(room.x));
    float drape=step(.811,seed)*step(.207,fract(q.y));
    float slats=stripe(q.y*21.,.151);
    float lit=smoothstep(.697,.803,.47*wash+.221*plane+.315*seed+.137*night);
    vec3 light=mix(vec3(1.,.642,.347),vec3(.641,.895,1.),smoothstep(.41,.724,plane));
    pane+=light*lit*(.162+.242*lamps+.374*night);
    pane*=1.-.206*drape*(1.+slats);
    pane+=.023*tilt;
    if(flank){
       float slot=1.-smoothstep(.061,.091,abs(fract(q.y)-.77));
       vec3 cap=mix(plate*.87,pane,.28+.23*seed);
       cap*=1.-.16*join-.218*divider;
       pane=mix(cap,pane*.68,slot);
       return pane+.042*rim;
    }
    if(hall){
       float fin=stripe(q.x*.5,.051);
       float lattice=stripe(q.y*2.,.014);
       float glow=step(.843,fract(room.y));
       pane=mix(pane,vec3(.977,.654,.308)*(.64+.25*glow+.21*seed),.385+.285*night);
       return mix(pane,plate*.55,max(max(join,fin),lattice));
    }
    pane*=1.-.124*join-.122*divider-.197*under;
    pane+=join*vec3(.072,.104,.114);
    return mix(pane,plate*(.91+.19*rim),hand)+rim*.056;
 }
`;var ze=new Map([[74056379,"Trade"],[74056387,"Atrium"],[74056390,"Intercontinental"],[837196099,"Library"],[837196098,"Parnas"],[85032873,"Glass"],[840263996,"Steel east"],[466291216,"Steel west"],[1078788202,"Dongbu"],[1078788207,"Seolleung"],[804791463,"Seolleung north"],[1431190867,"Seolleung west"],[836753661,"East"],[836753662,"West"],[562011101,"GS"],[117823787,"GFC"]]),vt=(t,e,n,i,u=0)=>{let m=Math.cos(u),r=Math.sin(u);return[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([o,c])=>[t+(n*m*o+i*r*c)/2,e+(i*m*c-n*r*o)/2])},ke=t=>St.parts.find(e=>e[0]===t)[2];function h0(t){let{p:e,h:n,x:i,z:u}=t,m=[],r=(b,g,w,s,v=3.91,h=0)=>m.push({p:b,low:g,high:w,kind:s,floor:v,narrow:h}),o=(b,g=3)=>r(vt(i,u,t.w*b,t.d*b),n,n+g,8,2.4),c=(b=7)=>r(e,0,b,7,b/2);switch(t.id){case 74056379:for(let[g,w,s]of St.parts){if(g!==380067752&&g!==380067758&&(g<637098865||g>637098877)&&g!==637322920)continue;let v=Number(w.height),h=g>=637098871&&g!==637098873&&g!==637098874;r(s,Number(w.min_height||0),v,h?8:0,228/54)}break;case 74056387:c(9.3);let b=[e[0],e[1],[229,2450.27],[225.44,2449.66],[223.14,2446.45],[222.88,2443.68],...e.slice(3)];r(b,9.3,32.6,8),r(vt(250.3,2437,58.2,21.9,-.066),32.6,34.5,6);break;case 74056390:c(8),r(e,8,20,10),r(ke(924182862),20,n,4,(n-20)/29),r(vt(166.2,2334,18,57,-.063),n,n+3.3,6);break;case 837196099:c(9),r(e,9,17.2,4),r(vt(i,u,42,51,-.068),17.2,21.1,7);break;case 837196098:c(11),r(ke(927603580),11,180,1,4.61),r(ke(927603581),5,80,7,4),r(ke(927603580),180,183.48,6);break;case 85032873:return Yo(t);case 840263996:case 466291216:return Bo(t);case 1078788202:c(9),r(e,9,n-17,3,4),r(e,n-17,n-2,3,4,.23),r(vt(i,u,32,55),n-2,n,6);break;case 1078788207:case 804791463:case 1431190867:c(7),r(e,7,n,t.id===804791463?5:4,3.48),o(.36);break;case 836753661:case 836753662:{let g=t.id===836753661?[e[0],e[1],e[3],e[4],e[0]]:[e[0],e[1],e[4],e[7],e[0]],w=[];for(let s=0;s<4;s++){let[v,h]=g[s],x=g[s+1][0]-v,d=g[s+1][1]-h;for(let y=0;y<3;y++)for(let A of[0,1]){let a=(y+A)/3,z=(.14+y*.36)/Math.hypot(x,d);w.push([v+a*x-z*d,h+a*d+z*x])}}w.push(w[0]),r(e,0,13.5,19,4.5),r(w,13.5,n-6.5,5,(n-20)/(t.levels-3)),r(w,n-6.5,n-1.95,6,4.55),r(vt(i,u,45,43,-.019),n-1.95,n,8,1.95);break}case 562011101:{c(10),r(e,10,23,8);let g=vt(130,154,62,33,-.024);r(g,23,92,8,4.11),r(g,92,95,6),r(g,95,157,3,4.1,.42),r(vt(130,154,35.96,19,-.024),157,n,6),r(vt(114,104,30,66,-.024),23,85,4,4.12);break}case 117823787:c(13),r(e,13,195,1,4.36),r(e,195,n,6),r(vt(i+4,u,37,48,-.011),n,n+2,8);break}return m}function p0(t,e,n=0){let i=St.facades[t],u=parseInt(i?.start_date)||n||NaN,m=i?.["building:material"]==="glass";if(!Number.isFinite(u)&&!m)return e;let r=m?.21:u<=1992?.84:u<=2008?.58:.25;return(Math.floor(e*38)+r+.156*(e-.5))/38}function J0(t,e){return new ot({side:lt,uniforms:{night:V,weather:Q,feeder:ge,restored:t,letterLights:be,...c0(e)},vertexShader:`
   attribute vec4 layoutInfo;
   attribute vec2 extent;
   varying vec4 F;
   varying vec3 P;
   varying vec2 U,B;
   void main(){
      F=layoutInfo;P=position;U=uv;B=extent;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }
 `,fragmentShader:It+wt+`
   uniform vec4 weather;
   uniform vec3 feeder;
   uniform vec3 letterLights;
   uniform float restored;
   varying vec4 F;
   varying vec3 P;
   varying vec2 U,B;
   float stripe(float x,float r){
     float w=clamp(fwidth(x)*.68,.001,.44);
     float q=abs(fract(x+.5)-.5);
     return (1.-smoothstep(r-w,r+w,q))*min(1.,r*1.82/w);
   }
   `+f0+`
   // A custom night train of light threads the two faces of the curved
   // billboard. U.x is continuous arc length around the corner in metres.
   vec3 pulse(vec2 uv){
     float t=weather.x*.48;
     vec2 p=uv/vec2(80.9,20.1);
     vec3 col=vec3(.024,.055,.193);
     p.y+=.033*sin(t+13.*p.x);
     for(int i=0;i<7;i++){
       float k=float(i);
       float lane=.489+.277*sin(p.x*7.6+k*.33+t*.73)+.123*cos(p.x*13.1-k*.217-t*1.104)+.023*(k-3.);
       float d=abs(p.y-lane);
       float travel=fract(.107*k+.24*t-.87*p.x);
       vec3 tint=mix(vec3(.045,.82,1.13),vec3(1.18,.164,.52),smoothstep(1.,5.8,k));
       col+=tint*(.147*exp(-10.*d)+.811*exp(-101.*d))*(.47+.72*exp(-6.5*travel));
       col+=vec3(1.44,1.31,1.22)*exp(-31.*d-171.*travel);
     }
     if(letterLights.x>.5){
       // Each recovered fragment adds one light on the real corner display.
       float count=letterLights.x-1.;
       vec2 bit=vec2(10.*p.x,p.y);
       float index=floor(bit.x);
       float side=letterLights.y<0.?-1.:1.;
       float flight=letterLights.z;
       vec2 d=vec2((fract(bit.x)-.5)*.46,p.y-.54-.16*sin(.79*index+t*1.7+flight));
       d.x*=side;
       float wedge=max(max(-.16-d.x,d.x-.188),abs(d.y)-(.188-d.x)*.341);
       float creased=max(wedge,.005-abs(d.y));
       float plane=(1.-smoothstep(-.004,.004,creased))*step(index+.5,count);
       vec3 paper=mix(vec3(.34,.71,.98),vec3(1.,.91,.55),step(.0,side));
       float trail=exp(-83.*abs(d.y))*(1.-smoothstep(-.16,.14,d.x))*.22;
       col=col*.52+plane*paper*(.85+.31*step(.0,d.y))+trail*paper;
       col+=vec3(.33,.73,.97)*(1.-smoothstep(.006,.014,abs(p.y-.091)))*step(bit.x,count)*step(.09,fract(bit.x));
     }
     col+=.063*noise2(uv*1.13+vec2(-.85*t,0.));
     return col*(1.-.123*stripe(uv.y*5.8,.107));
   }
   void main(){
     float kind=floor(F.x+.5);
     bool roof=kind<-.5;
     vec3 ray=normalize(P-cameraPosition);
     float dist=distance(cameraPosition,P);
     float side=F.y,seed=F.w;
     vec2 tangent=vec2(cos(side),sin(side));
     vec2 normal=vec2(-tangent.y,tangent.x);
     vec2 reflectRay=reflect(ray.xz,normal);
     float grazing=pow(1.-min(1.,abs(dot(normal,ray.xz))),2.);
     float level=P.y;
     bool granite=kind==4.||kind==10.;
     bool silver=kind==5.;
     bool crown=kind==6.||kind==22.;
     bool lobby=kind==7.||kind==19.||kind==21.||kind==24.;
     bool trade=kind==0.;
     bool steel=kind==2.||kind>=20.;
     bool deep=kind==8.;
     float pitch=granite?2.45:(trade?1.25:(lobby?2.31:(silver?1.94:1.618)));
     float bays=max(1.,floor(B.x/pitch+.5));
     vec2 grid=vec2(U.x*bays/max(.01,B.x),level/F.z);
     vec2 cell=floor(grid);
     float floorline=stripe(grid.y,granite?.178:(steel?.074:.043));
     float jamb=stripe(grid.x,granite?.122:(silver?.071:.033));
     float seam=stripe(grid.x/4.,silver?.03:.011);
     float ribbon=stripe(grid.y-.245,.014);
     float edge=min(U.x,B.x-U.x);
     float room=H(cell+seed*37.);
     float floorSeed=H(vec2(cell.y,seed*32.));
     float row=H(vec2(floor(cell.x*.153),cell.y)+seed*17.);
     vec3 tint=vec3(.176,.37,.477);
     if(trade)tint=vec3(.239,.394,.558);
     if(steel)tint=vec3(.145,.417,.401);
     if(kind==3.)tint=vec3(.127,.324,.453);
     if(silver)tint=vec3(.236,.353,.446);
     if(granite)tint=vec3(.253,.249,.296);
     if(deep)tint=vec3(.109,.173,.237);
     if(lobby)tint=vec3(.169,.321,.381);
     vec2 panorama=vec2(atan(reflectRay.y,reflectRay.x+.00001),ray.y);
     float shear=panorama.x+.0014*(room-.5);
     float skyline=floor(shear*12.);
     float elevation=H(vec2(skyline,16.))*.39;
     float sky=smoothstep(elevation-.013,elevation+.027,ray.y+level*.00152);
     float glint=pow(max(0.,dot(normalize(vec3(reflectRay.x,ray.y,reflectRay.y)),normalize(vec3(-.15,.13,-1.)))),23.);
     vec3 sunset=vec3(.982,.62,.456)*glint;
     float haze=1.-smoothstep(.02,.61,abs(ray.y));
     vec3 mirrored=mix(vec3(.122,.142,.205),mix(vec3(.594,.57,.719),vec3(.21,.405,.69),smoothstep(.0,.7,ray.y)),sky);
     mirrored+=sunset+.116*haze*vec3(1.,.54,.316);
     float ripple=noise2(vec2(37.*shear,ray.y*5.));
     float panel=.837+.167*room+.129*floorSeed+.13*ripple;
     vec3 glass=(tint*.71+mirrored*(.43+.36*grazing))*panel;
     glass*=mix(vec3(1.),vec3(.256,.346,.498),night);
     if(steel)glass+=vec3(.012,.054,.027);
     float lit=step(.775-.196*night,.55*row+.31*floorSeed+.236*room);
     vec3 light=mix(vec3(.953,.671,.387),vec3(.671,.821,.986),smoothstep(.45,.665,floorSeed));
     vec2 behind=grid+vec2(dot(tangent,ray.xz)*.73,ray.y*.354);
     float fixtures=step(.795,fract(behind.y))*step(.216,fract(behind.x));
     float swing=step(.62,room)*stripe(grid.y*15.,.067);
     float screen=step(.31,fract(grid.y))*step(.884,room);
     vec3 pane=glass*(1.-.27*swing-.24*screen-.258*step(fract(grid.y),.21));
     pane+=light*lit*(.28+.31*night+.334*fixtures)*(1.-.45*swing);
     if(lobby){
        float beam=step(.916,fract(behind.x*.73))+.18*step(fract(behind.y),.252);
        pane=mix(pane,light*(.351+.254*row+.29*fixtures),.63)*(1.-.57*beam);
     }
     vec3 rail=mix(vec3(.603,.656,.669),vec3(.152,.254,.32),night);
     if(granite)rail=mix(vec3(.659,.56,.512),vec3(.36,.315,.339),night);
     if(silver)rail=mix(vec3(.771,.806,.807),vec3(.319,.41,.519),night);
     if(steel)rail*=.581;
     vec3 col=mix(pane,rail*(.715+.24*sunset),floorline*(granite?1.:.73));
     col=mix(col,rail,max(jamb,seam)*(silver||granite?.959:.73));
     col+=ribbon*(trade?.086:.042);
     if(kind==1.){
       float fold=abs(fract(U.x/39.+.0027*level)-.5);
       col*=.895+.171*smoothstep(.22,.233,fold);
     }
     if(crown)col=mix(glass,vec3(.984,.645,.327),.216+.318*night)+stripe(grid.x,.068)*.254;
     if(edge<.45)col=mix(col,rail,.53);
     if(roof)col=vec3(.242,.263,.328)*(.87+.129*noise2(P.xz*.28));
     if(kind==9.)col=pulse(U);
     if(kind>=11.&&kind<=15.)col=curtain(ray,normal,tangent,kind,seed);
     if(kind==-2.)col=vec3(.197,.23,.278);
     if(kind==18.)col=entrance(ray,normal,tangent);
     if(kind==16.)col=mix(vec3(.017,.112,.132),vec3(.348,.938,.958),night);
     if(kind==17.)col=vec3(.058,.185,.192);
     float cut=feeder.x*smoothstep(1880.,2020.,P.z);
     float feed=mix(feeder.z,feeder.y,step(80.,P.x));
     float on=max(smoothstep(1430.,1650.,P.z),1.-smoothstep(restored-30.,restored+32.,abs(P.z-1240.)));
     float power=mix(on,feed,cut);
     col*=mix(vec3(.62,.67,.744),vec3(1.),power);
     if(kind==9.)col*=.08+.92*power;
     float fog=1.-exp(-dist*dist*.0000043);
     vec3 skyColor=mix(vec3(.92,.569,.549),vec3(.516,.365,.6),smoothstep(.03,.52,ray.y));
     col=mix(col,mix(skyColor,twilight(ray),night),fog);
 `+ft})}function d0(t,e,n,i){let u=J0(n,t),m=new Map,{item:r,bright:o,glow:c}=i;for(let b of t){if(!ze.has(b.id))continue;let g=i.steel&&(b.id===466291216||b.id===840263996)?i.steel:e(b.x,b.z).large;m.has(g)||m.set(g,[]);let w=m.get(g),s=O(b.id),v=(x,d,y,A,a,z,I,j,E)=>{w.push(x[0],d,x[1],y,A,a,z,I,s,j,E)},h=(x,d,y,A,a,z,I,j,E=0,S=1)=>{let P=d[0]-x[0],C=d[1]-x[1],l=Math.hypot(P,C);if(l<.01)return;let f=Math.atan2(C,P),p=(T,M,k)=>v(T,M,E+k*S,M-a,I,f,j,l,z);p(x,a,0),p(d,a,l),p(A,z,l),p(x,a,0),p(A,z,l),p(y,z,0)};for(let x of h0(b)){let{p:d,low:y,high:A,kind:a,floor:z,narrow:I}=x,j=d.slice(1).reduce((C,l)=>C+l[0],0)/(d.length-1),E=d.slice(1).reduce((C,l)=>C+l[1],0)/(d.length-1),S=I?d.map(([C,l])=>[C+I*(j-C),l+I*(E-l)]):d;for(let C=1;C<d.length;C++){let l=d[C-1],f=d[C],p=f[0]-l[0],T=f[1]-l[1],M=Math.hypot(p,T),k=x.runs&&Wo(x,C);if(k){let L=(U,D,G,q)=>v(U,D,G,D-y,k.kind,q,z,k.length,A);L(l,y,k.u,k.a),L(f,y,k.v,k.b),L(f,A,k.v,k.b),L(l,y,k.u,k.a),L(f,A,k.v,k.b),L(l,A,k.u,k.a);continue}let R=x.runs&&a===11?M>10?8:14:a;if(h(l,f,S[C-1],S[C],y,A,a===21&&C===4?23:R,z),M<6)continue;let B=Math.atan2(-T,p),F=L=>[l[0]+p*L,l[1]+T*L];if(!(a===15&&C===20)){if((a===7||a===15)&&y===0){let L=Math.ceil(M/7);for(let G=0;G<L;G++){let[q,H]=F((G+.5)/L);r(q,A*.5,H,.49,A,.81,7502219,B),r(q,.24,H,.71,.48,1.03,3883090,B)}let[U,D]=F(.5);r(U,A-.165,D,M,.32,1.2,9214890,B),o(U,A-.369,D,M,.082,1.25,16767638,B),M>26&&(r(U,4.82,D,Math.min(24,M*.56),.406,5.51,4215137,B),r(U,4.634,D,Math.min(24,M*.56),.074,5.52,10533820,B))}if((a===5||a===1||a===2)&&A-y>36){let L=Math.round(M/(a===5?1.88:10.8));for(let U=0;U<L;U++){let[D,G]=F(U/L);r(D,(y+A)*.5,G,a===2?.22:a===5?.125:.31,A-y,a===5?.89:.53,a===2?2706768:a===5?11910854:8035503,B)}if(a===5){let[U,D]=F(.5);for(let G of[y+z*9,y+z*22,A-.8])r(U,G,D,M,.796,.51,9016995,B)}}}}let P=ce.triangulateShape(S.slice(0,-1).map(C=>new it(...C)),[]);for(let C of P){if(!x.runs||a===13)for(let l of C)v(S[l],A,0,0,-1,0,1,1,A);if(x.runs)for(let l of C)v(S[l],y,0,0,-2,0,1,1,y)}if(a===6||A>=110&&b.id===74056379)for(let[C,l]of S.slice(0,-1))o(C,A+.31,l,.24,.64,.24,16728894),c(C,A+.43,l,2.47,2.47,16727078)}if(b.id===85032873){l0(b.h,v);let x=K(-7.633,11.518),d=K(7.633,11.518);h(x,d,x,d,.07,3.58,18,3.51)}if(b.id===74056387){let x=[[221.36,2429.1],[222.45,2446.58]];for(let a=1;a<=14;a++){let z=Math.PI-1.57*a/14;x.push([227.57+5.12*Math.cos(z),2446.58+5.12*Math.sin(z)])}x.push([281.39,2448.02]);let d=x.slice(1).map((a,z)=>Math.hypot(a[0]-x[z][0],a[1]-x[z][1])),y=80.9/d.reduce((a,z)=>a+z,0),A=0;for(let a=0;a<d.length;a++){let z=x[a],I=x[a+1];h(z,I,z,I,11.79,31.89,9,3,A,y),A+=d[a]*y;for(let j of[11.56,32.12])r((z[0]+I[0])/2,j,(z[1]+I[1])/2,d[a]+.035,.416,.551,1908785,Math.atan2(z[1]-I[1],I[0]-z[0]))}for(let a=0;a<14;a++)r(225+a*4.07,6.33,2450.97-a*.268,.246,9.78,1.63,3685965,-.06);for(let a=0;a<5;a++){let z=221.7-a*1.44;r(z,7.85,2440,1.38,.23,19.53,4411756,-.067),o(z-.23,7.692,2440,.126,.048,19.12,11461879,-.067)}for(let a=0;a<12;a++){let z=227+a*4.32,I=2451.2-a*.301;r(z,5.63,I,4.25,.417,4.67,3294036,.071),o(z,5.399,I+1.23,3.76,.035,.11,16773076,.071)}}if(b.id===837196098){for(let x=0;x<11;x++){let d=2392+x*1.87,y=182.02-.051*(2410-d);r(y,7.207,d,7.13,.169,1.825,3952986,.026),o(y,7.1,d,7.12,.041,.047,16777215,.026)}for(let x=0;x<8;x++){let d=186+x*5.8,y=2414.91-.082*(d-185);r(d,7.016,y,5.84,.26,6.5,4937067,.081),o(d,6.844,y+2.82,5.57,.044,.12,15982522,.081)}}if(b.h>141){let x=b.id===74056379?307:b.id===562011101?130:b.x,d=b.id===74056379?2385:b.id===562011101?154:b.z;r(x,b.h+4,d,.39,9.4,.39,4475220),o(x,b.h+8.84,d,.46,.43,.46,16728644),c(x,b.h+8.84,d,4.1,4.1,16728616)}}for(let[b,g]of m){let w=new W,s=new ie(new Float32Array(g),11);for(let[h,x,d]of[["position",3,0],["uv",2,3],["layoutInfo",4,5],["extent",2,9]])w.setAttribute(h,new Ut(s,x,d));let v=new _(w,u);v.name="Teheran • landmark glazing",b.add(v)}}function u0(t,e,n){let i=t(2048,2048,()=>{}),u=i.image.getContext("2d"),m=new X({map:i}),r=new WeakMap,o=!1,c=0,b=0,g=0,w=0;function s(x){if(r.has(x))return r.get(x);let{width:d,height:y}=x.image,A,a;if(x.userData.board){if(A=1546,a=879+w++*116,d=496,y=112,w>10)throw Error("Directional sign count")}else if(d===768&&y===192){let P=b++;if(A=P%2*772+2,a=Math.floor(P/2)*196+2,P>=10)throw Error("Wide sign count")}else if(d===512&&y===768){if(A=c++*516+2,a=982,c>3)throw Error("Poster count")}else if(d===160&&y===432){let P=g++;if(A=1546+P%3*166,a=Math.floor(P/3)*438+2,P>=6)throw Error("Blade sign count")}else throw Error("Unrecognized sign dimensions");o=!0,u.drawImage(x.image,A,a,d,y);let z=(A+1)/2048,I=(A+d-1)/2048,j=1-(a+1)/2048,E=1-(a+y-1)/2048,S=[[z,E],[I,E],[I,j],[z,j]];return r.set(x,S),S}function v(x,d,y,A,a,z,I){let j=e(x,y);j.boulevard||(j.boulevard={pos:[],uv:[]});let E=j.boulevard,S=s(I),P=Math.cos(z),C=Math.sin(z);for(let l of[1,-1])for(let f of[0,1,2,0,2,3]){let p=(f===1||f===2?1:-1)*l*A/2;E.pos.push(x+p*P,d+(f>=2?a*.5:-a*.5),y-p*C),E.uv.push(...S[f])}}function h(x=-1/0){o&&(i.needsUpdate=!0),o=!1;for(let d of n.values()){if(d.z<x)continue;let y=d.boulevard;if(!y)continue;let A=new W;A.setAttribute("position",new Y(y.pos,3)),A.setAttribute("uv",new Y(y.uv,2)),d.group.add(new _(A,m)),delete d.boulevard}}return{sign:v,finish:h}}function Q0(t,e,n){let i=new Map,u=400,m=112,r=t(2048,2048,()=>{}),o=r.image.getContext("2d"),c=new X({map:r});function b(s,v,h){let x=h+s;if(i.has(x))return i.get(x);let d=i.size;if(d>=90)throw Error("Station atlas exhausted");let y=d%5*u,A=Math.floor(d/5)*m,a=o,z={exit:"#087751",bus:"#143a89",number:"#1a3039",parking:"#184bba",bike:"#136459",charge:"#1b7866"}[h],I=h==="bus"?"#7dd6ff":h==="exit"?"#75ef8e":"#ffdd5d";a.save(),a.translate(y,A),a.fillStyle=z,a.fillRect(0,0,u,m),a.fillStyle=I,a.fillRect(1,3,u-2,4),a.fillRect(1,m-7,u-2,3);let j=h==="number";a.textAlign="center",a.fillStyle=j?"#ffcf36":"white";let E='Arial, "Apple SD Gothic Neo", sans-serif';if(h==="exit"){let[p,T]=s.trim().split(/\s+/),M=p==="삼성역"?"219":p==="선릉역"?"220":"221";a.fillStyle="#122735",a.fillRect(0,0,u,m),a.fillStyle="#2ec57c",a.fillRect(0,0,u,7),a.beginPath(),a.arc(56,57,39,0,Math.PI*2),a.fill(),a.fillStyle="#101c23",a.font="900 33px "+E,a.fillText(M,56,69),a.fillStyle="#fafcff",a.font="900 55px "+E,a.fillText(p,196,61,178),a.font="bold 28px "+E,a.fillText(v.split(" ")[0],196,94,193),a.fillStyle="#ffca37",a.fillRect(303,7,97,105),a.fillStyle="#112638",a.font="900 63px "+E,a.fillText(T.replace("번",""),349,68,80),a.font="900 23px "+E,a.fillText("출구",349,96)}else a.font="900 "+(v?48:j?76:61)+"px "+E,a.fillText(s,u*.5,v?58:81,j?92:u-26),v&&(a.fillStyle=h==="bus"?"#bfe3ff":"#c3ffc7",a.font="bold 27px "+E,a.fillText(v,u*.5,92,u-27));a.restore();let S=(y+(j?145:5))/2048,P=(y+u-(j?145:5))/2048,C=1-(A+2)/2048,l=1-(A+m-2)/2048,f=[[S,l],[P,l],[P,C],[S,C]];return i.set(x,f),f}function g(s,v,h,x,d,y,A,a,z){let I=e(s,h);I.transit||(I.transit={vertices:[],uv:[]});let j=b(A,a,z);for(let E of[0,1,2,0,2,3]){let S=E===1||E===2?x/2:-x/2,P=E>=2?d/2:-d/2;I.transit.vertices.push(s+S*Math.cos(y),v+P,h-S*Math.sin(y)),I.transit.uv.push(...j[E])}}function w(){r.needsUpdate=!0;for(let s of n.values()){let v=s.transit;if(!v)continue;let h=new W;h.setAttribute("position",new Y(v.vertices,3)),h.setAttribute("uv",new Y(v.uv,2)),s.group.add(new _(h,c)),delete s.transit}}return{face:g,finish:w}}var st=4541017,Wt=9146522,rt=1581108,$0=5593188,Oe=new X({transparent:!0,opacity:.23,depthWrite:!1}),ts=new lo(.31,.031,5,16);function m0({item:t,bright:e,glow:n,canvasTexture:i,chunk:u,chunks:m}){let r=Q0(i,u,m);for(let{w:o,d:c,x:b,y:g,z:w,yaw:s,label:v,type:h,id:x}of Rt){let d=Math.sin(s),y=Math.cos(s),A=(l,f)=>[b+y*l+d*f,w-d*l+y*f],a=(l,f,p,T,M,k,R,B=0,F,L=0,U)=>{let[D,G]=A(l,p);t(D,g+f,G,T,M,k,R,s+L,U,F,B)},z=(l,f,p,T,M,k,R)=>{let[B,F]=A(l,p);e(B,g+f,F,T,M,k,R,s)},I=(l,f,p,T,M,k,R="",B=0,F=h)=>{let[L,U]=A(l,p);r.face(L,g+f,U,T,M,s+B,k,R,F)},j=(l,f,p,T)=>{let M=p[0]-f[0],k=p[1]-f[1];a(l,(f[0]+p[0])/2,(f[1]+p[1])/2,.041,.041,Math.hypot(M,k),T,-Math.atan2(M,k))},E=h==="exit",S=h==="bus",P=o/2,C=c/2;if(E){let l=x.split(" ")[1],f=x.split(" ")[0],p=f==="삼성역"?"Samseong":f==="선릉역"?"Seolleung":"Yeoksam",T=P-.11,M=C-.1;a(T,1.82,M,.23,3.64,.24,rt),a(T,.175,M,.34,.35,.32,st),a(T,1.858,M+.122,.046,2.883,.018,Wt);for(let k of[.37,1.14,3.285])a(T,k,M,.253,.052,.27,9675692);a(T,3.84,M,.885,.895,.32,1387311);for(let k of[-1,1])I(T,3.84,M+k*.166,.86,.865,l,"",k===1?0:Math.PI,"number");if(z(T,4.34,M,.886,.092,.343,4980646),o<1)continue;a(0,.052,0,o-.04,.094,c-.12,2696245);for(let k=0;k<13;k++){let R=k/13,B=new et(10064540).multiplyScalar(.08+.56*R).getHex();a(P-.14-(12-k)*.235,.115,0,.204,.036,c-.38,B)}for(let k of[-1,1]){let R=k*(C-.12);a(0,.375,R,o-.15,.75,.225,$0),a(0,.785,R,o-.05,.071,.272,Wt),a(0,1.746,R,o-.32,1.85,.046,6534094,0,Oe),a(0,.096,R,o-.08,.171,.243,2698295),a(0,1.06,R-k*.156,o-.14,.052,.054,12107716),a(0,1.518,R,o-.34,.072,.057,9021099),a(0,1.617,R,o-.34,.023,.057,14276803);for(let B of[-.42,-.21,0,.21,.42])a(B*o,.93,R-k*.155,.032,.27,.034,Wt),a(B*o,.42,R,.019,.552,.234,st);for(let B of[-.438,-.337,-.246,.246,.337,.438])a(B*o,1.518,R,.138,.075,.059,1407589);a(0,2.62,R,o+.19,.14,.207,st),z(0,2.529,R-k*.045,o-.33,.043,.07,16772009);for(let B of[-.467,-.182,.182,.467])a(o*B,1.708,R,.116,1.89,.129,Wt),a(o*B,1.122,R,.138,.099,.147,st);a(0,2.441,R+k*.08,3.55,.66,.16,1398082),I(0,2.44,R+k*.167,3.45,.624,v,p+"   ·   Line 2",k===1?0:Math.PI),a(k*P,2.55,0,.159,.69,c-.22,550978),I(k*(P+.086),2.55,0,c-.244,.655,v,p+"   ·   Line 2",k*Math.PI/2)}for(let k=-3;k<=3;k++){let R=k*c/7,B=3.155-.16*R*R,F=Math.atan(R*.32);a(0,B,R,o+.26,.063,c/6.4,9493472,F,Oe);for(let L of[-.458,-.176,.176,.458])a(o*L,B+.042,R,.094,.091,c/6.3,st,F)}for(let k=0;k<10;k++){let R=-1.186+k*.263;a(P+.31,.022,R,.245,.038,.241,14459965);for(let B of[-1,0,1])a(P+.31+B*.073,.045,R,.031,.013,.17,16172372)}for(let k of[-1,1])k<0&&a(k*(P-.089),1.49,0,.051,.073,c-.256,8362394),a(k*(P-.092),2.162,0,.069,.064,c-.184,st);a(-P+.08,1.205,0,.16,2.38,c-.14,1910065);continue}if(S){let l=v.replaceAll("."," · "),f="야간 순환   /   219",p=-P+.211;if(a(p,1.79,C-.17,.119,3.56,.132,st),a(p,3.21,C-.17,.98,.63,.168,1717345),I(p,3.21,C-.077,.94,.59,"219"),o<1)continue;a(0,.033,0,o+.16,.066,c+.06,5723494),a(0,2.854,0,o+.2,.146,c+.26,rt),a(0,2.96,0,o+.07,.069,c+.081,st),z(0,2.764,0,o*.86,.035,.882,16771509);let T=.16-C;a(0,1.52,T,o-.28,2.58,.057,9620710,0,Oe),a(0,.903,T,o-.31,.06,.115,Wt);for(let M of[-1,1]){for(let k of[.46,.17])a(o*M*k,1.416,T,.122,2.82,.138,st);a(o*M*.46,1.405,.408,.11,2.84,.124,st),a(M*(P-.15),2.55,0,.188,.509,c+.15,1649753),I(M*(P-.05),2.55,0,c+.117,.465,l,"",M*Math.PI/2)}a(0,2.55,C+.021,o-.19,.53,.108,1515847),I(0,2.55,C+.082,Math.min(4.32,o-.68),.5,l),I(o*.089,1.842,T+.072,o*.517,.751,l,f);for(let M=-1;M<=2;M++){let k=M*o*.149;a(k,.51,-.341,o*.134,.125,.57,8667443),a(k,.725,-.628,o*.134,.32,.106,10769974,.157),a(k,.255,-.391,.143,.453,.199,rt)}a(-.365*o,1.398,T+.089,.979,1.814,.173,rt),z(-.365*o,1.367,T+.184,.877,1.627,.037,14210760);for(let M=0;M<9;M++)z(-.365*o,1.997-.142*M,T+.208,.63,.048,.02,M%3===0?680093:5727346);a(.325*o,2.292,.418,1.508,.474,.186,rt),I(.325*o,2.292,.52,1.466,.446,"219   운행 중","",0,"parking");for(let M=-5;M<=5;M++)z(M*.311,.069,C-.181,.295,.048,.293,15183422);continue}if(h==="bike"){a(0,.065,0,o,.114,.468,st),a(-P,1.011,0,.292,2.036,.246,rt),a(-P,2.09,0,1.88,.536,.148,rt);for(let l of[-1,1])I(-P,2.09,l*.081,1.83,.504,v,"",l===1?0:Math.PI);for(let l=0;l<5;l++){let f=-P+.71+l*.868;if(a(f,.345,0,.136,.619,.17,Wt),z(f,.667,0,.122,.059,.16,5177258),O(x+l*3)<.29)continue;let p=9361047;for(let T of[-.572,.571])a(f,.345,T,1,1,1,1513767,0,void 0,Math.PI/2,ts);j(f,[.345,-.57],[.353,.071],p),j(f,[.345,-.57],[.856,-.16],p),j(f,[.353,.071],[.869,-.167],p),j(f,[.463,.045],[.765,.49],p),j(f,[.345,.57],[1.13,.46],st),a(f,.905,-.161,.19,.092,.285,rt),a(f,1.103,.483,.547,.042,.06,rt),a(f,.832,.758,.427,.304,.296,2832704)}continue}if(h==="light"){let l=5.67+O(x)*1.93;a(0,l/2,0,.12,l,.12,3749186),a(0,.6,0,.226,1.2,.226,4209474),a(0,l-.111,.592,.084,.092,1.283,4670549),a(0,l-.159,1.315,.504,.127,.913,rt),z(0,l-.241,1.315,.474,.072,.871,16768918);let[f,p]=A(0,1.315);n(f,g+l-.228,p,4.562,4.4,16752967,s),n(f,g+l-.228,p,4.562,4.4,16158028,s+Math.PI/2);continue}a(0,1.02,0,.142,2.03,.153,st),a(0,2.56,0,1.254,1.232,.23,rt);for(let l of[-1,1]){let f=l>0?0:Math.PI;I(0,2.753,l*.126,1.144,.719,h==="charge"?"EV":"P","",f),I(0,2.15,l*.126,1.14,.309,v,"",f)}h==="charge"&&(a(.434,.91,0,.68,1.83,.482,7767186),a(.434,1.189,.242,.472,.464,.072,rt),z(.434,1.383,.286,.338,.053,.03,4390859))}r.finish()}var x0=(t,e)=>Math.floor(t/36)+256*Math.floor(e/36),es;function os(){let t=new Map;for(let{p:e,t:n}of xt){let i=kt[n.highway]||0;if(!(i<4||n.name==="테헤란로"))for(let u=1;u<e.length;u++){let[m,r]=e[u-1],[o,c]=e[u],b=o-m,g=c-r,w=Math.hypot(b,g);if(w<.7)continue;let s={x:m,z:r,dx:b/w,dz:g/w,length:w,w:i},v=new Set;for(let h=0;h<w+15;h+=15)v.add(x0(m+s.dx*h,r+s.dz*h));for(let h of v)t.has(h)||t.set(h,[]),t.get(h).push(s)}}return t}function v0(t=-1/0,e=1/0){let n=es??(es=os()),i=[];for(let u of Zt){if(u.bottom<t||u.top>=e||u.h<5.4||u.z<-300||u.z>2920||u.x<-340||u.x>452)continue;let m=Math.abs(u.x-N(u.z))<62,r=[];for(let o=1;o<u.p.length;o++){let[c,b]=u.p[o-1],[g,w]=u.p[o],s=Math.hypot(g-c,w-b);if(s<4.6)continue;let v=(g-c)/s,h=(w-b)/s,x=(c+g)/2,d=(b+w)/2,y=x0(x,d),A=null,a=1/0;for(let z=-1;z<=1;z++)for(let I=-256;I<=256;I+=256)for(let j of n.get(y+z+I)||[]){let E=Math.abs(j.dx*v+j.dz*h);if(E<.73)continue;let S=Math.max(0,Math.min(j.length,(x-j.x)*j.dx+(d-j.z)*j.dz)),P=j.x+j.dx*S-x,C=j.z+j.dz*S-d,l=Math.hypot(P,C);if(l>Math.min(21,j.w*.74+7)||l<2.3)continue;let f=P*h-C*v;if(Math.abs(f)<l*.69)continue;let p=l+(1-E)*13;if(p>=a)continue;let T=h*Math.sign(f),M=-v*Math.sign(f);gt(x+T*.47,d+M*.47,.06)||gt(x+T*1.36,d+M*1.36,.08)||m&&Math.abs(T)>.81&&Math.abs(x-N(d))<50||(a=p,A={x,z:d,nx:T,nz:M,width:s,road:j.w,gap:l,height:u.h,use:u.use,id:u.id+o*13})}A&&r.push(A)}r.sort((o,c)=>c.road-o.road||c.width-o.width),r.length>0&&i.push(r[0]),r.length>1&&Math.abs(r[1].nx*r[0].nx+r[1].nz*r[0].nz)<.32&&O(u.id)>.64&&i.push(r[1])}return i}var ss=[["느린우편","LETTER PRESS","우편"],["노을분식","떡볶이 • 김밥","분식"],["달고양이","CAT BOOKS","서점"],["동쪽커피","EAST COFFEE ROASTERS","카페"],["보리세탁소","LAUNDRY","세탁"],["밤기차","포장마차","야식"],["소리상회","VINYL  •  AUDIO","소리"],["주황전파사","ELECTRIC SERVICE","수리"],["새롬화원","FRESH FLOWERS","꽃집"],["연두약국","PHARMACY +","약국"],["골목정비","AUTO SERVICE","정비"],["새벽제빵소","BREAD STUDIO","빵집"],["은하조명","LIGHTING","조명"],["물결식당","제철 한식","한식"],["두루공방","CRAFTS","공방"],["낮잠미용실","HAIR SALON","미용"],["오후문구","DESK SUPPLY","문구"],["남쪽서점","BOOKSHOP","책방"],["한길의원","GANGNAM CLINIC","의원"],["솜사탕","SUGAR CLUB","과자"],["다홍양복점","TAILOR MADE","양복"],["안경숲","EYEWEAR","안경"],["담벼락국수","잔치 • 비빔","국수"],["강변철물","HARDWARE","철물"],["서리냉면","여름 별미","냉면"],["별빛카메라","STUDIO • PHOTO","사진"],["천천히","COFFEE HOUSE","커피"],["무지개아케이드","OPEN LATE","게임"],["호박상점","GROCERY","가게"],["연남인쇄","PRINT HOUSE","인쇄"],["오솔길식당","수제 돈까스","식당"],["홍시반점","CHINESE KITCHEN","중식"],["제비수선","REPAIR","수선"],["구름빵","BAKERS","제과"],["녹음실","SOUND SALON","음악"],["종이비행기","DESIGN OFFICE","디자인"],["소나무의원","MEDICAL","의원"],["한울주차","PARKING","주차"],["고래초밥","SUSHI • TAKE OUT","초밥"],["한밤마트","24 HOURS","마트"]],as=[["#132340","#8cf5ff"],["#b22437","#fff1c9"],["#ffe2a6","#57292e"],["#24252c","#ffab6e"],["#e4faf4","#0a5c8c"],["#661937","#ffe2a8"],["#273658","#ff9fb2"],["#f68430","#20172b"],["#214637","#cdecbc"],["#ddfff1","#da3250"],["#262e42","#f9bf60"],["#815035","#ffe5ce"],["#3b3c8d","#c0f3f5"],["#145668","#fff3db"],["#44324a","#ffc5b0"],["#883762","#ffd2ee"]];function ns(t){return t(2048,2048,(e,n,i)=>{let u='Arial, "Apple SD Gothic Neo", sans-serif';for(let m=0;m<64;m++){let r=m%40,[o,c,b]=ss[r],[g,w]=as[r%16];if(e.save(),e.translate(m%4*512,(m>>2)*128),e.fillStyle=g,e.fillRect(0,0,512,128),e.fillStyle=w,e.strokeStyle=w,e.textAlign="center",m<40){e.font="900 62px "+u;let s=256;m%3===0?(e.fillRect(10,9,5,110),e.fillRect(497,9,5,110),e.lineWidth=3,e.strokeRect(27,12,92,103),e.font="900 65px "+u,e.fillText(o.slice(0,1),72,86,71),e.font="900 53px "+u,s=303):m%3===1&&(e.lineWidth=3,e.strokeRect(11,10,490,108)),e.fillText(o,s,72,s===256?452:334),e.font="700 23px "+u,e.fillText(c,s,105,355)}else{e.translate(512,0),e.rotate(Math.PI/2),e.lineWidth=5,e.strokeRect(7,8,114,496),e.font="900 85px "+u;for(let s=0;s<b.length;s++)e.fillText(b[s],64,285+(s-(b.length-1)/2)*139,94);e.fillRect(29,64,70,8),e.fillRect(29,440,70,8)}e.restore()}})}function Ye({item:t,bright:e,chunk:n,chunks:i,canvasTexture:u},m=-1/0,r=1/0,o,c=-1/0){let b=o??new X({map:ns(u)});function g(s,v,h,x,d,y,A,a,z=!1){let I=n(s,h);I.labels||(I.labels={pos:[],uv:[]});let j=I.labels,E=(a%4*512+5)/2048,S=E+502/2048,P=1-((a>>2)*128+4)/2048,C=P-120/2048,l=z?[[E,P],[E,C],[S,C],[S,P]]:[[E,C],[S,C],[S,P],[E,P]];for(let f of[0,1,2,0,2,3]){let p=(f===0||f===3?-1:1)*x/2,T=(f>=2?1:-1)*d/2;j.pos.push(s+p*A,v+T,h-p*y),j.uv.push(...l[f])}}let w=new Set;for(let s of v0(m,r)){if(s.z<m||s.z>=r)continue;let{x:v,z:h,id:x,nx:d,nz:y,road:A,gap:a}=s;if(Math.abs(v-266)<10&&Math.abs(h-305)<9)continue;let z=p=>O(x*2.14+p*31),I=Math.atan2(d,y),j=Math.floor(v/8)+Math.floor(h/8)*1e3;if(w.has(j))continue;w.add(j);let E=A>=9,S=z(0)<(E?.82:.538),P=Math.min(s.width*.85,E?12.6:8.2),C=E?.257:.174,l=(p,T)=>[v+y*p+d*T,h-d*p+y*T],f=(p,T,M,k,R,B,F,L=!1)=>{let[U,D]=l(p,M);(L?e:t)(U,T,D,k,R,B,F,I)};if(s.use===3||s.use===4){let p=s.use===3?2.86:1.79;if(f(0,1.31,.077,p,2.62,.21,2502977),f(0,1.35,.2,p-.25,2.23,.064,4216165),f(0,1.29,.24,.056,2.47,.085,7901851),f(0,2.78,.59,p+.71,.21,1.25,3292741),f(0,2.65,.68,p*.74,.056,.11,16768941,!0),f(p*.5+.21,1.34,.1,.22,.39,.184,1713456),f(p*.5+.21,1.42,.199,.136,.072,.022,10414813,!0),s.use===3&&s.width>6){f(-2.17,1.29,.175,.97,.7,.34,6383733);for(let T of[1.1,1.31,1.52])f(-2.17,T,.36,.91,.038,.04,2304309)}}else if(S){let p=(Math.floor(z(88)*40)+Math.abs(Math.floor(h/48))%3*4)%40,T=Math.min(P*.225,E?1.95:1.28),M=Math.min(s.height-.71,3.97+T*.43);if(f(0,M,C*.5,P+.14,T+.115,C+.15,2302518),g(v+d*(C+.09),M,h+y*(C+.09),P,T,d,y,p),z(1)<.68&&a>3.1){let k=z(13)>.6,R=[7677496,1652807,1527363,10310187,3552630,3621209],B=R[Math.floor(z(2)*R.length)];f(0,3.492,.52,P*.99,.134,1.075,B),f(0,3.321,1.012,P,.29,.112,B),f(0,3.229,1.08,P,.038,.021,k?16764302:14479359,!0),f(0,3.372,.714,P*.716,.031,.1,16770995,!0);for(let F of[-1,1])f(F*P*.431,3.212,.153,.102,.685,.26,3024433)}if(z(3)>.505&&s.height>7){let k=E?3.747:2.818,R=3.75+k*.5,B=(z(4)>.5?1:-1)*(P*.5+.02),F=E?1.045:.864;f(B,R,F*.56+.059,.264,k+.148,F+.098,2236205);for(let L of[-1,1]){let[U,D]=l(B+.137*L,F*.56+.06);g(U,R,D,F,k,y*L,-d*L,40+p%24,!0)}f(B,R,F*1.06+.119,.173,k*.97,.016,16766121,!0)}}else if(f(-s.width*.401,Math.min(s.height,8)*.5,.112,.11,Math.min(s.height,8),.126,3420482),f(0,.189,.062,s.width*.963,.296,.122,2368566),z(11)>.62&&a>3.5){f(0,3.156,.57,P*.62,.192,1.364,3355464),f(0,3.049,.673,P*.38,.042,.14,16767650,!0);for(let p of[-1,1])f(p*P*.28,1.52,.764,.102,3.03,.107,3551798)}if(z(17)<.38&&s.height>8&&a>3.45){let p=-P*.36,T=5.97+z(21)*.73;f(p,T,.33,1.089,.696,.55,9341064),f(p-.12,T,.629,.672,.523,.052,2565683);for(let M=-3;M<=3;M++)f(p-.12,T+M*.068,.666,.688,.021,.047,7564910);f(p+.47,T-.445,.17,.052,1.211,.086,8812140)}}return c!==1/0&&We(i,b,c),b}function We(t,e,n=-1/0){for(let i of t.values()){if(!i.labels||i.z<n)continue;let u=new W;u.setAttribute("position",new Y(i.labels.pos,3)),u.setAttribute("uv",new Y(i.labels.uv,2)),i.group.add(new _(u,e)),delete i.labels}}var _e=new ot({uniforms:{night:V,feeder:ge,restored:{value:0}},side:lt,vertexShader:`
 attribute vec3 tone;
 varying vec3 P,D;
 varying vec2 U;
 void main(){P=position;D=tone;U=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `,fragmentShader:`
 varying vec3 P,D;
 uniform float restored;
 uniform vec3 feeder;
 varying vec2 U;
 `+It+wt+`
 void main(){
 float dist=distance(cameraPosition,P),h=P.y;
 vec3 dir=normalize(P-cameraPosition);
 float id=D.x;
 float style=fract(id*38.);
 float phase=fract(id*63.);
 float side=D.y < -9. ? -5. : cos(D.y);
 // U.y used to duplicate P.y. Reuse it for the exact storey count
 // and one of eight building uses without growing the vertex buffer.
 float height=D.z;
 float storeys=max(1.,floor(U.y*.125+.001));
 float usage=floor(U.y+.01)-8.*storeys;
 bool home=usage==3.||usage==4.;
 bool glazed=usage==1.||usage==5.;
 float lobby=storeys<1.5?height:min(height*.68,clamp(height/storeys*(home?1.04:1.26),3.29,5.63));
 float floorY=h<lobby?h/lobby:1.+(h-lobby)*(storeys-1.)/max(.1,height-lobby);
 float entryY=h*4.48/max(1.,lobby);
 float bay=home?2.52+.63*phase:glazed?1.44+.24*style:1.62+style;
 vec2 window=vec2(U.x/bay,floorY);
 vec2 b=fract(window);
 vec2 cell=floor(window);
 float wall=home?1.:glazed?.12:step(.63,style);
 float w=H(cell+floor(id*155.));
 float office=H(floor(cell*vec2(.205,.98))+id*73.);
 float lights=step(.79-.041*night,office+.18*w+.08*phase);
 if(home)lights=step(.64-.13*night,w);
 float frame=step(.062+wall*.15,b.x)*step(.14+wall*.23,b.y)*step(b.y,.963);
 float reflectivity=(.5+.5*sin(side*47.+6.))*smoothstep(-.32,.1,dir.y);
 vec3 dark=mix(vec3(.055,.082,.15),vec3(.16,.17,.24),phase);
 vec3 cladding=dark*(.68+wall*.96)+vec3(.03,.02,.035)*smoothstep(.05,.5,dir.y);
 vec3 glass=dark+vec3(.055,.072,.12)*(.4+office)+vec3(.23,.095,.09)*reflectivity;
 glass+=vec3(.14,.08,.10)*smoothstep(.2,.6,dir.y)*(1.-wall);
 glass*=.77+.4*w;
 float sheen=pow(max(.0,cos(dir.x*4.+dir.z*2.+id*4.)),3.);
 glass+=vec3(.38,.13,.043)*sheen*(1.-wall)*smoothstep(.0,.44,dir.y);
 glass+=vec3(.06,.12,.16)*step(.79,phase)*smoothstep(.0,.4,dir.y);
 
 vec3 lamp=mix(vec3(.45,.73,.86),vec3(1.,.72,.48),step(.4,H(cell.yy+id*25.)));
 glass*=mix(vec3(1.),vec3(.357,.48,.722),night);
 if(home){
   // Pale spandrels, inward balcony shadows and warm rooms.
   cladding=mix(cladding,vec3(.56,.517,.469),.49)*(.72+.25*step(.16,b.y));
   lamp=mix(vec3(1.,.604,.37),vec3(1.,.84,.67),w);
   glass*=.62+.27*step(.55,b.y);
   glass=mix(glass,vec3(.73,.686,.64),.59*step(.56,b.y)*step(b.y,.78)*step(.68,office));
 }else if(glazed){
   glass+=vec3(.016,.049,.06)*(.5+.5*reflectivity);
 }
 cladding*=mix(vec3(1.),vec3(.392,.47,.703),night);
 lamp*=mix(vec3(1.),vec3(1.18,1.09,1.18),night);
 glass=mix(glass,lamp*(.56+.35*w+.17*step(.81,b.y)),lights*.93);
 glass*=1.-.35*step(.93,fract(b.x*2.))*step(.42,style);
 float detail=1.-smoothstep(120.,450.,dist);
 vec3 col=mix(cladding,glass,frame);
 col=mix(mix(dark,glass,.5),col,detail);
 col*=.58+.42*smoothstep(0.,13.,h);
 if(dist<158.&&side>-2.){
    // Parallax across the back wall, half-depth furniture and shop glass.
    vec2 axis=vec2(cos(D.y),sin(D.y));
    float facing=abs(dot(dir.xz,vec2(-axis.y,axis.x)));
    vec2 slope=clamp(vec2(dot(dir.xz,axis),dir.y)/max(.31,facing),vec2(-3.),vec2(3.));
    float fade=1.-smoothstep(62.,158.,dist);
    float exteriorGlow=.4+.6*pow(1.-facing,2.);
    if(h<lobby&&!home){
       vec2 street=vec2(U.x,entryY);
       vec2 room=street+slope*1.91;
       vec2 counter=street+slope*.72;
       float day=step(.2,H(vec2(floor((U.x+.3)/8.6),floor(id*1101.))));
       float pane=fract((U.x+.1)/1.38);
       float trim=(1.-step(.047,pane))+step(.972,pane);
       vec3 bulb=mix(vec3(.61,.82,.95),vec3(1.,.682,.394),smoothstep(.239,.72,phase));
       float hlight=step(2.95,room.y)*step(room.y,3.21)*step(.26,fract(room.x*.28));
       float rooflamp=step(3.37,room.y)*step(.2,fract(room.x*.79))*step(.75,fract(room.y*2.5));
       float rib=step(.91,fract(room.x*.385));
       vec3 interior=mix(vec3(.137,.183,.246),bulb,day*(.38+.23*smoothstep(.48,3.5,room.y))+.094);
       interior*=.95-.31*rib-.13*step(.70,fract(room.x*1.32))+.125*H(floor(room*vec2(.41,1.)));
       interior+=bulb*day*(hlight*.56+.45*rooflamp);
       float shelf=step(.542,room.y)*step(room.y,2.53)*step(.512,phase);
       vec2 rack=room*vec2(5.21,2.4);
       float bottles=step(.18,fract(rack.x))*step(fract(rack.y),.3+.58*H(floor(rack)));
       vec3 storage=bulb*(.13+.36*H(floor(rack))*bottles+.22*step(.9,fract(rack.y)));
       interior=mix(interior,storage,shelf*.82);
       float tables=step(counter.y,.83)*step(.23,fract(counter.x/2.07));
       vec3 service=mix(vec3(.114,.075,.092),bulb*.28,step(.061,fract(counter.x*1.008)));
       service+=bulb*.36*step(.753,counter.y)*day;
       interior=mix(interior,service,tables);
       float door=fract((U.x+.32)/5.52);
       float vertical=step(.515,door)*step(door,.985)*step(entryY,3.09);
       float band=step(1.32,entryY)*step(entryY,1.434)+step(1.49,entryY)*step(entryY,1.508);
       float handle=step(.752,door)*step(door,.763)*step(.913,entryY)*step(entryY,1.698);
       float ceiling=step(3.07,entryY)*step(entryY,3.14)+step(3.88,entryY);
       vec3 shop=mix(interior,vec3(.152,.243,.358)+.12*sheen,exteriorGlow*.54);
       shop+=vec3(.069,.046,.051)*step(.95,fract((U.x+entryY*.63)*.315));
       shop=mix(shop,vec3(.072,.073,.124),clamp(trim+ceiling,0.,1.));
       shop+=band*.21*vec3(.725,.811,.916)*vertical+handle*.41;
       shop=mix(shop,vec3(.092,.098,.142)*(.63+step(.053,fract(U.x*.96))*.35),1.-step(.297,entryY));
       shop+=bulb*step(3.778,entryY)*step(entryY,3.816)*.52*day;
       float closed=step(phase,.142)*step(entryY,3.65);
       vec3 shutter=vec3(.192,.219,.282)*(.62+.44*step(.22,fract(entryY*9.4)));
       shutter*=.88+.12*step(.029,fract(U.x/3.1));
       shop=mix(shop,shutter,closed);
       col=mix(col,shop,fade);
    }else{
       vec2 room=window+slope*vec2(.591,.418);
       float curtain=step(.66,H(cell+id*753.56));
       float slats=step(.4,b.y)*step(.78,fract(b.y*18.))*curtain;
       float ceiling=step(.862,fract(room.y))*step(.22,fract(room.x));
       float desk=step(fract(room.y),.263)*step(.067,fract(room.x*.73));
       float pillar=step(.83,fract(room.x*.42));
       vec3 officeColor=col*(1.-slats*.45-.221*pillar-.21*desk)+lights*ceiling*lamp*.25;
       float cap=step(.936,b.y)*step(.12,b.x);
       officeColor*=1.-cap*.23;
       col=mix(col,officeColor,frame*fade);
       col+=.029*vec3(.73,.88,1.)*smoothstep(.87,.879,b.y)*fade;
       float seam=step(.967,fract(U.x/1.24))*step(style,.58);
       col*=1.-seam*fade*.42;
    }
 }else if(h<lobby&&!home){
   col=mix(vec3(.079,.069,.105),mix(vec3(.28,.51,.65),vec3(.85,.62,.39),phase)*(.39+.51*office+.1*b.y),step(.084,b.x)*step(.31,entryY)*step(entryY,4.07));
 }
 if(glazed){
    // Thin metal spandrels and the shadow cast by the projecting sill.
    float line=max(.01,fwidth(floorY));
    float edge=abs(fract(floorY+.5)-.5);
    float seam=(1.-smoothstep(.024-line,.024+line,edge))*min(1.,.029/line);
    col=mix(col,vec3(.52,.617,.719)*(.3+.7*step(.50,b.y)),.89*seam*detail);
 }
 if(height-h<.34)col=vec3(.61,.77,.91)*(.19+.81*step(.52,phase));
 if(style<.26&&fract(window.x/5.)<.03)col=vec3(.13,.45,.61)*step(4.,h)+.12;
 if(side< -2.)col=dark;
 float power=max(smoothstep(1430.,1650.,P.z),1.-smoothstep(restored-30.,restored+32.,abs(P.z-1240.)));
 float circuit=mix(feeder.z,feeder.y,step(80.,P.x));
 float cutoff=feeder.x*smoothstep(1880.,2020.,P.z);
 float wave=clamp(circuit*1.65-.57*clamp((P.z-1970.)/750.,0.,1.)-.068*phase,0.,1.);
 power=mix(power,.12+.88*wave,cutoff);
 col*=mix(vec3(.33,.43,.63),vec3(1.),power);
 col+=cutoff*wave*(1.-wave)*vec3(.37,.66,.96);
 float fog=1.-exp(-dist*dist*.0000055);
 vec3 haze=mix(vec3(.94,.56,.54),vec3(.57,.38,.57),smoothstep(.05,.48,dir.y));
 col=mix(col,mix(haze,twilight(dir),night),fog);
 `+ft}),_t='Arial, "Apple SD Gothic Neo", sans-serif';function b0(t,e,n,i="#fff",u=0){return yt(768,192,(m,r,o)=>{m.fillStyle=n,m.fillRect(0,0,r,o),m.fillStyle=i,m.textAlign="center",m.font="900 "+(e?86:106)+"px "+_t,m.fillText(t,r/2,e?101:131,714),e&&(m.font="bold 44px "+_t,m.fillText(e,r/2,160,720)),u&&(m.fillRect(0,0,r,6),m.fillRect(0,o-6,r,6))})}var Te=new pe,rs=new fe,g0=new X,is=new Dt,y0=new Dt;y0.onBeforeCompile=t=>{t.vertexShader=`varying vec3 ground; varying vec2 paving;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
ground=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;paving=vec2(position.x*6.94+3.47,position.z*8.1);`),t.fragmentShader=`varying vec3 ground;varying vec2 paving;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
 float fade=1.-smoothstep(12.,63.,distance(ground,cameraPosition));
 float across=abs(paving.x-3.47);
 vec2 block=vec2(paving.x/.48,paving.y/.405);
 vec2 f=abs(fract(block)-.5);
 float grout=smoothstep(.461,.494,max(f.x,f.y));
 float tiles=fract(52.982*fract(dot(floor(block),vec2(.067,.00583))));
 float stripe=step(2.55,across)+step(across,.206);
 outgoingLight*=1.+fade*(.31*tiles-.26*stripe-.39*grout+.03);
 float guide=across;
 if(guide<.161){
    float rib=step(.33,fract((guide+.021)*12.5));
    float join=step(.952,fract(paving.y*3.33));
    vec3 yellow=vec3(.693,.382,.063)*(.614+.31*rib-.275*join);
    outgoingLight=mix(outgoingLight,yellow,.51+.43*fade);
 }
 outgoingLight+=vec3(.022,.018,.012)*fade*tiles;
 #include <opaque_fragment>`)};var ls=new X({map:Co(),blending:no,depthWrite:!1,transparent:!0,side:lt}),cs=[["밤  산  책","COFFEE  &  BOOKS","#121328","#ffc483"],["한빛은행","HANBIT   BANK","#174b9b","#97eeff"],["24  편의점","OPEN   ALL   NIGHT","#196456","#c6ffe9"],["모아약국","+    PHARMACY","#e8ffff","#e33342"],["소담국수","소고기  ·  비빔국수","#902441","#ffd795"],["우주통신","U J U    M O B I L E","#6f2aa4","#ffcef5"],["도시사진관","S E O U L   S T U D I O","#1b2943","#7ae8ff"],["모  래  달","KOREAN   DINING","#fbaf50","#201935"]];function fs(t){return yt(512,768,(e,n,i)=>{let u=[["#231146","#db4499","#ffbb73"],["#011047","#085ec8","#51fcdd"],["#3a0f1d","#fb4e30","#ffcd35"]][t%3],m=e.createLinearGradient(0,0,n*.42,i);u.forEach((r,o)=>m.addColorStop(o*.5,r)),e.fillStyle=m,e.fillRect(0,0,n,i),e.fillStyle=u[2],e.beginPath(),e.arc(292,370,179,0,7),e.fill();for(let r=0;r<53;r++)e.fillStyle=u[0],e.fillRect(0,365+r*10,n,1+r*.24);e.fillStyle="#fff",e.font="italic 1000 102px "+_t,e.fillText(["AFTER","NEON","SOLAR"][t%3],26,124,452),e.font="bold 36px "+_t,e.fillText(["서울의 밤","도시의 파동","내일의 빛"][t%3],32,179),e.font="bold 40px "+_t,e.fillText("S E O U L     /     0"+(t+1),35,714)})}function Bn(t,e=null){let n=new Map,i=new ao,u=cs.map(l=>b0(...l)),m=[0,1,2].map(fs);function r(l,f){let p=Math.floor(f/170)*100+Math.floor(l/220);return n.has(p)||n.set(p,{id:p,x:Math.floor(l/220)*220+110,z:Math.floor(f/170)*170+85,wall:[],lod:[],props:new Map,group:new re,large:new re}),n.get(p)}function o(l,f,p,T,M,k,R,B=0,F=Te,L=is,U=0,D=0){i.position.set(l,f,p),i.rotation.set(U,B,D,"YXZ"),i.scale.set(T,M,k),i.updateMatrix();let G=r(l,p).props,q=f<0&&f+M*.5<.018&&l>142&&l<220&&p>2410&&p<2451,H=(F.id*1e5+L.id)*2+Number(q);G.has(H)||G.set(H,{geo:F,mat:L,below:q,objects:[]}),G.get(H).objects.push([i.matrix.clone(),R])}let c=(l,f,p,T,M,k,R,B=0)=>o(l,f,p,T,M,k,R,B,Te,g0),b=(l,f,p,T,M,k,R=0)=>o(l,f,p,T,M,1,k,R,rs,ls),{sign:g,finish:w}=u0(yt,r,n);function s(l,f,p,T,M,k=0,R=g0){let B=f[0]-l[0],F=f[1]-l[1],L=Math.hypot(B,F);L>.01&&o((l[0]+f[0])/2,k,(l[1]+f[1])/2,p,T,L+.026,M,Math.atan2(B,F),Te,R)}let v=new re;v.name="Teheran • steel towers",t.add(v),d0(Zt,r,_e.uniforms.restored,{item:o,bright:c,glow:b,steel:v});function h(l,f){for(let{x:p,z:T,w:M,d:k,h:R,p:B,id:F,top:L,bottom:U,left:D,right:G,levels:q,use:H,year:pt}of Zt){let dt=function(Z,$,tt,ut){ae.push(Z[0],$,Z[1],tt,ne,Ft,ut,R)};if(U+.32<l||U+.32>=f||ze.has(F))continue;let Tt=r(p,T),ae=Tt.wall,Ft=p0(F,O(F),pt),ne=(q||Math.max(1,Math.round(R/(3.35+Ft*63%1))))*8+H;for(let Z=1;Z<B.length;Z++){let $=B[Z-1],tt=B[Z],ut=Math.hypot(tt[0]-$[0],tt[1]-$[1]);if(ut<.04)continue;let Lt=Math.atan2(tt[1]-$[1],tt[0]-$[0]);dt($,0,0,Lt),dt(tt,0,ut,Lt),dt(tt,R,ut,Lt),dt($,0,0,Lt),dt(tt,R,ut,Lt),dt($,R,0,Lt)}for(let Z of ce.triangulateShape(B.slice(0,-1).map($=>new it(...$)),[]))for(let $ of Z)dt(B[$],R,0,-10);if(R>34&&(o(p,R+.96,T,M*.37,2,k*.34,3487817),R>75&&(c(p,R+4,T,.21,7,.21,4339526),c(p,R+7.54,T,.5,.5,.5,16724035),b(p,R+7.6,T,3,3,16724530))),H!==3&&H!==4&&R>6.3&&Math.abs(p-N(T))<95&&k>10&&M>9){let Z=Math.sign(p-N(T)),tt=(Z>0?D:G)-Z*.22;if(Math.abs(tt-N(T))<62&&(g(tt,5.1,T,Math.min(13,k*.85),2.32,-Z*Math.PI/2,u[F%8]),k>27&&g(tt,5.3,T+k*.33,Math.min(10,k*.29),2.1,-Z*Math.PI/2,u[(F+1)%8]),R>24&&M>14&&Ft>.46)){let ut=Math.min(M*.7,14);g(p-Z*M*.11,9+ut*.75,U+.32,ut,ut*1.5,0,m[Math.abs(Math.floor(T/80)%3)])}}}}h(e??-1/0,1/0);for(let l=-340;l<3020;l+=8){let f=N(l+4),p=-Gt(l+4);if(!ct.some(M=>Math.abs(M-l-4)<(M===2528?40:19)))for(let M of[-1,1]){o(f+M*19.67,.082,l+4,6.94,.16,8.1,7631490,p,Te,y0),c(f+M*16.12,.08,l+4,.24,.17,8.08,9867412,p),c(f+M*.18,.025,l+4,.128,.015,8.06,16430382,p),c(f+M*15.81,.021,l+4,.14,.015,8.06,16763741,p);for(let k=1;k<=3;k++)c(f+M*3.84*k,.024,l+4,.17,.012,3.7,15523554,p);if(l%40===-20||l%40===20)for(let k=0;k<3;k++){let R=f+M*(1.92+3.84*k);c(R,.027,l+4,.21,.012,3.8,14341599,p);for(let B of[-1,1])c(R+B*.32,.028,l+4-M*1.25,.22,.014,1.34,14341599,p+B*M*.56)}}}for(let{p:l,t:f}of xt){if(f.name==="테헤란로"&&f.highway==="primary")continue;let p=kt[f.highway];if(p)for(let T=1;T<l.length;T++){let M=l[T-1],k=l[T],R=M[0]-N(M[1]),B=k[0]-N(k[1]);if(R*B<0&&Math.max(Math.abs(R),Math.abs(B))<55||Math.abs(R)<17&&Math.abs(B)<17)continue;if(Math.abs(R)<17){let G=(Math.sign(B)*17-R)/(B-R);M=[M[0]+(k[0]-M[0])*G,M[1]+(k[1]-M[1])*G]}if(Math.abs(B)<17){let G=(Math.sign(R)*17-B)/(R-B);k=[k[0]+(M[0]-k[0])*G,k[1]+(M[1]-k[1])*G]}if(p<4)continue;let F=k[0]-M[0],L=k[1]-M[1],U=Math.hypot(F,L);if(U<.3)continue;let D=(G,q)=>[M[0]+(F*G+L*q)/U,M[1]+(L*G-F*q)/U];if(p>=8){let G=p>12?2:1;for(let q=0;q<G;q++){let H=G===1?0:q===0?-.133:.133;s(D(0,H),D(U,H),.109,.013,15773508,.026)}for(let q of[-1,1])if(U>12&&s(D(3,q*(p*.5-.184)),D(U-3,q*(p*.5-.184)),.114,.012,15255150,.019),p>=14)for(let H=2;H<U-4;H+=7.7)s(D(H,q*3.77),D(H+3.4,q*3.77),.153,.012,13881293,.022)}else if(p>5.8&&U>18)for(let G of[-1,1])s(D(3.3,G*(p*.5-.38)),D(U-3.3,G*(p*.5-.38)),.078,.009,14072948,.022)}}let x=16768707,d=i0(o,yt);for(let l of ue)for(let f=0;f<l.length;f+=2)Math.abs(l[f][0]-N(l[f][1]))>22&&!(l[f][0]>70&&l[f][0]<121&&l[f][1]>520&&l[f][1]<532)&&d(...l[f],1,!1);for(let{x:l,z:f,side:p,lamp:T}of $t)T?(o(l,4.86,f,.14,9.7,.14,3420491),o(l,1,f,.3,2,.3,3552840),o(l-p*1.67,9.6,f,3.45,.13,.16,4407386),c(l-p*3.25,9.48,f,1.64,.16,.4,16772820),b(l-p*3.25,9.48,f,7,5,16757096),c(l-p*.2,5,f,1.02,2.73,.14,p>0?14370408:2581384),c(l-p*.2,4.32,f,1.03,.15,.16,16776142)):d(l,f);n0({item:o,bright:c,glow:b,tree:d,chunk:r,canvasTexture:yt}),e0({item:o,bright:c,glow:b,tree:d});for(let[l,f]of zo)d(l,f,.779+.119*O(l),!1);for(let[l,f,p,T]of ko){let M=Math.floor(Math.max(p,T)/4.2);for(let k=0;k<M;k++){let R=(k+.5)/M-.5;d(l+(p>T?R*p:2*O(k+f)-1),f+(p>T?2*O(k+l)-1:R*T),1.01+.36*O(f+k*7),!1)}}for(let[l,f,p,T]of Ao){let[M,k]=xe(l,f);d(M,k,.69+.22*O(k),!1),o(M,.263,k,p-.18,.526,T-.16,5722970,Nt),o(M,.561,k,p,.126,T,9604746,Nt),o(M,.622,k,p-.19,.069,T-.19,2504235,Nt);for(let R of[-1,1]){let[B,F]=xe(l,f+R*T*.479);c(B,.467,F,p-.35,.044,.035,16765832,Nt);let L=Math.ceil(p/.46);for(let U=0;U<L;U++){let[D,G]=xe(l+(U-(L-1)*.5)*(p-.4)/L,f+(T*.5-.57)*R);d.shrub(D,.628,G,.78,.43+.42*O(U+l*24),.968,O(U+k)>.5?7709523:5797698,Nt)}}}m0({item:o,bright:c,glow:b,chunk:r,chunks:n,canvasTexture:yt});let y=["약국","사진","라멘","카페","의원","서점"].map((l,f)=>yt(160,432,(p,T,M)=>{p.fillStyle=["#f45374","#2e62df","#ff8548","#197776","#464da4","#872863"][f],p.fillRect(0,0,T,M),p.strokeStyle="white",p.lineWidth=4,p.strokeRect(8,8,T-16,M-16),p.font="bold 114px "+_t,p.fillStyle="white",p.textAlign="center",p.fillText(l[0],80,169),p.fillText(l[1],80,326)}));for(let l=-180;l<2840;l+=48)if(!ct.some(f=>Math.abs(f-l)<(f===2528?49:24)))for(let f of[-1,1]){let p=N(l)+f*21.38;if(Ue(p,l,1.23)||gt(p,l,.42))continue;let T=y[Math.floor(O(f*23+l)*y.length)];g(p,6.74,l,1.63,4.27,0,T),o(p,.44,l,.51,.88,.58,3425876),o(p,2.304,l,.115,4.608,.137,2304315),o(p,4.573,l,1.65,.068,.114,3290442);for(let M of[-1,1])o(p+M*.83,6.74,l,.034,4.324,.098,2568256);c(p,8.95,l,1.65,.051,.113,16762769)}let A=["Nonhyeon-ro","Eonju-ro","Seolleung-ro","Samseong-ro","Yeongdong-daero"],a=["역삼역","선릉역","삼성역"],z=["Yeoksam","Seolleung","Samseong"];for(let l of ct){let f=l===2528?38:18;for(let p of[-1,1]){let T=l+p*(f+1),M=N(T);for(let D=-17;D<=17;D++)c(M+D*.89,.071,T,.44,.03,4.3,14933216);c(M+p*7.95,.067,T+p*3.75,15.62,.022,.48,16183789);let k=M+p*16.64;o(k,4,T,.25,8,.25,3882319),o(M+p*9.5,7.26,T,14.4,.17,.19,3684169);let R=ct.indexOf(l),B=p>0?Math.floor((R-1)/2):Math.ceil((R+1)/2),F=a[B]?"↑ "+a[B]+"    "+Ot[R]+" ↔":"테헤란로    "+Ot[R]+" ↔",L=(a[B]?z[B]+" Stn":"Teheran-ro")+"     ·     "+A[R],U=b0(F,L,p>0?"#12604d":"#1b4d8e","#fffff8",1);U.userData.board=!0,o(M+p*9.34,7.348,T,6.864,1.665,.219,3489874),g(M+p*9.34,7.35,T+p*.126,6.745,1.58,p>0?0:Math.PI,U);for(let D of[3.98,14.69])o(M+p*D,6.48,T,2.45,.72,.44,1645099)}}for(let l of He)for(let f of l){let p=f.x0-f.d*17.21,T=f.at(-17.21),M=f.k+(f.k===2528?34.65:16.82)*f.d;o(p,2.974,M,.162,5.948,.177,3685713),o(p,5.921,(T+M)*.5,.144,.126,Math.abs(T-M)+1.19,3618378),o(p,5.67,T,.39,.737,1.927,1645099),c(f.x0-f.d*18.03,.047,f.at(-18.03),.33,.016,5.906,15920354)}let I=e==null?-1/0:8*Math.floor(e/8)-8,j={item:o,bright:c,chunk:r,chunks:n,canvasTexture:yt},E=e??-1/0,S=Ye(j,I,1/0,null,E);w(E);function P(l){if(l.wall.length){let f=new W,p=new ie(new Float32Array(l.wall),8);f.setAttribute("position",new Ut(p,3,0)),f.setAttribute("uv",new Ut(p,2,3)),f.setAttribute("tone",new Ut(p,3,5)),l.large.add(new _(f,_e)),l.wall=[]}for(let{geo:f,mat:p,below:T,objects:M}of l.props.values()){let k=new Ke(f,p,M.length);T&&k.layers.set(2),M.forEach(([R,B],F)=>{k.setMatrixAt(F,R),k.setColorAt(F,new et(B))}),f.userData.sparse&&l.lod.push({inst:k,geo:f}),l.group.add(k)}l.props.clear(),l.dense=void 0,l.group.parent||(l.group.name="street "+l.id,l.large.name="walls "+l.id,t.add(l.group,l.large))}for(let l of n.values())l.z>=E&&P(l);let C=(l,f,p,T,M)=>{v.visible=Math.abs(f-1834)<(p?764:510);let k=_e.uniforms.restored;T<2?k.value=-34:T>=4?k.value=2100:k.value=Math.min(2100,k.value+M*260);for(let R of n.values()){let B=Math.max(Math.abs(R.x-l)-110,Math.abs(R.z-f)-85);R.group.visible=B<(p?295:185);let F=!!p&&B<96;if(R.dense!==F){for(let{inst:L,geo:U}of R.lod)L.geometry=F?U:U.userData.sparse;R.dense=F}R.large.visible=B<(p?680:400)}};return C.steel=v,C.shrubs=l=>{l(d.shrub);for(let f of n.values())f.props.size&&f.z<730&&P(f)},C.extend=function*(){if(e==null)return;let l=e;for(let f=I;f>-512;f-=88){let p=f-88<=-512?-1/0:f-88;h(p,l),yield"buildings",Ye(j,p,f,S,1/0),yield"shops",l=p}w(),We(n,S),yield"labels";for(let f of n.values())f.group.parent&&!f.wall.length&&!f.props.size||(P(f),yield"instances");e=null},C}export{kt as a,T0 as b,Lo as c,Uo as d,Rt as e,$t as f,K as g,oe as h,Bs as i,js as j,De as k,Cs as l,C0 as m,E0 as n,Es as o,Fs as p,Ls as q,F0 as r,_o as s,Us as t,Ds as u,Gs as v,qs as w,Ns as x,Hs as y,Os as z,Xo as A,c0 as B,K0 as C,Ot as D,Zo as E,He as F,aa as G,na as H,ra as I,ka as J,b0 as K,Bn as L};
