import * as T from 'three'
import { atriumPit, depth, flights, stepPoint, rise, tread } from './square-plan.js'
import { night } from './weather.js'
import { vert, finish, noise } from './glsl.js'
// Keep the highway shader on one mesh. Triangulating a physical opening
// also leaves an unobstructed view from the stairs, without discard.
export function streetPlane() {
  const shape = new T.Shape(
    [
      [-1450, -2900],
      [-1450, 2900],
      [1450, 2900],
      [1450, -2900],
    ].map(([x, y]) => new T.Vector2(x, y))
  )
  shape.holes.push(new T.Path(atriumPit.map(([x, z]) => new T.Vector2(x, 1350 - z))))
  return new T.ShapeGeometry(shape)
}
export function lowerDeck(group) {
  const shape = new T.Shape(atriumPit.map(([x, z]) => new T.Vector2(x, -z)))
  const deck = new T.Mesh(
    new T.ShapeGeometry(shape),
    new T.ShaderMaterial({
      uniforms: { night },
      vertexShader: vert,
      fragmentShader:
        `
    varying vec3 P;
    uniform float night;
    ` +
        noise +
        `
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
    ` +
        finish,
    })
  )
  deck.position.y = -depth
  deck.rotation.x = -Math.PI / 2
  deck.layers.set(2)
  group.add(deck)
  // The two walls diverge. Place every tread against both surveyed edges,
  // including the two longer landings and the steel nosings.
  const pts = [],
    colors = []
  function quad(a, b, c, d, color) {
    const tint = new T.Color(color)
    for (const p of [a, b, c, a, c, d]) {
      pts.push(...p)
      colors.push(tint.r, tint.g, tint.b)
    }
  }
  function spot(u, h, f) {
    const [x, z] = stepPoint(u, f)
    return [x, h, z]
  }
  function slab(u, v, h, color, f = 0, g = 1) {
    quad(spot(u, h, f), spot(u, h, g), spot(v, h, g), spot(v, h, f), color)
  }
  let n = 0,
    prev = 0
  for (const start of flights) {
    const top = -n * rise
    slab(prev, start, top, 0x908e8e)
    for (let s = 0; s < 2; s++)
      slab(start - 0.36 + s * 0.13, start - 0.295 + s * 0.13, top + 0.006, 0xe1b978, 0.06, 0.94)
    for (let i = 0; i < 10; i++) {
      const u = start + tread * i,
        y = -n * rise
      slab(u, u + 0.032, y + 0.001, 0xe7c98a)
      quad(spot(u, y, 0), spot(u, y, 1), spot(u, y - rise, 1), spot(u, y - rise, 0), 0x514b59)
      slab(u, u + tread, y - rise, i % 2 ? 0x8b8886 : 0x888487)
      for (const f of [0.044, 0.918]) slab(u + 0.045, u + 0.104, y - rise + 0.006, 0xf4d693, f, f + 0.039)
      for (let j = 1; j < 5; j++) slab(u, u + tread, y - rise + 0.002, 0x696777, j / 5, j / 5 + 0.003)
      n++
    }
    prev = start + 10 * tread
  }
  const stepGeo = new T.BufferGeometry()
  stepGeo.setAttribute('position', new T.Float32BufferAttribute(pts, 3))
  stepGeo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const stairs = new T.Mesh(stepGeo, new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true }))
  stairs.layers.set(2)
  group.add(stairs)
}
