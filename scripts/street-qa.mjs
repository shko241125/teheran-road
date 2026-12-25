import assert from 'node:assert/strict'
// This camera sweep places a stationary vehicle next to street furniture.
// It is a rendering check and is excluded from timed input-only drives.
export async function streetQA({ open, snap, checks }) {
  const p = await open(1440, 900)
  for (const [name, z, lane, a] of [
    ['station', 1229.1, 13.39, 0.85],
    ['shelter', 1314, 12.81, 0.987],
    ['bikes', 211.4, 13.34, 1.05],
    ['exterior', 1582, 9.6, Math.PI / 2],
    ['traffic', 2024, 5.8, -0.02],
  ]) {
    await p.evaluate(
      ([z, lane, a]) => {
        const g = nightline.game
        g.newRun(true)
        g.place(z, lane, a)
      },
      [z, lane, a]
    )
    await snap(p, 'street-' + name)
  }
  await p.evaluate(() => {
    const g = nightline.game
    g.newRun(true)
    g.place(1311.24, 15.74, 1.53)
    g.walk = true
    g.car = { x: g.x - 1, z: g.z - 16, a: 0 }
  })
  await snap(p, 'commuters')
  // Observe the cycle and cross traffic without repositioning the simulated traffic.
  await p.evaluate(() => {
    const g = nightline.game
    g.newRun(true)
    g.place(1221, 9.59, -0.032)
    for (let i = 0; i < 58 * 60; i++) {
      const j = g.traffic.items[2]
      if (j.side === 0 && j.phase > 28.84) break
      g.update()
    }
  })
  await snap(p, 'junction-red')
  assert.equal(await p.evaluate(() => nightline.game.traffic.items[2].main), 2)
  await p.evaluate(() => {
    const g = nightline.game
    for (let i = 0; i < 20 * 60 && g.traffic.items[2].main !== 0; i++) g.update()
  })
  await snap(p, 'junction-green')
  assert.equal(await p.evaluate(() => nightline.game.traffic.items[2].main), 0)
  // A parked line-up exercises each hand-modelled road vehicle at close range.
  for (let front of [false, true]) {
    await p.evaluate((front) => {
      const g = nightline.game
      g.newRun(true)
      g.place(1721, 7.67, -0.026)
      for (const [i, id] of [0, 9, 18, 3].entries()) {
        const j = 8 + 4 * id
        g.s[j] = 1714 + (i === 0 || i === 3 ? 1.4 : 0)
        g.s[j + 1] = (front ? 1 : -1) * 12
        g.s[j + 2] = 1.92 + 3.84 * i
        g.s[j + 3] = 0
      }
    }, front)
    await snap(p, front ? 'fleet-front' : 'fleet-back')
  }
  await p.evaluate(() => {
    const g = nightline.game
    g.startReplay('decoy')
    g.chaser.x = g.x - 3.54
    g.chaser.z = g.z - 4.29
    g.chaser.a = Math.PI + 0.362
    g.chaser.signal = 1
  })
  await snap(p, 'retriever')
  await p.locator('#menu').click()
  await p.locator('#credits summary').click()
  await p.waitForFunction(() => document.querySelector('#district').href.startsWith('blob:'))
  const stats = await p.evaluate(async () => {
    const get = async (id) => await (await fetch(document.querySelector('#' + id).href)).json()
    const c = await get('download'),
      d = await get('district')
    const f = await get('footpathFile')
    const g = await get('gridFile')
    const details = await get('detailsFile')
    const counts = (s) => [...atob(s)].reduce((n, c, i) => (i % 2 ? n + c.charCodeAt(0) : n), 0)
    return [
      c.buildings.length,
      d.context.length,
      d.nodes.length,
      f.paths.length,
      f.wait.length,
      g.w,
      g.h,
      g.step,
      counts(g.fees),
      counts(g.links),
      Object.keys(details.facades).length,
      details.parts.length,
      details.furniture.length,
      details.walkways.length,
    ]
  })
  assert.deepEqual(stats, [
    3416,
    5977,
    347,
    1615,
    110,
    307,
    1269,
    2.5,
    307 * 1269,
    307 * 1269,
    535,
    33,
    422,
    165,
  ])
  checks.push('Street furniture, exterior context and in-game downloads of all five derived datasets')
  await p.close()
}
