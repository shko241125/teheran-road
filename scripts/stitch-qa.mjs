import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

export async function stitchQA({ browser, checks }) {
  const server = createFileServer(fileURLToPath(new URL('../play/', import.meta.url)))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const logs = []
  const tag = process.argv.find((a) => /^--tag=\w+$/.test(a))?.slice(6) ?? 'street-fit29'
  try {
    const page = await browser.newPage({ viewport: { width: 492, height: 892 }, deviceScaleFactor: 1 })
    const issues = []
    page.on('pageerror', (e) => issues.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') issues.push(m.text().slice(0, 700))
    })
    await page.goto('http://127.0.0.1:' + server.address().port + '/?qa&visit=steel')
    await page.waitForFunction(
      () =>
        window.nightline?.walker?.root &&
        nightline.west.current &&
        document.getElementById('loading').hidden
    )
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(390)
    for (const [form, helmet, climb] of [
      ['work', true, false],
      ['open', false, false],
      ['ascent', false, true],
    ]) {
      const packet = await page.evaluate(
        ({ helmet, climb }) => {
          const app = nightline,
            r = app.renderer
          const rig = app.kit.current.runner(climb)
          for (let i = 0; i < 32; i++)
            rig.update(1 / 60, climb ? 2.25 : 0, 0, helmet, 0.44, 0.15, 0.27, 0.1)
          const scene = new app.scene.constructor()
          scene.children.push(...app.scene.children.filter((a) => a.isLight), rig.root)
          const cam = app.camera.clone(),
            H = r.domElement.height,
            W = r.domElement.width,
            gl = r.getContext()
          const images = [],
            rows = []
          cam.fov = 44
          cam.aspect = W / H
          cam.updateProjectionMatrix()
          const bg = r.getClearColor(app.scene.fog.color.clone()),
            alpha = r.getClearAlpha()
          r.setClearColor(0x00ff31, 1)
          const a = new Uint8Array(W * H * 4),
            b = new Uint8Array(W * H * 4)
          const tag = (obj) => obj.name === 'Haesol • face'
          let face
          rig.root.traverse((o) => {
            if (tag(o)) face = o
          })
          const full = face.geometry
          function render(lower, pixels, capture = false) {
            rig.street(cam, H, lower)
            let invalid = 0
            rig.root.traverseVisible((object) => {
              const g = object.geometry
              if (!g?.index || object.checked === g) return
              for (const j of g.index.array) if (j >= g.attributes.position.count) invalid++
              object.checked = g
            })
            if (invalid) throw Error('out of bounds indices ' + invalid)
            r.info.reset()
            r.render(scene, cam)
            gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
            if (capture) images.push(r.domElement.toDataURL('image/jpeg', 0.962).split(',')[1])
            return r.info.render.triangles
          }
          for (const span of [48, 74, 95, 143, 308]) {
            const close = span > 95
            for (const angle of [0, 0.63, 1.57, 2.52, Math.PI]) {
              const h = close ? 1.53 : 0.97
              const depth = (0.12 * H * cam.projectionMatrix.elements[5]) / span
              cam.position.set(Math.sin(angle) * depth, h, -Math.cos(angle) * depth)
              cam.lookAt(0, h, 0)
              cam.updateMatrixWorld()
              const capture = span === 95 && (angle === 0.63 || angle === Math.PI)
              const before = render(false, a, capture)
              if (face.geometry !== full) throw Error('full geometry not restored')
              const after = render(close ? undefined : true, b, capture)
              if ((face.geometry === full) !== close) throw Error('face distance gate')
              let mask = 0,
                off = 0,
                error = 0,
                outlier = 0
              const blank = (x, i) => x[i] === x[0] && x[i + 1] === x[1] && x[i + 2] === x[2]
              for (let i = 0; i < a.length; i += 4) {
                const p = blank(a, i),
                  q = blank(b, i)
                if (p && q) continue
                mask++
                if (p !== q) off++
                let diff = 0
                for (let k = 0; k < 3; k++) diff += Math.abs(a[i + k] - b[i + k])
                error += diff
                if (diff > 90) outlier++
              }
              if (mask < 1200) throw Error('hero invisible')
              rows.push({
                span,
                angle,
                mask,
                before,
                after,
                mean: +(error / mask / 3).toFixed(3),
                edge: +((100 * off) / mask).toFixed(3),
                outlier: +((100 * outlier) / mask).toFixed(3),
              })
            }
          }
          rig.street(cam, H, false)
          r.setClearColor(bg, alpha)
          return { rows, images }
        },
        { helmet, climb }
      )
      for (const [j, data] of packet.images.entries())
        writeFileSync(
          'docs/screens/' +
            tag +
            '-' +
            form +
            '-' +
            ['front-full', 'front-play', 'rear-full', 'rear-play'][j] +
            '.jpg',
          Buffer.from(data, 'base64')
        )
      logs.push(...packet.rows.map((s) => ({ ...s, form })))
      console.log(
        form,
        packet.rows[0],
        ['mean', 'edge', 'outlier'].map((k) => Math.max(...packet.rows.map((s) => s[k])))
      )
      assert.deepEqual(issues, [])
    }
    await page.close()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(logs, null, 2) + '\n')
    for (const row of logs) {
      if (row.span > 95) assert.equal(row.mean, 0)
      else {
        assert.ok(row.after < row.before * 0.7)
        assert.ok(row.mean < 4 && row.edge < 1.8 && row.outlier < 5, JSON.stringify(row))
      }
    }
    checks.push(
      'Compare identical poses in both meshes for three outfits, five angles and five sizes, keeping close-up pixels exact'
    )
  } finally {
    server.close()
    server.closeAllConnections()
  }
}
