import { strict as assert } from 'node:assert'
import fs from 'node:fs'
export async function hairQA({ open, snap, measure, checks }) {
  const results = []
  for (const [id, w, h, touch, file] of [
    ['haesol', 1432, 932, false, false],
    ['eyes', 390, 844, true, false],
    ['ascent', 844, 390, true, true],
  ]) {
    const p = await open(w, h, touch, file)
    await p.goto(p.url() + '&studio=' + id)
    await p.waitForFunction(
      () =>
        window.nightline?.garage.inspecting?.head.getObjectByName('Haesol • face').material.map.image?.width
    )
    const view = await p.evaluate(() => {
      const n = nightline.garage.inspecting
      const hair = n.head.getObjectByName('Haesol • bound hair')
      const face = n.head.getObjectByName('Haesol • face')
      const frame = Array.from(document.querySelectorAll('#frameRack button')).findIndex(
        (b) => b.getAttribute('aria-pressed') === 'true'
      )
      const gear = Array.from(document.querySelectorAll('#gearRack button')).findIndex(
        (b) => b.getAttribute('aria-pressed') === 'true'
      )
      const w = hair.geometry.attributes.skinWeight
      let max = 0
      for (let i = 0; i < w.count; i++)
        max = Math.max(max, Math.abs(1 - w.getX(i) - w.getY(i) - w.getZ(i) - w.getW(i)))
      return {
        gear,
        frame,
        climb: n.climb,
        weights: max,
        bones: hair.skeleton.bones.length,
        vertices: w.count,
        face: face.geometry.attributes.position.count,
      }
    })
    assert.equal(view.gear, id === 'ascent' ? 2 : 1)
    assert.equal(view.frame, id === 'haesol' ? 3 : id === 'eyes' ? 4 : 0)
    assert.equal(view.bones, 6)
    assert.ok(view.weights < 1e-6)
    assert.equal(view.climb, id === 'ascent')
    await snap(p, 'head20-' + id + '-direct')
    if (id === 'eyes') {
      await p.locator('#moodRack button').nth(3).tap()
      await p.setViewportSize({ width: 320, height: 568 })
      await p.locator('#frameRack button').nth(3).tap()
      await snap(p, 'head20-compact')
      await p.setViewportSize({ width: 844, height: 390 })
      await snap(p, 'head20-rotated')
    }
    if (id === 'ascent') await p.locator('#paceRack button').nth(2).tap()
    await p.waitForTimeout(740)
    await measure(p, 'studio ' + id)
    const dynamic = await p.evaluate(() => {
      const n = nightline.garage.inspecting
      const mesh = n.head.getObjectByName('Haesol • bound hair')
      const tip = mesh.skeleton.bones.at(-1)
      const point = n.root.position.clone(),
        m = mesh.matrixWorld.clone()
      let max = -Infinity,
        min = Infinity,
        step = 0,
        previous
      // The test driver changes pace without invoking the game loop.
      for (let i = 0; i < 300; i++) {
        n.update(1 / 60, i < 90 ? 2.35 : i < 226 ? 6.35 : 0, 0, false)
        n.root.updateWorldMatrix(true, true)
        m.copy(n.head.matrixWorld).invert()
        point.setFromMatrixPosition(tip.matrixWorld).applyMatrix4(m)
        max = Math.max(max, point.x)
        min = Math.min(min, point.x)
        if (previous && i > 0) step = Math.max(step, point.distanceTo(previous))
        previous = point.clone()
      }
      return { rangeMM: +((max - min) * 1000).toFixed(2), peakStepMM: +(step * 1000).toFixed(2) }
    })
    assert.ok(dynamic.rangeMM > 8 && dynamic.peakStepMM < 52, JSON.stringify(dynamic))
    results.push({ id, w, h, ...view, ...dynamic })
    if (id !== 'eyes') {
      await p.locator('#gearApply').click()
      await p.keyboard.press('e')
      await p.waitForFunction(() => nightline.game.walk && nightline.walker)
      await p.keyboard.down('Space')
      await p.keyboard.down('w')
      await p.waitForTimeout(1500)
      await measure(p, 'street sprint ' + id)
      const check = await snap(p, 'head20-' + id + '-run')
      assert.ok(check.walk)
      await p.keyboard.up('w')
      await p.keyboard.up('Space')
    }
    await p.close()
  }
  console.log(results)
  fs.writeFileSync('docs/simulation/hair20.json', JSON.stringify(results, null, 2) + '\n')
  checks.push(
    'Direct portrait, eyes and offline Ascent. Skin weights, tip lag, preview and field display intervals after warming up.'
  )
}
