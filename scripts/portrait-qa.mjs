import assert from 'node:assert/strict'
import fs from 'node:fs'
export async function portraitQA({ open, snap, checks }) {
  const p = await open(1512, 982)
  await p.locator('#menu').click()
  await p.locator('#operatorBtn').click()
  await p.locator('#gearRack button').nth(1).click()
  await p.locator('#frameRack button').nth(3).click()
  await p.waitForFunction(() => nightline.garage.inspecting.head.getObjectByName('Seoyeon Ahn • 219'))
  const geometry = await p.evaluate(() => {
    const subject = nightline.garage.inspecting
    const mesh = subject.head.getObjectByName('Haesol • face')
    const g = mesh.geometry
    const keep = subject.update.bind(subject)
    const state = (window.faceControl = { blink: 0, breath: 0 })
    subject.update = (dt, v, t, h, e, look, speak) =>
      keep(dt, v, t, h, e, look, state.breath ?? speak, state.blink)
    const f32 = [
      ...Object.values(g.attributes),
      ...g.morphAttributes.position,
      ...(g.morphAttributes.normal ?? []),
    ]
    return {
      vertices: g.attributes.position.count,
      triangles: g.index.count / 3,
      finite: f32.every((a) => a.array.every(Number.isFinite)),
      poses: g.morphAttributes.position.length,
    }
  })
  assert.equal(geometry.finite, true)
  assert.equal(geometry.poses, 7)
  await p.mouse.move(403, 370)
  await p.mouse.down()
  await p.mouse.move(374, 373, { steps: 4 })
  await p.mouse.up()
  await snap(p, 'portrait-front')
  await p.locator('#frameRack button').nth(4).click()
  await snap(p, 'portrait-gaze')
  await p.evaluate(() => (faceControl.blink = 0.47))
  await snap(p, 'portrait-half')
  await p.locator('#frameRack button').nth(3).click()
  await p.evaluate(() => (faceControl.blink = 1))
  await snap(p, 'portrait-blink')
  await p.evaluate(() => {
    faceControl.blink = 0
    faceControl.breath = 0.86
  })
  await p.locator('#moodRack button').nth(2).click()
  await snap(p, 'portrait-reply')
  const state = await p.evaluate(
    () => nightline.garage.inspecting.head.getObjectByName('Haesol • face').morphTargetInfluences
  )
  assert.ok(state[2] > 0.82 && state[1] > 0.72)
  await p.evaluate(() => (faceControl.breath = 0))
  await p.locator('#moodRack button').nth(1).click()
  await p.evaluate(() => (faceControl.breath = null))
  await p.locator('#moodRack button').nth(3).click()
  await p.waitForFunction(
    () => nightline.garage.inspecting.head.getObjectByName('Haesol • face').morphTargetInfluences[2] > 0.55
  )
  await snap(p, 'portrait-radio')
  await p.locator('#moodRack button').nth(1).click()
  await p.mouse.move(374, 373)
  await p.mouse.down()
  await p.mouse.move(294, 382, { steps: 5 })
  await p.mouse.up()
  await snap(p, 'portrait-brow')
  await p.mouse.move(294, 382)
  await p.mouse.down()
  await p.mouse.move(204, 393, { steps: 5 })
  await p.mouse.up()
  await snap(p, 'portrait-ear')
  await p.keyboard.press('Escape')
  await p.close()
  fs.writeFileSync('docs/simulation/portrait.json', JSON.stringify({ geometry, state }, null, 2) + '\n')
  checks.push('3D neutral, full blink, articulation with relief, concentration, ear and hairline')
}
