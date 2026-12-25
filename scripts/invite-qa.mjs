import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'

const address = 'https://shko241125.github.io/teheran-road/play/'
const checkQR = (shot, view) => {
  const { data, width, height } = PNG.sync.read(shot)
  const scanned = jsQR(data, width, height, { inversionAttempts: 'dontInvert' })
  console.log(view, width, height, scanned?.data)
  assert.equal(scanned?.data, address, view)
  return [width, height]
}
const prepared = async (p) => {
  await p.evaluate(async () => {
    await document.fonts.ready
    await Promise.all([...document.images].map((img) => img.decode()))
  })
}

export async function inviteQA({ browser, checks }) {
  const render = process.argv.includes('--render'),
    live = process.argv.includes('--live')
  assert.ok(!render || !live)
  const local = (name) => pathToFileURL(resolve('gallery', name)).href
  const base = live ? 'https://shko241125.github.io/teheran-road/' : 'http://127.0.0.1:4173/showcase/'
  if (render) {
    const p = await browser.newPage({ viewport: { width: 1080, height: 1350 } })
    await p.emulateMedia({ media: 'print' })
    await p.goto(local('invite.html'))
    await prepared(p)
    const ticket = p.locator('#pass')
    const png = await ticket.screenshot()
    assert.deepEqual(checkQR(png, 'ticket'), [1080, 1350])
    await ticket.screenshot({ path: 'gallery/nightline-pass.jpg', quality: 95 })
    copyFileSync('gallery/nightline-pass.jpg', 'dist/showcase/gallery/nightline-pass.jpg')
    await p.close()
  }
  const report = []
  const key = live ? 'invite-public' : 'invite-local'
  for (const [w, h] of live
    ? [
        [390, 844],
        [1280, 820],
      ]
    : [
        [1280, 820],
        [390, 844],
        [320, 568],
        [844, 390],
        [768, 1024],
        [1024, 700],
      ]) {
    const touch = w < 950
    const p = await browser.newPage({
      viewport: { width: w, height: h },
      hasTouch: touch,
      isMobile: touch,
      deviceScaleFactor: 1,
    })
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    p.setDefaultTimeout(16000)
    // Never write to a real clipboard or send a native share.
    await p.addInitScript((touch) => {
      window.testActions = []
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          async writeText(text) {
            if (window.failed) throw new Error('no permission')
            testActions.push(text)
          },
        },
      })
      Object.defineProperty(navigator, 'share', {
        configurable: true,
        value: touch ? async ({ url }) => testActions.push(url) : undefined,
      })
    }, touch)
    try {
      const click = (selector) => (touch ? p.tap(selector) : p.click(selector))
      await p.goto(base + 'index.html')
      await p.waitForSelector('a.invite')
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
      await click('a.invite')
      await p.waitForSelector('#matrix')
      await prepared(p)
      const url = p.url()
      assert.equal(url, base + 'gallery/invite.html')
      const fit = await p.evaluate(() => {
        const a = document.querySelector('#address')
        return [
          document.documentElement.scrollWidth - innerWidth,
          a.scrollWidth - a.clientWidth,
          ...['.upper', '.stubLeft', '.tag', 'h1'].map((selector) => {
            const e = document.querySelector(selector)
            return e.scrollWidth - e.clientWidth
          }),
        ]
      })
      console.log(w, fit)
      assert.ok(fit.every((n) => n <= 1))
      const screenshot = '.tools/' + key + '-' + w + '.jpg'
      await p.screenshot({ path: screenshot, quality: 95, fullPage: true })
      const qr = checkQR(await p.locator('#matrix').screenshot(), 'screen ' + w)
      const pass = checkQR(await p.locator('#pass').screenshot(), 'whole ' + w)
      assert.equal(await p.locator('#address').inputValue(), address)
      await click('#copy')
      await p.waitForFunction(() => testActions.length === 1)
      if (touch) await click('#send')
      else assert.ok(await p.locator('#send').isHidden())
      assert.deepEqual(await p.evaluate(() => testActions), touch ? [address, address] : [address])
      await p.evaluate(() => (window.failed = true))
      await click('#copy')
      await p.waitForFunction(() => document.querySelector('#result').textContent.includes('선택'))
      assert.deepEqual(await p.locator('#address').evaluate((e) => [e.selectionStart, e.selectionEnd]), [
        0,
        address.length,
      ])
      if (w === 390 || w === 1280) {
        for (const [id, name] of [
          ['save', 'nightline-pass.jpg'],
          ['saveQR', 'play-qr.png'],
        ]) {
          const start = p.waitForEvent('download')
          await click('#' + id)
          const file = await start
          assert.ok(readFileSync(await file.path()).equals(readFileSync('gallery/' + name)))
        }
        const poster = await p.evaluate(async () => {
          const img = new Image()
          img.src = document.querySelector('#save').href
          await img.decode()
          const canvas = document.createElement('canvas')
          canvas.width = img.naturalWidth
          canvas.height = img.naturalHeight
          canvas.getContext('2d').drawImage(img, 0, 0)
          return canvas.toDataURL().split(',')[1]
        })
        assert.deepEqual(checkQR(Buffer.from(poster, 'base64'), 'downloaded JPG'), [1080, 1350])
        await click(w === 390 ? '#ticket' : '#startRide')
        await p.waitForFunction(() => document.querySelector('#loading')?.hidden)
        if (live) assert.equal(p.url(), address)
        assert.ok(await p.locator('#goal').isVisible())
      }
      assert.deepEqual(errors, [])
      report.push({ w, h, qr, pass, errors, link: address, touch })
    } finally {
      await p.close()
    }
  }
  writeFileSync('docs/simulation/' + key + '.json', JSON.stringify(report, null, 2) + '\n')
  checks.push(
    'Independent QR decode on screen and from the saved poster, copy, denied access, mocked native sharing and playable entry'
  )
}
