// Render normally and send real key events or CDP touchscreen contacts.
// The evaluator only reads positions and the rendered UI. It never writes game state.
import { chromium } from 'playwright-core'
import { writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--disable-background-timer-throttling', '--enable-webgl', '--ignore-gpu-blocklist'],
})
const profiles = process.argv.slice(2)
mkdirSync('docs/simulation', { recursive: true })
const capture = async (p, file) =>
  p.screenshot({ path: 'docs/screens/' + file + '.jpg', type: 'jpeg', quality: 91 })
async function run(profile) {
  const touch = profile.includes('touch')
  const rescue = profile.includes('rescue')
  const echo = profile.includes('echo')
  const coached = profile.includes('coach')
  let nextRead = 0,
    coast = false
  const route = rescue ? 'rescue' : profile.includes('escort') ? 'escort' : 'decoy'
  const h = touch ? 402 : 800,
    w = touch ? 890 : 1360
  const p = await browser.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    hasTouch: touch,
    isMobile: touch,
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200))
  })
  const begin = Date.now()
  await p.goto(touch ? pathToFileURL(resolve('Nightline.html')).href + '?qa' : 'http://127.0.0.1:4173/?qa')
  await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
  const load = Date.now() - begin
  const cdp = touch ? await p.context().newCDPSession(p) : null
  let pressed = [],
    events = 0,
    cycles = 0
  async function controls(want = []) {
    if (pressed.join() === want.join()) return
    if (touch) {
      if (pressed.length) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      if (want.length) {
        const points = await p.evaluate((names) => {
          const stick = document.body.classList.contains('stickMode')
          const direction = Number(names.includes('KeyD')) - Number(names.includes('KeyA'))
          const forward = Number(names.includes('KeyW')) - Number(names.includes('KeyS'))
          const point = (elem, x = 0, y = 0) => {
            const b = elem.getBoundingClientRect()
            if (!b.width || !b.height) throw Error('Missing touch area ' + elem.outerHTML.slice(0, 80))
            return { x: b.left + (b.width * (1 + x)) / 2, y: b.top + (b.height * (1 - y)) / 2 }
          }
          const list = []
          if (stick && (direction || forward))
            list.push(
              point(document.querySelector('#stick'), direction * 0.83, forward * (direction ? 0.47 : 0.92))
            )
          for (const key of names)
            if (!stick || !['KeyA', 'KeyD', 'KeyW', 'KeyS'].includes(key))
              list.push(point(document.querySelector('[data-key=' + key + ']')))
          return list.map((q, i) => ({ ...q, id: i + 1 }))
        }, want)
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points })
      }
    } else {
      for (const k of pressed) if (!want.includes(k)) await p.keyboard.up(k)
      for (const k of want) if (!pressed.includes(k)) await p.keyboard.down(k)
    }
    pressed = want
    events++
  }
  async function action(key, selector) {
    await controls()
    if (touch) await p.locator(selector).tap({ timeout: 2500 })
    else await p.keyboard.press(key, { delay: 61 })
    events++
  }
  if (rescue || echo) {
    const tap = (selector) => (touch ? p.locator(selector).tap() : p.locator(selector).click())
    if (touch) {
      await tap('#menu')
      await tap('#garageBtn')
      await tap('#carNext')
      await tap('#carChoose')
      if (!(await p.locator('#panel').isVisible())) await tap('#menu')
    } else await tap('#menu')
    await tap(echo ? '#echoMission' : '#sideMission')
    await p.waitForFunction(
      (s) => nightline.game.stage === s && !document.querySelector('#panel').open,
      echo ? 7 : 6
    )
  }
  const inspect = () =>
    p.evaluate(() => {
      const b = window.nightline,
        g = b.game,
        m = g.mission,
        o = g.objective
      const lane = g.x - b.center(g.z),
        v = g.s[3]
      let closest = 999
      for (let i = 8; i < 8 + 128 * 4; i += 4) {
        if (g.bus && ((i - 8) / 4) % 8 === 3) continue
        if (Math.abs(g.s[i + 2] - (g.lane ?? lane)) < 2.25 && g.z > g.s[i])
          closest = Math.min(closest, g.z - g.s[i])
      }
      const r = g.rescue
      const side = r
        ? {
            phase: r.phase,
            turn: r.next?.direction || 0,
            to: r.next ? r.next.enter - r.u : null,
            precise: r.precise,
            missed: r.misses,
            chosen: r.locked,
            leg: r.leg,
            corner: r.index,
            wait: r.waited,
            called: r.called,
            hide: r.hide,
            rough: !!r.rough,
            startled: r.startles,
            hand: r.hand,
            rank: r.rank,
            carId: g.vehicleId,
            overrides: r.overrides,
            stops: r.stops,
          }
        : null
      return {
        echo: g.echo
          ? {
              phase: g.echo.phase,
              index: g.echo.index,
              perfect: g.echo.perfect,
              primary: g.echo.primary,
              both: g.echo.both,
              rank: g.echo.rating?.rank,
              faults: g.echo.faults,
              retries: g.echo.retries,
              vehicle: g.vehicleId,
              selected: document.querySelector('#echoStation').classList.contains('marked')
                ? 'station'
                : 'shuttle',
            }
          : null,
        side,
        stage: g.stage,
        z: g.z,
        v,
        lane,
        aim: g.lane ?? lane,
        x: g.x,
        walk: g.walk,
        prompt: g.prompt,
        target: o ? o.x - b.center(o.z) : 0,
        distance: o ? Math.hypot(g.z - o.z, g.x - o.x) : 0,
        closest,
        coach: document.querySelector('#coach').hidden
          ? ''
          : document.querySelector('[data-key].suggest')?.dataset.key || '',
        heat: g.heat,
        gap: m.gap,
        boost: g.charge,
        active: g.boostTime,
        kind: g.interaction?.kind || '',
        valid:
          document.querySelector('#tuner').classList.contains('aligned') && g.interaction?.cooldown <= 0,
        step: m.next,
        mark: m.mark,
        scans: m.scans,
        misses: m.misses,
        lit: m.cleared,
        collisions: m.collisions,
        retries: m.restarts,
        boosts: m.boosts,
        secs: g.time,
        locked: m.locks,
        end: document.querySelector('#panel').open,
        fps: b.info().fps,
        quality: b.info().quality,
        route: m.route,
        earned: g.earned,
      }
    })
  let last = '',
    lastLane = -1e4,
    lastAction = -1e4,
    lastBoost = -1e4,
    peakHeat = 0,
    maxV = 0
  const log = [],
    fps = [],
    frames = []
  const start = Date.now()
  let s,
    old = start
  try {
    while (Date.now() - start < 220000) {
      s = await inspect()
      let now = Date.now() - start
      peakHeat = Math.max(s.heat, peakHeat)
      maxV = Math.max(s.v, maxV)
      const state = (
        echo
          ? [s.echo.phase, s.echo.index, s.echo.perfect, s.echo.retries]
          : rescue
            ? [s.side?.phase, s.walk, s.side?.corner, !!s.side?.chosen]
            : [s.stage, s.kind, s.walk, s.step, s.mark, s.retries]
      ).join('/')
      if (state !== last) {
        const row = [
          +(now / 1000).toFixed(2),
          state,
          +s.z.toFixed(2),
          +s.v.toFixed(1),
          s.scans,
          s.lit,
          s.collisions,
          +s.heat.toFixed(2),
        ]
        log.push(row)
        last = state
        console.log(profile, ...row)
        if (s.stage === 3 && s.mark === 1 && s.retries === 0) await capture(p, profile + '-road')
        if (s.stage === 0 && s.step === 3) await capture(p, profile + '-signal')
        if (echo && s.echo.phase === 'pass' && s.echo.index === 1) await capture(p, profile + '-pass')
        if (echo && s.echo.phase === 'bonus') await capture(p, profile + '-switch')
        if (rescue && s.side.phase === 'heel') await capture(p, profile + '-dog')
        if (rescue && s.side.phase === 'inbound' && s.side.corner === 2 && s.side.chosen)
          await capture(p, profile + '-road')
      }
      cycles++
      fps.push(s.fps)
      frames.push(Date.now() - old)
      old = Date.now()
      if (s.end) break
      if (echo && s.stage === 7) {
        const keys = ['KeyW']
        if (now >= nextRead) {
          nextRead = now + 363
          if (s.echo.phase === 'route') {
            if (touch && s.echo.selected === 'station' && now - lastLane > 700) {
              keys.push('KeyD')
              lastLane = now
            } else if (!touch && s.echo.selected === 'shuttle' && now - lastLane > 700) {
              keys.push('KeyA')
              lastLane = now
            }
          } else if (['KeyE', 'KeyA', 'KeyD'].includes(s.coach)) keys.push(s.coach)
        }
        await controls(keys)
      } else if (rescue && s.stage === 6) {
        const r = s.side
        if (r.phase === 'outbound' || r.phase === 'inbound') {
          const input = ['KeyW']
          if (r.turn && !r.chosen && r.to < 22 && now - lastLane > 420) {
            input.push(r.turn === 1 ? 'KeyD' : 'KeyA')
            lastLane = now
          }
          await controls(input)
        } else if (r.phase === 'trail' || r.phase === 'heel') {
          if (
            !s.walk ||
            s.prompt === '같이 탑승' ||
            (r.phase === 'trail' && s.prompt === '손 내밀기' && !r.hide) ||
            (r.phase === 'heel' && r.wait && !r.called)
          ) {
            await controls()
            if (now - lastAction > 390) {
              await action('e', '#use')
              lastAction = now
            }
          } else await controls(['KeyW'])
        } else await controls()
      } else if (s.kind) {
        await controls()
        if (s.kind === 'tuning' && s.valid && now - lastAction > 252) {
          await action('e', '#lock')
          lastAction = now
        } else if (s.kind === 'choice' && now - lastAction > 1150) {
          await action(route === 'escort' ? '1' : '2', '#' + route)
          lastAction = now
        }
      } else if (s.stage === 1 || s.stage === 2) {
        if (!s.walk || (s.stage === 1 ? s.prompt === '조율 시작' : s.distance < 3.85)) {
          await controls()
          if (now - lastAction > 400) {
            await action('e', '#use')
            lastAction = now
          }
        } else await controls(['KeyW', 'Space'])
      } else if (coached) {
        // The coached driver follows the same labels that light up on the HUD.
        // Look at the HUD roughly twice a second and tap, never hold, a lane.
        let tap = ''
        if (now >= nextRead) {
          nextRead = now + 354
          coast = s.coach === 'Space'
          if (['KeyA', 'KeyD', 'ShiftLeft'].includes(s.coach)) tap = s.coach
        }
        const input = coast ? ['Space'] : ['KeyW']
        if (tap) input.push(tap)
        await controls(input)
      } else {
        const input = []
        let brake = false,
          gas = true,
          turn = 0
        if (
          s.stage === 0 &&
          s.step === 5 &&
          s.distance < 57 &&
          s.v > Math.max(5, Math.sqrt(18 * s.distance))
        ) {
          gas = false
          brake = true
        }
        if (s.route === 'escort' && s.z > 83) {
          const target = Math.min(24, Math.max(9, 18 + (41 - s.gap) * 0.5))
          gas = s.v < target + 1
          brake = s.v > target + 4
        }
        const finish = s.stage === 3 && s.mark >= (route === 'decoy' ? 3 : 4)
        if (now - lastLane > 445 && s.v > 6 && s.v > 0 && !brake) {
          if (!finish && s.distance < 148 && Math.abs(s.target - s.aim) > 2.1)
            turn = Math.sign(s.target - s.aim)
          else if (s.closest < Math.max(21, s.v * 0.89) && (finish || s.distance > 102))
            turn = s.aim > 7 ? -1 : 1
          if (turn) lastLane = now
        }
        if (gas) input.push('KeyW')
        if (brake) input.push('Space')
        if (turn) input.push(turn > 0 ? 'KeyD' : 'KeyA')
        if (
          !turn &&
          !brake &&
          s.active <= 0 &&
          s.boost >= 40 &&
          now - lastBoost > 2100 &&
          ((s.stage === 0 && s.step < 4 && s.boost >= 80 && s.closest > 85) ||
            (s.route === 'decoy' && s.gap < 24 && s.closest > 40))
        ) {
          input.push('ShiftLeft')
          lastBoost = now
        }
        await controls(input)
      }
      await p.waitForTimeout(86 + Math.round(30 * Math.sin(cycles * 0.64) ** 2))
    }
    await controls()
    await capture(p, profile + '-result')
    if (echo) {
      assert.ok(s.end && s.stage === 4)
      assert.equal(s.echo.primary, touch ? 'shuttle' : 'station')
      assert.equal(s.echo.index, 3)
      assert.equal(s.echo.both, true)
      assert.equal(s.echo.retries, 0)
    } else if (rescue) {
      assert.equal(s.side?.phase, 'done')
      assert.equal(s.side.precise, 7)
      assert.equal(s.side.rank, 'S')
      assert.equal(s.earned & 3840, 3840)
      assert.ok(s.end && s.stage === 4)
    } else {
      assert.ok(s.end && s.stage === 4 && s.route === route, 'No ending in real time')
      assert.equal(s.earned & 7, 7)
      assert.ok(s.scans >= 2 && s.lit > 0)
    }
    assert.deepEqual(errors, [])
  } catch (e) {
    errors.push(e.message)
    process.exitCode = 1
    await capture(p, profile + '-issue')
    console.log('FAIL', profile, s, e.message)
  } finally {
    const sorted = frames.sort((a, b) => a - b),
      quantile = (x) => sorted[Math.floor(x * sorted.length)]
    const rec = {
      profile,
      engine: browser.version(),
      viewport: [w, h],
      loadMs: load,
      wallSeconds: (Date.now() - start) / 1000,
      events,
      cycles,
      meanSampledFps: +(fps.reduce((a, b) => a + b, 0) / fps.length).toFixed(1),
      p50InputMs: quantile(0.5),
      p95InputMs: quantile(0.95),
      peakHeat,
      maxV,
      end: s,
      errors,
      log,
    }
    writeFileSync('docs/simulation/' + profile + '.json', JSON.stringify(rec, null, 2))
    console.log('Result', profile, rec.wallSeconds, rec.meanSampledFps, rec.errors.length)
    await p.close()
  }
}
try {
  for (let profile of profiles.length ? profiles : ['keyboard-decoy', 'touch-escort']) await run(profile)
} finally {
  await browser.close()
}
