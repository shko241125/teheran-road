import { createFileServer } from './http.mjs'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export async function warmQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const previous = process.argv.find((s) => /^--prior\d\d$/.test(s))?.slice(7) ?? '27'
  const reference = process.argv.includes('--unlinked')
  const subject = process.argv.find((a) => /^--tag=\w+$/.test(a))?.slice(6) ?? 'warm28'
  const baseline = process.argv.find((a) => /^--raw=\w+$/.test(a))?.slice(6) ?? 'raw28'
  const records = []
  const times = Number(process.argv.find((a) => /^--repeat=\d+$/.test(a))?.slice(9)) || 1
  const mount = '/teheran-road/play/'
  const old = createFileServer(resolve(root, '.tools/prior' + previous + '/play'), mount)
  const raw = createFileServer(resolve(root, '.tools/' + baseline + '/play'), mount)
  const current = createFileServer(resolve(root, 'play'), mount)
  for (let n = 0; n < times; n++) {
    const tests = reference ? ['unlinked', 'current'] : ['current']
    for (const mode of n % 2 ? tests.reverse() : tests) {
      let host = old
      const server = createServer((req, res) => host.emit('request', req, res))
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      const base = 'http://127.0.0.1:' + server.address().port + mount
      const p = await browser.newPage({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      })
      const errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      const cdp = await p.context().newCDPSession(p)
      try {
        await p.goto(base + '?qa', { waitUntil: 'commit' })
        await p.waitForFunction(
          () => window.nightline?.kit.current && document.querySelector('#loading').hidden
        )
        await p.goto('about:blank')
        host = mode === 'current' ? current : raw
        await cdp.send('Network.enable')
        await cdp.send('Network.emulateNetworkConditions', {
          offline: false,
          latency: 150,
          downloadThroughput: 125000,
          uploadThroughput: 125000,
          connectionType: 'cellular4g',
        })
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
        await p.goto(base + '?qa&return=1', { waitUntil: 'commit' })
        await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
        await p.keyboard.down('w')
        await p.waitForFunction(() => nightline.game.speed > 12)
        await p.keyboard.up('w')
        const result = await p.evaluate(() => {
          const instant = performance.getEntriesByName('nightline-5')[0].startTime
          const resources = performance
            .getEntriesByType('resource')
            .filter((r) => r.startTime < instant && r.name.includes('.js'))
            .map((r) => ({ name: r.name.split('/').at(-1), bytes: r.transferSize }))
          const html = performance.getEntriesByType('navigation')[0].transferSize
          return {
            active: Math.round(instant),
            html,
            resources,
            total: html + resources.reduce((n, r) => n + r.bytes, 0),
          }
        })
        assert.deepEqual(errors, [])
        console.log(n, mode, result)
        records.push({ n, previous, mode, ...result, errors })
      } finally {
        await p.close()
        server.close()
        server.closeAllConnections()
      }
    }
  }
  writeFileSync('docs/simulation/' + subject + '.json', JSON.stringify(records, null, 2) + '\n')
  checks.push(
    'Visit a previously cached release and start driving on the next version from the same web origin'
  )
}
