import assert from 'node:assert/strict'
import fs from 'node:fs'

// Inspect the same batched geometry and clearcoat as the live showroom,
// from repeatable close-up and long-lens cameras.
export async function gtQA({ open, checks, snap }) {
  const p = await open(1440, 900)
  await p.goto('http://127.0.0.1:4173/?qa&studio=haetae')
  await p.waitForFunction(() => nightline.garage.display?.name === 'Haetae')
  await p.waitForTimeout(340)
  const shoot = async (label, angle, tilt, span, at = [0, 0.712, 0], raise = false) => {
    const snap = await p.evaluate(
      ({ angle, tilt, at, span, raise }) => {
        const { renderer: r, garage } = nightline
        const render = r.render
        let data
        r.render = function (scene, camera) {
          if (scene !== garage.display.parent.parent) return render.call(r, scene, camera)
          const cam = camera.clone()
          const d = 6.426
          const target = cam.position.clone().fromArray(at)
          const wing = garage.display.getObjectByName('active spoiler')
          const rest = wing.position.y,
            rx = wing.rotation.x
          if (raise) {
            wing.position.y += 0.11
            wing.rotation.x = -0.122
          }
          const player = garage.display.parent
          const spin = player.rotation.y
          const shadow = scene.children.find((o) => o.isMesh && o.position.y === 0.012)
          shadow.rotation.z = angle
          player.rotation.y = angle
          target.applyQuaternion(player.quaternion)
          cam.position.set(target.x, target.y + d * Math.sin(tilt), target.z + d * Math.cos(tilt))
          cam.lookAt(target)
          const canvas = r.domElement
          cam.aspect = canvas.width / canvas.height
          cam.fov = (2 * Math.atan(span / d) * 180) / Math.PI
          cam.updateProjectionMatrix()
          r.setViewport(0, 0, innerWidth, innerHeight)
          r.info.reset()
          render.call(r, scene, cam)
          data = {
            jpg: canvas.toDataURL('image/jpeg', 0.965),
            width: canvas.width,
            height: canvas.height,
            calls: r.info.render.calls,
            triangles: r.info.render.triangles,
          }
          wing.position.y = rest
          wing.rotation.x = rx
          player.rotation.y = spin
          shadow.rotation.z = spin
        }
        try {
          garage.draw(performance.now(), 0, false)
        } finally {
          r.render = render
        }
        return data
      },
      { angle, tilt, span, at, raise }
    )
    assert.ok(snap?.jpg.length > 35000)
    fs.writeFileSync('docs/screens/gt19-' + label + '.jpg', Buffer.from(snap.jpg.split(',')[1], 'base64'))
    return [label, snap.width, snap.height, snap.calls, snap.triangles]
  }
  const reports = []
  for (const args of [
    ['lamp', -2.761, 0.38, 0.402, [0.612, 0.612, -2.103]],
    ['face', -3.114, 0.057, 0.803, [0, 0.64, -1.855]],
    ['tail', -0.256, 0.164, 0.765, [0, 0.624, 1.906]],
    ['vent', -1.403, 0.056, 0.477, [0.783, 0.517, 0.677]],
    ['roof', -0.811, 0.434, 0.756, [0, 1.065, 0.912]],
    ['lip', -0.588, 0.358, 0.501, [0.511, 0.788, 1.841], true],
    ['long', Math.PI / 2, 0.071, 1.839, [0, 0.692, 0]],
    ['out', -0.745, 0.163, 1.89],
    ['front', 2.358, 0.167, 1.869],
    ['top', 2.573, 0.609, 2.168],
  ])
    reports.push(await shoot(...args))
  if (!process.argv.includes('--close')) {
    for (const [i, name] of ['sun', 'midnight', 'pearl', 'azalea', 'lime'].entries()) {
      const b = p.locator('#swatches button').nth(i)
      await b.click()
      assert.equal(await b.getAttribute('aria-pressed'), 'true')
      await p.waitForTimeout(130)
      reports.push(await shoot(name, i % 2 ? -2.3 : 0.819, 0.222, 1.87))
    }
    await p.locator('#swatches button').first().click()
    await snap(p, 'gt19-depot')
  }
  fs.writeFileSync('docs/simulation/gt19.json', JSON.stringify(reports, null, 2) + '\n')
  console.log(reports.slice(-3))
  await p.close()
  checks.push('Haetae GT showroom, lens, intake, belt line, active lip, glass and tail')
}
