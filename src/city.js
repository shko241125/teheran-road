import { canvasTexture, haloTexture } from './surface.js'
export { canvasTexture, haloTexture }
import { beds, roundBeds } from './grove-plan.js'
import { hallPoint, atriumYaw, planters } from './steel-plan.js'
import { furnishCourt } from './glass-court.js'
import { furnishSquare } from './square.js'
import { avenueTrees } from './canopy.js'
import { districts } from './landmarks.js'
import { names, facadeSeed } from './tower-plan.js'
import { night, airShader, feeder } from './weather.js'
import { crossLanes, names as streetNames } from './junctions.js'
import { boulevardAtlas } from './boulevard-atlas.js'
import * as T from 'three'
import { buildings, roads, blocked, bearing, crossings, center, hash, parks } from './world.js'
import { furnishTransit } from './transit.js'
import { occupiedStreet, avenueProps } from './transit-layout.js'
import { furnishBlocks, finishShops } from './shops.js'
import { roadWidth } from './ground.js'
import { finish, noise } from './sky.js'
const facade = new T.ShaderMaterial({
  uniforms: { night, feeder, restored: { value: 0 } },
  side: T.DoubleSide,
  vertexShader: `
 attribute vec3 tone;
 varying vec3 P,D;
 varying vec2 U;
 void main(){P=position;D=tone;U=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
 `,
  fragmentShader:
    `
 varying vec3 P,D;
 uniform float restored;
 uniform vec3 feeder;
 varying vec2 U;
 ` +
    airShader +
    noise +
    `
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
 ` +
    finish,
})
const faceFont = 'Arial, "Apple SD Gothic Neo", sans-serif'
export function signTexture(title, small, background, ink = '#fff', type = 0) {
  return canvasTexture(768, 192, (c, w, h) => {
    c.fillStyle = background
    c.fillRect(0, 0, w, h)
    c.fillStyle = ink
    c.textAlign = 'center'
    c.font = '900 ' + (small ? 86 : 106) + 'px ' + faceFont
    c.fillText(title, w / 2, small ? 101 : 131, 714)
    if (small) {
      c.font = 'bold 44px ' + faceFont
      c.fillText(small, w / 2, 160, 720)
    }
    if (type) {
      c.fillRect(0, 0, w, 6)
      c.fillRect(0, h - 6, w, 6)
    }
  })
}
const cube = new T.BoxGeometry(),
  flat = new T.PlaneGeometry()
const basic = new T.MeshBasicMaterial(),
  lit = new T.MeshLambertMaterial()
