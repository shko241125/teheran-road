import { createFileServer } from './http.mjs'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { writeFileSync, copyFileSync } from 'node:fs'

// Sample the open seam of each sleeve and the cross section near the
// clasp of the glove in actual world matrices, through both steering locks.
export async function cuffQA({ browser, checks }) {
  const tag = process.argv.find((v) => /^--tag=[\w-]+$/.test(v))?.slice(6) ?? 'cuff33'
  const server = createFileServer(fileURLToPath(new URL('../play', import.meta.url)))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const rows = []
  try {
    const page = await browser.newPage({ viewport: { width: 1650, height: 924 } })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message.slice(0, 160)))
    await page.goto('http://127.0.0.1:' + server.address().port + '/?qa&studio=helm')
    await page.waitForFunction(
      () => window.nightline?.garage?.display?.getObjectByName('Preview sleeves')?.visible
    )
    for (const kit of ['jacket', 'climb']) {
      if (kit === 'climb') {
        await page.locator('#inspectMode').click()
        await page.locator('#gearRack button').nth(2).click()
        await page.locator('#inspectMode').click()
        await page.locator('#carView button').nth(6).click()
        await page.keyboard.press('ArrowRight')
        assert.ok((await page.locator('#carChoose').textContent()).includes('함께'))
      }
      for (const [model, pose] of [
        ['gt', -2],
        ['moa', 3],
        ['s', -5],
      ]) {
        if (model !== 'gt') await page.keyboard.press('ArrowRight')
        await page.keyboard.press('s')
        let i = 0
        const advance = async () => page.keyboard.press(pose < 0 ? 'a' : 'd')
        while (i++ < Math.abs(pose)) await advance()
        await page.keyboard.press('f')
        await page.waitForFunction(() => document.querySelector('#photoSheet img')?.naturalWidth > 0)
        const size = await page
          .locator('#photoSheet img')
          .evaluate((img) => [img.naturalWidth, img.naturalHeight])
        const [pic] = await Promise.all([page.waitForEvent('download'), page.locator('#photoSave').click()])
        copyFileSync(await pic.path(), 'docs/screens/' + tag + '-' + kit + '-' + model + '.jpg')
        await page.locator('#photoClose').click()
        await page.keyboard.press('s')
        await page.keyboard.press('p')
        const poseData = await page.evaluate(async () => {
          const root = nightline.garage.display
          const steering = root.getObjectByName('steering')
          const arms = root.getObjectByName('Preview sleeves')
          const sleeves = arms.children.filter((v) => v.name === 'sleeve')
          if (sleeves.length !== 2 || !arms.visible) throw Error('Expected two fitted wrists')
          const pairs = sleeves.map((s, i) => [s, root.getObjectByName(i ? 'Grip right' : 'Grip left')])
          const point = steering.position.clone()
          function centre(m, row) {
            const p = m.geometry.attributes.position
            const result = point.clone().set(0, 0, 0)
            for (let i = 0; i < 28; i++) result.add(point.fromBufferAttribute(p, row * 29 + i))
            return result.multiplyScalar(1 / 28).applyMatrix4(m.matrixWorld)
          }
          let first = performance.now(),
            frames = 0,
            lo = Infinity,
            hi = -Infinity,
            max = 0,
            best = 100,
            sum = 0,
            peak = 0
          let last = [],
            dt = 0
          for (; dt < 5400; ) {
            await new Promise((resolve) => requestAnimationFrame(resolve))
            dt = performance.now() - first
            frames++
            lo = Math.min(lo, steering.rotation.z)
            hi = Math.max(hi, steering.rotation.z)
            for (const [i, [cuff, hand]] of pairs.entries()) {
              const a = centre(cuff, 0),
                b = centre(hand, 4)
              const d = 1000 * a.distanceTo(b)
              max = Math.max(max, d)
              best = Math.min(best, d)
              sum += d
              if (last[i]) peak = Math.max(peak, 1000 * a.distanceTo(last[i]))
              last[i] = a
            }
          }
          return {
            frames,
            lo,
            hi,
            max,
            best,
            mean: sum / (frames * 2),
            peak,
            dt,
            resolution: sleeves[0].geometry.attributes.position.count,
          }
        })
        console.log(
          kit,
          model,
          size,
          poseData.frames,
          poseData.max.toFixed(3),
          poseData.lo.toFixed(2),
          poseData.hi.toFixed(2)
        )
        rows.push({ kit, model, size, ...poseData })
        writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
        assert.ok(poseData.frames > 55 && poseData.lo < -1.19 && poseData.hi > 1.19)
        assert.ok(poseData.max < 4 && poseData.best >= 0)
      }
    }
    await page.locator('#carChoose').click()
    await page.waitForFunction(
      () => !nightline.garage.open && nightline.game.climb && nightline.game.vehicleId === 2
    )
    await page.keyboard.press('v')
    await page.waitForFunction(
      () => nightline.perspective === 3 && nightline.vehicle.root.getObjectByName('Grip pads')?.visible
    )
    await page.screenshot({ path: 'docs/screens/' + tag + '-road.jpg', type: 'jpeg', quality: 93 })
    await page.close()
    assert.deepEqual(errors, [])
    checks.push(
      'Three wheels and two work outfits. Sample glove and cuff seam alignment over a full steering cycle, save native photos, then drive.'
    )
  } finally {
    server.close()
    server.closeAllConnections()
  }
}
