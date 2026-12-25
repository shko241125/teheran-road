import assert from 'node:assert/strict'
import fs from 'node:fs'
import { lens } from './stills.mjs'

const tracks = [
  ['rain-sunset', 1321, [3.12, 0.72, 5.29], [-0.54, 0.85, 0.44], 44, 1, 25],
  ['rain-curve', 2017, [-3.15, 0.91, 5.72], [-0.67, 0.9, 0.3], 42, 3, 28],
  ['rain-tail', 2441, [0.24, 1.74, 7.3], [-0.45, 0.87, -1.6], 47, 2, 31],
  ['rain-wheel', 1145, [2.64, 0.395, 3.52], [0.75, 0.4, 1.41], 42, 3, 20],
]
export async function wetQA({ open, checks }) {
  const before = process.argv.includes('--baseline')
  const p = await open(1620, 900)
  await lens(p)
  await p.evaluate(() => {
    document.getElementById('quality').click()
    document.getElementById('resume').click()
  })
  for (const [name, z, eye, aim, fov, light, speed] of tracks) {
    const shot = await p.evaluate(
      async ({ z, eye, aim, fov, light, speed }) => {
        const app = nightline,
          g = app.game,
          draw = app.renderer.render
        g.newRun(true)
        g.lighting = light
        g.precip = 3
        g.place(z + speed * 1.2, 5.75, 0)
        let frames = 0,
          finish
        const when = new Promise((resolve) => {
          finish = resolve
        })
        const update = g.update
        // Feed a known 60 Hz straight-line trajectory so the same two contact paths
        // are under the lens on both versions, independent of the display frame rate.
        g.update = () => {
          frames++
          g.s[3] = speed
          g.s[1] = z + speed * (1.2 - Math.min(frames, 72) / 60)
          const at = ([x, y, d]) => [g.x + x, y, g.z + d]
          app.still = { eye: at(eye), aim: at(aim), fov }
        }
        app.renderer.render = function (scene, camera) {
          draw.call(this, scene, camera)
          if (camera !== app.camera || frames < 72) return
          const wake = scene.getObjectByName('Wheel spray')
          finish({
            visible: !!wake?.visible,
            count: wake?.geometry.drawRange.count || 0,
            url: this.domElement.toDataURL('image/jpeg', 0.94),
          })
          this.render = draw
          g.update = update
        }
        return Promise.race([
          when,
          new Promise((_, fail) => setTimeout(() => fail(Error('Timed out following vehicle')), 8500)),
        ])
      },
      { z, eye, aim, fov, light, speed }
    )
    console.log(name, shot.visible, shot.count)
    if (!before) assert.ok(shot.visible && shot.count > 60)
    fs.writeFileSync(
      (before ? '.tools/before-' : 'docs/screens/') + name + '.jpg',
      Buffer.from(shot.url.split(',')[1], 'base64')
    )
  }
  await p.close()
  checks.push('Four driving lenses at 72–112 km/h in showers')
}

export async function rainQA({ open, checks }) {
  for (const lite of [false, true]) {
    const p = await open(1050, 670, lite)
    await p.goto('http://127.0.0.1:4173/?qa&weather=shower' + (lite ? '&lite=1' : ''))
    await p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
    await p.evaluate(() => {
      const app = nightline,
        render = app.renderer.renderBufferDirect
      app.spots = 0
      app.outside = 0
      app.renderer.renderBufferDirect = function (camera, scene, geometry, material, obj, ...rest) {
        if (obj.name === 'Wheel spray') {
          if (camera === app.camera) app.spots++
          else app.outside++
        }
        return render.call(this, camera, scene, geometry, material, obj, ...rest)
      }
    })
    await p.keyboard.down('w')
    await p.waitForFunction(() => nightline.game.speed > 24, null, { timeout: 9000 })
    const result = await p.evaluate(async () => {
      const app = nightline
      let count = 0,
        draws = 0,
        peak = 0,
        previous = app.spots,
        now = performance.now()
      while (count < 45) {
        await new Promise((done) => requestAnimationFrame(done))
        draws += app.spots - previous
        peak = Math.max(peak, app.spots - previous)
        previous = app.spots
        count++
      }
      return {
        fps: Math.round((count * 1000) / (performance.now() - now)),
        draws,
        peak,
        outside: app.outside,
        quality: app.info().quality,
        level: app.game.precip,
      }
    })
    await p.keyboard.up('w')
    console.log(lite ? 'lite' : 'standard', result)
    assert.equal(result.level, 3)
    assert.equal(result.outside, 0)
    assert.equal(result.peak, lite ? 0 : 1)
    await p.evaluate(() => document.getElementById('assist').click())
    const prefs = await p.evaluate(() => JSON.parse(localStorage.getItem('blackout-prefs')))
    assert.equal(prefs.precip, 0)
    assert.equal(prefs.lighting, 0)
    checks.push({ scenario: lite ? 'shower lite' : 'shower normal', ...result })
    await p.close()
  }
}
