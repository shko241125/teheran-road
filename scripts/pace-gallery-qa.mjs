import { strict as assert } from 'node:assert'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { writeFileSync } from 'node:fs'
export async function paceGalleryQA({ browser, checks }) {
  const report = []
  const local = process.argv.includes('--paceLocal')
  for (const [w, h] of [
    [1450, 1020],
    [390, 844],
    [844, 390],
    [320, 640],
  ]) {
    const p = await browser.newPage({
      viewport: { width: w, height: h },
      hasTouch: w < 1000,
      isMobile: w < 1000,
    })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text().slice(0, 150))
    })
    const file = local || w === 1450
    await p.goto(
      file
        ? pathToFileURL(resolve('gallery/v25/signal.html')).href
        : 'http://127.0.0.1:4173/showcase/gallery/v25/signal.html'
    )
    await p.waitForFunction(
      () => document.querySelector('#chapters button') && document.fonts.status === 'loaded'
    )
    const shot = async (name) => {
      await p.waitForFunction(() =>
        Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0)
      )
      await p.screenshot({
        path: 'docs/screens/pace25-' + name + '-' + w + '.jpg',
        fullPage: true,
        quality: 94,
      })
      return p.evaluate(() => {
        const panels = Array.from(document.querySelectorAll('.readout'))
        const gap = document.documentElement.scrollWidth - innerWidth
        const c = document.querySelector('canvas')
        const a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
        let old = 0,
          current = 0
        for (let k = 0; k < a.length; k += 4) {
          if (a[k] > 220 && a[k + 1] < 200 && a[k + 2] < 180) old++
          if (a[k + 1] > 220 && a[k] > 146 && a[k + 2] < 161) current++
        }
        return {
          gap,
          old,
          current,
          title: document.querySelector('h1').textContent,
          position: document.querySelector('#cursor').value,
          values: panels.map((p) => p.innerText),
          shots: Array.from(document.images, (i) => i.src.split('/').at(-1)),
        }
      })
    }
    const click = async (s) => (w < 1000 ? p.locator(s).tap() : p.locator(s).click())
    for (const scenario of ['signal', 'crawl']) {
      await click(scenario === 'signal' ? '#lights' : '#slow')
      const a = await shot(scenario)
      console.log(w, a)
      assert.ok(a.gap <= 1 && a.old > 28 && a.current > 28)
      if (scenario === 'signal') {
        assert.match(a.values[0], /충돌/)
        assert.match(a.values[1], /신호 대기/)
      } else {
        assert.match(a.values[0], /멈춤/)
        assert.match(a.values[1], /굽이/)
      }
      report.push({ w, h, ...a })
      const anchors = p.locator('#chapters button')
      assert.equal(await anchors.count(), scenario === 'signal' ? 9 : 4)
      for (let i = 0; i < (await anchors.count()); i++) {
        await anchors.nth(i).click()
        await p.waitForFunction(() =>
          Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0)
        )
        assert.equal(await anchors.nth(i).getAttribute('aria-pressed'), 'true')
      }
      await p.locator('#cursor').press('Home')
      assert.equal(await p.locator('#cursor').inputValue(), '0')
      await p.locator('#rate').selectOption('4')
      await click('#play')
      await p.waitForFunction(() => Number(document.querySelector('#cursor').value) > 8)
      await click('#play')
      assert.match(await p.locator('#play').innerText(), /재생/)
      await p.locator('#cursor').press('End')
      assert.equal(await p.locator('#play').innerText(), '다시')
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth <= 1))
    }
    await p.locator('.brand').click({ trial: true })
    if (!local) {
      await click('#drive')
      await p.waitForSelector('#loading', { state: 'hidden', timeout: 30000 })
      await p.waitForFunction(() => document.getElementById('goal')?.textContent.includes('219'))
    }
    assert.deepEqual(errors, [])
    await p.close()
  }
  writeFileSync('docs/simulation/pace-gallery25.json', JSON.stringify(report, null, 2) + '\n')
  checks.push(
    'Key and touch at four widths on both real traces, seek, chapters, replay, charts, and game link'
  )
}
