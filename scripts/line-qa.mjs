import { loadingShot } from './loading-shot.mjs'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { writeFileSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { readPace } from '../src/pace.js'
import { rideNames } from '../src/ride.js'
const root = fileURLToPath(new URL('../', import.meta.url))
const live = process.argv.includes('--live')
const draft = process.argv.includes('--layout')
const tag = process.argv.find((a) => /^--tag=[a-z0-9-]+$/.test(a))?.slice(6) ?? 'notes36'
const all = [
  [1392, 860],
  [390, 844],
  [568, 320],
  [320, 568],
  [844, 390],
  [768, 1024],
  [1366, 768],
]
export async function lineQA({ browser, checks }) {
  const server = createFileServer(root)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  const rows = []
  const lines = JSON.parse(readFileSync(resolve(root, 'data/pace.json'), 'utf8')).map((q) => readPace(q))
  try {
    for (const [w, h] of live ? all.slice(0, 3) : all) {
      const mobile = w < 1000,
        file = w === 1366,
        packed = w === 768
      const dest = file
        ? pathToFileURL(resolve(root, 'gallery/v36/line.html')).href
        : base + (packed ? 'dist/showcase/' : '') + 'gallery/v36/line.html'
      const p = await browser.newPage({
        viewport: { width: w, height: h },
        hasTouch: mobile,
        isMobile: mobile,
        deviceScaleFactor: 1,
      })
      const shot = (type) =>
        p.screenshot({
          path: 'docs/screens/' + tag + '-' + w + '-' + type + '.jpg',
          quality: 92,
          type: 'jpeg',
        })
      const tap = (selector) => (mobile ? p.locator(selector).tap() : p.locator(selector).click())
      const r = { w, h, packed, file, errors: [] }
      rows.push(r)
      p.setDefaultTimeout(12000)
      p.on('pageerror', (e) => r.errors.push(e.message))
      try {
        if (file) await p.context().setOffline(true)
        await p.goto(dest + '?ride=moa&gate=4')
        await p.evaluate(() => document.fonts.ready)
        await shot('open')
        assert.equal(await p.locator('#door').textContent(), '04')
        r.layout = await p.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          heading: document.querySelector('h1').getBoundingClientRect().width,
          controls: document.querySelector('#watch').getBoundingClientRect().bottom,
        }))
        assert.ok(r.layout.width <= w + 1)
        assert.ok(r.layout.controls <= h + 1, 'controls exceed viewport at ' + w)
        assert.equal(await p.locator('#watch').textContent(), '재생')
        await tap('#garage button:nth-child(3)')
        await tap('#choices button:last-child')
        await tap('#rate')
        assert.equal(await p.locator('#rate').textContent(), '0.5×')
        const before = Number(await p.locator('#tick').inputValue())
        await tap('#watch')
        await p.waitForFunction((v) => Number(document.getElementById('tick').value) > v + 4, before)
        await tap('#watch')
        await p.locator('#tick').press('End')
        assert.equal(await p.locator('#toDoor').textContent(), '통과')
        await shot('end')
        const target = await p.locator('#launch').evaluate((a) => a.href)
        const game = file
          ? pathToFileURL(resolve(root, 'Nightline.html')).href
          : base + (packed ? 'dist/' : 'play/')
        assert.equal(target, game + '?mission=pace&ride=seolho&paint=0&weather=sunset')
        const data = await p.evaluate(() => {
          const out = []
          for (const c of document.querySelectorAll('#garage button')) {
            c.click()
            for (const g of document.querySelectorAll('#choices button')) {
              g.click()
              const v = (id) => document.getElementById(id)
              out.push([
                v('launch').href,
                v('split').textContent,
                v('leg').textContent,
                v('haetae').getAttribute('transform'),
              ])
            }
          }
          return out
        })
        data.forEach(([url, time, part, where], i) => {
          const id = Math.floor(i / 10),
            j = i % 10,
            src = lines[id]
          assert.equal(new URL(url).searchParams.get('ride'), rideNames[id])
          assert.equal(time, (src.splits[j].tick / 60).toFixed(2))
          assert.equal(part, ((src.splits[j].tick - (src.splits[j - 1]?.tick || 0)) / 60).toFixed(2))
          assert.ok(!/NaN|Infinity/.test(where))
        })
        r.compared = data.length
        assert.equal(data.length, 30)
        if (!draft) {
          let release
          if (!file && !live) {
            const blocked = new Promise((done) => (release = done))
            await p.route(
              /\/game\.js\?v=/,
              async (route) => {
                await blocked
                await route.continue()
              },
              { times: 1 }
            )
          }
          try {
            const action = tap('#launch')
            if (release) {
              await p.waitForSelector('#loading:visible')
              await p.waitForFunction(
                () => document.querySelector('.launchRoute i')?.textContent === '역삼'
              )
              await loadingShot(p, tag + '-' + w + '-route', 92)
              release()
            }
            await action
          } finally {
            release?.()
          }
          await p.waitForSelector('#loading', { state: 'attached' })
          await p.waitForSelector('#loading', { state: 'hidden', timeout: 35000 })
          await p.waitForSelector('#paceStrip')
          assert.deepEqual(await p.locator('.launchRoute i').allTextContents(), ['역삼', '선릉', '삼성'])
          assert.equal(await p.locator('.launchTitle small').textContent(), '별보다 먼저　·　기록 도전')
          assert.match(await p.locator('#goal').textContent(), /별의 기록/)
          r.departed = true
          await shot('launch')
        }
        assert.deepEqual(r.errors, [])
        console.log(w, r.compared, r.layout)
      } catch (e) {
        await shot('fail').catch(() => {})
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
  }
  checks.push('Explore the three tracks, compare every gate, scrub and launch a new run')
}
