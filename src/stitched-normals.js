import { BufferAttribute } from 'three'

// The cloth and face builders use tightly packed, indexed Float32 positions.
// Accumulate the same area-weighted normals, in index order, including the
// one Float32 rounding after every triangle. Morph deltas depend on this.
export function normalField(p, index) {
  const n = new Float32Array(p.length)
  for (let i = 0; i < index.length; i += 3) {
    const a = 3 * index[i],
      b = 3 * index[i + 1],
      c = 3 * index[i + 2]
    const x = p[c] - p[b],
      y = p[c + 1] - p[b + 1],
      z = p[c + 2] - p[b + 2]
    const u = p[a] - p[b],
      v = p[a + 1] - p[b + 1],
      w = p[a + 2] - p[b + 2]
    const dx = y * w - z * v,
      dy = z * u - x * w,
      dz = x * v - y * u
    n[a] += dx
    n[a + 1] += dy
    n[a + 2] += dz
    n[b] += dx
    n[b + 1] += dy
    n[b + 2] += dz
    n[c] += dx
    n[c + 1] += dy
    n[c + 2] += dz
  }
  for (let i = 0; i < n.length; i += 3) {
    const x = n[i],
      y = n[i + 1],
      z = n[i + 2]
    const s = 1 / (Math.sqrt(x * x + y * y + z * z) || 1)
    n[i] = x * s
    n[i + 1] = y * s
    n[i + 2] = z * s
  }
  return n
}
export function smoothPanels(g) {
  g.setAttribute('normal', new BufferAttribute(normalField(g.attributes.position.array, g.index.array), 3))
}
