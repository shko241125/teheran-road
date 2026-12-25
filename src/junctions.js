import { solid } from './clearance.js'
import { center, crossings, roads } from './world.js'
import { clamp, N, stepTime as dt } from './sim.js'

// Fixed-time cycle for free driving. A requested priority phase finishes clearing
// the current movement first. All seconds are local simulation time.
export const names = ['논현로', '언주로', '선릉로', '삼성로', '영동대로']
export const cycle = { amber: 22, red: 24.75, side: 26.7, sideAmber: 36.7, sideRed: 39, repeat: 42.15 }
export const line = (k) => (k === 2528 ? 45.45 : 25.45)
const extent = 200
const sets = names.map((name) =>
  roads.filter((r) => r.t.name === name && ['primary', 'secondary'].includes(r.t.highway))
)
function lanePath(k, i, d) {
  const z0 = new Float64Array(extent * 2 + 1),
    x0 = center(k)
  for (let u = -extent; u <= extent; u++) {
    const x = x0 + u * d
    let score = Infinity,
      target
    for (const r of sets[i]) {
      for (let j = 1; j < r.p.length; j++) {
        const [a, b] = r.p[j - 1],
          [c, e] = r.p[j]
        if ((x - c) * (x - a) > 0 || Math.abs(c - a) < 0.01 || (r.t.oneway && Math.sign(c - a) !== d))
          continue
        const offset = r.t.oneway ? 0 : 2.08 * d
        const z = b + ((x - a) * (e - b)) / (c - a) + offset
        const cost = Math.abs(z - k)
        if (cost < score) {
          score = cost
          target = z
        }
      }
    }
    if (target === undefined) throw Error('Incomplete cross-street data for ' + names[i] + ' at ' + x)
    z0[u + extent] = target
  }
  // Smooth survey joins along the street with an even kernel. Extrapolate
  // the ends instead of bending the tangent toward the edge of the tile.
  const line = (s, i) =>
    i < 0
      ? s[0] + i * (s[1] - s[0])
      : i > s.length - 1
        ? s.at(-1) + (i - s.length + 1) * (s.at(-1) - s.at(-2))
        : s[i]
  const curve = z0.map((_, i) => {
    let sum = 0,
      n = 0
    for (let k = -10; k <= 10; k++) {
      const w = 1 + Math.cos((k * Math.PI) / 11)
      sum += w * line(z0, i + k)
      n += w
    }
    return sum / n
  })
  // Evaluate the cubic B-spline and its analytic derivatives together.
  // All control indices are integers, including at the wrap boundary.
  function at(u, actor = null) {
    const v = clamp(u + extent, 0, curve.length - 1),
      j = Math.floor(v),
      t = v - j
    const a = line(curve, j - 1),
      b = curve[j],
      c = line(curve, j + 1),
      e = line(curve, j + 2)
    const p = (c - a) * 0.5,
      q = a - 2 * b + c,
      r = e - a + 3 * (b - c)
    if (actor) {
      const slope = p + t * (q + 0.5 * t * r)
      actor.a = Math.atan2(d, -slope)
      actor.curvature = (d * (q + t * r)) / (1 + slope * slope) ** 1.5
    }
    return (a + 4 * b + c) / 6 + t * (p + t * (0.5 * q + (t * r) / 6))
  }
  return {
    k,
    i,
    d,
    x0,
    at,
    locate(actor) {
      const u = actor.u
      actor.x = x0 + u * d
      actor.z = at(u, actor)
    },
  }
}
export const crossLanes = crossings.map((k, i) => [lanePath(k, i, 1), lanePath(k, i, -1)])
function createSide(route) {
  const convoy = []
  for (let j = 0; j < 4; j++) {
    const a = {
      u: -166 + j * 100 + route.i * 2 + (route.d > 0 ? 15 : 0),
      v: 11,
      x: 0,
      z: 0,
      a: 0,
      id: route.i * 8 + j + (route.d > 0 ? 0 : 4),
      dir: route.d,
      stop: false,
    }
    route.locate(a)
    convoy.push(a)
  }
  return { route, convoy }
}
export function makeJunctions() {
  const items = crossings.map((k, i) => ({
    k,
    name: names[i],
    phase: [6.81, 18.45, 14.2, 8.32, 10.7][i],
    main: 0,
    side: 2,
    priority: false,
    blocked: 0,
    movements: crossLanes[i].map(createSide),
  }))
  return { window: 1400, items, cars: items.flatMap((j) => j.movements.flatMap((r) => r.convoy)) }
}
function wantsPriority(g, j) {
  if (g.stage === 9 || g.stage === 4) return false
  const d = g.z - j.k
  if (g.stage === 6) {
    if (!g.rescue.leg) return j.k === 46 && g.x < 110
    return j.k === 580 || j.k === 46
  }
  // Keep the launch intersection clear as long as a failed escape may
  // put the player back at that specific checkpoint in the next tick.
  if (g.stage === 3 && j.k === (g.mission.checkpoint ? 580 : 1189)) return true
  // Keep a rolling green window on the active avenue.
  const along = g.stage === 5 || g.stage === 7 ? -d : d
  return along > -148 && along < g.traffic.window
}
function sideFlow(g, j, movement) {
  const { convoy, route } = movement
  for (let i = 0; i < convoy.length; i++) {
    const a = convoy[i],
      front = convoy[(i + 1) % convoy.length]
    a.reserved = g.stage === 6 && ((route.k === 46 && route.d === 1) || (route.k === 580 && route.d === -1))
    let target = 11.6
    const gap = front.u - a.u
    if (gap > 0 && gap < 28) target = Math.min(target, Math.max(0, gap - 6.18) * 0.86)
    const stop = -20.5 - a.u
    if (j.side !== 0 && stop >= 0 && stop < 41 && (j.side !== 1 || stop > (a.v * a.v) / 18 + 0.17))
      target = Math.min(target, stop * 1.05, Math.sqrt(16 * stop))
    // Slow before the player and before their parked vehicle on a side street.
    const dx = (g.x - a.x) * route.d
    if (dx > 0 && dx < 28 && Math.abs(g.z - route.at(a.u + dx)) < 2.59) {
      const headway = g.walk ? 4.66 : 5.54
      target = Math.min(target, Math.max(0, dx - headway) * 0.87)
    }
    // Watch the pedestrian's projected path one braking interval ahead.
    // A pedestrian approaching from the side can still be outside this lane.
    if (g.walk && dx > 0 && dx < 28 && Math.abs(g.z - a.z) < 16) {
      const drift = Math.sin(g.a) * g.s[3] * route.d
      const t = clamp((dx - 2.81) / Math.max(1, a.v - drift), 0.08, 1.32)
      const arrival = dx + drift * t
      const lane = route.at(a.u + arrival)
      const side = g.z - Math.cos(g.a) * g.s[3] * t
      if (arrival > 0 && Math.abs(side - lane) < 2.45)
        target = Math.min(target, 0.73 * Math.max(0, Math.min(dx, arrival) - 5.36))
    }
    if (g.walk && g.car) {
      const forward = (g.car.x - a.x) * route.d
      if (forward > 0 && forward < 27 && Math.abs(g.car.z - route.at(a.u + forward)) < 2.48)
        target = Math.min(target, Math.max(0, forward - 5.17) * 0.87)
    }
    a.prev = a.u
    a.stop = target < a.v - 0.42 || a.v < 1.22
    a.v += clamp(target - a.v, -11 * dt, 4.28 * dt)
    a.u += a.v * dt
    if (a.u > extent) a.u -= extent * 2
    const x = a.x,
      z = a.z
    route.locate(a)
    a.prevTravel = a.travel || 0
    a.travel = a.prevTravel + (a.u >= a.prev ? Math.hypot(a.x - x, a.z - z) : a.v * dt)
  }
}
export function controlJunctions(g) {
  const s = g.s
  for (let i = 0; i < g.traffic.items.length; i++) {
    const j = g.traffic.items[i],
      priority = wantsPriority(g, j)
    j.priority = priority
    const previous = j.phase
    if (priority && j.phase < cycle.amber) j.phase = Math.min(j.phase + dt, cycle.amber - 0.07)
    else {
      j.phase += dt
      if (j.phase >= cycle.repeat) j.phase -= cycle.repeat
      if (priority && previous < cycle.side && j.phase >= cycle.side) j.phase = 0
    }
    if (j.phase >= cycle.side && previous < cycle.side) {
      // Hold a short all-red if through traffic is still leaving the box.
      // A slow driver can still be crossing after the lead convoy leaves.
      const driver = g.walk ? g.car : g
      let busy =
        !!driver &&
        Math.abs(driver.z - j.k) < line(j.k) - 0.24 &&
        Math.abs(driver.x - center(driver.z)) < 17.4 &&
        Math.abs(Math.cos(driver.a)) > 0.58
      for (let h = 8; h < 8 + 4 * N; h += 4)
        if (Math.abs(s[h] - j.k) < line(j.k) - 3.2) {
          busy = true
          break
        }
      if (busy && j.blocked < 3) {
        j.phase = cycle.side - 0.001
        j.blocked += dt
      } else {
        if (busy) j.phase = 0
        j.blocked = 0
      }
    }
    if (j.phase < previous && previous > cycle.sideRed) {
      const busy = j.movements.some((m) => m.convoy.some((a) => Math.abs(a.u) < 18.19))
      if (busy && j.blocked < 2.75) {
        j.phase = cycle.repeat - 0.001
        j.blocked += dt
      } else j.blocked = 0
    }
    j.main = j.phase < cycle.amber ? 0 : j.phase < cycle.red ? 1 : 2
    if (g.stopPlan === j && j.main === 0) g.stopPlan = null
    j.side = j.phase < cycle.side || j.phase >= cycle.sideRed ? 2 : j.phase < cycle.sideAmber ? 0 : 1
    s[520 + i] = j.main
    for (const movement of j.movements) sideFlow(g, j, movement)
  }
}

