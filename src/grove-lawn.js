import * as T from 'three'
import survey from '../data/centerfield.json' with { type: 'json' }
import { night, weather } from './weather.js'
import { finish, noise, vert } from './glsl.js'
import { beds } from './grove-plan.js'
export { survey }
const paths = new Map(survey.ways.map(([id, type, p]) => [id, { type, p }]))
export const plantings = [...paths.values()].filter((r) => r.type === 'garden' || r.type === 'grass')

export const plazas = survey.relations.map(([, kind, parts]) => {
  const outline = parts.find(([, role]) => role === 'outer')[0]
  const holes = parts.filter(([, role]) => role === 'inner').map(([id]) => paths.get(id).p)
  return { p: paths.get(outline).p, holes, type: kind }
})

// Planes follow the OSM rings. Keep the mapped paths intact in the file.
// Two cut-throughs link the surveyed footways to the playable plaza.
const turf =
  noise +
  `
varying vec3 P;
varying vec2 U;
uniform float night;
uniform vec4 weather;
void main(){
 vec2 p=P.xz;
 if(p.x<68.&&abs(p.y-535.)<2.89||p.y>549.&&abs(p.x-83.07)<2.06)discard;
 if((p.x<=69.8&&p.x>=50.&&abs(p.y-488.9)<7.3)||(p.x<133.&&p.x>121.&&abs(p.y-550.2)<7.3))discard;
 float grains=noise2(p*19.);
 float mottling=noise2(p*.719);
 float rows=sin(1.74*p.x+1.45*p.y);
 vec3 col=mix(vec3(.19,.273,.126),vec3(.441,.491,.22),.63*grains+.37*mottling);
 col+=vec3(.033,.043,.028)*rows;
 float lawn=U.x>0.?1.:0.;
 if(lawn>.5){
   float d=distance(p,vec2(U.x,U.y));
   col*=.618+.382*smoothstep(1.26,4.14,d);
   col*=.816+.184*step(.482,noise2(p*3.1));
 }
 col*=mix(vec3(1.),vec3(.246,.296,.47),night);
 col*=1.-weather.y*.16;
` +
  finish

export function footprint(rows) {
  const points = []
  const ring = (row) => row.slice(0, -1).map(([x, z]) => new T.Vector2(x, z))
  for (const { p, type, holes = [] } of rows) {
    const polygon = ring(p),
      inner = holes.map(ring)
    const vertices = [polygon, ...inner].flat()
    const [cx, cz] =
      type === 'grass'
        ? polygon.reduce(([a, b], v) => [a + v.x / polygon.length, b + v.y / polygon.length], [0, 0])
        : [0, 0]
    for (const tri of T.ShapeUtils.triangulateShape(polygon, inner)) {
      for (const i of tri) points.push(vertices[i].x, 0, vertices[i].y, cx, cz)
    }
  }
  const geo = new T.BufferGeometry()
  const data = new T.InterleavedBuffer(new Float32Array(points), 5)
  geo.setAttribute('position', new T.InterleavedBufferAttribute(data, 3, 0))
  geo.setAttribute('uv', new T.InterleavedBufferAttribute(data, 2, 3))
  return geo
}

export function lawns(group, batch, stone) {
  const patio = new T.Mesh(
    footprint([...plazas, ...[...paths.values()].filter((r) => r.type === 'pedestrian')]),
    stone
  )
  patio.name = 'Field • surveyed pedestrian decks'
  patio.position.y = 0.008
  group.add(patio)
  const grass = new T.Mesh(
    footprint(plantings),
    new T.ShaderMaterial({
      uniforms: { night, weather },
      vertexShader: vert,
      fragmentShader: turf,
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1.82,
      polygonOffsetUnits: -2,
    })
  )
  grass.position.y = 0.024
  grass.name = 'Field • garden outlines'
  group.add(grass)
  const trim = batch(group, 'Lawn • edge')
  for (const { p, type } of plantings) {
    if (type !== 'grass' || p.length !== 20) continue
    for (let i = 1; i < p.length; i++) {
      const [x, z] = p[i - 1],
        [xx, zz] = p[i]
      trim.box(
        (x + xx) * 0.5,
        0.032,
        (z + zz) * 0.5,
        Math.hypot(xx - x, zz - z) + 0.039,
        0.055,
        0.175,
        0xbca888,
        Math.atan2(z - zz, xx - x)
      )
    }
  }
  trim.finish()
}

export function undergrowth(shrub) {
  for (const [x, z, w, d] of beds) {
    const n = Math.ceil(w / 1.09),
      m = Math.ceil(d / 1.09)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < m; j++) {
        const seed = Math.cos(x + 2.11 * i + 1.041 * j + z)
        const h = 0.52 + 0.137 * seed + 0.286 * Math.sin(j * 1.518 + i * 2.19)
        shrub(
          x + ((i + 0.5) / n - 0.5) * (w - 1.16),
          0.494,
          z + ((j + 0.5) / m - 0.5) * (d - 1.16),
          1.52,
          h,
          1.51,
          seed > 0.4 ? 0x93ab53 : seed < -0.15 ? 0x648344 : 0x496c42,
          seed * 3
        )
      }
  }
}
