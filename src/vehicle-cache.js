import { readRide } from './ride.js'
import { fittedVehicle } from './fitted-vehicle.js'
import { fleet } from './vehicles.js'

let entry,
  started = false
export function prepareVehicle() {
  if (started || entry) return entry?.car
  let id = 0
  try {
    const choice = JSON.parse(localStorage.getItem('blackout-prefs') || '{}')?.car
    if (Number.isInteger(choice) && fleet[choice]) id = choice
  } catch {}
  id = readRide(new URLSearchParams(location.search))?.id ?? id
  performance.mark('body-start')
  const car = fittedVehicle(id)
  entry = { id, car }
  car.ready.then(
    () => performance.mark('body-ready'),
    () => {}
  )
  return car
}
export function takeVehicle(id, map) {
  started = true
  const cached = entry
  entry = null
  if (cached?.id !== id) return fittedVehicle(id, map)
  cached.car.attach(map)
  performance.mark('body-used')
  return cached.car
}
