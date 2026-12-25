import * as T from 'three'
import { night, weather, feeder, airShader, letterLights } from './weather.js'
import { finish, noise } from './glsl.js'
import { glassLetters } from './glass-sign.js'
import { glassViews, glassLight } from './glass-light.js'
import { glassPoint, glassSpan } from './glass-plan.js'
import { names, stacks } from './tower-plan.js'
import { hash } from './world.js'

// Each district is a single batch, including the animated atrium corner.
// Packed data holds the facade tangent, glass type, slab spacing and span.
function towerMaterial(restored, buildings) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { night, weather, feeder, restored, letterLights, ...glassViews(buildings) },
    vertexShader: `
   attribute vec4 layoutInfo;
   attribute vec2 extent;
   varying vec4 F;
   varying vec3 P;
   varying vec2 U,B;
   void main(){
      F=layoutInfo;P=position;U=uv;B=extent;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }
 `,
    fragmentShader:
      airShader +
      noise +
      `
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
   ` +
      glassLight +
      `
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
     bool champagne=kind==5.;
     bool crown=kind==6.;
     bool lobby=kind==7.;
     bool trade=kind==0.;
     bool steel=kind==2.;
     bool deep=kind==8.;
     float pitch=granite?2.45:(trade?1.25:(lobby?2.31:(champagne?1.94:1.618)));
     float bays=max(1.,floor(B.x/pitch+.5));
     vec2 grid=vec2(U.x*bays/max(.01,B.x),level/F.z);
     vec2 cell=floor(grid);
     float floorline=stripe(grid.y,granite?.178:(steel?.074:.043));
     float jamb=stripe(grid.x,granite?.122:(champagne?.071:.033));
     float seam=stripe(grid.x/4.,champagne?.03:.011);
     float ribbon=stripe(grid.y-.245,.014);
     float edge=min(U.x,B.x-U.x);
     float room=H(cell+seed*37.);
     float floorSeed=H(vec2(cell.y,seed*32.));
     float row=H(vec2(floor(cell.x*.153),cell.y)+seed*17.);
     vec3 tint=vec3(.176,.37,.477);
     if(trade)tint=vec3(.239,.394,.558);
     if(steel)tint=vec3(.145,.417,.401);
     if(kind==3.)tint=vec3(.127,.324,.453);
     if(champagne)tint=vec3(.236,.353,.446);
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
     if(champagne)rail=mix(vec3(.85,.726,.54),vec3(.72,.461,.21),night);
     if(steel)rail*=.581;
     vec3 col=mix(pane,rail*(.715+.24*sunset),floorline*(granite?1.:.73));
     col=mix(col,rail,max(jamb,seam)*(champagne||granite?.959:.73));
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
 ` +
      finish,
  })
}

