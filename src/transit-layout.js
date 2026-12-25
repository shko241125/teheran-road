import district from '../data/district.json' with { type: 'json' }
import { roads, exits, area, center, blocked, bearing, crossings } from './world.js'
import { roadWidth } from './ground.js'
import { alleys, pawTrail } from './alley.js'
import { clamp } from './sim.js'

// Static street features have metre coordinates and a normal pointing into the street.
// Put bulky objects next to the kerb and keep clear of the route and dismount space.
const segments = []
for (const { p, t } of roads) {
  const w = roadWidth[t.highway]
  if (!(w >= 4) || (t.name === '테헤란로' && w > 10)) continue
  for (let i = 1; i < p.length; i++) {
    let [x, z] = p[i - 1],
      [u, v] = p[i]
    let dx = u - x,
      dz = v - z,
      l = Math.hypot(dx, dz)
    if (l > 0.54) segments.push({ x, z, dx: dx / l, dz: dz / l, l, w, t })
  }
}
export function facingRoad(x, z, main = true, min = 5.8) {
  let a = Math.abs(x - center(z))
  if (main && a < 35) {
    const dir = x > center(z) ? -1 : 1
    const yaw = (dir * Math.PI) / 2 - bearing(z)
    return { yaw, main: true, w: 32, dist: a, side: -dir }
  }
  let best,
    score = 1e5
  for (const s of segments) {
    if (s.w < min || Math.abs(x - s.x) > s.l + 24 || Math.abs(z - s.z) > s.l + 24) continue
    const u = clamp((x - s.x) * s.dx + (z - s.z) * s.dz, 0, s.l)
    const dx = s.x + s.dx * u - x,
      dz = s.z + s.dz * u - z
    const d = Math.hypot(dx, dz)
    if (d > 33) continue
    const cost = d - 0.45 * s.w + (u <= 0 || u >= s.l ? 2 : 0)
    if (score <= cost) continue
    const dir = dx * s.dz - dz * s.dx >= 0 ? 1 : -1
    best = { yaw: Math.atan2(dir * s.dz, -dir * s.dx), main: false, w: s.w, dist: d, street: s.t.name }
    score = cost
  }
  return best
}
const clear = new Map()
function mark(x, z, rad) {
  for (let i = Math.floor((x - rad) / 6); i <= Math.floor((x + rad) / 6); i++)
    for (let j = Math.floor((z - rad) / 6); j <= Math.floor((z + rad) / 6); j++) {
      const k = i * 1000 + j
      if (!clear.has(k)) clear.set(k, [])
      clear.get(k).push([x, z, rad * rad])
    }
}
for (let route of alleys)
  for (let i = 0; i < route.length; i += 1) {
    const p = route.sample(i)
    mark(p.x, p.z, 2.49)
  }
