import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { transmissions } from '../src/walkie.js'

export async function radioQA({ browser, checks }) {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const live = process.argv.includes('--live')
  const quick = process.argv.includes('--quick')
  const diagnose = process.argv.includes('--diagnose')
  const tag =
    process.argv.find((a) => /^--tag=[\w-]+$/.test(a))?.slice(6) ?? (live ? 'radio-live32' : 'radio32')
  const history = []
  const server = createFileServer(root + 'play')
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const publicURL = 'https://shko241125.github.io/teheran-road/play/'
  try {
    for (const [width, height, local] of quick || live
      ? [
          [1380, 860],
          [390, 844],
          [568, 320],
        ]
      : [
          [1380, 860],
          [820, 740],
          [320, 568],
          [390, 844],
          [844, 390],
          [568, 320],
          [1200, 800, true],
        ]) {
      const mobile = width <= 844
      const page = await browser.newPage({
        viewport: { width, height },
        isMobile: mobile,
        hasTouch: mobile,
        deviceScaleFactor: 1,
      })
      const target = live
        ? publicURL
        : local
          ? pathToFileURL(root + 'Nightline.html').href
          : 'http://127.0.0.1:' + server.address().port + '/'
      const errors = []
      page.on('pageerror', (e) => {
        console.log('Error', e.message.slice(0, 250))
        errors.push(e.message.slice(0, 250))
      })
      page.setDefaultTimeout(8800)
      const series = []
      history.push({ width, height, local: !!local, live, series, errors })
      const tap = async (sel) => (mobile ? page.locator(sel).tap() : page.locator(sel).click())
      const wait = async (fn) => page.waitForFunction(fn, null, { timeout: 10800 })
      async function shot(key) {
        const record = await page.evaluate(() => {
          const rect = (s) => {
            const b = document.querySelector(s).getBoundingClientRect()
            return [b.left, b.top, b.right, b.bottom].map(Math.round)
          }
          const bars = ['#broadcast', '#motionRack', '#inspectMode', '#turntable'].map(rect)
          const [a, m, i, stage] = bars
          const intersects = (b) =>
            Math.min(a[2], b[2]) > Math.max(a[0], b[0]) && Math.min(a[3], b[3]) > Math.max(a[1], b[1])
          const outside = a[0] < stage[0] || a[1] < stage[1] || a[2] > stage[2] || a[3] > stage[3]
          const q = nightline.garage.inspecting
          const face = q.head.getObjectByName('Haesol • face')
          const point = q.head.position.clone()
          const mouth = [Infinity, Infinity, -Infinity, -Infinity]
          for (const j of window.lipIndices) {
            face.getVertexPosition(j, point).applyMatrix4(face.matrixWorld).project(window.testCamera)
            const x = (point.x + 1) * 0.5 * (stage[2] - stage[0]) + stage[0]
            const y = (1 - point.y) * 0.5 * (stage[3] - stage[1]) + stage[1]
            mouth[0] = Math.min(mouth[0], Math.floor(x))
            mouth[1] = Math.min(mouth[1], Math.floor(y))
            mouth[2] = Math.max(mouth[2], Math.ceil(x))
            mouth[3] = Math.max(mouth[3], Math.ceil(y))
          }
          const occluded = intersects(mouth) || intersects(rect('#carBack'))
          const board = document.getElementById('broadcast')
          const ratio = nightline.renderer.getPixelRatio()
          return {
            mouth,
            ratio,
            occluded,
            cropped: board.scrollWidth > board.clientWidth + 1,
            text: document.getElementById('airSay').textContent,
            word: document.querySelector('#airSay .saying')?.textContent ?? '',
            phase: document.getElementById('airNo').textContent,
            bars,
            overlap: outside || intersects(m) || intersects(i),
            bones: q.head.rotation.toArray().slice(0, 3),
            shape: [...face.morphTargetInfluences],
            triangles: nightline.info().triangles,
            gl: nightline.renderer.getContext().getError(),
          }
        })
        console.log(
          width,
          key,
          record.text,
          record.word,
          record.shape.map((k) => k.toFixed(2)).join(' '),
          record.overlap
        )
        series.push({ key, ...record })
        await page.screenshot({
          path: 'docs/screens/' + tag + '-' + width + '-' + key + '.jpg',
          type: 'jpeg',
          quality: 95,
        })
        assert.equal(record.shape.length, 7)
        assert.equal(record.gl, 0)
        assert.ok(record.shape.every((x) => x >= 0 && x <= 1))
        if (!diagnose) {
          assert.equal(record.overlap, false)
          assert.equal(record.cropped, false, 'Subtitle beyond its button')
          assert.ok(record.mouth.every(Number.isFinite))
          assert.equal(record.occluded, false, 'Lips intersect caption')
        }
        return record
      }
      try {
        if (local) await page.context().setOffline(true)
        await page.goto(target + '?studio=radio&qa', { waitUntil: 'domcontentloaded', timeout: 25600 })
        await page.waitForFunction(
          () =>
            window.nightline?.garage?.inspecting?.head.getObjectByName('Seoyeon Ahn • 219') &&
            document.getElementById('airSay')?.textContent &&
            !document.getElementById('broadcast').hidden,
          null,
          { timeout: 19500 }
        )
        await page.evaluate(() => {
          const renderer = nightline.renderer,
            draw = renderer.render
          renderer.render = function (scene, cam) {
            if (scene?.userData.depot) window.testCamera = cam
            return draw.apply(this, arguments)
          }
          const face = nightline.garage.inspecting.head.getObjectByName('Haesol • face')
          const { land, position } = face.geometry.attributes
          window.lipIndices = []
          for (let i = 0; i < land.count; i++)
            if (
              land.getX(i) > 0.75 &&
              land.getY(i) > 901 &&
              land.getY(i) < 979 &&
              Math.abs(position.getX(i)) < 0.025
            )
              window.lipIndices.push(i)
          return document.fonts.ready
        })
        await page.waitForTimeout(450)
        await shot('first')
        await tap('#poseHold')
        const frozen = await shot('held')
        await page.waitForTimeout(150)
        const unchanged = await page.evaluate(() => [
          ...nightline.garage.inspecting.head.getObjectByName('Haesol • face').morphTargetInfluences,
        ])
        assert.deepEqual(unchanged, frozen.shape)
        // While paused, move to another message and step through the ㅂ / ㅗ pair.
        for (let n = 0; n < 4; n++) {
          if ((await page.locator('#airSay').textContent()) === transmissions[2].text && n) break
          await tap('#broadcast')
          await page.waitForTimeout(95)
        }
        assert.equal(await page.locator('#airSay').textContent(), transmissions[2].text)
        const step = () => (mobile ? tap('#poseStep') : page.keyboard.press('.'))
        for (let i = 0; i < 6; i++) await step()
        await page.waitForTimeout(144)
        const shut = await shot('seal')
        for (let i = 0; i < 4; i++) await step()
        await page.waitForTimeout(150)
        const round = await shot('round')
        if (!diagnose) {
          assert.ok(shut.shape[2] < 0.05, 'bilabial touches')
          assert.ok(round.shape[3] > 0.74, 'rounded vowel')
        }
        await tap('#poseHold')
        await wait(() => document.querySelector('#airSay .saying')?.textContent === '우')
        await shot('umbrella')
        if (!quick || width === 1380) {
          await wait(() => document.querySelector('#airSay .saying')?.textContent === '기')
          await shot('wide')
          await wait(() => document.querySelector('#airNo')?.textContent === '수신 대기')
          await shot('listen')
          await tap('#broadcast')
          await page.waitForTimeout(880)
          await shot('smile')
          await tap('#photoTake')
          await wait(
            () =>
              document.getElementById('photoSheet').open &&
              document.querySelector('#photoSheet img')?.naturalWidth
          )
          await shot('print')
          await tap('#photoClose')
        }
        await tap('#moodRack button:first-child')
        await wait(() => document.getElementById('broadcast').hidden)
        await tap('#moodRack button:nth-child(4)')
        await wait(() => !document.getElementById('broadcast').hidden)
        await tap('#carBack')
        await wait(() => !nightline.info().paused && !nightline.garage.open)
        const restored = await page.evaluate(() => nightline.renderer.getPixelRatio())
        assert.ok(restored <= 1)
        assert.deepEqual(errors, [])
      } finally {
        await page.close()
      }
    }
    checks.push(
      'Radio preview with face presets, caption step, lip shapes at one-thirtieth of a second, camera and return'
    )
  } finally {
    server.close()
    server.closeAllConnections()
    writeFileSync('docs/simulation/' + tag + '.json', JSON.stringify(history, null, 2) + '\n')
  }
}
