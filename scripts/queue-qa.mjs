import { finishProfile } from './finish-profile.mjs'
import { createFileServer } from './http.mjs'
import { loadingShot } from './loading-shot.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const direct = '?mission=summer&qa'
const wait = (p, fn) => p.waitForFunction(fn, null, { timeout: 13500 })
function deferred() {
  let resolve
  const stop = new Promise((done) => {
    resolve = done
  })
  return { stop, resolve }
}
async function delay(p, re) {
  const allow = deferred()
  const record = { count: 0, resume: allow.resolve }
  await p.route(re, async (r) => {
    record.count++
    await allow.stop
    await r.continue()
  })
  return record
}
const ready = () => !!window.nightline && document.querySelector('#loading').hidden && !nightline.kit.busy
const waitCamera = () =>
  window.nightline?.game.stage === 9 &&
  document.querySelector('#loading').hidden &&
  !nightline.kit.busy &&
  !document.getElementById('focusHUD').hidden
function touchViewport(width, height) {
  return {
    viewport: { width, height },
    isMobile: width < 1000,
    hasTouch: width < 1000,
    deviceScaleFactor: 1,
  }
}
export async function queueQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const servers = [],
    records = []
  const diagnostic = process.argv.includes('--diagnose')
  const quick = process.argv.includes('--quick')
  const tag = process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? 'queue31'
  function note(data) {
    records.push(data)
    console.log(JSON.stringify(data).slice(0, 480))
  }
  const previous = process.argv.find((v) => /^--prior\d\d$/.test(v))?.slice(7)
  // V30 opened the full west district before the first summer photo.
  // Starting with V31 both releases can shoot while this request is held.
  const blocksOnSurvey = previous != null && Number(previous) < 31
  async function open(prior) {
    const s = createFileServer(root + (prior ? '.tools/prior' + previous + '/' : '') + 'play')
    servers.push(s)
    s.listen(0, '127.0.0.1')
    await once(s, 'listening')
    return 'http://127.0.0.1:' + s.address().port + '/'
  }
  const shot = (p, label) => loadingShot(p, tag + '-' + label)
  const watchErrors = (p) => {
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.log(e.message.slice(0, 200))
    })
    return errors
  }
  try {
    const current = await open(false)
    const old = previous ? await open(true) : null
    if (!process.argv.includes('--timing')) {
      for (const [width, height, summer] of [
        [390, 844, false],
        [1330, 790, true],
        [568, 320, false],
        [320, 568, true],
      ]) {
        const p = await browser.newPage(touchViewport(width, height))
        const errors = watchErrors(p)
        const file = await delay(p, /\/game\.js\?/)
        try {
          await p.goto(current + (summer ? direct : '?qa'), { waitUntil: 'commit' })
          await wait(p, () => document.querySelector('#loading [role=status]')?.textContent.includes(' / '))
          await p.waitForTimeout(340)
          await shot(p, 'line-' + width)
          const state = await p.evaluate(() => {
            const q = (sel) => document.querySelector(sel)
            const bar = q('#loading progress'),
              bus = q('.launchBus')
            const region = (el) => {
              const r = el.getBoundingClientRect()
              return [r.left, r.top, r.right, r.bottom].map(Math.round)
            }
            const links = new Set(
              [...document.querySelectorAll('link[rel=modulepreload]')].map((l) => l.href)
            )
            return {
              files: links.size,
              status: q('#loading span').textContent,
              value: bar.value,
              vehicle: region(bus),
              route: region(bar),
              message: region(q('#loading span')),
              isBooted: !!window.nightline,
            }
          })
          note({ case: 'script', width, height, summer, count: file.count, ...state })
          if (!diagnostic) {
            assert.equal(file.count, 1)
            assert.equal(state.isBooted, false)
            assert.equal(state.status.split('　').at(-1), state.files - 1 + ' / ' + state.files)
            assert.ok(state.value > 1 && state.value < 2)
            assert.ok(
              state.vehicle[0] >= 0 &&
                state.vehicle[2] <= width &&
                state.vehicle[1] >= 0 &&
                state.vehicle[3] <= state.route[1]
            )
            assert.ok(state.message[3] <= height)
          }
          file.resume()
          await wait(p, summer ? waitCamera : ready)
          assert.equal(errors.length, 0)
        } finally {
          file.resume()
          await p.close()
        }
      }
      for (const previous of old ? [true, false] : [false]) {
        for (const menu of [false, true]) {
          const p = await browser.newPage(touchViewport(1280, 810))
          const errors = watchErrors(p)
          const area = await delay(p, /\/data\/west\.json/)
          try {
            await p.goto((previous ? old : current) + (menu ? '?qa' : direct), {
              waitUntil: 'domcontentloaded',
            })
            if (menu) {
              await wait(p, ready)
              await p.keyboard.press('p')
              await p.locator('#summerMission').click({ timeout: 3900 })
            }
            await wait(
              p,
              () => window.nightline?.kit.current && (nightline.kit.busy || nightline.game.stage === 9)
            )
            await p.waitForTimeout(560)
            const state = await p.evaluate(() => ({
              loaded: document.querySelector('#loading').hidden,
              busy: nightline.kit.busy,
              stage: nightline.game.stage,
              modal: document.querySelector('#kitDialog').open,
              photo: !document.getElementById('focusHUD').hidden,
              west: !!nightline.west.current,
            }))
            note({ case: 'district', previous, menu, requests: area.count, ...state })
            await shot(p, (previous ? 'old' : 'new') + (menu ? '-menu' : '-summer'))
            const needsWest = previous && blocksOnSurvey
            if (!diagnostic) {
              assert.equal(area.count, 1)
              assert.equal(state.west, false)
              assert.equal(state.modal, needsWest)
              assert.equal(state.busy, needsWest)
              if (!needsWest) {
                assert.ok(state.photo)
                assert.ok(state.loaded)
              }
            }
            if (!needsWest && state.photo) {
              await p.keyboard.down('d')
              await wait(p, () => nightline.game.summer.delta < 0.044)
              await p.keyboard.up('d')
              await wait(p, () => nightline.game.summer.near)
              await p.keyboard.press('e')
              await wait(
                p,
                () =>
                  nightline.game.summer.phase === 'review' && nightline.game.summer.pictures.length === 1
              )
              await p.waitForTimeout(510)
              await shot(p, (menu ? 'menu' : 'summer') + '-capture')
              assert.equal(await p.evaluate(() => !!nightline.west.current), false)
              await p.keyboard.press('Tab')
              await wait(p, () => document.getElementById('kitDialog').open)
              assert.equal(await p.evaluate(() => !!nightline.west.current), false)
              area.resume()
              await wait(p, () => document.querySelector('#panel.wide')?.open)
              await p.waitForTimeout(330)
              if (!menu) await shot(p, 'area')
              await p.keyboard.press('Tab')
            } else area.resume()
            await wait(p, waitCamera)
            await wait(p, () => !!nightline.west.current)
            const finish = await p.evaluate(() => ({
              survey: nightline.survey(),
              photos: nightline.game.summer.pictures.length,
              paused: nightline.info().paused,
            }))
            note({ case: 'recover', previous, menu, ...finish })
            assert.equal(finish.paused, false)
            if (!needsWest && !diagnostic) assert.equal(finish.photos, 1)
            assert.deepEqual(errors, [])
          } finally {
            area.resume()
            await p.close()
          }
        }
      }
    }
    if (!process.argv.includes('--timing')) {
      // Crew and district can arrive in either order. A canceled second gate
      // must not start an old episode over the player's next selection.
      for (const [button, stage, mode] of [
        ['side', 6, 'district-first'],
        ['echo', 7, 'crew-first'],
        ['paper', 8, 'cancel'],
        ['summer', 9, 'retry'],
      ]) {
        const p = await browser.newPage(touchViewport(390, 844))
        const errors = watchErrors(p)
        const map = await delay(p, /\/data\/west\.json/)
        const crewPath = /\/stages\/crew-kit-[\w-]+\.js(?:\?|$)/
        let attempts = 0
        const crew = deferred()
        await p.route(crewPath, async (route) => {
          attempts++
          if (attempts === 1) {
            await crew.stop
            if (mode === 'retry') return route.abort('failed')
          }
          return route.continue()
        })
        const tap = (selector) => p.locator(selector).tap({ timeout: 3400 })
        const modal = () => p.waitForSelector('#kitDialog:visible', { timeout: 4150 })
        try {
          await p.goto(current + '?qa', { waitUntil: 'commit' })
          await wait(p, ready)
          await tap('#menu')
          if (mode === 'cancel') {
            await tap('#echoMission')
            await modal()
            map.resume()
            await wait(p, () => nightline.west.current && nightline.kit.busy)
            await modal()
            await tap('#kitBack')
            await wait(p, () => !nightline.kit.busy && document.querySelector('#panel').open)
            assert.equal(await p.evaluate(() => nightline.game.stage), 0)
          }
          await tap('#' + button + 'Mission')
          await modal()
          const first = await p.evaluate(() => ({
            stage: nightline.game.stage,
            name: document.getElementById('kitName').textContent,
            pause: nightline.info().paused,
          }))
          assert.ok(first.pause)
          assert.equal(first.stage, 0)
          if (stage < 8) {
            if (mode === 'crew-first') {
              crew.resolve()
              await wait(p, () => !!nightline.kit.current)
              assert.equal(await p.evaluate(() => nightline.game.stage), 0)
              map.resume()
            } else {
              map.resume()
              await wait(p, () => !!nightline.west.current)
              await modal()
              assert.equal(await p.evaluate(() => nightline.game.stage), 0)
              crew.resolve()
            }
          } else {
            crew.resolve()
            if (mode === 'retry') {
              await p.waitForSelector('#kitTry:visible', { timeout: 5200 })
              await shot(p, 'retry')
              await tap('#kitTry')
            }
          }
          await p.waitForFunction(
            (stage) => nightline.game.stage === stage && !nightline.info().paused && !nightline.kit.busy,
            stage,
            { timeout: 7000 }
          )
          await p.waitForTimeout(260)
          const final = await p.evaluate(() => ({
            stage: nightline.game.stage,
            ready: !!nightline.game.stories,
            west: !!nightline.west.current,
            dialog: document.querySelector('#panel').open || document.querySelector('#kitDialog').open,
          }))
          note({ case: 'menu', mode, button, first, final, attempts })
          assert.deepEqual(final, { stage, ready: true, west: mode !== 'retry', dialog: false })
          assert.equal(attempts, mode === 'retry' ? 2 : 1)
          map.resume()
          await wait(p, () => !!nightline.west.current)
          assert.equal(await p.evaluate(() => nightline.game.stage), stage)
          assert.deepEqual(errors, [])
        } finally {
          map.resume()
          crew.resolve()
          await p.close()
        }
      }
    }
    if (!quick) {
      const boarding = process.argv.includes('--board')
      const n = Math.min(
        6,
        Math.max(1, Number(process.argv.find((v) => v.startsWith('--repeat='))?.slice(9)) || 1)
      )
      for (let run = 0; run < n; run++)
        for (const slow of run % 2 ? [false, true] : [true, false])
          for (const previous of old ? (run % 2 ? [false, true] : [true, false]) : [false]) {
            const p = await browser.newPage(touchViewport(390, 844))
            const errors = watchErrors(p)
            try {
              const cdp = await p.context().newCDPSession(p)
              await cdp.send('Network.enable')
              if (slow) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
              await cdp.send('Network.emulateNetworkConditions', {
                offline: false,
                latency: slow ? 150 : 60,
                downloadThroughput: ((slow ? 1 : 8) * 1e6) / 8,
                uploadThroughput: 1e6 / 8,
                connectionType: 'cellular4g',
              })
              await p.addInitScript(() => {
                window.visibility = []
                addEventListener(
                  'pointerdown',
                  (e) => {
                    if (e.target.closest?.('#use')) window.pressedAt = Math.round(performance.now())
                  },
                  true
                )
                new MutationObserver((list) => {
                  for (const { target } of list) {
                    if (target.id === 'kitDialog')
                      window.visibility.push(['dialog', target.open, Math.round(performance.now())])
                    if (target.id === 'loading' && target.hidden)
                      requestAnimationFrame(() =>
                        window.visibility.push(['active', true, Math.round(performance.now())])
                      )
                  }
                }).observe(document, { subtree: true, attributeFilter: ['open', 'hidden'] })
              })
              await p.goto((previous ? old : current) + (boarding ? '?qa' : direct), {
                waitUntil: 'commit',
              })
              await wait(p, boarding ? ready : waitCamera)
              await wait(p, () => window.visibility.some(([label]) => label === 'active'))
              await p.locator('#use').tap({ timeout: 4300 })
              if (boarding)
                await wait(
                  p,
                  () =>
                    nightline.game.walk &&
                    document.body.classList.contains('onFoot') &&
                    !nightline.kit.busy &&
                    nightline.walker.root.visible
                )
              else await wait(p, () => nightline.game.summer.errors === 1)
              const result = await p.evaluate(() => ({
                active: Math.round(performance.getEntriesByName('nightline-5')[0].startTime),
                visible: window.visibility.find(([label]) => label === 'active')[2],
                pressed: window.pressedAt,
                tap: Math.round(performance.now()),
                changes: window.visibility,
                rendered: nightline.info().triangles,
                marks: Object.fromEntries(
                  performance
                    .getEntriesByType('mark')
                    .filter((m) => /^(body-|nightline-|traffic|vehicle)/.test(m.name))
                    .map((m) => [m.name, Math.round(m.startTime)])
                ),
                files: performance
                  .getEntriesByType('resource')
                  .filter((r) => /\.js(\?|$)/.test(r.name))
                  .map((r) => [
                    new URL(r.name).pathname.split('/').at(-1),
                    Math.round(r.startTime),
                    Math.round(r.responseEnd),
                    r.transferSize,
                  ]),
              }))
              note({ case: boarding ? 'board' : 'time', run, slow, previous, ...result })
              assert.ok(result.pressed >= result.active && result.tap >= result.pressed)
              if (boarding) {
                assert.equal(result.files.filter(([file]) => file.includes('crew-kit')).length, 1)
                if (slow) {
                  assert.ok(result.changes.some(([e, b]) => e === 'dialog' && b))
                }
                if (!previous && !run) await shot(p, slow ? 'step' : 'step-fast')
                await p.locator('#use').tap()
                await wait(p, () => !nightline.game.walk && !document.body.classList.contains('onFoot'))
              } else if (!previous) assert.equal(result.changes.length, 1)
              assert.deepEqual(errors, [])
              await finishProfile(cdp, p)
            } finally {
              await p.close()
            }
          }
    }
    checks.push(
      process.argv.includes('--board')
        ? 'Tap on the first road frame to leave the car. Measure until Haesol reaches the sidewalk, then board again.'
        : process.argv.includes('--timing')
          ? 'Time summer camera entry and off-axis shutter on a mobile viewport'
          : 'Slow module progress, summer entry and first shot while the western survey is held, normal map gate and mobile timing'
    )
  } finally {
    for (const s of servers) {
      s.close()
      s.closeAllConnections()
    }
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(records, null, 2) + '\n')
  }
}
