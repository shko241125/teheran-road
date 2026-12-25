import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyInvitation, readRide, rideNames } from '../src/ride.js'
import { fleet, installVehicle, profileIndex } from '../src/vehicles.js'
const initial = () => {
  const g = { s: new Float64Array(1024), paint: [1, 2, 3], lighting: 3, precip: 2, earned: 23 }
  installVehicle(g, 2)
  return g
}

test('All sixty invitation presets select valid physics and preserve the original guest settings', () => {
  assert.equal(rideNames.length, fleet.length)
  let count = 0
  for (const [id, name] of rideNames.entries())
    for (const color of fleet[id].colors.keys()) {
      for (const sky of ['sunset', 'shower'])
        for (const lite of [false, true]) {
          const params = new URLSearchParams({ ride: name, paint: color, weather: sky })
          if (lite) params.set('lite', '1')
          const game = initial()
          const prior = applyInvitation(game, params)
          assert.deepEqual(prior, { car: 2, paint: [1, 2, 3], lighting: 3, precip: 2 })
          assert.notEqual(game.paint, prior.paint)
          assert.equal(game.earned, 23)
          assert.equal(game.vehicleId, id)
          assert.equal(game.vehicle, fleet[id])
          assert.equal(game.s[profileIndex], id)
          assert.equal(game.paint[id], color)
          assert.equal(game.lighting, sky === 'sunset' ? 1 : 2)
          assert.equal(game.precip, sky === 'sunset' ? 1 : 3)
          count++
        }
    }
  assert.equal(count, 60)
})

test('Bad, repeated or missing vehicle and paint keys cannot inject choices or URLs', () => {
  for (const bad of [
    '',
    'gt&ride=moa',
    'GT',
    '0',
    '%002',
    '-1',
    '__proto__',
    '//host',
    'NaN',
    'new%20car',
  ]) {
    const game = initial(),
      params = new URLSearchParams('ride=' + bad + '&paint=3&weather=sunset')
    assert.equal(readRide(params), null)
    assert.deepEqual(applyInvitation(game, params), {})
    assert.deepEqual(game, initial())
  }
  for (const bad of [
    '',
    '0&paint=1',
    '0x1',
    '01',
    '1e0',
    '-0',
    '2.5',
    '5',
    '92',
    '%002',
    '+1',
    '%0a',
    'Infinity',
  ]) {
    const game = initial(),
      params = new URLSearchParams('ride=moa&paint=' + bad + '&weather=storm')
    assert.deepEqual(readRide(params), { id: 1, paint: null })
    const prior = applyInvitation(game, params)
    assert.deepEqual(prior, { car: 2, paint: [1, 2, 3] })
    assert.deepEqual(game.paint, [1, 2, 3])
    assert.equal(game.lighting, 3)
  }
  const g = initial()
  assert.deepEqual(applyInvitation(g, new URLSearchParams('weather=shower')), { lighting: 3, precip: 2 })
  assert.equal(g.precip, 3)
})
