import assert from 'node:assert/strict'
export async function atlasQA({ open, snap, checks }) {
  const p = await open(1440, 900)
  await p.locator('#menu').click()
  await p.locator('#free').click()
  await p.locator('#minibtn').click()
  await snap(p, 'atlas-avenue')
  await p.locator('[data-stop="1"]').click()
  await snap(p, 'atlas-seolleung')
  const rect = await p.locator('#map').boundingBox()
  const x = rect.x + rect.width * 0.54,
    y = rect.y + rect.height * 0.38
  await p.mouse.move(x, y)
  await p.mouse.wheel(0, -110)
  await p.mouse.down()
  await p.mouse.move(x + 74, y + 72, { steps: 7 })
  await p.mouse.up()
  assert.ok(await p.locator('#panel').isVisible())
  assert.ok(!(await p.evaluate(() => nightline.game.pin)))
  await p.mouse.click(x, y)
  await p.waitForFunction(() => nightline.game.pin && !document.querySelector('#panel').open)
  await snap(p, 'atlas-guide')
  const d = await p.evaluate(() => {
    const g = nightline.game
    return [g.pin.name, g.directions.total, g.directions.vertices.length, g.directions.rev]
  })
  assert.ok(d[0] && d[1] > 570 && d[2] > 5)
  await p.keyboard.press('Tab')
  await snap(p, 'atlas-trip')
  await p.locator('#mapClear').click()
  assert.equal(await p.evaluate(() => nightline.game.pin), null)
  await p.close()
  const m = await open(390, 844, true, true)
  await m.locator('#menu').tap()
  await m.locator('#free').tap()
  await m.locator('#minibtn').tap()
  await m.locator('[data-stop="0"]').tap()
  await snap(m, 'atlas-phone')
  const b = await m.locator('#map').boundingBox(),
    cdp = await m.context().newCDPSession(m)
  for (let i = 0; i <= 8; i++) {
    const touchPoints = [-1, 1].map((s, id) => ({
      x: b.x + 0.5 * b.width + s * (36 + 9 * i),
      y: b.y + 0.5 * b.height - 22,
      id: id + 1,
    }))
    await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints })
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  assert.ok(await m.locator('#panel').isVisible())
  assert.ok(!(await m.evaluate(() => nightline.game.pin)))
  await snap(m, 'atlas-pinch')
  await m.touchscreen.tap(b.x + 0.47 * b.width, b.y + 0.37 * b.height)
  await m.waitForFunction(() => nightline.game.pin && !document.querySelector('#panel').open)
  await snap(m, 'atlas-phone-guide')
  await m.locator('#minibtn').tap()
  await m.setViewportSize({ width: 891, height: 412 })
  await m.locator('#mapMe').tap()
  await snap(m, 'atlas-wide')
  await m.locator('#mapClear').tap()
  assert.equal(await m.evaluate(() => nightline.game.pin), null)
  await m.close()
  checks.push(
    'Street lookup, map drag, wheel, station zoom, two-finger zoom, phone tap and clearing directions'
  )
}
