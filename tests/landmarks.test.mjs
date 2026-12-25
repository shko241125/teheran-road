import test from 'node:test'
import assert from 'node:assert/strict'
import details from '../data/details.json' with { type: 'json' }
import corridor from '../data/corridor.json' with { type: 'json' }
import { buildings } from '../src/world.js'
import { names, stacks, facadeSeed } from '../src/tower-plan.js'
import { districts } from '../src/landmarks.js'
import { Group } from 'three'
test('OSM detailing is traceable, finite, and contains no contact tags', () => {
  assert.equal(details.attribution, corridor.attribution)
  assert.equal(details.parts.length, 33)
  assert.equal(Object.keys(details.facades).length, 535)
  assert.equal(details.walkways.length, 165)
  assert.equal(details.furniture.length, 422)
  assert.ok(!/"(?:addr:|email|phone|website|contact:)/.test(JSON.stringify(details)))
  for (const b of buildings) {
    const seed = facadeSeed(b.id, 0.7285)
    assert.ok(seed >= 0 && seed < 1)
  }
})
test('every named landmark has closed floor plates with positive heights', () => {
  const selected = buildings.filter((b) => names.has(b.id))
  assert.equal(selected.length, names.size)
  for (const b of selected) {
    const layers = stacks(b)
    assert.ok(layers.length > 0)
    for (const t of layers) {
      assert.ok(t.high > t.low && t.low >= 0 && t.floor > 0, b.name)
      assert.deepEqual(t.p[0], t.p.at(-1), b.name)
      assert.ok(t.p.length >= 4)
      for (const [x, z] of t.p) {
        assert.ok(Number.isFinite(x) && Number.isFinite(z), b.name)
        assert.ok(Math.abs(b.x - x) < b.w * 0.65 + 3 && Math.abs(b.z - z) < b.d * 0.65 + 3, b.name)
      }
    }
  }
  const trade = stacks(selected.find((b) => b.id === 74056379))
  assert.equal(trade.length, 16)
  assert.equal(Math.max(...trade.map((v) => v.high)), 229)
  for (const h of [60, 110, 160, 210, 228]) assert.ok(trade.some((v) => v.high === h))
})
test('one glass batch per cell and a continuous 80.9 metre screen in the compiled mesh', () => {
  const parent = { large: new Group() }
  const noop = () => {}
  districts(buildings, () => parent, { value: 0 }, { item: noop, bright: noop, glow: noop })
  assert.equal(parent.large.children.length, 1)
  const geometry = parent.large.children[0].geometry
  const { layoutInfo, uv, position } = geometry.attributes
  assert.ok(position.data.array.every(Number.isFinite))
  assert.equal(position.count % 3, 0)
  const x = [],
    y = []
  for (let i = 0; i < position.count; i++)
    if (layoutInfo.getX(i) === 9) {
      x.push(uv.getX(i))
      y.push(uv.getY(i))
    }
  assert.equal(new Set(x).size, 17)
  assert.ok(Math.abs(Math.max(...x) - 80.9) < 1e-4)
  assert.ok(Math.abs(Math.max(...y) - 20.1) < 1e-4)
})
