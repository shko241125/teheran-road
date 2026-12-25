import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { once } from 'node:events'
import { createFileServer } from './http.mjs'
const root = fileURLToPath(new URL('../', import.meta.url))
const live = process.argv.includes('--live')
const draft = process.argv.includes('--layout')
const tag = process.argv.find((a) => /^--tag=[a-z0-9-]+$/.test(a))?.slice(6) || 'ready37'
const sizes = [
  [1380, 920],
  [390, 844],
  [568, 320],
  [740, 355],
  [320, 568],
  [768, 1024],
  [1024, 768],
  [1440, 900],
]
const timings = {}
for (const p of ['h2', 'h1'])
  for (const k of ['fast', 'slow']) {
    timings[p + k] = JSON.parse(readFileSync(resolve(root, 'docs/simulation/start-' + p + k + '37.json')))
  }
export async function readyQA({ browser, checks }) {
  const records = []
  const server = createFileServer(root)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const home = live
    ? 'https://shko241125.github.io/teheran-road/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  try {
    for (const [w, h] of live ? sizes.slice(0, 3) : sizes) {
      const mobile = w < 1000
      const file = w === 1440
      const packed = w === 768 && !draft
      const path = 'gallery/v37/ready.html'
      const source = file
        ? pathToFileURL(resolve(root, path)).href
        : home + (packed ? 'dist/showcase/' : '') + path
      const p = await browser.newPage({
        isMobile: mobile,
        hasTouch: mobile,
        viewport: { width: w, height: h },
      })
      const r = { w, h, file, packed, errors: [], requests: [] }
      records.push(r)
      const tap = (selector) => (mobile ? p.locator(selector).tap() : p.locator(selector).click())
      const shot = (label) =>
        p.screenshot({
          path: 'docs/screens/' + tag + '-' + w + '-' + label + '.jpg',
          type: 'jpeg',
          quality: 94,
        })
      p.on('pageerror', (e) => r.errors.push(e.message))
      const observe = (req) => r.requests.push(new URL(req.url()).pathname.split('/').at(-1))
      p.on('request', observe)
      p.setDefaultTimeout(14000)
      try {
        if (file) await p.context().setOffline(true)
        await p.goto(source)
        await p.waitForSelector('#chart article.done')
        await p.evaluate(() => document.fonts.ready)
        await shot('start')
        const expected = file
          ? pathToFileURL(resolve(root, 'Nightline.html')).href
          : home + (packed ? 'dist/' : 'play/')
        const urls = await p.evaluate(() => ['start', 'lite'].map((k) => document.getElementById(k).href))
        assert.deepEqual(urls, [expected, expected + '?lite=1'])
        assert.ok(
          !r.requests.some((q) => q.startsWith('game.') || q.startsWith('chunk-') || q.endsWith('.jpg'))
        )
        p.off('request', observe)
        r.top = await p.locator('#start').evaluate((e) => e.getBoundingClientRect().bottom)
        assert.ok(r.top <= h)
        await tap('[data-key="quick"]')
        await tap('[data-key="h1"]')
        await p.selectOption('#run', '2')
        await tap('#toggle')
        await p.waitForFunction(() => +document.getElementById('time').value > 0)
        await p.locator('#time').press('Home')
        assert.equal(await p.locator('.lit').count(), 0)
        assert.equal(await p.locator('article.done').count(), 0)
        await p.locator('#time').press('End')
        assert.equal(await p.locator('.lit').count(), 10)
        assert.equal(await p.locator('article.done').count(), 2)
        const results = await p.evaluate(() => {
          const q = (s) => document.querySelector(s)
          const out = []
          for (const protocol of ['h2', 'h1'])
            for (const key of ['quick', 'busy', 'light'])
              for (let i = 0; i < 4; i++) {
                q('[data-key="' + protocol + '"]').click()
                q('[data-key="' + key + '"]').click()
                const run = q('#run')
                run.value = i + ''
                run.dispatchEvent(new Event('change'))
                out.push({
                  protocol,
                  key,
                  i,
                  label: q('#elapsed').textContent,
                  width: document.documentElement.scrollWidth,
                  times: [...document.querySelectorAll('article .title span')].map(
                    (elem) => elem.textContent
                  ),
                })
              }
          return out
        })
        for (const { protocol, key, i, label, width, times } of results) {
          const kind = key === 'quick' ? 'mobile' : key === 'busy' ? 'slow' : 'slow-lite'
          assert.ok(width <= w + 1, 'overflow ' + width + ' @ ' + w)
          const raw = timings[protocol + (kind === 'mobile' ? 'fast' : 'slow')].filter(
            (v) => v.kind === kind
          )
          const seconds = [true, false].map((before) => {
            const group = raw.filter((v) => v.reference36 === before)
            return (
              (i ? group[i - 1] : group.sort((a, b) => a.active - b.active)[1]).active / 1000
            ).toFixed(3)
          })
          assert.equal(label, seconds[1])
          assert.deepEqual(
            times,
            seconds.map((t) => t + '초')
          )
        }
        r.pairs = results.length
        await shot('bottom')
        if (!draft) {
          const lite = w === 568 || w === 768
          await tap(lite ? '#lite' : '#start')
          await p.waitForURL(urls[+lite])
          await p.waitForSelector('#loading', { state: 'attached' })
          await p.waitForSelector('#loading', { state: 'hidden', timeout: 30000 })
          await p.keyboard.down('w')
          await p.waitForFunction(() => Number(document.getElementById('speed').textContent) > 20)
          r.speed = Number(await p.locator('#speed').textContent())
          await p.keyboard.up('w')
          await shot('driving')
          r.go = p.url().split('/').at(-1) || 'start'
        }
        assert.deepEqual(r.errors, [])
        console.log(w, r.top, r.pairs, r.go)
      } catch (e) {
        await shot('error').catch(() => {})
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(records, null, 2) + '\n')
  }
  checks.push('Both start links and all measured times match, on touch and desktop')
}
