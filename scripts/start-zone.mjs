import { siteBlockers } from '../src/transit-layout.js'
import { blocked, center, crossings } from '../src/world.js'
import { names } from '../src/tower-plan.js'
import { roofFor } from '../src/roof-book.js'
import { encodeMap, elevations } from './pack-map.mjs'
import { unpackCorridor, restorePaths } from '../src/unpack-map.js'
import { deepStrictEqual } from 'node:assert'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'

// Keep the Samseong end of the corridor intact. The seam follows a
// render-cell edge with a 24 m guard band for shop placement.
// Include every tower and the small set of polygons that influence the
// exact public-space layout on either side of the entire boulevard.
export function startZone(data) {
  const start = [],
    tail = [],
    seam = 1530
  const required = new Set([...siteBlockers, ...names.keys()])
  for (let z = -180; z < 2840; z += 48) {
    if (crossings.some((k) => Math.abs(k - z) < (k === 2528 ? 49 : 24))) continue
    for (const side of [-1, 1]) blocked(center(z) + side * 21.38, z, 0.42, required)
  }
  for (const row of data.buildings) {
    const early = required.has(row[0]) || row[2].some(([z]) => z >= seam - 24)
    ;(early ? start : tail).push(row)
  }
  const pack = encodeMap({ ...data, buildings: tail })[1][2]
  pack.push(elevations(tail, roofFor))
  const extra = JSON.stringify(pack)
  const version = createHash('sha256').update(extra).digest('hex')
  const west = {
    seam,
    total: data.buildings.length,
    count: tail.length,
    bytes: Buffer.byteLength(extra),
    version,
    url: 'data/west.json?v=' + version.slice(0, 12),
  }
  const [, args] = encodeMap({ ...data, buildings: start, west })
  args[2].push(elevations(start, roofFor))
  const parsed = unpackCorridor(...JSON.parse(JSON.stringify(args)))
  delete parsed.west
  parsed.buildings.push(...restorePaths(JSON.parse(extra)))
  parsed.buildings.sort((a, b) => a[0] - b[0])
  deepStrictEqual(parsed, data, 'two-stage survey must reproduce every row')
  return {
    west,
    start,
    extra,
    plugin: {
      name: 'start-zone',
      setup(build) {
        build.onLoad({ filter: /[/\\]corridor\.json$/ }, () => ({
          loader: 'js',
          resolveDir: resolve('src'),
          contents:
            "import {unpackCorridor} from './unpack-map.js';export default unpackCorridor(" +
            args.map((a) => JSON.stringify(a)).join(',') +
            ');',
        }))
      },
    },
  }
}
