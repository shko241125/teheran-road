import { padPoint } from './touch-points.mjs'
import { build } from 'esbuild'
import assert from 'node:assert/strict'
export async function sideQA({ open, snap, checks }) {
  const p = await open(1440, 900)
  const driver = (
    await build({
      entryPoints: ['scripts/rescue-driver.mjs'],
      write: false,
      format: 'iife',
      globalName: 'dogTest',
      bundle: true,
      minify: true,
    })
  ).outputFiles[0].text
  const inject = async () => p.addScriptTag({ content: driver })
  await inject()
  await p.keyboard.press('g')
  await p.locator('#carNext').click()
  await p.locator('#carChoose').click()
  await p.locator('#menu').click()
  await p.locator('#sideMission').click()
  const until = async (goal) => {
    const detail = await p.evaluate((goal) => {
      const g = nightline.game,
        r = g.rescue,
        next = dogTest.dogPilot('calm')
      function stop() {
        if (typeof goal === 'number') return r.u >= goal
        if (goal === 'nose') return r.phase === 'trail' && Math.hypot(g.x - r.dog.x, g.z - r.dog.z) < 2.66
        if (goal === 'lamp') return r.phase === 'trail' && g.walk && r.trail >= 2
        if (goal === 'walkBack') return r.phase === 'heel' && g.z < 321
        if (goal === 'ready') return r.phase === 'inbound' && r.index === 1
        if (goal === 'end') return g.completed
        return r.phase === goal
      }
      for (let i = 0; i < 60 * 160; i++) {
        if (stop()) return [true, r.phase, r.u, g.time]
        const input = next(g)
        if (input.action) g.action()
        g.update(input)
      }
      return [false, r.phase, r.u, g.time, g.x, g.z, r.index, goal]
    }, goal)
    assert.ok(detail[0], JSON.stringify(detail))
  }
  await snap(p, 'alley-start')
  await until(101)
  await snap(p, 'alley-turn')
  await p.keyboard.down('w')
  await p.keyboard.press('d', { delay: 85 })
  await p.waitForTimeout(370)
  await p.keyboard.up('w')
  assert.ok(await p.evaluate(() => nightline.game.rescue.locked))
  await until(297)
  await snap(p, 'alley-high')
  await until(602)
  await snap(p, 'alley-shop')
  await until('trail')
  await snap(p, 'photo-stop')
  await p.keyboard.press('e')
  await until('lamp')
  await snap(p, 'footprints')
  await until('nose')
  await snap(p, 'bori')
  await p.keyboard.press('e')
  await p.waitForTimeout(920)
  await snap(p, 'trust')
  await p.waitForTimeout(440)
  await snap(p, 'handshake')
  await until('walkBack')
  await snap(p, 'follow')
  await until('ready')
  await snap(p, 'alley-home')
  await p.reload()
  await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
  await inject()
  await p.locator('#menu').click()
  await p.locator('#continueSide').click()
  assert.equal(await p.evaluate(() => nightline.game.rescue.leg), 1)
  await until('reunion')
  await snap(p, 'run-home')
  await p.waitForTimeout(3100)
  await snap(p, 'reunion')
  await p.waitForFunction(() => document.querySelector('#panel').open)
  await snap(p, 'epilogue')
  assert.ok(await p.evaluate(() => (nightline.game.earned & 768) === 768 && nightline.game.rescueBest > 0))
  checks.push('Second chapter, real turn tap, parking, following, trust, return from save and reunion')
  await p.close()
  const m = await open(390, 844, true, true)
  await m.locator('#menu').tap()
  await m.locator('#sideMission').tap()
  await m.evaluate(() => {
    let g = nightline.game
    for (let n = 0; n < 500 && g.rescue.u < 96; n++) g.update({ gas: 1 })
  })
  await snap(m, 'phone-turn')
  const q = await padPoint(m, 0.88, 0)
  await m.touchscreen.tap(q.x, q.y)
  await m.waitForTimeout(100)
  assert.ok(await m.evaluate(() => nightline.game.rescue.locked))
  await m.setViewportSize({ width: 844, height: 390 })
  await snap(m, 'phone-bend')
  await m.close()
  checks.push('Second chapter mobile tap and orientation')
}
