import assert from 'node:assert/strict'
import fs from 'node:fs'
// Test the motion input path using actual key states and real multi-touch.
// The lab also replays a fixed trace to measure the soles at every pose.
export async function strideQA({ open, snap, checks }) {
  const p = await open(1366, 900)
  await p.keyboard.press('m')
  await p.waitForFunction(() => nightline.audio().samples === 6)
  await p.evaluate(() => {
    nightline.game.precip = 3
  })
  await p.waitForFunction(() => nightline.audio().rainGain > 0.2)
  const inside = await p.evaluate(() => nightline.audio().rainGain)
  await p.keyboard.press('e')
  await p.waitForFunction(() => nightline.game.walk && nightline.audio().rainGain > 0.55)
  const outside = await p.evaluate(() => nightline.audio().rainGain)
  assert.ok(outside > inside * 1.6)
  await p.keyboard.down('w')
  await p.keyboard.down('Space')
  await p.waitForFunction(() => nightline.game.speed > 22 && nightline.audio().footfalls >= 2)
  await p.keyboard.down('Shift')
  await p.waitForFunction(() => nightline.game.jump?.height > 0.29)
  const pose = await p.evaluate(() => ({ vx: nightline.game.s[3], jump: nightline.game.jump }))
  await p.screenshot({ path: 'docs/screens/leap-street.jpg', quality: 94 })
  await p.waitForFunction(() => nightline.game.jump === null)
  await p.keyboard.up('Shift')
  await p.keyboard.down('d')
  await p.waitForFunction(() => nightline.walker.stride.bank > 0.6)
  await p.screenshot({ path: 'docs/screens/leap-turn.jpg', quality: 94 })
  await p.keyboard.up('d')
  await p.keyboard.up('Space')
  await p.keyboard.up('w')
  await p.waitForFunction(() => nightline.game.speed < 0.01)
  const footsteps = await p.evaluate(() => nightline.audio().footfalls)
  await p.waitForTimeout(294)
  assert.equal(await p.evaluate(() => nightline.audio().footfalls), footsteps)
  await p.keyboard.press('r')
  await p.keyboard.down('w')
  await p.waitForFunction(() => nightline.game.speed > 83)
  await p.keyboard.down('Space')
  await p.waitForFunction(() => nightline.audio().skids > 0)
  await p.keyboard.up('w')
  await p.keyboard.up('Space')
  await p.keyboard.press('m')
  await p.keyboard.press('g')
  await p.locator('#inspectMode').click()
  await p.locator('#gearRack button').nth(1).click()
  await p.locator('#paceRack button').nth(3).click()
  await p.mouse.move(410, 300)
  await p.mouse.down()
  await p.mouse.move(519, 302, { steps: 8 })
  await p.mouse.up()
  await p.waitForFunction(() => nightline.garage.inspecting.hips.position.y > 1.28)
  await p.screenshot({ path: 'docs/screens/leap-preview.jpg', quality: 95 })
  const trace = await p.evaluate(() => {
    const g = nightline.game
    const model = nightline.garage.inspecting
    const tr = []
    const dt = 1 / 60
    // A controlled session with the actual game, isolated from the live save.
    g.newRun(true)
    g.action()
    for (let i = 0; i < 240; i++) {
      const c =
        i < 17
          ? { turn: -1 }
          : i < 34
            ? { turn: 1 }
            : i < 73
              ? { gas: 1, brake: true }
              : i < 132
                ? { gas: 1, brake: true, boost: true }
                : i < 177
                  ? {}
                  : { gas: -1, turn: -1 }
      g.update(c)
      model.update(dt, g.s[3], 0, false, 0, 0, 0, 0, { jump: g.jump, heading: g.a, reset: !i })
      model.root.updateWorldMatrix(true, true)
      let min = Infinity
      for (const { foot } of model.sides) {
        for (const child of foot.children) {
          if (!child.isMesh) continue
          const pos = child.geometry.attributes.position
          const m = child.matrixWorld.elements
          for (let n = 0; n < pos.count; n++) {
            min = Math.min(min, m[1] * pos.getX(n) + m[5] * pos.getY(n) + m[9] * pos.getZ(n) + m[13])
          }
        }
      }
      tr.push({
        frame: i,
        speed: +g.s[3].toFixed(2),
        bank: +model.stride.bank.toFixed(3),
        tick: g.jump?.tick || 0,
        min: +(min * 1000).toFixed(2),
        height: +((g.jump?.height || 0) * 1000).toFixed(2),
      })
    }
    return tr
  })
  const min = trace.slice(6).reduce((a, b) => (a.min < b.min ? a : b))
  const peak = trace.reduce((a, b) => (a.height > b.height ? a : b))
  console.log('Soles mm', min, peak)
  await p.close()
  const m = await open(390, 844, true, true)
  await m.locator('#use').tap()
  const cdp = await m.context().newCDPSession(m)
  const points = []
  for (const [i, selector] of ['#touch [data-key=KeyW]', '#hand', '#turbo'].entries()) {
    const box = await m.locator(selector).boundingBox()
    assert.ok(box, selector)
    points.push({ x: box.x + box.width / 2, y: box.y + box.height / 2, id: i + 1 })
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points })
    if (i === 1) await m.waitForFunction(() => nightline.game.speed > 22)
  }
  await m.waitForFunction(() => nightline.game.jump?.height > 0.277)
  await m.screenshot({ path: 'docs/screens/leap-mobile.jpg', quality: 93 })
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await m.waitForFunction(
    () => !nightline.game.jump && !nightline.controls().gas && nightline.game.speed === 0
  )
  await m.close()
  const report = { inside, outside, pose, footsteps, min, peak, trace }
  fs.writeFileSync('docs/simulation/movement.json', JSON.stringify(report, null, 2) + '\n')
  assert.ok(min.min >= -2.5, 'The soles may not sink below the surface.')
  assert.ok(peak.min > 430)
  assert.equal(peak.speed, 6.35)
  assert.equal(trace.filter((v) => v.tick === 25).length, 1)
  checks.push(
    'Keyboard and three-finger takeoff, stride audio, tire slip, interior rain, real 3D sole clearance'
  )
}
