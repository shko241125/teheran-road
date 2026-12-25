import { lens } from './stills.mjs'
import { strict as assert } from 'node:assert'
import { writeFileSync } from 'node:fs'
export async function turnsQA({ open, checks }) {
  const p = await open(1440, 880)
  const rows = []
  await lens(p)
  // Keep rendering while holding the final fixed simulation sample. The
  // shots and measurements share the same steer angles and instance stream.
  await p.evaluate(() => {
    const a = nightline,
      g = a.game
    a.step = g.update.bind(g)
    g.update = () => {}
    g.lighting = 1
    g.precip = 1
    a.wheels = () => {
      const pads = []
      a.vehicle.root.traverse((m) => {
        if (m.name === 'knuckle') pads.push([m.position.x, m.position.z, m.rotation.y])
      })
      const stream = []
      for (const child of a.scene.children) {
        const f = child.geometry?.attributes
        if (!child.isInstancedMesh || !f?.report) continue
        if (!f.wheelZ) throw Error('Missing wheel centres')
        for (let k = 0; k < child.count; k++)
          stream.push({ style: child.name, angle: f.report.getZ(k), spin: f.report.getW(k) })
      }
      return { pads, stream }
    }
  })
  const shot = async (name, type, eye, aim, fov) => {
    await p.evaluate(
      ({ type, eye, aim, fov }) => {
        const app = nightline,
          g = app.game
        const car = type === 'chase' ? g.chaser : g
        const c = Math.cos(car.a),
          s = Math.sin(car.a)
        const rel = ([x, y, z]) => [car.x + x * c - z * s, y, car.z + x * s + z * c]
        app.still = { eye: rel(eye), aim: rel(aim), fov }
      },
      { type, eye, aim, fov }
    )
    await p.waitForTimeout(300)
    const sample = await p.evaluate(() => {
      const { game: g, wheels } = nightline
      const { pads, stream } = wheels()
      const leader = stream.find((s) => s.style === 'retriever close')
      return {
        pose: [g.x, g.z, g.a],
        steer: g.wheelTurn,
        pads,
        count: stream.length,
        peak: Math.max(0, ...stream.map((q) => Math.abs(q.angle))),
        finite: stream.every((q) => Number.isFinite(q.angle + q.spin)),
        chaser: leader,
        agent: g.chaser?.steer,
      }
    })
    assert.ok(sample.count && sample.finite)
    console.log(name, sample.steer, sample.peak, sample.agent)
    rows.push({ name, ...sample })
    await p.screenshot({ path: 'docs/screens/' + name + '.jpg', type: 'jpeg', quality: 95 })
    return sample
  }
  await p.evaluate(() => {
    const { step, game: g } = nightline
    g.newRun(true)
    for (let i = 0; i < 85; i++) step({ gas: 1, turn: i === 76 ? 1 : 0 })
  })
  const bend = await shot('turn-rack', 'player', [3.46, 0.72, -3.34], [0.9, 0.45, -1.19], 36)
  assert.equal(bend.pads.filter((q) => q[1] < 0 && q[2] < -0.08).length, 2)
  assert.equal(bend.pads.filter((q) => q[1] > 0 && q[2] === 0).length, 2)
  await shot('turn-signal', 'player', [-4.1, 1.61, 5.95], [0.58, 1.02, -0.52], 43)
  await p.evaluate(() => {
    const { step, game: g } = nightline
    for (let i = 0; i < 50; i++) step({ gas: 1 })
  })
  const align = await shot('turn-unwind', 'player', [-3.65, 1.24, -4.69], [0.04, 0.86, -0.36], 41)
  assert.ok(align.steer < -0.05)
  const chase = await p.evaluate(() => {
    const { step, game: g } = nightline
    g.startReplay('decoy')
    for (let i = 0; i < 370; i++) {
      step({ gas: 1, turn: i === 71 || i === 97 ? -1 : 0 })
      if (Math.abs(g.chaser?.steer) > 0.058 && g.chaser.v > 8) return i
    }
    return -1
  })
  console.log('pursuit step', chase)
  const chaseShot = await shot('turn-pursuit', 'chase', [2.97, 1.04, -5.19], [-0.36, 0.79, -0.56], 44)
  assert.ok(Math.abs(chaseShot.agent - chaseShot.chaser.angle) < 1e-6)
  assert.ok(Math.abs(chaseShot.agent) > 0.04)
  await p.evaluate(() => {
    const { step, game: g } = nightline
    g.newRun(false)
    for (let i = 0; i < 8600 && g.z > 1291; i++) step({ gas: 1 })
  })
  await shot('turn-arrival', 'player', [4.3, 4.55, 7.38], [0.39, 0.53, -3.16], 52)
  await p.evaluate(() => {
    const { step, game: g } = nightline
    for (let n = 0; n < 1600 && g.stage === 0; n++) step({ gas: 1 })
  })
  await shot('turn-kerb', 'player', [4.9, 1.58, 5.41], [0.28, 0.86, -1.65], 46)
  await p.close()
  writeFileSync('docs/simulation/turns.json', JSON.stringify(rows, null, 2) + '\n')
  checks.push(
    'Front hub rotation, stable rear axle, counter-steer, chase curvature reaching the instanced wheel shader and physical station approach'
  )
}
