import { strict as assert } from 'node:assert'
import fs from 'node:fs'
import { padPoint, keyPoint, dispatch } from './touch-points.mjs'
export async function stickQA({ open, checks }) {
  const report = []
  for (const [w, h, offline] of [
    [390, 844, true],
    [844, 390, false],
    [320, 568, false],
    [1024, 768, false],
  ]) {
    const p = await open(w, h, true, offline)
    const cdp = await p.context().newCDPSession(p)
    const pad = (x, y, id) => padPoint(p, x, y, id)
    const key = (sel, id) => keyPoint(p, sel, id)
    const fire = (type, ...points) => dispatch(cdp, 'touch' + type, ...points)
    const state = async () =>
      p.evaluate(() => {
        const { game: g } = nightline
        return { ...nightline.controls(), a: g.a, x: g.x, z: g.z, speed: g.speed, walk: g.walk }
      })
    const shot = async (label) => {
      await p.screenshot({ path: 'docs/screens/stick-' + w + '-' + label + '.jpg', quality: 94 })
    }
    const wait = async (f) => {
      try {
        await p.waitForFunction(f, null, { timeout: 5200 })
      } catch (e) {
        console.error(String(f), await state())
        await shot('fail')
        throw e
      }
    }
    const clean = async () => {
      await wait(() => {
        const t = nightline.controls()
        return (
          !t.analog &&
          !t.gas &&
          !t.brake &&
          !t.boost &&
          !t.turn &&
          !document.querySelector('.held,#stick.moving')
        )
      })
    }
    const row = { w, h, offline }
    const targets = async () =>
      p.evaluate(() => {
        const keys = [...document.querySelectorAll('#stick,#touch button')].filter((e) => e.offsetWidth)
        return keys.map((e) => {
          const r = e.getBoundingClientRect()
          return {
            id: e.id || e.dataset.key,
            w: r.width,
            h: r.height,
            x: r.x,
            y: r.y,
            blocked: !e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)),
            overlap: keys.some((k) => {
              if (e === k) return false
              const s = k.getBoundingClientRect()
              return r.left < s.right && s.left < r.right && r.top < s.bottom && s.top < r.bottom
            }),
          }
        })
      })
    const validate = (list) => {
      for (const e of list) {
        assert.ok(
          !e.blocked &&
            !e.overlap &&
            e.x >= 0 &&
            e.y >= 0 &&
            e.x + e.w <= w + 1 &&
            e.y + e.h <= h + 1 &&
            e.w >= 44 &&
            e.h >= 44,
          JSON.stringify(e)
        )
        if (e.id === 'stick') assert.ok(e.x + e.w < w / 2)
        else assert.ok(e.x >= w / 2 - 18, JSON.stringify(e))
      }
    }
    row.drive = await targets()
    console.log(
      w,
      row.drive.map((e) => e.id)
    )
    validate(row.drive)
    await fire('Start', await pad(0, 0.04))
    await wait(() => nightline.controls().analog)
    assert.equal((await state()).gas, 0)
    await fire('Move', await pad(0.05, 0.37))
    await wait(() => nightline.controls().gas > 0.21 && nightline.controls().gas < 0.46)
    row.partial = await state()
    await fire('Move', await pad(0.08, 1.29))
    await wait(() => nightline.controls().gas === 1 && nightline.game.speed > 13)
    row.full = await state()
    assert.equal(row.full.turn, 0)
    await fire('Start', await pad(0.08, 1.29), await key('#hand'))
    await wait(() => nightline.controls().gas === 1 && nightline.controls().brake)
    row.braking = await state()
    await wait(() => nightline.game.speed < 5)
    await fire('End')
    await clean()
    await fire('Start', await pad(0.48, 0.73))
    await wait(() => nightline.controls().turn > 0.25 && nightline.controls().gas > 0.7)
    row.diagonal = await state()
    await shot('drive')
    await fire('Cancel')
    await clean()
    await p.locator('[data-key=KeyR]').tap()
    await fire('Start', await pad(0, 0.93))
    await wait(() => nightline.game.speed > 25 && nightline.game.lane !== null)
    await fire('End')
    const firstLane = await p.evaluate(() => nightline.game.lane)
    const flick = await pad(0.92, 0)
    await p.touchscreen.tap(flick.x, flick.y)
    await wait(() => nightline.game.lastShift === 1)
    row.flick = await p.evaluate(() => nightline.game.lane)
    assert.ok(Math.abs(row.flick - firstLane - 3.84) < 0.01)
    await clean()
    await p.locator('[data-key=KeyR]').tap()
    await fire('Start', await pad(0, -0.79))
    await wait(() => nightline.game.s[3] < -1)
    row.reverse = await state()
    await p.evaluate(() => window.dispatchEvent(new Event('blur')))
    await clean()
    await fire('End')
    await p.locator('[data-key=KeyR]').tap()
    await p.locator('#use').tap()
    await wait(() => nightline.game.walk && document.body.classList.contains('onFoot'))
    row.foot = await targets()
    validate(row.foot)
    const a = await state()
    await fire('Start', await pad(-0.91, 0.03))
    await wait(() => typeof nightline.controls().face === 'number')
    const side = await state()
    await fire('Start', await pad(-0.91, 0.03), await key('#hand'))
    await wait(() => nightline.controls().brake && nightline.game.speed > 17)
    await shot('sprint')
    const b = await state()
    row.along = (b.x - a.x) * Math.sin(side.face) - (b.z - a.z) * Math.cos(side.face)
    row.across = (b.x - a.x) * Math.cos(side.face) + (b.z - a.z) * Math.sin(side.face)
    assert.ok(row.along > 0.42 && Math.abs(row.across) < 1.5, JSON.stringify(row))
    await fire('End')
    await clean()
    await p.locator('#dodge').tap()
    await wait(() => nightline.game.dodge?.reach > 0.65)
    await shot('dodge')
    await wait(() => !nightline.game.dodge)
    await fire('Start', await pad(0, 0.71))
    await fire('Start', await pad(0, 0.71), await key('#menu'))
    await fire('End')
    await wait(() => document.querySelector('#inputMode').offsetWidth)
    await clean()
    await shot('menu')
    await p.locator('#inputMode').tap()
    await p.locator('#resume').tap()
    await wait(
      () =>
        !document.body.classList.contains('stickMode') &&
        document.querySelector('#touch [data-key=KeyW]').offsetWidth
    )
    await p.reload()
    await wait(() => window.nightline && document.querySelector('#loading').hidden)
    assert.equal(await p.locator('#stick').isVisible(), false)
    await p.locator('#menu').tap()
    await p.locator('#inputMode').tap()
    await p.locator('#resume').tap()
    await fire('Start', await pad(0, 0.93))
    await wait(() => nightline.controls().gas === 1)
    await p.setViewportSize({ width: h, height: w })
    await clean()
    await fire('End')
    report.push(row)
    console.log(w, 'ok', row.along, row.across)
    await p.close()
  }
  fs.writeFileSync('docs/simulation/stick.json', JSON.stringify(report, null, 2) + '\n')
  checks.push(
    'Four touch sizes, analog throttle, reverse, combined drive/brake, diagonal steering, screen-relative running, dodge, pause, rotation, mode saved across reload'
  )
}
