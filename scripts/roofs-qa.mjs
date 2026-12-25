import { towers } from './glass-views.mjs'
import { lens, capture } from './stills.mjs'
import { writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { buildings } from '../src/world.js'
import { roofHeight } from '../src/roof-book.js'
import district from '../data/district.json' with { type: 'json' }
const views = [
  ['twins', 218, [28, 35, 227], [-25, 38, 211], 78, 1],
  ['twins-high', 204, [17, 111, 276], [-35, 24, 198], 58, 2],
  ['twins-low', 210, [36, 4, 180], [-22, 31, 211], 63, 1],
  ['twins-road', 210, [19, 3, 286], [-20, 19, 210], 55, 2],
  ['sun', 850, [17, 36, 823], [77, 36, 850], 76, 1],
  ['sun-road', 850, [26, 6, 806], [84, 31, 858], 64, 2],
  ['homes', 1420, [289, 77, 1439], [195, 10, 1422], 51, 1],
  ['homes-east', 1434, [245, 57, 1513], [189, 11, 1426], 55, 2],
  ['square', 1220, [310, 87, 1347], [253, 14, 1226], 52, 1],
  ['alley', 1651, [105, 105, 1698], [138, 19, 1640], 58, 1],
  ['rise', 2031, [134, 72, 2079], [172, 17, 2028], 62, 2],
  ['east', 2340, [80, 140, 2530], [82, 30, 2210], 57, 2],
  ['center', 1400, [-24, 131, 1610], [93, 37, 1275], 57, 2],
  ['west', 272, [46, 121, 423], [5, 24, 101], 47, 1],
  ['glass', 2460, [124, 68, 2557], [12, 66, 2466], 66, 1],
  ['glass-day', 2474, [73, 13, 2591], [15, 59, 2472], 71, 1],
  ['window', 218, [9, 47, 213], [-23, 38, 211], 48, 2],
  ['lane', 810, [35, 2, 829], [54, 4, 723], 52, 2],
  ['haze', 1175, [42, 5, 1140], [52, 12, 1700], 45, 1],
  ['lights', 438, [32, 15, 436], [-4, 27, 173], 53, 3],
]
const root = fileURLToPath(new URL('../', import.meta.url))
const registry = JSON.parse(readFileSync(resolve(root, 'data/register.json')))
async function audit(p, legacy) {
  await p.waitForFunction(() => nightline.west.current && nightline.perimeter().state === 'ready')
  if (legacy) return {}
  const data = await p.evaluate(() => {
    const { buildings, scene } = nightline
    const near = buildings.map((b) => [b.id, b.h, b.levels, b.year, b.use, b.source])
    const other = []
    scene.traverse((o) => {
      if (o.name !== 'surroundings') return
      const m = o.instanceMatrix.array
      for (let i = 0; i < o.count; i++) {
        const j = 16 * i
        other.push([m[j + 12], m[j + 14], Math.round((m[j + 5] - 1) * 100)])
      }
    })
    return { near, other }
  })
  assert.deepEqual(
    data.near,
    buildings.map((b) => [b.id, b.h, b.levels, b.year, b.use, b.source])
  )
  assert.deepEqual(
    data.other.sort(),
    district.context.map((r) => [r[1], r[2], Math.round(roofHeight(r) * 100)]).sort()
  )
  await p.evaluate(() => (document.getElementById('credits').open = true))
  await p.waitForFunction(() =>
    document.getElementById('registerFile').href.match(/blob:|register\.json\?v=/)
  )
  assert.deepEqual(
    await p.evaluate(async () => await (await fetch(document.getElementById('registerFile').href)).json()),
    registry
  )
  await p.evaluate(() => (document.getElementById('credits').open = false))
  return {
    matched: data.near.length,
    distant: data.other.length,
    records: registry.records.length,
    registered: registry.context.length,
    estimated: registry.estimates.length,
  }
}
export async function roofsQA({ browser, checks }) {
  const version = process.argv.find((s) => /^--versus\d\d$/.test(s))?.slice(8)
  const glass = process.argv.includes('--glass')
  const stem =
    process.argv.find((s) => /^--tag=[a-z0-9-]+$/.test(s))?.slice(6) || (glass ? 'glass24' : 'roof23')
  const filter = process.argv
    .find((s) => s.startsWith('--view='))
    ?.slice(7)
    .split(',')
  const stats = []
  const screens = [
    ['web', 'http://127.0.0.1:4173/'],
    ['offline', pathToFileURL(resolve(root, 'Nightline.html')).href],
  ]
  if (version)
    screens.unshift([
      'prior',
      pathToFileURL(resolve(root, '.tools/prior' + version + '/Nightline.html')).href,
    ])
  for (const [kind, url] of screens) {
    const p = await browser.newPage({ viewport: { width: 1600, height: 940 } })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text().slice(0, 450))
    })
    await p.goto(url + '?qa')
    await p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
    const ok = await audit(p, kind === 'prior')
    const report = { kind, ...ok, frames: [], errors }
    console.log(kind, ok)
    if (kind !== 'offline') {
      await lens(p)
      for (const [name, z, eye, aim, fov, light, rain = 1] of glass ? towers : views) {
        if (filter && !filter.includes(name)) continue
        await capture(p, { z, eye, aim, fov, light, rain })
        const info = await p.evaluate(() => nightline.info())
        const path = (kind === 'prior' ? (glass ? 'glass' : 'roof') + version : stem) + '-' + name
        await p.screenshot({ path: 'docs/screens/' + path + '.jpg', type: 'jpeg', quality: 94 })
        report.frames.push({ path, draws: info.draws, triangles: info.triangles })
        assert.ok(info.draws > 75)
      }
    }
    console.log(kind, report.frames.length, 'shots', errors.slice(0, 2))
    assert.deepEqual(errors, [])
    stats.push(report)
    await p.close()
  }
  writeFileSync('docs/simulation/' + stem + '.json', JSON.stringify(stats, null, 2) + '\n')
  checks.push(
    'Compare all web and offline heights, floor counts, uses, skyline matrices and downloaded data. Matched shots on the same lens.'
  )
}
