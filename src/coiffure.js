import * as T from 'three'
import { skinPoint, profile, scale, smooth } from './cranium.js'
import { hash } from './world.js'
import { clamp } from './sim.js'
import { rootDepth } from './hairline.js'
const { sin, cos, PI } = Math

// A continuous family of swept curves from forehead, temples and nape
// to one common tie. Use ellipsoid angles so no chord cuts into the skull.
function lock(angle, h) {
  const origin = skinPoint(angle, h, -1.2)
  const x0 = origin[0] / 0.079,
    y0 = (origin[1] - 0.004) / 0.128,
    z0 = (origin[2] - 0.006) / 0.112
  const r0 = Math.hypot(x0, y0, z0)
  const az = Math.atan2(x0, y0)
  const th = Math.acos(-z0 / r0)
  const swell = 0.013 * sin(angle * 21.7) + 0.008 * sin(angle * 47.2) + 0.005 * cos(angle * 84)
  return (t, extra = 0) => {
    const f = Math.min(1, t * 5.72),
      ease = f * f * (3 - 2 * f)
    const bend = th + (PI - 0.146 - th) * t
    const phase = az + (angle - az) * t + 0.04 * sin(PI * t) + 0.011 * sin(6 * t + angle * 5)
    const amp = (1.026 + swell * (1 - t)) * ease + r0 * (1 - ease) + extra
    const stand = amp * sin(bend)
    const rise = 0.009 * sin(PI * t) * Math.max(0, cos(angle))
    let x = 0.079 * stand * sin(phase)
    let z = 0.006 - 0.112 * amp * cos(bend)
    const y =
      0.004 +
      0.126 * stand * cos(phase) +
      rise * 0.47 -
      0.037 * t ** 3 +
      0.017 * Math.max(0, -Math.cos(phase)) * Math.sin(Math.PI * t)
    // Above the ear, the cranium is broader than a swept ellipsoid.
    // Solve for the exterior envelope at each section, preserving each
    // fibre's height over it. Ease into the anchor to avoid a socket.
    if (y > 0.022 && y < 0.129) {
      const h = 565 - (y * 1000 + 1.27 * Math.exp(-(((y - 0.071) / 0.022) ** 2))) / scale
      const [w, front, back] = profile(h)
      const height = 0.0031 + 0.056 * swell + 0.092 * extra
      const lateral = Math.abs(x) / (0.001 * w * scale + height)
      const along = z / (0.001 * (z > 0 ? back : front) + height)
      const norm = lateral ** (z > 0 ? 2 : 2.31) + along * along
      const gain = Math.min(1.58, 1 / Math.sqrt(Math.max(1e-6, norm))) - 1
      const fit = 0.5 * (gain + Math.sqrt(gain * gain + 0.0016))
      const edge =
        smooth(Math.min(1, t * 9.3)) *
        smooth(Math.min(1, (y - 0.022) / 0.034)) *
        smooth(Math.min(1, (0.129 - y) / 0.018))
      x *= 1 + edge * fit
      z *= 1 + edge * fit
    }
    // Press the gathered hair behind the helix. Use a continuous falloff
    // around the front and top of the ear instead of clipping whole locks.
    const under =
      smooth(clamp((0.021 - y) / 0.013, 0, 1)) * smooth(clamp((0.031 - Math.abs(z - 0.002)) / 0.015, 0, 1))
    x -= Math.sign(x) * under * Math.max(0, Math.abs(x) - 0.0712)
    return [x, y, z]
  }
}
let scalp
function crown() {
  const pos = [],
    uv = [],
    indices = []
  const rings = 287,
    steps = 44
  for (let i = 0; i <= rings; i++) {
    const az = ((2 * i) / rings - 1) * PI
    const sweep = lock(az, rootDepth(az))
    for (let j = 0; j <= steps; j++) {
      const v = j / steps
      pos.push(...sweep(v))
      uv.push(i / rings, v)
      const a = pos.length / 3 - 1
      if (i && j) indices.push(a - steps - 2, a - 1, a, a - steps - 2, a, a - steps - 1)
    }
  }
  const g = new T.BufferGeometry()
  g.sheets = [{ vertex: 0, offset: 0, n: steps, m: rings, reverse: true }]
  g.setIndex(indices)
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  g.computeTangents()
  const m = new T.MeshPhongMaterial({
    color: 0x21141c,
    specular: 0x312730,
    shininess: 29,
    side: T.DoubleSide,
  })
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      '#ifndef USE_TANGENT\nattribute vec4 tangent;\n#endif\nvarying vec2 strand;varying vec3 flow;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        `
     #include <begin_vertex>
     strand=uv;flow=normalMatrix * cross(normal,tangent.xyz)*tangent.w;
   `
      )
    s.fragmentShader =
      'varying vec2 strand;varying vec3 flow;\n' +
      s.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
     #include <color_fragment>
     float w=strand.x*6.283185;
     float cut=sin(w*124.8)+.64*sin(w*793.)+.47*sin(w*317.)+.32*cos(w*1413.);
     if(strand.y<.0063+.0136*cut) discard;
     float comb=w-.0015*cos(w*39.+strand.y*10.);
     float coarse=sin(comb*174.)*.24+cos(342.*comb+1.)*.265;
     float thin=sin(comb*631.+sin(w*331.))*.196+sin(comb*899.+strand.y*8.)*.155;
     float fiber=clamp(.855+coarse+thin*(1.-smoothstep(.002,.014,fwidth(w))),.2,1.59);
     diffuseColor.rgb*=fiber;
   `
        )
        .replace(
          '#include <opaque_fragment>',
          `
     vec3 dir=normalize(flow);
     float band=dot(dir,normalize(vViewPosition));
     float hue=exp(-17.*(band-.132)*(band-.132));
     outgoingLight+=vec3(.018,.012,.011)*hue*fiber
       +vec3(.008,.013,.026)*(1.-abs(dot(normal,normalize(vViewPosition))))*fiber;
     #include <opaque_fragment>
   `
        )
  }
  return { g, m }
}
export function coiffure(hair, roots) {
  const { g, m } = (scalp ??= crown())
  hair.add(new T.Mesh(g, m))
  // Sweep a group of tapered filaments over the scalp. Temple wisps start
  // slightly below the main edge and enter along the tangent, not radially.
  for (let i = 0; i < 367; i++) {
    const a = (((i + hash(i + 191) * 0.97) / 367) * 2 - 1) * PI
    const r = hash(121 + i * 17.3),
      b = hash(34 + i * 91),
      w = hash(915 + i)
    const wispy = i % 3 === 0
    const line = lock(a, rootDepth(a) + (wispy ? 1 : 0) * (3 + 26 * r) + 8 * b)
    const n = wispy ? 7 : 11
    const length = wispy ? 0.27 + 0.39 * r : 0.96
    const points = []
    for (let j = 0; j <= n; j++) {
      const t = (length * j) / n
      const f = sin((PI * j) / n)
      const offset = (0.002 + 0.012 * b) * f + 0.002 * b + 0.002 * cos(t * 13 + r)
      const p = line(t, offset)
      if (wispy) {
        p[0] += 0.0019 * sin(t * 16 + 0.4 * i) * f
        p[1] += 0.0022 * sin(t * 22 + i) * f
      }
      points.push(p)
    }
    roots.line(
      points,
      wispy ? 0.00011 + 0.00011 * b : 0.000184 + 0.000323 * w,
      0.18,
      0.028,
      null,
      wispy ? 1 : 1.55,
      n + 3,
      4
    )
  }
  for (const s of [-1, 1]) {
    // Short curved sideburns soften the silhouette where the tail pulls
    // the temple hair back. Follow the actual cheek and temple surfaces.
    for (let i = 0; i < 113; i++) {
      const u = hash(74.16 * i + 18 * s + 1),
        v = hash(672.86 * i + 69),
        w = hash(937.15 * i + s * 21)
      const start = 1.109 + 0.266 * u
      const angle = start + 0.024 * v
      const h = rootDepth(start * s) - 64 - 47 * v
      const depth = 85 + 121 * w + 29 * Math.sin(7.2 * u)
      const points = []
      for (let j = 0; j <= 9; j++) {
        const t = j / 9
        const a = (angle - (0.092 - 0.06 * v) * t + 0.014 * Math.sin(6 * t + u * 13) + 0.066 * t * t) * s
        const p = skinPoint(a, h + t * depth, 0.59 + 0.61 * Math.sin(PI * t) + 0.61 * w)
        points.push(p)
      }
      roots.line(points, 0.000086 + 0.000137 * v, 0.52, 0.006, null, 1.13, 10, 4)
    }
    // Each bundle is built of unequal curved fibres. Keep a gap at the ear
    // so the radio and the physical ear remain visible from the side.
    for (let i = 0; i < 36; i++) {
      const u = hash(561 + i * 9.1 + s * 17),
        v = hash(654 + i * 11.1 + s * 16),
        f = hash(i + 316 + s * 131)
      const long = i < 13
      const angle = s * (long ? 0.95 + 0.095 * u : 1.096 + 0.05 * u)
      const h = rootDepth(angle) - 26 + f * 14
      const a = skinPoint(angle, h, 0.6)
      const start = a[1]
      const reach = long ? 0.062 + 0.012 * u : 0.034 + 0.013 * u
      roots.line(
        [
          a,
          [s * (long ? 0.064 + 0.004 * v : 0.072 + 0.002 * u), start - 0.016, -reach + 0.001 * f],
          [s * (long ? 0.065 + 0.003 * u : 0.073 + 0.002 * u), 0.004 + 0.005 * v, -reach + 0.009 * f],
          [s * (long ? 0.063 + 0.005 * v : 0.072 + 0.004 * v), -0.018 - 0.008 * u, -reach + 0.016 * v],
          [s * (0.056 + 0.008 * v + 0.004 * u), -0.038 - (long ? 0.039 : 0.024) * v, -reach + 0.009 * f],
        ],
        0.000087 + 0.000218 * f,
        0.24,
        0.008,
        null,
        1.19,
        13,
        4
      )
    }
  }
}
