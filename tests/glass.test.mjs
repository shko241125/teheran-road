import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, ShapeUtils, Vector2 } from 'three'
import { buildings } from '../src/world.js'
import { glassPoint, glassPlan, glassSpan, glassStack } from '../src/glass-plan.js'
import { glassViews, reflectors } from '../src/glass-light.js'
import { districts } from '../src/landmarks.js'

const glass = buildings.find((b) => b.id === 85032873)
const [ground, body, crown] = glassStack(glass)
const area = (p) => Math.abs(ShapeUtils.area(p.map(([x, z]) => new Vector2(x, z))))
const near = (a, b, eps = 0.000001) => assert.ok(Math.abs(a - b) < eps, a + ' vs ' + b)
test('Glass Tower keeps the playable footprint and two lobby floors plus 30 office bands', () => {
  assert.deepEqual(ground.p, glass.p)
  assert.equal(ground.low, 0)
  assert.equal(body.low, ground.high)
  assert.equal(crown.low, body.high)
  near((body.high - body.low) / body.floor + ground.high / ground.floor, glass.levels)
  assert.equal(crown.high, 138)
  near(area(ground.p), 1310.075)
  near(area(body.p), 1322.9, 0.1)
  near(area(crown.p), 1345.7, 0.1)
  for (const layer of [body, crown]) {
    const path = layer.p.slice(0, -1).map((v) => new Vector2(...v))
    const pieces = ShapeUtils.triangulateShape(path, [])
    assert.equal(pieces.length, path.length - 2)
    const sum = pieces.reduce((s, tri) => s + Math.abs(ShapeUtils.area(tri.map((i) => path[i]))), 0)
    near(sum, area(layer.p))
  }
})
test('Smooth curtain normals and arc distance meet at every joint on all six runs', () => {
  for (const layer of [body, crown]) {
    for (const run of layer.runs) {
      let last,
        along = 0
      for (let i = run.begin + 1; i <= run.begin + run.n; i++) {
        const current = glassSpan(layer, i)
        const a = layer.p[i - 1],
          b = layer.p[i]
        const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
        near(Math.cos(angle - (current.a + current.b) * 0.5), 1)
        if (last) near(current.a, last)
        near(current.u, along)
        assert.ok(current.v > current.u)
        assert.ok(Math.abs(current.b - current.a) < 0.172)
        along = current.v
        last = current.b
      }
      near(along, run.length)
    }
  }
  assert.deepEqual(glassPlan().p, body.p)
  assert.deepEqual(glassPoint(0, 0), [glass.x, glass.z])
})

test('No roof or soffit triangle crosses a layer or mixes material codes', () => {
  const parent = { large: new Group() }
  const noop = () => {}
  districts([glass], () => parent, { value: 0 }, { item: noop, bright: noop, glow: noop })
  assert.equal(parent.large.children.length, 1)
  const geometry = parent.large.children[0].geometry
  const { layoutInfo, position } = geometry.attributes
  assert.ok(position.data.array.every(Number.isFinite))
  const levels = new Map()
  for (let i = 0; i < position.count; i += 3) {
    const k = layoutInfo.getX(i)
    assert.equal(layoutInfo.getX(i + 1), k)
    assert.equal(layoutInfo.getX(i + 2), k)
    if (k >= 0) continue
    const h = position.getY(i)
    assert.equal(position.getY(i + 1), h)
    assert.equal(position.getY(i + 2), h)
    const code = k + '@' + h.toFixed(2)
    levels.set(code, (levels.get(code) || 0) + 1)
  }
  assert.equal(levels.get('-1@138.00'), crown.p.length - 3)
  assert.equal(levels.get('-2@130.60'), crown.p.length - 3)
  assert.equal(levels.get('-2@9.72'), body.p.length - 3)
})
test('All projected street reflections come from the east district and retain their height', () => {
  const { walls, heights } = glassViews(buildings)
  assert.equal(heights.value.length, 8)
  for (const [i, id] of reflectors.entries()) {
    const source = buildings.find((b) => b.id === id)
    assert.ok(source.z > 1950)
    near(heights.value[i], source.h, 0.0001)
    const box = [source.left, source.top, source.right, source.bottom]
    box.forEach((n, k) => near(n, walls.value[4 * i + k], 0.0002))
  }
})
