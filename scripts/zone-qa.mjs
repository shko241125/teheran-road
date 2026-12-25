import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pathToFileURL } from 'node:url'
import { streetSites, avenueProps } from '../src/transit-layout.js'
import { solid } from '../src/clearance.js'
import { loadingShot } from './loading-shot.mjs'

// Compare an actual streamed web scene to the same renderer with the
// complete survey, then compare collision outcomes to the source data.
export async function zoneQA({ browser, checks }) {
  const server = createFileServer(fileURLToPath(new URL('../play', import.meta.url)))
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  server.unref()
  const west = /\/data\/west\.json(?:\?|$)/
  const rows = []
  const id = process.argv.find((k) => /^--tag=[a-z0-9-]+$/.test(k))?.slice(6) || 'zone22'
  const prior = process.argv.find((k) => /^--versus\d\d$/.test(k))?.slice(8)
  let reference
  const probe = (east) => {
    const blocked = typeof window === 'undefined' ? solid : window.nightline.blocked
    let samples = 0,
      obstacles = 0
    const bits = []
    for (let z = east ? 1650 : -287; z <= 2895; z += 4.73)
      for (let x = -329.04; x < 446; x += 5.9) {
        const hit = blocked(x, z, samples % 2 ? 0.36 : 1.61)
        bits[samples >> 3] = (bits[samples >> 3] || 0) | (+hit << (samples & 7))
        if (hit) obstacles++
        samples++
      }
    return { bits, samples, obstacles }
  }
  const before = probe(true),
    after = probe(false)
  async function compare(p, east) {
    const ref = east ? before : after
    const test = await p.evaluate(probe, east)
    const fixtures = await p.evaluate(() =>
      JSON.parse(JSON.stringify([nightline.streetSites, nightline.avenueProps]))
    )
    const source = JSON.parse(JSON.stringify([streetSites, avenueProps]))
    let maxError = 0
    for (const i of [0, 1]) {
      assert.equal(fixtures[i].length, source[i].length)
      source[i].forEach((row, j) => {
        const got = fixtures[i][j]
        assert.deepEqual(Object.keys(got).sort(), Object.keys(row).sort())
        for (const [k, v] of Object.entries(row)) {
          if (typeof v === 'number' && k !== 'id') maxError = Math.max(maxError, Math.abs(got[k] - v))
          else assert.equal(got[k], v)
        }
      })
    }
    assert.ok(maxError < 1e-9)
    assert.equal(test.bits.length, ref.bits.length)
    let diffs = 0
    for (let i = 0; i < ref.bits.length; i++) if (test.bits[i] !== ref.bits[i]) diffs++
    assert.equal(diffs, 0)
    return {
      maxError,
      sites: streetSites.length,
      props: avenueProps.length,
      checks: ref.samples,
      blocked: ref.obstacles,
      diffs,
    }
  }
  if (prior) {
    const p = await browser.newPage()
    const source = fileURLToPath(new URL('../.tools/prior' + prior + '/Nightline.html', import.meta.url))
    await p.goto(pathToFileURL(source).href + '?qa')
    await p.waitForFunction(() => window.nightline && document.querySelector('#loading').hidden)
    const full = await compare(p, false)
    console.log('prior ' + prior, full)
    rows.push({ mode: 'prior' + prior, full })
    await p.close()
  }
  for (const mode of ['offline', 'held', 'corrupt']) {
    const p = await browser.newPage({ viewport: { width: 1160, height: 738 } })
    const errors = [],
      hits = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.setDefaultTimeout(14500)
    let release
    const barrier = new Promise((done) => (release = done))
    p.on('request', (r) => {
      if (west.test(r.url())) hits.push(r.url().split('/').at(-1))
    })
    if (mode === 'offline') {
      await p.context().setOffline(true)
      await p.goto(pathToFileURL(resolve('Nightline.html')).href + '?qa')
    } else {
      await p.route(
        west,
        async (route) => {
          await barrier
          if (mode === 'held') return route.continue()
          const original = await route.fetch(),
            bad = Buffer.from(await original.body())
          bad[bad.length - 18] ^= 1
          await route.fulfill({ response: original, body: bad })
        },
        { times: 1 }
      )
      await p.goto('http://127.0.0.1:' + server.address().port + '/?qa', { waitUntil: 'commit' })
    }
    await p.waitForFunction(() => window.nightline && document.getElementById('loading').hidden)
    const initial = await p.evaluate(() => nightline.survey())
    const seed = await compare(p, true)
    console.log(mode, initial, seed)
    if (mode !== 'offline') {
      assert.ok(initial.raw < 1600 && initial.west)
      await p.keyboard.down('w')
      await p.waitForFunction(() => nightline.game.speed > 26)
      await p.keyboard.up('w')
      await p.waitForTimeout(240)
      if (mode === 'held') {
        await loadingShot(p, id + '-road')
        await p.keyboard.press('Tab')
        await p.waitForSelector('#kitDialog:visible')
        await loadingShot(p, id + '-held')
        release()
        await p.waitForSelector('#atlas:visible')
        await p.keyboard.press('Escape')
      } else {
        await p.evaluate(() => nightline.game.place(1945))
        await p.waitForSelector('#kitDialog:visible')
        assert.ok(await p.evaluate(() => nightline.info().paused))
        release()
        await p.waitForSelector('#kitTry:visible')
        await loadingShot(p, id + '-recover')
        assert.deepEqual(initial, await p.evaluate(() => nightline.survey()))
        await p.locator('#kitTry').click()
      }
    }
    await p.waitForFunction(() => nightline.west.current && !nightline.kit.busy && !nightline.info().paused)
    const final = await p.evaluate(() => nightline.survey())
    assert.deepEqual(final, { raw: 3416, buildings: 3415, west: false })
    const full = await compare(p, false)
    // Reset the camera origin before comparing automatic tree detail levels.
    await p.evaluate(() => nightline.game.place(2477))
    await p.waitForTimeout(180)
    const mesh = await p.evaluate(() => {
      const zones = {},
        totals = { geometries: 0, vertices: 0, instances: 0, triangles: 0 }
      for (const parent of nightline.scene.children) {
        if (!/^(walls|street) -?\d+$/.test(parent.name)) continue
        const record = [0, 0, 0]
        parent.traverse((m) => {
          if (!m.isMesh) return
          const a = m.geometry.attributes.position
          const qty = m.isInstancedMesh ? m.count : 1
          const vertices = qty * a.count,
            tri = (qty * (m.geometry.index?.count || a.count)) / 3
          record[0] += vertices
          record[1] += qty
          record[2] += tri
          totals.vertices += vertices
          totals.instances += qty
          totals.triangles += tri
          totals.geometries++
        })
        zones[parent.name] = record
      }
      return {
        zones,
        totals,
        time: performance
          .getEntriesByType('mark')
          .filter((m) => m.name.startsWith('west-'))
          .map((m) => [m.name, Math.round(m.startTime)]),
        slices: nightline.west.slices,
      }
    })
    assert.ok(mesh.totals.triangles > 50000)
    if (!reference) reference = mesh
    else {
      const differences = Object.keys({ ...mesh.zones, ...reference.zones }).filter(
        (k) => JSON.stringify(mesh.zones[k]) !== JSON.stringify(reference.zones[k])
      )
      console.log(
        'mismatches',
        differences.slice(0, 6).map((k) => [k, mesh.zones[k], reference.zones[k]])
      )
      assert.equal(differences.length, 0)
    }
    if (mode === 'held') {
      for (const [view, z] of [
        ['east', 2490],
        ['middle', 1230],
        ['west', 118],
      ]) {
        await p.evaluate((z) => {
          nightline.game.newRun(true)
          nightline.game.place(z)
        }, z)
        await p.waitForTimeout(580)
        await loadingShot(p, id + '-' + view)
      }
    }
    assert.equal(hits.length, mode === 'held' ? 1 : mode === 'corrupt' ? 2 : 0)
    assert.deepEqual(errors, [])
    console.log(mode, mesh.totals, mesh.time, full)
    rows.push({
      mode,
      initial,
      seed,
      final,
      full,
      totals: mesh.totals,
      cells: Object.keys(mesh.zones).length,
      marks: mesh.time,
      slices: mesh.slices,
      hits,
      errors,
    })
    await p.close()
  }
  server.close()
  writeFileSync('docs/simulation/' + id + '.json', JSON.stringify(rows, null, 2) + '\n')
  checks.push(
    'Held and damaged west map payloads. Compare collision, street fixture and per-cell mesh counts with a standalone scene.'
  )
}
