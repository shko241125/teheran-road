import * as T from 'three'
import { lawns, undergrowth } from './grove-lawn.js'
export { survey } from './grove-lawn.js'
import { beds, roundBeds } from './grove-plan.js'
import { terrace } from './grove-terrace.js'
import { gardenSteps } from './grove-steps.js'
import { storefronts } from './grove-fronts.js'
import { paving } from './grove-stone.js'
import { fittings } from './grove-batch.js'
import { lettering } from './grove-symbols.js'
import { clockFace, clockView } from './grove-clock.js'
export * as rules from './grove-story.js'
export { groveMap } from './grove-symbols.js'

function gardens(group, batch) {
  const rack = batch(group, 'Field • seats')

  for (const [x, z, w, d] of beds) {
    const l = Math.max(w, d),
      b = Math.min(w, d),
      a = w > d ? 0 : Math.PI / 2
    rack.box(x, 0.193, z, w - 0.17, 0.386, d - 0.17, 0x59544a)
    rack.box(x, 0.434, z, w, 0.116, d, 0xa69984)
    rack.box(x, 0.493, z, w - 0.61, 0.027, d - 0.61, 0x28342e)
    const pos = (u, v) => [x + Math.cos(a) * u + Math.sin(a) * v, z - Math.sin(a) * u + Math.cos(a) * v]
    for (const s of [-1, 1]) {
      const [u, v] = pos(0, s * (b / 2 - 0.123))
      rack.lit(u, 0.339, v, l - 0.197, 0.038, 0.105, 0xffc876, a)
      for (let j = 0; j < 4; j++) {
        const [r, p] = pos(0, s * (b / 2 - 0.061 - j * 0.128))
        rack.box(r, 0.535, p, l - 0.518, 0.081, 0.112, [0x996341, 0xb67f53, 0xc78b5a, 0xac7852][j], a)
        for (let k = -1; k <= 1; k++) {
          const [X, Z] = pos(k * l * 0.309, s * (b / 2 - 0.061 - j * 0.128))
          rack.box(X, 0.581, Z, 0.083, 0.011, 0.106, 0x433933, a)
        }
      }
      for (const t of [-1, 1]) {
        const [X, Z] = pos(t * (l / 2 - 0.426), s * (b / 2 - 0.697))
        rack.rail([X, 0.483, Z], [X, 1.24, Z], 0.117, 0x493e34)
        rack.rail([X, 1.22, Z], [X, 1.381, Z], 0.121, 0xfdd695, true)
        rack.rail([X, 1.38, Z], [X, 1.416, Z], 0.132, 0x493e34)
      }
    }
  }
  for (const [x, z] of roundBeds) {
    rack.rail([x, 0.01, z], [x, 0.313, z], 2.418, 0x635955)
    rack.rail([x, 0.313, z], [x, 0.345, z], 2.453, 0xffd386, true)
    rack.rail([x, 0.345, z], [x, 0.481, z], 2.49, 0x988477)
    rack.rail([x, 0.481, z], [x, 0.503, z], 1.71, 0x37422e)
    for (let i = 0; i < 38; i++) {
      const a = (i * Math.PI) / 19
      rack.box(
        x + 1.09 * Math.cos(a),
        0.509,
        z - 1.09 * Math.sin(a),
        0.323,
        0.056,
        0.156,
        i % 3 === 1 ? 0x966347 : 0xb07a54,
        a
      )
    }
  }
  rack.finish()
}

export function groveScene(scene, shrubs) {
  const group = new T.Group(),
    center = new T.Group()
  center.name = 'Clock • stair and water'
  group.add(center)
  group.name = 'Teheran • Water Clock'
  const batch = fittings(),
    sign = lettering(group)
  let face
  function* assemble() {
    const stairs = batch(center, 'Treads')
    gardenSteps(stairs)
    stairs.finish()
    yield
    gardens(group, batch)
    yield
    const pavingMaterial = paving(group)
    lawns(group, batch, pavingMaterial)
    yield
    shrubs(undergrowth)
    yield
    storefronts(group, batch, sign)
    yield
    face = clockFace(center, batch, sign, terrace(center))
    sign.end()
    scene.add(group)
    group.userData.open = true
  }
  const work = assemble()
  const draw = (x, z, quality, t, motion, game) => {
    const d = Math.hypot(x - 119, z - 511)
    if (!face) {
      do {
        if (work.next().done) break
      } while (d < 355)
    }
    group.visible = d < (quality ? 330 : 214)
    if (group.visible && face) face(game, t, motion)
  }
  draw.view = clockView
  const room = { omit: [] }
  draw.mirror = (camera, actor, car) => {
    if (!group.visible || !face) return null
    const rect = stoneRect(camera.position)
    if (!rect) return null
    const hidden = room.omit
    hidden.length = 0
    if (rect === 1) hidden.push(center)
    if (actor.visible && stoneRect(actor.position, 1.28) === rect) hidden.push(actor)
    if (car.visible && stoneRect(car.position, 3.38) === rect) hidden.push(car)
    return hidden.length ? room : null
  }
  return draw
}

// The intersection of a ray to the mirrored camera with the road plane
// is a convex combination of their horizontal positions. It stays on
// opaque granite if the complete object and camera fit the SAME rectangle.
// 30 cm is left at the outer edges for the low-resolution reflection tap.
export function stoneRect({ x, z }, radius = 0) {
  const p = radius + 0.3
  if (x < 49.5 + p) return 0
  if (x < 133 - p && z > 516.23 + p && z < 561 - p) return 1
  if (x < 71 - p && z > 456 + p && z < 516.23 - p) return 2
  return 0
}
