import * as T from 'three'
import { night, weather } from './weather.js'
import { finish, noise } from './glsl.js'
import { bays, kiosks } from './grove-plan.js'

// Glass is drawn in local metres. The interior wall is behind the pane
// and the ceiling lights are above it. The lobby stays outside gameplay.
const vertexShader = `
attribute vec3 facing;
varying vec3 P,F;
varying vec2 U;
void main(){
 P=position;F=facing;U=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`
const fragmentShader =
  noise +
  `
varying vec3 P,F;
varying vec2 U;
uniform float night;
uniform vec4 weather;
float line(float v,float w){
 float f=clamp(fwidth(v)*.54,.0001,.33);
 return (1.-smoothstep(w-f,w+f,abs(fract(v+.5)-.5)))*min(1.,w/f);
}
void main(){
 vec3 v=normalize(P-cameraPosition);
 vec2 L=F.xy;
 vec2 normal=vec2(-L.y,L.x);
 float nv=abs(dot(v.xz,normal));
 float fe=pow(1.-nv,3.);
 vec2 r=reflect(v.xz,normal);
 vec2 shift=vec2(dot(v.xz,L),v.y)/max(.115,nv);
 float shop=step(.5,F.z);
 float height=mix(12.84,3.622,shop);
 float z=mix(10.,5.6,shop);
 vec2 wall=U+shift*z;
 vec2 bal=U+shift*(.57*z);
 vec2 q=U+shift*.38;
 vec2 plot=vec2(wall.x/2.97,wall.y/height);
 float edge=line(plot.x,.013);
 float room=H(vec2(floor(plot.x),F.z));
 float panels=step(.49,room);
 vec3 col=mix(vec3(.321,.185,.109),vec3(.784,.547,.308),room*.71);
 col+=vec3(.157,.132,.097)*(.42+.7*panels);
 col*=1.-.47*edge-.251*line(wall.x*11.,.142)*panels;
 float led=line(wall.x*.312+.22,.021)*.77;
 col+=vec3(.72,.68,.472)*led;
 float clock=weather.x*.175;
 if(shop<.5){
   float mural=step(3.48,wall.y)*step(wall.y,10.7)*step(abs(wall.x),15.);
   float ribbon=sin(.446*wall.x+clock+.85*sin(wall.y*.935-clock));
   float radiant=1.-smoothstep(.009,2.55,abs(wall.y-7.3-2.1*ribbon));
   vec3 poster=mix(vec3(.112,.127,.211),vec3(.232,.797,.855),radiant);
   poster+=vec3(.977,.554,.287)*(.5+.5*sin(.36*wall.x+clock+3.77))*.73;
   poster*=1.-.48*line(wall.x/4.,.015);
   col=mix(col,poster,mural);
   col*=1.-.62*step(bal.y,3.91)*step(.74,fract(bal.x*.26));
   col+=vec3(.21,.171,.075)*line(bal.y/4.4,.014);
 }else{
   vec2 book=vec2(bal.x*6.,bal.y*2.43);
   float print=H(floor(book)),shelf=step(.41,bal.y)*step(bal.y,2.48)*step(.162,fract(bal.x*.235));
   vec3 cover=mix(vec3(.264,.329,.271),vec3(.886,.541,.241),print);
   cover*=1.-.49*line(book.x,.065)-.45*line(book.y,.171);
   col=mix(col,cover,shelf);
   col+=shelf*line(book.y+.12,.038)*vec3(.88,.568,.227);
   float bulb=length(vec2(abs(fract(bal.x*.318)-.5)*3.14,bal.y-2.87));
   col+=vec3(.96,.728,.405)*(exp(-3.29*bulb)+1.-smoothstep(.106,.164,bulb));
 }
 float top=(height-U.y)/max(shift.y,.01);
 float base=U.y/max(-shift.y,.01);
 // Screen derivatives require all lanes, including rays that reach
 // the rear wall first. Select the visible surface only after filtering.
 vec2 high=vec2(U.x+shift.x*top,top);
 vec2 cell=high*vec2(.74,.926);
 float lamp=max(line(cell.x,.023),line(cell.y*.37,.015));
 vec3 ceiling=vec3(.298,.241,.215)+vec3(.891,.711,.484)*lamp;
 ceiling*=1.-.308*line(high.x*7.,.18);
 vec2 low=vec2(U.x+shift.x*base,base);
 vec3 floorTint=vec3(.427,.335,.269)*(1.-.11*max(line(low.x*.97,.011),line(low.y*1.09,.011)));
 floorTint+=vec3(.154,.121,.077)*(1.-smoothstep(0.,.251,abs(fract(low.x*.39)-.5)));
 col=base<z?floorTint:top<z?ceiling:col;
 col*=.754+.414*night;
 float reed=noise2(vec2(q.x*6.,q.y*3.));
 float glare=atan(r.x,r.y+.0001)+.006*(reed-.5);
 float sky=step(.245*H(vec2(floor(14.*glare),17.))+.04,v.y);
 vec3 air=mix(vec3(.222,.327,.409),vec3(.771,.764,.802),sky);
 air*=mix(1.,.31,night);
 float horizon=pow(max(.001,1.-abs(v.y)),7.);
 air+=vec3(.79,.396,.113)*horizon*(.48+.46*sin(glare*7.))*.83;
 float leaves=smoothstep(.391,.65,noise2(vec2(glare*6.,v.y*13.))+.21*reed);
 air=mix(air,vec3(.066,.163,.144)*(1.-.56*night),leaves*step(-.094,v.y)*step(v.y,.296));
 col=mix(col,air,.424+.44*fe-.12*night);
 col=mix(col,vec3(.268,.336,.364),.151*line(U.x/1.82,.041));
 // In the entrance bays the glass is closer to the camera, so a
 // coarser tint band and safety dots slide over the wall pattern.
 if(F.z<-.5){
   float band=1.-smoothstep(.047,.054,abs(U.y-1.277));
   float dotMark=1.-smoothstep(.012,.021,length(vec2((fract(U.x*6.)-.5)/6.,U.y-1.366)));
   col=mix(col,vec3(.126,.217,.227),.18+.32*fe);
   col+=vec3(.166,.223,.231)*(1.-nv)*step(.22,U.y);
   col+=vec3(.451,.417,.345)*(band*.38+dotMark);
 }
 col*=.62+.38*smoothstep(.0,.4,U.y);
` +
  finish

