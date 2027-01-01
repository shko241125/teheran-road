import { fleet, installVehicle } from './vehicles.js'

// Only these local presets can enter a URL. Never pass a game state, text
// supplied by a sender, a checkpoint, or the sender's storage to a guest.
export const rideNames = ['gt', 'moa', 'seolho', ...fleet.slice(3).map((v) => v.key)]
export function readRide(params) {
  const id = rideNames.indexOf(params.get('ride'))
  if (id < 0 || params.getAll('ride').length !== 1) return null
  const value = params.get('paint')
  const paint =
    params.getAll('paint').length === 1 && /^[0-9]$/.test(value) && fleet[id].colors[+value] ? +value : null
  return { id, paint }
}

export function applyInvitation(game, params) {
  const prior = {}
  const ride = readRide(params)
  if (ride) {
    prior.car = game.vehicleId
    prior.paint = game.paint.slice()
    installVehicle(game, ride.id)
    if (ride.paint !== null) game.paint[ride.id] = ride.paint
  }
  const sky = params.get('weather')
  if ((sky === 'shower' || (ride && sky === 'sunset')) && params.getAll('weather').length === 1) {
    prior.lighting = game.lighting
    prior.precip = game.precip
    game.lighting = sky === 'shower' ? 2 : 1
    game.precip = sky === 'shower' ? 3 : 1
  }
  return prior
}
