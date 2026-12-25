// Calibrate only buildings missing a tagged or registered height. Keep
// the source register and all measured test heights separate from predictions.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const json = (name) => JSON.parse(readFileSync('data/' + name + '.json'))
const city = json('corridor'),
  district = json('district'),
  survey = json('register')
const value = ([id, cm, levels, year, use, source]) => ({ id, height: cm / 100, levels, year, use, source })
const profiles = new Map([...survey.records, ...survey.context].map((r) => [r[0], value(r)]))
const tag = (raw) => Number.parseFloat(raw) || 0
const clamp = (n, l, h) => Math.min(h, Math.max(l, n))
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length
const med = (v) => {
  const a = v.slice().sort((p, q) => p - q)
  return (a[(a.length - 1) >> 1] + a[a.length >> 1]) / 2
}
const round = (n) => Math.round(100 * n) / 100
const metrics = (errors) => {
  const v = errors.map(Math.abs).sort((a, b) => a - b)
  return {
    count: v.length,
    bias: round(mean(errors)),
    median: round(med(v)),
    mean: round(mean(v)),
    p90: round(v[Math.ceil(0.9 * v.length) - 1]),
    under2m: v.filter((x) => x < 2).length,
    over15m: v.filter((x) => x > 15).length,
  }
}
// Easting bands approximately one long city block across. None of the
// targets in a band supply labels for the fold where that band is tested.
const fold = (z) => (Math.floor(z / 235) + 100) % 5
const end = (x, z) => Math.abs(x - z * 0.033 - 4)
function closeRow([id, t, p]) {
  const zz = p.map((v) => v[0]),
    xx = p.map((v) => -v[1])
  const x = (Math.max(...xx) + Math.min(...xx)) / 2,
    z = (Math.max(...zz) + Math.min(...zz)) / 2
  const w = Math.max(...xx) - Math.min(...xx),
    d = Math.max(...zz) - Math.min(...zz)
  const a =
    0.5 *
    Math.abs(
      p.reduce((sum, [u, v], i) => {
        const [r, s] = p[(i + p.length - 1) % p.length]
        return sum + u * s - v * r
      }, 0)
    )
  const span = Math.sqrt(w * d)
  const area = Math.max(1, a)
  const u = Math.sin(id * 345.234 + 123.975) * 4567.123
  const legacy = Math.max(5, Math.round((span * 0.68 + 4) * (u - Math.floor(u) + 0.58)))
  return {
    id,
    w,
    d,
    x,
    z,
    a: area,
    area: Math.log(area),
    offset: Math.log(20 + end(x, z)),
    lot: clamp(a / Math.max(1, w * d), 0, 1),
    aspect: Math.log(Math.max(w, d) / Math.max(1, Math.min(w, d))),
    height: tag(t.height),
    n: tag(t['building:levels']),
    legacy,
    kind: t.building,
    fold: fold(z),
    s: profiles.get(id),
  }
}
const near = city.buildings.map(closeRow).filter((v) => v.kind !== 'roof' && v.w >= 1 && v.d >= 1)
const links = city.roads
  .filter((r) => ['primary', 'trunk', 'secondary', 'tertiary'].includes(r[1].highway))
  .flatMap(([, t, p]) =>
    p.slice(1).map(([v, u], i) => {
      const [z, y] = p[i],
        dz = v - z,
        dx = y - u
      return { x: -y, z, dz, dx, scale: dx * dx + dz * dz, major: t.highway !== 'tertiary' }
    })
  )
