import { loadingShot } from './loading-shot.mjs'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
export async function launchQA({ browser, checks }) {
  const p = await browser.newPage({ viewport: { width: 1360, height: 840 } })
  await p.addInitScript(() => {
    window.retryEvents = []
    for (const kind of ['blur', 'focus', 'keydown', 'keyup', 'resize', 'visibilitychange'])
      addEventListener(
        kind,
        (e) => {
          retryEvents.push([kind, e.code || '', Math.round(performance.now()), document.visibilityState])
        },
        true
      )
  })
  const direct = 'http://127.0.0.1:4173/?mission=paper&qa'
  let release, seen
  const wait = new Promise((res) => {
      release = res
    }),
    held = new Promise((res) => {
      seen = res
    })
  await p.route(
    /\/game\.js\?/,
    async (route) => {
      seen()
      await wait
      await route.abort('failed')
    },
    { times: 1 }
  )
  await p.goto(direct, { waitUntil: 'commit' })
  await held
  await p.waitForSelector('#loading:visible')
  await p.waitForTimeout(200)
  await loadingShot(p, 'start-wide', 95)
  await p.setViewportSize({ width: 390, height: 844 })
  await loadingShot(p, 'start-phone', 95)
  release()
  await p.waitForSelector('#lite:visible')
  assert.match(await p.locator('#loading [role=status]').textContent(), /파일을 받지 못/)
  assert.match(await p.locator('#lite').getAttribute('href'), /mission=paper/)
  await loadingShot(p, 'start-recover', 95)
  await p.locator('#lite').click()
  await p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
  assert.ok(await p.evaluate(() => nightline.info().quality === 0 && nightline.game.stage === 8))
  await p.keyboard.press('e')
  await p.waitForFunction(() => nightline.game.paper.phase === 'run')
  await p.route(/\/game\.js\?/, (req) => req.abort(), { times: 1 })
  await p.goto('http://127.0.0.1:4173/?qa')
  await p.waitForSelector('#resumeLoad:visible')
  await p.locator('#resumeLoad').click()
  await p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
  // Press first so that the layout breakpoint changes *during* a held
  // physical key even when the resize event is coalesced into a later RAF.
  await p.keyboard.down('w')
  const samples = []
  for (const width of [1360, 820, 821, 390, 1180, 640, 1360]) {
    await p.setViewportSize({ width, height: 840 })
    await p.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())))
    )
    const sample = await p.evaluate(() => {
      const n = nightline
      return {
        width: innerWidth,
        stick: document.body.classList.contains('stickMode'),
        gas: n.controls().gas,
        speed: n.game.speed,
        z: n.game.z,
        paused: n.info().paused,
      }
    })
    samples.push(sample)
    console.log(width, sample.gas, sample.speed.toFixed(1))
    assert.equal(sample.stick, width <= 820)
    assert.equal(sample.gas, 1, 'physical key dropped when touch layout changed')
    assert.ok(!sample.paused)
    if (samples.length > 1) assert.ok(samples.at(-2).z >= sample.z)
  }
  await p.waitForFunction(() => nightline.game.speed > 48, null, { timeout: 3900 })
  await p.keyboard.up('w')
  await p.waitForFunction(() => nightline.controls().gas === 0)
  writeFileSync(
    'docs/simulation/resize22.json',
    JSON.stringify({ events: await p.evaluate(() => retryEvents), samples, released: true }, null, 2) + '\n'
  )
  await p.screenshot({ path: 'docs/screens/start-driving.jpg', quality: 94 })
  await p.close()
  checks.push(
    'Blocked script exposes the retry UI. Lite mode keeps the selected episode. Retrying reaches a drivable frame.'
  )
}