const pavement = new T.MeshLambertMaterial()
pavement.onBeforeCompile = (shader) => {
  shader.vertexShader =
    'varying vec3 ground; varying vec2 paving;\n' +
    shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nground=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;paving=vec2(position.x*6.94+3.47,position.z*8.1);'
    )
  shader.fragmentShader =
    'varying vec3 ground;varying vec2 paving;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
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
 #include <opaque_fragment>`
    )
}
const glowMat = new T.MeshBasicMaterial({
  map: haloTexture(),
  blending: T.AdditiveBlending,
  depthWrite: false,
  transparent: true,
  side: T.DoubleSide,
})
const shopList = [
  ['밤  산  책', 'COFFEE  &  BOOKS', '#121328', '#ffc483'],
  ['한빛은행', 'HANBIT   BANK', '#174b9b', '#97eeff'],
  ['24  편의점', 'OPEN   ALL   NIGHT', '#196456', '#c6ffe9'],
  ['모아약국', '+    PHARMACY', '#e8ffff', '#e33342'],
  ['소담국수', '소고기  ·  비빔국수', '#902441', '#ffd795'],
  ['우주통신', 'U J U    M O B I L E', '#6f2aa4', '#ffcef5'],
  ['도시사진관', 'S E O U L   S T U D I O', '#1b2943', '#7ae8ff'],
  ['모  래  달', 'KOREAN   DINING', '#fbaf50', '#201935'],
]
function billboard(i) {
  return canvasTexture(512, 768, (c, w, h) => {
    const pal = [
      ['#231146', '#db4499', '#ffbb73'],
      ['#011047', '#085ec8', '#51fcdd'],
      ['#3a0f1d', '#fb4e30', '#ffcd35'],
    ][i % 3]
    let grad = c.createLinearGradient(0, 0, w * 0.42, h)
    pal.forEach((v, j) => grad.addColorStop(j * 0.5, v))
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
    c.fillStyle = pal[2]
    c.beginPath()
    c.arc(292, 370, 179, 0, 7)
    c.fill()
    for (let j = 0; j < 53; j++) {
      c.fillStyle = pal[0]
      c.fillRect(0, 365 + j * 10, w, 1 + j * 0.24)
    }
    c.fillStyle = '#fff'
    c.font = 'italic 1000 102px ' + faceFont
    c.fillText(['AFTER', 'NEON', 'SOLAR'][i % 3], 26, 124, 452)
    c.font = 'bold 36px ' + faceFont
    c.fillText(['서울의 밤', '도시의 파동', '내일의 빛'][i % 3], 32, 179)
    c.font = 'bold 40px ' + faceFont
    c.fillText('S E O U L     /     0' + (i + 1), 35, 714)
  })
}
export function buildCity(scene, seam = null) {
  const chunks = new Map(),
    dummy = new T.Object3D()
  const signs = shopList.map((s) => signTexture(...s)),
    ads = [0, 1, 2].map(billboard)
  function chunk(x, z) {
    const id = Math.floor(z / 170) * 100 + Math.floor(x / 220)
    if (!chunks.has(id))
      chunks.set(id, {
        id,
        x: Math.floor(x / 220) * 220 + 110,
        z: Math.floor(z / 170) * 170 + 85,
        wall: [],
        lod: [],
        props: new Map(),
        group: new T.Group(),
        large: new T.Group(),
      })
    return chunks.get(id)
  }
  function item(x, y, z, w, h, d, color, ry = 0, geo = cube, mat = lit, rx = 0, rz = 0) {
    dummy.position.set(x, y, z)
    dummy.rotation.set(rx, ry, rz, 'YXZ')
    dummy.scale.set(w, h, d)
    dummy.updateMatrix()
    let props = chunk(x, z).props,
      below = y < 0 && y + h * 0.5 < 0.018 && x > 142 && x < 220 && z > 2410 && z < 2451,
      k = (geo.id * 100000 + mat.id) * 2 + Number(below)
    if (!props.has(k)) props.set(k, { geo, mat, below, objects: [] })
    props.get(k).objects.push([dummy.matrix.clone(), color])
  }
  const bright = (x, y, z, w, h, d, c, r = 0) => item(x, y, z, w, h, d, c, r, cube, basic)
  const glow = (x, y, z, w, h, c, r = 0) => item(x, y, z, w, h, 1, c, r, flat, glowMat)
  const { sign, finish: finishAtlas } = boulevardAtlas(canvasTexture, chunk, chunks)
  function segment(a, b, w, h, col, y = 0, mat = basic) {
    let dx = b[0] - a[0],
      dz = b[1] - a[1],
      d = Math.hypot(dx, dz)
    if (d > 0.01)
      item((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, w, h, d + 0.026, col, Math.atan2(dx, dz), cube, mat)
  }
  const steel = new T.Group()
  steel.name = 'Teheran • steel towers'
  scene.add(steel)
  districts(buildings, chunk, facade.uniforms.restored, { item, bright, glow, steel })
  function exteriors(low, high) {
    for (const { x, z, w, d, h, p, id, top, bottom, left, right, levels, use, year } of buildings) {
      // The south-facing sign extends 32 cm beyond a plot. Include
      // buildings whose last decal crosses the band boundary.
      if (bottom + 0.32 < low || bottom + 0.32 >= high) continue
      if (names.has(id)) continue
      let group = chunk(x, z),
        wall = group.wall,
        seed = facadeSeed(id, hash(id), year)
      const storeys = (levels || Math.max(1, Math.round(h / (3.35 + ((seed * 63) % 1))))) * 8 + use
      function vertex(a, y, u, side) {
        wall.push(a[0], y, a[1], u, storeys, seed, side, h)
      }
      for (let j = 1; j < p.length; j++) {
        let a = p[j - 1],
          b = p[j],
          len = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (len < 0.04) continue
        let side = Math.atan2(b[1] - a[1], b[0] - a[0])
        vertex(a, 0, 0, side)
        vertex(b, 0, len, side)
        vertex(b, h, len, side)
        vertex(a, 0, 0, side)
        vertex(b, h, len, side)
        vertex(a, h, 0, side)
      }
      for (const face of T.ShapeUtils.triangulateShape(
        p.slice(0, -1).map((v) => new T.Vector2(...v)),
        []
      ))
        for (let j of face) vertex(p[j], h, 0, -10)
      if (h > 34) {
        item(x, h + 0.96, z, w * 0.37, 2, d * 0.34, 0x353849)
        if (h > 75) {
          bright(x, h + 4, z, 0.21, 7, 0.21, 0x423746)
          bright(x, h + 7.54, z, 0.5, 0.5, 0.5, 0xff3043)
          glow(x, h + 7.6, z, 3, 3, 0xff3232)
        }
      }
      if (use !== 3 && use !== 4 && h > 6.3 && Math.abs(x - center(z)) < 95 && d > 10 && w > 9) {
        let s = Math.sign(x - center(z)),
          base = s > 0 ? left : right
        let px = base - s * 0.22
        if (Math.abs(px - center(z)) < 62) {
          sign(px, 5.1, z, Math.min(13, d * 0.85), 2.32, (-s * Math.PI) / 2, signs[id % 8])
          if (d > 27)
            sign(
              px,
              5.3,
              z + d * 0.33,
              Math.min(10, d * 0.29),
              2.1,
              (-s * Math.PI) / 2,
              signs[(id + 1) % 8]
            )
          if (h > 24 && w > 14 && seed > 0.46) {
            let wid = Math.min(w * 0.7, 14)
            sign(
              x - s * w * 0.11,
              9 + wid * 0.75,
              bottom + 0.32,
              wid,
              wid * 1.5,
              0,
              ads[Math.abs(Math.floor(z / 80) % 3)]
            )
          }
        }
      }
    }
  }
  exteriors(seam ?? -Infinity, Infinity)
  // Filled road margins meet a single continuous wet pavement.
  for (let z = -340; z < 3020; z += 8) {
    const x = center(z + 4),
      ry = -bearing(z + 4),
      junction = crossings.some((k) => Math.abs(k - z - 4) < (k === 2528 ? 40 : 19))
    if (junction) continue
    for (let s of [-1, 1]) {
      item(x + s * 19.67, 0.082, z + 4, 6.94, 0.16, 8.1, 0x747282, ry, cube, pavement)
      bright(x + s * 16.12, 0.08, z + 4, 0.24, 0.17, 8.08, 0x969094, ry)
      bright(x + s * 0.18, 0.025, z + 4, 0.128, 0.015, 8.06, 0xfab52e, ry)
      bright(x + s * 15.81, 0.021, z + 4, 0.14, 0.015, 8.06, 0xffcb5d, ry)
      for (let l = 1; l <= 3; l++) bright(x + s * 3.84 * l, 0.024, z + 4, 0.17, 0.012, 3.7, 0xecdee2, ry)
      if (z % 40 === -20 || z % 40 === 20) {
        for (let l = 0; l < 3; l++) {
          let px = x + s * (1.92 + 3.84 * l)
          bright(px, 0.027, z + 4, 0.21, 0.012, 3.8, 0xdad5df, ry)
          for (let r of [-1, 1])
            bright(px + r * 0.32, 0.028, z + 4 - s * 1.25, 0.22, 0.014, 1.34, 0xdad5df, ry + r * s * 0.56)
        }
      }
    }
  }
  for (const { p, t } of roads) {
    if (t.name === '테헤란로' && t.highway === 'primary') continue
    const width = roadWidth[t.highway]
    if (!width) continue
    for (let j = 1; j < p.length; j++) {
      let a = p[j - 1],
        b = p[j]
      let da = a[0] - center(a[1]),
        db = b[0] - center(b[1])
      if (da * db < 0 && Math.max(Math.abs(da), Math.abs(db)) < 55) continue
      if (Math.abs(da) < 17 && Math.abs(db) < 17) continue
      if (Math.abs(da) < 17) {
        let f = (Math.sign(db) * 17 - da) / (db - da)
        a = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
      }
      if (Math.abs(db) < 17) {
        let f = (Math.sign(da) * 17 - db) / (da - db)
        b = [b[0] + (a[0] - b[0]) * f, b[1] + (a[1] - b[1]) * f]
      }
      if (width < 4) continue
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        len = Math.hypot(dx, dz)
      if (len < 0.3) continue
      const side = (u, r) => [a[0] + (dx * u + dz * r) / len, a[1] + (dz * u - dx * r) / len]
      if (width >= 8) {
        const count = width > 12 ? 2 : 1
        for (let i = 0; i < count; i++) {
          const r = count === 1 ? 0 : i === 0 ? -0.133 : 0.133
          segment(side(0, r), side(len, r), 0.109, 0.013, 0xf0af44, 0.026)
        }
        for (let s of [-1, 1]) {
          if (len > 12)
            segment(
              side(3, s * (width * 0.5 - 0.184)),
              side(len - 3, s * (width * 0.5 - 0.184)),
              0.114,
              0.012,
              0xe8c66e,
              0.019
            )
          if (width >= 14)
            for (let u = 2; u < len - 4; u += 7.7)
              segment(side(u, s * 3.77), side(u + 3.4, s * 3.77), 0.153, 0.012, 0xd3cfcd, 0.022)
        }
      } else if (width > 5.8 && len > 18) {
        for (let s of [-1, 1])
          segment(
            side(3.3, s * (width * 0.5 - 0.38)),
            side(len - 3.3, s * (width * 0.5 - 0.38)),
            0.078,
            0.009,
            0xd6bc74,
            0.022
          )
      }
    }
  }
  const light = 0xffdec3
  const tree = avenueTrees(item, canvasTexture)
  for (const p of parks)
    for (let i = 0; i < p.length; i += 2)
      if (
        Math.abs(p[i][0] - center(p[i][1])) > 22 &&
        !(p[i][0] > 70 && p[i][0] < 121 && p[i][1] > 520 && p[i][1] < 532)
      )
        tree(...p[i], 1, false)
  for (const { x, z, side: s, lamp } of avenueProps) {
    if (lamp) {
      item(x, 4.86, z, 0.14, 9.7, 0.14, 0x34314b)
      item(x, 1, z, 0.3, 2, 0.3, 0x363648)
      item(x - s * 1.67, 9.6, z, 3.45, 0.13, 0.16, 0x43405a)
      bright(x - s * 3.25, 9.48, z, 1.64, 0.16, 0.4, 0xffeed4)
      glow(x - s * 3.25, 9.48, z, 7, 5, 0xffb168)
      bright(x - s * 0.2, 5, z, 1.02, 2.73, 0.14, s > 0 ? 0xdb4668 : 0x276388)
      bright(x - s * 0.2, 4.32, z, 1.03, 0.15, 0.16, 0xfffbce)
    } else tree(x, z)
  }
  furnishSquare({ item, bright, glow, tree, chunk, canvasTexture })
  furnishCourt({ item, bright, glow, tree })
  for (const [x, z] of roundBeds) tree(x, z, 0.779 + 0.119 * hash(x), false)
  for (const [x, z, w, d] of beds) {
    const count = Math.floor(Math.max(w, d) / 4.2)
    for (let i = 0; i < count; i++) {
      const shift = (i + 0.5) / count - 0.5
      tree(
        x + (w > d ? shift * w : 2 * hash(i + z) - 1),
        z + (w > d ? 2 * hash(i + x) - 1 : shift * d),
        1.01 + 0.36 * hash(z + i * 7),
        false
      )
    }
  }
  // Keep every planter and the base of its tree in the same place even
  // with the detailed hall module still in flight.
  for (const [u, d, w, l] of planters) {
    const [x, z] = hallPoint(u, d)
    tree(x, z, 0.69 + 0.22 * hash(z), false)
    item(x, 0.263, z, w - 0.18, 0.526, l - 0.16, 0x57535a, atriumYaw)
    item(x, 0.561, z, w, 0.126, l, 0x928e8a, atriumYaw)
    item(x, 0.622, z, w - 0.19, 0.069, l - 0.19, 0x26362b, atriumYaw)
    for (const side of [-1, 1]) {
      const [a, b] = hallPoint(u, d + side * l * 0.479)
      bright(a, 0.467, b, w - 0.35, 0.044, 0.035, 0xffd388, atriumYaw)
      const n = Math.ceil(w / 0.46)
      for (let j = 0; j < n; j++) {
        const [px, pz] = hallPoint(u + ((j - (n - 1) * 0.5) * (w - 0.4)) / n, d + (l * 0.5 - 0.57) * side)
        tree.shrub(
          px,
          0.628,
          pz,
          0.78,
          0.43 + 0.42 * hash(j + u * 24),
          0.968,
          hash(j + z) > 0.5 ? 0x75a353 : 0x587742,
          atriumYaw
        )
      }
    }
  }
  furnishTransit({ item, bright, glow, chunk, chunks, canvasTexture })
  // Original street furniture and shop blades along the two main sidewalks.
  const blades = ['약국', '사진', '라멘', '카페', '의원', '서점'].map((word, i) =>
    canvasTexture(160, 432, (c, w, h) => {
      c.fillStyle = ['#f45374', '#2e62df', '#ff8548', '#197776', '#464da4', '#872863'][i]
      c.fillRect(0, 0, w, h)
      c.strokeStyle = 'white'
      c.lineWidth = 4
      c.strokeRect(8, 8, w - 16, h - 16)
      c.font = 'bold 114px ' + faceFont
      c.fillStyle = 'white'
      c.textAlign = 'center'
      c.fillText(word[0], 80, 169)
      c.fillText(word[1], 80, 326)
    })
  )
  for (let z = -180; z < 2840; z += 48) {
    if (crossings.some((k) => Math.abs(k - z) < (k === 2528 ? 49 : 24))) continue
    for (let s of [-1, 1]) {
      let x = center(z) + s * 21.38
      if (occupiedStreet(x, z, 1.23) || blocked(x, z, 0.42)) continue
      const tex = blades[Math.floor(hash(s * 23 + z) * blades.length)]
      sign(x, 6.74, z, 1.63, 4.27, 0, tex)
      item(x, 0.44, z, 0.51, 0.88, 0.58, 0x344654)
      item(x, 2.304, z, 0.115, 4.608, 0.137, 0x23293b)
      item(x, 4.573, z, 1.65, 0.068, 0.114, 0x32354a)
      for (const side of [-1, 1]) item(x + side * 0.83, 6.74, z, 0.034, 4.324, 0.098, 0x273040)
      bright(x, 8.95, z, 1.65, 0.051, 0.113, 0xffc791)
    }
  }
  const streetLatin = ['Nonhyeon-ro', 'Eonju-ro', 'Seolleung-ro', 'Samseong-ro', 'Yeongdong-daero']
  const main = ['역삼역', '선릉역', '삼성역'],
    stations = ['Yeoksam', 'Seolleung', 'Samseong']
  for (let k of crossings) {
    let m = k === 2528 ? 38 : 18
    for (let s of [-1, 1]) {
      const z = k + s * (m + 1),
        x = center(z)
      for (let j = -17; j <= 17; j++) bright(x + j * 0.89, 0.071, z, 0.44, 0.03, 4.3, 0xe3dce0)
      bright(x + s * 7.95, 0.067, z + s * 3.75, 15.62, 0.022, 0.48, 0xf6f1ed)
      const p = x + s * 16.64
      item(p, 4, z, 0.25, 8, 0.25, 0x3b3d4f)
      item(x + s * 9.5, 7.26, z, 14.4, 0.17, 0.19, 0x383749)
      const i = crossings.indexOf(k)
      const next = s > 0 ? Math.floor((i - 1) / 2) : Math.ceil((i + 1) / 2)
      const title = main[next]
        ? '↑ ' + main[next] + '    ' + streetNames[i] + ' ↔'
        : '테헤란로    ' + streetNames[i] + ' ↔'
      const label = (main[next] ? stations[next] + ' Stn' : 'Teheran-ro') + '     ·     ' + streetLatin[i]
      const board = signTexture(title, label, s > 0 ? '#12604d' : '#1b4d8e', '#fffff8', 1)
      board.userData.board = true
      item(x + s * 9.34, 7.348, z, 6.864, 1.665, 0.219, 0x354052)
      sign(x + s * 9.34, 7.35, z + s * 0.126, 6.745, 1.58, s > 0 ? 0 : Math.PI, board)
      for (const l of [3.98, 14.69]) {
        item(x + s * l, 6.48, z, 2.45, 0.72, 0.44, 0x191a2b)
      }
    }
  }
  for (const lanes of crossLanes)
    for (const r of lanes) {
      const x = r.x0 - r.d * 17.21,
        z = r.at(-17.21),
        edge = r.k + (r.k === 2528 ? 34.65 : 16.82) * r.d
      item(x, 2.974, edge, 0.162, 5.948, 0.177, 0x383d51)
      item(x, 5.921, (z + edge) * 0.5, 0.144, 0.126, Math.abs(z - edge) + 1.19, 0x37364a)
      item(x, 5.67, z, 0.39, 0.737, 1.927, 0x191a2b)
      bright(r.x0 - r.d * 18.03, 0.047, r.at(-18.03), 0.33, 0.016, 5.906, 0xf2ece2)
    }
  // A storefront deduplication bin is eight metres wide. Split only
  // between bins. Reuse the same two texture atlases in both passes.
  const shopLine = seam == null ? -Infinity : 8 * Math.floor(seam / 8) - 8
  const storefronts = { item, bright, chunk, chunks, canvasTexture }
  const boundary = seam ?? -Infinity
  const shopMat = furnishBlocks(storefronts, shopLine, Infinity, null, boundary)
  finishAtlas(boundary)
  function commit(c) {
    if (c.wall.length) {
      const geo = new T.BufferGeometry(),
        data = new T.InterleavedBuffer(new Float32Array(c.wall), 8)
      geo.setAttribute('position', new T.InterleavedBufferAttribute(data, 3, 0))
      geo.setAttribute('uv', new T.InterleavedBufferAttribute(data, 2, 3))
      geo.setAttribute('tone', new T.InterleavedBufferAttribute(data, 3, 5))
      c.large.add(new T.Mesh(geo, facade))
      c.wall = []
    }
    for (const { geo, mat, below, objects } of c.props.values()) {
      const inst = new T.InstancedMesh(geo, mat, objects.length)
      if (below) inst.layers.set(2)
      objects.forEach(([m, color], i) => {
        inst.setMatrixAt(i, m)
        inst.setColorAt(i, new T.Color(color))
      })
      if (geo.userData.sparse) c.lod.push({ inst, geo })
      c.group.add(inst)
    }
    c.props.clear()
    c.dense = undefined
    if (!c.group.parent) {
      c.group.name = 'street ' + c.id
      c.large.name = 'walls ' + c.id
      scene.add(c.group, c.large)
    }
  }
  for (const c of chunks.values()) if (c.z >= boundary) commit(c)
  const draw = (x, z, quality, stage, dt) => {
    steel.visible = Math.abs(z - 1834) < (quality ? 764 : 510)
    let power = facade.uniforms.restored
    if (stage < 2) power.value = -34
    else if (stage >= 4) power.value = 2100
    else power.value = Math.min(2100, power.value + dt * 260)
    for (const c of chunks.values()) {
      let d = Math.max(Math.abs(c.x - x) - 110, Math.abs(c.z - z) - 85)
      c.group.visible = d < (quality ? 295 : 185)
      const dense = !!quality && d < 96
      if (c.dense !== dense) {
        for (const { inst, geo } of c.lod) inst.geometry = dense ? geo : geo.userData.sparse
        c.dense = dense
      }
      c.large.visible = d < (quality ? 680 : 400)
    }
  }
  draw.steel = steel
  draw.shrubs = (plant) => {
    plant(tree.shrub)
    for (const c of chunks.values()) if (c.props.size && c.z < 730) commit(c)
  }
  draw.extend = function* () {
    if (seam == null) return
    // Start nearest the camera and stop only between complete storefront
    // bins. Accumulate the west in the same instance buffers as a full load.
    let ceiling = seam
    for (let high = shopLine; high > -512; high -= 88) {
      const low = high - 88 <= -512 ? -Infinity : high - 88
      exteriors(low, ceiling)
      yield 'buildings'
      furnishBlocks(storefronts, low, high, shopMat, Infinity)
      yield 'shops'
      ceiling = low
    }
    finishAtlas()
    finishShops(chunks, shopMat)
    yield 'labels'
    for (const c of chunks.values()) {
      if (c.group.parent && !c.wall.length && !c.props.size) continue
      commit(c)
      yield 'instances'
    }
    seam = null
  }
  return draw
}
