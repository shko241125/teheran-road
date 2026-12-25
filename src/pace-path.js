import { angleDelta, bearing, center } from './world.js'
import { gates } from './episode.js'

// The optional URL fragment describes only a trip on the game's eastbound
// carriageway. Store simulation ticks, never dates, keys or tracker IDs.
// Score comparisons use the exact ticks, independent of the drawing path.
const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const finish = gates[gates.length - 1].z
const maxKnots = 250
export const traceLimit = 10800
export const maxRace = 60 * 60 * 60
export function splitKey(splits) {
  return splits.map((s) => (s.tick * 2 + +s.miss).toString(36)).join('.')
}
export function readSplits(raw) {
  if (typeof raw !== 'string' || raw.length > 52 || !/^[a-z0-9.]+$/.test(raw)) return null
  const list = raw.split('.')
  if (list.length !== gates.length) return null
  let previous = 0,
    penalty = 0
  const splits = []
  for (let i = 0; i < list.length; i++) {
    const bits = parseInt(list[i], 36)
    const tick = Math.floor(bits / 2),
      miss = !!(bits % 2)
    const d = gates[i].z - (i ? gates[i - 1].z : 74)
    if (
      !Number.isSafeInteger(bits) ||
      bits.toString(36) !== list[i] ||
      tick - previous < Math.floor(d * 0.88) ||
      tick > maxRace
    )
      return null
    penalty += miss ? 300 : 0
    splits.push({ tick, miss, total: tick + penalty })
    previous = tick
  }
  return splits
}

// Adaptive sampling in simulation time. Use shorter spans at lane changes,
// while braking and under boost. Every record consists of six URL-safe digits:
// tick delta, 0.1 m station, signed 1/16 m offset and relative heading.
export function trailPoint(g) {
  return [g.x, g.z, angleDelta(Math.PI, g.a)]
}
function digit(n) {
  return abc[n & 63]
}
function encode(samples, tolerance) {
  let code = '',
    last = 0
  function add(t) {
    const [x, z, a] = samples[t],
      s = Math.round(z * 10),
      l = Math.round((x - center(z)) * 16) + 256
    const yaw = Math.round(angleDelta(bearing(z), a) * 70) + 32
    if (
      !Number.isFinite(s + l + yaw) ||
      s < 0 ||
      s >= 32768 ||
      l < 0 ||
      l >= 512 ||
      yaw < 0 ||
      yaw >= 64 ||
      t - last > 63
    )
      return false
    code +=
      digit(t - last) + digit(s >> 9) + digit(s >> 3) + digit((s << 3) | (l >> 6)) + digit(l) + digit(yaw)
    last = t
    return code.length <= 6 * maxKnots
  }
  const final = samples.length - 1
  if (!add(0)) return ''
  const stack = [final]
  while (stack.length) {
    const end = stack.pop(),
      dt = end - last
    let worst = tolerance,
      mid = -1
    const [x, z, a] = samples[last],
      [x1, z1, a1] = samples[end]
    if (dt > 63) {
      const spans = Math.ceil(dt / 63)
      mid = last + Math.round((dt * Math.floor(spans / 2)) / spans)
    } else
      for (let i = last + 1; i < end; i++) {
        const f = (i - last) / dt,
          [u, v, b] = samples[i]
        const deviation = Math.max(
          Math.abs(u - x - f * (x1 - x)) / 0.1,
          Math.abs(v - z - f * (z1 - z)) / 0.34,
          Math.abs(b - a - f * (a1 - a)) / 0.024
        )
        if (deviation > worst) {
          worst = deviation
          mid = i
        }
      }
    if (mid >= 0) stack.push(end, mid)
    else if (!add(end)) return ''
  }
  return code
}

export function compressTrail(samples) {
  if (!samples || samples.length < 2 || samples.length > traceLimit + 1) return ''
  return encode(samples, 1) || encode(samples, 1.6) || encode(samples, 2.2)
}
function slope(a, b) {
  return (b.z - a.z) / (b.t - a.t)
}
export function readTrail(key, splits) {
  if (
    !splits ||
    typeof key !== 'string' ||
    key.length > maxKnots * 6 ||
    key.length < 12 ||
    key.length % 6 ||
    !/^[\w-]+$/.test(key)
  )
    return null
  const frames = []
  let t = 0,
    prior
  const val = (i) => abc.indexOf(key[i])
  for (let i = 0; i < key.length; i += 6) {
    const dt = val(i),
      z = ((val(i + 1) << 9) + (val(i + 2) << 3) + (val(i + 3) >> 3)) / 10
    const lane = (((val(i + 3) & 7) << 6) + val(i + 4) - 256) / 16
    const x = center(z) + lane,
      a = bearing(z) + (val(i + 5) - 32) / 70
    t += dt
    if (!prior) {
      if (dt || z !== 74 || Math.abs(lane + 5.75) > 0.1) return null
    } else {
      if (
        !dt ||
        t > traceLimit ||
        z < 50 ||
        z > finish + 1.5 ||
        z < prior.z ||
        lane > -0.3 ||
        Math.hypot(x - prior.x, z - prior.z) > dt * 1.14 + 0.16
      )
        return null
    }
    prior = { x, z, a, t, v: 0 }
    frames.push(prior)
  }
  if (t !== splits.at(-1).tick || Math.abs(prior.z - finish) > 1.2) return null
  // No extrapolation at stops, even when the previous span was fast.
  for (let i = 1; i < frames.length - 1; i++) {
    const a = slope(frames[i - 1], frames[i]),
      b = slope(frames[i], frames[i + 1])
    if (a > 0 && b > 0) frames[i].v = (2 * a * b) / (a + b)
  }
  prior.v = slope(frames.at(-2), prior)
  for (const [i, s] of splits.entries()) {
    const p = poseAt(frames, s.tick)
    if (!p || Math.abs(p.z - gates[i].z) > 3.5) return null
  }
  return frames
}

// Bound the deviation of the smooth curve from its recorded chord. A
// collision can alter speed abruptly at the very end of a long interval.
function cubic(p, q, u, v, f, limit) {
  const d = q - p,
    correction = ((1 - f) * (u - d) + f * (d - v)) * f * (1 - f)
  return p + d * f + Math.max(-limit, Math.min(limit, correction))
}
export function poseAt(frames, tick) {
  if (!frames || !Number.isFinite(tick) || tick < 0 || tick > frames.at(-1).t) return null
  let a = 0,
    b = frames.length - 1
  while (b - a > 1) {
    const m = (a + b) >> 1
    if (frames[m].t > tick) b = m
    else a = m
  }
  const left = frames[a],
    right = frames[b],
    dt = right.t - left.t,
    f = (tick - left.t) / dt
  const z = cubic(left.z, right.z, left.v * dt, right.v * dt, f, 0.19)
  const x = cubic(
    left.x,
    right.x,
    -Math.tan(left.a) * left.v * dt,
    -Math.tan(right.a) * right.v * dt,
    f,
    0.064
  )
  return { x, z, a: Math.PI + left.a + (right.a - left.a) * f }
}
