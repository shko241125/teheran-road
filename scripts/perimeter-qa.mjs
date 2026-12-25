import { loadingShot } from './loading-shot.mjs'
import { strict as assert } from 'node:assert'
import fs from 'node:fs'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
const base = 'http://127.0.0.1:4173/'
const root = fileURLToPath(new URL('../', import.meta.url))
const district = JSON.parse(fs.readFileSync(resolve(root, 'data/district.json')))
function gate() {
  let release
  const closed = new Promise((r) => {
    release = r
  })
  return { release, closed }
}
async function frameStats(p, high = false) {
  return p.evaluate((high) => {
    const { renderer, scene } = nightline
    const camera = nightline.camera.clone()
    if (high) {
      camera.position.set(40, 148, 1580)
      camera.lookAt(-680, 13, 1590)
    }
    const cells = scene.children.filter((m) => m.name === 'surroundings')
    if (!cells.length) throw Error('No perimeter instances')
    const gl = renderer.getContext()
    const w = gl.drawingBufferWidth,
      h = gl.drawingBufferHeight
    function render() {
      renderer.render(scene, camera)
      const rgba = new Uint8Array(w * h * 4)
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, rgba)
      return rgba
    }
    const counts = cells.map((c) => c.count)
    cells.forEach((c) => (c.count = c.userData.first))
    const partial = render()
    cells.forEach((c, j) => (c.count = counts[j]))
    const full = render()
    let any = 0,
      visible = 0,
      sum = 0,
      peak = 0
    for (let i = 0; i < partial.length; i += 4) {
      const difference = Math.max(
        Math.abs(partial[i] - full[i]),
        Math.abs(partial[i + 1] - full[i + 1]),
        Math.abs(partial[i + 2] - full[i + 2])
      )
      if (difference) any++
      if (difference > 10) visible++
      sum += difference
      peak = Math.max(peak, difference)
    }
    return {
      w,
      h,
      any,
      visible,
      mean: sum / (w * h),
      peak,
      instances: counts.reduce((a, b) => a + b, 0),
      initial: cells.reduce((a, c) => a + c.userData.first, 0),
    }
  }, high)
}
const ready = async (p) =>
  p.waitForFunction(
    () => window.nightline?.perimeter?.() && document.getElementById('loading').hidden,
    null,
    { timeout: 15000 }
  )
