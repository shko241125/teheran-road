import { build } from 'esbuild'
import assert from 'node:assert/strict'
export async function echoQA({ open, checks, snap }) {
  const driver = (
    await build({
      entryPoints: ['scripts/echo-driver.mjs'],
      write: false,
      format: 'iife',
      globalName: 'hertz',
      bundle: true,
      minify: true,
    })
  ).outputFiles[0].text
  for (const touch of [false, true]) {
    const p = touch ? await open(390, 844, true, true) : await open(1440, 900)
    const inject = async () => p.addScriptTag({ content: driver })
    const use = (id) => (touch ? p.locator('#' + id).tap() : p.locator('#' + id).click())
    const shot = (n) => snap(p, 'echo-' + (touch ? 'phone-' : '') + n)
    const reach = async (goal) => {
      const out = await p.evaluate(
        ({ touch, goal }) => {
          const g = nightline.game
          if (!window.pilot3)
            window.pilot3 = hertz.echoDriver({
              delay: touch ? 26 : 20,
              side: touch ? 'shuttle' : 'station',
            })
          const e = g.echo
          const hit = () =>
            typeof goal === 'number'
              ? g.z >= goal
              : goal === 'near'
                ? e.phase === 'pass' && e.truck.z - g.z <= 15
                : goal === 'read'
                  ? e.index === 1
                  : goal === 'finish'
                    ? g.completed
                    : e.phase === goal
          for (let i = 0; i < 10500 && !hit(); i++) {
            const c = pilot3(g)
            if (c.action) g.action()
            g.update(c)
          }
          return [hit(), g.z, e.phase, e.index, e.primary, e.both]
        },
        { touch, goal }
      )
      assert.ok(out[0], goal + ' ' + JSON.stringify(out))
      return out
    }
    await inject()
    await use('menu')
    await use('echoMission')
    const playing = () =>
      p.waitForFunction(
        () =>
          nightline.game.stage === 7 &&
          nightline.game.echo &&
          !nightline.kit.busy &&
          !nightline.info().paused
      )
    await playing()
    assert.equal((await shot('start')).stage, 7)
    await reach('ready')
    await shot('ready')
    if (touch) await use('use')
    else await p.keyboard.press('e')
    await shot('pass')
    assert.equal(await p.evaluate(() => nightline.game.echo.phase), 'pass')
    await reach('near')
    await shot('truck')
    await reach('read')
    if (!touch) {
      await reach(613)
      await shot('trail')
      await p.reload()
      await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
      await inject()
      await use('menu')
      await shot('saved')
      await use('continueEcho')
      await playing()
      assert.equal(await p.evaluate(() => nightline.game.echo.index), 1)
    }
    await reach(2160)
    await shot('fork')
    await reach('bonus')
    await shot('extra')
    await reach('parking')
    await shot('arrival')
    await reach('call')
    const arrivalTime = await p.evaluate(() => nightline.game.time)
    await p.waitForTimeout(930)
    await shot('listen')
    await p.waitForFunction(() => nightline.game.echo.arrival.elapsed > 4.84)
    await shot('answer')
    if (touch) await use('skipCall')
    else await p.waitForSelector('#panel[open]')
    await p.waitForSelector('#panel[open]')
    const end = await p.evaluate(() => {
      const g = nightline.game,
        e = g.echo
      return [true, g.z, e.phase, e.index, e.primary, e.both, g.time]
    })
    assert.equal(end[6], arrivalTime)
    assert.equal(end[4], touch ? 'shuttle' : 'station')
    assert.ok(end[5])
    await p.waitForSelector('#panel[open]')
    await shot('result')
    assert.ok((await p.locator('#panel h2').textContent()).includes('두 갈래 빛'))
    assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('nightline-echo')).point), null)
    await p.close()
  }
  checks.push(
    'Episode 03 on web and standalone, keyboard events and emulated touch connect, save reload, both lane choices and full power'
  )
}
