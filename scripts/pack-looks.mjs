import { createHash } from 'node:crypto'
import { restoreLook } from '../src/restore-look.js'

// Reuse only identical GLB buffer views, never approximate vertices or
// recompress image data. Store all headers and padding as literal bytes.
function views(file) {
  const size = file.readUInt32LE(12)
  const gltf = JSON.parse(file.subarray(20, 20 + size))
  return gltf.bufferViews
    .map((v) => {
      const offset = 28 + size + (v.byteOffset || 0)
      const end = offset + v.byteLength
      const key = createHash('sha256').update(file.subarray(offset, end)).digest('hex')
      return { key, offset, end }
    })
    .sort((a, b) => a.offset - b.offset)
}
export function costumePacker(base) {
  const refs = new Map(views(base).map((v) => [v.key, v.offset]))
  return (file) => {
    let cursor = 0
    const parts = [],
      ranges = []
    for (const { key, offset, end } of views(file)) {
      if (offset < cursor || !refs.has(key) || end - offset <= 12) continue
      parts.push(file.subarray(cursor, offset))
      ranges.push(offset, refs.get(key), end - offset)
      cursor = end
    }
    parts.push(file.subarray(cursor))
    const header = Buffer.alloc(8 + ranges.length * 4)
    header.writeUInt32LE(file.length)
    header.writeUInt32LE(ranges.length / 3, 4)
    ranges.forEach((v, i) => header.writeUInt32LE(v, 8 + i * 4))
    const packed = Buffer.concat([header, ...parts])
    if (!file.equals(restoreLook(packed, base))) throw Error('Outfit round trip failed')
    return packed
  }
}
