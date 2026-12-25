import { strict as assert } from 'node:assert'
import { writeFileSync } from 'node:fs'
import { padPoint, dispatch } from './touch-points.mjs'
export async function rideQA({ open, checks }) {
  const rows = []
  const partial = process.argv.includes('--partial')
  for (const mobile of partial ? [true] : [false, true]) {
    if ((process.argv.includes('--phoneOnly') && !mobile) || (process.argv.includes('--webOnly') && mobile))
      continue
    const page = mobile ? await open(844, 390, true, !partial) : await open(1360, 800)
    if (!mobile || partial) {
      await page.locator('#menu').click()
      await page.locator('#free').click()
    }
    const cdp = mobile ? await page.context().newCDPSession(page) : null
    const label = partial ? 'half' : mobile ? 'stick' : 'keys'
    const shot = (name) =>
      page.screenshot({ path: 'docs/screens/ride-' + label + '-' + name + '.jpg', quality: 95 })
    // Observe the real physics calls without changing inputs, clock or positions.
    await page.evaluate((partial) => {
      const { game: g, vehicle, camera } = nightline
      const r = (window.driveTrace = {
        ticks: 0,
        frames: 0,
        back: 0,
        viewBack: 0,
        cameraBack: 0,
        worstCameraBack: 0,
        minGas: 1,
        maxGas: 0,
        stopStarts: 0,
        stoppedTicks: 0,
        surge: 0,
        peakSide: 0,
        peakJump: 0,
        peakBrake: 0,
        missingInput: 0,
        travel: 0,
        viewTravel: 0,
        steady: 0,
        cameraMin: 100,
        cameraMax: 0,
        braking: 0,
        samples: [],
      })
      let prev,
        x,
        z,
        a,
        cx,
        cz,
        stopped = false
      const next = g.update
      g.update = function (c) {
        const x = g.x,
          z = g.z,
          a = g.a,
          v = g.s[3],
          drive = g.stage === 0 || g.stage === 4
        next.call(g, c)
        if (!drive || (!r.ticks && !c.gas)) return
        r.minGas = Math.min(r.minGas, c.gas || 0)
        r.maxGas = Math.max(r.maxGas, c.gas || 0)
        if ((c.gas || 0) < (partial ? 0.32 : 0.999)) r.missingInput++
        if (g.s[3] < 0.047) {
          r.stoppedTicks++
          stopped = true
        } else if (stopped && g.s[3] > 0.75) {
          stopped = false
          r.stopStarts++
        }
        r.ticks++
        const dx = g.x - x,
          dz = g.z - z,
          change = g.s[3] - v
        const f = dx * Math.sin(a) - dz * Math.cos(a)
        r.travel += f
        if (f < -0.00002) r.back++
        if (Math.abs(change) > 0.8) r.surge++
        r.peakSide = Math.max(r.peakSide, Math.abs(dx * Math.cos(a) + dz * Math.sin(a)))
        r.peakBrake = Math.max(r.peakBrake, -change * 60)
        if (g.followBrake) r.braking++
        if (r.ticks % 60 === 0)
          r.samples.push([
            r.ticks,
            +g.z.toFixed(3),
            +g.s[3].toFixed(3),
            +g.wheelTurn.toFixed(4),
            +!!g.followBrake,
          ])
      }
      function sample(time) {
        const p = vehicle.root.position
        if (r.ticks) {
          r.frames++
          if (prev !== undefined) {
            const f = (p.x - x) * Math.sin(a) - (p.z - z) * Math.cos(a)
            if (f < -0.001) r.viewBack++
            r.viewTravel += f
            const motion = (camera.position.x - cx) * Math.sin(a) - (camera.position.z - cz) * Math.cos(a)
            if (motion < -0.001) r.cameraBack++
            r.worstCameraBack = Math.max(r.worstCameraBack, -motion)
            if (g.speed > 35 && Math.abs(f) < 0.0001) r.steady++
            r.peakJump = Math.max(r.peakJump, Math.abs(f))
          }
          const d = Math.hypot(p.x - camera.position.x, p.z - camera.position.z)
          r.cameraMin = Math.min(r.cameraMin, d)
          r.cameraMax = Math.max(r.cameraMax, d)
          prev = time
          cx = camera.position.x
          cz = camera.position.z
          x = p.x
          z = p.z
          a = -vehicle.root.rotation.y
        }
        if (!r.stop) requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    }, partial)
    const start = Date.now()
    if (mobile) await dispatch(cdp, 'touchStart', await padPoint(page, 0, partial ? 0.5 : 0.93))
    else await page.keyboard.down('w')
    const until = (f, value, timeout = 180000) => page.waitForFunction(f, value, { timeout })
    await until((t) => driveTrace.ticks >= t, 248, 16000)
    await shot('first')
    await until((t) => driveTrace.ticks >= t, 936, 34000)
    await shot('convoy')
    if (mobile && !partial) {
      await until(() => nightline.game.z < 1302 || nightline.game.stage === 1)
      await shot('approach')
      await until(() => nightline.game.stage === 1, null, 36000)
    } else await until((t) => driveTrace.ticks >= t, partial ? 9660 : 8400, 200000)
    const elapsed = (Date.now() - start) / 1000
    const report = await page.evaluate(() => {
      driveTrace.stop = true
      const g = nightline.game
      return {
        ...driveTrace,
        stage: g.stage,
        collisions: g.mission.collisions,
        engine: g.sim.mode,
        x: g.x,
        z: g.z,
        v: g.s[3],
        vehicle: g.vehicle.name,
      }
    })
    if (mobile) await dispatch(cdp, 'touchEnd')
    else await page.keyboard.up('w')
    await shot('finish')
    rows.push({ label, elapsed, ...report })
    const { samples, ...summary } = rows.at(-1)
    console.log(summary)
    writeFileSync(
      'docs/simulation/ride' +
        (partial
          ? '-half'
          : process.argv.includes('--phoneOnly')
            ? '-phone'
            : process.argv.includes('--webOnly')
              ? '-web'
              : '') +
        '.json',
      JSON.stringify(rows, null, 2) + '\n'
    )
    assert.equal(report.back + report.viewBack + report.surge + report.missingInput, 0)
    assert.ok(report.peakSide < 0.008)
    assert.ok(report.cameraMax - report.cameraMin < 0.03)
    assert.ok(report.braking > 0)
    assert.equal(report.cameraBack, 0)
    assert.equal(report.collisions, 0)
    if (partial) assert.ok(report.minGas > 0.32 && report.maxGas < 0.7 && report.stopStarts > 0)
    if (mobile && !partial) {
      assert.equal(report.v, 0)
      assert.equal(report.z, 1254)
    } else assert.ok(report.ticks >= 8400)
    await page.close()
  }
  checks.push(
    partial
      ? 'Hold a half-radius touch through stops and launches with independent vehicle and camera observations.'
      : 'Uninterrupted real-time acceleration from a keyboard on the web and from a captured thumb on the offline build. Inspect tick and camera traces.'
  )
}
