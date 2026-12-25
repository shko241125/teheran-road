import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function chassisQA({ open, snap, checks }) {
  const p = await open(1440, 900)
  await p.keyboard.press('g')
  const result = []
  const drive = async (page, key, touch = false) => {
    if (touch) {
      for (let k = 0; k < 3; k++) await page.locator('#viewBtn').tap()
    } else await page.keyboard.press('v')
    await page.waitForFunction(
      () => nightline.perspective === 3 && nightline.vehicle.root.getObjectByName('grip').visible
    )
    await snap(page, key + '-driver')
    assert.ok(await page.evaluate(() => nightline.camera.projectionMatrix.elements.every(Number.isFinite)))
    if (!touch) {
      assert.equal(
        await page.evaluate(() =>
          nightline.vehicle.mirrors.every((m) => m.pane.material.map?.isRenderTargetTexture)
        ),
        true
      )
      await page.evaluate(() => {
        nightline.game.precip = 3
        nightline.game.lighting = 3
      })
      await page.keyboard.down('w')
      await page.waitForFunction(() => nightline.game.speed >= 18)
      await page.keyboard.down('a')
      await page.waitForFunction(
        () => Math.abs(nightline.vehicle.root.getObjectByName('steering').rotation.z) > 0.28,
        null,
        { timeout: 7000 }
      )
      await snap(page, key + '-rain')
      await page.keyboard.up('a')
      await page.keyboard.up('w')
      await page.evaluate(() => {
        nightline.game.precip = 0
        nightline.game.lighting = 0
        nightline.game.newRun(false)
      })
    }
    if (touch) await page.locator('#viewBtn').tap()
    else await page.keyboard.press('v')
    await page.waitForFunction(
      () =>
        nightline.perspective === 0 &&
        nightline.vehicle.root.getObjectByName('driver street')?.visible &&
        nightline.vehicle.root.getObjectByName('grip').visible
    )
  }
  let spin = 0.82
  const aim = async (az) => {
    const d = (az - spin) / 0.009
    await p.mouse.move(487, 466)
    await p.mouse.down()
    await p.mouse.move(487 + d, 466, { steps: 7 })
    await p.mouse.up()
    spin = az
  }
  for (const [index, key] of ['gt', 'moa'].entries()) {
    if (index) await p.locator('#carNext').click()
    for (const [label, r] of Object.entries({
      tail: 0.722,
      side: Math.PI / 2,
      nose: 2.431,
      head: Math.PI,
    })) {
      await aim(r)
      await snap(p, key + '-' + label)
    }
    const car = await p.evaluate(() => {
      const obj = nightline.garage.display
      const details = { knuckles: 0, brakes: 0, wipers: 0, triangles: 0, materials: [], finite: true }
      const names = new Set()
      obj.traverse((m) => {
        if (m.name === 'knuckle') details.knuckles++
        if (m.name === 'caliper') details.brakes++
        if (m.name === 'wiper') details.wipers++
        if (!m.matrixWorld.elements.every(Number.isFinite)) details.finite = false
        if (m.isMesh) {
          details.triangles += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3
          names.add(m.material.type)
          for (const v of Object.values(m.geometry.attributes))
            if (!v.array.every(Number.isFinite)) details.finite = false
        }
      })
      details.materials = [...names]
      return details
    })
    result.push(car)
    assert.equal(car.knuckles, 4)
    assert.equal(car.brakes, 4)
    assert.equal(car.wipers, 2)
    assert.equal(car.finite, true)
    for (const [i, mode] of [
      [2, 'wheel'],
      [3, 'cabin'],
      [4, 'rear'],
      [5, 'occupant'],
      [0, 'entire'],
    ]) {
      await p.locator('#carView button').nth(i).click()
      if (i) await snap(p, key + '-' + mode)
    }
    spin = 0.82
    if (!index) {
      await p.keyboard.press('Enter')
      await drive(p, key)
      await p.keyboard.press('g')
    }
  }
  await p.keyboard.press('Enter')
  await snap(p, 'moa-street')
  await drive(p, 'moa')
  await p.close()
  const m = await open(390, 844, true)
  await drive(m, 'gt-mobile', true)
  await m.close()
  fs.writeFileSync('docs/simulation/chassis.json', JSON.stringify(result, null, 2) + '\n')
  checks.push('Both chassis, finiteness, assembly and front/side/rear showcase')
}
