import { fileURLToPath, pathToFileURL } from 'node:url'
import fs from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
export async function studioQA({ browser, checks }) {
  const workspace = fileURLToPath(new URL('../', import.meta.url))
  const local = pathToFileURL(resolve(workspace, 'models/Studio.html')).href + '?qa'
  const remote = 'http://127.0.0.1:4173/studio/?qa'
  const notes = []
  for (const [name, w, h, touch, url] of [
    ['web', 1480, 940, false, remote],
    ['offline', 390, 844, true, local],
    ['small', 320, 640, true, remote + '&model=coupe'],
  ]) {
    const errors = [],
      requests = []
    const page = await browser.newPage({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
      isMobile: touch,
      hasTouch: touch,
      reducedMotion: name === 'small' ? 'reduce' : 'no-preference',
    })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 150))
    })
    page.on('request', (r) => {
      if (r.url().startsWith('http')) requests.push(r.url().split('?')[0].split('/').at(-1))
    })
    const state = () => page.evaluate(() => window.exhibit?.())
    const press = async (selector, i = 0) => {
      const item = page.locator(selector).nth(i)
      await (touch ? item.tap() : item.click())
    }
    const ready = async (kind) =>
      page.waitForFunction((k) => document.getElementById('set').dataset.model === k, kind, {
        timeout: 12000,
      })
    async function snap(key) {
      await page.waitForTimeout(600)
      const dims = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
        document.documentElement.scrollHeight,
        innerHeight,
        document.querySelector('aside').scrollHeight,
        document.querySelector('aside').clientHeight,
      ])
      assert.ok(dims[0] <= dims[1] + 1 && dims[2] <= dims[3] + 1, dims.join(','))
      console.log(name, key, dims.slice(-2), errors.slice(0, 2))
      await page.screenshot({
        path: 'docs/screens/studio-' + name + '-' + key + '.jpg',
        type: 'jpeg',
        quality: 93,
      })
    }
    await page.goto(url)
    assert.equal(await page.locator('#playGame').isVisible(), name !== 'offline')
    if (name === 'small') {
      await ready('coupe')
      await snap('vehicle')
      await press('#pilot')
    }
    await ready('pilot')
    if (name === 'web')
      assert.deepEqual(
        requests.filter((x) => x.endsWith('.glb')),
        ['Haesol-Ascent.glb']
      )
    await snap('full')
    await press('#camera button', 1)
    await press('#looks button', 1)
    await snap('face')
    assert.deepEqual((await state()).face, [
      [1, 0, 0, 0, 0],
      [1, 0, 0, 0, 0],
    ])
    await press('#looks button', 4)
    assert.ok((await state()).face.every((m) => m[3] === 1 && m[4] === 0))
    const draws = (await state()).gloveFrames
    await press('#motion button', 3)
    await page.locator('#phase').fill('253')
    await snap('reply')
    const reply = await state()
    assert.ok(reply.gloveFrames > draws, 'Right glove was culled during the radio close-up')
    assert.ok(!reply.playing && reply.clip === 3 && reply.face.every((m) => m[2] > 0.29 && m[3] > 0.48))
    await press('#looks button', 5)
    const wide = await state()
    assert.ok(wide.clip === 0 && wide.face.every((m) => m[3] === 0 && m[4] === 1))
    assert.ok(
      await page.evaluate(() =>
        Array.from(document.querySelectorAll('#looks button')).every(
          (b) => b.scrollWidth <= b.clientWidth + 1
        )
      )
    )
    await press('#looks button', 0)
    if (!touch) {
      const v = (await state()).camera
      await page.locator('#window').focus()
      await page.keyboard.press('ArrowRight')
      assert.notDeepEqual((await state()).camera, v)
      await page.keyboard.press('Home')
      await page.waitForTimeout(520)
      await press('#camera button', 4)
      await snap('belt')
      await press('#camera button', 3)
      await snap('back')
    }
    await press('#home')
    await press('#motion button', 2)
    await page.waitForTimeout(220)
    assert.ok((await state()).playing)
    await press('#tempo')
    await press('#toggle')
    const frozen = await state()
    await page.waitForTimeout(130)
    assert.equal((await state()).progress, frozen.progress)
    await page.locator('#phase').fill('368')
    assert.equal((await state()).progress, 0.368)
    await snap('sport')
    await press('#camera button', 5)
    await snap('heights')
    const heights = (await state()).measured
    assert.ok(Math.abs(heights.height - 1700) <= 1)
    assert.ok(heights.meanKnee < heights.hip && heights.hip < heights.meanShoulder)
    assert.equal((await state()).playing, false)
    await press('#coupe')
    await ready('coupe')
    await press('#looks button', 1)
    await snap('profile')
    await press('#camera button', 5)
    await snap('steering')
    const hub = await state()
    assert.ok(hub.wheel && hub.view === 5 && !hub.measured)
    await press('#camera button', 6)
    await snap('size')
    const vehicle = (await state()).measured
    assert.deepEqual(vehicle, { length: 4542, height: 1298, axles: 2450 })
    assert.equal((await state()).paint, 0x03766d)
    await press('#camera button', 2)
    await snap('wheel')
    await press('#camera button', 4)
    await press('#motion button', 1)
    await page.locator('#phase').fill('520')
    await snap('backlight')
    await press('#auto')
    assert.ok((await state()).spinning)
    await press('#home')
    assert.ok(!(await state()).spinning)
    if (!touch) {
      for (const [selector, filename] of [
        ['#get', 'Seolho-S.glb'],
        ['#capture', 'Seolho-S-1.png'],
      ]) {
        const [file] = await Promise.all([page.waitForEvent('download'), press(selector)])
        assert.equal(file.suggestedFilename(), filename)
        const data = fs.readFileSync(await file.path())
        if (filename.endsWith('.glb'))
          assert.ok(data.equals(fs.readFileSync(resolve(workspace, 'models/' + filename))))
        else assert.equal(data.toString('ascii', 1, 4), 'PNG')
      }
    } else {
      await page.setViewportSize({ width: h, height: w })
      await snap('wide')
    }
    await press('#haetae')
    await ready('haetae')
    await snap('gt')
    await press('#looks button', 1)
    await press('#camera button', 5)
    await press('#motion button', 1)
    await page.locator('#phase').fill('221')
    await snap('gt-steering')
    const steering = await state()
    assert.ok(steering.wheel && !steering.measured && Math.abs(steering.wheelMotion) > 0.01)
    await press('#camera button', 6)
    await snap('gt-size')
    const gt = (await state()).measured
    assert.deepEqual(gt, { length: 4825, height: 1360, axles: 2955 })
    assert.equal((await state()).paint, 0x232451)
    await press('#camera button', 4)
    await press('#motion button', 1)
    await page.locator('#phase').fill('500')
    await snap('gt-wing')
    if (!touch) {
      const [file] = await Promise.all([page.waitForEvent('download'), press('#get')])
      assert.equal(file.suggestedFilename(), 'Haetae-GT.glb')
      assert.ok(
        fs
          .readFileSync(await file.path())
          .equals(fs.readFileSync(resolve(workspace, 'models/Haetae-GT.glb')))
      )
    }
    for (let j = 0; j < 4; j++) {
      await press('#pilot')
      await ready('pilot')
      await press('#coupe')
      await ready('coupe')
    }
    if (name === 'offline') assert.deepEqual(requests, [])
    else assert.equal(requests.filter((x) => x.endsWith('.glb')).length, 3)
    assert.deepEqual(errors, [])
    const summary = await state()
    assert.equal(summary.scenes, 3)
    notes.push({ name, w, h, requests, errors, heights, vehicle, gt, summary })
    await page.close()
  }
  const retry = await browser.newPage({ viewport: { width: 780, height: 520 } })
  const uncaught = []
  retry.on('pageerror', (e) => uncaught.push(e.message))
  await retry.route(
    /Haesol-Ascent\.glb\?/,
    (route) => route.fulfill({ status: 200, body: Buffer.from('partial') }),
    { times: 1 }
  )
  await retry.goto(remote)
  await retry.locator('#retry').waitFor({ state: 'visible' })
  assert.equal(await retry.locator('#get').isVisible(), false)
  await retry.locator('#retry').click()
  await retry.waitForSelector('[data-model="pilot"]')
  let resume, arrived
  const gate = new Promise((r) => {
      resume = r
    }),
    started = new Promise((r) => {
      arrived = r
    })
  await retry.route(
    /Seolho-S\.glb\?/,
    async (route) => {
      arrived()
      await gate
      await route.continue().catch(() => {})
    },
    { times: 1 }
  )
  await retry.locator('#coupe').click()
  await started
  await retry.locator('#pilot').click()
  await retry.waitForSelector('[data-model="pilot"]')
  resume()
  await retry.waitForTimeout(300)
  assert.equal(await retry.locator('#set').getAttribute('data-model'), 'pilot')
  await retry.locator('#coupe').click()
  await retry.waitForSelector('[data-model="coupe"]')
  assert.deepEqual(uncaught, [])
  await retry.close()
  checks.push('Partial GLB retry, in-flight switch cancellation, new visit without a stale model')
  fs.writeFileSync('docs/simulation/studio.json', JSON.stringify(notes, null, 2) + '\n')
  checks.push(
    '3D studio web and self-contained HTML, portrait and landscape, motion, camera, paint, morph targets, files and requests'
  )
}
