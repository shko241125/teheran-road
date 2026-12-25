import assert from 'node:assert/strict'
export async function occupantQA({ open, snap, checks }) {
  const p = await open(1512, 982)
  const occupied = () => p.evaluate(() => nightline.vehicle.root.getObjectByName('driver street')?.visible)
  assert.equal(await occupied(), true)
  await p.keyboard.press('e')
  await p.waitForFunction(() => !nightline.vehicle.root.getObjectByName('driver street').visible)
  assert.equal(await occupied(), false)
  await p.keyboard.press('e')
  await p.waitForFunction(() => nightline.vehicle.root.getObjectByName('driver street').visible)
  await p.keyboard.press('v')
  await p.waitForFunction(() => !nightline.vehicle.root.getObjectByName('driver street').visible)
  await p.keyboard.press('h')
  await p.locator('#gearRack button').nth(1).click()
  await p.locator('#gearApply').click()
  await p.keyboard.press('g')
  for (const key of ['gt', 'moa']) {
    if (key === 'moa') await p.locator('#carNext').click()
    await p.locator('#carView button').nth(5).click()
    await p.waitForFunction(() => nightline.garage.display.getObjectByName('driver close')?.visible, null, {
      timeout: 5000,
    })
    await p.waitForTimeout(360)
    await snap(p, key + '-pilot')
    const state = await p.evaluate(() => {
      const g = nightline.garage.display
      const grip = g.getObjectByName('grip'),
        head = g.getObjectByName('Haesol • face')
      return [
        grip.visible,
        head != null,
        g.getObjectByName('driver arms').visible,
        head?.matrixWorld.elements.every(Number.isFinite),
      ]
    })
    assert.deepEqual(state, [true, true, true, true])
    await p.locator('#carView button').nth(3).click()
    await p.waitForFunction(() => !nightline.garage.display.getObjectByName('driver close').visible)
    await snap(p, key + '-controls')
    await p.locator('#carView button').nth(4).click()
    await snap(p, key + '-rear-detail')
  }
  await p.close()
  const m = await open(390, 844, true)
  await m.locator('#menu').tap()
  await m.locator('#garageBtn').tap()
  await m.locator('#carView button').nth(5).tap()
  await snap(m, 'gt-pilot-mobile')
  const rect = await m.locator('#carView button').nth(5).boundingBox()
  assert.ok(rect.x + rect.width <= 391)
  await m.close()
  checks.push(
    'External driver, hidden on foot and in cockpit, correct hands, mobile portrait and studio view'
  )
}
