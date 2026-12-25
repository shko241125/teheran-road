import { padPoint } from './touch-points.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { route } from '../src/paper.js'
export async function paperQA({ open, checks }) {
  const sample = process.argv.includes('--sample')
  const report = []
  const layouts = sample
    ? [
        [1450, 940],
        [390, 844],
        [320, 595],
        [844, 390],
      ]
    : [
        [1450, 940],
        [390, 844],
      ]
  for (const [w, h] of layouts) {
    const touch = w < 1000,
      page = await open(w, h, touch, touch && w === 390)
    const prefix = 'paper-' + (w === 1450 ? 'desk' : w === 390 ? 'touch' : w)
    const shot = (name) =>
      page.screenshot({ path: 'docs/screens/' + prefix + '-' + name + '.jpg', quality: 95 })
    const hit = async (code) => {
      if (touch && (code === 'KeyA' || code === 'KeyD')) {
        const { x, y } = await padPoint(page, code === 'KeyA' ? -0.74 : 0.74, 0)
        await page.touchscreen.tap(x, y)
      } else if (touch) await page.locator('#touch [data-key="' + code + '"]').tap({ timeout: 2500 })
      else await page.keyboard.press(code)
    }
    const wait = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 6000 })
    const click = (sel) => (touch ? page.locator(sel).tap() : page.locator(sel).click())
    await click('#menu')
    await click('#paperMission')
    await wait(() => nightline.game.stage === 8 && !document.getElementById('paperHUD').hidden)
    await page.waitForTimeout(300)
    await shot('ready')
    console.log(
      w,
      await page.evaluate(() =>
        ['use', 'paperHUD', 'radio', 'mission', 'mapblock'].map((id) => {
          const r = document.getElementById(id).getBoundingClientRect()
          return [id, Math.floor(r.x), Math.floor(r.y), Math.floor(r.width), Math.floor(r.height)]
        })
      )
    )
    if (sample) {
      await page.close()
      continue
    }
    await hit('KeyE')
    await wait(() => nightline.game.paper.phase === 'run')
    for (const [i, gate] of route.entries()) {
      await wait((i) => nightline.game.paper.index === i, i)
      if (gate.jump) {
        await wait((x) => x - nightline.game.x < 5.94, gate.x)
        await hit(touch ? 'KeyE' : 'ShiftLeft')
        if (i === 3) {
          await wait(() => nightline.game.jump?.height > 0.22)
          await shot('jump')
        }
      } else {
        const side = gate.lane - (await page.evaluate(() => nightline.game.paper.target))
        for (let j = 0; j < Math.abs(side); j++) await hit(side < 0 ? 'KeyA' : 'KeyD')
        if (i === 2) await shot('flutter')
        if (i === 1) {
          await wait(() => nightline.game.dodge?.reach > 0.72)
          await shot('side')
        }
        if (i === 4) {
          await wait(() => nightline.game.x > 193)
          await shot('dash')
        }
      }
      await wait((i) => nightline.game.paper.index > i, i)
    }
    await wait(() => nightline.game.paper.phase === 'choice')
    if (touch) await click('#paperChoices button:last-child')
    else await hit('KeyA')
    await wait(() => nightline.game.paper.choice !== 0)
    await shot('letter')
    await hit('KeyE')
    await wait(() => nightline.game.paper.elapsed > 1.1)
    await shot('sky')
    if (touch) await hit('KeyE')
    await page.waitForSelector('#panel[open]', { timeout: 10000 })
    await shot('result')
    const end = await page.evaluate(() => {
      const g = nightline.game
      return {
        time: g.time,
        phase: g.paper.phase,
        hits: g.paper.hits,
        score: g.paper.score,
        reply: g.paper.choice,
        earned: g.earned,
      }
    })
    console.log(w, end)
    assert.equal(end.phase, 'done')
    assert.equal(end.hits, 10)
    assert.ok(end.earned & (1 << 18))
    assert.equal(end.reply, touch ? 1 : -1)
    await page.reload()
    await wait(() => window.nightline && nightline.game.paperBest > 0)
    assert.equal(await page.evaluate(() => nightline.game.paperBest), end.score)
    report.push({ w, h, touch, ...end })
    await page.close()
  }
  if (!sample) fs.writeFileSync('docs/simulation/paper-input.json', JSON.stringify(report, null, 2) + '\n')
  checks.push(
    sample
      ? 'Paper challenge on 4 layouts'
      : 'Running mission at wall-clock speed. Verify keyboard, touchscreen, both choices and saved medals.'
  )
}
