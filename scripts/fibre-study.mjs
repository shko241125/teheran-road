import fs from 'node:fs'
import assert from 'node:assert/strict'

// Measure raster aliasing with a frozen head, hair and light. Move projection
// by 1/8 physical pixel between frames. Subtract the no-fibre reference at
// each point to avoid counting pore and background contrast as hair shimmer.
export async function fibreStudy({ open, checks }) {
  const tag = process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? 'fibres32'
  const results = []
  for (const [width, height] of [
    [1380, 860],
    [390, 844],
    [568, 320],
  ]) {
    const page = await open(width, height, width < 1000, true, '&studio=radio')
    await page.waitForFunction(
      () =>
        nightline.garage.inspecting?.head.getObjectByName('Haesol • face').material.map.image?.width > 1200
    )
    await page.locator('#poseHold').click()
    await page.locator('#moodRack button:first-child').click()
    await page.waitForTimeout(100)
    const data = await page.evaluate(() => {
      const { renderer: r, garage } = nightline
      const gl = r.getContext(),
        head = garage.inspecting.head
      let root, scene, cam
      head.traverse((m) => {
        if (m.geometry?.attributes.brush) root = m
      })
      const base = root.material
      const prior = head.getObjectByName('Haesol • bound hair').material
      const render = r.render
      try {
        r.render = function (room, camera) {
          if (room.userData.depot) {
            scene = room
            cam = camera.clone()
          }
          return render.apply(this, arguments)
        }
        garage.draw(performance.now(), 0, false)
      } finally {
        r.render = render
      }
      const box = r.getCurrentViewport({ copy: ({ x, y, z, w }) => ({ x, y, z, w }) })
      const view = [box.x, box.y, box.z, box.w]
      const roi = [
        box.x + Math.floor(box.z * 0.205),
        box.y + Math.floor(box.w * 0.315),
        Math.floor(box.z * 0.555),
        Math.floor(box.w * 0.49),
      ]
      const area = roi[2] * roi[3]
      const raw = new Uint8Array(area * 4),
        values = new Float32Array(area)
      const samples = 17,
        step = 1 / 8
      const measure = [prior, base].map(() => ({
        squares: 0,
        jumps: 0,
        mean: 0,
        energy: 0,
        maximum: 0,
        count: 0,
        frames: 0,
      }))
      const prev = [values.slice(), values.slice()],
        images = []
      const renderFrame = (m) => {
        root.visible = !!m
        root.material = m ?? base
        r.clear()
        render.call(r, scene, cam)
        gl.readPixels(...roi, gl.RGBA, gl.UNSIGNED_BYTE, raw)
        for (let i = 0; i < area; i++)
          values[i] = 0.2126 * raw[i * 4] + 0.7152 * raw[i * 4 + 1] + 0.0722 * raw[i * 4 + 2]
        if (gl.getError()) throw Error('framebuffer')
      }
      try {
        for (let i = 0; i < samples; i++) {
          cam.updateProjectionMatrix()
          cam.projectionMatrix.elements[8] += (2 / box.z) * step * (i - (samples - 1) / 2)
          renderFrame(null)
          const ref = values.slice()
          for (const [idx, m] of [prior, base].entries()) {
            renderFrame(m)
            if (i === 8) images.push(r.domElement.toDataURL('image/png'))
            const sum = measure[idx]
            for (let j = 0; j < area; j++) {
              const effect = ref[j] - values[j]
              if (i) {
                const delta = Math.abs(effect - prev[idx][j])
                sum.mean += delta
                sum.squares += delta * delta
                sum.energy += Math.abs(effect)
                sum.maximum = Math.max(sum.maximum, delta)
                if (delta > 32) sum.jumps++
                sum.count++
              }
              prev[idx][j] = effect
            }
            sum.frames++
          }
        }
      } finally {
        root.visible = true
        root.material = base
      }
      const [opaque, filtered] = measure.map((t) => ({
        frames: t.frames,
        samples: t.count,
        rms: Math.sqrt(t.squares / t.count),
        mean: t.mean / t.count,
        max: t.maximum,
        contrast: t.energy / t.count,
        jumps: t.jumps,
      }))
      return {
        images,
        view,
        roi,
        step,
        opaque,
        filtered,
        bytes: root.geometry.attributes.brush.array.byteLength,
      }
    })
    const { images, ...report } = data
    for (const [i, img] of images.entries())
      fs.writeFileSync(
        'docs/screens/' + tag + '-' + width + '-' + (i ? 'after' : 'before') + '.png',
        Buffer.from(img.split(',')[1], 'base64')
      )
    await page.close()
    results.push({ width, height, ...report })
    fs.writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(results, null, 2) + '\n')
    console.log(width, JSON.stringify(report))
    if (!process.argv.includes('--diagnose')) {
      assert.ok(report.opaque.contrast > 0.1)
      assert.ok(report.filtered.contrast > report.opaque.contrast * 0.7)
      assert.ok(report.filtered.rms < report.opaque.rms * 0.8)
      assert.ok(report.filtered.jumps < report.opaque.jumps * 0.45)
    }
  }
  checks.push(
    'Temple detail, camera motion in eighths of a physical pixel, with matched hairless reference'
  )
}
