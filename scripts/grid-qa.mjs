import assert from 'node:assert/strict'
export async function gridQA({ open, checks }) {
  const grid = /\/data\/drive-grid\.json/
  const p = await open(1240, 830)
  const visibleRows = await p.evaluate(() => performance.getEntriesByType('resource').map((r) => r.name))
  assert.ok(!visibleRows.some((url) => /drive-grid/.test(url)))
  let count = 0
  let send
  const wait = new Promise((resolve) => {
    send = resolve
  })
  await p.route(grid, async (req) => {
    count++
    if (count === 1) {
      await wait
      return req.fulfill({ body: '{}', contentType: 'application/json' })
    }
    return req.continue()
  })
  await p.locator('#menu').click()
  await p.locator('#free').click()
  await p.keyboard.press('Tab')
  const rect = await p.locator('#map').boundingBox()
  const pick = async () => p.mouse.click(rect.x + rect.width * 0.48, rect.y + rect.height * 0.5)
  await pick()
  await p.waitForFunction(() => document.querySelector('#maphint').textContent.includes('준비'))
  await pick()
  assert.equal(count, 1)
  send()
  await p.waitForFunction(() => document.querySelector('#maphint').textContent.includes('다시 눌러'))
  assert.ok(await p.locator('#panel').isVisible())
  assert.equal(await p.evaluate(() => nightline.game.pin), null)
  await pick()
  await p.waitForFunction(() => nightline.game.pin && !document.querySelector('#panel').open)
  assert.ok(await p.evaluate(() => nightline.game.directions.total > 50))
  assert.equal(count, 2)
  await p.keyboard.press('Tab')
  await p.locator('#mapClear').click()
  await p.keyboard.press('Tab')
  await pick()
  await p.waitForFunction(() => nightline.game.pin && !document.querySelector('#panel').open)
  assert.equal(count, 2)
  await p.close()
  checks.push(
    'Web atlas remains usable after a malformed reply. Concurrent selections use one request. A valid grid is kept in memory.'
  )
  // A late reply cannot accept a selection after the map has closed.
  const q = await open(1240, 830)
  let resume
  const pending = new Promise((resolve) => {
    resume = resolve
  })
  await q.route(grid, async (r) => {
    await pending
    await r.continue()
  })
  await q.locator('#menu').click()
  await q.locator('#free').click()
  await q.keyboard.press('Tab')
  await q.mouse.click(rect.x + rect.width * 0.48, rect.y + rect.height * 0.5)
  await q.waitForFunction(() => document.querySelector('#maphint').textContent.includes('준비'))
  await q.keyboard.press('Escape')
  await q.waitForFunction(() => !document.querySelector('#panel').open)
  const finished = q.waitForResponse(grid)
  resume()
  await (await finished).finished()
  await q.waitForTimeout(100)
  assert.equal(await q.evaluate(() => nightline.game.pin), null)
  await q.close()
  checks.push('Closing the map cancels the pending selection')
}
