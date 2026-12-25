import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { resolve } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { writeFileSync, readFileSync } from 'node:fs'

const root = fileURLToPath(new URL('../', import.meta.url))
const mount = '/teheran-road/play/'
const sample = async (p) =>
  p.evaluate(() => {
    const g = nightline.garage
    return [
      ...g.display.parent.matrixWorld.elements,
      ...(g.inspecting
        ? [...g.inspecting.hips.matrixWorld.elements, ...g.inspecting.head.matrixWorld.elements]
        : []),
    ]
  })
const diff = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])))
export async function photoQA({ browser, checks }) {
  const live = process.argv.includes('--live')
  const server = createFileServer(resolve(root, 'play'), mount)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = (live ? 'https://shko241125.github.io' : 'http://127.0.0.1:' + server.address().port) + mount
  const runs = live
    ? [
        [390, 844, 3, 'motion'],
        [1370, 880, 1, 'haetae'],
      ]
    : [
        [1370, 880, 1, 'motion'],
        [390, 844, 3, 'motion'],
        [320, 568, 2, 'gear'],
        [844, 390, 2, 'haetae'],
        [568, 320, 1, 'motion'],
        [1060, 738, 1.5, 'haetae'],
        [475, 845, 1, 'pair'],
        [1280, 840, 1, 'ascent', true],
      ]
  const rows = []
  try {
    for (const [width, height, deviceScaleFactor, studio, offline = false] of runs) {
      const touch = width < 1000
      const p = await browser.newPage({
        viewport: { width, height },
        isMobile: touch,
        hasTouch: touch,
        deviceScaleFactor,
      })
      const errors = []
      p.on('pageerror', (err) => errors.push(err.message))
      p.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text().slice(0, 170))
      })
      p.setDefaultTimeout(14000)
      if (offline) await p.context().setOffline(true)
      const url = offline ? pathToFileURL(resolve(root, 'Nightline.html')).href : base
      const mode = live ? 'live' : 'test'
      const key = 'photo28-' + mode + '-' + width + '-' + studio
      try {
        await p.goto(url + '?qa&studio=' + studio)
        const tap = (s) => (touch ? p.tap(s) : p.click(s))
        await p.waitForFunction(
          () => window.nightline?.garage?.display && document.getElementById('loading').hidden
        )
        const crew = await p.evaluate(() => !!nightline.garage.inspecting)
        if (crew) await p.waitForFunction(() => performance.getEntriesByName('face-full').length)
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(170)
        const snap = (k) => p.screenshot({ path: 'docs/screens/' + key + '-' + k + '.jpg', quality: 92 })
        const geometry = await p.evaluate(() => {
          const rects = ['#poseHold', '#poseRate', '#poseStep', '#photoTake', '#inspectMode'].map((s) => {
            const el = document.querySelector(s),
              r = el.getBoundingClientRect()
            return [
              s,
              Math.round(r.left),
              Math.round(r.right),
              Math.round(r.height),
              el.contains(document.elementFromPoint(r.x + r.width * 0.5, r.y + r.height * 0.5)),
            ]
          })
          return rects
        })
        console.log(key, geometry)
        await snap('start')
        assert.ok(
          geometry.every(
            ([, x, b, h, hit], j) =>
              x >= 0 && b <= width && hit && h >= 33 && (!j || x >= geometry[j - 1][2])
          )
        )
        if (studio === 'motion') assert.equal(await p.locator('#poseRate').innerText(), '0.25×')
        if (!touch) await p.keyboard.press('p')
        else await tap('#poseHold')
        await p.waitForTimeout(80)
        const frozen = await sample(p)
        await p.waitForTimeout(275)
        const drift = diff(frozen, await sample(p))
        console.log('drift', drift)
        assert.ok(drift < 1e-5)
        if (crew) {
          if (touch) await tap('#poseStep')
          else await p.keyboard.press('.')
          await p.waitForTimeout(110)
          const advanced = await sample(p)
          const delta = diff(frozen, advanced)
          console.log('step', delta)
          assert.ok(delta > 1e-7)
          await p.waitForTimeout(130)
          assert.ok(diff(advanced, await sample(p)) < 1e-5)
        }
        // Match the clean, unadorned preview canvas against the downloaded photo.
        const reference = await p.evaluate(() => {
          const { renderer: r, garage: g } = nightline
          g.draw(performance.now(), 0, false)
          const c = r.domElement,
            b = document.querySelector('#turntable').getBoundingClientRect()
          const px = r.getPixelRatio()
          const small = document.createElement('canvas')
          small.width = 180
          small.height = Math.round((180 * b.height) / b.width)
          const ctx = small.getContext('2d', { willReadFrequently: true })
          ctx.imageSmoothingQuality = 'high'
          ctx.drawImage(
            c,
            b.left * px,
            b.top * px,
            b.width * px,
            b.height * px,
            0,
            0,
            small.width,
            small.height
          )
          window.compareShot = {
            ctx,
            w: small.width,
            h: small.height,
            bytes: ctx.getImageData(0, 0, small.width, small.height).data,
          }
          return { w: c.width, h: c.height, t: r.info.memory.textures, g: r.info.memory.geometries }
        })
        const beforePhoto = await sample(p)
        if (!touch) await p.keyboard.press('f')
        else await tap('#photoTake')
        await p.waitForSelector('#photoSave:visible')
        await snap('preview')
        const comparison = await p.evaluate(() => {
          const img = document.querySelector('#printShot'),
            { w, h, bytes, ctx } = window.compareShot
          ctx.drawImage(img, 0, 0, w, h)
          const pixels = ctx.getImageData(0, 0, w, h).data
          let err = 0,
            bright = 0
          for (let i = 0; i < bytes.length; i++)
            if (i % 4 !== 3) {
              err += Math.abs(bytes[i] - pixels[i])
              bright += pixels[i]
            }
          return {
            mean: err / (3 * w * h),
            light: bright / (3 * w * h),
            width: img.naturalWidth,
            height: img.naturalHeight,
          }
        })
        console.log('capture', reference, comparison)
        assert.ok(comparison.light > 12 && comparison.mean < 8)
        const available = p.waitForEvent('download')
        await tap('#photoSave')
        const f = await available
        const jpeg = readFileSync(await f.path())
        assert.ok(
          jpeg.length > 30000 &&
            jpeg[0] === 255 &&
            jpeg[1] === 216 &&
            f.suggestedFilename().startsWith('Nightline-')
        )
        writeFileSync('docs/screens/' + key + '-clean.jpg', jpeg)
        if (touch) await tap('#photoClose')
        else await p.keyboard.press('Escape')
        await p.waitForSelector('#photoSheet', { state: 'hidden' })
        await p.waitForTimeout(140)
        assert.equal(await p.locator('#poseHold').getAttribute('aria-pressed'), 'true')
        const restore = diff(beforePhoto, await sample(p))
        assert.ok(restore < 1e-5)
        const state = await p.evaluate(() => {
          const r = nightline.renderer
          return {
            w: r.domElement.width,
            h: r.domElement.height,
            t: r.info.memory.textures,
            g: r.info.memory.geometries,
            error: r.getContext().getError(),
            revoked: !document.querySelector('#photoSave').hasAttribute('href'),
          }
        })
        const repeated = []
        if ([390, 1370, 844].includes(width)) {
          for (let i = 0; i < 4; i++) {
            await tap('#photoTake')
            await p.waitForSelector('#photoSave:visible')
            await tap('#photoClose')
            await p.waitForSelector('#photoSheet', { state: 'hidden' })
            await p.waitForTimeout(65)
            repeated.push(
              await p.evaluate(() => [
                nightline.renderer.info.memory.textures,
                nightline.renderer.info.memory.geometries,
                nightline.renderer.getContext().getError(),
              ])
            )
          }
          console.log('repeated', repeated)
          for (const memory of repeated) assert.deepEqual(memory, [state.t, state.g, 0])
        }
        assert.deepEqual(state, { ...reference, error: 0, revoked: true })
        await tap('#poseRate')
        await tap('#poseHold')
        assert.equal(await p.locator('#poseHold').getAttribute('aria-pressed'), 'false')
        await tap('#carBack')
        await p.waitForFunction(() => !nightline.garage.open && !nightline.info().paused)
        await p.keyboard.down('w')
        await p.waitForFunction(() => nightline.game.speed > 12)
        await p.keyboard.up('w')
        assert.deepEqual(errors, [])
        rows.push({
          width,
          height,
          studio,
          touch,
          offline,
          deviceScaleFactor,
          geometry,
          drift,
          restore,
          reference,
          comparison,
          state,
          bytes: jpeg.length,
          repeated,
          errors,
        })
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
  }
  writeFileSync(
    'docs/simulation/photo28-' + (live ? 'public' : 'local') + '.json',
    JSON.stringify(rows, null, 2) + '\n'
  )
  checks.push('Garage photo, 1/30 s single-step, clean JPEG, exact pose preservation and return to driving')
}
