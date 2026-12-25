import { createFileServer } from './http.mjs'
import { fileURLToPath } from 'node:url'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const root = fileURLToPath(new URL('../play/', import.meta.url))
export async function summerLayout({ browser, checks }) {
  const server = createFileServer(root)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const rows = []
  const tag = process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? 'summer-layout30'
  const measure = process.argv.includes('--diagnose')
  const sizes = [
    [1352, 836],
    [1120, 714],
    [1280, 590],
    [1024, 768, 1],
    [768, 1024, 1],
    [820, 680, 1],
    [430, 932, 1],
    [390, 844, 1],
    [375, 667, 1],
    [360, 740, 1],
    [320, 568, 1],
    [320, 568, 2],
    [844, 390, 1],
    [740, 360, 1],
    [667, 375, 1],
    [568, 320, 1],
    [568, 320, 2],
    [932, 430, 1],
  ]
  const issues = []
  const coverage = []
  try {
    for (const mode of [0, 1, 2]) {
      const touch = mode !== 0
      const page = await browser.newPage({
        viewport: { width: 1352, height: 836 },
        isMobile: touch,
        hasTouch: touch,
      })
      page.on('pageerror', (e) => issues.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') issues.push(m.text().slice(0, 400))
      })
      try {
        await page.goto(
          'http://127.0.0.1:' +
            server.address().port +
            '/?qa&mission=summer' +
            (mode === 2 ? '&controls=buttons&lite=1' : '')
        )
        await page.waitForFunction(
          () => window.nightline?.game?.stage === 9 && !document.querySelector('#focusHUD').hidden
        )
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(220)
        for (const [width, height, kind = 0] of sizes.filter((a) => (a[2] || 0) === mode)) {
          await page.setViewportSize({ width, height })
          for (const shot of ['focus', 'review']) {
            await page.evaluate((shot) => {
              const b = nightline,
                g = b.game
              if (g.summer.phase !== 'focus') b.kit.current.openSummer(g)
              if (shot === 'review') {
                g.summer.angle = g.summer.target
                g.update({})
                g.action()
              }
              g.say(
                'byeol',
                '사실은 안 잤어. 언니 어깨에 조금만 더 기대고 싶었어. 그날의 마지막 버스에서.',
                30
              )
            }, shot)
            await page.waitForTimeout(330)
            const row = await page.evaluate(() => {
              const b = nightline,
                c = b.camera
              const rects = {},
                bad = [],
                control = []
              const elems = [
                'header nav',
                '.identity',
                '#mission',
                '#radio',
                '#mapblock a',
                '#focusStrip',
                '#stick',
                '#use',
                '#hand',
                '#touch .left button:first-child',
                '#touch .left button:last-child',
                '#help',
              ]
              for (const sel of elems) {
                const el = document.querySelector(sel),
                  r = el.getBoundingClientRect()
                if (!r.width || !r.height || getComputedStyle(el).visibility === 'hidden') continue
                rects[sel] = [r.left, r.top, r.right, r.bottom].map(Math.round)
                if (
                  r.left < -0.5 ||
                  r.top < -0.5 ||
                  r.right > innerWidth + 0.5 ||
                  r.bottom > innerHeight + 0.5
                )
                  bad.push([sel, 'outside'])
              }
              const actor = b.walker.head.getWorldPosition(c.position.clone()).project(c)
              const x = Math.round((1 + actor.x) * innerWidth * 0.5),
                y = Math.round((1 - actor.y) * innerHeight * 0.5)
              const h =
                ((innerHeight / 2 / Math.tan((c.fov * Math.PI) / 360)) * 0.143) /
                c.position.distanceTo(b.walker.head.getWorldPosition(c.position.clone()))
              rects.face = [x - h, y - h, x + h, y + h].map(Math.round)
              const lens = document.querySelector('#lens').getBoundingClientRect()
              rects.picture = [
                lens.left + lens.width * 0.22,
                lens.top + lens.height * 0.12,
                lens.right - lens.width * 0.22,
                lens.bottom - lens.height * 0.12,
              ].map(Math.round)
              for (const [k, [left, top, right, bottom]] of Object.entries(rects)) {
                for (const [key, v] of Object.entries(rects)) {
                  if (key === k) break
                  const w = Math.min(v[2], right) - Math.max(v[0], left),
                    h = Math.min(v[3], bottom) - Math.max(v[1], top)
                  if (w > 1 && h > 1) bad.push([key, k, w, h])
                }
              }
              for (const id of [
                '#stick',
                '#use',
                '#hand',
                '#retake',
                '#menu',
                '#touch .left button:first-child',
                '#touch .left button:last-child',
              ]) {
                const button = document.querySelector(id),
                  r = button.getBoundingClientRect()
                if (!r.width || !r.height) continue
                if (!button.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)))
                  control.push(id)
              }
              const root = b.walker.root.getObjectByName('Summer • field camera')
              return {
                rects,
                bad,
                control,
                gl: b.renderer.getContext().getError(),
                camera: root?.visible,
                shapes: b.renderer.info.memory.geometries,
                maps: b.renderer.info.memory.textures,
              }
            })
            if (row.bad.length || row.control.length)
              console.log(width, mode, shot, JSON.stringify(row.bad), row.control)
            rows.push({ width, height, kind, shot, ...row })
            if (row.bad.length || [1352, 390, 320, 844, 568].includes(width))
              await page.screenshot({
                path: 'docs/screens/' + tag + '-' + width + '-' + mode + '-' + shot + '.jpg',
                quality: 91,
                type: 'jpeg',
              })
          }
        }
        if (mode === 0) {
          for (const [climb, helmet, label] of [
            [false, true, 'work'],
            [false, false, 'face'],
            [true, false, 'vest'],
          ]) {
            await page.evaluate(
              ([climb, helmet]) => {
                const g = nightline.game
                g.climb = climb
                g.helmet = helmet
              },
              [climb, helmet]
            )
            await page.waitForTimeout(300)
            const views = await page.evaluate(() => {
              const b = nightline,
                c = b.camera.clone(),
                r = b.renderer
              const prop = b.walker.body.getObjectByName('Summer • field camera')
              const target = prop.getWorldPosition(c.position.clone())
              const shots = []
              for (const v of [
                [0.64, 0.41, -1.12],
                [0.93, 0.21, -0.18],
                [-0.26, 0.22, 0.61],
              ]) {
                const point = b.walker.body.localToWorld(c.position.set(...v))
                c.position.copy(point)
                c.fov = v[2] > 0.5 ? 43 : 53
                c.lookAt(target)
                c.updateMatrixWorld()
                c.updateProjectionMatrix()
                r.render(b.scene, c)
                shots.push(r.domElement.toDataURL('image/jpeg', 0.955).split(',')[1])
              }
              // Count occlusion on the same paused pose, with a reference
              // render of ink over everything and another with no ink.
              const art = b.scene.getObjectByName('Summer • glass negatives')
              function render(cam, person, lit, depth = true) {
                b.walker.root.visible = person
                art.visible = lit
                for (const mesh of art.children) mesh.material.depthTest = depth
                r.render(b.scene, cam)
                const gl = r.getContext()
                const data = new Uint8Array(gl.drawingBufferWidth * gl.drawingBufferHeight * 4)
                gl.readPixels(
                  0,
                  0,
                  gl.drawingBufferWidth,
                  gl.drawingBufferHeight,
                  gl.RGBA,
                  gl.UNSIGNED_BYTE,
                  data
                )
                return data
              }
              const back = render(c, false, false)
              const shadow = render(c, true, false)
              const wrong = render(c, true, true, false)
              const right = render(c, true, true)
              const tank = render(b.camera, false, false)
              const full = render(b.camera, false, true, false)
              const glow = render(b.camera, false, true)
              render(b.camera, true, true)
              const stats = {
                mask: 0,
                leakWithoutDepth: 0,
                leak: 0,
                interior: 0,
                interiorBefore: 0,
                interiorAfter: 0,
                ink: 0,
                missing: 0,
              }
              const stride = r.getContext().drawingBufferWidth * 4
              const neighbors = [-stride - 4, -stride, -stride + 4, -4, 4, stride - 4, stride, stride + 4]
              function differs(a, b, i, threshold) {
                return (
                  Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) >
                  threshold
                )
              }
              for (let i = 0; i < back.length; i += 4) {
                if (differs(back, shadow, i, 75)) {
                  stats.mask++
                  if (differs(shadow, wrong, i, 38)) stats.leakWithoutDepth++
                  if (differs(shadow, right, i, 38)) stats.leak++
                  // Exclude mixed coverage at the boundary of the silhouette.
                  if (neighbors.every((offset) => differs(back, shadow, i + offset, 75))) {
                    stats.interior++
                    if (differs(shadow, wrong, i, 38)) stats.interiorBefore++
                    if (differs(shadow, right, i, 38)) stats.interiorAfter++
                  }
                }
                if (differs(tank, full, i, 36)) {
                  stats.ink++
                  if (differs(full, glow, i, 4)) stats.missing++
                }
              }
              return { shots, stats }
            })
            coverage.push({ label, ...views.stats })
            console.log('Occlusion', label, views.stats)
            for (const [i, img] of views.shots.entries())
              writeFileSync(
                'docs/screens/' + tag + '-' + label + '-' + i + '.jpg',
                Buffer.from(img, 'base64')
              )
          }
        }
      } finally {
        await page.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync(
      'docs/simulation/' + tag + '.json',
      JSON.stringify({ issues, coverage, rows }, null, 2) + '\n'
    )
  }
  console.log(
    rows.length,
    'screens',
    rows.filter((r) => r.bad.length > 0).length,
    'overlaps',
    rows.filter((r) => r.control.length).length,
    'blocked inputs'
  )
  assert.deepEqual(issues, [])
  assert.ok(rows.every((r) => !r.gl && r.camera))
  if (!measure) {
    assert.ok(rows.every((r) => !r.control.length && !r.bad.length))
    assert.equal(coverage.length, 3)
    for (const row of coverage) {
      assert.ok(row.mask > 1000 && row.ink > 1000 && row.leakWithoutDepth > 100)
      assert.ok(row.leak <= row.leakWithoutDepth * 0.01)
      assert.ok(row.interiorBefore > 100)
      assert.ok(row.interiorAfter <= row.interiorBefore * 0.001)
      assert.ok(row.missing <= row.ink * 0.001)
    }
  }
  checks.push('Check 36 focus and review frames, touch targets, viewfinder and hand camera poses')
}
