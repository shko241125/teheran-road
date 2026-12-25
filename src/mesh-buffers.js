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

// Merge straight into the final typed buffers. Body panels, seals and
// trim use world-space vertices on an identity transform. Copy those in
// blocks and reserve matrix multiplication for actual local transforms.
export function packRigid(items) {
  const g = new T.BufferGeometry()
  let vertices = 0,
    indexCount = 0
  for (const { geometry: a } of items) {
    vertices += a.attributes.position.count
    indexCount += a.index?.count ?? a.attributes.position.count
  }
  const template = items[0].geometry.attributes
  for (const [name, attr] of Object.entries(template)) {
    if (name === 'color' && items[0].tint) continue
    const data = new attr.array.constructor(vertices * attr.itemSize)
    g.setAttribute(name, new T.BufferAttribute(data, attr.itemSize, attr.normalized))
  }
  if (!template.uv) g.setAttribute('uv', new T.BufferAttribute(new Float32Array(2 * vertices), 2))
  if (items[0].tint) g.setAttribute('color', new T.BufferAttribute(new Float32Array(3 * vertices), 3))
  const keys = Object.keys(g.attributes)
  const indices = vertices < 65535 ? new Uint16Array(indexCount) : new Uint32Array(indexCount)
  const normalMatrix = new T.Matrix3(),
    tmp = new T.Vector3()
  const identity = new T.Matrix4()
  let base = 0,
    head = 0
  for (const { geometry: a, matrix, tint } of items) {
    const count = a.attributes.position.count
    if (a.sheets) {
      g.sheets ??= []
      for (const s of a.sheets) g.sheets.push({ ...s, vertex: s.vertex + base, offset: s.offset + head })
    }
    const move = !matrix.equals(identity)
    if (move) normalMatrix.getNormalMatrix(matrix)
    for (const key of keys) {
      const dest = g.attributes[key]
      const src = a.attributes[key],
        offset = dest.itemSize * base
      if (key === 'color' && tint) {
        for (let i = 0; i < count; i++) dest.setXYZ(base + i, tint.r, tint.g, tint.b)
        continue
      }
      if (key === 'uv' && !src) continue
      if (
        !src ||
        src.itemSize !== dest.itemSize ||
        src.normalized !== dest.normalized ||
        src.isInterleavedBufferAttribute
      )
        throw Error('Mismatched ' + key + ' in rigid geometry')
      if (move && (key === 'position' || key === 'normal' || key === 'tangent')) {
        for (let i = 0; i < count; i++) {
          tmp.fromBufferAttribute(src, i)
          if (key === 'position') tmp.applyMatrix4(matrix)
          else if (key === 'normal') tmp.applyNormalMatrix(normalMatrix)
          else tmp.transformDirection(matrix)
          dest.setXYZ(base + i, tmp.x, tmp.y, tmp.z)
          if (key === 'tangent') dest.setW(base + i, src.getW(i))
        }
      } else dest.array.set(src.array, offset)
    }
    const ix = a.index?.array
    if (ix) for (let i = 0; i < ix.length; i++) indices[head++] = base + ix[i]
    else for (let i = 0; i < count; i++) indices[head++] = base + i
    base += count
  }
  if (items.length > 1 || items[0].geometry.index) g.setIndex(new T.BufferAttribute(indices, 1))
  return g
}
