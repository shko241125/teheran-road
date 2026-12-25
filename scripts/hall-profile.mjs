import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { hallPoint, atriumYaw } from '../src/steel-plan.js'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const root = fileURLToPath(new URL('../', import.meta.url))
const shots = [
  ['in', 0, 8.7, 0],
  ['out', -2, 13.6, Math.PI],
  ['through', 2.7, 23.98, Math.PI - 0.25],
  ['side', -4.3, 12, -Math.PI / 2],
  ['corner', 6.6, 18.25, Math.PI * 0.76],
  ['door', 0.3, 0.11, 0],
  ['pavement', -0.3, -11, 0],
  ['across', 6, -25, 0.74],
  ['up', -6, 18, 0.41],
]
export async function hallProfile({ browser, checks }) {
  const compare = process.argv.includes('--compare')
  const tag = process.argv.find((s) => /^--tag=\w+$/.test(s))?.slice(6) ?? 'hall29'
  const brief = process.argv.includes('--quick')
  const out = []
  for (const variant of compare ? ['before', 'now'] : ['now']) {
    const server = createFileServer(resolve(root, variant === 'before' ? '.tools/unculled/play' : 'play'))
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    try {
      for (const [width, height] of brief
        ? [[1350, 829]]
        : [
            [1350, 829],
            [390, 844],
            [844, 390],
          ]) {
        const touch = width < 1000
        const p = await browser.newPage({
          viewport: { width, height },
          deviceScaleFactor: 1,
          isMobile: touch,
          hasTouch: touch,
        })
        const issues = []
        p.on('pageerror', (e) => issues.push(e.message))
        p.on('console', (m) => {
          if (m.type() === 'error') issues.push(m.text().slice(0, 1250))
        })
        await p.goto('http://127.0.0.1:' + server.address().port + '/?qa&visit=steel')
        await p.waitForFunction(
          () =>
            window.nightline?.walker?.root &&
            nightline.west.current &&
            document.getElementById('loading').hidden
        )
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(630)
        for (const [name, u, d, yaw] of shots) {
          const file = ['profile', variant, width, name].join('-')
          await p.evaluate(
            ({ spot, angle }) => {
              const g = nightline.game
              g.visitSteel()
              g.s.set([...spot, angle, 0, 0])
              g.resetCamera = true
              g.lighting = 2
              g.precip = 3
            },
            { spot: hallPoint(u, d), angle: -Math.PI - atriumYaw + yaw }
          )
          await p.waitForTimeout(246)
          const data = await p.evaluate(async () => {
            const b = nightline,
              r = b.renderer
            const old = r.render,
              direct = r.renderBufferDirect
            const next = () => new Promise((resolve) => requestAnimationFrame(resolve))
            const passes = [],
              parts = new Map(),
              rig = []
            let stage = ''
            r.render = function (scene, camera) {
              stage = this.getRenderTarget() ? 'reflect' : 'main'
              const before = [this.info.render.calls, this.info.render.triangles]
              old.call(this, scene, camera)
              passes.push([
                stage,
                this.info.render.calls - before[0],
                this.info.render.triangles - before[1],
              ])
            }
            r.renderBufferDirect = function (camera, scene, geometry, material, obj, ...rest) {
              let top = obj
              while (top.parent && !top.parent.isScene) top = top.parent
              const kind =
                top === b.walker.root
                  ? 'hero'
                  : top === b.vehicle.root
                    ? 'parked'
                    : top.name || obj.name || top.type + '#' + top.id
              const old = r.info.render.triangles
              direct.call(this, camera, scene, geometry, material, obj, ...rest)
              if (stage === 'main' && kind === 'hero') {
                let hip = obj
                while (hip !== b.walker.head && hip !== top) hip = hip.parent
                rig.push([
                  hip === b.walker.head ? 'head' : 'body',
                  obj.name,
                  geometry.index ? geometry.index.count / 3 : geometry.attributes.position.count / 3,
                  Object.keys(geometry.attributes).join(' '),
                  obj.layers.mask,
                  geometry.attributes.position.count,
                ])
              }
              const key = stage + ' ' + kind
              parts.set(key, (parts.get(key) ?? 0) + r.info.render.triangles - old)
            }
            await next()
            r.render = old
            r.renderBufferDirect = direct
            const data = b.info()
            const costs = [],
              intervals = []
            let count = 0
            r.render = function (scene, camera) {
              const t = performance.now()
              old.call(this, scene, camera)
              count += performance.now() - t
            }
            let start = await next()
            for (let i = 0; i < 24; i++) {
              count = 0
              let t = await next()
              intervals.push(t - start)
              costs.push(count)
              start = t
            }
            r.render = old
            const pct = (arr, f) => +arr.sort((a, b) => a - b)[Math.floor(arr.length * f)].toFixed(3)
            return {
              rig: rig.sort((a, b) => b[2] - a[2]),
              pos: [b.game.x, b.game.z],
              camera: b.camera.position.toArray(),
              info: data,
              passes,
              top: [...parts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 11),
              submission: pct(costs, 0.5),
              p95: pct(intervals, 0.95),
            }
          })
          if (name !== 'in' || width !== 1350) delete data.rig
          console.log(name, data.info.triangles, data.info.draws, data.submission, data.p95)
          await p.screenshot({ path: 'docs/screens/' + file + '.jpg', type: 'jpeg', quality: 93 })
          assert.deepEqual(issues, [])
          out.push({ file, width, height, name, variant, ...data })
        }
        await p.close()
      }
    } finally {
      server.close()
      server.closeAllConnections()
    }
  }
  writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(out, null, 2) + '\n')
  checks.push(
    'Inspect both sides of the glass door, sample camera and reflection passes and time render submissions'
  )
}
