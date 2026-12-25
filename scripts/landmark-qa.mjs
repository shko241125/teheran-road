import { lens, capture } from './stills.mjs'
import assert from 'node:assert/strict'
const views = [
  ['samseong', 2484, [101, 10, 2542], [239, 82, 2401], 70, 1],
  ['atrium', 2454, [178, 5, 2497], [253, 29, 2440], 58, 2],
  ['trade', 2493, [291, 58, 2613], [301, 118, 2408], 64, 1],
  ['posco', 1872, [73, 17, 1910], [-27, 57, 1846], 74, 1],
  ['seolleung', 1221, [52, 9, 1135], [21, 32, 1256], 53, 2],
  ['centerfield', 509, [4, 22, 608], [122, 69, 508], 65, 1],
  ['gs', 116, [4, 85, 308], [125, 97, 157], 55, 3],
  ['gfc', 32, [36, 7, 108], [-62, 87, -8], 76, 2],
  ['avenue', 1750, [70, 38, 2019], [30, 41, 1680], 59, 1],
  ['step', 2469, [162, 55, 2571], [288, 105, 2392], 62, 2],
  ['plaza', 2465, [154, 2.1, 2507], [241, 26, 2417], 62, 1],
  ['ride', 2477, [86, 2, 2488], [68, 6, 2390], 64, 1],
]
export async function landmarkQA({ open, checks }) {
  const p = await open(1520, 946)
  await lens(p)
  const before = process.argv.includes('--baseline')
  const filter = process.argv
    .find((k) => k.startsWith('--view='))
    ?.slice(7)
    .split(',')
  for (const [name, z, eye, aim, fov, light] of views) {
    if (filter && !filter.includes(name)) continue
    await capture(p, { z, eye, aim, fov, light, rain: 1 })
    const count = await p.evaluate(() => nightline.info())
    assert.ok(count.draws > 0)
    console.log(name, count.draws, count.triangles)
    await p.screenshot({
      path: (before ? '.tools/old-' : 'docs/screens/landmark-') + name + '.jpg',
      quality: 94,
    })
  }
  await p.close()
  checks.push('Seoul corridor from Samseong to Yeoksam in engine')
}
