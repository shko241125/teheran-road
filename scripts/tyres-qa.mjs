import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { strict as assert } from 'node:assert'
import { group, interval } from './tyre-check.mjs'
import { lens } from './stills.mjs'
// Fit the contact patches a second time using the actual attributes sent
// to WebGL. A 1/60 s increment here is fixed, independent of the GPU load.
export async function tyresQA({ open, checks }) {
  const embedded = process.argv.includes('--embedded')
  const compare = process.argv.includes('--before25')
  const report = []
  for (const prev of compare ? [true, false] : [false]) {
    const build = prev ? '25' : '26'
    const p = await open(1320, 800, false, embedded)
    if (prev) {
      await p.goto(pathToFileURL(resolve('.tools/prior25/Nightline.html')).href + '?qa')
    }
    await p.waitForFunction(
      () => window.nightline?.west.current && document.querySelector('#loading').hidden
    )
    await lens(p)
    await p.evaluate(() => {
      const app = nightline,
        g = app.game
      g.newRun(true)
      g.update = () => {}
      g.lighting = 1
      g.precip = 1
      for (let k = 8; k < 520; k += 4) g.s[k] = 5300
      for (const c of g.traffic.cars) c.reserved = true
      app.choose = ({ cross, dir, n, at, style, side, offset, aim, fov }) => {
        const m = g.traffic.items[cross].movements[dir]
        const a = m.convoy[n]
        for (const c of g.traffic.cars) c.reserved = c !== a
        a.travel = 0
        a.u = at
        a.v = 11.6
        a.stop = false
        m.route.locate(a)
        const put = () => {
          g.resetCamera = true
          g.s[0] = a.x + 14
          g.s[1] = a.z + (style === 'van' ? -12 : 12)
          const s = Math.sin(a.a),
            c = Math.cos(a.a)
          const rel = ([x, y, z]) => [a.x + c * x - s * z, y, a.z + s * x + c * z]
          app.still = {
            eye: rel(offset || [side * 4.63, 1.06, -4.72]),
            aim: rel(aim || [0, 0.78, -0.24]),
            fov: fov || 44,
          }
        }
        put()
        app.advance = (step = 11.6 / 60) => {
          const x = a.x,
            z = a.z
          a.u += step
          m.route.locate(a)
          a.travel += Math.hypot(x - a.x, z - a.z)
          put()
        }
        app.current = () => {
          for (const mesh of app.scene.children) {
            if (mesh.name !== style + ' close' || !mesh.count) continue
            const attrs = mesh.geometry.attributes
            const st = attrs.report,
              rot = attrs.rotationAtWheel,
              mt = mesh.instanceMatrix.array
            for (let i = 0; i < mesh.count; i++) {
              const k = 16 * i,
                x = mt[k + 12],
                z = mt[k + 14]
              if (Math.hypot(x - a.x, z - a.z) > 0.001) continue
              const value = st.getW(i)
              return {
                x,
                z,
                worldX: a.x,
                worldZ: a.z,
                yaw: Math.atan2(-mt[k + 8], mt[k + 10]),
                angle: st.getZ(i),
                fl: rot ? rot.getX(i) : value,
                fr: rot ? rot.getY(i) : value,
                rl: rot ? rot.getZ(i) : value,
                rr: rot ? rot.getW(i) : value,
                independent: !!rot,
                legacy: !rot,
                u: a.u,
              }
            }
          }
          throw new Error('Missing ' + style + ' for ' + JSON.stringify([a.id, a.x, a.z]))
        }
      }
    })
    for (const job of [
      { name: 'taxi', style: 'taxi', cross: 2, dir: 0, n: 0, at: 160, side: -1 },
      { name: 'saloon', style: 'saloon', cross: 2, dir: 0, n: 1, at: 160, side: 1 },
      {
        name: 'estate',
        style: 'estate',
        cross: 2,
        dir: 1,
        n: 3,
        at: -190,
        side: 1,
        offset: [4.59, 1.07, 4.17],
      },
      { name: 'van', style: 'van', cross: 4, dir: 0, n: 1, at: -34, side: -1, offset: [-5.4, 1.37, 5.82] },
    ]) {
      await p.evaluate((job) => nightline.choose(job), job)
      await p.waitForTimeout(180)
      const sample = (count, step) =>
        p.evaluate(
          async ({ count, step }) => {
            const frames = [nightline.current()]
            for (let i = 0; i < count; i++) {
              nightline.advance(step)
              await new Promise(requestAnimationFrame)
              frames.push(nightline.current())
            }
            return frames
          },
          { count, step }
        )
      const a = await sample(78)
      const rest = await sample(3, 0)
      assert.deepEqual(rest[0], rest[3])
      await p.screenshot({ path: 'docs/screens/tyre' + build + '-' + job.name + '.jpg', quality: 94 })
      const b = await sample(78)
      const frames = a.concat(b.slice(1))
      const stats = group(),
        wb = job.style === 'van' ? 2.78 : 2.712
      const analytic = group(),
        raw = frames.map((f) => ({ ...f, x: f.worldX, z: f.worldZ }))
      let rounding = 0
      // InstancedMesh encodes translations in Float32. At Samseong a
      // 1/4096 m Z quantum can add almost 15 mm/s to a single difference.
      for (let i = 0; i < frames.length; i++) {
        const f = frames[i]
        assert.equal(Math.fround(f.worldX), f.x)
        assert.equal(Math.fround(f.worldZ), f.z)
        if (!i) continue
        const last = frames[i - 1]
        rounding = Math.max(
          rounding,
          60 * Math.hypot(f.x - last.x - f.worldX + last.worldX, f.z - last.z - f.worldZ + last.worldZ)
        )
        interval(last, f, stats, 60, job.style, f.u, wb)
        interval(raw[i - 1], raw[i], analytic, 60, job.style, f.u, wb)
      }
      for (const m of [stats.front, stats.rear, analytic.front, analytic.rear]) {
        m.mean /= m.contacts
        m.rollingMean /= m.contacts
      }
      console.log(
        build,
        job.name,
        stats.rear.max,
        stats.front.max,
        stats.front.rollingMax,
        rounding,
        analytic.rear.max
      )
      assert.equal(frames[0].independent, !prev)
      if (!prev) {
        for (const end of ['front', 'rear']) {
          const m = stats[end],
            ref = analytic[end]
          assert.ok(ref.max < 0.00035 && ref.rollingMax < 0.0001, JSON.stringify(ref))
          assert.ok(
            m.max <= ref.max + rounding + 0.000001 && m.rollingMax <= ref.rollingMax + rounding + 0.000001
          )
          assert.equal(m.negative, 0)
        }
        assert.ok(rounding < 0.015)
      } else assert.ok(stats.rear.max > 0.16)
      report.push({ build, job, stats, analytic, rounding, frames })
    }
    await p.close()
  }
  writeFileSync(
    'docs/simulation/tyres26.json',
    JSON.stringify(report, (k, v) => (typeof v === 'number' ? +v.toFixed(9) : v), 2) + '\n'
  )
  checks.push('Saloon, taxi, estate and van with per-hub spin and steering from the real instance buffer')
}
