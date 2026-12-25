import { padPoint, keyPoint, dispatch } from './touch-points.mjs'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'

const address = 'https://shko241125.github.io/teheran-road/play/?mission=summer'
export async function summerQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const server = createFileServer(root + 'play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const live = process.argv.includes('--live'),
    quick = process.argv.includes('--quick')
  const name =
    process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? (live ? 'summer-live30' : 'summer30')
  const report = []
  try {
    for (const [width, height, mode] of quick
      ? [
          [1352, 836],
          [390, 844],
        ]
      : live
        ? [
            [1352, 836],
            [390, 844],
            [844, 390],
          ]
        : [
            [1352, 836],
            [390, 844],
            [844, 390],
            [320, 568, 'buttons'],
            [568, 320],
            [1120, 760, 'file'],
          ]) {
      const touch = width < 1000,
        local = mode === 'file',
        buttons = mode === 'buttons'
      const url = live
        ? address
        : (local
            ? pathToFileURL(root + 'Nightline.html').href
            : 'http://127.0.0.1:' + server.address().port + '/') + '?mission=summer'
      const p = await browser.newPage({
        viewport: { width, height },
        isMobile: touch,
        hasTouch: touch,
        acceptDownloads: true,
        deviceScaleFactor: 1,
      })
      const denied = buttons || local || width === 844
      // Keep tests off the system clipboard and exercise the manual fallback.
      await p.addInitScript((denied) => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            async writeText(text) {
              if (denied) throw new DOMException('No access', 'NotAllowedError')
              window.savedURLs = (window.savedURLs ?? []).concat(text)
            },
          },
        })
      }, denied)
      const errors = [],
        log = []
      const result = { width, height, mode: mode || 'web', errors, log }
      report.push(result)
      const path = (key) => 'docs/screens/' + name + '-' + width + '-' + key + '.jpg'
      const shot = async (key) => {
        const state = await p.evaluate(() => {
          const g = nightline.game,
            r = nightline.renderer,
            p = g.summer
          const rect = (id) => {
            const el = document.querySelector(id),
              v = el?.getBoundingClientRect()
            return v?.width ? [v.left, v.top, v.right, v.bottom].map(Math.round) : null
          }
          const keys = [
            '#mission',
            '#radio',
            '#focusStrip',
            '#lens',
            '#retake',
            '#hand',
            '#use',
            '#stick',
            '#help',
            '#mapblock a',
            '#menu',
          ]
          return {
            stage: g.stage,
            phase: p?.phase,
            index: p?.index,
            delta: p?.delta,
            camera: nightline.camera.position.toArray(),
            pos: [g.x, g.z],
            score: p?.score,
            points: p?.points,
            gl: r.getContext().getError(),
            calls: r.info.render.calls,
            tris: r.info.render.triangles,
            rects: Object.fromEntries(keys.map((q) => [q, rect(q)])),
          }
        })
        log.push({ key, ...state })
        await p.screenshot({ path: path(key), quality: 95, type: 'jpeg' })
        console.log(width, key, state.delta?.toFixed(3), state.score, state.gl)
        assert.equal(state.gl, 0)
        return state
      }
      p.on('pageerror', (e) => {
        console.log(e.message.slice(0, 100))
        errors.push(e.message)
      })
      p.on('console', (m) => {
        if (m.type() === 'error') {
          errors.push(m.text().slice(0, 420))
          console.log('ERR', m.text().slice(0, 110))
        }
      })
      const cdp = await p.context().newCDPSession(p)
      const press = async (sel, key) =>
        touch ? p.locator(sel).tap({ timeout: 3000 }) : p.keyboard.press(key)
      const use = () => press('#use', 'e')
      const wait = async (fn) => p.waitForFunction(fn, undefined, { timeout: 5300 })
      const steer = async (sign, slow) => {
        if (touch) {
          const dir = buttons
            ? await keyPoint(p, '[data-key=Key' + (sign > 0 ? 'D' : 'A') + ']', 0)
            : await padPoint(p, sign * 0.942, 0)
          await dispatch(cdp, 'touchStart', dir, ...(slow ? [await keyPoint(p, '#hand')] : []))
        } else {
          if (slow) await p.keyboard.down('Space')
          await p.keyboard.down(sign > 0 ? 'd' : 'a')
        }
      }
      const halt = async (sign) => {
        if (touch) await dispatch(cdp, 'touchEnd')
        else {
          await p.keyboard.up(sign > 0 ? 'd' : 'a')
          await p.keyboard.up('Space')
        }
      }
      const target = async (shotId) => {
        const delta = () => p.evaluate(() => nightline.game.summer.delta)
        for (let n = 0; n < 5; n++) {
          const d = await delta()
          if (Math.abs(d) < 0.04) break
          const sign = Math.sign(d),
            fine = n > 0
          await steer(sign, fine)
          if (!n && shotId === 1) {
            await p.waitForTimeout(570)
            await shot('orbit')
          }
          await p.waitForFunction(
            ([a, edge]) => nightline.game.summer.delta * a < edge,
            [sign, fine ? 0.024 : 0.044],
            { timeout: 8300 }
          )
          await halt(sign)
          await p.waitForTimeout(85)
        }
        await wait(() => nightline.game.summer.near)
        await use()
        await wait(() => nightline.game.summer.phase === 'review' && nightline.game.summer.time > 0.415)
        const photo = await shot('take' + (shotId + 1))
        assert.equal(photo.index, shotId)
      }
      try {
        await p.goto(url + '&qa' + (buttons ? '&controls=buttons&lite=1' : ''), {
          waitUntil: 'domcontentloaded',
        })
        await p.waitForFunction(
          () =>
            window.nightline?.game.stage === 9 &&
            !document.getElementById('focusHUD').hidden &&
            document.getElementById('loading').hidden,
          undefined,
          { timeout: 18400 }
        )
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(730)
        await shot('start')
        if (width === 390) {
          await use()
          await wait(() => nightline.game.summer.errors === 1)
          await shot('early')
        }
        for (let i = 0; i < 3; i++) {
          await target(i)
          if (width === 390 && !i) {
            await p.locator('#retake').tap({ timeout: 2500 })
            await wait(() => nightline.game.summer.phase === 'focus')
            await target(0)
          }
          await use()
          if (i < 2) await wait(() => nightline.game.summer.phase === 'focus')
        }
        await wait(
          () =>
            document.querySelector('#panel').open &&
            document.querySelector('#keepsake').naturalWidth === 1080
        )
        await shot('end')
        const data = await p.evaluate(async () => {
          const img = document.querySelector('#keepsake')
          await img.decode()
          const c = document.createElement('canvas')
          c.width = 1080
          c.height = 1350
          const ctx = c.getContext('2d', { willReadFrequently: true })
          ctx.drawImage(img, 0, 0)
          const photos = nightline.game.summer.pictures.map((im) => im.dataset.kind)
          const crop = ctx.getImageData(800, 1080, 280, 270)
          c.width = 280
          c.height = 270
          c.getContext('2d').putImageData(crop, 0, 0)
          return {
            png: c.toDataURL().split(',')[1],
            score: nightline.game.summerBest,
            earned: nightline.game.earned,
            photos,
          }
        })
        const png = PNG.sync.read(Buffer.from(data.png, 'base64')),
          qr = jsQR(png.data, png.width, png.height, { inversionAttempts: 'dontInvert' })
        result.qr = qr?.data
        result.score = data.score
        result.earned = data.earned
        result.photos = data.photos
        const select = (id) => p.locator(id)[touch ? 'tap' : 'click']({ timeout: 4200 })
        await select('#copyMission')
        if (denied) {
          await wait(() => !document.getElementById('copyManually').hidden)
          assert.deepEqual(
            await p.evaluate(() => {
              const f = document.getElementById('publicAddress')
              return [f.value, f.selectionEnd - f.selectionStart, f.readOnly]
            }),
            [address, address.length, true]
          )
        } else {
          await wait(() => window.savedURLs?.length > 0)
          assert.equal(await p.evaluate(() => window.savedURLs[0]), address)
        }
        result.invite = denied ? 'manual' : 'clipboard'
        await select('#shareGame')
        assert.equal(
          await p.evaluate(
            () => window.savedURLs?.at(-1) ?? document.getElementById('publicAddress').value
          ),
          address.split('?')[0]
        )
        await select('#viewPrint')
        await wait(
          () =>
            document.querySelector('#photoSheet').open &&
            document.querySelector('#printShot').naturalWidth === 1080
        )
        await shot('large')
        assert.ok(
          await p.evaluate(() => {
            const r = document.querySelector('#printShot').getBoundingClientRect(),
              save = document.querySelector('#photoSave').getBoundingClientRect()
            return (
              r.x >= 0 &&
              r.right <= innerWidth &&
              r.y >= 0 &&
              save.bottom <= innerHeight &&
              document.querySelector('#printShot').src === document.querySelector('#savePrint').href
            )
          })
        )
        const closePreview = async () => {
          await press('#photoClose', 'Escape')
          await wait(
            () =>
              !document.querySelector('#photoSheet').open &&
              document.querySelector('#panel').open &&
              !document.querySelector('#printShot').hasAttribute('src')
          )
        }
        const saveTop = width === 390 || width === 1352
        if (!saveTop) await closePreview()
        const download = p.waitForEvent('download', { timeout: 6200 })
        await select(saveTop ? '#photoSave' : '#savePrint')
        const copy = await download
        await copy.saveAs(path('postcard'))
        assert.equal(copy.suggestedFilename(), 'nightline-summer.jpg')
        const preview = await p.evaluate(() => document.getElementById('keepsake').src.split(',')[1])
        const jpeg = readFileSync(path('postcard'))
        assert.ok(jpeg.equals(Buffer.from(preview, 'base64')))
        result.download = { bytes: jpeg.length, from: saveTop ? 'large' : 'card', matches: true }
        if (saveTop) await closePreview()
        assert.equal(qr?.data, address)
        assert.ok(data.earned & (1 << 20))
        assert.equal(!!(data.earned & (1 << 21)), width !== 390)
        await p.locator('#resume').click()
        await wait(() => nightline.game.stage === 4 && document.getElementById('focusHUD').hidden)
        await wait(
          () =>
            document.querySelector('#keepsake').naturalWidth === 1080 &&
            document.querySelector('#copyManually').hidden
        )
        await press('#menu', 'Escape')
        await p.locator('#summerMission').click({ timeout: 3800 })
        await wait(() => nightline.game.stage === 9 && nightline.game.summer.phase === 'focus')
        await wait(() => !document.querySelector('#keepsake').hasAttribute('src'))
        await p.reload({ waitUntil: 'domcontentloaded' })
        await p.waitForFunction(
          () => window.nightline?.game.stage === 9 && document.getElementById('loading').hidden,
          undefined,
          { timeout: 15000 }
        )
        const state = await p.evaluate(() => [
          nightline.game.summerBest,
          nightline.game.earned,
          nightline.game.summer.pictures.length,
        ])
        assert.deepEqual(state, [data.score, data.earned, 0])
        assert.deepEqual(errors, [])
      } catch (e) {
        await p
          .screenshot({ path: path('failure'), quality: 93, type: 'jpeg', timeout: 3300 })
          .catch(() => {})
        throw e
      } finally {
        await p.close()
        writeFileSync('docs/simulation/' + name + '.json', JSON.stringify(report, null, 2) + '\n')
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
  }
  checks.push(
    'Real keyboard and touch photo walk, off-axis shutter, retake, ending, QR JPEG, preview, both share links and fallback, resume, replay and local best'
  )
}
