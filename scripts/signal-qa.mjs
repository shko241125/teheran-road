import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { lens } from './stills.mjs'
import { bearing } from '../src/world.js'
import { thumbCommands, thumbVector } from '../src/thumb.js'

// Recreate exactly two traces from throttle-runs in each actual release.
// The camera is anchored in the world so a difference in position stays
// visible. The tick numbers refer to the end of each simulation step.
const cases = [
  {
    name: 'signal',
    id: 2,
    dir: -1,
    z: 74,
    lane: -9.6,
    pad: 0.235,
    start: 5158,
    end: 7040,
    every: 4,
    shots: [
      ['approach', 5270, [7, 5, 525], [11.5, 1.05, 550], 55],
      ['amber', 5400, [21, 2, 546], [14, 1, 555], 59],
      ['red', 5521, [7, 1.6, 550], [17, 1, 554], 59],
      ['line', 5626, [9.3, 9.1, 540], [17, 0.5, 561], 56],
      ['wait', 5774, [-1.6, 16.3, 562.5], [15.9, 0.8, 567.4], 53],
      ['conflict', 5976, [22, 19, 609.7], [15, 1, 579], 67],
      ['queue', 6200, [15, 54, 574], [15, 0, 574], 56],
      ['release', 6712, [16, 33, 539], [17, 0, 575], 65],
      ['return', 6976, [11.9, 4.2, 582.5], [17.45, 0.83, 595], 52],
    ],
  },
  {
    name: 'crawl',
    id: 0,
    dir: 1,
    z: 2477,
    lane: 13.44,
    pad: 0.16,
    start: 4779,
    end: 8400,
    every: 6,
    shots: [
      ['bend', 6480, [93, 5.2, 2286], [95, 1, 2268], 56],
      ['pole', 7778, [89, 2.3, 2243], [97, 0.93, 2235], 49],
      ['kerb', 7910, [94.4, 14.1, 2243], [95, 0.73, 2232], 51],
      ['ease', 8200, [86.7, 8.4, 2228.5], [96, 0.26, 2227.5], 53],
    ],
  },
]
export async function signalQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const data = []
  for (const c of cases) {
    const pair = []
    for (const [build, file] of [
      ['24', '.tools/prior24/Nightline.html'],
      ['25', 'Nightline.html'],
    ]) {
      const p = await browser.newPage({ viewport: { width: 1472, height: 864 } })
      const errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      p.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text().slice(0, 100))
      })
      await p.addInitScript(
        (id) => localStorage.setItem('blackout-prefs', JSON.stringify({ car: id })),
        c.id
      )
      await p.goto(pathToFileURL(resolve(root, file)).href + '?qa')
      await p.waitForFunction(
        () => window.nightline?.west.current && document.getElementById('loading').hidden
      )
      await lens(p)
      const init = await p.evaluate(
        ({ c, cmd, yaw }) => {
          const app = nightline,
            g = app.game
          const clean = new g.constructor(null)
          const saved = g.s[1020]
          g.s.set(clean.s)
          g.s[1020] = saved
          g.traffic = clean.traffic
          g.newRun(true)
          g.place(c.z, c.lane, yaw)
          g.lighting = 1
          g.precip = 1
          const step = g.update.bind(g)
          g.update = () => {}
          const rows = []
          let tick = 0
          const j = g.traffic.items[1]
          app.walkTo = (target) => {
            while (tick < target) {
              step(cmd)
              tick++
              if (tick >= c.start && (tick - c.start) % c.every === 0) {
                rows.push([
                  tick,
                  g.x,
                  g.z,
                  g.s[3] * 3.6,
                  g.x - app.center(g.z) - c.lane,
                  g.wheelTurn,
                  j.main,
                  j.side,
                  g.mission.collisions,
                  Number(!!g.signalHold),
                ])
              }
            }
            g.resetCamera = true
            return {
              tick,
              x: g.x,
              z: g.z,
              v: g.s[3],
              brake: g.followBrake,
              main: j.main,
              side: j.side,
              hits: g.mission.collisions,
            }
          }
          app.sampled = rows
          return [g.vehicleId, g.sim.mode, g.z, g.x]
        },
        {
          c,
          cmd: thumbCommands(thumbVector(0, c.pad), 'drive', 0, 0),
          yaw: bearing(c.z) + (c.dir < 0 ? Math.PI : 0),
        }
      )
      assert.equal(init[0], c.id)
      assert.equal(init[1], 'Rust / Wasm')
      const photos = []
      for (const [name, tick, eye, aim, fov] of c.shots) {
        const row = await p.evaluate(
          ({ tick, eye, aim, fov }) => {
            const state = nightline.walkTo(tick)
            nightline.still = { eye, aim, fov }
            return state
          },
          { tick, eye, aim, fov }
        )
        await p.waitForTimeout(265)
        assert.ok(
          await p.evaluate(
            () =>
              nightline.camera.matrixWorld.elements.every(Number.isFinite) && nightline.info().draws > 60
          )
        )
        const stem = 'pace' + build + '-' + name
        await p.screenshot({ path: 'docs/screens/' + stem + '.jpg', quality: 94 })
        photos.push({ stem, ...row })
      }
      const state = await p.evaluate((last) => {
        const summary = nightline.walkTo(last)
        return { summary, rows: nightline.sampled }
      }, c.end)
      assert.deepEqual(errors, [])
      if (c.name === 'signal') {
        assert.equal(state.summary.hits, build === '24' ? 2 : 0)
        if (build === '25') assert.ok(photos[4].v < 0.04 && photos[4].main === 2 && state.summary.z > 600)
      } else if (build === '25') assert.ok(state.summary.z < 2223 && state.summary.v > 1.8)
      else assert.ok(Math.abs(state.summary.z - 2235.38692) < 0.003)
      console.log(c.name, build, state.summary)
      pair.push({ build, photos, ...state })
      await p.close()
    }
    data.push({ case: c, pair })
  }
  writeFileSync(
    'docs/simulation/signal-views25.json',
    JSON.stringify(data, (k, v) => (typeof v === 'number' ? +v.toFixed(6) : v), 2) + '\n'
  )
  checks.push(
    'Run the same throttle in the two standalone builds. Compare the bend and the amber, red and restart through Eonju-ro.'
  )
}
