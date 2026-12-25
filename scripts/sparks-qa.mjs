import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

// Compare the old double-sided particle pass and the instanced front-side
// path with the same matrices and opacity, including near silhouettes.
export async function sparksQA({ browser, checks }) {
  const server = createFileServer(fileURLToPath(new URL('../play/', import.meta.url)))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const samples = []
  try {
    for (const touch of [true, false]) {
      const page = await browser.newPage({
        viewport: touch ? { width: 390, height: 844 } : { width: 1024, height: 624 },
        isMobile: touch,
        hasTouch: touch,
      })
      const issues = []
      page.on('pageerror', (e) => issues.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') issues.push(m.text().slice(0, 256))
      })
      try {
        await page.goto('http://127.0.0.1:' + server.address().port + '/?qa')
        await page.waitForFunction(
          () =>
            window.nightline?.kit?.current &&
            nightline.west.current &&
            document.getElementById('loading').hidden
        )
        await page.waitForTimeout(260)
        const result = await page.evaluate(async () => {
          const b = nightline,
            r = b.renderer,
            gl = r.getContext(),
            camera = b.camera.clone()
          const W = gl.drawingBufferWidth,
            H = gl.drawingBufferHeight,
            prev = new Uint8Array(W * H * 4),
            next = new Uint8Array(W * H * 4)
          const o = b.scene.getObjectByName('Signal • sparks')
          const scene = new b.scene.constructor()
          scene.fog = b.scene.fog
          scene.children.push(o)
          const geo = o.geometry,
            mat = o.material
          const orig = geo.clone(),
            old = mat.clone()
          old.map = null
          old.side = 2
          orig.setIndex(null)
          const output = []
          function render(shape, style, pixels) {
            o.geometry = shape
            o.material = style
            r.info.reset()
            r.render(scene, camera)
            gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
            return [r.info.render.calls, r.info.render.triangles]
          }
          const g = b.game
          for (const type of ['clear', 'miss', 'pickup'])
            for (const left of [0.68, 0.49, 0.29, 0.122]) {
              g.flash = { type, left, point: { x: 0, z: 0 } }
              await new Promise(requestAnimationFrame)
              if (!o.visible) throw Error('invisible sparks')
              old.opacity = mat.opacity
              old.color.copy(mat.color)
              for (const angle of [0, 1.57, 2.6]) {
                camera.position.set(7.6 * Math.sin(angle), 1.85, 7.6 * Math.cos(angle))
                camera.lookAt(0, 1.85, 0)
                camera.fov = 67
                camera.updateProjectionMatrix()
                camera.updateMatrixWorld()
                const before = render(orig, old, prev)
                const after = render(geo, mat, next)
                let mask = 0,
                  changed = 0,
                  max = 0,
                  total = 0
                for (let i = 0; i < prev.length; i += 4) {
                  if (!prev[i] && !prev[i + 1] && !prev[i + 2] && !next[i] && !next[i + 1] && !next[i + 2])
                    continue
                  mask++
                  let diff = 0
                  for (let j = i; j < i + 3; j++) {
                    const d = Math.abs(prev[j] - next[j])
                    diff += d
                    max = Math.max(max, d)
                  }
                  if (diff) changed++
                  total += diff
                }
                output.push({
                  type,
                  left,
                  angle,
                  mask,
                  before,
                  after,
                  changed,
                  max,
                  mean: +(total / (3 * mask)).toFixed(4),
                })
              }
            }
          old.dispose()
          orig.dispose()
          return { W, H, rows: output, error: gl.getError() }
        })
        const { rows } = result
        samples.push(result)
        console.log(
          result.W,
          rows.length,
          'masks',
          Math.min(...rows.map((v) => v.mask)),
          'max',
          Math.max(...rows.map((v) => v.max)),
          'avg',
          Math.max(...rows.map((v) => v.mean))
        )
        assert.deepEqual(issues, [])
        assert.equal(result.error, 0)
        assert.ok(
          rows.every(
            (r) => r.mask > 50 && r.before[0] === 2 && r.after[0] === 1 && r.before[1] === r.after[1]
          )
        )
        assert.ok(rows.every((r) => r.mean < 0.04 && r.max <= 2))
      } finally {
        await page.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/sparks29.json', JSON.stringify(samples, null, 2) + '\n')
  }
  checks.push('Compare 72 frozen pickup effects against both original passes in RGB and draw calls')
}
