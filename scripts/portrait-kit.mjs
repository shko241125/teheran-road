// Seoyeon Ahn's GLB uses a single atlas and welded, closed eyes/lips.
// Reproject the front onto an editable relief. Keep the sides, ears,
// hair, bun and radio on the original topology. Measurements in mm.
import assert from 'node:assert/strict'
import jpeg from 'jpeg-js'
const clamp = (x) => Math.min(1, Math.max(0, x))
const ease = (x) => {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
const mix = (a, b, f) => a + (b - a) * f
const width = 600,
  height = 720
function capture(tris, atlas) {
  const {
    data,
    width: w,
    height: h,
  } = jpeg.decode(atlas, { useTArray: true, formatAsRGBA: true, maxMemoryUsageInMB: 768 })
  const z = new Float32Array(width * height)
  const rgb = new Uint8Array(z.length * 4)
  for (const [a, b, c] of tris) {
    if (Math.min(a.z, b.z, c.z) < 48) continue
    const u = b.x - a.x,
      v = b.y - a.y,
      r = c.x - a.x,
      s = c.y - a.y
    const det = u * s - r * v
    if (Math.abs(det) < 1e-5) continue
    const loX = Math.max(0, Math.floor(300 + 4 * Math.min(a.x, b.x, c.x)))
    const hiX = Math.min(width, Math.ceil(300 + 4 * Math.max(a.x, b.x, c.x)))
    const loY = Math.max(0, Math.floor(4 * (1730 - Math.max(a.y, b.y, c.y))))
    const hiY = Math.min(height, Math.ceil(4 * (1730 - Math.min(a.y, b.y, c.y))))
    for (let j = loY; j < hiY; j++) {
      for (let i = loX; i < hiX; i++) {
        const dx = (i + 0.5) / 4 - 75 - a.x,
          dy = 1730 - (j + 0.5) / 4 - a.y
        const f = (dx * s - dy * r) / det,
          g = (dy * u - dx * v) / det,
          k = 1 - f - g
        if (Math.min(f, g, k) < -1e-6) continue
        const p = j * width + i,
          d = k * a.z + f * b.z + g * c.z
        if (z[p] >= d) continue
        z[p] = d
        const x = Math.min(w - 1.001, Math.max(0, (k * a.u + f * b.u + g * c.u) * w - 0.5))
        const y = Math.min(h - 1.001, Math.max(0, (k * a.v + f * b.v + g * c.v) * h - 0.5))
        const id = 4 * (Math.floor(y) * w + Math.floor(x)),
          tx = x % 1,
          ty = y % 1
        for (let ch = 0; ch < 3; ch++) {
          const n = id + ch,
            m = n + w * 4
          rgb[p * 4 + ch] = Math.round(
            mix(mix(data[n], data[n + 4], tx), mix(data[m], data[m + 4], tx), ty)
          )
        }
      }
    }
  }
  // Fill the damaged, formerly obscured cheek using the opposite cheek
  // from the same scan. Keep the original asymmetry around the nose.
  for (let j = 0; j < height; j++) {
    for (let i = 300; i < width; i++) {
      const p = j * width + i,
        x = (i + 0.5) / 4 - 75,
        y = 1730 - (j + 0.5) / 4
      const q = p + 599 - 2 * i - Math.round(4 * ease((x - 9) / 14) * ease((y - 1574) / 13))
      const side =
        ease((x - 8 + 5 * ease((1589 - y) / 8)) / 10) *
        ease((1698 - y) / 14) *
        ease((66 - x) / 12) *
        ease((y - 1554 - 0.0085 * x * x) / 7)
      if (!side || !z[q]) continue
      z[p] = mix(z[p], z[q] + 1.15, side)
      for (let ch = 0; ch < 3; ch++)
        rgb[p * 4 + ch] = Math.round(mix(rgb[p * 4 + ch], rgb[q * 4 + ch] * 1.03, side))
    }
  }
  // Sample the original lid skin instead of stretching painted pupils
  // across the eyelids during a blink.
  const copy = rgb.slice()
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const p = j * width + i,
        x = Math.abs((i + 0.5) / 4 - 75),
        y = 1730 - (j + 0.5) / 4
      const t = clamp((x - 21) / 33)
      const edge = Math.sin(Math.PI * t) ** 0.77
      const centre = 1664.9 + 5.4 * t + 1.24 * edge
      const fade = ease((x - 14) / 9) * ease((64 - x) / 10) * ease((21 - Math.abs(y - centre)) / 11)
      if (!fade) continue
      for (let ch = 0; ch < 3; ch++) {
        let a = 0,
          b = 0
        for (let q = -5; q <= 5; q++) {
          a += copy[(Math.round((1729.875 - centre - 13.1) * 4) * width + i + q * 4) * 4 + ch]
          b += copy[(Math.round((1729.875 - centre + 16.4) * 4) * width + i + q * 4) * 4 + ch]
        }
        const skin = mix(b / 11, a / 11, ease((y - centre + 12) / 25))
        rgb[p * 4 + ch] = Math.round(mix(copy[p * 4 + ch], skin, fade))
      }
    }
  // Sample every half millimetre to keep the animation grid independent
  // of atlas resolution. Smooth the small pits in the original eye sockets.
  const depth = new Uint16Array(300 * 360)
  for (let j = 0; j < 360; j++)
    for (let i = 0; i < 300; i++) {
      const x = i / 2 - 75,
        y = 1730 - j / 2
      const rad =
        Math.abs(y - 1669) < 13 && Math.abs(x) > 14 && Math.abs(x) < 59 ? 8 : Math.abs(x) > 24 ? 5 : 2
      let sum = 0,
        d = 0
      for (let a = -rad; a < rad; a++)
        for (let b = -rad; b < rad; b++) {
          const value = z[(2 * j + a) * width + 2 * i + b]
          if (value > 64) {
            const w = (rad - Math.abs(a + 0.5)) * (rad - Math.abs(b + 0.5))
            d += value * w
            sum += w
          }
        }
      depth[j * 300 + i] = Math.round((d / (sum || 1)) * 256)
    }
  return {
    source: data,
    width: w,
    height: h,
    depth,
    skin: jpeg.encode({ data: rgb, width, height }, 98).data,
  }
}
export function portraitKit(vertices, indices, atlas) {
  const byId = new Map(),
    all = []
  function point(id) {
    if (!byId.has(id)) {
      const k = id * 40
      const vec = (offset) => vertices.readFloatLE(k + offset) * 1000
      const p = {
        x: vec(0),
        y: vec(4),
        z: vec(8),
        u: vertices.readUInt16LE(k + 24) / 65535,
        v: vertices.readUInt16LE(k + 26) / 65535,
        id,
      }
      p.weld = [p.x, p.y, p.z].map((v) => Math.round(v * 100)).join('/')
      byId.set(id, p)
    }
    return byId.get(id)
  }
  for (let k = 0; k < indices.length; k += 12) {
    const ids = [0, 4, 8].map((c) => indices.readUInt32LE(k + c))
    if (ids.some((id) => vertices.readFloatLE(40 * id + 4) < 1.539)) continue
    const face = ids.map(point)
    if (face.some(({ x, y, z }) => z > -92 && y < 1553 + Math.max(0, 91 - z) * 0.47)) continue
    all.push(face)
  }
  // Two disconnected islands are the amber lens and its metal microphone.
  // Seeds are fixed by the SHA-256 in field-kit.mjs, welded across UV seams.
  function island(id) {
    const set = new Set([point(id).weld])
    let before
    do {
      before = set.size
      for (const f of all) if (f.some((p) => set.has(p.weld))) for (const p of f) set.add(p.weld)
    } while (set.size > before)
    return set
  }
  const shield = island(133185),
    mic = island(133829)
  const main = [],
    rim = [],
    lens = []
  for (const f of all) {
    const key = f[0].weld
    if (shield.has(key)) lens.push(f)
    else if (mic.has(key)) rim.push(f)
    else main.push(f)
  }
  assert.ok(lens.length > 100 && lens.length < 1300 && rim.length > 40 && rim.length < 400)
  const { depth, skin, source, width: w, height: h } = capture(main, atlas)
  // The original visor obscures some of the underlying skin. Repair the
  // missing albedo along the exposed mandible using its opposite surface.
  const samples = [...byId.values()].filter((p) => p.x < 0 && p.z > 0 && p.y > 1554 && p.y < 1703)
  function dye(p) {
    const { x, y, z } = p
    if (x < 0 || z < 4 || y > 1700) return [0, 0, 0]
    let sum = 0
    const color = [0, 0, 0]
    for (const q of samples) {
      const r = (x + q.x) ** 2 + (y - q.y) ** 2 + (z - q.z) ** 2
      if (r > 245) continue
      const f = 1 / (6 + r) ** 1.62
      const k = 4 * (Math.min(h - 1, Math.floor(q.v * h)) * w + Math.min(w - 1, Math.floor(q.u * w)))
      for (let c = 0; c < 3; c++) color[c] += f * source[k + c]
      sum += f
    }
    return color.map((c) => Math.round(c / (sum || 1)))
  }
  const ids = new Map(),
    raw = [],
    faces = []
  // Under the editable region, retire only the covered triangles.
  const outer = main.filter(
    (f) => !f.every(({ x, y, z }) => z > 78 && Math.abs(x) < 61 && y > 1571 + 0.0106 * x * x && y < 1714)
  )
  for (const tri of [outer, rim, lens])
    for (const f of tri)
      for (const p of f) {
        if (!ids.has(p)) {
          ids.set(p, ids.size)
          const k = p.id * 40
          raw.push(Math.round(p.x * 128), Math.round((p.y - 1667) * 128), Math.round((p.z - 25) * 128))
          for (let i = 0; i < 3; i++) raw.push(Math.round(vertices.readFloatLE(k + 12 + 4 * i) * 32767))
          raw.push(p.u * 65535, p.v * 65535, ...dye(p))
        }
        faces.push(ids.get(p))
      }
  assert.ok(ids.size < 65536)
  return {
    info: {
      points: ids.size,
      groups: [outer.length * 3, rim.length * 3, lens.length * 3],
      bytes: skin.length,
    },
    parts: [new Uint16Array(raw), new Uint16Array(faces), depth, skin],
  }
}
