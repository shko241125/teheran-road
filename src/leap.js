import { clamp, stepTime as dt } from './sim.js'

// Jump is tied to the fixed simulation clock. Same travel and landing tick at
// 30 and 120 Hz. Hold launch momentum and allow a single jump per key press.
export const windup = 7,
  flightTicks = 36,
  recovery = 15
export const touchDown = windup + flightTicks
export const totalJump = touchDown + recovery
export function flightFrame(tick = 0) {
  const duration = flightTicks * dt,
    s = clamp((tick - windup) / flightTicks, 0, 1)
  const launch = tick < windup ? Math.sin((Math.PI * tick) / windup) : 0
  const land =
    tick > touchDown && tick < totalJump ? Math.sin(Math.PI * Math.sqrt((tick - touchDown) / recovery)) : 0
  const height = 0.5 * 9.81 * duration * duration * s * (1 - s)
  const air = tick >= windup && tick < touchDown
  const tuck = Math.max(0, Math.sin(s * Math.PI))
  return { height, air, launch, land, s, tuck }
}
export function mayJump(g) {
  return g.stage !== 9 && g.walk && !g.interaction && g.rescue?.phase !== 'comfort' && g.stun <= 0
}
export function stepLeap(g, trigger) {
  if (!mayJump(g)) {
    g.jump = null
    return
  }
  if (!g.jump) {
    if (!trigger) return
    g.jump = { tick: 0, lead: g.footLead || 1 }
    g.footLead = -g.jump.lead
  }
  const jump = g.jump
  jump.tick++
  if (jump.tick >= totalJump) {
    g.jump = null
    return
  }
  Object.assign(jump, flightFrame(jump.tick))
  if (jump.tick === touchDown) g.effect('land')
}
