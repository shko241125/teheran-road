import { lens, capture } from './stills.mjs'
import assert from 'node:assert/strict'
const views = [
  ['square', 2450, [72, 94, 2529], [189, 0, 2438], 50, 1],
  ['dawn', 2453, [121, 1.67, 2460], [178, 8, 2427], 62, 1],
  ['chime', 2443, [172, 1.63, 2459], [148, 5, 2436], 55, 3],
  ['tower', 2431, [131, 2.1, 2428], [174, 11, 2427], 56, 2],
  ['atrium-lower', 2436, [164.3, 1.61, 2436], [201, -1.8, 2433], 55, 2],
  ['bridge', 2458, [191, 6.8, 2457], [193, -2.18, 2433], 58, 2],
  ['treads', 2413, [141.6, 1.64, 2411.75], [163, -3.6, 2422], 58, 1],
  ['gates', 2462, [146, 2.1, 2462], [215, 7, 2462], 68, 3],
  ['sunken', 2433, [174, -3.4, 2433], [206, -3.3, 2434], 61, 1],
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
const pavement = [
  ['rain-walk', 1223, [61, 1.61, 1237], [68, 2.1, 1219], 56, 2],
  ['samsung-walk', 2453, [99, 1.73, 2474], [97.8, 2.31, 2449], 58, 1],
  ['crossing', 2447, [89, 1.41, 2483], [62, 3.8, 2456], 59, 2],
  ['boulevard', 1740, [56, 1.41, 1756], [37, 3.1, 1650], 52, 1],
  ['canopy', 2434, [85.2, 1.24, 2444], [98, 3.8, 2427], 51, 1],
  ['subway', 1223, [61, 1.61, 1237], [68, 2.1, 1219], 56, 2],
  ['walk', 1146, [58, 1.72, 1131], [65, 1.7, 1153], 49, 1],
  ['yeoksam-walk', 91, [1, 1.71, 107], [-11, 2.47, 90], 50, 2],
  ['rainway', 2465, [80, 1.32, 2490], [78, 2.85, 2420], 62, 3],
  ['west-gate', 60, [16, 1.73, 78], [30, 2.12, 68], 55, 1],
]
export async function landmarkQA({ open, checks }) {
  const p = await open(1520, 946)
  await lens(p)
  const before = process.argv.includes('--baseline')
  const filter = process.argv
    .find((k) => k.startsWith('--view='))
    ?.slice(7)
    .split(',')
  for (const [name, z, eye, aim, fov, light] of process.argv.includes('--paving') ? pavement : views) {
    if (filter && !filter.includes(name)) continue
    await capture(p, { z, eye, aim, fov, light, rain: name.startsWith('rain') ? 3 : 1 })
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
