import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
const root = fileURLToPath(new URL('../', import.meta.url))
const mount = '/teheran-road/play/'
export async function textureQA({ browser, checks }) {
  const out = []
  const runs = process.argv.includes('--compare26')
    ? ['26', '27', 'retry', 'phone']
    : ['27', 'retry', 'phone']
  for (const key of runs) {
    const phone = key === 'phone',
      retry = key === 'retry'
    const w = phone ? 390 : 1320,
      h = phone ? 844 : 872
    const server = createFileServer(resolve(root, key === '26' ? '.tools/prior26/play' : 'play'), mount)
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const origin = 'http://127.0.0.1:' + server.address().port + mount
    let unblock
    const waiting = new Promise((done) => (unblock = done))
    const p = await browser.newPage({ viewport: { width: w, height: h }, isMobile: phone, hasTouch: phone })
    p.setDefaultTimeout(12500)
    const counts = { face: 0, gear: 0 },
      errors = []
    p.on('pageerror', (e) => {
      console.log(e.message)
      errors.push(e.message)
    })
    p.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('ERR_FAILED')) {
        console.log(m.text().slice(0, 128))
        errors.push(m.text().slice(0, 188))
      }
    })
    try {
      await p.route(/\/media\/haesol-(face|gear)\.jpg/, async (route) => {
        const name = route.request().url().includes('face') ? 'face' : 'gear'
        counts[name]++
        if (retry && counts[name] === 1) return route.abort('failed')
        await waiting
        return route.continue()
      })
      await p.goto(origin + '?qa')
      await p.waitForFunction(
        () => window.nightline?.kit.current && document.querySelector('#loading').hidden
      )
      await p.evaluate(() => {
        const g = nightline.garage,
          d = g.draw
        g.draw = (now) => d.call(g, now, 0, false)
      })
      await p.locator('#menu').click()
      await p.locator('#operatorBtn').click()
      await p.locator('#gearRack button').nth(1).click()
      await p.locator('#frameRack button').nth(3).click()
      await p.waitForFunction(() => nightline.garage.inspecting?.head.getObjectByName('Haesol • face'))
      if (key !== '26')
        await p.waitForFunction(() =>
          ['face-small', 'gear-small'].every((key) => performance.getEntriesByName(key).length > 0)
        )
      const read = async (label) => {
        await p.waitForTimeout(200)
        const info = await p.evaluate(() => {
          const g = nightline.garage,
            r = nightline.renderer,
            face = g.inspecting.head.getObjectByName('Haesol • face')
          const sizes = {}
          g.inspecting.root.traverse((node) => {
            const map = node.material?.map
            if (map?.name || map === face.material.map || map?.image?.naturalWidth) {
              const name = map === face.material.map ? 'face' : 'gear'
              sizes[name] = [map.image?.width || 0, map.image?.height || 0]
            }
          })
          g.draw(performance.now(), 0, false)
          const o = r.domElement,
            rc = document.querySelector('#turntable').getBoundingClientRect()
          const canvas = document.createElement('canvas')
          canvas.width = canvas.height = 140
          const ctx = canvas.getContext('2d', { willReadFrequently: true })
          const k = o.width / innerWidth,
            m = o.height / innerHeight
          const d = Math.min(rc.width, rc.height) * 0.38
          ctx.drawImage(
            o,
            k * (rc.x + (rc.width - d) / 2),
            m * (rc.y + (rc.height - d) / 2),
            d * k,
            d * m,
            0,
            0,
            140,
            140
          )
          const bytes = ctx.getImageData(0, 0, 140, 140).data
          let l = 0,
            skin = 0,
            err = 0
          const prev = window.lastPixels
          for (let i = 0; i < bytes.length; i += 4) {
            l += bytes[i]
            if (bytes[i] > 100 && bytes[i] > bytes[i + 2] * 1.22 && bytes[i + 1] > 59) skin++
            if (prev) for (let n = 0; n < 3; n++) err += Math.abs(prev[i + n] - bytes[i + n])
          }
          window.lastPixels = bytes
          return {
            maps: sizes,
            red: l / 19600,
            skin: skin / 19600,
            meanError: prev ? err / 58800 : null,
            gl: r.getContext().getError(),
            textures: r.info.memory.textures,
            marks: performance
              .getEntriesByType('mark')
              .filter((m) => /^(face|gear)-/.test(m.name))
              .map((m) => [m.name, Math.round(m.startTime)]),
          }
        })
        const path = 'docs/screens/mip' + key + '-' + label + '.jpg'
        await p.screenshot({ path, quality: 94 })
        console.log(
          key,
          label,
          info.maps,
          info.red.toFixed(2),
          info.skin.toFixed(3),
          info.meanError?.toFixed(2),
          info.gl,
          info.textures
        )
        assert.equal(info.gl, 0)
        return info
      }
      const before = await read('wait')
      assert.ok(counts.face > 0 && counts.gear > 0)
      if (key !== '26') {
        assert.equal(before.maps.face[0], 256)
        assert.equal(before.maps.gear[0], 160)
      }
      unblock()
      if (retry)
        await p.evaluate(() => {
          for (let i = 0; i < 4; i++) window.dispatchEvent(new Event('online'))
        })
      await p.waitForFunction(
        () =>
          nightline.garage.inspecting.head.getObjectByName('Haesol • face').material.map.image?.width ===
          1254
      )
      if (key !== '26')
        await p.waitForFunction(() =>
          ['face-full', 'gear-full'].every((key) => performance.getEntriesByName(key).length > 0)
        )
      const after = await read('finish')
      if (key !== '26') {
        assert.ok(before.skin > 0.75 && after.meanError < 4)
        assert.ok(after.textures <= before.textures + 1)
        assert.equal(after.marks.filter(([k]) => k.endsWith('-full')).length, 2)
      }
      assert.ok(after.maps.face[0] === 1254 && after.maps.gear[0] === 1246)
      if (retry) assert.deepEqual(counts, { face: 2, gear: 2 })
      assert.deepEqual(errors, [])
      out.push({ key, w, h, counts, before, after, errors })
    } finally {
      unblock()
      await p.close()
      server.close()
      server.closeAllConnections()
    }
  }
  writeFileSync('docs/simulation/mip27.json', JSON.stringify(out, null, 2) + '\n')
  checks.push(
    'Full-size face and garment maps delayed, blocked, recovered and compared with onboard preview levels'
  )
}
