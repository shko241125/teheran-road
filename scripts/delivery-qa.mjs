import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PNG } from 'pngjs'
const base = fileURLToPath(new URL('..', import.meta.url))
async function serve(folder, servers) {
  const s = createFileServer(resolve(base, folder))
  s.listen(0, '127.0.0.1')
  servers.push(s)
  await once(s, 'listening')
  return 'http://127.0.0.1:' + s.address().port + '/?qa'
}
function difference(a, b) {
  const p = PNG.sync.read(Buffer.from(a, 'base64'))
  const q = PNG.sync.read(Buffer.from(b, 'base64'))
  assert.equal(p.width, q.width)
  assert.equal(p.height, q.height)
  let total = 0,
    max = 0,
    changed = 0
  for (let i = 0; i < p.data.length; i += 4) {
    let value = 0
    for (let j = 0; j < 3; j++) {
      const d = Math.abs(p.data[i + j] - q.data[i + j])
      total += d
      value = Math.max(value, d)
    }
    if (value) changed++
    max = Math.max(max, value)
  }
  return { width: p.width, height: p.height, changed, max, mean: total / (p.width * p.height * 3) }
}
export async function deliveryQA({ browser, checks }) {
  const prior = process.argv.find((a) => /^--prior\d\d$/.test(a))?.slice(7) ?? '30'
  const tag = process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? 'delivery31'
  const diagnose = process.argv.includes('--diagnose')
  const servers = [],
    rows = [],
    issues = []
  try {
    const priorURL = await serve('.tools/prior' + prior + '/play', servers)
    const currentURL = await serve('play', servers)
    for (const touch of [true, false])
      for (const id of [0, 1, 2]) {
        const samples = []
        const row = { touch, id, samples }
        rows.push(row)
        let reference
        for (const url of [priorURL, currentURL]) {
          const p = await browser.newPage({
            viewport: touch ? { width: 390, height: 844 } : { width: 968, height: 596 },
            hasTouch: touch,
            isMobile: touch,
          })
          p.on('pageerror', (err) => issues.push(err.message.slice(0, 220)))
          p.on('console', (m) => {
            if (m.type() === 'error') issues.push(m.text().slice(0, 200))
          })
          await p.addInitScript(
            (id) =>
              localStorage.setItem(
                'blackout-prefs',
                JSON.stringify({ motion: false, car: id, paint: [2, 3, 4], precip: 1, lighting: 1 })
              ),
            id
          )
          try {
            await p.goto(url, { waitUntil: 'commit' })
            await p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
            const { pictures, ...initial } = await p.evaluate(() => {
              const n = nightline,
                renderer = n.renderer,
                car = n.vehicle
              const textures = new Set()
              let parts = 0,
                tris = 0
              car.root.traverse((node) => {
                if (!node.isMesh) return
                parts++
                tris += (node.geometry.index?.count ?? node.geometry.attributes.position.count) / 3
                const img = node.material.map?.image
                if (img?.width === 640 && img.height === 280) textures.add(img)
              })
              const navigation = [...textures].map((img) => img.toDataURL().split(',')[1])
              const scene = new n.scene.constructor(),
                cam = n.camera.clone()
              scene.background = new car.paint.color.constructor(0x112333)
              scene.children.push(...n.scene.children.filter((o) => o.isLight), car.root)
              const pictures = {}
              navigation.forEach((image, i) => (pictures['nav' + i] = image))
              cam.fov = 42
              const vector = cam.position.clone()
              for (const [key, x, y, z] of [
                ['front', 3.9, 1.99, -6.1],
                ['rear', -3.1, 1.49, 6.23],
                ['cabin', 0.05, 1.18, 0.94],
              ]) {
                cam.position.copy(car.root.localToWorld(vector.set(x, y, z)))
                cam.lookAt(
                  car.root.localToWorld(
                    vector.set(0, key === 'cabin' ? 1 : 0.73, key === 'cabin' ? -0.7 : 0)
                  )
                )
                cam.updateProjectionMatrix()
                renderer.render(scene, cam)
                pictures[key] = renderer.domElement.toDataURL().split(',')[1]
              }
              return {
                car: n.game.vehicleId,
                models: n.loadedCars(),
                title: car.root.name,
                tint: car.paint.color.getHex(),
                parts,
                tris,
                nav: navigation.length,
                pictures,
                gl: renderer.getContext().getError(),
                timing: Object.fromEntries(
                  performance
                    .getEntriesByType('mark')
                    .filter((m) => /^(body-|nightline-5)/.test(m.name))
                    .map((m) => [m.name, Math.round(m.startTime)])
                ),
              }
            })
            samples.push(initial)
            assert.equal(initial.car, id)
            assert.equal(initial.gl, 0)
            assert.deepEqual(initial.models, [id])
            assert.equal(initial.nav, 1)
            if (!reference) reference = pictures
            else {
              row.diffs = Object.fromEntries(
                Object.keys(reference).map((key) => [key, difference(reference[key], pictures[key])])
              )
              console.log('Checked', touch, id, initial.timing, row.diffs)
              for (const k of ['parts', 'tris', 'title', 'tint']) assert.equal(initial[k], samples[0][k])
            }
            await p.keyboard.press('v')
            await p.waitForFunction(() => nightline.perspective === 3)
            await p.keyboard.down('w')
            await p.waitForFunction(() => nightline.game.speed > 2)
            await p.keyboard.up('w')
          } finally {
            await p.close()
          }
        }
      }
  } finally {
    for (const s of servers) {
      s.close()
      s.closeAllConnections()
    }
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify({ rows, issues }, null, 2) + '\n')
  }
  assert.deepEqual(issues, [])
  if (!diagnose)
    for (const { diffs } of rows) {
      assert.equal(diffs.nav0.changed, 0)
      for (const stats of Object.values(diffs)) assert.ok(stats.mean < 0.025)
    }
  checks.push(
    'Three saved cars, two screens. Compare model, chosen paint, street, cockpit navigation and acceleration before and after split'
  )
}
