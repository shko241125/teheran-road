import register from '../data/register.json' with { type: 'json' }
import { streamedRoof } from './unpack-map.js'

// The source JSON is also available from the credits. The web build sends
// just the rendering fields in the same order as the associated geometry.
// This keeps the original OSM arrays valid, including downloadable data.
function buildBook() {
  if (!register.records) return null
  const book = new Map()
  const estimates = new Map(register.estimates)
  for (const list of [register.records, register.context]) {
    for (const [id, cm, levels, year, use] of list) {
      const dm = estimates.get(id)
      book.set(id, { height: cm ? cm / 100 : (dm || 0) / 10, levels, year, use, estimated: !cm })
    }
  }
  for (const [id, dm] of estimates)
    if (!book.has(id)) book.set(id, { height: dm / 10, levels: 0, use: 0, year: 0, estimated: true })
  return book
}
const full = buildBook()
export const roofFor = (row) => (full ? full.get(row[0]) : streamedRoof.get(row))
export function roofHeight(row) {
  const info = roofFor(row)
  return row[7] === 'h' && !(info?.levels && row[5] < info.levels * 2) ? row[5] : info?.height || row[5]
}
