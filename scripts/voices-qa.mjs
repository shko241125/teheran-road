import { build } from 'esbuild'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { exchange, replyPose } from '../src/farewell.js'
import { lineMotion } from '../src/diction.js'
import { replyAt, hangUpAt } from '../src/echo.js'

export async function voicesQA({ open, checks }) {
  const driver = (
    await build({
      entryPoints: ['scripts/echo-driver.mjs'],
      write: false,
      format: 'iife',
      globalName: 'stationQA',
      bundle: true,
      minify: true,
    })
  ).outputFiles[0].text
  const tag = process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? 'voices32'
  const reports = []
  for (const [width, height, key] of [
    [1380, 860, 'station'],
    [390, 844, 'shuttle'],
    [1480, 908, 'dual'],
  ]) {
    const touch = width < 800
    const p = await open(width, height, touch, true, '&studio=radio')
    p.setDefaultTimeout(10500)
    const use = (id) => (touch ? p.locator('#' + id).tap() : p.locator('#' + id).click())
    await p.waitForFunction(() => window.nightline.garage.inspecting?.head)
    await use('gearApply')
    await p.waitForFunction(() => !nightline.garage.open && !nightline.info().paused)
    const report = { key, width, height }
    if (key !== 'dual') {
      await p.evaluate(() => nightline.game.newRun(true))
      if (touch) await use('use')
      else await p.keyboard.press('e')
      await p.waitForFunction(() => nightline.game.walk && nightline.walker?.root.visible)
      const trials = await p.evaluate(async () => {
        const frames = []
        const g = nightline.game,
          face = nightline.walker.head.getObjectByName('Haesol • face')
        for (const [who, line, total] of [
          ['haesol', '보리야, 이리 와. 같이 가자.', 2.5],
          ['control', '마지막 차가 사라졌어.', 0.68],
        ]) {
          g.say(who, line, total)
          const saved = g.radio
          for (let k = 0; g.radio === saved && k < 500; k++) {
            await new Promise(requestAnimationFrame)
            if (g.radio === saved) frames.push([{ ...saved }, face.morphTargetInfluences.slice(2)])
          }
        }
        return frames
      })
      const summary = { self: 0, control: 0, peakRound: 0, peakSpread: 0, maxError: 0 }
      for (const [message, shape] of trials) {
        const cue = lineMotion(message)
        if (message.who === 'haesol') summary.self++
        else summary.control++
        summary.peakRound = Math.max(summary.peakRound, shape[1])
        summary.peakSpread = Math.max(summary.peakSpread, shape[2])
        summary.maxError = Math.max(
          summary.maxError,
          Math.abs(shape[1] - (cue?.round ?? 0)),
          Math.abs(shape[2] - (cue?.spread ?? 0))
        )
      }
      report.street = summary
      console.log('street', JSON.stringify(summary))
      assert.ok(summary.self > 12 && summary.control > 2)
      assert.ok(summary.peakRound > 0.58 && summary.peakSpread > 0.55 && summary.maxError < 1e-6)
    }
    await p.addScriptTag({ content: driver })
    await use('menu')
    await use('echoMission')
    await p.waitForFunction(
      () => nightline.game.stage === 7 && !nightline.info().paused && nightline.game.echo
    )
    const state = await p.evaluate((key) => {
      const g = nightline.game,
        e = g.echo
      const pilot = stationQA.echoDriver({
        delay: 20,
        side: key === 'dual' ? 'station' : key,
        omitBonus: key !== 'dual',
      })
      let i = 0
      for (; i < 10800 && e.phase !== 'parking'; i++) {
        const c = pilot(g)
        if (c.action) g.action()
        g.update(c)
      }
      window.responses = []
      const record = () => {
        if (e.phase === 'call') {
          const mesh = nightline.walker.head.getObjectByName('Haesol • face')
          responses.push([
            e.arrival.elapsed,
            !!e.arrival.replied,
            mesh.morphTargetInfluences.slice(2),
            document.querySelector('#callWords').textContent,
            mesh.geometry.attributes.position.count,
          ])
        }
        if (!g.completed) requestAnimationFrame(record)
      }
      requestAnimationFrame(record)
      return { ticks: i, phase: e.phase, branch: e.both ? 'dual' : e.primary }
    }, key)
    console.log('route', JSON.stringify(state))
    assert.equal(state.phase, 'parking')
    assert.equal(state.branch, key)
    for (const [time, take] of [
      [1.47, 'listen'],
      [3.78, 'reply'],
      [5.2, 'smile'],
    ]) {
      await p.waitForFunction(
        (t) => nightline.game.echo.phase === 'call' && nightline.game.echo.arrival.elapsed > t,
        time
      )
      await p.screenshot({
        path: 'docs/screens/' + tag + '-' + key + '-' + take + '.jpg',
        type: 'jpeg',
        quality: 96,
      })
    }
    await p.waitForSelector('#panel[open]')
    const frames = await p.evaluate(() => window.responses)
    report.ticks = state.ticks
    report.samples = frames.length
    report.active = 0
    report.quiet = 0
    report.peakRound = 0
    report.peakSpread = 0
    report.maxError = 0
    report.mismatch = 0
    report.points = [...new Set(frames.map((f) => f[4]))]
    report.answer = exchange[key][1][1]
    for (const [elapsed, replied, shape, line] of frames) {
      const cue = replyPose({ arrival: { replied, elapsed }, primary: key, both: key === 'dual' })
      if (replied !== elapsed > replyAt || elapsed > hangUpAt || line !== exchange[key][+replied][1])
        report.mismatch++
      if (cue) report.active++
      else report.quiet++
      report.maxError = Math.max(
        report.maxError,
        Math.abs(shape[1] - (cue?.round ?? 0)),
        Math.abs(shape[2] - (cue?.spread ?? 0)),
        Math.abs((shape[0] - (cue?.jaw ?? 0)) * (cue?.drive === 1 ? 1 : 0))
      )
      report.peakRound = Math.max(report.peakRound, shape[1])
      report.peakSpread = Math.max(report.peakSpread, shape[2])
    }
    console.log(JSON.stringify(report))
    reports.push(report)
    fs.writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(reports, null, 2) + '\n')
    assert.equal(report.mismatch, 0)
    assert.ok(
      report.active > 15 &&
        report.quiet > 15 &&
        report.maxError < 1e-6 &&
        report.peakSpread > 0.45 &&
        report.peakRound > 0.45
    )
    await p.close()
  }
  checks.push(
    'In-game rescue radio and a full drive to each of three last-call replies, including mobile touch'
  )
}
