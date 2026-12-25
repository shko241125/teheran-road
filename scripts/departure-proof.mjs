import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'
import { PNG } from 'pngjs'
import assert from 'node:assert/strict'

// Freeze only the test page's first callback, before the next frame can
// request any of the background textures. Compare the actual canvas, not
// a second rendering reconstructed from saved camera parameters.
function observeFirst(car) {
  localStorage.setItem('blackout-prefs', JSON.stringify({ car }))
  const schedule = requestAnimationFrame.bind(window)
  let drawn = false
  window.requestAnimationFrame = (fn) => {
    if (!window.nightline) return schedule(fn)
    if (drawn) return 0
    drawn = true
    return schedule(() => {
      fn(0)
      const { scene, renderer, loadedCars, info } = nightline
      const shapes = []
      scene.traverse((obj) => {
        if (!obj.isInstancedMesh) return
        const g = obj.geometry
        if (!g.attributes.rotationAtWheel && !g.attributes.stride) return
        shapes.push([obj.name || 'pedestrian', g.attributes.position.count, g.index?.count || 0, obj.count])
      })
      window.capture = {
        frame: renderer.domElement.toDataURL(),
        car,
        loaded: loadedCars(),
        stats: info(),
        shapes,
        marks: performance.getEntriesByType('mark').map((t) => t.name),
        started: document.querySelector('#loading').hidden,
        valid: !renderer.getContext().isContextLost(),
      }
    })
  }
}

export function difference(first, last) {
  assert.equal(first.width, last.width)
  assert.equal(first.height, last.height)
  let changed = 0,
    over = 0,
    peak = 0,
    absolute = 0
  for (let i = 0; i < first.data.length; i += 4) {
    let d = 0
    for (let k = 0; k < 3; k++) {
      const channel = Math.abs(first.data[i + k] - last.data[i + k])
      absolute += channel
      d = Math.max(d, channel)
    }
    peak = Math.max(peak, d)
    if (d) changed++
    if (d > 4) over++
  }
  const pixels = first.width * first.height
  return { pixels, changed, over, peak, absolute, mean: absolute / (3 * pixels) }
}

export async function departureProof({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const prior = process.argv.find((k) => /^--prior\d\d$/.test(k))?.slice(7) || '34'
  const tag = process.argv.find((a) => /^--tag=[a-z\d-]+$/.test(a))?.slice(6) || 'frames35'
  const full = !process.argv.includes('--quick')
  const rows = [],
    servers = []
  try {
    const addresses = []
    for (const dir of ['.tools/prior' + prior, '']) {
      const server = createFileServer(resolve(root, dir, 'play'))
      servers.push(server)
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      addresses.push('http://127.0.0.1:' + server.address().port + '/')
    }
    for (const [w, h, mode] of full
      ? [
          [1280, 720, 'desktop'],
          [390, 844, 'mobile'],
          [568, 320, 'lite'],
        ]
      : [[390, 844, 'mobile']]) {
      for (const car of full ? [0, 1, 2] : [0])
        for (const rain of [false, true]) {
          const row = { w, h, mode, car, rain, observations: {} }
          rows.push(row)
          let first, original
          for (const version of [prior, 'current', 'late']) {
            const ref = version === prior
            const p = await browser.newPage({
              viewport: { width: w, height: h },
              isMobile: mode !== 'desktop',
              hasTouch: mode !== 'desktop',
              deviceScaleFactor: 1,
            })
            const errors = []
            p.on('pageerror', (e) => errors.push(e.message.slice(0, 200)))
            try {
              await p.addInitScript(observeFirst, car)
              if (version === 'late') {
                // Exercise cached game.js winning the race. All modules are
                // available, but speculative setup happens only on demand.
                await p.route('**/*', async (route) => {
                  if (route.request().resourceType() !== 'document') return route.continue()
                  const response = await route.fetch()
                  const html = await response.text()
                  const body = html.replace(/<script type="module" async>[\s\S]*?<\/script>/g, '')
                  assert.notEqual(body, html)
                  await route.fulfill({ response, body })
                })
              }
              await p.goto(
                addresses[ref ? 0 : 1] +
                  '?qa' +
                  (rain ? '&weather=shower' : '') +
                  (mode === 'lite' ? '&lite=1' : '')
              )
              await p.waitForFunction(() => !!window.capture, null, { timeout: 12000, polling: 45 })
              const { frame, ...record } = await p.evaluate(() => window.capture)
              assert.ok(record.valid && record.started)
              assert.deepEqual(record.loaded, [car])
              assert.equal(record.shapes.length, 17)
              assert.deepEqual(errors, [])
              const data = Buffer.from(frame.split(',')[1], 'base64')
              const image = PNG.sync.read(data)
              if (ref) {
                original = record
                first = image
                assert.ok(first.data.some((v, i) => !(i % 4) && v > 100))
              } else {
                assert.deepEqual(record.shapes, original.shapes)
                assert.equal(record.stats.draws, original.stats.draws)
                assert.equal(record.stats.triangles, original.stats.triangles)
                record.diff = difference(first, image)
              }
              row.observations[version] = record
              if (!full || process.argv.includes('--proof-images'))
                writeFileSync(
                  '.tools/' + tag + '-' + mode + '-' + car + '-' + +rain + '-' + version + '.png',
                  data
                )
            } finally {
              await p.close()
            }
          }
          console.log(
            mode,
            car,
            rain,
            JSON.stringify(['current', 'late'].map((k) => row.observations[k].diff))
          )
        }
    }
  } finally {
    for (const server of servers) {
      server.close()
      server.closeAllConnections()
    }
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
  }
  for (const { observations: o } of rows)
    for (const k of ['current', 'late']) {
      assert.ok(o[k].diff.over / o[k].diff.pixels < 0.0005)
    }
  checks.push(
    'Compared first WebGL canvases, vehicle selection and traffic buffers in dry and wet starts, including synchronous fallback'
  )
}
