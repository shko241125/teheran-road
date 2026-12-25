import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { rideNames } from '../src/ride.js'
import { fleet } from '../src/vehicles.js'

export async function rideShots({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const server = createFileServer(resolve(root, 'play'))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const url = 'http://127.0.0.1:' + server.address().port + '/?qa'
  const tag = process.argv.find((v) => v.startsWith('--tag='))?.slice(6) || 'card35'
  const sketch = process.argv.includes('--sketch')
  const plans = [
    [2.29, 0.21, 7.3, 29],
    [-2.28, 0.16, 7.3, 29],
    [0.92, 0.16, 7.3, 29],
    [-0.92, 0.14, 7.3, 29],
    [1.87, 0.08, 6.7, 31],
    [2.5, 0.074, 6.9, 29],
  ]
  const records = []
  try {
    for (const [id, name] of rideNames.entries())
      for (const sky of ['sunset', 'shower']) {
        const p = await browser.newPage({ viewport: { width: 1480, height: 880 } })
        const errors = []
        p.on('pageerror', (e) => {
          errors.push(e.message.slice(0, 180))
          console.log(e.stack?.slice(0, 350))
        })
        p.on('console', (m) => {
          if (m.type() === 'error') console.log(m.text().slice(-180))
        })
        p.setDefaultTimeout(8000)
        await p.goto(url + '&ride=' + name + '&paint=0&weather=' + sky)
        await p
          .waitForFunction(
            () =>
              window.nightline?.kit.current &&
              nightline.west.current &&
              document.querySelector('#loading').hidden
          )
          .catch(async (e) => {
            console.log(
              errors,
              await p.evaluate(() => [
                document.querySelector('#loading span').textContent,
                window.nightline?.west.status(),
                performance.getEntriesByType('mark').map((m) => m.name),
              ])
            )
            throw e
          })
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(480)
        for (const [i, plan] of (sketch
          ? plans
          : fleet[id].colors.map(() =>
              sky === 'sunset' ? [-2.276, 0.155, 7.4, 29.5] : [-0.867, 0.131, 7.4, 29.5]
            )
        ).entries()) {
          const color = sketch ? 0 : i
          const result = await p.evaluate(
            ({ plan, color, id, sketch }) =>
              new Promise((done, reject) => {
                const timer = setTimeout(() => reject(new Error('no frame')), 4900)
                const { vehicle, game, camera, renderer } = nightline
                const proj = camera.updateProjectionMatrix
                const [angle, pitch, base, field] = plan
                const L = game.vehicle.length
                const span = base * (id === 1 ? 0.89 : 1)
                vehicle.paint.color.setHex(game.vehicle.colors[color][1])
                camera.updateProjectionMatrix = function () {
                  const center = vehicle.root.position.clone()
                  center.y += id === 1 ? 0.78 : 0.65
                  const a = angle - game.a
                  camera.position.set(
                    center.x + Math.sin(a) * span,
                    center.y + Math.sin(pitch) * span,
                    center.z + Math.cos(a) * span
                  )
                  camera.lookAt(center)
                  camera.fov = field
                  return proj.call(camera)
                }
                requestAnimationFrame(() =>
                  requestAnimationFrame(() => {
                    clearTimeout(timer)
                    try {
                      const canvas = renderer.domElement
                      done({
                        jpg: canvas.toDataURL('image/jpeg', sketch ? 0.86 : 0.886),
                        width: canvas.width,
                        height: canvas.height,
                        camera: camera.position.toArray(),
                        at: vehicle.root.position.toArray(),
                        id: game.vehicleId,
                        paint: vehicle.paint.color.getHex(),
                        time: game.lighting,
                        rain: game.precip,
                        measure: L,
                      })
                    } catch (e) {
                      reject(e)
                    } finally {
                      camera.updateProjectionMatrix = proj
                    }
                  })
                )
              }),
            { plan, id, color, sketch }
          )
          const { jpg, ...record } = result
          assert.equal(record.id, id)
          assert.equal(record.paint, fleet[id].colors[color][1])
          assert.equal(record.rain, sky === 'shower' ? 3 : 1)
          assert.ok(jpg.length > 38000)
          const file = [tag, name, sky, i].join('-')
          writeFileSync('docs/screens/' + file + '.jpg', Buffer.from(jpg.split(',')[1], 'base64'))
          records.push({ file, ...record })
        }
        console.log(name, sky, records.length)
        assert.deepEqual(errors, [])
        await p.close()
      }
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(records, null, 2) + '\n')
    checks.push(
      'Photographed the three selectable cars with matching light, rain and paint on the playable map'
    )
  } finally {
    server.close()
    server.closeAllConnections()
  }
}
