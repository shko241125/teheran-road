import assert from 'node:assert/strict'
import { once } from 'node:events'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { writeFileSync } from 'node:fs'
import { createFileServer } from './http.mjs'
const live = process.argv.includes('--live')
const quick = process.argv.includes('--quick')
const tag = process.argv.find((s) => /^--tag=[a-z0-9-]+$/.test(s))?.slice(6) || 'gaze38'
const root = fileURLToPath(new URL('../', import.meta.url))
const pose = () => {
  const a = nightline.garage.inspecting
  const throat = a.body.getObjectByName('Haesol • throat')
  const eyes = a.head.getObjectByName('Haesol • corneas')
  return {
    yaw: a.head.rotation.y,
    pitch: a.head.rotation.x,
    roll: a.head.rotation.z,
    eyes: eyes.material.uniforms.gaze.value.toArray(),
    beacon: eyes.material.uniforms.beacon.value.toArray(),
    visible: eyes.visible,
    neck: throat.morphTargetInfluences.slice(),
    angle: a.root.parent.rotation.y,
    climb: a.climb,
  }
}
const tapSizes = [
  [1400, 900],
  [390, 844],
  [568, 320],
  [320, 568],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1344, 820],
]
export async function gazeQA({ browser, checks }) {
  const runs = []
  const server = createFileServer(root + 'play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const origin = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  try {
    for (const [w, h] of quick || live ? tapSizes.slice(0, 3) : tapSizes) {
      const mobile = w < 1200,
        offline = w === 1344
      const p = await browser.newPage({
        viewport: { width: w, height: h },
        hasTouch: mobile,
        isMobile: mobile,
        deviceScaleFactor: 1,
      })
      p.setDefaultTimeout(14000)
      const shot = (id) =>
        p.screenshot({
          path: 'docs/screens/' + tag + '-' + w + '-' + id + '.jpg',
          quality: 95,
          type: 'jpeg',
        })
      const tap = (id) => (mobile ? p.locator(id).tap() : p.locator(id).click())
      const rec = { w, h, mobile, offline, errors: [] }
      runs.push(rec)
      p.on('pageerror', (e) => rec.errors.push(e.message))
      p.on('console', (e) => {
        if (e.type() === 'error') rec.errors.push(e.text().slice(0, 300))
      })
      try {
        if (offline) await p.context().setOffline(true)
        const source = offline ? pathToFileURL(root + 'Nightline.html').href : origin
        await p.goto(source + '?studio=gaze&qa', { waitUntil: 'commit' })
        await p.waitForSelector('#sightCue:visible')
        await p.waitForFunction(
          () =>
            window.nightline?.garage.inspecting?.head
              .getObjectByName('Seoyeon Ahn • 219')
              ?.getObjectByName('Haesol • face')?.material.map.image?.width === 600
        )
        await p.evaluate(() => document.fonts.ready)
        const start = await p.evaluate(pose)
        rec.start = start
        const check = async () =>
          p.evaluate(() => {
            const area = document.getElementById('turntable').getBoundingClientRect()
            const cue = document.getElementById('sightCue').getBoundingClientRect()
            const overlap = [...document.querySelectorAll('#turntable button')]
              .filter((b) => {
                const box = b.getBoundingClientRect()
                return (
                  box.width > 0 &&
                  cue.top < box.bottom &&
                  cue.bottom > box.top &&
                  cue.left < box.right &&
                  cue.right > box.left
                )
              })
              .map((b) => b.id)
            const a = document.getElementById('gearPage')
            return {
              left: area.x,
              top: area.y,
              w: area.width,
              h: area.height,
              overlap,
              diff: a.scrollWidth - a.clientWidth,
              inside:
                cue.left >= area.left &&
                cue.right <= area.right &&
                cue.top >= area.top &&
                cue.bottom <= area.bottom,
            }
          })
        const b = (rec.layout = await check())
        await shot('front')
        assert.ok(b.inside && b.diff < 2, JSON.stringify(b))
        assert.deepEqual(b.overlap, [])
        assert.equal(await p.getAttribute('#aimEyes', 'aria-pressed'), 'true')
        const x = (u) => Math.round(b.left + b.w * u),
          y = (v) => Math.round(b.top + b.h * v)
        if (mobile) await p.touchscreen.tap(x(0.88), y(0.26))
        else await p.mouse.click(x(0.88), y(0.26))
        await p.waitForFunction(() => nightline.garage.inspecting.head.rotation.y > 0.246)
        await p.waitForTimeout(325)
        const right = (rec.right = await p.evaluate(pose))
        assert.ok(
          right.yaw > 0.24 && right.pitch > 0.05 && right.neck[0] > 0.5 && right.neck[2] > 0.1,
          JSON.stringify(right)
        )
        assert.ok(right.eyes[0] < -1.1)
        await shot('above')
        if (mobile) {
          const session = await p.context().newCDPSession(p)
          const contact = async (type, u, v) =>
            session.send('Input.dispatchTouchEvent', {
              type,
              touchPoints: type === 'touchEnd' ? [] : [{ x: x(u), y: y(v), id: 11, force: 0.78 }],
            })
          await contact('touchStart', 0.88, 0.26)
          for (let i = 1; i <= 8; i++) await contact('touchMove', 0.88 - i * 0.097, 0.26 + i * 0.049)
          await contact('touchEnd')
          await session.detach()
        } else {
          await p.mouse.down()
          await p.mouse.move(x(0.1), y(0.65), { steps: 8 })
          await p.mouse.up()
        }
        await p.waitForFunction(() => nightline.garage.inspecting.head.rotation.y < -0.23)
        await p.waitForTimeout(420)
        const left = (rec.left = await p.evaluate(pose))
        assert.ok(
          left.yaw < -0.22 && left.eyes[0] > 1.3 && left.neck[1] > 0.4 && left.pitch < -0.02,
          JSON.stringify(left)
        )
        assert.equal(left.angle, right.angle)
        assert.ok(
          right.beacon[0] < 0 && left.beacon[0] > 0 && left.beacon[2] > 0.9 && right.beacon[2] > 0.9
        )
        assert.ok(right.beacon[1] < left.beacon[1])
        await shot('below')
        if (mobile) await p.touchscreen.tap(x(0.509), y(0.498))
        else await p.keyboard.press('Space')
        await p.waitForSelector('#starCue', { state: 'hidden' })
        await p.waitForTimeout(550)
        assert.ok(Math.abs((await p.evaluate(pose)).yaw) < 0.14)
        await p.keyboard.press('p')
        const held = await p.evaluate(pose)
        await p.keyboard.press('ArrowRight')
        await p.keyboard.press('d')
        await p.waitForTimeout(90)
        assert.deepEqual((await p.evaluate(pose)).neck, held.neck)
        await p.keyboard.press('Period')
        await p.waitForTimeout(75)
        rec.frame = await p.evaluate(pose)
        assert.notDeepEqual(rec.frame.neck, held.neck)
        await p.keyboard.press('p')
        await p.waitForFunction(() => nightline.garage.inspecting.head.rotation.y > 0.235)
        await p.keyboard.press('f')
        await p.waitForSelector('#photoSheet[open] img[src]')
        rec.photo = await p
          .locator('#photoSheet img')
          .evaluate((img) => [img.naturalWidth, img.naturalHeight])
        await shot('photo')
        await p.keyboard.press('Escape')
        await p.waitForSelector('#photoSheet', { state: 'hidden' })
        await tap('#gearRack button:nth-child(3)')
        await p.waitForTimeout(420)
        rec.gear = await p.evaluate(pose)
        assert.ok(rec.gear.climb && rec.gear.neck[0] > 0.18)
        await shot('gear')
        await tap('#moodRack button:nth-child(4)')
        await p.waitForSelector('#broadcast:visible')
        assert.ok(await p.locator('#sightCue').isHidden())
        await tap('#aimEyes')
        await p.waitForSelector('#sightCue:visible')
        await tap('#paceRack button:nth-child(2)')
        assert.ok(await p.locator('#sightCue').isHidden())
        await tap('#aimEyes')
        await tap('#inspectMode')
        assert.ok(await p.locator('#sightCue').isHidden())
        await tap('#inspectMode')
        await p.waitForSelector('#sightCue:visible')
        await p.keyboard.press('Escape')
        await p.waitForSelector('#showroom', { state: 'hidden' })
        await p.keyboard.down('w')
        await p.waitForFunction(() => nightline.game.speed > 10)
        await p.keyboard.up('w')
        rec.drive = await p.evaluate(() => nightline.game.speed)
        assert.deepEqual(rec.errors, [])
        console.log(w, b.w, b.h, right.yaw.toFixed(3), left.yaw.toFixed(3), rec.photo)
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
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(runs, null, 2) + '\n')
  }
  checks.push('Aim by keyboard and touch, step, photo, gear, radio, orbit, return to driving')
}
