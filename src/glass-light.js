// In a curved mirror, even distant office towers slide sideways as the viewer
// moves past. Ray-test a small set of actual local building bounds instead of
// drawing another camera. The rectangles approximate each main roof mass.
export const reflectors = [
  837196098, 74056379, 74056390, 85032870, 800177552, 471384881, 705120357, 475633208,
]
export function glassViews(buildings, ids = reflectors) {
  const walls = new Float32Array(4 * ids.length),
    heights = new Float32Array(ids.length)
  for (const b of buildings) {
    const i = ids.indexOf(b.id)
    if (i < 0) continue
    walls.set([b.left, b.top, b.right, b.bottom], 4 * i)
    heights[i] = b.h
  }
  return { walls: { value: walls }, heights: { value: heights } }
}
export const reflection = `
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
`
export const glassLight =
  reflection +
  `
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
`
