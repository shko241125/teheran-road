import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
const quick = process.argv.includes('--quick'),
  live = process.argv.includes('--live')
export async function unitQA({ browser, checks }) {
  const server = createFileServer('play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  mkdirSync('.tools/hero', { recursive: true })
  try {
    for (const [width, height, offline] of [
      [1400, 870],
      [390, 844],
      [844, 390],
      [1280, 800, true],
    ]) {
      if ((quick && width !== 1400) || (live && (offline || width === 844))) continue
      const mobile = width < 1000
      const p = await browser.newPage({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile })
      const errors = [],
        requests = []
      p.setDefaultTimeout(live ? 65000 : 17000)
      p.on('request', (r) => {
        if (/field-unit-.*\.js/.test(r.url())) requests.push(r.url())
      })
      p.on('pageerror', (e) => {
        console.log(e.message, e.stack?.slice(0, 200))
        errors.push(e.message)
      })
      p.on('console', (m) => {
        if (['error', 'warning'].includes(m.type())) console.log(m.type(), m.text().slice(0, 390))
        if (m.type() === 'error') errors.push(m.text().slice(0, 160))
      })
      const tap = async (id, index = 0) => {
        const el = p.locator('#' + id).nth(index)
        return mobile ? el.tap() : el.click()
      }
      const shot = async (id, d = 255) => {
        await p.waitForTimeout(d)
        await p.screenshot({ type: 'jpeg', quality: 96, path: '.tools/hero/' + id + '-' + width + '.jpg' })
      }
      const url = offline ? pathToFileURL(resolve('Nightline.html')).href : base
      try {
        if (offline) await p.context().setOffline(true)
        if (width === 1400) {
          await p.goto(url + '?qa')
          await p.waitForFunction(
            () => window.nightline?.kit?.current && document.querySelector('#loading').hidden
          )
          assert.equal(requests.length, 0)
          await tap('menu')
          await tap('operatorBtn')
          await tap('gearRack button', 1)
          await tap('frameRack button', 0)
        } else await p.goto(url + '?qa&studio=unit')
        await p.waitForFunction(
          () =>
            window.nightline?.kit?.current &&
            nightline.garage.inspecting?.uniform === 'ready' &&
            nightline.garage.inspecting.head.getObjectByName('Seoyeon Ahn • 219')
        )
        await shot('idle')
        const facts = await p.evaluate(() => {
          const r = nightline.garage.inspecting
          const s = r.root.getObjectByName('Haesol • field suit')
          return {
            bones: s.skeleton.bones.length,
            triangles: s.geometry.index.count / 3,
            map: s.material.map.image.width,
            morphs: r.head.getObjectByName('Haesol • face').morphTargetInfluences.length,
          }
        })
        assert.equal(facts.bones, 52)
        assert.equal(facts.morphs, 7)
        assert.equal(facts.map, mobile ? 2048 : 4096)
        console.log(width, facts)
        let soles = []
        await tap('frameRack button', 1)
        await shot('chest')
        await tap('frameRack button', 3)
        await shot('face')
        const facial = await p.evaluate(() => {
          const a = nightline.garage.inspecting
          const face = a.head.getObjectByName('Haesol • face')
          const eyes = a.head.getObjectByName('Haesol • corneas')
          const lips = a.head.getObjectByName('Haesol • articulation')
          const pose = (jaw, round, spread, blink) => {
            a.update(0.016, 0, 0, false, 0, 0, 0, blink, { voice: { drive: 1, jaw, round, spread } })
            return [...face.morphTargetInfluences]
          }
          const seal = pose(0, 0, 0, 1)
          const hidden = !eyes.visible
          const open = pose(0.94, 0.03, 0.11, 0),
            circle = pose(0.36, 1, 0, 0),
            wide = pose(0.33, 0, 0.93, 0)
          const linked = wide.every((x, i) => x === lips.morphTargetInfluences[i])
          return {
            seal,
            open,
            circle,
            wide,
            hidden,
            linked,
            vertices: face.geometry.attributes.position.count,
          }
        })
        assert.ok(facial.hidden && facial.linked)
        assert.ok(Math.abs(facial.seal[5] + facial.seal[6] - 1) < 0.0001)
        assert.deepEqual(facial.open.slice(2, 5), [0.94, 0.03, 0.11])
        assert.deepEqual(facial.circle.slice(2, 5), [0.36, 1, 0])
        assert.deepEqual(facial.wide.slice(2, 5), [0.33, 0, 0.93])
        await tap('frameRack button', 4)
        await shot('eyes')
        await tap('frameRack button', 0)
        await tap('paceRack button', 1)
        await shot('walk', 590)
        if (!mobile) {
          const r = await p.locator('#turntable').boundingBox()
          const x = r.x + r.width * 0.19,
            y = r.y + r.height * 0.41
          const turn = async (d) => {
            await p.mouse.move(x, y)
            await p.mouse.down()
            await p.mouse.move(x + d, y)
            await p.mouse.up()
          }
          await turn(144)
          await shot('side')
          await tap('paceRack button', 2)
          await shot('run', 480)
          await tap('paceRack button', 3)
          await shot('jump', 880)
          await tap('paceRack button', 0)
          await turn(174)
          await shot('back', 540)
          await turn(-256)
          await tap('frameRack button', 3)
          await shot('three')
          await turn(105)
          await shot('profile')
          await turn(-190)
          await shot('front')
          const metric = await p.evaluate(() => {
            const a = nightline.garage.inspecting
            const s = a.root.getObjectByName('Haesol • field suit')
            const g = s.geometry.attributes.position
            const feet = [[], []],
              pt = a.root.position.clone()
            for (let i = 0; i < g.count; i++) {
              if (g.getY(i) < 0.03) feet[Number(g.getX(i) < 0)].push(i)
            }
            const stats = []
            for (const speed of [0, 2.35, 6.35, -1.6]) {
              let low = 1,
                high = -1,
                frames = 0
              for (let k = 0; k < 120; k++) {
                a.update(1 / 60, speed, 0, false)
                if (k < 42) continue
                a.root.updateMatrixWorld(true)
                const matrix = a.root.matrixWorld.clone().invert().multiply(s.matrixWorld)
                for (let side = 0; side < 2; side++) {
                  const leg = a.sides[side]
                  if (!leg.pose.support && speed !== 0) continue
                  let y = 1
                  for (const index of feet[side])
                    y = Math.min(y, s.getVertexPosition(index, pt).applyMatrix4(matrix).y)
                  low = Math.min(y, low)
                  high = Math.max(y, high)
                  frames++
                }
              }
              const mm = (x) => Math.round(x * 1000)
              stats.push({ motion: s.parent.userData.motion, speed, frames, low: mm(low), high: mm(high) })
            }
            return stats
          })
          console.log('soles', metric)
          soles = metric
          assert.deepEqual(
            metric.map((x) => x.motion),
            ['breathing_idle', 'standard_walk', 'standard_run', 'walk_backward']
          )
          assert.ok(metric.every((x) => x.frames > 0 && x.low >= -14 && x.high <= 14))
        }
        if (mobile) {
          await tap('gearRack button', 2)
          assert.ok(await p.evaluate(() => nightline.garage.inspecting.climb))
        }
        await tap('gearRack button', 3)
        assert.ok(await p.evaluate(() => nightline.garage.inspecting.classic))
        await tap('gearRack button', 0)
        await tap('frameRack button', 1)
        await shot('helmet')
        await tap('gearRack button', 1)
        await tap('moodRack button', 3)
        await shot('radio', 560)
        await tap('moodRack button', 4)
        await shot('gaze', 330)
        const area = await p.locator('#turntable').boundingBox()
        for (const side of [1, -1]) {
          const x = area.x + area.width * (0.5 + side * 0.34),
            y = area.y + area.height * (side > 0 ? 0.31 : 0.6)
          if (mobile) await p.touchscreen.tap(x, y)
          else await p.mouse.click(x, y)
          await p.waitForFunction((s) => {
            const a = nightline.garage.inspecting
            const gaze = a.head.getObjectByName('Haesol • corneas').material.uniforms.gaze.value.x
            return s * a.head.rotation.y > 0.15 && s * gaze < -1
          }, side)
          await shot(side === 1 ? 'look-right' : 'look-left', 285)
        }
        if (!mobile) {
          await tap('inspectMode')
          await tap('carView button', 5)
          await shot('driver', 480)
          await tap('carView button', 6)
          await shot('wheel', 360)
          await tap('inspectMode')
          await tap('gearRack button', 1)
        }
        await tap('gearApply')
        await p.waitForFunction(() => !nightline.garage.open && !nightline.info().paused)
        if (mobile) await tap('use')
        else await p.keyboard.press('e')
        await p.waitForFunction(
          () => nightline.game.walk && nightline.walker.root.getObjectByName('Haesol • field suit')?.visible
        )
        const motion = (id) =>
          p.waitForFunction(
            (id) => nightline.walker.root.getObjectByName('Haesol • Nightline 219')?.userData.motion === id,
            id
          )
        await motion('breathing_idle')
        await shot('street')
        if (!offline) assert.equal(requests.length, 1)
        else assert.equal(requests.length, 0)
        const cdp = mobile ? await p.context().newCDPSession(p) : null
        const points = []
        const down = async (key, id) => {
          if (!mobile) return p.keyboard.down(key)
          const box = await p.locator('#' + id).boundingBox()
          assert.ok(box)
          points.push({
            x: box.x + box.width * 0.5,
            y: box.y + box.height * (id === 'stick' ? 0.052 : 0.5),
            id: points.length + 1,
          })
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points })
        }
        await down('w', 'stick')
        await motion('standard_walk')
        await down('Space', 'hand')
        await motion('standard_run')
        await shot('dash', 200)
        await down('Shift', 'turbo')
        await motion('running_jump')
        await shot('air', 95)
        if (mobile) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
        else for (const key of ['Shift', 'Space', 'w']) await p.keyboard.up(key)
        await p.waitForFunction(() => !nightline.game.jump && nightline.game.speed < 0.1)
        if (!mobile) {
          await p.keyboard.down('s')
          await motion('walk_backward')
          await p.keyboard.up('s')
        }
        await motion('breathing_idle')
        const gear = await p.evaluate(() => [
          nightline.game.helmet,
          nightline.game.climb,
          nightline.game.classic,
        ])
        assert.deepEqual(gear, [false, false, false])
        assert.deepEqual(errors, [])
        checks.push({
          width,
          height,
          offline: !!offline,
          ...facts,
          facial,
          requests: requests.length,
          soles,
          streetJump: true,
        })

        console.log('passed', width)
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
  }
}
