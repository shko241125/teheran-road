import { finishProfile } from './finish-profile.mjs'
import { loadingShot } from './loading-shot.mjs'
import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
export async function startQA({ browser, checks }) {
  const versions = process.argv.filter((a) => /^--versus(1\d|[2-9]\d)$/.test(a))
  if (!versions.length) return run(browser, checks)
  const reference = versions[0].slice(8)
  if (versions.length > 1 || process.argv.includes('--live') || process.argv.includes('--versus08'))
    throw Error('Select exactly one prior build')
  const root = fileURLToPath(new URL('../', import.meta.url))
  const prior = resolve(root, '.tools/prior' + reference)
  for (const dir of [root, prior])
    for (const file of ['play/index.html', 'play/game.js', 'Nightline.html'])
      fs.accessSync(resolve(dir, file))
  const h2 = process.argv.includes('--h2')
  const servers = []
  async function open(dir) {
    const create = h2 ? (await import('./loopback-h2.mjs')).loopbackH2 : createFileServer
    const s = create(resolve(dir, 'play'))
    servers.push(s)
    s.listen(0, '127.0.0.1')
    await once(s, 'listening')
    return {
      web: (h2 ? 'https' : 'http') + '://127.0.0.1:' + s.address().port + '/',
      offline: pathToFileURL(resolve(dir, 'Nightline.html')).href,
    }
  }
  try {
    return await run(browser, checks, {
      current: await open(root),
      before: await open(prior),
      reference,
      h2,
    })
  } finally {
    for (const server of servers) {
      server.close()
      server.closeAllConnections()
    }
  }
}
async function run(browser, checks, comparison = null) {
  const tag = (process.argv.find((v) => v.startsWith('--tag='))?.slice(6) ?? 'current').replace(
    /[^a-z0-9_-]/gi,
    ''
  )
  const live = process.argv.includes('--live')
  const baseline = process.argv.includes('--v01')
  const slow = (live || !!comparison) && process.argv.includes('--slow')
  const rows = []
  const tests = live
    ? [
        [
          'public',
          true,
          'https://shko241125.github.io/teheran-road/' + (baseline ? 'Nightline.html' : 'play/'),
          8,
        ],
      ]
    : [
        ['mobile', true, 'http://127.0.0.1:4173/', 8],
        ['desktop', false, 'http://127.0.0.1:4173/', 0],
        ['offline', false, pathToFileURL(resolve('Nightline.html')).href, 0],
      ]
  if (comparison) {
    for (const item of tests)
      item[2] = item[0] === 'offline' ? comparison.current.offline : comparison.current.web
  }
  if (slow) {
    const uri = tests[0][2]
    tests.splice(0, 1, ['slow', true, uri, 1], ['slow-lite', true, uri + '?lite=1', 1])
  }
  // Alternate order to balance a warm GPU/shader cache on repeated cold document loads.
  const compare = !!comparison || (process.argv.includes('--versus08') && !live)
  const repeat = Math.min(
    7,
    Math.max(1, Number(process.argv.find((a) => a.startsWith('--repeat='))?.slice(9)) || 1)
  )
  const slots = []
  for (let run = 0; run < repeat; run++) {
    for (const [kind, mobile, url, rate] of slow && run % 2 ? [...tests].reverse() : tests) {
      for (const old of compare ? (run % 2 ? [false, true] : [true, false]) : [false]) {
        const target =
          old && comparison
            ? kind === 'offline'
              ? comparison.before.offline
              : url.replace(comparison.current.web, comparison.before.web)
            : old
              ? kind === 'offline'
                ? pathToFileURL(resolve('.tools/start08/Nightline.html')).href
                : url.replace('4173', '4176')
              : url
        slots.push([kind, mobile, target, rate, run, old])
      }
    }
  }
  for (const [kind, mobile, url, rate, run, old] of slots) {
    const width = mobile ? 390 : 1440,
      height = mobile ? 844 : 900
    const p = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
      hasTouch: mobile,
      isMobile: mobile,
      ignoreHTTPSErrors: !!comparison?.h2 && url.startsWith('https://127.0.0.1:'),
    })
    const errors = []
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.log(e.message.slice(0, 240))
    })
    const cdp = await p.context().newCDPSession(p)
    await cdp.send('Network.enable')
    if (slow) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    if (rate)
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: slow ? 150 : 60,
        downloadThroughput: (rate * 1e6) / 8,
        uploadThroughput: 1e6 / 8,
        connectionType: 'cellular4g',
      })
    await p.addInitScript(() => {
      window.firstActive = 0
      window.longTasks = []
      new PerformanceObserver((o) =>
        window.longTasks.push(...o.getEntries().map((e) => [e.startTime | 0, e.duration | 0]))
      ).observe({ type: 'longtask', buffered: true })
      const watching = new MutationObserver(() => {
        if (document.getElementById('loading')?.hidden) {
          window.firstActive = performance.now()
          window.firstPainted = 0
          requestAnimationFrame(() => {
            window.firstPainted = performance.now()
          })
          watching.disconnect()
        }
      })
      watching.observe(document, { attributes: true, attributeFilter: ['hidden'], subtree: true })
    })
    for (let i = 0; i < (live ? 2 : 1); i++) {
      if (i) await p.reload({ waitUntil: 'commit', timeout: 30000 })
      else await p.goto(url, { waitUntil: 'commit', timeout: 30000 })
      if (!live && kind === 'mobile' && !i && !run && !compare) {
        await p.waitForSelector('#loading:visible')
        await loadingShot(p, 'start-loading', 92)
      }
      await p.waitForFunction(() => window.firstPainted > 0, null, { timeout: 45000 })
      await p.keyboard.press('v')
      await p.waitForFunction(() => document.body.classList.contains('inCabin'), null, { timeout: 10000 })
      await p.waitForTimeout(200)
      const data = await p.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0]
        const rs = performance.getEntriesByType('resource').filter((v) => !v.name.startsWith('data:'))
        const m = (e) => ({
          path: e.name.split('/').at(-1).split('?')[0],
          duration: Math.round(e.duration),
          start: e.startTime | 0,
          finish: e.responseEnd | 0,
          transferred: e.transferSize,
          encoded: e.encodedBodySize,
        })
        return {
          active: Math.round(firstActive),
          painted: Math.round(firstPainted),
          fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0),
          net: m(nav),
          protocol: nav.nextHopProtocol,
          requests: rs.map(m),
          critical: Math.round(
            (nav.transferSize +
              rs.filter((v) => v.startTime < firstActive).reduce((a, r) => a + r.transferSize, 0)) /
              1024
          ),
          long: longTasks,
          marks: performance.getEntriesByType('mark').map((v) => [v.name, v.startTime | 0]),
        }
      })
      if (comparison?.h2 && kind !== 'offline') assert.equal(data.protocol, 'h2')
      rows.push({
        kind,
        cached: !!i,
        rateMbps: rate,
        ...(slow ? { latencyMs: 150, cpuThrottle: 4 } : {}),
        run,
        ...(comparison ? { ['reference' + comparison.reference]: old } : { reference08: old }),
        ...data,
      })
      console.log(
        kind,
        i,
        'active',
        data.active,
        'first paint',
        data.fcp,
        'input checked',
        data.painted,
        'KB',
        data.critical,
        'long',
        data.long.slice(0, 6),
        'marks',
        data.marks
      )
      assert.equal(errors.length, 0)
    }
    await finishProfile(cdp, p)
    await p.close()
  }
  if (!live) {
    const p = await browser.newPage({
      viewport: { width: 780, height: 466 },
      ignoreHTTPSErrors: !!comparison?.h2,
    })
    // Simulate a tab going into the background before its first animation.
    await p.addInitScript(() => {
      const raf = window.requestAnimationFrame.bind(window)
      let blocked = true
      window.requestAnimationFrame = (f) =>
        raf((time) => {
          if (blocked && window.nightline) {
            blocked = false
            Object.defineProperty(document, 'hidden', { configurable: true, value: true })
            document.dispatchEvent(new Event('visibilitychange'))
            delete document.hidden
          }
          f(time)
        })
    })
    await p.goto((comparison?.current.web || 'http://127.0.0.1:4173/') + '?qa&lite=1')
    await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden, null, {
      timeout: 12000,
    })
    assert.equal(await p.evaluate(() => nightline.info().quality), 0)
    assert.equal(await p.evaluate(() => nightline.info().paused), false)
    await p.keyboard.press('h')
    await p.waitForFunction(() => !!nightline.garage.inspecting)
    await p.keyboard.press('Escape')
    await p.keyboard.press('e')
    await p.waitForFunction(() => nightline.game.walk)
    await p.close()
    checks.push('Early visibility change, low quality, direct H and lazy first exit')
  }
  if (repeat > 1) {
    for (const [kind] of tests)
      for (const old of compare ? [true, false] : [false])
        for (const cached of live ? [false, true] : [false]) {
          const group = rows.filter(
            (r) =>
              (comparison ? r['reference' + comparison.reference] : r.reference08) === old &&
              r.kind === kind &&
              r.cached === cached
          )
          const med = (fn) => group.map(fn).sort((a, b) => a - b)[Math.floor(group.length / 2)]
          console.log(
            [
              kind,
              old ? (comparison ? comparison.reference : '08') : 'current',
              cached ? 'warm' : 'fresh',
              med((r) => r.active),
              med((r) => r.fcp),
              med((r) => r.critical),
            ].join(' / ')
          )
        }
  }
  fs.writeFileSync('docs/simulation/start-' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
  checks.push('Measured startup through first interactive render and verified cockpit input')
}
