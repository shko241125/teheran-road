import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { padPoint, keyPoint, dispatch } from './touch-points.mjs'

const flag = (name) => process.argv.includes('--' + name)
const prior = flag('prior33') && flag('views')
const live = flag('live'),
  survey = flag('views'),
  quick = flag('quick')
const tag = process.argv.find((v) => /^--tag=[\w-]+$/.test(v))?.slice(6) ?? 'field34'
const sites = [
  ['corner', [12, 75, 648], [122, 72, 502], 69],
  ['court', [54, 3.55, 533], [114, 8, 535], 61],
  ['clock', [66, 3.1, 536.5], [75.1, 3.72, 544.4], 48],
  ['flight', [80, 2.57, 535.6], [113, 5.59, 534.4], 69],
  ['shelf', [84.6, 2.41, 530.6], [95, 4.67, 527.71], 58],
  ['shop', [88, 3.45, 535], [108, 4.12, 531], 65],
  ['vantage', [114, 7.05, 535], [77, 2.9, 539.4], 63],
  ['fountain', [77, 1.45, 541], [102, 3.22, 543.01], 66],
  ['west', [52, 2.95, 481], [69.5, 5.39, 489], 65],
  ['east', [113, 2.5, 551], [132, 4.18, 550], 69],
  ['road', [4, 6.1, 569], [90, 28, 496], 67],
  ['crown', [40, 6, 564], [96, 97, 509], 65],
  ['garden', [56.4, 3.9, 528], [96, 6.82, 536], 64, 2, 1],
  ['podium', [38, 31.33, 573.8], [108, 11, 524], 59],
  ['field', [34, 177, 599], [118, 0, 511], 53],
  ['fair', [68, 1.98, 530.76], [109.65, 7.13, 530], 60, 2, 0],
  ['tide', [69, 3.63, 532.98], [79.3, 3.832, 546.7], 54, 2, 1],
  ['lower', [67.4, 1.38, 538.07], [76, 3.19, 544.35], 54, 3, 2],
  ['midnight', [61, 3.03, 527], [88, 3.1, 542], 68, 3, 2],
  ['gold', [66, 2.12, 536.1], [75.1, 3.31, 544.4], 49, 3, 3],
  ['seats', [68, 1.7, 531.2], [73, 1.91, 520], 68, 2, 0],
  ['rain', [51, 2.68, 487], [69, 5.7, 489], 68, 3, 3],
  ['dusk', [68, 2.41, 535], [104, 6.6, 533], 61, 2, 0],
  ['dial', [118, 10.32, 534], [107.46, 4.61, 535.78], 57, 2, 1],
  ['rose', [108.14, 13.4, 534.94], [110.86, 4.8, 535], 46, 1, 1],
  ['westDoors', [60, 1.728, 485.1], [68.9, 2.24, 488.3], 72, 2, 0],
  ['sunset', [119.62, 10.48, 527], [85, 2.02, 539.09], 58, 1, 0],
  ['wide', [67.4, 2.53, 532.2], [87.98, 5.42, 541.41], 74, 2, 0],
  ['deep', [73.02, 2.04, 537.86], [94.1, 4.91, 536.59], 58, 3, 1],
]
async function views(page, shot, record) {
  const output = []
  for (const [name, p, l, f, night = 1, rain = 0] of sites) {
    await page.evaluate(
      ({ night, rain }) => {
        nightline.game.lighting = night
        nightline.game.precip = rain
      },
      { night, rain }
    )
    await page.waitForTimeout(92)
    const r = await page.evaluate(
      ({ p, l, f }) =>
        new Promise((resolve) => {
          const { renderer: r, camera } = nightline
          const draw = r.render,
            reset = r.info.reset
          // Set the survey camera before the reflection pass. A separate
          // final render would use the previous gameplay view for puddles.
          r.info.reset = function () {
            r.info.reset = reset
            reset.call(this)
            camera.position.fromArray(p)
            camera.lookAt(...l)
            camera.fov = f
            camera.updateProjectionMatrix()
            camera.updateMatrixWorld()
            r.render = function (scene, cam) {
              draw.call(r, scene, cam)
              if (cam !== camera || r.getRenderTarget()) return
              r.render = draw
              const canvas = r.domElement
              resolve({
                image: canvas.toDataURL('image/jpeg', 0.864),
                size: [canvas.width, canvas.height],
                tris: r.info.render.triangles,
              })
            }
          }
        }),
      { p, l, f }
    )
    writeFileSync(shot(name), Buffer.from(r.image.split(',')[1], 'base64'))
    output.push({ name, p, l, f, night, rain, size: r.size, tris: r.tris })
    console.log(name, r.size, r.tris)
  }
  record.views = output
}
export async function groveQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const server = createFileServer(root + (prior ? '.tools/prior33/play' : 'play'))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const phone = flag('phone')
  const runs = []
  try {
    for (const [width, height, file] of survey
      ? [[1580, 974]]
      : phone
        ? [
            [390, 844],
            [568, 320],
          ]
        : quick
          ? [[1350, 846]]
          : live
            ? [
                [1350, 846],
                [390, 844],
                [844, 390],
              ]
            : [
                [1350, 846],
                [390, 844],
                [844, 390],
                [320, 568],
                [568, 320],
                [1258, 781, true],
              ]) {
      const touch = width < 1000,
        errors = []
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: touch,
        hasTouch: touch,
      })
      const cdp = await p.context().newCDPSession(p)
      const shot = (name) => 'docs/screens/' + tag + '-' + width + '-' + name + '.jpg'
      const record = { width, height, touch, file: !!file, live, errors, shots: [] }
      runs.push(record)
      p.setDefaultTimeout(15000)
      p.on('pageerror', (e) => {
        console.log('error', e.message.slice(0, 620))
        errors.push(e.message.slice(0, 620))
      })
      p.on('console', (m) => {
        if (m.type() === 'error') {
          console.log('console', m.text().slice(-780))
          errors.push(m.text().slice(-780))
        }
      })
      const snap = async (name) => {
        const state = await p.evaluate(() => {
          const { game: g, camera: c, renderer: r, walker: w } = nightline
          const bounds = (id) => {
            const e = document.getElementById(id)
            if (!e || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) return
            const { left, top, width, height } = e.getBoundingClientRect()
            if (width > 0 && height > 0) return [left, top, left + width, top + height].map(Math.round)
          }
          const overlap = (a, b) =>
            a &&
            b &&
            Math.min(a[2], b[2]) - Math.max(a[0], b[0]) > 1 &&
            Math.min(a[3], b[3]) - Math.max(a[1], b[1]) > 1
          const hud = bounds('mission'),
            dialogue = bounds('callSub'),
            skip = bounds('skipCall')
          const pads = ['stick', 'hand', 'use', 'turbo'].map(bounds).filter(Boolean)
          const blocked = pads.filter((v) => overlap(v, hud) || overlap(v, dialogue))
          if (overlap(skip, dialogue)) blocked.push(skip)
          return {
            controls: pads.length,
            blocked,
            x: g.x,
            z: g.z,
            y: w?.root.position.y,
            heading: g.a,
            cam: c.position.toArray(),
            bits: g.grove?.bits,
            film: g.grove?.film,
            goal: g.goal,
            prompt: g.prompt,
            won: !!(g.earned & (1 << 23)),
            walk: g.walk,
            triangles: r.info.render.triangles,
            calls: r.info.render.calls,
          }
        })
        console.log(
          width,
          name,
          Math.round(state.x * 10) / 10,
          Math.round(state.z * 10) / 10,
          state.bits,
          state.film,
          state.prompt,
          state.triangles
        )
        record.shots.push({ name, ...state })
        await p.screenshot({ path: shot(name), type: 'jpeg', quality: 94 })
        assert.deepEqual(state.blocked, [], name + ' caption covers a control')
        if (record.touch && state.film) assert.equal(state.controls, 0, 'touch controls on film')
        return state
      }
      try {
        const url = live
          ? 'https://shko241125.github.io/teheran-road/play/'
          : file
            ? pathToFileURL(root + 'Nightline.html').href
            : 'http://127.0.0.1:' + server.address().port + '/'
        if (file) await p.context().setOffline(true)
        await p.goto(url + (prior ? '?qa&visit=glass' : '?qa&visit=grove'), {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        })
        if (prior) {
          await p.waitForFunction(() => window.nightline?.walker?.root && nightline.west.current)
          await p.evaluate(() => {
            const g = nightline.game
            g.s.set([58.01, 535, Math.PI / 2, 0, 0])
            g.resetCamera = true
            g.car = { x: 57.9, z: 527.2, a: -Math.PI / 2 }
          })
        } else
          await p.waitForFunction(
            () => window.nightline?.scene.getObjectByName('Teheran • Water Clock')?.userData.open
          )
        await p.evaluate(() => document.fonts.ready)
        await p.waitForTimeout(550)
        const first = await snap('arrival')
        assert.ok(first.walk && (prior || first.bits === 0))
        if (survey) await views(p, shot, record)
        else await walk(p, cdp, snap, record)
        assert.deepEqual(errors, [])
      } catch (e) {
        console.log(
          'Site error',
          e.message.slice(-510),
          errors[0],
          await p.evaluate(() => document.getElementById('loading')?.innerText).catch(() => null)
        )
        await p.screenshot({ path: shot('failed'), type: 'jpeg', quality: 95 }).catch(() => {})
        throw e
      } finally {
        await p.close()
      }
    }
  } finally {
    server.close()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(runs, null, 2) + '\n')
  }
  checks.push(
    survey
      ? 'Framing at both towers, terrace, water and shopfronts'
      : 'Capture all three plates on foot, wind the hands and return to the parked vehicle'
  )
}

