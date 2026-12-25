import { strict as assert } from 'node:assert'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
export async function observerQA({ browser, checks }) {
  const local = process.argv.includes('--localOnly')
  const report = []
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
    [844, 390],
    [320, 568],
    [568, 320],
  ]) {
    const mobile = w < 1000
    const p = await browser.newPage({
      viewport: { width: w, height: h },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: 1,
    })
    const errors = []
    p.on('pageerror', (e) => {
      console.log(e.message)
      errors.push(e.message)
    })
    p.on('console', (m) => {
      if (m.type() === 'error') {
        console.log(m.text().slice(0, 200))
        errors.push(m.text().slice(0, 180))
      }
    })
    const file = local || w === 1440
    await p.goto(
      file
        ? pathToFileURL(resolve('gallery/v26/road.html')).href
        : 'http://127.0.0.1:4173/showcase/gallery/v26/road.html'
    )
    await p.waitForSelector('#cover[hidden]', { timeout: 12000, state: 'attached' })
    await p.evaluate(() => document.fonts.ready)
    const snap = async (key) => {
      await p.waitForTimeout(110)
      await p.screenshot({ path: 'docs/screens/observe26-' + key + '-' + w + '.jpg', quality: 94 })
      const sample = await p.evaluate(() => {
        const buttons = Array.from(document.querySelectorAll('button,a,select,input')).map((e) => {
          const r = e.getBoundingClientRect(),
            x = r.x + r.width * 0.5,
            y = r.y + r.height * 0.5
          const hit = document.elementFromPoint(x, y)
          return [
            e.id || e.textContent.trim(),
            +r.width.toFixed(1),
            +r.height.toFixed(1),
            !!(hit && e.contains(hit)),
          ]
        })
        const cg = document.querySelector('#city').getContext('webgl2')
        return {
          title: document.querySelector('#label').textContent,
          road: document.querySelector('#tag').textContent,
          angle: document.querySelector('#angle').innerText,
          speed: document.querySelector('#speed').innerText,
          buttons,
          overflow: document.documentElement.scrollWidth - innerWidth,
          gl: cg.getError(),
        }
      })
      report.push({ w, h, key, ...sample })
      const bad = sample.buttons.filter((v) => !v[3])
      if (bad.length) console.log('hidden', w, bad)
      assert.equal(sample.gl, 0)
      assert.ok(sample.overflow <= 1)
      assert.ok(+sample.speed > 30)
    }
    const click = async (s) => (mobile ? p.locator(s).tap() : p.locator(s).click())
    await click('#play')
    await snap('road')
    console.log(w, report.at(-1).angle, report.at(-1).speed)
    if (w === 390 || w === 1440) {
      const step = await p.locator('#timeline').inputValue()
      const frame = async () => {
        await p.evaluate(
          () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())))
        )
        return p.screenshot({
          clip: { x: Math.floor(w / 2) - 150, y: Math.floor(h / 2) - 110, width: 300, height: 210 },
          type: 'jpeg',
          quality: 90,
        })
      }
      const a = await frame()
      let b
      if (mobile) {
        const c = await p.context().newCDPSession(p)
        const touch = async (type, ...xs) =>
          c.send('Input.dispatchTouchEvent', {
            type,
            touchPoints: xs.map((x, id) => ({ id, x, y: h / 2 })),
          })
        await touch('touchStart', 125)
        await touch('touchMove', 172)
        await touch('touchMove', 220)
        await touch('touchEnd')
        b = await frame()
        await touch('touchStart', 150, 240)
        for (const d of [8, 15, 23, 38, 54]) await touch('touchMove', 150 - d, 240 + d)
        await touch('touchEnd')
        await c.detach()
      } else {
        await p.mouse.move(w / 2, h / 2)
        await p.mouse.down()
        await p.mouse.move(w / 2 + 156, h / 2 + 40, { steps: 6 })
        await p.mouse.up()
        b = await frame()
        await p.mouse.wheel(0, -218)
      }
      const d = await frame()
      assert.ok(!a.equals(b) && !b.equals(d))
      assert.equal(await p.locator('#timeline').inputValue(), step)
      report.at(-1).gestures = {
        source: mobile ? 'touch' : 'mouse',
        frameBytes: [a.length, b.length, d.length],
        step,
      }
      await p.locator('#city').focus()
      await p.keyboard.press('g')
      assert.equal(await p.locator('#marks').getAttribute('aria-pressed'), 'true')
      await p.keyboard.press('g')
      for (let i = 0; i < 3; i++) await p.keyboard.press('c')
      await p.keyboard.press('ArrowLeft')
      await p.waitForFunction(
        (s) => document.querySelector('#timeline').value === s,
        String(Number(step) - 1)
      )
      await p.keyboard.press('ArrowRight')
      await p.waitForFunction((s) => document.querySelector('#timeline').value === s, step)
    }
    await click('#marks')
    await click('#camera')
    await snap('hub')
    await click('#camera')
    await snap('overhead')
    await click('#camera')
    if (w === 1440 || w === 390) {
      for (const [i, name] of ['택시', '승용차', '왜건', '화물차'].entries()) {
        await click('#models button:nth-child(' + (i + 1) + ')')
        assert.equal(await p.locator('#models [aria-pressed=true]').innerText(), name)
        await p.locator('#street').selectOption(String([1, 3, 2, 4][i]))
        await p.locator('#light').selectOption(String(i % 3))
        await snap('car' + i)
      }
      await p.locator('#street').selectOption('0')
      await snap('broad')
    }
    await p.locator('#timeline').press('Home')
    await p.locator('#timeline').press('ArrowRight')
    assert.equal(await p.locator('#timeline').inputValue(), '1')
    await click('#play')
    await p.waitForFunction(() => Number(document.querySelector('#timeline').value) > 14)
    await click('#play')
    await p.locator('#timeline').press('End')
    assert.equal(await p.locator('#play').getAttribute('aria-label'), '다시 재생')
    await click('#play')
    await p.waitForFunction(() => Number(document.querySelector('#timeline').value) < 80)
    assert.deepEqual(errors, [])
    if (!local && w === 390) {
      await click('#drive')
      await p.waitForSelector('#loading', { state: 'hidden' })
      await p.waitForFunction(() => document.getElementById('goal')?.textContent.includes('219'))
    }
    await p.close()
  }
  writeFileSync('docs/simulation/observer26.json', JSON.stringify(report, null, 2) + '\n')
  assert.ok(report.every((r) => r.buttons.every((b) => b[3])))
  checks.push('Observe all types, weather, five streets and three lenses at five widths')
}
