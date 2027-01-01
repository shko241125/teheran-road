import { observerQA } from './observer-qa.mjs'
import { tyresQA } from './tyres-qa.mjs'
import { paceGalleryQA } from './pace-gallery-qa.mjs'
import { signalQA } from './signal-qa.mjs'
import { turnsQA } from './turns-qa.mjs'
import { replayQA } from './replay-qa.mjs'
import { rideQA } from './ride-qa.mjs'
import { stickQA } from './stick-qa.mjs'
import { keyPoint, padPoint } from './touch-points.mjs'
import { squareShots } from './square-shots.mjs'
import { treadQA } from './tread-qa.mjs'
import { plazaQA } from './plaza-qa.mjs'
import { narrowQA } from './narrow-qa.mjs'
import { perimeterQA } from './perimeter-qa.mjs'
import { studioQA } from './studio-qa.mjs'
import { wardrobeQA } from './wardrobe-qa.mjs'
import { seolhoQA } from './seolho-qa.mjs'
import { modelQA } from './model-qa.mjs'
import { ascentQA } from './ascent-qa.mjs'
import { wetQA, rainQA } from './wet-qa.mjs'
import { launchQA } from './launch-qa.mjs'
import { meshQA } from './mesh-qa.mjs'
import { gridQA } from './grid-qa.mjs'
import { paperQA } from './paper-qa.mjs'
import { landmarkQA } from './landmark-qa.mjs'
import { occupantQA } from './occupant-qa.mjs'
import { dodgeQA } from './dodge-qa.mjs'
import { echoQA } from './echo-qa.mjs'
import { skyQA } from './sky-qa.mjs'
import { atlasQA } from './atlas-qa.mjs'
import { profileScene } from './graphics.mjs'
import { operatorQA } from './operator-qa.mjs'
import { portraitQA } from './portrait-qa.mjs'
import { strideQA } from './stride-qa.mjs'
import { chassisQA } from './chassis-qa.mjs'
import { roofMapQA } from './roof-map-qa.mjs'
import { courtQA } from './court-qa.mjs'
import { glassQA } from './glass-qa.mjs'
import { roofsQA } from './roofs-qa.mjs'
import { stillQA } from './stills.mjs'
import { showcaseQA, onlineQA } from './showcase-qa.mjs'
import { startQA } from './start-qa.mjs'
import { gtQA } from './gt-qa.mjs'
import { coachProfile } from './coach-profile.mjs'
import { headStudy } from './head-study.mjs'
import { hairQA } from './hair-qa.mjs'
import { fabricQA } from './fabric-qa.mjs'
import { gearQA } from './gear-qa.mjs'
import { arrivalQA } from './arrival-qa.mjs'
import { zoneQA } from './zone-qa.mjs'
import { firstRoad } from './first-road.mjs'
import { shareQA } from './share-qa.mjs'
import { textureQA } from './texture-qa.mjs'
import { hostedQA } from './hosted-qa.mjs'
// Keep each page in its own browser context, but avoid repeatedly launching
// Chrome for checks that do not measure a cold start or a fresh GPU process.
// Retain the per-suite reports for the journal and the aggregate for CI.
async function sequence(names, suite) {
  for (const name of names) {
    const offset = [checks.length, result.length, timing.length, errors.length]
    await suites[name](suite)
    const part = {
      version: browser.version(),
      timing: timing.slice(offset[2]),
      checks: checks.slice(offset[0]),
      result: result.slice(offset[1]),
      errors: errors.slice(offset[3]),
    }
    fs.writeFileSync(
      name === 'online' ? '.tools/online.json' : 'docs/' + name + '-qa.json',
      JSON.stringify(part, null, 2)
    )
    console.log(name, part.checks.length, 'checks', part.errors.length, 'errors')
    assert.deepEqual(part.errors, [])
  }
}
const suites = {
  motors: async (s) => (await import('./vehicle-qa.mjs')).vehicleQA(s),
  figureCheck: (s) => sequence(['asset', 'mesh', 'headStudy'], s),
  actingCheck: (s) => sequence(['radio', 'voices', 'helm'], s),
  isol: async (s) => (await import('./isol-qa.mjs')).isolQA(s, tune, driveBranch),
  lab: async (s) => (await import('./lab-qa.mjs')).labQA(s),
  unit: async (s) => (await import('./unit-qa.mjs')).unitQA(s),
  bori: async (s) => (await import('./bori-qa.mjs')).boriQA(s),
  cast: async (s) => (await import('./cast-qa.mjs')).castQA(s),
  gaze: async (s) => (await import('./gaze-qa.mjs')).gazeQA(s),
  routeCheck: (s) => sequence(['turns', 'stick', 'arrival', 'street', 'zone', 'narrow'], s),
  siteCheck: (s) =>
    sequence(
      process.argv.includes('--live')
        ? ['invite', 'hosted', 'transition', 'share', 'online']
        : ['showcase', 'share', 'transition', 'hosted'],
      s
    ),
  readyPage: async (s) => (await import('./ready-qa.mjs')).readyQA(s),
  modules: async (s) => (await import('./module-gate-qa.mjs')).moduleGate(s),
  voices: async (s) => (await import('./voices-qa.mjs')).voicesQA(s),
  pass: async (s) => (await import('./pass-qa.mjs')).passQA(s),
  ridePrint: async (s) => (await import('./ride-print.mjs')).ridePrint(s),
  rideShots: async (s) => (await import('./ride-shots.mjs')).rideShots(s),
  departureProof: async (s) => (await import('./departure-proof.mjs')).departureProof(s),
  tailor: async (s) => (await import('./tailor-qa.mjs')).tailorQA(s),
  cuffs: async (s) => (await import('./cuff-qa.mjs')).cuffQA(s),
  rim: async (s) => (await import('./rim-qa.mjs')).rimQA(s),
  gardenPage: async (s) => (await import('./garden-page.mjs')).gardenPage(s),
  groveGate: async (s) => (await import('./grove-gate-qa.mjs')).groveGateQA(s),
  grove: async (s) => (await import('./grove-qa.mjs')).groveQA(s),
  helm: async (s) => (await import('./helm-qa.mjs')).helmQA(s),
  fibres: async (s) => (await import('./fibre-study.mjs')).fibreStudy(s),
  radio: async (s) => (await import('./radio-qa.mjs')).radioQA(s),
  queue: async (s) => (await import('./queue-qa.mjs')).queueQA(s),
  delivery: async (s) => (await import('./delivery-qa.mjs')).deliveryQA(s),
  summerLayout: async (s) => (await import('./summer-layout.mjs')).summerLayout(s),
  summer: async (s) => (await import('./summer-qa.mjs')).summerQA(s),
  sparks: async (s) => (await import('./sparks-qa.mjs')).sparksQA(s),
  frontage: async (s) => (await import('./frontage-qa.mjs')).frontageQA(s),
  hallWalk: async (s) => (await import('./hall-walk.mjs')).hallWalk(s),
  stitch: async (s) => (await import('./stitch-qa.mjs')).stitchQA(s),
  hallProfile: async (suite) => (await import('./hall-profile.mjs')).hallProfile(suite),
  steel: async (suite) => (await import('./steel-qa.mjs')).steelQA(suite),
  warm: async (suite) => (await import('./warm-qa.mjs')).warmQA(suite),
  photo: async (suite) => (await import('./photo-qa.mjs')).photoQA(suite),
  track: async (suite) => (await import('./tracking-qa.mjs')).trackingQA(suite),
  transition: async (suite) => (await import('./transition-qa.mjs')).transitionQA(suite),
  lines: async (suite) => (await import('./line-qa.mjs')).lineQA(suite),
  paceRoad: async (s) => (await import('./pace-road.mjs')).paceRoad(s),
  pacers: async (suite) => (await import('./pacer-qa.mjs')).pacerQA(suite),
  invite: async (suite) => (await import('./invite-qa.mjs')).inviteQA(suite),
  tex: textureQA,
  hosted: hostedQA,
  share: shareQA,
  observer: observerQA,
  tyres: tyresQA,
  signal: signalQA,
  paceGallery: paceGalleryQA,
  firstRoad,
  roofs: roofsQA,
  glass: glassQA,
  court: courtQA,
  roofMap: roofMapQA,
  zone: zoneQA,
  arrival: arrivalQA,
  gear: gearQA,
  fabric: fabricQA,
  hair: hairQA,
  headStudy,
  coach: coachProfile,
  gt: gtQA,
  turns: turnsQA,
  replay: replayQA,
  ride: rideQA,
  stick: stickQA,
  plazaShots: squareShots,
  tread: treadQA,
  plaza: plazaQA,
  narrow: narrowQA,
  perimeter: perimeterQA,
  studio: studioQA,
  wardrobe: wardrobeQA,
  seolho: seolhoQA,
  asset: modelQA,
  ascent: ascentQA,
  wet: wetQA,
  rain: rainQA,
  launch: launchQA,
  mesh: meshQA,
  grid: gridQA,
  paper: paperQA,
  landmarks: landmarkQA,
  occupant: occupantQA,
  dodge: dodgeQA,
  start: startQA,
  showcase: showcaseQA,
  online: onlineQA,
  still: stillQA,
  chassis: chassisQA,
  stride: strideQA,
  portrait: portraitQA,
  sky: skyQA,
  echo: echoQA,
  atlas: atlasQA,
  operator: operatorQA,
  profile: profileScene,
  street: streetQA,
  alley: sideQA,
}
const testName = Object.keys(suites).find((k) => process.argv.includes('--' + k))
const reportFile =
  ['cast', 'bori', 'unit', 'lab', 'isol', 'motors'].includes(testName) && process.argv.includes('--live')
    ? null
    : testName === 'paper' && process.argv.includes('--sample')
      ? 'paper-layout'
      : testName === 'online'
        ? null
        : testName === 'landmarks' && process.argv.includes('--paving')
          ? 'paving-qa'
          : testName === 'alley'
            ? 'side-qa'
            : testName === 'profile'
              ? 'profile'
              : testName
                ? testName + '-qa'
                : 'qa'
