import * as T from 'three'

// A lower sampling of the SAME surface. Keep end rings, material islands,
// skinning and both sides of closed seams. Any triangles between sheets
// (caps, rolled hems, buckles) pass through unchanged.
const built = new WeakMap()
export function streetMesh(full) {
  if (!full.sheets?.length || !full.index) return full
  if (built.has(full)) return built.get(full)
  const src = full.index.array,
    out = new src.constructor(src.length)
  let cursor = 0,
    count = 0
  function copy(end) {
    if (end > cursor) {
      out.set(src.subarray(cursor, end), count)
      count += end - cursor
    }
    cursor = end
  }
  for (const { vertex, offset, n, m, reverse, wrap, chin, radius } of full.sheets) {
    copy(offset)
    // Fine fibres under a fifth of a pixel still have the full scalp or
    // the main bound locks behind them. Retain the silhouette flyaways.
    if (wrap && radius < 0.00034 && vertex % 5 !== 0) {
      cursor = offset + n * m * 6
      continue
    }
    const stride = n + (wrap ? 0 : 1)
    const size = (k) => (k <= 5 ? k : Math.max(4, Math.ceil(k / (k >= 38 ? 3 : 2))))
    const w = wrap ? Math.min(n, Math.max(4, Math.ceil(n * 0.55))) : size(n)
    const h = wrap && radius < 0.001 ? Math.max(4, Math.ceil(m / 3)) : size(m)
    let low = 0
    for (let j = 1; j <= m; j++) {
      const py = chin?.[j]
      // The lips must be able to part even in the smallest street view.
      if (
        j < m &&
        !(py >= 930 && py <= 951) &&
        Math.floor(((j + 0.5) * h) / m) === Math.floor(((j - 0.5) * h) / m)
      )
        continue
      let left = 0
      for (let i = 1; i <= w; i++) {
        const right = wrap && i === w ? 0 : Math.round((i * n) / w)
        const a = vertex + low * stride + left,
          b = vertex + low * stride + right,
          c = vertex + j * stride + left,
          d = vertex + j * stride + right
        out[count++] = a
        out[count++] = reverse ? c : b
        out[count++] = d
        out[count++] = d
        out[count++] = reverse ? b : c
        out[count++] = a
        left = right
      }
      low = j
    }
    cursor = offset + n * m * 6
  }
  copy(src.length)
  if (count >= src.length) return full
  const g = new T.BufferGeometry()
  const ix = out.slice(0, count)
  g.name = full.name
  if (full.morphAttributes.position) {
    // WebGL packs morph targets into a texture with one texel group per
    // vertex. Compact that texture too. Map the other attributes identically.
    const remap = new Uint32Array(full.attributes.position.count),
      ids = []
    for (let i = 0; i < count; i++) {
      const x = ix[i]
      if (!remap[x]) remap[x] = ids.push(x)
      ix[i] = remap[x] - 1
    }
    function sample(source) {
      const { array, itemSize, normalized } = source
      const a = new array.constructor(ids.length * itemSize)
      for (let i = 0; i < ids.length; i++)
        for (let k = 0; k < itemSize; k++) a[i * itemSize + k] = array[ids[i] * itemSize + k]
      return new T.BufferAttribute(a, itemSize, normalized)
    }
    for (const [k, a] of Object.entries(full.attributes)) g.setAttribute(k, sample(a))
    g.morphTargetsRelative = full.morphTargetsRelative
    for (const [k, list] of Object.entries(full.morphAttributes)) g.morphAttributes[k] = list.map(sample)
  } else {
    for (const [k, a] of Object.entries(full.attributes)) g.setAttribute(k, a)
  }
  g.setIndex(new T.BufferAttribute(ix, 1))
  built.set(full, g)
  return g
}
export function streetFit(root) {
  let reduced = false,
    parts
  return (camera, height, override) => {
    if (!root.visible) return
    const m = camera.matrixWorldInverse.elements,
      p = root.position
    const depth = -(p.x * m[2] + (p.y + 1.59) * m[6] + p.z * m[10] + m[14])
    const pixels = (0.12 * height * camera.projectionMatrix.elements[5]) / Math.max(0.001, depth)
    const lower = override ?? pixels < (reduced ? 97 : 78)
    if (lower === reduced) return
    if (!parts) {
      parts = []
      root.traverse((obj) => {
        if (!obj.isMesh || !obj.geometry.sheets) return
        const full = obj.geometry,
          far = streetMesh(full)
        if (full !== far) parts.push({ obj, full, far })
      })
    }
    for (const { obj, full, far } of parts) obj.geometry = lower ? far : full
    reduced = lower
  }
}
