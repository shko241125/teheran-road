import { once } from 'node:events'
import assert from 'node:assert/strict'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createFileServer } from './http.mjs'
import { getPass, publicDrive } from './ride-print.mjs'
import { fleet } from '../src/vehicles.js'
import { PNG } from 'pngjs'
import jsQR from 'jsqr'

const root = fileURLToPath(new URL('../', import.meta.url))
const tag = process.argv.find((a) => /^--tag=[a-z0-9-]+$/.test(a))?.slice(6) || 'pass35'
const live = process.argv.includes('--live')
const draft = process.argv.includes('--layout')
const all = process.argv.includes('--every')
const sample = [
  [1400, 900, 0, 4],
  [390, 844, 1, 3],
  [320, 568, 2, 4],
  [568, 320, 1, 1],
  [844, 390, 2, 2],
  [768, 1024, 0, 1],
  [360, 740, 1, 0],
  [1360, 768, 2, 3],
]
const initial = { car: 2, paint: [1, 2, 3], lighting: 3, precip: 2 }
const entered = () => window.nightline?.kit.current && document.querySelector('#loading').hidden

async function driving(p, record, preset, url, tap) {
  const invoke = async (q) => (tap ? p.locator(q).tap() : p.locator(q).click())
  await p.evaluate((s) => localStorage.setItem('blackout-prefs', JSON.stringify(s)), initial)
  await invoke('#play')
  await p.waitForURL(url)
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 35000 })
  await p.keyboard.press('v')
  await p.waitForFunction(() => document.body.classList.contains('inCabin'))
  await p.goto(url + '&qa')
  await p.waitForFunction(entered)
  const d = await p.evaluate(() => {
    const { game, vehicle, info, loadedCars } = nightline
    return [
      game.vehicleId,
      vehicle.paint.color.getHex(),
      game.lighting,
      game.precip,
      info().quality,
      loadedCars(),
    ]
  })
  assert.deepEqual(d, [
    preset.id,
    fleet[preset.id].colors[preset.paint][1],
    preset.sky === 'shower' ? 2 : 1,
    preset.sky === 'shower' ? 3 : 1,
    preset.lite ? 0 : tap ? 1 : 2,
    [preset.id],
  ])
  record.spawn = d
  await invoke('#menu')
  await invoke('#lowmotion')
  const saved = () =>
    p.evaluate(() => {
      const { car, paint, lighting, precip } = JSON.parse(localStorage.getItem('blackout-prefs'))
      return { car, paint, lighting, precip }
    })
  assert.deepEqual(await saved(), initial)
  record.preserved = true
  await invoke('#garageBtn')
  await invoke('#carNext')
  await invoke('#carChoose')
  const after = await saved()
  assert.equal(after.car, (preset.id + 1) % 3)
  assert.equal(after.lighting, 3)
  assert.equal(after.precip, 2)
  record.chosen = after.car
}

