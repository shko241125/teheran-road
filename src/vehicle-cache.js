import { coupe } from './models.js'
import { moa } from './moa.js'
import { seolho } from './seolho.js'

const constructors = [coupe, moa, seolho]
let entry,
  started = false
// No dependencies on the city survey, atlas, or simulation. Keep the
// dashboard paint request in the vehicle closure until its data arrives.
export function prepareVehicle() {
  if (started || entry) return
  let id = 0
  try {
    const choice = JSON.parse(localStorage.getItem('blackout-prefs') || '{}')?.car
    if (Number.isInteger(choice) && constructors[choice]) id = choice
  } catch {}
  performance.mark('body-start')
  let draw, screen
  const car = constructors[id]((...args) => {
    if (draw) draw(...args)
    else screen = args
  })
  entry = {
    car,
    id,
    attach(map) {
      draw = map
      draw(...screen)
      screen = null
    },
  }
  performance.mark('body-ready')
}
export function takeVehicle(id, map) {
  started = true
  const cached = entry
  entry = null
  if (cached?.id !== id) return constructors[id](map)
  cached.attach(map)
  performance.mark('body-used')
  return cached.car
}
