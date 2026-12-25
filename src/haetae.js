import { flank } from './gt-panel.js'
import { gtGlass } from './gt-glass.js'
import { gtNose } from './gt-nose.js'
import { gtTail } from './gt-tail.js'
import { lampPoint } from './gt-sections.js'
import { runningLights } from './auto-lights.js'
import { night } from './weather.js'

export function haetae(g, chart, paint) {
  let wipe, wing
  const beams = [],
    lamps = []
  const lampsOn = runningLights(g, 0, {
    bend: (s, t, k, v) =>
      lampPoint(chart, s * (0.526 + 0.339 * t + k * 0.0124 + 0.002 * v), 0.189 + v * 0.092, 0.022),
    install(signals, stop, reverse) {
      for (const s of [-1, 1]) flank(g, chart, paint, s)
      wipe = gtGlass(g, chart, paint, signals, stop)
      gtNose(g, chart, paint, signals, beams)
      wing = gtTail(g, chart, paint, stop, reverse, lamps)
    },
  })
  return {
    wipe,
    lights(v, turn, brake, dt, motion) {
      lampsOn(v, turn, brake, dt, motion)
      wing(v, dt, motion)
      for (const lamp of lamps) lamp.material.opacity = brake ? 1.4 : 0.36 + 0.189 * night.value
      for (const beam of beams) beam.material.opacity = 0.169 + 0.37 * night.value
    },
  }
}