const snap = (page, name) => loadingShot(page, 'perimeter-' + name)
async function controls(p) {
  return p.evaluate(() => {
    const d = {}
    for (const b of document.querySelectorAll('#touch button,header nav button')) {
      const { x, y, width: w, height: h } = b.getBoundingClientRect()
      if (!w || !h) continue
      const key = b.id || b.dataset.key
      d[key] = [x + w / 2, y + h / 2, w, h].map(Math.round)
      const top = document.elementFromPoint(x + w / 2, y + h / 2)
      if (!b.contains(top)) throw Error('Obscured ' + key)
    }
    return d
  })
}
export async function perimeterQA({ browser, checks }) {
  const report = { samples: [], errors: [] }
  for (const [name, w, h] of [
    ['phone', 390, 844],
    ['small', 320, 640],
    ['wide', 1440, 900],
  ]) {
    const touch = name !== 'wide'
    const p = await browser.newPage({ viewport: { width: w, height: h }, isMobile: touch, hasTouch: touch })
    p.on('pageerror', (e) => report.errors.push(e.message))
    const fonts = gate(),
      surroundings = gate()
    await p.route(/\.woff2(\?|$)/, async (r) => {
      await fonts.closed
      await r.continue().catch(() => {})
    })
    await p.route(/\/skyline\.json\?/, async (r) => {
      await surroundings.closed
      await r.continue().catch(() => {})
    })
    await p.goto(base + '?qa', { waitUntil: 'commit' })
    await ready(p)
    await p.waitForFunction(() => nightline.perimeter().state === 'reading')
    const before = await p.evaluate(() => nightline.perimeter())
    assert.equal(before.instances, before.count)
    assert.ok(before.instances > 0 && before.instances < district.context.length)
    await p.waitForTimeout(180)
    const a = await controls(p)
    await snap(p, name + '-first')
    if (touch) {
      const cdp = await p.context().newCDPSession(p)
      const [x, y] = a.KeyW
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 0 }] })
      await p.waitForFunction(() => nightline.game.speed > 12)
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    } else {
      await p.keyboard.down('w')
      await p.waitForFunction(() => nightline.game.speed > 12)
      await p.keyboard.up('w')
    }
    const dt = await p.evaluate(() => nightline.game.speed)
    fonts.release()
    await p.evaluate(() => document.fonts.ready)
    // A held accelerator shrinks to 93%. Wait for its 180ms release
    // transition before comparing the two resting hit areas.
    if (touch)
      await p.waitForFunction(
        () => {
          const b = document.querySelector('[data-key=KeyW]')
          return !b.matches(':active,.held') && !b.getAnimations().some((a) => a.playState === 'running')
        },
        null,
        { timeout: 2000 }
      )
    const b = await controls(p)
    assert.ok(Object.keys(a).length > 3)
    if (touch)
      for (const key of ['KeyW', 'KeyA', 'KeyD', 'hand', 'turbo', 'use']) assert.deepEqual(a[key], b[key])
    const drift = Object.fromEntries(
      Object.keys(a).map((k) => [k, Math.round(Math.hypot(a[k][0] - b[k][0], a[k][1] - b[k][1]))])
    )
    await p.locator('#menu').click()
    await p.locator('#credits summary').click()
    const survey = () =>
      p.evaluate(async () => await (await fetch(document.getElementById('district').href)).json())
    assert.ok((await p.locator('#district').getAttribute('href')).endsWith('district.json'))
    assert.deepEqual(await survey(), district)
    surroundings.release()
    await p.waitForFunction(
      () =>
        nightline.perimeter().state === 'ready' &&
        document.getElementById('district').href.startsWith('blob:')
    )
    assert.deepEqual(await survey(), district)
    const after = await p.evaluate(() => nightline.perimeter())
    assert.equal(after.instances, district.context.length)
    await p.locator('#resume').click()
    await p.waitForTimeout(360)
    await snap(p, name + '-ready')
    const samples = []
    for (const [label, z, lane, angle] of [
      ['start', 2470, 6, 0],
      ['middle', 1180, 7, 0.05],
      ['west', 193, -7, Math.PI],
      ['across', 1582, 9.6, Math.PI / 2],
    ]) {
      await p.evaluate(
        ([z, lane, a]) => {
          const g = nightline.game
          g.newRun(true)
          g.place(z, lane, a)
        },
        [z, lane, angle]
      )
      await p.waitForTimeout(310)
      const v = await frameStats(p)
      assert.equal(v.instances, district.context.length)
      assert.equal(v.initial, before.instances)
      assert.ok(v.visible < v.w * v.h * 0.002, 'Street view changed ' + v.visible + ' pixels for ' + label)
      samples.push({ label, ...v })
    }
    const above = await frameStats(p, true)
    assert.ok(above.visible > 0, 'Elevated control frame must show surrounding buildings')
    samples.push({ label: 'roof', ...above })
    const order = await p.evaluate(() => performance.getEntriesByType('mark').map((m) => m.name))
    assert.ok(order.indexOf('typefaces') > order.indexOf('nightline-5'))
    assert.ok(order.indexOf('perimeter') > order.indexOf('nightline-5'))
    report.samples.push({ name, before, after, drift, order, speedWhileHeld: dt, samples })
    console.log(
      name,
      'drift',
      Math.max(...Object.values(drift)),
      'pixels',
      samples.map((t) => [t.visible, t.w * t.h])
    )
    await p.close()
  }
  const p = await browser.newPage({ viewport: { width: 1050, height: 720 } })
  p.on('pageerror', (e) => report.errors.push(e.message))
  let deliveries = 0
  await p.route(/\/skyline\.json\?/, async (r) => {
    deliveries++
    if (deliveries === 1) return r.fulfill({ json: [100, 'invalid layer'] })
    return r.continue()
  })
  await p.goto(base + '?qa', { waitUntil: 'commit' })
  await ready(p)
  await p.waitForFunction(() => nightline.perimeter().state === 'partial')
  await p.keyboard.press('v')
  await p.waitForFunction(() => document.body.classList.contains('inCabin'))
  const broken = await p.evaluate(() => nightline.perimeter())
  await p.evaluate(() => {
    for (let i = 0; i < 5; i++) dispatchEvent(new Event('online'))
  })
  await p.waitForFunction(() => nightline.perimeter().state === 'ready')
  const recovered = await p.evaluate(() => nightline.perimeter())
  assert.equal(recovered.instances, district.context.length)
  assert.equal(deliveries, 2)
  await p.close()
  const offline = await browser.newPage({ viewport: { width: 860, height: 480 } })
  const requested = []
  offline.on('request', (r) => {
    if (r.url().startsWith('http')) requested.push(r.url().slice(0, 100))
  })
  offline.on('pageerror', (e) => report.errors.push(e.message))
  await offline.goto(pathToFileURL(resolve(root, 'Nightline.html')).href + '?qa')
  await ready(offline)
  assert.equal((await offline.evaluate(() => nightline.perimeter())).instances, district.context.length)
  assert.deepEqual(requested, [])
  await offline.close()
  report.recovery = { deliveries, broken, recovered }
  report.offlineHTTP = requested
  fs.writeFileSync('docs/simulation/perimeter.json', JSON.stringify(report, null, 2) + '\n')
  assert.deepEqual(report.errors, [])
  checks.push(
    'Withhold both fonts and distant buildings, accelerate and save the full map before and after restoration',
    'Reject stale layer, trigger one retry despite repeated online events, and keep all offline buildings'
  )
}
