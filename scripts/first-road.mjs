import { finishProfile } from './finish-profile.mjs'
import assert from 'node:assert/strict'
import { createFileServer } from './http.mjs'
import { resolve } from 'node:path'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'

// Use wall times around compositor callbacks and WebGL submission calls.
// These are not hardware GPU timings. The separate --start benchmark
// times the uninstrumented first frame and an actual view change.
export async function firstRoad({ browser, checks }) {
  const tag = process.argv.find((a) => /^--tag=[a-z0-9-]+$/.test(a))?.slice(6) ?? 'first22'
  const root = fileURLToPath(new URL('../', import.meta.url))
  const from = process.argv.find((a) => /^--versus\d\d$/.test(a))?.slice(8)
  const profile = process.argv.includes('--gl')
  const rows = [],
    servers = []
  try {
    const configs = from ? [from, 'current'] : ['current']
    const slow = process.argv.includes('--slow')
    for (const key of configs) {
      const server = createFileServer(resolve(root, key === 'current' ? '.' : '.tools/prior' + key, 'play'))
      servers.push(server)
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      const p = await browser.newPage({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      })
      const issues = []
      p.on('pageerror', (e) => issues.push(e.message))
      const cdp = await p.context().newCDPSession(p)
      await cdp.send('Network.enable')
      const cpu = slow ? 4 : 1,
        rate = slow ? 1 : 8
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: slow ? 150 : 60,
        downloadThroughput: (rate * 1e6) / 8,
        uploadThroughput: 1e6 / 8,
        connectionType: 'cellular4g',
      })
      await p.addInitScript((profile) => {
        const stats = (window.frameTest = { gl: {}, raf: [], long: [], ready: null, velocity: null })
        if (profile) {
          const obj = WebGL2RenderingContext.prototype
          for (const name of [
            'shaderSource',
            'createShader',
            'compileShader',
            'linkProgram',
            'getProgramParameter',
            'texImage2D',
            'texSubImage2D',
            'texStorage2D',
            'texParameteri',
            'generateMipmap',
            'bufferData',
            'getActiveUniform',
            'getUniformLocation',
            'drawElements',
            'drawElementsInstanced',
            'drawArrays',
            'drawArraysInstanced',
            'useProgram',
            'uniformMatrix4fv',
            'getShaderInfoLog',
            'getShaderParameter',
            'getAttribLocation',
            'getActiveAttrib',
            'getProgramInfoLog',
          ]) {
            const prior = obj[name]
            const record = (stats.gl[name] = { calls: 0, ms: 0, max: 0 })
            obj[name] = function (...args) {
              if (stats.ready) return prior.apply(this, args)
              const start = performance.now()
              const result = prior.apply(this, args)
              const elapsed = performance.now() - start
              record.calls++
              record.ms += elapsed
              record.max = Math.max(elapsed, record.max)
              return result
            }
          }
        }
        new PerformanceObserver((o) =>
          stats.long.push(...o.getEntries().map((e) => [Math.round(e.startTime), Math.round(e.duration)]))
        ).observe({ type: 'longtask', buffered: true })
        const boot = new MutationObserver(() => {
          if (!document.querySelector('#loading')?.hidden) return
          stats.ready = performance.now()
          boot.disconnect()
          requestAnimationFrame(function sample() {
            const t = performance.now() - stats.ready
            stats.raf.push([t, nightline.game.z, nightline.game.speed])
            if (nightline.game.speed > 0.15 && stats.velocity === null) stats.velocity = t
            if (t < 5200) requestAnimationFrame(sample)
            else stats.done = true
          })
        })
        boot.observe(document, { subtree: true, attributes: true, attributeFilter: ['hidden'] })
      }, profile)
      await p.goto('http://127.0.0.1:' + server.address().port + '/?qa', { waitUntil: 'commit' })
      await p.waitForFunction(() => !!window.frameTest?.ready, null, { timeout: 26000 })
      await p.keyboard.down('w')
      await p.waitForFunction(() => frameTest.done, null, { timeout: 12300 })
      await p.keyboard.up('w')
      const data = await p.evaluate(() => {
        const { ready, raf, long, velocity, gl } = window.frameTest
        const times = raf.slice(1).map(([t], i) => t - raf[i][0])
        const spans = times.slice().sort((a, b) => a - b)
        const marks = Object.fromEntries(
          performance.getEntriesByType('mark').map((r) => [r.name, Math.round(r.startTime)])
        )
        const resources = performance
          .getEntriesByType('resource')
          .map((r) => [
            r.name.split('/').at(-1).split('?')[0],
            Math.round(r.startTime - ready),
            Math.round(r.responseEnd - ready),
            r.transferSize,
          ])
        return {
          ready: Math.round(ready),
          velocity: Math.round(velocity),
          frames: raf.length,
          p50: spans[Math.floor(spans.length * 0.5)],
          p95: spans[Math.floor(spans.length * 0.95)],
          max: Math.max(...times),
          distance: raf[0][1] - raf.at(-1)[1],
          backsteps: raf.filter((v, i) => i && v[1] > raf[i - 1][1] + 1e-4).length,
          gaps: times.flatMap((d, i) => (d > 30 ? [[Math.round(raf[i][0]), Math.round(d)]] : [])),
          slices: nightline.west?.slices,
          marks,
          long,
          gl,
          resources,
          west: nightline.west?.current ?? true,
          rig: nightline.kit?.status() ?? 'eager',
        }
      })
      console.log(
        key,
        'first',
        data.ready,
        'motion',
        data.velocity,
        'frames',
        data.frames,
        'p95',
        data.p95,
        'max',
        data.max,
        'long',
        data.gaps.slice(0, 6)
      )
      if (profile)
        console.log(
          Object.entries(data.gl)
            .sort((a, b) => b[1].ms - a[1].ms)
            .slice(0, 5)
        )
      rows.push({ key, rate, cpu, profile, ...data, issues })
      assert.deepEqual(issues, [])
      assert.equal(data.backsteps, 0)
      assert.ok(data.distance > 41 && data.frames > 29 && data.west)
      await finishProfile(cdp, p)
      await p.close()
    }
    writeFileSync('docs/simulation/first-' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
    checks.push(
      'Drive from the first interactive frame for 5.2 seconds with real keyboard input. Measure callback gaps while loading.'
    )
  } finally {
    for (const server of servers) {
      server.close()
      server.closeAllConnections()
    }
  }
}
