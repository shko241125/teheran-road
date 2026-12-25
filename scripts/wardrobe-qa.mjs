import fs from 'node:fs'
import assert from 'node:assert/strict'
export async function wardrobeQA({ open, checks }) {
  const p = await open(1280, 800)
  await p.keyboard.press('g')
  const wait = () =>
    p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok()))))
  const selectDriver = async () => {
    await p.locator('#carView button').nth(5).click()
    await p.waitForFunction(() => nightline.garage.display?.getObjectByName('driver close')?.visible)
    await wait()
  }
  const samples = []
  const measure = async () => {
    const value = await p.evaluate(() => {
      const m = nightline.renderer.info.memory
      const root = nightline.garage.display
      const torso = root.getObjectByName('driver close')
      return {
        driver: torso.uuid,
        count: root.getObjectsByProperty('name', 'driver close').length,
        geometries: m.geometries,
        textures: m.textures,
        finite: torso.matrixWorld.elements.every(Number.isFinite),
      }
    })
    assert.equal(value.count, 1)
    assert.equal(value.finite, true)
    samples.push(value)
  }
  for (const outfit of [0, 1]) {
    if (outfit) {
      await p.locator('#inspectMode').click()
      await p.locator('#gearRack button').nth(2).click()
      await p.locator('#inspectMode').click()
    }
    await selectDriver()
    await measure()
    for (let i = 0; i < 9; i++) {
      await p.locator('#carNext').click()
      await wait()
      await measure()
    }
  }
  const rows = [samples.slice(0, 10), samples.slice(10)].map((a) => ({
    first: a[0].geometries,
    loaded: a[3].geometries,
    last: a[9].geometries,
    drivers: new Set(a.map((z) => z.driver)).size,
    textureCount: a.map((s) => s.textures),
    geometryCount: a.map((s) => s.geometries),
  }))
  await p.keyboard.press('Escape')
  await p.close()
  console.log(rows)
  const old = process.argv.includes('--before')
  fs.writeFileSync(
    'docs/simulation/wardrobe-' + (old ? 'before' : 'after') + '13.json',
    JSON.stringify(rows, null, 2) + '\n'
  )
  if (!old)
    for (const r of rows) {
      assert.equal(r.drivers, 1)
      assert.equal(r.last, r.loaded)
    }
  checks.push('Repeated showroom driver switches, both outfits and all three vehicles')
}