import { streetQA } from './street-qa.mjs'
import { sideQA } from './side-qa.mjs'
import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--disable-background-timer-throttling', '--enable-webgl', '--ignore-gpu-blocklist'],
})
const path = 'docs/screens'
fs.mkdirSync(path, { recursive: true })
fs.mkdirSync('docs/simulation', { recursive: true })
fs.mkdirSync('.tools', { recursive: true })
const errors = [],
  result = [],
  timing = [],
  checks = []
async function open(w, h, mobile = false, standalone = false, query = '') {
  const page = await browser.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    hasTouch: mobile,
    isMobile: mobile,
  })
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text().slice(0, 1500))
      console.log(errors.at(-1), msg.location().url.split('?')[0], msg.location().lineNumber)
    }
  })
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.log(e.message, e.stack?.slice(0, 600))
  })
  await page.goto(
    (standalone ? pathToFileURL(resolve('Nightline.html')).href : 'http://127.0.0.1:4173/') + '?qa' + query
  )
  await page.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden, null, {
    timeout: 20000,
  })
  await page.evaluate(() => document.fonts.ready)
  return page
}
async function snap(p, name) {
  await p.waitForTimeout(340)
  if (name.startsWith('garage')) {
    // The wall behind the camera is a uniform color. The selected vehicle and
    // lit depot must produce a surface with a wide luminance range.
    const range = await p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => {
            const canvas = document.querySelector('#game')
            const copy = document.createElement('canvas')
            copy.width = 100
            copy.height = 100
            const ctx = copy.getContext('2d'),
              rect = document.querySelector('#turntable').getBoundingClientRect()
            ctx.drawImage(
              canvas,
              0,
              0,
              (canvas.width * rect.width) / innerWidth,
              (canvas.height * rect.height) / innerHeight,
              0,
              0,
              100,
              100
            )
            const rgba = ctx.getImageData(22, 22, 56, 56).data
            let max = 0,
              min = 255
            for (let i = 0; i < rgba.length; i += 4) {
              const l = (rgba[i] + rgba[i + 1] + rgba[i + 2]) / 3
              max = Math.max(max, l)
              min = Math.min(min, l)
            }
            resolve(max - min)
          })
        )
    )
    assert.ok(range > 84, name + ' blank 3D preview, range ' + range)
  }
  await p.screenshot({ path: path + '/' + name + '.jpg', type: 'jpeg', quality: 92 })
  const info = await p.evaluate(() => {
    const b = nightline,
      g = b.game
    return { ...b.info(), x: g.x, z: g.z, a: g.a, v: g.speed, stage: g.stage, walk: g.walk }
  })
  console.log(name, info.stage, Math.round(info.fps), info.draws)
  result.push({ name, ...info })
  return info
}
async function measure(p, name) {
  const values = await p.evaluate(
    () =>
      new Promise((resolve) => {
        let t = [],
          prev
        function tick(n) {
          if (prev) t.push(n - prev)
          prev = n
          if (t.length >= 150) {
            const total = t.reduce((a, b) => a + b, 0)
            t.sort((a, b) => a - b)
            resolve({
              width: innerWidth,
              height: innerHeight,
              frames: t.length,
              avgFPS: Math.round(((1000 * t.length) / total) * 10) / 10,
              p50ms: +t[75].toFixed(2),
              p95ms: +t[142].toFixed(2),
              quality: nightline.info().quality,
            })
          } else requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
  )
  console.log(name, values)
  timing.push({ name, ...values })
}
async function tune(p, touch = false) {
  for (let i = 0; i < 12; i++) {
    const choice = await p.evaluate(() => nightline.game.interaction.kind === 'choice')
    if (choice) return
    await p.waitForFunction(
      () =>
        nightline.game.interaction.cooldown <= 0 &&
        document.querySelector('#tuner').classList.contains('aligned')
    )
    if (touch) await p.locator('#lock').tap()
    else await p.keyboard.press('e')
  }
  throw Error('Calibration did not finish')
}
async function driveBranch(p, route) {
  await p.evaluate((route) => {
    const g = nightline.game
    const west = route !== 'trial' ? 1 : -1
    let press = 0
    for (let i = 0; i < 22000 && !g.completed; i++) {
      const c = window.nightline.center
      const o = g.objective
      const lane = (g.lane ?? g.x - c(g.z)) * west
      const target = (o.x - c(o.z)) * west
      const to = west * (g.z - o.z)
      let turn = 0
      if (--press <= 0 && g.speed > 20) {
        if (Math.abs(target - lane) > 1.99 && to < 165) turn = Math.sign(target - lane)
        else if (g.speed < 64 && to > 100) turn = lane > 8 ? -1 : 1
        if (turn) press = 23
      }
      let brake = g.bus && g.mission.gap > 55 && g.speed > 55 && g.z > 80
      g.update({
        gas: brake ? 0 : 1,
        turn,
        brake: !!brake,
        boost: !!g.chaser && g.heat > 0.35 && g.charge >= 40 && i % 45 === 0,
      })
    }
    if (!g.completed)
      throw Error(
        'Mission did not finish, route ' + route + ' at ' + g.z + ' retries ' + g.mission.restarts
      )
  }, route)
}
try {
  const suite = { open, snap, checks, browser, measure }
  if (testName) await suites[testName](suite)
  else {
    await skyQA(suite)
    await echoQA(suite)
    await atlasQA(suite)
    await operatorQA(suite)
    await portraitQA(suite)
    await strideQA(suite)
    await dodgeQA(suite)
    await chassisQA(suite)
    await occupantQA(suite)
    {
      const p = await open(1440, 900)
      await snap(p, 'desktop')
      await p.keyboard.press('e')
      assert.equal((await snap(p, 'walk')).walk, true)
      await p.keyboard.press('e')
      await p.locator('#sound').click()
      await p.waitForFunction(
        () => [...document.querySelectorAll('audio')].every((el) => el.currentTime > 0),
        null,
        { timeout: 5000 }
      )
      await p.waitForFunction(() => nightline.audio().samples === 6)
      await p.keyboard.down('w')
      await p.waitForTimeout(1200)
      assert.ok((await snap(p, 'drive')).v > 8)
      await p.keyboard.press('d', { delay: 90 })
      await p.waitForTimeout(850)
      await p.keyboard.press('Shift', { delay: 80 })
      await snap(p, 'boost')
      assert.ok(await p.evaluate(() => nightline.audio().played > 0 && !nightline.audio().blocked))
      checks.push('Sound effects decoded, played and mixed with engine and music')
      await measure(p, 'Desktop · W held')
      await p.keyboard.up('w')
      await p.keyboard.press('Escape')
      const paused = await snap(p, 'menu')
      assert.ok(paused.paused)
      await p.waitForTimeout(200)
      assert.equal(await p.evaluate(() => nightline.game.z), paused.z)
      await p.keyboard.press('Escape')
      checks.push('W, E, sound playback, Escape and pause position')
      // Drive actual fixed simulation steps. Narrative actions are performed in the DOM.
      await p.evaluate(() => {
        const g = nightline.game
        g.newRun()
        for (let i = 0; i < 6000 && g.z > 2195; i++) g.update({ gas: 1 })
      })
      await snap(p, 'coach')
      await p.evaluate(() => {
        const g = nightline.game
        for (let i = 0; i < 12000 && !g.stage; i++) g.update({ gas: 1 })
      })
      await p.keyboard.press('e')
      assert.equal((await snap(p, 'relay')).stage, 1)
      await p.keyboard.down('w')
      await p.waitForFunction(() => nightline.game.prompt === '조율 시작', null, { timeout: 8000 })
      await p.keyboard.up('w')
      await p.keyboard.press('e')
      await p.locator('#lock').waitFor({ state: 'visible', timeout: 5000 })
      await snap(p, 'tuning')
      await tune(p)
      await snap(p, 'choice')
      await p.locator('#decoy').click()
      assert.equal(await p.evaluate(() => nightline.game.stage), 2)
      await p.reload()
      await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
      await p.locator('#menu').click()
      await snap(p, 'progress')
      await p.locator('#continueRun').click()
      await p.locator('#sound').click()
      checks.push('Stored choice survives a reload and restores the player on foot')
      assert.equal(await p.evaluate(() => nightline.game.stage), 2)
      await p.keyboard.down('w')
      await p.waitForFunction(
        () =>
          Math.hypot(nightline.game.x - nightline.game.car.x, nightline.game.z - nightline.game.car.z) < 4.4
      )
      await p.keyboard.up('w')
      await p.keyboard.press('e')
      await p.keyboard.down('w')
      assert.equal((await snap(p, 'chase')).stage, 3)
      await measure(p, 'Desktop · pursuit with rear camera')
      assert.ok(await p.evaluate(() => nightline.audio().crossfade > 0.95 && !nightline.audio().blocked))
      await p.keyboard.up('w')
      await driveBranch(p, 'decoy')
      await p.waitForFunction(() => document.querySelector('#panel').open)
      assert.equal((await snap(p, 'completed')).stage, 4)
      assert.ok(await p.evaluate(() => (JSON.parse(localStorage.getItem('blackout-1'))[0] & 23) === 23))
      await p.locator('#other').click()
      await p.keyboard.down('w')
      await p.waitForTimeout(2200)
      assert.equal((await snap(p, 'escort')).stage, 3)
      await p.keyboard.up('w')
      await driveBranch(p, 'escort')
      await p.waitForFunction(() => document.querySelector('#panel').open)
      assert.equal((await snap(p, 'passengers')).stage, 4)
      await p.locator('#resume').click()
      await p.keyboard.press('Tab')
      await snap(p, 'map')
      await p.locator('#map').click()
      assert.ok(await p.evaluate(() => !!nightline.game.pin))
      await p.reload()
      await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
      assert.equal(await p.evaluate(() => nightline.game.earned & 31), 31)
      checks.push('Relay calibration, both decisions and endings, badges, map pin and reload')
      await p.locator('#medals').click()
      await snap(p, 'medals')
      await p.locator('#resume').click()
      await p.locator('#menu').click()
      await p.locator('#trial').click()
      assert.equal((await snap(p, 'trial')).stage, 5)
      await p.keyboard.down('w')
      await p.waitForTimeout(1300)
      await p.keyboard.up('w')
      assert.ok(await p.evaluate(() => nightline.game.z > 74))
      await driveBranch(p, 'trial')
      await p.waitForFunction(() => document.querySelector('#panel').open)
      assert.ok(await p.evaluate(() => nightline.game.record > 0))
      checks.push('Reverse trial and score')
      await p.locator('#resume').click()
      await p.keyboard.press('g')
      await snap(p, 'garage')
      await p.locator('#carNext').click()
      await snap(p, 'garage-moa')
      await p.locator('#swatches button').nth(2).click()
      await p.mouse.move(200, 380)
      await p.mouse.down()
      await p.mouse.move(392, 404, { steps: 10 })
      await p.mouse.up()
      await snap(p, 'garage-side')
      await p.locator('#carChoose').click()
      assert.equal(await p.evaluate(() => nightline.game.vehicleId), 1)
      await p.reload()
      await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
      assert.equal(await p.evaluate(() => nightline.game.paint[1]), 2)
      await p.keyboard.down('w')
      await p.waitForTimeout(1650)
      await snap(p, 'moa')
      await p.keyboard.up('w')
      await p.keyboard.press('g')
      await p.locator('#carPrev').click()
      await p.keyboard.press('Escape')
      assert.equal(await p.evaluate(() => nightline.game.vehicleId), 1)
      checks.push('Garage orbit, model select, color, persistence and cancel')
      await p.close()
      const m = await open(844, 390, true, true)
      await snap(m, 'landscape')
      await m.locator('#sound').tap()
      await m.waitForFunction(
        () => nightline.audio().samples === 6 && nightline.audio().context === 'running',
        null,
        { timeout: 7000 }
      )
      const cdp = await m.context().newCDPSession(m)
      const points = [await padPoint(m, 0.51, 0.77), await keyPoint(m, '#turbo')]
      const initial = await m.evaluate(() => nightline.game.a)
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points })
      await m.waitForTimeout(555)
      const steer = await snap(m, 'multitouch')
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      assert.ok(steer.v > 3 && steer.a > initial + 0.03)
      await m.locator('[data-key=KeyR]').tap()
      await m.locator('[data-key=KeyE]').tap()
      assert.ok(await m.evaluate(() => nightline.game.walk))
      await m.locator('[data-key=KeyE]').tap()
      await m.setViewportSize({ width: 390, height: 844 })
      await snap(m, 'mobile')
      await measure(m, 'Mobile viewport · standalone')
      await m.evaluate(() => {
        let g = nightline.game
        g.newRun()
        for (let i = 0; i < 12000 && !g.stage; i++) g.update({ gas: 1 })
        g.action()
        for (let i = 0; i < 512 && g.prompt !== '조율 시작'; i++) g.update({ gas: 1 })
      })
      await m.locator('#use').tap()
      await snap(m, 'phone-tune')
      await tune(m, true)
      await snap(m, 'phone-choice')
      await m.locator('#escort').tap()
      assert.equal(await m.evaluate(() => nightline.game.mission.route), 'escort')
      await m.setViewportSize({ width: 844, height: 390 })
      await m.evaluate(() => {
        const g = nightline.game
        g.recover()
        g.action()
      })
      await snap(m, 'coach-escort')
      await driveBranch(m, 'escort')
      await m.waitForFunction(() => document.querySelector('#panel').open)
      await snap(m, 'landscape-outcome')
      await m.locator('#free').tap()
      assert.equal(await m.evaluate(() => nightline.game.stage), 4)
      checks.push(
        'Offline HTML, multi-touch throttle and turning, tap reset, exit, re-enter and free drive'
      )
      await m.locator('#menu').tap()
      await m.locator('#garageBtn').tap()
      await m.locator('#carNext').tap()
      await snap(m, 'garage-landscape')
      await m.setViewportSize({ width: 390, height: 844 })
      await snap(m, 'garage-phone')
      await m.locator('#carChoose').tap()
      assert.equal(await m.evaluate(() => nightline.game.vehicleId), 1)
      await m.close()
    }
    await sideQA(suite)
    await streetQA(suite)
  }
} catch (e) {
  errors.push(e.message)
  throw e
} finally {
  // The bundled launcher owns its private browser process. Let its 30 s
  // close/cleanup deadline run before applying our outer failure deadline.
  const then = performance.now()
  const warn = setTimeout(() => console.warn('QA browser cleanup still pending after 25 s'), 25000)
  const closing = setTimeout(() => {
    console.error('QA browser cleanup exceeded 45 seconds')
    process.exit(1)
  }, 45000)
  warn.unref()
  closing.unref()
  try {
    await browser.close()
  } finally {
    clearTimeout(warn)
    clearTimeout(closing)
  }
  const cleanup = Math.round(performance.now() - then)
  if (cleanup >= 25000) console.warn('Slow QA browser cleanup in ms', cleanup)
  console.log('Errors', errors.length)
  fs.writeFileSync(
    reportFile ? 'docs/' + reportFile + '.json' : '.tools/online.json',
    JSON.stringify(
      {
        version: browser.version(),
        timing,
        checks,
        result,
        errors,
        ...(cleanup >= 25000 ? { slowBrowserCleanupMs: cleanup } : {}),
      },
      null,
      2
    )
  )
  if (errors.length) process.exitCode = 1
}
