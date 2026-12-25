import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
import { padPoint, dispatch } from './touch-points.mjs'
import { readPace } from '../src/pace.js'

const live = process.argv.includes('--live')
const tag = process.argv.find((v) => /^--tag=[a-z0-9-]+$/.test(v))?.slice(6) || 'road36'
// No time jump and no direct commands to the vehicle. Read only the
// recommendations rendered on the HUD. Sample every animation frame.
export async function paceRoad({ browser, checks }) {
  const server = createFileServer(fileURLToPath(new URL('../play/', import.meta.url)))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = live
    ? 'https://shko241125.github.io/teheran-road/play/'
    : 'http://127.0.0.1:' + server.address().port + '/'
  const rows = []
  try {
    const modes = [
      [1216, 728, false],
      [844, 390, true],
    ]
    for (const [width, height, touch] of modes.filter(
      (v) => !process.argv.includes('--touch-only') || v[2]
    )) {
      const p = await browser.newPage({
        viewport: { width, height },
        hasTouch: touch,
        isMobile: touch,
        deviceScaleFactor: 1,
      })
      const r = { width, height, touch, errors: [], turns: 0, brakes: 0 }
      rows.push(r)
      p.on('pageerror', (e) => r.errors.push(e.message))
      p.setDefaultTimeout(20000)
      try {
        await p.goto(
          base +
            '?qa&mission=pace&ride=' +
            (touch ? 'seolho&paint=1&weather=shower' : 'gt&paint=0&weather=sunset'),
          { waitUntil: 'commit' }
        )
        await p.waitForFunction(
          () => window.nightline?.game?.pace && document.querySelector('#loading').hidden
        )
        const cdp = await p.context().newCDPSession(p)
        const cue = touch
          ? await Promise.all([padPoint(p, 0, 0.94), padPoint(p, -0.8, 0.44), padPoint(p, 0.8, 0.44)])
          : []
        await p.evaluate(() => {
          const m = (window.road = {
            frames: 0,
            shown: 0,
            reverse: 0,
            carBack: 0,
            cameraBack: 0,
            ghostBack: 0,
            ghostStart: null,
            maxSpeed: 0,
            maxDraw: 0,
            gates: [],
            intervals: [],
            lost: 0,
          })
          let old,
            frame,
            zShadow = 0,
            shadow
          function watch(t) {
            const { game: g, camera, vehicle, info, scene, controls } = nightline
            if (g.stage !== 5) return
            if (g.moving) {
              const car = vehicle.root.position.z,
                cameraZ = camera.position.z
              if (old) {
                if (g.z < old.z - 0.01) m.reverse++
                if (car < old.car - 0.02) m.carBack++
                if (cameraZ < old.cameraZ - 0.06) m.cameraBack++
                m.intervals.push(t - frame)
              }
              if (controls().gas < 0.1) m.lost++
              if (g.gate > m.gates.length)
                m.gates.push({ index: g.gate, hits: g.hits, time: g.time, delta: g.pace.delta })
              old = { z: g.z, car, cameraZ }
              frame = t
              m.frames++
              m.maxSpeed = Math.max(g.speed, m.maxSpeed)
              m.maxDraw = Math.max(info().draws, m.maxDraw)
              shadow ||= scene.getObjectByName('Eastbound recording')
              if (shadow?.visible) {
                if (shadow.position.z < zShadow - 0.01) m.ghostBack++
                zShadow = shadow.position.z
                m.shown++
                m.ghostStart ??= g.time
              }
            }
            requestAnimationFrame(watch)
          }
          requestAnimationFrame(watch)
        })
        if (touch) await dispatch(cdp, 'touchStart', cue[0])
        else await p.keyboard.down('w')
        for (let i = 0; i < 520; i++) {
          const hint = await p.evaluate(() =>
            nightline.game.stage === 5 ? document.querySelector('#stick').dataset.cue || '' : 'done'
          )
          if (r.errors.length) throw Error(r.errors[0])
          if (hint === 'done') break
          // Hold one continuous touch all the way to Samseong. Test the
          // right-hand action keys separately in the multi-contact suite.
          const input = hint === 'KeyA' ? 1 : hint === 'KeyD' ? 2 : !touch && hint === 'Space' ? 3 : 0
          if (i % 16 === 0) {
            const progress = await p.evaluate(() => ({
              time: nightline.game.time,
              z: nightline.game.z,
              gas: nightline.controls().gas,
              lost: window.road.lost,
            }))
            if (i && (progress.gas < 0.05 || progress.lost > 12))
              throw Error('Input interrupted ' + JSON.stringify(progress))
          }
          if (input) {
            if (input === 3) r.brakes++
            else r.turns++
            if (touch) {
              await dispatch(cdp, 'touchMove', cue[input])
              await p.waitForTimeout(62)
              await dispatch(cdp, 'touchMove', cue[0])
            } else await p.keyboard.press(['', 'a', 'd', 'Space'][input], { delay: 60 })
          }
          await p.waitForTimeout(input ? 238 : 303)
        }
        if (touch) await dispatch(cdp, 'touchEnd')
        else await p.keyboard.up('w')
        await p.waitForSelector('#paceShare')
        Object.assign(
          r,
          await p.evaluate(() => {
            const g = nightline.game,
              { intervals, ...metrics } = window.road
            intervals.sort((a, b) => a - b)
            return {
              ...metrics,
              hits: g.hits,
              time: g.time,
              score: g.score,
              penalty: g.penalties,
              collisions: g.mission.collisions,
              median: intervals[Math.floor(intervals.length * 0.5)],
              p95: intervals[Math.floor(intervals.length * 0.95)],
              saved: g.pace.saved,
              trail: g.pace.hasTrail,
              code: g.pace.key,
            }
          })
        )
        const share = readPace(r.code)
        delete r.code
        await p.screenshot({
          path: 'docs/screens/' + tag + '-' + width + '.jpg',
          quality: 94,
          type: 'jpeg',
        })
        console.log(
          width,
          r.frames,
          r.hits,
          r.score,
          r.collisions,
          r.shown,
          r.reverse,
          r.carBack,
          r.cameraBack,
          r.ghostBack,
          r.trail
        )
        assert.ok(share && share.total === Math.round(r.score * 60))
        assert.ok(r.shown > 10 && r.gates.length === 9 && r.frames > 700 && r.maxSpeed > 80)
        assert.equal(r.reverse + r.ghostBack + r.carBack, 0)
        assert.equal(r.lost, 0)
        assert.deepEqual(r.errors, [])
      } catch (e) {
        await p.screenshot({ path: 'docs/screens/' + tag + '-fail.jpg' }).catch(() => {})
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(rows, null, 2) + '\n')
  }
  checks.push('Real-time eastbound drive using held throttle and physical input events')
}
