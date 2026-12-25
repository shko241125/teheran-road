import test from 'node:test'
import assert from 'node:assert/strict'
import { anchor, itinerary, clearSegment } from '../src/wayfinding.js'
import { street } from '../src/road-index.js'
import { updateTrip, turn } from '../src/trip.js'
import { center, bearing, buildings } from '../src/world.js'
import { solid } from '../src/clearance.js'
import { Game } from '../src/play.js'

test('Building taps resolve to reachable cells in the mapped corridor', () => {
  const start = { x: center(2477) + 5.75, z: 2477 }
  assert.equal(street(start.x, start.z).name, '테헤란로')
  const sample = buildings.filter(
    (b) => b.x >= -220 && b.x <= 400 && b.z >= -200 && b.z <= 2770 && solid(b.x, b.z, 1.85)
  )
  assert.ok(sample.length > 500)
  for (let i = 0; i < sample.length; i += Math.ceil(sample.length / 32)) {
    const { x, z } = sample[i],
      pin = anchor(x, z),
      route = itinerary(start, pin)
    assert.ok(pin && route.length > 1)
    assert.ok(!solid(pin.x, pin.z, 1.56))
    assert.deepEqual(route.at(-1), [pin.x, pin.z])
    for (let j = 1; j < route.length; j++) assert.ok(clearSegment(...route[j - 1], ...route[j], 1.435))
  }
})
test('Advance along route without a search. Recalculate after leaving it or changing travel mode', () => {
  const g = new Game()
  g.newRun(true)
  g.pin = anchor(center(450) + 6, 450)
  const trip = updateTrip(g)
  assert.ok(trip.total > 2000)
  assert.equal(trip.rev, 1)
  const length = trip.total
  g.place(2410)
  assert.equal(updateTrip(g).rev, 1)
  assert.ok(trip.total < length - 50)
  g.place(900)
  assert.equal(updateTrip(g).rev, 2)
  assert.ok(trip.total < 500)
  g.walk = true
  assert.notEqual(updateTrip(g), trip)
  g.pin = null
  assert.equal(updateTrip(g), null)
})
test('Navigation instructions face forward on both carriageways and distinguish turns', () => {
  for (const dir of [1, -1]) {
    const a = dir === 1 ? 0 : Math.PI
    const approach = [
      [0, 0],
      [0, -32 * dir],
    ]
    assert.equal(turn([...approach, [42 * dir, -32 * dir]], a, 74).dir, '우회전')
    assert.equal(turn([...approach, [-42 * dir, -32 * dir]], a, 74).dir, '좌회전')
    assert.equal(turn(approach, a + Math.PI, 32).dir, '안전한 곳에서 유턴')
  }
  const z = 2244
  assert.equal(
    turn(
      [
        [center(z), z],
        [center(z - 20), z - 20],
      ],
      bearing(z),
      20
    ).dir,
    '목적지'
  )
})
test('A building wall between the player and pin prevents false arrival', () => {
  const g = new Game()
  g.newRun(true)
  let checked = false
  for (let x = -220; x < 260 && !checked; x++) {
    for (let z = 1100; z <= 1250; z++) {
      if (solid(x, z, 1.65) || solid(x + 8, z, 1.65) || clearSegment(x, z, x + 8, z, 0.9)) continue
      g.s.set([x, z, 0, 0, 0])
      g.pin = { x: x + 8, z }
      g.update({})
      assert.ok(g.pin)
      checked = true
      break
    }
  }
  assert.ok(checked)
})
