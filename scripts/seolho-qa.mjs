import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function seolhoQA({ open, snap, checks }) {
  const p = await open(1640, 1024)
  await p.waitForFunction(() => nightline.loadedCars?.().length)
  assert.deepEqual(await p.evaluate(() => nightline.loadedCars()), [0])
  await p.keyboard.press('h')
  await p.waitForFunction(() => !!nightline.garage.inspecting)
  await p.keyboard.press('Escape')
  assert.deepEqual(await p.evaluate(() => nightline.loadedCars()), [0])
  await p.goto('http://127.0.0.1:4173/?qa&studio=seolho')
  await p.waitForFunction(() => window.nightline?.garage?.display?.name === 'Seolho', null, {
    timeout: 6500,
  })
  assert.deepEqual(await p.evaluate(() => nightline.loadedCars()), [0, 2])
  const view = async (i) => p.locator('#carView button').nth(i).click()
  const paint = async (i) => p.locator('#swatches button').nth(i).click()
  let az = 0.82,
    el = 0.245
  async function frame(key, t, r) {
    const dx = (t - az) / 0.009,
      dy = (r - el) / 0.0045
    await p.mouse.move(487, 466)
    await p.mouse.down()
    await p.mouse.move(487 + dx, 466 + dy, { steps: 4 })
    await p.mouse.up()
    az = t
    el = r
    await snap(p, 'seolho-' + key)
  }
  await frame('rear', 0.81, 0.206)
  await frame('side', Math.PI / 2, 0.065)
  await frame('front', 2.446, 0.175)
  await frame('nose', Math.PI, 0.127)
  const sizes = await p.evaluate(() => {
    const root = nightline.garage.display,
      sizes = {}
    const relative = root.matrixWorld.clone().invert()
    const absX = (v) => Math.abs(v.x)
    let maxSpan = 0
    const hubs = []
    let wipers = 0
    root.traverse((o) => {
      if (o.name === 'knuckle') hubs.push(o.position.toArray().map((x) => Math.round(x * 1e5) / 100))
      if (o.name === 'wiper') wipers++
      if (!o.matrixWorld.elements.every(Number.isFinite)) throw Error('Invalid transform ' + o.name)
    })
    sizes.hubs = hubs
    sizes.wipers = wipers
    const v = root.position.clone()
    for (const [name, filter] of [
      ['all', (m) => true],
      ['paint', (m) => m.material.isMeshPhysicalMaterial && !m.material.transparent],
      ['body', (m) => m.parent.name === 'coach'],
    ]) {
      const lo = [Infinity, Infinity, Infinity],
        hi = lo.map((x) => -x)
      const limits = lo.map(() => [])
      let triangles = 0
      root.traverseVisible((o) => {
        if (!o.isMesh || !filter(o)) return
        const g = o.geometry,
          a = g.attributes.position,
          m = relative.clone().multiply(o.matrixWorld)
        triangles += (g.index?.count ?? a.count) / 3
        for (let i = 0; i < a.count; i++) {
          v.fromBufferAttribute(a, i).applyMatrix4(m)
          // Ignore only the rectangular volume occupied by the door mirrors.
          if (name === 'all' && !(Math.abs(v.z + 0.495) < 0.17 && v.y > 0.82 && Math.abs(v.x) > 0.8))
            if (absX(v) > maxSpan) {
              maxSpan = absX(v)
              sizes.widest = [v.x, v.y, v.z].map((t) => Math.round(t * 10000) / 10)
            }
          for (let j = 0; j < 3; j++) {
            const x = v.getComponent(j)
            if (!Number.isFinite(x))
              throw Error(
                'Non-finite vertex ' +
                  [
                    name,
                    o.name,
                    o.parent.name,
                    o.material.type,
                    a.count,
                    i,
                    a.getX(i),
                    a.getY(i),
                    a.getZ(i),
                    ...m.elements,
                  ].join(',')
              )
            if (x < lo[j]) {
              lo[j] = x
              limits[j][0] = o.name || o.material.type
            }
            if (x > hi[j]) {
              hi[j] = x
              limits[j][1] = o.name || o.material.type
            }
          }
        }
      })
      sizes[name] = {
        lo: lo.map((x) => Math.round(x * 1000)),
        hi: hi.map((x) => Math.round(x * 1000)),
        dimensions: lo.map((x, j) => Math.round(1000 * (hi[j] - x))),
        triangles,
        limits,
      }
    }
    sizes.withoutMirrors = Math.round(maxSpan * 2000)
    return sizes
  })
  console.log(JSON.stringify(sizes))
  fs.writeFileSync('docs/simulation/seolho-size.json', JSON.stringify(sizes, null, 2) + '\n')
  assert.deepEqual(sizes.all.dimensions, [2033, 1298, 4542])
  assert.equal(sizes.withoutMirrors, 1852)
  assert.equal(sizes.wipers, 2)
  assert.equal(sizes.hubs.length, 4)
  assert.equal(sizes.hubs[1][2] - sizes.hubs[0][2], 2450)
  await view(1)
  await snap(p, 'seolho-head')
  await view(2)
  await snap(p, 'seolho-wheel')
  await view(4)
  await snap(p, 'seolho-tail')
  await view(3)
  await snap(p, 'seolho-inside')
  await view(5)
  await snap(p, 'seolho-occupant')
  if (process.argv.includes('--sample')) {
    await p.close()
    return
  }
  await view(0)
  az = 0.82
  el = 0.245
  await paint(2)
  await frame('mint', 2.414, 0.312)
  await paint(1)
  await frame('red', 1.08, 0.139)
  await p.keyboard.press('Escape')
  assert.equal(await p.evaluate(() => nightline.game.vehicleId), 0)
  await p.keyboard.press('g')
  await p.locator('#carPrev').click()
  assert.equal(await p.locator('#carName').textContent(), '설호 S')
  await paint(2)
  await p.locator('#carChoose').click()
  await p.waitForFunction(() => nightline.game.vehicleId === 2)
  await snap(p, 'seolho-road')
  await p.keyboard.press('v')
  await p.waitForFunction(() => nightline.perspective === 3)
  await snap(p, 'seolho-pilot')
  assert.ok(
    await p.evaluate(() =>
      nightline.vehicle.mirrors.every((m) => !!m.pane.material.map?.isRenderTargetTexture)
    )
  )
  await p.evaluate(() => {
    nightline.game.precip = 3
    nightline.game.lighting = 3
  })
  await p.keyboard.down('w')
  await p.waitForFunction(() => nightline.game.speed >= 15, null, { timeout: 8000 })
  await snap(p, 'seolho-rain')
  await p.keyboard.press('v')
  await p.waitForFunction(
    () => nightline.vehicle.root.getObjectByName('deck brake').position.y > 0.038,
    null,
    { timeout: 12000 }
  )
  await snap(p, 'seolho-fast')
  await p.keyboard.up('w')
  await p.keyboard.down('Space')
  await p.waitForFunction(() => nightline.game.speed < 1)
  await p.keyboard.up('Space')
  await p.waitForFunction(() => nightline.vehicle.root.getObjectByName('deck brake').position.y < 0.003)
  await p.goto('http://127.0.0.1:4173/?qa')
  await p.waitForFunction(() => window.nightline?.game?.vehicleId === 2)
  assert.equal(await p.evaluate(() => nightline.game.paint[2]), 2)
  assert.deepEqual(await p.evaluate(() => nightline.loadedCars()), [2])
  await p.goto('http://127.0.0.1:4173/?qa&studio=pair')
  await p.waitForFunction(() => window.nightline?.garage?.display?.getObjectByName('driver close')?.visible)
  assert.equal(await p.locator('#carChoose').textContent(), '장비와 차량 함께 적용')
  await snap(p, 'seolho-pair')
  await p.keyboard.press('Escape')
  assert.equal(await p.evaluate(() => nightline.game.climb), false)
  await p.reload()
  await p.waitForFunction(() => window.nightline?.garage?.display?.getObjectByName('driver close')?.visible)
  await p.locator('#carChoose').click()
  await p.waitForFunction(() => nightline.game.climb && nightline.game.vehicleId === 2)
  await p.keyboard.press('e')
  await p.waitForFunction(() => nightline.walker.climb && nightline.game.walk)
  await snap(p, 'seolho-exit')
  await p.keyboard.press('e')
  await p.waitForFunction(() => !nightline.game.walk)
  await p.keyboard.press('v')
  await p.waitForFunction(() => nightline.perspective === 3)
  await snap(p, 'seolho-pair-pilot')
  await p.close()
  checks.push(
    'Selective loading, front, rear, wheel, interior, driver, save, cancel, mirrors, dynamic wing and rain'
  )
  const m = await open(390, 844, true, true)
  await m.locator('#menu').tap()
  await m.locator('#garageBtn').tap()
  await m.locator('#carNext').tap()
  await m.locator('#carNext').tap()
  await m.locator('#swatches button').nth(4).tap()
  await snap(m, 'seolho-mobile')
  await m.locator('#carChoose').tap()
  await m.waitForFunction(() => nightline.game.vehicleId === 2)
  for (let i = 0; i < 3; i++) await m.locator('#viewBtn').tap()
  await m.waitForFunction(() => nightline.perspective === 3)
  await snap(m, 'seolho-mobile-pilot')
  await m.close()
  checks.push('Touch car selection, colour, cockpit on standalone file')
}
