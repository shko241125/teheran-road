import { fileURLToPath, pathToFileURL } from 'node:url'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { createFileServer } from './http.mjs'
const root = fileURLToPath(new URL('../', import.meta.url))
export async function gardenPage({ browser, checks }) {
  const tag = process.argv.find((s) => /^--tag=[\w-]+$/.test(s))?.slice(6) || 'guide34'
  const live = process.argv.includes('--live')
  const server = createFileServer(root)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  try {
    for (const [width, height, file] of [
      [1370, 939],
      [900, 840],
      [390, 844],
      [320, 610],
      [568, 320],
      [1240, 833, !live],
    ]) {
      const touch = width < 1000
      const p = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch })
      const errors = []
      p.setDefaultTimeout(11000)
      p.on('pageerror', (e) => errors.push(e.message))
      const shoot = async (id) => {
        const dims = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
        assert.ok(dims[0] <= dims[1], width + ' overflow ' + dims)
        await p.evaluate(() => document.querySelector('img').decode())
        await p.screenshot({
          path: 'docs/screens/' + tag + '-' + width + '-' + id + '.jpg',
          type: 'jpeg',
          quality: 95,
          fullPage: true,
        })
      }
      if (file) await p.context().setOffline(true)
      try {
        const packaged = !live && width === 900
        const url = file
          ? pathToFileURL(root + 'gallery/v34/garden.html').href
          : base + (packaged ? 'dist/showcase/' : '') + 'gallery/v34/garden.html'
        await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 32000 })
        await p.evaluate(() => document.fonts.ready)
        assert.equal(await p.locator('#plan path').count(), 29)
        await shoot('map')
        const href = await p.locator('#start').getAttribute('href')
        assert.equal(
          href,
          file
            ? '../../Nightline.html?visit=grove'
            : packaged
              ? '../../../?visit=grove'
              : '../../play/?visit=grove'
        )
        if (!file) {
          const count = await p.evaluate(async () => {
            const req = await fetch(document.querySelector('[download]').href)
            return (await req.json()).ways.length
          })
          assert.equal(count, 29)
        }
        const images = []
        for (let i = 0; i < 6; i++) {
          await p.locator('#next').click()
          await p.evaluate(() => document.querySelector('img').decode())
          images.push(await p.locator('img').getAttribute('src'))
          if (i === 3) await shoot('dial')
        }
        assert.equal(new Set(images).size, 6)
        await p.locator('#prev').click()
        assert.match(await p.locator('#title').textContent(), /다시/)
        await p.locator('#path').press('Home')
        assert.match(await p.locator('#title').textContent(), /가로수/)
        await p.locator('#path').press('End')
        assert.match(await p.locator('#title').textContent(), /다시/)
        const pos = await p.locator('#value').textContent()
        await p.locator('#mapOnly').click()
        assert.equal(await p.locator('#trip').isVisible(), false)
        assert.equal(await p.locator('#field').isVisible(), false)
        await shoot('source')
        await p.locator('#additions').click()
        await p.locator('#zoom').click()
        assert.equal(await p.locator('#value').textContent(), pos)
        assert.equal(await p.locator('#zoom').getAttribute('aria-pressed'), 'false')
        await shoot('whole')
        assert.deepEqual(errors, [])
        console.log(width, pos, images.length)
      } catch (e) {
        console.log(width, errors)
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
  }
  checks.push('Switch between mapped and authored layers, scrub the measured walk and verify all six views')
}