// A round pedestrian body can move along a stopped car. Preserving the
// tangential component prevents each actor from cancelling the other's move
// forever. Resolve an existing overlap by walking out at normal walking speed.
function passBumper(g, a, ox, oz) {
  const x = ox - a.x,
    z = oz - a.z,
    c = Math.cos(a.a),
    s = Math.sin(a.a)
  const u = x * s - z * c,
    v = x * c + z * s
  let nx = u - clamp(u, -2.201, 2.201),
    nz = v - clamp(v, -0.91, 0.91)
  const gap = Math.hypot(nx, nz)
  if (gap > 0.00001) {
    nx /= gap
    nz /= gap
  } else if (2.201 - Math.abs(u) < 0.91 - Math.abs(v)) {
    nx = u < 0 ? -1 : 1
    nz = 0
  } else {
    nx = 0
    nz = v < 0 ? -1 : 1
  }
  const px = nx * s + nz * c,
    pz = -nx * c + nz * s
  const dx = g.x - ox,
    dz = g.z - oz,
    l = Math.hypot(dx, dz)
  const along = px * dx + pz * dz
  let side = -pz * dx + px * dz
  if (g.guide?.car && along < 0 && Math.abs(side) < 0.37 * l) side = (side < 0 ? -1 : 1) * 0.37 * l
  const outward = Math.max(along, Math.min(0.361 - gap, l * 0.48))
  const scale = Math.min(1, l / Math.max(0.0000001, Math.hypot(side, outward)))
  const nextX = ox + (px * outward - pz * side) * scale
  const nextZ = oz + (pz * outward + px * side) * scale
  const ok = !solid(nextX, nextZ, 0.36, g.jump?.height || 0)
  g.s[0] = ok ? nextX : ox
  g.s[1] = ok ? nextZ : oz
  g.s[3] = Math.sign(g.s[3]) * Math.min(Math.abs(g.s[3]), Math.hypot(g.x - ox, g.z - oz) / dt)
}
// The player and the cross-stream use oriented footprint projections. A vehicle
// waiting its turn can be passed. Walking into traffic does not award a hit.
export function crossContact(g, oldX, oldZ) {
  const { walk, vehicle } = g
  for (const j of g.traffic.items) {
    if (Math.abs(g.z - j.k) > 68) continue
    for (const movement of j.movements)
      for (const a of movement.convoy) {
        if (a.reserved || Math.abs(a.x - g.x) > 5.7 || Math.abs(a.z - g.z) > 5.7) continue
        const dx = g.x - a.x,
          dz = g.z - a.z
        const c = Math.cos(a.a),
          s = Math.sin(a.a)
        const longitudinal = dx * s - dz * c,
          transverse = dx * c + dz * s
        if (walk) {
          if (
            Math.hypot(
              Math.max(0, Math.abs(longitudinal) - 2.201),
              Math.max(0, Math.abs(transverse) - 0.91)
            ) >= 0.36
          )
            continue
          a.u = a.prev ?? a.u
          a.travel = a.prevTravel ?? a.travel
          a.v = 0
          a.stop = true
          movement.route.locate(a)
          passBumper(g, a, oldX, oldZ)
          return 0
        }
        const sl = Math.abs(Math.sin(a.a - g.a)),
          co = Math.abs(Math.cos(a.a - g.a))
        const playerLen = vehicle.length * 0.481,
          playerWidth = vehicle.width * 0.478
        if (
          Math.abs(longitudinal) > 2.201 + playerLen * co + playerWidth * sl ||
          Math.abs(transverse) > 0.91 + playerWidth * co + playerLen * sl
        )
          continue
        if (
          Math.abs(Math.sin(g.a) * dx - Math.cos(g.a) * dz) > playerLen + 2.201 * co + 0.91 * sl ||
          Math.abs(Math.cos(g.a) * dx + Math.sin(g.a) * dz) > playerWidth + 0.91 * co + 2.201 * sl
        )
          continue
        const severity = Math.hypot(g.s[3] - a.v * Math.cos(a.a - g.a), a.v * sl)
        a.travel = a.prevTravel ?? a.travel
        a.u = a.prev ?? a.u
        a.v = 0
        a.stop = true
        movement.route.locate(a)
        g.s[0] = oldX
        g.s[1] = oldZ
        // A broadside contact absorbs longitudinal motion. An automatic
        // reverse impulse traps both vehicles in a repeating crash.
        g.s[3] = 0
        g.lane = null
        return severity
      }
  }
  return 0
}
