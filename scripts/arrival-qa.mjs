import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { loadingShot } from './loading-shot.mjs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Exercise the lazy rig path with a real pending native module. Never
// substitute a fake actor, and keep failed imports visible in the report.
export async function arrivalQA({ browser, checks }) {
  const log = []
  const base = 'http://127.0.0.1:4173/?qa'
  const ready = (page) =>
    page.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden, null, {
      timeout: 14500,
    })
  const state = (page) =>
    page.evaluate(() => ({
      walk: nightline.game.walk,
      paused: nightline.info().paused,
      page: nightline.garage.open,
      kit: nightline.kit.status(),
      wait: nightline.kit.busy,
      car: nightline.game.vehicleId,
      speed: nightline.game.speed,
      mode: nightline.game.stage,
      frames: performance.getEntriesByName('nightline-5').length,
    }))
  const kit = /\/stages\/crew-kit-[A-Z0-9]+\.js(?:\?|$)/
  for (const mode of ['delay', 'cancel', 'retry', 'touchMenu', 'direct', 'offline']) {
    const mobile = mode !== 'cancel' && mode !== 'direct'
    const p = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1256, height: 761 },
      hasTouch: mobile,
      isMobile: mobile,
    })
    const requests = [],
      errors = [],
      failed = []
    p.setDefaultTimeout(11500)
    if (mode === 'direct')
      p.on('request', (r) => {
        if (kit.test(r.url())) console.log('plaza', r.url())
      })
    p.on('pageerror', (e) => errors.push(e.message.slice(0, 120)))
    p.on('request', (r) => {
      if (kit.test(r.url())) requests.push(r.url().slice(base.length - 3))
    })
    p.on('requestfailed', (r) => {
      if (kit.test(r.url())) failed.push(r.failure().errorText)
    })
    let release, seen
    const allow = new Promise((done) => (release = done)),
      seenKit = new Promise((done) => (seen = done))
    if (mode === 'offline') {
      await p.context().setOffline(true)
      await p.goto(pathToFileURL(resolve('Nightline.html')).href + '?qa')
    } else {
      await p.route(
        kit,
        async (route) => {
          seen()
          if (mode === 'direct') return route.abort('failed')
          await allow
          if (mode === 'retry') return route.abort('failed')
          return route.continue()
        },
        mode === 'direct' ? {} : { times: 1 }
      )
      if (mode === 'cancel')
        await p.addInitScript(() =>
          localStorage.setItem('blackout-prefs', JSON.stringify({ car: 2, climb: true }))
        )
      await p.goto(base + (mode === 'direct' ? '&visit=plaza' : ''), { waitUntil: 'commit' })
    }
    if (mode === 'direct') {
      await p.waitForSelector('#resumeLoad:visible')
      assert.match(await p.locator('#loading [role=status]').textContent(), /장비 파일/)
      await loadingShot(p, 'arrival-direct')
      await p.unroute(kit)
      await p.locator('#resumeLoad').click()
      await ready(p)
      await p.waitForFunction(() => nightline.game.walk && nightline.walker)
    } else {
      await ready(p)
      if (mode !== 'offline') {
        await p.waitForFunction(() => nightline.kit.status() === 'loading')
        await seenKit
      }
      if (mode === 'offline') {
        await p.locator('#use').tap()
        await p.waitForFunction(() => nightline.game.walk && nightline.walker)
        assert.equal(requests.length, 0)
      } else {
        const prior = await state(p)
        assert.equal(prior.walk, false)
        assert.equal(prior.paused, false)
        if (mode === 'cancel') {
          assert.equal(prior.car, 2)
          await p.keyboard.down('w')
          await p.waitForFunction(() => nightline.game.speed > 21)
          await p.keyboard.up('w')
          await p.keyboard.press('h')
        } else if (mode === 'touchMenu') {
          await p.locator('#menu').tap()
          await p.locator('#operatorBtn').tap()
        } else await p.locator('#use').tap()
        await p.waitForSelector('#kitDialog:visible')
        const waiting = await state(p)
        console.log(mode, waiting)
        assert.ok(waiting.wait && waiting.paused && !waiting.walk)
        await loadingShot(p, 'arrival-' + mode)
        if (mode === 'cancel') {
          await p.keyboard.press('Escape')
          await p.waitForSelector('#kitDialog', { state: 'hidden' })
          release()
          await p.waitForFunction(() => nightline.kit.current)
          await p.waitForTimeout(244)
          const after = await state(p)
          assert.ok(!after.walk && !after.paused && !after.page && !after.wait)
          assert.equal(after.car, 2)
          await p.keyboard.press('h')
          await p.waitForFunction(() => nightline.garage.inspecting?.climb)
        } else {
          await p.keyboard.press('e')
          release()
          if (mode === 'retry') {
            await p.waitForSelector('#kitTry:visible')
            await loadingShot(p, 'arrival-recover')
            await p.locator('#kitTry').tap()
          }
          if (mode === 'touchMenu') await p.waitForFunction(() => nightline.garage.inspecting)
          else await p.waitForFunction(() => nightline.game.walk && nightline.walker)
        }
      }
    }
    const finish = await state(p)
    assert.deepEqual(errors, [])
    assert.equal(finish.frames, 1)
    assert.equal(finish.kit, 'ready')
    assert.equal(finish.wait, false)
    if (mode === 'retry') {
      assert.equal(requests.length, 2)
      assert.match(requests[1], /[?]retry=1$/)
    } else if (mode !== 'direct' && mode !== 'offline') assert.equal(requests.length, 1)
    if (mode === 'delay' || mode === 'direct') {
      await p.waitForFunction(() => nightline.walker?.root.visible)
      await p.waitForTimeout(530)
      await loadingShot(p, 'arrival-' + mode + '-ready')
    }
    console.log(mode, 'ready', finish.kit, requests.length)
    log.push({ mode, requests, errors, failed, finish })
    await p.close()
  }
  writeFileSync('docs/simulation/arrival22.json', JSON.stringify(log, null, 2) + '\n')
  checks.push(
    'Immediate exit and garage under a held request, driving with saved preferences, cancellation, retry after failed import, plaza recovery, standalone HTML.'
  )
}
