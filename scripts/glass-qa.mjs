import { lens, capture } from './stills.mjs'
import { towers } from './glass-views.mjs'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
export async function glassQA({ open, checks }) {
  const p = await open(1440, 920)
  await p.waitForFunction(() => nightline.west.current)
  await lens(p)
  const rows = []
  for (const [view, from, to, top, bottom, dye] of [
    [
      'top',
      0.189,
      0.81,
      0.16,
      0.25,
      'if(kind==13.)col=vec3(1.,0.,0.);if(kind==16.||kind==17.)col=vec3(.02,.02,1.);if(kind==-2.)col=vec3(.02,.91,.02);',
    ],
    [
      'threshold',
      0.165,
      0.835,
      0.364,
      0.66,
      'if(kind==18.)col=vec3(1.,0.,0.);if(kind==15.)col=vec3(.02,.91,.02);',
    ],
  ]) {
    const [, z, eye, aim, fov, light] = towers.find((a) => a[0] === view)
    await capture(p, { z, eye, aim, fov, light })
    const info = await p.evaluate(
      ({ dye, from, to, top, bottom }) => {
        const { scene, camera, renderer } = nightline
        let m
        scene.traverse((a) => {
          if (a.name === 'Teheran • landmark glazing') m = a.material
        })
        const original = m.fragmentShader
        const gl = renderer.getContext()
        const w = gl.drawingBufferWidth,
          h = gl.drawingBufferHeight
        const x = Math.round(from * w),
          y = Math.round((1 - bottom) * h),
          width = Math.round((to - from) * w),
          height = Math.round((bottom - top) * h)
        function pixels() {
          renderer.render(scene, camera)
          const buffer = new Uint8Array(width * height * 4)
          gl.readPixels(x, y, width, height, gl.RGBA, gl.UNSIGNED_BYTE, buffer)
          return buffer
        }
        const raw = pixels()
        m.fragmentShader = original.replace('float cut=feeder', dye + 'float cut=feeder')
        m.needsUpdate = true
        const tinted = pixels()
        let red = 0,
          letters = 0,
          green = 0,
          lum = 0,
          ss = 0,
          maxHole = 0
        for (let i = 0; i < height; i++) {
          let hole = 0
          for (let j = 0; j < width; j++) {
            const k = (i * width + j) * 4
            if (tinted[k] > 170 && tinted[k + 1] < 72 && tinted[k + 2] < 72) {
              red++
              hole = 0
              const v = raw[k + 1]
              lum += v
              ss += v * v
            } else {
              // At a letter edge, multisampling mixes the two tagged surfaces.
              if (dye.includes('16.') && tinted[k + 2] + tinted[k] > 162 && tinted[k + 1] < 70) {
                letters++
                hole = 0
                continue
              }
              if (tinted[k + 1] > 130 && tinted[k] < 72 && tinted[k + 2] < 72) green++
              maxHole = Math.max(maxHole, ++hole)
            }
          }
        }
        return {
          w,
          h,
          x,
          y,
          width,
          height,
          samples: width * height,
          red,
          green,
          letters,
          coverage: (red + letters) / (width * height),
          maxHole,
          contrast: Math.sqrt(ss / red - (lum / red) ** 2),
        }
      },
      { dye, from, to, top, bottom }
    )
    await p.waitForTimeout(172)
    await p.screenshot({ path: 'docs/screens/glass24-' + view + '-mask.jpg', quality: 92 })
    await p.evaluate((dye) => {
      nightline.scene.traverse((a) => {
        if (a.name !== 'Teheran • landmark glazing' || !a.material.fragmentShader.includes(dye)) return
        a.material.fragmentShader = a.material.fragmentShader.replace(dye, '')
        a.material.needsUpdate = true
      })
    }, dye)
    rows.push({ view, ...info })
    console.log(rows.at(-1))
  }
  writeFileSync('docs/simulation/glass-pixels24.json', JSON.stringify(rows, null, 2) + '\n')
  const [roof, door] = rows
  assert.equal(roof.green + door.green, 0)
  assert.ok(roof.coverage > 0.985 && roof.maxHole < roof.width * 0.025)
  assert.ok(roof.letters > roof.samples * 0.05 && roof.letters < roof.samples * 0.32)
  assert.ok(door.coverage > 0.716 && door.contrast > 10)
  checks.push(
    'Crown has a continuous fascia and the lobby occludes the shell. Read back original and material masks.'
  )
  await p.close()
}
