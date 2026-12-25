import { lens, capture } from './stills.mjs'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
import { hallPoint } from '../src/steel-plan.js'
const place = (u, h, d) => {
  const [x, z] = hallPoint(u, d)
  return [x, h, z]
}
const views = [
  ['reef', 1831, place(-0.33, 1.68, 13.87), place(-1.49, 1.49, 16.52), 62, 2],
  ['board', 1831, place(-6.21, 1.648, 17.86), place(-4, 1.93, 25.62), 63, 3],
  ['rafters', 1831, place(4.5, 1.62, 18.9), place(-0.34, 17.7, 7.2), 78, 1],
  ['return', 1831, place(4.2, 1.62, 15.3), place(3.76, 1.51, -6.64), 48, 2],
  ['portico', 1831, place(0.33, 1.58, -12), place(-0.19, 3.6, 7.4), 57, 2],
  ['welcome', 1831, place(0.4, 1.56, -1.5), place(-1, 3.64, 15.4), 63, 2],
  ['tank', 1831, place(-0.85, 1.76, 9.6), place(-2.2, 2.81, 16.3), 56, 3],
  ['balcony', 1831, place(-7.2, 1.61, 4.7), place(-1.5, 8.1, 17.23), 72, 1],
  ['out', 1831, place(-3.3, 1.64, 9.8), place(-0.4, 3.16, -7.84), 57, 1],
  ['light', 1831, place(5.8, 1.64, 23.2), place(-3.56, 4.4, 10.75), 61, 3],
  ['arcade', 1831, place(0.2, 1.63, -15), place(-0.2, 7.41, -0.8), 76, 1],
  ['east', 1872, [73, 17, 1910], [-27, 57, 1846], 74, 1],
  ['blue', 1821, [88, 26, 1847], [-25, 55, 1834], 71, 1],
  ['late', 1854, [91, 35, 1931], [-18, 45, 1838], 64, 3],
  ['twin', 1845, [88, 3.35, 1841], [-16, 43, 1830], 73, 2],
  ['above', 1831, [101, 123, 1944], [-12, 48, 1845], 66, 2],
  ['hall', 1831, [54, 4.9, 1825], [14, 10, 1828], 52, 3],
  ['court', 1831, [37, 1.61, 1854], [16, 6.45, 1828], 64, 1],
  ['side', 1849, [31, 1.61, 1810], [12, 5.12, 1848], 56, 2],
  ['walk', 1866, [37.1, 1.57, 1886], [23, 5.87, 1827], 58, 3],
  ['door', 1831, [28, 1.62, 1831], [10, 4.71, 1830], 52, 2],
  ['roof', 1850, [37, 137, 1872], [-29, 105, 1843], 65, 1],
  ['base', 1831, [24.6, 1.64, 1837], [14, 2.82, 1827], 64, 3],
  ['through', 1899, [46, 1.65, 1899], [4, 1.98, 1845], 58, 2, 2],
  ['far', 1843, [88, 96, 1739], [-18, 65, 1844], 57, 3],
  ['flag', 1866, [20, 120, 1802], [-48, 126, 1851], 65, 1],
  ['west', 1790, [80, 50, 1740], [-32, 49, 1800], 65, 1],
  ['down', 1831, [36, 174, 1841], [-30, 14, 1833], 51, 1],
  ['overhang', 1830, [31, 1.69, 1830], [5, 26, 1833], 74, 2],
  ['podium', 1855, [47, 9.65, 1869], [10, 6.28, 1861], 58, 1],
  ['columns', 1848, [30, 1.6, 1849], [15, 7.4, 1834], 65, 3],
]
export async function steelQA({ browser, checks }) {
  const base = process.argv.includes('--before')
  const all = process.argv.includes('--compare28')
  const quick = process.argv.includes('--quick')
  const tag = process.argv.find((s) => /^--tag=\w+$/.test(s))?.slice(6) || 'steel29'
  const only = process.argv
    .find((s) => /^--views=[a-z,]+$/.test(s))
    ?.slice(8)
    .split(',')
  const records = []
  for (const version of base ? [28] : all ? [28, 29] : [29]) {
    const server = createFileServer(resolve(root, version === 28 ? '.tools/prior28/play' : 'play'))
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const errors = []
    const p = await browser.newPage({ viewport: { width: 1440, height: 930 }, deviceScaleFactor: 1 })
    try {
      p.on('pageerror', (err) => errors.push(err.message))
      p.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text().slice(0, 1500))
      })
      await p.goto('http://127.0.0.1:' + server.address().port + '/?qa')
      await p.waitForFunction(
        () =>
          window.nightline?.west.current &&
          nightline.kit.current &&
          document.getElementById('loading').hidden
      )
      await lens(p)
      for (const [name, z, eye, aim, fov, light, rain] of views) {
        if (
          only
            ? !only.includes(name)
            : quick &&
              !['east', 'late', 'hall', 'court', 'door', 'walk', 'above', 'roof', 'side', 'twin'].includes(
                name
              )
        )
          continue
        const shot = { z, eye, aim, fov, light, rain }
        await capture(p, shot)
        const file = 'steel' + version + '-' + name
        await p.screenshot({ path: 'docs/screens/' + file + '.jpg', type: 'jpeg', quality: 95 })
        const data = await p.evaluate(() => {
          const { renderer: r, info } = nightline
          const gl = r.getContext()
          return { ...info(), error: gl.getError(), lost: gl.isContextLost() }
        })
        if (errors.length) console.log(errors.at(-1))
        assert.deepEqual(errors, [])
        assert.ok(!data.error && !data.lost && data.triangles > 1500 && data.draws > 4)
        records.push({ file, ...shot, ...data })
        console.log(version, name, data.draws, data.triangles, data.fps)
      }
    } finally {
      await p.close()
      server.close()
      server.closeAllConnections()
    }
  }
  writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(records, null, 2) + '\n')
  checks.push(
    'Look up at the two steel towers, cross the forecourt and inspect the facade by day and night'
  )
}
