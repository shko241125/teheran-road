import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
const quick = process.argv.includes('--quick'),
  live = process.argv.includes('--live')
export async function labQA({ browser, checks }) {
  const server = createFileServer('play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  mkdirSync('.tools/lab', { recursive: true })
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
        if (/\/characters\/han_isol\.glb/.test(r.url())) requests.push(r.url())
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
        await p.screenshot({ type: 'jpeg', quality: 96, path: '.tools/lab/' + id + '-' + width + '.jpg' })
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
          await tap('labBtn')
        } else await p.goto(url + '?qa&studio=lab')
        await p.waitForFunction(
          () =>
            window.nightline?.garage.inspecting?.uniform === 'ready' &&
            nightline.garage.inspecting.model?.getObjectByName('Isol • face')
        )
        await p.evaluate(() => document.fonts.ready)
        const next = () =>
          p.evaluate(
            () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))
              )
          )
        const slider = async (id, value) => {
          await p.locator('#lab' + id).evaluate((e, v) => {
            e.value = v
            e.dispatchEvent(new Event('input'))
          }, value)
          await next()
        }
        const tab = (i) => tap('labTabs button', i)
        const orbit = (i) => tap('orbitRack button', i)
        const outfit = () => p.evaluate(() => JSON.parse(localStorage.getItem('blackout-prefs'))?.outfit)
        const shown = () =>
          p.evaluate(() => {
            const root = nightline.garage.inspecting.root
            const part = (name) => root.getObjectByName('Isol • ' + name)
            const suit = part('field suit')
            const active = []
            for (const key of ['field suit', 'sport', 'tee', 'base', 'leggings', 'denim', 'skirt']) {
              const mesh = part(key)
              if (!mesh?.visible) continue
              active.push(key)
              if (!mesh.geometry.attributes.position.array.every(Number.isFinite))
                throw Error(key + ' has invalid vertices')
              if (key === 'skirt' || mesh === suit) continue
              if (mesh.skeleton !== suit.skeleton) throw Error('changed rig')
              const { skinIndex: b, skinWeight: w } = mesh.geometry.attributes
              if (!b.array.every((id) => id < suit.skeleton.bones.length)) throw Error('unknown joint')
              for (let i = 0; i < w.count; i++)
                if (Math.abs(w.getX(i) + w.getY(i) - 1) > 0.00001) throw Error('skin sum')
            }
            return active
          })
        await shot('portrait')
        await slider('Turn', 40)
        await slider('Nod', -13)
        await slider('Jaw', 61)
        await slider('Gaze', 75)
        await slider('Light', 135)
        assert.ok(
          await p.evaluate(() => {
            const a = nightline.garage.inspecting.head
            const face = nightline.garage.inspecting.model.getObjectByName('Isol • face')
            return (
              a.rotation.y > 0.56 &&
              a.rotation.x < -0.18 &&
              face.morphTargetInfluences[face.morphTargetDictionary.open] > 0.49
            )
          })
        )
        await tap('labReset')
        await orbit(3)
        await shot('neck')
        await orbit(2)
        await shot('back')
        await orbit(0)
        await tab(1)
        await tap('scanLook')
        const scan = await p.evaluate(() => {
          const obj = nightline.garage.inspecting
          const bounds = []
          for (let i = 0; i < 120; i++) {
            obj.update(1 / 30, 0, 0, false, 0, 0, 0, 0, { lab: { scan: i / 30, gaze: 0, turn: 0, nod: 0 } })
            bounds.push(obj.head.rotation.y)
          }
          return [
            obj.model.userData.motion,
            ...[Math.min(...bounds), Math.max(...bounds)].map((v) => Math.round((v * 180) / Math.PI)),
          ]
        })
        assert.equal(scan[0], 'scan')
        assert.ok(scan[1] < -22 && scan[2] > 22)
        await shot('scan', 500)
        await tap('poseHold')
        const turn = () => p.evaluate(() => nightline.garage.inspecting.head.rotation.y)
        const yaw = await turn()
        await p.waitForTimeout(180)
        assert.equal(yaw, await turn())
        await tap('poseStep')
        await next()
        assert.notEqual(yaw, await turn())
        await tap('poseHold')
        await tap('scanLook')
        await tap('ridePose')
        for (const phase of ['enter_car', 'drive', 'exit_car'])
          await p.waitForFunction(
            (phase) => nightline.garage.inspecting.model.userData.motion === phase,
            phase
          )
        await tap('ridePose')
        await tab(2)
        await tap('baseSet')
        assert.deepEqual(await shown(), ['sport', 'base'])
        await shot('sports')
        for (const [index, key] of ['leggings', 'denim', 'skirt'].entries()) {
          await tap('bottomRack button', index + 1)
          for (const [t, name] of ['sport', 'tee'].entries()) {
            await tap('topRack button', t)
            assert.deepEqual(await shown(), key === 'skirt' ? [name, 'base', 'skirt'] : [name, key])
          }
          await shot(key)
        }
        await tab(1)
        await tap('paceRack button', 1)
        await orbit(1)
        await shot('walk', 510)
        await tap('paceRack button', 2)
        await shot('run', 455)
        assert.deepEqual(await shown(), ['tee', 'base', 'skirt'])
        await tab(2)
        await tap('uniformSet')
        assert.deepEqual(await shown(), ['field suit'])
        await tap('topRack button', 1)
        assert.deepEqual(await shown(), ['tee', 'base'])
        await tap('bottomRack button', 2)
        await tap('gearApply')
        await p.waitForFunction(() => !nightline.garage.open && !nightline.info().paused)
        assert.deepEqual(await outfit(), { top: 'tee', bottom: 'denim' })
        if (mobile) await tap('use')
        else await p.keyboard.press('e')
        await p.waitForFunction(
          () => nightline.game.walk && nightline.walker.root.getObjectByName('Isol • denim')?.visible
        )
        // The street witness has an independent GLB. Navigating to the
        // closet while its images are decoding aborts those blob URLs.
        await p.waitForFunction(() => nightline.actors.current?.id === 'doha')
        const witnessMaps = await p.evaluate(() => {
          const maps = new Set()
          nightline.actors.current.root.traverse((obj) => {
            for (const texture of [obj.material?.map, obj.material?.normalMap])
              if (texture?.image?.width > 0) maps.add(texture.image)
          })
          return maps.size
        })
        assert.equal(witnessMaps, 6)
        await shot('street')
        if (mobile) await tap('use')
        else await p.keyboard.press('e')
        await p.waitForFunction(() => {
          const rig = nightline.vehicle.root.getObjectByName('Isol • driver')
          return !nightline.game.walk && rig?.parent.visible && rig.getObjectByName('Isol • denim')?.visible
        })
        assert.ok(
          await p.evaluate(() => {
            const body = nightline.vehicle.root.getObjectByName('Isol • driver')
            const driver = body.getObjectByName('Isol • face')
            const player = nightline.walker.model.getObjectByName('Isol • face')
            return (
              driver.skeleton !== player.skeleton &&
              driver.geometry === player.geometry &&
              !nightline.scene.getObjectByName('cast-han_isol')
            )
          })
        )
        assert.equal(requests.length, offline ? 0 : 1)
        if (width === 1400) {
          await p.goto(url + '?qa&studio=closet')
          await p.waitForFunction(() => window.nightline?.garage.inspecting?.uniform === 'ready')
          assert.deepEqual(await shown(), ['tee', 'denim'])
          await tap('baseSet')
          await tap('carBack')
          assert.deepEqual(await outfit(), { top: 'tee', bottom: 'denim' })
        }
        assert.deepEqual(errors, [])
        checks.push({
          width,
          height,
          offline: !!offline,
          scan,
          combinations: 8,
          driverTransfer: true,
          witnessMaps,
          street: ['tee', 'denim'],
          ...(width === 1400 ? { reload: true, cancel: true } : {}),
        })
        console.log('Lab passed', width, scan)
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
  }
}
