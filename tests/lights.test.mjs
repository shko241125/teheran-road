import assert from 'node:assert/strict'
import test from 'node:test'
import { Group } from 'three'
import { phaseAt, lightBars } from '../src/light-bars.js'
test('turn animation sweeps outwards, returns to dark and respects reduced motion', () => {
  assert.equal(phaseAt(0.123, 0.05, false), 1)
  assert.equal(phaseAt(0.123, 0.96, false), 0)
  assert.equal(phaseAt(0.123, 0.96, true), 1)
  assert.equal(phaseAt(0.4, 0.05, false), 0)
  assert.equal(phaseAt(0.7, 0.96, false), 0)
  assert.equal(phaseAt(-1, 0.15, true), 0)
  for (const id of [0, 1]) {
    const g = new Group()
    const cycle = lightBars(g, id)
    assert.equal(g.children.length, 1)
    const rgb = g.children[0].geometry.attributes.color
    cycle(-1, 0.087)
    assert.ok(rgb.getX(0) > rgb.getX(rgb.count - 1))
    cycle(1, 0.315)
    assert.ok(rgb.getX(0) < rgb.getX(rgb.count - 1))
    cycle(0, -1)
    assert.equal(rgb.getX(0), rgb.getX(rgb.count - 1))
  }
})
