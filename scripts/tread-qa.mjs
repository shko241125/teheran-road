import { flights, tread, rise, stairEnd, stepPoint, stairFrame } from '../src/square-plan.js'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
export async function treadQA({ open, checks }) {
  const p = await open(1133, 788)
  await p.evaluate(async () => {
    await nightline.kit?.request()
  })
  const cases = []
  const [a, b] = [stepPoint(0), stepPoint(20)],
    dir = Math.atan2(b[0] - a[0], a[1] - b[1])
  for (const climb of [false, true])
    for (const speed of [1.68, 2.35, 3.67, 4.08, 6.35])
      for (const sign of [1, -1]) {
        const a = dir + (sign < 0 ? Math.PI : 0)
        const step = speed / 60,
          frames = []
        for (let i = 0; i <= (stairEnd + 1.4) / step; i++) {
          const u = sign === 1 ? -0.6 + i * step : stairEnd + 0.6 - i * step
          frames.push(stairFrame(...stepPoint(u), a))
        }
        cases.push({ climb, speed, sign, a, frames })
      }
  const rows = await p.evaluate(
    ({ cases, flights, tread, rise }) => {
      const out = []
      function surface(u) {
        const f = u >= flights[2] ? 2 : u >= flights[1] ? 1 : 0
        const n = Math.max(0, Math.min(10, Math.ceil((u - flights[f] - 0.032) / tread)))
        return -(f * 10 + n) * rise
      }
      const mm = (m) => Math.round(m * 100000) / 100
      for (const { climb, speed, sign, a, frames } of cases) {
        nightline.game.climb = climb
        const player = nightline.walker
        player.root.position.set(0, 0, 0)
        player.root.rotation.set(0, 0, 0)
        const tick = (stair, reset = false) =>
          player.update(1 / 60, speed, 0, false, 0, 0, 0, 0, { heading: a, stair, reset })
        for (let j = 0; j < 80; j++) tick(null, !j)
        const errors = [],
          low = [],
          slide = []
        let prev
        for (const f of frames) {
          tick(f)
          player.root.updateWorldMatrix(true, true)
          if (!f) continue
          const h = f.base + player.hips.position.y
          if (prev) slide.push(Math.abs(h - prev))
          prev = h
          for (const { foot, pose } of player.sides) {
            let worst = 2
            for (const c of foot.children) {
              if (!c.isMesh) continue
              const v = c.geometry.attributes.position,
                m = c.matrixWorld.elements
              const k0 = f.u + f.across * m[12] + f.back * m[14],
                k1 = f.across * m[0] + f.back * m[2],
                k2 = f.across * m[4] + f.back * m[6],
                k3 = f.across * m[8] + f.back * m[10]
              for (let i = 0; i < v.count; i++) {
                const x = v.getX(i),
                  y = v.getY(i),
                  z = v.getZ(i)
                const du = k0 + k1 * x + k2 * y + k3 * z
                const bottom = f.base + 0.009 + m[13] + m[1] * x + m[5] * y + m[9] * z
                worst = Math.min(worst, bottom - surface(du))
              }
            }
            low.push(worst)
            if (pose.support) errors.push(worst)
          }
        }
        errors.sort((a, b) => a - b)
        out.push({
          climb,
          speed,
          sign,
          samples: low.length,
          support: errors.length,
          min: mm(Math.min(...low)),
          p05: mm(errors[Math.floor(errors.length * 0.05)]),
          p95: mm(errors[Math.floor(errors.length * 0.95)]),
          max: mm(errors.at(-1)),
          below: low.filter((v) => v < -0.002).length,
          float: errors.filter((v) => v > 0.02).length,
          maxHipStepMm: mm(Math.max(...slide)),
        })
      }
      return out
    },
    { cases, flights, tread, rise }
  )
  console.table(rows)
  const prior = process.argv.includes('--baseline')
  writeFileSync(
    'docs/simulation/tread' + (prior ? '-old' : '') + '.json',
    JSON.stringify(rows, null, 2) + '\n'
  )
  if (!prior)
    for (const r of rows) {
      assert.equal(r.below, 0)
      assert.ok(r.max < 12)
      assert.ok(r.maxHipStepMm < (r.speed < 3 ? 36 : 64))
    }
  await p.close()
  checks.push(
    'Samples world coordinates of the two complete boot meshes across three stair flights, up and down for both outfits.'
  )
}
