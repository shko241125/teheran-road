import { padPoint, dispatch } from './touch-points.mjs'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { createFileServer } from './http.mjs'

export async function helmQA({ open, browser, checks }) {
  const fast = process.argv.includes('--quick')
  const live = process.argv.includes('--live')
  const diagnose = process.argv.includes('--diagnose')
  const tag = process.argv.find((v) => /^--tag=[\w-]+$/.test(v))?.slice(6) ?? 'helm46'
  const root = fileURLToPath(new URL('..', import.meta.url))
  const server = createFileServer(root + 'play')
  const reports = []
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  try {
    for (const [width, height, file] of fast || live
      ? [
          [1450, 919],
          [390, 844],
          [568, 320],
        ]
      : [
          [1450, 919],
          [390, 844],
          [844, 390],
          [320, 568],
          [568, 320],
          [1240, 760, true],
        ]) {
      const mobile = width < 900,
        errors = []
      const page = await browser.newPage({
        viewport: { width, height },
        hasTouch: mobile,
        isMobile: mobile,
        deviceScaleFactor: 1,
      })
      page.on('pageerror', (e) => {
        errors.push(e.message.slice(0, 180))
        console.log(errors.at(-1))
      })
      page.on('console', (m) => {
        if (m.type() === 'error') {
          errors.push(m.text().slice(0, 640))
          console.log(errors.at(-1))
        }
      })
      const url = live
        ? 'https://shko241125.github.io/teheran-road/play/'
        : file
          ? new URL('../Nightline.html', import.meta.url).href
          : 'http://127.0.0.1:' + server.address().port + '/'
      if (file) await page.context().setOffline(true)
      page.setDefaultTimeout(12500)
      await page.goto(url + '?qa&studio=helm', { timeout: 25000, waitUntil: 'domcontentloaded' })
      const click = async (sel) => (mobile ? page.locator(sel).tap() : page.locator(sel).click())
      await page.waitForFunction(
        () => window.nightline?.garage?.display?.getObjectByName('Isol • driver')?.parent.visible
      )
      await page.evaluate(() => document.fonts.ready)
      const captures = []
      reports.push({ width, height, live, file: !!file, captures, errors })
      async function capture(key) {
        await page.waitForTimeout(190)
        const row = await page.evaluate((key) => {
          const door = nightline.garage
          const view = door.display ?? nightline.vehicle.root
          const wheel = view.getObjectByName('steering'),
            driver = view.getObjectByName('Isol • driver')
          const area = document.getElementById('turntable').getBoundingClientRect(),
            selectors = [...document.querySelectorAll('#carView button')]
          const clipped =
            door.open &&
            selectors.some(
              (o) => o.scrollWidth > o.clientWidth + 1 || o.getBoundingClientRect().right > innerWidth
            )
          const r = nightline.renderer
          const knobs = []
          let count = 0
          wheel.traverse((m) => {
            if (m.geometry) count += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3
          })
          for (const side of ['L', 'R']) {
            const joint = driver.getObjectByName('finger3_1_' + side)
            const p = wheel.worldToLocal(joint.getWorldPosition(wheel.position.clone()))
            if (!Number.isFinite(p.x) || Math.abs(Math.abs(p.x) - 0.192) > 0.005)
              throw Error('Lost rim contact')
            knobs.push(p.toArray())
          }
          return {
            key,
            speedHUD: !!document.querySelector('#speedrow').getClientRects().length,
            speed: nightline.game.speed,
            name: view.name,
            angle: wheel.rotation.z,
            hands: driver.parent.visible,
            old: !!view.getObjectByName('driver street')?.visible,
            count,
            knobs,
            draws: r.info.render.calls,
            triangles: r.info.render.triangles,
            geometries: r.info.memory.geometries,
            clipped,
            selected: selectors.findIndex((o) => o.getAttribute('aria-pressed') === 'true'),
            size: [area.width, area.height],
            gl: r.getContext().getError(),
          }
        }, key)
        captures.push(row)
        console.log(width, key, row.name, row.angle.toFixed(3), row.hands, row.count, row.gl, row.clipped)
        await page.screenshot({
          path: 'docs/screens/' + tag + '-' + width + '-' + key + '.jpg',
          type: 'jpeg',
          quality: 96,
        })
        if (!diagnose) {
          assert.equal(row.gl, 0)
          assert.ok(!row.clipped)
          assert.equal(row.knobs.length, 2)
        }
        return row
      }
      try {
        await click('#poseHold')
        const still = await capture('hold')
        const step = () => (mobile ? click('#poseStep') : page.keyboard.press('.'))
        await step()
        const next = await capture('step')
        if (!diagnose)
          assert.ok(
            still.hands && still.selected === 6 && !still.old && Math.abs(still.angle - next.angle) > 0.0001
          )
        const area = await page.locator('#turntable').boundingBox()
        const drag = async (factor) => {
          const x = area.x + area.width * (factor > 0 ? 0.24 : 0.76),
            y = area.y + area.height * 0.48
          const finish = x + area.width * factor
          if (mobile) {
            const client = await page.context().newCDPSession(page)
            for (let i = 0; i < 7; i++)
              await client.send('Input.dispatchTouchEvent', {
                type: i ? 'touchMove' : 'touchStart',
                touchPoints: [{ x: x + ((finish - x) * i) / 6, y, id: 0 }],
              })
            await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
            await client.detach()
          } else {
            await page.mouse.move(x, y)
            await page.mouse.down()
            await page.mouse.move(finish, y, { steps: 6 })
            await page.mouse.up()
          }
        }
        await drag(-0.63)
        const left = await capture('left')
        await drag(0.68)
        const right = await capture('right')
        if (!diagnose) assert.ok(left.angle > 1.15 && right.angle < -1.15)
        if (!mobile) {
          await page.keyboard.press('s')
          const straight = await capture('straight')
          await page.keyboard.press('a')
          const smallLeft = await capture('key')
          await page.keyboard.press('d')
          const back = await capture('reset')
          if (!diagnose)
            assert.ok(
              Math.abs(straight.angle) < 0.001 && smallLeft.angle > 0.14 && Math.abs(back.angle) < 0.001
            )
        }
        if (fast && mobile && !process.argv.includes('--cabin')) {
          assert.deepEqual(errors, [])
          continue
        }
        await click('#photoTake')
        await page.waitForFunction(() => document.querySelector('#photoSheet img')?.naturalWidth > 0)
        await capture('print')
        await click('#photoClose')
        await click('#poseHold')
        for (const [key, nav] of [
          ['moa', 'Next'],
          ['seolho', 'Next'],
          ['moa-return', 'Prev'],
          ['gt', 'Prev'],
        ]) {
          await click('#car' + nav)
          await page.waitForFunction(
            () => nightline.garage.display?.getObjectByName('Isol • driver')?.parent.visible
          )
          const chapter = await capture(key)
          if (!diagnose) assert.ok(chapter.hands)
        }
        await click('#carView button:nth-child(6)')
        await capture('driver')
        await click('#carView button:nth-child(4)')
        const plain = await capture('cabin')
        if (!diagnose) assert.ok(plain.hands && !plain.old)
        await click('#carView button:nth-child(7)')
        await capture('dash')
        if (mobile) await click('#carChoose')
        else await page.keyboard.press('Enter')
        await page.waitForFunction(() => !nightline.garage.open && !nightline.info().paused)
        if (mobile) {
          for (let i = 0; i < 3; i++) await click('#viewBtn')
        } else await page.keyboard.press('v')
        await page.waitForFunction(() => nightline.perspective === 3)
        const road = await capture('drive')
        if (!diagnose) assert.ok(road.hands && !road.speedHUD)
        const client = await page.context().newCDPSession(page)
        if (mobile) {
          await dispatch(client, 'touchStart', await padPoint(page, 0.6, 0.78))
        } else {
          await page.keyboard.down('w')
          await page.keyboard.down('d')
        }
        await page.waitForTimeout(265)
        const roll = await capture('roll')
        if (!diagnose) assert.ok(roll.speed > 1 && Math.abs(roll.angle) > 0.15)
        if (mobile) {
          await dispatch(client, 'touchEnd')
        } else {
          await page.keyboard.up('d')
          await page.keyboard.up('w')
        }
        await client.detach()
        const from = width * 0.5,
          y = height * 0.44
        await page.mouse.move(from, y)
        await page.mouse.down()
        await page.mouse.move(from + Math.min(165, width * 0.389), y, { steps: 4 })
        const glance = await capture('glance')
        if (!diagnose) assert.ok(glance.speedHUD)
        await page.mouse.up()
        if (mobile) await click('#viewBtn')
        else await page.keyboard.press('v')
        await page.waitForFunction(() => nightline.perspective !== 3)
        const last = await capture('street')
        if (!diagnose) assert.ok(last.hands && !last.old)
      } finally {
        await page.close()
        writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(reports, null, 2) + '\n')
      }
      assert.deepEqual(errors, [])
    }
    checks.push(
      'Steering wheel, wrist movement, photo, dashboard, retained outfit and exterior restoration'
    )
  } finally {
    server.close()
    server.closeAllConnections()
  }
}
