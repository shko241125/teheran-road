import assert from 'node:assert/strict'
// Camera and light studies from the live WebGL scene. Only the test lens is
// changed. No retouching, camera overlays or composited backgrounds.
export async function lens(p) {
  await p.addStyleTag({ content: 'body > :not(#game){display:none!important}' })
  await p.evaluate(() => {
    const app = window.nightline,
      camera = app.camera
    const original = camera.updateProjectionMatrix.bind(camera)
    camera.updateProjectionMatrix = () => {
      const o = app.still
      if (o) {
        camera.position.set(...o.eye)
        camera.lookAt(...o.aim)
        camera.fov = o.fov
      }
      original()
    }
  })
}
export async function capture(p, shot) {
  await p.evaluate((o) => {
    const app = window.nightline,
      g = app.game
    g.newRun(true)
    g.lighting = o.light ?? 1
    g.precip = o.rain ?? 1
    g.place(o.z, o.lane ?? 5.75, o.a)
    let { eye, aim } = o
    if (o.relative) {
      const toWorld = ([x, y, z]) => [g.x + x, y, g.z + z]
      eye = toWorld(eye)
      aim = toWorld(aim)
    }
    app.still = { eye, aim, fov: o.fov || 54 }
  }, shot)
  await p.waitForTimeout(300)
  assert.ok(await p.evaluate(() => nightline.camera.matrixWorld.elements.every(Number.isFinite)))
}
export async function stillQA({ open, snap, checks }) {
  const p = await open(1856, 938)
  await lens(p)
  for (const [i, s] of [
    { z: 2477, eye: [-2.52, 1.12, 5.23], aim: [-1.18, 0.916, 0.34], fov: 41 },
    { z: 1321, eye: [2.84, 0.973, 4.97], aim: [-0.443, 0.899, 0.54], fov: 43, light: 2 },
    { z: 2017, eye: [-2.954, 0.832, 4.82], aim: [-1.019, 1, 0.46], fov: 40, light: 3, rain: 2 },
    { z: 2417, eye: [-1.66, 1.46, 4.69], aim: [-1.46, 1.02, -0.273], fov: 41, light: 1 },
    { z: 1145, eye: [-3.09, 1.038, -4.69], aim: [1.745, 0.917, 0.44], fov: 39, light: 2 },
  ].entries()) {
    await capture(p, { ...s, relative: true })
    await snap(p, 'street-lens-' + i)
  }
  await p.close()
  checks.push('Five in-engine lighting studies, unmodified scene geometry')
}
