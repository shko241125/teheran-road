// Bundled maps use local deltas in the survey's native precision.
// JSON in data/ and the maps offered from the menu keep the original schema.
function reader(chars) {
  let index = 0
  const next = () => {
    let n = 0,
      weight = 1,
      code
    do {
      code = chars.charCodeAt(index++) - 40
      if (!(code >= 0 && code < 64) || weight > 0x40000000) throw Error('Malformed survey delta')
      n += (code & 31) * weight
      weight *= 32
    } while (code >= 32)
    if (n > 0xffffffff) throw Error('Malformed survey delta')
    return n
  }
  next.left = () => chars.length - index
  return next
}
const signed = (n) => (n & 1 ? -(n >>> 1) : n >>> 1)
// A negative-zero code is reserved for survey samples recorded as -0.0.
const coord = (prev, code) => (code === 1 ? -0 : prev + signed(code))
// Metadata stays separate from the public geometry and is discarded with
// the rows if a transfer is rejected. Entries follow stable OSM order.
export const streamedRoof = new WeakMap()
export function attachRoofs(rows, encoded) {
  if (encoded === undefined) return rows
  if (typeof encoded !== 'string') throw Error('Malformed elevations')
  const read = reader(encoded)
  for (const row of rows) {
    const token = read()
    if (!token) continue
    const detail = read(),
      levels = detail >>> 10,
      year = (detail >>> 3) & 127
    const cm = Math.floor((token - 1) / 2)
    const estimated = !!((token - 1) & 1)
    if (
      levels > 72 ||
      cm > 35000 ||
      (!levels && (!estimated || detail || !cm)) ||
      (!estimated && !cm) ||
      (levels && cm && (cm < levels * 230 || cm > levels * 650))
    )
      throw Error('Invalid elevation value')
    streamedRoof.set(row, {
      height: cm / 100,
      estimated,
      levels,
      year: year ? 1899 + year : 0,
      use: detail & 7,
    })
  }
  if (read.left()) throw Error('Trailing elevation data')
  return rows
}
export function restorePaths([size, tags, stream, elevations]) {
  if (
    !Number.isInteger(size) ||
    size < 0 ||
    typeof stream !== 'string' ||
    size > Math.floor(stream.length / 3) ||
    !Array.isArray(tags)
  )
    throw Error('Malformed survey size')
  const read = reader(stream),
    paths = new Array(size)
  let id = 0,
    x = 0,
    y = 0
  for (let i = 0; i < size; i++) {
    id += read()
    const tag = tags[read()]
    if (tag === undefined) throw Error('Malformed survey tag')
    const info = read(),
      count = info >>> 1,
      loop = info & 1
    if (count > Math.floor(read.left() / 2) || (!count && loop)) throw Error('Malformed survey span')
    const line = new Array(count + loop)
    let ax = 0,
      ay = 0,
      dx = 0,
      dy = 0
    for (let j = 0; j < count; j++) {
      // The last vertex of a four-sided footprint often closes a parallelogram.
      const parallelogram = j === 3 && count === 4 && loop
      const px = parallelogram ? x - dx : x,
        py = parallelogram ? y - dy : y
      x = coord(px, read())
      y = coord(py, read())
      if (j === 0) {
        ax = x
        ay = y
      }
      if (j === 1) {
        dx = x - ax
        dy = y - ay
      }
      line[j] = [x / 10, y / 10]
    }
    if (loop) line[count] = [line[0][0], line[0][1]]
    paths[i] = [id, tag, line]
  }
  if (read.left()) throw Error('Trailing survey data')
  return attachRoofs(paths, elevations)
}
export function unpackCorridor(meta, roads, buildings, parks) {
  return {
    ...meta,
    roads: restorePaths(roads),
    buildings: restorePaths(buildings),
    parks: restorePaths(parks),
  }
}
export function unpackContext(meta, size, str, elevations) {
  const read = reader(str),
    context = new Array(size)
  let id = 0,
    x = 0,
    z = 0
  for (let i = 0; i < size; i++) {
    id += read()
    x += signed(read())
    z += signed(read())
    context[i] = [id, x, z, read(), read(), read(), signed(read()), 'ehl'[read()]]
  }
  if (read.left()) throw Error('Trailing context data')
  return { ...meta, context: attachRoofs(context, elevations) }
}
export function unpackFootpaths(meta, size, str) {
  const read = reader(str),
    paths = new Array(size)
  let x = 0,
    z = 0
  for (let i = 0; i < size; i++) {
    const type = read(),
      n = read()
    const p = new Array(2 * n)
    for (let j = 0; j < 2 * n; j += 2) {
      x = coord(x, read())
      z = coord(z, read())
      p[j] = x / 100
      p[j + 1] = z / 100
    }
    paths[i] = [type, p]
  }
  return { ...meta, paths }
}
