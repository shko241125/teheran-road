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
export function restorePaths([size, tags, stream]) {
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
  return paths
}
export function unpackCorridor(meta, roads, buildings, parks) {
  return {
    ...meta,
    roads: restorePaths(roads),
    buildings: restorePaths(buildings),
    parks: restorePaths(parks),
  }
}
export function unpackContext(meta, size, str) {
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
  return { ...meta, context }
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