for (const target of near) {
  let nearest = 600,
    major = 600
  for (const r of links) {
    if (r.scale < 1) continue
    const vx = target.x - r.x,
      vz = target.z - r.z
    const frac = clamp((vx * r.dx + vz * r.dz) / r.scale, 0, 1)
    const feet = Math.hypot(vx - r.dx * frac, vz - r.dz * frac)
    nearest = Math.min(nearest, feet)
    if (r.major) major = Math.min(major, feet)
  }
  target.distance = Math.log(Math.max(7, nearest - Math.sqrt(target.a) * 0.4))
  target.arterial = Math.log(Math.max(10, major - Math.sqrt(target.a) * 0.4))
}
const outer = district.context.map(([id, x, z, w, d, h, yaw, source]) => ({
  id,
  w,
  d,
  x,
  z,
  fold: fold(z),
  height: source === 'h' ? h : 0,
  n: source === 'l' ? Math.round(h / 3.65) : 0,
  s: profiles.get(id),
  legacy: h,
}))
const both = [...near, ...outer]
const tagged = (c) => c.s?.height && c.s.levels > 0
const calibrated = both.filter(tagged)
const unknown = (c) => !c.n && !c.height && !c.s
const eligible = (c) => c.a > 50 && c.a < 1800 && c.kind === 'yes'
const groups = (c) => [
  c.s.use,
  c.s.year < 1990 ? 0 : c.s.year < 2005 ? 1 : 2,
  c.s.levels <= 3 ? 0 : c.s.levels < 8 ? 1 : 2,
]
function heights(pop) {
  const list = new Map()
  for (const c of pop) {
    const a = c.s.height / c.s.levels
    const [use, era, size] = groups(c)
    for (const key of ['all', use, use + 's' + size, use + 's' + size + 'e' + era]) {
      if (!list.has(key)) list.set(key, [])
      list.get(key).push(a)
    }
  }
  const pitches = new Map([...list].filter(([, v]) => v.length >= 18).map(([k, v]) => [k, med(v)]))
  return (c) => {
    const [use, era, size] = groups(c)
    const basic = pitches.get(use) || pitches.get('all')
    const pitch = pitches.get(use + 's' + size + 'e' + era) || pitches.get(use + 's' + size) || basic
    return { prior: 3.65 * c.s.levels, byUse: basic * c.s.levels, local: pitch * c.s.levels }
  }
}
function predict(samples, arterials = false) {
  const pool = samples.filter((a) => a.a > 28 && a.a < 5000 && a.s?.height)
  return (target) => {
    const distances = []
    for (const a of pool) {
      const dz = (target.z - a.z) / 420,
        dx = (target.x - a.x) / 250
      const scale = (target.area - a.area) * 2.35,
        shape = (target.lot - a.lot) * 1.45
      const street = (target.offset - a.offset) * 1.05,
        axis = (target.aspect - a.aspect) * 0.45
      const near = target.distance - a.distance,
        main = target.arterial - a.arterial
      const exposure = arterials
        ? 0.47 * near * near + 0.43 * main * main + 0.36 * street * street
        : street * street
      const d = scale * scale + shape * shape + exposure + axis * axis + dz * dz + dx * dx
      distances.push({ d, h: a.s.height })
    }
    distances.sort((a, b) => a.d - b.d)
    const best = distances.slice(0, 11).map((v) => v.h)
    const slim = distances.slice(0, 35).map((v) => v.h)
    const h = med(best) * 0.74 + med(slim) * 0.26
    return { old: target.legacy, basic: Math.sqrt(target.a) * 0.68 + 4, local: h, support: distances[10].d }
  }
}
const errors = { storeys: {}, outline: {} }
const folds = []
for (let i = 0; i < 5; i++) {
  const rate = heights(calibrated.filter((v) => v.fold !== i))
  const pool = near.filter((v) => v.fold !== i)
  const first = predict(pool),
    byRoad = predict(pool, true)
  const inferred = (c) => ({ ...first(c), roads: byRoad(c).local })
  const row = {}
  for (const [key, pop, fn] of [
    ['storeys', calibrated, rate],
    ['outline', near.filter((v) => eligible(v) && tagged(v)), inferred],
  ]) {
    const diffs = {}
    for (const c of pop.filter((v) => v.fold === i)) {
      const estimates = fn(c)
      for (const [k, h] of Object.entries(estimates)) {
        if (k === 'support') continue
        ;(diffs[k] ??= []).push(h - c.s.height)
        ;(errors[key][k] ??= []).push(h - c.s.height)
      }
    }
    row[key] = Object.fromEntries(Object.entries(diffs).map(([k, v]) => [k, metrics(v)]))
  }
  folds.push(row)
}
const totals = Object.fromEntries(
  Object.entries(errors).map(([key, e]) => [
    key,
    Object.fromEntries(Object.entries(e).map(([k, values]) => [k, metrics(values)])),
  ])
)
console.log(JSON.stringify(totals))
console.log(
  'per fold mean',
  folds.map((q) => Object.values(q.outline).map((x) => x.mean))
)
console.log(near.length, near.filter(unknown).length, near.filter((x) => unknown(x) && eligible(x)).length)

const roof = predict(near, true)
const holdout = near.filter((x) => eligible(x) && !x.s && x.height)
const external = {
  prior: metrics(holdout.map((x) => x.legacy - x.height)),
  roads: metrics(holdout.map((x) => roof(x).local - x.height)),
}
console.log('tagged only', JSON.stringify(external))

assert.ok(totals.storeys.local.mean < totals.storeys.prior.mean)
assert.ok(external.roads.mean < external.prior.mean)
assert.ok(folds.every((f) => f.outline.roads.mean < f.outline.old.mean))
const rate = heights(calibrated)
const inferred = []
const counts = {}
const unknownSupport = []
for (const c of both) {
  // A metre value equal to a verified floor count produces a 1 m storey
  // at Seongji Heights. Keep its declared 20 floors, estimate in metres.
  if (c.s?.height || (c.height && !(c.s?.levels && c.height / c.s.levels < 2))) continue
  let h, source
  if (c.s && c.s.levels) {
    h = rate(c).local
    source = 'levels'
  } else if (unknown(c) && eligible(c)) {
    const prediction = roof(c)
    unknownSupport.push(prediction.support)
    if (prediction.support > 3) continue
    h = prediction.local
    source = 'footprint'
  } else continue
  assert.ok(h > 0 && h <= 300)
  inferred.push([c.id, Math.round(h * 10)])
  counts[source] = (counts[source] || 0) + 1
}
survey.estimateFormat = ['way', 'estimatedHeightDm']
survey.estimates = inferred.sort((a, b) => a[0] - b[0])
const held = near.filter((c) => c.s?.height && !c.height && !c.n)
const legacyError = metrics(held.map((c) => c.legacy - c.s.height))
const summary = {
  foldSizeM: 235,
  folds,
  totals,
  external,
  legacyError,
  counts,
  considered: unknownSupport.length,
}
writeFileSync('docs/simulation/roof-fit23.json', JSON.stringify(summary, null, 2) + '\n')
writeFileSync('data/register.json', JSON.stringify(survey) + '\n')
console.log(
  'estimated',
  counts,
  unknownSupport.length,
  'old height error vs newly covered outlines',
  legacyError
)
