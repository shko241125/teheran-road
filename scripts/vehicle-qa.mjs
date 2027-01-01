import { padPoint, dispatch } from './touch-points.mjs'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { fleet } from '../src/vehicles.js'
import { rideNames } from '../src/ride.js'
const live = process.argv.includes('--live'),
  quick = process.argv.includes('--quick')
const output = '.tools/motors' + (live ? '-live' : '')
export async function vehicleQA({ browser, checks }) {
  const errors = []
  const server = createFileServer('play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  mkdirSync(output, { recursive: true })
  try {
    for (const [width, height, offline] of [
      [1400, 870],
      [390, 844],
      [1280, 800, true],
    ]) {
      if (
        (quick && width !== 1400) ||
        (live && offline) ||
        (process.argv.includes('--touch-only') && width === 1400)
      )
        continue
      const mobile = width < 800
      const p = await browser.newPage({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile })
      p.setDefaultTimeout(live ? 60000 : 20000)
      p.on('pageerror', (e) => {
        console.error(e.stack?.slice(0, 450))
        errors.push(e.message)
      })
      p.on('console', (m) => {
        if (m.type() === 'error') {
          console.error(m.text().slice(0, 300))
          errors.push(m.text().slice(0, 100))
        }
      })
      const shot = async (name) => {
        await p.waitForTimeout(140)
        await p.screenshot({ path: output + '/' + name + '-' + width + '.jpg', quality: 94 })
      }
      const tap = async (sel, n = 0) =>
        mobile ? p.locator(sel).nth(n).tap() : p.locator(sel).nth(n).click()
      const view = async (n) => tap('#carView button', n)
      try {
        if (offline) await p.context().setOffline(true)
        const ids = offline ? [6, 7, 8, 9] : mobile ? [7, 8, 9] : quick ? [0, 7, 9] : [...fleet.keys()]
        const url = offline ? pathToFileURL(resolve('Nightline.html')).href : base
        await p.goto(url + '?qa&studio=garage&ride=' + rideNames[ids[0]])
        await p.waitForSelector('#carChoose:visible')
        let index = ids[0]
        for (const id of ids) {
          const { key, name, fit } = fleet[id]
          if (index !== id) {
            if (mobile) {
              await tap('#menu')
              await tap('#garageBtn')
            } else await p.keyboard.press('g')
            await p.waitForSelector('#carNext:visible')
            const direction = (id - index + 10) % 10 > 5 ? -1 : 1
            while (index !== id) {
              await tap(direction === 1 ? '#carNext' : '#carPrev')
              index = (index + 10 + direction) % 10
            }
          }
          await p.waitForFunction((key) => nightline.garage.display?.name === 'vehicle ' + key, key)
          assert.equal(await p.innerText('#carName'), name)
          await view(5)
          await p.waitForFunction(
            () => nightline.garage.display.getObjectByName('Isol • driver')?.parent.visible
          )
          await shot(key + '-seat')
          await view(0)
          await shot(key)
          await view(2)
          const rolling = () =>
            p.evaluate(() => nightline.garage.display.getObjectByName('rolling').rotation.x)
          const t0 = await rolling()
          await shot(key + '-hub')
          assert.ok(Math.abs(t0 - (await rolling())) > 0.001)
          await view(6)
          await shot(key + '-grip')
          const contact = async (road = false) =>
            p.evaluate((road) => {
              const car = road ? nightline.vehicle.root : nightline.garage.display
              const v = () => car.position.clone()
              const driver = car.getObjectByName('Isol • driver')
              const wheel = car.getObjectByName('steering')
              const bike = wheel.userData.nativeVehicle === 'scooter'
              let max = 0
              for (const s of [-1, 1]) {
                const bone = driver.getObjectByName('finger3_1_' + (s < 0 ? 'L' : 'R'))
                const p = wheel.worldToLocal(bone.getWorldPosition(v()))
                const hub = bike ? v().set(s * 0.294, 0.029, -0.043) : v().set(s * 0.192, 0.003, -0.005)
                max = Math.max(max, p.distanceTo(hub))
              }
              const pos = (n) =>
                car
                  .worldToLocal(driver.getObjectByName(n).getWorldPosition(v()))
                  .toArray()
                  .map((a) => Math.round(a * 1000))
              return {
                maxMm: +(max * 1000).toFixed(2),
                hips: pos('hips'),
                head: pos('head'),
                turn: bike ? wheel.rotation.y : wheel.rotation.z,
              }
            }, road)
          const grip = await contact()
          if (!mobile) {
            await p.keyboard.press('s')
            for (let k = 0; k < 6; k++) await p.keyboard.press('d')
            await p.waitForTimeout(120)
            const lock = await contact()
            assert.ok(lock.turn < -0.3, key + ' right lock ' + lock.turn)
            grip.maxMm = Math.max(grip.maxMm, lock.maxMm)
            await p.keyboard.press('s')
            for (let k = 0; k < 6; k++) await p.keyboard.press('a')
            await p.waitForTimeout(120)
            const left = await contact()
            assert.ok(left.turn > 0.3, key + ' left lock ' + left.turn)
            grip.maxMm = Math.max(grip.maxMm, left.maxMm)
            await p.keyboard.press('s')
          }
          await view(3)
          await shot(key + '-inside')
          await tap('#carChoose')
          await p.waitForFunction(
            (id) => !nightline.garage.open && nightline.game.vehicleId === id && !nightline.info().paused,
            id
          )
          await p.evaluate(() => nightline.game.newRun(true))
          await p.waitForFunction(
            () => nightline.vehicle.root.getObjectByName('Isol • driver')?.parent.visible
          )
          let cdp
          if (mobile) {
            cdp = await p.context().newCDPSession(p)
            await dispatch(cdp, 'touchStart', await padPoint(p, 0.48, 0.73))
          } else {
            await p.keyboard.down('w')
            await p.keyboard.down('d')
          }
          await p.waitForFunction(
            () =>
              nightline.game.speed > 2.7 &&
              nightline.vehicle.root.getObjectByName('knuckle').rotation.y < -0.008
          )
          const state = await p.evaluate(() => {
            const n = nightline,
              v = n.vehicle
            return {
              id: v.fit.key,
              speed: n.game.speed,
              tyres: v.root.children
                .filter((x) => x.name === 'knuckle')
                .map((x) => [x.position.x, x.position.z, x.rotation.y, x.children[0].rotation.x]),
            }
          })
          if (mobile) {
            await dispatch(cdp, 'touchEnd')
            await cdp.detach()
          } else {
            await p.keyboard.up('d')
            await p.keyboard.up('w')
          }
          const road = await contact(true)
          assert.equal(state.id, key)
          assert.equal(state.tyres.length, fit.bike ? 2 : 4)
          for (const [x, z, yaw, phase] of state.tyres) {
            assert.ok(z < 0 ? yaw < 0 : yaw === 0)
            assert.ok(phase < 0)
          }
          if (!fit.bike) assert.ok(Math.abs(state.tyres[1][2]) > Math.abs(state.tyres[0][2]))
          await shot(key + '-road')
          if (!mobile) {
            await p.keyboard.press('v')
            await p.waitForFunction(() => nightline.perspective === 3)
            await shot(key + '-cabin')
            await p.keyboard.press('v')
            if (fit.bike || key === 'bus' || key === 'sport') {
              await p.keyboard.down('Space')
              await p.waitForFunction(() => nightline.game.speed < 0.06)
              await p.keyboard.up('Space')
              // Reverse slowly enough that phase wrapping is unambiguous.
              await p.keyboard.down('s')
              await p.waitForFunction(() => nightline.game.s[3] < -1.1)
              const delta = await p.evaluate(async () => {
                const wheel = nightline.vehicle.root.getObjectByName('rolling')
                const start = wheel.rotation.x
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
                const a = wheel.rotation.x - start
                return Math.atan2(Math.sin(a), Math.cos(a))
              })
              await p.keyboard.up('s')
              assert.ok(delta > 0, key + ' reverse phase ' + delta)
              await p.keyboard.down('Space')
              await p.waitForFunction(() => nightline.game.speed < 0.06)
              await p.keyboard.up('Space')
              await p.keyboard.press('e')
              await p.waitForFunction(() => nightline.game.walk && nightline.walker.uniform === 'ready')
              await shot(key + '-out')
              await p.keyboard.press('e')
              await p.waitForFunction(() => !nightline.game.walk)
            }
          }
          const maxMm = Math.max(grip.maxMm, road.maxMm)
          console.log(width, key, 'grip mm', maxMm, 'tyres', state.tyres.length)
          checks.push({
            width,
            offline: !!offline,
            key,
            hipsMm: grip.hips,
            headMm: grip.head,
            maxMm,
            wheels: state.tyres.length,
            roadTurn: true,
          })
          assert.ok(maxMm < 5, key + ' hand error ' + maxMm)
          assert.deepEqual(errors, [])
        }
        const traffic = await p.evaluate(() =>
          nightline.scene.children.map((m) => m.userData.model).filter(Boolean)
        )
        console.log('Near traffic', traffic)
        assert.ok(traffic.length)
      } catch (e) {
        await shot('failure').catch(() => {})
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
  }
}
