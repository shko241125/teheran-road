import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { cast } from '../src/cast-list.js'
import { createFileServer } from './http.mjs'

const quick = process.argv.includes('--quick')
const live = process.argv.includes('--live')
const shots = '.tools/cast-shots'
export async function castQA({ browser, checks }) {
  mkdirSync(shots, { recursive: true })
  const server = createFileServer('play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  try {
    for (const [width, height, offline] of [
      [1360, 820],
      [390, 844],
      [568, 320],
      [320, 568],
      [1280, 800, true],
    ]) {
      if ((quick && offline) || (live && ![1360, 390].includes(width))) continue
      const mobile = width < 1200
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: mobile,
        isMobile: mobile,
      })
      const errors = [],
        requests = []
      p.on('pageerror', (e) => {
        errors.push(e.message)
        console.log(e.message, e.stack?.slice(0, 170))
      })
      p.on('console', (e) => {
        if (e.type() === 'error' || e.text().includes('PropertyBinding')) {
          errors.push(e.text())
          console.log(e.text().slice(0, 340))
        }
      })
      p.on('request', (req) => {
        if (req.url().includes('.glb') && !req.url().includes('han_isol.glb')) requests.push(req.url())
      })
      p.setDefaultTimeout(live ? 45000 : 15000)
      const shot = async (label) => {
        await p.waitForTimeout(320)
        await p.screenshot({ path: shots + '/' + label + '.jpg', quality: 95 })
      }
      const tap = async (id) => (mobile ? p.locator('#' + id).tap() : p.locator('#' + id).click())
      const ready = async (id) => {
        await p.waitForFunction(
          (id) =>
            window.nightline?.actors.current?.id === id && !document.querySelector('#castMeet').disabled,
          id
        )
        await p.evaluate(() => document.fonts.ready)
      }
      try {
        if (offline) await p.context().setOffline(true)
        const src = offline ? pathToFileURL(resolve('Nightline.html')).href : base
        if (width === 1360 && !live) {
          // No model transfer on a normal drive. Leaving the car on the
          // starting block streams Isol even without using the viewer.
          await p.goto(src + '?qa')
          await p.waitForFunction(
            () => window.nightline?.kit.current && document.querySelector('#loading').hidden
          )
          assert.equal(requests.length, 0)
          await p.keyboard.press('e')
          await p.waitForFunction(() => nightline.scene.getObjectByName('cast-doha')?.visible)
          await p.keyboard.press('j')
          await p.waitForSelector('#castSheet:visible')
        } else await p.goto(src + '?qa&studio=cast')
        await ready('doha')
        assert.equal(requests.length, offline ? 0 : 1)
        const controls = await p.evaluate(() => {
          const elements = [
            'castFull',
            'castZoom',
            'castWalk',
            'castPrev',
            'castNext',
            'castBack',
            'castMeet',
          ]
          return elements.filter((id) => {
            const el = document.getElementById(id),
              r = el.getBoundingClientRect()
            return (
              r.top < 0 ||
              r.left < 0 ||
              r.right > innerWidth ||
              r.bottom > innerHeight ||
              !el.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))
            )
          })
        })
        assert.deepEqual(controls, [])
        console.log('viewer', width)
        await shot('doha-' + width)
        await tap('castZoom')
        await shot('face-' + width)
        await tap('castFull')
        if (width === 1360) {
          const r = await p.locator('#castFrame').boundingBox()
          const x = r.x + r.width / 2,
            y = r.y + r.height / 2
          await p.mouse.move(x, y)
          await p.mouse.down()
          await p.mouse.move(x + 90, y)
          await p.mouse.up()
          await p.waitForFunction(() => nightline.actors.current.root.rotation.y > 0.8)
        }
        await tap('castWalk')
        await p.waitForTimeout(340)
        await tap('castWalk')
        const ids = !quick && width === 1360 ? cast : cast.slice(0, 2)
        for (const [index, person] of ids.entries()) {
          if (index) {
            if (mobile) await tap('castNext')
            else await p.keyboard.press('ArrowRight')
            await ready(person.id)
          }
          if (index === 1 || (width === 1360 && index > 1)) await shot(person.id + '-' + width)
          assert.equal(await p.innerText('#castName'), person.name)
          if (width === 1360) {
            await tap('castZoom')
            await shot('portrait-' + person.id)
          }
          await tap('castMeet')
          await p.waitForFunction(
            (id) =>
              nightline.game.walk &&
              nightline.game.stage === 4 &&
              nightline.scene.getObjectByName('cast-' + id)?.visible &&
              !document.getElementById('streetLine').hidden,
            person.id
          )
          assert.equal(await p.innerText('#streetLine b'), person.name)
          assert.equal(await p.innerText('#streetLine span'), person.line)
          const state = await p.evaluate(() => {
            const { game, actors, scene, blocked } = nightline
            const { root } = actors.current
            let joints = 0,
              targets = 0
            root.traverse((n) => {
              if (n.isSkinnedMesh) {
                joints = n.skeleton.bones.length
                targets = Math.max(targets, n.morphTargetInfluences?.length || 0)
              }
            })
            return {
              joints,
              targets,
              clear: !blocked(game.x, game.z, 0.36),
              visible: scene.children.filter((n) => n.name.startsWith('cast-')).length,
            }
          })
          assert.deepEqual(state, { joints: 52, targets: 9, clear: true, visible: 1 })
          assert.ok(
            await p.evaluate(() => {
              const a = document.getElementById('streetLine').getBoundingClientRect()
              return ['mapblock', 'menu'].every((id) => {
                const b = document.getElementById(id).getBoundingClientRect()
                return a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom
              })
            })
          )
          await shot('street-' + person.id + '-' + width)
          await tap('menu')
          await tap('castBtn')
          await ready(person.id)
        }
        await tap('castBack')
        await p.waitForFunction(
          () => !nightline.info().paused && !document.getElementById('castSheet').open
        )
        if (width === 1360 && !live) {
          await p.goto(base + '?qa&studio=cast&person=ian')
          await ready('ian')
          await p.keyboard.press('Escape')
          await p.waitForFunction(
            () => !nightline.info().paused && !document.getElementById('castSheet').open
          )
          assert.equal(await p.evaluate(() => nightline.game.stage), 0)
          assert.equal(await p.evaluate(() => nightline.game.walk), false)
        }
        assert.deepEqual(errors, [])
        checks.push({
          width,
          height,
          offline: !!offline,
          met: ids.map((p) => p.id),
          requests: requests.length,
        })
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
  }
}