export function districts(buildings, chunk, restored, tools) {
  const mat = towerMaterial(restored, buildings)
  const groups = new Map()
  const { item, bright, glow } = tools
  for (const b of buildings) {
    if (!names.has(b.id)) continue
    const parent = chunk(b.x, b.z).large
    if (!groups.has(parent)) groups.set(parent, [])
    const data = groups.get(parent)
    const seed = hash(b.id)
    const vertex = (xy, y, u, v, kind, angle, pitch, length, high) => {
      data.push(xy[0], y, xy[1], u, v, kind, angle, pitch, seed, length, high)
    }
    const quad = (a, c, d, e, low, high, kind, pitch, offset = 0, scale = 1) => {
      const dx = c[0] - a[0],
        dz = c[1] - a[1],
        len = Math.hypot(dx, dz)
      if (len < 0.01) return
      const angle = Math.atan2(dz, dx)
      const v = (xy, h, u) => vertex(xy, h, offset + u * scale, h - low, kind, angle, pitch, len, high)
      v(a, low, 0)
      v(c, low, len)
      v(e, high, len)
      v(a, low, 0)
      v(e, high, len)
      v(d, high, 0)
    }
    for (const layer of stacks(b)) {
      const { p, low, high, kind, floor, narrow } = layer
      const cx = p.slice(1).reduce((sum, a) => sum + a[0], 0) / (p.length - 1)
      const cz = p.slice(1).reduce((sum, a) => sum + a[1], 0) / (p.length - 1)
      const roof = narrow ? p.map(([x, z]) => [x + narrow * (cx - x), z + narrow * (cz - z)]) : p
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1],
          c = p[i],
          dx = c[0] - a[0],
          dz = c[1] - a[1],
          len = Math.hypot(dx, dz)
        const panel = layer.runs && glassSpan(layer, i)
        if (panel) {
          const add = (p, y, u, theta) =>
            vertex(p, y, u, y - low, panel.kind, theta, floor, panel.length, high)
          add(a, low, panel.u, panel.a)
          add(c, low, panel.v, panel.b)
          add(c, high, panel.v, panel.b)
          add(a, low, panel.u, panel.a)
          add(c, high, panel.v, panel.b)
          add(a, high, panel.u, panel.a)
          continue
        }
        const material = layer.runs && kind === 11 ? (len > 10 ? 8 : 14) : kind
        quad(a, c, roof[i - 1], roof[i], low, high, material, floor)
        if (len < 6) continue
        const angle = Math.atan2(-dz, dx)
        const point = (t) => [a[0] + dx * t, a[1] + dz * t]
        if (kind === 15 && i === 20) continue
        if ((kind === 7 || kind === 15) && low === 0) {
          const bays = Math.ceil(len / 7)
          for (let j = 0; j < bays; j++) {
            const [x, z] = point((j + 0.5) / bays)
            item(x, high * 0.5, z, 0.49, high, 0.81, 0x72798b, angle)
            item(x, 0.24, z, 0.71, 0.48, 1.03, 0x3b4052, angle)
          }
          const [x, z] = point(0.5)
          item(x, high - 0.165, z, len, 0.32, 1.2, 0x8c9baa, angle)
          bright(x, high - 0.369, z, len, 0.082, 1.25, 0xffda96, angle)
          if (len > 26) {
            item(x, 4.82, z, Math.min(24, len * 0.56), 0.406, 5.51, 0x405161, angle)
            item(x, 4.634, z, Math.min(24, len * 0.56), 0.074, 5.52, 0xa0bbbc, angle)
          }
        }
        if ((kind === 5 || kind === 1 || kind === 2) && high - low > 36) {
          const count = Math.round(len / (kind === 5 ? 4.15 : 10.8))
          for (let j = 0; j < count; j++) {
            const [x, z] = point(j / count)
            item(
              x,
              (low + high) * 0.5,
              z,
              kind === 2 ? 0.22 : 0.31,
              high - low,
              kind === 5 ? 0.89 : 0.53,
              kind === 2 ? 0x294d50 : kind === 5 ? 0xacada9 : 0x7a9caf,
              angle
            )
          }
          if (kind === 5) {
            const [x, z] = point(0.5)
            for (const q of [49, 102, 147]) item(x, q, z, len, 1.42, 0.56, 0x93a4ad, angle)
          }
        }
      }
      const triangles = T.ShapeUtils.triangulateShape(
        roof.slice(0, -1).map((r) => new T.Vector2(...r)),
        []
      )
      // Keep an entire triangle on one plane, including the projecting
      // parapet. Alternating top and soffit vertices would make vertical fins.
      for (const tri of triangles) {
        if (!layer.runs || kind === 13) for (const i of tri) vertex(roof[i], high, 0, 0, -1, 0, 1, 1, high)
        if (layer.runs) for (const i of tri) vertex(roof[i], low, 0, 0, -2, 0, 1, 1, low)
      }
      if (kind === 6 || (high >= 110 && b.id === 74056379)) {
        for (const [x, z] of roof.slice(0, -1)) {
          bright(x, high + 0.31, z, 0.24, 0.64, 0.24, 0xff433e)
          glow(x, high + 0.43, z, 2.47, 2.47, 0xff3c26)
        }
      }
    }
    if (b.id === 85032873) {
      glassLetters(b.h, vertex)
      const l = glassPoint(-7.633, 11.518),
        r = glassPoint(7.633, 11.518)
      quad(l, r, l, r, 0.07, 3.58, 18, 3.51)
    }
    if (b.id === 74056387) {
      // Two straight runs and a tangent quarter circle. Preserve the
      // published surface length even at the inside of the corner.
      const points = [
        [221.36, 2429.1],
        [222.45, 2446.58],
      ]
      for (let j = 1; j <= 14; j++) {
        const a = Math.PI - (1.57 * j) / 14
        points.push([227.57 + 5.12 * Math.cos(a), 2446.58 + 5.12 * Math.sin(a)])
      }
      points.push([281.39, 2448.02])
      const length = points.slice(1).map((q, j) => Math.hypot(q[0] - points[j][0], q[1] - points[j][1]))
      const k = 80.9 / length.reduce((a, b) => a + b, 0)
      let u = 0
      for (let i = 0; i < length.length; i++) {
        const a = points[i],
          c = points[i + 1]
        quad(a, c, a, c, 11.79, 31.89, 9, 3, u, k)
        u += length[i] * k
        for (const h of [11.56, 32.12])
          item(
            (a[0] + c[0]) / 2,
            h,
            (a[1] + c[1]) / 2,
            length[i] + 0.035,
            0.416,
            0.551,
            0x1d2031,
            Math.atan2(a[1] - c[1], c[0] - a[0])
          )
      }
      for (let i = 0; i < 14; i++)
        item(225 + i * 4.07, 6.33, 2450.97 - i * 0.268, 0.246, 9.78, 1.63, 0x383e4d, -0.06)
      // Arcade soffit and a ribbon of ceiling lights. Keep the street-level
      // plane clear of solid props so vehicles can use the original plaza.
      for (let i = 0; i < 5; i++) {
        const x = 221.7 - i * 1.44
        item(x, 7.85, 2440, 1.38, 0.23, 19.53, 0x43516c, -0.067)
        bright(x - 0.23, 7.692, 2440, 0.126, 0.048, 19.12, 0xaee4f7, -0.067)
      }
      for (let i = 0; i < 12; i++) {
        const x = 227 + i * 4.32,
          z = 2451.2 - i * 0.301
        item(x, 5.63, z, 4.25, 0.417, 4.67, 0x324354, 0.071)
        bright(x, 5.399, z + 1.23, 3.76, 0.035, 0.11, 0xffefd4, 0.071)
      }
    }
    if (b.id === 837196098) {
      for (let j = 0; j < 11; j++) {
        const z = 2392 + j * 1.87,
          x = 182.02 - 0.051 * (2410 - z)
        item(x, 7.207, z, 7.13, 0.169, 1.825, 0x3c515a, 0.026)
        bright(x, 7.1, z, 7.12, 0.041, 0.047, 0xffffff, 0.026)
      }
      for (let j = 0; j < 8; j++) {
        const x = 186 + j * 5.8,
          z = 2414.91 - 0.082 * (x - 185)
        item(x, 7.016, z, 5.84, 0.26, 6.5, 0x4b556b, 0.081)
        bright(x, 6.844, z + 2.82, 5.57, 0.044, 0.12, 0xf3dfba, 0.081)
      }
    }
    if (b.id === 466291216) {
      // Steel trusses supporting the glazed central hall.
      for (const x of [-62.96, 2.91])
        for (let j = 0; j < 4; j++) {
          const z = 1817 + 8.14 * j
          item(x, 25, z, 0.38, 39.2, 0.313, 0xabc7c1)
          for (const a of [-1, 1])
            item(x, 27, z + 4, 0.269, 31.13, 0.33, 0x588482, 0, undefined, undefined, a * 0.266)
        }
      for (let i = 0; i < 8; i++) item(-30, 44, 1815 + i * 4.3, 67, 0.32, 0.26, 0xb4cdc1)
    }
    if (b.h > 141) {
      const x = b.id === 74056379 ? 307 : b.id === 562011101 ? 130 : b.x,
        z = b.id === 74056379 ? 2385 : b.id === 562011101 ? 154 : b.z
      item(x, b.h + 4, z, 0.39, 9.4, 0.39, 0x444954)
      bright(x, b.h + 8.84, z, 0.46, 0.43, 0.46, 0xff4244)
      glow(x, b.h + 8.84, z, 4.1, 4.1, 0xff4228)
    }
  }
  for (const [parent, xyz] of groups) {
    const g = new T.BufferGeometry(),
      buffer = new T.InterleavedBuffer(new Float32Array(xyz), 11)
    for (const [attr, width, offset] of [
      ['position', 3, 0],
      ['uv', 2, 3],
      ['layoutInfo', 4, 5],
      ['extent', 2, 9],
    ])
      g.setAttribute(attr, new T.InterleavedBufferAttribute(buffer, width, offset))
    const mesh = new T.Mesh(g, mat)
    mesh.name = 'Teheran • landmark glazing'
    parent.add(mesh)
  }
}
