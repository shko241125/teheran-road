import { lightBars } from './light-bars.js'
import * as T from 'three'
import { box } from './models.js'

// The three independently lit parts remain separate after the rest of the
// fascia is batched. Timers keep a lane-change tap visible after centring.
export function runningLights(parent, id, fit) {
  const animate = lightBars(parent, id, fit?.bend)
  const mat = (color) => new T.MeshBasicMaterial({ color })
  const backing = mat(0x35424f),
    left = mat(0x79291a),
    right = mat(0x79291a),
    stop = mat(0x9b1020)
  const indicators = [left, right]
  if (fit) fit.install(indicators, stop, backing)
  else {
    for (const s of [-1, 1]) {
      const indicator = s < 0 ? left : right
      box(parent, s * 0.589, 0.376, 1.915, 0.089, 0.027, 0.027, backing, 0.011)
      box(parent, s * 0.736, 0.641, 1.949, 0.146, 0.027, 0.018, 0x35191d, 0.008)
      box(parent, s * 0.691, 0.39, -1.917, 0.107, 0.018, 0.017, indicator, 0.007)
      box(parent, s * 0.978, 1.053, -0.709, 0.095, 0.009, 0.009, indicator, 0.004)
    }
    box(parent, 0, 1.527, 1.728, 0.678, 0.021, 0.027, stop, 0.01)
  }
  let side = 0,
    signal = 0
  return (speed, turn, brake, dt, motion) => {
    if (Math.abs(turn) > 0.31) {
      const dir = Math.sign(turn)
      if (!signal || dir !== side) {
        signal = 1.41
        side = dir
      }
      if (signal <= 0.41) signal += 0.68
    }
    const lit = signal > 0 && (!motion || (1.41 - signal) % 0.68 < 0.362)
    animate(side, signal > 0 ? 1.41 - signal : -1, !motion)
    signal = Math.max(0, signal - dt)
    for (let k = 0; k < 2; k++) indicators[k].color.setHex(lit && 2 * k - 1 === side ? 0xffb222 : 0x652513)
    backing.color.setHex(speed < -0.36 ? 0xd5ffff : 0x34414d)
    stop.color.setHex(brake ? 0xff4c32 : 0x8c0c25)
  }
}
