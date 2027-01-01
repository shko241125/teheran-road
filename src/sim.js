import { fleet, profileIndex } from './vehicles.js'
export const N = 128,
  stepTime = 1 / 60
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export function jsStep(s, dt, t, g, b, w, n) {
  let v = s[3]
  if (w) {
    if (!s[1019]) {
      const limit = t < 0 ? (b ? 3.28 : 1.84) : b ? 6.35 : 2.35
      const target = t * limit
      const accel = target * v < 0 || Math.abs(target) < Math.abs(v) ? 26.4 : 16.8
      v += clamp(target - v, -accel * dt, accel * dt)
      s[2] += g * 2.65 * dt
    }
    s[4] = g
  } else {
    const p = fleet[s[profileIndex]] ?? fleet[0]
    v += t * (t * v < -0.1 ? 19 : t < 0 ? 6.5 : p.sprint) * dt
    v = clamp(
      Math.sign(v) * Math.max(Math.abs(v) - (p.resistance * v * v + 0.8 + (b ? p.brake : 0)) * dt, 0),
      -13,
      p.top
    )
    s[4] += (g - s[4]) * Math.min(dt * 10, 1)
    s[2] += ((s[4] * v) / (p.turn + Math.abs(v) * 0.78 + 0.009 * v * v)) * dt * (b ? 1.6 : 1)
  }
  s[3] = v
  s[0] += s[5] * v * dt
  s[1] -= s[6] * v * dt
  for (let i = 0; i < n; i++) {
    let j = 8 + i * 4,
      sign = Math.sign(s[j + 1]),
      limit = Math.abs(s[j + 1]),
      gap = (s[1] - s[j]) * sign
    if (gap > 0 && gap < 26 && Math.abs(s[7] - s[j + 2]) < 2.25)
      limit = Math.min(limit, Math.max(gap - 5, 0) * 0.85)
    // Slots 520..524 are east-west traffic signals. The first five
    // boundaries select a single nearest crossing, in corridor metres.
    const pos = s[j],
      k = pos < 313 ? 0 : pos < 884 ? 1 : pos < 1551 ? 2 : pos < 2220 ? 3 : 4
    const signal = s[520 + k]
    if (signal > 0) {
      const at = k === 0 ? 46 : k === 1 ? 580 : k === 2 ? 1189 : k === 3 ? 1913 : 2528
      const stop = (at - pos) * sign - (k === 4 ? 45.45 : 25.45)
      if (stop >= 0 && stop < 34 && (signal === 2 || stop > (s[j + 3] * s[j + 3]) / 16 + 0.16))
        limit = Math.min(limit, stop * 0.79)
    }
    const ahead = i + 8 < n ? j + 32 : 8 + (i % 8) * 4,
      dist = (s[ahead] - s[j]) * sign
    if (dist > 0 && dist < 26) limit = Math.min(limit, Math.max(dist - 5, 0) * 0.85)
    s[j + 3] += clamp(limit - s[j + 3], -12 * dt, 4 * dt)
    s[j] += sign * s[j + 3] * dt
    if (s[j] > 2890) s[j] -= 3180
    else if (s[j] < -290) s[j] += 3180
  }
}
export function makeSim(binary) {
  let core
  if (binary)
    try {
      core = new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
    } catch (e) {
      console.warn('JS simulation', e)
    }
  const s = core ? new Float64Array(core.memory.buffer, core.data(), 1024) : new Float64Array(1024)
  s[1] = 2528
  s[2] = -0.035
  for (let i = 0; i < N; i++) {
    const j = 8 + 4 * i,
      l = i % 8,
      d = l < 4 ? -1 : 1
    s[j] = ((d * (i >> 3) * 198.75 + 2730 + l * 68 + Math.sin(i * 483) * 31 + 3180) % 3180) - 290
    s[j + 1] = d * (16 - (l % 4) * 2.15)
    s[j + 2] = -d * (1.95 + 3.8 * (l % 4))
    s[j + 3] = Math.abs(s[j + 1])
  }
  return {
    s,
    mode: core ? 'Rust / Wasm' : 'JS',
    run(t, g, b, w, offset, airborne = false) {
      s[1019] = airborne ? 1 : 0
      s[5] = Math.sin(s[2])
      s[6] = Math.cos(s[2])
      s[7] = offset
      const p = fleet[s[profileIndex]] ?? fleet[0]
      s[1010] = p.sprint
      s[1011] = p.resistance
      s[1012] = p.brake
      s[1013] = p.top
      s[1014] = p.turn
      if (core) core.step(stepTime, t, g, +b, +w, N)
      else jsStep(s, stepTime, t, g, b, w, N)
    },
  }
}
