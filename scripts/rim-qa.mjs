import assert from 'node:assert/strict'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createFileServer } from './http.mjs'

// Fix the lens and wheel transform to compare models. Each image comes from
// the real garage scene at native resolution. Also match the camera used by
// export-glb.js when the browser reimports the standalone vehicle.
export async function rimQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const tag = process.argv.find((v) => /^--tag=[\w-]+$/.test(v))?.slice(6) ?? 'rim33'
  const prior = process.argv.find((a) => /^--prior\d\d$/.test(a))?.slice(7)
  const rows = []
  for (const old of prior ? [true, false] : [false]) {
    const server = createFileServer(root + (old ? '.tools/prior' + prior + '/' : '') + 'play')
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    try {
      for (const spec of ['haetae', 'seolho']) {
        const page = await browser.newPage({ viewport: { width: 1320, height: 886 } })
        const errors = []
        page.on('pageerror', (e) => errors.push(e.message.slice(0, 180)))
        try {
          await page.goto('http://127.0.0.1:' + server.address().port + '/?qa&studio=' + spec)
          await page.waitForFunction(() => !!window.nightline?.garage?.display?.getObjectByName('steering'))
          await page.locator('#carView button:nth-child(4)').click()
          await page.waitForTimeout(280)
          const captures = await page.evaluate((spec) => {
            const r = nightline.renderer,
              cam = nightline.camera.clone(),
              display = nightline.garage.display
            const scene = display.parent.parent,
              steering = display.getObjectByName('steering')
            const center = cam.position.clone()
            display.parent.rotation.y = 0
            r.setPixelRatio(1)
            r.setSize(1120, 1120, false)
            r.setScissorTest(false)
            r.setViewport(0, 0, 1120, 1120)
            cam.near = 0.004
            cam.far = 100
            cam.aspect = 1
            const poses = []
            for (const [key, offset, fov] of [
              ['front', [0.039, 0.103, 0.466], 53],
              ['seam', [-0.071, 0.097, 0.347], 44],
              ['paddle', [0.195, 0.118, 0.266], 44],
            ]) {
              const phase = spec === 'haetae' && key === 'front' ? 0.222 : 0
              const step = phase * 96,
                k = Math.floor(step)
              const sample = (i) => -1.204 * Math.sin((i / 96) * 2 * Math.PI)
              steering.rotation.z = sample(k) + (sample(k + 1) - sample(k)) * (step - k)
              scene.updateMatrixWorld(true)
              steering.getWorldPosition(center)
              if (key === 'paddle') center.x += 0.093
              if (key === 'seam') center.y += 0.074
              cam.position.copy(center).add(cam.position.clone().fromArray(offset))
              cam.lookAt(center)
              cam.fov = fov
              cam.updateProjectionMatrix()
              r.info.reset()
              r.render(scene, cam)
              const gl = r.getContext().getError()
              let tris = 0
              steering.traverseVisible((o) => {
                if (o.isMesh) tris += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3
              })
              poses.push({
                key,
                angle: steering.rotation.z,
                triangles: tris,
                offset,
                fov,
                gl,
                frame: r.domElement.toDataURL('image/jpeg', 0.96),
              })
            }
            return poses
          }, spec)
          for (const { frame, ...result } of captures) {
            assert.ok(frame.length > 24000)
            assert.equal(result.gl, 0)
            const name = tag + '-' + spec + '-' + result.key + (old ? '-prior' : '')
            writeFileSync('docs/screens/' + name + '.jpg', Buffer.from(frame.split(',')[1], 'base64'))
            console.log(name, result.angle.toFixed(3), result.triangles)
            rows.push({ spec, name, previous: old, ...result })
          }
          assert.deepEqual(errors, [])
        } finally {
          await page.close()
        }
      }
    } finally {
      server.close()
      server.closeAllConnections()
    }
  }
  if (prior)
    for (let i = 0; i < rows.length / 2; i++) {
      const a = rows[i],
        b = rows[i + rows.length / 2]
      assert.deepEqual([a.offset, a.fov, a.angle], [b.offset, b.fov, b.angle])
      assert.ok(b.triangles > a.triangles)
    }
  writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
  checks.push('Matched model and lens for cabin geometry and wheel detail')
}
