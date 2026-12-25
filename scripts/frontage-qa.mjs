import { once } from 'node:events'
import { createFileServer } from './http.mjs'
import { fileURLToPath } from 'node:url'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

export async function frontageQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const tag = process.argv.find((v) => /^--tag=[\w-]+$/.test(v))?.slice(6) ?? 'approach29'
  const prior = process.argv.find((v) => /^--compare[0-9]+$/.test(v))?.slice(9)
  const mobile = process.argv.includes('--mobile')
  const light = process.argv.includes('--quick') || mobile
  const profile = process.argv.includes('--gl')
  const runs = []
  for (const slow of light ? [true] : profile ? [false] : [false, true]) {
    for (const build of prior ? [prior, 'current'] : ['current']) {
      const server = createFileServer(
        root + (build === 'current' ? '' : '.tools/prior' + build + '/') + 'play'
      )
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      const p = await browser.newPage({
        viewport: slow ? { width: 390, height: 844 } : { width: 1350, height: 824 },
        isMobile: slow,
        hasTouch: slow,
      })
      const issues = []
      p.on('pageerror', (e) => issues.push(e.message))
      p.on('console', (m) => {
        if (m.type() === 'error') issues.push(m.text().slice(0, 700))
      })
      try {
        const cdp = await p.context().newCDPSession(p)
        if (slow) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
        await p.goto(
          'http://127.0.0.1:' + server.address().port + '/?qa' + (slow && !mobile ? '&lite=1' : '')
        )
        await p.waitForFunction(
          () =>
            window.nightline?.kit?.current &&
            nightline.west.current &&
            document.querySelector('#loading').hidden
        )
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(1094)
        await p.evaluate((profile) => {
          const b = nightline,
            g = b.game
          g.place(2392)
          const t0 = performance.now()
          const stats = (b.approach = { trace: [], long: [], done: false })
          if (profile) {
            const ctx = CanvasRenderingContext2D.prototype
            for (const action of ['fillText', 'stroke', 'createLinearGradient', 'beginPath', 'ellipse']) {
              const source = ctx[action]
              ctx[action] = function (...args) {
                const t = performance.now()
                const value = source.apply(this, args)
                const ms = performance.now() - t
                if (ms > 0.65 && g.z < 2342 && g.z > 2240)
                  stats.cost?.push([Math.round(g.z), String(args[0]).slice(0, 14), action, +ms.toFixed(2)])
                return value
              }
            }
            const r = b.renderer,
              gl = r.getContext(),
              draw = r.renderBufferDirect
            const log = (stats.cost = [])
            const ids = new Set(),
              added = (stats.arrivals = [])
            let part = ''
            for (const method of [
              'bufferData',
              'texImage2D',
              'texSubImage2D',
              'generateMipmap',
              'getProgramParameter',
              'getShaderParameter',
              'getProgramInfoLog',
              'getShaderInfoLog',
              'getUniformLocation',
              'getActiveUniform',
              'drawElements',
              'drawElementsInstanced',
              'drawArrays',
              'useProgram',
              'compileShader',
              'linkProgram',
              'getAttribLocation',
            ]) {
              const old = gl[method]
              gl[method] = function (...args) {
                if (g.z > 2341 || g.z < 1967) return old.apply(this, args)
                const t = performance.now()
                const result = old.apply(this, args)
                const d = performance.now() - t
                if (d > 0.72) log.push([Math.round(g.z), part, method, +d.toFixed(2)])
                return result
              }
            }
            r.renderBufferDirect = function (...args) {
              const m = args[4],
                begin = performance.now()
              part =
                (r.getRenderTarget() ? 'wet ' : 'day ') +
                (m.name ||
                  (m.parent?.name || m.parent?.parent?.name || '') + ' ' + m.material.type + ' ' + m.id)
              if (g.z < 2341 && g.z > 2293 && !ids.has(m.id)) {
                ids.add(m.id)
                if (g.z < 2320) {
                  let row = m,
                    path = []
                  while (row && row !== b.scene) {
                    path.push([
                      row.type,
                      row.name || row.id,
                      ...row.position.toArray().map((v) => +v.toFixed(1)),
                    ])
                    row = row.parent
                  }
                  const mat = args[3]
                  added.push([
                    +g.z.toFixed(2),
                    m.id,
                    m.geometry.type,
                    m.geometry.attributes.position.count,
                    mat.type,
                    mat.map?.image?.width,
                    mat.color?.getHexString(),
                    path,
                  ])
                }
              }
              const result = draw.apply(this, args)
              const d = performance.now() - begin
              if (d > 1.3) log.push([Math.round(g.z), part, 'mesh', +d.toFixed(2)])
              part = ''
              return result
            }
          }
          const obs = new PerformanceObserver((data) =>
            stats.long.push(
              ...data
                .getEntries()
                .filter((e) => e.startTime > t0)
                .map((e) => [Math.round(e.startTime - t0), Math.round(e.duration)])
            )
          )
          obs.observe({ type: 'longtask' })
          let last = t0,
            z = g.z
          const tower = b.scene.children.find((o) => o.name === 'Teheran • steel towers')
          requestAnimationFrame(function sample() {
            const time = performance.now()
            const r = b.renderer
            stats.trace.push([
              +g.z.toFixed(3),
              +(time - last).toFixed(2),
              r.info.render.triangles,
              r.info.render.calls,
              r.info.programs.length,
              !!tower?.userData.open,
              z - g.z < -0.0001,
              +(time - t0).toFixed(1),
              +g.speed.toFixed(2),
              tower?.userData.phase ?? null,
            ])
            z = g.z
            last = time
            if (g.z < (profile ? 1966 : 1690) || time - t0 > 64000) {
              obs.disconnect()
              stats.done = true
            } else requestAnimationFrame(sample)
          })
        }, profile)
        await p.keyboard.down('w')
        await p.waitForFunction(() => nightline.approach.done, null, { timeout: 75200 })
        await p.keyboard.up('w')
        const { trace, long, cost, arrivals } = await p.evaluate(() => nightline.approach)
        const stat = (lo, hi) => {
          const rows = trace.filter(([z]) => lo <= z && z < hi).sort((a, b) => a[1] - b[1])
          const q = (frac) => rows[Math.floor((rows.length - 1) * frac)]?.[1]
          return [lo, hi, rows.length, q(0.5), q(0.95), q(1), rows.filter((r) => r[1] > 50).length]
        }
        const windows = [
          [2319, 2392],
          [2285, 2319],
          [2150, 2285],
          [2080, 2150],
          [2025, 2080],
          [1970, 2025],
          [1915, 1970],
          [1860, 1915],
          [1780, 1860],
          [1690, 1780],
        ]
        const result = {
          build,
          slow,
          portraitDefault: mobile,
          cost,
          arrivals,
          columns: ['lowerZ', 'upperZ', 'frames', 'medianMs', 'p95Ms', 'maxMs', 'over50ms'],
          windows: windows.map(([lo, hi]) => stat(lo, hi)),
          transition: trace.find((r) => r[5])?.slice(0, 2),
          long,
          back: trace.filter((r) => r[6]).length,
          end: trace.at(-1)[0],
          slices: trace.filter((r) => r[9]).map((r) => [r[9], r[0], r[1]]),
          pipeline: trace
            .filter((p, i) => i && p[4] !== trace[i - 1][4])
            .map((row) => [row[0], row[1], row[4]]),
          worst: trace
            .filter((r) => r[0] < 2388)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 9),
        }
        console.log(build, slow, JSON.stringify(result.windows), result.transition, result.back, result.end)
        runs.push(result)
        assert.deepEqual(issues, [])
        assert.equal(result.back, 0)
        assert.ok(result.end < (profile ? 1966 : 1690))
        if (build === 'current') assert.ok(result.transition)
      } finally {
        await p.close()
        server.close()
        server.closeAllConnections()
        writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(runs, null, 2) + '\n')
      }
    }
  }
  checks.push(
    'Hold W for 702 m, inspect atrium loading and draw calls in ten windows, check for backward motion'
  )
}
