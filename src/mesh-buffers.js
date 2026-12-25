import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// The normal of a bevel at a given grid point depends only on the number
// of corner samples. Derive an indexed template once for the solid-colour
// trim. UV-mapped pieces take the library path to retain arc-length UVs.
let template
function bevelTemplate() {
  const layout = new T.BoxGeometry(1, 1, 1, 5, 5, 5)
  const normals = layout.attributes.normal
  const reference = new RoundedBoxGeometry(1, 1, 1, 2, 0.1)
  const source = reference.getAttribute('normal')
  const index = layout.index
  if (index.count !== source.count) throw Error('Unexpected bevel grid')
  for (let i = 0; i < index.count; i++) normals.copyAt(index.getX(i), source, i)
  reference.dispose()
  return layout
}
export function curvedBox(w, h, d, r, mapped = false) {
  if (mapped) return new RoundedBoxGeometry(w, h, d, 2, r)
  template ??= bevelTemplate()
  const g = template.clone(),
    base = g.attributes.position,
    xyz = base.array,
    n = g.attributes.normal.array
  const radius = Math.min(r, w / 2, h / 2, d / 2)
  const ix = w / 2 - radius,
    iy = h / 2 - radius,
    iz = d / 2 - radius
  for (let i = 0; i < xyz.length; i += 3) {
    xyz[i] = (xyz[i] > 0 ? ix : -ix) + radius * n[i]
    xyz[i + 1] = (xyz[i + 1] > 0 ? iy : -iy) + radius * n[i + 1]
    xyz[i + 2] = (xyz[i + 2] > 0 ? iz : -iz) + radius * n[i + 2]
  }
  return g
}

// The inputs are private, already transformed geometry copies. Preserve
// indices, hard seams and custom attributes, and allocate the result once.
export function joinParts(parts) {
  if (parts.length === 1) return parts[0]
  const g = new T.BufferGeometry()
  let n = 0,
    indexCount = 0
  for (const part of parts) {
    n += part.attributes.position.count
    indexCount += part.index?.count ?? part.attributes.position.count
  }
  for (const [name, first] of Object.entries(parts[0].attributes)) {
    const values = new first.array.constructor(n * first.itemSize)
    let offset = 0
    for (const part of parts) {
      const attr = part.attributes[name]
      if (
        !attr ||
        attr.itemSize !== first.itemSize ||
        attr.normalized !== first.normalized ||
        attr.isInterleavedBufferAttribute
      )
        throw Error('Incompatible geometry attribute ' + name)
      values.set(attr.array, offset)
      offset += attr.array.length
    }
    g.setAttribute(name, new T.BufferAttribute(values, first.itemSize, first.normalized))
  }
  const indices = n < 65535 ? new Uint16Array(indexCount) : new Uint32Array(indexCount)
  let head = 0,
    base = 0
  for (const part of parts) {
    const ix = part.index?.array
    const count = part.attributes.position.count
    if (ix) for (let i = 0; i < ix.length; i++) indices[head++] = base + ix[i]
    else for (let i = 0; i < count; i++) indices[head++] = base + i
    base += count
  }
  g.setIndex(new T.BufferAttribute(indices, 1))
  return g
}
