import { echoCoach } from '../src/echo-cues.js'
import { center } from '../src/world.js'
import { destination } from '../src/echo.js'
// Sample the visible key prompts with an input delay. No positions or internal
// timers are assigned by the controller. Optional errors are made deliberately.
export function echoDriver({
  delay = 22,
  side = 'station',
  initial = 0,
  error = false,
  omitBonus = false,
  manual = false,
} = {}) {
  let tick = -initial,
    last = 0,
    faulted = false,
    waiting = 0
  return function input(g) {
    tick++
    if (tick <= 0) return {}
    let turn = 0,
      action = false,
      brake = false
    const e = g.echo
    const v = g.s[3]
    if (tick >= last) {
      last = tick + delay
      const cue = echoCoach(g, false)
      if (e.phase === 'route' && v > 4) {
        const d = destination[side].lane + (g.lane ?? g.x - center(g.z))
        if (Math.abs(d) > 1.96) turn = Math.sign(d)
      } else if (!(e.phase === 'bonus' && omitBonus)) {
        if (cue?.code === 'KeyE') action = true
        if (cue?.code === 'KeyA') turn = -1
        if (cue?.code === 'KeyD') turn = 1
        if (cue?.code === 'Space') brake = true
      }
      if (error && e.phase === 'pass' && !faulted && turn) {
        faulted = true
        turn *= -1
        waiting = tick + 320
      }
    }
    if (tick < waiting && e.phase === 'pass' && tick + 320 !== waiting) turn = 0
    return { gas: 1, turn, brake, action }
  }
}
