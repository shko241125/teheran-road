import fs from 'node:fs'
import { once } from 'node:events'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createFileServer } from './http.mjs'
import assert from 'node:assert/strict'

import { costumeViews } from './costume-study.mjs'
const portraitViews = [
  ['front', 0, 0, 0.159],
  ['three', -0.734, 0.055, 0.158],
  ['profile', -Math.PI / 2, 0.012, 0.168],
  ['day', 0.543, -0.06, 0.196, 0, 0, 0.05],
  ['eyes', 0, 0.008, 0.056, 0, -0.28, 0, 0, 0.003],
  ['down', -0.239, -0.057, 0.064, -0.18, 0.471, 0, 0, 0.002],
  ['closed', -0.46, 0.012, 0.061, 0, 0, 0, 1, 0.001],
  ['mouth', -0.393, -0.083, 0.074, 0.81, 0.08, 0.89, 0, -0.065],
  ['listen', -0.406, 0.042, 0.172, -1, 0.483, 0],
  ['answer', 0.318, -0.066, 0.186, 1, -0.29, 0.27],
  ['crown', -1.928, 0.251, 0.172],
  ['ties', -2.672, 0.01, 0.264],
]
export async function headStudy({ open, checks }) {
  const clothes = process.argv.includes('--outfit')
  const climb = process.argv.includes('--climb')
  const shots = clothes ? costumeViews : portraitViews
  const prior = process.argv.find((a) => /^--prior\d\d$/.test(a))?.slice(7)
  const key =
    process.argv.find((a) => /^--tag=[a-z0-9-]+$/.test(a))?.slice(6) ??
    (clothes ? (climb ? 'rescue21' : 'suit21') : 'head20')
  let server
  try {
    const p = await open(1280, 1024)
    if (prior) {
      const root = fileURLToPath(new URL('..', import.meta.url))
      server = createFileServer(resolve(root, '.tools/prior' + prior + '/play'))
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      await p.goto('http://127.0.0.1:' + server.address().port + '/?qa')
      await p.waitForFunction(() => window.nightline && document.querySelector('#loading')?.hidden)
    }
    await p.waitForFunction(() => window.nightline?.kit?.current || window.nightline?.garage?.draw)
    // Freeze automatic character ticks before the garage's first frame.
    // Otherwise texture loading and unrelated browser frames can leave a
    // natural blink or radio syllable in only one side of the comparison.
    await p.evaluate(() => {
      const { garage } = nightline
      const draw = garage.draw
      garage.draw = (now) => draw.call(garage, now, 0, false)
    })
    await p.locator('#menu').click()
    await p.locator('#operatorBtn').click()
    await p
      .locator('#gearRack button')
      .nth(climb ? 2 : 1)
      .click()
    await p.locator('#frameRack button').nth(3).click()
    await p.waitForFunction(
      () =>
        nightline.garage.inspecting?.head.getObjectByName('Haesol • face').material.map.image?.width > 1200
    )
    const frames = []
    for (const spec of shots) {
      const image = await p.evaluate(
        ({ spec, clothes }) => {
          const [name, yaw, tilt, span] = spec
          const [mood = 0, look = 0, jaw = 0, shut = 0, rise = -0.008] = clothes ? [] : spec.slice(4)
          const [pivot, x, y, z, speed = 0, ticks = 36, handTime = 0] = clothes ? spec.slice(4) : []
          const { garage, renderer: r } = nightline
          const unit = garage.inspecting
          const head = unit.head
          const table = garage.display.parent
          const render = r.render
          const update = unit.update
          let result
          unit.update = () => update.call(unit, 1 / 60, speed, handTime, false, mood, look, jaw, shut)
          // Settle a fixed expression and hair response for identical frames.
          const count = clothes ? ticks : ({ day: 48, down: 48, closed: 42, mouth: 84 }[name] ?? 36)
          for (let i = 0; i < count; i++) unit.update()
          unit.update = () => {}
          r.render = function (scene, camera) {
            const cam = camera.clone()
            const org = table.rotation.y
            table.rotation.y = Math.PI + yaw
            const q = head.rotation.clone()
            if (!clothes) {
              head.rotation.set(0, 0, 0)
              unit.sides.throat?.(head)
            }
            unit.root.updateWorldMatrix(true, true)
            const target = cam.position.clone().set(0, rise, -(span < 0.09 ? 0.085 : 0.008))
            if (clothes) {
              const anchor = unit[pivot] ?? unit.sides.find((s) => s.s === -1)[pivot]
              anchor.localToWorld(target.set(x, y, z))
            } else head.localToWorld(target)
            const d = clothes ? 2.09 : 0.988
            cam.position.set(target.x, target.y + d * Math.sin(tilt), target.z + d * Math.cos(tilt))
            cam.lookAt(target)
            cam.aspect = r.domElement.width / r.domElement.height
            cam.fov = (2 * Math.atan(span / d) * 180) / Math.PI
            cam.updateProjectionMatrix()
            const sweep = scene.children.find((m) => m.renderOrder === -100)
            if (!sweep) throw Error('portrait background missing')
            const distance = 4,
              side = (1.003 * distance * span) / d
            sweep.quaternion.copy(cam.quaternion)
            sweep.position.copy(cam.position).addScaledVector(cam.getWorldDirection(target), distance)
            sweep.scale.set(side * cam.aspect, side, 1)
            r.setViewport(0, 0, innerWidth, innerHeight)
            r.clear()
            r.info.reset()
            render.call(r, scene, cam)
            const eye = head.getObjectByName('Haesol • corneas')
            const face = head.getObjectByName('Haesol • face')
            result = {
              jpg: r.domElement.toDataURL('image/jpeg', clothes ? 0.955 : 0.978),
              frame: {
                name,
                visible: eye.visible,
                expression: face.morphTargetInfluences.slice(),
                margins: eye.material.uniforms.irisMotion.value.toArray(),
                draws: r.info.render.calls,
                triangles: r.info.render.triangles,
              },
            }
            head.rotation.copy(q)
            unit.sides.throat?.(head)
            table.rotation.y = org
          }
          try {
            garage.draw(performance.now(), 0, false)
          } finally {
            unit.update = update
            r.render = render
          }
          return result
        },
        { spec, clothes }
      )
      const [name] = spec
      assert.ok(image.jpg.length > 30000, name + ' empty image')
      if (!clothes) assert.equal(image.frame.visible, name !== 'closed')
      frames.push(image.frame)
      fs.writeFileSync(
        'docs/screens/' + key + '-' + name + '.jpg',
        Buffer.from(image.jpg.split(',')[1], 'base64')
      )
    }
    fs.writeFileSync('docs/simulation/' + key + '.json', JSON.stringify(frames, null, 2) + '\n')
    console.log(key, frames.length, frames[0])
    checks.push(
      clothes
        ? 'Nineteen locked views of the suit, bending joints and equipment'
        : 'Twelve controlled close-ups of the game head from the front through the rear, four expressions and complete eye closure'
    )
    await p.close()
  } finally {
    if (server) {
      server.close()
      server.closeAllConnections()
    }
  }
}
