import * as T from 'three'
import { noise, finish } from './glsl.js'
import { hash } from './world.js'

// The shoals occupy the annulus. Leave the middle clear for the basalt
// stack and keep grass on the outer edge low enough to clear their fins.
export function reef(parent, uniforms, light) {
  const positions = [],
    colors = [],
    faces = [],
    bend = [],
    shade = []
  function point(x, y, z, c, lit, motion) {
    positions.push(x, y, z)
    colors.push(...c)
    shade.push(lit)
    bend.push(motion)
  }
  function rock(x, y, z, rx, h, rz, seed) {
    const count = 8,
      base = shade.length,
      n = hash(seed * 73.935)
    const tone = n > 0.69 ? [0.42, 0.38, 0.28] : n > 0.34 ? [0.13, 0.304, 0.318] : [0.263, 0.433, 0.441]
    for (let j = 0; j < 4; j++) {
      const k = [0.91, 1, 0.61, 0.12][j]
      for (let i = 0; i < count; i++) {
        const a = (i * 2 * Math.PI) / count + 0.22 * j + seed
        const v = 0.77 + 0.38 * hash(seed * 188.1 + i * 3.1 + j * 0.41)
        point(
          x + k * v * rx * Math.cos(a),
          y + h * (j * 0.316 + 0.18 * (v - 0.8)),
          z + k * v * rz * Math.sin(a),
          tone,
          (0.47 + j * 0.249) * v,
          0
        )
        const u = base + count * j + i,
          t = base + count * j + ((i + 1) % count)
        if (j) faces.push(u - count, u, t, t, t - count, u - count)
        if (j === 3 && i > 1) faces.push(base + 24, u, u - 1)
      }
    }
  }
  for (let i = 0; i < 101; i++) {
    const phase = i * 2.3999,
      r = 1.83 * Math.sqrt(i / 101)
    const s = 0.066 + 0.104 * hash(177 + i * 85)
    rock(
      r * Math.cos(phase),
      0.419,
      r * Math.sin(phase),
      s,
      0.026 + 0.047 * hash(i * 714),
      s * 0.77,
      i + 0.16
    )
  }
  for (let j = 0; j < 17; j++) {
    const a = j * 4.631,
      r = 0.14 * hash(j * 71.44)
    const s = (0.142 + 0.169 * hash(j * 313)) * (1 - j * 0.029)
    rock(
      r * Math.cos(a),
      0.441 + j * 0.061,
      r * Math.sin(a),
      s,
      0.165 + 0.43 * hash(j * 57),
      s * 0.88,
      17.2 + j
    )
  }
  function frond(x, y, z, a, h, r, hue) {
    const ndx = Math.cos(a),
      ndz = Math.sin(a),
      id = shade.length
    const tone =
      hue > 0.88 ? [0.813, 0.404, 0.241] : hue > 0.61 ? [0.42, 0.69, 0.257] : [0.052, 0.471, 0.314]
    for (let j = 0; j <= 6; j++) {
      const f = j / 6
      const dx = f * f * r + 0.016 * Math.sin(f * 6.38)
      const w = 0.008 + 0.021 * Math.sin(f * 3.09) - 0.007 * f
      for (const sign of [-1, 1])
        point(
          x + dx * ndx + w * sign * ndz,
          y + f * h,
          z + dx * ndz - w * sign * ndx,
          tone,
          0.56 + f * 0.58 + sign * 0.071,
          f * f
        )
      const i = id + j * 2
      if (j) faces.push(i - 2, i - 1, i + 1, i + 1, i, i - 2)
    }
  }
  for (let k = 0; k < 44; k++) {
    const a = 6.28318 * hash(88.72 * k + 9),
      high = k < 26
    const radius = high ? 0.176 + 0.111 * hash(k * 5.21) : 1.798
    for (let i = 0; i < 8; i++) {
      const seed = 19 * i + 124.53 * k
      const h = (high ? 0.266 : 0.041) * (1.1 + 2.65 * hash(19 + seed * 37.37))
      frond(
        radius * Math.cos(a),
        0.444 + (high ? 0.55 * hash(seed * 922.56) : 0),
        radius * Math.sin(a),
        a + i * 2.48,
        h,
        0.038 + 0.066 * hash(107.36 * seed),
        hash(211.32 * k)
      )
    }
  }
  const g = new T.BufferGeometry()
  for (const [name, values, size] of [
    ['position', positions, 3],
    ['shade', shade, 1],
    ['pigment', colors, 3],
    ['bend', bend, 1],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(values, size))
  g.setIndex(faces)
  const growth = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms,
      side: T.DoubleSide,
      vertexShader: `
     uniform float clockTime;
     attribute vec3 pigment;
     attribute float bend,shade;
     varying vec3 tint,Q;
     void main(){
       Q=position;
       Q.x+=bend*.044*sin(2.9*Q.z+clockTime*1.44+6.9*Q.y);
       Q.z+=bend*.031*cos(Q.x*4.62+clockTime*.94);
       tint=pigment*shade;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(Q,1.);
     }`,
      fragmentShader:
        light +
        `
     varying vec3 tint,Q;
     void main(){
       vec3 col=tint+vec3(.024,.107,.12);
       col+=vec3(.145,.277,.234)*laces(Q.xz*2.7+Q.y);
       col*=.67+.33*smoothstep(.41,.53,Q.y);
   ` +
        finish,
    })
  )
  growth.name = 'Tide • garden'
  parent.add(growth)
  const disc = new T.Mesh(
    new T.CircleGeometry(1.983, 72),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `
     varying vec2 q;
     void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        noise +
        light +
        `
    varying vec2 q;
    void main(){
      float r=length(q);
      float grain=noise2(q*65.);
      vec3 col=mix(vec3(.13,.376,.363),vec3(.65,.802,.667),grain);
      col*=.966-.33*noise2(q*3.1);
      col+=vec3(.17,.302,.293)*laces(vec2(q.x,-q.y)*2.7+.417);
      col*=.29+.71*smoothstep(.08,.69,r);
      col+=vec3(.108,.39,.369)*smoothstep(1.57,1.99,r);
   ` +
        finish,
    })
  )
  disc.rotation.x = -Math.PI / 2
  disc.position.y = 0.437
  parent.add(disc)
}
