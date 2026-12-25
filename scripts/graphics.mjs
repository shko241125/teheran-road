import fs from 'node:fs'
import assert from 'node:assert/strict'
export async function profileScene({ open, snap, checks }) {
  const results = []
  // Capture per-pass draws on an instrumented frame, then time unmodified frames.
  // JS time covers submission of renderer.render(). It is not GPU time.
  async function measure(p, name) {
    await p.waitForTimeout(880)
    const report = await p.evaluate(async (name) => {
      const b = nightline,
        renderer = b.renderer
      const next = () => new Promise((r) => requestAnimationFrame(r))
      const gl = renderer.getContext()
      const extension = gl.getExtension('EXT_disjoint_timer_query_webgl2')
      let draws = {},
        passes = []
      const render = renderer.render,
        direct = renderer.renderBufferDirect
      await next()
      renderer.renderBufferDirect = function (camera, scene, geometry, material, obj, ...rest) {
        const kind = obj.isSprite ? 'sprite' : obj.isInstancedMesh ? 'batch' : 'mesh'
        const k =
          kind +
          '/' +
          (material.map
            ? 'map'
            : material.vertexColors
              ? 'colored'
              : material.type.replace(/Mesh|Material/g, ''))
        draws[k] = (draws[k] || 0) + 1
        return direct.call(this, camera, scene, geometry, material, obj, ...rest)
      }
      renderer.render = function (scene, camera) {
        const tri = this.info.render.triangles,
          calls = this.info.render.calls
        render.call(this, scene, camera)
        passes.push({
          view: this.getRenderTarget() ? 'reflection' : camera === b.camera ? 'camera' : 'mirror',
          calls: this.info.render.calls - calls,
          triangles: this.info.render.triangles - tri,
        })
      }
      await next()
      renderer.renderBufferDirect = direct
      renderer.render = render
      let queue = [],
        gpu = [],
        cost = 0,
        frameCosts = [],
        delays = []
      const collect = () => {
        if (!extension) return
        while (queue.length && gl.getQueryParameter(queue[0], gl.QUERY_RESULT_AVAILABLE)) {
          const q = queue.shift()
          if (!gl.getParameter(extension.GPU_DISJOINT_EXT))
            gpu.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6)
          gl.deleteQuery(q)
        }
      }
      let frameQuery = null,
        started = false
      renderer.render = function (scene, camera) {
        if (frameQuery && !started) {
          gl.beginQuery(extension.TIME_ELAPSED_EXT, frameQuery)
          started = true
        }
        const stamp = performance.now()
        render.call(this, scene, camera)
        cost += performance.now() - stamp
      }
      let prev = await next()
      for (let i = 0; i < 110; i++) {
        cost = 0
        frameQuery = extension && i % 4 === 0 ? gl.createQuery() : null
        started = false
        const stamp = await next()
        if (frameQuery) {
          if (started) {
            gl.endQuery(extension.TIME_ELAPSED_EXT)
            queue.push(frameQuery)
          } else gl.deleteQuery(frameQuery)
          frameQuery = null
        }
        collect()
        frameCosts.push(cost)
        delays.push(stamp - prev)
        prev = stamp
      }
      renderer.render = render
      for (let i = 0; i < 5 && queue.length; i++) {
        await next()
        collect()
      }
      for (const q of queue) gl.deleteQuery(q)
      const summarize = (a) => {
        if (!a.length) return null
        a.sort((x, y) => x - y)
        return {
          n: a.length,
          median: +a[a.length >> 1].toFixed(3),
          p95: +a[Math.floor(a.length * 0.95)].toFixed(3),
          max: +a.at(-1).toFixed(3),
        }
      }
      const { quality } = b.info()
      return {
        name,
        quality,
        viewport: [innerWidth, innerHeight],
        buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
        calls: Object.values(draws).reduce((s, t) => s + t, 0),
        passes,
        draws,
        geometry: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        submittedMs: summarize(frameCosts),
        frameMs: summarize(delays),
        gpuMs: summarize(gpu),
      }
    }, name)
    assert.ok(report.calls > 20)
    console.log(name, report.calls, report.submittedMs, report.gpuMs)
    results.push(report)
  }
  const p = await open(1440, 900)
  await measure(p, 'avenue')
  await p.keyboard.press('v')
  await measure(p, 'cockpit')
  await p.keyboard.press('v')
  await p.keyboard.press('e')
  await measure(p, 'on-foot')
  await p.evaluate(() => {
    const g = nightline.game
    g.startReplay('decoy')
    for (let t = 0; t < 150; t++) g.update({ gas: 1 })
  })
  await measure(p, 'pursuit')
  await p.evaluate(() => {
    const g = nightline.game
    g.newRun(true)
    g.place(1314, 12.81, 0.987)
  })
  await measure(p, 'shelter')
  await p.close()
  const m = await open(390, 844, true, true)
  await measure(m, 'touch-portrait')
  await m.setViewportSize({ width: 890, height: 402 })
  await measure(m, 'touch-landscape')
  await m.keyboard.press('v')
  await measure(m, 'touch-cockpit')
  await m.close()
  const tag = (process.argv.find((x) => x.startsWith('--tag='))?.split('=')[1] || 'current').replace(
    /[^a-z0-9_-]/gi,
    ''
  )
  fs.writeFileSync('docs/simulation/graphics-' + tag + '.json', JSON.stringify(results, null, 2))
  checks.push('Measured draw costs in three sizes and eight views, separate from input validation')
}
