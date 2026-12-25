// Regenerate the four short, 60 Hz engineering replays during development.
// The older source tree is an unmodified git archive of aad8bcc.
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'
const old = process.argv[2]
if (!old) throw Error('Pass the extracted source directory for aad8bcc')
async function record(root) {
  const load = (filename) => import(pathToFileURL(resolve(root, 'src', filename + '.js')).href)
  const { Game } = await load('play'),
    { center, bearing } = await load('world')
  const binary = readFileSync(resolve(root, 'src/sim.wasm'))
  function journey(free, delay) {
    const g = new Game(binary)
    g.newRun(free)
    for (let i = 0; i < delay; i++) g.update({})
    let data = []
    let ahead
    for (let n = 0; n < (delay ? 1600 : 8400); n++) {
      const { x, z, a } = g
      g.update({ gas: 1 })
      if (!free && g.z > 1324) continue
      let leader = Infinity,
        offset = 0
      const lane = g.x - center(g.z)
      for (let j = 8; j < 520; j += 4) {
        const gap = g.z - g.s[j]
        if (gap < 0 || gap >= leader || Math.abs(lane - g.s[j + 2]) > 2.1) continue
        leader = gap
        offset = g.s[j + 2]
      }
      const dx = g.x - x,
        dz = g.z - z
      data.push(
        [
          n + 1,
          g.z * 1000,
          lane * 1000,
          (g.a - bearing(g.z)) * 10000,
          g.s[3] * 360,
          (dx * Math.sin(a) - dz * Math.cos(a)) * 10000,
          (dx * Math.cos(a) + dz * Math.sin(a)) * 1000,
          Math.min(64, leader) * 1000,
          offset * 1000,
          +(g.followBrake || false),
        ].map(Math.round)
      )
      if (g.stage === 1) break
    }
    return data
  }
  const drive = journey(true, 0)
  return [drive.slice(8160), drive.slice(160, 427), journey(false, 0), journey(true, 2877).slice(587, 1072)]
}
const data = [await record(old), await record('.')]
for (const [version, sets] of data.entries())
  console.log(
    version,
    sets.map((set) => [
      set.length,
      set[0][0],
      set.at(-1)[0],
      set.filter((v) => v[5] < 0).length,
      Math.max(...set.map((v) => Math.abs(v[6]))),
    ])
  )
writeFileSync('gallery/v18/drives.js', 'const drives=' + JSON.stringify(data) + '\n')
