import { trafficShapes } from './traffic-shapes.js'
import { commuterShapes } from './commuter-shapes.js'

// Consume each array exactly once. If the scene is ready first, a late
// speculative entry must not allocate a second set of instance buffers.
function stage(build) {
  let loaded,
    consumed = false
  return {
    prepare() {
      if (!consumed) loaded ??= build()
    },
    take() {
      consumed = true
      const result = loaded
      loaded = undefined
      return result ?? build()
    },
  }
}
export const fleetShapes = stage(trafficShapes)
export const crowdShapes = stage(commuterShapes)
let prepared = false
export function prepareStreet() {
  if (prepared) return
  prepared = true
  performance.mark('cast-start')
  fleetShapes.prepare()
  performance.mark('cast-cars')
  crowdShapes.prepare()
  performance.mark('cast-ready')
}
