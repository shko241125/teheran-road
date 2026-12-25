import * as T from 'three'

// Storefront, crossing and advertisement images. Keep original local
// fonts in the atlas and give reverse-facing blades their own legible UVs.
export function boulevardAtlas(canvasTexture, chunk, chunks) {
  const map = canvasTexture(2048, 2048, () => {}),
    c = map.image.getContext('2d')
  const mat = new T.MeshBasicMaterial({ map }),
    index = new WeakMap()
  let dirty = false
  let posters = 0,
    fronts = 0,
    blades = 0,
    boards = 0
  function pack(tex) {
    if (index.has(tex)) return index.get(tex)
    let { width: w, height: h } = tex.image
    let x, y
    if (tex.userData.board) {
      x = 1546
      y = 879 + boards++ * 116
      w = 496
      h = 112
      if (boards > 10) throw Error('Directional sign count')
    } else if (w === 768 && h === 192) {
      const i = fronts++
      x = (i % 2) * 772 + 2
      y = Math.floor(i / 2) * 196 + 2
      if (i >= 10) throw Error('Wide sign count')
    } else if (w === 512 && h === 768) {
      x = posters++ * 516 + 2
      y = 982
      if (posters > 3) throw Error('Poster count')
    } else if (w === 160 && h === 432) {
      const i = blades++
      x = 1546 + (i % 3) * 166
      y = Math.floor(i / 3) * 438 + 2
      if (i >= 6) throw Error('Blade sign count')
    } else throw Error('Unrecognized sign dimensions')
    dirty = true
    c.drawImage(tex.image, x, y, w, h)
    const l = (x + 1) / 2048,
      r = (x + w - 1) / 2048,
      t = 1 - (y + 1) / 2048,
      b = 1 - (y + h - 1) / 2048
    const uv = [
      [l, b],
      [r, b],
      [r, t],
      [l, t],
    ]
    index.set(tex, uv)
    return uv
  }
  function sign(x, y, z, w, h, r, tex) {
    const group = chunk(x, z)
    if (!group.boulevard) group.boulevard = { pos: [], uv: [] }
    const data = group.boulevard,
      uv = pack(tex)
    const c = Math.cos(r),
      s = Math.sin(r)
    for (const side of [1, -1]) {
      for (const i of [0, 1, 2, 0, 2, 3]) {
        const u = ((i === 1 || i === 2 ? 1 : -1) * side * w) / 2
        data.pos.push(x + u * c, y + (i >= 2 ? h * 0.5 : -h * 0.5), z - u * s)
        data.uv.push(...uv[i])
      }
    }
  }
  function finish(minimumZ = -Infinity) {
    if (dirty) map.needsUpdate = true
    dirty = false
    for (const part of chunks.values()) {
      if (part.z < minimumZ) continue
      const data = part.boulevard
      if (!data) continue
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(data.pos, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(data.uv, 2))
      part.group.add(new T.Mesh(geo, mat))
      delete part.boulevard
    }
  }
  return { sign, finish }
}
