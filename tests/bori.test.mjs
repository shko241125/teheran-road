import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('Bori has a complete 27-joint coat with four normalized influences per vertex', () => {
  const bytes = readFileSync(new URL('../src/bori.pelt', import.meta.url))
  const vertices = bytes.readUInt32LE(),
    faces = bytes.readUInt32LE(4)
  const size = vertices > 65535 ? 4 : 2
  const positions = 8 + faces * 3 * size
  const attributes = positions + vertices * 6
  assert.equal(bytes.length, attributes + vertices * 12)
  const used = new Set(),
    active = new Set()
  for (let offset = 8; offset < positions; offset += size) {
    const index = bytes.readUIntLE(offset, size)
    assert.ok(index < vertices)
    used.add(index)
  }
  assert.equal(used.size, vertices)
  let floor = Infinity,
    tip = -Infinity
  for (let i = 0; i < vertices; i++) {
    const y = bytes.readInt16LE(positions + i * 6 + 2) / 30000
    floor = Math.min(floor, y)
    tip = Math.max(tip, y)
    const k = attributes + i * 12
    let sum = 0
    for (let j = 0; j < 4; j++) {
      const bone = bytes[k + 4 + j],
        weight = bytes[k + 8 + j]
      assert.ok(bone < 27)
      sum += weight
      if (weight) active.add(bone)
    }
    assert.equal(sum, 255)
  }
  assert.equal(active.size, 27)
  assert.ok(Math.abs(floor) < 0.01 && tip > 0.75 && tip < 0.85)
})
