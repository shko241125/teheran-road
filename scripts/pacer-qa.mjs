import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { rideNames } from '../src/ride.js'
import { padPoint, dispatch } from './touch-points.mjs'
import { guest } from '../src/pace.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const launch = 'https://shko241125.github.io/teheran-road/play/'
const live = process.argv.includes('--live')
const draft = process.argv.includes('--layout')
const tag = process.argv.find((v) => /^--tag=[a-z0-9-]+$/.test(v))?.slice(6) || 'pacer36'
const sizes = [
  [1410, 850, 0],
  [390, 844, 1],
  [568, 320, 2],
  [320, 568, 0],
  [844, 390, 1],
  [768, 1024, 2],
]
const ready = () =>
  window.nightline?.game?.pace && document.querySelector('#loading').hidden && nightline.west.current
async function read(p) {
  return p.evaluate(() => {
    const { game: g, scene, info } = nightline
    const ghost = scene.getObjectByName('Eastbound recording')
    const rect = (s) => {
      const el = document.querySelector(s)
      if (!el || !el.getClientRects().length) return null
      const { x, y, width, height } = el.getBoundingClientRect()
      return [x, y, width, height].map(Math.round)
    }
    return {
      id: g.vehicleId,
      gates: g.gate,
      hits: g.hits,
      score: g.score,
      time: g.time,
      total: g.pace?.rival.total,
      url: g.pace?.key?.length,
      hasTrail: g.pace?.hasTrail,
      kind: g.pace?.rival.kind,
      hidden: g.pace?.hide,
      speed: g.speed,
      z: g.z,
      delta: g.pace?.delta,
      road: info(),
      stage: g.stage,
      profile: g.paint[g.vehicleId],
      ghost: ghost ? [ghost.visible, ghost.geometry.attributes.position.count, ghost.position.z] : null,
      target: rect('#target'),
      intro: rect('#paceIntro'),
      best: rect('#paceBest'),
      mission: rect('#mission'),
      stick: rect('#stick'),
      button: rect('#use'),
      share: rect('#paceShare'),
      retry: rect('#paceRetry'),
      result: rect('#outcome'),
      width: document.documentElement.scrollWidth,
    }
  })
}

