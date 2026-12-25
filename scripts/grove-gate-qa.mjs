// A pending map, operator and planting module belong to one command.
// A cancel must not transport the player when a pending resource finishes.
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const root = fileURLToPath(new URL('../', import.meta.url))
const garden = /\/stages\/grove-scene-[A-Z0-9]+\.js(?:\?|$)/
const expected = JSON.parse(readFileSync(root + 'data/centerfield.json', 'utf8'))
const state = (p) =>
  p.evaluate(() => {
    const n = nightline
    return {
      x: n.game.x,
      z: n.game.z,
      walk: n.game.walk,
      stage: n.game.stage,
      paused: n.info().paused,
      busy: n.kit.busy,
      kit: n.kit.status(),
      garden: n.kit.garden.status(),
      west: n.west.status(),
      panel: document.querySelector('#panel').open,
      visits: n.scene.children.filter((o) => o.name === 'Teheran • Water Clock').length,
    }
  })
export async function groveGateQA({ browser, checks }) {
  const tag = process.argv.find((s) => /^--tag=[\w-]+$/.test(s))?.slice(6) || 'entries34'
  const server = createFileServer(root + 'play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = 'http://127.0.0.1:' + server.address().port + '/?qa'
  const log = []
  try {
    for (const mode of ['late', 'retry', 'inbound', 'direct', 'offline', 'data', 'lite']) {
      const phone = mode !== 'inbound' && mode !== 'data'
      const p = await browser.newPage({
        viewport: phone ? { width: 390, height: 844 } : { width: 1206, height: 748 },
        isMobile: phone,
        hasTouch: phone,
      })
      p.setDefaultTimeout(14600)
      const requests = [],
        failed = [],
        errors = [],
        network = []
      let go
      const latch = new Promise((resolve) => (go = resolve))
      const row = { mode, requests, failed, errors }
      const capture = (s) =>
        p.screenshot({
          path: 'docs/screens/' + tag + '-' + mode + '-' + s + '.jpg',
          type: 'jpeg',
          quality: 93,
        })
      const ready = () =>
        p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
      p.on('pageerror', (e) => errors.push(e.message.slice(0, 139)))
      p.on('request', (r) => {
        if (!/^https?:/.test(r.url())) return
        network.push(r.url())
        if (garden.test(r.url())) requests.push(r.url().split('/').at(-1))
      })
      p.on('requestfailed', (r) => {
        if (garden.test(r.url())) failed.push(r.failure().errorText)
      })
      log.push(row)
      try {
        const direct = mode === 'direct',
          file = mode === 'offline'
        if (['late', 'retry', 'direct', 'inbound'].includes(mode))
          await p.route(
            garden,
            async (route) => {
              if (direct) return route.abort('failed')
              await latch
              if (mode === 'retry') return route.abort('failed')
              await route.continue()
            },
            direct ? {} : { times: 1 }
          )
        if (file) await p.context().setOffline(true)
        const url = file
          ? pathToFileURL(root + 'Nightline.html').href + '?qa'
          : direct
            ? base + '&visit=grove'
            : mode === 'lite'
              ? base + '&visit=grove&lite=1'
              : base
        await p.goto(url, { waitUntil: 'domcontentloaded' })
        if (direct) {
          await p.waitForSelector('#resumeLoad:visible')
          await capture('recover')
          await p.unroute(garden)
          await p.locator('#resumeLoad').tap()
        }
        await ready()
        row.first = await state(p)
        if (!file && !direct && mode !== 'lite') {
          assert.equal(requests.length, 0)
          assert.equal(row.first.garden, 'cold')
        }
        if (file || mode === 'data') {
          if (!file) await p.waitForFunction(() => nightline.west.current)
          await p.locator('#menu').click()
          await p.locator('#credits summary').click()
          if (file)
            await p.waitForFunction(() => document.querySelector('#groveFile').href.startsWith('blob:'))
          const data = await p.evaluate(
            async () => await (await fetch(document.querySelector('#groveFile').href)).json()
          )
          assert.deepEqual(data, expected)
          row.data = { ways: data.ways.length, relations: data.relations.length }
          if (file) assert.equal(network.length, 0)
          else assert.equal(requests.length, 0)
          await p.locator('#resume').click()
          if (file) {
            await p.locator('#menu').tap()
            await p.locator('#groveVisit').tap()
          }
        }
        if (mode === 'inbound') {
          await p.waitForFunction(() => nightline.west.current)
          await p.evaluate(() => {
            const g = nightline.game
            g.newRun(true)
            g.place(1214)
          })
          await p.waitForFunction(() => nightline.kit.garden.status() === 'loading')
          await p.keyboard.down('w')
          await p.waitForFunction(() => nightline.game.speed > 15)
          await p.keyboard.up('w')
          row.approach = await state(p)
          assert.ok(!row.approach.busy && !row.approach.paused)
          await p.evaluate(() => {
            const g = nightline.game
            g.place(535)
            g.s[0] = 51
          })
          await p.waitForSelector('#kitDialog:visible')
          row.boundary = await state(p)
          assert.ok(row.boundary.busy && row.boundary.paused)
          await capture('edge')
          go()
          await p.waitForFunction(() => !nightline.kit.busy)
        }
        if (mode === 'late' || mode === 'retry') {
          await p.locator('#menu').tap()
          row.prior = await state(p)
          await p.locator('#groveVisit').tap()
          await p.waitForSelector('#kitDialog:visible')
          await p.evaluate(() => document.getElementById('groveVisit').click())
          row.blocked = await state(p)
          assert.equal(row.blocked.z, row.prior.z)
          assert.ok(row.blocked.busy && row.blocked.panel && !row.blocked.walk && row.blocked.paused)
          assert.match(await p.locator('#kitName').textContent(), /물시계/)
          await capture('prepare')
          if (mode === 'late') {
            await p.locator('#kitBack').tap()
            go()
            await p.waitForFunction(() => !!nightline.kit.grove.current)
            await p.waitForTimeout(313)
            row.canceled = await state(p)
            assert.ok(!row.canceled.busy && row.canceled.panel && !row.canceled.walk && row.canceled.paused)
            assert.equal(row.canceled.z, row.prior.z)
            await p.locator('#groveVisit').tap()
          } else {
            go()
            await p.waitForSelector('#kitTry:visible')
            await capture('retry')
            await p.locator('#kitTry').tap()
          }
        }
        if (mode !== 'data') {
          await p.waitForFunction(
            () =>
              nightline.scene.getObjectByName('Teheran • Water Clock')?.userData.open &&
              !nightline.info().paused
          )
          await p.waitForTimeout(150)
          if (mode !== 'inbound') await capture('ready')
        }
        row.finish = await state(p)
        if (mode === 'retry') {
          assert.equal(requests.length, 2)
          assert.match(requests[1], /\?retry=1$/)
          assert.equal(failed.length, 1)
        } else if (mode === 'direct') {
          assert.ok(failed.length > 0)
          assert.equal(requests.length, failed.length + 1)
        } else if (file || mode === 'data') assert.equal(requests.length, 0)
        else assert.equal(requests.length, 1)
        if (mode !== 'data') {
          assert.equal(row.finish.walk, mode !== 'inbound')
          assert.ok(!row.finish.busy && !row.finish.paused && row.finish.visits === 1)
        }
        if (file) assert.equal(network.length, 0)
        assert.deepEqual(errors, [])
        console.log(mode, row.finish.garden, requests.length, row.finish.visits)
      } catch (e) {
        console.log(mode, JSON.stringify(row).slice(-670))
        await capture('failed').catch(() => {})
        throw e
      } finally {
        go()
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(log, null, 2) + '\n')
  }
  checks.push(
    'A withheld garden is cancellable, retries with the same version, and never blocks the main road'
  )
}