function panes() {
  const data = []
  function sheet(x, z, a, length, from, to, style = 0) {
    const c = Math.cos(a),
      s = Math.sin(a)
    for (const [u, v] of [
      [-0.5, 0],
      [0.5, 0],
      [0.5, 1],
      [-0.5, 0],
      [0.5, 1],
      [-0.5, 1],
    ]) {
      data.push(
        x + s * u * length,
        from + (to - from) * v,
        z + c * u * length,
        u * length,
        (to - from) * v,
        s,
        c,
        style
      )
    }
  }
  function attach(group) {
    const geo = new T.BufferGeometry()
    const values = new T.InterleavedBuffer(new Float32Array(data), 8)
    for (const [name, offset, size] of [
      ['position', 0, 3],
      ['uv', 3, 2],
      ['facing', 5, 3],
    ])
      geo.setAttribute(name, new T.InterleavedBufferAttribute(values, size, offset))
    const glass = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms: { night, weather },
        vertexShader,
        fragmentShader,
        side: T.DoubleSide,
      })
    )
    glass.name = 'Field • window bays'
    group.add(glass)
  }
  return { sheet, attach }
}

function frontage(rack, glass, signs, [x, z, a], left, right, tag) {
  const c = Math.cos(a),
    s = Math.sin(a)
  function loc(u, f) {
    return [x + u * s - f * c, z + u * c + f * s]
  }
  function part(u, h, f, w, d, b, color, luminous = false, r = 0) {
    const [X, Z] = loc(u, f)
    ;(luminous ? rack.lit : rack.box)(X, h, Z, b, d, w, color, a + r)
  }
  const iron = 0x333a44,
    aluminium = 0xaeb4bd
  const l = right - left,
    center = (left + right) / 2,
    count = Math.round(l / 1.86)
  const [fx, fz] = loc(center, 0.418)
  glass.sheet(fx, fz, a, l, 0.056, 13.43)
  for (let i = 0; i <= count; i++) {
    const u = left + (i * l) / count
    part(u, 6.736, 0.445, 0.089, 13.31, 0.227, iron)
    part(u - 0.024, 6.742, 0.563, 0.047, 13.31, 0.022, aluminium)
    for (const y of [1.66, 4.36, 7.26, 10.04, 12.94]) part(u, y, 0.552, 0.153, 0.087, 0.096, 0x7f8184)
  }
  for (const y of [0.11, 4.35, 7.26, 10.04, 12.94, 13.4]) {
    part(center, y, 0.46, l, 0.088, 0.156, iron)
    part(center, y + 0.038, 0.545, l, 0.018, 0.015, 0x8d98a2)
  }
  part(center, 0.101, 0.454, l, 0.18, 0.222, iron)
  part(center, 13.31, 0.62, l, 0.36, 0.73, iron)
  part(center, 13.079, 0.964, l, 0.026, 0.041, 0xffde9f, true)
  if (tag === null) return
  part(0, 0.039, 3.747, 14.81, 0.051, 6.23, 0x948676)
  part(0, 0.071, 3.613, 12.71, 0.019, 5.77, 0x53545a)
  for (let i = -29; i <= 29; i++) part(i * 0.203, 0.081, 3.826, 0.051, 0.008, 5.137, 0x6e6e6a)
  for (const side of [-1, 1]) {
    part(6.398 * side, 0.084, 3.613, 0.067, 0.018, 5.861, 0xb69e77)
    part(0, 0.084, 3.613 + side * 2.923, 12.869, 0.018, 0.058, 0xccab7a)
  }
  // Cantilever with a metal drip edge, recessed soffit and two entrance drums.
  part(0, 3.975, 2.247, 16.59, 0.264, 4.55, 0x20272e)
  part(0, 4.114, 2.247, 16.68, 0.055, 4.61, aluminium)
  part(0, 3.808, 2.23, 16.34, 0.091, 4.39, 0x67533f)
  part(0, 3.748, 4.341, 16.1, 0.036, 0.041, 0xffdc91, true)
  for (let i = -7; i <= 7; i++) part(i, 3.743, 3.972, 0.179, 0.048, 0.173, 0xffedc8, true)
  const [X, Z] = loc(0, 4.535)
  signs(X, 4.599, Z, 7.91, 1.102, a - Math.PI / 2, tag)
  for (const u of [-3.97, 3.97]) {
    part(u, 0.055, 1.845, 3.136, 0.11, 2.56, 0x3d4045)
    part(u, 1.73, 1.373, 0.094, 3.28, 0.093, 0x957446)
    part(u, 3.503, 1.831, 3.165, 0.338, 2.66, iron)
    for (let i = -7; i <= 7; i++) {
      const theta = (i * Math.PI) / 15,
        du = 1.34 * Math.sin(theta),
        v = 1.28 + 1.34 * Math.cos(theta)
      for (const h of [0.179, 3.241]) {
        part(u + du, h, v, 0.309, 0.133, 0.138, 0x676662, false, theta)
        if (h > 2) part(u + du, h - 0.073, v, 0.299, 0.019, 0.127, 0xffd09b, true, theta)
      }
      if (i % 3 === 0) part(u + du, 1.709, v, 0.043, 2.94, 0.089, iron, false, theta)
    }
    for (const side of [-1, 1]) {
      const du = 0.644 * side
      const [L, R] = loc(u + du, 1.847 + side * 0.239)
      glass.sheet(L, R, a - 0.366, 1.367, 0.193, 3.19, -1)
      for (const h of [0.289, 2.948])
        part(u + du, h, 1.847 + side * 0.239, 1.38, 0.081, 0.073, aluminium, false, -0.366)
      part(u + du * 1.86, 1.601, 1.847 + side * 0.456, 0.046, 3.019, 0.072, aluminium, false, -0.366)
      part(u + du, 1.709, 1.944 + side * 0.239, 0.051, 1.48, 0.059, 0xeac78f, false, -0.366)
      part(u + 1.583 * side, 1.867, 1.207, 0.104, 3.74, 1.41, iron)
    }
  }
  for (let i = -1; i <= 1; i++) {
    const u = i * 1.46
    const [cx, cz] = loc(u, 0.699)
    glass.sheet(cx, cz, a, 1.382, 0.089, 3.21, -1)
    for (const h of [0.163, 3.118]) part(u, h, 0.726, 1.42, 0.13, 0.135, iron)
    part(u, 2.69, 0.747, 1.43, 0.122, 0.134, iron)
    for (const side of [-1, 1]) {
      part(u + 0.67 * side, 1.609, 0.754, 0.051, 3.148, 0.091, aluminium)
      part(u + 0.124 * side, 1.411, 0.925, 0.045, 1.423, 0.065, 0xc39864)
    }
  }
}

