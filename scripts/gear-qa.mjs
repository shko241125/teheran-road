import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
export async function gearQA({ open, snap, checks }) {
  const data = []
  for (const [width, height, touch] of [
    [1272, 817, false],
    [390, 844, true],
  ]) {
    const p = await open(width, height, touch)
    await p.goto('http://127.0.0.1:4173/?qa&studio=gear')
    await p.waitForFunction(
      () => nightline?.garage?.inspecting?.sides?.length === 2 && document.getElementById('loading')?.hidden
    )
    assert.equal(await p.locator('#paceRack button').nth(1).getAttribute('aria-pressed'), 'true')
    for (const climb of [false, true]) {
      if (climb) {
        await p.locator('#gearRack button').nth(2).click()
        await p.locator('#paceRack button').nth(2).click()
      }
      await snap(p, 'gear21-' + (touch ? 'mobile' : 'web') + (climb ? '-sprint' : '-walk'))
      const result = await p.evaluate(() => {
        const unit = nightline.garage.inspecting
        const rigs = []
        unit.root.traverse((node) => {
          if (node.isSkinnedMesh) rigs.push(node)
        })
        const checks = unit.sides.map(({ thigh, shin, kneeGuide, hand }) => {
          const leg = rigs.find((m) => m.skeleton.bones.includes(kneeGuide))
          const glove = rigs.find((m) => m.parent === hand)
          const at = leg.geometry.attributes.position
          const centre = shin.position.clone().add(thigh.position)
          let front = -1,
            best = Infinity
          for (let i = 0; i < at.count; i++) {
            const score = Math.hypot(at.getX(i) - centre.x, at.getY(i) - centre.y)
            if (at.getZ(i) < -0.05 && score < best) {
              front = i
              best = score
            }
          }
          if (front === -1 || glove.skeleton.bones.length !== 16) throw Error('rig attachment lost')
          const rest = centre.clone().fromBufferAttribute(at, front).sub(centre)
          return { leg, front, at, kneeGuide, shin, rest, glove }
        })
        const stats = {
          climb: unit.climb,
          skins: rigs.length,
          poses: 0,
          maxDepthError: 0,
          maxGuideError: 0,
          maxBend: 0,
          minCurl: 180,
          maxCurl: 0,
          minZ: 100,
        }
        const p = unit.root.position.clone(),
          inverse = unit.root.matrixWorld.clone()
        const speeds = [0, 2.35, 4.1, 6.35, 3.12, 0]
        for (let i = 0; i < speeds.length; i++)
          for (let k = 0; k < 96; k++) {
            unit.update(1 / 60, speeds[i], i === 5 ? 1 : 0, false)
            unit.root.updateMatrixWorld(true)
            for (const { leg, front, at, kneeGuide, shin, rest, glove } of checks) {
              inverse.copy(kneeGuide.matrixWorld).invert()
              leg
                .applyBoneTransform(front, p.fromBufferAttribute(at, front))
                .applyMatrix4(leg.matrixWorld)
                .applyMatrix4(inverse)
              const angle = 180 / Math.PI
              const curl = Math.abs(glove.skeleton.bones[2].rotation.z) * angle
              stats.maxDepthError = Math.max(stats.maxDepthError, Math.abs(rest.z - p.z) * 1000)
              stats.maxGuideError = Math.max(
                stats.maxGuideError,
                Math.abs(2 * kneeGuide.rotation.x - shin.rotation.x) * angle
              )
              stats.minZ = Math.min(stats.minZ, -1000 * p.z)
              stats.maxBend = Math.max(stats.maxBend, Math.abs(shin.rotation.x) * angle)
              stats.minCurl = Math.min(stats.minCurl, curl)
              stats.maxCurl = Math.max(stats.maxCurl, curl)
              stats.poses++
            }
          }
        return stats
      })
      console.log(width, result)
      assert.equal(result.climb, climb)
      assert.equal(result.skins, 7)
      assert.ok(result.maxGuideError < 0.0001 && result.minZ > 58 && result.maxDepthError < 0.9)
      assert.ok(result.maxBend > 82 && result.maxCurl - result.minCurl > 19)
      data.push({ width, height, ...result })
    }
    await p.close()
  }
  writeFileSync('docs/simulation/gear21.json', JSON.stringify(data, null, 2) + '\n')
  checks.push(
    'Both outfits on desktop and touch, crouch and sprint. Check the front of each actual skinned knee in the moving joint frame.'
  )
}
