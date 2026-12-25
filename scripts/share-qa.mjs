import assert from 'node:assert/strict'
import { writeFileSync, readFileSync } from 'node:fs'
import { padPoint, dispatch } from './touch-points.mjs'
const publicEntry = 'https://shko241125.github.io/teheran-road/play/'
export async function shareQA({ open, checks, browser }) {
  const online = process.argv.includes('--live')
  const data = []
  for (const [w, h, source] of online
    ? [
        [390, 844, 'public'],
        [1360, 866, 'public'],
      ]
    : [
        [1360, 866, 'web'],
        [390, 844, 'web'],
        [320, 568, 'file'],
        [844, 390, 'file'],
      ]) {
    const touch = w < 1000
    const p = online
      ? await browser.newPage({
          viewport: { width: w, height: h },
          deviceScaleFactor: 1,
          isMobile: touch,
          hasTouch: touch,
        })
      : await open(w, h, touch, source === 'file', '&test=not-for-sharing#preview')
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    if (online) {
      p.on('response', (r) => {
        if (r.status() >= 400) {
          console.log('failed resource', r.status(), r.url().split('?')[0])
          errors.push([r.status(), r.url().split('?')[0]])
        }
      })
      const response = await p.goto(publicEntry)
      assert.equal(response.status(), 200)
      await p.waitForFunction(() => document.querySelector('#loading')?.hidden)
      assert.equal(p.url(), publicEntry)
      assert.equal(
        await p.locator('#runtime').getAttribute('src'),
        readFileSync('play/index.html', 'utf8').match(/id="runtime"[^>]*src="([^"]+)"/)[1]
      )
    }
    const url = await p.locator('meta[property="og:url"]').getAttribute('content')
    const image = await p.locator('meta[property="og:image"]').getAttribute('content')
    assert.equal(url, publicEntry)
    assert.ok(image.startsWith(new URL('../gallery/', url).href))
    if (online && w === 390) {
      const preview = await p.request.get(image)
      assert.equal(preview.status(), 200)
      assert.match(preview.headers()['content-type'], /^image\//)
    }
    // Mock writes so that this test never alters the user's clipboard.
    await p.evaluate(() => {
      window.copies = []
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (value) => {
            if (window.denyCopy) throw new DOMException('Denied', 'NotAllowedError')
            window.copies.push(value)
          },
        },
        configurable: true,
      })
    })
    const click = async (s) => (touch ? p.tap(s) : p.click(s))
    await click('#menu')
    await p.waitForSelector('#shareGame')
    await p.evaluate(() => document.fonts.ready)
    const boxes = await p.evaluate(() =>
      ['#panelTop h2', '#shareGame', '#close'].map((s) => {
        const e = document.querySelector(s),
          r = e.getBoundingClientRect()
        return [
          r.left,
          r.right,
          r.width,
          r.height,
          e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)),
        ]
      })
    )
    assert.ok(boxes.every((k) => k[4]))
    assert.ok(boxes[0][1] <= boxes[1][0] && boxes[1][1] < boxes[2][0] && boxes[2][1] <= w)
    assert.ok(boxes[1][3] >= 44)
    await click('#shareGame')
    await p.waitForFunction(() => document.querySelector('#shareGame span').textContent === '복사 완료')
    assert.deepEqual(await p.evaluate(() => window.copies), [publicEntry])
    const snap = async (name) =>
      p.screenshot({ path: '.tools/share-' + source + '-' + w + '-' + name + '.jpg', quality: 91 })
    await snap('copied')
    await p.evaluate(() => {
      window.denyCopy = true
    })
    await click('#shareGame')
    await p.waitForSelector('#publicAddress')
    assert.equal(await p.locator('#publicAddress').inputValue(), publicEntry)
    assert.deepEqual(
      await p.locator('#publicAddress').evaluate((e) => [e.readOnly, e.selectionStart, e.selectionEnd]),
      [true, 0, publicEntry.length]
    )
    assert.ok(
      await p
        .locator('#publicAddress')
        .evaluate((e) => e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth + 1)
    )
    await snap('manual')
    await click('#close')
    await click('#menu')
    assert.equal(await p.locator('#copyManually').isVisible(), false)
    assert.equal(await p.locator('#shareGame span').innerText(), '링크 복사')
    await click('#close')
    await p.keyboard.press('v')
    await p.waitForFunction(() => document.body.classList.contains('inCabin'))
    const runtime = await p.locator('#runtime').getAttribute('src')
    await p.keyboard.press('v')
    const c = touch ? await p.context().newCDPSession(p) : null
    if (c) await dispatch(c, 'touchStart', await padPoint(p, 0, 0.94))
    else await p.keyboard.down('w')
    await p.waitForFunction(() => Number(document.querySelector('#speed').textContent) >= 22, null, {
      timeout: 7000,
    })
    const speed = Number(await p.locator('#speed').textContent())
    if (c) await dispatch(c, 'touchEnd')
    else await p.keyboard.up('w')
    await snap('drive')
    let road
    if (online && touch) {
      const home = new URL('../', url)
      const journal = await p.goto(new URL('#build-26', home).href)
      assert.equal(journal.status(), 200)
      await p.waitForFunction(
        () =>
          document.querySelector('#version')?.innerText.includes('26') &&
          document.querySelector('#mainImage')?.naturalWidth
      )
      await click('#sceneLink')
      await p.waitForSelector('#cover[hidden]', { state: 'attached', timeout: 32000 })
      await click('#camera')
      await click('#marks')
      await click('#models button:nth-child(3)')
      assert.equal(await p.locator('#label').innerText(), '왜건')
      assert.equal(await p.locator('#marks').getAttribute('aria-pressed'), 'true')
      road = p.url()
      assert.equal(road, new URL('gallery/v26/road.html', home).href)
      await snap('observer')
      await click('#drive')
      await p.waitForFunction(() => document.querySelector('#loading')?.hidden)
      assert.equal(p.url(), url)
    }
    data.push({ w, h, source, url, runtime, image, boxes, speed, road, errors })
    assert.deepEqual(errors, [])
    console.log(w, source, runtime, url)
    await p.close()
  }
  writeFileSync(
    'docs/simulation/share-' + (online ? 'public' : 'local') + '.json',
    JSON.stringify(data, null, 2) + '\n'
  )
  checks.push(
    'Share the canonical URL without query, hash or file path and recover when clipboard access is denied'
  )
}