async function walk(p, cdp, snap, record) {
  const use = () => (record.touch ? p.locator('#use').tap() : p.keyboard.press('e'))
  const accelerate = async (touchVector) => {
    if (record.touch) {
      const [sx, sy] = touchVector
      await dispatch(cdp, 'touchStart', await padPoint(p, sx, sy), await keyPoint(p, '#hand'))
    } else {
      await p.keyboard.down('Space')
      await p.keyboard.down('w')
    }
  }
  const stop = async () => {
    if (record.touch) await dispatch(cdp, 'touchEnd')
    else {
      await p.keyboard.up('w')
      await p.keyboard.up('Space')
    }
    await p.waitForTimeout(382)
  }
  await p.evaluate(() => {
    const n = nightline
    const a = (n.logs = [])
    let prev = performance.now()
    function sample(time) {
      const g = n.game
      if (!g.walk) return
      a.push([
        time - prev,
        g.x,
        g.z,
        n.walker.root.position.y,
        ...n.camera.position.toArray(),
        n.info().triangles,
        g.grove?.bits,
        g.grove?.film,
        g.speed,
      ])
      prev = time
      if (a.length < 7200) requestAnimationFrame(sample)
    }
    requestAnimationFrame(sample)
  })
  const point = () =>
    p.evaluate(() => {
      const n = nightline
      const v = n.camera.position
      return [n.game.x, n.game.z, n.game.a, Math.atan2(n.game.x - v.x, v.z - n.game.z)]
    })
  let lastInput = performance.now()
  const go = async (X, Z, requirement = 0) => {
    const [x, z, a, camera] = await point()
    const angle = Math.atan2(X - x, z - Z)
    const delta = angle - a,
      diff = angle - camera
    const dx = Math.sin(angle),
      dz = -Math.cos(angle)
    if (!record.touch && Math.abs(delta) > 0.025) {
      if (performance.now() - lastInput < 333) await p.waitForTimeout(338)
      const key = delta > 0 ? 'd' : 'a',
        sign = Math.sign(delta)
      await p.keyboard.down(key)
      lastInput = performance.now()
      await p.waitForFunction(([goal, side]) => (nightline.game.a - goal) * side > -0.047, [angle, sign], {
        timeout: 2200,
      })
      await p.keyboard.up(key)
    }
    await accelerate([0.94 * Math.sin(diff), 0.94 * Math.cos(diff)])
    try {
      await p.waitForFunction(
        ([X, Z, dx, dz]) => {
          const g = nightline.game
          return dx * (X - g.x) + dz * (Z - g.z) < 0.862
        },
        [X, Z, dx, dz],
        { timeout: 6100 }
      )
    } finally {
      await stop()
    }
    const [x1, z1] = await point()
    console.log('route', X, Z, 'stopped', +x1.toFixed(2), +z1.toFixed(2))
    if (requirement) assert.equal(await p.evaluate(() => nightline.game.grove.bits), requirement)
  }
  await go(84.85, 535, 1)
  await snap('foot')
  await go(91.26, 537.32, 3)
  await snap('landing')
  await go(98.92, 532.68, 7)
  await snap('second')
  await go(109.83, 535, 7)
  const up = await snap('top')
  assert.ok(up.y > 4.76 && up.y < 4.87 && up.prompt === '바늘 돌리기' && !up.won)
  await use()
  await p.waitForFunction(() => nightline.game.grove.film > 39)
  const open = await snap('turn')
  assert.ok(open.won && open.film > 0)
  await p.waitForFunction(() => nightline.game.grove.film > 182)
  await snap('bell')
  if (!quick) {
    await p.waitForFunction(() => nightline.game.grove.film > 265)
    await snap('sky')
  }
  if (quick || record.width === 568 || record.file) {
    if (record.touch) await p.locator('#skipCall').tap()
    else await use()
  }
  await p.waitForFunction(() => !nightline.game.grove.film)
  await p.waitForTimeout(270)
  const done = await snap('down')
  assert.equal(done.prompt, '차량 안내')
  await use()
  await p.waitForFunction(() => nightline.game.guide?.car)
  await accelerate([0, 0.96])
  await p.waitForFunction(() => nightline.game.prompt === '탑승', null, { timeout: 16000 })
  await stop()
  await snap('bay')
  await use()
  await p.waitForFunction(() => !nightline.game.walk)
  const end = await snap('return')
  assert.ok(end.won && !end.walk)
  const report = await p.evaluate(() => {
    const a = nightline.logs.slice(2)
    const max = (k) => Math.max(...a.map((v) => v[k]))
    const time = a.map((v) => v[0]).sort((a, b) => a - b)
    const transitions = []
    let last = 0,
      maxHop = 0,
      backwards = 0
    for (const [i, v] of a.entries()) {
      if (last !== v[8]) {
        transitions.push([v[8], v[1], v[2]])
        last = v[8]
      }
      if (!i || v[9] || a[i - 1][9]) continue
      const dy = Math.abs(v[3] - a[i - 1][3])
      maxHop = Math.max(dy, maxHop)
      if (
        v[1] > 85 &&
        v[1] < 105 &&
        a[i - 1][1] > 85 &&
        a[i - 1][1] < 105 &&
        (v[3] - a[i - 1][3]) * (v[1] - a[i - 1][1]) < -0.00001
      )
        backwards++
    }
    const route = []
    let elapsed = 0,
      prev = null
    for (const v of a) {
      elapsed += v[0]
      if (prev && prev[4] === v[8] && Math.hypot(v[1] - prev[1], v[2] - prev[2]) < 0.79) continue
      prev = [Math.round(elapsed), +v[1].toFixed(3), +v[2].toFixed(3), +v[3].toFixed(3), v[8]]
      route.push(prev)
    }
    return {
      samples: a.length,
      transitions,
      route,
      finite: a.every((v) => v.every(Number.isFinite)),
      triangles: max(7),
      highest: max(3),
      maxHop,
      backwards,
      p95: time[Math.floor(time.length * 0.95)],
      max: max(0),
      slows: time.filter((v) => v > 50).length,
      badges: nightline.game.newBadges,
      stored: JSON.parse(localStorage.getItem('blackout-1'))[0],
    }
  })
  record.measures = report
  console.log(
    'walk',
    record.width,
    report.samples,
    report.finite,
    report.maxHop,
    report.p95,
    report.max,
    report.slows,
    report.backwards
  )
  assert.ok(report.finite && report.backwards === 0 && report.stored & (1 << 23))
  assert.deepEqual(report.badges, [23])
  assert.deepEqual(
    report.transitions.map((r) => r[0]),
    [1, 3, 7]
  )
}
