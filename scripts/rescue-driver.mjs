import { distance } from '../src/driving.js'
import { onWheels } from '../src/rescue.js'
export function dogPilot(mode = 'calm', seed = 0) {
  let seq = 0,
    last = -100,
    wrong = false,
    attempt = -1
  return (g) => {
    seq++
    const r = g.rescue
    if (!r || g.completed) return {}
    const run = mode === 'rush'
    if (onWheels(r)) {
      const t = r.next
      const dist = t ? t.enter - r.u : Infinity
      let turn = 0
      const margin = mode === 'late' ? -1 : mode === 'early' ? 44 : 16 + Math.cos(seed * 51 + r.safe) * 5
      if (t && !r.locked && (dist < margin || (mode === 'late' && r.waited)) && seq - last > 23) {
        turn = t.direction
        if (mode === 'mistake' && attempt !== r.safe) {
          attempt = r.safe
          turn = -turn
        }
        last = seq
      }
      return { gas: 1, turn, boost: run && r.leg && !t && g.charge >= 40 && g.boostTime <= 0 }
    }
    if (r.phase === 'comfort' || r.phase === 'reunion') return {}
    const gap = distance(g, r.dog)
    if (
      !g.walk ||
      (r.phase === 'trail' && gap < 2.45 && !r.hide) ||
      (r.phase === 'heel' &&
        ((r.waited && !r.called) || (distance(g, g.car) < 4.4 && distance(r.dog, g.car) < 6.2)))
    ) {
      if (seq - last > 20) {
        last = seq
        return { action: true }
      }
      return {}
    }
    return { gas: 1, brake: run }
  }
}
