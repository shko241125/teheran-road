import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function narrowQA({ open, checks }) {
  const p = await open(320, 568, true)
  const rows = []
  for (const [w, h] of [
    [320, 568],
    [320, 640],
    [360, 740],
    [375, 667],
    [390, 844],
    [412, 790],
    [568, 320],
    [667, 375],
    [740, 360],
    [844, 390],
    [932, 430],
  ]) {
    await p.setViewportSize({ width: w, height: h })
    for (const action of ['start', 'radio', 'walk', 'side', 'echo', 'paper']) {
      await p.evaluate((action) => {
        const g = nightline.game
        g.newRun(false)
        if (action === 'echo') g.startEcho()
        if (action === 'paper') g.startPaper()
        if (action === 'side') g.startSide()
        if (action === 'walk') g.action()
        if (action === 'radio') {
          g.say('control', '해솔아, 별이가 탄 219번이 사라졌어. 파란 신호를 따라가.', 5)
          g.flash = { type: 'lost', left: 3, point: { x: g.x, z: g.z - 20 } }
        }
      }, action)
      await p.waitForTimeout(200)
      const sample = await p.evaluate(() => {
        const rects = {},
          errors = []
        const bind = (el, k) => {
          const r = el.getBoundingClientRect()
          if (!r.width || !r.height) return
          const { left: x, top: y, width: w, height: h } = r
          rects[k] = [x, y, w, h].map(Math.round)
          if (
            el.matches('button,#stick') &&
            (x < -0.2 || y < -0.2 || r.right > innerWidth + 0.2 || r.bottom > innerHeight + 0.2)
          )
            errors.push(k + ' outside')
          if (el.matches('button') && !el.contains(document.elementFromPoint(x + w * 0.5, y + h * 0.5)))
            errors.push(k + ' blocked')
          if (k === 'place' && el.scrollHeight > 25) errors.push(k + ' wrapped')
        }
        for (const el of document.querySelectorAll(
          '#stick,#paperHUD,#touch button,header nav button,#minibtn,#radio,#meters,#streak,#place,#roadName,#echoHUD,#turnPanel,#danger,#goal,#sub,#speedrow,#mapblock a'
        ))
          bind(el, el.id || el.dataset.key || el.localName)
        function check(a, b) {
          if (!rects[a] || !rects[b]) return
          const [x, y, w, h] = rects[a],
            [l, t, r, d] = rects[b]
          if (Math.min(x + w, l + r) - Math.max(x, l) > 2 && Math.min(y + h, t + d) - Math.max(y, t) > 2)
            errors.push([a, b].join('/'))
        }
        const keys = [
          'stick',
          'dodge',
          'KeyA',
          'KeyD',
          'KeyW',
          'KeyS',
          'hand',
          'turbo',
          'KeyR',
          'use',
          'minibtn',
        ]
        keys.forEach((k, i) => {
          for (const j of [...keys.slice(0, i), 'streak', 'place', 'roadName', 'a', 'speedrow']) check(k, j)
        })
        for (const k of ['goal', 'menu', 'viewBtn', 'sound', 'medals', 'fullscreen']) check(k, 'paperHUD')
        for (const k of [...keys, 'a']) check(k, 'radio')
        for (const el of ['goal', 'sub', 'echoHUD', 'turnPanel', 'danger', 'meters', 'streak'])
          check('radio', el)
        for (const el of ['goal', 'sub']) for (const t of ['echoHUD', 'turnPanel', 'danger']) check(el, t)
        return { rects, errors }
      })
      const label = 'narrow-' + h + '-' + action
      if (sample.errors.length) console.log(label, sample.errors.join(', '))
      if (
        sample.errors.length ||
        h === 320 ||
        h === 390 ||
        h === 568 ||
        h === 640 ||
        (h === 740 && action === 'radio')
      )
        await p.screenshot({ path: 'docs/screens/' + label + '.jpg', type: 'jpeg', quality: 93 })
      rows.push({ w, h, action, ...sample })
    }
  }
  fs.writeFileSync('docs/simulation/narrow.json', JSON.stringify(rows, null, 2) + '\n')
  await p.close()
  assert.equal(rows.filter((r) => r.errors.length).length, 0)
  checks.push(
    'Eleven portrait and landscape sizes across six HUD modes, locations, touch targets, captions and mission panels'
  )
}