export async function passQA({ browser, checks }) {
  const server = createFileServer(root)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live ? new URL('../', publicDrive).href : 'http://127.0.0.1:' + server.address().port + '/'
  const rows = []
  try {
    const screens = live ? [sample[0], sample[1], sample[3]] : sample
    for (const [w, h, id, paint] of screens) {
      const file = !live && !draft && w === 1360,
        packed = !live && !draft && w === 768
      const uri = 'gallery/v35/pass.html'
      const source = file
        ? pathToFileURL(resolve(root, uri)).href
        : base + (packed ? 'dist/showcase/' : '') + uri
      const touch = w < 1000
      const p = await browser.newPage({
        viewport: { width: w, height: h },
        isMobile: touch,
        hasTouch: touch,
        deviceScaleFactor: 1,
      })
      const errors = []
      const record = { w, h, touch, live, file, packed, errors }
      rows.push(record)
      const shot = (label, fullPage = false) =>
        p.screenshot({
          path: 'docs/screens/' + tag + '-' + w + '-' + label + '.jpg',
          type: 'jpeg',
          quality: 94,
          fullPage,
        })
      const click = async (q) => (touch ? p.locator(q).tap() : p.locator(q).click())
      p.on('pageerror', (e) => errors.push(e.message.slice(0, 200)))
      await p.addInitScript(() => {
        window.recipient = []
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            writeText: async (url) => {
              if (window.noCopy) throw Error('Denied')
              window.recipient.push(url)
            },
          },
        })
      })
      p.setDefaultTimeout(13000)
      try {
        if (file) await p.context().setOffline(true)
        await p.goto(source)
        await p.evaluate(() => document.fonts.ready)
        await p.waitForSelector('#download[aria-disabled=false]')
        await p.waitForFunction(() => !!document.querySelector('#meters strong'))
        const measure = async () =>
          p.evaluate(() => {
            const pos = (name) => {
              const { left, right, top, bottom, width, height } = document
                .querySelector(name)
                .getBoundingClientRect()
              return [left, right, top, bottom, width, height].map(Math.round)
            }
            return {
              width: document.documentElement.scrollWidth,
              poster: pos('#large'),
              go: pos('#play'),
              option: pos('#paints button'),
              copy: pos('#copy'),
              save: pos('#download'),
            }
          })
        record.before = await measure()
        await shot('open')
        await click('#cars button:nth-child(' + (id + 1) + ')')
        await click('#paints button:nth-child(' + (paint + 1) + ')')
        const sky = w === 1400 || w === 320 || w === 768 ? 'sunset' : 'shower'
        const lite = [390, 568, 1360, 768].includes(w)
        if (sky === 'shower') await click('[data-sky=shower]')
        if (lite) await click('#lite')
        await p.waitForSelector('#download[aria-disabled=false]')
        const pass = getPass(id, paint, sky, lite)
        const link = await p.locator('#play').evaluate((el) => el.href)
        const dest = file
          ? pathToFileURL(resolve(root, 'Nightline.html')).href
          : base + (packed ? 'dist/' : 'play/')
        assert.equal(link, dest + new URL(pass.url).search)
        assert.equal(await p.locator('#duel').evaluate((el) => el.href), link + '&mission=pace')
        record.url = pass.url
        record.after = await measure()
        assert.equal(await p.locator('#poster').getAttribute('src'), 'passes/' + pass.tag + '.jpg')
        await shot('choice', true)
        console.log(
          w,
          pass.tag,
          'content',
          record.before.width,
          'save',
          record.before.save[3],
          record.after.save[3]
        )
        if (!draft) {
          assert.equal(record.before.width, w)
          assert.equal(record.after.width, w)
          assert.ok(record.before.option[4] >= 36 && record.before.option[5] >= 38)
          assert.ok(record.before.save[3] <= h + 2 && record.after.save[3] <= h + 2)
        }
        await click('#large')
        await p.locator('dialog img').evaluate((el) => el.decode())
        await shot('full')
        if (!touch) {
          const png = PNG.sync.read(await p.locator('dialog img').screenshot())
          const qr = jsQR(png.data, png.width, png.height, { inversionAttempts: 'dontInvert' })?.data
          record.screenQR = qr || null
          if (!draft) assert.equal(qr, pass.url)
        }
        await click('#close')
        await click('#copy')
        assert.deepEqual(await p.evaluate(() => window.recipient), [pass.url])
        if (file) {
          const [image] = await Promise.all([p.waitForEvent('popup'), click('#download')])
          await image.waitForLoadState()
          assert.equal(image.url(), new URL('passes/' + pass.tag + '.jpg', source).href)
          assert.equal(p.url(), source)
          record.localOriginal = await image.locator('img').evaluate(async (el) => {
            await el.decode()
            return [el.naturalWidth, el.naturalHeight]
          })
          assert.deepEqual(record.localOriginal, [1080, 1350])
          await image.close()
        } else {
          const downloaded = p.waitForEvent('download')
          await click('#download')
          const got = await downloaded
          assert.equal(got.suggestedFilename(), 'nightline-' + pass.tag + '.jpg')
          const payload = readFileSync(await got.path())
          assert.ok(payload.equals(readFileSync(resolve(root, 'gallery/v35/passes/' + pass.tag + '.jpg'))))
          record.bytes = payload.length
        }
        await p.evaluate(() => (window.noCopy = true))
        await click('#copy')
        assert.ok(await p.locator('#manual').isVisible())
        assert.equal(await p.locator('#manual').inputValue(), pass.url)
        await shot('manual')
        await click('#network button:nth-child(2)')
        assert.ok((await p.locator('#method').textContent()).includes('8 Mbps'))
        await click('#network button:first-child')
        assert.ok((await p.locator('#method').textContent()).includes('1 Mbps'))
        if (!draft && w !== 1360 && [1400, 390, 568, 768].includes(w)) {
          await p.evaluate(() => scrollTo(0, 0))
          await driving(p, record, pass, link, touch)
        }
        assert.deepEqual(errors, [])
      } catch (e) {
        console.log(w, errors, e.message.slice(0, 420))
        await shot('failure', true).catch(() => {})
        throw e
      } finally {
        await p.close()
      }
    }
    if (all && !live) await every(browser, base, rows)
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
  }
  checks.push(
    'Built a custom invitation, zoomed the QR, saved the image and tested clipboard denial across display sizes'
  )
  if (!draft)
    checks.push(
      'Verified recipient vehicle physics, paint, weather and quality while protecting saved preferences'
    )
}

