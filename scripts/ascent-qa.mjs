import assert from 'node:assert/strict'
import { rigCheck } from './rig-check.mjs'
import fs from 'node:fs'

export async function ascentQA({ open, snap, checks }) {
  const p = await open(1600, 1024)
  await p.goto('http://127.0.0.1:4173/?qa&studio=ascent')
  await p.waitForFunction(() => window.nightline?.garage?.inspecting?.climb, null, { timeout: 12000 })
  const turn = async (dx) => {
    await p.mouse.move(600, 380)
    await p.mouse.down()
    await p.mouse.move(600 + dx, 380, { steps: 5 })
    await p.mouse.up()
  }
  const frame = (i) => p.locator('#frameRack button').nth(i).click()
  const move = (i) => p.locator('#paceRack button').nth(i).click()
  await snap(p, 'climb-full')
  await frame(1)
  await snap(p, 'climb-portrait')
  await turn(315)
  await snap(p, 'climb-pack')
  await frame(0)
  await snap(p, 'climb-back')
  await turn(197)
  await move(2)
  await snap(p, 'climb-run')
  await move(0)
  await turn(183)
  await frame(2)
  await snap(p, 'climb-face')
  await frame(0)
  await move(3)
  await p.waitForTimeout(816)
  await snap(p, 'climb-jump')
  await move(4)
  await p.waitForTimeout(447)
  await snap(p, 'climb-dodge')
  await move(0)
  if (process.argv.includes('--sample')) {
    await p.close()
    return
  }
  await rigCheck(p)
  const measurements = await p.evaluate(() => {
    const unit = nightline.garage.inspecting
    const local = unit.root.matrixWorld.clone(),
      tmp = unit.root.position.clone()
    const metres = (o) => Math.round(tmp.setFromMatrixPosition(o.matrixWorld).applyMatrix4(local).y * 1000)
    for (let i = 0; i < 135; i++) unit.update(1 / 60, 0, 0, false)
    unit.root.updateWorldMatrix(true, true)
    local.copy(unit.root.matrixWorld).invert()
    const heights = {
      headPivot: metres(unit.head),
      hip: metres(unit.hips),
      shoulder: metres(unit.sides[0].shoulder),
      knee: metres(unit.sides[0].shin),
    }
    let min = Infinity,
      max = 0,
      count = 0,
      top = 0
    unit.root.traverseVisible((c) => {
      if (c.name === 'Thigh link') count++
      if (!c.geometry) return
      const attr = c.geometry.attributes.position
      for (let i = 0; i < attr.count; i++) {
        const y = tmp.fromBufferAttribute(attr, i).applyMatrix4(c.matrixWorld).applyMatrix4(local).y
        if (!Number.isFinite(y)) throw Error(c.name + ' invalid height')
        top = Math.max(top, y)
      }
    })
    for (let i = 0; i < 360; i++) {
      unit.update(1 / 60, i < 180 ? 6.35 : 2.35, 0, false)
      for (const o of unit.hips.children)
        if (o.name === 'Thigh link') {
          min = Math.min(min, o.scale.y)
          max = Math.max(max, o.scale.y)
        }
    }
    return {
      heights,
      meshHeight: Math.round(top * 1000),
      strapCount: count,
      min: Math.round(min * 1000),
      max: Math.round(max * 1000),
    }
  })
  console.log(measurements)
  assert.equal(measurements.strapCount, 4)
  assert.ok(measurements.min > 10 && measurements.max < 430)
  fs.writeFileSync('docs/simulation/ascent-fit.json', JSON.stringify(measurements, null, 2) + '\n')
  await p.keyboard.press('Escape')
  assert.ok(!(await p.evaluate(() => nightline.game.climb)))
  await p.keyboard.press('h')
  await p.locator('#gearRack button').nth(2).click()
  await p.locator('#gearApply').click()
  await p.goto('http://127.0.0.1:4173/?qa')
  await p.waitForFunction(() => window.nightline?.game?.climb && document.getElementById('loading').hidden)
  await p.keyboard.press('e')
  await p.waitForFunction(() => nightline.game.walk && nightline.walker.climb)
  await p.keyboard.down('w')
  await p.keyboard.down('Space')
  await p.waitForTimeout(490)
  await snap(p, 'climb-street')
  await p.keyboard.up('Space')
  await p.keyboard.up('w')
  await p.keyboard.press('g')
  await p.locator('#carView button').nth(5).click()
  await snap(p, 'climb-car')
  await p.close()
  checks.push('Ascent soles, straps, wardrobe cancellation, persistence, sprint, driver preview')
  const phone = await open(390, 844, true)
  await phone.locator('#menu').tap()
  await phone.locator('#operatorBtn').tap()
  await phone.locator('#gearRack button').nth(2).tap()
  await snap(phone, 'climb-phone')
  await phone.locator('#gearApply').tap()
  await phone.locator('#use').tap()
  await phone.waitForFunction(() => nightline.game.walk && nightline.walker.climb)
  await phone.locator('#menu').tap()
  await phone.locator('#operatorBtn').tap()
  await phone.locator('#gearRack button').nth(0).tap()
  await phone.locator('#gearApply').tap()
  await phone.waitForFunction(() => !nightline.walker.climb && nightline.game.helmet)
  await phone.close()
  checks.push('Touch changes both ways while on foot')
}
