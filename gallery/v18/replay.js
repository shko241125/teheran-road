const el=id=>document.getElementById(id)
if(location.protocol!=='file:')el('launch').href=location.pathname.includes('/showcase/')?'../../../index.html':'../../play/'
const colors=['#ff9274','#ceff50']
const tracks=Array.from(document.querySelectorAll('.lane'))
const tabs=[...document.querySelectorAll('nav button')]
const scenes=[
 {key:5,scale:10,y:[-10,20],unit:'한 단계에서 움직인 거리 · mm',formatter:v=>v.toFixed(1)+' mm',initial:84,why:'언주로 앞 정체 구간의 마지막 4초입니다. 주황색 선이 0 아래로 내려간 곳에서 차가 뒤로 밀렸습니다. 18판은 앞차가 멈추기 전에 속도를 낮춰 범퍼 사이에 여유를 둡니다.'},
 {key:4,scale:100,y:[0,140],unit:'속도 · km/h',formatter:v=>v.toFixed(1)+' km/h',initial:87,why:'삼성역 출발 직후 앞차에 가까워지는 구간입니다. 17판은 충돌 순간 속도가 급격히 줄었습니다. 18판은 두 차의 속도 차이를 보고 앞차와 같은 속도에 맞춥니다.'},
 {key:2,scale:1000,y:[0,16],unit:'도로 중앙에서 오른쪽 거리 · m',formatter:v=>v.toFixed(2)+' m',initial:286,why:'선릉역 정차 지점 70m 앞에서 두 기록을 맞췄습니다. 17판은 마지막 한 단계에서 오른쪽으로 7.76m 옮겨졌습니다. 18판은 오른쪽 차로에 곡선으로 진입해 천천히 섭니다.'},
 {key:4,scale:100,y:[-50,200],unit:'속도 · km/h',formatter:v=>v.toFixed(1)+' km/h',initial:321,why:'삼성역에서 47.95초 기다렸다가 출발해 삼성로의 적신호를 만나는 구간입니다. 18판은 자유 주행에서 조향 보조를 켜면 정지선 앞에서 기다립니다. 가속을 유지하면 녹색 신호에 출발합니다.'}
]
let mode=0,index=0,end=0,run=false,began=0,at=0
const whole=(x,a,b)=>Math.max(a,Math.min(b,Math.round(x)))
const row=(j,n=index)=>{const trace=drives[j][mode];return trace[Math.min(n,trace.length-1)]}
const value=r=>r[scenes[mode].key]/scenes[mode].scale
function context(target){
 const {width:w,height:h}=target.getBoundingClientRect()
 const scale=Math.min(2,window.devicePixelRatio||1)
 if(target.width!==Math.round(w*scale)||target.height!==Math.round(h*scale)){
  target.width=Math.round(w*scale);target.height=Math.round(h*scale)
 }
 const ctx=target.getContext('2d')
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h)
 return {ctx,w,h}
}
function rect(c,x,y,w,h,r,color){
 c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function vehicle(c,x,y,heading,shade,brake){
 c.save();c.translate(x,y);c.rotate(heading)
 rect(c,-1.03,-2.27,2.11,4.72,.54,'#01060cb0')
 for(const d of [-1,1]){
  for(const t of [-1.47,1.44])rect(c,d*.97-.102,t-.37,.204,.74,.065,'#050712')
  rect(c,d*1.04-.14,-.99,.28,.16,.06,shade)
 }
 rect(c,-.965,-2.31,1.93,4.62,.49,shade)
 rect(c,-.84,-1.16,1.68,2.84,.55,'#152334')
 rect(c,-.69,-.47,1.38,1.39,.32,shade)
 rect(c,-.62,-.34,1.24,.94,.24,'#1b3542')
 for(const d of [-1,1]){
  rect(c,d*.61-.21,-2.19,.42,.19,.08,'#f3feff')
  rect(c,d*.6-.22,2.01,.44,.19,.06,brake?'#ff1642':'#bb3c48')
 }
 if(brake)rect(c,-.38,1.68,.76,.105,.04,'#ff1840')
 c.restore()
}
function map(target,j){
 const {ctx:c,w,h}=context(target),r=row(j)
 const k=Math.min(h/17,(w-14)/16.6)
 const x=w/2-7.68*k,y=h*.708,z=r[1]/1000
 const place=lane=>x+k*lane, dist=u=>y-k*(z-u)
 c.fillStyle='#0b1320';c.fillRect(0,0,w,h)
 c.fillStyle='#232d3d';c.fillRect(x,0,15.36*k,h)
 c.strokeStyle='#8c99a8';c.lineWidth=1
 for(let i=0;i<=4;i++){
  const px=place(i*3.84)
  c.setLineDash(i>0&&i<4?[2.45*k,3*k]:[])
  c.lineDashOffset=-dist(0)
  c.strokeStyle=i===0?'#d7ac65':i===4?'#bac7d0':'#718092'
  c.beginPath();c.moveTo(px,0);c.lineTo(px,h);c.stroke()
 }
 c.setLineDash([])
 c.save();c.translate(x,y);c.scale(k,k)
 if(mode===2){
  c.fillStyle='#65e4ff24';c.fillRect(11.52,-z+1254-3,3.84,6)
  c.strokeStyle='#85e8ff';c.lineWidth=.08;c.strokeRect(11.8,-z+1254-2.9,3.28,5.8)
 }
 if(mode===3){
  c.fillStyle='#fff9e1';c.fillRect(0,-z+1935.6,15.36,.41)
  for(let i=0;i<13;i++){c.fillStyle='#738295';c.fillRect(.31+i*1.2,-z+1930,.57,3.7)}
  c.fillStyle='#ff827944';c.fillRect(0,-z+1902,15.36,20)
 }
 c.beginPath()
 for(let n=0;n<=index;n++){
  const t=row(j,n)
  c.lineTo(t[2]/1000,t[1]/1000-z)
 }
 c.lineWidth=.16;c.strokeStyle=colors[j]+'ae';c.stroke()
 if(r[7]<36000)vehicle(c,r[8]/1000,-r[7]/1000,0,'#8ca8c9',mode===0)
 vehicle(c,r[2]/1000,0,r[3]/10000,colors[j],r[9])
 c.restore()
}
function plot(){
 const {ctx:c,w,h}=context(el('chart'))
 const [lo,hi]=scenes[mode].y
 const xx=n=>35+(w-40)*n/end,yy=v=>9+(h-19)*(hi-v)/(hi-lo)
 c.font='11px ui-monospace,monospace';c.textAlign='right';c.textBaseline='middle'
 for(const tick of [...new Set([lo,0,hi,(hi+Math.max(lo,0))/2])]){
  c.fillStyle='#b8c3d1';c.fillText(tick,29,yy(tick))
  c.fillStyle=tick===0?'#657a91':'#233043';c.fillRect(35,yy(tick),w-40,1)
 }
 for(let j=0;j<=1;j++){
  c.beginPath();c.strokeStyle=colors[j];c.lineWidth=1.85
  for(let n=0;n<=end;n++)c.lineTo(xx(n),yy(value(row(j,n))))
  c.stroke()
 }
 c.fillStyle='#fff';c.fillRect(xx(index)-.5,0,1,h)
 for(let j=0;j<=1;j++){
  c.beginPath();c.arc(xx(index),yy(value(row(j))),4,0,Math.PI*2)
  c.fillStyle=colors[j];c.fill()
 }
}
function paint(){
 for(const [j,t] of tracks.entries()){
  map(t.querySelector('canvas'),j)
  t.querySelector('output').value=scenes[mode].formatter(value(row(j)))
 }
 el('slider').value=index
 el('time').value=(index/60).toFixed(2)+'초'
 plot()
}
function pause(){
 run=false;el('play').textContent='재생'
}
function step(n){
 pause();index=whole(n,0,end);paint()
}
function play(){
 if(run)return pause()
 if(index>=end)index=0
 began=performance.now();at=index;run=true
 el('play').textContent='정지';requestAnimationFrame(tick)
}
function tick(t){
 if(!run)return
 const n=whole(at+(t-began)*.06*Number(el('rate').value),0,end)
 if(n!==index){index=n;paint()}
 if(index>=end)pause()
 else requestAnimationFrame(tick)
}
function scene(i){
 mode=i
 end=Math.max(drives[0][i].length,drives[1][i].length)-1
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 el('slider').max=end
 const s=scenes[i];el('unit').textContent=s.unit;el('why').textContent=s.why
 for(const [j,t] of tracks.entries()){
  const rows=drives[j][i]
  const metric=[
    ['뒤로 밀림',rows.filter(r=>r[5]<0).length+'회'],
    ['최대 속도 감소',Math.max(...rows.map((r,k)=>k?(rows[k-1][4]-r[4])/100:0)).toFixed(1)+' km/h'],
    ['최대 옆밀림',(Math.max(...rows.map(r=>Math.abs(r[6])))/1000).toFixed(3)+' m'],
    ['최저 속도',Math.min(...rows.map(r=>r[4]/100)).toFixed(1)+' km/h']
  ][i]
  const b=document.createElement('b');b.textContent=metric[1];t.querySelector('.caption').replaceChildren(metric[0],b)
 }
 step(s.initial)
}
tabs.forEach((b,i)=>b.onclick=()=>scene(i))
el('play').onclick=play
el('back').onclick=()=>step(index-1)
el('forward').onclick=()=>step(index+1)
el('rate').onchange=()=>{began=performance.now();at=index}
el('slider').oninput=e=>step(Number(e.target.value))
el('chart').onclick=e=>step((e.offsetX-35)/(e.currentTarget.clientWidth-40)*end)
window.addEventListener('resize',paint)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
scene(0)