// Keep the browser and the static artwork in lockstep. Switch every
// selector rapidly, then hold or fail a real image request.
async function every(browser, base, rows) {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const records = [],
    issues = []
  p.on('pageerror', (e) => issues.push(e.message))
  const wait = () => p.waitForSelector('#download[aria-disabled=false]', { timeout: 5000 })
  const delay = async (path, stop) => {
    let release, seen
    const held = new Promise((done) => (release = done))
    const asked = new Promise((done) => (seen = done))
    await p.route('**/' + path, async (route) => {
      seen()
      await held
      await (stop ? route.abort() : route.continue()).catch(() => {})
    })
    return { asked, release }
  }
  try {
    await p.goto(base + 'gallery/v35/pass.html')
    await wait()
    const old = await delay('gt-sunset-2.jpg', false)
    await p.locator('#paints button').nth(2).tap()
    await old.asked
    assert.equal(await p.locator('#download').getAttribute('href'), null)
    await p.locator('#paints button').nth(3).tap()
    await wait()
    old.release()
    await p.waitForTimeout(160)
    assert.equal(await p.locator('#download').getAttribute('href'), 'passes/gt-sunset-3.jpg')
    const fail = await delay('gt-sunset-4.jpg', true)
    await p.locator('#paints button').nth(4).tap()
    await fail.asked
    fail.release()
    await p.waitForFunction(() => document.querySelector('#status').textContent.includes('받지 못'))
    assert.equal(await p.locator('#download').getAttribute('href'), null)
    assert.equal(
      await p.locator('#play').getAttribute('href'),
      base + 'play/' + new URL(getPass(0, 4, 'sunset', false).url).search
    )
    await p.unrouteAll({ behavior: 'wait' })
    await p.locator('#large[data-retry]').tap()
    await wait()
    assert.equal(await p.locator('#download').getAttribute('href'), 'passes/gt-sunset-4.jpg')
    for (let i = 0; i < 60; i++) {
      const id = Math.floor(i / 20),
        color = Math.floor(i / 4) % 5,
        sky = i & 2 ? 'shower' : 'sunset',
        lite = !!(i % 2)
      const pass = getPass(id, color, sky, lite)
      const state = await p.evaluate(
        ({ id, color, sky, lite }) => {
          const q = (sel) => document.querySelector(sel)
          q('#cars').children[id].click()
          q('#paints').children[color].click()
          q('[data-sky=' + sky + ']').click()
          if (q('#lite').checked !== lite) q('#lite').click()
          return { address: q('#manual').value, number: q('#serial').textContent, play: q('#play').href }
        },
        { id, color, sky, lite }
      )
      assert.equal(state.address, pass.url)
      assert.equal(state.play, base + 'play/' + new URL(pass.url).search)
      assert.equal(state.number, String(i + 1).padStart(2, '0') + ' / 60')
      await wait()
      const { picture, save } = await p.evaluate(() => ({
        picture: document.querySelector('#poster').src,
        save: document.querySelector('#download').href,
      }))
      assert.equal(picture, base + 'gallery/v35/passes/' + pass.tag + '.jpg')
      assert.equal(picture, save)
      records.push(pass.tag)
    }
    assert.deepEqual(issues, [])
    console.log('Verified ' + records.length + ' custom links, late arrival and failed art')
  } finally {
    rows.push({ records, issues })
    await p.close()
  }
}
