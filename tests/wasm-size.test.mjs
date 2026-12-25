import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { makeSim } from '../src/sim.js'
test('Standalone Rust binary remains small, self-contained and exposes the 1024-element state', () => {
  const bytes = readFileSync('src/sim.wasm')
  assert.ok(bytes.length < 4096, 'Compile with npm run wasm, including LTO')
  const module = new WebAssembly.Module(bytes)
  assert.deepEqual(WebAssembly.Module.imports(module), [])
  const engine = makeSim(bytes)
  assert.equal(engine.mode, 'Rust / Wasm')
  assert.equal(engine.s.length, 1024)
  assert.equal(engine.s.byteOffset % 8, 0)
})
