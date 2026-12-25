import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { createFileServer } from './http.mjs'
import { previousRelease } from './pin-stages.mjs'

// Serve a cached shell and entry point. All imported modules, including the
// delayed crew request, must come from the *new* site. This exercises the
// interval between a user starting a drive and getting out of the vehicle.
export async function transitionQA({ browser, checks }) {
  const prior = process.argv.find((v) => /^--prior\d\d$/.test(v))?.slice(7)
  assert.ok(prior, 'Supply the published snapshot number with --prior##')
  const root = resolve('.tools/prior' + prior + '/play')
  const older = Object.keys(previousRelease()).filter((path) => !existsSync('dist/' + path))
  const mount = '/teheran-road/play/'
  const live = process.argv.includes('--live')
  const data = []
  for (const mode of [
    ...(!live && older.some((p) => p.startsWith('stages/chunk-')) ? ['without'] : []),
    'carried',
    'current',
  ]) {
    const cached = mode !== 'current'
    const server = live ? null : createFileServer(mode === 'without' ? 'dist' : 'play', mount)
    if (server) {
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
    }
    const base =
      (live ? 'https://shko241125.github.io' : 'http://127.0.0.1:' + server.address().port) + mount
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    })
    let release
    const delay = new Promise((done) => (release = done))
    const errors = [],
      responses = []
    p.on('response', (r) => {
      const url = new URL(r.url())
      if (url.pathname.includes('/stages/')) responses.push([url.pathname.split(mount)[1], r.status()])
    })
    p.on('pageerror', (err) => errors.push(err.message))
    p.setDefaultTimeout(15500)
    try {
      if (cached) {
        await p.route(base + '?qa', (route) =>
          route.fulfill({ path: resolve(root, 'index.html'), contentType: 'text/html; charset=UTF-8' })
        )
        await p.route(/\/play\/game\.js\?v=/, (route) =>
          route.fulfill({ path: resolve(root, 'game.js'), contentType: 'application/javascript' })
        )
      }
      await p.route(/\/play\/stages\/crew-kit-/, async (route) => {
        await delay
        await route.continue()
      })
      await p.goto(base + '?qa', { waitUntil: 'commit' })
      if (mode === 'without') {
        await p.waitForSelector('#resumeLoad:visible')
        assert.ok(responses.some(([file, code]) => older.includes(file) && code === 404))
      } else {
        await p.waitForFunction(
          () => window.nightline?.kit.status() === 'loading' && document.getElementById('loading').hidden
        )
        await p.tap('#use')
        await p.waitForSelector('#kitDialog:visible')
        assert.ok(await p.evaluate(() => nightline.info().paused && !nightline.game.walk))
        release()
        await p.waitForFunction(
          () => nightline.game.walk && nightline.walker?.root.visible && !nightline.info().paused
        )
        await p.waitForTimeout(460)
        await p.screenshot({ path: '.tools/switch-' + mode + '.jpg', quality: 92 })
        assert.deepEqual(errors, [])
        assert.ok(responses.length >= 2 && responses.every(([, code]) => code === 200))
        if (older.length)
          assert.equal(
            responses.some(([file]) => older.includes(file)),
            cached
          )
        assert.equal(responses.filter(([file]) => file.includes('/crew-kit-')).length, 1)
      }
      console.log(mode, responses)
      data.push({ mode, prior, responses, errors })
    } finally {
      release()
      await p.close()
      server?.close()
      server?.closeAllConnections()
    }
  }
  writeFileSync(
    'docs/simulation/transition-' + (live ? 'public' : 'local') + '.json',
    JSON.stringify(data, null, 2) + '\n'
  )
  checks.push(
    'Cached and fresh mobile pages can leave the car after a deployment, fresh clients skip previous-release assets'
  )
}
