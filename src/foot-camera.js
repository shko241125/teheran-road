import { solid } from './clearance.js'

// Sweep all the way from the walker, including the first metre behind them.
// Thin door jambs, parapets and station pillars can be closer than the
// third-person shoulder camera. Retract immediately and ease back out.
export function walkCamera() {
  let last = 0,
    near = false
  return function sweep(x, z, sx, cz, wanted, height, dt, reset) {
    const hit = (r) => solid(x - sx * r, z + cz * r, 0.204, 1.52 + ((height - 1.52) * r) / wanted)
    const n = Math.ceil(wanted / 0.21)
    let safe = wanted
    for (let j = 1; j <= n; j++) {
      const t = (j * wanted) / n
      if (!hit(t)) continue
      let a = t - wanted / n,
        b = t
      for (let k = 0; k < 5; k++) {
        const m = (a + b) * 0.5
        if (hit(m)) b = m
        else a = m
      }
      safe = Math.max(0.02, a - 0.033)
      break
    }
    if (reset || !last || safe < last) last = safe
    else last += (safe - last) * (1 - Math.exp(-11.8 * dt))
    // Hysteresis stops the backpack reappearing once per step near a corner.
    near = last < (near && !reset ? 1.29 : 0.91)
    return { range: near ? Math.min(last, 0.083) : last, near }
  }
}
