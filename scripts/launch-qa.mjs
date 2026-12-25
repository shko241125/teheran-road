import assert from 'node:assert/strict'
export async function launchQA({ browser, checks }) {
  const p = await browser.newPage({ viewport: { width: 1360, height: 840 } })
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
  await p.screenshot({ path: 'docs/screens/start-wide.jpg', quality: 95 })
  await p.setViewportSize({ width: 390, height: 844 })
  await p.screenshot({ path: 'docs/screens/start-phone.jpg', quality: 95 })
  release()
  await p.waitForSelector('#lite:visible')
  assert.match(await p.locator('#loading [role=status]').textContent(), /파일을 받지 못/)
  assert.match(await p.locator('#lite').getAttribute('href'), /mission=paper/)
  await p.screenshot({ path: 'docs/screens/start-recover.jpg', quality: 95 })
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
  await p.setViewportSize({ width: 1360, height: 840 })
  await p.keyboard.down('w')
  await p.waitForFunction(() => nightline.game.speed > 48)
  await p.keyboard.up('w')
  await p.screenshot({ path: 'docs/screens/start-driving.jpg', quality: 94 })
  await p.close()
  checks.push(
    'Blocked script exposes the retry UI. Lite mode keeps the selected episode. Retrying reaches a drivable frame.'
  )
}
