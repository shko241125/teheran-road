import { loadingShot } from './loading-shot.mjs'
import assert from 'node:assert/strict'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('../play/', import.meta.url))
const target = process.argv.find((a) => /^--tag=[-a-z0-9]+$/.test(a))?.slice(6) || 'module37'
function details() {
  const q = (s) => document.querySelector(s)
  const all = [
    ...document.querySelectorAll('link[rel="modulepreload"]'),
    ...(q('#pendingModules')?.content.querySelectorAll('link') || []),
  ]
  const rt = q('#runtime')
  return {
    loader: !q('#loading').hidden,
    initialised: !!window.nightline,
    runtime: rt?.getAttribute('src'),
    total: new Set(all.map((x) => x.getAttribute('href'))).size,
    text: q('#loading span').textContent,
    progress: q('#loading progress').value,
    attempts: performance.getEntriesByName('lane-two').length,
    pending: !!q('#pendingModules'),
    stage: window.nightline?.game.stage,
    car: window.nightline?.game.vehicleId,
    crew: rt?.dataset.crew,
    waiting: !q('#resumeLoad').hidden,
  }
}
const ready = () => window.nightline && document.getElementById('loading').hidden
export async function moduleGate({ browser, checks }) {
  const runs = []
  const source = readFileSync(resolve(root, 'index.html'), 'utf8')
  const latch = source.match(/<link [^>]*href="([^"]+)"[^>]*id="vehicleFile"/)?.[1]
  assert.ok(latch)
  const server = createFileServer(root)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = 'http://127.0.0.1:' + server.address().port + '/'
  try {
    for (const [mode, query] of [
      ['late', '?qa'],
      ['transient', '?qa&ride=seolho&paint=1&weather=shower&mission=pace'],
      ['silent', '?qa'],
      ['failed', '?qa&ride=seolho&paint=1&weather=shower&mission=pace'],
      ['unsupported', '?qa&ride=moa&paint=1'],
      ['cached', '?qa&lite=1'],
      ['timeout', '?qa&ride=gt&paint=2'],
    ]) {
      const r = { mode, requests: [], errors: [] }
      runs.push(r)
      const p = await browser.newPage({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      })
      const shot = (label) =>
        p.screenshot({
          path: 'docs/screens/' + target + '-' + mode + '-' + label + '.jpg',
          type: 'jpeg',
          quality: 91,
        })
      p.on('pageerror', (e) => r.errors.push(e.message))
      p.on('request', (req) => {
        const path = new URL(req.url()).pathname
        if (path.endsWith('.js')) r.requests.push(path.substring(1))
      })
      p.setDefaultTimeout(14000)
      let release
      try {
        if (mode === 'unsupported')
          await p.addInitScript(() => {
            const supports = DOMTokenList.prototype.supports
            DOMTokenList.prototype.supports = function (k) {
              return k === 'modulepreload' ? false : supports.call(this, k)
            }
          })
        if (mode === 'silent')
          await p.addInitScript(() => {
            window.addEventListener(
              'load',
              (e) => {
                if (e.target?.id === 'vehicleFile') e.stopImmediatePropagation()
              },
              true
            )
          })
        if (['late', 'failed', 'transient', 'timeout'].includes(mode)) {
          const suspended = new Promise((resolve) => (release = resolve))
          await p.route(
            base + latch,
            async (route) => {
              if (mode === 'failed' || mode === 'transient') await route.abort('failed')
              else {
                await suspended
                await route.continue()
              }
            },
            mode === 'failed' ? {} : { times: 1 }
          )
        }
        await p.goto(base + query, { waitUntil: 'commit' })
        if (mode === 'late' || mode === 'timeout') {
          await p.waitForSelector('#loading:visible')
          await p.waitForFunction(() => document.querySelector('#loading progress').value > 1)
          await p.waitForTimeout(140)
          r.hold = await p.evaluate(details)
          await loadingShot(p, target + '-' + mode + '-progress', 91)
          assert.equal(r.hold.initialised, false)
          assert.ok(r.hold.progress > 1 && r.hold.progress < 2)
          assert.ok(r.hold.text.endsWith(' / ' + r.hold.total))
          if (mode === 'timeout') {
            await p.waitForSelector('#resumeLoad:visible')
            r.timeout = await p.evaluate(details)
            await loadingShot(p, target + '-timeout-notice', 91)
            assert.ok(r.timeout.loader && !r.timeout.initialised)
          }
          release()
        }
        if (mode === 'failed') {
          await p.waitForSelector('#resumeLoad:visible')
          r.failed = await p.evaluate(details)
          assert.ok(r.failed.loader && !r.failed.initialised)
          await loadingShot(p, target + '-' + mode + '-fail', 91)
          const recovery = await p.locator('#lite').getAttribute('href')
          assert.ok(recovery.includes('mission=pace') && recovery.includes('ride=seolho'))
          await p.unroute(base + latch)
          r.requestsFailed = r.requests.splice(0)
          await p.locator('#resumeLoad').tap()
        }
        await p.waitForFunction(ready)
        r.done = await p.evaluate(details)
        assert.ok(!r.done.pending && r.done.runtime && r.done.crew)
        assert.equal(r.done.attempts, 1)
        assert.equal(r.done.waiting, false)
        const num = r.requests.filter((q) => q === latch).length
        if (mode === 'transient') assert.ok(num > 1)
        else assert.equal(num, 1)
        assert.equal(r.requests.length - num + 1, new Set(r.requests).size)
        if (mode === 'failed' || mode === 'transient') {
          assert.equal(r.done.stage, 5)
          assert.equal(r.done.car, 2)
        }
        if (mode === 'unsupported') assert.equal(r.done.car, 1)
        if (mode === 'cached') {
          for (let i = 0; i < 3; i++) {
            await p.reload({ waitUntil: 'commit' })
            await p.waitForFunction(ready)
            r.warm = await p.evaluate(details)
            assert.equal(r.warm.attempts, 1)
          }
        }
        await p.keyboard.down('w')
        await p.waitForFunction(() => nightline.game.speed > 15)
        await p.keyboard.up('w')
        await shot('drive')
        r.speed = await p.evaluate(() => nightline.game.speed)
        assert.deepEqual(r.errors, [])
        console.log(mode, r.hold?.text, r.done.attempts, r.speed)
      } catch (e) {
        await loadingShot(p, target + '-' + mode + '-error', 91).catch(() => {})
        throw e
      } finally {
        release?.()
        await p.goto('about:blank', { waitUntil: 'load', timeout: 5000 })
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + target + '.json', JSON.stringify(runs, null, 2) + '\n')
  }
  checks.push(
    'Startup resumes after late delivery, failure, unsupported hints, repeat loads and the slow connection notice'
  )
}
