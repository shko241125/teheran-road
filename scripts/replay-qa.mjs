import { strict as assert } from 'node:assert'
export async function replayQA({ open, checks }) {
  for (const [w, h, touch] of [
    [1440, 960, false],
    [390, 844, true],
    [320, 640, true],
    [844, 390, true],
  ]) {
    const p = await open(w, h, touch)
    p.on('response', (r) => {
      if (r.status() >= 400) console.log('failed resource', r.status(), r.url())
    })
    await p.goto(
      touch
        ? 'http://127.0.0.1:4173/showcase/gallery/v18/replay.html'
        : new URL('../gallery/v18/replay.html', import.meta.url).href
    )
    await p.evaluate(() => document.fonts.ready)
    for (let n = 0; n < 4; n++) {
      await p.locator('nav button').nth(n).click()
      const sample = await p.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
        +document.querySelector('#slider').value,
        ...[...document.querySelectorAll('.caption')].map((t) => t.innerText),
        ...[...document.querySelectorAll('canvas')].map((c) => c.width),
      ])
      console.log(w, n, sample.join(' '))
      assert.ok(sample[0] <= sample[1] + 1 && sample.slice(-3).every((v) => v >= 125))
      if (n === 0) assert.ok(sample[3].includes('66회') && sample[4].includes('0회'))
      if (n === 2) assert.ok(sample[3].includes('7.757'))
      await p.screenshot({
        path: 'docs/screens/replay-' + w + '-' + n + '.jpg',
        type: 'jpeg',
        quality: 95,
        fullPage: true,
      })
      await p.locator('#back').click()
      assert.equal(+(await p.locator('#slider').inputValue()), sample[2] - 1)
      await p.locator('#forward').click()
      await p.locator('#play').click()
      await p.waitForFunction((n) => Number(document.querySelector('#slider').value) > n, sample[2], {
        timeout: 2000,
      })
      await p.locator('#play').click()
    }
    if (touch && w === 390) {
      await p.locator('#launch').tap()
      await p.waitForFunction(() => document.querySelector('#loading')?.hidden, {}, { timeout: 16000 })
      assert.equal(await p.title(), '테헤란로 심야선')
    }
    await p.close()
  }
  checks.push(
    'Four replays on desktop, two portrait widths and landscape. Verify metrics, timeline controls and return to driving.'
  )
}
