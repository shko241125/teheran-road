// Surroundings only affect the skyline. The detailed collision survey
// and street-level geometry are assembled independently.
import { roofHeight } from './roof-book.js'
import { unpackContext } from './unpack-map.js'
export const cellSize = 525
export const keyAt = ([, x, z]) => Math.floor(x / cellSize) * 100 + Math.floor(z / cellSize)

export function splitSurroundings({ context, ...meta }) {
  const first = [],
    later = [],
    cells = {}
  for (const row of context) {
    const [, x, z, width, depth, height] = row
    // Estimate distance to the playable road envelope, including the corners
    // of each lot. Preserve high silhouettes regardless of their distance.
    const d = Math.hypot(x - z * 0.027, Math.max(0, -z, z - 2520)) - Math.hypot(width, depth) * 0.5
    const k = keyAt(row)
    cells[k] = (cells[k] || 0) + 1
    if (height >= 45 || roofHeight(row) >= 45 || d < 470) first.push(row)
    else later.push(row)
  }
  return { seed: { ...meta, context: first }, later, limits: { cells, total: context.length } }
}
export function unpackSurroundings(seed, layer, payload) {
  const rows = layer.total - seed.length
  if (
    !Array.isArray(payload) ||
    payload.length !== (layer.elevations ? 3 : 2) ||
    (layer.elevations && (typeof payload[2] !== 'string' || payload[2].length !== layer.elevations)) ||
    payload[0] !== rows ||
    typeof payload[1] !== 'string' ||
    payload[1].length !== layer.bytes
  )
    throw Error('Background payload mismatch')
  const other = unpackContext({}, rows, payload[1], payload[2]).context
  const all = seed.concat(other).sort((a, b) => a[0] - b[0])
  let prior = -1
  const remaining = { ...layer.cells }
  for (const b of all) {
    const [id, x, z, w, d, h, angle, source] = b
    if (
      !source ||
      id <= prior ||
      !Number.isSafeInteger(id) ||
      Math.abs(x) > 1e5 ||
      Math.abs(z) > 1e5 ||
      !w ||
      !d ||
      !h ||
      Math.max(w, d, h, Math.abs(angle)) > 1e4 ||
      !remaining[keyAt(b)]
    )
      throw Error('Invalid building location')
    remaining[keyAt(b)]--
    prior = id
  }
  return all
}
