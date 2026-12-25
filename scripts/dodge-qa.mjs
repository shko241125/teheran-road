import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function dodgeQA({ open, checks }) {
  const report = []
  for (const mobile of [false, true]) {
    const page = await open(mobile ? 390 : 1440, mobile ? 844 : 940, mobile, mobile)
    if (mobile) {
      await page.goto(page.url() + '&controls=buttons')
      await page.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
    }
    const shot = (name) => page.screenshot({ path: 'docs/screens/dodge-' + name + '.jpg', quality: 95 })
    if (mobile) await page.locator('#use').tap()
    else await page.keyboard.press('e')
    await page.waitForFunction(() => nightline.game.walk)
    await page.waitForTimeout(255)
    const origin = await page.evaluate(() => [nightline.game.x, nightline.game.z])
    if (mobile) {
      const b = page.locator('#touch [data-key="KeyA"]')
      await page.evaluate(() => {
        window.sequence = []
        document.addEventListener(
          'pointerdown',
          (e) => sequence.push([performance.now(), e.timeStamp, e.target.closest('button')?.dataset.key]),
          true
        )
      })
      const rect = await b.boundingBox()
      const tap = () => page.touchscreen.tap(rect.x + rect.width * 0.5, rect.y + rect.height * 0.5)
      await tap()
      await page.waitForTimeout(65)
      await tap()
      console.log('tap trace', await page.evaluate(() => sequence))
    } else {
      await page.keyboard.press('q')
    }
    await page.waitForFunction(() => nightline.game.dodge?.reach > 0.8, null, { timeout: 3900 })
    await shot(mobile ? 'touch' : 'street')
    await page.waitForFunction(() => !nightline.game.dodge)
    const distance = await page.evaluate(
      ([x, z]) => Math.hypot(nightline.game.x - x, nightline.game.z - z),
      origin
    )
    console.log(mobile ? 'touch' : 'keyboard', distance)
    assert.ok(Math.abs(distance - 1.78) < 0.001)
    report.push({ mobile, distance })
    if (mobile) {
      await page.close()
      continue
    }
    await page.keyboard.press('h')
    await page.locator('#gearRack button').nth(1).click()
    await page.locator('#paceRack button').nth(4).click()
    await page.waitForFunction(() => nightline.garage.inspecting.stride.dodge?.reach > 0.97, null, {
      timeout: 6000,
    })
    await shot('preview')
    await page.waitForFunction(() => nightline.garage.inspecting.stride.dodge?.plant > 0.96)
    await shot('plant')
    const trace = await page.evaluate(() => {
      const g = nightline.game
      const actor = nightline.garage.inspecting
      const summary = []
      const dt = 1 / 60
      const minHeight = (foot) => {
        let min = Infinity
        for (const mesh of foot.children) {
          if (!mesh.isMesh) continue
          const p = mesh.geometry.attributes.position
          const m = mesh.matrixWorld.elements
          for (let i = 0; i < p.count; i++)
            min = Math.min(min, m[1] * p.getX(i) + m[5] * p.getY(i) + m[9] * p.getZ(i) + m[13])
        }
        return +(min * 1000).toFixed(2)
      }
      for (const speed of [0, 2.35, 6.35, -3.28]) {
        g.newRun(true)
        g.action()
        const controls = { gas: Math.sign(speed), brake: Math.abs(speed) > 3 }
        function step(i) {
          g.update({ ...controls, dodge: i === 0 ? -1 : 0 })
          actor.update(dt, g.s[3], 0, false, 0, 0, 0, 0, { dodge: g.dodge, heading: g.a, reset: i === -60 })
          actor.root.updateWorldMatrix(true, true)
        }
        for (let i = -60; i < 0; i++) step(i)
        const samples = []
        for (let i = 0; i < 40; i++) {
          step(i)
          const [a, b] = actor.sides.map((o) => minHeight(o.foot))
          samples.push([i, a, b])
        }
        summary.push({ speed, min: Math.min(...samples.flatMap(([, a, b]) => [a, b])), samples })
      }
      return summary
    })
    for (const r of trace) console.log('sole min mm', r.speed, r.min)
    report.push({ trace })
    await page.close()
  }
  fs.writeFileSync('docs/simulation/dodge.json', JSON.stringify(report, null, 2) + '\n')
  assert.ok(report.find((r) => r.trace).trace.every((r) => r.min >= -2.5))
  checks.push('1.78 m side step, keyboard Q, touch double tap, landing and sole clearance')
}
