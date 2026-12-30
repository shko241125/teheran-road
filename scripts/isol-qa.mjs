import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import { createFileServer } from './http.mjs'

// Drive the real fixed-step session between landmarks. All interactions,
// including the tuner and route choice, go through the keyboard or DOM.
export async function isolQA({ browser, checks }, tune, driveBranch) {
  const live = process.argv.includes('--live')
  const server = createFileServer('play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  const p = await browser.newPage({ viewport: { width: 1400, height: 870 } })
  const errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e.message)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 240))
  })
  p.setDefaultTimeout(live ? 60000 : 22000)
  mkdirSync('.tools/isol', { recursive: true })
  const shot = async (name) => {
    await p.waitForTimeout(280)
    await p.screenshot({ path: '.tools/isol/' + name + '.jpg', quality: 95 })
  }
  try {
    await p.goto(base + '?qa')
    await p.waitForFunction(
      () => window.nightline?.kit.current && document.getElementById('loading').hidden
    )
    for (const [step, name] of ['강도윤', '한별', '한이솔'].entries()) {
      await p.evaluate((step) => {
        const g = nightline.game
        if (!step) g.newRun()
        for (let i = 0; i < 6000; i++) {
          g.update({ gas: 1 })
          if (g.mission.next === step) return
        }
        throw Error('missed transmission')
      }, step)
      await p.waitForFunction((name) => document.getElementById('speakerName').textContent === name, name)
      if (step === 1) await p.waitForSelector('#speakerPic.signal')
      if (step === 2) assert.equal(await p.getAttribute('#speakerPic', 'data-face'), '2')
      await shot('signal-' + step)
    }
    await p.evaluate(() => {
      const g = nightline.game
      for (let i = 0; i < 12000 && !g.stage; i++) g.update({ gas: 1 })
    })
    assert.equal(await p.evaluate(() => nightline.game.stage), 1)
    if (!live) {
      // Simulate one truncated response, then allow the unmodified model.
      await p.route(
        '**/characters/han_isol.glb*',
        (route) => route.fulfill({ status: 200, body: 'glTF' }),
        {
          times: 1,
        }
      )
    }
    await p.keyboard.press('e')
    if (!live) {
      await p.waitForFunction(() => nightline.game.walk && nightline.walker.uniform === 'fallback')
      await p.locator('#isolStatus').click()
    }
    await p.waitForFunction(() => nightline.game.walk && nightline.walker.uniform === 'ready')
    await p.waitForSelector('#isolStatus', { state: 'hidden' })
    if (!live) checks.push({ truncatedModelRecovered: true })
    await p.keyboard.down('w')
    await p.waitForFunction(() => nightline.game.prompt === '조율 시작')
    await p.keyboard.up('w')
    await p.keyboard.press('e')
    await p.locator('#lock').waitFor({ state: 'visible' })
    await shot('relay')
    await tune(p)
    await p.locator('#decoy').click()
    assert.equal(await p.evaluate(() => nightline.game.radio.who), 'isol')
    await p.keyboard.down('w')
    await p.waitForFunction(
      () =>
        Math.hypot(nightline.game.x - nightline.game.car.x, nightline.game.z - nightline.game.car.z) < 4.4
    )
    await p.keyboard.up('w')
    await p.keyboard.press('e')
    for (const route of ['decoy', 'escort']) {
      if (route === 'escort') await p.locator('#other').click()
      await p.waitForFunction(
        () =>
          nightline.game.stage === 3 &&
          nightline.vehicle.root.getObjectByName('Isol • driver')?.parent.visible
      )
      await shot(route + '-drive')
      await driveBranch(p, route)
      await p.waitForFunction(() => document.querySelector('#panel').open)
      const transcript = await p.innerText('#outcome')
      assert.match(transcript, /한이솔/)
      assert.match(transcript, /한별/)
      assert.match(transcript, /세 번/)
      assert.doesNotMatch(transcript, /해솔|윤별/)
      await shot(route)
      checks.push({
        route,
        stage: await p.evaluate(() => nightline.game.stage),
        speakers: await p.locator('#outcome .quote b').allTextContents(),
      })
      console.log('Isol', checks.at(-1))
    }
    assert.deepEqual(errors, [])
  } finally {
    server.close()
    await p.close()
  }
}