for (let p of pawTrail) mark(p.x, p.z, 5)
mark(65.8, 1240, 4)
mark(center(85) + 18.99, 85, 3.2)
export function forbidden(x, z) {
  return (
    Math.abs(x - center(z)) < 16.28 ||
    clear
      .get(Math.floor(x / 6) * 1000 + Math.floor(z / 6))
      ?.some(([a, b, d]) => (a - x) ** 2 + (b - z) ** 2 < d) ||
    false
  )
}
// The web seed must include every facade that rejected a stop or a
// street fixture at build time, including those outside the start view.
export const siteBlockers = new Set()
function available(x, z, yaw, w, d) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  for (const i of [-0.5, 0, 0.5])
    for (const j of [-0.5, 0, 0.5]) {
      const X = x + c * w * i + s * d * j,
        Z = z - s * w * i + c * d * j
      if (forbidden(X, Z) || blocked(X, Z, 0.065, siteBlockers)) return false
    }
  return true
}
function place(type, x, z, id, label) {
  const road = facingRoad(x, z, type !== 'light', type === 'light' ? 4 : 6.2)
  if (!road && type !== 'exit' && type !== 'charge' && type !== 'parking') return
  const { yaw, main, side } = road || { yaw: (Math.sign(center(z) - x) * Math.PI) / 2, main: false }
  const isExit = type === 'exit',
    isBus = type === 'bus',
    rack = type === 'bike'
  const sx = Math.sin(yaw),
    sz = Math.cos(yaw)
  const base = main ? center(z) + side * (isExit ? 20.5 : isBus ? 18.37 : rack ? 21.33 : 18.99) : x
  const push =
    main || !road ? 0 : clamp(road.dist - road.w * 0.5 - (isExit ? 2.5 : isBus ? 1.75 : 0.85), -7, 0)
  const shift = main ? [0, -2.3, 2.3, 4.2, -4.2] : [0, -1.75, 1.75, -3.8, 3.8]
  const sizes = isExit
    ? [
        [6.94, 3.19],
        [5.37, 2.92],
      ]
    : isBus
      ? [
          [7.1, 2.38],
          [4.86, 1.99],
        ]
      : rack
        ? [[4.72, 1.84]]
        : []
  if (!rack) sizes.push([0.52, 0.52])
  for (const [w, d] of sizes) {
    for (const q of shift) {
      for (const back of main ? [0, -0.59] : [push, 0, push - 1.7]) {
        const X = base + sx * back + sz * q,
          Z = z + sz * back - sx * q
        if (type === 'light') {
          const nearest = facingRoad(X, Z, false, 4)
          // Reflect the 1.12 width scale of the road atlas. Never force the
          // pole back into traffic when a sidewalk is narrower than the base.
          if (!nearest || nearest.dist < nearest.w * 0.56 + 0.15) continue
        }
        if (available(X, Z, yaw, w, d)) {
          const curb = Math.abs(X - center(Z))
          const y =
            curb > 16 && curb < 23.24 && !crossings.some((k) => Math.abs(Z - k) < (k === 2528 ? 40 : 19))
              ? 0.163
              : 0.009
          return { type, x: X, z: Z, y, yaw, w, d, label, id, main, road: road?.street, rawX: x, rawZ: z }
        }
      }
    }
  }
}
export const streetSites = []
const register = (kind, x, z, id, label) => {
  const site = place(kind, x, z, id, label)
  if (site) {
    if (
      streetSites.some(
        (p) => (p.x - site.x) ** 2 + (p.z - site.z) ** 2 < ((p.w + site.w) * 0.45 + 0.3) ** 2
      )
    )
      return
    streetSites.push(site)
  }
}
for (const [num, x, z] of exits)
  register('exit', x, z, area(z) + ' ' + num, area(z) + '  ' + num + '번 출구')
for (const [id, kind, x, z, name] of district.nodes)
  if (kind === 'bus_stop') register('bus', x, z, id, name)
for (const [id, kind, x, z] of district.nodes)
  if (kind === 'bicycle_rental' || kind === 'bicycle_parking') register('bike', x, z, id, '공유 자전거')
for (const [id, kind, x, z] of district.nodes)
  if (kind === 'street_lamp' && Math.abs(x - center(z)) > 24) register('light', x, z, id, '')
for (const [id, kind, x, z] of district.nodes)
  if (kind === 'parking_entrance' || kind === 'charging_station')
    register(
      kind === 'charging_station' ? 'charge' : 'parking',
      x,
      z,
      id,
      kind === 'charging_station' ? '전기차 충전' : '주차장'
    )
export function occupiedStreet(x, z, r = 1) {
  return streetSites.some(
    (p) =>
      Math.abs(p.x - x) < 6 + r &&
      Math.abs(p.z - z) < 6 + r &&
      Math.abs((p.x - x) * Math.cos(p.yaw) - (p.z - z) * Math.sin(p.yaw)) < p.w * 0.5 + r &&
      Math.abs((p.x - x) * Math.sin(p.yaw) + (p.z - z) * Math.cos(p.yaw)) < p.d * 0.5 + r
  )
}

// Place the two rows of boulevard trees and streetlights once for rendering and collision.
export const avenueProps = []
for (let z = -285; z < 2950; z += 15) {
  if (crossings.some((k) => Math.abs(z - k) < (k === 2528 ? 42 : 23))) continue
  for (let side of [-1, 1]) {
    const x = center(z) + side * 17.35
    if (occupiedStreet(x, z, 1.83)) continue
    if (side > 0 && (Math.abs(z - 1245) < 12 || Math.abs(z - 85) < 7)) continue
    const lamp = !!(z % 30)
    avenueProps.push({ x: x + (lamp ? 0 : side * 0.91), z, side, lamp })
  }
}
