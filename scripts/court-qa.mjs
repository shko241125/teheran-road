import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { dispatch, keyPoint, padPoint } from './touch-points.mjs'
export async function courtQA({ open, checks }) {
  const rows = []
  for (const [w, h, mobile, offline] of [
    [1440, 900, false, false],
    [390, 844, true, true],
    [844, 390, true, false],
  ]) {
    const p = await open(w, h, mobile, offline, '&visit=glass')
    const cdp = mobile ? await p.context().newCDPSession(p) : null
    const act = () => (mobile ? p.locator('#use').tap() : p.keyboard.press('KeyE'))
    const forward = async (on) => {
      if (mobile) {
        const pts = on ? [await padPoint(p, 0, 0.94), await keyPoint(p, '#hand')] : []
        await dispatch(cdp, on ? 'touchStart' : 'touchEnd', ...pts)
      } else for (const k of ['KeyW', 'Space']) await p.keyboard[on ? 'down' : 'up'](k)
    }
    async function read(name) {
      await p.waitForTimeout(219)
      const r = await p.evaluate(() => {
        const { game: g, camera, blocked } = nightline
        const x = g.x - 13.95,
          z = g.z - 2468.2
        return {
          x: g.x,
          z: g.z,
          u: -0.682318 * x + 0.731055 * z,
          v: 0.731055 * x + 0.682318 * z,
          walk: g.walk,
          blocked: blocked(g.x, g.z, 0.35),
          eye: !nightline.walker.root.visible,
          inWall: blocked(camera.position.x, camera.position.z, 0.12, camera.position.y),
          camera: camera.position.toArray(),
          guide: !!g.guide,
          action: g.prompt,
          trip: g.walk ? Math.hypot(g.car.x - g.x, g.car.z - g.z) : 0,
        }
      })
      assert.equal(r.blocked, false)
      assert.ok(r.camera.every(Number.isFinite))
      if (r.walk) assert.ok(!r.inWall, 'Camera inside fixture ' + name)
      console.log(w, name, r.u.toFixed(2), r.v.toFixed(2), r.trip.toFixed(2), r.action)
      rows.push({ name, w, h, ...r })
      await p.screenshot({ path: 'docs/screens/court24-' + w + '-' + name + '.jpg', quality: 94 })
      return r
    }
    const wait = (fn) => p.waitForFunction(fn, null, { timeout: 9500 })
    await read('start')
    await forward(true)
    await wait(() => nightline.game.x < 31)
    await read('canopy')
    await wait(() => nightline.game.x < 23)
    const end = await read('door')
    await forward(false)
    assert.ok(end.v > 12 && end.v < 12.45 && Math.abs(end.u) < 0.25)
    await act()
    await read('turn')
    await forward(true)
    await wait(() => nightline.game.prompt === '탑승')
    await forward(false)
    await read('walkback')
    await act()
    await wait(() => !nightline.game.walk)
    await read('driver')
    await p.close()
  }
  writeFileSync('docs/simulation/court24.json', JSON.stringify(rows, null, 2) + '\n')
  checks.push('Exit 3 forecourt, forward to the door, return to Haetae by keyboard and thumb, and board')
}
