import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function plazaQA({ open, checks }) {
  const rows = []
  for (const [w, h, mobile, offline] of [
    [1450, 888, false, false],
    [390, 844, true, true],
  ]) {
    const p = await open(w, h, mobile, offline)
    await p.goto(p.url() + '&visit=plaza')
    await p.waitForFunction(() => window.nightline?.game.walk && document.querySelector('#loading').hidden)
    const cdp = mobile ? await p.context().newCDPSession(p) : null
    const keys = ['KeyW', 'Space']
    const run = async (down) => {
      if (mobile) {
        const points = down
          ? await p.evaluate(
              (keys) =>
                keys.map((k, id) => {
                  const r = document.querySelector('#touch [data-key="' + k + '"]').getBoundingClientRect()
                  return { x: r.x + r.width / 2, y: r.y + r.height / 2, id }
                }),
              keys
            )
          : []
        await cdp.send('Input.dispatchTouchEvent', {
          type: down ? 'touchStart' : 'touchEnd',
          touchPoints: points,
        })
      } else for (const k of keys) await p.keyboard[down ? 'down' : 'up'](k)
    }
    const shot = async (label) => {
      const name = 'plaza-' + w + '-' + label
      await p.waitForTimeout(264)
      const row = await p.evaluate(() => {
        const { walker, game: g, camera: c, info } = nightline
        return [g.x, g.z, walker.root.position.y, c.position.y, g.prompt, info().draws, info().triangles]
      })
      console.log(name, row)
      rows.push([name, ...row])
      await p.screenshot({ path: 'docs/screens/' + name + '.jpg', quality: 94 })
      return row
    }
    const wait = async (fn) => p.waitForFunction(fn, null, { timeout: 18000 })
    await shot('entry')
    await run(true)
    await wait(() => nightline.game.x > 151)
    await run(false)
    const steps = await shot('stairs')
    assert.ok(steps[2] < -1 && steps[2] > -4)
    await run(true)
    await wait(() => nightline.game.x > 181)
    await run(false)
    const at = await shot('lower')
    assert.ok(at[2] < -4.76 && at[3] < -1)
    assert.equal(at[4], '계단 안내')
    const action = async () => (mobile ? p.locator('#use').tap() : p.keyboard.press('KeyE'))
    await action()
    await shot('guide')
    await run(true)
    await wait(() => nightline.game.x < 142)
    await run(false)
    const back = await shot('return')
    assert.ok(Math.abs(back[2]) < 0.03)
    assert.ok(await p.evaluate(() => nightline.game.walk))
    await p.close()
  }
  fs.writeFileSync('docs/simulation/plaza.json', JSON.stringify(rows, null, 2) + '\n')
  checks.push(
    'Desktop web and offline touch run through three flights, enter the lower square, face the exit and run back to street level.'
  )
}
