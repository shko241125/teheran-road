import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { mkdirSync } from 'node:fs'
import { build } from 'esbuild'
const quick = process.argv.includes('--quick'),
  live = process.argv.includes('--live')
export async function boriQA({ browser, checks }) {
  const driver = (
    await build({
      entryPoints: ['scripts/rescue-driver.mjs'],
      write: false,
      format: 'iife',
      globalName: 'dogTest',
      bundle: true,
      minify: true,
    })
  ).outputFiles[0].text
  const server = createFileServer('play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  mkdirSync('.tools/bori', { recursive: true })
  try {
    for (const [width, height, offline] of [
      [1360, 820],
      [390, 844],
      [568, 320],
      [1280, 800, true],
    ]) {
      if ((quick && width !== 1360) || (live && (offline || width === 568))) continue
      const mobile = width < 1000
      const p = await browser.newPage({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile })
      const errors = [],
        models = []
      p.on('request', (req) => {
        const stage = req.url().match(/\/(puppy|yellow-coat)-[A-Z0-9]+\.js/)
        if (stage) models.push(stage[1])
      })
      p.setDefaultTimeout(live ? 50000 : 15000)
      p.on('pageerror', (e) => {
        console.log(e.message, e.stack?.slice(0, 350))
        errors.push(e.message)
      })
      p.on('console', (m) => {
        if (['error', 'warning'].includes(m.type())) console.log(m.type(), m.text().slice(0, 390))
        if (m.type() === 'error') errors.push(m.text().slice(0, 160))
      })
      const tap = (id) => (mobile ? p.locator('#' + id).tap() : p.locator('#' + id).click())
      const shot = async (id) => {
        await p.waitForTimeout(285)
        await p.screenshot({ type: 'jpeg', quality: 96, path: '.tools/bori/' + id + '-' + width + '.jpg' })
      }
      const ready = async () => {
        await p.waitForFunction(
          () =>
            document.querySelector('#castSheet').open &&
            (!document.getElementById('castMeet').disabled || !document.getElementById('castRetry').hidden)
        )
        assert.ok(await p.locator('#castMeet').isEnabled())
      }
      try {
        if (offline) await p.context().setOffline(true)
        const url = offline ? pathToFileURL(resolve('Nightline.html')).href : base
        if (width === 1360) {
          await p.goto(url + '?qa')
          await p.waitForFunction(() => window.nightline?.kit?.current)
          await tap('menu')
          assert.deepEqual(models, [])
          await tap('boriBtn')
        } else await p.goto(url + '?qa&studio=bori')
        await ready()
        if (!offline) assert.deepEqual(models, ['puppy'])
        await shot('sit')
        await tap('castZoom')
        await shot('face')
        await tap('castFull')
        await tap('castWalk')
        if (!mobile) {
          const r = await p.locator('#castFrame').boundingBox()
          const x = r.x + r.width / 2,
            y = r.y + r.height / 2
          await p.mouse.move(x, y)
          await p.mouse.down()
          await p.mouse.move(x + 130, y)
          await p.mouse.up()
        }
        await shot('walk')
        await tap('castNext')
        await ready()
        if (!offline) assert.deepEqual(models, ['puppy', 'yellow-coat'])
        await shot('together')
        await tap('castZoom')
        await shot('friend')
        await tap('castFull')
        await tap('castMeet')
        await p.waitForFunction(() => nightline.game.stage === 6 && !nightline.info().paused)
        await shot('start')
        await p.addScriptTag({ content: driver })
        const advance = async (target) =>
          assert.equal(
            await p.evaluate((target) => {
              const g = nightline.game,
                r = g.rescue,
                next = dogTest.dogPilot('calm')
              for (let i = 0; i < 60 * 165; i++) {
                if (
                  target === r.phase ||
                  (target === 'near' &&
                    r.phase === 'trail' &&
                    g.walk &&
                    Math.hypot(g.x - r.dog.x, g.z - r.dog.z) < 2.65)
                )
                  return true
                const input = next(g)
                if (input.action) g.action()
                g.update(input)
              }
              return r.phase
            }, target),
            true
          )
        await advance('near')
        await p.waitForFunction(() => nightline.scene.getObjectByName('Bori')?.visible)
        await shot('trail')
        const dog = await p.evaluate(() => {
          const actor = nightline.scene.getObjectByName('Bori')
          const skin = actor.getObjectByName('Sable double coat')
          const sk = skin.skeleton
          const feet = sk.bones.filter((b) => b.name.endsWith('paw'))
          const heights = feet.map((b) => b.getWorldPosition(b.position.clone()).y - actor.position.y)
          const weights = skin.geometry.attributes.skinWeight.array
          let errors = 0
          for (let j = 0; j < weights.length; j += 4)
            if (weights[j] + weights[j + 1] + weights[j + 2] + weights[j + 3] !== 255) errors++
          return {
            bones: sk.bones.length,
            feet: heights,
            vertices: skin.geometry.attributes.position.count,
            triangles: skin.geometry.index.count / 3,
            coat: actor.getObjectByName('Guard hairs').geometry.attributes.position.count / 3,
            errors,
          }
        })
        console.log('bone checks', dog)
        assert.equal(dog.bones, 27)
        assert.equal(dog.errors, 0)
        assert.equal(dog.feet.length, 4)
        assert.ok(dog.feet.every((v) => Math.abs(v - 0.043) < 0.003))
        if (mobile) await tap('use')
        else await p.keyboard.press('e')
        await p.waitForFunction(() => nightline.game.rescue.phase === 'comfort')
        await p.waitForTimeout(700)
        await shot('greet')
        await advance('heel')
        await advance('reunion')
        await p.waitForFunction(() => nightline.scene.getObjectByName('Layla • Bori’s guardian')?.visible)
        await shot('arrive')
        await p.waitForFunction(() => nightline.game.rescue.reunion > 3.0)
        await shot('home')
        const joints = await p.evaluate(() => {
          let n = 0
          nightline.scene.getObjectByName('Layla • Bori’s guardian').traverse((b) => {
            if (b.isBone) n++
          })
          const root = nightline.scene.getObjectByName('Layla • Bori’s guardian')
          const ys = {}
          root.traverse((b) => {
            if (!b.isBone) return
            const name = b.name.replace(/^mixamorig:?/, '')
            if (!['RightLeg', 'LeftToeBase', 'RightHand', 'Head'].includes(name)) return
            ys[name] = b.getWorldPosition(root.position.clone()).y - root.position.y
          })
          return { count: n, ...ys }
        })
        assert.equal(joints.count, 52)
        assert.ok(joints.RightLeg > 0.04 && joints.RightLeg < 0.14, JSON.stringify(joints))
        assert.ok(Math.abs(joints.LeftToeBase) < 0.035, JSON.stringify(joints))
        assert.ok(joints.RightHand > 0.68 && joints.RightHand < 0.95, JSON.stringify(joints))
        assert.ok(joints.Head > 1 && joints.Head < 1.22, JSON.stringify(joints))
        await p.waitForFunction(() => document.getElementById('panel').open)
        assert.ok(await p.evaluate(() => (nightline.game.earned & 768) === 768))
        assert.deepEqual(errors, [])
        checks.push({ width, height, offline: !!offline, dog, joints, completed: true })
        console.log('passed', width)
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
  }
}
