import assert from 'node:assert/strict'
export async function skyQA({ open, snap, checks }) {
  const p = await open(1440, 900)
  await p.locator('#menu').click()
  await p.locator('#sideMission').click()
  await p.waitForFunction(
    () =>
      nightline.game.stage === 6 && nightline.game.rescue && !nightline.kit.busy && !nightline.info().paused
  )
  await snap(p, 'sky-evening')
  await p.locator('#menu').click()
  await p.locator('#lighting').click({ clickCount: 3 })
  await p.locator('#precip').click({ clickCount: 3 })
  await p.locator('#free').click()
  const climate = () => p.evaluate(() => [nightline.game.lighting, nightline.game.precip])
  assert.deepEqual(await climate(), [3, 3])
  await snap(p, 'sky-shower')
  await p.reload()
  await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
  assert.deepEqual(await climate(), [3, 3])
  await p.keyboard.press('e')
  await snap(p, 'sky-walk')
  await p.locator('#menu').click()
  await p.locator('#lowmotion').click()
  await p.locator('#resume').click()
  await snap(p, 'sky-quiet')
  await p.close()
  const m = await open(890, 402, true, true)
  await m.locator('#menu').tap()
  await m.locator('#echoMission').tap()
  for (const [w, h] of [
    [890, 402],
    [568, 320],
    [360, 720],
    [390, 844],
    [320, 568],
    [820, 1180],
  ]) {
    await m.setViewportSize({ width: w, height: h })
    await m.waitForTimeout(120)
    const overlap = await m.evaluate(() => {
      const pos = (s) => document.querySelector(s).getBoundingClientRect()
      const a = pos('#use')
      const hit = []
      if (
        a.left < innerWidth * 0.5 ||
        a.right > innerWidth ||
        a.bottom > innerHeight ||
        a.width < 44 ||
        a.height < 44
      )
        hit.push('bounds')
      for (const id of [
        '#minibtn',
        '.location',
        '#mapblock a',
        '#turbo',
        '#stick',
        '#touch [data-key=KeyR]',
        '#echoHUD',
        '#cluster',
        '#menu',
        '#hand',
        '#touch .right',
      ]) {
        const b = pos(id)
        if (
          b.width &&
          b.height &&
          Math.min(b.right, a.right) > Math.max(a.left, b.left) &&
          Math.min(b.bottom, a.bottom) > Math.max(a.top, b.top)
        )
          hit.push(id)
      }
      return hit
    })
    if (w === 890 || w === 320 || w === 360 || overlap.length) await snap(m, 'sky-contact-' + w)
    assert.equal(overlap.length, 0, 'Touch action crossed ' + overlap + ' at ' + w + 'x' + h)
  }
  await m.close()
  checks.push(
    'Weather selection, persistence, reduced motion and separate thumb areas in six viewport sizes'
  )
}
