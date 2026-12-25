import { lens } from './stills.mjs'
import assert from 'node:assert/strict'
// Capture an actual held-key run. Pause the simulation and gait on reaching
// the survey anchor, then move only the lens to inspect boot contact.
export async function squareShots({ open, checks }) {
  const p = await open(1600, 988)
  await p.goto('http://127.0.0.1:4173/?qa&studio=pair')
  await p.waitForFunction(() => nightline?.garage?.display?.getObjectByName('driver close')?.visible)
  await p.locator('#carChoose').click()
  await p.locator('#menu').click()
  await p.locator('#squareVisit').click()
  await p.waitForFunction(
    () => nightline.game.walk && nightline.walker.climb && nightline.game.vehicleId === 2
  )
  await lens(p)
  await p.evaluate(() => {
    const app = nightline,
      g = app.game,
      w = app.walker
    const advance = g.update.bind(g),
      pose = w.update.bind(w)
    g.update = (...args) => {
      if (!app.hold) advance(...args)
    }
    w.update = (...args) => {
      if (app.hold) return
      pose(...args)
      if (app.until && g.x >= app.until) app.hold = true
    }
  })
  const at = async (name, eye, aim, fov = 51, light = 1) => {
    await p.evaluate(
      ({ eye, aim, fov, light }) => {
        const app = nightline,
          root = app.walker.root.position
        const rel = ([x, y, z]) => [root.x + x, root.y + y, root.z + z]
        app.still = { eye: rel(eye), aim: rel(aim), fov }
        app.game.lighting = light
        app.game.precip = 1
      },
      { eye, aim, fov, light }
    )
    await p.waitForTimeout(444)
    await p.screenshot({ path: 'docs/screens/square-' + name + '.jpg', quality: 96 })
  }
  await at('pair', [4.12, 1.19, -0.57], [-1.26, 0.98, 1.63], 48)
  await at('pair-dusk', [3.22, 0.67, 0.41], [-0.72, 0.933, 1.13], 58, 2)
  await at('portrait', [1.43, 1.52, 0.79], [0, 1.52, 0], 19, 2)
  await p.evaluate(() => {
    nightline.until = 150.8
  })
  await p.keyboard.down('w')
  await p.keyboard.down('Space')
  await p.waitForFunction(() => nightline.hold)
  assert.ok(await p.evaluate(() => nightline.game.speed > 13 && nightline.game.speed < 16))
  await p.keyboard.up('w')
  await p.keyboard.up('Space')
  await at('leap', [1.44, 1.33, -1.33], [0, 0.91, 0], 54, 1)
  await at('knees', [1.77, 0.215, -0.82], [0, 0.45, 0], 31, 2)
  await at('descent', [-0.9, 1.19, 1.64], [0, 0.92, 0], 56, 2)
  await at('glance', [1.18, 1.26, 0.46], [0.18, 1.29, 0.08], 37, 1)
  await p.evaluate(() => {
    nightline.hold = false
    nightline.until = 180
  })
  await p.keyboard.down('w')
  await p.keyboard.down('Space')
  await p.waitForFunction(() => nightline.hold, null, { timeout: 18000 })
  await p.keyboard.up('w')
  await p.keyboard.up('Space')
  await at('market', [1.77, 0.74, -2.89], [0, 0.91, 0.02], 40, 2)
  await at('street', [3.32, 0.54, 1.79], [0, 1, 0], 35, 3)
  await p.close()
  checks.push(
    'Original field suit and coupe, plaza visit via menu, contact and movement in two sections of the concourse'
  )
}
