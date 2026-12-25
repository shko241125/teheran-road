import { rigCheck } from './rig-check.mjs'
import assert from 'node:assert/strict'
export async function operatorQA({ open, snap, checks }) {
  const p = await open(1440, 900)
  await p.locator('#menu').click()
  await p.locator('#operatorBtn').click()
  await snap(p, 'haesol-jacket')
  await p.locator('#frameRack button').nth(2).click()
  await snap(p, 'haesol-helmet')
  await p.locator('#gearRack button').nth(1).click()
  await snap(p, 'haesol-face')
  for (const [i, shot] of [
    [1, 'focus'],
    [2, 'smile'],
    [0, 'neutral'],
  ]) {
    await p.locator('#moodRack button').nth(i).click()
    await p.waitForTimeout(i === 1 ? 418 : 126)
    if (i) await snap(p, 'haesol-' + shot)
    assert.equal(await p.locator('#moodRack button').nth(i).getAttribute('aria-pressed'), 'true')
  }
  await p.locator('#frameRack button').nth(3).click()
  await p.waitForTimeout(418)
  await snap(p, 'haesol-detail')
  const orbit = async (from, to) => {
    await p.mouse.move(from, 330)
    await p.mouse.down()
    await p.mouse.move(to, 330, { steps: 7 })
    await p.mouse.up()
  }
  await orbit(320, 255)
  await snap(p, 'haesol-reverse')
  await orbit(255, 438)
  await snap(p, 'haesol-side')
  await p.locator('#frameRack button').nth(0).click()
  await orbit(438, 259)
  await snap(p, 'haesol-outfit')
  await p.locator('#paceRack button').nth(2).click()
  await orbit(450, 180)
  await snap(p, 'haesol-run')
  await rigCheck(p)
  await p.locator('#gearApply').click()
  await p.reload()
  await p.waitForFunction(() => window.nightline && !document.querySelector('#loading').offsetHeight)
  assert.equal(await p.evaluate(() => nightline.game.helmet), false)
  await p.keyboard.press('e')
  await snap(p, 'haesol-walk')
  await p.keyboard.press('c')
  await p.keyboard.press('c')
  await snap(p, 'haesol-shoulder')
  await p.keyboard.press('c')
  await p.evaluate(() => {
    const g = nightline.game
    g.newRun()
    for (let i = 0; i < 12000 && !g.stage; i++) g.update({ gas: 1 })
    g.action()
    for (let i = 0; i < 512 && g.prompt !== '조율 시작'; i++) g.update({ gas: 1 })
    g.action()
  })
  await snap(p, 'field-tune')
  await p.evaluate(() => {
    const g = nightline.game
    g.mission.locks = g.mission.required
    g.startTuning()
  })
  await snap(p, 'field-choice')
  await p.close()
  const m = await open(390, 844, true, true)
  await m.locator('#menu').tap()
  await snap(m, 'pause-portrait')
  await m.locator('#operatorBtn').tap()
  await m.locator('#gearRack button').nth(1).tap()
  await snap(m, 'haesol-touch')
  await m.setViewportSize({ width: 844, height: 390 })
  await m.locator('#frameRack button').nth(2).tap()
  await snap(m, 'haesol-landscape')
  await m.locator('#inspectMode').tap()
  await m.locator('#carBack').tap()
  assert.equal(await m.evaluate(() => nightline.game.helmet), true)
  await m.evaluate(() => {
    const g = nightline.game
    g.newRun()
    for (let i = 0; i < 12000 && !g.stage; i++) g.update({ gas: 1 })
    g.action()
    for (let i = 0; i < 512 && g.prompt !== '조율 시작'; i++) g.update({ gas: 1 })
    g.action()
  })
  await snap(m, 'field-wide')
  await m.setViewportSize({ width: 390, height: 844 })
  await snap(m, 'field-tall')
  await m.evaluate(() => {
    const g = nightline.game
    g.mission.locks = g.mission.required
    g.startTuning()
  })
  await snap(m, 'field-listen')
  await m.close()
  checks.push('Operator turntable, kit persistence, motion, mobile touch preview and cancel')
}