// Use the same input surface as a real visitor at launch. For repeatable
// long trips advance the normal session in batches with discrete controls.
async function hop(p, at) {
  return p.evaluate((target) => {
    const { game: g, center } = nightline
    let next = 0
    for (let i = 0; i < 15000 && g.stage === 5 && g.z < target; i++) {
      let turn = 0
      if (i >= next && g.speed > 19) {
        const lane = g.lane ?? g.x - center(g.z)
        const to = g.objective.z - g.z
        const wanted = g.objective.x - center(g.objective.z)
        if (Math.abs(wanted - lane) > 2.65 && to < 205) turn = Math.sign(lane - wanted)
        else if (to > 125 && g.speed < 48) turn = lane < -7 ? -1 : 1
        next = i + 15
      }
      g.update({ gas: 1, turn })
    }
    return g.z
  }, at)
}
export async function pacerQA({ browser, checks }) {
  const server = createFileServer(resolve(root, 'play'))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live ? launch : 'http://127.0.0.1:' + server.address().port + '/'
  const series = []
  try {
    for (const [w, h, id] of live || draft ? sizes.slice(0, 3) : sizes) {
      const touch = w < 1000,
        offline = !draft && !live && w === 768
      const dest = offline ? pathToFileURL(resolve(root, 'Nightline.html')).href : base
      const p = await browser.newPage({
        viewport: { width: w, height: h },
        deviceScaleFactor: 1,
        hasTouch: touch,
        isMobile: touch,
      })
      const errors = []
      const stamp = { w, h, id, touch, offline, errors }
      series.push(stamp)
      p.setDefaultTimeout(13000)
      p.on('pageerror', (e) => {
        console.log(e.stack?.slice(0, 320))
        errors.push(e.message)
      })
      p.on('console', (m) => {
        if (m.type() === 'error') {
          console.log(m.text().slice(0, 240))
          errors.push(m.text().slice(0, 190))
        }
      })
      const shot = (label) =>
        p.screenshot({
          path: 'docs/screens/' + tag + '-' + w + '-' + label + '.jpg',
          type: 'jpeg',
          quality: 94,
        })
      const tap = (selector) => (touch ? p.locator(selector).tap() : p.locator(selector).click())
      await p.addInitScript(() => {
        window.laps = []
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: {
            writeText: async (text) => {
              if (window.blockCopy) throw Error('Unavailable')
              window.laps.push(text)
            },
          },
        })
      })
      try {
        if (offline) await p.context().setOffline(true)
        const start =
          dest +
          '?mission=pace&ride=' +
          rideNames[id] +
          '&paint=' +
          id +
          (id === 2 ? '&weather=shower&lite=1' : '')
        await p.goto(start + '&qa', { waitUntil: 'commit' })
        await p.waitForFunction(ready, null, { timeout: 30000 })
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(650)
        stamp.start = await read(p)
        assert.equal(stamp.start.id, id)
        assert.equal(stamp.start.time, 0)
        assert.equal(stamp.start.kind, 'line')
        assert.equal(stamp.start.stage, 5)
        const overlap = (a, b) =>
          a &&
          b &&
          Math.min(a[0] + a[2], b[0] + b[2]) > Math.max(a[0], b[0]) + 1 &&
          Math.min(a[1] + a[3], b[1] + b[3]) > Math.max(a[1], b[1]) + 1
        await shot('start')
        for (const id of ['target', 'mission', 'stick', 'button'])
          assert.ok(!overlap(stamp.start.intro, stamp.start[id]), 'intro covers ' + id + ' ' + w)
        const cdp = await p.context().newCDPSession(p)
        if (touch) await dispatch(cdp, 'touchStart', await padPoint(p, 0, 0.79))
        else await p.keyboard.down('w')
        await p.waitForFunction(() => nightline.game.speed > 26)
        if (touch) await dispatch(cdp, 'touchEnd')
        else await p.keyboard.up('w')
        await p.waitForFunction(() => nightline.scene.getObjectByName('Eastbound recording')?.visible)
        await p.waitForTimeout(450)
        stamp.drive = await read(p)
        await shot('shadow')
        if (touch) await tap('#use')
        else await p.keyboard.press('e')
        await p.waitForFunction(() => nightline.game.pace.hide)
        if (touch) await tap('#use')
        else await p.keyboard.press('e')
        await p.waitForFunction(() => !nightline.game.pace.hide)
        await p.waitForFunction(() => !document.querySelector('#toast').classList.contains('show'))
        await hop(p, 225)
        await p.waitForTimeout(320)
        await shot('approach')
        await hop(p, 1194)
        await p.waitForTimeout(240)
        stamp.mid = await read(p)
        assert.ok(stamp.mid.gates >= 4 && stamp.mid.delta !== null)
        await shot('mid')
        await hop(p, 2460)
        await p.waitForTimeout(170)
        await shot('last')
        await hop(p, 2600)
        await p.waitForSelector('#paceShare')
        stamp.end = await read(p)
        console.log(w, stamp.end.id, stamp.end.hits, stamp.end.url, stamp.end.share, stamp.drive.ghost)
        await shot('result')
        for (const key of ['retry', 'best', 'share']) {
          const [x, y, a, b] = stamp.end[key]
          assert.ok(
            x >= -1 && x + a <= w + 1 && y >= -1 && y + b <= h + 1,
            key + ' exceeds viewport at ' + w
          )
        }
        assert.ok(!overlap(stamp.end.share, stamp.end.retry) && !overlap(stamp.end.share, stamp.end.best))
        assert.ok(!stamp.drive.intro)
        await tap('.paceGates button:nth-child(3)')
        assert.equal(await p.locator('.paceGates button:nth-child(3)').getAttribute('aria-pressed'), 'true')
        assert.match(await p.locator('.paceDetail').textContent(), /^3번 /)
        await tap('#paceShare')
        const url = await p.evaluate(() => window.laps[0])
        assert.ok(url.startsWith(launch + '?mission=pace&ride=' + rideNames[id]))
        assert.ok(!new URL(url).searchParams.has('qa'))
        const shared = guest(new URL(url).hash)
        assert.equal(shared.total, Math.round(stamp.end.score * 60))
        stamp.size = url.length
        let shorter
        if (stamp.end.hasTrail) {
          await tap('#shareTrace')
          await tap('#paceShare')
          const short = await p.evaluate(() => window.laps.at(-1))
          assert.ok(short.length < 180)
          const reduced = guest(new URL(short).hash)
          assert.equal(reduced.frames, null)
          assert.deepEqual(reduced.splits, shared.splits)
          stamp.short = short.length
          shorter = new URL(short)
          await tap('#shareTrace')
        }
        await p.evaluate(() => (window.blockCopy = true))
        await tap('#paceShare')
        await p.waitForSelector('#publicAddress')
        assert.equal(await p.locator('#publicAddress').inputValue(), url)
        await shot('manual')
        if (stamp.end.hasTrail) {
          await tap('#shareTrace')
          assert.ok(!(await p.locator('#publicAddress').isVisible()))
          assert.equal(await p.locator('#paceShare').textContent(), '짧은 링크 복사')
        }
        await tap('#paceBest')
        await p.waitForFunction(ready)
        stamp.best = await read(p)
        assert.equal(stamp.best.kind, 'best')
        assert.equal(stamp.best.time, 0)
        await shot('best')
        if (!draft) {
          const next = new URL(url)
          await p.goto(dest + next.search + '&qa' + next.hash, { waitUntil: 'commit' })
          await p.waitForFunction(ready, null, { timeout: 30000 })
          await p.waitForFunction(() => nightline.game.pace?.rival.kind === 'friend')
          stamp.friend = await read(p)
          assert.equal(stamp.friend.kind, 'friend')
          assert.equal(stamp.friend.total, shared.total)
          assert.equal(stamp.friend.id, id)
          assert.equal(stamp.friend.profile, id)
          await shot('friend')
          const friend = await browser.newPage({
            viewport: { width: w, height: h },
            deviceScaleFactor: 1,
            hasTouch: touch,
            isMobile: touch,
          })
          try {
            if (offline) await friend.context().setOffline(true)
            await friend.goto(dest + next.search + '&qa' + next.hash, { waitUntil: 'commit' })
            await friend.waitForFunction(ready, null, { timeout: 30000 })
            const fresh = await read(friend)
            assert.equal(fresh.kind, 'friend')
            assert.equal(fresh.total, shared.total)
            assert.equal(fresh.id, id)
            stamp.newTab = fresh.kind
            if (shorter) {
              await friend.goto(dest + shorter.search + '&qa' + shorter.hash, { waitUntil: 'commit' })
              await friend.waitForFunction(
                () => nightline.game.pace?.rival.kind === 'friend' && !nightline.game.pace.rival.frames
              )
              const brief = await read(friend)
              assert.equal(brief.total, shared.total)
              assert.equal(brief.time, 0)
              assert.equal(brief.id, id)
              stamp.shortened = brief.total
              await friend.waitForFunction(() =>
                document.getElementById('paceIntro').textContent.includes('게이트마다')
              )
              await friend.screenshot({
                path: 'docs/screens/' + tag + '-' + w + '-short.jpg',
                type: 'jpeg',
                quality: 92,
              })
            }
          } finally {
            await friend.close()
          }
        }
        assert.deepEqual(errors, [])
      } catch (e) {
        await shot('failure').catch(() => {})
        console.error(w, e.message.slice(0, 240))
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(series, null, 2) + '\n')
  }
  checks.push(
    'Ten gates, shadow rendering and visibility, score links, blocked clipboard, best replay and incoming challenge'
  )
}