// Sand-coloured, stepped arcade. Floor slabs fold around the corner,
// revealing the second gallery as the walker climbs the flight.
function shop(rack, glass, signs, [x, z, w, d], i) {
  const { box, lit } = rack
  const trim = 0x624d42,
    limestone = 0xc8b496
  const side = i ? 1 : -1
  const front = x - w / 2,
    inner = z - (side * d) / 2
  for (let j = 0; j < 2; j++) {
    const y = j * 4.8
    const left = front + 2.14 * j,
      W = w - 2.14 * j,
      A = (left + x + w / 2) / 2
    const length = d - 0.86 * j,
      Z = z + side * j * 0.43
    const high = y + 4.21
    box(A, y + 2.17, Z, W - 0.84, 4.28, length - 0.82, 0x503b31)
    for (const [H, b, h, col] of [
      [0.17, 0, 0.34, 0x615554],
      [4.255, 0.12, 0.864, limestone],
      [4.695, 0.18, 0.062, trim],
      [4.764, 0.084, 0.071, 0x93765d],
    ]) {
      box(A, y + H, Z, W + 2 * b, h, length + 2 * b, col)
    }
    // Front glazing and two returns have independent parallax.
    glass.sheet(left + 0.067, Z, 0, length - 0.48, y + 0.31, y + 3.84, 1 + i * 2 + j)
    const nf = 5
    for (let k = 0; k <= nf; k++) {
      const u = Z + (k / nf - 0.5) * (length - 0.3)
      box(left + 0.022, y + 2.11, u, 0.122, 3.79, 0.062, trim)
      box(left - 0.023, high + 0.054, u, 0.231, 0.853, 0.019, 0x927d66)
    }
    for (const dir of [-1, 1]) {
      const edge = Z + (dir * length) / 2
      const N = Math.ceil(W / 2.07)
      glass.sheet(A, edge - dir * 0.077, (dir * Math.PI) / 2, W - 0.32, y + 0.31, y + 3.84, j + 1)
      for (let k = 0; k <= N; k++) {
        const u = A + (k / N - 0.5) * (W - 0.38)
        box(u, y + 2.11, edge - dir * 0.041, 0.071, 3.79, 0.126, trim)
        box(u, high + 0.054, edge, 0.022, 0.853, 0.254, 0x948270)
        if (k % 4 === 0 || k === N) box(u, y + 2.071, edge, 0.433, 3.912, 0.38, limestone)
      }
      box(A, y + 3.754, edge + dir * 0.101, W, 0.042, 0.086, trim)
      lit(A, y + 3.732, edge + dir * 0.084, W - 0.176, 0.029, 0.022, 0xffdc9d)
      box(A, y + 2.981, edge, 0.03 + W, 0.098, 0.114, trim)
      box(A, y + 4.526, edge + dir * 0.122, W, 0.042, 0.029, 0xa38f79)
    }
    box(left - 0.078, y + 3.083, Z, 0.149, 0.113, length, trim)
    lit(left - 0.106, y + 3.744, Z, 0.028, 0.043, length - 0.246, 0xffd388)
    box(left - 0.102, y + 4.258, Z, 0.095, 0.807, 5.986, 0x40392e)
    signs(left - 0.159, y + 4.254, Z, 5.528, 0.698, -Math.PI / 2, (i ? 4 : 2) + j)
    if (j) {
      const edge = Z - side * length * 0.5
      signs(A + 2, y + 4.245, edge - side * 0.138, 6.37, 0.752, (-side * Math.PI) / 2, (i ? 4 : 2) + j)
      // Herb garden and setback balustrade
      for (let k = 0; k < 7; k++) {
        const u = Z + (k / 6 - 0.5) * (length - 0.64)
        box(left + 0.193, 10.19, u, 0.071, 1.1, 0.071, trim)
      }
      box(left + 0.193, 10.743, Z, 0.088, 0.062, length, trim)
      for (let k = 0; k < 4; k++)
        box(
          left + 1.132 + k * 0.858,
          9.979,
          Z,
          0.881,
          0.807 - k * 0.038,
          length - 0.692,
          0x597447 + k * 0x020405
        )
    }
  }
  if (!i)
    for (const side of [-1, 1]) {
      const yy = inner + side * 0.195
      box(94, 2.4, yy, 0.35, 4.77, 0.17, 0xbfae92)
    }
}
export function storefronts(group, batch, signs) {
  const glass = panes()
  const lobby = batch(group, 'Field • lobby')
  frontage(lobby, glass, signs, bays[0], -25.53, 26.72, 0)
  frontage(lobby, glass, signs, bays[1], -42.48, 10.1, 1)
  frontage(lobby, glass, signs, [97.72, 515.998, Math.PI / 2 + 0.014], -27.99, 27.82, null)
  lobby.finish()
  const arcade = batch(group, 'Field • arcade')
  for (const [i, shape] of kiosks.entries()) shop(arcade, glass, signs, shape, i)
  arcade.finish()
  glass.attach(group)
}
