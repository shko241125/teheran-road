import { createFileServer } from './http.mjs'
import { once } from 'node:events'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const root = fileURLToPath(new URL('../', import.meta.url))
const poses = ['idle', 'walk', 'run', 'jump', 'slip']
const views = ['body', 'bust', 'head', 'face', 'eyes']
export async function trackingQA({ browser, checks }) {
  const compare = process.argv.includes('--compare27')
  const first = process.argv.includes('--baseline')
  const quick = process.argv.includes('--quick')
  const save = process.argv.find((q) => /^--tag=\w+$/.test(q))?.slice(6) ?? 'track28'
  const out = []
  for (const key of first ? ['27'] : compare ? ['27', '28'] : ['28']) {
    const server = createFileServer(resolve(root, key === '27' ? '.tools/prior27/play' : 'play'))
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    try {
      for (const [format, w, h] of quick
        ? [['desktop', 1370, 880]]
        : [
            ['desktop', 1370, 880],
            ['mobile', 390, 844],
            ['wide', 844, 390],
          ]) {
        const touch = w < 1000
        const p = await browser.newPage({
          viewport: { width: w, height: h },
          hasTouch: touch,
          isMobile: touch,
          deviceScaleFactor: 1,
        })
        const issues = []
        p.on('pageerror', (err) => issues.push(err.message))
        await p.goto('http://127.0.0.1:' + server.address().port + '/?qa')
        await p.waitForFunction(
          () => window.nightline?.kit.current && document.querySelector('#loading').hidden
        )
        await p.evaluate(() => {
          const g = nightline.garage
          window.stepPreview = g.draw.bind(g)
          g.draw = () => {}
        })
        await p.locator('#menu').click()
        await p.locator('#operatorBtn').click()
        await p.locator('#gearRack button').nth(1).click()
        await p.waitForFunction(() =>
          ['face', 'gear'].every((n) => performance.getEntriesByName(n + '-full').length)
        )
        await p.evaluate(() => document.fonts.ready)
        const frames = quick ? [3, 4] : [1, 2, 3, 4]
        const wardrobe = quick || format === 'wide' ? [1] : [1, 2, 0]
        for (const kit of wardrobe)
          for (const frame of frames)
            for (const pace of [0, 1, 2, 3, 4]) {
              const label = [key, format, kit, views[frame], poses[pace]].join('-')
              const shot =
                kit === 1 &&
                [
                  [3, 2],
                  [3, 3],
                  [4, 4],
                  [4, 1],
                  [3, 0],
                ].some(([f, p]) => frame === f && pace === p)
              const result = await p.evaluate(
                ({ kit, frame, pace, shot, legacy }) => {
                  const { renderer: r, garage: g } = nightline
                  for (const [id, i] of [
                    ['gearRack', kit],
                    ['paceRack', pace],
                    ['frameRack', frame],
                  ])
                    document.getElementById(id).children[i].click()
                  const subject = g.inspecting
                  const eyes = subject.head.getObjectByName('Haesol • corneas')
                  const skin = subject.head.getObjectByName('Haesol • face')
                  const points = eyes.geometry.attributes.position
                  const axes = eyes.geometry.attributes.region
                  const samples = []
                  for (const sign of [-1, 1]) {
                    let dist = 1e8,
                      index = -1
                    for (let i = 0; i < points.count; i++) {
                      if (points.getX(i) * sign < 0) continue
                      const score = axes.getX(i) ** 2 + axes.getY(i) ** 2
                      if (score < dist) {
                        index = i
                        dist = score
                      }
                    }
                    samples.push(subject.root.position.clone().fromBufferAttribute(points, index))
                  }
                  const [left, right] = samples.map((v) => v.clone())
                  const span = pace === 0 ? 2 : pace === 3 ? 3.28 : pace === 4 ? 4.8 : 1.72
                  // Match the old preview's action times, including its hidden
                  // slow motion. The new UI runs at 1x until a speed is selected.
                  const dt = (legacy ? 1 : pace === 3 ? 0.67 : pace === 4 ? 0.557 : 1) / 30
                  const count = Math.ceil(30 * span),
                    frames = [],
                    orig = r.render
                  const reactions = []
                  let snap,
                    at = pace === 3 ? 45 : pace === 4 ? 29 : pace === 1 ? 30 : 22
                  r.render = function (scene, camera) {
                    eyes.updateWorldMatrix(true, false)
                    camera.updateMatrixWorld()
                    left.copy(samples[0]).applyMatrix4(eyes.matrixWorld).project(camera)
                    right.copy(samples[1]).applyMatrix4(eyes.matrixWorld).project(camera)
                    const x = (left.x + right.x) / 4 + 0.5,
                      y = 0.5 - (left.y + right.y) / 4
                    const extX = Math.max(Math.abs(left.x), Math.abs(right.x))
                    const extY = Math.max(Math.abs(left.y), Math.abs(right.y))
                    frames.push([
                      x,
                      y,
                      (1 - Math.max(extX, extY)) * 0.5,
                      Math.hypot(left.x - right.x, left.y - right.y) * 0.5,
                    ])
                    if (frame === 3 && [3, 4].includes(pace)) {
                      const { x, y, z } = skin.material.userData.expression.value
                      const { x: dx, y: dy } = eyes.material.uniforms.gaze.value
                      // Compare the motion time, not how many frames the PC can draw.
                      if (
                        [11, 20, 24, 29, 32, 38, 40, 45, 49, 51, 54, 60, 65, 78, 86].includes(frames.length)
                      )
                        reactions.push(
                          [frames.length, dx, dy, x, y, z || 0].map((q) => Math.round(q * 1000) / 1000)
                        )
                    }
                    if (shot && frames.length === at) {
                      orig.call(this, scene, camera)
                      snap = true
                    }
                  }
                  try {
                    for (let i = 1; i <= count; i++) window.stepPreview(i * 1000 * dt, dt, false)
                  } finally {
                    r.render = orig
                  }
                  const peak = (fn) => Math.max(...frames.map(fn))
                  const round = (n) => Math.round(n * 10000) / 10000
                  return {
                    frames: frames.length,
                    ...(reactions.length ? { reactions } : {}),
                    clipped: frames.filter((v) => v[2] < 0).length,
                    near: frames.filter((v) => v[2] < 0.08).length,
                    margin: round(-peak((v) => -v[2])),
                    x: round(peak((v) => Math.abs(v[0] - 0.5))),
                    y: round(peak((v) => Math.abs(v[1] - 0.5))),
                    dx: round(
                      peak((v, i) => (i ? Math.hypot(v[0] - frames[i - 1][0], v[1] - frames[i - 1][1]) : 0))
                    ),
                    separation: [round(-peak((v) => -v[3])), round(peak((v) => v[3]))],
                    snap,
                  }
                },
                { kit, frame, pace, shot, legacy: key === '27' }
              )
              const { snap, ...metrics } = result
              if (snap) await p.screenshot({ path: 'docs/screens/focus' + label + '.jpg', quality: 95 })
              out.push({ key, format, kit, view: views[frame], pace: poses[pace], ...metrics })
            }
        assert.deepEqual(issues, [])
        const items = out.filter((v) => v.key === key && v.format === format)
        const samples = items.reduce((n, v) => n + v.frames, 0),
          clipped = items.reduce((n, v) => n + v.clipped, 0)
        console.log(key, format, samples, clipped, 'worst', items.sort((a, b) => a.margin - b.margin)[0])
        await p.close()
      }
    } finally {
      server.close()
      server.closeAllConnections()
    }
  }
  writeFileSync('docs/simulation/' + save + '.json', JSON.stringify(out, null, 2) + '\n')
  for (const row of out)
    if (row.key !== '27') {
      assert.ok(row.clipped === 0 && row.margin >= 0.1, JSON.stringify(row))
      if (row.view === 'face' && ['jump', 'slip'].includes(row.pace)) {
        const read = (t) => row.reactions.find(([f]) => f === t)
        if (row.pace === 'jump') {
          assert.ok(read(54)[2] - read(38)[2] > 5, 'eyes turn down before touching ground')
          assert.ok(read(65)[3] < -0.6 && read(65)[4] > 0.38, 'brow and breath respond together')
        } else {
          assert.ok(read(24)[1] < -6 && read(40)[2] > 4.8, 'lateral glance gives way to a plant')
        }
      }
    }
  checks.push(
    'Project eye landmarks from the actual running, jumping and side-step rigs through the inspection cameras'
  )
}
