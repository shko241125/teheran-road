import { padPoint, keyPoint, dispatch } from './touch-points.mjs'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { hallSpace, tankX, tankZ, tankRadius } from '../src/steel-plan.js'
import assert from 'node:assert/strict'
export async function hallWalk({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const server = createFileServer(root + 'play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const live = process.argv.includes('--live')
  const brief = process.argv.includes('--quick')
  const tag =
    process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? (live ? 'hall-live29' : 'hall-walk29')
  const runs = []
  try {
    for (const [width, height] of brief
      ? [[1336, 840]]
      : live
        ? [
            [1336, 840],
            [390, 844],
            [844, 390],
          ]
        : [
            [1336, 840],
            [390, 844],
            [844, 390],
            [1120, 714],
          ]) {
      const file = width === 1120,
        touch = width < 1000
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: touch,
        hasTouch: touch,
      })
      const log = [],
        issues = []
      const cdp = await p.context().newCDPSession(p)
      p.on('pageerror', (e) => issues.push(e.message))
      p.on('console', (m) => {
        if (m.type() === 'error') issues.push(m.text().slice(0, 800))
      })
      const path = (name) => 'docs/screens/' + tag + '-' + width + '-' + name + '.jpg'
      const shot = async (name) => {
        const state = await p.evaluate(() => {
          const { game: g, camera: c, renderer: r } = nightline
          const point = [g.x, g.z],
            guide = []
          for (let node = g.guide; node; node = node.next) guide.push(node.p)
          return {
            point,
            angle: g.a,
            camera: c.position.toArray(),
            guide,
            goal: g.goal,
            prompt: g.prompt,
            walking: g.walk,
            tris: r.info.render.triangles,
          }
        })
        const [u, d] = hallSpace(...state.point)
        console.log(width, name, u.toFixed(2), d.toFixed(2), state.prompt, state.tris)
        log.push({ name, u, d, ...state })
        await p.screenshot({ path: path(name), type: 'jpeg', quality: 94 })
        return log.at(-1)
      }
      const start = async () => {
        if (touch) await dispatch(cdp, 'touchStart', await padPoint(p, 0, 0.9), await keyPoint(p, '#hand'))
        else {
          await p.keyboard.down('Space')
          await p.keyboard.down('w')
        }
      }
      const stop = async () => {
        if (touch) await dispatch(cdp, 'touchEnd')
        else {
          await p.keyboard.up('w')
          await p.keyboard.up('Space')
        }
      }
      const use = () => (touch ? p.locator('#use').tap() : p.keyboard.press('e'))
      try {
        const url = live
          ? 'https://shko241125.github.io/teheran-road/play/'
          : file
            ? pathToFileURL(root + 'Nightline.html').href
            : 'http://127.0.0.1:' + server.address().port + '/'
        await p.goto(url + '?qa&visit=steel')
        await p.waitForFunction(
          () =>
            window.nightline?.walker?.root &&
            nightline.west.current &&
            document.getElementById('loading').hidden
        )
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(720)
        const init = await shot('start')
        assert.ok(Math.abs(init.d + 16.6) < 0.1)
        await p.evaluate(() => {
          const a = nightline,
            s = (a.footlog = [])
          let prev = performance.now()
          function save(t) {
            const g = a.game,
              c = a.camera.position
            s.push([g.x, g.z, c.x, c.y, c.z, t - prev, a.info().triangles])
            prev = t
            if (s.length < 5000 && g.walk) requestAnimationFrame(save)
          }
          requestAnimationFrame(save)
        })
        await start()
        await p.waitForFunction(() => nightline.game.x <= 25, null, { timeout: 14000 })
        await shot('threshold')
        await p.waitForFunction(() => nightline.game.x < 12, null, { timeout: 10500 })
        await shot('inside')
        await p.waitForFunction(() => nightline.game.x < 5.1, null, { timeout: 8900 })
        await p.waitForTimeout(873)
        await stop()
        const tank = await shot('tank')
        const gap = Math.hypot(tank.u - tankX, tank.d - tankZ) - tankRadius
        assert.ok(gap >= 0.348 && gap < 0.49, 'contact ' + gap)
        assert.equal(tank.prompt, '차량 안내')
        const lookAt = async (fraction) => {
          const x = width * 0.57,
            from = height * 0.572,
            end = height * (0.572 - fraction)
          if (touch) {
            await dispatch(cdp, 'touchStart', { x, y: from, id: 4 })
            for (let i = 1; i <= 8; i++)
              await dispatch(cdp, 'touchMove', { x, y: from + ((end - from) * i) / 8, id: 4 })
            await dispatch(cdp, 'touchEnd')
          } else {
            await p.mouse.move(x, from)
            await p.mouse.down()
            await p.mouse.move(x, end, { steps: 8 })
            await p.mouse.up()
          }
          await p.waitForTimeout(275)
          return p.evaluate(() => nightline.camera.rotation.x)
        }
        const pitch = await lookAt(0.424)
        assert.ok(pitch > 0.76 && pitch < 1.27, 'sky ' + pitch)
        await shot('ceiling')
        if (touch) await p.locator('#viewBtn').tap()
        else await p.keyboard.press('c')
        await p.waitForTimeout(193)
        assert.ok(await p.evaluate(() => nightline.camera.rotation.x < 0))
        await use()
        await p.waitForFunction(() => nightline.game.guide?.car, null, { timeout: 2700 })
        await p.waitForTimeout(318)
        const back = await shot('guide')
        assert.ok(back.guide.length > 1)
        await start()
        await p.waitForFunction(() => nightline.game.x > 22, null, { timeout: 14900 })
        await shot('exit')
        await p.waitForFunction(() => nightline.game.prompt === '탑승', null, { timeout: 16100 })
        await stop()
        await p.waitForTimeout(258)
        await shot('board')
        await use()
        await p.waitForFunction(() => !nightline.game.walk)
        await p.waitForTimeout(437)
        await shot('drive')
        const press = (id) => (touch ? p.locator('#' + id).tap() : p.locator('#' + id).click())
        const menuStops = []
        for (const id of ['squareVisit', 'glassVisit', 'steelVisit']) {
          await press('menu')
          await p.locator('#' + id).scrollIntoViewIfNeeded()
          if (id === 'glassVisit') await p.screenshot({ path: path('menu'), type: 'jpeg', quality: 93 })
          await press(id)
          await p.waitForFunction(() => !nightline.info().paused && nightline.game.walk)
          await p.waitForTimeout(142)
          const pos = await p.evaluate(() => [nightline.game.x, nightline.game.z])
          assert.ok(!menuStops.some((v) => Math.hypot(v[0] - pos[0], v[1] - pos[1]) < 5))
          menuStops.push(pos)
        }
        assert.ok(Math.abs(hallSpace(...menuStops[2])[1] + 16.6) < 0.01)
        assert.deepEqual(issues, [])
        const trace = await p.evaluate(() => nightline.footlog)
        let minimum = Infinity,
          frames = 0,
          cameraThrough = 0,
          peak = 0
        for (const [x, z, cx, cy, cz, t] of trace) {
          const [u, d] = hallSpace(x, z),
            [v, e] = hallSpace(cx, cz)
          if (d > 0) {
            frames++
            peak = Math.max(peak, t)
          }
          if (cy < 4.6 && Math.hypot(v - tankX, e - tankZ) < tankRadius - 0.02) cameraThrough++
          minimum = Math.min(minimum, Math.hypot(u - tankX, d - tankZ) - tankRadius)
        }
        console.log({ width, minimum, frames, cameraThrough, peak })
        runs.push({
          width,
          height,
          file,
          touch,
          live,
          menuStops,
          minimum,
          frames,
          cameraThrough,
          peak,
          log,
        })
        assert.equal(cameraThrough, 0)
        assert.ok(minimum > 0.34)
      } catch (e) {
        console.log(issues)
        await shot('failure').catch(() => {})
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
  checks.push(
    'Run through the doors, stop at the tank, walk the guide home and board using sustained input'
  )
}
