import * as T from 'three'
import { weather, night } from './weather.js'
import { hash } from './world.js'
const { sin, cos, PI } = Math
const vec = (...v) => new T.Vector3(...v)
function randomSequence() {
  let seed = 19453
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
// Small sprays of leaves at the end of each twig. A shared cutout texture
// keeps individual leaf silhouettes without duplicating leaf geometry.
function spray(ctx, w, h) {
  const rand = randomSequence()
  ctx.clearRect(0, 0, w, h)
  ctx.lineCap = 'round'
  const leaf = (x, y, a, r) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(a)
    const broad = r * (0.208 + 0.182 * rand())
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.bezierCurveTo(-broad, -0.25 * r, -broad, -0.58 * r, 0, -r)
    ctx.bezierCurveTo(broad * 0.74, -0.56 * r, broad, -0.25 * r, 0, 0)
    const lum = 64 + Math.floor(rand() * 31)
    ctx.fillStyle = 'hsl(69 26% ' + lum + '%)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(248,251,195,.57)'
    ctx.lineWidth = 0.93
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -r * 0.784)
    ctx.stroke()
    ctx.restore()
  }
  const twig = (x, y, a, len, n) => {
    const u = x + sin(a) * len,
      v = y - cos(a) * len
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(u, v)
    ctx.strokeStyle = n > 2 ? '#967b55' : '#b0ab76'
    ctx.lineWidth = n * 0.84
    ctx.stroke()
    if (n < 3) {
      for (let j = 0; j < 7; j++) {
        const f = rand()
        leaf(
          x + (u - x) * f,
          y + (v - y) * f,
          a + (j % 2 ? 1 : -1) * (0.25 + rand() * 1.5),
          20 + 26 * rand()
        )
      }
    }
    if (n > 0) {
      for (let s of [-1, 1])
        twig(u, v, a + s * (0.22 + rand() * 0.727), len * (0.62 + 0.143 * rand()), n - 1)
    } else leaf(u, v, a, len + 22)
  }
  for (let i = -2; i <= 2; i++) twig(w * 0.5, h * 0.94, i * 0.408, 101 + 42 * rand(), 3)
}
export function treeShape() {
  const rand = randomSequence()
  const bark = [],
    browns = [],
    bi = [],
    leaves = [],
    uv = [],
    tint = [],
    li = [],
    reduced = [],
    inner = []
  const color = new T.Color()
  function limb(p, q, r1, r2, n = 6) {
    const dir = q.clone().sub(p).normalize()
    const u = dir
        .clone()
        .cross(vec(0.35, 0.003, 0.83))
        .normalize(),
      v = dir.clone().cross(u)
    const k = bark.length / 3
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * PI) / n
      const b = u.clone().multiplyScalar(cos(a)).addScaledVector(v, sin(a))
      const c = rand() * 0.34 + 0.64
      color.setRGB(c, c * 0.877, c * 0.8)
      for (const [center, r] of [
        [p, r1],
        [q, r2],
      ]) {
        const s = center.clone().addScaledVector(b, r)
        bark.push(s.x, s.y, s.z)
        browns.push(color.r, color.g, color.b)
      }
      const f = k + i * 2,
        g = k + ((i + 1) % n) * 2
      bi.push(f, g, g + 1, f, g + 1, f + 1)
      if (n >= 5) reduced.push(f, g, g + 1, f, g + 1, f + 1)
    }
  }
  function fan(origin, direction, span, base) {
    const a = rand() * PI * 2
    const u = vec(cos(a), -0.21 + rand() * 0.43, sin(a)).normalize()
    const w = direction
      .clone()
      .add(vec(rand() - 0.5, 0.26 + rand() * 0.85, rand() - 0.5))
      .normalize()
    const v = w.addScaledVector(u, -u.dot(w)).normalize()
    const k = leaves.length / 3
    for (const [x, y] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]) {
      const point = origin
        .clone()
        .addScaledVector(v, span * (y - 0.186))
        .addScaledVector(u, (x - 0.5) * span * 1.22)
      leaves.push(point.x, point.y, point.z)
      const m = (0.49 + 0.077 * origin.y) * (0.51 + 0.67 * y) * base
      tint.push(m, m, m)
      uv.push(x, y)
    }
    li.push(k, k + 1, k + 2, k, k + 2, k + 3)
    if ((k / 4) % 2 === 1) inner.push(k, k + 1, k + 2, k, k + 2, k + 3)
  }
  const start = vec(0, 0, 0),
    ankle = vec(0.025, 0.41, 0),
    fork = vec(-0.077, 2.42, 0.036),
    a = vec(0.044, 3.29, 0.17),
    b = vec(-0.13, 4.73, 0.041),
    tip = vec(0.16, 6.4, 0.22)
  limb(start, ankle, 0.26, 0.174, 10)
  limb(ankle, fork, 0.177, 0.129, 10)
  limb(fork, a, 0.141, 0.119, 8)
  limb(a, b, 0.118, 0.091, 8)
  limb(b, tip, 0.082, 0.029)
  for (let i = 0; i < 14; i++) {
    const t = i / 14,
      theta = i * 2.4 + rand() * 0.28
    const root =
      t < 0.31
        ? fork.clone().lerp(a, t / 0.31)
        : t < 0.72
          ? a.clone().lerp(b, (t - 0.31) / 0.41)
          : b.clone().lerp(tip, (t - 0.72) / 0.28)
    const reach = 1.46 + 0.46 * rand() - 0.56 * t
    const heading = vec(cos(theta), 0, sin(theta))
    const knot = root.clone().addScaledVector(heading, 0.39 + 0.32 * rand())
    knot.y += 0.678 + rand() * 0.26
    const end = root.clone().addScaledVector(heading, reach)
    end.y += 1.21 + 0.77 * rand()
    limb(root, knot, 0.081 - 0.026 * t, 0.05)
    limb(knot, end, 0.053, 0.025, 5)
    for (let j = 0; j < 4; j++) {
      const y = (j + 1) / 4
      const stem = knot.clone().lerp(end, y)
      const angle = theta + (j % 2 ? 0.82 : -0.87) + rand() - 0.5
      const dir = vec(cos(angle), 0.24 + 0.91 * rand(), sin(angle)).normalize()
      const bud = stem.clone().addScaledVector(dir, 0.43 + 0.23 * rand())
      limb(stem, bud, 0.023, 0.0085, 4)
      for (let l = 0; l < 4; l++) {
        const base = stem.clone().lerp(bud, 0.13 + l * 0.29)
        fan(base, dir, 1.08 + 0.76 * rand(), 0.67 + 0.39 * rand())
      }
    }
  }
  const build = (p, c, indices, st) => {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3))
    if (st) g.setAttribute('uv', new T.Float32BufferAttribute(st, 2))
    g.setIndex(indices)
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  }
  const twigs = build(bark, browns, bi),
    foliage = build(leaves, tint, li, uv)
  for (const [g, index] of [
    [twigs, reduced],
    [foliage, inner],
  ]) {
    const low = new T.BufferGeometry()
    for (const [name, a] of Object.entries(g.attributes)) low.setAttribute(name, a)
    low.setIndex(index)
    low.boundingSphere = g.boundingSphere
    g.userData.sparse = low
  }
  return { twigs, foliage }
}
export function avenueTrees(item, canvasTexture) {
  const { twigs, foliage } = treeShape()
  const maple = canvasTexture(512, 512, spray)
  maple.anisotropy = 2
  const wood = new T.MeshLambertMaterial({ vertexColors: true })
  const leaf = new T.MeshBasicMaterial({
    vertexColors: true,
    map: maple,
    side: T.DoubleSide,
    alphaTest: 0.269,
  })
  leaf.onBeforeCompile = (shader) => {
    shader.uniforms.gust = weather
    shader.uniforms.night = night
    shader.vertexShader =
      'uniform vec4 gust; uniform float night;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
       #include <begin_vertex>
       float u=gust.x*1.55+instanceMatrix[3].z*.41+position.y*.457;
       transformed.x+=gust.x==0.?0.:uv.y*(.044+.054*gust.y)*sin(u);
       vColor.rgb*=mix(vec3(1.),vec3(.244,.358,.61),night);
    `
      )
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <alphatest_fragment>',
      `
       float cutoff=mix(.28,.107,smoothstep(.013,.092,length(fwidth(vMapUv))));
       if(diffuseColor.a<cutoff)discard;
    `
    )
  }
  const grate = new T.PlaneGeometry()
  const iron = new T.MeshLambertMaterial({
    map: canvasTexture(192, 192, (ctx, w, h) => {
      ctx.fillStyle = '#27292c'
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 4; i++) {
        ctx.save()
        ctx.translate(w / 2, h / 2)
        ctx.rotate((PI * i) / 2)
        ctx.fillStyle = '#85827d'
        ctx.fillRect(-96, -96, 192, 6)
        ctx.fillStyle = '#35363a'
        ctx.fillRect(-90, -90, 180, 5)
        for (let x = -84; x < 86; x += 12) {
          const far = Math.min(58, 88 - Math.abs(x))
          ctx.fillStyle = '#727672'
          ctx.fillRect(x - 3, -85, 7, far)
          ctx.fillStyle = '#abadac'
          ctx.fillRect(x - 3, -85, 1, far)
        }
        ctx.restore()
      }
      ctx.strokeStyle = '#82827f'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, 30, 0, PI * 2)
      ctx.stroke()
    }),
  })
  const palette = [0x7d9c54, 0x6e9653, 0x598361, 0x638752, 0x8d9f54, 0x86a368, 0xa8ad59, 0xdaaf3e]
  const tree = (x, z, size = 1, road = true) => {
    const h = hash(x * 18.234 + z * 3.7565),
      r = hash(4.321 * z + x)
    const a = h * 6.28,
      f = size * (0.86 + 0.242 * r),
      w = f * (0.872 + h * 0.252),
      y = road ? 0.129 : 0
    item(x, y, z, w, f, w, 0x735f56, a, twigs, wood)
    item(x, y, z, w, f, w, palette[Math.floor(hash(z * 0.767 + x) * palette.length)], a, foliage, leaf)
    if (!road) return
    item(x, 0.173, z, 1.586, 1.586, 1, 0xebeeee, 0, grate, iron, -PI / 2)
  }
  // Small radial sprays share the tree atlas, wind and alpha filtering.
  // Only create their geometry in a district containing low planting.
  let shrub
  tree.shrub = (x, y, z, w, h, d, color, yaw) => {
    if (!shrub) {
      const p = [],
        uv = [],
        tint = [],
        tri = []
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4,
          f = Math.sqrt(i / 16),
          r = 0.37 * f
        const tone = 0.773 + 0.31 * hash(i + 774)
        for (const v of [0, 1])
          for (const u of [0, 1]) {
            const l = (u - 0.5) * (0.58 + 0.26 * v)
            p.push(
              r * cos(a) * (0.53 + v) - l * sin(a),
              v * (1.15 - f * 0.36 + cos(7 * i) * 0.075),
              r * sin(a) * (0.53 + v) + l * cos(a)
            )
            uv.push(u, v)
            const lum = tone * (v ? 0.99 : 0.31)
            tint.push(lum, lum, lum * 0.825)
          }
        const n = 4 * i
        tri.push(n, n + 1, n + 2, n + 2, n + 1, n + 3)
      }
      shrub = new T.BufferGeometry()
      for (const [name, data, size] of [
        ['position', p, 3],
        ['color', tint, 3],
        ['uv', uv, 2],
      ])
        shrub.setAttribute(name, new T.Float32BufferAttribute(data, size))
      shrub.setIndex(tri)
    }
    item(x, y, z, w, h, d, color, yaw, shrub, leaf)
  }
  return tree
}
