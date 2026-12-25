import { readFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { deepStrictEqual } from 'node:assert'
import * as unpack from '../src/unpack-map.js'

function stream() {
  const codes = []
  function uint(value) {
    if (!Number.isInteger(value) || value < 0 || value > 0xffffffff)
      throw new RangeError('Out of range map delta ' + value)
    while (value >= 32) {
      codes.push(String.fromCharCode(72 + (value & 31)))
      value = Math.floor(value / 32)
    }
    codes.push(String.fromCharCode(40 + value))
  }
  function signed(value) {
    uint(value < 0 ? -value * 2 + 1 : value * 2)
  }
  function coord(prev, value, precision) {
    const v = Math.round(value * precision)
    if (v / precision !== value) throw new RangeError('Survey precision error at ' + value)
    if (Object.is(v, -0)) uint(1)
    else signed(v - prev)
    return v
  }
  return { uint, signed, coord, finish: () => codes.join('') }
}

// Keep only fields used by the renderer in the initial web payload. The
// complete public file, including provenance, is served through the menu.
export function elevations(rows, profile) {
  const out = stream()
  for (const row of rows) {
    const item = profile(row)
    if (!item) {
      out.uint(0)
      continue
    }
    const { height, estimated, year, levels, use } = item
    if (year && !(year >= 1900 && year <= 2026)) throw Error('Unsupported survey year')
    out.uint(1 + Math.round(height * 100) * 2 + Number(estimated))
    out.uint(levels * 1024 + (year ? year - 1899 : 0) * 8 + use)
  }
  const code = out.finish()
  const restored = unpack.attachRoofs(
    rows.map(() => []),
    code
  )
  for (let i = 0; i < rows.length; i++)
    deepStrictEqual(unpack.streamedRoof.get(restored[i]), profile(rows[i]))
  return code
}
function paths(shapes) {
  const tags = [],
    seen = new Map()
  const s = stream()
  let id = 0,
    x = 0,
    y = 0
  for (const [key, t, p] of shapes) {
    const name = JSON.stringify(t)
    if (!seen.has(name)) {
      seen.set(name, tags.length)
      tags.push(t)
    }
    const closed = p.length > 1 && p[0].every((a, j) => Object.is(a, p.at(-1)[j]))
    const count = p.length - Number(closed)
    s.uint(key - id)
    id = key
    s.uint(seen.get(name))
    s.uint(2 * count + Number(closed))
    let ax = 0,
      ay = 0,
      dx = 0,
      dy = 0
    for (let j = 0; j < count; j++) {
      const estimate = j === 3 && count === 4 && closed
      x = s.coord(estimate ? x - dx : x, p[j][0], 10)
      y = s.coord(estimate ? y - dy : y, p[j][1], 10)
      if (j === 0) {
        ax = x
        ay = y
      }
      if (j === 1) {
        dx = x - ax
        dy = y - ay
      }
    }
  }
  return [shapes.length, tags, s.finish()]
}
function blocks(rows) {
  const s = stream()
  let id = 0,
    x = 0,
    z = 0
  for (const [key, px, pz, w, d, h, a, t] of rows) {
    s.uint(key - id)
    s.signed(px - x)
    s.signed(pz - z)
    s.uint(w)
    s.uint(d)
    s.uint(h)
    s.signed(a)
    s.uint('ehl'.indexOf(t))
    id = key
    x = px
    z = pz
  }
  return [rows.length, s.finish()]
}
function walk(rows) {
  const s = stream()
  let x = 0,
    z = 0
  for (const [type, p] of rows) {
    s.uint(type)
    s.uint(p.length / 2)
    for (let j = 0; j < p.length; j += 2) {
      x = s.coord(x, p[j], 100)
      z = s.coord(z, p[j + 1], 100)
    }
  }
  return [rows.length, s.finish()]
}
export function encodeMap(data) {
  if (data.buildings) {
    const { roads, buildings, parks, ...meta } = data
    return ['unpackCorridor', [meta, paths(roads), paths(buildings), paths(parks)]]
  }
  if (data.context) {
    const { context, ...meta } = data
    return ['unpackContext', [meta, ...blocks(context)]]
  }
  const { paths: tracks, ...meta } = data
  return ['unpackFootpaths', [meta, ...walk(tracks)]]
}
export const packMap = {
  name: 'survey-deltas',
  setup(build) {
    build.onLoad({ filter: /[/\\](corridor|district|footpaths)\.json$/ }, ({ path }) => {
      const raw = JSON.parse(readFileSync(path))
      const [fn, args] = encodeMap(raw)
      const js = args.map((a) => JSON.stringify(a))
      deepStrictEqual(
        unpack[fn](...js.map((a) => JSON.parse(a))),
        raw,
        basename(path) + ' did not round trip'
      )
      return {
        loader: 'js',
        resolveDir: resolve('src'),
        contents: `import {${fn}} from './unpack-map.js';export default ${fn}(${js.join(',')});`,
      }
    })
  },
}
