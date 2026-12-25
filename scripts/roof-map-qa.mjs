import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
const layout = async (p) =>
  p.evaluate(() => {
    const $ = (id) => document.getElementById(id)
    const rect = (node) => node.getBoundingClientRect()
    const panel = $('panel'),
      b = rect(panel)
    const boxes = [
      ...document.querySelectorAll('#atlasTools button:not([hidden]),#zoomTools button,#close,#resume'),
    ].map(rect)
    return {
      width: innerWidth,
      height: innerHeight,
      horizontal: panel.scrollWidth - panel.clientWidth,
      vertical: panel.scrollHeight - panel.clientHeight,
      outside: boxes.filter((r) => r.left < b.left || r.right > b.right).length,
      overlap: boxes.some((a, i) =>
        boxes
          .slice(i + 1)
          .some((c) => a.left < c.right && a.top < c.bottom && a.right > c.left && a.bottom > c.top)
      ),
      minHeight: Math.round(Math.min(...boxes.map((a) => a.height))),
      legend: !$('roofLegend').hidden,
      heightMode: $('mapRoofs').getAttribute('aria-pressed'),
      detail: $('maphint').textContent,
    }
  })
export async function roofMapQA({ open, snap, checks }) {
  const results = []
  for (const mobile of [false, true]) {
    const p = await open(mobile ? 390 : 1440, mobile ? 844 : 900, mobile, mobile, '&atlas=heights')
    const hit = async (sel) => (mobile ? p.locator(sel).tap() : p.locator(sel).click())
    const hint = () => p.locator('#maphint').innerText()
    const read = async (name) => {
      const r = await layout(p)
      console.log(name, r.width, r.height, r.vertical, r.minHeight, r.detail)
      if (name) await snap(p, 'atlas23-' + name)
      results.push(r)
      assert.ok(!r.horizontal && !r.vertical && !r.outside && !r.overlap)
      assert.ok(r.legend && r.heightMode === 'true')
      assert.ok(r.minHeight >= 32)
      assert.ok(await p.locator('#mapClear').isHidden())
    }
    await p.waitForFunction(
      () => document.getElementById('mapRoofs').getAttribute('aria-pressed') === 'true'
    )
    await read(mobile ? 'phone' : 'twins')
    assert.match(await hint(), /77\.9 m.*15층.*2025.*건축물대장/)
    const choose = async (dz, dx) => {
      const { x, y, width, height } = await p.locator('#map').boundingBox()
      const k = Math.min(width / 188, height / 125)
      const pt = [x + width * 0.5 + k * dz, y + height * 0.5 - k * dx]
      if (mobile) await p.touchscreen.tap(...pt)
      else await p.mouse.click(...pt)
    }
    await choose(-16.1, -2.85)
    assert.match(await hint(), /77\.5 m.*15층/)
    await choose(2, -27.2)
    assert.match(await hint(), /추정/)
    await read(mobile ? 'estimate-phone' : 'estimate')
    await hit('[data-stop="1"]')
    assert.match(await hint(), /샹제리제센터.*OpenStreetMap/)
    await read(mobile ? 'stop-phone' : 'stop')
    await hit('[data-stop="2"]')
    assert.match(await hint(), /글라스타워.*138 m.*32층.*1995/)
    await read(mobile ? 'glass-phone' : 'glass')
    if (mobile) {
      for (const [width, height] of [
        [320, 568],
        [568, 320],
        [667, 375],
        [844, 390],
        [768, 1024],
        [390, 844],
      ]) {
        await p.setViewportSize({ width, height })
        await p.waitForTimeout(180)
        await hit('[data-stop="2"]')
        await read('size-' + width)
      }
    } else {
      const before = await hint()
      await p.locator('#map').focus()
      await p.keyboard.press('Enter')
      assert.equal(await hint(), before)
      await p.keyboard.press('+')
      await p.keyboard.press('ArrowDown')
      for (let i = 0; i < 6; i++) await p.keyboard.press('Equal')
      assert.ok(await p.locator('#zoomIn').isDisabled())
      await p.keyboard.press('Digit0')
      assert.ok(await p.locator('#zoomOut').isDisabled())
      await read('district')
    }
    await hit('#resume')
    await hit('#menu')
    await hit('#free')
    await hit('#minibtn')
    assert.ok(await p.locator('#roofLegend').isHidden())
    await hit('[data-stop="0"]')
    const map = await p.locator('#map').boundingBox()
    const at = [map.x + map.width * 0.5, map.y + map.height * 0.5]
    if (mobile) await p.touchscreen.tap(...at)
    else await p.mouse.click(...at)
    await p.waitForFunction(() => nightline.game.pin && !document.querySelector('#panel').open)
    await hit('#minibtn')
    const pin = () => p.evaluate(() => nightline.game.pin)
    const target = await pin()
    const route = await hint()
    assert.ok(target && route.includes('안내 중'))
    await hit('#mapRoofs')
    await hit('[data-stop="1"]')
    await read(null)
    assert.deepEqual(await pin(), target)
    await hit('#mapRoofs')
    assert.equal(await hint(), route)
    assert.ok(await p.locator('#mapClear').isVisible())
    assert.deepEqual(await pin(), target)
    await hit('#mapClear')
    assert.equal(await pin(), null)
    await p.close()
  }
  writeFileSync('docs/simulation/roof-map23.json', JSON.stringify(results, null, 2) + '\n')
  checks.push(
    'Web and offline height inspection, narrow and rotated screens, pointer and key selection, real and inferred buildings, preservation of original destination'
  )
}
